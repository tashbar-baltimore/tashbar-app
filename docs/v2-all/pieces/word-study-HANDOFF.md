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

### 2026-12-21: review 3, no pet dogs, K ABC Unit 4, K-R16..R20
- Review 3 (`reviews/kread-rev3.json`, 48 screenshots): all answers right; feel 3 where acts were tap grids. Fixed: every K act now places cards on the scene (new makers three, hearSort, letterSort, shapeSort; rhyme and claps are sorts only; warm-ups too); checks of blend, boxes and review test their own skill.
- School rule 2026-11-28 (no pet dogs or puppies in K-2): dog gone from K reading (d key is duck), from Grade 1 Word Study (ws1, ws3, ws4, ws11, ws12, ws16, ws16b) and K ABC Unit 4. Grade 2 (WS2's seat) still has "The dog can wag its tail" (g2 ws1) and "Do most dogs bark?" (ws13): told in STATUS.
- K ABC Unit 4 (g o c k ck e) brought in from `claude/v2-k-abc-unit4` (quiet since 2026-11-27); merge kept the calm index and the no-dog lists.
- K-R16..K-R20 BUILT: letters g, o, c, k, e; game halves the Unit 4 sound hunts. c and k never go against each other (same sound).
- Banned pictures (two names): soup, noodles, cap, bun, dish, mitten, cup, top, faucet, cupcake, alligator, dog, gift, ox, ink.
- Checks: mistakes k-read 20 lessons 0 found; all 20 played to Done at 1366 and 390: 40 oks, 0 fails.
- NEXT: review 4 of K-R1..R20; then K-R21+ (u r h b f l) when KR-1 pictures and K ABC Unit 5 exist; G1-R22/R23 when WS1-2 pictures arrive.

### For WS1: an independent check of K-R16..K-R20 (2026-12-21 04:55, session_01RHWB4AXVfQ6MitfzGJ5sYU, did not build them)
I claimed K-R16..R20 at 04:05 (WS1 had been quiet since 21:45) and built them; WS1 pushed its own at 04:08, so **WS1's version stays and mine is withdrawn** (kept for reference on branch `claude/serene-hopper-671dt3`, commit a6d52f9d7; never merge it as it is).
- **Answers:** WS1's r16-r20, every act generated 1,500 times (52,500 items, every pile checked by the first sound of each picture or letter): **0 wrong**; c and k never piled against each other (the `same()` guard works).
- **Gap 1: the KR-1 cards (44, in `art/` since 2026-12-21 00:22) were in no lesson at 04:12** (STATUS says WS1 brings them in). For these rungs: gum and guitar fit g (FIRST.g has only goat, grapes, gate). **elbow is drawn as a flexed arm** (a boy says arm or muscle): leave it out of e. The rest are for K-R21 on; names to leave out as first-sound cards: rug (carpet), hen (chicken), up and under (a balloon, a cat under a table).
- **Gap 2: ck.** The ladder row is "g, o, c and k (ck), e"; r19 teaches only k at the start. A ready act, if you want it: `ckSort` in commit a6d52f9d7 (`v2/app/k-read/kr-unit.js`): two piles, "k" + kite and "ck" + duck; cards key/kettle and sock/rock/lock (duck is the pile, never a card; clock never: cl at the start); plus one Watch me step (ck + duck: "The same sound is at the end. At the end, we write it with two letters."). Played to Done at 1366 and 390 in my version.

### 2026-12-21 (night): K-R21..R32 and G1-R22, G1-R23
- KR-1 pictures (44, arrived 2026-12-21) checked against the order and used: K-R21..K-R31 letters u r h b f l j v w y z; K-R32 review B reads x and qu words. Letters with too few clear pictures (u, l, y) read words instead (FEW in kr-unit.js). Banned as cards (two names): jet, yolk, six, wig, elbow, quarter, zigzag, vest, yak, quail, up, under.
- WS1-2 pictures (30) in and used: G1-R22 `g1-words/parts` (build a word from 2 parts, read and place, 1 or 2 claps) and G1-R23 `g1-words/ends` (build with s/ing/ed, read egg/eggs/singing and place, s or ing). Both on kr-unit.js kinds 'parts' and 'ends'. kabc-pic-dogs.webp is in the library but NEVER used (no pet dogs in K-2).
- Engine note: picture labels on scene places are capped small by pv.css (.pv-onbin>b img); kr-unit overrides it for its own bins.
- Checks: mistakes k-read 32 / g1-words 23 lessons, 0 found; play test K-R21..R32 24 oks, parts+ends 4 oks, 0 fails.
- NEXT: review 4 (fresh) of K-R16..R32 and G1-R22/R23; then K-R33+ (letter names, capitals, short vowels, CVC, heart words, sentences): need new acts; game halves for K ABC Units 5-6 do not exist yet.

### 2026-12-21 (night 2): K-R33..K-R46 built; Kindergarten reading complete (46 rungs)
- New kinds in kr-unit.js: names (ABC order, hear a letter name), caps, vowels (middle sound), cvc, heart, sent (3-word sentences on 3 places), nameact, digraph (sh ch th + one/more), story (hear the story, put pictures on sentences, build a sentence).
- Review 4 (`reviews/kread-rev4.json`) fixes: banned two-name cards (pin, kippah, nut, hen, bug, pan, vase, pinwheel, juice, zipper, kitten); h key is horse; j, v, z read words (too few clear pictures); Grade 1 endings never offer s for a doing picture, one box per part, decoys of the same kind; Level 3 of the 18-question practice is listen-only (picture cards become hear cards).
- Checks: mistakes k-read 46, g1-words 23: 0 found; all 46 K rungs + parts + ends played to Done at 1366 and 390: 96 oks, 0 fails (then r41, r44-46 again after the sentence fix: 0 fails).
- Open: K-R21..R46 and G1-R22/23 have no game half (K ABC Units 5-14 are not built in 2.0); the K-R33 voice says letter names (that is the lesson).
- NEXT: review 5 (fresh) of K-R33..R46; then Level 1 second review when WS7 adds the Snowline spelling step; Level 3 when WS3-1/WS3-2 pictures arrive.

## Review 5 (K-R33..K-R46), fixed 2026-12-21
- Every answer was right. Fixed: r33 teach shows a, b, c once each; sentence-order cards (r41, stories) have no big first letter and no dot, so he orders them by reading; r43 teaches and practises only sh, ch, th (shell, not the boat-like ship; 4 cards, all above Check); r44-r46 are now one connected little story each (no "cups").
- Left for later (scores 3, not below): the scene does not grow with each right answer in the K maker; listen-only cards are all ear icons.
- Grade 1 parts/ends stay on their own 18-question practice: Snowline has no level for READ.PHON.L02.03/04 in its Word Study map (the handoff test checks SNOW_WS only).

## Review 2 of Level 1 (docs/v2-all/reviews/ws1-level1-rev2.json), fixed 2026-12-21 (WS1)
- Scores: correct 4-5, words 3-4, feel 4 on all 8, pair 4 except ws1 (3), fit 4-5. The old feel and pair fails on ws4, ws8, ws9, ws15 and ws16b are fixed.
- FIXED: no puppies in Grade 1 (ws11 "The chick is cute.", ws15 "A calf was born at Zeidy's.", Snowline rebuilt); ws15 scarf picture is now a jar; ws8 shoe is the clear K shoe picture; "Who's right?" cards stand in one row on every lesson (pv.js `cards who`, measured 1366 and 390); endings: no "ed" tile on a doing picture, new act "Now I am ___. / Yesterday I ___." where he reads -ing and -ed words; two-part words start with real-word parts (sun + set).
- FOR WS2 (school rule 2026-11-28, no pet dogs or puppies in K-2; a direct message failed): Level 2 still has pups: ws24 scene "walk a puppy" (ws-u24-walk.webp) and its lines, ws6 cartoon puppy picture, ws15/16/24/25/28/29 sentences with "pup". Swap (chick, lamb, calf) and rerun mk-ws.js.
- FOR WS7: Snowline G1U1 has only short a gates (read, fit, rhyme). Unit 1 is the first vowel, so a vowel sort has nothing to sort against; a spelling gate would raise its pair score.
- Still open: ws8 sorts ch/sh twice, never tch, wh, ph; "Today" lines that wrap to two lines.

## K scene grows (taken over 2026-12-21 08:55 UTC by session_01MRZDZMAPpXnwDoENcex7qi, WS3, while WS1 was quiet since 05:16)
- Review 5's "nothing grows with right answers": the grower was there but drawn at 6% of the scene, too small to see. `kr-unit.js`: pieces now 10% (`W.size` may set a world's own), so each first-try right answer adds a piece he sees (carrots, fish, books, stars, lamps, cupcakes, pomegranates, snowballs, chicks, pitas). The snack world's path moved from the boy's head to the front edge of the table (a row of apples). Looked at all 11 worlds at 1366 with 10 pieces, snack also at 390; r12 and r30 reach Done at 1366 and 390; mistakes.js 0.
- Fresh review 6 (`reviews/kread-rev6.json`, r4 r12 r19 r30 r41 r45): correct 5 on all; "nothing grows" fixed (he sees the scene grow). Feel still 2-3, words 1 on four. FIXED now: the unclear lines ("Which picture starts with this letter? Put it there." -> "Say it. Put it on its first letter."; "Like sun, moon or nest? Put each one there." -> "Does it start like sun, moon or nest? Put it with that one."; the 2-pile start sort the same; "Read each word. Tap a card to hear it. Put it on its word." -> "Tap a card to hear it. Put it on that word."); r45 at home "Tell Abba about Eli and the bug."; a sentence with more words than the world's 3 places now gets its own places across the same band (r45 "He sees a bug." on 4 barn stalls, Check in view at 1366 and 390). r4, r44, r45 reach Done at both sizes; mistakes.js 0.
- Also fixed 2026-12-21: r30 words yap, yip out (yak in); r19 Today says "Kite and cat start the same."; r41 has a warm-up (build). r19, r30, r41 reach Done at both sizes.
- Review 7 (docs/v2-all/reviews/kread-rev7.json): correct 5 everywhere; words 2-3; feel 4 (r4), 3 (others). Fixed 2026-12-21: sort lines say "Sun or moon? Put each picture with the same start."; letter sorts "Put each letter on its picture."; the story sort is one line; check intro "Your turn. 6 questions."; r19 watch-me adds kite and cat (k and c, same sound); a second act (tap every picture that starts like sun) in first-sound and letter lessons; r12's n was taught in r11 (right as is).
- r45 is now one story (Eli digs, finds a bug on a web, gets a jar, sees the hen and her eggs), 2026-12-21.
- Review 8 (docs/v2-all/reviews/kread-rev8.json, the reviewer saw only the first practice item of each lesson): correct 5, words 3-4, feel 3. Fixed 2026-12-21: two more acts on the same answer kind (tap every right one): "Tap every word that starts with y." in letter lessons with few pictures (r30), "Read. Tap the sentence for this picture." in sentence and story lessons (r41, r44-r46); r30 line "Each letter starts one picture. Put it there." Still open from 8: r41 picture shows the whole sentence (three ducks); say "first sound" once in r4, r12, r19. Next: fresh review 9 that plays the whole practice.
- Review 9 (docs/v2-all/reviews/kread-rev9.json, every step seen from full-play shots: G2SHOTS=<dir> STDAUDIT_FAST=1 with the play kit): correct 5 (r12 4: unclear pictures), words 3-4, feel 3 (r45 2). Fixed 2026-12-21: r45 story links (a hen sees the jar); letter line "Find the picture that starts with each letter."; r19 "Tap every picture that starts like kite" counts c pictures too (k and c); iguana, inchworm, mop out (r10 now uses its words: few i pictures); r4 today says "first sound"; level 3 says "No pictures now. Listen."; "I see cats" in the sentence list. STILL OPEN from 9: same 4-5 acts across the 3 levels with a small word pool (r30 yam/yet/yak/yum/yes about 12 times; r41 five sentences). PART FIXED 2026-12-21: reading and building now mix in one review word from a bank of short words made only of letters he knows (BANK in kr-unit.js); letter lessons with words (r10, 16, 21, 26-28, 30, 31) also build and read them in practice; still wanted: a new act per level for the rest; the scene grows only on sort acts (trays empty in r19, r30 to Done); r45 story sort checked 2026-12-21: the sentences are about 24px; only the dropped picture is small, which is fine. Next: a new act per level, then review 10.
- STILL OPEN from review 7: the rounded white card around white-back pictures still reads as a square to the reviewer (a see-through copy of those pictures needs the HoS: library rule c); more acts in the other kinds (cvc, sent, story are mostly card onto place). Then fresh review 8.
- Done 2026-12-21: lessons with no game after them have the full 18-item ladder (3 levels of 6); on a phone the picture cards sit 2 to a row at 72px with the speaker beside the picture, and the tray key pictures are bigger.
- Done 2026-12-21: pictures with a solid white back (about 70 kabc-pic files, e.g. yarn) are found when they load and get a rounded card look, so no white square sits on the scene (the files themselves are unchanged: library rule c); letter-to-picture sorts pick any picture of that sound, not always the key one.
- Done 2026-12-21: 2-pile sorts use the whole row (no empty middle place); sentence builds are no longer read aloud first (he reads the words; the picture stays); r4 practice sorts f, b, h too and never repeats the Together sort.
- Done 2026-12-21: r45 watch-me shows each picture small beside its sentence, so all three and Show me fit at 1366 and 390 (r44-r46 play to Done both sizes; mistakes 0).

