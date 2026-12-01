# Morning Express: handoff to a new chat

Start a new Claude Code session on this repository, branch `claude/exciting-gauss-dqis4a`, and say: **"Read docs/games/morning-express-HANDOFF.md and continue."**

## What it is
The Siddur fluency game of the 3D Skills Library (`docs/games/SKILLS-LIBRARY-PLAN.md`, strand 2), made with `docs/games/GAME-BUILDER-PROMPT.md` v2. A boy drives a steam train up a snowy mountain before sunrise to bring the minyan to the village shul. At each snow shed three word boards hang over three tracks; he throws the switch to the words that come NEXT in the tefillah, and that car couples onto his train, so his train becomes the line (read from the engine back, right to left). A wrong track ends at a buffer stop: bump, back out, How to do it, and only the right car lets him on (recorded once). The big moment, the **Sunrise Trestle**, opens only when every car is coupled: the whole line word by word, two lanterns at a time. The sunrise clock is the stake (the Sunrise star); he never loses.

- **Look link (made-up boy, Level 1):** https://claude.ai/artifact/C1JXDvGx8oSYekHc8V63SF
- Design: `docs/games/morning-express-design.md` (skill ladder, three ideas scored, one minute of play, the twelve points, worlds, red team)
- Register row: `docs/games/GAMES-REGISTER.md` (#2)
- Pictures: `docs/games/morning-express-picture-orders.md` (order MX-1, 24 pictures, emailed 2026-12-01 to the HoS's image account; subject "Tashbar picture order MX-1: Morning Express, 24 pictures")
- Models wanted later: `docs/games/morning-express-models.md`
- Source `tools/morning-express/` (`data.js` the line pack, `src/main.js` screens and the run, `src/world.js` the 3D world, `src/sfx.js` sounds on top of Midbar 3D's sound engine). It imports Midbar 3D's `art.js` and `audio.js` and uses its installed esbuild and three.js (`cd tools/midbar-3d && npm install` once).
- Build `node tools/morning-express/build.js` (`--preview <dir>` for a plain-file preview with a made-up boy). Built game: `web/games/morning-express/` (served at `/games/morning-express/`).
- Test `tests/lib/morningexpress.js` (in `tests/run.js`, both the full kit and the quick lane). Test hooks `window.MX` (made-up boys only): `fixed`, `hold`, `steps`, `auto(on,'R'|'W')`, `pick`, `toTrestle`.
- Evidence rows: skill `SID.EXP.W1.<item>` (`modeh.1`-`modeh.7` the cars, `modeh.w1`-`modeh.w12` the trestle words). Save: the memory engine's own save (`learn.js` unchanged), flag 16 on a level = arrived before sunrise.

## Round 1 (2026-12-01): design + slice 1, done
- Level 1, **Modeh Ani**, end to end: title, the meet card (the line lights car by car), seven snow-shed junctions, the Sunrise Trestle (12 words), sunrise, the village shul lights up, the end screen (stars, "2 of 10 for the minyan", the Sunrise star). Calm ride (two boards, slower, no sunrise race), Reduce motion (camera cuts, no shake), sound button, keys (1/2/3 at a shed, up/down on the trestle, Enter), and on phones big kit "lever" buttons under the boards in the same order.
- A fresh reviewer checked every car, wrong car and trestle word against the siddur: **all answers right, no Divine Name**; its four wording/label notes were applied.
- Looked at as a made-up boy at 1366x768 and 390x844 (test browser without a graphics chip only).
- Not done in this round (by the plan): a real Chromebook speed check; the pictures (until they arrive the world is built in code: no boy, men or Zeidy figures yet); the rebbe's recording of the line (the game plays clip `mx-modeh` when the app sends it); the app door.
- **Not merged and no pull request** (a pull request goes live by itself; this branch also carries the unmerged Midbar 3D work it was started from, and the game has no door yet).

## Next (round 2: every level + pictures)
1. Check the inbox for order MX-1; check each picture against its order and the rules; add to `art/` with catalog rows; use them (title, the engineer in the cab, the men walking into the shul, Zeidy on the cards, textures, sky).
2. World 1's other lines (the bracha start, Netilas yadayim, Birchos Hashachar 1-5, review), each a level; review junctions from earlier lines (spaced review from `learn.js`); the Fix-It siding and the daily mix; World 1's finale (ten men, the minyan).
3. The door: the HoS picks where the library lives (plan section 7, decision 6). Then a door file like `src/MidbarDash.html` that accepts `SID.EXP.*` evidence.
4. Round 3: the fresh 12-point review's fixes, a real Chromebook check, then the pull request (it goes live when its tests pass).

## The fresh 12-point review of round 1 (to fix in round 2, before the HoS calls it done)
Scores: mission 3, challenge 4, wrong holds 5, no standing still 4, action is the skill 4, big moment 3, variety 2, look 2, educational 3, his world grows 2, Kodesh 4, usable alone 4.
Fixes, most important first: (1) the trestle as a real moving beat that speeds up with strength, and hide unread words in the line bar there; (2) vary the seven junctions (station, open forest switches, sheds, tunnel, bridge); (3) show the men: waiting, boarding after a right car, walking into the shul; keep his train of tefillos on the title; (4) the paintings (order MX-1), or cast billboards until then; a less boxy engine; (5) the rebbe's Modeh Ani clip; a missed car comes back once later in the level; (6) "Tap that car" -> "Tap the sign that comes next"; label the line bar's "?"; (7) shorter tip on phones.

## HoS decisions (2026-12-01): the game is about SAYING the words
"Davening is all about saying the words. We're not so much doing Kriah now, we're doing davening." Also: "there's also an issue here of ... the kavana, the intention ... not just that you're saying words." And: "let's run the microphone check first."
- **The action becomes reading aloud:** he hears the rebbe's recording while the words light up, says it with the rebbe, then reads each car aloud; the train moves when the microphone hears the right car. Tapping only when there is no microphone.
- **Kavana:** each tefillah gets its meaning and its "why", as inspiration (to be written, checked by a rebbe, ideally in the rebbe's voice).
- **A separate game** for what to do when in davening and how to act in shul (not this one).
- Round 1's design questions and the 12-point fixes still apply where they fit, after the change above.

## Next (in this order)
1. **The microphone check, no boys** (plan section 9, step 1). Needs recordings: the rebbe reading Modeh Ani (each car, then the whole line, slow and at davening pace) and a few staff reading it right and with the real mistakes (skipping a car, לְפָנַי for לְפָנֶיךָ). Try small speech models that run on the Chromebook itself, plus matching his voice to the rebbe's recording; the computer only decides "this car, a look-alike, or not sure", never writes down free speech. Pass mark: right at least 9 times in 10. Nothing a boy says is recorded or sent anywhere.
   **Sent 2026-12-01:** the exact recording instructions, by email to Rabbi Khaver (subject "Morning Express: what to record for the microphone check (Modeh Ani)"): Part 1 his voice (`modeh-rabbi`: each car, the line slow, the line at davening pace, an optional English kavana thought), Part 2 two or three staff men (`modeh-staff-1..3`: the line, each car, six look-alikes, the line with a car skipped). Check that thread for the reply. Staff recordings are only for the check, never in the repository; his Part 1 goes into `art/sounds/` with catalog rows.
2. If it passes: round 2 builds reading aloud into the train (each car read aloud; the trestle read through at pace), the kavana lines, and the 12-point fixes. If it fails: read-along with the rebbe and tapping, and tell the HoS plainly what the computer could not hear.
3. The "what to do when / how to act in shul" game gets its own design (Game Builder prompt, a new register row).
