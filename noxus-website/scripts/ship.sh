#!/usr/bin/env bash
# Noxus site ship — check, commit, push. One line.
#
#   npm run ship -- "what changed"
#
# Deploy is NOT in this script, and that is the difference from Sporelo's deploy.sh.
# Sporelo pushes a built dist/ to a separate public repo, so shipping is an explicit
# action. This site deploys from GitHub Actions on push to main, so the push IS the
# deploy. There is nothing left to run afterwards, which is also why the gate in front
# of it has to be real.
#
# Run by a human, deliberately. Not by a tool, not as a side effect of anything else.

set -euo pipefail

cd "$(dirname "$0")/.."
REPO_ROOT="$(git rev-parse --show-toplevel)"

MSG="${1:-}"
if [[ -z "$MSG" ]]; then
  echo "Needs a commit message."
  echo '  npm run ship -- "rebuild home on Titan tokens"'
  exit 1
fi

# ---- gate -------------------------------------------------------------------
echo "Running check..."
echo
bash scripts/check.sh
echo

# ---- what is actually going out ---------------------------------------------
cd "$REPO_ROOT"

if [[ -z "$(git status --porcelain)" ]]; then
  echo "Nothing to commit. Working tree is clean."
  exit 0
fi

CHANGED="$(git status --porcelain | wc -l | tr -d ' ')"
BRANCH="$(git rev-parse --abbrev-ref HEAD)"

echo "About to commit $CHANGED path(s) on $BRANCH and push:"
echo
git status --short | sed 's/^/  /'
echo
echo "  message: $MSG"
echo

# The one prompt in the script. `git add -A` is a blunt instrument and this is the
# moment to notice a stray file, a secret, or 400 node_modules paths that should have
# been ignored. Sporelo's deploy.sh prompts in exactly one place too.
read -r -p "Ship it? [y/N] " GO
[[ "$GO" == "y" || "$GO" == "Y" ]] || { echo "Aborted. Nothing committed."; exit 1; }

git add -A
git commit -m "$MSG"

echo
echo "Pushing to origin/$BRANCH..."
git push origin "$BRANCH"

echo
echo "Pushed. GitHub Actions builds and deploys from here."
echo "Watch it:  https://github.com/gmanthenoxus/gmanthenoxus.github.io/actions"
echo "Live in a minute or two:  https://gmanthenoxus.github.io/"
