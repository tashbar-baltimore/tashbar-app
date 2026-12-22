# Review: Grade 5 Word Study Units 1-14, scene fix (S1) and hidden-vowel sort cards

Fresh reviewer (did not write this work). 2026-12-22. Branch `claude/v2-all`.

## How I checked
- Loaded every config (`v2/app/g5-words/ws1.js` .. `ws14.js`) with a stub `WSU()` and printed each pile, every word, and the sort card each `blank` makes (`w.replace(new RegExp(blank), '?')`), the way `v2/app/g2-words/ws-unit.js` `cardOf` does. Checked every word against its pile by sound and by spelling, and checked whether a pile can be told apart by looks alone.
- Read the scene code in `ws-unit.js` (cfg.scene: `places`, `at`, `grows`; `BOX`/`sortItem`) and compared with `ws15.js` (already at the bar).
- Looked at all 14 contact sheets (Watch me, Together, two Try it screens, two check screens, Done at 1366, one phone screen at 390), and at full 1366 shots where something looked off (ws4 teach1, ws6/ws7/ws8/ws9 practice).

## Scores

| Unit | Correct | Feel | Scene | Words | Pictures | Result |
|---|---|---|---|---|---|---|
| 1 Short vowels (hardware store) | 5 | 4 | 4 | 4 | 4 | PASS |
| 2 Long vowels (mail cubbies) | 5 | 4 | 4 | 4 | 4 | PASS |
| 3 you / moon / book (sukkah) | 5 | 4 | 4 | 4 | 4 | PASS |
| 4 ar, air, or (campout) | 5 | 4 | 3 | 4 | 3 | PASS (fix 4.1) |
| 5 /er/ spellings (sprinkler) | 5 | 4 | 3 | 4 | 4 | PASS |
| 6 aw, oi, ou (boiler room) | 5 | 4 | 3 | 4 | 4 | PASS |
| 7 Plurals (zoo) | 5 | 4 | 3 | 4 | 4 | PASS |
| 8 ed and ing (workshop) | 5 | 4 | 4 | 4 | 4 | PASS |
| 9 Contractions (Purim seudah) | 5 | 2 | 3 | 2 | 4 | NOT AT THE BAR |
| 10 Closed syllables (snow fort) | 5 | 4 | 4 | 4 | 4 | PASS |
| 11 Open syllables (shop row) | 5 | 4 | 4 | 3 | 4 | PASS |
| 12 Split vowels (music room) | 5 | 4 | 3 | 4 | 4 | PASS |
| 13 Vowel teams (ball field) | 5 | 4 | 3 | 4 | 4 | PASS |
| 14 le, al, el (barn) | 5 | 2 | 4 | 3 | 4 | NOT AT THE BAR |

No wrong answer and no wrong pile in any unit. Every `blank` matches every word of its pile (the engine throws otherwise) and hides the deciding letters, except where noted in 9 and 14.

## Findings

### Unit 1
1.1 Piles in three real bins, word spelled on the blank counter: the picture is used. `blank` hides ou/u/o, au/ue/ea/a/e, i/o: "r?gh" (rough) vs "l?gh" (laugh) and "g?ss" make him hear it. Good.

### Unit 2
2.1 Piles on four cubbies, word on a cubby plate. Cards "p?d", "?m", "t?" need the sound. Good.

### Unit 3
3.1 Sukkah fits (bamboo, booth). Piles on hanging cards, word on the board. "duty" in the moon pile is the usual American sound; fine.

### Unit 4
4.1 (Pictures 3, Scene 3) The spelling spot `scene.at: { x: 82, y: 55, w: 32 }` puts the word tiles across the chest and chin of the boy on the right (ws4-1366-006-teach1); they only touch the sign. Fix in `ws4.js`: `at: { x: 86, y: 53, w: 20 }` (the lower right signboard is about x 76-97 %, y 43-62 %).
4.2 Card "sw?" is the same for swear (air) and swore (or); the sort never shows both together and he hears it. OK.

### Unit 5
5.1 (Scene 3) Piles on the four splash pads: good. The word is spelled on bare wet ground (`at: { x: 50, y: 64 }`), not on a thing. Optional: none of the pads is free, so leave it, or use a pad after the sort.

### Unit 6
6.1 (Scene 3) Piles sit on the gauges, but the third place (`x: 90`) lands on the control box, not a gauge, and the word is spelled over the window (`at: { x: 26, y: 16 }`). Fix in `ws6.js`: places x `52, 63, 74` (gauges run about x 52-81 %), and `at: { x: 22, y: 24, w: 30 }` on the face of the blue boiler tank.

### Unit 7
7.1 (Scene 3) Piles on the three signs: good. The word is spelled on the glass of the tiger yard (`at: { x: 72, y: 27 }`), not a sign. Acceptable; no free sign is left.
7.2 Note: y-to-i stems ("countr?", "stor?") are not words, which hints at the pile; "difficult?" shows it is not a sure tell. OK.

### Unit 8
8.1 Piles on the five pegboard panels, word on the work table. Good. Phone: the label "double the last letter" runs to four lines in its box; shorter `bin: 'double it'` would fit (optional).

