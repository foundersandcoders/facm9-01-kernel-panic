# The factory

```
docs/product  ->  docs/specs  ->  GitHub issues  ->  triage  ->  worker PRs  ->  CI + review  ->  merge  ->  Netlify
```

| Stage   | Who                 | Output                                                      |
| ------- | ------------------- | ----------------------------------------------------------- |
| Plan    | `planner` agent     | `docs/specs/<journey>.md` and one issue per build step      |
| Backlog | planner, humans     | Issues, one per spec step, bug, request or decision         |
| Triage  | `triager` agent     | Issues labelled `ready`, with `Depends on #n` where ordered |
| Build   | `implementer` agent | One PR per issue, from its own worktree                     |
| Verify  | CI + verify watcher | Green checks and an approving `factory/review` status       |
| Merge   | verify watcher      | Squash-merge, delete branch, close issue                    |

## Plan

The `planner` agent takes one journey of the brief per run (a named one, or the next without a
spec). It writes the spec with a build order, pushes it to `main`, and opens one unlabelled issue
per step for the triager. Anything that needs a person's decision becomes a `Decision:` issue
labelled `blocked` and `question`. Give it `dry-run` to see the plan without creating anything.

Nothing on GitHub runs it and the factory uses no API key. A watcher on the dev box does
(`factory/plan/`): a shell loop in its own tmux session, `factory-plan`, that wakes every minute.
When fewer than three step issues are left to build (open, not `blocked`, not `in-progress`), it
starts a fresh headless Claude Code session as the `planner` agent on the next journey without a
spec. An idle cycle is plain shell and starts no Claude session.

| Command                        | What it does                                              |
| ------------------------------ | --------------------------------------------------------- |
| `factory/plan/start.sh`        | Start the watcher (does nothing if it is already running) |
| `factory/plan/start.sh status` | Is it running, last heartbeat, last few log lines         |
| `factory/plan/start.sh stop`   | Stop it                                                   |
| `tmux attach -t factory-plan`  | Watch it; `Ctrl-b d` leaves it running                    |

The watcher keeps its own checkout, heartbeat and one log per run under `~/.factory/plan/`. What
it needs to remember is on GitHub, so it can be stopped and restarted at any point. After two
failed runs on a journey it stops and opens a `Planner failed on <journey>` issue. It does not
come back by itself after a reboot of the box: run `start.sh` again. A session can still run the
planner by hand ("run the planner on J2", or with "dry run").

## Triage

An open issue with none of `ready`, `in-progress` or `blocked` is untriaged, whoever opened it.
The `triager` agent reads each one against the brief and the specs and gives it one outcome:

| Outcome    | When                                         | What happens to the issue                     |
| ---------- | -------------------------------------------- | --------------------------------------------- |
| ready      | Traces to rules and a spec, fits one PR      | `## Triage` section with criteria; `ready`    |
| blocked    | Ambiguous, out of scope, or needs a decision | Comment with the question; `blocked`          |
| duplicate  | Another issue covers all of it               | Comment linking it; `duplicate`; closed       |
| split      | Clear but too big for one PR                 | Replaced by smaller `ready` issues; closed    |
| needs-spec | In scope, but no spec covers it              | Left unlabelled; orchestrator writes the spec |

`scripts/factory/triage-watch.sh` keeps triage running: left in a tmux session on the factory
machine, it polls GitHub every minute and runs the triager, in a headless Claude Code session, on
each untriaged issue that has changed since it last looked. It uses the machine's Claude Code
login, not an API key. How to start and stop it is at the top of the script.

The triager changes issues only, never the repo. A person answers a `blocked` issue and removes
the label to send it back to triage.

## Dispatch loop

0. When fewer than a few `ready` issues are left, run the planner for the next journey. Then run
   the triager with no issue number. For each `needs-spec` it reports, run the planner on that
   journey (or write the spec by hand), then triage those issues again.

1. Pick `ready` issues whose dependencies are closed; label them `in-progress`.
2. Run one implementer per issue in parallel.
3. The verify watcher takes each PR from there (see Verify below). When a PR gets the
   `changes-requested` label, send its latest verify comment back to an implementer.
4. The watcher merges approved PRs. Rebase the remaining open PRs.

No human gate: the verify watcher merges. Humans steer by editing `docs/product/` and issues.

## Verify

A shell loop on the dev box (`factory/verify/`, tmux session `factory-verify`) polls GitHub once a
minute. It uses the box's Claude login and no API key. All of its state is on GitHub, so it can be
stopped and restarted at any point.

**What it picks up.** Open, non-draft PRs into `main` whose branch is `issue-<n>-<slug>` or that
carry the `factory` label, and that are not `blocked`. It ignores every other PR, so people's own
PRs are never reviewed or merged by it.

