// The cost watcher's logic, kept free of file access so test.mjs can drive it with made-up
// transcript lines. report.mjs does the reading and writing.

const HOUR = 3_600_000;
export const WINDOW_MS = 5 * HOUR; // Claude plans meter usage in five-hour sessions...
export const WEEK_MS = 7 * 24 * HOUR; // ...and by the week.

// A plan limit shows up in a transcript as a made-up assistant message, not an API reply.
const LIMIT_TEXT =
  /(usage|session|weekly|opus|5[- ]hour|hour) limit|limit (reached|exceeded)|hit your .{0,40}limit|out of (extra )?usage|rate[_ ]limit/i;

/** Pull what the watcher needs from one transcript line. Returns null for lines it ignores. */
export function parseLine(line) {
  let rec;
  try {
    rec = JSON.parse(line);
  } catch {
    return null; // a half-written last line; it is read again next cycle
  }
  if (!rec || rec.type !== "assistant" || !rec.message) return null;
  const msg = rec.message;
  const text = Array.isArray(msg.content)
    ? msg.content
        .filter((b) => b && b.type === "text")
        .map((b) => b.text)
        .join(" ")
    : "";
  const base = {
    at: rec.timestamp,
    session: rec.sessionId ?? "unknown",
    cwd: rec.cwd ?? "",
    branch: rec.gitBranch ?? "",
    headless: rec.entrypoint === "sdk-cli",
  };
  if (rec.isApiErrorMessage || msg.model === "<synthetic>") {
    if (!rec.isApiErrorMessage && !LIMIT_TEXT.test(text)) return null;
    return {
      ...base,
      kind:
        LIMIT_TEXT.test(text) || rec.error === "rate_limit" ? "limit" : "error",
      id: rec.uuid ?? `${base.session}:${rec.timestamp}`,
      text: text.slice(0, 200),
    };
  }
  const u = msg.usage;
  if (!u || !msg.model) return null;
  const written = u.cache_creation_input_tokens ?? 0;
  const write1h = u.cache_creation?.ephemeral_1h_input_tokens ?? 0;
  // Older lines give only the total written; price those at the five-minute rate.
  const write5m =
    u.cache_creation?.ephemeral_5m_input_tokens ??
    Math.max(written - write1h, 0);
  return {
    ...base,
    kind: "usage",
    id: msg.id ?? rec.requestId ?? rec.uuid,
    model: msg.model,
    fast: u.speed === "fast",
    input: u.input_tokens ?? 0,
    output: u.output_tokens ?? 0,
    write5m,
    write1h,
    read: u.cache_read_input_tokens ?? 0,
  };
}

/**
 * One reply is written to the transcript once per content block, and again in full when a session
 * is resumed or forked. Keep one line per reply: the one with the most output tokens.
 */
export function dedupe(events) {
  const byId = new Map();
  for (const e of events) {
    const key = `${e.kind === "usage" ? "u" : "x"}:${e.id}`;
    const seen = byId.get(key);
    if (!seen || (e.output ?? 0) > (seen.output ?? 0)) byId.set(key, e);
  }
  return [...byId.values()].sort((a, b) =>
    String(a.at).localeCompare(String(b.at)),
  );
}

export const tokens = (e) =>
  e.input + e.output + e.write5m + e.write1h + e.read;

/** What one reply would cost on the API, in dollars, or null if the model has no price. */
export function price(e, prices) {
  const id =
    e.model in prices.models ? e.model : e.model.replace(/-\d{8}$/, "");
  let rate = prices.models[id];
  if (!rate) return null;
  const prompt = e.input + e.write5m + e.write1h + e.read;
  if (rate.long_prompt && prompt > rate.long_prompt.over_tokens)
    rate = rate.long_prompt;
  const dollars =
    (e.input * rate.input +
      e.output * rate.output +
      e.write5m * rate.cache_write_5m +
      e.write1h * rate.cache_write_1h +
      e.read * rate.cache_read) /
    1_000_000;
  return e.fast ? dollars * (rate.fast_multiplier ?? 1) : dollars;
}

