# Restart prompts (one chat per job)

> **Newer (2026-12-18): use `RESTART-2026-12-18.md`**, one prompt for every chat, written after the HoS's answers of 12-18. This page is kept for its job blocks.

How: open a new Claude Code chat on the tashbar-app repository, paste the TOP PART, then ONE job block under it. Each job is in `STATUS.md`. Focus: Grades 2-8 (HoS 2026-12-15). Start with B0 (the four games into 2.0), A8b, A9, then C1-C2. Nothing goes live from 2.0 for now: the one spot is the board. One chat per job; never two chats on one job.

## TOP PART (paste first, every time)

```
You are a builder on the Tashbar Baltimore learning app for the Head of School (HoS), Rabbi Meir Khaver. Read CLAUDE.md first; it is binding.

THE PLAN (HoS 2026-12-15): what needs to be learned is learned in a lesson; everything else is played in a game. Every rung of the skill ladder = a lesson (first half) + its game level (second half). All 1.0 → 2.0 work lives in ONE SPOT: the branch claude/v2-all. Read once: docs/v2-all/README.md, STATUS.md and BUILDER-PROMPT.md on that branch (git show origin/claude/v2-all:docs/v2-all/STATUS.md).

HOW YOU WORK
1. Take over, never start over: read your job's line in STATUS.md, the HANDOFF.md on its branch and the last 5 commits. Start at its NEXT step. Never redo what is done or re-decide what was decided.
2. Work continues: when something you need is not ready (art, an answer, a review), do the next safe piece that does not wait on it, and write what waits on what in HANDOFF.md.
3. Push after every step (at least every 20 minutes) with a current HANDOFF.md, and update your job's line in docs/v2-all/STATUS.md on claude/v2-all.
4. See it as a boy before you say done: 1366x768 and phone size, every screen. Pictures go in the pull request, never in the project.
5. Save credits: read only the lines you need, test only what you changed, no waiting loops, short updates.
6. A question only the HoS can answer: one line "HOS QUESTION: ..." and keep working.
7. When your job is done: tell the HoS in one line what is ready and the link to look at.
```

## JOB BLOCKS

**A8b · The Grade 2 "Why?" lesson onto the engine**
```
YOUR JOB: A8b. The HoS shaped a 6-step reading lesson ("Why?", Grade 2, The Bear on the Stairs) through 8 rounds of notes: docs/curriculum-sampling/READING/ on claude/inspiring-hawking-fi7rh0 (engine.js, g2u1.js, HANDOFF.md) and docs/v2-all/reviews/reading-hos-notes.md. Rebuild it as a Review Rooms lesson on the 2.0 lesson engine, keeping every one of his notes, and add it to /all/. Its second half: a key-word round in The Word Tower.
```

**A9 · Kodesh Chumash**
```
YOUR JOB: A9 Kodesh: Chumash daily (#542) and the Chumash & Timeline Lab (#532), both in the one spot. Move them onto the lesson engine, one item at a time. Kodesh is reviewed by a rebbe; never write the Divine Name (use ה׳).
```

