# HANDOFF: seat WS7, The Snowline as Word Study's game

Owner: session_01BjtXCRejRF6GSzUycpfPpn · lock `claude/claim-word-study-WS7` · works on `claude/v2-all`. Card: `docs/v2-all/pieces/word-study.md` (seat WS7), game card `pieces/snowline.md`, the game's long history `pieces/snowline-HANDOFF.md` (J4 stopped at review 17, 2026-12-19 05:15; WS7 takes it on from there).

**What was asked (in one line):** Snowline is the game half of every Word Study lesson: one level per lesson matched in half.js, the same mistake twice sends him back to the teaching, earlier units come back in mixed runs, a challenge per slope, real obstacles; finish J4's G6 random-tapping test and a second fresh review. Done = GREAT-GAMES all 4+ (11 included), game-mistakes clean, played at 1366 and 390.

## Done
1. (2026-12-20) **Every built Word Study lesson opens its own level.** mk-ws.js reads Levels 2-8 (a unit joins when program.json lists its lesson): new mountains Level 6 (16 levels, 954 items) and Level 7 (14 levels, 702 items); Level 2 Units 26-30 (levels already made) now listed. half.js: g2 ws26-30, g6 ws1-16, g7 ws1-14. program.json: G2 U26-30 game Snowline; mk.py re-run. Levels 6-7 take the lesson's own "New rule" line as their rule (the sort hint there is only a question; builder notes are dropped). Long gate labels shortened (root alone when the root's meaning does not fit: graph, scope; the meaning is in Remember). `v2/tests/snowline.js` checks mountains 6 and 7 too: bank 18 ok, 0 fail.

