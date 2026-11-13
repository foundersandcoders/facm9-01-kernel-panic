// Tests for the cost watcher's logic, with made-up transcript lines.
// Run: node --test factory/cost/test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  dedupe,
  issue,
  parseLine,
  price,
  render,
  stage,
  summarise,
} from "./lib.mjs";

const prices = JSON.parse(
  readFileSync(new URL("./prices.json", import.meta.url), "utf8"),
);

// A transcript line for one model reply.
function reply(over = {}) {
  const { usage, model, id, ...rest } = over;
  return JSON.stringify({
    type: "assistant",
    timestamp: "2026-11-13T10:00:00.000Z",
    sessionId: "s1",
    cwd: "/home/dev/.factory/plan/checkout",
    gitBranch: "HEAD",
    entrypoint: "sdk-cli",
    message: {
      id: id ?? "msg_1",
      model: model ?? "claude-fable-5-2",
      content: [{ type: "text", text: "ok" }],
      usage: {
        input_tokens: 1_000_000,
        output_tokens: 1_000_000,
        cache_read_input_tokens: 1_000_000,
        cache_creation_input_tokens: 2_000_000,
        cache_creation: {
          ephemeral_5m_input_tokens: 1_000_000,
          ephemeral_1h_input_tokens: 1_000_000,
        },
        ...usage,
      },
    },
    ...rest,
  });
}

const limitLine = (
  at,
  text = "You've hit your session limit · resets 3pm (UTC)",
) =>
  JSON.stringify({
    type: "assistant",
    timestamp: at,
    sessionId: "s1",
    uuid: `u-${at}`,
    cwd: "/home/dev/wt/issue-7-plan-page",
    gitBranch: "issue-7-plan-page",
    isApiErrorMessage: true,
    message: {
      model: "<synthetic>",
      content: [{ type: "text", text }],
      usage: { input_tokens: 0, output_tokens: 0 },
    },
  });

test("a reply is priced from each kind of token", () => {
  // Fable 5.2 per million: input 8, output 40, 5m write 10, 1h write 16, read 0.20.
  assert.equal(price(parseLine(reply()), prices), 8 + 40 + 10 + 16 + 0.2);
});

test("fast mode costs the model's multiple", () => {
  assert.equal(
    price(parseLine(reply({ usage: { speed: "fast" } })), prices),
    2 * (8 + 40 + 10 + 16 + 0.2),
  );
});

test("Haiku moves to its long-prompt rates above 100K prompt tokens", () => {
  const none = {
    cache_read_input_tokens: 0,
    cache_creation_input_tokens: 0,
    cache_creation: {},
    output_tokens: 0,
  };
  const short = parseLine(
    reply({
      model: "claude-haiku-5-5",
      usage: { ...none, input_tokens: 100_000 },
    }),
  );
  const long = parseLine(
    reply({
      model: "claude-haiku-5-5",
      usage: { ...none, input_tokens: 200_000 },
    }),
  );
  assert.equal(price(short, prices).toFixed(4), "0.0100");
  assert.equal(price(long, prices).toFixed(4), "0.1000");
});

test("a dated model id uses the undated price, and an unknown model has none", () => {
  assert.equal(
    price(parseLine(reply({ model: "claude-opus-5-5-20260901" })), prices),
    4 + 20 + 5 + 8 + 0.2,
  );
  assert.equal(
    price(parseLine(reply({ model: "some-future-model" })), prices),
    null,
  );
});

test("cache writes without a breakdown are priced at the five-minute rate", () => {
  const e = parseLine(reply({ usage: { cache_creation: undefined } }));
  assert.deepEqual([e.write5m, e.write1h], [2_000_000, 0]);
});

test("a reply written more than once is counted once", () => {
  const lines = [
    reply({ usage: { output_tokens: 10 } }),
    reply({ usage: { output_tokens: 500 } }),
    reply({ id: "msg_2" }),
  ];
  const events = dedupe(lines.map(parseLine));
  assert.equal(events.length, 2);
  assert.equal(events.find((e) => e.id === "msg_1").output, 500);
});

