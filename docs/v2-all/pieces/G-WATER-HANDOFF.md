# G-WATER HANDOFF: the water race (math: fractions, decimals, percents, integers, number line)

Seat from `docs/v2-all/MATH-FINISH-PROMPT.md` section 3. Lock `claude/claim-math-finish-G-WATER`.
Session: session_01XZmJ1bEH2v8bRuYzH2NKJY. Working branch `claude/brave-carson-lfxquw`, merged into `claude/v2-all` after each step.

## Done
- 2026-12-20: seat claimed (lock branch + STATUS F line).

## Next step (exact)
1. Read Snowline (`v2/app/games/snowline/`), `v2/app/stage/game-kit.js`, `docs/v2-all/GREAT-GAMES.md`, FOCUS-TRAINING (on main), `v2/app/games/half.js`.
2. Pull the lesson list it takes (Bakery fraction lessons, decimal lessons dec3 dec5 adec5 mdec6 dec7 dec8 fdp7, Grades 6-8 integer and number-line rows) from `docs/v2-all/program/program.json`.
3. Write the chapter 1 plan here (story, river, boat, buoy rule, near-miss bank per level), then build chapter 1 in `v2/app/games/river/`.

## Chapter 1 plan (decided 2026-12-20)
**Name: The River Run.** Folder `v2/app/games/river/` (bank.js, help.js, world.js, game.js, river.css, index.html), built like Snowline
(3D three.js world from `v2/app/lib`, STAGE + GKIT, `?lv=`/`?skill=` handoff, `postMessage('half-done')`), its own look.
- **Story (shown, cast reused):** Yossi (the harbour pilot boy, `game-harbour-pilot-*`) brings the new Sefer Torah down the river to the
  harbour shul for its hachnasas Sefer Torah. The spring flood washed away the channel buoys. The river keeper (Reb Shimon,
  `game-harbour-keeper`) strung marker ropes across the river, marked like a number line. Only the right channel is deep enough.
  Payoff: the men of the shul (`game-harbour-men-group`) at `game-harbour-shul-front`.
- **The move IS the math:** across the river floats a marker rope = a number line (0, 1, 2 ... and its tick marks). Three channels
  (buoy pairs) sit at their TRUE places on that line. Two kinds of gate:
  - `spot`: the rope's marks show, the channels carry no number; "Steer to 3/4" = find the place. The two wrong channels sit where the
    usual mistakes land (counted from the wrong end, counted the marks not the spaces, added tops and bottoms, 0.07 for 0.7 ...).
  - `pick`: the channels carry boards with numbers in shuffled lanes, the rope is in mist; "Which is more?" After he steers, the mist
    lifts and every buoy shows its number on the rope (the line teaches why).
- **Levels of chapter 1 (one per lesson that has NO game now):** W1 efr5 (equal fractions, compare), W2 mix5 (mixed numbers on 0-3),
  W3 dec5 (+dec3: tenths, hundredths, thousandths; compare), W4 afr5 (add and take away fractions, like bottoms). Later chapters:
  ufr6 mfr6 dfr6 (c2), adec5 mdec6 dec7 (c3), fdp7 dec8 (c4), then the G1-3 Bakery rows and Grade 6-8 integer rows.
- **Run:** 12 gates (short daily session), pass 10; 3 of 12 from earlier levels (his misses first). A miss: the boat scrapes the shallows
  and slows (the wrong channel is shallow: sand shows), one line why, the gate comes back 2 later and a new one like it 6 later.
- **Focus training:** pressure (river speed, how close the look-alike channels sit) moves every 3 gates toward ~8 of 10 right; starts
  only after 4 of the first 5 right; skill never moves; "Calm water" switch turns off speed-up and the logs to steer around.
- **Second job:** between gates, driftwood logs float down; he steers left/right around them (bump costs speed, never money).
- **Money:** only the stage/server (S.right / S.wrong; GameCore gameRight/gameStreak/gameBest).

## Decisions
- Chapter 1 uses only art already in `art/` (boat-3 glb, pines, rocks, peaks, water texture, harbour cast and paintings): no wait.
  A river world kit (raft or river boat from behind, painted buoys, the river paintings for openings) is ordered as ONE kit after
  chapter 1 plays, if the fresh review asks for it.
- The lessons it takes get their `half.js` line only when the level passes its review (rule: "add each line when the level passes").

## Open problems
- M6 started The Harbour Pilot in 2.0 (`v2/app/games/harbour/`) for decimals; the finish prompt says no new work on it as designed. Check what exists and reuse its item bank.

## Checks
- `node v2/tests/game-mistakes.js` on the new banks; random-tapping test; play at 1366x768 and 390x844.
