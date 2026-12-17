# Kindergarten Kriyah (the K path of Hebrew-reading games): great-game score, first look (GDIR, RULES 16)

**Scored by:** seat GDIR, session_01Ub8m74qUPywNKryfbtyu8w, 2026-12-17 03:39 UTC. Never built any of it.
**Version:** `claude/v2-all` at a7b29809. **How:** a new boy at 1366x768 and 390x844: the path (`/k-kriyah/`), then its first stop, "Mendy's first day" (`play.html?g=u1g0`), tapping as a 5-year-old would. **This is a sample of the first stop only**; the path has many game kinds (feel, sorter, hunt, detective, mistake, mastery, bonus) that a full score must play. Next round GDIR plays one stop of each kind.

| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story and goal | 4 | Shown, not read: "This is Mendy. Today is his first day in cheder! Tatty walks him there. The rebbe shows him the first letter." Painted Mendy, Tatty and the rebbe, voice on every line. |
| 2 | Suspense and a finale | 3 | The bonus letter rain is the unit's one action round (letters falling, catch the Beis); the other stops are calm, as fits a K boy. No big end moment for the unit yet. |
| 3 | Movement | 3 | The letter is big and 3D, a hand shows where to tap, a glowing stop on the path. The people stand still and the house is a plain box. |
| 4 | Graphics | 4 | Painted people and a painted street; the path stands and the house are plain 3D shapes. |
| 5 | Feel | - | Not measured. |
| 6 | Mistakes | 4 | Seen in Detective (below): the letter slides back, a ring on its dot, Mendy wonders, one spoken line. No card. |
| 7 | Something new | 4 | Many kinds of stop along one path (from the code and the path's icons). |
| 8 | Progress | 4 | The path with its stops, the dots on each stop, his place (the boy stands at the next stop). |
| 9 | Sound and music | 3 | A voice on every line (the computer's for now), no music. |
| 10 | The skill is the action | 4 | Tap the letter, say it with the rebbe: the action is the letter. |

**Two things that break other rules (fix first):**
1. **Words about the app, shown to a 5-year-old, on every screen** (CLAUDE.md "One door": no words about the app): "The letter sounds are the computer voice for now; the rebbe's own recording will replace them." (`engine.js` line 196). Move it to the staff side or the card.
2. **Rule 13 (round a and g):** the K pages set `Nunito, "Varela Round"` (`engine.js` line 119), whose printed a is the curly one ("Mendy's first day"). FIX2 (2026-12-16) moved "every Kindergarten page" to Andika, but this engine still names Nunito first. Andika, as the stage.

## Two more stops looked at (03:44 UTC): Look-Alike Detective (u1g2) and Find the Mistake (u1g4), 1366
- **Detective:** two painted houses with Beis and Veis on the roofs; "A dot! Someone is home. Beis!" and Mendy in the window of the dot house. A lovely picture of the rule a 5-year-old can hold. He drags each letter to its house.
- **Find the Mistake:** Yaakov (painted) holds up a letter card: "Yaakov says this is a Beis. Is he right? ... No dot. That is not a Beis!" A "Who's right?" a K boy can do.
- Both open with about 10 s of "Watch me" before he may touch anything; fine for a first meeting, long on the 5th visit (a "skip the show" after he has passed the stop once).
- The staff line ("The letter sounds are the computer voice ...") shows on the path and the story stop, not inside these two.
- **A miss, tried (Detective, Beis dragged to the house with no dot):** the letter slides back to the middle, a pink ring circles its dot, Mendy in the window puts his hand to his chin, and the voice says "Look! A dot. Someone is home. That is Beis. Beis goes to the house with Mendy." Seen and heard, no card to read: **mistakes 4**.

## The other unit-1 stops (03:50 UTC, 1366): Feel the Shape, Letter Hunt, Show what you know, Bonus letter rain
- **Feel the Shape (u1g1):** "Watch me. I follow the glowing road. Now you!": he traces the Alef with his finger. A real hands-on move.
- **Letter Hunt (u1g3):** Mendy in the sukkah, six letter tiles on the wall, "Find every Beis." A tap on Veis: "That is Veis. Find Beis, with the dot!" (heard).
- **Show what you know (u1g5, the unit's check, `mastery: true`):** "Tap Beis." then "Yes! Beis says buh". **Question for the reviewer of this unit (RULES 5, the check is honest: no right or wrong while he answers):** does the K check count as "the check"? If it does, the "Yes!" after each tap breaks rule 5. GDIR does not decide it; it is written here so a reviewer does.
- **Bonus letter rain (u1g6):** letters fall over a painted beach, he catches every Beis into the basket; "That is Alef. Catch Beis!". The one action round of the unit: **suspense 3** (was 2).

## The one change per weak score
1. **Suspense (2):** each unit ends with a small big moment for a K boy: the letters he learned light up the cheder door and Mendy walks in to cheers (from the art kit).
2. **Movement (3):** Mendy and Tatty walk along the path between stops; the rebbe nods and smiles when the boy taps right.
3. **Sound (9):** a soft music loop under the path (not under the letter sounds), from `art/sounds/`.

## Best 20 seconds
"This is Alef ... Say it with me: Alef!": a huge blue Alef in the middle, the rebbe beside it, a hand showing where to tap, a voice on every line. A 5-year-old knows what to do.
