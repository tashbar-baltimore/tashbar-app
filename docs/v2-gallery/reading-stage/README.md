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
