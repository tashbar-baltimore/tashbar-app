# 3L4 HANDOFF (grammar Level 6) — read this first

**Seat:** 3L4, session_011PPoh7UJmFiAtz1c1pvYL2 from 2026-12-17 17:52 UTC (PROMPT-V6 afternoon round; took it over, quiet since 06:22). Before: session_019CjfB6JFb5xSfSxYfqSP3S from 2026-12-17 04:42 UTC (PROMPT-V6, new seat). Files: `v2/app/grammar/g6-*`. Never write in g2/g3/g4/g5 files.

## Decisions (and why)
- **Story for Level 6: The Winter Newsletter.** The boys write the yeshiva newsletter about the chesed sale, the coat rack, the Chanukah concert and the book sale in the rain. Pictures from the library, no order needed: `lang-mech7-chesed-sale`, `lang-mech7-coat-rack`, `lang-mech7-choir-concert`, `lang-mech7-red-pen-proof`, `lang-use7-rain-hall`, `lang-use7-red-pen-cut`, `lang-mech-newsletter-desk` (Level 6-8 boys, already checked for 1.0).
- **Who's right? people:** Avrumi, Yehuda, Binyamin (the only grammar CAST names with their own Grades 4-5 card; `Tzvi` and `Nosson` fall back to the Grade 1 Dovid card).
- **Maker (3L's `gr-unit.js`), two backward-safe additions:** `C.per` (items per practice level; Level 6 uses 5, so the ladder is 15, the Grades 6-8 AIM in audit.py); NAMES + Ezra, Yisroel, Menachem, Rosen (so their build tiles keep the capital).
- **Builds on:** Level 5 has no lessons yet, so Level 6 names the Level 4 lesson of the same skill.
- **Game:** program.json says "The Switch Yard (level to come)": the stage shows Coming soon; 3G adds the Level 6 lines.

## Done
- g6-1..g6-5 built (kinds of sentences; fragments and run-ons; compound parts; kinds of nouns; possessives and appositives). Test 0 fails at 1366 and 390 with misses; looked at as a boy (1366: g6-1 all screens; 390: openings, big moments, Done). gr-check clean, focus.py clean, audit 309 -> 309 (the five meet all but the review).
- Two-right pass by a helper: 7 points, all fixed (did decoys, g6-2 fragment rule, g6-3 why, alts, appositive builds start with We, teach highlights). MISTAKES 79-80 added.
- Review GRAM-G6-A asked in LANES (2026-12-17). Came back (REV4): g6-1, g6-2, g6-4, g6-5 Pass, 0 wrong; g6-3 one fix (bare-label Who's right?). Fixed (each boy gives a reason), others checked, MISTAKES 83 added, RE-REVIEW (small) asked 2026-12-17.
- Reviewed for others: SNOW-SLOPES-1-FIX (Pass), WS-G2-D (Needs work: 3 wrong answers, 2 false rules; `docs/v2-gallery/reviews/g2-words-d-3l4.json`).

## Next (exact)
0. 2026-12-17 18:25 UTC (session_011PPoh7UJmFiAtz1c1pvYL2). Realign read at b0487e420 (PROMPT-V6 afternoon, RULES 18, MISTAKES to 95). Finished the half done: g6-6..10 were built at 06:22 with section 4 not done. Section 4 DONE: two-right test on every item; fixes: g6-8 big step 5 decoy 'proud' let him build 'Ezra became our proud writer' (right English with a predicate noun) -> 'thanked'; g6-9 teach 3 'Regular verbs add -ed' -> 'end in -ed in the past' (baked, cried, stopped); teach 1 'with am, is, are, was or were' -> 'with a helper like is or are'; g6-10 teach 1 present perfect 'done by now, or still true' (has been the editor since September); 'no direct object' choice -> 'none' (it was the longest and right 6 times in g6-7); two g6-10 will-have picks -> 'Tap the 3 words of the future perfect' (the 3-word choice was always the longest); today's skill added to every mixed review (MISTAKES 7); g6-5 Together Who's right? now Binyamin (whocheck: 0 windows in Level 6). gr-check 0.19-0.32, no never-right choice; focus.py nothing for g6; 12 OK 0 FAIL (g6-5..10, 1366 and 390 with misses); audit 357 of 362 (the 5 wait only on review). Looked at 390: 'none' picks, future-perfect taps, the staff-page build, the mixed build, both Who's right? (three different boys). A boy sees: Level 6 now goes on past nouns to objects, linking verbs, the principal parts and the perfect tenses, all in the newsletter story.
   GRAM-G6-B ASKED in LANES. EXACT NEXT STEP: while it waits, build nothing new; review the oldest unclaimed batch in the LANES queue I did not build (never g6). When it comes back: fix every point, re-test, MISTAKES, CHANGES.md two lines. Then batch 3 = program.json GRAM.L06.11 on (progressive forms, ...): plan each rule against 5 breaking words first, written here before building.
1. GRAM-G6-A PASSED (re-review FIX4 and another, 2026-12-17); CHANGES.md lines written. Realign read at 2bce9bf86 (MISTAKES 85-86): Who's right? winners rotated in g6-1..5 (Avrumi 4, Yehuda 4, Binyamin 3; 8 OK 0 fails). NOW: build batch 2 below; rotate the right person (no one right twice in a lesson). Review the oldest unclaimed batch I did not build (LANES review queue), or fix notes.
2. When it passes: fix every point, add new kinds to MISTAKES.md, check g6-1..5 for the same mistake, re-run gr-check + test + audit + mk.py, two lines in docs/v2-all/CHANGES.md.
3. Then batch 2: g6-6 direct and indirect objects, g6-7 transitive and intransitive, g6-8 linking verbs (predicate nouns and adjectives), g6-9 principal parts, g6-10 perfect tenses (program.json Grammar grade 6 rows 6-10). Plan each rule against 5 breaking words first (MISTAKES 61: tense choices that are also right).

## Checks
- `node docs/v2-all/program/gr-check.js v2/app/grammar g6-1 g6-2 ...`
- `G2ONLY=grammar/g6-1,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (add G2SHOTS=<dir> for pictures)

## Realign (2026-12-17, user message)
Read PROMPT-V6 sections 1, 2, 5, 6 and RULES 16-17 at hash edccd4b2. Seat stays 3L4 (Level 6 grammar, section 2C). From batch 2 on:
- each lesson fills `game` (g6-1..5 do: switch-yard, skill code);
- at the start of every batch, run the realign git log and read only the diff;
- "done" means seen: one line on what a boy sees at 1366 and 390;
- rules 16-17 (great games, real pictures) bind game seats; lessons use library pictures only (already so).
Reviewed while waiting: CASE-GDIR-2 (Needs work: sfx-paper-1 is not in the built site).

## Batch 2 plan (written while the re-review waits; build only after GRAM-G6-A passes)
Story goes on: The Winter Newsletter (same cast, same library pictures). Rules and their breaking words, checked first:
- g6-6 direct and indirect objects. Rule: 'The direct object gets the action (what?). The indirect object gets the direct object (to whom? for whom?).' Breakers: 'He gave it to Ezra' (Ezra is in a prepositional phrase, not an indirect object: keep 'to' sentences out of 'tap the indirect object' items); 'He told us' (us is the direct object when nothing else is given); 'She made him a cake' is out (no women in pictures, keep men/boys only: 'Abba made us soup'). Every item: one verb, one direct object, at most one indirect object.
- g6-7 transitive and intransitive. Rule: 'Transitive: the verb has a direct object. Intransitive: it has none.' Breakers: verbs that are both (sang, ate, read, wrote, left): the label goes on the verb IN THIS SENTENCE, never on the bare verb; never ask 'Is sang transitive?' alone (MISTAKES 61-style second right).
- g6-8 linking verbs. Rule: 'A linking verb joins the subject to a word that names or describes it.' Breakers: is/was as helpers ('was running'); look, feel, taste, grow, turn, seem are action verbs too ('He looked at the list' is action; 'He looked tired' is linking). Test: swap in 'is/was'; if it still makes sense, it links. Use that test in every How to do it.
- g6-9 principal parts (present, present participle, past, past participle). Breakers: hanged/hung, lay/lie, dived/dove, shone/shined, got/gotten: keep all of these out; use only verbs with one standard past (write wrote written, ring rang rung, bring brought brought).
- g6-10 perfect tenses (has/have/had/will have + past participle). Breakers: time words that allow two tenses ('By noon, we finished/had finished' both pass): every tense choice gets a clue that rules the other out ('By the time Abba came, we ___ already ___' with 'already' AND an earlier event); never offer simple past beside past perfect where both are right English.
