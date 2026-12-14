# Reading on the new stage (sample)

The game-feel stage (docs/LESSON-STAGE.md) laid over the 2.0 comprehension player
(Review Rooms, branch claude/focused-cerf-9arl4f, `review-room/index.html`).

- `kid.css` makes the player a full-screen kid stage: blurred cover behind, reviewer chrome hidden,
  bigger text, lettered answer cards, sticky top bar. Fits 1366x768 with no scrolling.
- `kid.js` adds the HUD (a reading shelf of 30 books, streak, money jar at 10 cents a first-try right),
  shake + low tone on a miss, burst + chime on a right, and stars + "New best" at the end.
  It reads the player's state through `window.__st()` and touches nothing else.

To use: copy the player folder, add `<link rel="stylesheet" href="kid.css">` before `</head>` and
`<script src="kid.js"></script>` before `</body>`.

Sample: T-0003 (Grade 3, The Case of the Tower Clock), published as a private artifact
https://claude.ai/artifact/QAkWXpGhRbmhaitrQ5WrLb (version 1797255345-653e). Checked: plays to the
end, 0 errors, Chromebook and phone.

## Version 2 (2026-12-14): its own player, `stage/index.html` (HoS: "Definitely do all this")
After the HoS's look ("still a page and a quiz"), a new player for story-case lessons, reading the same lesson JSON plus a `stage` block and a `guide` line per scene:
1. He reads in short parts (1-2 sentences, "Keep reading"); a tap on a word says it; "Read to me" lights each word as it is spoken.
2. A guide (Naftali, a crop of the book's own picture) gives one short spoken line per screen and the hints.
3. Proving: after the right answer he gets the magnifying glass, taps the proof, a lens zooms on it and the proof flies into his case notebook.
4. The case board fills with pictures (clock at 4:15, feather from Pixabay, sun), not words.
5. Case board celebration mid-lesson and a "Case closed" end: stars, money, books, the last case alone, New best.
The last case stays neutral (no hints, no right/wrong until the end). Pictures: see stage/PICS.md.

## Version 3 (2026-12-14): one stage for every reading case
`stage/index.html` now plays any Story Case lesson straight from the Review Room JSON (no copies, no edits to the lessons):
a lesson-card picker, sentence-tap proofs (two-piece proofs too), "one more like that, on your own" twins after a shown answer,
the "say it with proof" builder, suspects, guess, pages with no question, paragraphs, and a guide per book (crop of the book's
own picture) or a magnifier guide. Settings per lesson in `stage/lessons/stage.json`. How to run and test: `stage/PICS.md`.
Published sample: T-0001 (G2), T-0003 (G3), T-0006 (G4), T-0008 (G8) at the same link, version 1797276005-4a45.
