#!/usr/bin/env bash
# lane-checkout.sh: a fast, light copy of the shared 2.0 build for ONE job (repo lightening, 2026-12-22).
# Fetches only the files the job needs (blobless + shallow + sparse), never the 4 GB history or other branches.
# Measured 2026-12-22: about 15 s and about 225 MB, against a full clone of more than 5 minutes and about 4 GB.
#
#   bash lane-checkout.sh DIR [EXTRA_PATH ...]   new light copy in DIR (v2/, tests/, docs/v2-all/ + the art v2 names + EXTRA_PATHs)
#   bash lane-checkout.sh --tests DIR            list the v2/tests that touch the v2/app folders this copy changed
#   bash lane-checkout.sh --run DIR TEST.js      run one v2 test (docs/v2-all/program/run-test.js); local check only
#
# A local check is never launch clearance: GitHub's `test` check runs the whole kit once (CLAUDE.md, How to work 2).
set -euo pipefail
REPO=https://github.com/tashbar-baltimore/tashbar-app
BR=${LANE_BRANCH:-claude/v2-all}
t() { date +%s.%N; }
el() { awk -v a="$1" -v b="$(t)" 'BEGIN{printf "%.1f s", b-a}'; }

if [ "${1:-}" = --tests ]; then
  cd "$2"; B=$(cat .git/lane-base 2>/dev/null || echo HEAD)   # the commit this copy started from
  { git diff --name-only "$B"; git ls-files --others --exclude-standard; } | sort -u > .git/lane-changed
  sed -n 's#^v2/app/\([^/]*\)/.*#\1#p' .git/lane-changed | sort -u |
    while read -r f; do grep -lE "['\"/]$f/" v2/tests/*.js 2>/dev/null || true; done | sort -u
  grep '^v2/tests/.*\.js$' .git/lane-changed || true
  exit 0
fi
if [ "${1:-}" = --run ]; then
  cd "$2"; s=$(t); node docs/v2-all/program/run-test.js "$PWD/$3" | grep -E '^(FAILS|OKS| F)'; echo "test: $(el "$s")"; exit 0
fi

DIR=${1:?usage: lane-checkout.sh DIR [EXTRA_PATH ...]}; shift
[ -e "$DIR" ] && { echo "$DIR exists: nothing changed (use it as it is, or pick a new DIR)"; exit 1; }
s=$(t)
git clone -q --filter=blob:none --no-checkout --depth 1 --single-branch -b "$BR" "$REPO" "$DIR"
cd "$DIR"
P=$(mktemp); printf '/*\n!/*/\n/v2/\n/tests/\n/docs/v2-all/\n' > "$P"
for x in "$@"; do echo "/${x#/}" >> "$P"; done
git sparse-checkout set --no-cone --stdin < "$P" 2>/dev/null; git checkout -q "$BR"
# the 2.0 build copies every /pics/ /sounds/ /models/ file that v2/app names, so fetch exactly those (about 196 MB of the 346 MB library)
grep -rhoE '/(pics|sounds|models)/[a-z0-9][a-z0-9-]*\.[a-z0-9]+' --include='*.html' --include='*.js' --include='*.css' --include='*.json' v2/app |
  sed 's#^#/art#' | sort -u >> "$P"
git sparse-checkout set --no-cone --stdin < "$P" 2>/dev/null; rm -f "$P"; git rev-parse HEAD > .git/lane-base
echo "ready in $(el "$s"): $(du -sh .git | cut -f1) git, $(git rev-parse --short HEAD) on $BR"
echo "next: claim your seat (MONDAY.md + program/monday.json), branch, then: bash $0 --tests $PWD"
