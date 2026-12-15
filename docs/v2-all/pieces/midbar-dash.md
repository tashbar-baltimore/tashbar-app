# Piece: Midbar Dash 2.0 (kriyah running game, Grades 2 and up; row G-K3, job B9)

- **What the HoS asked, in his words (2026-12-15):** "Start rebuilding the midbar dash." "Our best games should be rebuilt in 2.0 already." "It should be rebuilt with a whole nother level of excitement, of function, of graphics, of upgrades, of purpose ... immersive ... real ... comparable to something that you would buy." "Games need to be made to be part two of every core skill and complement and review and reinforce." Earlier (2026-11-30): "Reinforce Kriah ... for kids who ... have a hard time sitting down, focusing, retention ... deeply educational ... builds skills up ... the pictures extraordinary ... genuinely teaching, so he remembers it forever."
- **Code:** source `v2/games-src/midbar-dash/` (`src/` the game: `main.js`, `play.js`, `scene.js`, `moments.js`, `audio.js`, `art.js`; `engine/data.js` all content, `engine/learn.js` the learning engine; `build.js`). Built game `v2/app/games/midbar-dash/` (`index.html` the host, `play.html` the sealed game frame, `game.js` with three.js inside, `pics.js` its pictures). Pictures: 213 `dash-*` files and their catalog rows brought into `art/`.
- **Open it:** `/games/midbar-dash/` on the 2.0 site (board: Kodesh → Chumash → games). Preview boy: every level open, nothing saved, no money.
- **Status:** DRAFT, not reviewed. Day one (2026-12-15) = 1.0's Midbar Dash 3D (branch `claude/stoic-cerf-jtr3ys`, last work 2026-12-03, the version the HoS called "a different world") running unchanged in 2.0. The rebuild to the new bar starts from here.
- **Played as a boy (2026-12-15, 1366x768):** title (runner cards, Play, Worlds, Calm run), the World 1 story, 6 meet cards (Aleph...), a run through the oasis: walls with three lettered doors, light orbs, a door room on "What does it say?". No errors. Phone size: not yet.

## Fresh review (G8)
- **Review 1 (2026-12-15, a fresh reviewer that did not build it; 1366x768 and 390x844, Worlds 1-4):** LOOK 4 · CORRECTNESS 4 · EXCITEMENT 3 · FUN 3 · FEEL 4. **Not finished.** No page errors in 5 runs; every right answer checked was right.
- Fixed the same day: the end at the camp always shows his tent and a glowing ghost of the next piece to build; "Today you freed" no longer repeats; the wrong-answer card names the door he ran to; the storm border is lighter (most on phones); the gazelle pop-up no longer lands on the door moment; My Camp on a phone shows every name and price.
- Still to fix (in order): doors too small on a phone until the last second; English rule labels on World 4 doors; the "Find the door" card covers the gold sign up close; a boy who does nothing misses gate 1; a 3D My Camp view. Then a second fresh review.

