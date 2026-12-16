#!/usr/bin/env bash
# Build the static site and copy it to the repo root, which GitHub Pages serves.
set -euo pipefail
cd "$(dirname "$0")"
npm run build
cd out
cp -r index.html index.txt __next.__PAGE__.txt __next._tree.txt about.html about.txt cosplay.html cosplay.txt blanco.html blanco.txt _next figma lady-macbeth blanco-media favicon.ico ../..
# out/about/, out/cosplay/ and out/blanco/ are left out on purpose: a folder named "about" next to about.html
# could make GitHub Pages answer /about with the empty folder instead of the page.
cd ..
echo "Built. Review with git status from the repo root, then commit and push."
