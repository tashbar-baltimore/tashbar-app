# All 2.0 games: what GDIR found across them (2026-12-17, seat GDIR)

The scores per game are on `GREAT-GAMES.md` (the scoreboard) and in `reviews/<game>-great.md`. Below: the weak points that repeat, so one shared fix can lift several games at once (RULES "Fix it once").

| Weak point | Games | One shared fix (who) |
|---|---|---|
| **A miss is a card to read** (rule 15, GREAT-GAMES 6): 3-5 lines and a "Remember" over the play area | Sky Bridges, Switch Yard, Case Files, Snowline, Midbar Dash (the Yard is done: one short line) | The Yard's pattern for everyone: the miss happens in the world, then one short line and one button; the long WHY goes behind "How to do it". Each game seat; Sky Bridges (2G2) is doing it now. |
| **No music** | Switch Yard, Case Files, Snowline (Midbar's is made in code) | The Yard and Sky Bridges already play recorded loops from `art/sounds/` (`game-music-city`, `game-music-play`, `game-music-boss`). Reuse them now, order one loop per game in its art kit (RULES 17). |
| **The opening is a text card** (story read, not shown) | every game | A 3-picture opening that plays by itself with the voice line, from each game's art kit (RULES 17). One small shared player in `v2/app/stage/` (pictures + voice + Skip) would serve all. BLEND seat or the first game seat to build it. |
| **The payoff is told, not shown** ("The families walk through ...") | Yard, Sky Bridges, Snowline, Case Files | The last moment of a run shows the people the story is about (families at the gate, villagers at the market, the town's lights, the box returned), from the art kit. |
| **Block men, cones and grey shapes in play** | Yard, Sky Bridges (trees, rocks), Switch Yard | Waits on each game's kit (RULES 17). Switch Yard's 4 GAME-E3 paintings are already in `art/` and unused. |
| **Timers on a learning boy** | was the Yard (fixed); Sky Bridges' storm fuse runs in every road | Tension only in roads he has passed (GREAT-GAMES 2). |
| **Rule 13 font** | Midbar Dash (system font) | Andika, as in the other games. |

**Frame rate and feel** were not measured on real hardware (software graphics here). The HoS or a builder with a Chromebook: open each game and note any stutter; GDIR will add it.
