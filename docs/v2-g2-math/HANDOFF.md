# HANDOFF: 2.0 Grade 2 Math (branch claude/intelligent-lovelace-7ril24)

Plan: `docs/v2-g2-math/PLAN.md`. Art order: `docs/art-orders/G2-MATH-KIT.md`. Claim: row in `docs/v2-gallery/WORKING.json` (this branch adds the row; account 03's branch `claude/charming-shannon-e36b4o` holds the board file, so merge the row there).

## 2026-12-14 (morning): Unit 3 reviewed and fixed; Unit 4 Lesson 1 (coins) built
- Fresh review of add4, sub2, word2 (`docs/v2-gallery/reviews/g2-unit3.json`): overall 3 / 2 / 4. Fixed: sub2 mixed review could make a sum over 999 (range cut); the "add back" item no longer shows its answer (now "? − b = d"); add4 Who's right why matches 61214; mixed items no longer repeat numbers; two-zero cases replaced by one-zero cases (taught); every generated story's why now uses the boy's own digits (`PV.whyAdd`, `PV.whySub`); level labels and decoy options fixed.
- Unit 4 (measurement): `money1` count coins (pushka scene from the library; coins drawn as clean value tokens; new kinds `count` and `pay`). Passes at both sizes.
- Unit 4 Lesson 2 `money2` (make change from $1: hop to 100, give coins with a live 'price + change = 100' line) and Lesson 3 `time1` (time to 5 minutes; new kinds `tread` read the clock, `tset` set the clock; scenes g3-clock-c10/c2 from the library).
- Ladder: never gives the same item twice in a row.
- Unit 4 Lesson 4 `len1` (inches with a ruler; kinds `rmeas`, `rcut`) built and passing.
- Fresh review of money1, money2, time1 (`reviews/g2-unit4.json`): 4 / 4 / 3, no wrong answers. Fixed: time1 teach3 words now match the clock; no "undefined" after a failed check; money2 Who's right distractor 60¢ matches its why; time1 big2 is a clock reading; plain "What slipped" lines; level 3 change items show no running total.
- Next (exact): Unit 5 geometry and fractions (GEO): L1 shapes by sides and corners, L2 halves, thirds, fourths; then Unit 6 data (picture and bar graphs).

## 2026-12-14 (before dawn): Unit 2 reviewed and fixed; Unit 3 Lessons 1-2 built
- Fresh review of sub1, add2, word1, add3 (`docs/v2-gallery/reviews/g2-unit2.json`): no wrong answers; overall 4 / 4 / 3 / 4. Fixed: word1 drops the untaught "how many did he get" stories; word1 Done shows the sorted cards; add3 check has no method prompts; sub1 missing-number why uses take away (count up comes next lesson); mixed review has today's skill; no 3-number sums before add3; hop screen gives no hints in the check; sub1 "What went wrong?" options are clean.
- Not fixed yet (judgement, for the next pass): big moments in add2/add3 repeat the practice tool (3 orders/tables); same oven picture on hook and Done (waits on the kit art).
- Unit 3: `add4` (add 3-digit with trades, Chanukah trucks) and `sub2` (take away 3-digit with breaks, across a zero, check by adding back).
- Unit 3 Lesson 3 `word2` (big-number stories; make your own story) built and passing. Look page has every lesson.
- Next (exact): one fresh review of add4, sub2, word2; then Unit 4 (measurement from 1.0: money first, then time to 5 minutes, then length).

## 2026-12-14 (late night): Unit 2 Lessons 3-5 built
- New shared tools in `pv.js`: `hop` (number line, hops of +10 and +1, then "how far?"; `PV.hopline` draws it), `story` (read a word problem, tap + Add or − Take away, then solve), `three` (tap the two numbers that make a ten, then the total).
- `add2` count up on a number line (47 → 80; 62 − 38 as 38 → 62). `word1` word problems (in all / left / how many more / how many did he get), big moment = sort 6 story cards into the add and take-away piles. `add3` add three numbers by finding a ten first, big moment = 3 Kiddush tables.
- Test: take-away mats are now played by breaking and taking back (`takeTo`), plus hop, story, three and sort handlers. All 9 lessons pass the test at 1366 and 390 (with misses).
- Next (exact): one fresh review of the 4 new Unit 2 lessons; then Unit 2 Lesson 6 (check take-away with adding) or Unit 3 (money / time from 1.0).

## 2026-12-14 (night): reviews of Lessons 2-4 fixed; Unit 2 Lessons 1-2 built
- Fresh review (`reviews/g2-pv2..4.json`): overall 3 / 3 / 4, appeal 3 / 3 / 4; pv2 "Needs work" for an ambiguous "What is the 6 worth?" (repeated digit). All findings fixed:
  - pv2: worth question uses distinct digits; stretch drops a 0 part (600 + 8, as taught); untaught "300 + 14" and "13 tens" removed; 4 slips (5+ steps) with a picture of what the van gets; grammar.
  - pv3: highlight matches the words; "=" items in practice and the check; "make the biggest" done together first (we5); the smallest-number task always has a 0; shorter lines.
  - pv4: teach3 picture matches its words; new teach4 "10 less than 403" (break a box); jumpWhy shown on mat misses; breaking a box is no longer called a mistake; shorter lines.
  - All: today's skill shown at the top of the first screen ("Today: I can ..."); mixed review has 2 items of today's skill; a wrong amount is judged wrong before any "trade" note.
- Unit 2: `add1` (add with a trade, mat + paper) and `sub1` (take away with a break, mat + paper) built; both in the test.
- Next (exact): run the test (all 6 lessons), push, republish the look page; fresh review of add1 + sub1; then Unit 2 Lesson 3 (count up on a number line: 47 + ? = 80, 80 - 47).

## 2026-12-14 (evening): the whole Place Value unit is built
- Lesson 3 "Load the van" (compare with <, =, >; order 3 numbers; make the biggest/smallest from digit cards) and Lesson 4 "The phone rings" (10/100 more and less, across a hundred, with Break on the mat) are built on the same tools.
- New tools in `pv.js`: sign, rank, make, pick, pad, digits, stretch; the mat has Break (box -> 10 trays, tray -> 10 ones).
- `v2/tests/g2-math-pv.js` plays all 4 lessons at 1366x768 (all right) and 390x844 (with misses). `G2SHOTS=<dir>` saves a picture of every screen (scratch only, never in the project).
- Next (exact): one fresh review of Lessons 2-4 (`reviews/g2-pv2..4.json`), fix under-3 rows; republish the look page with all 4 lessons; then Unit 2 (add and subtract within 100 on the tray mat).

## 2026-12-14 (later)
- Fresh review of PV1 (`docs/v2-gallery/reviews/g2-pv1.json`): overall 4, appeal 3, ready for final review; fixed: trades now taught (teach4, we5) before Level 3, Trade button on every mat, van picture on a wrong pack, "1 hundred" grammar, fixed form order in the ladder, check slips show their why, Naftali's chart.
- Lesson 2 "Zaidy's slips" (stretch and squeeze) built on the same tools; `v2/tests/g2-math-pv.js` plays both lessons, both sizes, all pass.
- Look page for the HoS (private to account 06 until shared): https://claude.ai/artifact/31tw6BLwggvjnFRPVjVfTq (slug 1052482a-f983-43e2-912c-959167f51d6c). Republish: copy dist, rewrite '/pics/' to '../pics/', publish_files patch.
- Next: Lesson 3 (compare), Lesson 4 (10/100 more and less), then one fresh review of Lessons 2-4.

## 2026-12-14
**Done**
- The shared stage for 2.0 lessons: `v2/app/stage/stage.js` + `stage.css` (port of the FX test: grower, jar, streak, voice, sounds, sparks, coin, stars, New best; money shown as a preview of the server's rates, pays nothing itself).
- Place value tools + runner: `v2/app/g2-math/pv.js`, `pv.css`.
- Lesson 1 sample "Zaidy's Kiddush" (`pv1.html`, `pv1.js`): hook (library picture) and tap 10 trays into a box; review 2; teach 3 (meet 100/10/1, worked 243, worked 305); together 4 (glow hints fade; Who's right 57 vs 507 with Dovid and Avi); practice 12 in 3 levels (build / read / words; zeros; mixed-up order and trades), fresh item after a miss; big moment: pack 3 orders, a wrong pack shows what the van brings, the third needs a trade (16 trays -> 1 box 6 trays), then 777 in all; What went wrong (Naftali's 46); mixed review 4 (10 more, compare, count by 10s, tens and ones); check 6, pass 5, set B; Done with stars, the 3 order slips and a home task.
- Played at 1366x768 (all right, 3 stars) and 390x844 (with misses: set A 4/6, set B 6/6, 2 stars). No page errors. `v2/tests/g2-math-pv1.js` passes.

**Next (exact)**
1. Fresh reviewer (did not write it) scores PV1 against STANDARD.md with fit and appeal -> `docs/v2-gallery/reviews/g2-pv1.json`; fix anything under 3.
2. Publish a look page for the HoS (artifact) with the lesson, then build Lesson 2 (stretch and squeeze) with the same tools while he looks.
3. When kit art arrives: swap the grid blocks' bins and grower for the rugelach cut-outs, add Zaidy poses beside instructions.

**Decided and why**
- Grade 2 Math: listed in `v2/FEATURES.md` as the second piece to move; nobody held it.
- Base-ten pieces are drawn in code as clean interface (they are the math model, like word tiles); illustrations only from the library / image account.
- Lesson 1 = 1.0 L03.02 (the boy's first in the skill map), not id order.
- Check pays nothing and gives no live feedback (LESSON-STAGE guardrail); money and the tray grow only on first-try right answers.

**Waits on**
- Money for lessons: a server piece (1.0) once the HoS says lessons pay like games.
- Kit art: the image account fills G2M-1..21.
- A 2.0 approver's look; the HoS sees the full thing before anything goes live.

**Run the checks**
`node v2/build.js` then serve `v2/dist` (any static server) and open `/g2-math/pv1.html`. Test alone: a Playwright browser passed to `require('./v2/tests/g2-math-pv.js')` (`G2ONLY=add2,word1` plays only those; `G2SHOTS=dir` saves every screen).

## 2026-12-14 (later): Unit 5 L1 built
- frac1 (fair shares: halves, thirds, fourths). New kinds `shade`, `equal`; big moment cuts 3 tables, then shades one share. Test passes at 1366 and 390 (with misses); screens looked at.
- geo1 (shapes by sides and corners) built: new kinds `trace` (tap sides or corners), `shapes` (tap the shape), `dots` (make a shape on a dot grid; three dots in a line are caught). Passes at both sizes; screens looked at.
- Unit 5 fresh review (docs/v2-gallery/reviews/g2-unit5.json, both 4/5) fixed: dot shapes whose sides cross are now caught (PV.xseg); teach frames line up with their notes; the bigger-piece answer is no longer always on the left; check slips show the answer (`ansText`); wording.
- data1 built (Unit 6 L1): kinds `bset` (tap to set each bar), helpers PV.bars (bar or picture graph), PV.tally. Passes at both sizes; screens looked at.
- Look page refreshed with frac1, geo1, data1 (version 1797232348-8f55).
- num1 built (Unit 7 L1, odd and even): kind `pairs` (tap two counters to pair; then Even or Odd), helper PV.toks (counters, two rows, arrays). Passes at both sizes; screens looked at.
- num2 built (Unit 7 L2, arrays): kind `arr` (tap a spot; the array fills to it). Passes at both sizes; screens looked at.
- Review of data1, num1, num2 (docs/v2-gallery/reviews/g2-unit6-7.json, all 4/5) fixed: num1 doubles ask is no longer ambiguous; the array readout no longer shows the total; num2 never makes square arrays for rows/each and its match options are clean; data1 wording and slips. Big moments in the newer lessons now give the same task again after a miss, so what he made is always right.
- len2 built (Unit 4 L5, centimeters, how much longer): PV.ruler takes {cm:true} (0-30 cm, true scale against inches); rmeas and rcut take it.cm.
- Look page refreshed (version 1797233095-935b): every lesson through num2 and len2.
- "Redo after a miss" added to the PV.ask big moments of add2, add3, len1, money1, money2, time1 (mat-style big moments already wait for the right build). Tests pass.
- PV.check never gives the same question twice in a row (it was a rare random repeat in len1's check).
- Full run 2026-12-14: all 22 G2 lessons reach Done at 1366 and at 390 with misses; no fails.
- Next (exact): a feet and yards lesson (len3) or a 3-digit word-problem lesson with a bar model (word3); then a full run of every G2 lesson; then a fresh review of len2.

## 2026-12-14 (self-audit)
- Self-audit against STANDARD.md and LESSON-STAGE.md: docs/v2-g2-math/SELF-AUDIT.md. The teaching meets the standard; appeal is about 3 (plain mid-lesson screens).
- Changed for all 22 lessons: the guide's picture sits beside every instruction (PV.run `guide`, default Zaidy); teach lines appear one at a time in big type; Together hints shrink (`PV.nextHint = [text, behindButton]` before the ask; open on we1, a Hint button on we2-we3); counters are bigger.
- Waits on: the picture service the HoS offered (host name, then a secure key form), or sending art order G2M-1..21. Then build mid-lesson screens from real pictures and turn keypad/word answers into acting on the scene.
- Next (exact): once pictures are available, start with money1 (real coins) and pv1 (rugelach trays); meanwhile make wrong moves in big moments show their result.

## 2026-12-14: Pixabay pictures (next session starts here)
- Environment `tashbar-app` (personal) allows pixabay.com and cdn.pixabay.com. The key is in the env variable `PIXABAY_KEY` (never print it, never write it to a file or commit it). Call: `https://pixabay.com/api/?key=$PIXABAY_KEY&q=...&image_type=photo&safesearch=true&per_page=20`.
- Decided (the person working with the HoS, 2026-12-14: "use your judgment on the pictures"): use Pixabay photos only for real objects (coins, clocks, rulers and ribbon, socks, cakes and kugel, shtenders, sukkah, school things). The cast and the story scenes stay the drawn storybook pictures from the library.
- Every picture: check it against docs/HANDOFF-PICS.md before use (boys and men only, modest, kosher food, no text in the picture, no symbols of other religions, no Divine Name). Save the original in art/originals/, the app file in art/pics/ (webp, within the size limit), and a catalog row via `node tools/art-catalog.js` with source URL, licence "Pixabay Content License" and alt text. One art row per item; never replace or rename a library item.
- Order of work: 1) money1 and money2: real US coins (penny, nickel, dime, quarter, front side) in the coin kinds, in place of the code-drawn circles; 2) a picture on every mid-lesson screen of each lesson, from its story's objects (a small picture beside the model); 3) turn keypad or word answers into acting on the picture where it fits; 4) wrong moves in big moments show their result. Test each lesson changed (G2ONLY=... via the v2 test), look at the screens at 1366 and phone size, and push after each lesson.

## 2026-12-14: real coins in money1 and money2 (step 1 done)
- The key is in the env variable `PIXABAY_API_KEY` (not PIXABAY_KEY). Run the finder as `PIXABAY_KEY="$PIXABAY_API_KEY" python3 -I tools/pics-find.py <dir> "words" --src pixabay`.
- Decided (the person working on 2.0, 2026-12-14): the words stamped on real coins (incl. "In God We Trust") may stay; written as an EXCEPTION in each coin's catalog row. No blurring.
- Added `art/pics/g2m-coin-{penny,nickel,dime,quarter}.webp` (256 px, round cut-outs, transparent) with originals and catalog rows. Penny, nickel, quarter show the front; the dime shows the back (torch): Pixabay has no sharp dime front. The nickel is the only usable modern nickel on Pixabay and is a little soft: replace it when a sharper one turns up.
- `pv.css` `.coin` now shows the photo with a small value tag under it (sizes keep the real coin proportions). `PV.coin` is unchanged, so every coin screen in money1/money2 got the photos. Test `G2ONLY=money1,money2` passes; looked at 1366 and 390.
- Step 2 for money2 done: the store's goods are real library photos (pretzel, cup of juice, pencil, eraser, cookie, notebook, crayons; `ITEMS` in money2.js). Every hop, give-change and story screen shows the item with its price (`.story.shop` tag; `pay` kind now shows `it.show`). Dropped "ruler" and "box of crayons": their photos have printed words. money1 needs no extra picture: every coin screen already shows real coins.
- To look at one screen: build to a folder (`V2_OUT=<dir> node v2/build.js`), open the page and call `PV.go()` until `window.__pv.id` is the screen you want.

## 2026-12-14: steps 2-4 for every lesson (the person working on 2.0: "go ahead with all and let me see it")
- Step 2 done: `PV.run({ photos: [[src, alt, keyword?], ...] })` puts a real-object photo beside the instruction on every learn / together / practice / build / mixed screen that shows no picture of its own (`.st-photo`, never in the check). Photos take turns; a photo with a key word shows only when the screen's words name it (frac1: challah, pizza, cake, kugel; "pie" gets none). New Pixabay photos in `art/` (g2m-*): rugelach, pastries and croissants on trays, cookies on a rack (the bakery lessons pv1-4, add1-4, sub1-2, word1-2), socks (num1), rows of chairs and desks (num2), a ribboned box (len1), colored paper (len2), paper chain and garland (geo1), sticker sheets (data1). Library photos reused: challah, pizza, cake, kugel (frac1), clockwork and a clock key (time1), red ribbon (len1), sukkah (geo1). A bakery boxes photo was dropped (black bands).
- Step 3 done where it fits: `PV.act` answers by acting on the picture instead of the keypad, outside the check (`it.act`): `rows` / `addrows` (tap each row of an array: num2, len2), `clock5` (tap the number the long hand points to; the 5s count around the clock: time1), `scale` (tap the graph's line at the top of the bar: data1, num2). The test answers these (`#actok`). Still keypad: "how many more" and totals on graphs, warm-ups, count-on coins.
- Step 4 done: in a big moment (`sec: 'build'`) a wrong move first says what it made (`PV.resultOf`: you packed 142; your coins make 30¢; your clock says 3:25; that makes 7 inches; 3 rows of 4 make 12; you shaded 2 parts), then the fix. frac1's cut already showed its result.
- Look page republished 2026-12-14 (all 22 lessons pass the test at 1366 and 390). NEXT: the HoS's look; fix what he sends back. Open: the nickel photo is soft (replace when a sharper one is found).

## 2026-12-14: "keep going" round
- `PV.act('gap')`: "How many more X than Y?" on a bar graph (data1 `more()`, num1 mixed). A dashed line at the shorter bar; he taps each part of the taller bar above the line, then Check. Test taps vj+1..vi (one short when wrong).
- Real-sock counters in num1: `PV.run({ token: src })` / `PV.tok(src)` draw counters as small photo tiles (`body.tok-pic`); num1 big moments use Avi's picture as the token (boys), `oops` goes back to socks. New art: `g2m-sock-cutout` (cut from g2m-three-socks). Phone sizes: 31 px tiles, 6 px gaps, so 9 in a row fit at 390.
- Test `G2ONLY=data1,num1` passes at 1366 and 390. Look page republished (version 1797279688-9661).
- Lesson length: DECIDED (the person working on 2.0, 2026-12-14): no "make your own" step and no extra practice. Repetition after he learns the skill comes from the games, built elsewhere and to be blended in soon. Keep lessons as they are. NEXT: the HoS look; then more acting on scenes where it teaches.

## 2026-12-14: ruler drags and more acting on the picture (the person working on 2.0: "go ahead with all the ruler drags and all that types of stuff")
- Ruler drag: every `rmeas` outside the check (len1, len2, frac1, geo1) now shows the ribbon and a ruler he drags (or slides with ◀ ▶) until 0 is at the ribbon's start (dashed line turns green, "0 is at the start ✓"); then he taps the number where it ends. Starts misaligned: ribbon not at 0 keeps the ruler at 0; ribbon at 0 starts the ruler 1-2 off. Tapping before lining up is marked wrong with "0 was not at the start". `window.__rdrag = {o, a}` for the test. `it.nodrag` keeps the old way. The check keeps the plain tap/keypad.
- New `PV.act`: `longer` (len1 "How much longer is red?": tap each inch past the blue line; inches only, cm pieces are too small on a phone), `onerow` (num1 "Two equal rows make 12. Each row?", num2 "How many in each row?": tap each counter in the top row), `pieces` (frac1 "How many halves make the whole?": tap each part). data1 big2 "How many more voted Zoo than Boats?" now uses `gap`.
- Left on the keypad on purpose: warm-ups (they are quick recall), cm "how much longer" (len2), money2 "how much change" (it has its own counting-up screens), word problems.

## 2026-12-15: audit and the permanent template ("do an audit ... then let's hit that permanent template")
- Audit against the new rules (`docs/LESSON-STAGE.md` on branch `claude/lesson-stage-rules-2`, updated 2026-12-14): results in `SELF-AUDIT.md` (bottom). Teaching order, check, money, words: pass in all 22. Fails: the Khan Academy Kids look and "no objects drawn in code" (clock, ruler and ribbons, fraction cakes, counters, base-ten blocks), both waiting on the world kit art. Fresh independent review not yet done.
- Kit order grew: G2M-22..30 (clock face and hands, wooden ruler, ribbons, round cake, cake tray, cookie counter, shtender, base-ten blocks). The whole order (G2M-1..30) is still "to order": it goes to the HoS's image account by email.
- The permanent template: `docs/v2-g2-math/LESSON-TEMPLATE.md` (files, the fixed screen order, skeleton, the menu of acting answers, pictures, the before-anyone-sees-it steps). Every new math lesson, any grade, starts from it.

## 2026-12-15: Grades 3-8 started ("just go from 2 to 8")
- Plan and status table: `docs/v2-math/PLAN-G3-8.md` (Grade 3 = 23 lessons from 1.0 `src/U_G3_MATH_*`; then Grades 4-8). Every lesson from `LESSON-TEMPLATE.md`.
- Shared engine changes: the test opens `page: 'g3-math/<id>'` lessons; arrays wider or taller than 6 draw smaller (`.tkarr.sm`) so 10 x 10 fits a phone.
- Grade 3 Lesson 1 `v2/app/g3-math/times1` (0, 1, 2, 5, 10; pushka dimes and nickels; big moment: build 3 bake-sale trays as arrays) passes at 1366 and 390. NEXT: times2 (3, 4, 6 from known facts; 1.0 OPS.L04.05).
- Grade 3 Lesson 2 `times2` (3, 4, 6 from doubles; Shabbos tables) passes at 1366 and 390. New act `split` in pv.js: the array cut after `it.top` rows, top part blue, bottom orange; he taps each part and sees "2 × 8 = 16 + 1 × 8 = 8 → 24". NEXT: times3 (7, 8, 9; 1.0 OPS.L04.06).
- Grade 3 Lesson 3 `times3` (9s = ten rows less one, act `minus`; 8s = times 4 doubled; 7s = 5 rows + 2 rows; Sunday shiur shtenders) passes at 1366 and 390. NEXT: times4 (every fact to 10 x 10, break apart and turn around; 1.0 OPS.L04.01).
- Grade 3 Lesson 4 `times4` (break apart = 5 rows + the rest; turn around; big moment: new kind `findall`, find every fact that makes 24, 36, 48; a wrong pick says "7 × 4 = 28. You missed 6 × 4."). times3 big moment changed to its own quick-way moves so the unit does not repeat the array build in every lesson (Teaching standard: no task repeated in every lesson of a unit). NEXT: div1 (share equally / equal groups; 1.0 OPS.L04.07).
- Look page (artifact 1052482a-f983-43e2-912c-959167f51d6c) now has a "Grade 3 Math (new)" section with times1-4 (version 1797301451-4d61). The look copy lives in the scratchpad `look/` folder; the g3 files there use ../pics paths and the html loads ../g2-math/pv.*.
- Grade 3 Lesson 5 `div1` (share equally / equal groups; Lag Ba'omer snacks): new kinds `deal` (tap a plate to deal one; fair = equal) and `group` (tap the pile into bags of g), cookies are the real cookie photo. Big moment: deal 24 to 4, bag 20 by 5s, every fair way to share 36. Passes 1366 + 390. NEXT: div2 (divide as a times question backwards; 1.0 OPS.L04.02).
- Grade 3 Lesson 6 `div2` (divide = times backwards; Seder): new act `upto` (count up by rows of k to the total; the rows are the answer; too many rows shows "8 rows of 5 make 40. We need 35."). Big moment: 3 Seder tables by counting up, then prove 32 ÷ 8 = 4 with every fact. Passes 1366 + 390. NEXT: times5 (times tens; 1.0 OPS.L04.08).
- Grade 3 Lesson 7 `times5` (times tens: small fact, then the tens; Rabbi Sasson's supply room): practice and big moment on the place-value mat (kind `build`, bins box/tray), 6 × 50 lays out 30 trays and trades to 3 boxes; a wrong pack shows what he packed. Oops = the 3,000 mistake, fixed on the mat. big2 = findall every way to 240. Check questions are kept different (checkSet `one()` by `short`). Passes at 1366 and 390 (7 runs). NEXT: est1 (round to 10 and 100, 1.0 PV.L04.01).
- Grade 3 Lesson 8 `est1` (round to the nearest 10 and 100; Rabbi Toledano's can drive): new kind `round` in pv.js (number line lo..lo+10·st with a dashed halfway mark; he taps the tick where the number sits, then the nearer end; `nop` = dot already placed, used for hundreds and later levels; resultOf says '43 is 7 from 50, but 3 from 40.'). Big moment: the can report (67, 85, 342) rounded; big2 findall 'about 50 cans'. Passes at 1366 and 390. NEXT: est2 (estimate sums and differences, 1.0 OPS.L04.03).
- Grade 3 Lesson 9 `est2` (estimate sums and differences, reasonable or not; Rabbi Toledano's tzedakah slips): round each on the line (kind `round`), build the estimate on the mat (`build` with `est:true`, so a wrong build says 'You built 800. The estimate is 700.'), judge slips, findall 'which slips must be counted again'. Shared fixes: on a phone the side photo is smaller and the heading shrinks when a photo is there (pv.css), so a long word no longer pushes the speaker off the screen; the test now names the screen that is too wide. Passes at 1366 and 390; money2 re-run passes. NEXT: word3 (two-step word problems, 1.0 OPS.L04.09).
- Grade 3 Lesson 10 `word3` (two-step stories; the class plans a siyum): new kind `two` in pv.js (story box; Step 1 and Step 2 rows; he taps the sign, works step 1 on the keypad, the answer drops into step 2 in blue, then sign and answer for step 2; `rev` puts the carried number second, e.g. 40 − 30; a wrong sign or answer ends the try and shows why). Story makers: chairs, juice, cookies, shelves, stickers, pages. Big moment: three siyum jobs, big2 the masechta pages. Passes at 1366 and 390. NEXT: pat1 (patterns in the times table, 1.0 ALG.L04.01).
- Grade 3 Lesson 11 `pat1` (find the rule in a number pattern; Eli's pushka): new kind `hchart` in pv.js (number chart 1..50 or 1..100, 10 a row; mode `color` = tap every number in the times pattern, then Check, the stripes show; mode `seq` = the list is lit blue, he taps the next numbers by the rule, a wrong tap says 'You tapped 19. 14 + 6 = 20.'). Lesson rule found on the way: a generator that always makes the same task must vary on a retry (`nextOf`), or the boy gets the identical chart again. Big moment: three pushka lists; big2 colors the 9s. Passes at 1366 and 390. NEXT: frac3a (unit fractions, 1.0 FRAC.L04.01).
- Look page updated (version 1797303408-f5c9): Grade 3 lessons 1-11 are on it. To republish: copy the changed files into scratchpad look/ (g2-math pv.js/css, g3-math, pics), change '/pics/' to '../pics/', publish_files patch, then edit index.html to add the card.
- Grade 3 Lesson 12 `frac3a` (fractions on a number line; the bus route home 0 to yeshiva 1): new kind `fline` in pv.js (0-1 line in it.d equal jumps; mode `place` = tap the mark for a/d, only 0 and 1 labeled, a wrong mark says 'That mark is 3/4. We need 2/4.'; mode `shade` = a dot sits at a/d, he shades the jumps from 0, the runline counts '3 of 4 jumps: 3/4', then Check). Look-only lines (`mini`) use the same CSS, so they fit a phone. Big moment: three boys' bus stops; big2 Tzvi at 2/3. Passes at 1366 and 390. NEXT: frac3b (1.0 FRAC.L04.03, equal fractions).
- Grade 3 Lesson 13 `frac3b` (equal fractions; pizza trays at the Chanukah party): new kind `fbar` in pv.js (top tray shows a/b in blue; his tray in d pieces; he shades until it covers the same, label counts k/d live outside the check; wrong says 'You shaded 2/8. 1/2 covers 4/8.'), helper `PV.fbarH(d, a)` draws a plain tray for look-only screens. Big moment: three fair shares (1/2 in eighths, 2/3 in sixths, 3/4 in eighths); big2 1/4 in eighths. Passes at 1366 and 390. NEXT: frac3c (whole numbers as fractions, 1.0 FRAC.L04.04).
- Grade 3 Lesson 14 `frac3c` (whole numbers as fractions; Erev Shabbos challah orders): new kind `trays` in pv.js (it.w trays of it.b pieces; he shades it.n pieces; the runline says '8/4 = 2 wholes' as he goes). `fline` now takes `wn` (line 0..wn, wholes labeled, in place mode every mark after 0 can be tapped). Big moment: three challah orders (8/4, 9/3, 12/6); big2 6/2 on the line. Passes at 1366 and 390; frac3a re-run passes. NEXT: frac3d (compare fractions with the same top or bottom, 1.0 FRAC.L04.05).
- Grade 3 Lesson 15 `frac3d` (compare fractions with the same top or bottom; kugel pans at the Shabbos table): new kind `fcmp` in pv.js (two pans; he shades a1/b1 and a2/b2, then taps <, = or >; signs wait until both pans are shaded right; `pre` = pans already shaded (check), `bare` = numbers only). Big moment: three kugel questions (2/3 vs 2/8, 3/6 vs 5/6, 1/2 vs 1/4); big2 3/4 vs 3/8 with no pans. Passes at 1366 and 390. NEXT: frac3e (a fraction names equal parts of a whole, 1.0 FRAC.L04.02).
- Grade 3 `frac3e` (what a fraction means; Zaidy's honey cake; taught FIRST in the fraction unit, before frac3a): new kind `fcut` in pv.js (◀ Fewer / More ▶ cut a strip into equal parts, then shade it.a; wrong says 'You made 2/4. We need 3/4.'). Big moment: cut and serve three tables (3/4, 5/6, 3/8); big2 names what is left. Passes at 1366 and 390. Grade 3 fractions unit done. NEXT: meas3a (area by counting squares, 1.0 MEAS.L04.01).
- STOP-THE-FAILS (2026-12-15, HoS chose "rules on my lessons"): only `node v2/tests/math-status.js` writes a lesson's label (`docs/v2-math/STATUS.md`); every lesson is "DRAFT, not reviewed" until a fresh reviewer's scores are in `docs/v2-math/REVIEWS.json` (how: `docs/v2-math/REVIEW-HOW.md`). Choice texts rewritten in 20 lessons so the right answer is the longest choice in at most a third of a lesson's choice questions (`SHOW_LONGEST=1 MATH_ONLY=<pages>` lists them). Odd/even choices are now "even (all in pairs)" / "odd (one left over)", same length.
- Test hardening: streak bonuses counted exactly (`bonuses` in STAGE.state); any wrong tap in the all-right run fails with the screen and question (`misses`); a mat piece that cannot be tapped fails with what covers it. sub2 failed twice in about 20 runs before this (once a wrong tap at practice #14, once a mat piece not tappable); 12 clean runs since, cause not caught yet. If it shows again, the message names the question.
- NEXT: look page: add the label from STATUS.json on each card and the five fraction lessons; then meas3a (draft in `docs/v2-math/drafts/`: meas3a.js and addtiles.py, which adds the kind to pv.js, pv.css and the test; area by counting squares, sukkah mats, kind `atile`, tap each floor square).
