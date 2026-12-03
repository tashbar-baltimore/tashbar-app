ROW: G-E2 Snowline · WORK BRANCH: claude/work-game-G-E2-1 · GATE REACHED: 1 (design page written, in review)

DONE
- Claimed 2026-12-03 05:56 UTC (claude/claim-game-G-E2), session https://claude.ai/code/session_019CjfB6BY21wXNDRpbQj9qv
- Design page: docs/games/designs/G-E2.md (17 rungs, READ.PHON.L01.02 to READ.PHON.L03.03, ladder order).

NEXT
1. Gate 1 review by a fresh reviewer agent; fix what it finds.
2. Server side (does not wait for the kit): src/GameSnow.js (GC_GAMES.snow: 17 levels F1..S5, 5 chapters, item banks, answer(), masters) and tests/lib/gamesnow.js (every item rule in design section 8), registered in tests/run.js; add to src/Photos.js / src/Speed.js only when the page file exists.
3. Gate 2 waits for G-KIT (the kit's world, Look A): then the 30-second sample (scene 3, pine forest, chapter 1 items).

DECIDED
- Name Snowline; guide Reb Nosson, the old patrol chief; story: mark the safe line so the supply sleds reach snowed-in Pinewood Hollow before Chanukah; season's cup = his own best times.
- First rung READ.PHON.L01.02, last READ.PHON.L03.03 (L04.01 is The Word Tower's). READ.LV vowel rungs count as phonics.
- Item ops: snd, mid, blend, chop, read, swap, split (design section 8). Look A (HoS) via the kit.
- Single sounds use the app's sound spellings ("mmm", "sss", "tuh") until the recorded sounds order arrives.

OPEN
- Recording order (44 sounds) and picture order (sign runs, ch. 3+) still to send.
- GK_REGIONS 'echo' to be renamed Snowline with games: ['snow'] when the game goes in.

RUN
- node tests/lib/gamesnow.js   (once written)
