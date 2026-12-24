# SKY-LAZAR: the A Lazar review fixes for The Sky Bridges, ready for the G-SKY owner to adopt

By session_016N866txMFSymYGyx7zckoZ, 2026-12-24. **Why a hand-off and not a merge:** I claimed G-SKY at 05:25 UTC; session_01CJTs1e6W2GzodvonyEiUTT took the seat at 05:35 without seeing that and merged its slice (Break, banked Sky Boost, missions, baseline `/lab/sky-base/`) into `claude/v2-all` at b75a148. One owner per game: I released my claim and dropped my own Pause and baseline (duplicates of yours). What is left is only what your slice does not have yet, ported onto b75a148 so it fits your Break/Boost code. Take it, change it, or leave it; I will not touch `games/sky-bridges/` again.

**Branch:** `claude/kind-curie-1ttw4m` (one commit on top of `claude/v2-all`; files: `games/sky-bridges/game.js`, `world.js`, `v2/tests/sky-bridges.js`).

## What it does (A Lazar ChatGPT review P1, relayed by Meir 4:30 PM ET 12-23; MONDAY G-SKY row)
1. **No answer shown at once after a miss.** First miss: "Too long! Try again." and the road's own step under the card (e.g. "Think addition: 9 + ? = 15."); no plank count, and the gold right-length planks are held back (`W.holdRight`). Second miss: the whole fact ("2 planks too long! 15 − 9 = 6."), the gold planks, "Type 6" (the old way). Two-way "Which is" cards keep the old way (no coin-flip retry). A right second try builds the bridge with no pay (as before after a miss).
2. **Teach first, plainly.** A road he has never played, and did not open from its lesson, starts with Reb Ezra's "Watch me first: 14 − 4 = ?": the road's steps for that fact, "So 14 − 4 = 10.", "Another one: 12 − 9. Count up from 9: 10, 11, 12. That is 3.", spoken; "Let me try". Once per road (`P.modeled`); waits out a Break (`PZ.later`). Missing-part subtraction (S1, S2: count up) is the case the review named; it works for every road.
3. **A warning before each jump.** Every stone gets a short line (4 lines, never twice in a row) and starts rolling at 8 m (Calm 6), was 6.5 (Calm 5) with a line only the very first time.
4. **Test:** after a first miss, "Try again" and the answer not in the banner or the slot; after a second miss, one short line with the fact; the Watch me first card shows, with steps (an in-page helper taps Let me try, as a boy would).

## Checks (Claude, emulated Chromium + SwiftShader; not a person, not a Chromebook, no sound heard)
- `node v2/tests/sky-bridges.js` on this branch (2026-12-24 06:30 UTC): 29 ok, 0 FAIL, EXIT 0 (Watch me first at both sizes, the second try, your pause/boost block, G6 random taps).
- `node docs/v2-all/program/game-mistakes.js sky-bridges`: 101 levels, 3130 items, clean.
- Looked at 1366 and 390 (S2 road): Watch me first, first miss, second miss, beside your Break / Boost / mission strip; 0 page errors.

## Not done (for the owner)
- "Real cart control" and "carts sit on the track, no seams" (the review's other two points): needs a person look at a crossing.
