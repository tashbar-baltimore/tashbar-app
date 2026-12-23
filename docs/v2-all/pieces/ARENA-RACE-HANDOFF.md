# ARENA-RACE: the private skill-first Arena room race (proof 1)

| Field | Value |
|---|---|
| Seat (MONDAY.md) / session | ARENA-RACE / session_01NmKrTk5kHuBMGibe41kKrj (claimed 2026-12-23 17:40 UTC) |
| Work branch | `claude/amazing-edison-ybm929` (NOT in claude/v2-all yet; COORD copies it in when it wants a board look) |
| Ask, in Meir's words via COORD (2026-12-23) | "Build the private skill-first Arena proof: keep existing Jeopardy unchanged, simple teacher-created room, two to four fictional players, same skill/difficulty, real synchronized competition, deliberate academic inputs only, reconnection & accurate score, no public matching/chat, no student records. Use Hover Run as first compatible game via shared room interface, not a second gameplay engine." |
| Files I own | `v2/app/arena/` (rules.js, room.js, index.html, hover.html), `v2/arena/relay.js`, `v2/tests/arena-race.js`, `docs/art-orders/ARENA-ART-1.md`, this file |
| Files NOT touched | `v2/app/lab/race6/*` (G-HOVER-FLIGHT; imported read-only), `v2/app/stage/race-loop.js` (shared engine; used unchanged), `v2/app/games/quiz-show/*` (Quiz Showdown / Jeopardy), anything in 1.0 |
| Status | PRIVATE PROOF. Not linked, not live, not deployed. Needs a person's look and Meir's decision before any real room. |

## How to play it (exact)
1. `node v2/arena/relay.js` (Node 18+, no packages). It prints `http://localhost:8790/arena/`.
2. Teacher: open `http://localhost:8790/arena/`, pick the skill (e.g. "Times 3, 4 and 6 (g3-math/times2)"), pick 2, 3 or 4 pilots, **Make the room**. A 5-letter code and one link per seat appear.
3. Each pilot opens his seat link on his own computer or phone (or `.../arena/hover.html` and types the code, then picks a free seat). Two pilots in: the teacher's **Start the race** lights.
4. Start: every page counts 5, 4, 3, 2, 1, Go! on the room's clock and they fly the Hover Run course together. ← → steer, ↑ climb, ↓ dive (phone: hold a side to steer, top climbs, bottom dives).
5. Close a pilot's page mid-race and open the same link again on that computer: he is back in his seat, at his place on the course, with his score.
6. When everyone has finished (or 6 minutes after the start) every page and the teacher's board show the places, right, wrong, no answer, accuracy and time. **Race again** starts a new race in the same room.

