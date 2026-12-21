# Word Study WS1 HANDOFF (session_016N866vVn9ddNo1i3zy2wkE)

- **Done (2026-12-20):** chose the subject (Word Study and Spelling, the HoS's order after math); counted where it stands; wrote the card and seats `pieces/word-study.md`, the builder prompt `WORD-STUDY-PROMPT.md`, STATUS section H; took WS1 (lock `claude/claim-word-study-WS1`).
- **Next step (exact):** upgrade `v2/app/g2-words/ws-unit.js`: accept `C.scene = { pic, grows }` and pass it to `PV.run`; mark act kinds (`sort`, `wbuild`, `scene`) on the try and check items; when `C.game` is set, replace `PV.ladder(sc, LEVELS ...)` with a short try of 6 acts; take `C.reteach` and pass it as `L.reteach`. Keep every old unit playing (units without `scene` behave as before and stay on the S1 list). Then g1-words/ws1 as the sample: its own scene, act, reteach; mistakes.js 0; look at 1366 and 390; fresh review; take it off the baseline.
- **Decided and why:** seats by level, like math M1-M6, because each level has its own book and its own world; one seat for the game (Snowline already holds every level); the maker change once, by WS1, because all 137 lessons share it.
- **Open:** Grade 3: answered, we build it ourselves (card). Level 8 Snowline levels exist before their lessons (WS6/WS7 match them).
- **Checks:** `node docs/v2-all/program/mistakes.js g1-words/ws1`; `python3 docs/v2-all/program/audit.py`; play: `G2ONLY=g1-words/ws1 node v2/tests/g2-math-pv.js`; `node v2/tests/snowline.js`; `node v2/tests/half.js`.
- **2026-12-20 later: maker upgrade LANDED** (CHANGES.md, same date). Engine `spell.at`, `sort.places`; maker `cfg.scene`, short try, default reteach. A stand-in scene (`mkt-shopfronts`, 3:1) was tried on g2-words/ws2 and taken out again: too small, the boxes tiny, the shops do not fit the words; it would pass S1 without meeting the bar. Every level needs its own tall scene: picture order WS1-1.
- **Picture order WS1-1 SENT 2026-12-20** (22 pictures, `docs/art-orders/WS1.md`); watch issue #1489 and the Art Inbox.
- **Next step (exact):** upgrade `v2/app/g1-words/l1-unit.js` the same way (Level 1 has its own maker); design one scene and act per Level 1 unit (list in this file); K rows `WS.GK.*` and the door to `k-abc`.
- **2026-12-20 evening: WS1-1 arrived (22, by email replies to the order, not the Art Inbox).** Checked every one against the order and the picture rules (no text, boys and men only, blank boards, three places). Scenes resized to 1100 x 825 (library limit), pieces 300 x 300 transparent. Catalog rows filled.
- **Level 1 maker (`l1-unit.js`) upgraded:** `cfg.scene` names a world (hop, pita, ship, reads, snack, tooth, ding, cake, sukkah, snow, barn); spelling and one-sound items go onto the world's blank board, sorts onto its three places (two piles use the outer two), the world's piece grows; short try of 6 when the Snowline level is there; its own "teach it again" (the word big with its vowel lit, said sound by sound, then he spells another). Every unit has its world; neighbours never share one. Practice step 3 in pattern units now mixes other words (M3d on ws16b fixed).
- **Checks:** `mistakes.js g1-words`: 21 lessons, 0 found. Looked at ws1, ws4, ws9, ws15 at 1366 and 390 (spell on the board, sort onto shelves and stands).
- **Engine:** `sort.places` may be longer than the piles; placed cards shrink to fit the place.

## 2026-12-20, review 1 of Level 1 (docs/v2-all/reviews/ws1-level1-rev1.json) and fixes (WS1)
- Scores: correct 4-5, words 4, feel 3-4, pair 3-4, fit 3-5. Fail: feel under 4 on ws8, ws15, ws16b; pair under 4 on ws1, ws4, ws8, ws9.
- FIXED (WS1): pattern units no longer ask an off-skill rhyme (they find today's pattern instead); unclear photo cards out of the sorts
  (match, chess, chicks, sheep, bat, horse; in: chips bowl, chair, shelf, popcorn, milk); "nab" and "Sort by the vowel sound" reworded;
  spelling on the scene keeps Check on the screen (pv.js `pv-sponsc`, 390x844 and 1366x768 measured); ws16b piles on the mirror, bigger doors (ding) and barn openings.
- Checks after: check-keys 0 fails; mistakes g1-words 21 lessons 0 found; play test of the 10 changed lessons 20 oks, 0 fails; the full Level 1 play test before these fixes 42 oks, 0 fails.
- FOR WS7 (Snowline, pair): the Level 1 Snowline levels only read a word and pick a gate; the lessons' act is spelling. The game needs a spelling step
  (build the word to open the gate), and gates that differ by the rule (ws9: cap / cape / cop, not game / same / name). The intro words
  ("buried in snow", "Slope challenge") are too hard for Grade 1.
- Next (WS1): a second fresh review of ws8, ws15, ws16b (feel) once WS7 has the spelling step in; then take g1-words off mistakes-baseline.json.
- 2026-12-20 (WS1): WS2's ask is IN: fill the gap and fix it (CHANGES.md). Played: g2 ws1, ws12; g4 ws5, ws12; g5 ws20; g8 ws3; g1 ws9 (14 oks, 0 fails), reteach path on g4 ws12; mistakes counts unchanged. Split / snap parts already exist (`C.build`). Next for WS1: Level 1 second review after WS7's spelling step; then help where a seat is quiet (Level 3 waits only for its pictures WS3-1/2).

## 2026-12-20, Kindergarten reading K-R1..K-R15 (WS1)
- Built `v2/app/k-read/` (maker `kr-unit.js`; edit the table in `mk.js`, then `node v2/app/k-read/mk.js`). Acts: tap the pictures that start like the key picture; put pictures on two piles on the scene by first sound; find the letter among look-alikes; rhyme; clap and sort 1/2/3; order left to right; build a word on the scene board.
- Checks: mistakes k-read 15 lessons 0 found; play test all 15 at 1366 and 390 with misses (30 oks, 0 fails); reteach path (r3, r5, r14) 0 fails; half.js passes.
- Program: Word Study grade K = 15 built rungs + 16 planned rows (K-R16..K-R46, waiting for their K ABC games, Units 4-14).
- Open: (1) a fresh review of K-R lessons; (2) the scenes are the Grade 1 storybook scenes (order WS1-1); K-only scenes would keep K and Grade 1 apart; (3) K-R16 on: the lesson maker is ready, each rung needs only its table line once its K ABC game exists (Unit 4 is on branch `v2-k-abc-unit4`).

### K reading: review 1 fixes (2026-12-20)
- Look-alike pictures (soup, noodles, cap, hat, bun, dish, mitten) are never cards; kitten gone; bun/dish/cap rhyme families gone.
- The voice says words only, never letter names. two() never shows the key picture as a card.
- New acts: letter from memory (key picture only), rhyme sort on two piles, clap find, READ (written words; he hears audio cards and puts each on its word), COUNT (audio cards onto 2 or 3 sound boxes). r9 blend and r14 boxes now differ; r15 reads words.
- r1's game half is now The Picture Train (u1 train).
- Checks: mistakes k-read 0 found; all 15 played at both sizes, 30 oks, 0 fails.
- NEXT: second fresh review of K-R1..K-R15 (`docs/v2-all/reviews/kread-rev2.json`); then K-R16..R46 when KR-1 pictures arrive.

### K reading: review 2 (2026-12-20, `docs/v2-all/reviews/kread-rev2.json`) and its fixes
- Scores: correct 2-4, words 4-5, feel 3 on all 15, pair 3-4. Feel is still below the bar (4): K-R1..R15 are labelled BELOW THE FEEL BAR until a re-review gives 4.
- Fixed: r1 asks only its own task (no clapping); cup (a mug), top (a dreidel), faucet, cupcake never shown; t's key picture is now tent; new act "hear the sound, tap the letter" in every letter rung (letter mix: two piles, hear-letter, start, letter from memory, hear-letter, shape find); r14 watch-me line reworded; smaller letter cards on a phone.
- Open: the i pictures (ink, inchworm, iguana) may be named another way; KR-1 has more i pictures? (no: add some in the next order). On a phone the Check button sits just under the fold on letter finds (page scrolls).
- NEXT for feel: the scene must grow with each right answer in a way a 5-year-old sees (e.g. each right picture walks onto the scene); then review 3.
- Picture order WS1-2 (30 cards for G1-R22 two-part words and G1-R23 endings) SENT 2026-12-20.

### K-R16..K-R20 built (2026-12-21, session_01RHWB4AXVfQ6MitfzGJ5sYU, took this part of WS1 over: quiet since 2026-12-20 21:45)
- **Done:** order KR-1 (44 cards) arrived 2026-12-21 00:22 and sat unused. All 44 are in `PIC` in `kr-unit.js`. K-R16 g (ship), K-R17 o (cake), K-R18 c (tooth), K-R19 k + ck (snow), K-R20 e (ding) are table lines in `mk.js`; `node v2/app/k-read/mk.js` writes them (r1-r15 come out byte for byte the same). Ladder rows in `program.json` (one per rung), `mk.py` run.
- **Maker change (decided, and why):** `FIRST` had c and k as one key `k` (shown as "c"), so a c rung and a k rung could not both exist. Now `c` and `k` are two letters and `SAME = {c:'k', k:'c'}`: a pile never sits against its twin, a twin's pictures are never decoys, and "tap the letter for the first sound" never offers both. `KEY.k` is kite, `KEY.c` is cat. `start()` takes what there is when a letter has fewer than 3 other pictures (k has key and kettle: 2 to find of 6).
- **New act `ckSort` (only with `ck: true`, K-R19):** two piles, "k" + kite and "ck" + duck; cards are key/kettle and sock/rock/lock (duck is the pile, never a card; clock never: cl at the start). The k rung teaches one more Watch me step (ck + duck) and its second Together is ckSort.
- **Pictures checked:** gum, guitar fit their lines. **elbow is drawn as a flexed arm** (a boy says arm or muscle): it is in PIC but NOT in FIRST.e. Tell the next order: e still has only elephant and envelope besides egg.
- **Checks run:** `G2ONLY=k-read/r1,...,k-read/r20` with `v2/tests/g2-math-pv.js` (r16-r20 added to its list): 40 oks, 0 fails (1366 all right, 390 with misses). `node docs/v2-all/program/mistakes.js k-read`: 20 lessons, 0 found. `v2/tests/half.js`: 0 fails. A generator check (70,000 items from r16-r20: every pile, every "starts like", every "first sound" letter, every ck card): 0 wrong. Looked at r19 Together (ck piles on the sleds) at 1366 and 390, r19 Watch me at 390.
- **Open:** (1) review KREAD-16-20 (fresh reviewer). (2) Game half: K ABC Unit 4 is still only on branch `v2-k-abc-unit4`; until it is on v2-all these five show "Coming soon"; when it is, print the lines with `node v2/app/k-read/mk.js map` and paste the r16-r20 ones into `games/half.js` (the g names in mk.js are `g-meet` etc. under u=4: check them against the game). (3) Feel: same as K-R1..R15 (below the bar until the scene grows in a way a 5-year-old sees).
- **Next step (exact):** K-R21..K-R26 (u, r, h, b, f, l with ff ll ss). Pictures are in PIC already. Add FIRST lines with care, only pictures a boy names one way: r: ring, rabbit, rug (rug may be called carpet: c! leave it out); h: hen (may be chicken: leave out), horse, hammer, house; f: fan, fork, feather (+ fish); u: up and under are drawn as a balloon and a cat under a table: not first-sound cards; u needs a new order. Then KEY (r rabbit, h house, l lock...), NEAR for r h f l, and table lines; ff ll ss needs an end act like ckSort.
