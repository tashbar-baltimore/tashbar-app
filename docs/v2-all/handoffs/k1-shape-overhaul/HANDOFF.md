# K1-SHAPE-OVERHAUL handoff (session_013cXNjeb7kej1xYMnquy8eT)

| Field | Value |
|---|---|
| Seat | K1-SHAPE-OVERHAUL (K1-GAME-OVERHAUL.md lane 3) |
| Lock | `claude/claim-k1-shape-overhaul` at `8f145c9b3` |
| Work branch | `claude/festive-thompson-de53d9` (from `claude/v2-all` `465c7c3`) |
| Meir's ask, his words | K/G1 games "unsatisfactory/boring; take what's genuinely good, overhaul everything else. A child learning ABC cannot be assumed to read any instructions." |
| Files I own | `v2/app/k-shapes/pilot/` (index.html, pilot.js, pilot.css), `v2/tests/k-shapes-pilot.js` |
| Not touched | `v2/app/k-shapes/kit.js` and every live K Shapes page (FIX-K-GAME-PAY-2 owns the kit clock change), the launch candidate |

## What the audit found (cold play of the one K Shapes page a K boy reaches: `sort-colors.html` from g0-math/sort)
- Good, kept as the bar: few words on screen (2), every line spoken, a moving "watch me" hand, a wrong piece explained and sent back, two misses reteach, idle hand.
- Weak: one flat rug and one action (drag to a box) for the whole game; about 100 s of listening from Start to his first own move (my stand-in voice at real speed); no missions, no changing scene, nothing earned; the K ladder has no shapes lesson at all (MATH.GEO.L01.01/.03 "K-S" lessons not built), so 24 of the 25 K Shapes games are reached by no lesson.

## The pilot: Shape Train Town (`/k-shapes/pilot/`, `?m=1|2|3` one mission, `?fast=1` tests)
Library art only (`k-shapes/worlds/traintown*`, Mendy from `k-shapes/art/`), library sounds (`/sounds/game-sfx-*`, `game-jingle-start`, `royal-k1-stone`). No server, no money, no lesson door.
1. **Build the town** (K.G.2, K.G.6): the building needs a part; he hears its name and puts that shape in. The right piece is turned, big or small; look-alikes include a close one (square vs rectangle, circle vs oval). Demo (hand, moves with no voice), guided (outline shown, never scored), then his own: a same-size "?" spot (no outline, no tall/long cue), only the spoken name. A turned right piece: "Turned, it is still a triangle."
2. **Load the train** (K.MD.3, the skill of g0-math/sort): one piece at a time to the car with that shape (a shape plate, no words); count each car by touching each piece (each touch says the next number; a second touch: "We counted that one."); "Which car has the most?" (round 2: "the fewest"); the car pulls away.
3. **Peg board** (K.G.4, K.G.5): make a triangle, square, rectangle by touching corners and closing on the first one; judged by real corners (a point on a straight line is not a corner; crossing lines; a square is not the rectangle asked; leaning sides), explained by corners.
- Every mission: demo, guided, own. Two misses on an own item: the hand shows it, not counted, and a fresh item of the same shape comes later. Idle (9 s): the ask again, never an answer, never counted. The ear says the task, never the praise. Right place is dealt (never 3 times running). Earned: each own first-try right lights a spark; every 3 in a row a train crosses the town; mission stars; end card with replay (a new building order each play).

- No voice here (the device voice fails at once twice): his own items show the part's outline / the shape picture too, so a muted pre-reader is never asked by sound alone. The demo hand moves with or without a voice.
- Peg board: 7 dots without closing: "Too many corners. Let's start again." (never judged, never counted).

## Checks (emulated Chromium, not a Chromebook; nobody listened)
- `node v2/tests/k-shapes-pilot.js`: 1366 mouse+keys ok, 390 touch ok (0 FAIL).
- Real speed, stand-in voice that speaks for the length of each line: mission 1 at 1366 his first touch 12.6 s after Start, first own item 17.9 s (the old Clean-up boxes: about 100 s to his first own move), 0 lines cut, 6/6; mission 2 at 390 first touch 13.6 s, 125 s for the mission, 0 cut, 12/12; mission 3 at 1366 first touch 15.7 s, 0 cut by the game. Muted at 390: mission 1 done, demo hand seen, his own items with the outline.
- Looked at every screen at 1366 and 390 (start, build own, train, pegs, end); fixed: phone Home button off screen, small floating train cars, focus box on pegs, guide over the tray, ground shadow under the buildings.

## Next step
Fresh review (seat REV-K1-SHAPE-OVERHAUL; never me): cold play at 1366 keys/mouse and 390 touch, as a pre-reader, muted and with a voice.

## Open / waits
- Not heard by ear (TTS teacher voice blocked here; device voice fallback). Not on a Chromebook.
- No lesson opens it (private pilot). Routing g0-math/sort to mission 2 is COORD's call after review.

## After REV-K1-SHAPE-OVERHAUL (PASSED as a pilot, 4 SHOULD): fixed
- SHOULD-1: Home before the end card posts `{half:'exit'}`, never `'half-done'` (which half.js and the desk count as played). After the end card it is still `'half-done'`. COORD: half.js does not close on `{half:'exit'}` yet (shared code, not touched here). Until it does, the half.js safety exit stays the way out inside a lesson.
- SHOULD-2: a new counting number stops the last number quietly (hushNum), so numbers never overlap.
- SHOULD-3: counting pieces in the cars are 64 px at 1366 (were 50) and 46 px on the phone (were 40).
- SHOULD-4: a mission 2 piece he was shown after two misses comes again, after the count, as a new piece of his own ("One more!"). The cars are made drop targets again for it.
- NIT: "Turned, it is still a ..." is said only when the turn shows (a square at 90 or 180, a rectangle at 180, a hexagon at 60 and a triangle at 120 look the same).
- Test: k-shapes-pilot.js checks Home = exit, and that a mission 2 double miss is followed by a fresh piece of that shape. 1366 and 390 ok, 0 FAIL.

## After REV-K1-SHAPE-OVERHAUL-2 (NOT PASSED, 1 MUST): fixed
- MUST-1 (stuck in mission 2 when the retaught shape was the car he just picked as most/fewest: that car had rolled away): applied the reviewer's KSP-CAR-BACK fix: before 'One more!' every car comes back (`away` removed) with its drop target, then a 700 ms wait.
- Checks: `node v2/tests/k-shapes-pilot.js` 6 runs in a row, 0 FAIL lines (the reviewer saw 5 of 6 fail before the fix).
- REV-K1-SHAPE-OVERHAUL-3 PASSED (0 MUST, 0 SHOULD) on 8652892da. Patch for COORD: `K1-SHAPE-PILOT.patch` (only the pilot folder and its test; applies clean on claude/v2-all). Open: half.js does not yet close on {half:'exit'} (COORD).
