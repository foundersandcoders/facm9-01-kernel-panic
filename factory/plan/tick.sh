#!/usr/bin/env bash
# One cycle of the planner's watcher: decide whether a journey needs planning and, if so, run the
# planner agent on it in a fresh headless Claude Code session. The deciding is plain shell, so an
# idle cycle costs nothing; Claude is only started when there is a journey to plan.
#
# Everything it needs to remember is on GitHub (specs on main, issues), so it can be stopped and
# started at any point. Run by watch.sh from the factory's own checkout, never by hand in a
# working tree: it resets the checkout it runs in.
set -u

STATE="${FACTORY_PLAN_HOME:-$HOME/.factory/plan}"
CHECKOUT="$STATE/checkout"
# Journeys in the brief's build order ("The eight journeys" in docs/product/product-brief.md).
JOURNEYS="${FACTORY_PLAN_JOURNEYS:-J1 J2 J6 J7 J3 J4 J5 J8}"
# Journeys the planner leaves alone because they are being built by hand (see CLAUDE.md).
SKIP="${FACTORY_PLAN_SKIP:-J7}"
# Plan the next journey when fewer than this many step issues are left to build.
LOW_WATER="${FACTORY_PLAN_LOW_WATER:-3}"
# Give up on a journey after this many failed runs, and ask a person.
MAX_TRIES=2
TIMEOUT="${FACTORY_PLAN_TIMEOUT:-45m}"

log() { echo "$(date -u +%FT%TZ) $*"; }

cd "$CHECKOUT" || exit 1

issues=$(gh issue list --state all --limit 500 --json number,title,state,labels) || {
  log "could not list issues; skipping this cycle"
  exit 0
}

has_spec() { ls docs/specs/ 2> /dev/null | grep -qi "^$1-"; }
hand_built() { case " $SKIP " in *" $1 "*) return 0 ;; *) return 1 ;; esac }
step_issues() { jq --arg j "$1" '[.[] | select(.title | test("^" + $j + " step "))] | length' <<< "$issues"; }

# Step issues that are open and neither blocked nor already being built.
buildable=$(jq '[.[] | select(.state == "OPEN" and (.title | test("^J[0-9]+ step "))
  and ((.labels | map(.name)) as $l | ($l | index("blocked") | not) and ($l | index("in-progress") | not)))]
  | length' <<< "$issues")

# Pick a journey. A spec with no step issues means a run died half way: finish that first.
# Otherwise plan the next journey without a spec, but only when the backlog is running low.
target=""
for j in $JOURNEYS; do
  if hand_built "$j"; then continue; fi
  if has_spec "$j"; then
    if [ "$(step_issues "$j")" -eq 0 ]; then
      target=$j
      break
    fi
  else
    if [ "$buildable" -lt "$LOW_WATER" ]; then target=$j; fi
    break
  fi
done

if [ -z "$target" ]; then exit 0; fi

# FACTORY_PLAN_DRY_RUN=1 runs the planner once in dry-run mode: it creates nothing on GitHub.
if [ -n "${FACTORY_PLAN_DRY_RUN:-}" ]; then
  log "dry run of $target"
  git reset -q --hard origin/main && git clean -qfd
  pnpm install --frozen-lockfile > /dev/null 2>&1
  FACTORY_WORKTREE="$CHECKOUT" timeout "$TIMEOUT" claude -p --agent planner --permission-mode auto \
    "$target dry-run. FACTORY_WORKTREE is set: you are already in your own checkout of main at $CHECKOUT."
  git reset -q --hard origin/main && git clean -qfd
  exit 0
fi

tries_file="$STATE/tries-$target"
tries=$(cat "$tries_file" 2> /dev/null || echo 0)
if [ "$tries" -ge "$MAX_TRIES" ]; then exit 0; fi

log "planning $target ($buildable buildable step issues left, attempt $((tries + 1)))"
echo $((tries + 1)) > "$tries_file"

git reset -q --hard origin/main && git clean -qfd
pnpm install --frozen-lockfile > /dev/null 2>&1 || log "pnpm install failed; the planner will try again"

run_log="$STATE/logs/$(date -u +%Y%m%dT%H%M%SZ)-$target.log"
FACTORY_WORKTREE="$CHECKOUT" timeout "$TIMEOUT" claude -p \
  --agent planner \
  --permission-mode auto \
  "$target. FACTORY_WORKTREE is set: you are already in your own checkout of main at $CHECKOUT." \
  > "$run_log" 2>&1
status=$?

git fetch -q origin && git checkout -q --detach origin/main
issues=$(gh issue list --state all --limit 500 --json number,title,state,labels)
if has_spec "$target" && [ "$(step_issues "$target")" -gt 0 ]; then
  log "planned $target: $(step_issues "$target") step issues; log in $run_log"
  rm -f "$tries_file"
  exit 0
fi

log "planning $target failed (exit $status); log in $run_log"
if [ "$((tries + 1))" -ge "$MAX_TRIES" ]; then
  title="Planner failed on $target"
  if [ "$(jq --arg t "$title" '[.[] | select(.title == $t and .state == "OPEN")] | length' <<< "$issues")" -eq 0 ]; then
    gh issue create --title "$title" --label blocked --body "The planner's watcher ran the planner on $target $MAX_TRIES times and no spec with step issues came out. It has stopped trying.

The last lines of the run log on the dev box (\`$run_log\`):

\`\`\`
$(tail -n 20 "$run_log")
\`\`\`

To try again, fix the cause and delete \`$tries_file\` on the dev box." > /dev/null &&
      log "opened an issue: $title"
  fi
fi
