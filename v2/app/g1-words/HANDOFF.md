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
2. Units 6-10 (batch WS-G1-B): BUILT on the maker's pattern mode (cfg.pat), check-keys 0 fails, 10 OK 0 fails. NEXT: look at the new screens (team tiles, short/long pick, sorts) at 1366 and 390, program.json rows 6-10, audit, review queue line. Then Units 6-10: blends; digraphs th, sh; ch, tch, wh, ph; long a (a_e); long i (i_e) (program.json Level 1 rows 6-10). The maker needs:
   CCVC/CVCC words (WORDS check allows only CVC now), and the digraph units need letter-team tiles (sh as one tile) like ws-unit TEAMS.
4. Ask 1G (Snowline) for Level 1 slopes WS.G1.U01-U05 (note in snowline card).

## Open problems / waits on
- Nothing waits: WS-G1-A reviewed (all Pass) and fixed.
- Kindergarten: 2.0 has `k-abc` (letters) already; Level K Word Study rows are not in program.json. Not started; HOS QUESTION only if needed later.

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
