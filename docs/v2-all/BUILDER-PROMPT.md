# Prompt for every builder working on 2.0 (paste it whole)

**⚡ FAST START, every new builder (Meir 2026-12-22 08:48 ET; COORD measured 13:55 UTC)**
1. **Read first, nothing else:**
   - `docs/v2-all/WORKER-START.md` (one page);
   - the top of `docs/v2-all/MONDAY.md` (MEIR'S DIRECTIVE);
   - the LEDGER "MONDAY" row and the board row of the one job you claim.
   - Not the full history, not old thread context, not the long prompts.
2. **Copy:**
   ```
   curl -fsSL https://raw.githubusercontent.com/tashbar-baltimore/tashbar-app/claude/v2-all/docs/v2-all/program/lane-checkout.sh -o /tmp/lane.sh && bash /tmp/lane.sh ~/job
   ```
   - Measured: 11.5 s, a 225 MB download (about 490 MB on disk with the art), against 3.5 GB+ of history for a full copy.
   - **Already have a copy? Reuse it** (the script will not overwrite it). Refresh it with `git fetch --depth 50 origin claude/v2-all && git rebase origin/claude/v2-all` (1.6 s).
3. **Board work:** read with the GitHub API or line ranges (`gh api repos/tashbar-baltimore/tashbar-app/contents/<file>?ref=claude/v2-all`, `sed -n A,Bp`); push board edits as board-file-only commits.
4. **Link only the rule and the owner handoff your job needs.** Every standard still applies (CLAUDE.md; WORKER-START section 3). Active claims and existing files stay as they are.
5. **Make it visible:** write `lane copy at <base commit>` in your first seat-row update.

- **FIRST (Meir, 2026-12-22): read the "⭐ START HERE: MEIR'S DIRECTIVE, DEC 28 CORE SPRINT" block at the top of `docs/v2-all/STATUS.md`.** Core by Monday Dec 28 is math, word study and spelling, grammar, reading and an app that is easy to use. Its open seats (CHIZUK, GFX-KIT, Z-READ, PAD-KEYS, NARRATION, the game upgrades) are the first jobs to claim. Keep building, and never clear unfinished work.
- **THE ONE BOARD: `docs/v2-all/STATUS.md` on `claude/v2-all`.** Claim, check in and hand off there (its top block: the fields every line needs, the two-hour rule, the POOL in section P). Do not claim in `program/LANES.md`.

- **Teach, practice, deepen (HoS 2026-12-20):** the lesson teaches and checks (the game opens only when he passes), the game practices and climbs, the skill comes back at 2 and 4 weeks; a short try of about 6 replaces the 18-question practice when a game level follows. Plan and fix list: `docs/TEACH-PRACTICE-DEEPEN.md`.
- **Khan Academy level, meaningful, never boring. IRONCLAD (HoS 2026-12-20: "it's very plain, it's very boring ... a lot of words ... I'm positive this mistake is happening everywhere, and the Claude sessions are taking the easiest way each time, and they're letting the lessons pass with just a little picture here and a little nothing here, I need you to write this in as an ironclad rule" and "I'm not saying that every single lesson has to be like this, but it has to make sense ... in the lesson, but it has to be meaningful. It'll be Khan Academy level, at least. And the repetition, the boringness, but and also the lack of learning. It just becomes a tapping game. But yeah, use judgment.").** Binding on every lesson and game, every subject, every grade. The bar is ironclad; how a lesson meets it is judgment.
  - **What we are after, and what we are not (HoS 2026-12-20: "We don't want everyone falling into the same trap again, being so stiff. There has to be flexibility, but you understand what we're trying to accomplish here").** The goal: a boy wants to be in the lesson, and he really learns the skill by doing it. This is not a template. Do not copy one lesson's scene, chain or drag into every lesson, and do not build to pass the test. Ask of each lesson: what would make this skill come alive for a boy this age, so that he is thinking while he plays? Then build that. Two lessons may meet the bar in very different ways; that is good.
  - **At least Khan Academy level.** Each screen looks and feels like Khan Academy Kids: big, drawn, inviting, almost no words. A worksheet with a little picture beside it, or a picture only on the opening screen, never meets the bar.
  - **What he does makes sense and teaches.** He works with the real thing the lesson is about, in a way that fits it: 8 + 5 is 5 links put onto a chain of 8, so he sees 10 and 3 more; a sentence is built from its words; a map is a map he moves on. Usually that is one big story scene he acts on, which grows with every right answer. Use judgment where another way teaches better, but say why.
  - **Never a tapping game.** Every tap or drag is the thinking itself, not a step around it. No tapping for its own sake, no answers he can find by looks alone.
  - **Never repetitive.** The same screen with new numbers, over and over, is boring. The practice changes as it goes (new pieces of the scene, a harder twist, a story turn), and no two lessons in a row feel the same.
  - **Almost no words.** One short line per screen, read aloud. No extra boxes of writing ("The point", "Builds on", side notes).
  - **Real art.** The scene and the pieces he moves come from the world kit or the library (the image account), never drawn in code. A lesson waiting for pieces is labelled "waiting for art", never called done.
  - **The gate.** The MISTAKES test (check S1, `docs/v2-all/program/mistakes.js`) stops the easy way: a lesson needs a scene that grows and at least two acts in every three questions (`PV.run({ scene: { pic, grows } })`), or a written reason a scene does not fit (`PV.run({ look: { why: '...' } })`). The list of old lessons not yet fixed (`mistakes-baseline.json`) may only shrink; no one adds to it. A lesson you change for any reason, you bring up to this bar in the same pass. A fresh reviewer scores "feel" 1-5 from the screenshots and the reason: Khan Academy level, meaningful, not repetitive, not a tapping game. Under 4 is a fail.
  - **Taking the easy way is a rule break.** Reported as one, never as done.
- **Plain words, every word (HoS 2026-12-20: "instructions and all words on the page should be said in the easiest way, the simplest way, in the clearest way. For children, it's not sophisticated, nothing nuanced, nothing silly ... every word has to mean what it means ... not like referencing something, unless that's the lesson itself").** Binding on every lesson and game, every subject, every grade, already built or new.
  - Every line says exactly what to do or what is true, in the plainest words a child in that grade knows. "8 + 6. Put 6 more." Never "Which fast way?"
  - Every word means just what it says: no figures of speech, no jokes or silly lines, no hints at something else, no grown-up names for methods or ideas ("strategy", "fast way", "fact family", "think addition"), unless that word is what the lesson teaches; then it is taught first, with a picture.
  - Ask him to do the thing ("Hop 2.", "Put 6 more.", "Tap the word that rhymes with cat."), never to name how he does it or to talk about the task.
  - It covers everything on the page: instructions, choices, hints, "why" lines, praise lines, titles, level names, the Done line, the at-home line.
  - Test: read each screen as the youngest boy in the grade, who does not read well yet. If he would not know exactly what to do, rewrite it. A reviewer who finds one such line scores "words" 1, and it is fixed before it goes live.


```
ALL OF 2.0 IN ONE SPOT — Head of School, 15 December 2026. This rule wins over any older 2.0 prompt where they differ.

The HoS: "From now on all work that takes place to transfer 1.0 to 2.0 ... in one spot for review in its totality and in its code ... a change that happens can happen to all of them, and it can all be seen at once and understood at once."

DECISIONS (HoS 2026-12-15)
1. Reading: the newest Review Rooms session is the plan for 2.0 reading, Grades 2-8 (review-room/, rules docs/review-room/). The Review Rooms also apply the HoS's notes in docs/v2-all/reviews/reading-hos-notes.md (one story per lesson, a friendly guide that talks to him on every screen, the question in its own card, a big instruction bubble that points, a clear "my turn / your turn" Watch me, no abstract steps, an empty writing box).
2. K Kriyah Unit 8: only the shul version (the one live in 2.0, Units 1-10). The kitchen version is closed. The old K Kriyah unit pull requests are older copies of what is live.
3. Rabbi Khaver is a 2.0 approver, with Mrs. Khaver and Esti.
4. The Math lesson engine is THE lesson engine for every 2.0 lesson: v2/app/stage/stage.js and the Math lesson player (v2/app/g2-math/pv.js, pv.css). The Math builder moves the player into v2/app/stage/ as the shared core and writes how to use it in v2/app/stage/README.md. Every other lesson piece (K Kriyah, K Numbers, K ABC, K Shapes, Grade 1 Math, the Reading Review Rooms, the Extras) moves onto it, one piece at a time, and its card says how far it is.

THE ONE SPOT
- Code: the branch claude/v2-all in tashbar-baltimore/tashbar-app. Every piece of 2.0 lives there together.
- Review page: /all/ in that app (v2/app/all/index.html). It opens every piece. Its look link is on pull request #1479 (a review copy: nobody approves it).
- One card per piece: docs/v2-all/pieces/<piece>.md. Reviews: docs/v2-all/reviews/<piece>.md.
- Read first, once: docs/v2-all/README.md and docs/v2-all/INVENTORY.md on that branch.

STEP 1 · BRING IN WHAT YOU HAVE (today, before any new work)
1. git fetch origin claude/v2-all and your own branch. Merge your newest work into claude/v2-all (git checkout -B v2-all origin/claude/v2-all; git merge --no-edit origin/<your branch>).
2. Conflicts: in your own piece's folders, keep your newest version. In shared files (v2/app/index.html = the Royal Road home, v2/app/all/index.html, art/CATALOG.md, v2/FEATURES.md) keep everyone's lines and add yours. Never delete or overwrite another piece's files.
3. Make sure your piece has a button on /all/ and, if a boy reaches it, on the Royal Road home.
4. Write or update your card, docs/v2-all/pieces/<piece>.md:
   - Piece:
   - What the HoS asked, in his words:
   - Code (folders):
   - Open it: /all/ → <link>
   - Status: building / ready for review / approved / live
   - Shared core it uses (or its own engine, named):
   - Its own pull request to main (if any):
   - Open questions (HOS QUESTION: ... lines):
5. Run V2_OUT=<folder> node v2/build.js, serve the folder (python3 -m http.server), open /all/ and every screen of your piece at 1366x768 and phone size. Fix anything you broke.
6. Push: git push origin HEAD:claude/v2-all. If refused, fetch, merge again, push. Never force-push.
7. Refresh the look link (pull request #1479 shows claude/v2-all-look, a mirror of the v2/ and art/ folders): git fetch origin main claude/v2-all; git checkout -B v2-all-look origin/main; git checkout origin/claude/v2-all -- v2 art; git commit -m "2.0 ALL: refresh from claude/v2-all"; git push -f origin v2-all-look:claude/v2-all-look. (This mirror branch is the only branch anyone force-pushes; never approve #1479.)
8. Tell the HoS in one line: "<piece> is in the one spot: /all/ → <link>."

STEP 2 · FROM NOW ON
- Every working step lands in claude/v2-all (merge, build, look, push), at least every 20 minutes, with your card up to date. Nothing 2.0 lives only on a side branch, a pull request or a chat.
- One shared core: lessons use the Math lesson engine (decision 4; rules docs/LESSON-STAGE.md) and the one look and button kit. Do not make your own copy of an engine, buttons, colors or the guide. If all lessons need a change, make it once in the core, write it in docs/v2-all/CHANGES.md, and look at every piece on /all/ before you push. If your piece still has its own engine, say so on its card; moving it onto the core is part of its work.
- Going live (HoS 2026-12-20: the Royal Road is the front page; lessons go behind it as each one is finished, math first; "rules kept counts as a yes"): a finished piece goes live from its own pull request to main (changing only v2/ and art/), kept the same as your piece in claude/v2-all. When its newest commit passes the test kit and every rule is kept (every docs/LESSON-STAGE.md section 0 check passes, the fresh review on record has no score below 3 and no wrong answer, you looked at it as a boy at 1366 and phone size on its look link), post on it one line: `RULES KEPT FOR 2.0 — <piece>: <checks run, review scores>`. v2-gate then merges it and puts it live. Post that line again after any new commit. Never post it for a piece that still fails a rule, or for someone else's pull request. Never merge claude/v2-all to main; never post an `APPROVED FOR 2.0` line (only an approver's own Claude does, after that approver looked and said yes).
- Reviews: anyone reviewing a piece writes docs/v2-all/reviews/<piece>.md (what works, what to change, ready or not) and links it on the card.
- All school rules still apply: CLAUDE.md, picture rules, no real student data, the checks decide "ready", save credits, never start over.
```
