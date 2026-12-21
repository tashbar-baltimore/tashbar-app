# Independent review: Grade 4 Word Study, Units 15-19 (v2/app/g4-words/ws15.js ... ws19.js) and their Snowline levels

Reviewer: a fresh session that did not build these lessons (2026-12-20). I read all five lesson files and the shared engine
(`v2/app/g2-words/ws-unit.js`), pulled the Snowline levels G4U15-G4U19 out of `v2/app/games/snowline/ws-bank.js`, and played
each lesson to Done at 1366x768 and 390x844 (robot `v2/tests/g2-math-pv.js`, 0 fails, 845 screenshots; I looked at the hook,
opening check, teach, sort, Who's right, spelling, try, note, oops and Done screens). I also ran each lesson's reteach by hand,
and opened each Snowline level at both sizes. Every lesson reports its Snowline level as ready, so the real "Try it" is the
6-act short try.

Bar: every answer right, no score under 3, feel 4+, pair 4+. **No lesson meets it.**

## Scores

| Lesson | Correct | Order | Words | Feel | Pair | Pictures | Result |
|---|---|---|---|---|---|---|---|
| WS15 compound words | **1** | 3 | **1** | **2** | **2** | 4 | FAIL |
| WS16 ed / ing | **1** | 4 | **1** | 3 | 4 | 3 | FAIL |
| WS17 y to i | 4 | 4 | **1** | 3 | 3 | 3 | FAIL |
| WS18 oo, ew, u, ui | 5 | 4 | **1** | 3 | 4 | 3 | FAIL |
| WS19 oi, oy, ou, ow | 5 | 4 | **1** | 3 | 4 | 3 | FAIL |

Every spelling, sort pile, rhyme, sentence and "Fix the note" key in WS17, WS18 and WS19 is right. Wrong or two-way answers are listed below.

## Wrong answers (correct = 1)

1. **WS15, the sort (lines 12-13).** `railroad` and `lookout` are keyed "a place". `railroad` is "the tracks a train runs on" (its own CLUE, line 22, and its word picture show tracks, which are a thing), and a lookout is a tower, which is also a thing. The game's own answer-key read already left these two out of the Snowline sort for this reason (`mk-ws.js` lines 133-134: "a place or a thing"), but the lesson still asks it in we1, in both sorts of the try, and in the spelling test (`checkSet` sortItem). `snowstorm` keyed "a thing" is also open to question: it is weather, something that happens. **Fix now:** take `railroad`, `lookout` and `snowstorm` out of the sort piles (keep them as spelling words), so each pile holds only words with one clear meaning. **Real fix:** stop sorting compounds by meaning. Meaning has nothing to do with the spelling rule (see Feel). Use a split act (he cuts the word between its two small words) or a build act; this needs a new act kind in the engine, which belongs to seat WS1.
2. **WS16, "Fix the note" (line 51).** "I **taped** the pan to check it." is keyed as a mistake for `tapped`, but `taped` is a real word and "I taped the pan" is a good sentence. A careful reader who does not tap it is marked wrong. **Fix:** use a misspelling that is not a real word, for example change the sentence to "My apron **ripd** on a nail." with fix `['ripd', 'ripped']`, or keep tapped with "Someone **tapt** on the door." and fix `['tapt', 'tapped']`.

## Lines a boy sees that fail "plain words" (words = 1)

All five:
- **"The point" box on the hook** (engine `ws-unit.js`, hook screen: `'<div class="hpoint"><span>The point</span>'`). CLAUDE.md names "The point" as a box of writing that may not be there. **Fix (seat WS1, engine):** drop the `<span>The point</span>` label; keep the one line.
- **No lesson has its own reteach**, so the engine's default reteach builds its line from each pile's `tap` label: "Look. *tap*." then "Write it. It has *tap*, like *word*." See WS15 and WS16 below for where this breaks. TEACH-PRACTICE-DEEPEN asks for the lesson's own reteach, another way. **Fix:** give each unit `reteach: { way, teach: [{ title, parts, notes, end }, ...] }` (data form, engine line 254).

WS15:
- Reteach, played: **"Look. a thing."** then **"Write it. It has a thing, like snowstorm."** and the word to write is `overcoat`. This does not reteach compound words at all, and for `campfire` the engine lights the letter **a** (the first word of "a thing" that is in the word). **Fix:** `reteach: { way: 'split each word into its two small words', teach: [{ title: 'Look at <em>campfire</em>.', parts: ['camp','fire'], notes: ['Find the first word: <b>camp</b>.', 'Find the second word: <b>fire</b>.'], end: 'camp + fire: campfire.' }, { title: 'Now <em>overcoat</em>.', parts: ['over','coat'], notes: ['First word: <b>over</b>.', 'Second word: <b>coat</b>.'], end: 'over + coat: overcoat.' }] }`.
- Opening check (hookb, line 40): after "Two words make one", the boy gets **"Tap the words that name a thing."** (the `pick` written there is never shown: the engine turns it into the pile's tapSay). It asks about meaning, not about two words joined.

WS16:
- Opening check (line 39 plus engine): **"Tap every word with a doubled letter."** with the leftover line **"The bunny was ___ in the grass."** under it. There is no blank to fill; the sentence belongs to the pick that is no longer shown. Same leak in WS18 and WS19. **Fix:** give each group a `tapSay` (then the engine leaves `hookb.show` out), e.g. `tapSay: 'Tap the words where we doubled the last letter.'`, `'Tap the words where we dropped the e.'`, `'Tap the words where we just added the ending.'`
- Pile 3 `tap: 'just added'` (line 14) makes broken lines: mixed review **"Tap every word with just added."**, reteach **"Look. just added."** and **"Write it. It has just added, like jumped."**; the "drop the e" reteach lights an empty spot (zero-length blank). Fixed by the tapSay above plus an own reteach.
- Teach 1 (line 42): "Double it (but never x or w: fixing, **snowing**)." Snow has no short vowel, so snowing is not a case of the rule he was just told; it confuses. **Fix:** "Double it. (Never double x: fixing.)"

WS17:
- tapSay line 13: **"Tap the words that already happened."** Words do not happen. It is also the opening check. **Fix:** "Tap the words that tell what already happened." Line 12: "Tap the words that compare." is fine.
- SENT merrier (line 18) "The more friends, the ___!" and CLUE merrier (line 22) 'more jolly, like "the more the ___"' both lean on a saying the weakest reader may not know. **Fix:** SENT `'The party got ___ when Zeidy came.'`, CLUE `'more happy and full of fun'`.
- Oops why (line 56): "Two i's would look odd!" is a side remark. **Fix:** "Keep the y before ing: <b>crying</b>."

WS18:
- Opening check leak: **"Tap every word with ew, u or ui."** over **"Ima made a hot ___ for dinner."** (see WS16). **Fix:** tapSay on each group: `'Tap the words that say oo like moon and use oo.'` etc., or at least on the ew/u/ui pile.
- Hook point (line 39): "Moon and wood both have oo. In moon it says /oo/." Both are written oo, so "/oo/" says nothing to a weak reader. **Fix:** "Moon and wood both have oo. In moon, oo sounds like zoo. In wood, oo sounds like book."
- sortSay (line 32) "Put each word in its pot." but the third pile is on the woodpile (place 3, line 27). **Fix:** "Put each word in its pot or on the woodpile."

WS19:
- Opening check leak: **"Tap every word with oi or oy."** over **"I ___ learning with my chavrusa."** **Fix:** tapSay on each group.
- SENT frown (line 18): "Turn that ___ upside down!" is a figure of speech. **Fix:** `'His ___ showed he was sad.'`
- CLUE wound (line 20): "(past of wind)" is a grammar name, and "wind" reads as the wind that blows. **Fix:** `'turned a key again and again, like on a clock'`.
- Hook label (line 34) "Tzedakah" on a parade screen. **Fix:** "The parade".

## Feel (bar 4)

All five run on the same engine screens in the same order: hook pair, tap check, 2 warm-ups, 3 sound-box teach cards with text steps, sort, Who's right, spell, rhyme, 6-act try, note, oops, mixed, test. The scenes are real and good: sort piles sit on the signs, bowls, baskets, pots and banners; each spelled word is written onto the scene; pieces gather with right answers. That is the reason for 3. It is not 4 because: five lessons in a row feel the same (CLAUDE.md: "no two lessons in a row feel the same"); the cards he moves and the letter tiles stay in a side panel and only land on the scene; and the teach screens are text steps beside a still picture.

- **WS15 = 2.** Compound words are the clearest case of "splits it at its parts" and "builds it", and the lesson does neither. Two of the six try acts, the opening check and the test sort are meaning sorts (thing / place / when-where-how) that do not touch the spelling rule. The rhyme act (goal, red, zoom, toad, shout) does not either. **Fix:** a build act (two word cards from the scene, e.g. the fire and the camp sign, joined into one word on the big sign) or a split act (he cuts `snowstorm` between snow and storm), and spelling acts in place of the meaning sorts. Ask seat WS1 for the act kind in `ws-unit.js`; do not copy the engine.
- **WS16 = 3.** The bowl sort is the rule itself, with the key letter hidden: good. The cakes that grow (line 31, path `[[8,39],[58,39]]`) float across Tzvi Hirsch's chest and read as orange dots. **Fix:** path along the table front, e.g. `[[4,94],[40,94]]`, or on the back shelf right of the baker.
- **WS17 = 3.** The basket sort is by ending meaning (compare / happened / how) while the i is shown on every card, so the sort never asks y or i. The hook pair has no pictures (lines 37-38). The note is about Scout the dog and a ranger, beside a Purim seudah. **Fix:** hook pics (two of the Purim cast, or `ws-w-*` pictures for happy/funny); rewrite the note at the seudah (e.g. "We sang happyly. My little brother cryed when his mask fell. Abba carryed in the baskets. I tryed a hamantasch. It was the funnyest Purim. I felt happyer than ever." with `pic: '/pics/ws4-sc-purim-seudah.webp'`).
- **WS18 = 3.** Good sort (hear it, letters hidden). The growing pieces include smiling cartoon teeth on the ground in the woods (line 29). **Fix:** `pieces: ['/pics/ws-w-wood.webp']` (or bowls of stew). The note (line 48) is set in a sukkah beside the woods picture: move it to the campout ("We cooked stoo in the woods ...").
- **WS19 = 3.** Good banner sort. The spelling box (line 29, `at: { x: 52, y: 22, w: 46 }`) sits across banners 2 and 3 instead of the blank yellow banner the comment names. **Fix:** `at: { x: 84, y: 24, w: 26 }`.

## Pair with The Snowline (bar 4)

The Snowline levels use the lessons' own words, sentences and rhymes, the same sort piles, a send-back after the same miss twice, and earlier units mixed in. No gate ever shows a misspelling, so "read" and "fit" practise reading and meaning, not spelling; the rule is practised only by the sort.

- **WS15 = 2.**
  - **Wrong line in the game:** the "a thing" pile's Remember and miss line is **"A suffix that makes a thing."** (`ws-bank.js` G4U15 `tapSay`). Compound words have no suffix. The cause is `mk-ws.js` line 206-208: `SAYTAP` is one global map keyed by the short label, so an earlier unit's "a suffix that makes a thing" (also shortened to "a thing", line 186) is used here. **Fix:** key SAYTAP by unit (`SAYTAP[id + ':' + label]`), then rebuild `ws-bank.js`.
  - 10 of the 26 read items are not compound words (goal, roll, red, bed, zoom, broom, toad, load, shout, about: the rhyme targets), and 5 more are review or heart words.
  - The sort is the meaning sort above.
- **WS16 = 4.** The double / drop e / just add sort is the rule, and the read gates (tasted vs tested vs tapped, smiled vs smile) touch it. It is not 5: hopping vs hoping, the hook's own contrast, is never a gate.
- **WS17 = 3.** The sort is by ending meaning; no gate asks y or i (e.g. `cried` / `cryed`).
- **WS18 = 4** and **WS19 = 4.** The sorts are the rule; the read items stay in the same sound families.

## Pictures (bar 3)

Real art throughout. Boys and men only, frum dress (kippot, tzitzis), kosher food, no text in any picture; the scenes match each lesson's story.

- **WS15 = 4.** The campout is used well. The growing word pictures are small (`size: 7`).
- **WS16-19 = 3.** Their Who's-right cards mix two styles of the Glen Avenue Crew side by side: `ws4-pose-*` cut-outs and `core-c45-cast-*` cards on a beige ground (seen in WS16 we2). Photos (bullfrog, cookies, full moon on black, cow) sit beside watercolor scenes. Each lesson also has its own picture problem: WS16's cakes are covered above; WS17's hook has no pictures and its note picture is from another story; WS18 has the teeth; WS19 has the box across the banners. **Fix:** use `ws4-pose-*` for every cast face in `who.opts` and `oops.pic` (orders exist for Avrumi, Dovid, Yehuda, Tzvi; order a Binyamin pose if none), and use `ws-w-*` word pictures in place of the photos where they exist.

## Order (review, I do, we do, try, check)

All five follow it: hook, then warm-up review, then 3 "watch me" screens, then 4 together screens, then the 6-act try, the note and oops, mixed review, and the 6-item test (5 to pass). WS15 gets 3 because its opening check and its sorts practise meaning, not the skill it states. The others get 4: the rule comes in first and the check matches it.

## Must do before these go to boys

1. Fix the two two-way answers (WS15 sort piles, WS16 "taped").
2. Add a tapSay to every group in WS16, WS18 and WS19 (this ends the leftover-sentence lines and "just added"), and fix the WS17, WS18 and WS19 lines above.
3. Give each unit its own reteach (WS15 and WS16 first: their default reteach lines are nonsense).
4. Key `SAYTAP` by unit in `mk-ws.js` and rebuild `ws-bank.js` (WS15 "A suffix that makes a thing.").
5. WS15: replace the meaning sorts with a build or split act; this needs the act kind from seat WS1.
6. Engine (seat WS1): remove "The point" label.
7. Scene fixes: WS16 cakes path, WS18 teeth, WS19 box position, WS17 and WS18 notes moved into their scenes.
