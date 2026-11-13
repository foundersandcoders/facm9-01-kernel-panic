# The factory

```
docs/product  ->  docs/specs  ->  GitHub issues  ->  triage  ->  worker PRs  ->  CI + review  ->  merge  ->  Netlify
```

| Stage   | Who                   | Output                                                      |
| ------- | --------------------- | ----------------------------------------------------------- |
| Plan    | `planner` agent       | `docs/specs/<journey>.md` and one issue per build step      |
| Backlog | planner, humans       | Issues, one per spec step, bug, request or decision         |
| Triage  | `triager` agent       | Issues labelled `ready`, with `Depends on #n` where ordered |
| Build   | `implementer` agent   | One PR per issue, from its own worktree                     |
| Verify  | CI + `reviewer` agent | Green checks and `VERDICT: approve` from a non-author agent |
| Merge   | orchestrator          | Squash-merge, delete branch, close issue                    |

## Plan

The `planner` agent takes one journey of the brief per run (a named one, or the next without a
spec). It writes the spec with a build order, pushes it to `main`, and opens one unlabelled issue
per step for the triager. Anything that needs a person's decision becomes a `Decision:` issue
labelled `blocked` and `question`. Give it `dry-run` to see the plan without creating anything.

A Claude Code session on the dev box runs it: nothing on GitHub does, and the factory uses no API
key. The orchestrator runs it as step 0 of the dispatch loop, then runs the triager on the issues
it opened.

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
3. For each PR: wait for CI, run a reviewer. On `changes-requested` or red CI, send the findings
   back to an implementer (max 3 rounds, then label `blocked`).
4. Merge when CI is green and the verdict is approve. Rebase the remaining open PRs.

No human gate: the orchestrator merges. Humans steer by editing `docs/product/` and issues.
