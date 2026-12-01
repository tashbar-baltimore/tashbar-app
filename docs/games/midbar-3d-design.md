# Midbar 3D: the full design (crazy ambitious)

HoS 2026-12-01: "The 3D game is a different world ... it's not normal how much better it is ... let's sink all of our focus into the 3D games ... be crazy ambitious." Earlier the same day: "The Kriah should be seared into his memory, and the game should basically just be the honey ... he wants so desperately to know each word to continue." Strugglers: "a serious opportunity to gain and regain a skill."

**The one rule that never bends: every door, chase, treasure and shortcut opens only by reading.** Nothing in the game can be won without reading.

## 1. The story (why he runs)
A great sandstorm scattered Zeidy Shlomo's caravan across the midbar. The boy runs from camp to camp to bring everyone home: three friends trapped behind the Great Gates (Worlds 1–3), Zeidy's lantern lost in the dunes (World 4), the water for the camp at the springs (World 5), and the last run home to the great camp at dusk (World 6). Zeidy, in the rabbi's recorded voice, opens and closes every world.

## 2. The run (what happens every 60–90 seconds)
- **Walls and doors.** A wall across the whole way; the word on its sign; three doors. The right door swings open on light; a wrong door throws him back onto the sand, shuts and dims, and he must go through the right one. Answers count once.
- **A big moment in every level**, each opened by reading (see 4).
- **The storm** behind him: right doors push it back; if it catches him, the screen goes to sand and the light of the run blows away.
- **Streaks:** 3 in a row, the camera swoops low; 4, the camel comes and he rides until a miss; 5, slow motion and a ring of light.
- **Light** floats over the path in rows and arcs; he jumps for it.
- **Treasure chests** stand in a row: he runs into the one that says the word.
- **Friends run beside him** once freed and cheer each right door.

## 3. The six worlds (each its own 3D place, each its own music key)
| World | Place | Built in 3D | Its own move |
|---|---|---|---|
| W1 Olive Oasis | palms, a shining pool, sandstone walls | dunes, a pool with reflections, palms that sway | jump the small streams |
| W2 Canyon Pass | towering red canyon walls | tall rock walls on both sides, a narrow winding path, echoes | **the canyon chase:** a rolling boulder behind him; read 4 doors to reach the side cave |
| W3 Blending Bridge | a rope bridge over a misty gorge | planks that sway and creak, mist rising | **the bridge collapse:** planks fall behind him as he runs; every right door holds the next span |
| W4 Tricky Dunes | huge dunes, late afternoon | sliding down dune faces, sand blowing off crests | **dune slide:** read the word to choose the safe slope |
| W5 Siddur Springs | spring pools, ledges, waterfalls | water that sparkles, a waterfall | **the waterfall leap:** read in mid-air to land on the right ledge |
| W6 Chumash Camp | the great camp at dusk | lanterns, tents, the first stars | **the night run:** only the lantern lights the way; the right door glows when read |

## 4. The big moments (one per level, rotating)
Storm escape (3 doors back to back at full speed) · bridge collapse · canyon chase · dune slide · waterfall leap · night lantern run · the Great Gate (the boss: 5 doors in a row before the gate opens and the friend runs out to hug him).

## 5. The reason to come back every day
- **His camp.** Light he earns builds and decorates his own camp in 3D: tents, palms, a well, a campfire, lanterns, a camel pen. He walks around it between runs.
- **Collect:** camels (colours and saddle blankets), trails of light behind him, friends.
- **The Daily Gate:** every sound he knows, mixed, once a day, with a streak.
- **Badges** for reading milestones (100 words read, every letter, every vowel).
- Never: money, T$, or anything for sale. No other boys' names or scores.

## 6. Reading comes first (the honey is only honey)
- The same engine as Midbar Dash (`learn.js`): skill order, spaced review, every kind of question (read it, hear it, build it, the rule), "How to do it" after a miss, placement, the Fix-It Tent at walking pace for boys who struggle, the rebbe's staff view.
- Every right read **flies into Zeidy's scroll** and the rabbi says it again (recordings).
- A sound he keeps missing comes back sooner, and the Fix-It Tent drills the pair he confuses.

## 7. It must feel like a top game
- 60 frames a second on a school Chromebook (adaptive quality).
- Sound everywhere: footsteps on sand and planks, door creaks, wind, water, the camel, birds; music that rises with his streak.
- The boys' 16 moves (picture order 8) so he turns, falls, gets up, and runs toward us at the camp.
- Painted textures for stone, rock, planks and sand (order 8).
- Later (HoS decision, about 2026-12-08): real 3D characters (Meshy), the 3D rebbe guide.

## 8. Order of work
1. The real 3D game on the engine (in progress, `web/games/midbar-3d/`).
2. The six worlds in 3D and the Great Gates.
3. The big moments, one by one (bridge collapse first).
4. Order 8 pictures in (moves, textures).
5. His camp.
6. Wire it into the app (the HoS chooses where), recordings last.
