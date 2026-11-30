# Midbar Dash

> **The HoS's ask, in his words (2026-11-30):** "Reinforce Kriah in a way that will help kids who need special education, have a hard time sitting down, focusing, retention. We need to do it a different way, an exciting way, a very cutting-edge way. Deeply educational. It has to build skills up. Comprehensive. The game level of TorahGames.org, but 100 times better: higher quality, higher graphics, better movability. The pictures extraordinary, beautiful. Very fun. Genuinely, authentically teaching, so he remembers it forever."

Every screen and every pull request is checked against that paragraph. "Something near it" is a failure.

## What it is
The boy picks his runner from **the Midbar Zoomers** (Yehuda, Ari, Mendel, Tzvi; Zeidy Shlomo cheers at the end) and dashes along a three-lane path through the midbar. Gates rise ahead; every gate is a reading act. Every new sound is **met before it is tested** (see it, hear the rebbe say it, say it with me, trace it), every miss turns into a 4-second "How to do it" card, and the sounds come back over days and weeks (10 minutes, 1 day, 3 days, 1 week, 2 weeks, 1 month) until they are his. Running is the reward; reading is what moves him forward.

## Decided by the HoS (2026-11-30)
1. **Hebrew sounds: Rabbi Khaver records them.** No letter, nekuda or syllable is ever said by a computer voice (our havara is Litvish). The 204-item list for Worlds 1–2 went to him by email; the same list is `midbar-dash-recordings.md`. Until a world's clips are in, real boys see "Coming soon" there; TEST- boys play it silent (the gate shows the name or sound in English letters instead).
2. **A rebbe can assign it as a day's work** (its own pull request, plugging into today's list; not built yet).
3. **It pays T$ like Kodesh Quest:** every answer is an evidence row `KRI.DASH.<world>.<item>`; the server (`msCheckPay_`) pays right answers by its own rules. No server change was needed. The game never sets an amount and never shows money.
4. **K–1: not now.** The tile is grade 2 and up only (the Pavilion's rule); the window refuses to open for K–1.

## Where it lives
| Part | File |
|---|---|
| The game (its own folder on the site, `/games/midbar-dash/`, loaded only on tap) | `web/games/midbar-dash/` : `index.html`, `game.js` (screens and the running scene), `learn.js` (the learning engine), `data.js` (all content) |
| Library | PixiJS 7.4.2 (legacy build: WebGL with a canvas fall-back, so an old Chromebook never gets a white screen), MIT, in `vendor/` with its licence. Chosen over Phaser because the game only needs a fast 2D renderer (about half the size; the game's own rules are ours). Hebrew type: Frank Ruhl Libre (OFL), also in `vendor/`. Nothing is loaded from an outside link. |
| Site build | `web/games/build-games.js` (called by `web/build.js`): copies the folder, makes `kit.js` from `src/UiKit.html` (the app's button kit), stamps a version so a new publish is fetched at once and the rest stays cached |
| The door | `src/MidbarDash.html` (registered in `Photos.js` and `Speed.js`): the sealed frame, the cover, close on X / Escape / leaving the Pavilion / class time / sign-out, the one-voice bridge, clips, evidence and progress |
| The tile | `src/ShCity.html`, the Game Pavilion (opens when his work is done); class time: the `games` door in `src/ClassMode.html` covers it |
| Tests | `tests/lib/midbardash.js` (content, learning engine, sealed frame, the real boy page) |
| The rebbe's sheets | `midbar-dash-proof.md` (every item, sound, hook, look-alikes, close choices) and `midbar-dash-recordings.md`, both made by `node tools/midbar-dash-proof.js` |
| Pictures | `midbar-dash-picture-orders.md` (order 1 sent 2026-11-30; stand-ins drawn in code until they arrive) |

## The ladder (this pull request: Worlds 1 and 2)
- **World 1, Aleph-Beis Oasis** (`LK.KRI.L01.01`–`.05`): 11 levels + 3 review levels. Every letter, the finals, the dot letters, and the look-alikes.
- **World 2, Nekudos Canyon** (`LK.KRI.L01.06`–`L02.04`): 9 levels + 3 review levels, in the app's own teaching order (Kometz, Patach, Tzeirei, Segol, Sheva, Cholam, Chirik, Kubutz and Shuruk, the Chatafim).
- Worlds 3–6 follow, one pull request each, on the same engine.

## Gate kinds now
- **Hear → pick:** he hears the rebbe say it; three lanes show three written choices. Sound-twins never sit together (`data.js`, checked by the test over thousands of gates).
- **Look-alike / match:** the gate shows one; the lanes show it and others (later: its look-alikes). After a miss the difference glows and is named in 12 words or fewer.
- **Its name (the other direction):** the gate shows the symbol; the lanes show names or sounds.
- **Builder (World 2):** letter, then nekuda; the syllable builds above him and the rebbe says it.
- Never the same kind three times in a row. Light orbs between gates are a jumping bonus; missing one costs nothing.

## The learning rules (`learn.js`)
At most 3 new items a run; the first gate of a new item is errorless (the right lane glows and pulls him in); strength 0–5 climbs the ladder (glow, clear choices, close choices, the other direction, builder, Gold Rush); strength 3 only after right answers on two different days; a miss drops it back; 2 misses on one item bring a hint, a calm re-teach and an easier errorless gate, so he never misses the same item three times in a row. Stars measure knowing (1: every item met; 2: 80% strong; 3: all strong and a clean run); the next level opens at 2 stars. A 2-minute placement run (and his `LK.KRI.*` mastery) finds where he starts. Progress is saved on his record under 4,000 characters (the strongest and oldest trimmed first, never the struggling ones).

**Focus Mode ("Calm run"):** he walks, each gate waits for him ("Pick a lane, then press Go"), 2 choices, every gate read aloud, softer music, no Gold Rush, a "Great focus!" break every 5 gates. The learning steps are identical.

## How to look at it
Sign in as a TEST- boy in grade 2 or higher, finish today's work (or use a TEST- boy whose work is done), open the **Game Pavilion** and tap **Midbar Dash**. On its own (a preview with no saving): `/games/midbar-dash/` on the site.

## Not in this pull request (each its own pull request)
- The rebbe's staff view (world, level, strong / learning / keeps missing, Focus Mode), with no T$.
- Assigning it as part of a day's work.
- Worlds 3–6.
- The real pictures and the rebbe's recordings, swapped in as they arrive.
