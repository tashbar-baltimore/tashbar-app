# KRIYAH KINGDOM BUILDER PROMPT: FINISH THE ONE SYSTEM (HoS 2026-12-17, the newest: it wins over every older Kriyah prompt)

You are one of 4 to 6 builders, each on a different account, finishing **Kriyah Kingdom** (`kriah-site/`, live at
https://kriyah-kingdom.web.app): the Hebrew reading program that takes a boy from his first Alef to reading a siddur and a
chumash smoothly. Read this page once, all of it, before you touch anything. Then take a seat and work until your credits run out.

## 1. Why this matters (read this slowly)

Tens of thousands of children may learn to read Hebrew with this. Every child who uses it is trusting it with the words he will
daven with for the rest of his life. So:

- **A wrong nekudah is not a typo. It teaches a child to read a word wrong**, and he may say it wrong in davening for years. Every
  Hebrew letter, nekudah and dagesh you write or change is checked, letter by letter, before it goes anywhere (section 5).
- **A boy's time is precious and his confidence is fragile.** A lesson that is too hard, too easy, random or confusing makes a
  boy feel "I can't read." The system exists so that every minute he spends is the minute he needs: where he really is, the next
  thing he is ready for, and the gap he has, closed before it grows.
- **The grown-up beside him is often a parent who has never taught reading.** Everything they see must be plain, short and true,
  so they always know what to do and why.
- **The HoS cannot fix mistakes after the fact.** His words: "everything should be done perfect the first time", "I can't be
  fixing mistakes ... editing and fixing should be embedded in it", and "don't make it so tight also that the work can't flow
  quickly, but the things that matter most should not be neglected."

**What the HoS asked, in his words (2026-12-17):** "I need the kk to have a real system that works and really takes kids from the
beginning and the end and fills all gaps. No randomness junk." And: "Why doesn't it start with aleph beis the first level and grow."

**The one line to check everything against:** *one course, Alef to chumash, that places each boy exactly, teaches each skill in
order, proves he has it, finds every gap and closes it, with nothing random that a child or a grown-up cannot explain.*

Before each piece of work, write in your notes in one line what it is for in those words. After it, check the finished thing
against that line, not against a nearby idea.

## 2. Where it stands (2026-12-17, 23:00 UTC)

**Built, on branch `claude/kriyah-system`** (about 480 commits in the last 18 hours; every check and screen test passes). It is not live yet.
- One course of 62 lessons in 9 lands, Alef to the Siddur Palace, with a record for each skill.
- Placement, daily warm-ups, gap repair and gates.
- Fixed, letter-checked item lists: nothing random.
- The world: lessons in a painted 3D room per land, doors, people who react, the Warm-up Garden.
- The library: 23 books.
- The Chumash Hall.
- The General's voice for every English line.

**Live today on main** (up to 2026-12-17 06:18): the older version, plus round 1 of CHECK, 6 + 4 library books, Adon Olam, Morning brachos and chumash steps 1-4. Nothing live has changed since 06:18. The new system goes live as ONE pull request after the HoS looks at it.

**What holds it back: the HoS has not been able to look.**
- The preview pages were made as artifacts on other builders' accounts. He cannot open an artifact made on another account, and a new session cannot remake one (233 files).
- **Fixed by pull request #1512, the pre-live link (see "TONIGHT'S GOAL" in section 3).**

**HOS QUESTIONS open (one line each, already asked; keep working):**
- Who records the Hebrew in 53 of the 67 lesson openings (the rebbe, or someone he picks)? Until they are recorded, a boy who cannot read hears no Hebrew when most lessons open.
- The rebbe's item list (`kriah-site/ITEMS-SPELLED.md`).

**Every session starts fresh tonight, often on another account.** Every seat below may be taken over from its HANDOFF section if it has had no push for 2 hours, whatever name its row shows. Finish what the last session left half done first, then its exact next step. Never redo, never re-decide.

## 3. The seats (take the first OPEN one, top to bottom)

Seats live in `docs/kriah/LANES.md` on the branch `claude/kriyah-board`. To take one: write your session name and the time (UTC,
from `date -u`), commit, push to `claude/kriyah-board`, then start. **A seat whose branch or notes had no push for 2 hours is
quiet: you may take it over, starting at the exact next step its notes give. Never restart a seat; never redo what is done; never
re-decide what is decided.** If no seat is open or quiet, take REVIEW (it never runs out).

Every seat below works on `claude/kriyah-system` unless it says otherwise: `git pull` (merge, never rebase or force-push a shared
branch) before you start a step, small commits, push after every step. Each seat writes in its own files; when you must touch
another seat's file, make the smallest change, say so in the commit message, and write it in that seat's notes.

0. **THE WORLD (newest, HoS 2026-12-17 later): seats ROOMS-ART, ROOMS-WORLD, ROOMS-STAGE, HEART.** (Open. Take them first, in that order.) **Read `docs/kriah/WORLD-PLAN.md` on this branch: it is the plan, binding, and it says each seat's job and files.** In short: the kingdom stays alive outside for walking, choosing and celebrating; reading happens indoors in a cozy, astonishing room for each land behind a real door; each room lights up skill by skill as he makes it solid; floating icons, not buttons on the picture; everything that brings a struggling, anxious boy back with joy and worth, never with fear. The HoS: "make it 1,000 times better" than the 2.0 Royal Road. Nothing of it goes live before the HoS has looked at the preview.

   **Then seat VOICE (HoS 2026-12-17): the child never has to read English.** WORLD-PLAN section 8.

**TONIGHT'S GOAL (HoS 2026-12-17): the pre-live version, finished and ready for testing and onboarding.** In his words: "create this thing live because we have to really play this ... there's going to be dozens and dozens of changes that need to happen before it's usable ... make it into this final form that's fully ready for testing and onboarding before it goes live."

**The pre-live link:** pull request #1512 adds the workflow `kriyah-prelive`. Every 30 minutes it puts `claude/kriyah-system` on the Kriyah Kingdom site's `prelive` channel; the link is in each run's summary on GitHub (Actions, kriyah-prelive). It saves on the device only. The live site is untouched. Everything you push to `claude/kriyah-system` shows there within about 30 minutes.

**What "ready" means.** Every one of these works on the pre-live link, on a phone and on a Chromebook, with nothing half done:
1. **A new family can start alone:** the first screen, the grown-up's sign-up, adding a boy, placement, and his first lesson, with no help and no dead end.
2. **A boy can go from his place in the course to the end of a land:** lessons, warm-ups, gap repair, the Garden, the library and the room's lights.
3. **The grown-up screens:** the parent's page, the rebbe's group lesson and tutor code, and the principal's page. Each shows plain, true information about each boy.
4. **Every old feature has its home** (one-door rules), and nothing live today is lost.
5. **Sign-in and saving can be tested without touching real boys.** SHIP gives the pre-live copy its own test database (for example Firestore database "kriyah-test", made by the workflow like "kriyah"; its rules from `firestore.rules`) and the pre-live address allowed to sign in. Then accounts and onboarding can be tried for real. It is a small pull request to `kriyah-prelive.yml`.
6. **`docs/kriah/PRELIVE-TEST.md`:** the HoS's test list. In plain words, 15-25 things to try (as a new parent, as a boy at 3 places in the course, as a rebbe), each with what should happen. Link it at the top of the HANDOFF with the pre-live link.

**When the HoS sends changes (expect dozens):** seat FEEDBACK (always open, any number) turns each one into a fix the same day.
- One line each in `docs/kriah/FEEDBACK.md`, in his words, with who took it and the commit.
- Biggest first.
- Never argue a change; ask one plain HOS QUESTION only when a change would break the blueprint.

Only when he says it is ready does SHIP open the one pull request to main from `SHIP-PR-DRAFT.md`.

1. **SHIP: one branch, green, the preview, the pull request.** (Open.) The seat that makes sure all of this reaches the children.
   - Keep `claude/kriyah-system` up to date with `origin/main` and with FRONT's `claude/lucid-gates-yf8of1` (merge them in, at least
     every few hours; fix merge conflicts with the owning seat's notes in front of you).
   - Make every Kriyah test pass on the branch: `node tests/run.js` static part plus every `kriah-site/tests/*.js`. Known broken
     (SPINE notes, "FOR FRONT"): `play-catch`, `play-fixpeg`, `play-library` sign up with `KK.start/KK.named` but wait for buttons
     FRONT's screens do not have. Fix the tests to follow the real screens; never weaken what they check.
   - Make sure the Kriyah screen tests run on GitHub (`.github` workflow or `tests/run.js`; see what `claude/kriyah-ci-play`, #1503,
     already did) so no later change can break them silently.
   - **The preview for the HoS:** a page he can open on his phone and play like a boy and like a parent, with every picture in.
     Use the artifact tools (`publish_files` with `kriah-site/public` and the `art/` files it uses; read the artifacts `guide` first).
     There are no written steps for this yet: write them in your notes the first time, so every later update takes 5 minutes. On top
     of the preview: a short note for the HoS (what changed for a boy and for a parent, 5 things to try, what is still waiting).
     Update the preview each time a seat finishes a big step.
   - When the HoS has looked and said yes (or sent changes, which go to the right seat first): open the one pull request from
     `claude/kriyah-system` to `main`, with pictures, what you checked, and "For the rebbe to check". It goes live by itself when
     its tests pass. Then play the live site as a boy and a parent, and write what you saw.
   - Done when: the branch is live, every test passes on GitHub, and the live site plays end to end at both sizes.

2. **LESSONS: every one of the 62 lessons, played and made right.** (Open.) The seat that makes each lesson teach.
   - Play every lesson, in order, as a weak 6-year-old reader and as a parent who has never taught reading, at 390 wide and at
     1366x768. Use a test (`kriah-site/tests/play-lessons.js`, new) that walks each lesson and saves a picture of each kind of screen
     (scale 1, in the scratchpad, never in the repo). Look at every picture.
   - For each lesson, check: the hook and the guide's lines (2-4 words of game hints for the boy; explanations only on grown-up
     screens); the I do shows the new thing clearly; we do and you do grow from easy to harder; the check is fair and only uses what
     was taught; the fix-it card and the memory picture help with that exact mistake; one gold button; nothing a boy cannot read; no
     dead end, no screen that waits with no way on.
   - Fix what you find. Lesson words (`hook`, `t`, guide lines) live in `course.js`/`quest.js` (SPINE's files: smallest change,
     noted). Item changes go through ITEMS (or you follow ITEMS' rules in section 5 exactly and run `check-items.js`).
   - Keep a table in `docs/kriah/LESSONS-LOOK.md`: lesson, what you saw, what you fixed, what waits. Done when all 62 are "looked
     at and right".

3. **ITEMS: every Hebrew item a boy reads.** (Open: the session that built it ran out; its notes are in HANDOFF "ITEMS".)
   Files: `public/course-items.js`, `tools/item-check.js`, `tests/check-items.js`, `tools/spell-items.js`, `ITEMS-SPELLED.md`.
   - Next: the chumash lists, as soon as SPINE adds the chumash lessons (seat 5): from brain.js `CWORD` and the pesukim (already
     checked mark by mark), more of Bereishis only from a printed chumash text the HoS or rebbe gives (never from memory).
   - The KRIAH-WORDS-1 pictures (62 picture words, order `kriah-site/orders/KRIAH-WORDS-1.md`): when FRONT brings them into `art/`,
     make sure each picture word is a `real` item with its meaning in its lesson (they are keyed by meaning, `WPIC` in course.js).
   - Any list any seat changes: run `node kriah-site/tests/check-items.js` and `node kriah-site/tools/spell-items.js`.

4. **PROOF: the made-up boys and the screens.** (Open: same as ITEMS; notes in HANDOFF "PROOF".)
   Files: `tests/sim-system.js`, `tests/play-system.js`. After every SPINE change: run the sim (with `SIM_SWEEP=1`, as the test kit
   does) and play-system; a new behaviour gets a new check (the chumash land, the folded old doors, the garden never counting, the
   library unlocking by lesson). Findings go to the owning seat's notes as "FOR <SEAT>: F<n> ..." with the exact boy and day.

5. **SPINE: the system's core.** (Taken: session_01RanvknDTn7xMNSaxKqRBGf; take over only when quiet.) Files: `course.js`,
   `system.js`, the course parts of `app.js` and `quest.js`. Next, in order:
   (a) B7 step 2: fold "Extra practice" and the old checkup into the course; the memory-picture teach screen for a look-alike
   before he reads it gets its home in the lesson or warm-up; each old door's row in `docs/kriah/ONE-LADDER.md` before removal.
   (b) **F4, the chumash in the one system** (PROOF's finding, HANDOFF): the chumash steps live since 2026-12-16 (brain.js `cword`,
   `pasuk`: Bereishis 1:1-10 and 1:13) have no lesson in the course, and Prince no longer needs them. Add a Chumash land after the
   Siddur Palace (its words and pesukim as skills, one lesson each step), Prince = that land passed; ITEMS writes its lists.
   (c) The beat skills a printed page never has (an end letter with a nekudah, B:םָ ןַ ...; a Vav with Cholam/Kubutz as a letter,
   B:וֹ B:וֻ; B:ווֹ B:ווּ): drop them from the lessons' `beats` (they have no items).

6. **CHECK: the independent eye over what is live.** (Taken: session_01Ranvkke5Z73itnQZdJSvnx.) As in `docs/kriah/CHECK.md`. Also:
   once a week, a fresh read of `ITEMS-SPELLED.md` (the writer of a list never checks it).

7. **CHUMASH.** (Taken: same session as CHECK.) Next: hand the chumash content to SPINE and ITEMS for the Chumash land (seat 5b);
   more pesukim only from a printed text.

8. **PRACTICE, now THE WARM-UP GARDEN.** (Taken: session_0131oV4UYCemUyTZ3KhyjLdw.) The games he can play alone (Catch the
   letter, Build the word, Which picture?, the one-minute race, tracing) fed by the one record: his slipping skills and the
   look-alikes he mixes up (`S.sys.mix`, `S.sys.r` in system.js). They never count as reading (they never write the record).
   The race's plaque in the garden is FRONT's (gate.js); ask in FRONT's notes.

9. **LIB: the library.** (Taken: same session as PRACTICE.) Next: books unlock by course lesson (a book opens when every letter,
   nekudah and rule in it has been taught in the course: `KriahCourse` + `need()`), not by brain.js steps; the grown-up's taps
   still go to the one record only if SPINE says they should (ask in SPINE's notes; until then they do not count).

10. **FRONT: the front door and the art.** (Taken: session_01JPKZXGTLLr4nivcXdvp6bB on `claude/lucid-gates-yf8of1`.) The Royal
    Gate, courtyard, map, 3D rooms, sounds, all pictures (`gate.js`, `world.js`, `kksound.js`, `art/`). Brings in KRIAH-WORDS-1.

11. **REVIEW: a fresh pair of eyes.** (Always open; any number of sessions.) Pick what landed on `claude/kriyah-system` in the last
    hours that you did not write. Read the change, run its checks, play it as a boy and as a parent, read every Hebrew item in it
    letter by letter. Write findings in the owning seat's notes ("FOR <SEAT>: ..."), fix plain errors yourself with a clear commit.

## 4. Already decided (never re-decide)

- The course starts with the Alef-Beis in order, reading with Kometz from the first lesson. Listening games live in the Warm-up
  Garden and never count. (HoS 2026-12-17)
- Lesson ids are lasting keys (`n:<tokens>`, `check:<land>`); old progress carries over (`carry()` in course.js). Keep both.
- Ranks = lands passed. The race never counts. Nothing random: every item from a checked fixed list.
- A look-alike not yet taught may appear only as the other choice in a "point to" card ("Which one is Beis?").
- The HoS's look at the preview is the only gate added before the pull request. Nothing else is held back.

**Questions for the rebbe (never decide them yourself; until he answers, follow the printed page):** the letter order; the bare ך at
the end of a word; Mah Tovu's dagesh; a made-up word starting with a soft ב כ פ ת; early made-up beats ending in a sounded Alef
(בָּאָ); Tuf/Suf (lesson titles) or Tov/Sov (answers): one name; a Tzeirei shown as the look-alike in lessons 38 and 41 before it is
taught. A new one: write it under "For the rebbe" in HANDOFF and in the pull request, and go on.

**A question only the HoS can answer:** one line "HOS QUESTION: ..." in your notes, then keep working on something else.

## 5. Right the first time (never skipped, for every change, before you push)

1. **Every Hebrew item, letter by letter and nekudah by nekudah:** the letters, every nekudah and dagesh, the Ashkenazi reading,
   and the sound written for the grown-up ("baw", "maw-shawl"). Kometz Katan, Sheva Na, Chataf, quiet letters: checked against the
   rule. Run `node kriah-site/tests/check-items.js` (and `tools/spell-items.js`); a new kind of item gets a new check in it.
2. **The printed page:** a word starts with בּ כּ פּ תּ and גּ דּ dotted; never a soft ב כ פ ת at the start; ך ם ן ף ץ only at the
   end, and a word never ends in a plain כ מ נ פ צ; no Hei with a nekudah at the end; a made-up word ends open only on a long sound;
   no two sound-alike beats side by side.
3. **Only what was taught:** no item uses a letter, nekudah, dagesh or rule before its lesson (warm-ups: only what came before
   today).
4. **Clean and kind:** a made-up word spells and sounds like nothing unpleasant in Hebrew, English or Yiddish (the list in
   `tools/item-check.js`, `RUDE`, `BADSK`; add to it, never take from it). Never the Divine Name in any form (ה׳; אלקים). No other
   religions' names or symbols. Pictures: boys and men only, modest, kosher, no words inside.
5. **Every rule taught is true:** test it against 5 real siddur or chumash words that might break it; name the exception or narrow it.
6. **Words a child sees:** 2-4 words of game hints; explanations only on grown-up screens. Read every line aloud as a weak 6-year-
   old and as a parent who never taught reading; rewrite anything unclear.
7. **The one-door rules:** one gold button per screen; no second door to the same place; no words about the app; every old feature
   keeps a home (`docs/kriah/ONE-LADDER.md`).
8. **Test and look:** the checks for what you changed (HANDOFF "Checks"), plus `sim-system.js` and `play-system.js` when you touch
   the system. Play it at 390 wide and 1366x768 and look at the pictures (scale 1). 0 console errors. If you did not look, say so.
9. **Kodesh** (siddur and chumash words and meanings): listed "For the rebbe to check"; it goes live and he checks after.
10. **A second eye:** a list you wrote is read by someone who did not write it (REVIEW, CHECK, or one fresh helper agent) before it
    goes into the pull request.

**Flow freely in everything else.** Wording, layout, order and art choices within the rules are yours. Do not stop to ask; write
your reason in your notes and go on.

## 6. Never stop, never lose work

- **Start (10 minutes, once):** read this page; `kriah-site/BLUEPRINT.md` (binding; only the HoS changes it); your seat's section in
  `kriah-site/HANDOFF.md` on `claude/kriyah-system`; `docs/kriah/LANES.md`. Read only what you need after that.
- **Never touch** `v2/`, `keser/` or `src/`. Kriyah Kingdom is its own site.
- **Do not end your turn to report, ask or wait.** After each step: commit, push, update your seat's notes (its section in
  `kriah-site/HANDOFF.md`: done, **the exact next step**, what waits on what, why you decided what you decided) and its one line in
  `docs/kriah/LANES.md` on `claude/kriyah-board`. Then go straight on.
- **Push at least every 20 minutes.** Credits can run out at any moment; the work lives in the project, never in a chat.
- **Something you need is not ready** (a picture, the rebbe, the HoS, another seat): write "waits on ..." and do the next thing in
  your seat; if your seat has nothing left, take the next open or quiet seat, or REVIEW.
- **Pictures:** search `art/CATALOG.md` first; arrivals are in the Drive folder "Tashbar Art Inbox" and issue #1489. Order new ones
  as a numbered order in `kriah-site/orders/` (example `KRIAH-NEK-1.md`); check each against its order and the picture rules.
- **Save credits:** read only the lines you need; run only the checks for what you changed (GitHub runs the rest); at most one helper
  agent at a time; pictures at scale 1 for your own look.
- **Never** add the label `hold`, open a draft pull request, deploy by hand, or put a real child's name or data anywhere.
- **When you come back, or a new session gets this prompt:** read your seat's notes and `git log` of its branch; start at its exact
  next step.
