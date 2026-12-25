# Ancient Expedition — HANDOFF (seat ADV-ANCIENT)

- **Seat:** session_01MRZDZKboirjkST1PMyDqfu (claimed 2026-12-25 UTC; lock `claude/claim-adv-ancient`; work branch `claude/sweet-hopper-nqrac6`). Board row: `docs/v2-all/MONDAY.md` ADV-ANCIENT.
- **What Meir asked (GAMES-2-REBUILD.md, adventure #18):** "Exploration: archaeology, decipher texts, uncover artifacts via reading/vocabulary/history." Matched here to Level 6 Word Study, Greek and Latin roots (`g6-words/ws1`–`ws7`), today played only as Snowline ski gates. No overlap with ADV-FORGE (Level 5 word parts).
- **Not wired yet:** `games/half.js` HALF.map is not edited (COORD / G-SKY place a game on its lessons). `src/V2Money.js` knows the id `ancient` (GAMES list + name).

## The game (one page)
- He leads a dig on foot (top-down canvas): a desert valley, dark tunnels, a ruined hall. Real walking with acceleration, sliding along walls, footprints, dust; a torch light in the tunnels; a sandstorm and wind in the hall.
- **The words are the lesson's own.** `index.html` loads `g6-words/ws1.js`…`ws7.js`, catches `WSU`, and `bank.js` uses each word's root split (`tele + scope`) and its sentence. `?skill=WS.G6.U0n` (the lesson handoff) opens that unit's site; earlier units' words mix in (1 in 3). Opened alone, the title map shows all 7 sites.
- Three chambers × 6 finds (18):
  1. **The Valley of Pillars — the root plates.** A sealed door and a sentence with a gap ("We saw the moon through a ___."). Carved plates lie round the door: the word's parts and wrong ones (the look-alike root vis/vid, scribe/script, duct/duce, vert/vers; another root; a piece from another word). He stands on each plate and presses Set, front of the word first; the word builds on the bar at the top; the door turns open.
  2. **The Dark Tunnels — the doorways.** An old wall right across the chamber with three doorways, each carved with a word. "Go through the door whose word has the root for 'build'." He walks through one. Wrong: it caves in, pushes him back, names the root in that word. The other two doorways never share the meaning or hold the root.
  3. **The Tablet Hall — the tablet.** A broken tablet with a gap; the root and its meaning are given; he types the whole word (on a phone, a letter pad). Slips named: ph for /f/, the look-alike root, the root broken, a piece misspelled.
- Watch me (find 1: the explorer walks and sets the plates himself, unpaid), Together on the first of each kind (a hint, no first-try credit), then 14 alone. A miss: GKIT.miss with the slip and How to do it; the same slip twice opens the Level 6 lesson itself (GKIT.sameTwice → sendBack). The find comes back once at the end of the chamber, unpaid.
- First-try right banks a **run** (up to 3), used with T / Run, refused near a find.
- **Kept on this device:** stars per site; the museum (a treasure per chamber with 3+ first tries: the bronze lamp, the clay jar, the stone tablet); the lantern (3+ first tries in the valley: a bigger light in the tunnels); the brush; the gold hat band (3 stars on 3 sites).
- Pause (P / Esc / button), Calm (no sandstorm, shake or flashing), keyboard and touch stick, adaptive quality (light layer at half resolution, capped particles).

## Catalog features used (GAME-FEATURE-CATALOG.md)
014 pause · 016 free movement · 018 camera (pulls back at the old wall) · 026 responsive scenery (doors open, wall sinks, cave-in, tablet mends) · 028 weather/light per chamber · 033 branching doorways · 053 run timing · 054 earned equipment (lantern) · 057 hub restoration (museum) · 063 missed-find revisit · 081/082 keyboard/touch · 086 calm.

## Files
- `index.html`, `ancient.css` — page, layout (phone media query).
- `bank.js` — `window.ANCBANK`: units from the lesson files, `deal`, `judgePlate`, `judgeDoor`, `judgeTyped`, `howTo`, `watch`.
- `world.js` — `window.ANCWORLD.create(canvas)`: chambers, connected maps (a closed pocket gets a corridor), explorer physics, paths (BFS), drawing, light, weather.
- `game.js` — the play, title map and museum, Watch-me autopilot, misses, chambers, payoff, end card (`half-done`), test hooks `window.__anc`.
- `v2/tests/ancient.js` — bank (37,800 finds) and a real-keys robot explorer at 1366 (whole dig, 3 mistakes on purpose) and 390 touch.

## Art
- Library only: `dash-open-w4-1`, `carved-stone-three-scripts`, `big-rock-in-desert-sand` (opening), `cyrus-cylinder` (payoff); library sounds named in game.js. The dig and explorer are drawn in code.
- **Art wanted later** (order when capacity returns, not sent): a top-down explorer sprite (boy in a wide hat, walk cycle), carved root-plate and doorway tiles, a stone-grinding door sound.

## Proof (builder = B)
- `node docs/v2-all/program/run-test.js $PWD/v2/tests/ancient.js` → FAILS 0, OKS 13 at the newest commit (twice). Robot runs: 100+ digs with 3 deliberate mistakes, all reach the payoff after the two map fixes.
- Fixed after robot play: a start pocket closed by rocks (now every open tile joins up); a boy could walk round the end of the old wall (now it spans the chamber, and his side must reach all three doorways).
- Independent cold review: see the MONDAY row (scores and MUST fixes).

## Next step
1. Apply the review's MUST/SHOULD fixes.
2. COORD / G-SKY: wire `ancient` into HALF.map for `g6-words/ws1`–`ws7` (now Snowline).
3. A Chromebook FPS check.
