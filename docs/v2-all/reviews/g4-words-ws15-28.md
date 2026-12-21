# Independent review: Grade 4 Word Study, Units 15-28 (short shape) and their Snowline levels

How I checked (fresh reviewer, 2026-12-20): I read section 1b of `docs/TEACH-PRACTICE-DEEPEN.md`, the earlier review `g4-words-ws15-19.md`, the 14 configs (only what the short shape shows: skill, Today, warm-ups, teach, piles, Together hints, SENT, CLUE, RHY, scene, reteach, Done) and the short-shape code in `v2/app/g2-words/ws-unit.js` (lines 220-320); pulled levels G4U15-G4U28 from `v2/app/games/snowline/ws-bank.js`; played all 14 lessons to Done at 1366x768 and 390x844 (`v2/tests/g2-math-pv.js`, 0 fails, 1190 screenshots; looked at Today, Watch me, Together, try sorts and spellings, check and Done for a sample of lessons, and a few at 390); ran `mistakes.js` on all 14 (0 found). The G2FAILB run for WS15 and WS20 did not make the robot miss, so I read the reteach from the code (ws-unit.js 296-318).

Bar: every answer right, no score under 3, Feel 4+, Pair 4+. **No lesson meets it yet.** Most fixes are one line each; four are engine fixes (E1-E4) that lift all 14 at once.

## Scores

| Lesson | Correct | Order | Words | Feel | Pair | Pictures | Result |
|---|---|---|---|---|---|---|---|
| WS15 compound words | 5 | 3 | **1** | **2** | **2** | 4 | FAIL |
| WS16 ed / ing | 5 | 4 | 4 | 4 | 4 | 4 | FAIL (E1, E2 only) |
| WS17 y to i | 5 | 4 | **1** | 3 | 3 | 4 | FAIL |
| WS18 oo, ew, u, ui | 5 | 4 | **1** | 4 | 4 | 4 | FAIL |
| WS19 oi, oy, ou, ow | 5 | 4 | **1** | 4 | 4 | 4 | FAIL |
| WS20 aw, augh, ough, al | 5 | **2** | **1** | 3 | 4 | 4 | FAIL |
| WS21 closed syllables | 5 | 4 | **1** | 4 | 4 | 4 | FAIL |
| WS22 open syllables | 5 | 4 | **1** | 4 | 4 | 4 | FAIL |
| WS23 vowel teams | 5 | 4 | **1** | 4 | 4 | 3 | FAIL |
| WS24 er, or, ar | 5 | 3 | 3 | 3 | 4 | 4 | FAIL |
| WS25 le | 5 | 4 | 3 | 4 | 4 | 4 | FAIL (E1, E2 only) |
| WS26 en, in, on | 5 | 3 | 3 | 3 | 4 | 4 | FAIL |
| WS27 homophones | **1** | 4 | **1** | 4 | 3 | 4 | FAIL |
| WS28 prefixes and suffixes | 5 | 4 | 3 | 3 | 4 | 3 | FAIL |

WS16 and WS25 fail only on the engine rules E1 and E2 (1b shape); once those are in they pass. Every sort pile, sentence, clue and rhyme key is right except WS27 "prints" (finding 14). All 14 Snowline levels exist, are marked ready, and their sort keys match the lessons.

## The earlier findings (g4-words-ws15-19.md): checked

- Fixed: WS15 two-way meaning piles (now "over + a word" / "another word first"); WS16 "taped" (now "ripd"); WS16 "snowing"; WS17 merrier sentence and clue; WS18 teeth (now wood), WS18 sortSay; WS19 frown sentence, wound clue, spelling box (now on the yellow banner); WS16 cakes path; G4U15 no longer shows "A suffix that makes a thing." The hook pair, "The point", the opening check leak, "Fix the note" and "What went wrong?" are not shown in the short shape, so those findings no longer reach a boy.
- **Not fixed:** no unit has its own `reteach` (15-19 got `reSay`/`reTry`, so the default reads sensibly there; 20-28 did not, see finding 15); WS15 still has no split or build act (finding 2); WS17's sort still shows the i, so it never asks y or i (finding 5); the Snowline gates still never show a misspelling, so the game practises spelling only through the sort (Pair note under E4); `SAYTAP` in `mk-ws.js` line 206 is still one map for every unit, keyed by label (no wrong line in U15-U28 today).

## Findings

**Engine (all 14 lessons; seat WS1, `v2/app/g2-words/ws-unit.js`)**

E1. **Watch me does not play on the picture.** 1b: "It plays by itself on the picture." `watch()` (line 260) fills boxes in the side panel; the scene stays still (seen in every teach screen, e.g. WS15 snowstorm, WS21 blanket). **Fix:** in `watch()`, also write each part onto the scene at `SCN.at`, step by step, the same way a spelled word lands on the sign (the box the Together screen uses).

