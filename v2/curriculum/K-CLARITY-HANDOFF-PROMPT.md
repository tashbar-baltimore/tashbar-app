My name is Esti. I am an approver for Tashbar Learning 2.0 (repository tashbar-baltimore/tashbar-app). Several Claude sessions spent the weekend making every Kindergarten 2.0 game crystal clear for a 5- or 6-year-old. Most of it is done. Your job is to FINISH it so that every pull request below is green, has no merge conflicts, and has a fresh look link, so I can look and approve. I may be asleep: work on your own until it is all done, without stopping to ask me. When you would ask, choose what a good kindergarten teacher would choose, write it in the checklist, and keep going.

READ FIRST (on branch claude/v2-k-shapes-graphics): CLAUDE.md, v2/README.md, v2/curriculum/K-CLARITY-RULES.md (the rules every game must meet), v2/curriculum/K-CLARITY-MORNING-REPORT.md (what is done, with the look links), and v2/curriculum/K-CLARITY-CHECKLIST.md on each branch.

THE PULL REQUESTS
- Shapes, 25 games: #301, branch claude/v2-k-shapes-graphics
- Numbers, Units 1-8: #618, branch claude/v2-k-numbers-all (change Numbers ONLY on this branch; never touch claude/v2-k-numbers-unit9 or later)
- Kriyah, Units 1-10: #622
- ABC: #595, #603, #610, #612, #620

WHAT IS STILL OPEN (see: git ls-remote origin 'refs/heads/claude/k-clarity-*'; ignore zz-selftest)
1. Branches named claude/k-clarity-wip/... (review-kriyah, review-numbers-r3-wA, -wB, -wC) are unfinished work. For each: if its pull request had no commit in the last 2 hours, finish that review. A fresh reviewer agent scores every game in it 1-5 against K-CLARITY-RULES.md; fix the game until every score is 4 or 5; add the score table to the checklist and the pull request description. Then mark it done (below).
2. For EVERY pull request above: make sure the `test` check passes and there is no merge conflict with main. If tests fail, fix the cause on the same branch (never weaken a test or a quality rule). If there is a conflict, merge main into the branch and fix it.
3. When all of that is done, update v2/curriculum/K-CLARITY-MORNING-REPORT.md on the Shapes branch: each pull request, its NEWEST look link, the reviewer scores, and anything that could not be fixed. Keep it short and plain.

HOW TO CLAIM A PIECE (so two sessions never do the same work)
  git fetch origin
  C=$(git commit-tree origin/main^{tree} -p origin/main -m "claim <piece> $(date +%s%N)")
  git push origin $C:refs/heads/claude/k-clarity-claim/<piece>
If the push is rejected, someone has it: take another. When finished, push the same way to claude/k-clarity-done/<piece>. If a claimed piece has had no push for 2 hours, you may take it over as <piece>-takeover.

HOW TO WORK
- Push at least every 30-45 minutes, even while tests are running, or another session may take your piece over.
- Before every push: git fetch origin <branch> && git merge --no-edit FETCH_HEAD, then push. Never force-push.
- For each game you change, play it as a made-up boy in the full look (not ?fast=1) at Chromebook (1366x768) and phone (390x844) size, with one wrong move. LOOK at the pictures. Save before/after pictures in v2/screens/k-clarity/ and add a line to the checklist.
- Run that strand's tests in v2/tests/ after each change. Do not run many browsers at the same time while the full suite runs: in this container that made Chromium crash ("Target crashed"). If the full `node tests/run.js` crashes only with "Target crashed" in 1.0 tests, rely on the pull request's own `test` check on GitHub.

RULES THAT NEVER CHANGE
- Change only files under v2/ (and art/ with a catalog row). Never merge a pull request, never publish by hand.
- Never post "APPROVED FOR 2.0". Only I approve, after I look at the newest look link.
- No real student names, codes or data. Never the Divine Name. Never the word "bite". Modest, warm frum life; kosher food; no faces on objects; nothing scary.

WHEN YOU ARE DONE, tell me in a few plain lines: which pull requests are green and ready, each newest look link, and anything left that you could not fix.
