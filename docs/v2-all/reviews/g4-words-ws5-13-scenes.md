# Review (fresh reviewer): Grade 4 Word Study, Units 5, 6, 7, 8, 9, 12, 13, on their scenes, with their Snowline levels

How I checked (2026-12-21): read the seven configs and the short shape in `v2/app/g2-words/ws-unit.js` (LEAN block, `watch`, Together, `TRY`, `sortItem`/`cardOf`, `keyOf`/`ruleOf`, `gapItem`/`fixItem`, `checkSet`). I ran `ruleOf` on every word of piles 1 and 2 to see each fill-in and each "one part is wrong" form he can be shown. I read every fit, sort, read, spell and rhyme gate of G4U5, 6, 7, 8, 9, 12 and 13 in `v2/app/games/snowline/ws-bank.js`. I looked at the robot's screens (`sh9/wsN/g4-words/`): a Watch me, the first try sort, and some Togethers, at 390 and 1366. In the short shape the hook pair, hookb, "Who's right?", the note to fix and "What went wrong" are not shown. I checked them for right answers but scored only what the boy sees.

Bar: Feel 4+, Pair 4+, every answer right, no score under 3.

## Scores

| Lesson | Correct | Order | Words | Feel | Pair | Pictures | Result |
|---|---|---|---|---|---|---|---|
| WS5 long o | 5 | 4 | 4 | 4 | 5 | 4 | PASS (1, 2) |
| WS6 prefixes | 4 | 3 | 4 | 4 | 4 | 3 | PASS (3, 4, 5, 6) |
| WS7 th, wh, ng, ch, tch | 5 | 3 | 4 | 4 | 5 | 4 | PASS (7, 8) |
| WS8 scr, str, spl ... | 1 | 4 | 3 | 4 | 5 | 3 | NOT AT THE BAR (9, 10, 11) |
| WS9 ar, or | 5 | 3 | 4 | 4 | 4 | 3 | PASS (12, 13, 14) |
| WS12 silent letters | 5 | 4 | 4 | 4 | 5 | 3 | PASS (15, 16) |
| WS13 soft c, ge, dge | 1 | 5 | 3 | 4 | 5 | 3 | NOT AT THE BAR (17, 18, 19) |

Every word in the seven configs is in the right pile. The game's sort gates match the lesson's piles word for word, and every lesson's Snowline level is its own (`"lesson":"g4-words/wsN"`). Every fit gate has one right word, except the weak one in finding 4. No misspelling in a note to fix (`par`) is a real word. Two "What went wrong" words are real words, `spork` (WS9) and `cadge` (WS13). They are not shown in the short shape, but fix them when next touched.

## Findings, by lesson

**WS5**

1. **Today says nothing he can do (Words 4).** "Long o has many spellings." **Fix:** `today: 'Spell long o: oa, ow, o_e or just o.'`
2. **One word in the o alone pile has no rule he was taught (Order 4).** Teach 3 ends "The letter o before ld and lt says long o: mold, bolt. Most and post do too." `scroll` (o before ll) is in that pile and shows on its card as `scr?`, but no line covers it. **Fix:** teach 3 `end: 'o before ld, lt, st or ll can say long o: mold, bolt, most, scroll.'`
   The rest works well. All the cards are cut off from the vowel to the end (`m?`, `ch?`, `b?`), so he has to tap 🔊 and listen; looks do not give the answer. Every Together word goes with the step just taught (coach, mows, bolt, sole). The shelves and the letters on the boxes are readable at 390.

**WS6**

