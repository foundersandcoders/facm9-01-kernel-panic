# The factory

```
docs/product  ->  docs/specs  ->  GitHub issues  ->  worker PRs  ->  CI + review  ->  merge  ->  Netlify
```

| Stage   | Who                   | Output                                                      |
| ------- | --------------------- | ----------------------------------------------------------- |
| Spec    | orchestrator          | `docs/specs/<item>.md` with acceptance criteria             |
| Backlog | orchestrator          | Issues labelled `ready`, with `Depends on #n` where ordered |
| Build   | `implementer` agent   | One PR per issue, from its own worktree                     |
| Verify  | CI + `reviewer` agent | Green checks and `VERDICT: approve` from a non-author agent |
| Merge   | orchestrator          | Squash-merge, delete branch, close issue                    |

## Dispatch loop

1. Pick `ready` issues whose dependencies are closed; label them `in-progress`.
2. Run one implementer per issue in parallel.
3. For each PR: wait for CI, run a reviewer. On `changes-requested` or red CI, send the findings
   back to an implementer (max 3 rounds, then label `blocked`).
4. Merge when CI is green and the verdict is approve. Rebase the remaining open PRs.

No human gate: the orchestrator merges. Humans steer by editing `docs/product/` and issues.
