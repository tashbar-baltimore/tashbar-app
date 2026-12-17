# Snowline: great-game score (GDIR, RULES 16)

# RE-SCORE 2026-12-17 15:45 UTC (GDIR, session_011PPoh4jKpjcEYdBV1QDTVD, built no game), version 1042eb5d5 (GDIR change 1: tumble, gate flash, one-line miss)

Played as a new boy at 1366: the title, Start, a whole first slope (20 gates of read, find and fit, one wrong gate on purpose) to the end card. Speech caught; every HTMLMediaElement play counted.
- **Sound (2):** not one recorded sound or music file played in the whole slope (0 plays): the sounds are made in code, and there is no music. The other games now share recorded loops (`GKIT.music`, `art/sounds/game-music-*`).
- **Story (3):** still a text card: "The road to Pinewood Hollow is buried in snow. Mark the safe line, pole by pole." over the slope, three lines. The end card sits on a lovely painted snowy village at dusk, but nobody is in it and nothing shows the sleds arriving.
- **Mistakes (3):** on the wrong gate the right gate turns gold; the tumble was not caught in my shots (10-15 s per gate under software graphics here), and SNOW-GDIR-1's must-fix (FIX4) still stands as written in the queue. Score held at 3 until it is seen.
- **Graphics (4):** painted pines, painted skier from behind, painted guide, big clear gate signs; the end card's village painting.
- **Suspense:** "You beat the sled in the final stretch" and the slope challenge show on the end card; the race itself was not caught in shots. Held at 3.

| 1 story | 2 suspense | 3 movement | 4 graphics | 5 feel | 6 mistakes | 7 new | 8 progress | 9 sound | 10 skill |
|---|---|---|---|---|---|---|---|---|---|
| 3 | 3 | 3 | 4 | 3 | 3 | 4 | 4 | **2** | 3 |

**Not done:** 7 scores below 4. The one change each, in this order (the first three are the shared parts, ready now: `docs/v2-all/program/GSHARED.md`):
1. **Sound (2):** `GKIT.music.play('game-music-play')` on the slope, `game-music-boss` in the final stretch, `GKIT.music.level(streak)`; recorded sounds in place of the code-made tones (`GKIT.sound`: wind, `game-sfx-glide`, `game-sfx-crystal`, `game-sfx-soft-miss`, `game-jingle-summit`); order one snowy loop in the next kit.
2. **Story (3):** `GKIT.opening` with 3 paintings (`snow-village-dusk` snowed in; `snow-map-mountain` the buried road; the slope with the guide and the sled) in place of the text card; at the end, `GKIT.payoff` on `snow-village-dusk` with the sled and the families (order the people in the next kit).
3. **Mistakes (3):** the SNOW-GDIR-1 must-fix; then one short line with `GKIT.miss` after the tumble.
4. **Suspense (3):** the sled visible behind him in the final stretch, gaining on a miss.
5. **Movement (3):** the guide waves at each pole, the sleds follow down the marked line between gates.
6. **Skill (3):** more spell levels (he builds the word on the gate) among the 3-gate finds.
7. **Feel (3):** measure on a Chromebook (10-15 s per gate here is software graphics).

---

**Scored by:** seat GDIR, session_01Ub8m74qUPywNKryfbtyu8w, 2026-12-17 03:25 UTC. Never built any of this game.
**Version played:** `claude/v2-all` at d8eec0fd.
**How:** built 2.0, opened as a new boy at 1366x768 and 390x844: the title, the first slope, 2 gates right and 1 miss each. My scripted run stalled after the miss under the software graphics here (a test-tool problem, not seen as a boy's freeze: `node v2/tests/snowline.js` covers waiting and finishing), so **feel and the final stretch were not measured**; the sled race, snow mounds and chapter goals were read in the code. No music file is named in the game.

| # | Ingredient | Score | Why (what a boy sees) |
|---|---|---|---|
| 1 | Story and goal | 3 | "Pinewood Hollow is snowed in, a week before Chanukah ... the sleds follow your line." A painted guide and a painted sled with horses on the title. Still read in a card; the town and the people waiting are never seen. |
| 2 | Suspense and a finale | 3 | Good bones (code): snow mounds to steer around, a final stretch racing the sled, chapter goals ("Beat the sled in the final stretch."). Not seen in play. |
| 3 | Movement | 3 | The skier skis down a groomed slope toward the gates, snow falls. The trees and the guide stand still; the slope looks the same each gate. |
| 4 | Painted graphics | 4 | The best-looking game: painted snowy pines, painted skier, painted guide, painted mountains; gate signs big and clear. |
| 5 | Feel | 3 | Not measured (see How). Gate taps are big targets and the keys 1-3 work. Score held at 3 until a Chromebook run. |
| 6 | Dramatic mistakes | 3 | The miss card is clear ("You skied had" crossed out, "The right gate mad", the sounds m · a · d), but it is a card of 4-5 lines over the slope; on the phone it fills the top half. In the world, nothing happens to the skier that a boy can see in the shot. |
| 7 | Something new | 4 | Slopes in chapters, snow mounds, the sled race, read and spell levels, chapter goals. |
| 8 | Progress he keeps | 4 | The trail bar, the map of slopes down the mountain, chapter goals, his saved place, the money jar (preview). |
| 9 | Sound and music | 2 | No music; made-up tones; the computer's reading voice ("Listen. Which gate says it?" depends on it). Mute always there. |
| 10 | The skill is the action | 3 | Skiing through the right gate is the answer, but it is a 3-choice pick of printed words; spelling levels build more. |

**Not done:** 7 scores below 4 (1, 2, 3, 5, 6, 9, 10).

## The one change per weak score (in this order)
1. **Mistakes (6):** the skier skis through the wrong gate and tumbles into a soft snowbank (a puff of snow, skis in the air), the right gate flashes; one short line ("Listen to the middle: a."). The sound line and "Remember" go behind "How to do it".
2. **Sound (9):** a winter music loop that quickens in the final stretch, a whoosh through a gate, a soft crunch for the snowbank, a bell for the sled, a finale sting.
3. **Skill as the action (10):** in read levels, hear the word, then ski the gate (as now), but every 4th gate is a spell gate: he taps the letters onto the gate's sign before he skis through.
4. **Story (1):** at the bottom of each slope, the sleds arrive in Pinewood Hollow and a family waves (a painted scene, 2 seconds, with the voice); the last slope lights the town's Chanukah lights.
5. **Suspense (2):** show the sled behind him on the slope during the final stretch (a race he can see), only in slopes he has passed once.
6. **Movement (3):** trees drop snow when he passes, the guide waves from the side, the slope's scenery changes by chapter (forest, ridge, village).
7. **Feel (5):** GDIR measures on a Chromebook next round; until then: a small camera dip and spray on every right gate, a streak sound that climbs.

## Best 20 seconds
"Listen. Which gate says it?": three big painted gates, fill, hill, will, on a sunny slope; the skier in the red scarf glides toward them. It looks like a game you would buy.

## Dullest 20 seconds
A miss on the phone: a card fills the top half of the screen with crossed-out words, letters split by dots and a "Remember" line, and the skier waits.
