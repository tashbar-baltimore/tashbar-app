# G2-READ.PHON: Grade 2 phonics and spelling patterns (READ.PHON.L03.01-.18), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... deeply special education." "Rich activities, varieties ... no repetition, no routine. Not so much judging. Boys learning and producing: building, explaining, solving."
**The one-line check for this unit:** a Grade 2 boy HEARS the sounds, BUILDS the word part by part, READS it back in a tiny real sentence, and SPELLS it when he hears it; every lesson feels different.
**What a reader with this skill actually does:** sees a long or tricky word, finds its parts and its pattern (open or closed part, bossy r, soft c, a quiet letter, an ending), says each part, blends them, checks "is that a real word?", and spells it back from the sound. So the activities are: build the word from its parts (`parts`), spell a heard sentence (`dictation`), sort words into a chart he builds (`organizer`), fill a word table (`storymap`), trace the letter team while saying its sound (`trace`), write a short line with the pattern (`write`). Judging is rare.

## Read this first
- **Owner:** https://claude.ai/code/session_01TScHB5hGhNCB6qWemH2cT5 (lock `claude/claim-G2-READ.PHON`). Work branch `claude/work-G2-READ.PHON-<n>`.
- **The boy's order is not the id order.** The ladder (src/Placement.js + src/CoreDataF.js) teaches **.02 → .04 → .01 → .05 → .06 → .07 → .08 → ... → .17 → .18 → .03** (Fluency and vowel-team lessons from other rows sit between). The gate checks the 18 in **id order**. So every "different from the lesson before" rule is checked on the id chain .01-.02-...-.18 **and** on the extra boy's-order edges **.02-.04, .04-.01, .01-.05, .18-.03**.
- **Where the lessons live:** .01 `src/OneBiteDataRead.html`; .02, .03 `src/OneBiteDataRead2.html` (both on `tests/quality-baseline.json`: take them off when they pass); .04-.11 and .13-.17 `src/CoreDataF1.html` (BITE; 140 KB, the limit is 150 KB: R2 lessons drop the unused old `watch`, `ways`, `oops`, `do`, `your`, `ready`); .12 `src/CoreDataF3.html`; .18 `src/CoreDataFH4.html`. Written with `tools/lesson-redesign/apply.js`.
- **Check questions** (dumped from `buildMission`, 6 times each: every boy gets the same 3; no `GEN`): listed per lesson below. .01-.03 come from the READ bank in packs; .04-.18 from `LESSONS[id].check` in their CoreData file.
- **Kit:** today's kinds only. Real making in this unit: `parts` (roles `part` for syllables; prefix/root/suffix for endings and prefixes), `dictation`, `organizer` (compare, web, chain, page), `storymap` (a word table), `trace` (1-3 letters: ph, tch, kn ...), `write`, `timeline` (the steps of a strategy). `tiles` at most once a lesson (it is the check's own form in .02 and .03), `order` in at most 5 of 18 lessons, no `hop`.

## The unit skeleton (fixed before the details, so no routine forms)

