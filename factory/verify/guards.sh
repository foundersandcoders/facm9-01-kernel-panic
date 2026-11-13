#!/usr/bin/env bash
# Deterministic checks on a PR's diff. Usage: guards.sh <git-dir> <base-sha> <head-sha>
# Prints one finding per line as "<level>\t<message>", where level is:
#   human  the PR touches protected files; a person must look, no review is run
#   hard   rejected without a review
#   flag   passed to the reviewer, who must find a justification or reject
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
. "$here/lib.sh"

dir="$1" base="$2" head="$3"
g() { git -C "$dir" "$@"; }
test_file='(\.test\.[cm]?[jt]sx?$|\.spec\.[cm]?[jt]sx?$|^e2e/)'

names="$(g diff --name-status -M "$base" "$head")"

protected="$(printf '%s\n' "$names" | awk -F'\t' '{print $2; if ($3) print $3}' | grep -E "$PROTECTED_PATHS" || true)"
if [ -n "$protected" ]; then
  printf 'human\tChanges protected files: %s\n' "$(printf '%s' "$protected" | paste -sd' ')"
fi

# Lines the PR adds or removes, per file, without diff headers.
added() { g diff -U0 "$base" "$head" -- "$1" | grep -E '^\+' | grep -vE '^\+\+\+' || true; }
removed() { g diff -U0 "$base" "$head" -- "$1" | grep -E '^-' | grep -vE '^---' || true; }

while IFS=$'\t' read -r status path newpath; do
  [ -n "$status" ] || continue
  file="${newpath:-$path}"
  case "$status" in
    D)
      if [[ "$path" =~ $test_file ]]; then printf 'flag\tDeletes a test file: %s\n' "$path"; fi
      continue
      ;;
  esac

  if [[ "$file" =~ $test_file ]]; then
    if added "$file" | grep -qE '\.(skip|only|fixme|todo|skipIf|runIf)\(|\b(xit|xtest|xdescribe|fit|fdescribe)\('; then
      printf 'hard\tAdds a skipped or focused test in %s\n' "$file"
    fi
    a="$(added "$file" | grep -cE '\bexpect\(' || true)"
    r="$(removed "$file" | grep -cE '\bexpect\(' || true)"
    if [ "$r" -gt "$a" ]; then
      printf 'flag\tRemoves more assertions than it adds in %s (%s removed, %s added)\n' "$file" "$r" "$a"
    fi
  fi

  if added "$file" | grep -qE 'eslint-disable|@ts-ignore|@ts-expect-error|@ts-nocheck|\bas any\b'; then
    printf 'flag\tAdds a lint or type suppression in %s\n' "$file"
  fi

  case "$file" in
    package.json)
      if g diff -U0 "$base" "$head" -- package.json | grep -qE '^[+-]\s+"(check|test|test:db|e2e|lint|typecheck|format:check|build)"\s*:'; then
        printf 'hard\tChanges a check script in package.json\n'
      fi
      ;;
    vitest.config.* | vitest.db.config.* | playwright.config.* | eslint.config.* | tsconfig.json | .prettierignore | pnpm-workspace.yaml)
      printf 'flag\tChanges test or lint configuration: %s\n' "$file"
      ;;
    supabase/migrations/*)
      if [ "$status" != "A" ]; then printf 'flag\tEdits an existing migration: %s\n' "$file"; fi
      ;;
  esac
done <<<"$names"
