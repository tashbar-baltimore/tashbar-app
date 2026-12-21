# Review 3 (fresh reviewer): Grade 4 Word Study, Units 15-28, and their Snowline levels

How I checked (2026-12-20): read r2, section 1b, the 14 configs, the short-shape code in `v2/app/g2-words/ws-unit.js` (Together, watch, build) and levels G4U15-G4U28 in `ws-bank.js`. I played all 14 to Done at 1366 and 390 (`v2/tests/g2-math-pv.js`, 0 fails) and looked at Today, the Watch me screens, Together, the try sorts and builds, the check and Done, plus a few screens at 390.

Bar: every answer right, no score under 3, Feel 4+, Pair 4+. **9 pass, 5 fail** (WS23, WS24, WS26, WS27, WS28). Every fail needs only one to four lines changed, except WS28, which needs its build act.

## r2 findings: checked

- 1a WS19: `destroy`, `pound` and `frown` now fit on the banner at 1366 and 390. The chunk box is used only when a part is longer than 2 letters. 1b WS17: the word sits on the table, fully in the picture. **Fixed.**
- 2 Together hint: every listed step now has its own `we` (word and hint), and the fallback is "Like X: pile." **Fixed.** The two new holes are WS26 and WS27 (findings 3 and 4).
- 3 WS22 "Close it" is gone, but the new line is unclear (minor 8). 4 WS23: "Open part" is gone, but the new line is wrong (finding 1). WS25: "Open" is gone.
- 5 WS24: grocer is still on the list, and the hint now says "often". That is honest, but the 3 odd words are still never taught (finding 2).
- 6 WS25: a 4th Watch me teaches trouble ("Two vowels before? No double"). **Fixed.**
- 7 WS26: "Birds and people: in. Things: on" was added. It is not a real rule (finding 3).
- 8 WS15 game: 10 of the 16 read gates now show the word against two misspellings at the join (overcoat / overcot, campfire / camfire). Fit gates ask which compound word fits. **Fixed: Pair 4.**
- Minor: WS17 crying now has a reason. WS18's "(Too, zoo and blue)" is gone. WS15's Today says "Two words make one." All fixed.

## Scores

| Lesson | Correct | Order | Words | Feel | Pair | Pictures | Result |
|---|---|---|---|---|---|---|---|
| WS15 compound words | 5 | 4 | 4 | 4 | 4 | 4 | PASS (minor 7) |
| WS16 ed / ing | 5 | 4 | 4 | 4 | 4 | 4 | PASS |
| WS17 y to i | 5 | 4 | 4 | 4 | 4 | 4 | PASS |
| WS18 oo, ew, u, ui | 5 | 4 | 4 | 4 | 4 | 4 | PASS (minor 10) |
| WS19 oi, oy, ou, ow | 5 | 4 | 3 | 4 | 4 | 4 | PASS (minor 9) |
| WS20 aw, augh, ough, al | 5 | 4 | 4 | 4 | 4 | 4 | PASS |
| WS21 words like rabbit | 5 | 4 | 4 | 4 | 4 | 4 | PASS |
| WS22 words like tiger | 5 | 4 | 3 | 4 | 4 | 4 | PASS (minor 8) |
| WS23 vowel teams | 5 | 4 | **1** | 4 | 4 | 4 | FAIL (finding 1) |
| WS24 er, or, ar | 5 | **2** | 3 | **3** | 4 | 4 | FAIL (finding 2) |
| WS25 le | 5 | 4 | 3 | 4 | 4 | 4 | PASS (minor 8) |
| WS26 en, in, on | 5 | **2** | **2** | **3** | 4 | 4 | FAIL (finding 3) |
| WS27 sound the same | 5 | 4 | **2** | 4 | **3** | 4 | FAIL (findings 4, 5) |
| WS28 prefixes, suffixes | 5 | 4 | **1** | **3** | 4 | 3 | FAIL (finding 6) |

Every pile, sentence, clue and check key is right, and no key can be answered two ways. All 14 Snowline levels load, and their sorts hide the part being taught.

## Findings

**1. WS23 says something that is not true (Words 1).** `ws23.js` line 40, `reveal` note 2: "It ends with e, so e says its name." Reveal does not end with e, and no "re" box is shown (the boxes are r, e, v, ea, l). **Fix:** `'First part: <b>re</b>. The e says its name. Write <b>e</b>.'` Also on line 39, note 3 "That ends train." should be `'/n/. Write <b>n</b>.'`

