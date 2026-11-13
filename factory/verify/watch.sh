#!/usr/bin/env bash
# The verify loop. Start it with start.sh; it expects to run from the trusted clone.
set -uo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
. "$here/lib.sh"
set +e
interval="${FACTORY_VERIFY_INTERVAL:-60}"

mkdir -p "$STATE"
exec 9>"$STATE/lock"
flock -n 9 || { echo "verify watcher is already running"; exit 1; }

log "watcher started, every ${interval}s, repo $REPO" | tee -a "$STATE/watch.log"
while :; do
  # Always run the scripts as they are on main, never as a PR would like them to be.
  git -C "$TRUSTED" fetch -q origin main && git -C "$TRUSTED" reset -q --hard origin/main
  if bash "$TRUSTED/factory/verify/tick.sh" >>"$STATE/watch.log" 2>&1; then
    date -u +%FT%TZ >"$STATE/heartbeat"
  else
    log "tick failed (see above)" >>"$STATE/watch.log"
  fi
  sleep "$interval"
done