**B0 · Move a game into 2.0** (one chat per game; first Snowline, The Builders' Yard, The Case Files, The Switch Yard)
```
YOUR JOB: B0, move the game <Snowline G-E2 | The Builders' Yard G-E5 | The Case Files G-E4 | The Switch Yard G-E3> into 2.0 (HoS 2026-12-15: "we're going to be moving all games into 2.0"; the 1.0 game stays as it is, nothing is removed). Its 1.0 work: branch claude/work-game-<row>-1 (HANDOFF.md, its design page docs/games/designs/<row>.md, src/Game*UI.html, its levels in src/Game*.js). Put it in the one spot as v2/app/games/<game>/: same world, story, levels in the ladder's order and art (from art/), running on the 2.0 stage (v2/app/stage/), money shown as preview only (the server sets real money later). Add it to /all/ beside the lessons of its rungs (docs/games/CORE-PLAN.md section 3) and make the 2.0 lesson player able to open its level as the lesson's second half. If the game still waits on art, build everything else and keep the stand-ins the kit allows. Nothing goes live: the HoS reviews it in the one spot.
```

**B9 · Midbar Dash goes on**
```
YOUR JOB: B9 Midbar Dash (kriyah speed game), pull request #925, branch claude/stoic-cerf-jtr3ys (it clashes with main). HoS 2026-12-15: it goes on. Merge main in, read its HANDOFF.md, finish its next steps, and bring it into the one spot as a 2.0 game (v2/app/games/midbar-dash/) like job B0. Kodesh is reviewed by a rebbe; never write the Divine Name.
```

**B1-B8 · A 1.0 game that went quiet** (only until it moves to 2.0) (use one block per game; put the game's row in)
```
YOUR JOB: game row <G-E2 Snowline | G-E5 The Builders' Yard | G-E4 The Case Files | G-E3 The Switch Yard | G-E1X The Harbour Pilot>. Prompt: docs/games/PROMPTS.md (version 3.0, the newest wins), plan docs/games/CORE-PLAN.md. Your branch: claude/work-game-<row>-1; read its HANDOFF.md and start at NEXT. It went quiet waiting on art: first check whether the art came back (art/CATALOG.md, the picture lead notes); if not, build everything that does not wait on it (levels in the ladder's order, answer keys, the sample with stand-in shapes only where the kit allows). The game is the second half of its rungs' lessons: make sure the handoff (C-FLOW) can open each of your levels.
```

**C1-C2 · Get the stuck 1.0 pull requests green**
```
YOUR JOB: C1 and C2. These pull requests fail their tests or clash with main: #1208, #1210, #1211, #1212, #1213, #1214, #1215, #1216, #1219, #1220, #1221, #1223, #1226 (line edits), #1411, #1336, #1334, #726, #1480. For each, oldest first: merge main into it, run only its own failing check, find the real cause, fix it on its branch, push; it goes live by itself when green. If one is no longer wanted (main already has it), close it with one line why. Never skip or weaken a test.
```

**C3-C5 · Tidy the old work**
```
YOUR JOB: C3-C5. (1) The lesson batch branches from 2026-11-28 to 12-01 with no pull request (claude/newlessons-*, claude/work-G*-*: list in docs/v2-all/STATUS.md section C): check each against main and master prompt 5; open a pull request for what is finished and still wanted, and mark the rest "superseded" on docs/lesson-redesign/BOARD.md. (2) Staff portal branches claude/hopeful-ride-zzon4y-* (no pull request): open their pull requests or fold them into one. (3) Close #491, #517, #535, #548 as done. Never delete a branch.
```

## Left for later (HoS 2026-12-15: Grades 2-8 first; K-2 another time)
Do not start these now.

**A3 · Kindergarten Kriyah: finish and bring in**
```
YOUR JOB: A3 Kindergarten Kriyah. Units 1-10 are live on the 2.0 site. Bring into claude/v2-all what is not yet there: claude/v2-k-kriyah-unit10 (spoken lines), claude/v2-k-kriyah-new-games (Memory Match, Sound Hopscotch), claude/k-clarity-wip/review-kriyah (clarity round 7). Keep the live code where the branches are older (Unit 8 = the shul version only). Then one pull request to main with only v2/k-kriyah and art, look link to the HoS for his yes. Close the old unit pull requests #258-#616 with a one-line note pointing to it.
```

**A4 · Kindergarten Numbers: one clean year**
```
YOUR JOB: A4 Kindergarten Numbers. Units 1-8 are live; Units 9-15 and graduation (PRs #628-#1233) were built on an OLDER Units 1-8. Rebuild 9-15 on top of the live 1-8 inside claude/v2-all (keep the newest version of each unit's own files), play every unit as a made-up Kindergarten boy, then ONE pull request to main for the whole year. Close the old stack pull requests with a note pointing to the new one.
```

**A5 · Kindergarten ABC: one clean set**
```
YOUR JOB: A5 Kindergarten ABC. In the one spot: Units 1-3, Review A, the calm sample. Not yet: claude/v2-k-abc-unit4, claude/v2-k-abc-calm. Bring them in, play every unit, then one pull request to main for K ABC; close #252, #317, #595, #603, #610, #612, #809 with a note.
```

**A6 · Kindergarten Shapes**
```
YOUR JOB: A6 Kindergarten Shapes (PRs #257, #260, #293, #301; in the one spot). Check the graphics are all in, play the year, one pull request to main, close the old ones with a note.
```

**A7 · Grade 1 Math**
```
YOUR JOB: A7 Grade 1 Math. In the one spot: the year map and Units 1-2. Bring in claude/v2-g1-math-unit3. Then build Units 4-15 on the lesson engine (v2/app/stage/, docs/LESSON-STAGE.md), one unit at a time, each landing in claude/v2-all. Each lesson's second half is its game (the Grade 1 games path, CLAUDE.md "K-1 games only").
```

