# G2-LANG.GRAM: Grade 2 grammar (LANG.GRAM.L03.03-.06), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving. No repetition, no routine, not so much judging." "Simple, quick, super kid-friendly language."
**The one-line check for this unit:** a Grade 2 boy NAMES a whole group with one word, POINTS a sentence back to its doer with a -self word, BUILDS a "how" word from a "what kind" word, and SWAPS weak describing words for strong ones that fit; he writes or builds something on most screens, and every lesson feels different.

## Read this first
- **Lessons and files.** .03 and .04 live in `src/CoreDataG3.html`, .05 and .06 in `src/CoreDataG4.html` (`BITE[...]`, old shape: do/your). They are rebuilt in the Round 2 shape with the same `NL(id, {...})` helper the LANG.SENT unit uses (it drops do, your, ready).
- **The boy's order is the id order** (`src/CoreDataG.js`: .03 after L03.01, .05 after .04): .03 → .04 → .05 → .06. Every "different from the lesson before" rule is checked once.
- **Check questions** are the fixed `check` lists in `LESSONS[id]` (3 each, first option right). All 12 are below, with the `re` (retry) items; every one is taught. None is unfair (see the end).
- **Kit facts checked in the code (plan review):** organizer `compare` needs `rows` as a list of names; `parts` roles are only prefix / root / suffix / part; the hook and learn `m` pictures have no photo type (photos only inside `label`); `label` photos need x, y (and lx, ly) in %; an `m` tiles picture does not count for `capped`.
- **Kit gap:** .06 wants `edit` with a weak-word mode (today's edit calls every tapped word a mistake). Planned as WAITING-KIT; a sort stands in its place now; one KIT-WISHLIST line goes in the pull request.
- **Screen layout first (HoS 2026-11-29, #752):** nothing here is built until the new screen layout is live.

## The 12 check questions (and the `re` items)
| Lesson | Check questions (right answer first) | Retry items |
|---|---|---|
| .03 | "The choir ___ singing at the siyum." is / are / am · "Our family is eating supper." Which word is the collective noun? family / supper / eating · What does a collective noun name? a whole group as one thing / one person / an action | a ___ of cows: herd · Which is a group word? team · "The class ___ quiet." is |
| .04 | "Mendy and Shloimy looked at ___ in the mirror." themselves / himself / theirselves · "I made a card for Zeidy all by ___." myself / himself / ourselves · What does a reflexive pronoun do? points back to the doer / names a place / joins two sentences | "Naftali dried ___ with a towel." himself · Which is a real word? ourselves · "They packed ___ a lunch." themselves |
| .05 | In "Shimon closed the door gently," what is "gently"? an adverb / an adjective / a noun · In "a brave firefighter," what is "brave"? an adjective / an adverb / a verb · "Eli stacked the chairs ___." neatly / neat / neater | loud → loudly · "The ___ dog barked." noisy · "He spoke ___." quietly |
| .06 | Which word paints the clearest picture of a snowy night? freezing / nice / okay · "The ___ kugel smelled wonderful." Which word fits best? steaming / good / bad · Which strong word does NOT make sense? a towering ant / a towering mountain / a cozy bed | Which is stronger? enormous · Which fits a blanket? cozy · Which adverb is stronger? swiftly |

## The plan (boy's order = id order)

| | **L03.03** (1st) | **L03.04** (2nd) | **L03.05** (3rd) | **L03.06** (4th) |
|---|---|---|---|---|
| **Skill** | A collective noun names a whole group as one thing, so it takes *is* | A -self word (reflexive pronoun) points back to the doer: myself, himself, ourselves, themselves; never hisself or theirselves | An adjective tells what kind (about a thing); an adverb tells how (about an action); many adverbs are the adjective + -ly | Swap a weak describing word (nice, good, big) for a strong one that paints a clear picture AND makes sense |
| **What a person with the skill does** | Sees many things together, names them with the one group word, then talks about the group as one ("The herd is drinking") | Finds who did it (one boy, two boys, me, us), sees that the same person gets it back, and picks the matching -self word | Asks "a thing, or how?" and writes quick for a thing, quickly for how he did it | Re-reads his writing, finds the weak words, and swaps in a word you can see, hear or feel, checking that it fits |
| **Method** | Discover: real photo first (concrete), then a filled chart (picture), then the rule and its name. Errorless first label | Story. I do (mirror, parts blocks), we do (Who's right with the why), you do (build, match, write) | Build: from a word he knows (quick) he builds the how word (quickly), then uses each in sentences | Workshop: he improves Mendy's real thank-you note to Bubby, rewrites a line stronger, then builds a strong sentence he hears |
| **Style** | `discover` | `story` | `build` | `workshop` |
| **Setting** (A7) | Chol HaMoed Sukkos trip to the zoo with Rabbi Abergel's class | Erev Shabbos at the Peretz home: everyone gets ready by himself | Lag BaOmer at the park: Rabbi Toledano's class, a race, a turtle and a rabbit | Motzei Shabbos: Mendy writes a thank-you note to Bubby |
| **Hook kind and look** | `notice`, **no buttons** · scene 🦓🦓🦓🦓🦓 (a big row of zebras) | `mystery`, **3 buttons** · scene 🪞👦 | `whatswrong`, **no buttons** · Shimon's note (m tiles, "quick." lit) | `wouldyou`, **2 buttons** · scene 🍲🍲 two bowls |
| **Try it** (no kind twice in the lesson) | 1 `write` · 2 `sort` · 3 `evidence` (mis) | 1 `tiles` · 2 `match` · 3 `write` | 1 `write` · 2 `dictation` · 3 `storymap` | 1 `sort` (edit with a weak-word mode is WAITING-KIT) · 2 `write` · 3 `dictation` |
| **Real making screens** (A4; R2_REAL) | label (learn 1), write: **2** | parts (learn 1), write: **2** | write, dictation, storymap: **3** | label (learn 1), write, dictation: **3** |
| **New kit kinds used** (DONE in the last 7 days) | label, write, organizer (picture) | write | write | label, write |
| **Visuals** | zebras; label on the real photo `zebra-herd`; filled compare chart (cows, boys, players → herd, class, team); zoo bus 🚌 | mirror scene; parts blocks him + self snapping together; doer scene (I, he, we, they, two boys) | race note card; a running boy; tiles quick + ly snapping into quickly; turtle 🐢 and rabbit 🐇 | two bowls; label on the real photo `kettle-with-steam`; a tree 🌲 |
| **Retrieval** | Grade 1 LANG.GRAM.L02.01 One or Many (one zebra / all of them; label) | LANG.GRAM.L03.02 irregular past (taught, in the Who's right sentence) | Grade 1 adjectives (a quick boy) | .05 (a strong *how* word, swiftly, on the move card) and adjectives |
| **Judging screen** | the evidence Try 3 (one mistake in Shloimy's trip note, mis) | **Who's right** (theirselves vs themselves) | none | **Who's right** (strong but does not make sense) |
| **Song or move** (B23; A8) | move: many fingers squeeze into one fist | move: pat your chest, hug yourself (pointing back to me) | move: walk slowly, then quickly; clap softly, then loudly | move: tiny ant, towering tree, shiver freezing, run swiftly |
| **New words** (A3, at most 2) | *collective noun*, *herd* | *reflexive pronoun*, *doer* | *adverb* | *steaming* (photo), *towering* (tree and move) |

Names across the unit: Ezra, Shloimy, Rabbi Abergel; Eli, Chaim, Ari, Dovi, Yossi, Benny; Shimon, Avi, Naftali, Rabbi Toledano; Mendy, Yaakov, Bubby (Ashkenazi and Sefardi). Food: Bubby's chicken soup and potato kugel.

## Every text (written out in full)

### L03.03 `discover`: A Flock of Words, at the zoo
- **today:** Name a whole group with one word
- **hook** `notice`, pic 🦓, m scene e "🦓🦓🦓🦓🦓", t "Chol HaMoed at the zoo!"
  - t: "Chol HaMoed at the zoo! Look at all the zebras."
  - q: "Can *one* word name them all?" (no buttons)
  - pay: "Yes! A *herd*. One word for the whole group."
- **learn**
  1. t: "One zebra. Many zebras make one *group*." act `label`, photo `zebra-herd` (1100x623), spots: {x 86, y 52, lx 86, ly 90, name "one zebra", tell "Just *one* animal."}, {x 48, y 45, lx 30, ly 8, box [2, 18, 96, 72], name "the herd", tell "All of them together: one *herd*."}, extra ["a bus"]. say: "Label one zebra. Then label the whole group." how: "One animal is one zebra. All of them together is the herd."
  2. t: "A word for a whole group is a *collective noun*." m `organizer` compare (filled picture): cols ["What we see", "One group word"], rows ["Cows", "Boys", "Players"], cards ["🐄🐄🐄", "a herd", "👦👦👦 learning together", "a class", "⚽ 👦👦👦 on one side", "a team"].
  3. t: "One group is *one* thing. Say *is*." act `tiles`: w ["The herd", "is", "drinking water."], extra ["are"]. say: "Build it. The herd is one group." how: "One group takes *is*, just like one zebra."
  4. t: "Many make *one*! Show it with your hands." m `move`: "Wiggle all ten fingers: many! Squeeze them into one fist: one *group*!"
- **play**
  1. `write`: q "Ezra took a picture on the bus. Write a line for it.", pic 🚌, p ["Twenty boys ride the bus to the zoo.", "They learn together with Rabbi Abergel every day."], keys [{w: ["class", "shiur", "group"], tip: "Use one word for the whole group of boys."}], traps [{w: ["class are", "group are", "shiur are"], tip: "One group takes *is*."}], min 3, max 10, caps true, model "Our class rides the bus to the zoo." say: "Write one line. Use a *group word* for the boys." how: "Look back at the chart. Which one word names boys who learn together?"
  2. `sort`: bins ["A whole group", "Just one"], cards [["crowd", 0], ["shoe", 1], ["team", 0], ["cousin", 1], ["family", 0], ["bench", 1]]. say: "A whole group, or just one?" how: "A group word names *many* as one thing."
  3. `evidence` mis: q "Shloimy wrote about the trip. Which sentence has a mistake?", p ["Our class is at the zoo.", "A herd of cows is in the barn.", "A crowd are at the gate.", "My family is near the lions."], a 2, look "the mistake". say: "Tap the sentence with a *mistake*." how: "Find each group word. Is it one group? Then check the next word."
- **done:** "The zebras were a *herd*! A *collective noun* names a whole group as one."
- **one** (board line): "A collective noun names a whole group as one thing, and it takes is."

### L03.04 `story`: Myself, Himself, on Erev Shabbos
- **today:** Use myself, himself and themselves
- **hook** `mystery`, pic 🪞, m scene e "🪞👦", t "Eli smiles at the mirror."
  - t: "Erev Shabbos! Eli fixes his collar at the mirror."
  - q: "Who does Eli see?" o ["his brother", "himself", "Abba"]
  - pay: "*Himself*! The word points back to Eli."
- **learn**
  1. t: "*Himself* points back to the one who did it." act `parts`: parts ["him", "self"], extra ["his"], roles ["part", "part"], mean "Eli fixed himself up: Eli did it, and Eli got it!" say: "Build the word that points back to Eli." how: "One block names the boy. One block says *self*. *His* does not go here."
  2. t: "The *doer* is who did it. Two boys? Use *-selves*." m scene e "👦 → himself   👦👦 → themselves", t "I → myself · he → himself · we → ourselves · Ari and Dovi (they) → themselves".
  3. who: q "Chaim taught ___ to whistle." o [["Yossi", "himself"], ["Benny", "hisself"]], a 0, why: "*Hisself* is not a real word. He → *himself*."
  4. t: "Its big name is *reflexive pronoun*. It points back!" m `move`: "Pat your chest: I did it to *myself*! Now give yourself a hug!"
- **play**
  1. `tiles`: w ["Ari and Dovi", "dressed", "themselves", "for Shabbos."], extra ["theirselves", "himself"]. say: "Build it. Two boys got dressed." how: "Two boys are *they*. They point back with -selves."
  2. `match`: pairs [["Chaim", "himself"], ["Ima and I", "ourselves"], ["I", "myself"]]. say: "Match each doer to its -self word." how: "Find who did it first. Then find the word that points back."
  3. `write`: q "Tell what Chaim did. Use a -self word.", pic 👟, p ["Chaim is four.", "He put on his shoes.", "Nobody helped him!"], keys [{w: ["himself"], tip: "Chaim is *he*. Which -self word goes with he?"}, {w: ["shoes", "shoe"], tip: "Tell what Chaim put on."}], traps [{w: ["hisself"], tip: "*Hisself* is not a real word."}], min 4, max 12, caps true, model "Chaim put on his shoes by himself." say: "Write what Chaim did. Nobody helped him!" how: "Who did it? Chaim. Point the sentence back to him."
- **done:** "Eli saw *himself*! A *reflexive pronoun* points back to the doer."
- **one:** "A -self word points back to the doer: I-myself, he-himself, we-ourselves, they-themselves."

### L03.05 `build`: How Did He Do It?, Lag BaOmer at the park
- **today:** Tell what kind, or tell how
- **hook** `whatswrong`, pic 🏃, m `tiles` picture: w ["Avi ran", "quick."], hi [1]
  - t: "Lag BaOmer race! Shimon wrote: Avi ran quick."
  - q: "Something sounds wrong. Can you hear it?" (no buttons)
  - pay: "Avi ran *quickly*! A how word often ends in *-ly*."
- **learn**
  1. t: "An *adjective* tells about a thing: a *quick* boy." m scene e "🏃", t "a quick boy".
  2. t: "An *adverb* tells *how* he did it." act `tiles`: w ["quick", "ly"], extra ["er"]. say: "Build the word that tells *how*." how: "Put the ending after quick. Now it tells how he ran."
  3. t: "Ask: is it a *thing*, or *how*?" act `evidence`: p ["Avi has fast feet.", "He ran quickly to the line.", "Shimon has a loud voice.", "He cheered loudly."], a [1, 3], q "Which sentences tell HOW someone did it?", look "how". say: "Tap each sentence that tells *how*." how: "Ask: does a word tell how someone *did* something?"
  4. t: "Show *how* with your body!" m `move`: "Walk in place *slowly*. Now *quickly*! Clap *softly*. Now *loudly*!"
- **play**
  1. `write`: q "Naftali threw the ball to Avi. Tell how he threw it.", pic 🏐, start "Naftali threw the ball", keys [{w: ["quickly", "strongly", "carefully", "gently", "softly", "slowly", "proudly", "happily", "powerfully", "perfectly", "easily", "nicely", "wildly", "neatly", "calmly", "quietly", "loudly", "safely", "smoothly", "hard", "fast", "high", "well"], tip: "Add a *how* word. Many end in -ly."}], min 1, max 6, model "Naftali threw the ball carefully." say: "Finish it with a *how* word." how: "Ask: *how* did he throw? Many how words end in *-ly*."
  2. `dictation`: hear "Shimon cheered loudly for his team.", w ["Shimon", "cheered", "loudly", "for", "his", "team."], extra ["loud"]. say: "Listen. Build the sentence you hear." how: "It tells *how* he cheered. Pick the word with *-ly*."
  3. `storymap`: q "A turtle 🐢 and a rabbit 🐇 race at the park.", slots ["a ___ turtle", "the turtle walked ___", "a ___ rabbit", "the rabbit ran ___"], cards ["slow", "slowly", "quick", "quickly"]. say: "Fill each gap: what kind, or how?" how: "Before a thing: what kind. After a doing word: *how*. A turtle is slow!"
- **done:** "Avi ran *quickly*! An *adjective* tells what kind. An *adverb* tells how."
- **one:** "Adjective = what kind (a quick boy). Adverb = how (he ran quickly); many add -ly."

### L03.06 `workshop`: Best Describer, a thank-you note to Bubby
- **today:** Pick the strongest describing word that fits
- **hook** `wouldyou`, pic 🍲, m scene e "🍲  🍲", t "Soup 1: a good soup. Soup 2: a steaming soup."
  - t: "Two soups. Which one can you almost taste?"
  - q: "Which soup do you want?" o ["Soup 1: a good soup", "Soup 2: a steaming soup"]
  - pay: "*Steaming* helps you see it and taste it. That is a *strong word*!"
- **learn**
  1. t: "*Steaming* is a strong word. You can see the steam!" act `label`, photo `kettle-with-steam` (1100x477), spots: {x 20, y 45, lx 20, ly 88, name "steaming", tell "Hot water makes *steam*. Steaming!"}, {x 93, y 30, lx 75, ly 8, name "shiny", tell "It shines like a new coin."}, extra ["crunchy"]. say: "Label the kettle with strong words." how: "Look at the picture. Which word can you *see* there?"
  2. who: q "Bubby's blanket is ___." o [["Mendy", "cozy"], ["Yaakov", "delicious"]], a 0, why: "Delicious is strong, but a blanket is not food! It must *make sense*."
  3. t: "Strong words show *exactly*. Show them with your body!" m `move`: "A *tiny* ant: two fingers. A *towering* tree: reach up high! *Freezing*: hug and shiver! Run in place *swiftly*: super fast!"
- **play**
  1. `sort`: bins ["Paints a clear picture", "Tells very little"], cards [["freezing", 0], ["nice", 1], ["steaming", 0], ["okay", 1], ["crispy", 0], ["good", 1]]. say: "Which words paint a clear picture?" how: "Can you see, feel or taste it? Then it paints a picture."
  - **WAITING-KIT (edit, weak-word mode):** the planned screen is Mendy's note ("Thank you for the good soup, Bubby! The walk home was cold.") where he taps the weak words and picks stronger ones. Today's `edit` says "Tap a word that is wrong" and "mistakes"; good and cold are not wrong, so it would teach the rule one way and judge it another. A wishlist line asks for a weak-word mode. When it is DONE, it replaces this sort.
  2. `write`: q "Make Mendy's line stronger.", pic 🌲, p ["Mendy wrote: The tree in Bubby's yard is big."], keys [{w: ["towering", "enormous", "huge", "giant", "gigantic", "massive", "mighty", "humongous", "tremendous", "immense", "colossal"], tip: "Swap *big* for a stronger word. How big is it?"}, {w: ["tree"], tip: "Keep the tree in your line."}], traps [{w: ["big"], tip: "Big is weak. Show how big!", soft: true}], min 4, max 12, caps true, model "The enormous tree in Bubby's yard sways." say: "Write it again with a *strong word*." how: "Keep the tree. Swap *big* for a word that shows *how* big."
  3. `dictation`: hear "The towering tree shook in the freezing wind.", w ["The", "towering", "tree", "shook", "in", "the", "freezing", "wind."], extra ["big", "nice"]. say: "Listen. Build Mendy's strong sentence." how: "Listen for the two *strong words*. Big and nice are weak."
- **done:** "Bubby's soup is *steaming*! Pick a strong word, and make sure it fits."
- **one:** "A strong describing word paints a clear picture, and it must make sense."

## Variety check

**Inside each lesson (gate: style, judge, kinds2, sortmatch, make, realmake, capped, visual, gimmick, words, plus the Round 1 rules)**

| | style | judging | kinds (learn acts + Try it), none twice | sort + match | real making | capped (hop, order, tiles) | learn card with a model | hands-on learn cards | song/move |
|---|---|---|---|---|---|---|---|---|---|
| .03 | discover | 1 (evidence mis) | label, tiles, write, sort, evidence | 1 | 2 | tiles 1 | yes (chart) | 2 of 4 | move |
| .04 | story | 1 (who) | parts, who, tiles, match, write | 1 | 2 | tiles 1 | yes (scene) | 2 of 4 | move |
| .05 | build | 0 | tiles, evidence, write, dictation, storymap | 0 | 3 | tiles 1 | yes (scene, tiles) | 2 of 4 | move |
| .06 | workshop | 1 (who) | label, who, sort, write, dictation | 1 | 3 | none | yes (photo label) | 2 of 3 | move |

**Across the unit (the boy's order is the id order)**
- Styles: discover, story, build, workshop (stylemix met).
- Hooks: notice (no buttons), mystery (buttons), whatswrong (no buttons), wouldyou (buttons): 4 kinds, 4 looks; guess buttons never two in a row.
- First Try it: write, tiles, write, sort (never the same twice in a row).
- Try it orders: [write, sort, evidence], [tiles, match, write], [write, dictation, storymap], [sort, write, dictation]: no two alike.
- Who's right: .04 and .06 (half, never two in a row). Mistake activities (mis): .03 only (1 of 4).
- Chants: none. Moves: 4, each with its own words and each acting out THIS skill.
- Compare chart: 1 of 4 lessons (.03, a picture). Photo label: 2 (zebras, kettle: different photos, different jobs). Storymap 1, sort 2 (.03, .06, never in a row), match 1; no hop, no order strip, no barmodel.
- Wrapper words (code, secret, mission, detective, expert): none.
- Settings: zoo on Chol HaMoed, Erev Shabbos, Lag BaOmer park, Bubby's note: no two alike.

## Read-aloud check (A3: every line as a Grade 2 boy reading alone)
- *collective noun*, *herd* (.03): chart and zebra photo; key words.
- *reflexive pronoun*, *doer* (.04): mirror, parts blocks, doer scene.
- *adverb* (.05): quick + ly and the move. *adjective*: Grade 1 word, with "a quick boy".
- *steaming*, *towering* (.06): kettle photo; tree and reach-up move. *freezing*, *enormous*, *swiftly* (in check or retry items) are on screen with their meaning acted out or said plainly ("very, very cold", "super fast", "huge or enormous"); freezing and enormous are everyday words for a Grade 2 boy in Baltimore.
- Other words checked: zebras, Chol HaMoed, collar, mirror, niggun, dressed, Lag BaOmer, cheered, turtle, rabbit, blanket, delicious, kettle, shiny, kugel: everyday words here, or with a picture beside them. "caption" removed. "choir" appears only in a check question (read aloud; the answer does not need the word).
- No school words; the only word ending taught is "-ly", which the Grade 2 standard asks for (L.2.1e; RF.2.3d).

## Which check question each part teaches
- .03 Q1 (choir is): learn 3, Try 3. Q2 (family is the group word): learn 2, Try 2. Q3 (a whole group as one thing): learn 1 (one zebra vs the herd), learn 2, move. Retry: herd of cows (learn 2 chart), team (learn 2, Try 2), class is (learn 2, Try 1, Try 3).
- .04 Q1 (two names → themselves): learn 2 (Ari and Dovi → themselves), Try 1 (with theirselves as the trap). Q2 (I → myself): learn 2, move, Try 2. Q3 (points back to the doer): hook, learn 1, learn 4. Retry: himself (learn 1, learn 3, Try 2, Try 3), ourselves (learn 2, Try 2), they → themselves (learn 2, Try 1).
- .05 Q1 (gently is an adverb): learn 2, learn 3, Try 1 keys. Q2 (brave is an adjective): learn 1, Try 3. Q3 (neatly): learn 2, Try 1, Try 2. Retry: loudly (Try 2, move), noisy (Try 3: before a thing), quietly (learn 3, Try 3).
- .06 Q1 (freezing): move, Try 1 sort, Try 3. Q2 (steaming kugel): hook, learn 1, Try 1. Q3 (a towering ant does not make sense): Who's right, move, learn 1 decoy. Retry: enormous (Try 2), cozy (Who's right), swiftly (move).

## Check-question fairness
All 12 read; each has one right answer and nothing printed on the page. No change needed.

## Plan review
**Round 1 (fresh reviewer, 2026-11-29): NOT READY.** Scores 1-5 per lesson: correct and clear 1 in .03, .05, .06 (an extra label truly in the photo; a gap chart that could fairly go two ways; freezing never taught), other points 2-5. Required points and what changed:
- compare `rows` given as numbers (blank card): rows named; compare chart kept only in .03 (the other two became scenes).
- .03: extra label "one stripe" is in the photo → "a bus"; write bank copied the model and the how gave the answer → no bank, how points to the chart; "caption" → "a line for the picture"; Round 1 sort cards → new cards; learn 3 asked the check question's 3 options → a tiles build; the cows row added for the retry item.
- .04: parts roles refused → ["part", "part"]; Try 2 cloze repeated the check options → match with new doers; write say printed the answer → reworded; two names → they never taught → Ari and Dovi in learn 2, Who's right and Try 1; hook photo impossible → scene; move pointed at a friend → pat your own chest; judges renamed (Yossi, Benny).
- .05: storymap could go two ways (loud / gentle) → turtle and rabbit, where only one card fits each gap; write printed "very far" and refused fair words → new story and a wide list of how words; three tile pictures in a row → learn 1 is a scene; how line no longer says "every -ly word".
- .06: freezing never taught → move, edit fix (cold → freezing) and the dictation sentence; "big or tiny" taught two ways → "strong words show exactly"; the soup web with a defensible extra → a dictation of a strong sentence; write keys widened and "tall" removed; hook soup 2 has one strong word; edit note has no greeting line.
Not changed: write in all 4 lessons (it is the writing tool, and each use is a different job: a line for a photo, a -self sentence, a how word, a stronger rewrite).

**Round 2 (a new fresh reviewer, the last plan review under A9): NOT READY, local fixes.** Fixed: the herd label box is 4 numbers and takes in every zebra; .04 tiles are one sentence (no fair second order); the match how no longer gives the answers, and "themselves" is no longer the answer 4 times (the Who's right is now about hisself); .03 write accepts "group" and traps "class are"; .06 Try 1 no longer uses today's edit (its words call weak words "mistakes"): a sort stands in, and edit with a weak-word mode is WAITING-KIT; no multiple-choice fallback. Suggested points taken: decoy "crunchy", no answer in the .06 write how, "enormous" in the model, no "like quickly" tip, a clearer "thing" sentence in .05 learn 3, chart headings, no emoji read aloud in .03 Try 1. Not taken: write in all 4 lessons (each a different job; the bored-boy test will check it).

## Built (2026-11-29, taken over by session_01L63dibSnxZk2GaHkQW2cSE), and what changed from the texts above
Built from the texts above with the newest rules (master prompt 4.1; DESIGN.md 6b `nowline`: every instruction starts with an action word and is never a question; one instruction per screen). The lesson data is the source; the changes:
- **nowline:** .03 sort "Sort each word: a whole group, or just one."; .05 storymap "Fill each gap with a what-kind word or a how word."; .06 sort "Sort the words: a clear picture, or very little."

**Lesson review round 1 (fresh agent): .03 and .05 correct-and-clear 1 (write keys), other points 3-5.** Fixed:
- .03 write: q is now the question ("What are the boys doing?"), not a second instruction; the say no longer prints "group word"; traps now catch class/shiur were, have, "boys are"; how line 1 helps alone (no "look back at the chart"). The kit refused "The class rides the bus to the zoo." for having 3 "the" in 8 words: **kit change** in `src/CoreKitActs.html`, the write checker's "too many the" note now needs more than half the words to be "the" ("the the the the the the class" is still refused).
- .03: "choir" (check question 1) is now taught as a sort card ("choir (singers)"); the evidence q is the story line, not a second instruction; the hook scene no longer repeats the line above it.
- .04: "himself" was the answer 5 times: learn 1 now builds *myself* (my + self, extra "me"); Try 1 builds "Yaakov and I dressed ourselves for Shabbos." (extras "ourself", "myself"); the Who's right is now *themselves* vs *theirselves* (check question 1's wrong option), and the doer scene says "Never hisself or theirselves!". The write is about little Shua (not a second Chaim), q is the question, sneakers and "dressed" count, min 3.
- .05: the write accepted "threw the ball careful" (spelling-slip match): adjectives are now a trap ("That word tells what kind. Add -ly to tell how."); tested: careful, gentle, quick, perfect refused; carefully, gently, quickly, hard, fast pass. q is the question. Learn 3 has one instruction (the card line is a fact, the q a title).
- .06: q is the question ("How big is Bubby's tree?"); the line is Mendy's thank-you note (the setting is now on screen); "reaches the sky", "touches the clouds" and "oak" count.

**Bored-boy test (fresh agent with this unit and the newest Round 2 lessons, closest LANG.USE and LANG.MECH).** Fixed: the same "[Name] did X! A term does Y" endings (four different Done lines now); four "Show it with your body!" card lines (now "Squeeze them together", "Its big name ...", "Feel how with your feet and hands", "Act out each strong word"); the .06 move had 4 actions (now 3); the hook box repeating the line above (.03, .05); overused names (Eli → Netanel, Avi → Gavriel, the second Chaim → Shua); the .06 write and dictation on the same towering tree (the dictation is now "The steaming soup warmed us on a freezing night."); the soup hook's pay no longer treats a choice as a wrong guess ("Both are fine! But steaming ..."). Kept, with reason: a move card in each (the gate needs a song or move for K-3, and each acts out its own skill); write in all 4 (each a different job); the check questions (fixed lists, all fair).

**Lesson review round 2 (a new fresh agent): .03 and .05 correct-and-clear 1, .05 visuals 2, others 3-5.** Fixed:
- **Kit:** the looser "too many the" note let "The class the bus the zoo." (no verb) through: the write checker now allows up to half "the" only when the line has a doing word; without one the old limit holds. (The other kit fix, doubled words only inside one sentence, is in the READ.LIT pull request, not in this branch.)
- .03 write: the trap "boys are" told a correct sentence it broke the rule: removed; q is now a title ("Ezra's photo from the zoo bus"), not a question that pulls "The boys are ..."; how is two short lines; the hook scene matches the photo.
- .04: learn 1 is back to *him + self* (extra "his"), so it never teaches "possessive + self"; *himself* is now the answer only in the hook and learn 1: the match is Moshe and I → ourselves, I → myself, you → yourself (the doer scene adds you → yourself), and the write is about his own day ("Write one thing you did all by yourself.", key myself, traps meself, hisself).
- .05 write: 20 more fair how words count (swiftly, lightly, bravely, rapidly, far, low, straight, "with all his might" ...); "fastly" gets its own tip. Storymap: the story now says "The turtle crawls. The rabbit zooms!", so "a quick turtle" is wrong by the story, not by a hidden how line. Visuals: learn 1 is now a what-kind / how chart (a quick boy / he ran quickly; a soft voice / he spoke softly).
- .06: *steaming* was the answer 5 times: the sort has "sizzling", the dictation is "Bubby's cozy blanket kept us warm on a freezing night."; the write takes ginormous, super tall, taller than, tall as, so tall; its how line 1 helps alone.
Not changed (suggested): word salad that has every key ("Himself shoes Shua put") passes the keys, and his compare with one good way is the check (a kit limit, KIT-WISHLIST order line); learn ghost tiles show the guided answer (the kit's learn mode).

**Lesson review round 3 (a new fresh agent; the last round, A9).** Scores (.03/.04/.05/.06): correct and clear 3/3/2/4; thinking 3/3/4/3; fun 3/3/4/3; every other point 3-4. No wrong key in the lesson data. Fixed after round 3 (every 1 or 2, and every write that refused a fair answer):
- **Kit:** the round 2 "doing word" test let word lists through ("The class, the boys, the bus, the zoo."), so **the kit change is taken out**: this branch no longer touches `src/CoreKitActs.html`. Instead the .03 write is a short line (3-7 words) that must use *is* or *was* ("Write a short line with *is* about who rides the bus."), so the old "too many the" note cannot fire on a fair answer and the lesson's own rule (one group takes *is*) is what is judged; "class are / were / have" are traps.
- .04 write: "by my self" gets "Write it as one word: *myself*."; "Myself made my bed." gets "Start with *I*"; q is a title ("Your morning"); the doer scene is short sentences.
- .05 write: 40 more real -ly how words count (angrily, politely, roughly, accurately, nervously, ...); "good" gets its own tip ("For how, say *well*"); the hook is now "Gavriel ran careful." (quick can be an adverb in some dictionaries, careful cannot).
Points that stay at 3, and why (A9, master prompt 4.1: no hold): thinking and fun in .03, .04, .06 (calm practice lessons; the sorts and the Who's right are fair but not hard); .04 progression and words (the -self chart is dense for a Grade 2 boy, read aloud); .06 variety (write and dictation, as in .05). The full-screen model he works with (A5) is the label photo in .03 and .06 and the chart in .05.
