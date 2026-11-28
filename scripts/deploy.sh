#!/usr/bin/env bash
# Build the static site and publish it to the gh-pages branch (GitHub Pages).
# Usage: npm run deploy
set -euo pipefail
REPO_NAME="$(basename -s .git "$(git config --get remote.origin.url)")"
rm -rf out
NEXT_PUBLIC_BASE_PATH="/${REPO_NAME}" npx next build
touch out/.nojekyll
cd out
git init -q -b gh-pages
git add -A
git commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f "$(cd .. && git config --get remote.origin.url)" gh-pages
rm -rf .git
echo "Deployed to GitHub Pages (gh-pages branch)."
