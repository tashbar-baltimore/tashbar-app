# Draft: the one pull request `claude/kriyah-system` -> main (SHIP seat)

Opened only after the HoS has looked at the preview and said yes (PROMPT section 4). Refresh the lists below from every seat's
HANDOFF notes on the day it is opened; the headings follow `.github/pull_request_template.md`.

Title: `Kriyah Kingdom: one course, Alef to Siddur (THE ONE SYSTEM)`

## What changed
- One map of 62 lessons in 9 lands (`course.js`), each naming the skills it teaches; one record per skill (`system.js`): solid, slipping.
- Placement walks the course; each day a warm-up (his slipping skills first) then his lesson (review, I do, we do, you do, check).
- Gates: 90% and every new skill read right; a skill slipping 3 times brings a short repair lesson; a repair failing twice becomes
  "worth checking" for the grown-up.
- Nothing random: every item from fixed, checked lists (`course-items.js`, 62 lessons + BANK); the random maker is gone.
- One ladder: ranks = lands passed; the race and the Warm-up Garden never count (`docs/kriah/ONE-LADDER.md`: every old door's home).
- The grown-up's card: place, solid / slipping, tomorrow's warm-up and why, repairs, worth checking.

## Why
HoS 2026-12-17: "I need the kk to have a real system that works and really takes kids from the beginning and the end and fills all
gaps. No randomness junk." and "Why doesn't it start with aleph beis the first level and grow."

## Seen as a boy (required for anything students see)
Pictures at 1366x768 and 390 wide from LESSONS (`docs/kriah/LESSONS-LOOK.md`), PROOF (play-system, play-garden) and SHIP (gate,
courtyard, lesson 1, fix it, garden, grown-up card). Preview the HoS looked at: https://claude.ai/artifact/Y9WmvWQaSRvQmMbADpwpRa

## Quality score table
Lessons: LESSONS seat's table (`docs/kriah/LESSONS-LOOK.md`); items: the independent reads by REVIEW/CHECK of `ITEMS-SPELLED.md`.

## Tests passed
- `tests/run.js` (spine.test, check-items, check-library, sim-system with the sweep) and every `kriah-site/tests/play-*.js`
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
