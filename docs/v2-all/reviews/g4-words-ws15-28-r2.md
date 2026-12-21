# Review 2 (fresh reviewer): Grade 4 Word Study, Units 15-28, and their Snowline levels

How I checked (2026-12-20): read 1b of `docs/TEACH-PRACTICE-DEEPEN.md`, the first review (`g4-words-ws15-28.md`), the 14 configs (the parts the short shape shows), the short-shape code in `v2/app/g2-words/ws-unit.js` (Together, watch, try, check, Done) and levels G4U15-G4U28 in `ws-bank.js`; played all 14 to Done at 1366x768 and 390x844 (`v2/tests/g2-math-pv.js`, 0 fails); looked at Today, Watch me, Together, try sorts and spellings, the check's 5th item and Done for each lesson, and a few at 390.

Bar: every answer right, no score under 3, Feel 4+, Pair 4+. **Two pass: WS16 and WS18.** Most fails are one or two lines each; findings 1 and 2 are engine fixes that lift many at once.

## What the builder fixed: checked

- E1 Watch me writes on the scene: yes, in every lesson (but see finding 1: the parts run off the picture in WS19).
- E2 no At home on Done: yes.
- E3 Together hint from the same pile: **only half**. Units with a pile `reTry` (15-19, 27) or a per-step `we` (WS15 teach 3, WS20 teach 2-3) are right. Every other teach step still falls back to `t.end`, the line about the taught word, while he spells another word (finding 2).
- E4 the check's 5th item is a sort or a build: yes (WS15 builds, the rest sort).
- WS15 build act: yes, in the try (2 of 6) and the check (5 of 6), on the sign; game find ask "Which word does not start with over?": yes.
- WS17 hides the i (`funn?`, `repl?`, `eas?`) and the new hint "Which ending do you hear?": yes.
- WS18/19 hints: yes. WS20 ough is taught (its own Watch me, "Four ways to spell /aw/."): yes. WS21/22 "closed/open syllable" gone from skill and Today: yes. WS22 demand clue: yes. WS23 hint: yes. WS24 doctor and the or/ar rules: yes, but the rule now gives wrong answers (finding 5). WS26 robin line: yes. WS27 prints out of the piles, no "homophone", own reteach lines: yes. WS28 three lines: yes.
- Known, not fixed: WS28 no build act; WS27 game twins; WS23/WS28 scene pictures.

## Scores

| Lesson | Correct | Order | Words | Feel | Pair | Pictures | Result |
|---|---|---|---|---|---|---|---|
| WS15 compound words | 5 | 4 | 3 | 4 | **3** | 4 | FAIL (Pair: finding 8) |
| WS16 ed / ing | 5 | 4 | 3 | 4 | 4 | 4 | PASS (minor 11) |
| WS17 y to i | 5 | 4 | 3 | 4 | 4 | **2** | FAIL (finding 1b) |
| WS18 oo, ew, u, ui | 5 | 4 | 3 | 4 | 4 | 4 | PASS (minor 11) |
| WS19 oi, oy, ou, ow | 5 | 4 | 4 | 4 | 4 | **2** | FAIL (finding 1a) |
| WS20 aw, augh, ough, al | 5 | 4 | **2** | 4 | 4 | 4 | FAIL (finding 2) |
| WS21 words like rabbit | 5 | 4 | **1** | 4 | 4 | 4 | FAIL (finding 2) |
| WS22 words like tiger | 5 | 4 | **2** | 4 | 4 | 4 | FAIL (findings 2, 3) |
| WS23 vowel teams | 5 | 4 | **2** | 4 | 4 | 3 | FAIL (findings 2, 4) |
| WS24 er, or, ar | 5 | 3 | **1** | 3 | 4 | 4 | FAIL (finding 5) |
| WS25 le | 5 | 4 | **1** | 4 | 4 | 4 | FAIL (findings 2, 4, 6) |
| WS26 en, in, on | 5 | 3 | **2** | **3** | 4 | 4 | FAIL (findings 2, 7) |
| WS27 sound the same | 5 | 4 | 4 | 4 | **3** | 4 | FAIL (known: game twins, finding 9) |
| WS28 prefixes, suffixes | 5 | 4 | **2** | **3** | 4 | 3 | FAIL (findings 2, 10; no build is known) |

Every sort pile, sentence, clue and check key is right (no two-way key found). All 14 Snowline levels are there, ready, and their sorts match the lessons.

