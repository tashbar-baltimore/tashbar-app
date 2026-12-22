# G7-READ.VOC: Grade 7 vocabulary (READ.VOC.L08), Round 2 unit plan (master prompt 5)

Unit file: `src/U_G7_READ_VOC.html`. Visual Support Plan: `docs/visual-plans/READ.VOC.L08.md`. Band M68 (blocks of 40 words or fewer, sentences of 10 or fewer).

The boy's order (`src/SkillFlowData.js`): .01, .03, .02, .04, .05, .06, .07, .08. The unit comes after READ.VOC.L07 (Grade 6).

Every lesson is the proven order, `flow:'explicit'`: opening picture, Try it 1 = REVIEW of the BUILDS ON skill (`review:true`), I DO (one worked example on a picture, step by step), WE DO (a guided learn card, then Try it 2), YOU DO (Try it 3, the big moment), CHECK (Show me), DONE with his SKILL line. Each lesson has a teach-it-back card for his chavrusa (M68). Grades 6-8 may open with a puzzle he tries first (another flow) in up to half the unit; the gate counts this by flow (OB.flowShape), not by the opening's hook kind. Batch 1 is all `explicit` (the .03 opening is a hook of kind 'puzzle', which is not a puzzle-first flow), so batch 2 may use up to 4.

This unit's "How to do it" boxes (HOW in the unit file) are LOCKED: a later pack cannot overwrite them. Fix them in `src/U_G7_READ_VOC.html`, never in a shared pack.

## Batch 1 (.01, .03, .02, .04)

