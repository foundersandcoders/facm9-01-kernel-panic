#!/usr/bin/env node
// One cycle of the cost watcher: read the Claude Code transcripts on this box, work out what the
// usage would cost on the API and whether the plan's limits were hit, and write the report.
// Plain Node with no dependencies and no Claude session, so running it costs nothing.
//
//   node factory/cost/report.mjs            write the report and print a one-line summary
//   node factory/cost/report.mjs --print    also print the whole report
//
// It only reads transcripts. A transcript that has not changed since the last cycle is not read
// again: what was found in it is kept in cache.json.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { dedupe, parseLine, render, summarise } from "./lib.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const STATE =
  process.env.FACTORY_COST_HOME ?? join(homedir(), ".factory", "cost");
const TRANSCRIPTS =
  process.env.FACTORY_COST_TRANSCRIPTS ??
  join(homedir(), ".claude", "projects");
const CACHE_VERSION = 1;

function transcripts(dir) {
  const found = [];
  if (!existsSync(dir)) return found;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...transcripts(path));
    else if (entry.name.endsWith(".jsonl")) found.push(path);
  }
  return found;
}

function save(path, text) {
  writeFileSync(`${path}.tmp`, text);
  renameSync(`${path}.tmp`, path); // never leave a half-written report for someone to read
}

mkdirSync(STATE, { recursive: true });
const cachePath = join(STATE, "cache.json");
let cache = { version: CACHE_VERSION, files: {} };
try {
  const old = JSON.parse(readFileSync(cachePath, "utf8"));
  if (old.version === CACHE_VERSION) cache = old;
} catch {
  // no cache yet, or an unreadable one: read everything again
}

const files = {};
let reread = 0;
for (const path of transcripts(TRANSCRIPTS)) {
  const { size, mtimeMs } = statSync(path);
  const kept = cache.files[path];
  if (kept && kept.size === size && kept.mtimeMs === mtimeMs) {
    files[path] = kept;
    continue;
  }
  reread += 1;
  const events = [];
  for (const line of readFileSync(path, "utf8").split("\n")) {
    if (!line) continue;
    const event = parseLine(line);
    if (event) events.push(event);
  }
  files[path] = { size, mtimeMs, events: dedupe(events) };
}
save(cachePath, JSON.stringify({ version: CACHE_VERSION, files }));

const prices = JSON.parse(readFileSync(join(here, "prices.json"), "utf8"));
const events = dedupe(Object.values(files).flatMap((f) => f.events));
const summary = summarise(events, prices, new Date());
const report = render(summary);
save(join(STATE, "summary.json"), JSON.stringify(summary, null, 2));
save(join(STATE, "report.md"), report);

if (process.argv.includes("--print")) console.log(report);
console.log(
  `${summary.generated} $${summary.total.dollars.toFixed(2)} API-equivalent so far, ` +
    `$${summary.last_5h.dollars.toFixed(2)} in the last 5h, ${summary.limit_hits.length} limit hit(s); ` +
    `${Object.keys(files).length} transcripts, ${reread} read this cycle`,
);
