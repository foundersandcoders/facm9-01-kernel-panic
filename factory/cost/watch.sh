#!/usr/bin/env bash
# The cost watcher. Runs for ever in its own tmux session (see start.sh) and wakes once a minute.
# Every cycle it updates its own checkout and runs report.mjs from it, so a change to the prices or
# the report pushed to main takes effect without restarting anything. It never starts a Claude
# session, so it uses none of the plan it is measuring.
set -u

STATE="${FACTORY_COST_HOME:-$HOME/.factory/cost}"
CHECKOUT="$STATE/checkout"
INTERVAL="${FACTORY_COST_INTERVAL:-60}"
REF="${FACTORY_COST_REF:-origin/main}"
mkdir -p "$STATE"

while true; do
  date -u +%FT%TZ > "$STATE/heartbeat"
  git -C "$CHECKOUT" fetch -q origin 2>> "$STATE/watch.log" &&
    git -C "$CHECKOUT" checkout -q --detach "$REF" 2>> "$STATE/watch.log" ||
    echo "$(date -u +%FT%TZ) could not update the checkout; using the last one" >> "$STATE/watch.log"
  # The newest line is the current state; keep the log from growing for ever.
  node "$CHECKOUT/factory/cost/report.mjs" 2>&1 | tee -a "$STATE/watch.log"
  tail -n 2000 "$STATE/watch.log" > "$STATE/watch.log.tmp" && mv "$STATE/watch.log.tmp" "$STATE/watch.log"
  sleep "$INTERVAL"
done