**What a PR must provide.** A description containing `Closes #<n>`, where the issue holds the
acceptance criteria. Nothing else: the reviewer reads the code, not the description.

**What happens to each head commit:**

| State of the commit             | Action                                                        |
| ------------------------------- | ------------------------------------------------------------- |
| CI (`check` job) still running  | Wait                                                          |
| CI failed                       | Comment with the end of the failed log; changes requested     |
| CI green, no verdict yet        | Run the guards, then the reviewer                             |
| Verdict is failure              | Wait for a new push; every new commit starts again            |
| CI green and verdict is success | Squash-merge and delete the branch (rejected if it conflicts) |

The verdict is the commit status `factory/review` on the reviewed commit, with the findings in a
PR comment. Each rejection adds the `changes-requested` label and uses one round; after 3 rounds
the PR is labelled `blocked` for a person. Removing `blocked` lets the watcher look again.

**Guards** (`guards.sh`, deterministic, run before the reviewer):

- _Needs a person, no review:_ changes to `.github/`, `factory/`, `.claude/`, `CLAUDE.md`,
  `AGENTS.md`, `docs/product/` or `docs/factory/`. The factory does not change its own gate.
- _Rejected, no review:_ a skipped or focused test (`.skip`, `.only`, ...), or a changed check
  script in `package.json`.
- _Flagged for the reviewer:_ deleted test files, fewer assertions, lint or type suppressions,
  changed test or lint configuration, edits to an existing migration.

**Reviewer** (`review.sh`, `review-prompt.md`): a fresh headless Claude per commit, in a checkout
of the PR head, with read-only tools. It gets the diff, the issue and the guard flags, and returns
a structured verdict (`schema.json`): each acceptance criterion with whether it is implemented and
tested, plus findings. The script, not the model, decides: it approves only if the verdict is
approve, every criterion is both implemented and tested, and no finding is blocking.

**Trust.** The watcher runs its scripts and prompt from its own clone of `main`
(`~/.factory/verify/repo`), refreshed every pass, never from the PR. A PR cannot change how it is
judged.

**After merge.** If CI on `main` fails, the watcher opens one `bug` issue titled
`main is red at <sha>` for triage.

**Running it:**

```
bash factory/verify/start.sh          # start (idempotent)
bash factory/verify/start.sh status   # running? last good pass, recent log
bash factory/verify/start.sh stop
```

Logs are in `~/.factory/verify/watch.log`; each review keeps its inputs and raw verdict under
`~/.factory/verify/runs/`. Nothing restarts the watcher after a reboot: run `start.sh` again.

**Limits.** The repo has no branch protection, so the gate is a convention: anyone with push
access can still push to `main`. CI runs against `main` as it was when the PR was last pushed, so
two PRs that each pass can still break `main` together; the post-merge check catches that.

## Cost

A fourth watcher (`factory/cost/`, tmux session `factory-cost`) keeps a running picture of what the
models are being used for. It answers two questions: what would this usage cost on the API, and
has the Claude plan's limit ever been hit?

The factory runs on the box's Claude login, so nothing is billed per token. The watcher reads the
transcripts Claude Code keeps for every session on the box (`~/.claude/projects/`), headless or
interactive, and prices each model reply at the API list prices in `factory/cost/prices.json`.
Update that file when prices change. Each cycle is plain Node: it starts no Claude session, so it
uses none of the plan it is measuring.

```
bash factory/cost/start.sh          # start (idempotent)
bash factory/cost/start.sh report   # print the latest report
bash factory/cost/start.sh status   # running? last heartbeat, last few cycles
bash factory/cost/start.sh stop
```

The report is rewritten every minute at `~/.factory/cost/report.md`, with the same figures as
JSON in `summary.json` beside it:

- **Totals:** API-equivalent dollars and tokens overall, in the last 5 hours and 7 days (the two
  periods a plan is metered over), and the busiest 5 hours so far.
- **Plan limits:** every time the plan refused a request, with the usage in the 5 hours and the
  week before it. Those figures are the nearest thing there is to a measurement of where the
  limits sit; the plan does not publish them as token counts.
- **By stage, model, issue and day.** The stage comes from where a session ran: `plan` and
  `verify` from their directories under `~/.factory/`, `triage` from the triage watcher's
  checkout, `build` from an `issue-<n>-<slug>` branch (which also gives the issue number), and
  `interactive` for sessions a person is driving. Headless runs anywhere else are `other headless`.

It only reports: it does not stop anything. It cannot see sessions run on other machines, and it
does not count web search charges or anything that is not a Claude model. Nothing restarts it
after a reboot: run `start.sh` again. Its logic is tested by `node --test factory/cost/test.mjs`,
which CI runs.