**2. WS24 tests words it never teaches (Order 2, Feel 3).** `ws24.js` lines 41-42. Three of the 12 words do not follow the hint: grocer is a job but uses er, and odor and anchor use or. They come up in the very first sort (`od?`, `groc?`, seen at 1366 and 390), and a boy who follows the lesson gets them wrong. Saying "often" is honest, but nothing tells him which words are the odd ones. **Fix (keep the book's words):** teach 1 `end: 'dan · ger: danger. Grocer is a job, but it uses er.'` and teach 2 `end: 'doc · tor: doctor. Odor and anchor use or too.'` Optional: add the same two lines to the G4U24 `rule`. With these lines, Order and Feel go to 4.

**3. WS26's rule is made up (Order 2, Words 2, Feel 3).** `ws26.js` lines 44-45: "Birds and people often end in in" and "Things often end in on". Real words break both: pigeon, chicken, person, kitten for the first; raisin, cabin, napkin, button, kitchen for the second. The Together word for this very step (line 44, `we: { w: 'raisin' }`) is a thing that ends in in, so the first practice word breaks the rule just taught. **Fix:** keep en as the real rule (made from another word: wide → widen). Teach in and on honestly as words to know by sight, using the scene:
- line 44 notes[1]: `'Then <b>in</b>. Learn this one: robin, like the bird on the branch.'`, `end: 'rob · in: robin. Penguin, cousin and raisin use in too.'`, `we: { w: 'penguin', hint: 'pen, then guin. In, like robin.' }`
- line 45 notes[1]: `'Then <b>on</b>. Learn this one: wagon, like the red wagon.'`, `end: 'wag · on: wagon. Lemon and dragon use on too.'`
- `sortHint`: `'Made from another word? en. Else: in like robin, on like wagon.'`
With this, Order and Words go to 4. Feel stays at 4 because the sort is still played on the ice scene.

**4. WS27 Together hints point at the twin or say nothing about spelling (Words 2).** No teach step has a `we`, so the hint comes from the meaning pile's `reTry`. After root, he can be asked to spell **flour** with the hint "A thing you can touch, like flower.", which points him to the wrong spelling. After patience, the hint is "Not a person, not a thing. Like route." **Fix (`ws27.js` lines 43-45):** make each Together the twin of the word just shown:
- root: `we: { w: 'route', hint: 'A way to go: r, ou, t, e.' }`
- prince: `we: { w: 'prints', hint: 'Marks you leave: print, then s.' }`
- patience: `we: { w: 'patients', hint: 'People a doctor helps: pa, then tients.' }`

**5. WS27 game still never offers the twin (Pair 3, known; it still keeps the lesson under the bar).** In G4U27 (`mk-ws.js`), no fit or read gate puts knight next to night or flour next to flower. Example: `["fit","Ima uses _ to bake challah.","flour","route","guest"]`. Choosing between twins is the whole skill. **Fix:** make the first wrong choice of each fit gate the twin: knight/night, flour/flower, prince/prints, patients/patience, guest/guessed, root/route (both ways round). For read gates, use the twin and one misspelling (`["read","flour","flower","flowr"]`).

**6. WS28: still no build, and Today is unclear (Feel 3, Words 1, known).**
a. Today shows `hook.title` "At the front, at the end." (`ws28.js` line 35), which does not say what goes there. **Fix:** add `today: 'Add a part at the front or the end.'`
b. The sort shows whole words (happily, infrequent, unkind, unchanged), so he sorts by sight and never spells a part. **Fix:** as r2 #10, add a `blank` to each pile (`'^(in|inter|un)'`, `'(ly|ion)$'`, `'^(un|re)|(ly|ion|d)$'`) and `build: true` in the config. The `say` lines already split words with " + ", so `partOK` passes and the try builds unkind, kindly and reaction from parts.
c. Pictures 3: the science-fair table and three bare boards are acceptable, but there is not much to grow.

**7. Minor, WS15 (engine): the build always leaves one box empty.** `ws-unit.js` line 125 has `o.boxes = p.length + 1`. A compound word has 2 parts, so after "Right! look + out = lookout!" a third empty box is still on the sign (try 2 and try 4 at 1366). A boy will think he missed a part. **Fix:** `o.boxes = p.length`. To keep the number of parts hidden, use decoy tiles, which are already there.

**8. Minor, words (fix before it goes live; not scored below 3):**
- WS22 line 43: "Try ca · bin. Not a word! Take the b: cab." Here "take" can mean "remove". **Fix:** `'Try ca · bin. Not a word! Move the b: <b>cab</b>. Short a.'`
- WS25 line 41: "Short e, closed by b." "Closed" is the untaught syllable word. **Fix:** `'First part: <b>peb</b>. Short e, then b.'`

**9. Minor, WS19 line 42-43 ends:** "(Crowd and flower use ow.)" and "(Noun and foul use ou.)". These are side notes, and "noun" reads as the grammar word. **Fix:** drop both brackets.

**10. Minor, WS18 picture:** at 1366 the sort label "oo, like moon" is cut to "oo, like moo". **Fix:** use `bin: 'oo, moon'` / `'oo, book'`, or widen place 1 (`w: 26`).

## The known items, judged

- **WS28 no build:** still keeps it under the bar (Feel 3; finding 6).
- **WS27 game twins:** still keeps it under the bar (Pair 3; finding 5).
- **5 rhyme gates per level:** about 1 in 10 gates, and they are about rhyming, not the unit's spelling. Weak, but by itself it does not drop Pair below 4. Swap them for spell gates (like WS15's SPELLGATE) when mk-ws.js is next touched.
- **WS23/WS28 scene art:** WS23's lake works now (sorts on the dock and the boat, words written on the dock); Pictures 4. WS28 is a 3 (finding 6c). Neither keeps a lesson under the bar.
- **Mixed pose styles:** the poses are only in who/oops, which the short shape does not show. They do not count against the lesson.
- **WS24 grocer/odor/anchor with "often":** keeping the book's words is fine, but teaching nothing about them is not. Finding 2's two lines fix it.
