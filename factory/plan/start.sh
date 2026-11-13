#!/usr/bin/env bash
# Starts the planner's watcher in its own tmux session, `factory-plan`, and leaves it running.
# Safe to run again: it does nothing if the watcher is already up.
#
#   factory/plan/start.sh           start it
#   factory/plan/start.sh status    is it running, and what did it last do?
#   factory/plan/start.sh stop      stop it
#   tmux attach -t factory-plan     watch it (Ctrl-b d to leave it running)
set -eu

SESSION=factory-plan
STATE="${FACTORY_PLAN_HOME:-$HOME/.factory/plan}"
CHECKOUT="$STATE/checkout"
REPO="$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"

case "${1:-start}" in
  status)
    if tmux has-session -t "$SESSION" 2> /dev/null; then echo "running"; else echo "not running"; fi
    echo "last heartbeat: $(cat "$STATE/heartbeat" 2> /dev/null || echo never)"
    tail -n 5 "$STATE/watch.log" 2> /dev/null || true
    ;;
  stop)
    tmux kill-session -t "$SESSION" 2> /dev/null && echo "stopped" || echo "not running"
    ;;
  start)
    if tmux has-session -t "$SESSION" 2> /dev/null; then
      echo "already running (tmux attach -t $SESSION)"
      exit 0
    fi
    mkdir -p "$STATE/logs"
    # The watcher gets its own checkout, so it never touches anyone's working tree.
    if [ ! -e "$CHECKOUT/.git" ]; then
      git -C "$REPO" fetch -q origin
      git -C "$REPO" worktree add -q --detach "$CHECKOUT" origin/main
    fi
    git -C "$CHECKOUT" fetch -q origin
    git -C "$CHECKOUT" checkout -q --detach origin/main
    # tmux does not hand this shell's environment to the new session, so pass the watcher's
    # settings (FACTORY_PLAN_*) across explicitly.
    settings=()
    while IFS= read -r line; do settings+=(-e "$line"); done < <(env | grep '^FACTORY_PLAN_' || true)
    tmux new-session -d -s "$SESSION" -c "$CHECKOUT" "${settings[@]}" "bash $CHECKOUT/factory/plan/watch.sh"
    echo "started (tmux attach -t $SESSION)"
    ;;
  *)
    echo "usage: $0 [start|status|stop]" >&2
    exit 2
    ;;
esac
