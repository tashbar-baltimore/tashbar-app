# HANDOFF: seat WS7, The Snowline as Word Study's game

Owner: session_01BjtXCRejRF6GSzUycpfPpn · lock `claude/claim-word-study-WS7` · works on `claude/v2-all`. Card: `docs/v2-all/pieces/word-study.md` (seat WS7), game card `pieces/snowline.md`, the game's long history `pieces/snowline-HANDOFF.md` (J4 stopped at review 17, 2026-12-19 05:15; WS7 takes it on from there).

**What was asked (in one line):** Snowline is the game half of every Word Study lesson: one level per lesson matched in half.js, the same mistake twice sends him back to the teaching, earlier units come back in mixed runs, a challenge per slope, real obstacles; finish J4's G6 random-tapping test and a second fresh review. Done = GREAT-GAMES all 4+ (11 included), game-mistakes clean, played at 1366 and 390.

## Done
1. (2026-12-20) **Every built Word Study lesson opens its own level.** mk-ws.js reads Levels 2-8 (a unit joins when program.json lists its lesson): new mountains Level 6 (16 levels, 954 items) and Level 7 (14 levels, 702 items); Level 2 Units 26-30 (levels already made) now listed. half.js: g2 ws26-30, g6 ws1-16, g7 ws1-14. program.json: G2 U26-30 game Snowline; mk.py re-run. Levels 6-7 take the lesson's own "New rule" line as their rule (the sort hint there is only a question; builder notes are dropped). Long gate labels shortened (root alone when the root's meaning does not fit: graph, scope; the meaning is in Remember). `v2/tests/snowline.js` checks mountains 6 and 7 too: bank 18 ok, 0 fail.

## Next (exact next step first)
1. Answer key for Levels 6-7 (1,656 new items): two-right test on every fit (a decoy that also fits is BLOCKed with its reason in mk-ws.js), sound-alike reads (`snow-sound.py`), sorts with a second right pile. Then Level 3 (WS3) and Level 8 (WS6) when their lessons are listed: re-run mk-ws.js, check, add half.js lines.
2. Send-back (F4) in game.js: the same mistake twice (same level, same mistake: sort pile picked for pile, the unit part he missed, else the same word) opens a teaching card ("The same mistake again. Let's look at how." the miss line, the rule, the steps) with "Keep skiing" and, from a lesson, "Back to the lesson"; posts `{type:'half-teach', game:'snowline', skill, kind}` (the convention of bakery, market, harbour, sky-bridges). Seat F-LOOP builds the lesson side in half.js; could not reach its session by message (not found): note left here and in STATUS H.
3. Comeback (F5): P.lv[id].at = the day he passed; a level passed 14 or 28 days ago is due, and due levels come first in a run's review gates (at least one gate each), marked done per window.
4. Real obstacles and a challenge per slope (check every mountain's slopes c1-c8 have one).
5. G6 random tapping (5 minutes, CPU 4x), then fresh review (GREAT-GAMES 11 ingredients + feel + pair), `node docs/v2-all/program/game-mistakes.js` (or the current name), play 1366 and 390.

## Decided (and why)
- Level 6-7 labels: the root alone when "root (meaning)" does not fit 12 letters, the same for every gate of that level (a mix of glossed and bare gates would be a clue).
- Coordination with F-LOOP: the game follows the message convention already in four games; F-LOOP owns half.js's listener.

## Open problems
- Level 2 Units 26-30 levels were made earlier but never in half.js; they need the same answer-key read as Levels 6-7 (FINDASK has WS26/WS28 lines, so someone looked).

## How to run the checks
- `node v2/app/games/snowline/mk-ws.js` (writes ws-bank.js), `python3 docs/v2-all/program/mk.py` after program.json changes.
- Bank only (no browser): `node -e "require('./v2/tests/snowline.js')(null).then(r=>{r.fails.forEach(x=>console.log('FAIL',x));console.log(r.oks.length,'ok')})"`
- Full: `node v2/tests/snowline.js`, `node v2/tests/half.js`.
