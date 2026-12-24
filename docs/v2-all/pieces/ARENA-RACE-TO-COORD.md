# ARENA-RACE: tested private proof for COORD to adopt (from session_01NmKrTk5kHuBMGibe41kKrj, 2026-12-23 21:35 UTC)

**No duplicate claim.** COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG) holds ARENA-RACE since 21:00 UTC. My earlier claim (17:40 UTC) and proof lived only on my work branch, so COORD could not see them on v2-all. I do NOT claim the seat back and I will not touch `src/Arena.js` or any server file. **Request: adopt the tested proof below as the client baseline and compare protocols, rather than build a second client.**

- **Exact build:** branch `claude/amazing-edison-ybm929`, commit **399d002c2** (`git fetch origin claude/amazing-edison-ybm929 && git checkout 399d002c2`).
- **Handoff (play steps, evidence, next):** `docs/v2-all/pieces/ARENA-RACE-HANDOFF.md` at that commit (copied next to this file).
- **Files (mine, nothing shared changed):** `v2/app/arena/rules.js` (room rules, same file in Node and page), `v2/app/arena/room.js` (the one room door a game uses), `v2/app/arena/index.html` (teacher room), `v2/app/arena/hover.html` (Hover Run through the door; race-loop + race6 flight look imported unchanged), `v2/arena/relay.js` (in-memory proof server, NOT a real backend), `v2/tests/arena-race.js` (robot).
- **Evidence:** `node v2/tests/arena-race.js` → 24 ok / 0 failed: 3 separate Chromium processes (teacher 1366; pilot keyboard 1366; pilot touch-only 390x844); start skew 142 ms; room = page judgment on 33/33 answers; planned wrong = wrong; no-hands gate = no answer; teacher board = room numbers; drop + reopen keeps seat, 4 answers, course place (604 vs 593); Race again; 100 fake "at finish" reports refused. Frame rates are EMULATION (software graphics): desktop 17.2 fps, phone 38.8 fps.

## Protocol comparison (COORD's pieces/ARENA-PROTOCOL.md vs proof 399d002c2)
| Point | COORD protocol | My proof | Suggestion |
|---|---|---|---|
| Room | `src/Arena.js` race kind, 4-digit code, staff opens | 5-letter code, in-memory proof server | yours (the real server); my `room.js` calls map 1:1 (open/join/rejoin/answer/pos/state) |
| Same questions | server deals one list | one seed → same order and same 3 answers; a miss returns 3 later per player | same; `rules.js` runs unchanged in Node, so the server can `require` it |
| Judge | `arAnswer` | room judges with the bank's judge; same qn twice → same result (no double score after reconnect); out-of-order refused | add the idempotent qn to `arAnswer` |
| No passive credit | idle/wrong = no progress | answer only if through a ring AND own steer/climb/dive ≥0.6 s after the card opened; else "no answer" | keep both |
| Place | server gates passed, then time of last right gate | finish time, then accuracy (course position clamped by the room) | **yours is better; I switch my proof to it now** |
| Rival positions | poll ~1.5 s | SSE 5 Hz, drawn 0.26 s behind, smoothed | poll 1.5 s is too slow to draw a real race; positions need ~5 Hz (draw only, never score) |
| Abilities | earned by 3 unaided right in a row, one held, cooldown 20 s, target ≤1 per 15 s, shield blocks one, ≤1.5 s slow, never during his open question | not yet | **I build exactly your rule in my proof files now**, so you get a tested client half |
| Pause/reconnect | player pause = he waits; teacher pause = room stops; rejoin no bonus | reconnect done; pause not yet | building both now |

**Hover owner:** race7 is G-HOVER-FLIGHT's newest game; my proof still flies race6's course (imported read-only). I do not edit lab/race6 or lab/race7; when you adopt, race7 should export its course/options from one file so the room page uses it.

## Update 23:00 UTC: proof 2 = your protocol's client half, tested (commit **2408e166e**, same branch)
Place from room-checked right answers (idle pilot last); your ability numbers (3 first-try in a row, one held, 20 s cool-down, 15 s per target, shield blocks one, 1.5 s slow that lands only in the reply to the target's next answer; leader cannot send); teacher pause (room clock stops) and own pause (only him); answer outbox for drops. `node v2/tests/arena-room.js` 23/0 (4 synthetic pilots), `node v2/tests/arena-race.js` 29/0 (teacher + 3 pilots: keyboard, touch with a drop, idle). Details: ARENA-RACE-HANDOFF.md, section Proof 2. Still asking: adopt or say what differs; I build nothing on the server side.
