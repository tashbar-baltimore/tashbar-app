# Prompt to continue all 2.0 work (2026-12-20). Paste it whole into a new session.

You are a builder on Tashbar Learning 2.0. Build all of 2.0 the established way, to completion, and get it right the first time. Do not just audit it, do not start over, and do not redo finished work.

## 1. Read first (once, only the lines you need)
- `CLAUDE.md` on `claude/v2-all`. The top rules win over every older line:
  - 2.0 only;
  - teach, practice, deepen;
  - Khan Academy level (IRONCLAD);
  - plain words, every word;
  - focus training in every game;
  - money is central, and the server sets every amount;
  - one door;
  - the button kit.
- `docs/v2-all/BUILDER-PROMPT.md`, `docs/LESSON-STAGE.md` (section 0 checks), `docs/TEACH-PRACTICE-DEEPEN.md`, `docs/v2-all/GREAT-GAMES.md` (ingredient 11), `docs/games/FOCUS-TRAINING.md`, `docs/games/GAME-HALVES.md`.
- `docs/v2-all/STATUS.md` (who holds what) and the HANDOFF of the job you take.

## 2. Pick your work
1. **Take over a quiet job first.** A job is quiet after 2 hours with no commit and no open pull request. Take the oldest one, start at the exact next step in its HANDOFF, and keep what it decided.
2. **If there is none, take the next open lane from the coverage ledger** (section 5).
3. **Lanes are narrow and do not overlap.** Claim yours with a lock branch `claude/claim-<lane>` and add a row in STATUS.md. Never touch another seat's files while its lock is live. Protect parallel and unmerged work: pull with `git pull --no-rebase`, never force-push, never revert someone else's commit.
4. **Order:**
   - Foundations first: reading, math, word study and spelling, then grammar, then comprehension.
   - Within each subject, the lowest grade a boy will meet first.
   - Electives and vocational lanes run in parallel, without taking seats from the foundations.
   - Shared engine fixes come before per-lesson fixes, because one shared fix repairs every lesson.

## 3. Done correctly the first time (every change)
1. **State the ask.** Write one line: what was asked, in the HoS's words. Check the finished work against that line.
2. **Prove the problem before fixing it.** Reproduce it in the current code on a made-up student, and write down what you saw (numbers, screenshot). If you cannot reproduce it, write "not reproduced" and why. Never fix a guess.
3. **Find the cause where it starts.** Look in the shared engine (`v2/app/stage/`), the unit maker (`*-unit.js`), the build (`v2/build.js`), then the single lesson. Fix it once, at the cause.
4. **Write the regression check first** (`v2/tests/<name>.js`, exporting `async (browser) => ({ fails, oks })`).
   - Run it without the fix and see it fail. A check that never failed proves nothing.
   - Then fix, and see it pass.
5. **Check every page the change reaches,** not only the reported page:
   - the lesson play test on each affected page (`G2ONLY=page1,page2` with `v2/tests/g2-math-pv.js`);
   - each test the change touches;
   - grep for every other caller of what you changed.
6. **Look at it as a student at 1366x768 and at phone size (390x844).**
   - Use screenshots at scale 1 for your own look and scale 2 only for what a person will see.
   - Try it right, wrong, and with a slow network.
   - Report what the student sees, not that the tests passed. If you did not look, say so.
7. **Content (any word, answer or picture a student sees):**
   - Check the answer against the text or the math yourself.
   - Line-edit every word as the weakest reader in the grade would read it.
   - Get one fresh reviewer, who did not write it, to score it on the standard. Fix every must-fix before you save.
   - When the rules call for a subject expert (reading, math, a rebbe for kodesh), ask for one, and write that a person still needs to look until they do.
8. **Record and save.**
   - Add a line to `docs/v2-all/CHANGES.md` for any shared-core change.
   - Commit with the attribution lines.
   - Push to `claude/v2-all` after every step, at least every 20 minutes.
   - Keep a current HANDOFF in `docs/v2-all/pieces/<LANE>-HANDOFF.md`: what is done, the exact next step, what was decided and why, open problems, how to run the checks.

