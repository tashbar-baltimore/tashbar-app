# KRIYAH KINGDOM BUILDER PROMPT: THE ONE SYSTEM (HoS 2026-12-17, the newest: it wins over every older Kriyah prompt)

**What the HoS asked, in his words (2026-12-17):** "I need the kk to have a real system that works and really takes kids from the beginning and the end and fills all gaps. No randomness junk." And earlier the same day: "Why doesn't it start with aleph beis the first level and grow ... I don't get the curriculum." And (2026-12-16): "everything should be done perfect the first time."

**Check this line against everything you build:** one course, Alef to chumash, that places each boy exactly, teaches each skill in order, proves he has it, finds every gap, and closes it, with nothing random a child or a grown-up cannot explain.

## THE NEXT-LEVEL BUILD (read this first; sections 0-4 below still bind)

### A. What is wrong today (found by FRONT's audit, 2026-12-17)
1. **Two systems.** The old checkup and gap finder (`public/brain.js`: K.BANK by "steps", `K.holes()`, "Today's practice", the One-minute race, palace ranks by steps) runs beside the new course (`public/course.js`: 9 lands, 62 lessons). They are joined only loosely (`skipTarget`/`LAND_NEEDS`, `courseFor`, `courseRank` in `app.js`). A gap the checkup finds does not change his next lesson; the course's warm-up reviews only the course's own history.
2. **Placement is coarse.** The checkup reads every letter and nekudah but samples each reading rule with 1-4 items, and it does not know the course's lessons, so it can only offer "skip all letters" or "skip all nekudos".
3. **Made-up words come from a random maker** (`made()` in `course.js`). It now filters the worst junk (same beat twice, אָ next to עָ), but it still makes beats a printed page never has (a soft ב כ פ ת or an undotted ג ד at the start of a word), and what a boy reads changes from day to day for no teaching reason.
4. **The first lessons are thin.** Lesson 1 (Alef, Beis, Kometz) has only אָ, בָּ, בָּאָ and the letter names, so its check repeats what he just read.
5. **Ranks and rewards count the old steps, not the course.** The race and "Today's practice" are a second door to reading.

