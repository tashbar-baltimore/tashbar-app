# 2.0 Gallery HANDOFF

**What the HoS asked (2026-12-14):** "a website that is simply all the things that are being worked on and prepared for 2.0, whether fresh or whether being transferred from 1.0 ... the full lesson for someone just to scroll right down it ... It shouldn't be locked ... see all the pages of each piece just by a glance." Then: "go ahead, do everything. Save as you go."

**The site:** https://claude.ai/artifact/N1BYc9jQsQUM2zBYyN3Tab (artifact slug `aa166910-4b6c-4b05-94b2-c7eeb24d54a4`, account 03, private to the HoS until he shares it). Home page lists every piece in `pieces.json`; each captured piece gets one long page of every screen (a = as the boy first sees it, b = after the right answer, `more` = extra frames).
**Screenshots never go in the repository** (master prompt 5: no screenshots stored in the project). They live only in the artifact. Manifests (`manifests/*.json`, text) and tools live here.

## Tools
- `capture-extras.js <src> <out>`: every screen of every Extras Review Room lesson (uses the `window.__rr` hook at the end of `docs/extras/review-room/index.html`).
- `build-site.py <site> <manifest dir>`: writes index.html and one page per captured piece.
- Publish: `publish_files` to the slug above, patch mode, listing new or changed files only (max 256 a call).