E2. **Done still has the take-home slip.** 1b: "no take-home slips ... when a game follows." Line 290. **Fix:** `(LEAN ? '' : '<div class="home">🏠 <b>At home:</b> ' + C.done.home + '</div>')`.

E3. **Together hint is about the taught word, the Together word is another word.** Line 275-276: the word is a random other word of the pile, the hint is `reTry` with the taught word, or `t.end`. Where a pile mixes spellings, or `groupOfTeach` falls back (`i % G.length`), the hint is wrong. Cases: WS15 teach 3 `yourself` is in no pile, so Together asks an "over" word with the hint "Spell over, then the second word, like yourself."; WS18 after `stew` the word can be `tutor`/`suits` with "Spell it like stew."; WS19 after `destroy` the word can be `coin`/`point`/`noises` with "Spell it like destroy."; WS20 after `caught` the robot got `fought` with the hint "c · augh · t: caught, like taught."; WS21 after `traffic` the hint for `summer` is "traf · fic: two f's."; WS22 `beside` falls back to the long pile. **Fix:** let each teach step name its Together word: `teach: [{ ..., we: { w: 'fishbowl', hint: 'Spell fish, then bowl.' } }]`, used at line 275 when present; then give every unit's three teach steps a `we` (examples in findings 1, 6, 7, 8 below).

E4. **The check's 5th item is a rhyme** (line 165) unless `cfg.build`. A rhyme does not test the unit's rule (WS15 "Rhymes with toad: railroad, load"). **Fix:** `build: true` where the `say` map has parts (WS15 and WS28, findings 2 and 17); for the others, use `sortItem(4)` with a different set in place of `rhyme()` when the unit has a game.
Pair note (game): every level's "read" gates are hear-and-tap between real words (e.g. G4U16 ripped / dripped / tapped); none shows a misspelling (cried / cryed). The sort is the only gate that practises the rule. It is enough for 4 where the sort is the rule; adding one "which is spelled right?" gate per level in `mk-ws.js` would make the game deepen spelling, not reading.

**WS15** (`v2/app/g4-words/ws15.js`)

1. Words = 1: the Together after `yourself` (line 46): see E3. **Fix now:** add `upstairs`-style pile word `yourself` to the "another word first" pile (`blank: '^(camp|fish|blind|snow|bed|rail|look|up|your)'`, words + `'yourself'`), or use E3 `we: { w: 'blindfold', hint: 'Spell blind, then fold.' }`.
2. Feel = 2, Pair = 2: the only act on the scene is "Does it start with over?" with the first word hidden (`?coat`, `?storm`): he only has to hear "over". Nothing splits or joins two words. **Fix:** set `build: true` and change the `say` lines to plain parts (`fishbowl: 'fish + bowl'`, ... line 9-10; drop ", keep both whole"), so `buildParts` (line 118-124) gives "Build the word from its parts" acts in the try, Together 4 and the check. In the game (`mk-ws.js`), replace the 9 "find over" gates with the same build, or with "which is spelled right?" (overhead / overhed).
3. Words = 1 (game): findAsk "Which word has another first word?" (G4U15). **Fix** in `mk-ws.js` askOf for G4U15: "Which word does not start with over?". Also 10 of 26 read gates are the rhyme words (goal, roll, red, bed, zoom, broom, toad, load, shout, about): cut them to the compound words.

**WS16**: no own findings. Minor: Today line 37 "Before you add ed." → "Add ed and ing the right way." (the skill chip carries it now, so not scored down).

**WS17** (`ws17.js`)

4. Words = 1: sortHint line 35 "Compares? Already happened? Tells how?" (also the game rule for G4U17). The baskets are "+ er, est", "+ ed", "+ ly"; the hint names meanings, not the endings. **Fix:** `sortHint: 'Tap 🔊. Which ending do you hear?'`.
5. Feel 3, Pair 3: the cards show the i (`carri?`, `funni?`), so the sort never asks y or i. **Fix:** blank the i with the ending: `blank: 'i(?=(er|est)$)'`-style per pile, or add one "which is right?" game gate per word (cried / cryed, easily / easyly). Teach 3 end "But crying keeps its y!" gives no reason; **fix:** "Before ing, keep the y: crying." as its own note.

**WS18** (`ws18.js`)

6. Words = 1: pile 2 `reTry: 'Spell it like #.'` (line 11) → "Spell it like stew." for tutor/suits. **Fix:** `reTry: 'The moon sound: ew at the end, u or ui inside.'`. Also piles 1 and 3 read "It sounds like moon, like mood."; **fix:** `reTry: 'Moon sound: write oo.'` and `'Book sound: write oo.'`.

**WS19** (`ws19.js`)

7. Words = 1: pile 1 `reTry: 'Where does the sound sit? Spell it like #.'` (line 10) → "Spell it like destroy." for coin. **Fix:** `reTry: 'oy at the end, oi inside.'`.

**WS20** (`ws20.js`)

