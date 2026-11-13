#!/usr/bin/env bash
# Polls GitHub for untriaged issues and runs the triager agent on them in a headless Claude Code
# session. Uses the Claude Code login on this machine: no API key.
#
# Start it from a checkout it can own (it resets that checkout to origin/main every cycle):
#
#   git worktree add --detach ~/wt/triage-watch origin/main
#   tmux new-session -d -s triage-watch -c ~/wt/triage-watch scripts/factory/triage-watch.sh
#
# Watch it with `tmux attach -t triage-watch`; stop it with `tmux kill-session -t triage-watch`.
#
# An issue is triaged when it is open, has none of ready / in-progress / blocked, and has changed
# since this watcher last triaged it. So a needs-spec issue, which stays unlabelled, is not
# triaged again every cycle: comment on it (or edit it) once its spec exists.

set -uo pipefail

INTERVAL="${TRIAGE_INTERVAL:-60}" # seconds between polls
RUN_TIMEOUT="${TRIAGE_TIMEOUT:-15m}" # limit for one triage run
STATE_DIR="${TRIAGE_STATE_DIR:-${XDG_STATE_HOME:-$HOME/.local/state}/factory-triage}"
SEEN="$STATE_DIR/seen" # lines of "<issue number> <updatedAt when last triaged>"
LOG="$STATE_DIR/triage.log"

ALLOWED_TOOLS=(
  Read Glob Grep
  "Bash(gh issue view:*)" "Bash(gh issue list:*)" "Bash(gh issue comment:*)"
  "Bash(gh issue edit:*)" "Bash(gh issue close:*)" "Bash(gh issue create:*)"
  "Bash(gh label list:*)"
)

log() { printf '%s %s\n' "$(date -u +%FT%TZ)" "$*" | tee -a "$LOG"; }

untriaged() {
  gh issue list --state open --limit 100 \
    --search "-label:ready -label:in-progress -label:blocked" \
    --json number,updatedAt --jq '.[] | "\(.number) \(.updatedAt)"'
}

# Issue numbers whose "<number> <updatedAt>" line is not already in the seen file.
pending() { untriaged | grep -vxFf "$SEEN" | cut -d' ' -f1; }

remember() {
  local n="$1" stamp
  stamp="$(gh issue view "$n" --json updatedAt --jq .updatedAt)" || return
  grep -v "^$n " "$SEEN" >"$SEEN.tmp" || true
  echo "$n $stamp" >>"$SEEN.tmp"
  mv "$SEEN.tmp" "$SEEN"
}

triage() {
  local n="$1"
  log "issue #$n: triage starting"
  if timeout "$RUN_TIMEOUT" claude -p \
    "Triage issue #$n in this repository, and only that issue. Change it with gh issue commands; you cannot edit files." \
    --agent triager --allowedTools "${ALLOWED_TOOLS[@]}" </dev/null 2>&1 | tee -a "$LOG"; then
    remember "$n"
    log "issue #$n: triage finished"
  else
    log "issue #$n: triage failed; it will be tried again next cycle"
  fi
}

main() {
  mkdir -p "$STATE_DIR"
  touch "$SEEN"
  log "watching for untriaged issues every ${INTERVAL}s (log: $LOG)"
  while true; do
    # Stay on the latest triager instructions, brief and specs.
    git fetch -q origin && git checkout -q --detach origin/main ||
      log "could not update to origin/main; using the checkout as it is"
    for n in $(pending); do
      triage "$n"
    done
    sleep "$INTERVAL"
  done
}

main "$@"