| id (boy's #) | Lesson | Style | Hook kind (buttons?) | Setting | 1st Try it | Real making (2+) | Judging | Move / chant |
|---|---|---|---|---|---|---|---|---|
| .02 (1) | Bossy R | story | story (yes) | a class trip to a farm | dictation | dictation, organizer web | no | move: flex an arm like a boss for r |
| .04 (2) | Open Door, Closed Door | discover | notice (no) | the bus to yeshiva (stop signs, the door) | organizer compare | organizer, parts | no | move: open hand, closed fist |
| .01 (3) | Syllable Splitter | build | puzzle (no) | labels for the school supply room | parts | parts, storymap | no | move: clap each part, snip with two fingers |
| .05 (4) | Slide the Line | teachback | predict (yes) | Shabbos table: teaching a little brother | timeline | timeline, parts | Who's right (keeping "lee-mon") | move: chop, then slide your hand |
| .06 (5) | Silent E in Long Words | workshop | riddle (no) | Purim: labels for mishloach manos | write | write, parts | no | move: point back over one letter |
| .07 (6) | Table or Puddle? | levels | compare (yes) | Chanukah party | parts | parts, organizer compare | no | move: cover the le, read the front |
| .08 (7) | Catch the Bridge | mission | whatswrong (no) | Lag BaOmer outing over a bridge | dictation | dictation, trace (tch) | mistake (the sign "brige") | move: short vowel, short step |
| .09 (8) | City Cat | discover | oddone (yes) | shopping for Shabbos (cereal, rice, carrots) | organizer compare | organizer, dictation | no | chant: c before e, i, y says sss |
| .10 (9) | Giant Goat | story | fact (no) | the zoo trip | storymap | storymap, write | no | move: jump for j, gallop for g |
| .11 (10) | Knock, Write, Lamb | case | predict (yes) | a note at the door on Erev Shabbos | write | write, trace (kn or wr) | no | move: finger on lips for the quiet letter |
| .12 (11) | Phone and Photo | workshop | puzzle (no) | the siyum photo album | trace (ph) | trace, organizer page | no | move: fan your hand for fff |
| .13 (12) | Drop the E | build | whatswrong (yes) | baking challah on Friday | parts | parts, dictation | mistake ("makeing" on the recipe) | move: rub out the e with a finger |
| .14 (13) | Double It | teachback | notice (no) | the ball game at recess | organizer chain | organizer, storymap | Who's right (hoping or hopping) | chant: one vowel, one last letter: double it |
| .15 (14) | Y to I | levels | wouldyou (yes) | picking berries | dictation | dictation, parts | no | move: arms in a Y, then straight up like an i |
| .16 (15) | Helpful Endings | mission | story (no) | packing food boxes for families (chesed) | write | write, parts | no | move: full hands for -ful, empty hands for -less |
| .17 (16) | Prefix Peel | discover | riddle (yes) | fixing bikes in Zeidy's garage | parts | parts, organizer web | mistake (the fake prefix in "pretty") | move: peel a banana |
| .18 (17) | Spell It Back | workshop | challenge (no) | a thank-you letter to Zeidy | dictation | dictation, write, storymap | no | move: tap each sound down your arm |
| .03 (18) | Tricky Spellings | case | mystery (no) | Bubby's smudged recipe card | storymap | storymap, write, trace | mistake (fix the recipe card) | move: hand over mouth for a quiet letter, hiss for soft c |

**Variety checks on the skeleton (both orders):** no style twice in a row on the id chain or the four boy edges (styles: build 2, story 2, case 2, discover 3, teachback 2, workshop 3, levels 2, mission 2; immersive waits for scene3d). No hook kind twice in a row; no kind more than 2 of 18. Guess-button hooks never two in a row (yes on .02 .05 .07 .09 .11 .13 .15 .17; every boy edge has a "no" side). No first Try it kind twice in a row (both orders). Judging in 7 of 18 (Who's right 2, never neighbours; mistake activities 5, under half). Chant only in .09 and .14 (real rules worth singing, never neighbours); every other lesson a move that acts out the skill. No two neighbours share a setting.
**Words (A3):** at most 2 new words a lesson, taught with a picture the first time: open, closed (.04); bossy r (.02); slide the line (.05); quiet e (.06); soft c (.09); soft g (.10); quiet letter (.11); ending (.13); prefix, base word (.17); fake prefix (.17). Everyday words everywhere else: "part" (not "syllable"), "tap", "build", "how does it sound". No word-part codes.
**Wrapper words:** no "code", "secret", "detective", "expert"; "mission" never shown. Case lessons use "clue" and "case" at most twice.

## Kit needs
- none blocking. The `edit` kind (KIT-WISHLIST 8, being built) would fit .13-.15 and .18 (tap the wrong spelling in a real note and fix it); when it is DONE, .18 Try 3 may switch to it.
- Art: nothing to order. Every visual is drawn in code (tile models with lit letters, organizers, emoji scenes).

## The lessons in detail
Each batch: the builder's notes, then **the lesson as built** (rendered from the lesson data; the data wins).

## Unit variety after the plan review (counted from the data; boy's order .02 .04 .01 .05 .06 .07 .08 .09 .10 .11 .12 .13 .14 .15 .16 .17 .18 .03)
| Kind | Lessons | Count | Rule met |
|---|---|---|---|
| cloze | .02 .01 .08 .10 .12 .16 .03 | 7 | ≤7, never boy-adjacent (#1, 3, 7, 9, 11, 15, 18) (coordinator, second pass) |
| dictation | .02 .08 .13 .18 | 4 | only these four; none has a tiles screen |
| storymap | .01 .08 .14 .16 .03 | 5 | ≤5, never boy-adjacent; slot names never name the card |
| listen | .04 .01 .06 .07 .09 .11 .17 .03 | 8 | ≤8, longest boy-order run 2 |
| findall | .02 .04 .06 .08 .10 .13 .15 .03 | 8 | ≤8, longest run 2; .08 .13 .03 are the mistake screens; no say line starts "Tap every" |
| evidence | .05 .09 .11 .18 | 4 | reading a word in a short sentence (replaces cloze) |
| write | .06 .11 .14 .16 .03 | 5 | never boy-adjacent; no answer bank |
| parts | .04 .01 .06 .07 .09 .10 .12 .13 .15 .17 | 10 | never 3 boy-adjacent in a row |
| tiles (we-do builds) | .01 .05 .06 .07 .09 .10 .11 .12 .14 .15 .16 .17 .03 | 13 | at most 1 a lesson; none in a dictation lesson |
| sort / match | sort .13 .15 .17 .18 · match .04 .07 .16 | 7 | ≤1 sort or match a lesson |
| organizer | web .02 .05 .10 .12 .17 · compare .04 .07 .09 .15 · chain .14 | 10 | .04 compare and .05 web are no longer the same chart back to back |
| trace | .02 .08 .11 .12 .18 .03 | 6 | every trace how is different |
| timeline | .05 (slide steps) .13 (bake + ing) .18 (clap + ing) | 3 | |
| judging | Who's right .05 .14 · mistake (mis) .08 .13 .17 .03 | 6 lessons | ≤1 a lesson; mis in 4 of 18; Who's right never adjacent |

- **Hook looks:** scene .02 .05 .08 .11 .13 .16 (6, never boy-adjacent) · tile model .04 .07 .14 .18 · picture row (kpic) .01 .06 .09 .12 .17 .03 · emoji .10 .15. No hook picture answers its own riddle or puzzle (.06 shows a basket, not a cupcake; .12 shows a camera and a book, not ph tiles). No "Say X, then Y" formula anywhere.
- **Move / chant position (card n of N):** .02 4/4, .04 3/4, .01 4/4, .05 2/4, .06 2/4, .07 3/4, .08 4/4, .09 3/4 (the only chant), .10 2/4, .11 4/4, .12 2/3, .13 2/3, .14 2/3, .15 2/3, .16 2/4, .17 2/4, .18 4/4, .03 1/4: last in 5 lessons. Every move acts the skill out (pull the vowel to the r, open hand / fist, clap and snip, chop and slide, point back over a letter, cover the le, short step / long step, jump / gallop, finger on lips, fan for fff, rub out the e, clap twice for the double, y becomes i in the air, full / empty hands, peel the front, tap each sound on the arm, hiss for soft c / cover the mouth for quiet k). The chant (.09) has no question-and-answer rhythm and no "cycle".
- **First Try it kinds:** dictation, organizer, parts, timeline, write, parts, dictation, organizer, parts, write, trace, parts, organizer, parts, write, parts, dictation, storymap: different from both neighbours in the boy's order and in the id order. No two Try it orders alike (the gate checks it).
- **Rhythms:** at most one "Condition? Action." sentence per lesson across learn, how and done; no say line starts "Listen. Build" or "Tap every".
- **Settings (no two neighbours alike):** farm trip · moving day · supply room · Shabbos table · Purim baskets · Chanukah party · Lag BaOmer at the park · Shabbos shopping · zoo · a note at the door on Erev Shabbos · the siyum class book · Friday challah · recess · berry farm · chesed food boxes · fixing bikes on Zeidy's porch · a letter to Dod Eli in Yerushalayim · Bubby's smudged cooking card. Zeidy only in .10 and .17.
- **Names:** Mr. Toledano, Avi (.02 .12), Yosef Dahan, Chaim, Shmuel (.01 .14), Rabbi Gold, Shloimy, Avraham, Dovid, Rabbi Elbaz, Ari Mizrachi, Natan, Yoni, Dudi, Rabbi Pinto, Yehuda, Dani, Eliyahu Ohana, Moshe Abittan, Eli (.17 .18), Shimon, Gavi, Dov: about half Sefardi; no first name in more than 2 lessons.
- **Hard words taken out:** neighbor, garage, recipe, dough, stray, nephew, vegetables, cinnamon, cocoa, knelt, album, cycle, celery. No "root" on screen (.17 parts roles prefix / part / suffix; everything else "part").

## Batch 1: .02 .04 .01 .05 .06 (the boy's first five)

### .02 Bossy R (boy's #1) · `story` · a class trip to Mr. Toledano's farm
- **Checks:** build *horn* (h · or · n, 📯): learn 2 traces or; Try 2 has "horn 📯" on the or web · build *cart* (c · ar · t, 🛒): learn 1 car; Try 1 barn; Try 3 reads cart in a sentence · "Zev has a horn..." → 📯: Try 3 reads a sentence and picks the word that fits.
- **Method:** one story on every screen. I do (cat: take off t, put r after a: car), we do (trace or, find the er words), you do (spell Mr. Toledano's sentence, build the or web, read a sentence).
- **Retrieval:** Grade 1 short a (learn 1). **Making:** trace, dictation, organizer web. **Judging:** none. **Move** (4/4): pull the vowel close to the r.
- **New words:** *bossy* (r). **Read-aloud:** Toledano, horse, north, storm (decodable, read aloud).
- **Capped list:** no tiles (dictation lesson), no order, no hop, sort+match 0.

### .04 Open Door, Closed Door (boy's #2) · `discover` · moving day
- **Checks:** "la" in lady open (learn 2 rule; Try 1 "mu in music"; Try 2 pa) · "fun" closed (learn 1 hop, Try 1 met) · "pi" in pilot long i (learn 4 ti in tiger).
- **Method:** discover: he finds where o says its name, the rule gets its name (open door, closed door), big words, then alone.
- **Retrieval:** Grade 1 long and short vowels (learn 1 how). **Making:** organizer compare (door chart), parts (paper). Try 3 matches robot, zero, rabbit, tulip to pictures (reading open and closed first parts). **Judging:** none. **Move** (3/4): open hand, fist.
- **New words:** *open*, *closed*. **Read-aloud:** Yosef Dahan, Chaim (names), seforim (home word).
- **Capped list:** no tiles, no order, no hop, match 1; the chart takes the whole screen.

### .01 Syllable Splitter (boy's #3) · `build` · labels for the school supply room
- **Checks:** pencil → pen | cil (learn 1 basket; Try 2 window) · sudden → sud | den (learn 2 rabbit; Try 1 muffin; Try 2 mitten) · turtle → tur | tle (learn 3 candle; Try 2 title).
- **Method:** he builds every word from its parts; Try 2 he snips unsplit words in his head and shelves them by their middle letters.
- **Retrieval:** .04 closed (learn 1: bas is closed, so a is short). **Making:** parts, storymap (+ tiles). **Judging:** none. **Move** (4/4): clap each part, then snip.
- **New words:** none. **Read-aloud:** napkins, crayons, Rabbi Gold.
- **Capped list:** tiles 1, no order, no hop, sort+match 0.

### .05 Slide the Line (boy's #4) · `teachback` · the Shabbos table, teaching little Shloimy
- **Checks** (their wording is taught): "ca | mel" long → "Not a word: slide the line" (learn 3 seven; Try 2 the slide web) · "so | da" → "Real word: keep it" (Try 2: paper and tiger stay off the web) · comet → "Short: slide after" vs "Long: split before" (learn 1 *split before*, learn 3 *slide after*, Who's right, done).
- **Method:** I do (robot: split before, ro is open), move, we do (seven: slide after), Who's right (salad, a new word: lemon is only the hook), then he teaches Shloimy the steps on a timeline, builds the web of slide words and taps the sentence where Shloimy fixes robin.
- **Retrieval:** .04 open door (learn 1). **Making:** timeline, organizer web (+ tiles). **Judging:** one Who's right. **Move** (2/4): chop, then slide.
- **New words:** *split before*, *slide after*. **Read-aloud:** Shloimy, Avraham, radish, branch.
- **Capped list:** tiles 1, no order, no hop, sort+match 0.

### .06 Silent E in Long Words (boy's #5) · `workshop` · Purim baskets for Rabbi Elbaz
- **Checks:** trombone, o in bone long (learn 3 mistake; Try 3 sunrise, bedtime) · tadpole, a short (learn 4 cup is closed) · combine, which vowel says its name (learn 3 the same question on mistake; Try 2 in | vite).
- **Method:** workshop: he writes the 🥞 label (no word bank), builds invite for the card, finds the quiet-e words in Bubby's note. cupcake in hook pay and learn 4 only; pancake only in Try 1.
- **Retrieval:** .01 (split between two middle letters, learn 1). **Making:** write, parts (+ tiles). **Judging:** none. **Move** (2/4): point back over one letter.
- **New words:** *quiet e*. **Read-aloud:** mishloach manos (home word), sunrise, bedtime.
- **Capped list:** tiles 1, no order, no hop, sort+match 0; the write box takes the whole screen.

### Batch 1 as built

#### READ.PHON.L03.02 · `story` · today: Read words with bossy r
- **Hook** (story, buttons; scene 🚜 "The class bus stops at Mr. Toledano's farm."): "Class trip! Mr. Toledano opens his big red *barn*." Q: "Barn and bat both have an a. Do they sound alike?" [No, they sound different / Yes, they sound alike] Pay: "Different! In barn, the *r* changes the a to *ar*."
- **Learn 1:** "Cat has a short a. Take off the t. Put *r* after the a: car! The r is *bossy*." · tiles model c ar (lit: ar)
- **Learn 2:** "The cows eat *corn*. O and r make one sound." · trace: or. Say: "Trace *or* and say its sound." How: "Draw the o first, round and round. Then the r. Say or, like corn."
- **Learn 3:** "*Er*, *ir* and *ur* all sound the same, like her." · findall: bird, her, fur, barn, fork, hen → tap bird, her, fur. Say: "Find the three words that say *er*." How: "Look for e, i or u with r right after it. Say the word."
- **Learn 4:** "A *bossy r* pulls the vowel. Show the pull!" · MOVE: "Hold out a hand for the vowel. Pull it close as you say car, corn, bird!"
- **Try 1:** dictation: hears "The horse ate corn in the barn." (extra harse, burn). Prompt: "Mr. Toledano tells what the horse did.". Say: "Hear what the *horse* did. Build the sentence." How: "Say each word. Horse and corn have or. Barn has ar."
- **Try 2:** organizer web: center "or, like corn"; cards horn 📯 · fork · storm · north (extra barn, bird). Prompt: "Make the class chart of or words from the trip.". Say: "Put each *or* word around the middle." How: "Read each card. Do o and r make or, like corn? It goes on the web."
- **Try 3:** cloze: "Avi rode home in the farm ___." cart / card / cat → cart. Say: "Read the sentence. Which word fits?" How: "Read each word with its r. Which one can you ride in?"
- **Done:** "Bossy r gives *ar* in barn, *or* in corn, er in bird."

#### READ.PHON.L03.04 · `discover` · today: Read open and closed parts
- **Hook** (notice, no buttons; tiles model g o t (lit: t)): "Moving day! Yosef Dahan writes *GO* on a box. Chaim adds a *t*." Q: "Look at the new word. What happened to the o sound?" Pay: "The *t* closed the door! The o went short."
- **Learn 1:** "Some o sounds say their *name*. Some are short." · findall: no, not, so, sob, go, hop → tap no, so, go. Say: "Which words say *O*, like its name? Tap them." How: "Long and short vowels, from last year. Say each word. Do you hear the name, O?"
- **Learn 2:** "A vowel at the end leaves the door *open*. A consonant *closes* it." · tiles model h i | h i t (lit: i, t)
- **Learn 3:** "Open door: *open hand*. Closed door: a fist." · MOVE: "Ima reads: me, met, hi, hit, so, sob. Open your hand or make a fist!"
- **Learn 4:** "Big words have doors too. *Ti* in tiger is open." · listen (hears "tiger") Ti | ger: long i, like its name / short i, like in it → long i, like its name. Prompt: "Ti | ger". Say: "Ti ends with i. How does the *i* sound?" How: "The part ends with a vowel. The door is open, so the vowel says its name."
- **Try 1:** organizer compare: cols Open door: says its name | Closed door: short; rows A small word | The first part of a big word; cards me · met · mu in music · bas in basket. Prompt: "Make the door chart for the new house.". Say: "Build the door chart. Where does each card go?" How: "Look at the last letter of each card. Is it a vowel or a consonant?"
- **Try 2:** parts: pa + per (extra pap) = what you write on. Prompt: "Yosef needs something to wrap the cups in.". Say: "Build the word in two parts." How: "The first part ends with a vowel. The door stays open: a says its name."
- **Try 3:** match: robot=🤖, zero=0️⃣, rabbit=🐇, tulip=🌷. Prompt: "Label the pictures on the moving boxes.". Say: "Read each word. Match it to its *picture*." How: "Read the first part. Ending with a vowel, it says its name. Ending with a consonant, it is short."
- **Done:** "The last letter of a part shows you: *open* or *closed*."

#### READ.PHON.L03.01 · `build` · today: Snip long words into parts
- **Hook** (puzzle, no buttons; kpic {"type":"kpic","p":["🧻","🖍️","📎"]}): "The new supply bin says *NAPKINS*. Shmuel gets stuck." Q: "Where would you snip this long word?" Pay: "Between *p* and *k*: nap | kins. Two short parts!"
- **Learn 1:** "Find the two *vowels*. Snip *between* the middle letters. Bas is closed, so the a is short." · tiles model b a s k e t (lit: s, k)
- **Learn 2:** "Two *same* letters in the middle get snipped apart." · tiles (hears "rabbit"): rab · bit (extra ra, bbit). Say: "Hear the animal word. Build it in two parts." How: "Rabbit has b and b in the middle. Each part gets one b."
- **Learn 3:** "Le at the end takes the *letter* before it." · listen (hears "candle") candle: can | dle / cand | le → can | dle. Prompt: "candle". Say: "Find *le* at the end. Which snip is right?" How: "Le takes the letter just before it. Snip in front of that letter."
- **Learn 4:** "Every part has a *vowel*. Clap each part!" · MOVE: "Clap each part: nap-kin, bas-ket, rab-bit. Then snip with two fingers!"
- **Try 1:** parts: muf + fin (extra mu, ffin) = a small cake for snack. Prompt: "Rabbi Gold labels the snack bin.". Say: "Build the snack word, part by part." How: "Find the vowels u and i. Two same letters sit between them."
- **Try 2:** storymap: Two same letters in the middle ← mitten; Two different letters in the middle ← window; Ends in le ← title (extra robot). Prompt: "Three shelves in the supply room. Each holds one kind of word.". Say: "Snip each word in your head. Then shelve it." How: "Look at the letters between the vowels. Same, or different? Or an le end?"
- **Try 3:** cloze: "Put the crayons back in the ___." basket / rabbit / muffin → basket. Say: "Read each long word in parts. Which one fits?" How: "Snip each word and read it. Where do crayons go?"
- **Done:** "You *snip* long words into parts, then read each part."

#### READ.PHON.L03.05 · `teachback` · today: Split before, then slide after
- **Hook** (predict, buttons; scene 🍋 "Little Shloimy reads a word at the Shabbos table."): "Shloimy reads *lemon* as "lee-mon". Everyone smiles." Q: "How can Shloimy fix it?" [Snip it in another place / Say it louder / Skip the word] Pay: "Snip it in another place! Move the line over one letter."
- **Learn 1:** "With one letter in the middle, *split before* it. Ro is open, so o is long: robot!" · tiles model ro bot (lit: ro)
- **Learn 2:** "Chop, then *slide*. Try it with your hand!" · MOVE: "Chop your hand before the middle letter. Not a real word yet? Slide your hand over one!"
- **Learn 3:** "See-ven is not a word. So *slide after* the v: sev | en." · tiles (hears "seven"): sev · en (extra se, ven). Say: "Hear the number. Build it with the line slid over." How: "Se | ven reads see-ven. That is not a word. Move the line one letter later."
- **Learn 4:** Who's right: "Shloimy reads *salad* at lunch. Who is right?" Shloimy: sa | lad vs Avraham: sal | ad → Avraham. Why: "Say-lad is not a word. *Slide after* the l: sal | ad."
- **Try 1:** timeline: Start "Shloimy sees a long word: cabin" · First → Next → Then → Last · End "He reads it: cabin!"; events Find the one consonant in the middle: b → First; Split before it: ca | bin → Next; Read it long: kay-bin. That is not a word → Then; Slide after the b: cab | in → Last. Say: "Teach Shloimy the steps. Put each step in its place." How: "Start at the top: what do you look for first? End with the slide."
- **Try 2:** organizer web: center "Slide the line: short first part"; cards rob | in · vis | it · rad | ish (extra pa | per, ti | ger). Prompt: "Shloimy's chart of slide words.". Say: "Which words needed a *slide*? Build the web." How: "Read the first part long. Not a word? It belongs on the web."
- **Try 3:** evidence: {"type":"evidence","q":"Which sentence shows Shloimy fixing his reading?","p":["Shloimy read a long word.","He split it: ro | bin.","Row-bin is not a word!","So he slid the line: rob | in."],"a":3,"look":"the fix","say":"Read the story. Tap the sentence with the *fix*.","how":"The fix is the step that moves the line. Find the word slid."}. Prompt: "Which sentence shows Shloimy fixing his reading?". Say: "Read the story. Tap the sentence with the *fix*." How: "The fix is the step that moves the line. Find the word slid."
- **Done:** "First *split before* and read it long. No word? *Slide after*."

#### READ.PHON.L03.06 · `workshop` · today: Read long words with a quiet e
- **Hook** (riddle, no buttons; kpic {"type":"kpic","p":["🧺","🎭"]}): "I am two small words in one. My first part holds a drink." Q: "Dovid bakes me for Purim. What am I?" Pay: "A *cupcake*! Cup is short. Cake has a *quiet e*."
- **Learn 1:** "Split between two middle letters, like rab | bit. Shine has a *quiet e*." · tiles model sun shine (lit: shine)
- **Learn 2:** "The *quiet e* reaches back over one letter. Show it!" · MOVE: "Point back over one letter, the way the quiet e does: shine, cake, rope!"
- **Learn 3:** "The quiet e makes its vowel say its *name*." · listen (hears "mistake") mis | take: a / i → a. Prompt: "mis | take". Say: "Read the word. Which vowel says its name?" How: "Find the part with a quiet e at the end. Its vowel says its name."
- **Learn 4:** "Build the treat for Rabbi Elbaz's *basket*." · tiles (hears "cupcake"): cup · cake (extra cak, cupe). Say: "Hear the treat. Build it from two parts." How: "The first part is closed: short u. The second part ends with a quiet e."
- **Try 1:** write (label): keys [{"w":["pancake","pancakes"],"tip":"Name the 🥞: pan and cake."}]; model "Pancakes for Rabbi Elbaz". Prompt: "Write the label for the 🥞 in the basket. It is two small words in one.". Say: "Write the *label* for Dovid's basket." How: "Say the word in two parts. Spell the first part, then the part with a quiet e."
- **Try 2:** parts: in + vite (extra vit) = ask someone to come. Prompt: "Dovid writes a Purim card to his cousin.". Say: "Build the word that asks him to come." How: "The first part is closed: short i. The second part has a quiet e: long i."
- **Try 3:** findall: inside, basket, sunrise, napkin, bedtime, muffin → tap inside, sunrise, bedtime. Prompt: "Bubby's Purim note has six long words.". Say: "Which words have a *quiet e* part? Find all three." How: "Split the word in two. Does one part end with a quiet e?"
- **Done:** "In long words, the part with a *quiet e* is long."

## Batch 2: .07 .08 .09 .10 .11 (all in src/CoreDataF1.html)

### .07 Table or Puddle? (boy's #6) · `levels` · Chanukah party
- **Checks:** bugle, first part open (learn 1 le takes the consonant; Try 2 open column) · jungle, u short (learn 4 puddle; Try 2 closed column) · giggle, first i short (Try 1 sizzle; Try 2 little).
- **Method:** I do (can | dle), we do (build maple; hear puddle), you do in three levels: build sizzle, the open/closed chart, match le words to pictures. "table" only in the hook and one chart card.
- **Retrieval:** .01 candle (learn 1), .04 open/closed (learn 4, Try 2). **Making:** parts, organizer compare (+ tiles). **Judging:** none. **Move** (3/4): cover the le, read the front.
- **New words:** none. **Read-aloud:** sizzle, latkes, maple. "Level" twice.
- **Capped list:** tiles 1, no order, no hop, match 1.

### .08 Catch the Bridge (boy's #7) · `mission` · Lag BaOmer at the park
- **Checks:** switch → tch (learn 1 trace tch; Try 1 pitch) · huge → ge (learn 2 long vowel takes no extra letter; Try 3 cage); huge is no longer printed anywhere · teach → ch (learn 2 coach; Try 3 beach).
- **Method:** the job: fix the trip signs. Bridge only in the hook (spelled BRIGE) and its pay; learn 3 fills smudge.
- **Retrieval:** .04 short = closed (learn 4 move). **Making:** trace, dictation, storymap. **Judging:** one (Try 2 findall mis: fech, juge, bage). **Move** (4/4): short step, long step.
- **New words:** none. **Read-aloud:** Lag BaOmer, Ari Mizrachi, ledge.
- **Capped list:** no tiles (dictation lesson), no order, no hop, sort+match 0.

### .09 City Cat (boy's #8) · `discover` · Shabbos shopping with Natan
- **Checks:** cereal, c says sss (learn 1 builds city; learn 2, chant; Try 1 cent, rice; Try 2 cents in a sentence) · cactus, first c kuh (learn 4 circus; Try 1 carrots, garlic) · fancy, c says sss (learn 2 cy; Try 3 spicy).
- **Method:** discover: he builds city, sees the letter after c (ce ci cy lit), sings the rule, checks a two-c word, then works alone. Soft c is taught as a READING rule only (no spelling rule).
- **Retrieval:** .01 snipping (cir | cus, spi | cy). **Making:** organizer compare, parts (+ tiles). Try 2 taps the sentence with a soft c. **Judging:** none. **Chant** (3/4, the unit's only one): "Ce, ci, cy: a soft sss, / like city, cell and ice. / Ca, co, cu: a hard kuh, / like cake and corn and cup."
- **New words:** *soft c*. **Read-aloud:** garlic, carrots, cents.
- **Capped list:** tiles 1, no order, no hop, sort+match 0.

### .10 Giant Goat (boy's #9) · `story` · the zoo with Zeidy
- **Checks:** ginger, first g juh (learn 3; Try 2 web) · gallon, g guh (learn 1: g then o says guh; done; Try 2 how) · orange, g juh (learn 4 ge at the end: cage).
- **Method:** one zoo story. I do (goat vs giraffe), move, we do (find the soft-g words: gem, gel, gym; build cage), you do (build gentle, the juh web, read giraffe in a sentence). No "try juh first" rule; "get" is gone.
- **Retrieval:** .09 soft c (learn 3 "like soft c"). **Making:** parts, organizer web (+ tiles). **Judging:** none. **Move** (2/4): jump for juh, gallop for guh.
- **New words:** *soft g*. **Read-aloud:** giraffe, giant, gentle.
- **Capped list:** tiles 1, no order, no hop, sort+match 0.

### .11 Knock, Write, Lamb (boy's #10) · `case` · a note at the door on Erev Shabbos
- **Checks:** knob, k quiet (learn 1 knife) · wreck, w quiet (learn 2 wrote; Try 1 write) · crumb, b quiet (learn 3 lamb; Try 2 trace mb).
- **Method:** the case: someone knocks and runs; each screen is a clue with a quiet letter; the boy names who left the note only in the last Try, by tapping the sentence that solves it (a small thumb print: little Dudi has small hands). The hook buttons say "a little boy", not his name; "clue" once.
- **Retrieval:** .06 quiet e (learn 2: wrote ends in a quiet e). **Making:** write, trace (+ tiles). **Judging:** none. **Move** (4/4): finger on the lips.
- **New words:** *quiet letter*. **Read-aloud:** Erev Shabbos, wrote, thumb.
- **Capped list:** tiles 1, no order, no hop, sort+match 0.

### Batch 2 as built

#### READ.PHON.L03.07 · `levels` · today: Read le words: long or short?
- **Hook** (compare, buttons; tiles model ta ble · pud dle (lit: ble, dle)): "Chanukah party! Wax drips down into a little *puddle*." Q: "Which word has a long first part?" [table / puddle] Pay: "*Table*! Ta is open: long a. Pud is closed: short u."
- **Learn 1:** "Le takes the *consonant* before it: can | dle." · tiles model can dle (lit: dle)
- **Learn 2:** "Le grabs one letter. The *front part* is what is left." · tiles (hears "maple"): ma · ple (extra pel, map). Say: "Hear the tree word. Build it in two parts." How: "The le takes the p. Build the front part with what is left."
- **Learn 3:** "Hide the *le* end. Read the front part." · MOVE: "Cover the le end with your hand. Read the front part out loud!"
- **Learn 4:** "A front part ending in a consonant is *closed*: short." · listen (hears "puddle") pud | dle: short u, like up / long u, like its name → short u, like up. Prompt: "pud | dle". Say: "How does the *u* sound in this word?" How: "Cover the le part. The front ends with d. Closed means short."
- **Try 1:** parts: siz + zle (extra si, sle) = the hiss of latkes in hot oil. Prompt: "Level 1: the latkes are frying. Build the sound they make.". Say: "Build the frying sound in two parts." How: "Le takes one letter before it. Look at what stays in front."
- **Try 2:** organizer compare: cols Open front part: long | Closed front part: short; rows a words | i words; cards table · apple · title · little. Prompt: "Level 2: put the party words in the chart.". Say: "Split each word. Is the front part *open* or closed?" How: "Cover the consonant and le. Does the front end with a vowel? Then it is open and long."
- **Try 3:** match: candle=🕯️, bottle=🍼, puzzle=🧩, bubble=🫧. Prompt: "Last step: the party table.". Say: "Read each *le* word. Match it to its picture." How: "Split each word before the consonant and le. Read the front, then the end."
- **Done:** "Le takes one *consonant*. Then the front part tells you: *open* is long, closed is short."

#### READ.PHON.L03.08 · `mission` · today: Spell tch and dge after short vowels
- **Hook** (whatswrong, no buttons; scene 🌉 "This way to the BRIGE"): "Lag BaOmer at the park! The sign says *BRIGE*." Q: "What is wrong with the sign?" Pay: "A *d* is missing! After a short i, the j sound is spelled *dge*."
- **Learn 1:** "Short a in catch. The ch sound gets a *t*: tch." · trace: tch. Say: "Trace *tch*. Say ch as you go." How: "Begin with the tall t and its cross. Then the c, then the h."
- **Learn 2:** "A long vowel needs just *ch*. Coach has no t." · tiles model c oa ch (lit: oa, ch)
- **Learn 3:** "After a short vowel, the j sound is spelled *dge*." · cloze: "Mud left a smu___ on Ari's shirt." dge / ge → dge. Say: "Is the u *short*? Pick the ending." How: "Say smu. The u is short, like up. Short vowels take the longer ending."
- **Learn 4:** "Short vowel, short *step*. Long vowel, long step!" · MOVE: "Say catch: take one quick step. Say coach: take one long, slow step. Short vowels are closed, like a closed door!"
- **Try 1:** dictation: hears "Abba will pitch the ball by the hedge." (extra pich, hej.). Prompt: "At the park, Abba gets the ball game ready.". Say: "Hear what Abba says. Build it word by word." How: "Pitch has a short i. Hedge has a short e. Both need the longer ending."
- **Try 2:** findall: fech, stage, juge, coach, bage, watch → tap fech, juge, bage **(mistake screen)**. Prompt: "Ari Mizrachi made signs for the trip. Some are spelled wrong.". Say: "Find the three *mistakes* on the signs." How: "Say each word. A short vowel before the end needs tch or dge."
- **Try 3:** storymap: Short a, then ch ← match; Long a, then j ← cage; Short e, then j ← ledge; Long e, then ch ← beach (extra mach). Prompt: "Pack the trip bag. Each word has its own pocket.". Say: "Read each word. Which *pocket* fits it?" How: "Say the vowel first. Is it short or long? Then listen for ch or j."
- **Done:** "After a short vowel: *tch* or *dge*. After a long vowel: just ch or ge."

#### READ.PHON.L03.09 · `discover` · today: Read soft c and hard c
- **Hook** (oddone, buttons; kpic {"type":"kpic","p":["🛒","🍰","🥕","🍚","🌽"]}): "Natan's Shabbos list: *cake, carrots, rice, corn*." Q: "Which c word sounds different?" [rice / cake / corn] Pay: "*Rice*! Its c says sss. Let's see why."
- **Learn 1:** "Look at the letter *after* the c." · tiles (hears "city"): c · i · t · y (extra s). Say: "Hear the *city* word. Build it." How: "Which letter says sss before an i? Look at the rule tiles."
- **Learn 2:** "E, i or y after c makes a *soft c*." · tiles model ce ci cy (lit: ce, ci, cy)
- **Learn 3:** "Sing the *soft c* rule." · CHANT: "Ce, ci, cy: a soft sss," / "like city, cell and ice." / "Ca, co, cu: a hard kuh," / "like cake and corn and cup."
- **Learn 4:** "A word can have *two* c's. Check each one." · listen (hears "circus") cir | cus: sss, then kuh / kuh, then sss / sss, then sss → sss, then kuh. Prompt: "cir | cus". Say: "Snip it in two. What does *each* c say?" How: "Look at the letter after each c. An i makes it soft. A u keeps it hard."
- **Try 1:** organizer compare: cols Soft c: sss | Hard c: kuh; rows c at the start | c near the end; cards cent · carrots · rice · garlic. Prompt: "Fill in Natan's shopping chart.". Say: "Read each card. Soft c or *hard c*?" How: "Look right after the c. E, i or y makes it soft. Anything else, or nothing, keeps it hard."
- **Try 2:** evidence: {"type":"evidence","q":"Tap the sentence with a soft c.","p":["Natan went to the store.","He bought a cake and some corn.","He paid ten cents."],"a":2,"look":"a soft c","say":"Read Natan's story. Where is the *soft c*?","how":"Look at the letter after each c. An e makes it sss."}. Prompt: "Tap the sentence with a soft c.". Say: "Read Natan's story. Where is the *soft c*?" How: "Look at the letter after each c. An e makes it sss."
- **Try 3:** parts: spi + cy (extra sy, ky) = hot in your mouth, like pepper. Prompt: "Abba likes his soup hot.". Say: "Build the hot-soup word in two parts." How: "The end says sss-ee. Pick the letter that says sss before a y."
- **Done:** "An e, i or y right after c makes it *sss*. Other letters keep it *kuh*."

#### READ.PHON.L03.10 · `story` · today: Read soft g and hard g
- **Hook** (fact, no buttons; emoji {"type":"emoji","e":"🦒","n":1}): "Did you know? A *giraffe* is the tallest animal in the world!" Q: "What sound does the g in giraffe make?" Pay: "*Juh*! The i after g makes it soft."
- **Learn 1:** "At the zoo, Yoni sees a *goat* and a giraffe. Goat has *guh*. Giraffe has juh." · scene 🐐 🦒 "g, then o: guh. g, then i: juh."
- **Learn 2:** "Jump for *juh*, gallop for *guh*!" · MOVE: "Zeidy reads: gate, gem, gum, giant. Hear juh? Jump up! Hear guh? Gallop in place!"
- **Learn 3:** "Like soft c, *soft g* comes before e or i." · findall: gem, gum, gel, gas, gym, goat → tap gem, gel, gym. Say: "Which words start with a *soft g*? Find three." How: "Look at the letter after the g. An e, i or y often makes it juh."
- **Learn 4:** "At the *end*, ge says juh too." · tiles (hears "cage"): c · a · ge (extra g, j). Say: "The lion lives in one. Build the word." How: "Say it slowly. Long a, then juh at the end. The e makes the g soft."
- **Try 1:** parts: gen + tle (extra jen, gle) = soft and kind. Prompt: "The zoo sign says: be soft and kind with the baby goats.". Say: "Build the sign word that means *soft and kind*." How: "It starts with juh, and an e comes next. Then le takes the t."
- **Try 2:** organizer web: center "g says juh, like jam"; cards germ · giant · page (extra gate, gum). Prompt: "Yoni makes a chart from the zoo map.". Say: "Put each *juh* word around the middle." How: "Look at the letter after the g. A, o or u keeps it guh."
- **Try 3:** cloze: "Yoni saw a ___ eat leaves from a tall tree." giraffe / gate / gum → giraffe. Say: "Read the sentence. Which word fits?" How: "Read each g word. Which one is an animal that eats leaves?"
- **Done:** "G before e, i or y can say *juh*. G before a, o or u says *guh*."

#### READ.PHON.L03.11 · `case` · today: Read words with quiet letters
- **Hook** (predict, buttons; scene 🚪 ✉️ "A note sits on the front step."): "Erev Shabbos. Someone *knocks*, then runs away!" Q: "Who left the note on the step?" [a friend from shul / a little boy / the mailman] Pay: "Every clue has a *quiet* letter. Read on!"
- **Learn 1:** "In *kn*, the k is quiet. Kn says nnn." · listen (hears "knife") knife: nnn, like nut / kuh, then nnn → nnn, like nut. Prompt: "knife". Say: "How does this word start?" How: "The k in kn makes no sound. Start with nnn."
- **Learn 2:** "The note says *wrote*. The w is quiet. The e is quiet too, like a quiet e!" · tiles model w r o t e (lit: w, e)
- **Learn 3:** "In *mb*, the b is quiet, like in comb." · tiles (hears "lamb"): l · a · mb (extra m, b). Say: "Hear the animal word. Build it with a *quiet* b." How: "Say l, a, mmm. The mmm sound at the end is spelled with a quiet b."
- **Learn 4:** "*Quiet* letters make no sound. Show it!" · MOVE: "Say knee, write, lamb. Put a finger on your lips for each quiet letter."
- **Try 1:** write: starter "I "; keys [["wrote","write"]]; model "I wrote this note for you.". Prompt: "Help the boy finish his note. Use the word with a quiet w.". Say: "Finish the note. Mind the *quiet* letter!" How: "The word starts with rrr. It is spelled with a quiet w first."
- **Try 2:** trace: mb. Prompt: "The note has a thumb print at the bottom.". Say: "Trace *mb*. Say only mmm." How: "Draw the m with its two humps. Add the tall b, but keep it silent."
- **Try 3:** evidence: {"type":"evidence","q":"Who left the note? Tap the sentence that tells you.","p":["The note has a thumb print.","The thumb print is very small.","Abba has big hands.","Little Dudi has small hands."],"a":3,"look":"who has a small hand","say":"Solve it! Which sentence names *who* left it?","how":"Read thumb: the b is quiet. A small print needs a small hand."}. Prompt: "Who left the note? Tap the sentence that tells you.". Say: "Solve it! Which sentence names *who* left it?" How: "Read thumb: the b is quiet. A small print needs a small hand."
- **Done:** "Little Dudi left it! In *kn*, *wr* and mb, one letter is *quiet*."

## Batch 3: .12 (src/CoreDataF3.html) .13 .14 .15 (src/CoreDataF1.html)

### .12 Phone and Photo (boy's #11) · `workshop` · the siyum class book
- **Checks:** photograph, ph says fff (learn 1; Try 1 trace) · telephone spelling (learn 3 photo vs foto: words spell fff with ph) · xylophone, which two letters (learn 1 p + h = fff; Try 2 web).
- **Method:** workshop: the class book: build phone, pick the book's spelling, trace ph, build the ph chart, build trophy.
- **Retrieval:** .11 (two letters work as one, like kn: learn 1). **Making:** trace, organizer web, parts (+ tiles). **Judging:** none. **Move** (2/3): fan your hand for fff.
- **New words:** none (ph is a letter pattern). **Read-aloud:** dolphin, elephant, alphabet, trophy (read aloud); "nephew", "album", "caption" are gone.
- **Capped list:** tiles 1, no order, no hop, sort+match 0.

### .13 Drop the E (boy's #12) · `build` · Friday challah with Tatty
- **Checks:** make + ing = making (learn 1 timeline: bake, drop the e, add ing; Try 1 rising) · hope + ed = hoped (Try 3 shaped) · shine + ing = shining (learn 3 sort: smile, wave; neither shine nor shining appears anywhere).
- **Method:** build each word: the spelling steps on a timeline (I do / we do), then drop the e and add the ending alone.
- **Retrieval:** .06 quiet e (learn 1: like cake). **Making:** timeline, parts, dictation. **Judging:** one (Try 2 findall mis). **Move** (2/3): rub out the e.
- **New words:** *ending*. **Read-aloud:** challah, braid, twist; "dough", "stray", "recipe" are gone.
- **Capped list:** no tiles (dictation lesson), no order, no hop, sort 1.

### .14 Double It (boy's #13) · `teachback` · recess
- **Checks:** run + ing = running (learn 1 grabbing; Try 2 hitting) · stop + ed = stopped (Try 1 chain hugged; Try 2 batted) · hope + ing = hoping (Who's right smiling; Try 2 skating).
- **Method:** teach-back: he builds grabbing, claps the double, judges smiling, builds the hug + ed chain with no box names, fills the scoreboard, writes the rule for getting in his own words.
- **Retrieval:** .13 drop the e (Who's right). **Making:** organizer chain, storymap, write (+ tiles). **Judging:** one Who's right. **Move** (2/3): clap twice for the two letters (no chant).
- **New words:** *double*. **Read-aloud:** scoreboard, partner.
- **Capped list:** tiles 1, no order, no hop, sort+match 0.

### .15 Y to I (boy's #14) · `levels` · Eliyahu Ohana's family at the berry farm
- **Checks:** bunny + es = bunnies (learn 1 cherries; Try 1 berries) · try + ed = tried (learn 3 finds cried, fried, plays among wrong spellings; Try 2 dried, fried) · carry + ing = carrying (Try 2 drying, frying; Try 3 fly + ing, hurry + ing).
- **Method:** the rule always says "after a consonant" (learn 1, done); play + ed keeps its y (Try 3). Levels: berries, Ima's jam chart, change or keep.
- **Retrieval:** .13 (like the quiet e, the y changes before an ending: Try 3 how). **Making:** parts, organizer compare (+ tiles). **Judging:** none. **Move** (2/3): write a y in the air, rub out its tail, dot it: an i.
- **New words:** none. **Read-aloud:** Eliyahu Ohana, cherries.
- **Capped list:** tiles 1, no order, no hop, sort 1.

### Batch 3 as built

#### READ.PHON.L03.12 · `workshop` · today: Read ph, which says fff
- **Hook** (puzzle, no buttons; kpic {"type":"kpic","p":["📷","📖"]}): "The class book of the siyum says *PHOTOS*." Q: "There is no f in it. What makes the fff sound?" Pay: "*P* and *h* side by side say *fff*."
- **Learn 1:** "Two letters, *p* and *h*, make one sound: *fff*. Like kn, two letters work as one." · tiles model p h = fff (lit: p, h) · tiles (hears "phone"): ph · o · n · e (extra f). Say: "Hear the word. Build it with the tiles." How: "It starts with fff. Here, two letters on one tile make that sound."
- **Learn 2:** "Fan your hand when you see *ph*." · MOVE: "Fan your hand by your mouth. Say fff for every ph you read!"
- **Learn 3:** "Some words spell fff with *ph*. Learn how they look." · cloze: "Avi took a ___ of the Sefer Torah." photo / foto → photo. Say: "Which spelling is in the class book?" How: "Think of the title: PHOTOS. It used two letters for fff."
- **Try 1:** trace: ph. Prompt: "Every word in the class book needs a ph.". Say: "Trace *ph*. Say fff as you go." How: "Go down the long stick of the p first. Then the tall h. Breathe out fff."
- **Try 2:** organizer web: center "ph, like phone"; cards dolphin · elephant · alphabet (extra fish, fan). Prompt: "Rabbi Pinto puts up a ph chart for the siyum.". Say: "Put each *ph* word around the middle." How: "Look for p and h side by side. Fish and fan spell fff with f."
- **Try 3:** parts: tro + phy (extra fy, trof) = a prize cup. Prompt: "The class won a prize cup for learning all year.". Say: "Build the *prize* word in two parts." How: "Tro is open: long o. The end says fee. Use the two letters for fff."
- **Done:** "You read *ph* as *fff*: two letters, one sound."

#### READ.PHON.L03.13 · `build` · today: Drop the e, then add -ing or -ed
- **Hook** (whatswrong, buttons; scene 📝 "Friday: bakeing challah with Tatty!"): "Yehuda wrote a note on Friday morning." Q: "What is wrong with *bakeing*?" [It has an extra e / It needs a k / Nothing is wrong] Pay: "Bake has a *quiet e*. It drops before -ing."
- **Learn 1:** "Bake has a *quiet e*, like cake. The e drops before an *ending*." · timeline: Start "Yehuda hears: baking" · First → Next → Then · End "He spells it right!"; events Say the main word: bake → First; The quiet e drops → Next; Add ing to the end → Then. Say: "Put Yehuda's *spelling* steps in order." How: "Find the main word first. Then fix its end. The ending goes last."
- **Learn 2:** "Rub out the *e* with your finger!" · MOVE: "Write bake in the air. Rub out the e with your finger. Then add ing!"
- **Learn 3:** "A word with no *quiet e* keeps all its letters." · sort: Drop the e | Just add the ending: shape→1, braid→2, wave→1, mix→2, smile→1, twist→2. Prompt: "Words from Tatty's challah card". Say: "Does it end in a *quiet e*? Sort the words." How: "Look at the last letter. An e at the end drops. Other words keep every letter."
- **Try 1:** parts: ris + ing (extra rise, ed) = getting bigger. Prompt: "The challah grows big in the pan.". Say: "Build rise + ing." How: "Rise ends in a quiet e. Which letter goes away before ing?"
- **Try 2:** findall: waveing, baked, smileing, sliced, rideing, tasting → tap waveing, smileing, rideing **(mistake screen)**. Prompt: "Yehuda wrote the Friday list. Some words kept an extra e.". Say: "Find the three *mistakes* on the list." How: "Did a quiet e stay in front of ing or ed? That is a mistake."
- **Try 3:** dictation: hears "Tatty and I shaped the challah." (extra shapped, shapeed). Prompt: "The challah is ready for its braid.". Say: "Hear what you and Tatty did. Build it." How: "Shape ends in a quiet e. It drops, then ed comes on. One p."
- **Done:** "A *quiet e* drops before -ing and -ed."

#### READ.PHON.L03.14 · `teachback` · today: Double the last letter, then add -ing
- **Hook** (notice, no buttons; tiles model t a p p i n g (lit: p, p)): "At recess, Shmuel is *tapping* the ball. Dani is *taping* it." Q: "Look at the two words. What do you notice?" Pay: "Tapping has *two p's*. They keep the a *short*."
- **Learn 1:** "Grab has a *short a* and one last letter. That letter gets *doubled*." · tiles (hears "grabbing"): gra · b · b · ing (extra e). Say: "Hear the word. Build grab + ing." How: "Keep the a short: give the b a partner. Then add ing."
- **Learn 2:** "Clap two times for the *two* letters!" · MOVE: "Say hop: one short hop. Say hopping: clap two times for the two p's!"
- **Learn 3:** Who's right: "Dani is happy. Add -ing to *smile*." Shmuel: smilling vs Dani: smiling → Dani. Why: "Smile has a *quiet e*. It drops. Nothing doubles."
- **Try 1:** organizer chain: cards Hug has a short u and one g at the end. · So the g gets a partner: gg. · Then ed goes on: hugged. (extra Hug ends in a quiet e.). Prompt: "Dani hugged his friend after the game. Tell how hug + ed is spelled.". Say: "Build the chain for *hug + ed*. Then tell Dani." How: "What do you see at the end of hug? What does that make you do?"
- **Try 2:** storymap: hit + ing ← hitting; kick + ed ← kicked; skate + ing ← skating; bat + ed ← batted (extra skatting, kickked). Prompt: "The recess scoreboard needs its words.". Say: "Fill the scoreboard. Which spelling fits each box?" How: "Look at the end of each word. One short-vowel letter doubles. Two letters, or a quiet e, do not."
- **Try 3:** write (answer): keys [{"w":["short"],"tip":"Tell about the vowel in get. Is it short?"},{"w":["double","doubled","two","twice","another","partner"],"tip":"Tell what you do to the last letter."}]; model "Get has a short vowel, so you double the last letter.". Prompt: "Tell Dani: why does get become getting?". Say: "Write the rule for *getting* in your words." How: "First tell what you see in get. Then what you do to the last letter."
- **Done:** "One last letter after a short vowel gets *doubled*. A quiet e drops instead."

#### READ.PHON.L03.15 · `levels` · today: Change y to i before -es or -ed
- **Hook** (wouldyou, buttons; emoji {"type":"emoji","e":"🍒","n":6}): "Eliyahu Ohana's family picks fruit at the *berry* farm." Q: "Would you pick one berry, or a whole basket?" [One berry / A whole basket] Pay: "Pick more than one, and you have *berries*. The y turned into an *i*."
- **Learn 1:** "After a *consonant*, y turns into *i* before -es." · tiles model ch e rr y (lit: rr, y) · tiles (hears "cherries"): ch · e · rr · i · es (extra y, s). Say: "Hear the fruit word. Build it." How: "Cherry ends in r, then y. The y changes before the ending."
- **Learn 2:** "Watch the *y* become an *i*!" · MOVE: "Write a big y in the air. Rub out its tail. Put a dot on top: now it is an i!"
- **Learn 3:** "Before -ed, the *y* turns into *i* too." · findall: cried, fried, plays, tryed, spyed, babys → tap cried, fried, plays. Say: "Which three words are spelled *right*?" How: "After a consonant, y turns to i before ed. After a vowel, as in play, it stays."
- **Try 1:** parts: berr + ies (extra berry, s) = more than one berry. Prompt: "Level 1: fill the basket.". Say: "Build the word for many of them." How: "Berry ends in r, then y. Change the y. Then add the ending."
- **Try 2:** organizer compare: cols Change y to i | Keep the y; rows dry | fry; cards dried · drying · fried · frying. Prompt: "Level 2: Ima's jam chart.". Say: "Fill the chart. Which word goes in each *box*?" How: "With ed, the y changes. With ing, it stays, so you do not get two i's."
- **Try 3:** sort: Change y to i | Keep the y: fly + es→1, fly + ing→2, hurry + ed→1, hurry + ing→2, play + ed→2, puppy + es→1. Prompt: "Last level: change it, or keep it?". Say: "Look at the ending and the letter before *y*." How: "Like the quiet e, the y can change before an ending. A vowel before y, as in play, keeps the y."
- **Done:** "*Y* after a consonant turns to *i* before -es and -ed. *-ing* keeps it."

## Batch 4: .16 .17 (src/CoreDataF1.html) .18 (src/CoreDataFH4.html) .03 (src/OneBiteDataRead2.html)

### .16 Helpful Endings (boy's #15) · `mission` · chesed food boxes with Moshe Abittan
- **Checks:** painless, -less adds "without" (learn 2 move, learn 3 useless) · softness, the ending adds "being" (learn 4 kindness) · proudly, -ly says "lee, like see" (learn 4: -ly says lee).
- **Method:** the job: pack and label the boxes. "Main word", not "base word" (that comes in .17). -ly's meaning ("in that way") is taught in learn 4.
- **Retrieval:** .15 y to i (Try 3 happiness). **Making:** write (any -ful word counts), storymap (+ tiles). **Judging:** none. **Move** (2/4): full hands, empty hands.
- **New words:** *ending*. **Read-aloud:** Abittan, chesed, fearless.
- **Capped list:** tiles 1, no order, no hop, match 1.

### .17 Prefix Peel (boy's #16) · `discover` · fixing bikes on Zeidy's porch
- **Checks:** unlocking, base word lock (Try 1 un + pack + ing) · pretty, a fake prefix (Try 2 sort, mis) · precut, pre means before (learn 3 prewash).
- **Method:** discover: peel the front, find the base word, then the meaning hints (re again, dis not, pre before). The parts slots read prefix / part / suffix: never "root".
- **Retrieval:** .13 / .16 endings (Try 1: the ending goes last). **Making:** parts, organizer web (+ tiles). **Judging:** one (Try 2 sort mis). **Move** (2/4): peel a banana.
- **New words:** *prefix*, *base word* (fake prefix is taught on Try 2 by its column). **Read-aloud:** prewash, reread; "garage" is gone.
- **Capped list:** tiles 1, no order, no hop, sort 1.

### .18 Spell It Back (boy's #17) · `workshop` · a thank-you letter to Dod Eli in Yerushalayim
- **Checks:** badge (learn 1 trace dge; Try 3 judge, ledge, nudge) · skipping (learn 2 taps the swimming sentence; Try 2 clapping steps) · bunnies (learn 3 pony to ponies).
- **Method:** workshop: he writes the letter one line and one word at a time: dictate the first line, order the spelling steps for clapping, sort the dge / ge words. No model sits above its own activity.
- **Retrieval:** all of .08, .14, .15 (the review). **Making:** trace, dictation, timeline. **Judging:** none. **Move** (4/4): tap each sound down the arm.
- **New words:** none. **Read-aloud:** Yerushalayim (home word), Dod, nudge.
- **Capped list:** no tiles (dictation lesson), no order, no hop, sort 1.

### .03 Tricky Spellings (boy's #18, the last) · `case` · Bubby's smudged cooking card
- **Checks:** build face from f, a, c, e (learn 2 mice: c before e says sss) · build knot from kn, o, t (learn 3 knit; Try 2 trace kn) · "What did Dad give Zev?" typed: ice (learn 4 reads a sentence and answers; Try 3 writes what Ima gave Dov).
- **Method:** the case: rain smudged Bubby's card; each screen restores a letter; the case file (Try 1) and Avi's copy (Try 2, find his three mistakes: nife, plase, rite among right words) fix the card. The hook pay does not give the answers.
- **Retrieval:** .09, .10, .11 (soft c and quiet letters). **Making:** storymap, trace, write (+ tiles). **Judging:** one (Try 2 findall mis). **Move** (1/4): hiss for soft c, cover your mouth for a quiet k (not .11's finger on the lips).
- **New words:** none ("recipe" and "knead" are gone). **Read-aloud:** Gavi, finger, slice.
- **Capped list:** tiles 1, no order, no hop, sort+match 0.

### Batch 4 as built

#### READ.PHON.L03.16 · `mission` · today: Read -ful, -less, -ly and -ness
- **Hook** (story, no buttons; scene 📦 "Sunday chesed: food boxes for Shabbos"): "Moshe Abittan and his Abba pack *food boxes* for families." Q: "Abba says, "Be careful with the eggs!" What does careful mean?" Pay: "*Full of* care! The ending -ful adds that."
- **Learn 1:** "An *ending* sits at the back of a word. -ful means *full of*." · tiles (hears "thankful"): thank · ful (extra less). Say: "Hear the word. Build it: the main word, then the ending." How: "The main word comes first. Then the ending that means full of."
- **Learn 2:** "Show the two endings with your *hands*!" · MOVE: "Hold out full hands: -ful, full of! Now show empty hands: -less, without!"
- **Learn 3:** "The ending -less means *without*." · cloze: "It does not work. It is ___." useless / useful → useless. Prompt: "A broken can opener sits in the box room.". Say: "Which word means *without* use?" How: "Look at the ending. -less means without. -ful means full of."
- **Learn 4:** "-ness means *being*: kindness. -ly says lee and means *in that way*: slowly." · tiles model kind ness · slow ly (lit: ness, ly)
- **Try 1:** write (note): keys [{"w":["peaceful","restful","joyful","wonderful","cheerful","thankful","careful","helpful","hopeful","playful","colorful","delightful","beautiful","grateful","graceful","fruitful","meaningful","powerful","successful","healthful","useful","fearful","truthful","skillful","tasteful","blissful","merciful","plentiful","bountiful","gleeful","mindful","faithful","respectful","thoughtful"],"tip":"Use a word with -ful, like peaceful."}]; model "Have a peaceful Shabbos.". Prompt: "Moshe writes a note for the box. Write a Shabbos wish.". Say: "Finish the note with a *-ful* word." How: "Pick a happy word. Add the ending -ful, with one l."
- **Try 2:** storymap: full of hope ← hopeful; without fear ← fearless; being dark ← darkness; in a quick way ← quickly (extra hopeless). Prompt: "Abba made labels for the shelves.". Say: "Put each word on the label that tells its *meaning*." How: "Cover the ending. Read the main word. Then think what the ending adds."
- **Try 3:** match: brightly=in a bright way, happiness=being happy, harmless=without harm, joyful=full of joy. Prompt: "Last box: the thank-you cards.". Say: "Match each word to what it *means*." How: "Look at the ending first. Happiness came from happy: the y changed to i."
- **Done:** "Endings add meaning: *-ful*, *-less*, -ly and -ness."

#### READ.PHON.L03.17 · `discover` · today: Peel off un, re, pre and dis
- **Hook** (riddle, buttons; kpic {"type":"kpic","p":["🚲","🔧","🍌"]}): "I sit at the start of a word. Peel me off!" Q: "Which part am I in "unpack"?" [un / pack] Pay: "*Un*! A part in front is a *prefix*. Peel it off."
- **Learn 1:** "A *prefix* sits in front. The main word is the *base word*." · tiles model re fill (lit: re) · tiles (hears "repaint"): re · paint (extra un). Say: "Zeidy will paint the bike again. Build the word." How: "Hear the front part first. Then the base word."
- **Learn 2:** "Peel the *front* like a banana skin!" · MOVE: "Hold a pretend banana. Peel the front! Peel the back! Read the middle!"
- **Learn 3:** "*Pre* is a hint for *before*." · listen (hears "Zeidy will prewash the bike. Then he will paint it. When does he wash it?") Zeidy will prewash the bike. Then he will paint it.: before he paints / after he paints → before he paints. Prompt: "Zeidy will prewash the bike. Then he will paint it.". Say: "Pre is a hint. When does he *wash* it?" How: "Peel off pre. Wash is left. Pre tells when: first."
- **Learn 4:** "*Dis* is a hint for *not*. *Re* is a hint for *again*." · scene 🛞 "Eli dislikes flat tires. Zeidy fills them again: refill!"
- **Try 1:** parts: un + pack + ing (extra re) = taking things out. Prompt: "Zeidy takes the tools out of the bag.". Say: "Build it: the *prefix*, the base word, then the ending." How: "The prefix goes first. The middle part is the base word. The ending goes last."
- **Try 2:** sort: Real prefix | Fake prefix: unfold→1, uncle→2, repaint→1, ready→2, dislike→1, dish→2 **(mistake screen)**. Prompt: "Eli thinks every un, re and dis is a prefix.". Say: "Is Eli right? Real prefix, or a *fake prefix*?" How: "Peel off the front. A real word left means a real prefix. No word left means a fake one."
- **Try 3:** organizer web: center "re: again"; cards retell · redo · reread (extra red, reach). Prompt: "Eli's chart of again words.". Say: "Which words mean *again*? Build the web." How: "Peel off re. If a real word is left, it means again."
- **Done:** "You *peel* off the prefix and read the *base word*."

#### READ.PHON.L03.18 · `workshop` · today: Hear a word and spell its pattern
- **Hook** (challenge, no buttons; tiles model dge tch ies pp (lit: dge, tch, ies, pp)): "Shimon writes a *thank-you letter* to Dod Eli in Yerushalayim." Q: "Can you help him spell the tricky words?" Pay: "You can! Hear it, think of the *pattern*, then spell."
- **Learn 1:** "After a short vowel, the j sound is spelled *dge*." · tiles model h e dge (lit: dge) · trace: dge. Say: "Trace *dge*. Say the j sound as you go." How: "Make the round d with its tall stick. The g hangs low. End with a small e."
- **Learn 2:** "One last letter after a short vowel gets *doubled*." · evidence: {"type":"evidence","q":"Tap the sentence with a doubled letter before ing.","p":["On Sunday, we went swimming.","Then we ate lunch.","Dod Eli's letter came."],"a":0,"look":"a double letter","say":"Which sentence has a *double* letter, then ing?","how":"Swim has a short i and one m. Look for the m and its partner."}. Prompt: "Tap the sentence with a doubled letter before ing.". Say: "Which sentence has a *double* letter, then ing?" How: "Swim has a short i and one m. Look for the m and its partner."
- **Learn 3:** "After a consonant, y changes to *i* before -es." · tiles model p o n y → p o n ies (lit: y, ies)
- **Learn 4:** "Spell with your *arm*!" · MOVE: "Say fudge slowly. Tap your arm for each sound: f, u, j!"
- **Try 1:** dictation: hears "Thank you for the fudge, Dod Eli." (extra fuge,, fuj,). Say: "Hear the *first line* of the letter. Build it." How: "Fudge has a short u, then the j sound. Capital first, period last."
- **Try 2:** timeline: Start "Shimon hears: clapping" · First → Next → Then · End "He writes it right!"; events Say the main word: clap → First; Short a, one last p: give the p a partner → Next; Add ing to the end → Then. Prompt: "Shimon spells the word for the line about recess.". Say: "Put Shimon's spelling steps in *order*." How: "Find the main word first. Then fix its end. The ending goes on last."
- **Try 3:** sort: dge: after a short vowel | ge: after a long vowel: judge→1, page→2, ledge→1, cage→2, nudge→1, stage→2. Prompt: "Shimon's word list for the letter". Say: "Say the *vowel* in each word. Then sort it." How: "Short vowels, like in up, take dge. Long vowels, like in cake, take ge."
- **Done:** "You *spell it back*: hear it, find the pattern, then *check*."

#### READ.PHON.L03.03 · `case` · today: Read soft c and quiet letters
- **Hook** (mystery, no buttons; kpic {"type":"kpic","p":["📜","🌧️"]}): "Rain smudged Bubby's *cooking card*: "Cut with a _nife. Pla_e it in a pan."" Q: "Which letters are missing? Look closely." Pay: "Quiet letters and *soft c* will fill the gaps."
- **Learn 1:** "Act out the *quiet* letters first!" · MOVE: "Hiss like a snake when c says sss. Cover your mouth for a quiet k!"
- **Learn 2:** "*C* before e, i or y says *sss*, like city." · tiles (hears "mice"): m · i · c · e (extra k, s). Say: "Hear the word. Build it with the tiles." How: "M, then long i, then the sss sound, spelled with c. A quiet e at the end."
- **Learn 3:** "In *kn*, the k is *quiet*. Kn says nnn." · listen (hears "knit"): knit / kit / nut → knit. Say: "Which word did Bubby say?" How: "Bubby's word starts with nnn. The k in kn makes no sound."
- **Learn 4:** "Read the whole *sentence*. Then answer." · cloze: "Ima gave him cold ___." juice / jug → juice. Prompt: "Gavi was hot after the game.". Say: "Read it. Which word makes *sense*?" How: "Read the sentence with each word. Can you drink it?"
- **Try 1:** storymap: the k is quiet ← knife; the w is quiet ← wrap; c says sss ← place (extra cake). Prompt: "Fill in the case file from Bubby's card.". Say: "Put each word in its *box*. Read each word." How: "Look at the start of each word, and at the letter after any c."
- **Try 2:** findall: wrap, nife, cut, plase, pan, rite → tap nife, plase, rite **(mistake screen)**. Prompt: "Avi copied Bubby's card. Some words are wrong.". Say: "Check Avi's copy. Find his three *mistakes*." How: "Look for the quiet letters and the soft c. Is one missing, or swapped for s?"
- **Try 3:** trace: kn. Say: "Trace *kn*. The k is quiet. Say nnn." How: "Draw the k with its two short lines. Then the n. Only the n makes a sound."
- **Try 4:** write: keys [{"w":["slice"],"tip":"Read the last sentence. What did she give him?"},{"w":["cake"],"tip":"A slice of what?"}]; model "Ima gave Dov a slice of cake.". Prompt: "What did Ima give Dov? Write it.". Say: "Read the story. Write what Ima gave *Dov*." How: "Find the word gave. Read what comes next. Slice has a soft c."
- **Done:** "Bubby's card is fixed! You read *soft c* and *quiet letters*."

## Fresh plan reviewer's verdict
One fresh reviewer (2026-11-29): no wrong answer keys; required fixes (printed answers, false rules taught, unfair write keys, hard words, unit routine U1-U10) all applied, then a second variety pass (cloze cut to 7, judging restored). Verdict per lesson: ready after required fixes (done). Plan review closed (A9: one review).
