# HANDOFF: seat 3L2 (Grammar, Level 3)

Session: session_01Ub8m76eSfsGb8Ae9A7Pv6T from 2026-12-16 20:10 UTC (took over from session_01BjE2DdT899YcWXEPcMi1ob, quiet 3 hours) (PROMPT-V4). Level split: `docs/v2-all/pieces/core-grammar.md` ("Level split"): 3L Level 2 + gr-unit.js, 3L2 Level 3, 3L3 Level 4-5.

## Done
- **Batch GRAM-G3-A (g3-1 .. g3-5), review asked 2026-12-16** (LANES review queue). All five: Done at 1366 (all right) and 390 (with misses), 0 fails;
  audit.py: every rule met but the independent review. Looked at hook, big moment, Done (1366) and the big moment / practice at 390.
  - g3-1 GRAM.L03.01 fragments: what is missing (subject or predicate), add it. g3-2 GRAM.L03.02 statement or question; move the helper word to ask.
  - g3-3 MECH.L03.01 capitals (start, I, names) and end marks (game half: The Case Files). g3-4 GRAM.L03.03 commands: the hidden you; command or fragment.
  - g3-5 GRAM.L03.04 exclamations: calm or strong (every end-mark item says how it is said); How...? and How...!; the four kinds.
  - program.json `lesson` + `game` lines for the five codes; mk.py run.

## 2026-12-17 03:20 UTC: session_01BjE2DcciZxfKEVDuXGmmGw holds 3L2 (PROMPT-V6; came from REV4, reviewed GRAM-G4-F-FIX and MATH-L6-B; never reviews g3 grammar it builds)

