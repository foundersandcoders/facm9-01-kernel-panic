# The factory

```
docs/product  ->  docs/specs  ->  GitHub issues  ->  triage  ->  worker PRs  ->  CI + review  ->  merge  ->  Netlify
```

| Stage   | Who                   | Output                                                      |
| ------- | --------------------- | ----------------------------------------------------------- |
| Spec    | orchestrator          | `docs/specs/<item>.md` with acceptance criteria             |
| Backlog | orchestrator, humans  | Issues, one per spec step, bug or request                   |
| Triage  | `triager` agent       | Issues labelled `ready`, with `Depends on #n` where ordered |
| Build   | `implementer` agent   | One PR per issue, from its own worktree                     |
| Verify  | CI + `reviewer` agent | Green checks and `VERDICT: approve` from a non-author agent |
| Merge   | orchestrator          | Squash-merge, delete branch, close issue                    |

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

The triager changes issues only, never the repo. A person answers a `blocked` issue and removes
the label to send it back to triage.

## Dispatch loop

0. Run the triager with no issue number. Write a spec for each `needs-spec` it reports, then run
   it again on those issues.

1. Pick `ready` issues whose dependencies are closed; label them `in-progress`.
2. Run one implementer per issue in parallel.
3. For each PR: wait for CI, run a reviewer. On `changes-requested` or red CI, send the findings
   back to an implementer (max 3 rounds, then label `blocked`).
4. Merge when CI is green and the verdict is approve. Rebase the remaining open PRs.

No human gate: the orchestrator merges. Humans steer by editing `docs/product/` and issues.
