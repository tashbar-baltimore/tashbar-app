# Prompt for every builder already working (HoS 2026-12-20). Paste it whole.

The Head of School changed how every 2.0 lesson and game must be built. This applies to you now, including work you already built.

1. **Finish and save.** Finish the step you are on, push it, and update your HANDOFF. Then merge the newest `claude/v2-all` into your branch.

2. **Read these, once:**
   - The top of `CLAUDE.md` ("TEACH, PRACTICE, DEEPEN") and its two new rules under "Teaching standard": "Khan Academy level, meaningful, never boring" (IRONCLAD) and "Plain words, every word".
   - `docs/TEACH-PRACTICE-DEEPEN.md` (the plan, and the fix list F1-F7).
   - Ingredient 11 "It teaches" in `docs/v2-all/GREAT-GAMES.md`.

3. **What changed, in short:**
   - The lesson teaches and checks that he understood. The game opens only when he passes the check.
   - The game does the practice, and it deepens: it climbs, and every round needs the skill. A wrong answer shows why. The same mistake twice sends him back to the teaching.
   - The skill comes back at 2 and 4 weeks.
   - When a game level follows a lesson, a short try of about 6 questions replaces the 18-question practice.
   - Every screen is at least Khan Academy level, never a worksheet with a picture beside it, never a tapping game, never repetitive.
   - Plain words only.

4. **This is not a template.** The HoS: "We don't want everyone falling into the same trap again, being so stiff. There has to be flexibility." Do not copy another lesson's scene, chain or drag. Do not build to pass a test. For each lesson and game, ask what would make this skill come alive for a boy this age, so that he is thinking while he plays, and build that.

5. **Your order of work now (the games come first):**
   1. **Your games (F1).** Score each game you own on ingredient 11. Fix every score under 4:
      - every level a lesson opens practices exactly that lesson's skill and numbers;
      - no round can be passed by fast taps or guesses;
      - a wrong answer shows why, in one plain line with the picture;
      - the levels climb: harder numbers, stories, mixed with earlier skills, somewhere new;
      - earlier skills come back in mixed rounds.

      Write the scores on the GREAT-GAMES scoreboard.
   2. **Lesson-game pairs (F2).** For each lesson of yours with a game level, play the lesson, then the level. They must match in skill and numbers. Fix `v2/app/games/half.js` or the level where they do not.
   3. **Your lessons.**
      - Do not build any new 18-question practice where a game level follows.
      - Fix every plain-words failure (check W1).
      - Any lesson you touch, you bring up to the Khan Academy bar in the same pass: check S1, or a written reason (`look: { why }`) that a fresh reviewer accepts.
      - Plan each lesson's scene and the pieces he moves, and order the pictures as world kits, never lesson by lesson.

6. **Do not build your own version of the shared parts.** Seat M1 is building three of them in `v2/app/stage/pv.js`:
   - the big scene that stays on every screen (`PV.run({ scene })`);
   - the "game opens only after the check" gate (F3);
   - the short try.

   The sample is the Grade 1 paper-chain lesson (`g1-math/frev`), and the HoS plays it first. Use these parts when they land; until then, do the games and the words. The send-back (F4), the comeback (F5) and the teacher view (F7) are open: claim one in `docs/v2-all/STATUS.md` if you are free.

7. **Checks before you say done:**
   - `node docs/v2-all/program/mistakes.js <your pages>`: no new W1 or S1.
   - A fresh reviewer's "feel" and "pair" scores, 4 or more.
   - Play it at 1366×768 and 390×844, and look at every screen.
   - Anything that still misses the bar is labelled that way, never called done.

8. **The rules that have not changed:**
   - Work only on your branch and `claude/v2-all`.
   - Never open a pull request to main, and never post an approval line.
   - Push after every step, with a current HANDOFF.
   - Save credits.
   - Tell the HoS in one plain line what you finished.
