#!/usr/bin/env bash
# Starts the cost watcher in its own tmux session, `factory-cost`, and leaves it running.
# Safe to run again: it does nothing if the watcher is already up.
#
#   factory/cost/start.sh           start it
#   factory/cost/start.sh report    print the latest report (works whether or not it is running)
#   factory/cost/start.sh status    is it running, and what did it last find?
#   factory/cost/start.sh stop      stop it
#   tmux attach -t factory-cost     watch it (Ctrl-b d to leave it running)
set -eu

SESSION=factory-cost
STATE="${FACTORY_COST_HOME:-$HOME/.factory/cost}"
CHECKOUT="$STATE/checkout"
REF="${FACTORY_COST_REF:-origin/main}"
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(git -C "$HERE" rev-parse --show-toplevel)"

case "${1:-start}" in
  report)
    node "$HERE/report.mjs" --print
    ;;
  status)
    if tmux has-session -t "$SESSION" 2> /dev/null; then echo "running"; else echo "not running"; fi
    echo "last heartbeat: $(cat "$STATE/heartbeat" 2> /dev/null || echo never)"
    tail -n 3 "$STATE/watch.log" 2> /dev/null || true
    ;;
  stop)
    tmux kill-session -t "$SESSION" 2> /dev/null && echo "stopped" || echo "not running"
    ;;
  start)
    if tmux has-session -t "$SESSION" 2> /dev/null; then
      echo "already running (tmux attach -t $SESSION)"
      exit 0
    fi
    mkdir -p "$STATE"
    # The watcher gets its own checkout, so it never touches anyone's working tree.
    git -C "$REPO" fetch -q origin
    if [ ! -e "$CHECKOUT/.git" ]; then
      git -C "$REPO" worktree add -q --detach "$CHECKOUT" "$REF"
    fi
    git -C "$CHECKOUT" checkout -q --detach "$REF"
    # tmux does not hand this shell's environment to the new session, so pass the watcher's
    # settings (FACTORY_COST_*) across explicitly.
    settings=()
    while IFS= read -r line; do settings+=(-e "$line"); done < <(env | grep '^FACTORY_COST_' || true)
    tmux new-session -d -s "$SESSION" -c "$CHECKOUT" "${settings[@]}" "bash $CHECKOUT/factory/cost/watch.sh"
    echo "started (tmux attach -t $SESSION); report: $STATE/report.md"
    ;;
  *)
    echo "usage: $0 [start|report|status|stop]" >&2
    exit 2
    ;;
esac