## Comparable to a game you would buy (G0)
Measured against (never copied): the endless-runner feel of the best phone runners (speed, lane swipes, near misses, a chase behind you), and the adventure-map progress of a good kids' adventure game (worlds that open, friends to rescue, a camp that grows).
What it already matches: a real 3D world per place (oasis, canyon, rope bridge, dunes, springs, night camp), a chase (the sandstorm, the boulder), one big moment per level, finales, a camel ride.
What it does NOT match yet (the rebuild list, in order):
1. **Sound.** No Hebrew sound at all: the rebbe's recordings (204 clips for Worlds 1-2, list in `docs/games/midbar-dash-recordings.md` on the 1.0 branch) are not in. Until then the game cannot teach a sound by ear. HOS QUESTION: are the recordings made? Where are they?
2. **Something new every 15 seconds:** timed 2026-12-15 (the test computer runs at about a quarter speed; real time below): a gate every ~4 s, light orbs, the storm moment at ~24 s, the camel ride ~29 s, a chest ~34 s, the end ~55 s. It roughly meets the rule. DONE 2026-12-15: the first 20 s now have their own world events: after the first gate (~5 s) a herd of gazelles bounds across the path ahead; after the second (~8 s) a hawk swoops in and drops a line of light in another lane ("Follow the hawk to the light!"), so he steers for it. Played at 1366x768 and phone size; on a phone the gazelles look small.
3. **Upgrades he keeps:** DONE 2026-12-15, **My Camp**: the light he earns by reading builds his own camp, 12 pieces from a cooking fire (10 light) to a little palm (370), saved on his record (`ls` light spent, `cb` pieces built). Each piece stands in the 3D camp he runs into at the end of every run. Buttons: ⛺ My Camp on the title and the end screen; the end screen says when he can build. The end card stands to the right, and (2026-12-15) the end camera rises back over the camp so every piece he built shows (wide: the camp beside the card; phone: above it; played with 8 and 12 pieces at 1366x768 and 390x844). Next: runner gear he earns.
4. **Purpose:** DONE 2026-12-15, a clear mission per world on the Worlds screen: each tile shows who or what he saves there (the friend's face, Zeidy's lantern, the water jar, the camp), the mission in a few words, its skill in one line, and "Yehuda is free!" once done; the world he is on glows gold; the guide says his mission aloud. Still to come: tomorrow's reason to return (the Daily Gate, the Fix-It Tent with his weak sounds).
5. **Graphics:** the walls and doors are good; the runner is a flat painted cut-out in a 3D world. Order animated runners: WRITTEN 2026-12-15 as Order 9, `docs/art-orders/MIDBAR-DASH-9.md` (each boy: a smooth 16-frame run, turning views for lane changes, 16 moves; Zeidy's 4 poses; it also re-sends Order 8, which never arrived). Not sent yet (see the HOS QUESTION). Meanwhile he banks into each lane change with the pictures there. Still to do: check every world at phone size.
6. **2.0 checks the answers** (G7): today the game judges itself in the frame; 2.0 has no game server yet (preview, no money).

## Part two of every core skill (G00): coverage
Its ladder is the kriyah rungs (`LK.KRI.L01.01` to `L03.10`, then `LK.CHU.L02.02`-`L03.07`), 6 worlds, each level naming its rung (`engine/data.js`, `worlds[].levels[]`).
- **Complements:** every word comes from the app's own live kriyah lessons (generated, never retyped); every new sound is met before it is tested; a miss turns into a 4-second "How to do it" card.
- **Reviews:** sounds come back at 10 minutes, 1 day, 3 days, 1 week, 2 weeks, 1 month; each world ends with review levels and its Great Gate.
- **Reinforces:** strength 0-5 per sound; strength 3 only after right answers on two different days; 2 misses bring a hint, a calm re-teach and an easier gate; the Fix-It Tent serves his weakest sounds.
- **Its lessons (part one) in 2.0:** none yet (Kodesh kriyah lessons are not on the 2.0 engine). Not ready until they are.

## How to build and check
- `cd v2/games-src/midbar-dash && npm install --ignore-scripts` once, then `node v2/games-src/midbar-dash/build.js`, then `V2_OUT=<dir> node v2/build.js`.
- Play it as a boy with test hooks in the frame (`window.MD3`: `auto(true,'RRW...')`, `screen()`, `startLevel(id)`, `moment(kind)`, `finale()`); a ready script: start the page, tap Play, Let's go, Next on each meet card, then `MD3.auto` steers.

## Open questions
- HOS QUESTION: picture Order 9 (animated runners, `docs/art-orders/MIDBAR-DASH-9.md`) is ready, but this builder cannot reach your image account (its address is not in the repository or in the 04@ mailbox). Please send it, or give the address to the builder by the usual private way.
- HOS QUESTION: the rebbe's recordings of the Hebrew sounds (204 for Worlds 1-2): are they made, and where are they?
