#!/bin/bash
# Copy the Open Bookshelf showcase into this site. Edit it in its own repository, then run this and commit.
#   ./sync.sh [PATH TO open-bookshelf]
set -euo pipefail
cd "$(dirname "$0")"; SRC="${1:-../open-bookshelf}/site"
[[ -f "$SRC/index.html" ]] || { echo "no showcase in $SRC" >&2; exit 1; }
rsync -a --delete --exclude .DS_Store "$SRC/" public/open-bookshelf/
echo "copied from $(git -C "$SRC" rev-parse --short HEAD)$(git -C "$SRC" diff --quiet HEAD -- . || echo ' with uncommitted changes')"