3. **The in- prefix is never taught, but it comes up in the first sort (Order 3).** The three Watch me steps are un, re and sub. The first try sort at 390 shows `incomplete`, and `incorrect`/`incomplete` are in the "not" pile. **Fix:** teach 1 `end: 'un + lock: unlock. Lock stays the same. The prefix in means not too: incorrect.'` (or add a fourth step with `incorrect`, `we: { w: 'incomplete', hint: 'in + complete. Keep complete whole.' }`).
4. **Game: one weak fit gate (Correct 4).** G4U6 `["fit","We _ our bags after the trip.","unpack","rewash","subway"]`. "We rewash our bags after the trip" makes sense. **Fix:** in `mk-ws.js` add `'G4U6:fit:unpack': 'rewash also fits',` and rebuild `ws-bank.js`.
5. **The first panel's name is cramped (Pictures 3).** At 390, "not, or undo it" wraps onto 4 tiny lines over the boy's hand. At 1366 it fits but is tight. The places (`w: 13`) are narrower than the pegboard panels. **Fix:** `bin: 'not, undo'`, and widen the places to sit on the panels (about `w: 18`). Then look again at 390.
6. **A Together hint that does not help (Words 4).** Teach 3 `we: { w: 'submarine', hint: 'sub + marine: under the sea.' }`. He was never shown how to spell marine. **Fix:** `hint: 'sub + marine. Marine ends with ine.'`
   The sort shows whole words, but this sort is about what the prefix means, so seeing the prefix is fine. To get it right he has to know what the prefix means.

**WS7**

7. **touch goes against the rule he was just taught (Order 3).** Teach 1 says "/ch/ right after a short vowel. Usually tch". Teach 2 says "After a long vowel: ch". touch has a short vowel and is in the ch pile (card `tou?`, in the first try sort at 1366). Only the sort hint gives the real reason ("One short vowel letter"), and the boy never hears it in a Watch me. **Fix:** teach 2 `end: 'After a long vowel, or two vowel letters like ea or ou, just ch: reach, touch.'`
8. **"A quick e." is not plain (Words 4; WS9 too).** Teach 1 note 4 for kitchen, and WS9 teach 1 note 4 for carpet. **Fix:** `'Then e. Write <b>e</b>.'`
   Also, no Watch me shows wh or ng (teach 3 is labelled "wh, th" but spells width). These are review from Level 2 Unit 9, so it is minor. The recipe cards and the letters on the table are readable at 390 and 1366.

**WS8**

9. **The fix-it item can show a real word as the misspelling (Correct 1).** Try item 4 is `fixItem` on the spr, spl pile, and the wrong part is any other pile's blend. For `spray` it can show **stray**, and for `splash` it can show **thrash**. Both are real words, and each comes up 1 time in 4 for that word. **Fix (engine, one line, also fixes 17):** in `ruleOf`'s `ok`, add `&& (C.notFix || []).indexOf(pre + a + post) < 0`, and in `ws8.js` add `notFix: ['stray', 'thrash'],`. (Or skip any form that is in the unit's `RHY` or the game's read words.)
10. **Today is not true for half the piles (Words 3).** "Hear all three letters at the start." In shr and thr he hears two sounds, not three, and you see letters; you do not hear them. **Fix:** `today: 'Spell the start: scr, str, spr, spl, shr, thr.'`
11. **The splash pad names are small at 390 (Pictures 3).** "scr, str", "spr, spl" and "shr, thr" are about 9 px high on the pads. **Fix when next touched:** make the places taller (`h: 18` to `h: 22`, a little higher up), then look again at 390. The Watch me letters over the pads are big and clear at both sizes.
   Order is 4: no Watch me shows str, spr or shr, but each one shares a pile with a blend that is taught, and the card (`?and`, `?ed`) makes him listen.

**WS9**

12. **Together does not practise the silent u (Order 3).** Teach 3 is guard (g, silent u, ar, d). Its Together word is `charge` ("ch, then ar, then ge."), which has no silent u. **Fix:** teach 3 `we: { w: 'guard', hint: 'g, then a silent u, then ar, then d.' }`. guard is the only word with a silent u, so he spells it himself right after watching.
13. **Sound marks he cannot read (Words 4).** The notes show `/är/` and `/ôr/` (teach 3 shows "/är/. Write ar." with no "like car"). **Fix:** write `/ar/, like car` and `/or/, like for` in every note. Also finding 8 ("A quick e").
14. **The block labels are tiny at 390 (Pictures 3).** "ar" and "or" are about 8 px high, inside big snow blocks. **Fix:** a bigger label for a short pile name, or narrower places. Look again at 390.
   The cards hide only ar/or (`w?n`, `gu?d`, `ch?ge`), so the sort is all listening. The game uses spelling choice gates (dart / dort / dert) instead of a sort, which suits two piles.

