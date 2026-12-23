# RD78-FIX handoff (seat RD78-FIX, session_011zsETLPEPqzVHRfAgcdjBz)

Taken 2026-12-22 13:55 UTC: RD-BUILD-78 quiet since 03:32 and Z-READ since 06:59 (two-hour rule). Scope: reading r7-2, r7-3, r8-1 (the three Grade 7-8 reading lessons still failing review). Branch claude/hopeful-heisenberg-lwvu4p, merged into v2-all after every step.

## Done
- **r7-2 "How a character changes"**: teaching rebuilt per the HoS review (STATUS F). One walk through The Last Box: Step 1 before (clue "dropped ... with a thud", trait careless), Step 2 the cause and why (his great-zeidy's Chumash: the seforim are his family's), Step 3 after (signal "After that", clue "gently", trait careful, compare). Each Watch me is followed by its Together (tap the clue, pick the cause, Who's right compare). Short try (L1 clue and trait in the story; L2 what changed him in new short stories with every "he" named, plus a Who's right on the why and a start/cause/end sort; L3 a change in him or around him, the boxes-got-lighter mistake, compare). The check is a new story (Ari's Bike), every check item shows the part of the story it asks about. Gone: copy taps ("no sefer", "set every one"), "who shelved the Chumash", the old big moment, mixed review, oops (the short shape). hookb wording fixed.
- **r7-3**: the Together sort no longer lets every "what he does" card start with -ing; L1/check choices all written the same way (no lowercase "no one", no bare capital names); "Tzvi Hirsch says he. Who is he?" / "Moshe says you. Who is that?"; the absurd check decoy replaced.
- **r8-1**: the check no longer repeats an L1 question word for word (new "Which is said as a theme?"); a topic is "what it is about, in a few words" (the cards are longer than two words); "Shloimy's story" for the untitled check story; the absurd hook decoy replaced; the teach step 2 third line has no highlight.
- Checks: `node docs/v2-all/program/mistakes.js -v reading/r7-2 reading/r7-3 reading/r8-1` 0 found; robot (v2/tests/g2-math-pv.js, G2ONLY=...) Done at 1366 (3 stars) and 390 with misses (2 stars), 0 fails; screens looked at.

## Next
1. Fresh review running: `docs/v2-gallery/reviews/rd78-fix.json` (reviewer did not write these). Fix its musts; then the ledger.
2. Open, not this seat's: picture order R78-2 (the Mediterranean map for r8-1) is still open.

## How to check
- `node docs/v2-all/program/mistakes.js -v reading/r7-2`
- Robot: a runner that launches chromium and calls `require('v2/tests/g2-math-pv.js')(browser)`, env `G2ONLY=reading/r7-2 G2SHOTS=<dir>`.

## DONE 2026-12-22 (all three lessons)
- r7-2: rebuilt teaching + review musts + re-review should-fixes. Gate 0 found; robot Done at 1366 (3 stars) and 390 with misses (2 stars). Fresh review `docs/v2-gallery/reviews/rd78-fix-2.json`: correctness 5, teaching 4, words 4, feel 4, Ships, no musts.
- r7-3, r8-1: Ships in `docs/v2-gallery/reviews/rd78-fix.json`; r8-1 step 3 line now "a topic is said in a few words".
- Open shoulds (not required): r7-2 check leans on similar start/end items; teach step 2 tells the why instead of letting him find it.
- Waits on: a person's look at 1366 and phone (the 2.0 approver), then approval. Nothing goes live without it.

- 2026-12-23 11:08 UTC, routed by COORD from Dot's independent QA (06:00 ET, played the opening and the first Watch me only, not the whole skill or game): **reading/r7-2 "The Last Box"** is much stronger (24 tasks, not over 40; real before / cause / clue models). To fix: (1) the first Watch me keeps old answers pinned over the new example ("He drags his feet and sighs", porter/sport) while the van box drop is being modelled: clear the stale notes when the example changes; (2) use fitting existing art there (no new pictures can be made now); (3) ask the warm-up only after the text it needs has been shown; (4) join the three warm-ups where that loses no teaching. Owner of r7-2 (this handoff's seat, or a free builder under the 2-hour rule) fixes on its branch, replays at 1366 and 390, and asks for a fresh look; the kept pass (457c897dd) stays until then.

## FIX-R72 (session_011zsETGENyZkiAU3QYzCzpR, 2026-12-23 14:08-14:40 UTC; built none of r7-2 before; two-hour rule)
Dot's 4 QA points, all fixed:
1. **Old answers pinned over the first Watch me:** new opt-in `scene.clear` in `grammar/gr-unit.js`: the note starts empty at each Watch me, the practice and the check (r7-2: `/^(teach\d|practice|check)/`); an empty note draws no paper. Ari's check no longer shows Binyamin's lines.
2. **Fitting existing art:** new opt-in `scene.pics` in gr-unit.js (picture per screen). The opening question, the warm-up, Watch me 1 and its Together show Dot's `rd7-shul-moves` (the same boys loading the van; Binyamin in the green jacket lifts a box of seforim), with no note over him; from Step 2 on, `rd7-last-box`.
3. **Warm-up before its text:** the opening question had no text ("Which shows he does not want to help?"). Now it shows the two hook lines and asks "What will this story show?" (how Binyamin changes), so it also no longer gives away Together 1's answer (dragged, sighed).
4. **Three warm-ups:** now the opening question + one warm-up ("Port can mean carry. Tap every word where it does": porter, transport; sport is the trap). The rules allow 1 review when a game follows.
Other lessons are unchanged (both options are opt-in; g3-3 and r7-3 replayed FAILS 0).
Checks: robot r7-2 at 1366 (3 stars) and 390 with misses (2 stars) FAILS 0; mistakes.js 0; audit 772/772; every screen looked at on contact sheets at both sizes (emulated Chromium, not a Chromebook).
**Open:** a fresh look by a session that did not fix it, then `look.js add` and remove the r7-2 row in `needs-fix.json`. Base v2-all 7676cc022.
