# ARENA-RACE notes (COORD, 2026-12-23 21:00 UTC). NOT a second claim: the seat is Yosef's (proof on claude/amazing-edison-ybm929 399d002c2). These are the HoS 2:38-2:53 PM rules for him to fold in.

Meir: one skill-first picker; solo, or a private race/challenge on the same skill with 2-4 test players (later 10); same difficulty and speed for all; rewards by accuracy; no public matching, no chat; reconnect without loss. HoS 2:38 PM: earned, capped, harmless abilities that never cause a wrong answer. Not part of the live test. Synthetic test players only.

## Build on what exists (no second engine)
`src/Arena.js` (1.0, live) already has: a 4-digit private room (`arOpen` / `arJoin`), polling every ~1.5 s (`arPoll`), answers checked on the server (`arAnswer`, so nobody fakes a win), powers (`arPower`). The race adds a **room kind `race`** to the same table and the same calls, plus three small calls. Quiz Showdown / Jeopardy stays exactly as it is.

## Room
- A teacher (staff role) opens it: `arRaceOpen(token, {skill, game, laps})` → code. Only 2.0 test players (kid2, test aliases) can join: `arJoin(token, code)`.
- The server deals ONE question list for the room from the approved skill's bank (same items, same order, same difficulty for all). Every client gets the same course seed: same gates, same craft speed and turbo cap.
- Start: everyone joined + teacher taps Start → a server start time; clients count down to it.

## Truth lives on the server
- **Progress** = gates passed = right answers the server checked (`arAnswer`), plus time. The client draws the race, but **place comes from the server**: gates passed, then time of the last right gate. Idle or wrong = no progress. (This is the fix for "1st at 0 right".)
- **Turbo** is a client-side speed burst only (no progress, no points); its meter is charged by server-checked right answers (the server returns `charge` with each right answer; cap 2).
- **Abilities** (snow-spray, wind burst, wobble, shield, dodge): `arRacePower(token, code, kind, target)`. Earned by 3 unaided right answers in a row; one at a time; cooldown 20 s; target gets at most one effect per 15 s; a shield blocks one. Effect = a short visual slow-down on the target's screen (max 1.5 s), **never** while the target's question is open: it waits until his answer is in. It changes no score, no mastery, no answer.
- **Rewards**: place points for the race (1st/2nd/3rd, fair), and separately the accuracy/mastery the lesson system already keeps. Money amounts only from the server (none in the live test).

## Pause, skip, reconnect
- Solo: Pause stops everything and resumes exactly. In a room: a player's pause makes HIM wait (others go on); a teacher pause stops the whole room. No points while paused.
- Skip: the item is unattempted (not right, not mastered); the gate is passed with no progress; it comes back later.
- Reconnect: the same token rejoins the same room and gets his state from the server (gates, meter, place); no catch-up bonus, nothing lost.

## Calls to add (server, `src/Arena.js`, kid2 + staff checks as today)
`arRaceOpen(token, opt)` · `arRaceStart(token, code)` (teacher) · `arRacePower(token, code, kind, target)` · `arPoll` returns `{race: {players: [{alias, gates, place, meter, effect}], start, end}}` for a race room.

## First proof (this seat), then the others
1. Server calls + a test in `tests/lib/` with 3 made-up players: idle player stays last; a wrong answer gives no progress; a power never lands during an open question; reconnect keeps state; the teacher's pause stops the room.
2. Hover Run race7 joins through it (G-HOVER-FLIGHT draws; this seat owns the protocol), 2 browsers, 5 minutes.
3. Cedar Peak (G-SKI) next with snow-spray; then other suitable games.
