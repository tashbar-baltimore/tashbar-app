# Review 4 (fresh reviewer): Grade 4 Word Study, Units 23, 24, 26, 27, 28, and their Snowline levels

How I checked (2026-12-20): read r3 (table, findings 1-6), section 1b, the five configs, the short-shape code in `v2/app/g2-words/ws-unit.js` (Today, Watch me, Together, the try, build) and levels G4U23/24/26/27/28 in `ws-bank.js` (every sort, fit, read and rhyme gate, 275 in all). I played all five to Done at 1366 and 390 (`v2/tests/g2-math-pv.js`, 0 fails each) and looked at Today, the Watch me and Together screens, the try sorts and builds, and Done, plus a few screens at 390.

Bar: every answer right, no score under 3, Feel 4+, Pair 4+. **All 5 pass.** Findings 1-3 are one line each and are fixed before it goes live (words rule); 4-6 are minor.

## r3 findings: checked

1. WS23 `reveal`: notes now match the boxes r, e, v, ea, l ("First part: re. The e says its name. Write e."); train note is "/n/. Write n." **Fixed.**
2. WS24: teach 1 ends "Grocer is a job, but it uses er."; teach 2 ends "Odor and anchor use or too."; the G4U24 example carries the grocer line. **Fixed: Order 4, Feel 4.**
3. WS26: in and on are taught as words to know (robin, wagon, from the scene); Together is penguin; the sortHint is the new one, also the game rule. **Fixed.**
4. WS27: Together words are route, prints, patients, each with a spelling hint. Spell-by-ear is not ambiguous: the sound says the sentence ("The bus takes the same route every day."). **Fixed.**
5. WS27 game: 12 of 13 fit gates now put the twin first (knight/night, flour/flower, root/route, prince/prints, patients/patience, guest/guessed; weave has no twin). No read gate offers a twin. **Fixed: Pair 4.**
6. WS28: Today "Add a part to the front or end."; piles have blanks; `build: true` gives two builds in the try (interview, kindly seen) and one in the test. **Fixed: Feel 4.**

## Scores

| Lesson | Correct | Order | Words | Feel | Pair | Pictures | Result |
|---|---|---|---|---|---|---|---|
| WS23 vowel teams | 5 | 4 | 3 | 4 | 4 | 4 | PASS (finding 1) |
| WS24 er, or, ar | 5 | 4 | 3 | 4 | 4 | 4 | PASS (finding 2) |
| WS26 en, in, on | 4 | 4 | 3 | 4 | 4 | 4 | PASS (findings 3, 4) |
| WS27 sound the same | 5 | 4 | 4 | 4 | 4 | 4 | PASS |
| WS28 prefixes, suffixes | 5 | 4 | 4 | 4 | 4 | 3 | PASS (findings 5, 6) |

Every pile, sentence, clue, who, oops and check key in the five configs is right. In the games no gate has two right answers; one fit gate is weak (finding 4).

## Findings

**1. WS23 Today line is not plain (Words 3).** `ws23.js` has no `today`, so Today shows `hook.title` "A team stays together." (line 33), a figure of speech before "team" is taught, about a rule (never split a team) the short lesson does not teach. **Fix:** add `today: 'Two vowels can make one sound.',` after `sortHint` (line 31).

**2. WS24 line too long and not exact (Words 3).** `ws24.js` line 41, teach 2 note 5: "A person with a job often ends in or." (9 words; a person does not end in or, the word does). **Fix:** `'/er/. A job word often ends in <b>or</b>.'`

**3. WS26 line too long (Words 3).** `ws26.js` line 44, teach 2 note 2: "Learn this one: robin, like the bird on the branch." (10 words). **Fix:** `'Then <b>in</b>. Learn it: robin, the bird.'`

**4. WS26 game: one weak fit gate (Correct 4).** G4U26 `["fit","The story had a _ in it.","dragon","frozen","raisin"]`: "a raisin" also makes a sentence. **Fix:** in `v2/app/games/snowline/mk-ws.js` line 143 add `'G4U26:fit:dragon': 'raisin also fits',` (as for G4U25), then rebuild `ws-bank.js`, so the gate takes another decoy (widen).

**5. Minor, engine (r3 #7, still open; now WS28's main act): the build always leaves one box empty.** `ws-unit.js` line 125 `o.boxes = p.length + 1`. At 1366, after "Right! inter + view = interview!" a third empty box is still on the table, and the decoy `ly` invites "interviewly". **Fix:** `o.boxes = p.length;` (the decoy tiles already hide the number of parts).

**6. Minor, WS28 (Pictures 3, kept from r3 #6c): the sort's suffix-only pile is found by the gap's place.** Pile 2 cards read `happi?`, `act?` (gap at the end), so that pile needs no thought; piles 1 and 3 do (`?kind` vs `?happily`: is there a suffix?). The builds carry the skill, so Feel stays 4. The three boards on the table stay bare (the builds sit on the cloth). **Fix when next touched:** put the build boxes on the boards (`ws28.js` line 40, `at: { x: 50, y: 50, w: 52 }`) and look at it at 1366 and 390. Not scored below the bar.
