# Zoom, tricks and fun shticks in every game (HoS 2026-12-18)

**HoS 2026-12-18:** "Can you make it that you have the ability to go faster? So if you know the answer, you can zoom through ... you can do flips and tricks and add something so the repetition isn't so great in these games, or whatever other ideas you may have to make these games funner."
**HoS 2026-12-18, to every game builder:** "Ask everyone to add Zoom and tricks and any other shticks that add fun and excitement to the games to make the boys want to keep on learning."

Every 2.0 game seat (2G Builders' Yard, 2G2 Sky Bridges, 1G Snowline, 3G Switch Yard, 3G2 Case Files, GAME5 Midbar Dash, GAME6 Word Tower, and any new game) adds all three below. GSHARED builds the shared parts once; GDIR checks them under ingredients 5 (feel) and 7 (something new) of `GREAT-GAMES.md`.

## 1. Zoom: if he knows it, he flies
- A right first-try answer given quickly (Snowline: within 3.5 s of the question showing) makes the game go faster: travel, walking, loading and the next question come sooner.
- A slow, careful boy is never punished: no timer he can lose to, no shorter time to read, the question always waits for him. Zoom only shortens the waiting **after** he answers.
- A wrong answer, a second try or opening "How to do it" turns zoom off for that question, and the next quick right answer turns it back on.
- **No money for speed.** The server pays only for right answers (GameCore); speed changes nothing it pays.

## 2. Tricks: something different every time
- Each zoomed right answer plays a short trick (at most 1 second, never blocking the next question), and its name pops up beside him in big friendly letters with a short sound.
- **Never the same trick twice in a row.** At least 4 tricks per game; a bigger one every 4th quick right answer in a row.
- Tricks are movements of the real pictures already in the game (spin, flip, hop, swing, slide, bounce, camera swoop). Nothing new is drawn in code (RULES 17); a new character or prop comes from `art/` or a picture order.

## 3. Shticks: the world is alive and surprises him
Pick at least two that fit the story; change them every few levels so no round feels the same:
- **The world reacts:** trees drop snow, birds fly up, the crowd waves, lights come on, water splashes as he passes.
- **The guide shows up:** the guide (or a cast friend) appears now and then beside the action and cheers, hops or waves when he is right.
- **Streak names:** "3 in a row!", "On fire!", "Unstoppable!" (rotate the words; never the word "Grade").
- **Surprise moments:** a short bonus run, a night level, snow or rain, a race against his own best run (his own ghost), a slow-motion finish on the last answer of a round.
- **Big finish:** every round ends with something worth seeing (fireworks over the town, every light on, the train whistling into the station).

## The rules still hold
- The show goes to right answers (RULES 20): a miss never gets a trick, a zoom or a funnier show than a right answer.
- The skill stays the action: no tapping for fun without thinking, and every question still passes the two-right test (PROMPT-V6 section 4).
- Works at 1366 and 390 wide; never covers the question or the answer buttons; no fast flashing.
- Look at it as a boy at both sizes before review, and play 7 quick right answers in a row to see the tricks change.

## The model to copy
Snowline (`v2/app/games/snowline/`): `world.js` (`st.zoom`, `TRICKS`, `startTrick()`, `onTrick`, `zooming()`, pines that drop snow, Reb Nosson by the gates), `game.js` (`FAST_MS`, `fast` passed to `commit`, `trickPop`), `snow.css` (`.sl-trick`). Look: `/games/snowline/?lv=WS1`, answer quickly.

## Ideas per game (the builder decides)
| Game | Zoom | Tricks | Shticks |
|---|---|---|---|
| Sky Bridges | done: planks and walk 1.7-1.8x, gold trail | Spin, Flip, Cartwheel, Twist, High jump, Double flip | Reb Ezra hops, streak names change |
| Builders' Yard | crane swings fast | slab spin, bounce, crane flourish | trucks honk, workers wave |
| Switch Yard | train speeds through | whistle, wheelie bounce, car hop | signals flash green in a row, steam puffs |
| Case Files | detective dashes | magnifier twirl, hat tip, slide | clues glow, a pigeon flies off |
| Midbar Dash | dash speeds up | leap, roll, dune slide | dust swirls, camels look up |
| Word Tower | blocks fly into place | block flip, tower wobble-and-steady | windows light, flags wave |
| Snowline | done (model) | Spin, Flip, Twist, Grab, Big spin | pines drop snow, Reb Nosson hops |