### READ.VOC.L08.01 Beyond Literal (figurative language)
- SKILL: I can name a figure of speech and its meaning.
- BUILDS ON: similes and metaphors, READ.VOC.L06.02 ("Figure It Out").
- READY WHEN: he names personification, simile, metaphor and hyperbole from their clues (like/as; is/was; a thing doing a person's action; a huge stretch), and says what one really means. The 3 checks: "the floor groaned" (personification), "my legs were jelly" (weak and wobbly), "as busy as a bee" (taps simile; the bank lists it as typed, the player shows choices).
- Screens: opening (the kettle "sang", real picture) · REVIEW combine: make a simile with *like* (bus and sardines; the rule is in the help, not the question) · I DO: "My backpack weighs a ton", the three steps (can it be true? name it, what does it really mean?) · WE DO storymap: four lines under the four kinds ("The baby slept like a log") · Who's right? "Our tent was an oven" (simile or metaphor: no like or as) · teach it back · WE DO organizer: kind + real meaning for three camp lines ("The lake was a mirror"), a literal trap card · YOU DO edit: Avi labelled five lines; he judges each, fixes three (icebox: a metaphor, not a simile; a million latkes: hyperbole; a breeze: easy, not windy) and leaves two right ones.

### READ.VOC.L08.03 Bell, Belli: War Words
- SKILL: I can use the roots bell and pac.
- BUILDS ON: the roots aud, vis and port, READ.VOC.L07.02.
- READY WHEN: he splits a word, says bell = war and pac = peace, and spots a false friend (belly, bellhop, bellow) by its meaning. The checks: bellicose = eager to fight; bellow is a false friend; Rabbi Rosen pacified the boys. Re-teach: bell in rebel = war; a pacifist is against all war; belligerent is the war-root word.
- Screens: opening (Arch of Titus: the Romans spoke Latin, bellum = war) · REVIEW parts: trans + port ("port means carry" is in the help) · I DO: "the belligerent stag" (find the root, its meaning, the word's meaning) · WE DO storymap: rebellion / pacify / bellhop under war, peace, false friend (portable fits none) · Who's right? rebel = re + bel · teach it back · WE DO write: what does pacify mean? (Zeidy calms Yanky) · YOU DO edit: Ari mixed up his war and peace words. In a short story he fixes three words with the opposite root, each proved by its sentence (the pacifist king who fought war after war: belligerent; the belligerent son who wanted no war at all: pacifist; signed a treaty and rebelled the land: pacified). "Rebels never rose against him" is right and stays.

### READ.VOC.L08.02 Context Master (clues, roots, the dictionary)
- SKILL: I can use clues and a dictionary for hard words.
- BUILDS ON: definition, example and contrast clues, READ.VOC.L07.03.
- READY WHEN: he runs the clue checklist (a meaning after a comma, examples, *but* for an opposite, a root he knows, then the dictionary) and picks the dictionary sense that fits the sentence. The checks: TIMID (examples), TACITURN (but), DRAFT (dictionary sense). Re-teach: PROVISIONS and LADLE (meaning after the comma), benefactor (bene).
- Screens: opening (an old sailing ship: "Sailors scrubbed the HULL and fixed the RIGGING." Hull? Rigging?) · REVIEW combine: CENSUS + *which means* · I DO: "Reb Yossi is METICULOUS. He lines up every jar." (examples clue) · WE DO write: LOQUACIOUS ... but ... silent · WE DO parts: bene + vol + ent · teach it back: the clue checklist · WE DO cloze: the dictionary sense of STOCK in the pantry sentence (the three meanings are the choices) · YOU DO label (the big moment): he reads four hard ship words with comma clues (hull, rigging, bowsprit, mast) and labels the real picture.

### READ.VOC.L08.04 Check It Twice
- SKILL: I can check a guessed meaning two ways.
- BUILDS ON: clues and the dictionary, READ.VOC.L08.02.
- READY WHEN: he swaps his guess into the sentence and rereads (check 1, the sentence test), looks it up (check 2, the dictionary), keeps a guess that matches and fixes one that does not (the dictionary wins). The checks: meticulous guessed as careless (fix it); swapping "falling apart" for dilapidated is the sentence test; the two checks. Re-teach: "in place of"; the dictionary wins; "out of date" passes for obsolete.
- Screens: opening ("The gargantuan whale was longer than our boat." Keep "tiny" or fix it?) · REVIEW combine: RELUCTANT ... *but* ... eager · I DO: "Benny SCRUTINIZED the footprint" through both checks · WE DO write: check 1, the sentence test (DORMANT) · WE DO sort: check 2, keep or fix (dictionary meanings) · teach it back · WE DO storymap: Shimon's word check card for RAMSHACKLE: guess "very old", a weak fit, the dictionary says "in very bad shape; falling apart", so he decides: fix the guess · YOU DO edit: Shimon checked four guesses. He swaps each in and fixes the three that fail (JUBILANT: gloomy, STURDY: weak, REPLENISHED: emptied); the right guess (MAGNANIMOUS: generous) stays.

## Show me fixes in the unit file (the shared files are unchanged)
- Every check and re-teach question of the four lessons has its own "How to do it" box (HOW). An older pack (`packs/HowToDo3.html`) writes its own boxes for .01 into TL_DO after this file loads; the unit file's HOW now keeps its boxes (a setter that ignores later writes).
- .02: the DRAFT check kept its dictionary entry in `pic` with line breaks, which the player draws as a picture grid: on a phone it was too small to read. The unit file puts a `pic` that starts with "Dictionary" on one line (same words).
- .04: the obsolete re-teach question showed no clue ("colorful" passed the sentence test too); it now reads "The old map was obsolete; the new highway was not on it."
- .01: the Pesach check's box is keyed to the question the player shows (without "(Type it.)").

## Batch 1 checks
- Review round 1 (independent reviewer): .03 and .04 edits were rebuilt as real decisions; every review Try it now only sets the task (the rule is in its help); .02 loquacious write lost its traps (they refused "the opposite of silent"); the STOCK help no longer gives the DRAFT answer.
- Quality gate (`tests/lib/obquality.js`, QUALITY_V5=1, on the kid page): 0 fails for the four lessons. OBK.err: no errors.
- As a boy (`tools/lesson-redesign/audit.js`, 1366x768 and 390x844): all four mastered, 0 page errors.

## Batch 2 (.05, .06, .07, .08)

Unit-wide counts after batch 2: "Who's right?" in .01, .03, .05, .07 (4 of 8, never two in a row); the organizer in .01, .05, .06, .07 (4 of 8); one "What's wrong?" opening (.08); one lesson with a flow other than `explicit` (.08, `case`). No Show me question needed a fix: all 24 check and re-teach questions are tap questions whose right answer is taught, and each has its own HOW box keyed to its exact text.

### READ.VOC.L08.05 Allusions
- SKILL: I can explain an allusion to a famous story.
- BUILDS ON: figurative language, READ.VOC.L08.01 (an allusion is another line that does not mean what it says).
- READY WHEN: he spots the famous name, remembers the story and says what it is known for: Dovid and Golyas (a small side facing a huge one), the patience of Hillel, an ark-sized project (a huge job that takes years), a coat of many colors. The checks: the tiny Beacon against the biggest paper (Dovid and Golyas), Akiva answering twenty times calmly (Hillel), a summer-long model of the Beis Hamikdash (ark-sized). Re-teach: what an allusion is; Eli's scarf (very colorful); who beat Golyas with a sling and a stone (Dovid).
- Screens: opening (Coach Gold: "A Dovid and Golyas match!", a baseball glove) · REVIEW write: "The sun smiled down on our picnic." Name the kind (the rule is in the help) · I DO: the four steps on "a Dovid and Golyas match" (sheep: Dovid was a shepherd boy; his sling beat Golyas; known for a small side facing a giant; so our team is the small side) · WE DO storymap: the three other stories, each meaning under its allusion (the cards never name their slot; "a quick, easy job" is a trap card) · Who's right? "Rabbi Rosen has the patience of Hillel": his name is Hillel, or he is very patient? · teach it back · WE DO organizer chain: Shmuel's "My pencils are a coat of many colors" in the four steps (find the famous name, remember the story, what the story is known for, what it means here) (the name is shown; a literal "keeps him warm" card is a trap) · YOU DO combine (the big moment): Gavriel's Beacon line, the town rebuilt the old shul in three years; he picks the allusion that fits and taps why (Noach's ark was a huge job that took years).
- REBBE: review after live (Tanach stories, Hillel).

### READ.VOC.L08.06 Refined, Polite, Respectful (denotation and connotation)
- SKILL: I can choose words by their meaning and feeling.
- BUILDS ON: connotation, positive, neutral and negative, READ.VOC.L07.05 ("Thrifty or Stingy?").
- READY WHEN: he names the denotation (the dictionary meaning twin words share) and the connotation (the feeling), and picks a word for its job: praise for a tribute, a neutral word for a fair news report. The checks: crowd and mob share the denotation; determined for Zeidy's tribute; "said" in a neutral report. Re-teach: what connotation is; stuffy is negative; crowd and mob share the denotation.
- Screens: opening (the siyum crowd: "A crowd filled the stadium" or "A mob filled the stadium": which sounds scarier?) · REVIEW storymap: aroma, smell, stench under positive, neutral, negative (Grade 6 words) · I DO: crowd and mob, step 1 the denotation, step 2 the connotation · WE DO organizer: twin words in a chart, each row one shared meaning (refined/stuffy, determined/stubborn, thrifty/stingy), praises or complains · WE DO write: "The mob swarmed the gym" again with neutral words · teach it back · YOU DO write: a birthday-card line that praises thrifty Zeidy (a word that complains is refused, "not stingy" is fine) · YOU DO edit (the big moment): Eli's Chanukah concert report; he fixes three words with strong feelings, two that complain (mob, bragged) and one that praises (heroic), and leaves the neutral ones (filled, walked).

### READ.VOC.L08.07 Analogy Ladder
- SKILL: I can solve synonym and antonym analogies.
- BUILDS ON: part and whole analogies, READ.VOC.L07.07 (say the first pair as a sentence, then test the second).
- READY WHEN: he says the first pair, names it (synonyms or antonyms), matches it in the second pair without falling for the opposite, and uses a known pair to unlock a new word. The checks: fragile/delicate, furious/angry; accept/refuse, arrive/leave; candid from "candid is to sneaky as generous is to stingy" (honest). Re-teach: what synonyms are; noisy/quiet, ancient/modern; huge/enormous, rapid/fast.
- Screens: opening (Abba's Shabbos table riddle: hot is to cold as up is to ___) · REVIEW write: rung is to ladder as wheel is to ___ (any whole with wheels is right) · I DO: timid is to shy as brave is to ___ (courageous, not cowardly) · WE DO storymap: "Lethargic is to energetic as gloomy is to cheerful": the pair he knows, how they are related, so lethargic means tired and slow ("full of energy" is the trap) · Who's right? generous is to stingy as early is to soon or late · teach it back · WE DO organizer: Mendy's chart, relationship and answer for three rows (synonyms, antonyms, part and whole; "big" and "shove" are the traps) · YOU DO edit (the big moment): Mendy's homework, four analogies; he fixes the three where he picked the wrong relationship (foolish to clever, cruel to gentle, remain to go) and leaves "begin is to end as early is to late".

### READ.VOC.L08.08 Academic Words 7 (the parts of an argument)
- SKILL: I can name the four parts of an argument.
- BUILDS ON: evidence and other academic words, READ.VOC.L07.08.
- READY WHEN: he names a claim, evidence (relevant facts), reasoning ("This shows that...") and a counterclaim (the other side, named and answered). The checks: Mr. Gross's point is a counterclaim; "This shows that..." is reasoning; a blue carpet is not relevant to a longer kiddush. Re-teach: what evidence is; "This shows that..." starts reasoning; evidence that connects is relevant.
- Flow `case` (Grades 6-8 may open with a real case): opening ("What's wrong?" Moshe's whole essay: "Our class should recycle." The end.) · REVIEW write: Eli's evidence that it rained (wet grass, puddles) · I DO: Moshe's essay fixed, part by part, ending with the answer to the counterclaim ("but one bin is enough") · WE DO sort: relevant or not relevant for "our class should recycle" · WE DO storymap: Shlomo's argument for a weekly Beacon, each line in its part (the lighthouse logo fits no part) · WE DO combine: answer the counterclaim with *but* · teach it back · YOU DO timeline (the big moment): Dovi's garden essay, six sentences in order on Claim, Evidence, Reasoning, Counterclaim and answer.

## Batch 2 checks
- Quality gate (`tests/lib/obquality.js`, QUALITY_V5=1, on the kid page): 0 fails for all eight lessons of the unit. OBK.err: no errors. Flows valid (OB.flowErr empty); today lines 7 to 9 words.
- As a boy (`tools/lesson-redesign/audit.js`, 1366x768 and 390x844): all four mastered, 0 page errors.

## Batch 2 review round 1 and line edit (master prompt 5.2)
An independent reviewer found no wrong answer key and no score below 3. Everything it listed is fixed:
- .06 we-do write accepts more right answers (kids, students, talmidim, everyone ...; sat, came, were ...); .07 review write accepts more vehicles (tractor, taxi, airplane ...).
- .05 teaches four steps everywhere (I do, teach-back, chain slots, done): the fourth, "what it means here", is now modeled. The combine has four allusion choices, its "why" lures are plainly wrong (a shul shaped like a boat; Noach and patience), and its ask says what to tap. The review names one term (figurative language) and lists the three choices.
- .07 edit: one name for the idea ("does not match the first pair") in the NOW line. Its question had to stay four words ("Fix three wrong answers.") because the question and the four 9-word analogies may not pass 40 words (the wordy rule); the picture caption says "Mendy finished four analogies".
- .08 I do answers its counterclaim ("but one bin is enough") and its reasoning reads "we could recycle a lot"; the timeline ask says the essay has six sentences; the opening uses "reasoning" in the choice and the pay-off.
- .06: the edit now also has a word that praises too much ("heroic" to "school"), so "neutral" is not taught as "not negative"; the you-do write says "tribute" and what to praise; the chart columns say "Positive: praises" and "Negative: complains".
- Line edit: quotes around every word talked about as a word, no notes-style lines, full sentences, the same names on every screen; the How to do it boxes use plain allusions as examples ("a real Shimshon", "the wisdom of Shlomo") and no longer repeat the "known for" phrases.
- Two-boy chavrusa pictures on the .05 and .07 teach-back cards.
- Show me (unit file, end-of-file block; the shared bank is unchanged): .08 check 1 wrong choices say "Akiva's claim" and "Akiva's reasoning". Seven questions whose automatic word icons misled (a times sign, a pie for "whole", a rocket for "space", a ruler for "longer", a gift for "gave", a handshake for "share", fire for "fire chief") now show a real library picture instead (TL_PIC_MAP, with a short emoji pic so no word icons are drawn).
- Quality gate (QUALITY_V5=1): 0 fails. As a boy at 1366x768 and 390x844: all four mastered, 0 page errors.
