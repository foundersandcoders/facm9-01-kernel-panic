#!/usr/bin/env bash
# Reviews one PR at one commit and records the verdict. Usage: review.sh <pr-number> <head-sha>
# Runs from the trusted clone, never from the PR's own checkout.
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
. "$here/lib.sh"

pr="$1" sha="$2"
run="$STATE/runs/pr-$pr-${sha:0:7}-$(date -u +%H%M%S)"
wt="$STATE/wt/pr-$pr"
mkdir -p "$run" "$STATE/wt"
log "pr=$pr sha=${sha:0:7} review starts; run dir $run"
set_status "$sha" pending "Review in progress"

cleanup() { git -C "$TRUSTED" worktree remove --force "$wt" >/dev/null 2>&1 || true; }
trap cleanup EXIT
cleanup
git -C "$TRUSTED" fetch -q origin "$sha" 2>/dev/null || git -C "$TRUSTED" fetch -q origin "pull/$pr/head"
git -C "$TRUSTED" worktree add -q --detach "$wt" "$sha"
base="$(git -C "$TRUSTED" merge-base origin/main "$sha")"

gh pr view "$pr" -R "$REPO" --json number,title,body,author,headRefName >"$run/pr.json"

# 1. Deterministic guards.
bash "$here/guards.sh" "$wt" "$base" "$sha" >"$run/guards.tsv"
bullets() { awk -F'\t' -v l="$1" '$1 == l { print "- " $2 }' "$run/guards.tsv"; }

if grep -q '^human' "$run/guards.tsv"; then
  {
    echo "### Verify: needs a person"
    echo
    echo "This PR changes files the factory may not change on its own (the gate, agent rules, or human-owned docs), so no review was run and it will not merge automatically."
    echo
    bullets human
    echo
    echo "A person can merge it by hand, or move those changes to a separate PR and remove the \`blocked\` label."
  } >"$run/comment.md"
  needs_human "$pr" "$sha" "Changes protected files; needs a person" "$run/comment.md"
  log "pr=$pr sha=${sha:0:7} outcome=human"
  exit 0
fi

issue="$(jq -r '.body // ""' "$run/pr.json" | grep -oiE '\b(close[sd]?|fix(e[sd])?|resolve[sd]?)\s+#[0-9]+' | grep -oE '[0-9]+' | head -1 || true)"
if [ -z "$issue" ]; then
  printf '### Verify: changes requested\n\nThe PR description must name the issue it closes, as `Closes #<number>`, so the change can be checked against its acceptance criteria.\n' >"$run/comment.md"
  reject "$pr" "$sha" "No linked issue" "$run/comment.md"
  log "pr=$pr sha=${sha:0:7} outcome=rejected reason=no-issue"
  exit 0
fi

if grep -q '^hard' "$run/guards.tsv"; then
  {
    echo "### Verify: changes requested"
    echo
    echo "Rejected by automatic checks before review:"
    echo
    bullets hard
  } >"$run/comment.md"
  reject "$pr" "$sha" "Rejected by automatic checks" "$run/comment.md"
  log "pr=$pr sha=${sha:0:7} outcome=rejected reason=guards"
  exit 0
fi

# 2. Agent review: fresh context, read-only tools, structured verdict.
mkdir -p "$wt/.factory-review"
cp "$run/pr.json" "$wt/.factory-review/pr.json"
gh issue view "$issue" -R "$REPO" --json number,title,body,labels >"$wt/.factory-review/issue.json"
git -C "$wt" diff "$base" "$sha" >"$wt/.factory-review/diff.patch"
bullets flag >"$wt/.factory-review/guards.txt"

set +e
(
  cd "$wt" &&
    timeout "$REVIEW_TIMEOUT" claude -p "$(cat "$here/review-prompt.md")" \
      --tools "Read,Grep,Glob" \
      --output-format json \
      --json-schema "$(cat "$here/schema.json")" \
      --no-session-persistence \
      </dev/null >"$run/claude.json" 2>"$run/claude.err"
)
rc=$?
set -e

verdict="$(jq -e '.structured_output' "$run/claude.json" 2>/dev/null || true)"
if [ "$rc" -ne 0 ] || [ -z "$verdict" ] || [ "$verdict" = "null" ]; then
  # The reviewer failed, not the PR. Leave no verdict so the next tick tries again.
  set_status "$sha" error "Reviewer did not finish (exit $rc); will retry"
  log "pr=$pr sha=${sha:0:7} outcome=reviewer-error rc=$rc"
  exit 1
fi
printf '%s\n' "$verdict" >"$run/verdict.json"

# The script decides, not the model's verdict word alone.
approve="$(jq -r '
  (.verdict == "approve")
  and ((.findings | map(select(.severity == "blocking")) | length) == 0)
  and ((.criteria | length) > 0)
  and (.criteria | all(.implemented and .tested))' "$run/verdict.json")"

{
  if [ "$approve" = "true" ]; then echo "### Verify: approved"; else echo "### Verify: changes requested"; fi
  echo
  jq -r '.summary' "$run/verdict.json"
  echo
  echo "| Criterion | Implemented | Tested | Evidence |"
  echo "| --- | --- | --- | --- |"
  jq -r '.criteria[] | "| \(.criterion) | \(if .implemented then "yes" else "**no**" end) | \(if .tested then "yes" else "**no**" end) | \(.evidence) |" | gsub("\n"; " ")' "$run/verdict.json"
  if [ "$(jq '.findings | length' "$run/verdict.json")" -gt 0 ]; then
    echo
    echo "**Findings**"
    echo
    jq -r '.findings[] | "- **\(.severity)** `\(.file):\(.line)` \(.problem | gsub("\n"; " "))"' "$run/verdict.json"
  fi
  if [ -s "$wt/.factory-review/guards.txt" ]; then
    echo
    echo "**Flags from automatic checks** (assessed above)"
    echo
    cat "$wt/.factory-review/guards.txt"
  fi
} >"$run/comment.md"

if [ "$approve" = "true" ]; then
  { cat "$run/comment.md"; printf '\n\n_Reviewed commit %s._\n' "${sha:0:7}"; } |
    gh pr comment "$pr" -R "$REPO" --body-file - >/dev/null
  gh pr edit "$pr" -R "$REPO" --remove-label changes-requested >/dev/null 2>&1 || true
  set_status "$sha" success "Approved by the factory reviewer"
  log "pr=$pr sha=${sha:0:7} outcome=approved"
else
  reject "$pr" "$sha" "Changes requested by the factory reviewer" "$run/comment.md"
  log "pr=$pr sha=${sha:0:7} outcome=rejected reason=review"
fi
