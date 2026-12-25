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

## Checks
- `node v2/tests/k-shapes-pilot.js`: 1366 mouse+keys ok, 390 touch ok (0 FAIL).

## Next step
Real-speed cold play (no ?fast) at 1366 and 390 with a stand-in voice: time to his first own move, cut-off lines, the muted demo; look at every screen; then the board row FOR FRESH REVIEW.

## Open / waits
- Not heard by ear (TTS teacher voice blocked here; device voice fallback). Not on a Chromebook.
- No lesson opens it (private pilot). Routing g0-math/sort to mission 2 is COORD's call after review.