2. (2026-12-20) **Answer key, Levels 6-7 and Level 2 Units 26-30** (helper read 1,889 items): 26 items with a second right gate or a sound-alike (accept/except) BLOCKed with reasons in mk-ws.js; 'bomb' never on a card (NOWORD), 'sword' kept only in Mrs. Khaver's Level 5 lists. HOS-free note to WS6: Level 7 Unit 6 uses 'bomb' (a weapon word): swap it in the lesson.
3. (2026-12-20) **Send-back (F4)** in game.js + help.js `mistake()`: one key per kind of mistake (sort: the pile he took for the pile it is; find: the part asked; read/spell: the unit part he missed, else the one sound he swapped (i for a), else the same word). The second time in a run: the slope stops on "The same mistake again. Let's look at how." (his gate crossed out beside the right one, the miss line, the lesson's rule when the mistake is about the unit's part, the steps, the lesson's example), Keep skiing, and from a lesson Back to the lesson. Posts `{type:'half-teach', game, skill, kind, lv}` at once and `{..., go:true}` on the button (falls back to 'half-done' after 0.6 s if no lesson takes it). Played at 1366 (G6U8, 4 cards in 14 gates of wrong picks, no errors) and 390 (G7U12: the card fits, buttons in reach).
4. (2026-12-20) **Comeback (F5)**: P.lv[id].at = the day he first marked a unit; a unit 14+ or 28+ days old comes back first in the run's review gates (2 gates each, at most 3 units), tagged "From 2 weeks ago" / "From 4 weeks ago"; each window is done once seen. Played at 390 (G6U1 15 days, G6U2 30 days: both came back).
5. (2026-12-20) **game-mistakes.js checks every Snowline mountain** (was only Level 2): 137 levels, 7,275 items, clean. G7c (the right gate the only longest) fixed in WS26, WS27, G6U7: read gates as long as the answer, WS26 extra open/closed words as wrong gates (PILEPLUS), WS27 fits with a longer wrong gate (each read: none fits).

6. (2026-12-20) **Real obstacles**: about 2 in 3 obstacles are now a painted rock from the library (snow-rock-a/b) half sunk in a drift; a rock is a harder stop than a snow mound (speed x0.2, a longer stumble), never money; the hint names it ("A rock ahead! Tap left or right to steer around it."). Seen at 1366. Every slope c1-c8 of every mountain has its challenge (CHALLENGE c1-c12).
7. (2026-12-20/21) **G6 random tapping, CPU 4x slower, 5 minutes each** (script `scratchpad/ws7/g6.js`, not kept): 1366 (G6U8 from a lesson) 258 taps, 0 page errors, longest still 23 s (a teaching card waiting for its button); 390 (WS7 from a lesson) 431 taps, 0 page errors, longest still 29 s. No freeze. `node v2/tests/snowline.js`: all ok, 0 fail (bank 19 + page at 1366 and 390).

## Next (exact next step first)
1. Sixth fresh check of the review-5 fixes (file `docs/v2-all/reviews/snowline-ws7-rev6.md`), then its MUST notes, then a GREAT-GAMES scoreboard line and the card `pieces/snowline.md`.
2. Level 3 (WS3) when its lessons are listed: re-run mk-ws.js, check answers, add half.js lines.

## Review 1 fixes (2026-12-21)
- MUST 1: "Learn it again" (own level only) asks the lesson to teach again with F-LOOP's `{half:'reteach'}`; never ends the lesson; button goes away if no lesson answers in 1.5 s.
- MUST 2: a find whose pile is letters he can see in the word (ou/ow, oi/oy, ai/ay, ar/or, eer/ear, ance/ence, less/ness; 78 items) is now a spell gate: he hears the word and picks the right spelling of three (right, the other pile's letters, one doubled-letter misspelling; never a real word, Level 1 left as it is). G5U20 rule = the lesson's rule (ant → ance, ent → ence).
- MUST 3: the send-back card has no off-topic example; read/spell mark the letters that differ.
- Checks: bank 22 ok, game-mistakes clean (149 levels), G5U20 played at 1366 and 390 (spell gates, no errors).

## Review 2 fixes (2026-12-21, review file `reviews/snowline-ws7-rev2.md`)
- MUST 1: G8U4 categorize/indicate, G6U8 inactive, G7U12 action out (BLOCK).
- MUST 2: spell misses say just what differs (help.js spellMiss: "distance has ance, not ence", "resistance has one s"); the level's rule shows only when the miss is the lesson's choice. WS21 and G5U20 rules rewritten.
- MUST 3: leftover look-alike finds (Levels 2-8) dropped; where 'pick the odd ending' passed most fits, one wrong gate is from the answer's own ending (OWNFIT in mk-ws.js; every changed fit read by hand, '' where the own-ending word also fits). dependance/fulness never a wrong spelling.
- MUST 4: in spelling-choice levels, reads of the same words make way (G5U20: 19 spell + 19 fits of 53; G5U24 20 + 18 of 52).
- SMALL: Learn it again not offered for rhyme or fit slips; Grades 4+ rhyme example station, nation.

## Review 3 fixes (2026-12-21, `reviews/snowline-ws7-rev3.md`)
- MUST 1: 8 more fits with a near second answer out (BLOCK). MUST 2: the third spelling is checked too (fulness, stilness never a wrong gate; harn, stear out).
- MUST 3: pickRun: in a spelling-choice level at least 8 of his own gates (half or more) are spell gates.
- MUST 4: WS28 finds gone, le spelling gates instead (little / littel / litle); no fit left where a/an gives it away (ANFIX swaps a wrong gate for a level word with the same article; 3 with no such word are out).
- MUST 5: spellMiss says "guard has ar, not or" (r-controlled first; u after g/q is not a vowel team).
- SMALL: third spelling built on the swap half the time (the right one is not always 'between'); no doubled last letter; Learn it again in a spelling level only for spelling slips.

## Review 4 fixes (2026-12-21, `reviews/snowline-ws7-rev4.md`)
- MUST 1: the third spelling is the same word with a third spelling of the taught part (sound / sownd / sawnd; distance / distence / distince): all three differ only in that part, so no gate is 'between' and no odd double; spellMiss names the whole taught part ("harmless has less, not lis").
- MUST 2: G6U13 repetitive and positive fits out (creative / active also fit).

## Review 5 fixes (2026-12-21, `reviews/snowline-ws7-rev5.md`)
- MUST 1: markDiff lights the part the line names ("cloud has ou, not aw" lights ou); letter-by-letter only for "one s" / "tt".
- MUST 2: G6U16 gardening fit out (helping also fits).
- MUST 3: fit and rhyme misses never count as "the same mistake" (no send-back card for them).

## Decided (and why)
- Level 6-7 labels: the root alone when "root (meaning)" does not fit 12 letters, the same for every gate of that level (a mix of glossed and bare gates would be a clue).
- Coordination with F-LOOP: the game follows the message convention already in four games; F-LOOP owns half.js's listener.

## Open problems
- Level 7 Unit 6 lesson (WS6) still has the word bomb; the game leaves it out.

## How to run the checks
- `node v2/app/games/snowline/mk-ws.js` (writes ws-bank.js), `python3 docs/v2-all/program/mk.py` after program.json changes.
- Bank only (no browser): `node -e "require('./v2/tests/snowline.js')(null).then(r=>{r.fails.forEach(x=>console.log('FAIL',x));console.log(r.oks.length,'ok')})"`
- Full: `node v2/tests/snowline.js`, `node v2/tests/half.js`.