/** Which part of the factory a session belongs to, from where it ran. */
export function stage(e) {
  const dir = e.cwd.match(/\/\.factory\/([^/]+)/);
  if (dir) return dir[1]; // plan, verify, and any watcher added later
  if (/triage/.test(e.cwd)) return "triage";
  if (/^issue-\d+/.test(e.branch) || /\/issue-\d+/.test(e.cwd)) return "build";
  return e.headless ? "other headless" : "interactive";
}

/** The issue a build session was working on, if its branch or directory names one. */
export function issue(e) {
  const m = e.branch.match(/^issue-(\d+)/) ?? e.cwd.match(/\/issue-(\d+)/);
  return m ? Number(m[1]) : null;
}

function add(map, key, e, dollars) {
  const row = map.get(key) ?? {
    key,
    replies: 0,
    tokens: 0,
    output: 0,
    dollars: 0,
  };
  row.replies += 1;
  row.tokens += tokens(e);
  row.output += e.output;
  row.dollars += dollars ?? 0;
  map.set(key, row);
}

const rows = (map) =>
  [...map.values()].sort(
    (a, b) => b.dollars - a.dollars || b.tokens - a.tokens,
  );

/** Usage in the `span` ending at `end`, from replies sorted by time. */
function inWindow(usage, end, span) {
  const total = { tokens: 0, output: 0, dollars: 0 };
  for (const e of usage) {
    if (e.t > end) break;
    if (e.t > end - span) {
      total.tokens += tokens(e);
      total.output += e.output;
      total.dollars += e.dollars ?? 0;
    }
  }
  return total;
}

/** The busiest `span` so far: the window ending at whichever reply had the most before it. */
function busiest(usage, span) {
  let best = { tokens: 0, output: 0, dollars: 0, ending: null };
  let start = 0;
  const run = { tokens: 0, output: 0, dollars: 0 };
  for (const e of usage) {
    run.tokens += tokens(e);
    run.output += e.output;
    run.dollars += e.dollars ?? 0;
    while (usage[start].t <= e.t - span) {
      run.tokens -= tokens(usage[start]);
      run.output -= usage[start].output;
      run.dollars -= usage[start].dollars ?? 0;
      start += 1;
    }
    if (
      run.dollars > best.dollars ||
      (run.dollars === best.dollars && run.tokens > best.tokens)
    ) {
      best = { ...run, ending: e.at };
    }
  }
  return best;
}

/** Everything the report shows, from de-duplicated events. `now` is a Date. */
export function summarise(events, prices, now) {
  const usage = events
    .filter((e) => e.kind === "usage")
    .map((e) => ({ ...e, t: Date.parse(e.at), dollars: price(e, prices) }));
  const byStage = new Map();
  const byModel = new Map();
  const byDay = new Map();
  const byIssue = new Map();
  const unpriced = new Set();
  const total = { replies: 0, tokens: 0, output: 0, dollars: 0, sessions: 0 };
  const sessions = new Set();
  for (const e of usage) {
    if (e.dollars === null) unpriced.add(e.model);
    add(byStage, stage(e), e, e.dollars);
    add(byModel, e.model, e, e.dollars);
    add(byDay, String(e.at).slice(0, 10), e, e.dollars);
    if (issue(e) !== null) add(byIssue, `#${issue(e)}`, e, e.dollars);
    sessions.add(e.session);
    total.replies += 1;
    total.tokens += tokens(e);
    total.output += e.output;
    total.dollars += e.dollars ?? 0;
  }
  total.sessions = sessions.size;

  // Each time the plan said no, how much had been used in the five hours and the week before:
  // the nearest thing there is to a measurement of where the limits sit.
  const limitHits = events
    .filter((e) => e.kind === "limit")
    .map((e) => ({
      at: e.at,
      stage: stage(e),
      text: e.text,
      window: inWindow(usage, Date.parse(e.at), WINDOW_MS),
      week: inWindow(usage, Date.parse(e.at), WEEK_MS),
    }));

  return {
    generated: now.toISOString(),
    prices_as_of: prices.as_of,
    from: usage[0]?.at ?? null,
    to: usage.at(-1)?.at ?? null,
    total,
    last_5h: inWindow(usage, now.getTime(), WINDOW_MS),
    last_7d: inWindow(usage, now.getTime(), WEEK_MS),
    busiest_5h: busiest(usage, WINDOW_MS),
    by_stage: rows(byStage),
    by_model: rows(byModel),
    by_issue: rows(byIssue),
    by_day: [...byDay.values()].sort((a, b) => a.key.localeCompare(b.key)),
    limit_hits: limitHits,
    other_errors: events.filter((e) => e.kind === "error").length,
    unpriced_models: [...unpriced].sort(),
  };
}

