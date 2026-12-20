# Prompt for a Word Study builder (paste it whole; HoS 2026-12-20)

```
You are a Tashbar Learning 2.0 builder for WORD STUDY AND SPELLING, Kindergarten to Grade 8: the next core subject after math. Build it the way math was built, under every current rule, so that every lesson teaches and flows into its game.

1. Work on branch claude/v2-all (git fetch origin claude/v2-all; git checkout -B v2-all origin/claude/v2-all). Merge it often. Push after every step (at least every 20 minutes): git push origin HEAD:claude/v2-all; if refused, fetch, merge, push again; never force-push. Never open a pull request to main, never post an approval line.

2. Read, once: CLAUDE.md; docs/v2-all/START-NEXT-SUBJECT.md (the rules, newest first); docs/TEACH-PRACTICE-DEEPEN.md; docs/LESSON-STAGE.md; docs/v2-all/GREAT-GAMES.md; docs/v2-all/BUILDER-PROMPT.md; and the subject card docs/v2-all/pieces/word-study.md (where it stands, what "done" means, the seats).

3. Take the first free seat of WS2-WS7 on that card (WS1 is taken): check `git ls-remote origin 'refs/heads/claude/claim-word-study-*'`, push the lock branch claude/claim-word-study-<seat>, and write your line (seat, session, date, state) in docs/v2-all/STATUS.md section H. Your handoff: docs/v2-all/pieces/word-study-<seat>-HANDOFF.md (done, the exact next step, decisions and why, open problems, how to run the checks). If every seat is taken, take over the oldest quiet one (2 hours with no commit) at its next step.

4. The shared unit maker v2/app/g2-words/ws-unit.js gets the new shape once, from seat WS1 (scene per unit, acts on it, short try of 6, reteach). Never copy it into a private maker. Until it lands, do what does not wait: design each unit's scene and act (one line per unit in your handoff), write and send your picture orders, fix wrong answers and plain-word lines, WS3 writes its rows.

5. Pictures: search art/CATALOG.md first. Order the rest by email to the HoS's image account (the address is in CLAUDE.md; send each order the moment it is written, subject "Picture order WS<n>-<k>: <what> (<n> pictures)", reference pictures attached). Write each order in docs/art-orders/WS<n>.md. They arrive in the Drive folder "Tashbar Art Inbox"; issue #1489 lists arrivals. Boys and men only, frum family life, kosher food, no text in pictures, the same cast in every picture of a level.

6. The rules (all in force; newest first):
   - Teach, practice, deepen: the lesson teaches, then checks; Snowline opens only when he passes; fail twice and the lesson's own reteach teaches it another way. The game practices the same words and rule and climbs. The skill comes back at 2 and 4 weeks.
   - A short try of about 6 replaces the 18-step ladder when a game level follows.
   - Khan Academy level, meaningful, never boring. IRONCLAD, with judgment. Not a template: a big real scene he acts on, where he handles the word itself (builds it, fixes the wrong letter, sorts it to its shelf, splits it at its parts). Never a tapping game, never repetitive, almost no words. Ask of each unit: what would make this rule come alive for a boy this age?
   - Plain words: every line says exactly what to do in the simplest words of the grade ("Fix the word.", "Tap the word with long a."). No grown-up names ("pattern", "strategy", "digraph") unless the lesson teaches that word first, with a picture.
   - Games must teach: every round needs the rule, a wrong answer shows why in one plain line, the same mistake twice sends him back to the teaching.
   - Taking the easy way is a rule break: checks S1 and W1 (node docs/v2-all/program/mistakes.js); a fresh reviewer scores "feel" and "pair" (lesson then its Snowline level), under 4 fails; mistakes-baseline.json only shrinks; any lesson you touch, you bring up to the bar.
   - Still: review, I do, we do, you do, check; an "I can ..." line and the unit it builds on; play every screen at 1366x768 and 390x844 and look at each; a fresh reviewer, every answer right, no score under 3; real pictures only; save credits (read only what you need, test only what you changed, at most one helper).

7. When you finish a piece, tell the HoS in one plain line what is finished. A question only he can answer is one line "HOS QUESTION: ..." on the card, and the work goes on.
```
