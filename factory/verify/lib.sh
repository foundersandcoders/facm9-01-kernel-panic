#!/usr/bin/env bash
# Shared settings for the verify stage. Sourced, not run.
set -euo pipefail

REPO="${FACTORY_REPO:-foundersandcoders/facm9-01-kernel-panic}"
STATE="${FACTORY_VERIFY_STATE:-$HOME/.factory/verify}"
TRUSTED="$STATE/repo" # a clone that only ever holds origin/main; scripts and prompts run from here
STATUS_CONTEXT="factory/review"
CI_CHECK="check" # the job in .github/workflows/ci.yml that must pass
MAX_ROUNDS="${FACTORY_VERIFY_MAX_ROUNDS:-3}"
REVIEW_TIMEOUT="${FACTORY_VERIFY_TIMEOUT:-25m}"
ROUND_MARKER="<!-- factory-verify:round -->"

# Files a factory PR may not change: the gate itself, the agents' rules, and human-owned docs.
PROTECTED_PATHS='^(\.github/|factory/|\.claude/|CLAUDE\.md$|AGENTS\.md$|docs/product/|docs/factory/)'

mkdir -p "$STATE/runs" "$STATE/wt"

log() { printf '%s %s\n' "$(date -u +%FT%TZ)" "$*"; }

set_status() { # sha state description
  gh api "repos/$REPO/statuses/$1" -f state="$2" -f context="$STATUS_CONTEXT" \
    -f description="${3:0:140}" >/dev/null
}

rounds_used() { # pr
  gh api "repos/$REPO/issues/$1/comments" --paginate \
    --jq ".[] | select(.body | contains(\"$ROUND_MARKER\")) | .id" | wc -l
}

# Posts findings, marks the commit as failed, and blocks the PR once it has used its rounds.
reject() { # pr sha description body-file
  local pr="$1" sha="$2" desc="$3" body="$4" used
  { cat "$body"; printf '\n\n_Reviewed commit %s._\n%s\n' "${sha:0:7}" "$ROUND_MARKER"; } |
    gh pr comment "$pr" -R "$REPO" --body-file - >/dev/null
  set_status "$sha" failure "$desc"
  used="$(rounds_used "$pr")"
  if [ "$used" -ge "$MAX_ROUNDS" ]; then
    gh pr edit "$pr" -R "$REPO" --add-label blocked --remove-label changes-requested >/dev/null
    gh pr comment "$pr" -R "$REPO" --body \
      "Verify has rejected this PR $used times. It is now \`blocked\` and needs a person. Remove the label to let verify look again." >/dev/null
    log "pr=$pr blocked after $used rounds"
  else
    gh pr edit "$pr" -R "$REPO" --add-label changes-requested >/dev/null
  fi
}

# Sends a PR to a person without spending a round.
needs_human() { # pr sha description body-file
  gh pr comment "$1" -R "$REPO" --body-file "$4" >/dev/null
  set_status "$2" failure "$3"
  gh pr edit "$1" -R "$REPO" --add-label blocked >/dev/null
}
