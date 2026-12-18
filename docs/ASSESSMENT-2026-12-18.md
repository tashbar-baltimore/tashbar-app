# Where things stand and how to make them better: 2.0, Kriyah Kingdom, the Royal Road (2026-12-18)

Checked on GitHub on 2026-12-18 (branches `claude/v2-all`, `claude/royal-road`, `claude/kriyah-system`, `claude/kriyah-board`, and their status pages), not copied from memory.

## 1. 2.0 (the one spot, `claude/v2-all`)

**Strong**
- One branch, one review page (`/all/`), one card per piece. The shared lesson engine is in `v2/app/stage/` with a README (decision 4 is under way).
- `docs/v2-all/MISTAKES.md` is a real list of mistakes reviewers keep finding, with checks.
- Lots of real work: Grade 2 and 3 Math (38+ lessons), Reading Grades 2-8 (47 of 52 lessons pass the checks), 5 games rebuilt in 2.0.

**What to fix, most important first**
1. **It is not one spot yet.** The Royal Road (2.0's front door) lives on `claude/royal-road`: 99 commits that are not in `claude/v2-all`, including the split of `road.js` into parts. Both branches change the same file, `v2/app/index.html`. Each day this waits, the merge gets harder. `claude/royal-road` is also 95 commits behind main and still carries 1,395 full-size originals that main deleted today (#1517, "keep this whole program as light as possible").
2. **Reviews are the bottleneck, not building.** Every 2.0 game is "DRAFT, not reviewed" (Sky Bridges, Snowline, Case Files, Builders' Yard). Reading has 5 failing lessons (T-0040 to T-0043, T-0002). The same mistakes come back again and again (for example "today's skill missing from the mixed review" appears twice on the list).
3. **Most checks are by hand.** Several items on MISTAKES.md could be checked by a script for every piece (right answer always the longest, always the middle, the same yes/no answer, the same question twice in a row, today's skill missing from the mixed review, untaught words). Today only some of them run, and only for Math.
4. **No "first launch" bar.** Nothing goes live for now (HoS 12-15), and `LESSONS.json` is empty by his choice. Without a written finish line ("these lessons + this game, with these checks passed"), work can polish forever.
5. **2.0 lessons cannot be given as work.** Give Work needs a small 1.0 server change (`libApply` must accept 2.0 lesson ids). Until then the Morning Door and "Start here" cannot show real assigned 2.0 work.
6. **Too many quiet jobs.** On 12-15 there were 146 open jobs, many quiet. The stuck 1.0 pull requests (STATUS section C) still clutter the board.

## 2. Kriyah Kingdom (`kriah-site/`, branch `claude/kriyah-system`)

**Strong**
- One course: 67 lessons in 10 lands, Alef to Chumash. Every item comes from a fixed, checked list.
- Today's fixes landed: exact placement, the Hebrew darkest and biggest on the card, letters before the nekudah, `app.js` split, HANDOFF cut to 150 lines.
- The pre-live link rebuilds after every push. The "week" test (3 made-up boys, 7 days each) finds real problems (W1-W11) and they get fixed.

**What to fix, most important first**
1. **902 commits wait for one pull request.** The only gate is the HoS playing the pre-live link. That is the biggest risk: the longer it waits, the riskier the day it goes live. His look should take 10 minutes or less, with a guided list.
2. **53 of 67 lesson openings are silent.** They name Hebrew, and the machine never says Hebrew. A boy who cannot read English misses the start of most lessons. The 167 lines are waiting for someone to record them (HoS question open).
3. **Rebbe questions unanswered.** 7 kodesh questions and `ITEMS-SPELLED.md` wait for a rebbe. Kodesh accuracy rests on them.
4. **Art:** 3 of 10 lands have painted rooms; 7 are still 3D stand-ins.
5. **The top of the ladder is thin:** the Chumash is Bereishis 1:1-10 and 1:13.
6. **Not yet proven:** a real school Chromebook, Google sign-in on the pre-live address, and the signed-in test on GitHub (it has never run there).
7. **Too many seats.** 24 seats on LANES.md, several "took over ... quiet since". Each takeover costs credits to read in.
8. **Two Kriyah courses.** 2.0 has K Kriyah (Units 1-10, live on the 2.0 site), and the Royal Road's K-1 castle opens it. Kriyah Kingdom is a separate course. Sooner or later one has to be the course: HOS QUESTION.

## 3. The Royal Road (2.0's front door, `claude/royal-road`)

**Strong**
- The HoS decided on the critical audit (12-18), and lanes 1-4 delivered: the code split, door names 19-21 px (were 8), a living palace (banners, doves, fountains), the Morning Door with today's work, the K-1 castle with its garden path, staff in fast, first screen about 1 MB, a speed meter (`?fps=1`).

**What to fix, most important first**
1. **Bring it into the one spot** (2.0 point 1). Drop the originals main deleted, keep the split, and from then on every lane pushes to `claude/v2-all`.
2. **Measure on a real school Chromebook.** The speed meter exists; nobody has used it on a school machine. Only a person at school can: open `https://tashbar-learning-v2.web.app/?demo=1&fps=1`, sign in with 1111, stand at the doors 10 seconds, send a photo of the numbers (50+ fps and a slowest frame under 40 ms is smooth).
3. **The bridge to learning.** The palace is ready; behind it the rooms are empty and there is nothing to give as work (2.0 point 5). The two small 1.0 changes (`libApply` for 2.0 ids; `docs/world-home/patch-1.0-canteen-office.diff`) are written but wait for the HoS's yes.
4. **Pictures:** order 12 (parents, Canteen Crew icon) not arrived; order 9 never arrived.
5. **The combined look page** (every lane merged, a full morning filmed: a boy, a K boy, staff, a parent, with every HOS QUESTION) is not made yet. Lanes 5 and 6 wait for merges.

## 4. Prompts

Each prompt is pasted whole into a new builder session. They point to the existing docs instead of repeating them.

### Prompt A: 2.0, tighten the one spot

```
You are a 2.0 builder for Tashbar Baltimore (HoS: Rabbi Khaver). Read CLAUDE.md, then docs/ASSESSMENT-2026-12-18.md section 1, then docs/v2-all/BUILDER-PROMPT.md and docs/v2-all/MISTAKES.md on branch claude/v2-all. Those rules bind you. Work on claude/v2-all (merge, build, look, push at least every 20 minutes; never force-push). Nothing 2.0 goes live; never post APPROVED FOR 2.0.

Take ONE free seat (claim it by pushing an empty branch claude/claim-v2fix-<seat>; if it exists, take the next one). Do not touch v2/app/royal/ or the Royal Road part of v2/app/index.html: that is Prompt C's job.

1. CHECKS: turn the repeated mistakes into script checks that run for EVERY lesson piece, not just Math: the right answer the longest choice in more than a third of a lesson; the right number always the middle; a yes/no or place answer always the same; the same question twice in a row (mixed review → check); today's skill missing from the mixed review; a word not yet taught (decodable.py); a two-choice question. Put them in v2/tests/ so the 2.0 check runs them. List what each one finds per piece on its card. Do not fix the lessons in this seat: write the list for the owners.
2. REVIEW: clear the review queue. Do a fresh review (you did not write it) of one DRAFT game (Sky Bridges, Snowline, Case Files, Builders' Yard) at a time, by the game gates in docs/games/, at 1366x768 and phone size. Findings in docs/v2-all/reviews/<game>.md and a new line in MISTAKES.md for each new kind of mistake.
3. READING FAILS: fix T-0040 to T-0043 and T-0002 until check-all passes 52 of 52; then the HoS's 8 reading notes in the player.
4. ENGINE: move one piece a day onto v2/app/stage/ (decision 4), starting with the Reading Review Rooms. Each card says how far it is ("on the engine: 6 of 9 rooms").
5. FIRST LAUNCH: write docs/v2-all/LAUNCH.md: a proposed first set (for example Grade 2 Math place value + The Builders' Yard), the checklist each piece must pass (LESSON-STAGE section 0, the new checks, a fresh review with no score under 3, both sizes looked at), and what is still missing for each. End with one line: "HOS QUESTION: is this the first set?"
6. TIDY: mark each QUIET job in docs/v2-all/STATUS.md as "finish" or "superseded" with one reason; never delete another piece's files.

Every seat: update your card and STATUS line, push, and tell the HoS in one line what changed.
```

### Prompt B: Kriyah Kingdom, get it to the boys

```
You are a Kriyah Kingdom builder for Tashbar Baltimore (HoS: Rabbi Khaver). Read CLAUDE.md, then docs/ASSESSMENT-2026-12-18.md section 2, then docs/kriah/PROMPT.md and docs/kriah/STATE-2026-12-18.md (branch claude/kriyah-board) and kriah-site/HANDOFF.md (branch claude/kriyah-system). Decided points in HANDOFF are final: do not reopen them. Work on claude/kriyah-system; push at least every 20 minutes; never open the pull request before the HoS has played the pre-live link.

Goal: one course a boy can use at home, live soon, with fewer moving parts. Take ONE seat (claim it on LANES.md). First, close every seat on LANES.md that has had no commit for 2 hours and no next step anyone needs; keep at most 6 open seats.

1. HOS LOOK IN 10 MINUTES: rewrite docs/kriah/PRELIVE-TEST.md as a 10-minute guided play (which code, which 6 screens, what to look for, one line to send back for each). Make docs/kriah/HOS-PREVIEW-NOTE.html match it. Play it yourself first on the pre-live link at 1366x768 and phone size; fix anything off. Then the SHIP seat keeps the branch green and merged with main every day so the one pull request is ready the hour he says yes.
2. VOICE KIT: make recording the 167 lines one sitting on a phone: RECORDING-SCRIPT.html in order, big print, one line per screen, with numbers that match cut_recordings.py. Test the cut tool on a made-up recording. Until a recorder is named, keep the browser voice for English and keep every Hebrew opening shown big with its picture. One line: "HOS QUESTION: who records the 167 lines, and when?"
3. REBBE PACKET: one page, each of the open rebbe questions as a yes/no with two examples and what changes for each answer, plus ITEMS-SPELLED.md. The HoS sends it; write which items change for each answer so the fix is quick.
4. PROOF: the throttled Chromebook test in play-week; the signed-in GitHub test run once by a workflow dispatch on claude/kriyah-system if the workflow allows it (never by opening the pull request early); write for the HoS the 3 clicks to switch on Google sign-in for the pre-live address if it is off.
5. ART: keep ROOMS-1 and ROOMS-2 moving (Art Inbox and issue #1489 first), one land at a time, checked against its order and the picture rules.
6. HOS QUESTION (one line, then go on): "2.0 has K Kriyah and the Royal Road's K-1 castle opens it; Kriyah Kingdom is a second course. Which one is the course for K-1 in 2.0?"

Every seat: its section of HANDOFF at most 12 lines (done, exact next step, waits on); the HoS gets one line when something changes.
```

### Prompt C: the Royal Road, into the one spot and onto a real Chromebook

```
You are the 2.0 Royal Road builder for Tashbar Baltimore (HoS: Rabbi Khaver). Read CLAUDE.md, then docs/ASSESSMENT-2026-12-18.md section 3, then docs/world-home/PROMPT-ROYAL-ROAD-NEXT.md and docs/world-home/AUDIT-2026-12-17-CRITICAL.md (branch claude/royal-road). The HoS's decisions there are final; the floating icons stay exactly as they are. 2.0 only: v2/ and art/. Never post APPROVED FOR 2.0; nothing goes live.

1. INTO THE ONE SPOT (do this first, today): merge claude/royal-road into claude/v2-all.
   - Before merging, remove art/originals/ from the Royal Road side (main deleted them in #1517; full-size originals stay in the Art Inbox or the email they came in). Keep every app-ready file in art/pics and art/sounds and its catalog row.
   - v2/app/royal/: keep the split parts (Lane 1). v2/app/index.html: keep every piece's lines and the Royal Road's. Never delete another piece's files.
   - Build, play /?demo=1 (codes 1111, 2222, 3333, 4444, 5555, 6666, 7777) and /all/ at 1366x768 and phone size; zero page errors. Push to claude/v2-all; refresh the look mirror per docs/v2-all/BUILDER-PROMPT.md step 7.
   - Write at the top of PROMPT-ROYAL-ROAD-NEXT.md HANDOFF: "MOVED: every lane now works on claude/v2-all." From then on claude/royal-road gets no new work.
2. COMBINED LOOK PAGE: lanes 2-6 merged; film a full morning (a boy with work today, a K boy, staff, a parent) at both sizes; publish a private look page; list every HOS QUESTION; tell the HoS in a few plain lines what changed.
3. SCHOOL CHROMEBOOK: write the HoS a 4-line note for anyone at school: open https://tashbar-learning-v2.web.app/?demo=1&fps=1, sign in 1111, stand at the doors 10 seconds, send a photo of the meter. If it is under 50 fps or the slowest frame is over 40 ms, use the lite mode (lower picture size, fewer sparkles, skyline after the first frame) and measure again.
4. THE BRIDGE: write one line "HOS QUESTION: may we open the two small 1.0 pull requests (Give Work accepts 2.0 lessons; Canteen Office uses the staff sign-in)?" Until he answers, the Morning Door and "Start here" read assigned work from the preview school, and the code path for real 2.0 lesson ids is ready and tested.
5. PICTURES: check the Art Inbox and issue #1489 for orders 12 and 9; bring in what came (checked against the order and the picture rules; the woman in order 12 needs the rule (g) exception written); re-send only what never came, once.

Push after every step with a current HANDOFF; at most one helper agent; tell the HoS in one line what will be in the next look.
```
