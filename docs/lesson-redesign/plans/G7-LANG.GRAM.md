# G7-LANG.GRAM: Grade 7 grammar (LANG.GRAM.L08), Round 2 unit plan (master prompt 5)

**What the HoS asked for, in his words:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work."
**One-line check for this unit:** a Grade 7 boy names each group of words in a sentence (a phrase, a dependent clause, an independent clause), builds complex sentences with a leaning word and the comma in the right place, and moves each describing part next to the word it describes, each skill taught step by step and then used on a whole short text he fixes.

- **File:** `src/U_G7_LANG_GRAM.html`. The older versions (Round 1, `src/CoreDataGH1.html` and the HowToDo3 pack) stay and are replaced. Reused from them: "because of" is a phrase, not a clause; the "who is doing it?" test; only limits the word right after it; the stand-or-lean test.
- **Standards:** L.7.1a (.03), L.7.1b (.01), L.7.1c (.02).
- **The ladder (boy's order, `src/SkillFlowData.js`):** LANG.GRAM.L07.03 -> **.03** phrase or clause -> **.01** complex sentences -> **.02** modifiers -> LANG.GRAM.L09.02. The lane edge below .03 is LANG.GRAM.L07.03 (pronoun person), which a phrase-or-clause lesson does not use; .03's bridge stays LANG.SENT.L05.03 (Add a Phrase: a prepositional phrase), the skill the lesson really stands on, and its review pulls it.
- **Flow:** all three `flow:'explicit'` (review, I do, we do, you do, check). No puzzle-first flow. .03's opening screen is a puzzle hook (one quick guess before the review), the only one in the unit.
- **Unit rules kept in view:** one "Who's right?" (.03 only); one reading organizer (.03 only); one "What's wrong?" opening (.02 only); no lesson ends on "write"; at most 2 card-in-a-slot screens per lesson; tiles once per lesson.
- **Pictures (all from the library):** baseball-glove-on-grass, old-shul-interior-wooden-benches, core-math-frac0405-today (.03); core-math-meas0501-today, m2-board-on-saw-table, hand-bell (.01; the we-do join has no picture: with one, its sentence sat under the bottom bar); robin-on-fence-post, core-f-l0306-today, school-bus-drawing-side, brown-goat-grass (.02).
- **Big moments have no picture on screen:** an edit with a picture band put the last lines of the text under the bottom bar at 1366x768, so the three edits show the text only (the reading panel is the question line, 8+ words).
- **Pictures to order later (none ordered; the lessons ship with the best existing art):** (1) `g7-gram-park-drinks`: a park bench after a ball game, a grandfather handing cold drinks to boys in kippot, a soccer ball (for the .03 edit, if a picture band ever fits). (2) `g7-gram-sukkah-report`: two boys holding a carpenter square on a new sukkah wall while a father smiles (the .01 edit). (3) `g7-gram-farm-goats`: boys in kippot feeding goats on a class farm trip, a paper feed bag (the .02 sort, replacing the single goat).

## Check questions (read before planning; fixed lists, the first choice right, shown shuffled)
- **.03:** "while the printer warmed up" (a dependent clause); "across the crowded gym" (a phrase); what every clause has that a phrase does not (a subject and a verb).
- **.01:** which is a complex sentence (Before he cut the board, Avi checked his measurement; simple and compound distractors); combine with "when" (When the light turns green, the battery is charged; two comma-in-the-wrong-place distractors); which word starts a dependent clause (although; but, or).
- **.02:** which sentence is clear about who was eating (While eating lunch, Moshe heard the news); which says nobody except Tova knew (Only Tova knew the answer); what is wrong with "Barking loudly, we watched the dog run by." (it sounds like we were barking).
- **Fairness:** each has one defensible answer, and no lesson screen prints its answer for that item. One change: .02 check 2 named Tova, a girl's name, in this boys' app; the unit file renames it to Tuvia in BANK_ALL (question and both choices; packs/ReadMore.html is unchanged) at load and again each time the lesson is built. **Help boxes:** all 9 get their own box (unit file `HOW`), 2-3 steps and a worked example on other words that shows both sides (stands and leans; phrase and clause), never naming the answer. The HowToDo3 pack writes its own .01 boxes again each time a lesson is built, so the unit file keeps its boxes and puts them back after `buildMission` and `buildRetry`.

## LANG.GRAM.L08.03 Phrase or Clause? (style `build`)
- **SKILL:** I can tell a phrase from a clause.
- **BUILDS ON:** LANG.SENT.L05.03 (Add a Phrase: add a phrase that tells where).
- **READY WHEN:** for any group of words he finds a subject and a verb (none: a phrase), reads a clause alone to tell independent (stands) from dependent (leans, leaves you waiting), knows "because of the rain" is a phrase, and joins a phrase or dependent clause that was written as a sentence to the clause after it.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`puzzle`, baseball glove) | "after the game" or "after we won": which has a subject and a verb? -> "*we* is the subject, *won* the verb: a *clause*." | The one difference, before any rule. | 2, 3 |
| 2 | Try it 1, REVIEW (write, old shul) | Ovadia found his siddur ___: he writes a phrase that tells where (a place word is checked; copying the prompt fails). | Pulls the bridge skill: a phrase is a group with no subject and verb. | (bridge) |
| 3 | I do 1 (table) | One Shabbos sentence in three groups: "While the kugel baked," (kugel + baked: a clause), "the boys learned" (a clause), "in the dining room." (no verb: a phrase). | Step 1, the exact words of check 3. | 2, 3 |
| 4 | I do 2 (table) | Read each clause alone: "the boys learned", "the kugel baked" stand: independent; "while the kugel baked" leaves you waiting: dependent. | Step 2: the leaning word makes a clause lean (check 1). | 1 |
| 5 | Who's right? | "Because of the rain": Yonah says a dependent clause (it starts with because), Refael says a phrase. Refael: there is no verb. | The trap of judging by the first word. | 1, 2 |
| 6 | Teach it back (write) | The two tests for a chavrusa: subject and verb, then stand or lean. | Says the whole method. | all |
| 7 | Try it 2, WE DO (organizer chart) | Three Shabbos sentences; columns a phrase / a dependent clause / an independent clause; row 1 filled in as the example; he fills rows 2 and 3. | The skill with help showing, in the check's own names. | 1, 2 |
| 8 | Try it 3, BIG MOMENT (edit) | Avi's park note: "After the game." "Because the sun was hot." "While the boys drank." cannot stand alone; the question says each joins the clause right after it, so he makes its period a comma. True sentences are left alone. | The whole skill on a real text: which groups stand. | 1, 2 |
| 9 | Show me, Done | | | |