## Findings

**1. The written word leaves the picture (Pictures).**
a. WS19 (`ws19.js` scene `at: { x: 84, y: 24, w: 26 }`): Watch me puts 6 boxes for `destroy` on the last banner; the `oy`, the part the step teaches, is off the right edge (1366 and 390); `pound` loses its d. Cause: `.pv-onsc .spbox.chunk` (`v2/app/stage/pv.css` 513-514) has `min-width:clamp(40px,6vw,80px)` and `min-width:100%`, so many parts cannot shrink. **Fix (engine, all units):** in `watch()` (`ws-unit.js`, the `bxs` line) add the `chunk` class only when `t.parts.length <= 3`, so letter parts use the shrinking box; **and/or** WS19 `at: { x: 70, y: 24, w: 50 }`.
b. WS17 (`ws17.js` scene `at: { x: 50, y: 93, w: 60 }`): the spelled word lands on the bottom edge, its lower half cut off (try 2, "happier"). **Fix:** `at: { x: 50, y: 84, w: 60 }`.

**2. Together hint is still about another word (E3, half done).** `ws-unit.js` Together (LEAN block): with no `t.we` and no `g.reTry`, the hint is `t.end`. Seen and read:
- WS21 after traffic, he spells **summer** with the hint "traf · fic: two f's." (wrong letter). Same after fossil.
- WS25 after pebble, he spells **cuddle** with "peb · ble: two b's." (wrong letter); after table, candle gets "ta · ble: one b."
- WS22 after beside (in no pile, falls back to the long pile), he spells **robot** with "be · side: beside."
- WS23 after oatmeal (falls into the ee/ea pile), he spells **sleeve** with "oat · meal: two teams!"
- WS28 after action, he spells e.g. sadly with "act + ion: action."; after unhappily, reaction with "un + happy + ly: unhappily."
- WS20 after straw, laws gets "At the end: aw. Straw." (laws has aw before s); after talking, halt gets "talk + ing: talking."
- WS24 and WS26 the same, milder ("dan · ger: danger." for winter; "rob · in: robin." for cousin).
**Fix (engine, one line):** when there is no `t.we` and no `g.reTry`, use `'Like ' + like + ': ' + g.tap + '.'` (e.g. "Like puddle: a double letter."). **And** give these steps a `we` (the word and its own hint):
- WS21 teach 2: `we: { w: 'summer', hint: 'sum, then mer. Two m\u2019s.' }`; teach 3: `we: { w: 'blossom', hint: 'blos, then som. Two s\u2019s.' }`; teach 1: `we: { w: 'napkin', hint: 'nap, then kin.' }`.
- WS25 teach 1: `we: { w: 'bubble', hint: 'bub, then ble. Two b\u2019s.' }`; teach 3: `we: { w: 'candle', hint: 'can, then dle. No double.' }`; teach 2: `we: { w: 'tickle', hint: 'tick, then le.' }`.
- WS22 teach 3: `we: { w: 'begin', hint: 'be, then gin. The e says its name.' }`; teach 1: `we: { w: 'tiger', hint: 'ti, then ger. The i says its name.' }`; teach 2: `we: { w: 'planet', hint: 'plan, then et. Short a.' }`.
- WS23 teach 3: `we: { w: 'toast', hint: 'Long o: oa.' }`; teach 1: `we: { w: 'paint', hint: 'Long a: ai.' }`; teach 2: `we: { w: 'increase', hint: 'in, then crease. Long e: ea.' }`.
- WS28 teach 1: `we: { w: 'unkind', hint: 'un, then kind.' }`; teach 2: `we: { w: 'kindly', hint: 'kind, then ly.' }`; teach 3: `we: { w: 'unkindly', hint: 'un, then kind, then ly.' }`.
- WS20 teach 1: `we: { w: 'draw', hint: 'At the end: aw.' }`; teach 4: `we: { w: 'small', hint: 'a, then ll.' }`.
- WS24 teach 1: `we: { w: 'winter', hint: 'Most words: er.' }`; teach 2: `we: { w: 'actor', hint: 'A job: or, like doctor.' }`; teach 3: `we: { w: 'dollar', hint: 'After l: ar.' }`.
- WS26 teach 1: `we: { w: 'golden', hint: 'gold + en.' }`; teach 2: `we: { w: 'raisin', hint: 'rais, then in.' }`; teach 3: `we: { w: 'lemon', hint: 'lem, then on.' }`.

