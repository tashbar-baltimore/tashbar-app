# Order GAME-E3-5 (2026-12-17) · status: DRAFT, waits to be sent

**SENT 2026-12-20 ~04:45 UTC** by the HoS's session (email to the image account, subject "Picture order GAME-E3-5: ...", station and Reb Yona attached). Pictures will come back as an email reply and in the Tashbar Art Inbox.

For: **The Switch Yard 2.0** (`v2/app/games/switch-yard/`), seat 3G (session_018i8rBvUyK3ggNF77eCW9yY). Asked by SW-GDIR-4 note 4 (story 3 to 4): the GSHARED 3-picture opening (`GKIT.opening`, `docs/v2-all/program/GSHARED.md` 1) needs three full paintings; the game has none (the station, Reb Yona, the travellers and the signalman are cut-outs on transparent backgrounds).
**Waits on:** a session whose account has the HoS's image-account address (never written here; the repository is public) sends this list by email from the HoS account, then marks it SENT. Until then the game keeps Reb Yona's fly-in opening, so nothing else waits on it.

**For every item:** a full painting edge to edge (no transparent parts), landscape 1536 x 1024, the stylized 3D animated-film look of GAME-E3-2 and GAME-E3-3 (`art/pics/game-e3-station.webp`, `game-e3-reb-yona.webp`), warm late-Friday-afternoon light from the left. Boys and men only; modest frum life; no text, letters, numbers, clock numbers or logos anywhere; no symbols of other religions. Leave the lower fifth calm (a platform floor or cobbles) so the game's cut-outs can stand on it.

| # | File (art/pics/) | Used as | Prompt (after the line above) |
|---|---|---|---|
| 1 | `game-e3-open-1` | opening scene 1: "It is Friday. Families must get home before Shabbos." | a busy small-town railway station on a Friday afternoon seen from the platform: the golden-stone station hall with three tall arches and a square clock tower (a plain clock face, no numbers), frum fathers in black hats and long coats with suitcases and small boys with kippahs hurrying along the platform, two short trains of open red wooden wagons waiting with small green and brass steam engines, a warm low sun |
| 2 | `game-e3-open-2` | opening scene 2: "Each car must go to the right train." | the railway yard just outside the station seen from a little above: two and three tracks fanning out from a switch, a row of tall brass switch levers on a wooden frame in the front, open red wooden wagons rolling slowly toward the switch, the station clock tower small in the distance, late golden light, a few pine trees beside the yard |
| 3 | `game-e3-open-3` | opening scene 3: "You pull the levers. The trains leave when they are full." | the same yard at the moment of departure: two full trains of red wooden wagons pulling away from the platform with puffs of white steam, a father and his two small sons waving from the last wagon, the station hall golden in the setting sun behind them, long soft shadows |

**When it arrives** (Drive "Tashbar Art Inbox", issue #1489): check each against its line and the picture rules; add to `art/` with a catalog row; in `game.js` `title()` the first Start calls `GKIT.opening` with the three scenes (cut-outs: Reb Yona on 1, the signalman on 2, the travellers on 3), then the first line; the map keeps a "Watch the story" button.