## What it is
- **One room door for every game** (`arena/room.js`): open by code, join / rejoin a seat, a live snapshot 5 times a second (Server-Sent Events), the room's clock, `pos()` and `answer()`. A game needs only a course position and "question number + the value he chose". The Hover Run is the first game through it; Quiz Showdown stays as it is.
- **One set of room rules** (`arena/rules.js`), used by the room server AND the page: the room's seed shuffles the skill's facts once, so every pilot gets the same new facts in the same order with the same three answers; a fact he misses comes back 3 questions later (his own list); `CARTBANK.judge` is the only rule. Same skill, same level, same course, same craft speed for all (craft are looks only).
- **The room keeps the score, the page only shows it.** The room (`v2/arena/relay.js` in the proof) judges each answer, refuses an answer out of order, answers the same question number twice with the same result (a page that reconnects never scores twice), and refuses a course jump no craft can make (80 units a second).
- **Deliberate answers only, no passive credit:** an answer counts only when his craft flew THROUGH a ring (middle within 2.2 of the ring's middle; the drawn ring is 1.74, his craft 1.9 wide) AND he steered, climbed or dove (key or finger) at least 0.6 s after the question opened. Otherwise it is "no answer": no credit, not counted wrong, the fact comes back. The answer bar lights the answer he is lined up with, so he sees what he is choosing.
- **The other racers are the other pilots**, where the room says they are (smoothed a quarter second behind), dimmed when a pilot's line drops. Slipstream: right behind a pilot he gets a pull (racing skill, never an answer).
- **Race6's excitement comes with it unchanged:** forest, ocean cliffs, mountain pass and village; ridges to climb; safe near misses; turbo for an early right answer; fiery rings after two early right answers; sparks and fireworks; the voice once with the speaker button.
- **Privacy:** rooms live in memory only and end after 2 hours; seats are fictional test pilots (Rescue, Falcon, Skybolt and Red Pilot); nobody types a name; no chat; no list of rooms; nothing written to disk. No money in the proof.

## Evidence (robot, `node v2/tests/arena-race.js --shots <dir>`; EMULATION, not hardware)
Three separate Chromium processes on one container: the teacher (1366x768), pilot A Rescue (1366x768, real keyboard events), pilot B Falcon (390x844 phone, touch only: CDP touch events held and moved). Software graphics in a container: **not a Chromebook, not a phone, no audio heard, no microphone.**
Final run (run 6, on the files of the commit that adds this table): **24 checks, 0 failed.**

| Check | Result |
|---|---|
| Rules alone | same seed = same first question and three answers for two pilots; wrong ring = wrong; missed fact back 3 questions later; right value outside the ring = no answer; right ring with no steering = no answer; a value not offered = no answer; score 2 right / 1 wrong = 67% |
| Teacher room | T2 room (Times 3, 4 and 6, MATH.OPS.L04.05) for 2 made; both pilots see both seats in the waiting room |
| Synchronized start | both pages started 142 ms apart on the room's clock (limit 300 ms) |
| Race | both finished; Rescue (keyboard, 1366) 1st in 120.8 s: 17 right, 1 wrong, 1 no answer, 94%; Falcon (touch only, 390x844, dropped once) 2nd in 133.4 s: 15 right, 1 wrong, 2 no answer, 94% |
| Accurate score | page and room judged all 33 answers the same (A 19, B 14); A's planned wrong ring = wrong; A's planned no-hands gate = no answer (no passive credit); the teacher's board = the room's numbers exactly |
| Reconnect | Falcon's page closed after 4 answers: the room showed him offline; reopened on the same computer: his own seat with no seat pick, 4 answers kept, course place 604 vs 593 when he left |
| Race again | the teacher's Race again: both pages start race 2 in the same room, scores from zero |
| Cheating page | 100 reports claiming the finish 0.3 s into a race: refused, kept at 39.9 (no finish) |
| Page errors | none in any of the three browsers |
| Frame rate (EMULATION) | software graphics in a container: desktop 1366x768 17.2 frames a second (95th percentile frame 66.8 ms); phone 390x844 38.8 (33.4 ms). Same order as race6 on the same machine; a real Chromebook number is still owed. |

Looked at (scale 1, my own look): the teacher's room and end board; the desktop start (countdown "Go!", the question card, the three answers with ▲ marks, both pilots on the board); the phone after a reconnect (fixed: a long toast was cut off, now wraps; the "right" count now comes from the room, also after a reconnect); the phone and desktop end screens (fixed: the table was cut off on the phone, and the HUD still said "1st" for a pilot who finished 2nd, now hidden); the phone waiting room with four seats (fixed: the HUD showed before the race).

## Not done / next (exact)
1. **Shortcuts on the course** (asked: "speed, steering, shortcuts"): not built. Race6's course is one line (race-loop `s`); a real split route needs the course and the engine to know two paths. That is G-HOVER-FLIGHT's course and the shared engine's owner; I propose it to them, not built here. Slipstream is the only new racing skill in this proof.
2. **A person's look** at 1366 and 390 with two real computers, and a real Chromebook frame-rate run (robot numbers above are software graphics).
3. **Art:** `docs/art-orders/ARENA-ART-1.md` (Skybolt bank and boost poses so all four craft look equal; a waiting-room hangar; a finish podium). FILED, NOT SENT (no external messages from this seat): COORD sends it.
4. **The real room server** (with Meir): the same calls on the school server (a Firestore room + the api function), sign-in by the boy's own code instead of a test seat, and money only from GameCore.js. Until then the proof server is the only room.
5. **G-HOVER-FLIGHT sync:** hover.html copies race6's course table (c34eec90e). When race6 changes its course, the room page should take it from one shared file (suggest race6 export `course.js`; I did not edit race6).
6. Up to 10 pilots later (the row's "later up to 10"): the rules and room already take any number; the seat list and the board need 6 more fictional seats and a layout.