## LANG.GRAM.L08.01 Clause Builder (style `workshop`)
- **SKILL:** I can build a complex sentence with a dependent clause.
- **BUILDS ON:** LANG.GRAM.L08.03 (Phrase or Clause?: the review sorts groups into a phrase or which clause).
- **READY WHEN:** he tells simple, compound (two that stand, joined by and, but, or, so) and complex (one stands, one leans), puts a leaning word (because, since, when, before, after, while, although) in front of a clause, and puts the comma where an opening dependent clause ends (none when it comes last, never inside it).

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`notice`, lumber store) | "Avi cut the board, and he measured it." / "Before Avi cut the board, he measured it." Which one makes clear he measured before he cut? | What a leaning word adds. | 1 |
| 2 | Try it 1, REVIEW (sort, saw table) | Shmuel's lumber store notes: six groups into a phrase / a dependent clause / an independent clause ("after the long drive" next to "while Dov held the tape"). | Pulls .03. | (bridge) |
| 3 | I do 1 (table) | Dov cut the board. (simple) / Dov cut the board, and Avi swept. (compound) / Before Dov cut the board, Avi measured it. (complex). | The three kinds side by side (check 1). | 1 |
| 4 | I do 2 (table + cloze) | Leaning words and what they tell (why, when, a surprise); he picks Because (not And, But) for "___ the saw was loud, Dov covered his ears." | The leaning word vs and/but (check 3). | 3 |
| 5 | I do 3 (table + dictation) | First: comma where it ends. Last: no comma. He hears and builds "When the glue dried, Abba hung the shelf." choosing "dried," over "dried". | The comma rule (check 2). | 2 |
| 6 | Teach it back (write, hand bell) | Make "The bell rang, and we lined up." complex: what replaces and, where the comma goes. | Says the method. | all |
| 7 | Try it 2, WE DO (combine) | Dov held the board. + Abba drilled the holes. -> while (and, but keep both standing: help in the box). | Building one, with help. | 1, 3 |
| 8 | Try it 3, BIG MOMENT (edit) | Avi's sukkah report: two missing commas after opening dependent clauses and one comma inside a clause; the last sentence (clause last, no comma) is right. | The whole skill on a real text, the error types of check 2. | 2 |
| 9 | Show me, Done | | | |

