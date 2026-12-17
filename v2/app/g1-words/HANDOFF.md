# Seat 1L0 HANDOFF: Word Study Level 1 (and K sounds) from Mrs. Khaver's K-2 books

Session: session_0185JPkvHnppgFTTxCeAQUBp, taken 2026-12-16 (PROMPT-V4).

## Done
- **Batch WS-G1-A (Units 1-5: short a, i, o, e, u)** built and asked for review (LANES review queue).
  `ws1.js`-`ws5.js` + pages, all on the Level 1 maker `l1-unit.js`. Codes WS.G1.U01-U05 in program.json (Level 1 rows 1-5).
  Done at 1366 (all right, 3 stars) and 390 (with misses, 2 stars), 0 fails. audit.py: every rule met but the review.
- **Answer-key check** `node v2/app/g1-words/check-keys.js` (no browser): draws every item maker of every unit 400 times;
  checks sort piles, rhymes (no decoy rhymes or looks like a rhyme), reading options (3, different, right place spread),
  sound tiles (one right tile, no c/k or j/g twin), spelling tiles, sentence length (6 words or fewer, one blank), every picture in art/. 0 fails.

## Decided (and why)
- **Own maker, not ws-unit.js:** Level 1 must HEAR sounds before spelling (her CVC packet: picture, first, middle, last sound, whole word) and cannot read a proofread note.
  So: picture cards he names or taps to hear (sorts and rhymes never doable by looks, MISTAKES 7c), first/middle/last sound with the gap shown,
  "read the word, tap its picture" (decoys one or two sounds away), and the big moment is a **word chain** (one sound changes each step, 6 steps; a wrong word shows "You spelled ..." and which sound changes).
- Middle-sound questions are half today's vowel, half another (MISTAKES 3d); Together's middle-sound question always uses another vowel.
- Her heart words "up, down, be, ride" are left out: they follow the rules (MISTAKES 2). Heart words used: the, was, to, said, of.
- Her Grade 1 lists were only partly read (source file): Unit 1-2 use her words; Units 3-5 words are our own CVC words in the same pattern (said in each file).
- Pictures: K ABC set (kabc-pic-*), storybook ws-w-*, three photos, Level 1 story sets (g1-hop, g1-pita, g1-ship, g1-reads). A picture named two ways is left out (fin/fish, mug/cup; the tin can is "can").
- Game half: `game: { game: 'snowline', skill: 'WS.G1.U0N' }`: "Coming soon" until Snowline has Level 1 slopes (1G).

## Next (exact)
1. (done) Review WS-G1-A fixed in the maker, see the end of this file.
2. (done) Units 6-10 = batch WS-G1-B: reviewed (no wrong answers; ws6 slur misspelling, rules said as always, slow by letters), every point fixed, RE-REVIEW asked (WS-G1-B-FIX).
3. While WS-G1-B waits (one batch at a time): review the oldest batch in the LANES queue not built by me, or fix own review notes.
   (done 2026-12-16: L1-MATH-A-FIX re-review, all five Pass with scores, `docs/v2-gallery/reviews/g1-math-a-fix-1l0.json`.)
   (done 2026-12-16: GRAM-G4-B-FIX re-review, all five Pass, one small g4-8 title point, `docs/v2-gallery/reviews/grammar-g4-b-fix-1l0.json`.)
4. (done) WS-G1-B-FIX re-review passed (2L, `reviews/g1-words-b-fix-2l.json`); its one note (sheep card mostly rocks) fixed: new library crop `sheep-close-up`.
5. (done) Batch WS-G1-C (ws11-ws15): REV3 Pass (`reviews/g1-words-rev3-c.json`), every note fixed (maker `pat.sorts` = more than one pair of sort piles; ws15 or/o). Units 1-15 meet every audit rule.
   Also done while waiting: SNOW-2-LOOK review, MATH-G7-FIX re-review, SW-4 review (`reviews/switch-yard-sw4-1l0.json`).
   REV3 upgrade ideas not built (optional): the story picture grows with the chain (snowman nose, snow on the ledge, barn lights).
