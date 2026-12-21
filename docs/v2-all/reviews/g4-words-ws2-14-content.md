# Grade 4 Word Study Units 2-14: content review (fresh reviewer, 2026-12-21)

How I checked: read every config `v2/app/g4-words/ws2.js` ... `ws14.js` against the maker (`v2/app/g2-words/ws-unit.js`, groups/blank, sortItem, rhyme, teach, LEAN short shape with `we`), and every item of Snowline levels WS.G4.U02-U14 (`ws-bank.js`: read, sort, fit, rhyme, spell); by hand, no play robot. Scores 1-5; any wrong or two-way key = Correct 1.

| Unit | Correct | Words | Order | Main problem |
|---|---|---|---|---|
| 2 long a | 1 | 3 | 2 | par `rale` is a dictionary word; a_e pile and ey / "a alone" never taught; bracket side note |
| 3 long e | 5 | 3 | 3 | e_e pile never taught; "after two vowels"; bracket side note |
| 4 long i | 1 | 3 | 2 | par `site`, `clime` are real words; game fit `pry` (prize also fits) and `smile` (child also fits); i_e and eigh never taught; "igh before t" is not true |
| 5 long o | 1 | 3 | 3 | par `lode`, `soul` are real words; o_e pile never taught; two bracket notes |
| 6 prefixes | 5 | 3 | 2 | "under" (sub) pile never taught; "prefix" and "vowel" never taught |
| 7 ch/tch | 1 | 3 | 4 | game fit `touch`: "Don't snatch the hot pot!" also fits; skill says tch is "two letters" |
| 8 3-sound starts | 1 | 2 | 2 | par `shed` is a real word; spr/spl pile never taught; "blend" never taught; shr/thr are not three sounds |
| 9 ar/or | 1 | 4 | 5 | game fit `torch`: "He held a dart" also fits |
| 10 endings | 4 | 3 | 3 | the Watch me steps teach the spelling, never the pile (thing / describes / tells how); "suffix", "base word" never taught |
| 11 er/ir/ur | 1 | 3 | 5 | par `tern` is a real word; Watch me teaches "/h/" in herb, but the sentence says "an herb" (silent h); hint about w + or fits no word |
| 12 silent letters | 1 | 4 | 4 | par `not`, `rite`, `lam` (and `nock`) are real words; bt and sw never shown |
| 13 soft c/g | 5 | 3 | 5 | bracket note brings in cabbage/village; "e comes next, so write c" is not true (set, sell); game rule "Else, ge." |
| 14 more than one | 5 | 3 | 5 | "plural" never taught (skill, sort, game name) |

## Findings (file:line, exact fix)

### Correct (keys)
1. **ws2.js:42-43** `rale` is a dictionary word. Text `I held the rale` -> `I held the rayl`; fix `['rale', 'rail']` -> `['rayl', 'rail']`.
2. **ws4.js:42-43** `clime` and `site` are real words. `clime a big hill` -> `climm a big hill`, `What a site!` -> `What a sigt!`; fix `['clime','climb']` -> `['climm','climb']`, `['site','sight']` -> `['sigt','sight']`.
3. **ws5.js:42-43** `lode` and `soul` are real words. `lode the van` -> `lowd the van`, `The soul of my boot` -> `The sowl of my boot`; fix `['lode','load']` -> `['lowd','load']`, `['soul','sole']` -> `['sowl','sole']`.
4. **ws8.js:42-43** `shed` is a real word. `I tore a shed of paper` -> `I tore a sred of paper`; fix `['shed','shred']` -> `['sred','shred']`.
5. **ws11.js:43-44** `tern` is a real word (a sea bird). `took a tern` -> `took a tirn`; fix `['tern','turn']` -> `['tirn','turn']`.
6. **ws12.js:45-46** `not`, `rite`, `lam` are real words (`nock` too, rare). Replace text and fix list with:
   text `'We heard a nok at the barn door. Zeidy said a baby goat was born. We had to neel in the hay. I cut the rope with a nife. Then I hurt my rist and my thums. I took the rong path home.'`
   fix `[['nok','knock'], ['neel','kneel'], ['nife','knife'], ['rist','wrist'], ['thums','thumbs'], ['rong','wrong']]`.
7. **Game G4U4 fit `pry`** ("Use a stick to _ the lid open.": pry / pride / **prize**): "prize it open" is a real meaning. Swap the gate `prize` -> `bright` (or in `mk-ws.js` BLOCK: `'G4U4:fit:pry': 'prize also fits (prize the lid open)'`).
8. **Game G4U4 fit `smile`** ("A _ makes a friend happy.": smile / **child** / wild): "A child makes a friend happy" fits. Swap `child` -> `bright`.
9. **Game G4U7 fit `touch`** ("Don't _ the hot pot!": touch / **snatch** / stretch): snatch fits too. Swap `snatch` -> `chair` (BLOCK `'G4U7:fit:touch': 'snatch also fits'`).
10. **Game G4U9 fit `torch`** ("He held a _ in the dark cave.": torch / **dart** / argue): a dart can be held. Swap `dart` -> `stormy` (BLOCK `'G4U9:fit:torch': 'dart also fits'`).
11. Soft (not scored 1): G4U2 fit `slate` has gate `clay` (clay roofs exist): swap `clay` -> `they`. G4U10 fit `hardly` gate `gladly` ("I could gladly see") is odd but possible: swap `gladly` -> `goodness`.