## LANG.GRAM.L08.02 Modifier Fix (style `teachback`)
- **SKILL:** I can put describing words next to what they describe.
- **BUILDS ON:** LANG.GRAM.L08.01 (Clause Builder: the review joins two clauses with while, the second fix used here).
- **READY WHEN:** for an opening describing part he asks who is doing it and checks the word right after the comma; fixes a dangling opener two ways (the doer right after the comma, or the opener as a clause with its own subject); and puts only right before the word it limits.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`whatswrong`, robin on a fence post) | "Chirping on the fence post, Moshe saw a robin." Who does it say was chirping? -> Moshe! | The silly picture a misplaced modifier makes. | 3 |
| 2 | Try it 1, REVIEW (dictation, baking with Zeidy) | He hears and builds "While the cupcakes baked, Eli washed the bowls." (extra tiles: "baked" with no comma, "And"). | Pulls .01 (leaning word and the comma) and sets up fix 2. | (bridge) |
| 3 | I do 1 (bus picture) | "Running for the bus, Dovid's hat flew off." Find the modifier. Who was running? | Step 1. | 1, 3 |
| 4 | I do 2 (tiles model + tiles) | Right after the comma is "Dovid's hat": the hat is the doer, and a hat cannot run, so the modifier dangles. Fix 1: he builds "Running for the bus, Dovid lost his hat." (extras let him build the silly one). | Step 2 and fix 1 (checks 1 and 3). | 1, 3 |
| 5 | I do 3 (tiles model) | Fix 2: "While Dovid ran for the bus, his hat flew off." | The second fix, used in the edit. | 1 |
| 6 | I do 4 (table + write) | Only Ari ate the kugel (no one else) / Ari ate only the kugel (nothing else). He writes "Moshe came to the siyum" so no one else came ("Moshe only came" gets a tip). | Only (check 2). | 2 |
| 7 | Teach it back (write) | Fix "Walking into shul, the lights were off.": ask who, put the doer right after the comma. | Says the method. | 1, 3 |
| 8 | Try it 2, WE DO (sort, farm trip) | Six notes, clear or dangling; the bins say the test ("the doer is right after the comma"). Pairs: "Chewing its hay, the goat stared at us." / "Chewing its hay, we watched the goat." | The test with help showing (check 3's shape). | 1, 3 |
| 9 | Try it 3, BIG MOMENT (edit) | Dov's sukkah note: three dangling openers, each fixed on its first word by giving it its own subject (As Abba climbed, As Dov carried, When Dov looked); two correct openers stay. | The whole skill on a real text. | 1, 3 |
| 10 | Show me, Done | | | |

## Checks run
- `gr/ob.js`: all three OK. Quality gate with `QUALITY_V5=1`: no failures for these ids, all fails 0.
- Write screens run through the real checker (`OBK.err` with each answer as the model): fair answers pass; the prompt copied word for word fails on every write screen; "Moshe only came" and "Moshe came only" get the only tip; a phrase with no place word fails. The kit's clause splitter turns when, while, because, and, but, so into breaks, so the .01 teach-back key is words a boy uses about the change (instead, change, take out, front, start, leaning, dependent, although, since, before, after) plus "comma".
- Audit as a boy at 1366x768 and 390x844: every lesson mastered, 0 page errors.

## Changes after the independent review
- .03: the park edit now says each group joins the clause right after it ("Because the sun was hot" could fairly join the clause before), and its help line says so; the review takes more place words (underneath, against, among, above, outside, across, around, along, over, atop; 2 words is enough, "at home") and a when-phrase gets a note; the teach-back takes noun / action word and full sentence / makes sense; the DONE line says a phrase has no subject and verb.
- .01: the hook asks which one makes clear he measured before he cut; the teach-back no longer passes answers that keep and (before, after, first, start, front, begin, change left out of key 1; "no comma" no longer counts). The kit reads when, while and because as clause breaks, so an answer that only rewrites the sentence with when gets the tip to say what happens to and. The cloze uses new words (Because the saw was loud); "held the ruler"; table header "What kind? Its clauses".
- .02: the rule says the doer right after the comma everywhere (hook, Step 2, sort, help boxes); the edit's openers all start with the word he taps; the teach-back accepts the clause fix and "the lights cannot walk" and traps "put the lights right after the comma"; the review is a dictation, not the .01 join; goat picture on the farm sort; check 2 says Tuvia.
