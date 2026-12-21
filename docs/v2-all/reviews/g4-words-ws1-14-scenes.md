# Review (fresh reviewer): Grade 4 Word Study, Units 1, 2, 3, 4, 10, 11, 14, on their scenes, with their Snowline levels

How I checked (2026-12-21): read the seven configs, the short shape in `v2/app/g2-words/ws-unit.js` (LEAN block, `watch`, Together, `TRY`, `sortItem`/`cardOf`, `keyOf`/`ruleOf`, `checkSet`) and every gate of levels G4U1, 2, 3, 4, 10, 11, 14 in `v2/app/games/snowline/ws-bank.js`. Looked at the robot's screens (`sh7/wsN/g4-words/`): a Watch me, a Together, the first try sort, at 390 and 1366. In the short shape the hook pair, hookb, "Who's right?", the note to fix and "What went wrong" are not shown; I checked them for right answers but scored only what the boy sees.

Bar: Feel 4+, Pair 4+, every answer right, no score under 3.

## Scores

| Lesson | Correct | Order | Words | Feel | Pair | Pictures | Result |
|---|---|---|---|---|---|---|---|
| WS1 short vowels | 5 | 3 | 4 | 3 | 4 | 4 | NOT AT THE BAR (1, 2) |
| WS2 long a | 4 | 3 | 4 | 4 | 4 | 4 | PASS (3, 4, 5) |
| WS3 long e | 5 | 4 | 3 | 4 | 4 | 3 | PASS (6, 7, 8) |
| WS4 long i | 5 | 4 | 4 | 4 | 5 | 4 | PASS (3) |
| WS10 ful, ness, ly | 5 | 4 | 4 | 4 | 4 | 2 | NOT AT THE BAR (9, 10, 11) |
| WS11 er, ir, ur | 5 | 4 | 4 | 4 | 5 | 4 | PASS (12) |
| WS14 s, es, ies | 5 | 5 | 5 | 4 | 5 | 4 | PASS |

Every pile in the seven configs is right, and the game's sort gates match the lesson's piles word for word. Every fit gate has one right word except the weak one in finding 5. No misspelling in a note to fix is a real word (WS1 `jim` is a name and `bel` a rare unit; they are not shown in the short shape, so I did not score them).

## Findings, by lesson

**WS1**

1. **The sort can be done by looks (Feel 3, MISTAKES 7c).** WS1's groups have no `blank`, so the cards show whole words: the first try sort at 390 is `mill`, `flat`, `dock`, `shelf`. He sees the vowel letter and drops it on its shelf; only gym, build and wealth need him to listen. The same goes for both check sorts and the game's 20 sort gates. **Fix:** add a blank to each group in `ws1.js`: `blank: 'ea|[ae]'` (short a, e), `blank: 'ui|[iy]'` (short i), `blank: '[ou]'` (short o, u). Every word matches. The cards then read `fl?t`, `g?m`, `b?ld`, and he taps 🔊 and listens. This also stops the fill-in from splitting wealth as `we + a + lth`: today `keyOf` takes the `a` from the label "short a or e" when there is no blank.
2. **Together does not practise the way just taught (Order 3).** No teach step has `we`, so Together takes any other word from the same pile. Robot run: after "Now gym" (y says short i) he spelled `hint`; after "Now wealth" (ea says short e) he spelled `shelf`. He never spells a y, ui or ea word with help. **Fix:** teach 1 `we: { w: 'cash', hint: 'Short a, like flat.' }`; teach 2 `we: { w: 'build', hint: 'Short i here is two letters: ui.' }`; teach 3: add `bread` to the short a, e pile with `SENT.bread: 'Ima baked ___ for Shabbos.'` and `we: { w: 'bread', hint: 'Short e here is ea, like wealth.' }`.

**WS2**

3. **The first Watch me starts with "Now" (Words 4; WS4 too).** WS2 teach 1 is "Now <em>gate</em>." and teach 2 is "Watch me spell <em>drain</em>." (seen at 390). WS4 has the same mix-up: "Now <em>smile</em>." then "Watch me spell <em>bright</em>." **Fix:** swap the titles: teach 1 "Watch me spell <em>gate</em>." / "Watch me spell <em>smile</em>.", teach 2 "Now <em>drain</em>." / "Now <em>bright</em>.".
4. **Long a spelled with a alone (major) is in a pile but never taught (Order 3).** Pile 3 is "eigh, ey, a", and `major` shows as `m?`. The skill says "six ways", but no Watch me shows the a in ma-jor, and the sort hint "Is it a_e, ai, ay, eigh or ey?" leaves it out. **Fix:** teach 4 `end`: "eigh says long a: eight, weigh. So does ey: they. In ma-jor, just a." and `sortHint: 'Tap 🔊. Is it a_e, ai, ay, eigh, ey or just a?'` (the game rule G4U2 follows it).
5. **Game: one weak fit gate (Correct 4).** G4U2 `["fit","Hold the _ on the stairs.","rail","face","gate"]`: a stair gate is real, so "gate" can fit. **Fix:** in `mk-ws.js`, add `'G4U2:fit:rail': 'gate also fits',` (the same as the G4U26 entry) and rebuild `ws-bank.js`.