### Unit 9 (NOT AT THE BAR)
9.1 MUST (Feel 2): the n't pile is found by looks alone. `blank: '’[a-z]+$'` hides only ’t, so every n't card ends in "n?" ("isn?", "doesn?", "shouldn?") and no other card does. Fix in `ws9.js`, group `not → n’t`: `blank: 'n’t$'` (cards become "is?", "does?", "could?"). He still can lean on "verb first" for this pile, but no longer on one letter.
9.2 MUST (Words 2): `sortSay: 'Hear each word. Which word got short?'` does not say what to do, and "got short" is not plain. Fix: `sortSay: 'Tap 🔊. Put each word in the basket of the word it lost.'` or simply `'Hear it. Which word lost letters? Put it in that basket.'`
9.3 (Scene 3) Baskets as piles: good. The word tiles (`at: { x: 50, y: 84, w: 60 }`) lie over the baskets. Fix: `at: { x: 50, y: 62, w: 50 }` (the tablecloth above the baskets).

### Unit 10
10.1 Piles on snow blocks, word on the wall. `blank` hides the two middle consonants as one "?", so "jo?er" and "de?ist" look alike: real thinking. Good.

### Unit 11
11.1 (Words 3) Cards are whole words (no blank), which is right: open vs closed cannot be seen. But the bins read "open: first part ends in a vowel" / "closed: first part ends in a consonant" (four lines on the phone) while the line says "Sort by the first vowel sound." Fix in `ws11.js`: `bin: 'long first vowel (mi-nus)'` and `bin: 'short first vowel (com-et)'`, or keep the bins and set `sortSay: 'Does the first part end in a vowel? Sort.'`

### Unit 12
12.1 (Scene 3) Piles on the hook rail (small, labels tight but readable). The word is spelled on bare wall (`at: { x: 52, y: 52 }`); the blank sign is at top right. Fix: `at: { x: 82, y: 28, w: 22 }` if the tiles fit "diameter", else leave.

### Unit 13
13.1 (Scene 3) Piles are on bare infield dirt (`places` y 62), not on the bench or base named in the alt; the word is spelled on the scoreboard (good). Fix: move the three places onto the bench and fence, e.g. `{ x: 62, y: 42 }, { x: 80, y: 42 }` and the base `{ x: 82, y: 82 }`, or accept as is.

### Unit 14 (NOT AT THE BAR)
14.1 MUST (Feel 2): the al/el pile is found by looks alone. The le piles hide consonant + le, so their stems end in a vowel ("sta?", "no?", "sa?", "ke?"); the al/el pile hides only al/el, so its stems end in a consonant ("lab?", "hospit?", "sever?", "leg?"). Fix in `ws14.js`, group `al or el`: `blank: '[^aeiou](?:al|el)$'` (cards "la?", "hospi?", "seve?", "le?", "ro?"), so every card ends in a vowel + "?" and he must hear it.
14.2 (Words 3) Bins "long vowel + one consonant + le" and "short vowel + two consonants + le" are long (five lines in the phone stall). Optional: `bin: 'long vowel: ta-ble'`, `bin: 'short vowel: sad-dle'`, `bin: 'al or el'`.
14.3 Barn, stalls as piles, word on the barn board: good fit for saddle, cattle, stable, table.

## Must fix before it goes live
1. `ws9.js`: n't pile `blank: 'n’t$'` (9.1) and a plain `sortSay` (9.2).
2. `ws14.js`: al/el pile `blank: '[^aeiou](?:al|el)$'` (14.1).
Should fix (score 3): 4.1 `at` off the boy; 6.1, 9.3, 12.1, 13.1 places and spelling spots; 11.1 bin words.

## Re-score (2026-12-22, after commit 600ff4aa4 and the ws4 fix)
Checked the configs again (sort cards printed from each new `blank`) and the new 1366 screens (`shots5/` ws4, `shots4/` ws6, ws9, ws11, ws14): Watch me and the first sort.

| Unit | Correct | Feel | Scene | Words | Pictures | Result |
|---|---|---|---|---|---|---|
| 4 ar, air, or | 5 | 4 | 4 | 4 | 4 | PASS |
| 6 aw, oi, ou | 5 | 4 | 3 | 4 | 4 | PASS |
| 9 Contractions | 5 | 3 | 4 | 4 | 4 | PASS |
| 11 Open syllables | 5 | 4 | 4 | 4 | 4 | PASS |
| 14 le, al, el | 5 | 4 | 4 | 3 | 4 | PASS |

- 4: The word is spelled on the upper right sign, and the third pile sits on the lower right sign. Nothing covers a boy now.
- 6: The piles sit on the three gauges. The word still sits high on the left (window and boiler top), not on a blank thing, so Scene stays 3. It covers no one.
- 9: The n't cards now read "does?", "should?", "is?". No single letter gives the pile away. He could still guess the n't pile because those words start with a verb (does, should) while the other piles start with "we", "you" or "that", so Feel is 3. The new line is plain. The word sits on the table edge just above the baskets.
- 11: The new line matches the pile names. The pile names are still long on the phone (optional).
- 14: The al/el cards now read "vo?", "le?", "la?", like the le cards. One card is still a small tell: "jour?" ends in a consonant. The pile names are still long (14.2, optional).
All 14 units are now at the bar: no score is below 3 and every answer is right.
