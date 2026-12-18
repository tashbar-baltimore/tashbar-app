# The Royal Road: sound plan (Lane 5, 2026-12-18)

**What the HoS asked for (his words, 2026-12-18):** sound, with geschmack. A royal, rich, "$1 billion company" palace, bright and fun for boys; calm, never silly.

**The feel in one line:** gold, wood, marble, water and birds. Every sound is short, warm and soft; nothing beeps, nothing buzzes, nothing is louder than a teacher's voice across the room.

## Rules
- **Silent until his first tap** (browsers require it, and a Chromebook cart must never start chirping by itself).
- **Soft by default.** Master volume 0.35; ambience under it (about 0.10). One-shots never overlap the same sound more than twice.
- **A speaker button** (the kit's `.quiet` round button) beside Sign out. One tap: off; again: on. The choice is remembered on that computer (`localStorage` key `tl2.sound`).
- **Reduce motion = no sound** unless he turned it on with the speaker button (his stored choice wins).
- **Staff and parents:** only the coins and the door. No ambience, no music in Headquarters or the parents' rooms ("Staff don't care for the whole show").
- **Files load only after the first tap**, never on the first screen (the first screen stays under 2 MB).
- Every file lives in `art/sounds/` with its catalog row. New sounds are made in code (`tools/royal-road/sounds.js`, synthesis only, no samples), so the school owns them.

## Every moment and its sound
| Moment | Sound | File | From |
|---|---|---|---|
| He presses a number coin | A small gold clink; each digit one step higher (a rising D major chord over the four digits) | `royal-coin-clink` | new, code |
| A spark lands on the jewel | A tiny bell, higher with each jewel | `royal-coin-ting` | new, code |
| Right code | A rich chime: a harp run up into a bell chord | `royal-code-right` | new, code |
| Wrong code | One soft low note, never a buzzer | `game-sfx-soft-miss` | library (reuse) |
| The gate opens, the camera flies in | A soft rush of air with a low string swell | `royal-gate-swell` | new, code |
| The walk on the marble avenue | Footsteps on marble, two sounds taken in turn | `royal-step-marble-1`, `-2` | new, code |
| The walk on the garden path | Footsteps on gravel, two sounds taken in turn | `royal-step-gravel-1`, `-2` | new, code |
| Standing before the doors | Garden: a fountain, birds now and then, a breath of wind (loop) | `royal-amb-garden` | new, code |
| He points at a door | One soft harp note, a different note for each door (left to right up the scale) | `royal-door-point` (pitched) | new, code |
| The doors glow once, inviting (after 4 quiet seconds) | A soft harp glissando left to right | `royal-doors-invite` | new, code |
| A door opens | A deep wooden creak and a warm, short swell of strings | `royal-door-open` | new, code |
| He comes back out | A soft wooden close | `royal-door-close` | new, code |
| Inside a hall | A quiet harp and garden birds (loop) | `royal-amb-hall` | new, code |
| The Morning Door's light (work today) | A warm shimmer, once, when the light spills under the door | `royal-morning-light` | new, code |
| A gold "done" mark in My Learning | A bell and a soft pluck | `royal-done-mark` | new, code |
| Every core piece done, the garden glows | A warm chord with bells | `royal-garden-glow` | new, code |
| K-1 castle: a door | Lighter and brighter: a small wooden door and a bright bell | `royal-k1-door` | new, code |
| K-1 castle: a stepping stone | A bright marimba note, one step higher along the path | `royal-k1-stone` (pitched) | new, code |
| K-1 castle: every stone done, the garden glows | A sparkle of high bells | `game-sfx-sparkle` | library (reuse) |
| K-1 castle garden | Brighter birds and a soft music box (loop) | `royal-amb-k1` | new, code |
| A kit button (Sign out, Back) | Nothing: buttons are quiet | | |

Taken from the library and not used: `game-music-kingdom` (a 50 s, 600 KB Kingdom loop; calm and good, but music under the sign-in coins and in the hall would be too much in a classroom; it stays available if the HoS wants music).

## The code: `v2/app/royal/sound.js`
`window.RoyalSound` (one file, no other file needed):
- `RoyalSound.play(id, {rate, vol, pan})`: play one sound. `rate` changes the pitch (the coins and the door notes use it).
- `RoyalSound.coin(i)`, `RoyalSound.ting(i)`, `RoyalSound.doorPoint(i)`, `RoyalSound.k1Stone(i)`: the pitched sets, `i` from 0.
- `RoyalSound.step(surface)`: `'marble'` or `'gravel'`, takes the two steps in turn.
- `RoyalSound.ambience(name)`: `'garden'`, `'hall'`, `'k1'` or `null`; fades over 1.2 s.
- `RoyalSound.who(kind)`: `'boy'`, `'staff'` or `'parent'` (staff and parents get no ambience).
- `RoyalSound.button(el)`: puts the speaker button in `el` (beside Sign out).
- `RoyalSound.on()`: is sound on now.
Every call is safe before the first tap and when sound is off (it does nothing).

## The hooks (one line each, in the other lanes' files; all in, 2026-12-18)
| Where | Line | Owner |
|---|---|---|
| `royal/signin.js` coin press | `RoyalSound.coin(n)` (replaces `snd('clink')`) | Lane 1 |
| `royal/signin.js` spark lands | `RoyalSound.ting(lit)` (replaces `snd('ting')`) | Lane 1 |
| `royal/signin.js` right / wrong code | `RoyalSound.play('royal-code-right')` / `RoyalSound.play('game-sfx-soft-miss')` | Lane 1 |
| `royal/road.js` the zoom through the gate | `RoyalSound.play('royal-gate-swell')` | Lane 1 |
| `royal/road.js` the walk, each foot down | `RoyalSound.step(onPath ? 'gravel' : 'marble')` | Lane 1 |
| `royal/road.js` arriving at the doors | `RoyalSound.ambience('garden')` | Lane 1 |
| `royal/road.js` `focus()`, pointing at door i | `RoyalSound.doorPoint(i)` | Lane 1 |
| `royal/gate.js` the invitation glow | `RoyalSound.play('royal-doors-invite')` | Lane 2 |
| `index.html` opening a hall / back out | `RoyalSound.play('royal-door-open'); RoyalSound.ambience('hall')` / `...('royal-door-close'); ...('garden')` | Lane 1/3 |
| `index.html` `showDoor()`, the Morning Door starts to glow | `RoyalSound.play('royal-morning-light')` | Lane 3 |
| `index.html` the garden's `done()` | `royal-done-mark`, or `royal-garden-glow` when every core piece is done | Lane 3 |
| `royal/k1.js` door, stone, star, garden | `royal-k1-door`, `RoyalSound.k1Stone(i)`, `game-sfx-sparkle`, `ambience('k1')` | Lane 4 |
| `index.html` sign-in done | `RoyalSound.who(kind)`; `RoyalSound.button(meEl)` | Lane 1 |