8. Order = 2, Words = 1: `ough` is in the skill, the pile and the test (fought, cough), but no Watch me teaches it; teach 2 (line 41) shows only `augh`, and the Together after it asked `fought` with the augh hint (E3). **Fix:** teach 2 notes: add "Some words use <b>ough</b>: fought, bought. Learn them by heart." and end "caught, taught: augh. fought: ough."; set `we: { w: 'taught', hint: 'Like caught: augh.' }`. Today "Three ways to spell /aw/." while four are shown; **fix:** `today: 'Four ways to spell aw.'`. Give piles `reSay`/`reTry` (none now).

**WS21** (`ws21.js`)

9. Words = 1: the skill "I can spell words with closed syllables." (line 7, shown on every screen) and teach "Short a, closed by f." use "closed" and "syllable" without teaching them; the teach says "part". **Fix:** skill `'I can spell words like blanket and summer.'`, and teach 1 note 1: "Clap the first part: <b>blan</b>. It ends with n. A part that ends with a letter like n is closed: the a is short."

**WS22** (`ws22.js`)

10. Words = 1: CLUE demand (line 22) "a strong need or ask" does not match its sentence (a verb) and is unclear. **Fix:** `demand: 'to ask in a strong way'`. Skill "open syllables" and Today "Open or closed?" come before "open" is taught (teach 3); **fix:** teach 1 note 1 "First part: <b>fa</b>. It ends with a. It is open, so a says its name." and skill "I can spell words like tiger and paper."

**WS23** (`ws23.js`)

11. Words = 1: sortHint line 31 "Find the two vowels side by side." The cards hide the team (`br?n`), so there is nothing to find. **Fix:** `sortHint: 'Tap 🔊. Long a, long e or long o?'` (and the same rule line for G4U23 in the game). Pictures 3: the growing toast slices lie on the dock (`grows.pieces`); **fix:** use oars or life rings if in the catalog, else `ws-w-staircase` only.

**WS24** (`ws24.js`)

12. Order 3, Feel 3: the three endings are taught as "Learn it by look." with no handle, so the sort is memory only. **Fix:** teach 2 note "/er/. Here it is <b>or</b>. Or often names a person who does a job: actor, doctor." and teach 3 "Ar often ends a describing word: polar." sortHint line 33 "Picture it: er, or or ar?" → "Tap 🔊. Which ending: er, or or ar?".

**WS25**: no own findings. Minor: sortHint line 33 has two ideas; "Tap 🔊. Short vowel before le? Double it, or use ck." reads easier.

**WS26** (`ws26.js`)

13. Order 3, Feel 3: in and on are "Learn it by look." with no handle, so two of three piles are memory. **Fix:** teach 2 note: "Animals and people: often <b>in</b> (robin, penguin, cousin)."; Today line "A quiet sound at the end." → "Spell the quiet ending: en, in or on." The scene has 4 ice ovals for 3 piles (fine, but the 4th is empty).

**WS27** (`ws27.js`)

14. Correct = 1: `prints` (line 15) is keyed "an object", but muddy prints are marks; a careful boy can put them in "not a person, not a thing to touch". **Fix:** take `prints` out of the piles (and its gates in `mk-ws.js`), keep `prince` in "names a person"; or relabel the pile "a thing you can see" and keep prints there.
15. Words = 1: the default reteach (ws-unit.js 314-316) builds "Look. person." and "Write it. It has person, like knight." from the `tap` labels; "homophone" (skill, Done) is never taught. **Fix:** `reteach: { way: 'one pair at a time', teach: [{ title: 'Look: <em>knight</em> and <em>night</em>.', parts: ['kn','igh','t'], notes: ['A <b>knight</b> rides a horse.', 'At <b>night</b> it is dark.'], end: 'Same sound, different words.' }, { title: 'Look: <em>flour</em> and <em>flower</em>.', parts: ['fl','our'], notes: ['Ima bakes with <b>flour</b>.', 'A <b>flower</b> grows.'], end: 'Same sound, different words.' }] }`; skill `'I can spell words that sound the same.'`
16. Pair 3: no game gate offers the twin. "The _ rode a horse." gives knight / root / prints, never knight / night. **Fix** in `mk-ws.js` for G4U27: the first wrong choice of each fit gate is the twin (knight-night, flour-flower, prince-prints, patients-patience, guest-guessed, root-route, weave-we've).

**WS28** (`ws28.js`)

17. Feel 3: the sort is right, but nothing takes a word apart; the `say` map already has the parts (`'in + frequent'`). **Fix:** `build: true` plus a `blank` per pile (`'^(in|inter|un|re)'` for prefix piles, `'(ly|ion)$'` for suffix) so `partOK` passes. Words 3: SENT interview "The paper will ___ our principal." → "A reporter will ___ our principal."; SENT unhappily "He did not sit happily. He sat ___." → "He lost his hat and walked home ___."; CLUE reaction → "what you do when something happens"; Today "At the front, at the end." → "Add to the front and the end." Pictures 3: the three "boards" are bare wood tops on a tablecloth and the pieces are ribbons in a corner.
