#!/usr/bin/env bash
# The planner's watcher. Runs for ever in its own tmux session (see start.sh) and wakes once a
# minute. It stays tiny on purpose: every cycle it updates its own checkout and runs tick.sh from
# it, so changes to the factory pushed to main take effect without restarting anything.
set -u

STATE="${FACTORY_PLAN_HOME:-$HOME/.factory/plan}"
CHECKOUT="$STATE/checkout"
INTERVAL="${FACTORY_PLAN_INTERVAL:-60}"
mkdir -p "$STATE/logs"

while true; do
  date -u +%FT%TZ > "$STATE/heartbeat"
  if git -C "$CHECKOUT" fetch -q origin 2>> "$STATE/watch.log" &&
    git -C "$CHECKOUT" checkout -q --detach origin/main 2>> "$STATE/watch.log"; then
    # One planner at a time, on this box at least.
    flock -n "$STATE/lock" bash "$CHECKOUT/factory/plan/tick.sh" 2>&1 | tee -a "$STATE/watch.log"
  else
    echo "$(date -u +%FT%TZ) could not update the checkout; trying again" | tee -a "$STATE/watch.log"
  fi
  sleep "$INTERVAL"
done
