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

## Proof 2 (2026-12-23 21:35-23:00 UTC): aligned to COORD's ARENA-PROTOCOL, my files only
COORD holds the seat since 21:00 UTC (pieces/ARENA-PROTOCOL.md). Board note for COORD: `pieces/ARENA-RACE-TO-COORD.md` (on v2-all, 2888c0474). No server file, no `src/Arena.js`, no race6/race7 file touched. Everything below is the tested CLIENT half plus the proof room's rules, for COORD to port into the real calls.
- **Place = room-checked right answers**, then who got his last right one sooner, then finish time (`rules.js standings`). Course distance never ranks. The idle robot that flew the whole course (213.8 s) finished last with 0 right.
- **Abilities, COORD's numbers** (`rules.js ABIL`): earned only by 3 first-try right in a row (a fact that came back does not count); one held; 20 s between uses; a pilot hit at most once in 15 s; Shield blocks one gust (waits up to 30 s); Wind = a 1.5 s slow-down on the pilot just ahead in place; the leader cannot send one (button greyed); the gust lands only in the reply to the target's NEXT ANSWER, never while he is thinking. No power touches a score. Keys Q (Wind) and E (Shield), or the buttons (library art `cc-gust`). Teacher board lists every power used.
- **Pause:** the teacher's "Pause the room" stops every page and the race clock (finish times and the speed cap use that clock); his own Pause (P, Esc or the button) stops only him, the others fly on.
- **Answers survive a drop:** each answer is written on the computer before it is sent (outbox); a page that comes back sends what was not in yet (the room scores the same question number once).
- **Fixed on the way (found by the robot):** the power panel covered the right side of the phone and ate steering touches (a hidden attribute overridden by CSS); the panel's phone place in the dive-right zone made a steering thumb press Shield (moved to the middle column under the question); the leader saw a Wind button that could never work.

### Evidence (EMULATION: 4 Chromium processes, software graphics; no Chromebook, no phone, no audio)
- `node v2/tests/arena-room.js` (4 synthetic pilots through the room calls, ~30 s): **23 ok / 0 failed**.
- `node v2/tests/arena-race.js` (teacher + Rescue keyboard 1366 + Falcon touch-only 390x844 dropped and back + Skybolt idle 1366): run 11 **28 ok / 0 failed**: start 99 and 2 ms after the room's start time; teacher pause froze A and C for 1.5 s with "Your teacher paused the race."; A's own pause froze only A (B flew 61 m meanwhile); planned wrong rings counted wrong (2 of 2), the no-hands gate no answer; Falcon 13 right / Rescue 13 right (Falcon 1st, sooner last right) / Skybolt 0 right last; page = room on 32 answers; reconnect kept 4 answers and place (610 vs 595); Race again; 100 fake finishes refused. Frames: desktop 17.4 fps, phone 41.9 fps (software).
- Run 12, after moving the phone power buttons (the final files of this proof): **29 ok / 0 failed**, adding "the touch pilot never pressed a power by accident while steering (0)". Falcon (touch) 18 right / 1 wrong / 0 no answer 1st; Rescue 13/2/3 2nd; Skybolt (idle) 0/0/14 last. Start 99 and 44 ms after the room's start. Frames (software): 16.2 / 37.8 / 16.4 fps.

### Open (exact)
1. COORD to answer the board note: adopt this client and `rules.js` (it runs unchanged in Node) onto `src/Arena.js`, or say what differs.
2. Hover owner: race7 is G-HOVER-FLIGHT's current game; the room page still flies race6's course. Ask: race7 exports its course + options from one file; then `arena/hover.html` imports it (I edit nothing of theirs).
3. Touch precision: a touch pilot steers full left/right only (race-loop); the ring zone (2.2) is fair to the keyboard robot and to the touch robot with short touches, but a person's look on a real phone is owed.
4. Shortcuts on the course, Chromebook frames, the art order ARENA-ART-1 (recorded, not sent), the real server: unchanged from above.

## Proof 3 (2026-12-23 22:10-22:35 UTC): seat back with me; on the current shared engine; banked turbo
- COORD withdrew its 21:00 claim at 21:32 UTC and adopts this proof as the baseline (MONDAY row). ARENA-PROTOCOL.md stays as notes for me.
- **Merged claude/v2-all** (the shared race engine `stage/race-loop.js` changed 51 lines for race7): the room race re-tested on the current engine. Shared files still unchanged by me.
- **Turbo banked and fired by him** (COORD's notes): each right answer the room checked charges one (2 at most, shown ●● on the Turbo button); Space or the button fires 1.6 s of speed; the room refuses a turbo he has not banked; never automatic, never a point. An early right answer still lights the fiery rings (the fluent lane).
- **Phone layout** (from my own look at 390x844, scale 1): the power bar sits in the middle under the question; the help line and the message line no longer overlap; with 4 pilots the leaderboard sat on the left answer, now above the answers, and touches pass through it to steering.

### Evidence (EMULATION, same limits as above)
- `node v2/tests/arena-room.js`: **25 ok / 0 failed** (adds: 4 right banks 2 turbos, the most; a third is refused; the idle pilot has none).
- `node v2/tests/arena-race.js` run 15 on the merged engine: **30 ok / 0 failed**: start 23 and 3 ms after the room's start; Falcon (touch, dropped and back at 606 vs 592 with 4 answers) 17/1/1 1st; Rescue (keyboard) 14/2/3 2nd; Skybolt (idle) 0/0/14 last; Rescue fired 8 banked turbos, sent a Wind gust to Falcon (the pilot ahead) and later put on a shield; the touch pilot pressed no power by accident; both pauses; Race again; fake finishes refused; no page errors. Frames (software): 13.6 / 30.9 / 13.4 fps with four browsers on one container.
- After run 15 only two phone CSS lines moved (help line lower; leaderboard above the answers, touch passes through); checked by a phone screenshot, not by a full rerun.

### Open (exact, updated)
1. Course from race7: race7 keeps its course inside its page. Ask to G-HOVER-FLIGHT: export the course and options from one file (e.g. `lab/race7/course.js`); then `arena/hover.html` imports it. Until then the room flies race6's course.
2. Person look on two real devices; a Chromebook frame run; touch precision on a real phone.
3. Shortcuts (needs the course owner), ARENA-ART-1 (recorded, not sent), the real server (Meir): unchanged.
