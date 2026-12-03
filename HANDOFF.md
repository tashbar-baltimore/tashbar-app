ROW: G-E2 Snowline · WORK BRANCH: claude/work-game-G-E2-1 · GATE REACHED: 1 passed; server side and answer keys done for Grade 2 AND Grade 3 (68 levels) (gate 2 waits for the kit, G-KIT)

DONE
- Claimed 2026-12-03 05:56 UTC (claude/claim-game-G-E2), session https://claude.ai/code/session_019CjfB6BY21wXNDRpbQj9qv
- Design page: docs/games/designs/G-E2.md. Gate-1 review (fresh agent): FAIL on 4 points, all fixed (sign runs, made-up words, sentence endings, 4-sound blends, mastery owner). Then found the REAL ladder is READ_K8 after plCore_() merges the Core Growth rungs (110+ sound rungs): re-scoped to every Grade 2 sound rung, 44 levels, 8 slopes.
- src/GameSnow.js: GS_SNOW (44 levels A1..H4, 966 items, 11 item kinds, answer(), gates(), show(), masters). NOT registered in GC_GAMES on purpose (a registered game becomes a boy's Reading line by itself; register it with the page at gate 3).
- tests/lib/gamesnow.js (registered in tests/run.js): ladder order from the merged READ_K8, none skipped (L02.47 left out: writing), every item checked by its kind's rule. Passes.

NEXT
1. Order 1 (45 sounds) SENT 2026-12-03 (docs/games/orders/G-E2-sounds.md); check the Art Inbox. Sign-run pictures: order at gate 3 once the kit sets the look.
2. (done) Answer-key review; the gate-5 player-and-teacher reviewer checks again.
3. Gate 2 waits for G-KIT (the kit's world, Look A, claude/work-game-G-KIT-1): then the 30-second sample (scene 3, pine forest, chapter 1 items) as src/GameSnowUI.html on TLGAME (input 'choices'; choices(item) = GS_SNOW.gates(item)); register GC_GAMES.snow = GS_SNOW and GK_REGIONS 'echo' -> Snowline, games ['snow'] in the same pull request; add the page to src/Photos.js and src/Speed.js.
4. (done) Grade 3 sound rungs as chapters 9-12 (I1-L7, 24 levels, 509 items); fresh answer-key review done and fixed.
5. WORK CONTINUES (prompt 2.1): How to do it boxes drafted (design section 12). Next while the kit is not live: write the page's choices()/show()/howTo() as plain functions in a draft file outside src/ (tools/snowline/), with tests, ready to drop into src/GameSnowUI.html at gate 2.

DECIDED
- Name Snowline; guide Reb Nosson, the old patrol chief; story: mark the safe line so the supply sleds reach snowed-in Pinewood Hollow before Chanukah; season's cup = his own best times.
- Version 1 = Grade 2 sound rungs READ.PA.L02.01 .. READ.PHON.L02.48 (one level per rung). Level 1 rungs are K-1 (their own path). READ.LV vowel rungs count as phonics. Snowline owns mastery of READ.PHON.L02.04 / L03.03 (The Word Tower is evidence only there).
- Answer keys reviewed by a fresh agent (2026-12-03 06:15): seafood words, slang or real-word wrong spellings, near-homophones fixed (commit after 70ba3688).
- Item kinds: read, non, spell, swap, ls, chop, adde, cloze, ed, oo, split (design section 8). Items written compactly in GS_RAW. Look A (HoS) via the kit.
- Single sounds use the app's sound spellings ("mmm", "sss", "tuh") until the recorded sounds order arrives.

OPEN
- Recording order (44 sounds) and picture order (sign runs, ch. 3+) still to send.
- GK_REGIONS 'echo' to be renamed Snowline with games: ['snow'] when the game goes in.

RUN
- node tests/lib/gamesnow.js
