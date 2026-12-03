ROW: G-E2 Snowline · WORK BRANCH: claude/work-game-G-E2-1 · GATE REACHED: 1 passed; server + answer keys done (68 levels, Grades 2-3); the page on the core is built and tested with a stand-in slope (gate 2 = the kit's 3D world, waits for G-KIT)

DONE
- Claimed 2026-12-03 05:56 UTC (claude/claim-game-G-E2), session https://claude.ai/code/session_019CjfB6BY21wXNDRpbQj9qv
- Design page: docs/games/designs/G-E2.md. Gate-1 review (fresh agent): FAIL on 4 points, all fixed (sign runs, made-up words, sentence endings, 4-sound blends, mastery owner). Then found the REAL ladder is READ_K8 after plCore_() merges the Core Growth rungs (110+ sound rungs): re-scoped to every Grade 2 sound rung, 44 levels, 8 slopes.
- src/GameSnow.js: GS_SNOW (44 levels A1..H4, 966 items, 11 item kinds, answer(), gates(), show(), masters). NOT registered in GC_GAMES on purpose (a registered game becomes a boy's Reading line by itself; register it with the page at gate 3).
- tests/lib/gamesnow.js (registered in tests/run.js): ladder order from the merged READ_K8, none skipped (L02.47 left out: writing), every item checked by its kind's rule. Passes.
- 2026-12-03 06:50: src/GameSnowUI.html, the page on the game core (TLGAME, input 'choices'): a prompt per item kind (listening gates never print the word), the voice says every gate as it comes (world item hook), WHY after a miss = the sounds under the letters, How to do it per kind (design 12), the 12 slopes' goals and Reb Nosson's lines, hud for lanterns/tuck, end lines, a STAND-IN slope canvas (replaced by the kit's world). Registered GC_GAMES.snow, GK_REGIONS echo games ['snow'], Photos.js + Speed.js include. Page test gamesnow.page() in tests/run.js: passes at 1366 and 390 (story, placement, map, a run with a miss, 20 poles, 11 kinds in preview, ~265 ms between gates). Kingdom, games, dailyplan, gametower server tests still pass.

NEXT
1. Order 1 (45 sounds) SENT 2026-12-03 (docs/games/orders/G-E2-sounds.md); check the Art Inbox. Sign-run pictures: order at gate 3 once the kit sets the look.
2. (done) Answer-key review; the gate-5 player-and-teacher reviewer checks again.
3. (page done, see DONE) Gate 2 waits for G-KIT (the kit's world, Look A, claude/work-game-G-KIT-1): then the 30-second sample (scene 3, pine forest, chapter 1 items) as src/GameSnowUI.html on TLGAME (input 'choices'; choices(item) = GS_SNOW.gates(item)); register GC_GAMES.snow = GS_SNOW and GK_REGIONS 'echo' -> Snowline, games ['snow'] in the same pull request; add the page to src/Photos.js and src/Speed.js.
4. (done) Grade 3 sound rungs as chapters 9-12 (I1-L7, 24 levels, 509 items); fresh answer-key review done and fixed.
5. WORK CONTINUES (prompt 2.1), next safe pieces while the kit is not live: (a) B5 voice lead: the core shows the gates at once; the voice must start ~3 s before the gates can be chosen. Small core option (e.g. register({ lead: ms }) holds the choice tiles, clock starts when they show), its own pull request with a test, unless the kit's voice does it (ask G-KIT in its HANDOFF first). (b) (done 2026-12-03 07:10) Looked as a boy with tools/screens/snowline.js (story, map, all 12 slopes, miss, How to do it, end card, race run, calm, slow Chromebook, video): every screen works; the end card said "Run marked!" three times, fixed. The slope behind is the plain stand-in until the kit. Measured: 15 answers a minute (4 s to listen and choose); slow Chromebook 12 fps with the stand-in at 2x pixels: re-measure with the kit world (B6). (c) Single sounds: the voice says letter names in swap items ("change p to t") until the recorded sounds arrive.
6. This work branch now REGISTERS the game: it may go into a pull request only with label hold (first PR of the game) and only when the kit's world replaces the stand-in slope (Look A). If another game's island goes live first, tests/lib/kingdom.js "dark.length < 6" may need its number checked.

DECIDED
- Name Snowline; guide Reb Nosson, the old patrol chief; story: mark the safe line so the supply sleds reach snowed-in Pinewood Hollow before Chanukah; season's cup = his own best times.
- Version 1 = Grade 2 sound rungs READ.PA.L02.01 .. READ.PHON.L02.48 (one level per rung). Level 1 rungs are K-1 (their own path). READ.LV vowel rungs count as phonics. Snowline owns mastery of READ.PHON.L02.04 / L03.03 (The Word Tower is evidence only there).
- Answer keys reviewed by a fresh agent (2026-12-03 06:15): seafood words, slang or real-word wrong spellings, near-homophones fixed (commit after 70ba3688).
- Item kinds: read, non, spell, swap, ls, chop, adde, cloze, ed, oo, split (design section 8). Items written compactly in GS_RAW. Look A (HoS) via the kit.
- Single sounds use the app's sound spellings ("mmm", "sss", "tuh") until the recorded sounds order arrives.

OPEN
- Recording order (44 sounds) and picture order (sign runs, ch. 3+) still to send.
- GK_REGIONS 'echo' has games ['snow'] (name still 'The Echo Valley': fine for a listening game; rename only with the My Kingdom owner).

RUN
- node tests/lib/gamesnow.js   (server)
- node tools/screens/snowline.js OUTDIR [grade]   (the look harness: pictures of every screen, a video, answers a minute, fps)
- page: the scratch driver in the session (loads tests/lib/build.js kid(), opens the page with the FAKE server like tests/run.js, then require('tests/lib/gamesnow.js').page(pg)); or the full node tests/run.js