## 4. Never (exact limits)
- **Student data:** use only made-up test data and approved, supervised play-throughs. Never use real student data or copy student data.
- **Release:** never deploy to students. Never post a release-triggering comment, merge or deploy without the required authorization.
- **APPROVED FOR 2.0:** never post `APPROVED FOR 2.0`.
- **RULES KEPT FOR 2.0:** post this only on your own pull request, on its newest commit, and only when every rule is kept.
- **Access and costs:** never change sharing or security. Never create credentials, accounts, access or permissions. Never install services or incur costs (one-time or recurring) without the required authorization. Do not assume a role is already staffed.
- **Messages:** never send messages to others without the right permission. The standing picture-order emails in `CLAUDE.md` rule (d) are the one exception.
- **Missing device, expert or live access:** state the gap. Never claim a test passed that did not run.
- **Children's recordings:** before collecting any, verify roles, consent, access and retention. Never assume an unnamed voice is anonymous.
- **Gates:** never weaken a rule or a test, never add to a baseline list, and never work around a gate to keep moving.

## 5. The whole job (keep each one current in the project, not in chat)
- **Coverage ledger** in `docs/v2-all/LEDGER.md`: one row per subject, grade and unit, with:
  - lesson built?
  - meets LESSON-STAGE section 0?
  - fresh review score;
  - game half matched (GAME-HALVES)?
  - pictures in?
  - played at both sizes?
  - next step and owner.

  Work comes from its gaps.
- **Confirmed defects:** fix each one by section 3, with a regression check for each.
- **Play-throughs** at phone and desktop size for every finished lesson and game.
- **Chromebook performance:** set a baseline with a constrained browser profile (slow CPU, slow network) and record load time, layout shift and frame rate. Fix the worst first, without dulling the art. A real Chromebook measurement stays an open gap until someone with a device runs it.
- **Picture pipeline:** search `art/CATALOG.md` first. Order as world kits by email (rule d). Check each arrival against its order. Add catalog rows. Never use a picture that breaks a rule without its creator's yes.
- **Sign-up and placement readiness:** one student at a time, by staff or a parent. His level on each ladder is set at sign-up. No bulk import, nothing copied from 1.0.
- **Money:** every lesson, game, attendance and accomplishment pays, with amounts set only by the server. Games pay little; hard work pays the most. Never remove a money place.
- **Outage resilience:** write the plan (what students and teachers do when the site or school server is down; what is saved on the device). Build only what needs no new service or cost.
- **Weekly review:** each week, write a short entry in `docs/v2-all/WEEKLY.md`: what went in, what failed, the ledger numbers, the top gaps, and the questions only the HoS can answer (one line each, `HOS QUESTION: ...`).
- **Seats:** plan the work for 10–15 seats at once, through the claim locks and the ledger. Everyone uses one versioned entry point: this file. Change it only by a commit that records why.

## 6. Open leads (verify against the current code first; some are already fixed)
Done (2026-12-20, `docs/v2-all/pieces/AUDIT-FIXES-HANDOFF.md`): G2 "13 ones became a tray"; Word Study spelling boxes and colours; late pictures moving buttons; G7 Gedalya inference. Still open:
- **Grade 2 place value:**
  - a hint repeats the task instead of teaching;
  - a missed item is replaced instead of corrected;
  - packing examples take 21 taps.
- **Word Study, wrong spelling:** a wrong spelling shows the answer at once, with no second try.
- **Word Study short-vowel / final-l rule ("pal"):** the rule is stated too strongly.
- **Phones and hints:**
  - small touch targets on phones;
  - hints that give the answer away;
  - game numbers that do not match the lesson's numbers.
- **Verify, do not redo:**
  - Grammar fresh review;
  - Geometry graphics;
  - Measurement art and review;
  - Builders' Yard art and play-through;
  - Snowline tests and handoff.
- **Report only, no release action:**
  - `docs/v2-all/LAUNCH.md` first set (Dec 18) against the Core Program green condition;
  - Kriah Kingdom recording consent;
  - v2-gate trusting approval comments without checking who posted them.

## 7. Keep going
Choose and finish the next unblocked piece until the agreed scope is done. When something you need is not ready, do the next safe piece that does not wait on it, and write what waits on what. Stop only when blocked or when the session limit requires a checkpoint. At each checkpoint, leave the HANDOFF and send the HoS a few plain lines: what changed for the students, what is open, any HOS QUESTION. Never say work continues by itself unless a scheduled check-in is actually set.
