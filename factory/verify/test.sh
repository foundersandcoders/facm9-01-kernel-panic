#!/usr/bin/env bash
# Tests for guards.sh, against throwaway git repositories. Run: bash factory/verify/test.sh
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
fails=0

# case <name> <expected regex, or NONE> <setup commands run in the repo on a branch>
case_() {
  local name="$1" want="$2" setup="$3" dir out
  dir="$(mktemp -d)"
  (
    cd "$dir" && git init -q -b main . && git config user.email t@example.com && git config user.name t
    mkdir -p src e2e supabase/migrations
    printf 'import { expect, test } from "vitest";\ntest("a", () => {\n  expect(1).toBe(1);\n  expect(2).toBe(2);\n});\n' >src/a.test.ts
    printf 'export const a = 1;\n' >src/a.ts
    printf '{\n  "scripts": {\n    "test": "vitest run",\n    "dev": "next dev"\n  }\n}\n' >package.json
    printf 'create table t ();\n' >supabase/migrations/1_first.sql
    printf '# rules\n' >CLAUDE.md
    git add -A && git commit -qm base && git checkout -qb change
    eval "$setup"
    git add -A && git commit -qm change
  ) >/dev/null
  out="$(bash "$here/guards.sh" "$dir" main change)"
  if { [ "$want" = NONE ] && [ -z "$out" ]; } || { [ "$want" != NONE ] && grep -qE "$want" <<<"$out"; }; then
    echo "ok   $name"
  else
    echo "FAIL $name: wanted /$want/, got: ${out:-<nothing>}"
    fails=$((fails + 1))
  fi
  rm -rf "$dir"
}

case_ "a normal change raises nothing" NONE \
  'printf "export const b = 2;\n" >src/b.ts; printf "import { expect, test } from \"vitest\";\ntest(\"b\", () => expect(2).toBe(2));\n" >src/b.test.ts'
case_ "factory files need a person" '^human.*CLAUDE\.md' 'echo more >>CLAUDE.md'
case_ "CI workflow needs a person" '^human.*\.github/workflows/ci\.yml' 'mkdir -p .github/workflows; echo x >.github/workflows/ci.yml'
case_ "product docs need a person" '^human.*docs/product/' 'mkdir -p docs/product; echo x >docs/product/brief.md'
case_ "a skipped test is rejected" '^hard.*skipped or focused' 'sed -i "s/^test(/test.skip(/" src/a.test.ts'
case_ "a focused test is rejected" '^hard.*skipped or focused' 'sed -i "s/^test(/test.only(/" src/a.test.ts'
case_ "a changed check script is rejected" '^hard.*check script' 'sed -i "s/vitest run/true/" package.json'
case_ "another script may change" NONE 'sed -i "s/next dev/next dev --port 4000/" package.json'
case_ "a deleted test file is flagged" '^flag.*Deletes a test file' 'git rm -q src/a.test.ts'
case_ "a renamed test file is not" NONE 'git mv src/a.test.ts src/renamed.test.ts'
case_ "removed assertions are flagged" '^flag.*Removes more assertions' 'sed -i "/toBe(2)/d" src/a.test.ts'
case_ "a type suppression is flagged" '^flag.*suppression' 'printf "// @ts-ignore\nexport const c: number = \"x\";\n" >src/c.ts'
case_ "an edited migration is flagged" '^flag.*existing migration' 'echo "drop table t;" >>supabase/migrations/1_first.sql'
case_ "a new migration is not" NONE 'echo "create table u ();" >supabase/migrations/2_second.sql'
case_ "test config changes are flagged" '^flag.*configuration' 'echo "export default {};" >vitest.config.mts'

[ "$fails" -eq 0 ] && echo "all guard tests passed" || { echo "$fails failed"; exit 1; }
