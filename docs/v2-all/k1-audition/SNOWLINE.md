# K1-AUDITION 3: Snowline as a Grade 1 boy who reads at K level

Enterprise (session_01JPKZXDSYPw7HZBdZUg2t7c), 2026-12-25. Board `74654a102`, built with `v2/build.js`, opened as the lesson opens it: `/games/snowline/?skill=WS.G1.U01&from=lesson` (20 G1 word rungs open this game). I built none of Snowline. (Earlier I reproduced one Snowline bug and reviewed the Cedar Peak game that uses its world; I did not change either.)

**How.** Real keys at 1366×768 and real touch at 390×844. Headless Chromium has no voice, so `probes/voice.js` stands in for one: it records every line the game asks to say, with its start, end and any cut. Screen text was not used to play. Probes: `snow1.js` (start, then idle), `snow2.js` (a scripted run).

## What a boy who cannot read gets

| Bar | Result |
|---|---|
| Spoken instruction | **Partly.** The word or question is spoken and repeated about every 12 s ("ran.", "bag.", "Which word rhymes with tap?"). The **how-to-play line is never spoken**: "Steer to your gate: hold ← or →. Then push on: Space." (1366) and "Hold a side to steer. Tap Go!" (390) appear only as text. |
| Opening | The 32-word story ("The road to Pinewood Hollow is buried in snow ... Ski 6 clean gates in a row.") starts at 0.2 s and is **cut at 5.0-5.3 s** by the first word, in every run (5 of 5). It also starts before any tap; on a real Chromebook speech before a tap may not play at all (not checked on hardware). |
| A demo that works muted | **Missing.** No hand or skier shows the move: steer, then push on. There is no together gate. |
| Two steps to answer | Steer to the gate, then a separate **Go!** (Space) to push on. A boy who steers and waits never moves. |
| Item kinds a non-reader can use | "read" (hear a word, find its gate) and "rhyme" are fair tests of the G1 skill. **Cloze items say "blank" aloud** ("Eli blank to Abba. Which word fits?", "Hop blank on a hat! Which word fits?"), which means nothing to a boy who cannot see the gap. |
| Mistake | A short spoken reason after a wrong gate: "bag. It starts with b, not c." Good. |
| Idle / no credit | **Passes.** With no input the gate waits: 4 minutes in one run, 0 asked, 0 right. The word repeats; nothing is counted. |
| Art and world | Library art: a real snowy slope, the patrol chief, word boards on the gates. Clear at both sizes. |

Not measured: how often a boy's steering lands in the lane he aims for (my one-press steering is not a fair stand-in, so I count none of its right/wrong results), the reteach after two misses, Chromebook audio.

## Verdict for the overhaul

**Keep the game, add the pre-reader layer.** The skill is the move (hear the word, ski to the gate that says it), the world is real, misses are explained out loud and idling earns nothing. What a K-level G1 boy is missing:
1. say the how-to-play line, and show it once: a ghost skier steers to a gate and pushes on, then one gate done together;
2. let the opening story finish (or shorten it), and start speaking only after his first tap;
3. replace "blank" in spoken cloze items with a pause or a hum, and say the three gate words on request;
4. consider pushing on by itself once he holds a lane for a moment (one step, not two), for the pre-reader level only.

Owner: G-SNOW (Snowline). Route through the board; I am not editing it.
