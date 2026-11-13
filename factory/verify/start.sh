#!/usr/bin/env bash
# Starts, stops or reports on the verify watcher. Usage: start.sh [start|stop|status]
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
. "$here/lib.sh"
session="factory-verify"

case "${1:-start}" in
  start)
    mkdir -p "$STATE"
    [ -d "$TRUSTED/.git" ] || gh repo clone "$REPO" "$TRUSTED" -- -q
    git -C "$TRUSTED" fetch -q origin main && git -C "$TRUSTED" reset -q --hard origin/main
    if tmux has-session -t "$session" 2>/dev/null; then
      echo "already running (tmux session $session)"
    else
      tmux new-session -d -s "$session" "bash '$TRUSTED/factory/verify/watch.sh'"
      echo "started: tmux attach -t $session, log at $STATE/watch.log"
    fi
    ;;
  stop)
    tmux kill-session -t "$session" 2>/dev/null && echo stopped || echo "not running"
    ;;
  status)
    tmux has-session -t "$session" 2>/dev/null && echo "running" || echo "NOT running"
    echo "last good pass: $(cat "$STATE/heartbeat" 2>/dev/null || echo never)"
    tail -n "${2:-15}" "$STATE/watch.log" 2>/dev/null || true
    ;;
  *) echo "usage: start.sh [start|stop|status]" && exit 2 ;;
esac