### Words
12. **Side notes in brackets** (they bring in other spellings; the game's `example` copies them):
    - ws2.js:34 end -> `'The ay is often at the end of a word: clay.'`
    - ws3.js:35 end -> `'The ey at the end can say long e: valley, honey.'`
    - ws4.js:34 end -> `'The y at the end can say long i: reply, shy, pry.'`
    - ws5.js:33 end -> `'The oa is often in the middle: groan, load, coach.'`; ws5.js:34 end -> `'The ow is often at the end: flow, mows.'`
    - ws7.js:33 end -> `'Short vowel, then tch: kitchen.'`
    - ws13.js:35 end -> `'Short vowel, then dge: wedge.'`
    - ws8.js:18 CLUE sprang `'jumped (already happened)'` -> `'jumped up fast'`.
13. **"vowels" / untaught rule words in notes:** ws3.js:34 note 3 `'/ch/. After two vowels, ch, not tch. Write <b>ch</b>.'` -> `'/ch/. After ea, write just <b>ch</b>.'`; ws7.js:34 note 3 `'/ch/ after two vowels. Write just <b>ch</b>.'` -> `'/ch/ after ea. Write just <b>ch</b>.'`; ws6.js:35 note 4 -> `'/k/ after short o, at the end: <b>ck</b>.'`; ws6.js:36 note 4 -> `'/l/ after short i, at the end: <b>ll</b>.'`.
14. **ws4.js:33 end** "It is igh before t" is not true (kite, bite, white). -> `'Long i, then t: often igh. Bright, flight, sight.'`; ws4.js:46 pay `'It is igh before t!'` -> `'Long i before t: often igh!'`.
15. **ws2.js:11 tap `'eigh, ey or a'`**: every long a word has an a, so "Tap every word with eigh, ey or a" has no clear answer. -> tap `'eigh, ey, or a with no partner'`, or move `major` out of the sort.
16. **ws5.js:11 bin `'o, then two more letters'`** -> `'o alone'` (same as its tap).
17. **ws6 "prefix"** (skill, notes, tapSay, sortSay, game tapSay) is never taught. ws6.js:35 note 1 -> `'A part at the front is a prefix. Here: <b>un</b>. It means undo.'`; ws6.js:11 tapSay -> `'Tap words whose prefix means not or undo.'`; ws6.js:25 sortHint (and game rule) -> `'Un means not or undo. In means not. Re means again. Sub means under.'` (un in unlock means undo, not "not").
18. **ws7.js:7 skill** (and game name) says tch is "two letters". -> `'I can spell th, wh, ng, ch and tch.'`
19. **ws8 "blend"** (skill line 7, done line 47, sortSay line 23, hookb pay line 31, game name) is never taught, and shr / thr are two sounds, not three (sh and th are one sound each). Skill/done -> `'I can spell words that start with scr, str, spr, spl, shr and thr.'`; sortSay -> `'Sort by the first letters.'`; pay -> `'Str: three sounds!'`; ws8.js:26 title (the Today line) -> `'Three letters together at the start.'`.
20. **ws10 "suffix", "base word"** never taught (no PLAIN-WORDS-TAUGHT comment). ws10.js:36 note 1 -> `'First the word: <b>help</b>.'`, note 2 -> `'Then the ending: <b>ful</b>. Only one l!'`; same pattern on lines 37-38; game tapSay -> `'Words that name a thing.'` / `'Words that describe.'` / `'Words that tell how.'`.
21. **ws11.js:35 herb**: the voice (US) says "erb", and the sentence says "an herb", so the note "/h/. Write h." is not true for him. Teach `fern` instead: `{ label: 'er', title: 'Watch me spell <em>fern</em>.', parts: ['f', 'er', 'n'], notes: ['/f/. Write <b>f</b>.', '/er/. In fern it is <b>er</b>.', '/n/. Write <b>n</b>.'], end: 'Fern: f, er, n.', we: { w: 'perch', hint: 'er, like fern.' } }` (game example follows: `'Fern: f, er, n.'`).
22. **ws11.js:24 sortHint** "After w, or says /er/" fits no word in the piles. -> `'Tap 🔊. Picture the word: er, ir or ur?'`
23. **ws13.js:34 note 1** "But e comes next, so write c" is not true (set, sell). -> `'/s/. Here it is <b>c</b>: c before e says /s/.'`; game rule `'... Else, ge.'` -> `'... After a long vowel, use ge.'`.
24. **ws14 "plural"** (skill line 7, sortSay line 25, hookb say, done line 49, game name) never taught. Skill -> `'I can spell words for more than one: s, es, ies.'`; sortSay -> `'Sort by how you make more than one.'`; hookb say -> `'Which word is spelled right?'`.
25. ws13.js:29 hook pair still shows `ws-w-badge.webp` (a police star) that the unit turned off on line 6 for its prize-pin meaning. Use no picture there (long shape only).

### Order (each pile needs a Watch me in the short shape)
26. **ws2.js:32-36**: a_e has no step, and ey and "a alone" (they, obey, major) only appear in a bracket. Add `{ label: 'a_e', title: 'Now <em>gate</em>.', parts: ['g', 'a', 't', 'e'], notes: ['/g/. Write <b>g</b>.', 'Long a. Write <b>a</b>.', '/t/. Write <b>t</b>.', 'Add a silent <b>e</b>. It makes a say its name.'], end: 'a, then t, then silent e: gate.', we: { w: 'slate', hint: 'a, then silent e at the end.' } }`; and change the eigh step's end to `'eigh says long a: eight, weigh. So does ey: they, obey.'`
27. **ws3.js:32-36**: e_e has no step. Add `{ label: 'e_e', title: 'Now <em>these</em>.', parts: ['th', 'e', 's', 'e'], notes: ['/th/. Write <b>th</b>.', 'Long e. Write <b>e</b>.', '/z/. Here it is <b>s</b>.', 'Add a silent <b>e</b>. It makes e say its name.'], end: 'e, then s, then silent e: these.', we: { w: 'scene', hint: 'e, then n, then silent e.' } }`.
28. **ws4.js:32-36**: i_e and eigh have no step, and the climb step never says that i alone says long i. Change the climb end to `'Just i says long i here: climb, child, wild.'`; add `{ label: 'i_e', title: 'Now <em>smile</em>.', parts: ['s', 'm', 'i', 'l', 'e'], notes: ['/s/. Write <b>s</b>.', '/m/. Write <b>m</b>.', 'Long i. Write <b>i</b>.', '/l/. Write <b>l</b>.', 'Add a silent <b>e</b>. It makes i say its name.'], end: 'i, then l, then silent e: smile.', we: { w: 'prize', hint: 'i, then z, then silent e.' } }`; and say height in the igh step's end: `'... Height is eight with h.'`
29. **ws5.js:32-36**: o_e has no step. Add `{ label: 'o_e', title: 'Now <em>mole</em>.', parts: ['m', 'o', 'l', 'e'], notes: ['/m/. Write <b>m</b>.', 'Long o. Write <b>o</b>.', '/l/. Write <b>l</b>.', 'Add a silent <b>e</b>. It makes o say its name.'], end: 'o, then l, then silent e: mole.', we: { w: 'sole', hint: 'o, then l, then silent e.' } }`.
30. **ws6.js:37**: the in- step is a second step for the "not" pile; the "under" pile has none. Replace it with `{ label: 'sub-', title: 'Now <em>subway</em>.', parts: ['sub', 'w', 'ay'], notes: ['The prefix: <b>sub</b>. It means under.', '/w/. Write <b>w</b>.', 'Long a at the end. Write <b>ay</b>.'], end: 'sub + way: a train under the ground. Subway.', we: { w: 'submarine', hint: 'sub + marine: under the sea.' } }` (move "in means not, keep both r's" into the un- step's end or keep the who on incorrect).
31. **ws8.js:35**: two steps teach the shr/thr pile; spr/spl has none. Replace the shriek step with `{ label: 'spl', title: 'Now <em>splash</em>.', parts: ['s', 'p', 'l', 'a', 'sh'], notes: ['/s/. Write <b>s</b>.', '/p/. Write <b>p</b>.', '/l/. Write <b>l</b>. Three sounds: spl!', 'Short a. Write <b>a</b>.', '/sh/. Write <b>sh</b>.'], end: 'It is spl at the start: splash.', we: { w: 'split', hint: 'spl at the start.' } }`.
32. **ws10.js:36-38**: the piles are "a thing / describes / tells how", but no step says which ending makes which. Ends -> ful: `'help + ful: helpful. A helpful boy. One l.'`; ness: `'ill + ness: illness. Ness names a thing: the illness.'`; ly: `'care + ful + ly: carefully. Ly tells how: he did it carefully.'`
33. **ws12.js:38**: bt and sw (doubtful, answer) are never shown. End -> `'th · u · mb · s: thumbs. The b in doubt and the w in answer are silent too.'`

Teach `we` words all sit in the same pile as their step (checked for all 39 steps); who / oops keys are right in every unit.
