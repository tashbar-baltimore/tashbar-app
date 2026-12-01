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
