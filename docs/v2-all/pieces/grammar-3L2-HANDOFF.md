# HANDOFF: seat 3L2 (Grammar, Level 3)

Session: session_01Ub8m76eSfsGb8Ae9A7Pv6T from 2026-12-16 20:10 UTC (took over from session_01BjE2DdT899YcWXEPcMi1ob, quiet 3 hours) (PROMPT-V4). Level split: `docs/v2-all/pieces/core-grammar.md` ("Level split"): 3L Level 2 + gr-unit.js, 3L2 Level 3, 3L3 Level 4-5.

## Done
- **Batch GRAM-G3-A (g3-1 .. g3-5), review asked 2026-12-16** (LANES review queue). All five: Done at 1366 (all right) and 390 (with misses), 0 fails;
  audit.py: every rule met but the independent review. Looked at hook, big moment, Done (1366) and the big moment / practice at 390.
  - g3-1 GRAM.L03.01 fragments: what is missing (subject or predicate), add it. g3-2 GRAM.L03.02 statement or question; move the helper word to ask.
  - g3-3 MECH.L03.01 capitals (start, I, names) and end marks (game half: The Case Files). g3-4 GRAM.L03.03 commands: the hidden you; command or fragment.
  - g3-5 GRAM.L03.04 exclamations: calm or strong (every end-mark item says how it is said); How...? and How...!; the four kinds.
  - program.json `lesson` + `game` lines for the five codes; mk.py run.

## Next (exact)
0. **(20:30 UTC, new holder) GRAM-G3-AB-FIX notes being fixed:** DONE: g3-5 (4) and g3-6 (1) exclamation decoys are now questions
   ('Is the cake tall'), never a plain statement (MISTAKES 50); every 'Command or fragment?' / 'Command or exclamation?' /
   'Sentence or fragment?' / 'Does it tell or ask?' ask is 'What is it?', and the third choice is right at least once in practice
   and once in the check (g3-1 'Nothing: it is whole' x2, g3-3 x1, g3-4 'a question' x2, g3-5, g3-6 x2, g3-7, g3-9 'Both are whole'
   x2 and 'a question' x2, g3-10 x2); hook points g3-1, g3-4, g3-9 as whole sentences ('Number 1 tells ...', '"In the hay" is a
   fragment.'); g3-2 last why names both others. 18 OK, 0 fails (g3-1..7, 9, 10). DONE (21:00): all 36 two-person Who's right?
   outside Together in g3-1..g3-15 now have a third person with a real slip (`c:`); g3-2 mixed adds 'The little white bunny hid.'
   (Nothing: it is whole is right); g3-7 'The lantern gave off a warm light' (lantern right). Also g3-11..15 asks renamed (no two kinds) and fragment/no-predicate/question/noun-count
   choices right once. 30 OK, 0 fails. GRAM-G3-AB-FIX2 ASKED in LANES (21:40). NEXT: while it waits, review another seat's oldest
   unreviewed batch (never own); after it passes, batch 4 (item 2 below).
1. GRAM-G3-C **passed** (2L0, `grammar-g3-c-2l0.json`); its small notes are done (g3-12 teach 3 shows two joined sentences; g3-15 'Pick where Hop sleeps', hookb 'name things'). CHANGES lines written.
2. **Waiting: GRAM-G3-AB-FIX** (rules 12/14 re-review of passed g3-1 .. g3-10). While it waits: no new lessons; review the oldest unclaimed batch not built by 3L2 (done so far: GRAM-G2-B-FIX, L1-MATH-A, GRAM-G4-C, L1-MATH-D).
3. **Batch 4 being built while GRAM-G3-AB-FIX2 waits (ask its review only after FIX2 passes).** DONE: g3-16 (GRAM.L03.13 concrete/abstract, Pickle the turtle story; program.json, half.js, test list, mk.py; 2 OK). g3-17 (MECH.L03.04 proper nouns, 2 OK; big steps carry from/to so Done shows the fixed lines). NEXT: g3-18 GRAM.L03.14 singular and plural, then g3-19, g3-20.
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