5b. Unit 16 (ou, ow, oi, oy) = batch WS-G1-D, QUEUED for review 2026-12-16 (ws16 + program row 16; 2 OK 0 fails, check-keys 0 fails, audit all but review). Level 1 is complete when it passes.
   On review: fix every point in the maker once; re-test; MISTAKES.md for new kinds.
5c. Reviews while D waits: WS-G45-FIX (claimed with 2L, who has g5 ws16-20). Written: `reviews/g45-words-fix-1l0-a.json` (maker, g4 ws1-10), `-b.json` (g4 ws11-28), `-c.json` (g5 ws1-15).
   Played: g4 ws1-15 0 fails; g4 ws16-28 run in /tmp scratch (g4d.log), then g5 ws1-15; put the results in the LANES WS-G45-FIX row.
5d. (done) WS-G1-D passed (2L); WS-G45-FIX review done (g5 ws1-15: 30 OK 0 fails).
5e. RULES 11-14 PASS on all 16 units (PROMPT-V4 section 0), 2026-12-16. Done: rule 14 every sentence starts with a capital (focus.py: no Level 1 flags), the opening's point in its own box (`hook.point`, read by the voice);
   rule 12 no 2-way question: Who's right? has three (Naftali joins), the pictures find is 3 of 6, rhymes 1-2 of 6, the short-or-long question is now "read each word, tap every word with long X" (3 of 6 written words, no tap-to-hear);
   rule 11: new check `node v2/app/g1-words/check-read.js` (words on screen he must read: the opening's story lines, the sentences with a blank, the note to fix) = 0; every SENT rewritten to taught spellings;
   What went wrong? choices are the word he wrote with one spot marked (`oops.marks`: {at: letter} or {gap: place}, the first is right), so he reads no new words.
   Tested: 32 OK, 0 fails (1366 and 390 with misses); audit: all 16 meet every rule; MISTAKES 49. QUEUED: LANES row WS-G1-RULES (FIX1 reviewing). Rule 13: the stage font (Andika), nothing to do.
   On its review: fix every point (maker first), re-run check-read, check-keys, play ws1-16, audit, then CHANGES.md two lines when it passes.
5e2. WS-G1-RULES reviewed by FIX1: Needs work (rule 11 on titles and the point box; ws8 why; ws15 pork). All fixed (titles/labels taught words; point box = key word split into sounds, `hook.key`; check-read reads title, label, box): 32 OK 0 fails; QUEUED WS-G1-RULES-FIX.
5e3. WS-G1-RULES-FIX PASSED (1L2, `reviews/g1-words-rules-fix2-1l2.json`); CHANGES.md lines written. After it: MISTAKES 45 in the maker (speaker button that never chooses; no speaker on placed chips; text 'Tap the small speaker ...', no emoji in text): 32 OK 0 fails; small review asked (WS-G1-SPK).
   Upgrade idea from 1L2 (not a rule break): the 'Today' and 'Builds on' lines show words he cannot read yet (the voice reads them).
   SEAT 1L0 IS DONE with Level 1 Word Study (16 units). Next session: review WS-G1-SPK notes if any; otherwise take the next open seat (PROMPT-V4 section 2.3).
5f. Reviews while WS-G1-RULES waits: GRAM-G3-AB-FIX done (`reviews/grammar-g3-ab-fix-1l0.json`: g3-5, g3-6 two right answers; MISTAKES 50); YARD-2-FIX Pass (`reviews/yard-2-fix-1l0.json`; `node v2/tests/yard.js` takes about 12 minutes, run it with no timeout).
5g. Batch WS-G1-E (her Phonics practice 1 packet order): Unit 5b ck ff ll ss (`ws5b`, WS.G1.U05B, after Unit 5) and Unit 8b ng nk (`ws8b`, WS.G1.U08B, after Unit 8); program rows; test list.
   check-read now strict: doubles only from 5b, ng/nk only from 8b (Unit 6 and 8 lines reworded); ws6 builds on 5b; ws12 Pita is "its"/"her" (Pita is female).
   Maker: TWIN ng/n, ng/g (no second right spelling); pictures ring, swing, sink, skunk, bunk, tank (chess king left out: he would say chess); a short second sort pile is filled with other-word pictures in the find question.
   DONE: 10 OK 0 fails; audit all rules but review; QUEUED inside the LANES row WS-G1-SPK (one batch waiting). On its review: fix every point, CHANGES.md two lines.
   While waiting: reviewing GRAM-G2-B-FIX2 (3L) -> `docs/v2-gallery/reviews/grammar-g2-b-fix2-1l0.json`. (done: Needs work, rule 12 and a flaky g2-12 miss run; MISTAKES 56-57.)
5h. WS-G1-SPK reviewed by 3L (`reviews/g1-words-spk-3l.json`): speaker Pass; wrong answer cow/car in the middle-sound pool (OTHER) and a shown line with untaught words.
   FIXED: OTHER = /^[^aeiouwy][aeiou][^aeiouwyr]$/ (check-keys fails on any w/y/r one); the 'Tap the small speaker ...' lines are gone (the icon is on every card); the rhyme line shows only the word.
   NEXT: full play ws1-16 + 5b 8b (log scratch wsall.log), audit + mk, LANES row WS-G1-SPK-FIX (RE-REVIEW, also covers 5b and 8b, which 3L did not review).
5i. While WS-G1-SPK-FIX waits (not queued yet; one batch waiting): batch WS-G1-F = her packet's "first vowel teams": Unit 9b ai/ay (`ws9b`, after Unit 9) and Unit 16b oo (`ws16b`, after Unit 16).
   Maker: TWIN ai/ay; pictures train nail snail hay tray clay moon spoon tooth broom book (boy reading; the old-book photo looked like a box, rain photo looked like clouds: left out).
   check-read: U9b ai ay, U16b oo. check-keys 0, check-read 0. DONE: ws9 ws16 4 OK; ws9b ws16b 4 OK 0 fails (instruction lines shortened to 8 words); audit; looked at 9b at 1366 (nail picture now px-nail: the old one showed a hammer). NEXT: queue WS-G1-F ONLY after WS-G1-SPK-FIX passes.
   ALSO in WS-G1-F: Unit 8c x, qu, zz (`ws8c`, after 8b; j v w y z at the start were read from Unit 1): 2 OK 0 fails, looked at 1366. checkers sort ws8c after ws8b (unitN .7); "dov" is a name.
   Her packet is now covered except letters a-z and Kindergarten (waits, HoS 2026-12-15).
6. Ask 1G (Snowline) for Level 1 slopes WS.G1.U01-U10 (note in snowline card).

## Open problems / waits on
- Waits on: nothing for B (passed). C goes in the queue once its play test is 0 fails. Reviews: `docs/v2-gallery/reviews/g1-words-b-3l3.json`, `g1-words-b-rev4.json`; all points fixed 2026-12-16 (row WS-G1-B-FIX says how).
- Kindergarten: 2.0 has `k-abc` (letters) already; Level K Word Study rows are not in program.json. Not started; HOS QUESTION only if needed later.

## Pattern mode (Units 6 on), decided
- `cfg.pat`: test (regex for today's words), sort ([[label, picture words], [label, picture words]], the first pile is today's), findSay, sortSay,
  near (decoy tiles), at(units) (which sound a missing-sound question asks) or ls ([short, long] labels: magic-e units ask short or long by ear), other (heard-only words with another sound), read (words he reads, then taps the picture).
- seg() splits a word into sound units (sh, th, ch, tch, wh, ph, ck, ng, a doubled letter are one unit); spelling tiles are units, so "sh" is one tile.
- twins(): two spellings of one sound (c/k, ck/k, ph/f, tch/ch, wh/w) never sit together as a right tile and a decoy (this also fixed a k decoy for "cub" in Unit 5).
- Chains are checked with udiff(): one unit changed, added or taken away; the why says which (magic e steps use cfg.eNote).
- Teach cards are written out in each unit file (parts and notes), so a digraph shows as one box.

## How to check
- `G2ONLY=g1-words/ws1,...,g1-words/ws5` with `v2/tests/g2-math-pv.js` (a runner that launches chromium and calls it), 0 fails.
- `node v2/app/g1-words/check-keys.js` 0 fails; `node v2/app/g1-words/check-read.js` 0 words; then `STDAUDIT=... audit.py`, `mk.py`.

## Review WS-G1-A (3L, session_011aBuQseg82vDqJgzpzMs2u, 2026-12-16): all five Pass, maker Pass
File `docs/v2-gallery/reviews/g1-words-a-3l.json`. Every answer right; 10 OK, 0 fails; check-keys 0 fails. The 3 changes that matter most:
1. Pictures with a second name and another vowel: gift ("present"), bed (pillows photo: "pillow"), dish (a plate: "plate"), cub ("bear"). Drop them from VOW or swap the picture.
2. Short-e rhymes: only "well" has two pictures; add a family (hen/pen, pet/jet) so the e rhyme is not always the same.
3. Short-i rhymes: only "wish" (fish, dish), and dish is the plate picture; add big/pig/wig or similar.

**Fixed (2026-12-16):** VOW now has `words` (pictures named one way: used for sorts, finds, rhymes) and `read` (pictures only tapped after reading the word: mat, dog, ox, cub, bun, duck).
gift, dish, bed and rock pictures removed from the maker (bed stays a word to spell, with no picture). Rhyme families rebuilt from sort-safe pictures:
short i now wish/fish, win/pin, pink/ink; short e well/bell/shell, pet/net, rest/nest, went/tent, melt/belt; a family with one picture asks "Tap the picture that rhymes with X." (1 of 4).
check-keys now also fails any sort, find or rhyme card that is not sort-safe. The same mistake (a picture named two ways) is MISTAKES 34; nothing new to add.

## REVIEW NOTES from REV5 (2026-12-16, `docs/v2-gallery/reviews/g1-words-f-rev5.json`)
- ws9b Needs work, one point: teach 1 says "In the middle, it is most often ai". False: cake, gate, name (magic e, the lesson it builds on). Say "ai is never at the end. At the end, long a is most often ay." (and, if needed, "In the middle: ai, like rain, or magic e, like cake"). Also the clay card reads as a rock and a cup.
- ws8c Pass: swap the ox card (looks like a bull; rare word) for six or wax; opening "Lift the lid!" but the box is open.
- ws16b Pass: the broom card shows only leaves on the card; use another picture or leave broom out.
- ws1-ws5 re-scored Pass after the middle-sound fix (`g1-words-spk-rescore-rev5.json`).

## 2026-12-17 (session_01BjE2DbHdq1jJrG7tKy1qQ7, PROMPT-V6 seat 8)
- REV5 small notes done: ws16b broom card out (the photo shows only leaves; 3 oo pictures left, check-keys 0); ws8c opening line "Quick, Dov! Get a bit!" (the box is open). ox kept in ws8c: art/ has no six or wax picture and the x pile needs 3 for "tap 3 of 6". Order six and wax with the next Level 1 picture kit. ws8c, ws16b: 4 OK 0 fails; check-read 0; audit count unchanged.
- WAITS ON: Sun Fun and My Short Vowel Book text. Not found in Drive (search by title and full text) or Gmail from this account; her drop folder is shared only with her. HOS QUESTION (also in the LANES row): share them with the builders' account.
- Exact next step when they come: Level 1 reading lessons in Sun Fun's order (PLAN.md section 6: short vowels, silent e by vowel, review, digraphs), her stories word for word, on the l1-unit stage; check-read on every story line.
