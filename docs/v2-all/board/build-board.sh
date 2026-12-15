#!/usr/bin/env bash
# Builds the 2.0 review board from a checkout of claude/v2-all (docs/v2-all/board/README.md).
# Usage: bash docs/v2-all/board/build-board.sh <out dir> [work dir]
# <out dir> gets the whole 2.0 app plus /review-room/ and /board/ (the board). Pictures stay in the work dir and the out dir, never the project.
set -euo pipefail
B=$(cd "$(dirname "$0")" && pwd); REPO=$(cd "$B/../../.." && pwd)
OUT=$(mkdir -p "$1" && cd "$1" && pwd); W=${2:-}; [ -n "$W" ] || W=$(mktemp -d); WORK=$(mkdir -p "$W" && cd "$W" && pwd)
V2_OUT="$OUT" node "$REPO/v2/build.js"
python3 "$B/prep-board.py" "$REPO" "$OUT" "$WORK"
node "$B/mathtour.js" "$OUT" "$WORK/mathshots"
node "$B/rrtour.js" "$OUT" "$WORK/rrshots" "$WORK/rr.json"
mkdir -p "$WORK/tour3"; node "$B/tour.js" "$OUT" "$WORK/tour3" "$WORK/pages.json" || true
node "$B/tourlist.js" "$OUT" "$WORK/tour3"
export BOARD_WORK="$WORK" BOARD_REPO="$REPO" BOARD_TB="$OUT" REVIEW_PAGE="$B/review-page.html"
python3 "$B/mkreview.py"; python3 "$B/sprite.py"; SP=1 python3 "$B/mkreview.py"
rm -rf "$OUT/board"; mkdir -p "$OUT/board"; cp "$WORK/review-out/index.html" "$OUT/board/"; cp -r "$WORK/review-out/p" "$OUT/board/p"
echo "board built: $OUT/board/index.html ($(ls "$OUT/board/p" | wc -l) picture files)"