## Done
- The 2.0 pull requests: 32 pieces from the screens their builders saved in `v2/screens/` (`collect-screens.py`; each game's moments stacked into one picture; repeats from stacked earlier units skipped). Site version 1797219966-d384.
- Extras: Woodshop 1-7, Canteen Crew 2 (8 pieces, ~150 pictures). Site version 1797219443-75c7.

- The last 3: the Chumash and Timeline Lab (#532) played here (first screens of each of its 6 sections), and the two year plans (#260, #578) as text pages. All 43 pieces are on the site, version 1797220167-fa7b.
- Flagged on the site: a woman appears in K Kriyah Units 3, 5, 7, 8 (picture rule: boys and men only); the creator of those lessons decides (art rule g).

## Next (exact)
1. Keep it current: when a 2.0 pull request changes or a new one opens, refresh `prfiles/` (GitHub pulls/<n>/files, every page, and the head sha), add it to `pieces.json`, run `collect-screens.py`, `build-site.py`, publish the changed files, push.
2. Better pictures where builders saved few: K Numbers Units 2, 4, 5 (one picture per game) could be captured live by serving the branch's `v2/app` locally (as done for the Lab, `python3 -m http.server` with `pics` linked to `art/pics`).
3. The 11 pull requests that fail their tests (list: the 2.0 review doc) join once they are fixed.

## 2026-12-14: full-lesson standard (draft, waiting for the HoS)
- Draft standard Doc: https://claude.ai/artifact/3kMpEJgaExtjx2WcCRB6XU ("What a Full Lesson Has"). Numbers: 12+ practice in 3 levels, 2 worked examples, 4+ we-do, one 2-minute hands-on moment, 6-item solo check, 15-20 minutes; games 3 levels, 15+ rounds.
- Next once he approves: live-capture every piece, then an independent reviewer writes a review box (score per row, missing, change, upgrade, ready?) on each gallery page.

## 2026-12-14 (later): standard approved, all 43 reviewed
- HoS approved the standard ("Yeah, approved"); the 4 open questions took the defaults (K 8 / Gr 1-5 12 / Gr 6-8 15 practice; 15-20 min; K-1 games follow the game rules; score older pieces now). `STANDARD.md` holds it.
- HoS added two judgments (2026-12-14): "teach it or game it" (fit) and "is it interesting, appealing, or many words and boring" (appeal). In every review.
- `reviews/<id>.json`: 43 independent reviews (5 reviewers, named refs `refs/rv/<N>`, not FETCH_HEAD: they share the repo). 25 ready for final review, 18 need work. Site version 1797221315-8bdb shows a review box on every page.
- Live capture: K Numbers has a GAME.right()/GAME.wrong() autoplay hook. Scratch `cap-kn.js <dist> <out>` (build dist with `V2_OUT=... node v2/build.js` in a worktree of PR 602) plays every game: start, every round with what the voice says, one wrong move, end. `live-kn.py <capture> <site> <manifests>` writes `zz-live-kn.json` (later manifests replace earlier). Running now.
- Next: publish the K Numbers live pictures; then look for the same hooks in K Kriyah / K ABC; then deepen my Extras (all 8 "Needs work": practice 4-6 vs 12-15, check 3 vs 6, mixed review; wood-1 "Who's right?" safety wording; crew-2 pictures).

## 2026-12-14 (evening)
- HoS: "The woman is fine" (K Kriyah 3,5,7,8 now ready); Chumash on the side; focus Extras, deepen to the standard; "work in a way that everyone can see what everyone else is working on" -> the "Now being worked on" board on the gallery home (`activity.py` from git + `WORKING.json` by hand).
- HoS: the core curriculum work was missing: the 2.0 comprehension Review Rooms (branch claude/focused-cerf-9arl4f, 9 rooms on account 02) and the Royal Road (claude/sweet-euler-2m2yex). Capture of every comprehension lesson running with the rooms' own `build-kit/shoot.js` (scratch `rr-run.sh`, worktree of that branch, pics linked from art/pics + t2c batch branches). Next: sheets per lesson into the gallery as their own group, then reviews.
- K Numbers live: `live-kn.py` makes one numbered sheet per game (artifact cap ~512 files: now 470). Site version 1797223023-1456. Plan to free room: redo Extras pictures as sheets after the deepening (~150 files -> 8).

## 2026-12-14: Woodshop 1-7 at the full standard
- Every Woodshop lesson now has the following:
  - an 18-item practice ladder over 3 levels
  - 4 mixed-review items
  - a 6-item check with a second set B
  - a Done screen with the score and a card he made
- Hands-on items in the ladder and checks use `sandRun`, `hammerRun`, `screwRun` and `buildRun`. Each waits for its own Next.
- Test hooks: `window.__ai` (the current question), `window.__ss` (the screw's core and head) and `window.__br` (the right choice in the build step).
- The play scripts (scratchpad `play1b.js` to `play7b.js`) all reach Done with no errors on both sizes, including a deliberate fail of Set A followed by Set B.
- **Next:** Canteen Crew lesson 2 (`buildKiosk`, uses `kioskSim`), then Canteen 1 and 3-6. Then a fresh re-review, and republish the Extras Review Room artifact.
- Helper prompt for other people's Claude: `docs/extras/PROMPT.md`.

## 2026-12-14: HoS decision — every 2.0 lesson gets the "game feel"
HoS: "This is what I was talking about the whole entire time ... We need to integrate this for all lessons ... that are going to 2.0."
- **Plan:** build one shared lesson stage, not lesson-by-lesson styling. It has:
  - a full-screen scene with few words
  - a guide who speaks the lines
  - something that grows with every right answer (what he builds, plus the money jar)
  - lively right and wrong feedback, with motion and sound
  - streaks, stars, and a "new best"
- Money amounts stay server-set (GameCore / Money.js rules).
- **Step 1:** Hammer a Nail rebuilt on the stage, shown side by side with the plain version in the Extras Review Room.
- **Step 2:** the rest of the Extras.
- **Step 3:** the same stage offered to every 2.0 lesson. This needs the 2.0 approvers (Mrs. Khaver, Esti) to approve it via their look link.
- Canteen deepening waits for the stage, so it is built once, in the new style.
- **HoS 2026-12-14, later:** "build the hammer and nail as the test, but ... switch over to the actual curriculum, the reading, the writing."
  - New order: (1) the stage, tested on Hammer a Nail; (2) the stage on the 2.0 reading and writing lessons (the comprehension Review Rooms on branch claude/focused-cerf-9arl4f first).
  - The rest of the Extras come after that.
- **2026-12-14:** Extras Review Room artifact republished: version 1797224936-96d4, https://claude.ai/artifact/YJAqtTeGN8ykvh118UrNxw. It has Woodshop 1-7 as full lessons, plus "Test the new look: Hammer a Nail".
- The rules for every builder are published in pull request https://github.com/tashbar-baltimore/tashbar-app/pull/1465 (`docs/LESSON-STAGE.md`, `docs/v2-gallery/STANDARD.md` and a CLAUDE.md banner). Documents only; it goes in when the tests pass.
- **Exact next step:** put the same `FX` stage on the 2.0 comprehension Review Rooms (worktree of branch `claude/focused-cerf-9arl4f`). There the growing thing is the boy's own reading: a story map, or a stack of books he has read. Then show the HoS.

## 2026-12-14, late: scenes, art and the master prompt
- HoS on the framed test: "still ... plain ... a lot of text". He chose a Khan Academy Kids style: far fewer and clearer words, but reading kept.
- First scene sample, drawn in code: `#hammer-scene` (`buildNailScene`, `SC.*`). HoS: "your graphics are horrific". **Decision: the art comes from the image account; the code only moves it** (docs/LESSON-STAGE.md).
- Ordered EX-WOOD-9 to 18 by email on 2026-12-14: 10 pieces in one storybook style (backgrounds and cut-outs).
- **Exact next step:** when the reply arrives:
  1. Check each piece against its order and the picture rules.
  2. Add the pieces to `art/` with catalog rows.
  3. Swap the `SC.*` drawings in `buildNailScene` for the pictures. The hammer, nail and clothespin become positioned `<image>` elements, animated the same way.
  4. Screenshot, republish the Extras Review Room, and show the HoS.
- **Meanwhile:** start the reading lessons (comprehension Review Rooms, branch `claude/focused-cerf-9arl4f`). Plan each lesson's scenes, then order their art set the same way.
- Master prompt for other builders: `docs/LESSON-STAGE-PROMPT.md`.

## 2026-12-14 Reading sample on the new stage (done)
- T-0003 (Grade 3, Prove It, Clock Tower) on the new stage: https://claude.ai/artifact/QAkWXpGhRbmhaitrQ5WrLb
- Files: docs/v2-gallery/reading-stage/ (kid.css, kid.js, README). Only two files added to the player; the player itself is unchanged.
- Next: wait for the HoS's look at it; meanwhile plan the reading world kit (one order: library, clubhouse, desk, notebook, badges) per LESSON-STAGE.md, then writing. Hammer scene still waits for art EX-WOOD-9..18.

## 2026-12-14 Reading sample v2 (done; HoS: "Definitely do all this")
- Same link, version 1797263785-452f: reading in parts with word-by-word Read to me, Naftali as guide, magnifying-glass proof that flies into a case notebook, picture case board (clock at 4:15, Pixabay feather, sun), "Case closed" end.
- Code: docs/v2-gallery/reading-stage/stage/ (README explains). Art added to the library: g3-clock-naftali-guide, kabc-pic-clock-nohands, feather-black-quill (Pixabay). Rules: picture sources in order, Pixabay when needed (LESSON-STAGE.md).
- Checked: bot played to the end on Chromebook and phone, 0 errors, one wrong pick, one wrong tap, one wrong in the last case.
- Next: the HoS's look. Then: the same stage for the other story-case lessons (it reads their JSON; each needs a `stage` block and guide lines), then writing.

## 2026-12-14 Reading stage v3 (done)
- One stage plays every Story Case lesson from the Review Room JSON (branch claude/focused-cerf-9arl4f, which says it will not build a second stage).
- Sample published, same link, version 1797276005-4a45: Grades 2, 3, 4, 8. Bot played all four to the end, 0 errors; phone checked (G8).
- Library: g2-cup-eli-guide, core-c45-avrumi-guide (crops for guide faces).
- Next: (1) the HoS's look; (2) add the other 37 story-case lessons (needs a reading of each file before publishing, and its pictures); (3) reading world kit order: ONE recurring guide/mascot per grade band would replace per-book crops and the plain magnifier (Grade 8 has none); (4) writing on the same stage.

## 2026-12-14 "Do all the next jobs" (v4)
- **All 45 story-case lessons** on the stage. They are unchanged copies from branch claude/focused-cerf-9arl4f @ aff08805; T-0002 (sound-it-out) is left out. To assemble: copy `review-room/lessons/T-*.json` and the pictures they name (art/pics, plus branches claude/g2-cupcake-pics and claude/t2c-pics-batch-5) next to `stage/index.html`, as PICS.md says.
- **A guide per grade band:** `_grade` in stage.json. Grades 2-3 Naftali (g3-clock-naftali-guide), 4-5 Avrumi (core-c45-avrumi-guide), 6-8 Gavriel (new crop: w48-gavriel-guide). The real guide pictures are ordered: RD-1..RD-12 (docs/art-orders/READING-GUIDES.md, email thread 1a2762be1a3c968a). When they arrive, add them to art/ and point `_grade` at them, by mood.
- **Writing on the same stage:** new scenes `umbrella` (demo / pick / check), `sortfit`, `build` (tiles), `write` (he types; keys/traps checker as in 1.0; "Show me one" after 2 tries; his sentence makes the paragraph). First lesson W-0001 "The Shabbos Boxes" (Grade 4, from WRIT.PARA.L05.06). The bot plays it to the end at Chromebook and phone size, 0 errors (play-test-writing.js).
- **Rules check** (fresh helper read all 45 lessons, looked at every picture): nothing blocks publishing. Flags for the Review Room owner and the HoS: T-0038 "church towers" (it is also the proof phrase); T-0021 is a crime story ("After Twenty Years"); T-0025 "the ranger ... behind her"; T-0005 scene 8 says "honor", which is not in the text; picture t2c-handcuffs-and-keys; credit-card-chip shows card digits.
- **Next:** (1) the HoS's look at the full set; (2) more writing lessons, one per grade band, each from a reviewed 1.0 writing lesson. Best next: Grade 6 WRIT.PARA.L07.09 "Answer a reading question with RACE" (restate, answer, cite, explain), which joins the proof he finds in reading to a written answer; it needs one new scene (a RACE builder). Then Grade 3 WRIT.PARA.L04.03 "Choose details that prove it" (sortfit fits); (3) guide pictures when they arrive; (4) EX-WOOD art when it arrives (Hammer scene).
- **Published (private, 2026-12-14):** an artifact holds at most 512 files, so two pages. Grades 2-4 + writing W-0001: https://claude.ai/artifact/QAkWXpGhRbmhaitrQ5WrLb (slug bb9eb253-3a17-49c6-8036-a6654bc2513c, version 1797279937-28e8). Grades 5-8: https://claude.ai/artifact/QjrUPgWbvkwNebP62shWAT (slug c03dea77-4e94-4689-83a7-261cae8eb678, version 1797280157-5d8b). Each page's lessons/list.json lists only its own grades; index.html and stage.json are the same on both.
- **Checked:** the bot played all 45 story cases to the end at Chromebook size, with deliberate misses: 0 errors. W-0001 played on Chromebook and phone: 0 errors. The 28 pictures the helper did not see were looked at by me: all fine.
- Note: Review Room branch moved on (cc19d369: 44 lessons to be upgraded to the audit rules). When they land, copy the new JSON and republish both pages.

## 2026-12-14 night: HoS "stop breaking rules ... the umbrella was very weak, very typewriterish. Khan Academy"
- Rules for everyone: PR 1474 (LESSON-STAGE.md section 0, CLAUDE.md 2.0 bullet, prompt). Checker results for the 45 reading lessons went to the Review Room builder in issue 1475.
- W-0001 was taken off the Grades 2-4 page (version 1797284994-5cb7) until it meets the rules.
- W-0001 rebuilt (`reading-stage/stage/lessons/W-0001.json` + the writing scenes in `stage/index.html`):
  - Story: Friday at Abba Gold's bakery, Glen Avenue Crew, all existing storybook art (w48-bakery-friday, w48-umbrella as the backdrop, w48-g4u1-opener, core-c45-p-bakery, cast portraits). The umbrella is the library picture kabc-pic-umbrella; code only moves and sizes it. No picture is drawn in code.
  - Parts: hook, review (2), I can + learn, Watch me (3 sentences), 2 worked examples step by step, 4 builds with fading hints + Who's right?, sort (4 cards + spares), 4 umbrella picks (each miss inserts a fresh spare), 3 written sentences, What went wrong? + fix, the big moment (5-step newsletter paragraph: an off-topic strip visibly sticks out), mixed review (4), a silent check (6, pass 5, a fail shows what slipped and gives a fresh set of 6), done with the newsletter page and one thing to do at home.
  - The bot plays it to the end with 0 errors at Chromebook and phone size (`play-test-writing.js`).
- Independent review done (`reading-stage/stage/reviews/W-0001.json`): every standard row passed except words; 3 doubtful answers, the write keys and 11 lines were fixed; bot replayed, 0 errors. Back on the Grades 2-4 page (version 1797285951-0aff).
- Next: the RACE lesson (WRIT.PARA.L07.09) the same way; republish the reading lessons when the Review Room upgrades land (issue 1475).
- 2026-12-14 late: rules PR 1474 merged. W-0002 (Grade 6, "Ask the Rebbe", RACE answer, from WRIT.PARA.L07.09) built with new scenes (story, proof, race, racewrite, keywords; checkset now takes tap items). Storybook art only: g7-lit-new-boy-seat, g7-essay-matzah-walk, g7-lit-bus-wallet, Beacon newsroom. Independent review `stage/reviews/W-0002.json` (overall 4, no wrong keys) and its fixes applied; bot 0 errors at Chromebook and phone. On the Grades 5-8 page (version 1797289923-3825). Open: the check is recognition only (building is checked in the big moment); Beacon boys have no face crops, so Who's right shows names only.
- Next: G3 WRIT.PARA.L04.03 the same way; republish the reading lessons when the Review Room upgrades land (issue 1475).

## 2026-12-15: HoS "yes do your recommendation": this session fixes the 45 reading lessons
- Checker on the Review Room's newest commit (0cc16462): 2 of 48 pass. Both preview pages now say "Stage test" and mark each lesson "Not yet" or "Meets the rules" (`ok` in list.json).
- Claimed in issue 1475 (comment 7720845625): the upgrade queue moves to this session, batch by batch; the other builder keeps building new lessons.
- Workspace: scratchpad `rru` = copy of review-room at 0cc16462 (+ pics linked from art/pics), server on 8768. Task file: `review-room/build-kit/UPGRADE-TASK.md`.
- Batch 1 (worst, all Grade 2): T-0037, T-0044, T-0030, T-0016, T-0009, one helper (lane-u03). Then: independent review, my checker + stage bot, copy to `docs/v2-gallery/reading-stage/upgrade/lessons/`, republish, mark ok.
- Next batches (claim in issue 1475 first): T-0021, T-0023, T-0001, T-0002, T-0031, T-0032; then the rest, most FAILs first.
- 2026-12-15 batch 1 done: T-0037, T-0030, T-0009 marked "Meets the rules" on the Grades 2-4 page (version 1797303021-2ac4). T-0044 and T-0016 wait on picture order UP-1 (thread 1a2779112dee1338). I cut the helper's picAfter back to the pages the review named (it had hidden pictures on half the screens). Batch 2 (T-0021, T-0023, T-0001, T-0031, T-0032) with a helper, lane-u04; claimed in issue 1475.

## 2026-12-15 (later): stop doubling up; this session runs the stage check
- Found: the other builder (branch `claude/focused-cerf-9arl4f`, f7f79841) had kept upgrading in parallel. With main's art library, 45 of 48 lessons there pass the checker, each with a fresh review (their HANDOFF lines 38-40). Only T-0002 (left out), T-0037 and T-0044 fail; mine of those pass.
- Decided (why: one copy of each lesson, no wasted credits): I stop rewriting. My batch 2 rewrites are dropped and their versions stand. Issue 1475 comment 7721695238 asks them to take my T-0037/T-0044/T-0030 from `docs/v2-gallery/reading-stage/upgrade/lessons/` instead of rewriting them (their lane-u10).
- Art: main already had a different `t2c-blue-jay-on-branch` (#1461). My branch now carries main's file and row (no library item replaced); T-0030 uses it. The Grades 2-4 page still shows my old jay until its next republish.
- Merging main into this branch conflicts in 9 files (review-room, LESSON-STAGE docs, CATALOG); not merged. Do it with care before any PR from this branch.
- Now: scratchpad `st5` = stage player + their 45 passing lessons + main's pictures (port 8773, bot `playst5.js`; logs `s5cb.log`, `s5ph.log`). Next: read the logs, look at screens, report errors per lesson in issue 1475, then republish both pages with their lessons and mark "Meets the rules" those that pass every step.
- 2026-12-15 STOP-THE-FAILS (HoS: "read docs/review-room/STOP-THE-FAILS.md ... and do it"): the Review Room session pushed rules 1-3 (5330c26d) 13 seconds before my own copy; mine was dropped unpushed (issue 1475 comment 7722084368). That branch and its lessons belong to the Review Room session; this session does not touch them. Rule 4: 7 of 9 rooms are not shared with the school; only their owner (account 02) can share them. The st5 stage check was stopped: its lesson copies are out of date.

## 2026-12-15: ALL OF 2.0 IN ONE SPOT (HoS; binding)
- Work now lands on `claude/v2-all` (not only `claude/charming-shannon-e36b4o`). Writing lessons live in `v2/app/writing/` (card `docs/v2-all/pieces/writing.md`), opened from /all/ → Writing. The Gallery card is `docs/v2-all/pieces/v2-gallery.md`.
- `docs/v2-gallery/reading-stage/stage/` is the older test copy; change `v2/app/writing/` instead.
- Checked in v2-all: `V2_OUT=<dir> node v2/build.js`, served, /all/ and both lessons at 1366x768 and phone: 0 missing files, 0 errors; bots (playw2/playr pointed at /writing/) reach the end with 0 errors at both sizes.
- Next: G3 WRIT.PARA.L04.03 in `v2/app/writing/`; when the Math builder puts the lesson player in `v2/app/stage/` with its README, move the writing lessons onto it (decision 4).
- 2026-12-15: HoS retired the Gallery ("Yeah, you should retire it"). No more captures or republishes; removed from /all/; card says retired.