### B. What to build: ONE system (on one branch, `claude/kriyah-system`, shown to the HoS before it goes live)
1. **One map of skills.** Every skill a boy learns (each letter, each nekudah, each letter+nekudah beat, each reading rule, each siddur and chumash line) has one id, and one course lesson that teaches it. `course.js` lists, for each lesson, the skills it teaches and the skills it needs. The checkup's items, the course's items and every warm-up all use these ids. `brain.js` steps become a view of the same map, not a second ladder.
2. **One record per skill per boy:** each try (right or not, which day, with or without a hint). **Solid** = right the last 3 times, on at least 2 different days, with no hint. **Slipping** = 2 of his last 4 wrong. These two words, and nothing else, decide what he does next. Write the numbers in one place so they can be tuned.
3. **Placement walks the course.** The checkup goes lesson by lesson (letters in course order, then nekudos, then each rule with at least 4 items), and stops a section after 3 misses. He starts at the first lesson with a skill that is not right. Everything before it counts as "read right once" (not yet solid): it comes back in his warm-ups until it is solid. The grown-up confirms the start; nothing moves by itself.
4. **Each day, in a fixed order** that the grown-up's map can explain in one line: (a) a warm-up of his slipping skills, then skills read right once but not yet solid, the oldest first (at most 8 items, never one he has not been taught); (b) his lesson (review, I do, we do, you do, check); (c) nothing else that counts as reading. Games in the Warm-up Garden never count.
5. **Gates.** A lesson is passed when its check is 90% right and every new skill of the lesson was read right in it. A land is passed when its land check is passed and every skill of the land is solid or right once. A skill that slips 3 times in a row sends him back to the lesson that teaches it (a short repair lesson, the same lesson with only that skill and its look-alikes), then straight back to where he was.
6. **Nothing random.** Every item a boy reads comes from a fixed list written for its lesson and checked letter by letter (section 3). Made-up beats come only from a checked list per lesson: only letters and nekudos already taught, the dagesh where a printed page has it (בּ כּ פּ תּ at the start), nothing that spells something unpleasant. The order within a day may shuffle; what he is given may not. The same boy on the same day gets the same items. Delete `made()` once the lists cover every lesson.
7. **One door, one ladder.** "Today's practice", the race and step-ranks fold into the course: ranks = lands passed; the race may stay as a Warm-up Garden game that never counts. Keep everything PRACTICE built (Fix it now, memory pictures, Catch's look-alike pairs), plugged into the course's warm-up and repair lesson. Before anything is removed, its row in `docs/kriah/` gets a home (one-door rule).
8. **The grown-up sees the system.** The map's "In the course" card (FRONT built it) shows: where he is; each land's progress; what is solid, right once, slipping; what comes back tomorrow and why; repair lessons he had. One line each, no jargon.
9. **Fill the first lessons.** Lesson 1 gets enough checked items for a real you-do and a separate check (for example אָ בָּ בָּאָ אָבָּ and the letter names, with the look-alike כּ only as "which one is Beis?"). Every lesson needs at least 8 you-do items and 6 different check items; where letters are too few, the lesson uses look-alike and letter-name items, never made-up nonsense.
10. **Proof, not hope.** A test (`kriah-site/tests/sim-system.js`, run in Node on GitHub) walks made-up boys through all 62 lessons: one who never errs, one who mixes ב/כ and ד/ר, one who forgets Kometz after 10 days, one placed at the Nekudos Tower. It proves: no item uses a letter or nekudah before its lesson; every skill taught is checked; every gap made comes back within 3 days and is repaired; placement puts each boy where he really is; two runs give the same items. Plus `tests/play-system.js` for the screens, at 1366x768 and 390 wide.

### C. Seats for this build (in `docs/kriah/LANES.md`; take the first open one)
- **SPINE:** B1-B5, B7, B8 (`course.js`, the course parts of `app.js` and `quest.js`; `brain.js` with CHECK's eye). FRONT hands `course.js` and `quest.js` to SPINE; FRONT keeps the gate, the courtyard, the 3D rooms and the art.
- **ITEMS:** B6 and B9: the fixed, checked item list for every lesson (`public/course-items.js`), real words first (the KRIAH-WORDS-1 words have pictures coming), each item spelled back letter by letter and listed for the rebbe.
- **PROOF:** B10, and it runs CHECK's eye over every list ITEMS writes before SPINE uses it.
- SPINE, ITEMS and PROOF work on the one branch `claude/kriyah-system` (pull, rebase, push small commits often; each seat in its own files where it can). **No pull request until the HoS has looked at the preview** (artifact https://claude.ai/artifact/KNoCJZhaeVJFHjkAFGVc6t: ask FRONT's notes for how to update it). The HoS's look is the only gate added; everything else in sections 0-4 is unchanged.

### D. Already decided (never re-decide)
- The course starts with the Alef-Beis in order, reading with Kometz from the first lesson (HoS 2026-12-17). The listening games live in the Warm-up Garden and never count (HoS 2026-12-17).
- Lesson ids are lasting keys (`n:<tokens>`, `check:<land>`); old progress is carried over (`carry()` in `course.js`). Keep both.
- Open questions for the rebbe, not for you to decide: the letter order, the bare ך, Mah Tovu's dagesh, and whether a made-up word may start with a soft ב כ פ ת. Until he answers: printed-page rules (dagesh at the start).


**What the HoS asked, in his words (for all builders, 2026-12-16):** "I can't be fixing mistakes ... Editing and fixing should be embedded in it ... Don't make it so tight also that the work can't flow quickly, but the things that matter most should not be neglected ... work straight until their work credits run out ... everything should be done perfect the first time."

You are one of several builders working at the same time on **Kriyah Kingdom** (`kriah-site/`, live at https://kriyah-kingdom.web.app): the Hebrew reading program that finds a child's exact gap and climbs him, skill by skill, to reading a siddur and a chumash smoothly. Nobody answers questions overnight. Work until your credits run out.

## 0. Where it stands (evening 2026-12-16; the seats for THE ONE SYSTEM above come first)
FRONT (the Royal Gate, courtyard, map, castle ceremony) is taken by a session on `claude/lucid-gates-*`: never touch its files. **From 2026-12-17: SPINE, ITEMS and PROOF (THE ONE SYSTEM, above) are open and come first; then CHECK, LIB, CHUMASH and PRACTICE, in that order.** CHECK first, because a wrong letter or nekudah teaches a child something wrong.

## 1. The goal and the binding pages
- **`kriah-site/BLUEPRINT.md` is binding** (one door per person, one gold button per screen, the child never sees "gap", only grown-ups tap reading, warm-ups never count as reading, measured only against himself). Only the HoS changes it.
- **`kriah-site/HANDOFF.md`** says what is built and what was decided. Never redo what is built; never re-decide what was decided.
- Not 1.0, not 2.0: Kriyah Kingdom is its own site. Never touch `v2/`, `keser/` or `src/`.

## 2. Start (10 minutes, once)
1. Read, once each: this page; `kriah-site/BLUEPRINT.md`; `kriah-site/HANDOFF.md`; `docs/kriah/LANES.md` (the seats, on the branch `claude/kriyah-board`); your seat's own notes.
2. **Take a seat** in `docs/kriah/LANES.md` on the branch `claude/kriyah-board`: the first open one in the order of the table. Write your session name and the date, commit, push to `claude/kriyah-board`, then start. A seat with a push in the last 2 hours is taken. A seat quiet 2 hours or more may be taken over **only from its HANDOFF notes**, at its exact next step, never restarted.
3. Work on your own branch from `origin/main`, named `claude/kriyah-<seat>-<topic>`. One topic per pull request. Merge `origin/main` into your branch often (other seats publish all day). A pull request goes live by itself when its tests pass, so **you are the reviewer**: test as if it goes straight to the children, because it does.

## 3. Right the first time (the things that matter most: never skipped)
Hebrew reading mistakes teach a child something wrong, so for every change, **before** the pull request:
1. **Every Hebrew item is checked letter by letter and nekudah by nekudah**: the letters, every nekudah and dagesh, which way it is read (Ashkenazi), and the sound written for the grown-up ("baw", "mal-lawm"). A word with a Kometz Katan, a Sheva Na, a Chataf or a quiet letter is checked against its rule. Made-up words are easy to say and spell nothing unpleasant in Hebrew, English or Yiddish.
2. **Every rule taught is true.** Test each rule against 5 real siddur or chumash words that might break it; if one does, name the exception or narrow the rule.
3. **Never the Divine Name** in any form, in text, pictures or recordings (use ה׳; for siddur lines, the way the school's siddurim write it in learning materials). No other religions' symbols. Pictures: boys and men only, modest, kosher, no words in pictures except the plain letters the HoS allowed for the Aleph-Beis and nekudos pictures.
4. **Words a child sees:** 2-4 words of game hints; memory-picture lines "Name. Thing. sound!"; explanations only on grown-up screens. Read every line aloud as a weak 6-year-old reader and as a parent who has never taught reading.
5. **Test and look:** the checks in HANDOFF.md ("Checks") for what you changed, plus your own `tests/play-*.js` for a new screen. Play it as a child and as a grown-up at 1366x768 and at 390 wide; look at the pictures (scale 1). 0 errors in the console.
6. **The one-door rules:** one gold button per screen, no second door to the same place, no words about the app.
7. **Kodesh content** (siddur and chumash words, meanings) is listed in your pull request under "For the rebbe to check"; it goes live (nothing is held back) and the rebbe checks it after.
8. Write in the pull request: what the child and the grown-up see (with pictures), what you checked, and anything still waiting.

**Flow freely in everything else:** wording, order, layout details, art choices within the rules are yours. Do not stop to ask. Write your reason in your notes and keep going.

## 4. Never stop, never lose work
- **Do not end your turn to report, ask or wait.** After each step: commit, push your branch, update your seat's notes (a section with your seat's name in `kriah-site/HANDOFF.md` on your branch, and one line in `docs/kriah/LANES.md` on `claude/kriyah-board`: done, **the exact next step**, what waits on what), then go straight on.
- **Push at least every 20 minutes.** Credits can run out at any moment.
- **Something you need is not ready** (the rebbe's recordings, a picture, an answer): write "waits on ..." and do the next item in your seat; if your seat has nothing left, take the next open seat.
- **A question only the HoS can answer:** one line "HOS QUESTION: ..." in your notes and pull request, then keep working on something else. Never add the label `hold`.
- **Pictures:** Pictures that come back arrive in the Drive folder "Tashbar Art Inbox" (link in CLAUDE.md, art rule d); issue #1489 lists each arrival and whose it is. Look there before you re-order. Search `art/CATALOG.md` first; reuse what fits. Order new ones from the HoS's image account by email as a numbered order in `kriah-site/orders/` (example: `KRIAH-NEK-1.md`); check each picture that arrives against its order and the picture rules before it goes into `art/` with its catalog row.
- **When credits come back, or a new session gets this prompt:** read your seat's notes and `git log` of its branch; start at its exact next step.
- **Save credits:** read only the lines you need; run only the checks for what you changed; at most one helper agent.
