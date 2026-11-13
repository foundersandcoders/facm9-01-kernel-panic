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
- `docs/specs/` — one spec per journey, with a build order. Written by the `planner` agent, which
  also opens one issue per build step.
- GitHub issues — the backlog. Labels carry state: `ready`, `in-progress`, `blocked`. An open
  issue with none of them is untriaged.

## Current mode: solo, straight to main

Until the team decides otherwise, one orchestrator session builds alone and pushes to `main`
(GitHub PRs were unreliable on 13 Nov 2026). The PR-based flow in `docs/factory/README.md` and
the `implementer` agent in `.claude/agents/` is parked, not deleted. Verify is live: any PR from a
branch named `issue-<n>-<slug>` (or labelled `factory`) whose description says `Closes #<n>` is
checked, reviewed and merged by the watcher in `factory/verify/`. The
`triager` agent is in use: it changes issues only, so it works in either mode. The `planner` agent
is in use too: it pushes specs to `main` and opens issues. J7 (track time) is being built by hand
by the orchestrator, so the planner opens no issues for it. Hidden scenarios are not used: the
visible scenarios and the property checks in the brief are the gate.

## Rules for every change

- Work in your own git worktree, not the shared `/workspace` checkout.
- `pnpm check` must pass before you push. CI runs it plus `pnpm e2e` on `main` (the dev box
  lacks browser system libraries, so Playwright runs in CI only). Fix a red `main` first.
- Business rules live in `src/domain/` as pure functions with no framework or database imports.
- Tests name the rule and scenario they cover (`TIM-05`, `J7-02`) from the product brief.
- Every acceptance criterion gets a test. User-journey behaviour gets a Playwright test.
- Never weaken, skip or delete a test to get green.
- No secrets in the repo. Env vars go in `.env.example` (names only). Fictional data only.
- Record every assumption that goes beyond the brief in the relevant `docs/specs/` file.
