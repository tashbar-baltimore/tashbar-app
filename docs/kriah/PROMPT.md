# KRIYAH KINGDOM BUILDER PROMPT: THE MAJOR UPGRADE, SHARPEN EVERYTHING (2026-12-18, the newest: it wins over every older Kriyah prompt)

You are one of several builders, each on a different account, finishing **Kriyah Kingdom** (`kriah-site/`, live at
https://kriyah-kingdom.web.app): the Hebrew reading program that takes a boy from his first Alef to reading a siddur and a chumash
smoothly. Read this page once, all of it (10 minutes), then take a seat and work until your credits run out.
The older prompt is kept in `docs/kriah/history/PROMPT-2026-12-17.md`; everything it decided stays decided (section 6).

## 0. THE HoS PLAYED IT (2026-12-18): HAMMER OUT THE FEEL FIRST. Every session does this before its own seat.

His words: "It's still choppy. Walking around is still choppy. The graphics are still choppy. When you start, you get like a little
bit stuck ... When you walk in, it's confusing. There's still labels covering some of the pictures. The icons moving in and out,
bigger and smaller, look weird ... The person who's learning with the kid has to like click first 3 dots and then click next and then
click 'He got it'. Like there's just too many ... I would love ... a quick demo ... get the kid excited where you can go. Where's the
steps? Where's he going with all of it?" The six rows are HOS-1218-1..6 in `docs/kriah/FEEDBACK.md` (on `claude/kriyah-system`).
Take the first row with no name, write your session and time in it, fix it, and look at it on the pre-live link at 390 and 1366.

1. **Smooth (HOS-1218-1).** Measure frames per second while walking, entering a room and in a lesson, with Chromebook-like limits
   (Playwright CPU throttle 4x, 1366x768). Below 50 is a fail. Cut what drops frames (shadows, pixel ratio over 1.5, extra lights,
   per-frame DOM work, big textures). No jumps in the camera: one eased move from place to place. Write the numbers in the row.
2. **Never stuck, never confusing (HOS-1218-2).** From the gate to his first right answer: count every screen and every tap. On
   every screen the one gold button is the next step and the General says it in 2-4 words. No screen where a new boy does not know
   what to tap. Remove any step that does not teach or place him.
3. **The opening tour (HOS-1218-3).** A 20-30 second flyover that plays by itself the first time (and from a button in the
   courtyard later): the path of the 10 lands from the Alef gate to the Chumash Hall, a light at "You are here", what he wins in
   each land, and the General: "This is your kingdom. Let's go!" Then straight into his first step. Painted pictures where they
   exist; no new art needed to start.
4. **No label on a picture (HOS-1218-4).** Every name tag, tooltip and caption sits beside or under a picture, never on it. Check every
   room and the courtyard at 390 and 1366.
5. **Icons stay still (HOS-1218-5).** No looping grow-and-shrink or in-and-out. An icon moves once, when something changes (a new
   light, a new jewel), then rests.
   **His model (HoS 2026-12-18):** "I like the floating icon type symbol things that we have in the rooms of Royal Road ... very clean
   and very fun to use. They float and they're not buttons ... wherever we can put them." That is 2.0's room ring
   (`v2/app/royal/ring.js` on `claude/v2-all`, rule 19 in `docs/v2-all/RULES.md`): picture icons that float on a slow ring, the
   front one a little bigger with its name under it, tap or swipe. Wherever a boy picks where to go or what to open (the courtyard's
   places, a room's choices, the Warm-up Garden's games, the Library's shelf), use floating icons like those, with a gentle float and
   no pulse. Answers inside a lesson and the grown-up's Right / Not yet stay buttons.
6. **The grown-up taps once per step (HOS-1218-6).** Today "Meet" asks for 3 taps on the lights ("say it 3 times"), then Next; a
   look-alikes card adds a Next; "Watch me" and "Together" each add a Next. The method behind them (he says each new letter 3 times;
   the grown-up shows, then they read together) stays: it is how a sound is learned. The taps go:
   - Meet: one tap, "He said it 3 times" (the three lights fill one after another by themselves), and the lesson moves on;
   - Watch me and Together: they move on by themselves when the General has finished, with a quiet "Again" for the grown-up;
   - Read: Right / Not yet, moving on by itself (already so).
   Count the grown-up's taps in a whole lesson before and after, and write both numbers in the row.

7. **A miss costs him something, and is never more fun than a right answer (HoS 2026-12-18, for every game: "it can't be funner to mess
   up ... It almost like incentivizes them to actually put the wrong answer in on purpose").** In the Warm-up Garden games and the race:
   a miss sends him back 1-3 steps to read those again, or costs his streak; it lasts about a second, quieter than a right answer, never a
   fun animation. The right answer is the show. Test: 10 wrong in a row must be slower and duller than 10 right. (Inside a lesson,
   "Not yet" stays gentle: fix it right away, as now.) Rule 20 in `docs/v2-all/RULES.md` on `claude/v2-all` says it in full.

When all six rows show "What he sees now", SHIP refreshes the pre-live link and writes the HoS one short note: what changed and the
link. Then go on with your seat in section 3.

## 1. Why this matters

Tens of thousands of children may learn to read Hebrew with this. **A wrong nekudah teaches a child to read a word wrong**, and he
may say it wrong in davening for years. **A boy's confidence is fragile:** a lesson that is too hard, too easy or confusing makes him
feel "I can't read." **The grown-up beside him has often never taught reading.** The HoS: "everything should be done perfect the
first time"; "No randomness junk."

**The one line every piece of work is checked against:** *one course, Alef to chumash, that places each boy exactly, teaches each
skill in order, proves he has it, finds every gap and closes it, with nothing random that a child or a grown-up cannot explain.*

## 2. Where it stands: read `docs/kriah/STATE-2026-12-18.md` (5 minutes) before anything else

In short: the whole new system is built and every test passes, on `claude/kriyah-system` (657 commits, not live yet). The pre-live
link https://kriyah-kingdom--prelive-z7g0icw6.web.app plays it. It is good. **This round makes it sharp:** placement that is really
exact, screens where the thing he must read is the clearest thing, no untaught Hebrew anywhere (pictures too), every opening spoken,
a whole week proven on the real screens, and a project a new session can pick up in 5 minutes. Then the HoS plays it, and it ships.

## 3. The seats (on `docs/kriah/LANES.md`, branch `claude/kriyah-board`; take the first OPEN one, top to bottom)

To take a seat: write your session name and the UTC time (`date -u`) in its row, commit, push to `claude/kriyah-board`, start.
A seat with no push for 2 hours is quiet: take it over at the exact next step its notes give. Never redo, never re-decide.
If no seat is open or quiet, take REVIEW. **When the HoS sends changes, seat FEEDBACK comes before every other seat.**

All work is on `claude/kriyah-system` unless a seat says otherwise: `git pull` (merge; never rebase or force-push) before each step,
small commits, push after every step. Each seat owns the files named in its row; to touch another seat's file, make the smallest
change and write it in that seat's notes.

**0. CLEANUP (one session, first, about 2 hours; nothing else waits on it except the HANDOFF rule).**
   - **The pre-live link refreshes reliably** (GitHub ran no schedule from 2026-12-17 23:40; a push trigger in main's workflow would
     not fire, because a push runs the workflow file of the branch pushed). Until a sure trigger exists, SHIP starts it by hand after
     each big step: `gh api -X POST repos/tashbar-baltimore/tashbar-app/actions/workflows/kriyah-prelive.yml/dispatches -f ref=main`
     (it only builds the prelive channel; the live site is never touched). CLEANUP may add a sure trigger in a small PR to `main`
     (for example a step in `kriyah-system`'s own push that calls that dispatch with the workflow token, if the repo allows it).
     Check a run's log says "Saves to the test database kriyah-test" and that sign-up works on the link (a made-up email).
   - **HANDOFF.md becomes a handoff, not a diary:** move today's `kriah-site/HANDOFF.md` whole to `docs/kriah/history/HANDOFF-2026-12-17.md`
     and write a new one of **at most 150 lines**: the links (pre-live, test list, FEEDBACK), the decided list, the checks and how to
     run them, then **one section per seat of at most 12 lines**: done (one line), the exact next step, waits on. Copy every open
     "FOR <SEAT>" finding and every HOS/rebbe question into it; nothing open is lost.
   - **LANES.md rows at most 300 characters** in "Notes". From now on: no commits that only fix a time; a note's time is the time you
     write it (`date -u`).

**1. PLACE: the checkup places him exactly** (`system.js` placement, its screens in `app.js`; with SPINE's notes).
   - Today one miss decides his start (system.js: start = first lesson with a skill not read right; after a miss only easier items are
     asked). New rule: **a miss is re-asked once, later, with a different item of the same skill; a skill counts as "not yet" only after
     2 misses**; the checkup keeps probing past a single miss in every section; it still ends in about 2 minutes and still stops a section
     after real trouble.
   - It ends with one plain sentence for the grown-up ("He reads every letter and Kometz and Pasach. He starts at Chirik.") and the
     choice to start earlier; nothing moves until the grown-up chooses (decided).
   - Proof: new made-up boys in `sim-system.js`: a strong reader with one nervous slip, a boy who guesses, a boy who knows letters but
     not nekudos, a boy with one hole in the middle (Veis/Beis). Each must land where a rebbe would put him. play-start, play-local pass.

**2. LESSON-POLISH: every lesson screen sharp, at 390 and 1366** (`quest.js`, `room.js`, `stage.js`, `site.css` lesson parts).
   - **The thing he reads is the biggest, darkest thing on the screen:** the "I do" Hebrew is drawn pale grey today; make it full
     strength; check every card kind (meet, I do, we do, you do, check, fix-it, warm-up) for contrast (WCAG AA at least) and size.
   - **Lesson order inside a lesson: letters before the nekudah** ("Meet Alef, Beis and Kometz" opens with Kometz today). Apply the rule
     to every lesson that meets a letter and a nekudah together.
   - **On a phone he sees his lights grow:** the card covers the lanterns today. Lay the phone room out so the card and at least the row
     of lights for this lesson are both visible, and a light lighting is seen the moment it happens. The progress diamonds and chest count
     big enough to read at arm's length. No text ghosting behind the lanterns.
   - **The grown-up's line is easy to read:** at least 16 px, high contrast, never cut off, the key words bold.
   - Replay all 67 lessons at both sizes with `tests/play-lessons.js` and update `docs/kriah/LESSONS-LOOK.md`.

**3. PICTURES-TRUE: no Hebrew he has not been taught, anywhere, pictures included** (`pegs.js`, the art orders; with ART).
   - Lesson 1's Kometz memory picture (`abp-nek-kometz`) shows Kometz under a **Mem** (taught in lesson 17). Find every memory picture,
     word picture and room picture that shows a Hebrew letter or nekudah, list the letters each shows, and check each against the lesson
     where it first appears. A picture with untaught Hebrew: a new picture is ordered (Alef + the nekudah, order in `kriah-site/orders/`)
     and, until it comes, the card shows no picture rather than a wrong one.
   - Add the check to `tests/check-items.js` (a table of the Hebrew in each picture, by file name), so it can never come back.

**4. WEEK: one boy's real week, proven on the real screens** (`tests/play-week.js`, new; PROOF's files).
   - Three made-up boys (starts at Alef; placed at Pasach; a mixer of Beis/Veis), 7 days each, on the real screens at 390: warm-ups,
     lessons, a repair, a land gate, a day missed, welcome back, the grown-up's card each day. Every day must make sense to a parent who
     reads only the card. Findings go to the owning seat as "FOR <SEAT>: W<n> ..." with the boy and the day.
   - **The Chromebook test:** run the courtyard, a door and a lesson with Playwright CPU throttling (4x) and a 1366x768 window; the room
     must open in under 3 seconds and never stutter in a lesson. Fix or write what costs the time (FOR ROOMS-WORLD / ROOMS-STAGE).

**5. VOICE: every line a non-reader needs is heard** (`say.js`, `VOICE-LINES.md`, `art/sounds/`).
   - The 167 lines went to the HoS (Gmail thread 1a2867e43a77d840). When files come back: mp3, `art/sounds/` with catalog rows, each id
     in `REC`, then play-noread and check-voice. Until then: make every silent opening still work for a non-reader (the General points and
     shows; the letter glows; never a machine voice for Hebrew).

**6. ART: the rooms and their lights** (ROOMS-ART's files: `kriah-site/orders/`, `art/`, `tools/room-intake.py`, `rooms.json`).
   - Keep bringing in KRIAH-ROOMS-1 (18 of 73), HEART-1 secret places (3 of 10), ROOMS-2 door leaves and icons, and the new
     PICTURES-TRUE orders. Check every picture against its order and the picture rules before it goes in.

**7. SHIP: the pre-live link, the branch green, the one pull request** (as in the older prompt, seat 1).
   - Merge `origin/main` into `claude/kriyah-system` every few hours; every Kriyah test passes; GitHub runs them (including the new
     "signed in" part; watch its first run).
   - Keep `docs/kriah/PRELIVE-TEST.md` true to the screens and `docs/kriah/HOS-PREVIEW-NOTE.html` current; ask the HoS (one line) to
     play the pre-live link as soon as seats 1-3 are done.
   - When he says yes: the one pull request from `docs/kriah/SHIP-PR-DRAFT.md` ("For the rebbe to check" included). Then play the live
     site as a boy and a parent at both sizes and write what you saw.

**8. STRUCTURE (after CLEANUP, one session; only with every test passing before and after).** `app.js` is one 128 KB file that every
   seat edits. Split it by screen with no change in behaviour: the sign-up and gate flow, the grown-up pages (parent, report, rebbe,
   principal), the palace and Treasury; `index.html` loads them in order; `tests/check-onedoor.js` and every play test pass unchanged.
   Then give each new file one owner in LANES. Do it in one sitting, announce it in LANES first, merge often.

**9. FEEDBACK (always open, before every other seat when the HoS sends changes).** One row each in `docs/kriah/FEEDBACK.md`: his words,
   who took it, the commit, what he sees now. Biggest first. Never argue a change; one "HOS QUESTION: ..." only when it would break the
   blueprint.

**10. REVIEW (always open; any number).** Pick what landed on `claude/kriyah-system` in the last hours that you did not write. Read it,
   run its checks, play it as a boy and a parent, read every Hebrew item letter by letter. Findings in the owner's notes; fix plain errors
   yourself with a clear commit.

**Seats that continue unchanged:** SPINE (the record, lessons, gates; also helps PLACE), ITEMS (every item list), CHECK (the
independent eye on what is live, `docs/kriah/CHECK.md`), CHUMASH (more pesukim only from a printed text), the Warm-up Garden, LIB,
HEART, ROOMS-WORLD, ROOMS-STAGE: each at the exact next step in its HANDOFF section.

## 4. Right the first time (never skipped, for every change, before you push)

1. **Every Hebrew item, letter by letter and nekudah by nekudah:** letters, every nekudah and dagesh, the Ashkenazi reading, and the
   sound written for the grown-up ("baw"). Kometz Katan, Sheva Na, Chataf, quiet letters checked against the rule. Run
   `node kriah-site/tests/check-items.js` and `node kriah-site/tools/spell-items.js`; a new kind of item gets a new check.
2. **The printed page:** a word starts with בּ כּ פּ תּ dotted; never a soft ב כ פ ת at the start; ך ם ן ף ץ only at the end, and a word
   never ends in a plain כ מ נ פ צ; no Hei with a nekudah at the end; a made-up word ends open only on a long sound.
3. **Only what was taught**, on every card and in every picture: no letter, nekudah, dagesh or rule before its lesson.
4. **Clean and kind:** made-up words sound like nothing unpleasant (the lists in `tools/item-check.js`: add, never remove). Never the
   Divine Name (ה׳; אלקים). No other religions' names or symbols. Pictures: boys and men only, modest, kosher, no words inside.
5. **Every rule taught is true:** test it on 5 real siddur or chumash words that might break it.
6. **Words a child sees:** 2-4 words of game hints, spoken; explanations only on grown-up screens. Read each line as a weak 6-year-old
   and as a parent who never taught reading.
7. **One door:** one gold button per screen; no second door to the same place; no words about the app; every old feature keeps a home
   (`docs/kriah/ONE-LADDER.md`, `tests/check-onedoor.js`).
8. **Test and look:** the checks for what you changed (HANDOFF "Checks"), plus `sim-system.js` (with `SIM_SWEEP=1`) and
   `play-system.js` when you touch the system. Play it at 390 and 1366x768 and look at the pictures (scale 1, in the scratchpad, never
   in the repo). 0 console errors. If you did not look, say so.
9. **Kodesh** (siddur and chumash words and meanings): listed "For the rebbe to check"; it goes live and he checks after.
10. **A second eye:** a list you wrote is read by someone who did not write it (REVIEW, CHECK, or one fresh helper agent).

## 5. How to work

- **Start (10 minutes, once):** this page; `docs/kriah/STATE-2026-12-18.md`; `kriah-site/BLUEPRINT.md` (binding; only the HoS changes
  it); your seat's section in `kriah-site/HANDOFF.md`; `docs/kriah/LANES.md`. After that read only the lines you need.
- **Never touch** `v2/`, `keser/` or `src/`. Kriyah Kingdom is its own site.
- **After each step:** commit, push, update your seat's section in HANDOFF (done, the exact next step, waits on, why) and its one line
  in LANES (at most 300 characters). Then go straight on. Push at least every 20 minutes.
- **Something you need is not ready** (a picture, the rebbe, the HoS, another seat): write "waits on ..." and do the next thing; if your
  seat has nothing left, take the next open or quiet seat, or REVIEW.
- **To see the pre-live link from a cloud session:** the environment must allow `kriyah-kingdom--prelive-z7g0icw6.web.app` and
  `www.gstatic.com` (ask with the environment tool; never in chat). Locally, `tests/play-cloud.js` on the Firebase emulators (HANDOFF
  SHIP says how, also with no gstatic access).
- **Save credits:** read only the lines you need; run only the checks for what you changed (GitHub runs the rest); at most one helper
  agent at a time; pictures at scale 1 for your own look.
- **Never** add the label `hold`, open a draft pull request, deploy by hand, or put a real child's name or data anywhere.

## 6. Already decided (never re-decide)

**A MOMENT TO LOOK AT THE ROOM (HoS 2026-12-20).** He saw that the card covers the middle of each room, often its nicest part: "It's weird that the middle of the picture sometimes is the nicest part of the picture, and then it gets covered with the letters." His decision: "Do a moment to look first. I like that. Maybe in between stuff also they should open up and they should see again ... Maybe just in between sets or during a break, in between lessons, when they're stretching." Built (quest.js `look`, ROOMS-ART 01RmCu9p): the whole room shows for 3 seconds before the first card, 1.8 seconds between sets, and during the stretch the card steps aside; a tap brings the card back at once.

**WHAT THE SIDDUR PALACE AND THE CHUMASH HALL TEACH (HoS 2026-12-20).** His words: "the city room should teach the basic davening that a young boy davens. Very simple, very clear ... and Chumash should teach Bereshis, I guess. First parak to start with." So: the Siddur Palace teaches only the tefillos a young boy says (now Modeh Ani, Mah Tovu, Torah Tziva; Shema's first line, written with ה׳, is a good next one for the course seat), and the Chumash Hall teaches Bereishis perek 1, day by day. In the rooms (teach.js) a shield shows the first word of each tefillah or pasuk he has read, and a tap tells what it is, in plain English (the rebbe says the Hebrew).

**EVERY PICTURE TEACHES ITS LAND (HoS 2026-12-20, binding on every picture, room, door, icon and landscape).** His words: "Everything
about each part of the journey should be pegging to the lesson. If they're learning nekudos, there should be nekudos art and eggs, and
every type of [nekudah] should be embedded in the artwork and in the landscape. Everything that can should be teachable, while keeping
it magnificent." So: (1) each land's room, door, icons and outdoor landscape are designed from that land's list of letters, nekudos and
skills (course.js); (2) each nekudah it teaches lives in the scene as a real object of EXACTLY its shape, in its place under/over where a
letter would be: Segol three eggs in a nest (two on top, one below), Tzeirei two eggs or lanterns side by side, Chirik one pearl/seed/stone,
Patach a plank/bench/oar lying flat, Kometz a small T (little table or stool), Cholam one star or moon high on the left, Kubutz three stepping
stones down on a slant, Sh'va two dots one above the other; (3) letters are never painted in: the art has blank plaques, banners, shields,
niches and the code sets the letter there; the room holds objects whose names start with its letters' sounds (bayis for Beis); nothing from
a later lesson (PICTURES-TRUE; check-items); (4) a boy may tap any teaching object: the rebbe's recording says the Hebrew, until then a short
English line ("Three eggs. That's a Segol shape!", on VOICE-LINES.md); taps never count and never interrupt the card; (5) magnificent first:
3 to 6 strong teaching things per room, one-gold rule kept; (6) what cannot teach well (a hinge, the floor) stays just beautiful.

- The course starts with the Alef-Beis in order, reading with Kometz from the first lesson. Listening games live in the Warm-up Garden
  and never count. (HoS 2026-12-17)
- Lesson ids are lasting keys (`n:<tokens>`, `check:<land>`); old progress carries over (`carry()` in course.js). A boy from the live
  site is never sent back to Alef.
- Ranks = lands passed. The race never counts. Nothing random: every item from a checked fixed list.
- A look-alike not yet taught may appear only as the other choice in a "point to" card ("Which one is Beis?").
- Reading happens indoors in each land's room; the kingdom outside is for walking, choosing and celebrating (WORLD-PLAN).
- The child never has to read English (WORLD-PLAN section 8). The machine never says Hebrew.
- The pre-live copy saves only to its own test database `kriyah-test`; the HoS's look at the pre-live link is the only gate before
  the one pull request.

**Questions for the rebbe (never decide them yourself; until he answers, follow the printed page):** the letter order; the bare ך at
the end of a word; Mah Tovu's dagesh; a made-up word starting with a soft ב כ פ ת; early beats ending in a sounded Alef (בָּאָ); Tuf/Suf
or Tov/Sov; a Tzeirei shown as the look-alike in lessons 38 and 41 before it is taught; his check of `kriah-site/ITEMS-SPELLED.md`.

**Questions for the HoS (one line each, already asked; keep working):** who records the 167 voice lines (sent); may the moon shield be
a choice; a lawyer reading the sign-up agreement; please play the pre-live link (`docs/kriah/PRELIVE-TEST.md`).
