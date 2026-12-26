#!/usr/bin/env bash
# Noxus site check — the gate.
#
# Everything in here was a manual grep in the 2026-12-04 Breaker pass. A rule that only
# runs when someone remembers to run it is not a rule, so they live here now and run on
# every ship.
#
# This checks CONTENT RULES and the BUILD. It does not check whether the site is any
# good, and it deliberately does not check SCOPE.md: whether the frozen scope describes
# this build is a human decision and automating it away would be the QA channel quietly
# rewriting the spec.

set -euo pipefail

cd "$(dirname "$0")/.."

FAIL=0
note() { printf '  %s\n' "$1"; }
fail() { printf '\033[31mFAIL\033[0m  %s\n' "$1"; FAIL=1; }
pass() { printf '\033[32mok\033[0m    %s\n' "$1"; }

echo "Content rules"

# U+2014 by escape, not literally: the character must not exist in this repo at all,
# including inside the script that bans it.
if grep -rlP '\x{2014}' src index.html 2>/dev/null | grep -q .; then
  fail "AI em-dash found:"
  grep -rlP '\x{2014}' src index.html | sed 's/^/        /'
else
  pass "no AI em-dash"
fi

if grep -rlP '[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]' src index.html 2>/dev/null | grep -q .; then
  fail "emoji found in source:"
  grep -rlP '[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]' src index.html | sed 's/^/        /'
else
  pass "no emoji"
fi

if grep -rn 'href="#"' src 2>/dev/null | grep -q .; then
  fail "placeholder href=\"#\" found:"
  grep -rn 'href="#"' src | sed 's/^/        /'
else
  pass "no placeholder hrefs"
fi

if grep -rniE '\bTBD\b|coming soon|lorem ipsum' src 2>/dev/null | grep -q .; then
  fail "placeholder copy found:"
  grep -rniE '\bTBD\b|coming soon|lorem ipsum' src | sed 's/^/        /'
else
  pass "no placeholder copy"
fi

echo
echo "Safety"

if grep -rn 'dangerouslySetInnerHTML\|\.innerHTML' src 2>/dev/null | grep -q .; then
  fail "unescaped DOM injection found:"
  grep -rn 'dangerouslySetInnerHTML\|\.innerHTML' src | sed 's/^/        /'
else
  pass "no unescaped DOM injection"
fi

# The only data the site sends is the GoatCounter visit count (src/lib/visits.ts), which
# is what /contact says. Any other network call would make that copy incomplete.
if grep -rnE '\bfetch\(|XMLHttpRequest|navigator\.sendBeacon' src 2>/dev/null | grep -q .; then
  fail "network call found, but /contact only mentions the visit count:"
  grep -rnE '\bfetch\(|XMLHttpRequest|navigator\.sendBeacon' src | sed 's/^/        /'
else
  pass "no network calls besides the visit count"
fi

if grep -rniE '(api[_-]?key|client[_-]?secret|auth[_-]?token|password)\s*[:=]\s*["'"'"'][^"'"'"']{8,}' src 2>/dev/null | grep -q .; then
  fail "possible hardcoded secret:"
  grep -rniE '(api[_-]?key|client[_-]?secret|auth[_-]?token|password)\s*[:=]\s*["'"'"'][^"'"'"']{8,}' src | sed 's/^/        /'
else
  pass "no hardcoded secrets"
fi

echo
echo "Dead code"

# Anything in src/ that nothing imports. Catches the two classes of debris this repo has
# already accumulated: superseded components and a duplicated card system.
DEAD=""
while IFS= read -r f; do
  base="$(basename "$f")"
  stem="${base%.*}"
  [[ "$stem" == "main" || "$stem" == "App" ]] && continue
  if ! grep -rq "from '.*${stem}'\|from \"[^\"]*${stem}\"" src --include=*.ts --include=*.tsx; then
    DEAD="${DEAD}        ${f}"$'\n'
  fi
done < <(find src -name '*.tsx' -o -name '*.ts' | grep -v '\.d\.ts$')

if [[ -n "$DEAD" ]]; then
  fail "unreferenced modules (delete them or wire them up):"
  printf '%s' "$DEAD"
else
  pass "no unreferenced modules"
fi

echo
echo "Build"

./node_modules/.bin/tsc --noEmit && pass "typecheck" || { fail "typecheck"; }

# Typecheck is not a build. The 2026-12-04 report flagged that this project had never
# had `vite build` run against it at all.
if npm run build >/tmp/noxus-build.log 2>&1; then
  if [[ -f dist/index.html ]]; then
    pass "vite build (dist/index.html present)"
  else
    fail "vite build produced no dist/index.html"
  fi
else
  fail "vite build failed, see /tmp/noxus-build.log"
  tail -20 /tmp/noxus-build.log | sed 's/^/        /'
fi

echo
if [[ "$FAIL" -ne 0 ]]; then
  echo "CHECK FAILED"
  exit 1
fi
echo "CHECK PASSED"
