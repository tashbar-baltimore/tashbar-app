# Midbar Dash: great-game score (GDIR, RULES 16)

**Scored by:** seat GDIR, session_01Ub8m74qUPywNKryfbtyu8w, 2026-12-17 03:28 UTC. Never built any of this game.
**Version played:** `claude/v2-all` at 57dc7fd1 (built game `v2/app/games/midbar-dash/`).
**How:** built 2.0; title at 1366x768; at 390x844 a new boy: Play, the story, the 3 meet cards, then the first run (World 1, Aleph to Hei) with doors taken at random by arrow keys (so mostly misses). Speech caught. The music is made in code per world (`audio.js`), not heard here. The Great Gate and later worlds were not reached.

| # | Ingredient | Score | Why (what a boy sees) |
|---|---|---|---|
| 1 | Story and goal | 4 | The strongest set-up: "A great storm swept the midbar. Your friends are lost! ... Yehuda is trapped behind the Great Gate. Go!", and the lost friends stand greyed out on the title. Told by voice; not yet shown as a scene. |
| 2 | Suspense and a finale | 3 | A storm meter on the bar and the Great Gate ahead. In the first run nothing visibly builds (no storm on screen while he runs). |
| 3 | Movement | 4 | He runs: the runner, the camera behind him, a long desert road to a wall with three doors, palms and dunes. |
| 4 | Painted graphics | 4 | Painted runners, painted desert, tents and title. On the phone the three doors with their letters are about 15 px wide at the far wall until he is close. |
| 5 | Feel | 3 | Not measured (my run took doors at random). |
| 6 | Dramatic mistakes | 2 | A wrong door opens a full card over the run: "You ran to בּ. Let's look again. Aleph is quiet ... Try again". Nothing happens on the road (no bump, no sand cloud), and "Try again" is the button. |
| 7 | Something new | 4 | Worlds, My Camp (0/12), runners to free, calm run, meet cards before new letters. |
| 8 | Progress he keeps | 4 | Runners freed, My Camp, light, worlds, his runner. |
| 9 | Sound and music | 3 | A music loop for each world, wind, footsteps, doors, all made in code (thin next to recorded music). Mute always there. |
| 10 | The skill is the action | 4 | He reads the sign and runs through the door that says it: reading is the move. |

**Rule 13: FIXED 04:42 (GAME5), checked by GDIR 04:57: the game page now uses Andika.** Was: the game's own font is the system font (`system-ui`, Segoe UI, Roboto): the curly printed a and g ("Say it with me!", "Let's go!"). RULES 13: a game with its own font uses Andika (`v2/app/lib/fonts/`).

**Not done:** 4 scores below 4 (2, 5, 6, 9) and rule 13.

## The one change per weak score (in this order)
1. **Rule 13:** set the game's font to Andika everywhere (cards, signs, buttons).
2. **Mistakes (6):** a wrong door is a sandy dead end: the runner bounces off, sits down in a puff of sand, the right door glows with its letter big; one short line ("That is בּ."). Then he runs again (no card). The meet card goes behind "How to do it".
3. **Suspense (2):** show the storm: sand blowing in from the edges, the sky darkening as the storm meter fills, and it clears with each right door (only in worlds he has passed once may it chase him).
4. **Sound (9):** recorded music for each world from `art/sounds/` (or an order), a whoosh through a right door, a soft thud for a wrong one.
5. **Feel (5):** GDIR measures next round on a Chromebook; on the phone, make the doors and their letters at least 60 px wide before he must choose.

## Best 20 seconds
"Find the door: Aleph": the runner in his white shirt sprints down the golden road toward the stone wall, palms on both sides, three doors ahead.

## Dullest 20 seconds
A wrong door: the run stops and a card with the same Aleph sentence comes back, "Try again", again and again.