**WS12**

15. **Today says nothing he can do (Words 4).** "Some letters are silent." **Fix:** `today: 'Write the letter you do not hear: kn, wr, mb.'`
16. **The parchment labels are tiny at 390 (Pictures 3).** "mb, bt, sw" wraps onto 3 lines about 7 px high. **Fix:** widen the places (`w: 14` to `w: 17`) or move them apart on the parchment, then look again at 390.
   bt and sw are only in teach 3's end line ("The b in doubt and the w in answer are silent too."). That is enough for Order 4. In the sort, the mb/bt/sw pile can be found by where the gap is (it is never at the start). kn and wr still make him listen for /n/ or /r/. The fix-it forms (`knist`, `kninkle`) are not real words.

**WS13**

17. **The fix-it item can show a real word as the misspelling (Correct 1).** `fixItem` on the ge pile can show **cadge** for `cage` (1 time in 2). It is a rare word, but it is a real one. **Fix:** the same engine line as finding 9, with `notFix: ['cadge'],` in `ws13.js`. When next touched, also change the `oops` word (`cadge`) to `caje`.
18. **"soft c" is a name he is never taught (Words 3).** It is the first pile name, it is in `sortSay` "Sort by soft c, ge or dge." and it is in `skill`. No Watch me line says what soft c means. Today ("c can say /s/. g can say /j/.") does not tell him what to do. **Fix:** teach 1 note 1 `'/s/. Here it is <b>c</b>. A c that says /s/ is a soft c.'` and `today: 'Spell c that says /s/, ge and dge.'`
19. **The costume tags are too narrow (Pictures 3).** The places are `w: 9`. At 1366 the cards break apart inside the tags: "?" sits on one line and "ircus" on the next, and "sta" sits over "?". At 390 the names "soft c", "ge" and "dge" are about 7 px high. **Fix:** widen the places to the whole tag (about `w: 11`; there is a fourth tag free), then look again at both sizes. If the cards still break, put the pile places on the bridge stones.
   The teaching is the best of the seven: every step's Together goes with it (city, badge, cage), and the ge/dge cards (`pa?`, `ba?`) make him decide between a long and a short vowel.

## For all seven (engine, not scored)

- In the game, the sort gates appear to show the whole word (`mk-ws.js` does not use `blank`), so `groan` goes to oa/ow by looks. This is the same for every G4 unit. When next touched, carry the group's `blank` into the game's sort word.
- After he checks a sort, the cards on the scene still show the gap (`m?`, `?ircus`). Filling in the whole word after Check would show him the spelling he just sorted.

## Scenes

Every scene fits its lesson: WS5 the truck shelves, WS6 the pegboard panels, WS7 the recipe cards, WS8 the splash pads, WS9 the snow blocks, WS12 the parchment, WS13 the costume tags. The Watch me letters sit on the picture (boxes, mat, table, pads, blocks, parchment, bridge) and can be read at 390. The pile names are the weak spot: in WS6, 8, 9, 12 and 13 they are small or cramped at 390 (findings 5, 11, 14, 16, 19).

## Result

WS5, WS6, WS7, WS9, WS12: **PASS**. Fix the one-line findings (1, 2, 3, 6, 7, 8, 12, 13, 15) before it goes live (words and order rules). WS8 and WS13: **NOT AT THE BAR** until findings 9 and 17 (real words shown as misspellings) are fixed. Fix findings 10 and 18 in the same pass, then look again at 390 for 11 and 19.
