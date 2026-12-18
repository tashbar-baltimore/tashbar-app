# Royal Road Lane 2: the palace (names, life, gardens, no-3D) — HANDOFF

Look page: not yet published (comes with the first code merge).
Claim: `claude/royal-claim-lane2`. Working branch: `claude/kind-mayer-bvpuva` (made from `claude/royal-road`).
Lane 2 owns, after Lane 1's split: `royal/gate.js`, `royal/garden.js`, `royal/life.js` (new), the no-3D look.

## Done (2026-12-18)
1. **Measured the door names** (Chromebook 1366x768, standing at the doors, `/?demo=1`, code 1111):
   - "MY CLASS" letters are **8 px** tall (screen rows 425–432). The marble band they sit in is 30 px (rows 415–445): the letters fill only a quarter of it.
   - Phone 390x844: "MY CLASS" is about 11 px; the side names are cut off at the screen edges.
   - The goal is 18 px. Plan below.
2. **`v2/app/royal/life.js`** (new, Lane 2's own file, not yet hooked in): the living palace.
   - The two painted blue pennants on the middle tower are lifted off the painting into cloth that sways in the wind (measured on `world-r3-gate`: x0, y0, w, h in px of 4096 = `[1582,2240,60,468]`, `[2458,2236,60,472]`); the recess behind is repainted stone.
   - White doves (drawn in code, 4 wing frames) cross in front of the palace now and then (every 12–24 s; `?doves=1` on the preview sends one flock after another to look at them).
   - The fountains spray (220 drops each, not on lite).
   - Soft cloud shadows slide over the ground (not on lite).
   - `breath(t)` and `lean(t, gap)` for Ari's walker (Lane 1's `walkers.js`).
   - Reduce motion: nothing moves. Lite: banners and doves only.
   - Tried with a temporary hook at 1366x768: no page errors; banners sway, doves read as doves.
3. **Picture order 13** written: `docs/world-home/PICTURE-ORDER-13.md` (a deep emerald mown lawn, a marble-and-gold forecourt for the side doors, a painted dove in four frames). Not yet sent (see HOS QUESTION).
4. **Kriyah Kingdom art looked at** (branch `claude/lucid-gates-yf8of1`): `kk-garden-open`, `kk-courtyard`, `kk-gate-open` are whole scenes, not ground that repeats, so the 3D palace uses them only as the style reference for order 13. They fit Lane 3's learning garden and Lane 4's castle better; nothing from `kk-*` is brought into `art/` by Lane 2 yet.

## The hook into the road (one line each, after the split; saved as a diff)
```js
import {createLife} from './life.js';
const LIFE = createLife(THREE, {scene, gate, GS, GH, reduce, lite,
  firstDoves: new URLSearchParams(location.search).get('doves') ? 1 : 0,
  fountains: [-1, 1].map(k => ({x: k*25, y: 0, z: WZ+8.5, h: 4.8}))});   // after the fountains are placed
LIFE.gate(gateCv);           // in the palace painting's draw callback, after gateCv is set
LIFE.step(dt, t, cam);       // in the frame loop, after B.t += dt
```

## Plan for the names (gate.js, after the split)
- Letters now: Cinzel 700 at `FZ` band height x .68, then shrunk to fit the band width. On screen that is 8 px.
- 18 px needs about 2.25 times. Three moves together:
  1. **Bigger letters in the band:** cap height to about 70% of the band (now about 27%): x 1.6 on its own (to about 13 px).
  2. **A taller band:** grow `FZ` up into the plain moulding above it (about +35%), so the letters can grow with it.
  3. **Camera a little closer at the doors** on Chromebook (`REST` and the look height), so the five doors fill more of the width (now 735 of 1366 px); the floating icons keep their place relative to the doors.
- Long names ("MY LIBRARY") on narrow bands: two lines when one line would fall under 18 px.
- Measure again on the screen (rows of dark pixels in the band) at 1366x768 and 390x844 after each change.

## Plan for the rest of the lane
- **Pointing at a door** (mouse, keys or a first touch): its name lights from within (a warm gold glow drawn behind the letters on the gate canvas), and its two leaves part a finger's width (`doorSet(w, .04)`) with gold light in the gap (a thin additive glow plane in the doorway).
- **After 4 quiet seconds** at the doors: one soft glow runs over the five doors left to right, once. No words.
- **Lawn** (`garden.js`): `world-lawn` repeat 74 → about 18 and a deeper green (material colour about `#7FA86A` over the picture), until order 13's lawn arrives. Marble and gold inlay in front of each side door: drawn in code from the existing marble texture plus a gold border, until order 13's forecourt arrives.
- **Gold catching the sun:** a slow band of light over the `shineM` layer as the camera moves.
- **No-3D:** the painted palace front (`world-r3-gate`) is the picture; the five doors are painted door buttons over its doorways (kit buttons); the keypad is the gold coins over the sign-in painting.

## Waits on
- **Lane 1's split** on `claude/royal-road`: everything that touches `road.js` (the hook, the names, the lawn, the door light).
- **Order 13** reaching the Art Inbox (issue #1489): the code stand-ins stay until then.

HOS QUESTION: picture order 13 (lawn, door forecourt, doves) is written in `docs/world-home/PICTURE-ORDER-13.md`; may it be emailed to the image account from the 2.0 mailbox, or will you forward it?

## The exact next step
1. `git fetch origin claude/royal-road` and look for "SPLIT DONE" in `docs/world-home/PROMPT-ROYAL-ROAD-NEXT.md`.
2. Not there yet: build the no-3D look sketch and the door-light code as functions in `life.js`/a new file, ready to hook.
3. There: merge `claude/royal-road` into this branch, add the three hook lines above, then the names (measure to 18 px), then the lawn.

## How to check
- `node v2/build.js`, serve `v2/dist`, open `/?demo=1` (add `&doves=1` for doves), code 1111; Playwright with `--use-gl=swiftshader`, about 25 s to reach the doors.
- `node -e "require('./tests/lib/v2check.js')()"` and `tests/lib/art.js` before every push.
