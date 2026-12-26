#!/usr/bin/env bash
# Publish the site to GitHub Pages via the gh-pages branch.
# GitHub enables Pages automatically the first time a gh-pages branch is pushed.
set -euo pipefail
cd "$(dirname "$0")"

git push origin main

tmp=$(mktemp -d)
cp index.html styles.css data.js app.js prospects.js prospects-additions.js "$tmp"/
git -C "$tmp" init -q -b gh-pages
git -C "$tmp" add -A
git -C "$tmp" -c user.name="Saumyajit Ghosh" -c user.email="saumyajitghosh-collab@users.noreply.github.com" \
  commit -q -m "Publish Maveric AI Portfolio Compass"
git -C "$tmp" push -f "$(git remote get-url origin)" gh-pages
rm -rf "$tmp"

echo "Published: https://saumyajitghosh-collab.github.io/maveric-ai-portfolio-map/"
