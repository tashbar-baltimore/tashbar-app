# Royal Road Lane 2: the palace (names, life, gardens, no-3D) — HANDOFF

Look page (private to its owner until shared): https://claude.ai/artifact/HW3SeHzRkaWRYa4bZkmu6R
Claim: `claude/royal-claim-lane2`. Working branch: `claude/kind-mayer-bvpuva` (made from `claude/royal-road`).
Lane 2's files: `royal/gate.js`, `gate.json`, `royal/garden.js`, `royal/life.js` (new), `royal/plain.js` and `plain.css` (new).

## Done (2026-12-18), all hooked in on this branch
1. **Names a boy can read** (audit 6, look log B1). Before: 8 px letters on a Chromebook. Now: **19–21 px on a Chromebook, 19 px on a phone** (measured on the screen, standing at the doors).
   - `gate.json` "plates": one carved plate per door over its whole stretch of the frieze (the painted bands were too small); `gate.js`: Cinzel 800, tighter spacing, one size for all five.
   - `road.js` (Lane 1's file, one line): once he stands at the doors on a Chromebook, the camera glides a step closer (18.5 m behind him instead of 26.5) and looks a little lower. The walk is unchanged; TASHBAR still shows.
2. **Pointing at a door** (look log B2): its plate lights in gold and its leaves part with a line of gold light between them (`gate.js` `aimDoor`, called from the door loop in `road.js`, one line). After **4 quiet seconds** at the doors one glow runs over the names left to right, once per arrival. No words. Not with "reduce motion".
3. **A living palace** (audit 7, `royal/life.js`; two one-line hooks in `road.js`): the two blue banners sway in the wind; white doves cross in front of the palace every 12–24 s (`&doves=1` on the preview: one flock after another); the fountains spray; soft cloud shadows slide over the ground; Ari breathes while he stands. Reduce motion: nothing moves. Lite (phones, small Chromebooks): banners, doves and the breath only.
4. **Gardens** (audit 8): the lawn is a deep mown green with wide stripes (`garden.js`), until order 13's lawn arrives.
5. **No 3D that looks royal** (audit 10, look log B9, B10; `royal/plain.js`, `plain.css`; one line in `index.html` `flat()`):
   - The painted palace front is the picture; painted doors in its doorways; names carved at 19 px; the hall icons reused as they are, floating in each door.
   - Pointing parts the leaves with gold light; left/right move along the doors, Up or Enter goes in; after 4 quiet seconds, one glow left to right.
   - A door he cannot use today (a boy in class) stays a closed, quiet door. Staff and parents keep their wing.
   - Phone: he swipes along the front one door at a time, starting at My Learning.
   - The keypad is gold coins on the sign-in painting.
6. **Picture order 13** written (`PICTURE-ORDER-13.md`: a deep emerald lawn, a marble-and-gold forecourt, a painted dove). SENT 2026-12-18 by email to the image account; waiting for the pictures in the Tashbar Art Inbox.
7. **Kriyah Kingdom art** looked at (branch `claude/lucid-gates-yf8of1`): whole scenes, not ground that repeats, so for the palace they are the style reference of order 13; they suit Lane 3's learning garden and Lane 4's castle.

Not done, and why:
- **Gold catching the sun as the camera moves:** the existing `shineM` layer already reflects the sky as the camera moves; nothing added.
- **Ari turns toward the door he chooses:** he is a flat painted walker with no turning pose; `life.lean()` is ready for when his sheet has one.
- **Marble and gold inlay in front of every door:** the middle doors stand on the compass plaza; with the closer camera the outer doors stand behind hedges and flower beds. Order 13 item 2 is for when a forecourt shows.

## Waits on
- **Order 13** reaching the Art Inbox (issue #1489): the code stand-ins (lawn tint, drawn doves) stay until then.

Picture order 13 waits on the image account (sent 2026-12-18 ~06:10 UTC). Next lane-2 step when it arrives: check each against the order, bring into `art/`, lawn into `garden.js` (repeat ~18), forecourt in front of the four side doors, doves into `life.js`.

## The exact next step
Done: looked at the boy and the boy in class at both sizes (normal, "reduce motion", no 3D): no page errors, first screen about 0.9–1.1 MB. Merged into `claude/royal-road` (060bc385). Look page above.
1. When order 13 arrives (issue #1489): bring it into `art/` with catalog rows, then swap the code stand-ins (`garden.js` lawn, `life.js` doves).
2. After each lane merges into `claude/royal-road`: pull it and look at the palace once more (names 19+ px, the door light, no page errors).

## How to check
- `node v2/build.js`, then `node tools/royal-look.js --who boy,class --size cb,phone` (add `--mode reduce` or `--mode flat`), or serve `v2/dist` and open `/?demo=1` (add `&doves=1`), code 1111 or 2222.
- Names: crop the plate row at the doors and count the rows of dark pixels in a capital M (19+ px).
- `node -e "require('./tests/lib/v2check.js')()"` and `tests/lib/art.js` before every push.

## Notes for other lanes
- For Lane 6 / Lane 1: in no 3D, opening a hall logs `room ring TypeError: Cannot read properties of null (reading 'WebGLRenderer')` (`ring.js` is called with no THREE). The hall picture still shows.
- For Lane 3: in no 3D, the My Learning card stands on the middle door's step (`plain.css`, `.tag[data-door="@today"]`); make it the Morning Door's Start there too. In 3D, `aimDoor` (gate.js) lights the door he points at; the Morning Door's own warm light can sit beside it.
- For Lane 5: hooks for sound: `aimDoor` (a door lights), the invitation wave (`waved` in gate.js), doves (`newFlock` in life.js).