test("lines that are not model replies are ignored", () => {
  assert.equal(parseLine('{"type":"user","message":{"content":"hi"}}'), null);
  assert.equal(parseLine('{"type":"assistant","mess'), null);
});

test("stages come from where the session ran", () => {
  const at = (cwd, more = {}) => stage(parseLine(reply({ cwd, ...more })));
  assert.equal(at("/home/dev/.factory/plan/checkout"), "plan");
  assert.equal(at("/home/dev/.factory/verify/repo"), "verify");
  assert.equal(at("/home/dev/wt/triage-watch"), "triage");
  assert.equal(
    at("/home/dev/wt/x", { gitBranch: "issue-9-add-a-row" }),
    "build",
  );
  assert.equal(at("/workspace", { entrypoint: "cli" }), "interactive");
  assert.equal(at("/tmp/somewhere"), "other headless");
  assert.equal(issue(parseLine(reply({ gitBranch: "issue-9-add-a-row" }))), 9);
});

test("a plan limit is recorded with the usage that led up to it", () => {
  const events = dedupe(
    [
      reply({ id: "old", timestamp: "2026-11-13T01:00:00.000Z" }), // more than five hours before the hit
      reply({ id: "a", timestamp: "2026-11-13T09:00:00.000Z" }),
      reply({ id: "b", timestamp: "2026-11-13T10:00:00.000Z" }),
      limitLine("2026-11-13T10:30:00.000Z"),
      limitLine("2026-11-13T10:30:00.000Z"), // the same refusal written twice
    ].map(parseLine),
  );
  const s = summarise(events, prices, new Date("2026-11-13T12:00:00.000Z"));
  assert.equal(s.limit_hits.length, 1);
  assert.equal(s.limit_hits[0].stage, "build");
  assert.equal(
    s.limit_hits[0].window.dollars.toFixed(2),
    (2 * 74.2).toFixed(2),
  );
  assert.equal(s.limit_hits[0].week.dollars.toFixed(2), (3 * 74.2).toFixed(2));
  assert.match(render(s), /refused a request \*\*1 time/);
});

test("an API error that is not a limit is counted apart", () => {
  const events = [
    parseLine(
      limitLine("2026-11-13T10:30:00.000Z", "API Error: 529 Overloaded"),
    ),
  ];
  const s = summarise(events, prices, new Date("2026-11-13T12:00:00.000Z"));
  assert.equal(s.limit_hits.length, 0);
  assert.equal(s.other_errors, 1);
});

test("the summary adds up by stage, model and window", () => {
  const events = dedupe(
    [
      reply({ id: "a", timestamp: "2026-11-12T08:00:00.000Z" }),
      reply({
        id: "b",
        timestamp: "2026-11-13T09:00:00.000Z",
        cwd: "/home/dev/wt/triage-watch",
      }),
      reply({
        id: "c",
        timestamp: "2026-11-13T11:00:00.000Z",
        model: "some-future-model",
      }),
    ].map(parseLine),
  );
  const s = summarise(events, prices, new Date("2026-11-13T12:00:00.000Z"));
  assert.equal(s.total.replies, 3);
  assert.equal(s.total.dollars.toFixed(2), "148.40");
  assert.equal(s.total.tokens, 15_000_000);
  assert.equal(s.last_5h.dollars.toFixed(2), "74.20"); // b, plus c at no price
  assert.equal(s.busiest_5h.tokens, 10_000_000); // b and c
  assert.deepEqual(
    s.by_stage.map((r) => [r.key, r.replies]),
    [
      ["plan", 2],
      ["triage", 1],
    ],
  );
  assert.deepEqual(s.unpriced_models, ["some-future-model"]);
  assert.match(render(s), /No limit has been hit/);
});
