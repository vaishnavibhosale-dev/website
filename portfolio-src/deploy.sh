#!/usr/bin/env bash
# Build the static site and copy it to the repo root, which GitHub Pages serves.
set -euo pipefail
cd "$(dirname "$0")"
npm run build
cd out
rm -rf ../../_next && cp -r index.html index.txt __next.__PAGE__.txt __next._tree.txt _next figma video favicon.ico ../..
cd ..
echo "Built. Review with git status from the repo root, then commit and push."
