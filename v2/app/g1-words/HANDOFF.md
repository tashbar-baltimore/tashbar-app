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
5b. Unit 16 (program row 16: ou, ow, oi, oy) DRAFTED: ws16.js/.html; maker `cfg.teams` adds letter teams for one unit only (ou, oi, oy), twins ou/ow, oi/oy; new PIC cow, owl, cloud, mouse, coin, horse. check-keys 0 fails.
   NEXT: play test ws16 (1366, 390) 0 fails, look at screens, program.json row 16 (lesson, code WS.G1.U16, game, source), audit + mk, queue WS-G1-D (ws16 alone: Level 1 ends at row 16).
   After D: Level 1 is complete. Next seat work: Level K Word Study rows are not in program.json (HOS QUESTION only if needed); else review others' batches.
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
- `node v2/app/g1-words/check-keys.js` 0 fails; then `STDAUDIT=... audit.py`, `mk.py`.

## Review WS-G1-A (3L, session_011aBuQseg82vDqJgzpzMs2u, 2026-12-16): all five Pass, maker Pass
File `docs/v2-gallery/reviews/g1-words-a-3l.json`. Every answer right; 10 OK, 0 fails; check-keys 0 fails. The 3 changes that matter most:
1. Pictures with a second name and another vowel: gift ("present"), bed (pillows photo: "pillow"), dish (a plate: "plate"), cub ("bear"). Drop them from VOW or swap the picture.
2. Short-e rhymes: only "well" has two pictures; add a family (hen/pen, pet/jet) so the e rhyme is not always the same.
3. Short-i rhymes: only "wish" (fish, dish), and dish is the plate picture; add big/pig/wig or similar.

**Fixed (2026-12-16):** VOW now has `words` (pictures named one way: used for sorts, finds, rhymes) and `read` (pictures only tapped after reading the word: mat, dog, ox, cub, bun, duck).
gift, dish, bed and rock pictures removed from the maker (bed stays a word to spell, with no picture). Rhyme families rebuilt from sort-safe pictures:
short i now wish/fish, win/pin, pink/ink; short e well/bell/shell, pet/net, rest/nest, went/tent, melt/belt; a family with one picture asks "Tap the picture that rhymes with X." (1 of 4).
check-keys now also fails any sort, find or rhyme card that is not sort-safe. The same mistake (a picture named two ways) is MISTAKES 34; nothing new to add.
