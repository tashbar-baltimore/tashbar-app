# HANDOFF (master prompt 2.0, Part 6b)

ROW: G-SWITCH (the game is the practice; lock claude/claim-game-G-SWITCH) · WORK BRANCH: claude/work-game-G-LADDER-2 (this one; others below) · GATE REACHED: not a game: doors and ladder work for every game (no gates 1-6; tests and a look as a boy per pull request)

DONE (all live on main unless noted):
- #1272 today's list line IS the game; #1273 nothing locked; #1274 every game in the Pavilion; #1280 teacher can assign a game on Independent Study; #1283 Done-screen door in the core for every game (covers); #1289 review leaves game skills to the game (TLGAME.practises, ycReviewDue_).
- #1278 master prompt 1.4, #1279 COVERAGE.md, #1290 prompt 1.5, #1302 prompt 2.0 (in force), TASTE.md (18 lines).
- OPEN #1291 (branch claude/work-game-G-LADDER-1): staff ladder shows "Practise: <game> (<levels>)" on each rung (gcLadder, StaffHub glLine). Main merged in at 7f6d6f64 after a cancelled (1-hour limit) job.
- OPEN #1298 (branch claude/work-game-G-REVIEW-1): a boy who finished every level gets one review round on his Independent Study list every 7 days (GC.REVIEW_GAP).
- OPEN #1301 (branch claude/work-save-credits): CLAUDE.md "Save credits; never start over".
- THIS BRANCH (no pull request yet, built on G-LADDER-1): the lesson's "Practice game" button opens a round on that lesson's rung (TLGAME.rungLevel, data-skill on the door). Screenshots at commit ffa8b77f (1366 and 390 px, Times 3 round after the 3-4-6 lesson); removed in 50e2d271.

NEXT:
1. When #1291 is live: merge origin/main into this branch, delete this HANDOFF.md, open "Games on the ladder: the lesson's Practice game button opens that rung's level" (link the ffa8b77f pictures), subscribe, HQ LOG note when live.
2. When #1298 and #1301 are live: HQ LOG note each.
3. Prompt 1b step 3: the staff shelf (staff portal, Curriculum, by skill), then move the old math-fact practice for MATH.OPS.L03.03, L04.01, L04.04-06 there with a test that no boy is offered it; first check the Kodesh Quest Times Tables land (src/KinderKriyah.html, packs/KodeshQuestPage.html) for the same facts.
4. B11 for The Sky Bridges is already true (A, S -> L03.03; M1-3 L04.04; M4-6 L04.05; M7-9 L04.06; MX L04.01; D1-2 L04.02, in MATH_K8 order); the G-KIT gamecheck.js will test it for every game.

DECIDED:
- The game opens straight into a round on the rung's level he may play (working, else built, mastered, placed); a level he has not reached opens his trail instead.
- Review leaves to the game only skills in a game's `skills`/`masters`; division (L04.02, evidence only) stays in review.
- Old practice is moved, never deleted; teaching lessons stay on the boys' path.

OPEN: HOS QUESTIONs in docs/games/HOS-QUESTIONS.md (My Kingdom under Learn; My Joke Book in the Pavilion).

RUN: node -e "const g=require('./tests/lib/games.js');Promise.resolve((g.server||g)()).then(r=>console.log(r.fails))" ; page checks through the scratch tool pagetest.js (tests/lib/games.js page, tests/lib/classesbucket.js); GitHub runs the whole kit.
