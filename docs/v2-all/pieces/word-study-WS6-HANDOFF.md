# Word Study seat WS6 HANDOFF: Levels 6-8 (30 units to the bar, build the 12 Level 8 units) (session_01T5wrckMiz7NRSEWdjMijBZ)

Lock `claude/claim-word-study-WS6` (its own commit 5b0851643), taken 2026-12-20. Card: `pieces/word-study.md`. Earlier builder's notes and word lists: `pieces/words-678.md`.

## Done
- 2026-12-20: took WS6 after a clash on WS4 (two sessions pushed the same lock commit; the other's STATUS line came first). Before moving, this session designed all 28 Level 4 units and sent orders WS4-1..3 (41 pictures); all of it was handed to the WS4 owner (`pieces/word-study-WS4-HANDOFF.md`, `docs/art-orders/WS4.md`).
- **Lesson for every seat:** push each lock branch from a commit of your own (`git commit --allow-empty -m "claim <seat>"` first). A lock branch pushed from the shared tip looks the same for everyone.

## The exact next step
1. List Levels 6-7 (skill, piles, words): `for g in 6 7; do for i in $(seq 1 16); do f=v2/app/g$g-words/ws$i.js; [ -f $f ] && node -e "global.WSU=c=>console.log('G$g U$i | '+c.skill+' | '+c.groups.map(g=>g.bin+': '+g.words.slice(0,4).join(' ')).join(' || '));require('./$f')"; done; done` (run from the repo root).
2. Pick the Grades 6-8 world and cast (search `docs/CORE-GROWTH-LANES.md` for the 6-8 band cast; Levels 6-7 now use the Level 2 cast in "Who's right?", which breaks "the same cast in every picture of a level").
3. Write one line per unit (scene, act on the word, reteach another way) for the 30 built units and the 12 Level 8 units (skill list: `pieces/words-678.md`, Level 8 line) in this file; for Grades 6-8 the act is on word parts: split at the root, snap on the prefix that matches the next letter (in/im/il/ir), build the family word that shows the silent letter (sign → signal).
4. Write the orders in `docs/art-orders/WS6.md` and email each one the moment it is written (subject "Picture order WS6-<k>: <what> (<n> pictures)", cast cards attached).
5. When WS1's maker upgrade lands: build `g8-words/ws1-12` on it, then bring Levels 6-7 to the bar, one commit per unit.

## Open problems
- WS1's maker upgrade (scene, acts, short try, reteach) has not landed; every lesson change waits on it.
- Level 8 Snowline levels exist before the lessons (made earlier); the new lessons must match their words.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g6-words/ws1`; `python3 docs/v2-all/program/audit.py`
- `G2ONLY=g6-words/ws1 node v2/tests/g2-math-pv.js`; `node v2/tests/snowline.js`; `node v2/tests/half.js`