**3. WS22 teach 2 note 1** (`ws22.js`): "Try ca · bin. Not a word! Close it: <b>cab</b>. Short a." "Close it" is the untaught grown-up idea the builder took out elsewhere. **Fix:** "Try ca · bin. Not a word! Take the b: <b>cab</b>. Short a." Also teach 1 note 2 drop "(Bus and cactus use us.)".

**4. WS23 teach 2 note 2** (`ws23.js`): "Open part, long e." ("open" is no longer taught in WS22). **Fix:** "First part: <b>re</b>. The e says its name." WS25 teach 3 note 1 has the same word: "First part: <b>ta</b>. Open, so a says its name." → "First part: <b>ta</b>. It ends with a, so a says its name."

**5. WS24 rule gives wrong answers (Words 1)** (`ws24.js` line 33 `sortHint`, and G4U24 `rule` in the game): "A job: or. After l: ar. Most: er." A grocer is a job but is spelled **er**; odor and anchor are not jobs and not after l, so "Most: er" sends them to er. 3 of 12 words go the wrong way if he follows the rule. **Fix:** swap `grocer` for a word that is not a job (e.g. `number`: SENT "Write the ___ 7.", CLUE "1, 2 or 3 is one"), and make the hint honest: `sortHint: 'Tap 🔊. A job: often or. After l: often ar.'`, with teach 2 end "doc · tor: doctor, like actor. Odor and anchor use or too." Same `rule` in the G4U24 level.

**6. WS25 trouble against the rule** (`ws25.js`): the hint "Short vowel, one sound before le? Most words double it or use ck." sends trouble (short u, one b) to the double pile; it is in "no double, no ck". Nothing teaches why. **Fix:** teach 3 add a note "Trouble has the team <b>ou</b>. A team: no double." or swap trouble for `needle` (SENT "Sew with a needle and thread.").

**7. WS26 in or on is still memory (Feel 3, Order 3)** (`ws26.js`): the robin line now says "not made from another word, so not en: in", but wagon, lemon and dragon are not made from another word either and are on. Nothing tells in from on, so two of three piles are a guess. **Fix:** teach 2 note "Birds and people often end in <b>in</b>: robin, penguin, cousin." and teach 3 note "Things often end in <b>on</b>: wagon, lemon." (raisin is the one to learn by look: say so in teach 2 end). Today (hook.title) "A quiet sound at the end." → `today: 'Spell the ending: en, in or on.'`.

**8. WS15 game does not deepen (Pair 3)** (G4U15 in `ws-bank.js`, made in `mk-ws.js`): the lesson now builds words from two words; the game's find gates still only ask over / not over, and 10 of 26 read gates are rhyme words (goal, roll, red, bed, zoom, broom, toad, load, shout, about). **Fix:** replace the 9 find gates with "Which is spelled right?" (overhead / overhed, blindfold / blinefold, railroad / railrode), and cut the read gates to the compound words.

**9. WS27 game twins (known, Pair 3):** fit gates never offer the twin ("The _ rode a horse." knight / root / flour). **Fix** in `mk-ws.js` for G4U27: the first wrong choice of each fit gate is the twin (knight-night, flour-flower, prince-prints, patients-patience, guest-guessed, root-route).

**10. WS28 no build (known, Feel 3):** add `blank` per pile (`'^(in|inter|un|re)'` for the prefix piles, `'(ly|ion)$'` for the suffix pile) and `build: true`, so `partOK` passes and the try builds unkind, kindly, reaction from parts. Pictures 3: three bare boards and ribbons (art).

**11. Minor (not scored down below 3):**
- WS16 teach 1 note 2 "Short vowel, then one last letter? Double it (but never x: fixing). Add another p." → "Short i, one last letter: double it. Add another <b>p</b>."
- WS17 teach 3 end "But crying keeps its y!" gives no reason → "Easy → easily." and leave crying out.
- WS18 teach 2 end "(Too, zoo and blue are other ways.)": drop it (blue's ue is not taught).
- WS15 skill and Done say "compound words", which the short shape never names (the hook pair that taught it is not shown). → `today: 'Two words make one: a compound word.'`
- Every Snowline level still has 5 rhyme gates; they practise rhyming, not the unit's spelling.
