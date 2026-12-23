#!/usr/bin/env bash
# lane-checkout.sh: a fast, light copy of the shared 2.0 build for ONE job (repo lightening, 2026-12-22).
# Fetches only the files the job needs (blobless + shallow + sparse), never the 4 GB history or other branches.
# Measured 2026-12-22: about 15 s and about 225 MB, against a full clone of more than 5 minutes and about 4 GB.
#
#   bash lane-checkout.sh DIR [EXTRA_PATH ...]   new light copy in DIR (v2/, tests/, docs/v2-all/ + the art v2 names + EXTRA_PATHs)
#   bash lane-checkout.sh --tests DIR            list the v2/tests for what this copy changed (warns on shared stage/lib/game-kit code)
#   bash lane-checkout.sh --run DIR TEST.js      run one v2 test; exit 1 on any fail or crash; local check only
#
# A local check is never launch clearance: GitHub's `test` check runs the whole kit once (CLAUDE.md, How to work 2).
set -euo pipefail
REPO=https://github.com/tashbar-baltimore/tashbar-app
BR=${LANE_BRANCH:-claude/v2-all}
t() { date +%s.%N; }
el() { awk -v a="$1" -v b="$(t)" 'BEGIN{printf "%.1f s", b-a}'; }

if [ "${1:-}" = --tests ]; then
  cd "$2"
  # what this copy changed: against where it meets the newest fetched claude/v2-all, else the commit it started from
  B=$(git merge-base HEAD "origin/$BR" 2>/dev/null || cat .git/lane-base)
  { git diff --name-only "$B"; git ls-files --others --exclude-standard; } | sort -u > .git/lane-changed
  SH=$(grep -E '^v2/(build\.js|app/(stage|lib|royal|program)/|app/[^/]+$)' .git/lane-changed || true)
  if [ -n "$SH" ]; then
    echo "SHARED CODE CHANGED (every lesson and game uses it; the list below is a sample only, GitHub's full kit is the check):" >&2
    echo "$SH" | sed 's/^/  /' >&2
  fi
  { sed -n 's#^v2/app/\([^/]*\)/.*#\1/#p' .git/lane-changed | grep -vE '^(stage|lib|royal|program)/$' || true
    echo "$SH" | sed -n 's#.*/##p'; } | sort -u | while read -r f; do [ -n "$f" ] && grep -lF "$f" v2/tests/*.js 2>/dev/null; done | sort -u || true
  grep '^v2/tests/.*\.js$' .git/lane-changed || true
  exit 0
fi
if [ "${1:-}" = --run ]; then
  cd "$2"; s=$(t); O=$(mktemp); rc=0
  node docs/v2-all/program/run-test.js "$PWD/${3:?usage: --run DIR v2/tests/X.js}" > "$O" 2>&1 || rc=$?
  grep -E '^(FAILS|OKS| F)' "$O" || true
  n=$(sed -n 's/^FAILS \([0-9]*\)$/\1/p' "$O")
  if [ "$rc" != 0 ] || [ -z "$n" ]; then echo "TEST DID NOT FINISH (exit $rc):"; tail -15 "$O"; rm -f "$O"; exit 1; fi
  rm -f "$O"; echo "test: $(el "$s")"; [ "$n" = 0 ] || exit 1; exit 0
fi

DIR=${1:?usage: lane-checkout.sh DIR [EXTRA_PATH ...]}; shift
[ -e "$DIR" ] && { echo "$DIR exists: nothing changed (use it as it is, or pick a new DIR)"; exit 1; }
s=$(t)
git clone -q --filter=blob:none --no-checkout --depth 1 --single-branch -b "$BR" "$REPO" "$DIR"
cd "$DIR"
# root files, the rule files WORKER-START.md links to (docs/*.md, art/*.md incl. CATALOG.md), v2/, tests/, docs/v2-all/
P=$(mktemp); printf '/*\n!/*/\n/docs/*.md\n/art/*.md\n/v2/\n/tests/\n/docs/v2-all/\n' > "$P"
for x in "$@"; do echo "/${x#/}" >> "$P"; done
git sparse-checkout set --no-cone --stdin < "$P" 2>/dev/null; git checkout -q "$BR"
# the 2.0 build copies every /pics/ /sounds/ /models/ file that v2/app names, so fetch exactly those (about 196 MB of the 346 MB library)
grep -rhoE '/(pics|sounds|models)/[a-z0-9][a-z0-9-]*\.[a-z0-9]+' --include='*.html' --include='*.js' --include='*.css' --include='*.json' v2/app |
  sed 's#^#/art#' | sort -u >> "$P"
git sparse-checkout set --no-cone --stdin < "$P" 2>/dev/null
M=$(grep -E '^/art/(pics|sounds|models)/' "$P" | while read -r a; do [ -e ".$a" ] || echo "${a#/art/}"; done)
rm -f "$P"; git rev-parse HEAD > .git/lane-base
[ -z "$M" ] || echo "WARNING: v2/app names art that is not in art/ (the 2.0 build will stop): $M" >&2
echo "ready in $(el "$s"): $(du -sh .git | cut -f1) git, $(git rev-parse --short HEAD) on $BR"
cat <<'TIP'
Shallow copy (history depth 1). To take in newer claude/v2-all work before you push:
  git fetch --depth 50 origin claude/v2-all && git rebase origin/claude/v2-all
  if rebase says "shallow" / no merge base: git fetch --deepen 200 origin claude/v2-all, then rebase again
  never --force push a shared branch; never merge into main. Push: git push -u origin <your-branch>
Need files outside v2/ (e.g. src/Money.js, a docs folder)? git sparse-checkout add /src/Money.js
TIP
echo "next: claim your seat (MONDAY.md + program/monday.json), branch, then: bash $0 --tests $PWD"