## Next (exact)
- 2026-12-17 18:40 UTC (session_01AAtYymbH9hP9MDBkmDMw4e, took 3L2 over from this HANDOFF, quiet since 14:48; PROMPT-V6 seat 2; 2L and 3L were taken). Level 3 split with 3L written in `core-grammar.md`: **3L2 builds rows 26-50 (g3-26..g3-50), 3L rows 51-72.**
  DONE: (1) the half done: g3-24 SHARED FACE fixed (Shimon -> Eli, Shmuli: cast pictures); g3-1..25 after the MISTAKES 85 rotation: 50 OK, 0 FAIL at 1366 and 390. (2) BATCH 6 BUILT by the plan below: g3-26 singular possessive (The Blue Clues), g3-27 plural possessive (Shaul Can Draw), g3-28 apostrophes (Shmuli's book, game The Case Files, Coming soon), g3-29 verbs (The Little Red Ship), g3-30 action verbs (Rain on the Sukkah; half.js -> Switch Yard N4, which lists GRAM.L03.23). program.json lines, test list (product 4), mk.py. Each header lists its breaking words and its two-right test. gr-check right-longest 0.07-0.29; choices.js, focus.py clean; whocheck: Dovid, Naftali, Chaim, Avi, Dovid (0 windows).
  Decisions: (a) owners are pinned by count in every item ("(one donkey)", "Two cats share a bed.", a show line), since boy's and boys' are both right English; (b) g3-28 sort cards are meanings ("the hats of two boys"), so the mark is never on the card (MISTAKES 7c); (c) g3-29: things-and-actions words (splash, nap, hug, yawn, wish) only inside a sentence where they are things; (d) g3-30: think, wish, hope are action verbs (her book); feel, look, taste, have, know never used; build decoys are never is/was/were.
  18:55: G2ONLY g3-26..30 10 OK 0 FAIL (1366, 390 with misses); screens looked at (hook, Who's right? at 390, the g3-28 sort at 390, the g3-27 note taps, the g3-29 verb build, Done with the sukkah list); audit 357 of 367 (did not go down; the 5 wait only on review); GRAM-G3-F ASKED in LANES. NOW (review gate): build nothing new; review the oldest queue batch I did not build; when GRAM-G3-F comes back, fix every point, MISTAKES lines, CHANGES two lines; then batch 7 (g3-31..35).
  (old) EXACT NEXT STEP: when the G2ONLY run of g3-26..30 is 0 FAIL at both sizes: look at the screens (hook, a teach, the big moment, Done) at 1366 and 390, audit on these 5 pages, audit.py, mk.py, check the meets-the-rules count did not go down, then ask ONE review in LANES as GRAM-G3-F: g3-26..30 AND the rotation/face fix in g3-1..25 (whocheck 0 windows; only the Together Who's right? names changed). Then (review gate) review the oldest batch I did not build. After it passes: batch 7 = g3-31..35 (MECH.L03.08 quotation marks and colons in time, GRAM.L03.24 present tense, L03.25 agreement, L03.26 past tense, MECH.L03.09 abbreviations and titles).
- 2026-12-17 19:20 (session_011PPoh4jKpjcEYdBV1QDTVD, took 3L2 over, quiet since 04:40; also holds 3L): GRAM-G3-E-FIX PASSED (bjtx), its CHANGES lines were written by FIX4. REV3's MISTAKES 85 finding DONE: the Together Who's right? of g3-1..25 rotates Avi, Dovid, Naftali, Chaim (names swapped inside each item, so pictures and why/pay stay with their person); `node docs/v2-all/program/whocheck.js` shows 0 windows for Level 3. NEXT (exact): G2ONLY g3-1..25 at both sizes (after the rotation), then ask it as a small re-review GRAM-G3-ROT (only once 3L's GRAM-G2-F is back: one batch waiting per builder). Then build batch 6 by the plan below.
- Plan for batch 6 (rules checked against breaking words BEFORE building; 2026-12-17, session_011PPoh4jKpjcEYdBV1QDTVD):
  - g3-26 singular possessive (GRAM.L03.20): "One owner: add 's (the dog's bone, Eli's hat)." Breaks: names that end in s (Chris's / Chris') are written two ways: no owner name ends in s; its (no apostrophe) is a pronoun: never a card; every owner blank names its owner and how many ('(one boy)', MISTAKES 64); 'cats' (more than one) vs 'cat's' (belongs to) is the decoy pair.
  - g3-27 plural possessive (GRAM.L03.21): "More than one owner and the word ends in s: add only ' (the boys' room). It does not end in s (men, children, geese): add 's." Two screens, one point each. Two-right: 'the boy's room' and 'the boys' room' are both right English, so every blank says how many owners ('(Two boys share it.)'); never 'peoples' or 'childrens''.
  - g3-28 apostrophes in possessives (MECH.L03.07): sort plain plural (no ') / one owner ('s) / more owners (s'). Two-right: 'The dogs bark.' and 'The dog's bark.' both make sense: every card is a whole phrase with what is owned ('the dogs' bowls'), and plain plurals have no owned thing after them; no it's/its.
  - g3-29 verbs (GRAM.L03.22): "A verb tells what the subject does or is." Breaks: words that are nouns and verbs (run, walk, jump, play: 'a long walk') never as a card alone, only tapped in a sentence where they act; no -ing words used as nouns ('Running is fun'); helping verbs (is running) wait for a later lesson: in this lesson tap one-word verbs only.
  - g3-30 action verbs (GRAM.L03.23): "An action verb tells what someone does: run, think, smile." Thinking words (think, know, wish) ARE action verbs (true in her book: say so on a screen); being verbs (is, are, was) are the decoys; seem, become, feel, look (both ways) never on a card.
  Stories not used yet in Level 3: check `grep -oh "/pics/[a-z0-9-]*" v2/app/grammar/g3-*.js | sort | uniq -c`.
- Batch 5 (GRAM-G3-E) = g3-21 GRAM.L03.16 irregular plurals and group words (DONE 04:40, creek/badge story + geese photo; half.js -> Switch Yard P2; 2 OK), g3-22 GRAM.L03.17 spelling plural nouns, g3-23 GRAM.L03.18 special nouns, g3-24 MECH.L03.06 commas, g3-25 GRAM.L03.19 combining sentences. g3-22 DONE (2 OK, gr-check 2/25, choices clean). g3-23 DONE (bedtime g1-reads story; 2 OK, gr-check 6/26, choices clean). g3-24 DONE (commas: city-state, greeting, closing; g3-clock letter story; 2 OK). g3-25 DONE (snowman; big moment = 4 joins so Done shows 4). Batch run 10 OK 0 fails; audit 302/307 (5 wait only on review). GRAM-G3-E ASKED in LANES. NEXT (exact): wait for the GRAM-G3-E review (build nothing new, review gate); fix every point; then two CHANGES lines; then batch 6 = g3-26.. (her book 31-35: singular possessive, plural possessive, apostrophes, possessive nouns, verbs). Each: header break-test, two-right test on every item, gr-check, choices.js, G2ONLY run, look at hook + big at 390.
0. GRAM-G3-AB-FIX2 **passed** (1L2, `grammar-g3-ab-fix2-1l2.json`; all fifteen, 0 wrong). Its small note done: g3-4 mixed now has 'What is missing?' with each of the three choices right once (Slid off the table. / The big wooden spoon fell.).
1. GRAM-G3-C **passed** (2L0, `grammar-g3-c-2l0.json`); its small notes are done (g3-12 teach 3 shows two joined sentences; g3-15 'Pick where Hop sleeps', hookb 'name things'). CHANGES lines written.
2. (Old wait for GRAM-G3-AB-FIX: over, passed.) Reviews done for others while waiting: GRAM-G2-B-FIX, L1-MATH-A, GRAM-G4-C, L1-MATH-D, WS-G5-E.
3. 2026-12-17 03:25 (session_01BjE2DcciZxfKEVDuXGmmGw): **g3-20 built** (MECH.L03.05 punctuating the four kinds; Bear on the Stairs, g2-bear pages; program.json lesson line, test list, mk.py). New past g3-5/g3-6: the marks fall off a run of words; he taps the last word of each sentence, then marks each by what it does; every feeling-decided mark says how it is said; question items say whisper/softly on purpose (a question takes ? however said). gr-check: longest 3 of 25; choices.js clean; focus.py nothing; 2 OK. Game: The Case Files (Coming soon, as program.json; the Switch Yard K4 line asks the kind, not the mark). g3-16..20: 10 OK 0 fails; audit 276/287 (each meets every rule but the review). **GRAM-G3-D asked 03:28; PASSED 04:10 (1L2, `grammar-g3-d-1l2.json`, all 4s); its 3 notes fixed 04:25 (g3-17 Shabbos 'a day'; g3-16 'showed/saw courage' to 'had/has/spoke with', also g3-19 mixed; g3-20 'after the'), 8 OK 0 fails; CHANGES lines written.** (old:) NEXT (exact): the review gate: while GRAM-G3-D waits, build nothing new; review the oldest batch this session did not build (never g3-16..20), or fix notes when GRAM-G3-D comes back (fix every point, MISTAKES lines, sweep g3-1..20). After it passes: batch 5 from program.json after MECH.L03.05 (GRAM.L03.16 ..), CHANGES.md two lines.
   Before: **Batch 4 (GRAM-G3-D) being built; FIX2 passed, so ask it when all five are done.** DONE: g3-16 (GRAM.L03.13 concrete/abstract, Pickle the turtle story; program.json, half.js, test list, mk.py; 2 OK). g3-17 (MECH.L03.04 proper nouns, 2 OK; big steps carry from/to so Done shows the fixed lines). g3-18 (GRAM.L03.14 singular/plural, Robot Rabbit story, 2 OK). g3-19 (GRAM.L03.15 y to ies, cupcake story, 2 OK). NEXT: g3-20 MECH.L03.05 punctuating the four kinds; then checks on g3-16..20 and ask GRAM-G3-D.
   Original plan: batch 4 (program.json after GRAM.L03.12: GRAM.L03.13 concrete and abstract nouns, MECH.L03.04 capitalizing proper nouns, GRAM.L03.14 singular and plural, GRAM.L03.15 plurals y to -ies, MECH.L03.05 punctuating the four kinds; new story from art/CATALOG.md, e.g. g2-turtle or g2-robot). Build to RULES.md 11-14 from the start: 3 choices, hook pair + point, capitals.
4. Checks before a push (scratch tools, rebuild if gone): right choice longest in at most a third of picks; no 2-choice counted pick; teach highlights printed from PV.WTOK tokens; every pick-one build has its alt; `python3 docs/v2-all/program/focus.py`.

## Batch 3 decisions (for the reviewer)
- g3-11: two predicates, one subject, joined with and, no comma; "one or two predicates" includes compound-subject sentences (Dov and Eli waved: one), so "and" alone never decides.
- g3-12: "subject part" / "predicate part" so two names or two actions stay one part; joined sentences are shown with their comma (they must be written right).
- g3-13: and = one more thing, but = a turn, or = a choice; every but item has a clear turn (not, nobody, wanted ... but); "fits best" in the question. The comma is a tile he places.
- g3-14: "does it need a comma?" sentences shown with no comma at all; simple builds carry a ',' decoy; the test: cover the joining word, a whole sentence on each side?
- g3-15: no pronouns as nouns (we, he); no words that are nouns and actions (camp, light); "walked home" avoided (home not a noun there); names are nouns.

## Batch 2 decisions (for the reviewer)
- g3-6: every end-mark item says HOW it is said (softly, shouts, in fear, with joy); command-or-exclamation picks show only lines ending in !, so the mark never decides the kind; no "please ... !".
- g3-7: subject choices are lowercase phrases from inside the sentence (a capital never gives it); questions only as "Is the ___ ___?" (subject after is), taught in teach 3; decoys include "is the donkey" (taking the helper in).
- g3-8: main word = the person or thing itself; describing words are longer decoys; whole-subject decoys include "+ verb" (taking the action in).
- g3-9: all cards are written as a boy wrote them (capital and period on fragments too), so marks never tell sentence from fragment; joins add no new word except "and" in one pick (Abba sat down and ate ...), said in the why.
- g3-10: no questions (subject moves); predicate decoys include the whole sentence; "will/can/is + action" taught as "a helping word" (teach 3), every such item says the predicate starts at it.

## Batch 2 plan (rules checked before building; story: the barn visit, g1-barn pages)
- g3-6 MECH.L03.02 punctuating commands and exclamations. Rule: a calm command ends with a period; a strong command can end with !
  (Stop! Watch out for the goat!). An exclamation shows feeling (! too). Check: same words calm or strong, so every end-mark item says HOW it is said (as g3-5).
  Break-test: "Please pass the corn!" (polite + strong: rare; avoid please with !), "Look!" (fine), "Help!" (fine), "Come here." (calm), "Hurry!" (fine).
- g3-7 GRAM.L03.05 subjects. Rule: the subject tells who or what the sentence is about; most of the time it does the action (3L's wording, review-approved).
  Break-test: commands (hidden you: say so), questions ("Is Hop hungry?" subject after is: teach it, Lesson 2 moved the helper),
  "There is a goat." (avoid there is/are), passives "The corn was eaten by the goat." (avoid), "The goat is soft." (is: about, not doing: that is why "most").
- g3-8 GRAM.L03.06 multiword subjects: the whole subject can be many words (The tiny baby goat) or joined with and (Eli and Shmuli).
  Tap every word of the subject; find the main word (goat). Break-test: "Zeidy's lantern" (possessive, not taught: avoid), "a goat and her baby" ok.
- g3-9 GRAM.L03.07 complete sentences and fragments, deeper than g3-1: a fragment often belongs to the sentence next to it ("Hop hid. In the hay." ->
  "Hop hid in the hay."). Join or add. Break-test: "Because it was dark." (because-fragments are Lesson 34: avoid), "When Zeidy came." (avoid).
- g3-10 GRAM.L03.08 predicates: the predicate tells what the subject does or is; tap every word of it; find the action word.
  Break-test: "The goat is soft." (is: say "does or is"), "Eli can see it." (helper + verb: the predicate starts at can, not at see: 3L's g2-5 fix),
  "Eli quickly ran." (quickly in the predicate).

## Decided, and why
- Files `v2/app/grammar/g3-N.js` + `.html`; engine `gr-unit.js` unchanged (3L owns it). `game: { game, skill }` in each lesson's data; the Switch Yard and
  the Case Files have no Level 3 lines yet, so the stage shows "Coming soon" (waits on seats 3G / 3G2).
- The grammar engine does not shuffle pick choices: the right one's place is varied by hand; the right one is the longest in at most 2 of a lesson's
  20-28 picks (checked with `node /tmp/.../longest.js`, a 1-char difference counted as equal). Label sets are equal length: subject/predicate
  "Who or what (the subject)" / "What happened (predicate)"; end marks shown as the marks themselves (. ? !).
- Decoy build tiles make a fragment or a wrong mark, never another right sentence for the task ("licking", "cracked", "."), and an own-line step accepts
  every right choice (alt).
- Sort cards in "four kinds" and "question or exclamation" sorts have no end marks, so the mark never gives the answer (MISTAKES 7c).
- Every end-mark item where the feeling decides the mark says how it is said ("Abba says it calmly:"), so it has one right answer (MISTAKES 4).
- Command/fragment items never use a verb whose past form is the same (cut, put, shut, set, let, hit): "Put the cake away." could be either.

## Open problems (not this seat's files)
- gr-unit.js Done screen has a house emoji ("At home"); MISTAKES 10 says no emojis (asked 3L in core-grammar.md).
- At 390 a tap-the-words sentence can wrap its period to the next line (". then hop"): pv.js inline findall (asked 3L in core-grammar.md).

## Checks
`G2ONLY=grammar/g3-1,grammar/g3-2 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (about 40 s a lesson);
audit: add `STDAUDIT=<file>` then `python3 docs/v2-all/program/audit.py <file>`; `python3 docs/v2-all/program/mk.py`.

## Note from FIX2 (2026-12-16)
`node docs/v2-all/program/choices.js -v` lists, for your lessons, the third choices added for rule 12 that are never the answer (MISTAKES 47): make each one right at least once in practice and once in the check, or turn the ask into "tap every ...". Report: `docs/v2-all/CHOICES.md`.

## Note from FIX4 (2026-12-17 06:45 UTC, session_01BjtXCQkc7QuAiGgQWgEtM8; 3L2 quiet since 04:40)
GRAM-G3-E came back from REV5 (3 wrong answers). FIX4 fixed every point in g3-21, g3-23, g3-24, g3-25 (see the GRAM-G3-E-FIX row in LANES; MISTAKES 89) and asked the re-review. When it passes: the two CHANGES lines, then batch 6 (g3-26..) as your NEXT says. Nothing else in your files was changed.
