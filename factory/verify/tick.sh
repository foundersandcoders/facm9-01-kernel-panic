#!/usr/bin/env bash
# One pass over open factory PRs. Decides, for each head commit, whether to wait, report a CI
# failure, review, or merge. All state is on GitHub, so this can be killed and rerun at any time.
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
. "$here/lib.sh"

# In scope: same-repo, non-draft PRs into main that the factory built (branch issue-<n>-...,
# or labelled `factory`) and that are not waiting for a person.
prs="$(gh pr list -R "$REPO" --state open --base main -L 100 \
  --json number,headRefName,headRefOid,isDraft,isCrossRepository,labels,mergeable,statusCheckRollup |
  jq -c --arg ctx "$STATUS_CONTEXT" --arg ci "$CI_CHECK" '
    .[]
    | select(.isDraft | not) | select(.isCrossRepository | not)
    | (.labels | map(.name)) as $labels
    | select((.headRefName | test("^issue-[0-9]+-")) or ($labels | index("factory")))
    | select($labels | index("blocked") | not)
    | (.statusCheckRollup // []) as $r
    | ([$r[] | select(.__typename == "CheckRun" and .name == $ci)] | last) as $check
    | {
        number, sha: .headRefOid, mergeable,
        review: ([$r[] | select(.__typename == "StatusContext" and .context == $ctx) | .state] | first // "NONE"),
        ci: (
          if $check == null or $check.status != "COMPLETED" then "PENDING"
          elif $check.conclusion == "SUCCESS" then "SUCCESS"
          else "FAILURE" end
        )
      }')"

while IFS= read -r line; do
  [ -n "$line" ] || continue
  pr="$(jq -r .number <<<"$line")" sha="$(jq -r .sha <<<"$line")"
  review="$(jq -r .review <<<"$line")" ci="$(jq -r .ci <<<"$line")"
  mergeable="$(jq -r .mergeable <<<"$line")"
  tmp="$(mktemp)"

  case "$review:$ci" in
    FAILURE:*) ;; # verdict given on this commit; waiting for a new push
    *:PENDING) ;; # CI still running
    SUCCESS:SUCCESS)
      if [ "$mergeable" = "CONFLICTING" ]; then
        printf '### Verify: changes requested\n\nApproved, but the branch now conflicts with `main`. Rebase on `main` and push; the new commit will be checked again.\n' >"$tmp"
        reject "$pr" "$sha" "Conflicts with main" "$tmp"
        log "pr=$pr sha=${sha:0:7} outcome=rejected reason=conflict"
      elif gh pr merge "$pr" -R "$REPO" --squash --delete-branch --match-head-commit "$sha" >/dev/null 2>"$tmp"; then
        log "pr=$pr sha=${sha:0:7} merged"
      else
        log "pr=$pr sha=${sha:0:7} merge failed, will retry: $(tr '\n' ' ' <"$tmp")"
      fi
      ;;
    SUCCESS:FAILURE | NONE:FAILURE | PENDING:FAILURE | ERROR:FAILURE)
      {
        echo "### Verify: changes requested"
        echo
        echo "CI failed on this commit, so no review was run."
        run_id="$(gh run list -R "$REPO" --commit "$sha" --json databaseId,conclusion --jq '[.[] | select(.conclusion == "failure")][0].databaseId // empty')"
        if [ -n "$run_id" ]; then
          echo
          echo "End of the failed step's log:"
          echo
          echo '```'
          gh run view "$run_id" -R "$REPO" --log-failed 2>/dev/null | cut -f3- | sed -E 's/^[0-9TZ:.-]+ //; s/\x1b\[[0-9;]*m//g' | tail -40 | cut -c1-300
          echo '```'
        fi
      } >"$tmp"
      reject "$pr" "$sha" "CI failed" "$tmp"
      log "pr=$pr sha=${sha:0:7} outcome=rejected reason=ci"
      ;;
    NONE:SUCCESS | PENDING:SUCCESS | ERROR:SUCCESS)
      # PENDING here means an earlier review died mid-run: only one watcher runs at a time.
      attempts="$(find "$STATE/runs" -maxdepth 1 -name "pr-$pr-${sha:0:7}-*" 2>/dev/null | wc -l)"
      if [ "$attempts" -ge 3 ]; then
        printf '### Verify: needs a person\n\nThe reviewer failed to finish %s times on this commit. This is a factory fault, not a finding about the change. Logs are in `%s` on the dev box.\n' "$attempts" "$STATE/runs" >"$tmp"
        needs_human "$pr" "$sha" "Reviewer failed repeatedly; needs a person" "$tmp"
        log "pr=$pr sha=${sha:0:7} outcome=human reason=reviewer-failed"
        rm -f "$tmp"
        continue
      fi
      bash "$here/review.sh" "$pr" "$sha" || log "pr=$pr sha=${sha:0:7} review did not complete"
      ;;
  esac
  rm -f "$tmp"
done <<<"$prs"

# Post-merge: if main's CI is red, open one issue per failing commit for triage.
main="$(gh run list -R "$REPO" --branch main --workflow CI --event push -L 1 --json conclusion,headSha,url --jq '.[0] // empty')"
if [ -n "$main" ] && [ "$(jq -r .conclusion <<<"$main")" = "failure" ]; then
  msha="$(jq -r '.headSha[0:7]' <<<"$main")"
  title="main is red at $msha"
  if [ -z "$(gh issue list -R "$REPO" --state all --search "\"$title\" in:title" --json number --jq '.[0].number // empty')" ]; then
    gh issue create -R "$REPO" --title "$title" --label bug \
      --body "CI failed on \`main\` at $msha: $(jq -r .url <<<"$main")

Opened by the verify watcher. Fix \`main\` before other work." >/dev/null
    log "main red at $msha; issue opened"
  fi
fi
