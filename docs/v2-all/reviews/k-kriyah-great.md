# Kindergarten Kriyah (the K path of Hebrew-reading games): great-game score, first look (GDIR, RULES 16)

**Scored by:** seat GDIR, session_01Ub8m74qUPywNKryfbtyu8w, 2026-12-17 06:05 UTC. Never built any of it.
**Version:** `claude/v2-all` at a7b29809. **How:** a new boy at 1366x768 and 390x844: the path (`/k-kriyah/`), then its first stop, "Mendy's first day" (`play.html?g=u1g0`), tapping as a 5-year-old would. **This is a sample of the first stop only**; the path has many game kinds (feel, sorter, hunt, detective, mistake, mastery, bonus) that a full score must play. Next round GDIR plays one stop of each kind.

| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story and goal | 4 | Shown, not read: "This is Mendy. Today is his first day in cheder! Tatty walks him there. The rebbe shows him the first letter." Painted Mendy, Tatty and the rebbe, voice on every line. |
| 2 | Suspense and a finale | 2 | None in the first stop (fine for a first day), and a trophy at the end of the path; not yet seen whether a unit ends in a big moment. |
| 3 | Movement | 3 | The letter is big and 3D, a hand shows where to tap, a glowing stop on the path. The people stand still and the house is a plain box. |
| 4 | Graphics | 4 | Painted people and a painted street; the path stands and the house are plain 3D shapes. |
| 5 | Feel | - | Not measured. |
| 6 | Mistakes | - | Not seen in this stop. |
| 7 | Something new | 4 | Many kinds of stop along one path (from the code and the path's icons). |
| 8 | Progress | 4 | The path with its stops, the dots on each stop, his place (the boy stands at the next stop). |
| 9 | Sound and music | 3 | A voice on every line (the computer's for now), no music. |
| 10 | The skill is the action | 4 | Tap the letter, say it with the rebbe: the action is the letter. |

**Two things that break other rules (fix first):**
1. **Words about the app, shown to a 5-year-old, on every screen** (CLAUDE.md "One door": no words about the app): "The letter sounds are the computer voice for now; the rebbe's own recording will replace them." (`engine.js` line 196). Move it to the staff side or the card.
2. **Rule 13 (round a and g):** the K pages set `Nunito, "Varela Round"` (`engine.js` line 119), whose printed a is the curly one ("Mendy's first day"). FIX2 (2026-12-16) moved "every Kindergarten page" to Andika, but this engine still names Nunito first. Andika, as the stage.

## The one change per weak score
1. **Suspense (2):** each unit ends with a small big moment for a K boy: the letters he learned light up the cheder door and Mendy walks in to cheers (from the art kit).
2. **Movement (3):** Mendy and Tatty walk along the path between stops; the rebbe nods and smiles when the boy taps right.
3. **Sound (9):** a soft music loop under the path (not under the letter sounds), from `art/sounds/`.

## Best 20 seconds
"This is Alef ... Say it with me: Alef!": a huge blue Alef in the middle, the rebbe beside it, a hand showing where to tap, a voice on every line. A 5-year-old knows what to do.
