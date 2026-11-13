# Kernel Panic — software factory

@AGENTS.md

This repo is built by a software factory: an orchestrator agent dispatches worker agents that
implement GitHub issues and open PRs, which merge autonomously when green. Read
`docs/factory/README.md` for how the pipeline works.

## Stack

- Next.js 16 (App Router, `src/`, TypeScript strict, Tailwind 4), pnpm
- Supabase (`@supabase/ssr`; clients in `src/lib/supabase/`)
- Vitest + Testing Library (unit, colocated `*.test.ts(x)`), Playwright (`e2e/`)
- Deploys to Netlify from `main`

Anything not listed is undecided: pick the simplest option, and record the decision here in the
same PR.

## Source of truth

- `docs/product/` — roadmap, user journeys, design artefacts. Human-owned; never edit.
- `docs/specs/` — one spec per roadmap item, with testable acceptance criteria.
- GitHub issues — the backlog. Labels carry state: `ready`, `in-progress`, `blocked`.

## Rules for every change

- One issue per branch (`issue-<n>-<slug>`) and per PR; the PR body says `Closes #<n>`.
- Never push to `main`. Work in your own git worktree, not the shared `/workspace` checkout.
- `pnpm check` must pass before you open a PR. CI runs it plus `pnpm e2e` (the dev box lacks
  browser system libraries, so Playwright runs in CI only); a PR is done when CI is green.
- Every acceptance criterion gets a test. User-journey behaviour gets a Playwright test.
- Never weaken, skip or delete a test to get green. If a test is wrong, say why in the PR.
- No secrets in the repo. Env vars go in `.env.example` (names only).
- Stay inside the issue's scope. File a new issue for anything else you find.
- If blocked, label the issue `blocked`, comment with the reason, and stop.