const usd = (n) => `$${n.toFixed(2)}`;
const count = (n) =>
  n >= 1e9
    ? `${(n / 1e9).toFixed(2)}B`
    : n >= 1e6
      ? `${(n / 1e6).toFixed(1)}M`
      : n >= 1e3
        ? `${(n / 1e3).toFixed(0)}k`
        : String(n);

function table(head, list) {
  if (list.length === 0) return "None yet.\n";
  const lines = list.map(
    (r) =>
      `| ${r.key} | ${usd(r.dollars)} | ${count(r.tokens)} | ${count(r.output)} | ${r.replies} |`,
  );
  return (
    [
      `| ${head} | API cost | Tokens | Output tokens | Replies |`,
      "| --- | ---: | ---: | ---: | ---: |",
      ...lines,
    ].join("\n") + "\n"
  );
}

/** The report as Markdown. */
export function render(s) {
  const out = [];
  out.push("# Factory model usage", "");
  out.push(
    `Updated ${s.generated}. Covers ${s.from ?? "nothing yet"} to ${s.to ?? "now"}, from the Claude Code`,
  );
  out.push(
    "transcripts on this box. Nothing here is billed: the factory runs on a Claude plan, and the",
  );
  out.push(
    `dollar figures are what the same usage would cost at API list prices (as of ${s.prices_as_of}).`,
    "",
  );
  out.push("## Totals", "");
  out.push(
    `- **API-equivalent cost:** ${usd(s.total.dollars)} across ${s.total.sessions} sessions and ${s.total.replies} model replies`,
  );
  out.push(
    `- **Tokens:** ${count(s.total.tokens)} in all, ${count(s.total.output)} of them output`,
  );
  out.push(
    `- **Last 5 hours:** ${usd(s.last_5h.dollars)}, ${count(s.last_5h.tokens)} tokens`,
  );
  out.push(
    `- **Last 7 days:** ${usd(s.last_7d.dollars)}, ${count(s.last_7d.tokens)} tokens`,
  );
  out.push(
    `- **Busiest 5 hours so far:** ${usd(s.busiest_5h.dollars)}, ${count(s.busiest_5h.tokens)} tokens` +
      (s.busiest_5h.ending ? `, ending ${s.busiest_5h.ending}` : ""),
  );
  out.push("", "## Plan limits", "");
  if (s.limit_hits.length === 0) {
    out.push("No limit has been hit in any session on this box.");
  } else {
    out.push(
      `The plan refused a request **${s.limit_hits.length} time(s)**. Usage in the five hours and the week before each:`,
      "",
    );
    out.push(
      "| When | Stage | 5h API cost | 5h tokens | 7d API cost | Message |",
      "| --- | --- | ---: | ---: | ---: | --- |",
    );
    for (const h of s.limit_hits) {
      out.push(
        `| ${h.at} | ${h.stage} | ${usd(h.window.dollars)} | ${count(h.window.tokens)} | ${usd(h.week.dollars)} | ${h.text.replace(/\|/g, "/")} |`,
      );
    }
  }
  if (s.other_errors > 0)
    out.push(
      "",
      `Other API errors recorded (overloads, timeouts and the like): ${s.other_errors}.`,
    );
  out.push("", "## By stage", "", table("Stage", s.by_stage));
  out.push("## By model", "", table("Model", s.by_model));
  if (s.by_issue.length > 0)
    out.push("## By issue (build sessions)", "", table("Issue", s.by_issue));
  out.push("## By day (UTC)", "", table("Day", s.by_day));
  if (s.unpriced_models.length > 0) {
    out.push(
      `Models with no price in \`factory/cost/prices.json\`, counted as $0: ${s.unpriced_models.join(", ")}.`,
      "",
    );
  }
  out.push(
    "Not counted: sessions run on other machines, web search charges, and anything that is not a",
  );
  out.push("Claude model (Supabase, Netlify, GitHub Actions).", "");
  return out.join("\n");
}
