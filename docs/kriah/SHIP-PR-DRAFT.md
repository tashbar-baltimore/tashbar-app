# Draft: the one pull request `claude/kriyah-system` -> main (SHIP seat)

Opened only after the HoS has played the pre-live link (`kriyah-prelive`, PRELIVE-TEST.md) and said yes (PROMPT section 4). Refresh the lists below from every seat's
HANDOFF notes on the day it is opened; the headings follow `.github/pull_request_template.md`.

Title: `Kriyah Kingdom: one course, Alef to chumash, read in the land's own room (THE ONE SYSTEM + THE WORLD)`

## What changed
- One map of 67 lessons in 10 lands (the Chumash Hall last: Bereishis 1:1-10 and 1:13, Prince = that land passed) (`course.js`), each naming the skills it teaches; one record per skill (`system.js`): solid, slipping.
- A boy who already practiced on the live site is never sent back to Alef: his golden door and the grown-up's one gold button ("Find his place") open placement first (`fromOld()`, `tests/play-fromold.js`).
- A new family starts alone: sign-up ends with "Where does he start?" (just starting: lesson 1; reads some Hebrew: the checkup first, then his gate).
- The parent's card shows his week (read on N of 7 days) and one thing to do at home; the rebbe and principal count a boy as started once he passed a lesson.
- Placement walks the course; each day a warm-up (his slipping skills first) then his lesson (review, I do, we do, you do, check).
- Gates: 90% and every new skill read right; a skill slipping 3 times brings a short repair lesson; a repair failing twice becomes
  "worth checking" for the grown-up.
- Nothing random: every item from fixed, checked lists (`course-items.js`, 67 lessons + BANK); the random maker is gone.
- One ladder: ranks = lands passed; the race and the Warm-up Garden never count (`docs/kriah/ONE-LADDER.md`: every old door's home).
- The Warm-up Garden reads the one record (THE WARM-UP GARDEN seat): a new game, Trace it (3 letters, 3 traces each, beside the memory picture); a letter slipping in his record leads Trace it, Which picture?, Build the word and Catch. Never counts. Tests: play-gardentrace, play-pegnek, play-garden.
- The grown-up's card: place, solid / slipping, tomorrow's warm-up and why, repairs, worth checking.
- THE WORLD (`docs/kriah/WORLD-PLAN.md`): outside stays alive for walking and choosing; the golden door opens on hinges and he walks
  into his land's room; the lesson rests on the reading stand; one light on the wall per skill of the land, lit when it turns SOLID
  (`room.js`, `quest.js`); GLORY when a land is done. The Letter Fortress is a painted room (KRIAH-ROOMS-1); the other lands keep
  the 3D stand-in room until their pictures come (it switches by itself, `rooms.json`).
- HEART (`heart.js`): first-minute wins, the guide who remembers, welcome back, Slow and big, his own shield, a treasure chest every 5th lesson,
  a secret place in a finished land (KRIAH-HEART-1, Fortress in).
- VOICE (`say.js`): the General speaks every line to the child (the browser's voice until the recordings come; never Hebrew by machine);
  the showing hand in the first games; shields on the readers' buttons; `tests/play-noread.js`.
- The library: 23 books, opening by course lesson (`library.js shelfAt`), the siddur books after the Siddur Palace's first lesson.

## Why
HoS 2026-12-17: "I need the kk to have a real system that works and really takes kids from the beginning and the end and fills all
gaps. No randomness junk." and "Why doesn't it start with aleph beis the first level and grow."

## Seen as a boy (required for anything students see)
Pictures at 1366x768 and 390 wide from LESSONS (`docs/kriah/LESSONS-LOOK.md`), PROOF (play-system, play-garden) and SHIP (gate,
courtyard, lesson 1, fix it, garden, grown-up card). What the HoS played: the pre-live link (Actions, kriyah-prelive, the run of this head), with its own test database `kriyah-test`; his test list `docs/kriah/PRELIVE-TEST.md`; his changes and their commits `docs/kriah/FEEDBACK.md`. (The older artifact previews are retired.)

## Quality score table
Lessons: LESSONS seat's table (`docs/kriah/LESSONS-LOOK.md`); items: the independent reads by REVIEW/CHECK of `ITEMS-SPELLED.md`.

## Tests passed
- `kriah-site/tests/play-cloud.js` on the Firebase emulators, now also on GitHub (the Kriyah job's "signed in" part, with rules.test and storage.test): all 29 pass at 1366 and 390. It found that a
  signed-in boy's record was never saved (Firestore refuses a list inside a list); fixed in store.js, guarded by `check-pack.js` in tests/run.js.
- `tests/run.js` (spine.test, check-items, check-library, heart.test, check-onedoor, check-voice, sim-system with the sweep) and every `kriah-site/tests/play-*.js`
  (GitHub plays them on this PR).

## Notes: For the rebbe to check (it goes live; he checks after)
- The letter order; the bare ך at the end of a word; Mah Tovu's dagesh (טֹּבוּ); a made-up word starting with a soft ב כ פ ת;
  early made-up beats ending in a sounded Alef (בָּאָ, אָבָאָ, גָּאָ); Tuf/Suf or Tov/Sov (one name); a Tzeirei shown as the
  look-alike in lessons 38 and 41 before it is taught.
- בְּכָל לְבָבְךָ: "l'vaw-v'chaw" (brain.js) or "l'vawv-chaw" (the Shema book); one reading for both (CHECK.md row 12).
- הָיְתָה, לָיְלָה (Sheva after a Kometz, no meteg): "haw-y'saw", "law-y'law".
- The Sheva memory line "Sheva. Two dots. Shh!" (CHECK.md row 13); the six grown-up rule texts (CHECK.md rows 6-11).
- The Chumash Hall's pesukim are letter for letter the live ones (Bereishis 1:1-10, 1:13; SHIP checked byte for byte). Their sound line
  now writes the doubling dot (hash-shaw-ma-yim, ham-maw-yim, mit-ta-chas, hai-yab-baw-shaw); the live steps wrote ha-shaw-ma-yim.
  Which way the school says it.
- Kometz Katan in וּבְשָׁכְבְּךָ ("oo-v'shoch-b'chaw"); the library's books 7-9 and their meanings.
- Every siddur and chumash word and meaning in the course: `kriah-site/ITEMS-SPELLED.md` spells each back, letter by letter.
- יִקָּווּ (double Vav) as read in the Chumash Hall.
- A Pasach closed by a Yud is written "ai" for the grown-up (vai-hee, vai-yo-mer, v'kai-yawm; "ay" stays the Tzeirei sound).
- The Morning brachos book starts at שֶׁלֹּא עָשַׂנִי גּוֹי: add the first bracha (the rooster's understanding) and the last (removing sleep) from a printed siddur (two REVIEW notes word the first one differently: the printed siddur decides), or name it "13 of the morning brachos".
- The Siddur Palace and Chumash Hall rooms (shelves of plain gold-spined seforim; the window views), and the word picture `kk-word-bimah`
  (pointed windows with a rayed roundel; shows an aron kodesh): re-order with round-topped windows if he says no.