**WS3**

6. **A Together hint that leads to a wrong spelling (Words 3).** Teach 4 `we: { w: 'scene', hint: 'e, then n, then silent e.' }`. The tiles have s, e, n, e, so a boy who follows the hint spells `sene`. Nothing tells him about sc. **Fix:** `hint: 'Here sc says /s/. Then e, n, silent e.'`
7. **Words he is not taught come up in the try (Order 4).** `SENT` has `even` and `evening`. They are in no pile and no teach step (long e spelled with e alone). The try's sentence item takes any `SENT` word, so he can be asked to spell "evening". **Fix:** remove `even` and `evening` from `SENT` (the game's fit gates may keep them, since he only picks there), or add a teach step for e alone.
8. **Jar labels are small at 390 (Pictures 3).** On the honey jars, "ee, ea", "e_e" and "ey" are about 9 px high. You can read them, but only just. **Fix when next touched:** make the places taller (`h: 14` to `h: 18`, a little higher up on the jars), then look again at 390.

**WS10**

9. **The pile names are cut off on the sheets at both sizes (Pictures 2).** The places are `w: 10`. At 1366 they read "a thing:" (cut), "descri" and "a ___ boy"; at 390 they read "desc". He cannot read the middle pile. **Fix:** use the three short tests as the pile names, which are also the sort hint: `bin: 'the ___'`, `bin: 'a ___ boy'`, `bin: 'he did it ___'`. Then look again at 390 and 1366. (Or widen the places onto the four sheets.)
10. **Today says nothing he can do (Words 4).** "Endings change a word." **Fix:** `today: 'Add an ending: ful, ness or ly.'`
11. **A try fill-in that is not about the ending (minor, engine).** The groups have no `blank`, so `keyOf` takes the lone "a" in the label "an ending that names <b>a</b> thing". For `weakness` and `darkness`, the fill-in becomes `we ? kness` / `d ? rkness` with tiles a, e, i, o: a vowel guess inside the base word, not the ending. It comes up 2 times in 5 on try item 2. **Fix:** change the `tap` to `'an ending that names things'`. Then no word matches, and it becomes a plain spell. (Engine, when next touched: in `keyOf`, skip one-letter words in a label that does not start with short or long.)
   The sort shows whole words, so -ness goes to "a thing" by looks. The trap words (spoonful, sickly, carefully) and the gap test keep it at Feel 4. Mix one trap into every sort when next touched.

**WS11**

12. **One line is not plain (Words 4).** `sortHint` (also the game rule) is "Picture the word: er, ir or ur?". **Fix:** "Tap 🔊. How does it look: er, ir or ur?" The game rule "...Picture the word. Which one did you see?" becomes "...Think how it looks. Which one is it?". Not shown in the short shape, but fix when next touched: `hook.title` "One sound, two spellings." is wrong, because there are three: "One sound, three spellings."

**WS14**: nothing to fix. The sort cards (`parent?`, `wish?`, `mistake?`, `dress?`) make him use the rule. The Watch me parts sit on the box stacks and are clear at 390.

## Scenes (all seven)

The scenes fit their lessons: WS1 shelves, WS2 cubbies, WS3 jars, WS4 kite tails, WS10 sheets, WS11 pots, WS14 box stacks. The piles sit on them, and the Watch me letters sit on the picture and are big enough at 390 (WS1 table, WS2 cubby plates, WS4 grass, WS11 above the fern, WS14 sidewalk). The only places that fail are WS10's sheets (finding 9). WS3's jars only just pass (finding 8).

## Result

WS2, WS3, WS4, WS11, WS14: **PASS**. Findings 3, 4, 6 and 12 are one line each; fix them before it goes live (words rule). WS1: **NOT AT THE BAR** until findings 1 and 2 are fixed. WS10: **NOT AT THE BAR** until finding 9 is fixed and checked at 390 and 1366.
