# Prompt for every builder working on 2.0 (paste it whole)

```
ALL OF 2.0 IN ONE SPOT — Head of School, 15 December 2026. This rule wins over any older 2.0 prompt where they differ.

The HoS: "From now on all work that takes place to transfer 1.0 to 2.0 ... in one spot for review in its totality and in its code ... a change that happens can happen to all of them, and it can all be seen at once and understood at once."

THE ONE SPOT
- Code: the branch claude/v2-all in tashbar-baltimore/tashbar-app. Every piece of 2.0 lives there together.
- Review page: /all/ in that app (v2/app/all/index.html). It opens every piece.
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
7. Tell the HoS in one line: "<piece> is in the one spot: /all/ → <link>."

STEP 2 · FROM NOW ON
- Every working step lands in claude/v2-all (merge, build, look, push), at least every 20 minutes, with your card up to date. Nothing 2.0 lives only on a side branch, a pull request or a chat.
- One shared core: lessons use the one lesson stage (v2/app/stage, rules docs/LESSON-STAGE.md) and the one look and button kit. Do not make your own copy of an engine, buttons, colors or the guide. If all lessons need a change, make it once in the core, write it in docs/v2-all/CHANGES.md, and look at every piece on /all/ before you push. If your piece still has its own engine, say so on its card; moving it onto the core is part of its work.
- Going live is unchanged: a piece goes live only from its own pull request to main, after an approver's line (v2/README.md). Keep that pull request the same as your piece in claude/v2-all. Never merge claude/v2-all to main, never post an approval line yourself.
- Reviews: anyone reviewing a piece writes docs/v2-all/reviews/<piece>.md (what works, what to change, ready or not) and links it on the card.
- All school rules still apply: CLAUDE.md, picture rules, no real student data, the checks decide "ready", save credits, never start over.
```
