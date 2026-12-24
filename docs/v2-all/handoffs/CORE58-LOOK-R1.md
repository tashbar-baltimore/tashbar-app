# CORE58-LOOK-R1: claim (session_0185JPkz9NQxTgRGsGV4c2vT, branch claude/gifted-franklin-3i71t7)

- Claimed 2026-12-24 ~01:30 UTC. The row was OPEN on v2-all ad0dac184. This session cannot push lock branches, so the claim is this file; COORD, please write it into the row.
- Lessons: reading t0010 t0027 t0032 t0034 t0052 r4-7. I built and fixed none of them, and I am not session_01RanvkmNQFv2F4bBDimMPvS.
- Plan: robot play to Done at 1366x768 and 390x844 on the current files, a look at every screen, the teaching gate, then `look.js add` on this branch for COORD to adopt.

## Result (2026-12-24 ~02:40 UTC): all 6 NOT PASSED. No `look.js add` (it records passes only); the defects are in `program/needs-fix.json`.

- Build: this branch at 3d04bc69a, which is v2-all ad0dac184 plus Switch Yard only.
- Robot: `docs/v2-all/pieces/live-staff/robot.js`, driven by `core58-look-r1/rdlook.js`. 12 plays reached Done, FAILS 0, 0 page errors. At 1366 every answer was right; at 390 there were misses, then the second set. Results: `core58-look-r1/result.json`.
- Every screen was looked at on contact sheets. `fold.py` measured the page heights at 1366. Emulated Chromium, not a child or real hardware.
- Lesson checks: hint-answer, fresh-check and mistakes find nothing on these 6.

| Lesson | Feel | Words | Teach | Why |
|---|---|---|---|---|
| t0010 | 2 | 3 | 4 | 27 of 49 screens past 768 (he scrolls to the choices); stock or golden-book pictures change each screen, nothing grows; a prove-it demo about a rustle, not a moral; "a story hides a lesson" |
| t0027 | 2 | 4 | 4 | 34 of 39 past 768 (up to 1587 px); 120-160 word blocks; stock bus and hospital photos |
| t0032 | 2 | 4 | 4 | 39 of 44 past 768; same Review Room shape |
| t0034 | 2 | 4 | 4 | 37 of 43 past 768; same shape |
| t0052 | 2 | 4 | 4 | 34 of 42 past 768; same shape (challah, lake and yeshiva stock photos) |
| r4-7 | 3 | 4 | 4 | the card's lines run together in the tap view ("KaganCalled: ... ZhetelDied:"); 3 off-skill capital-letter items (1 Try it, 2 check); the same photo on every screen, nothing grows. The fold is fine. Note: the check story is Einstein; the creator may want to confirm that. |

- **Teaching gate:** all 6 pass. Watch me models the skill, Together coaches it, and the check is new with no hints. What fails is the feel bar: COORD 08:02 point 1 (a scene he acts on) and, on the Review Room pages, point 2 (the fold).
- **Needs an owner (COORD):**
  - one Review Room engine fix (`v2/app/reading/rd-room.js`, quiet since 2026-12-22 20:04). It covers t0010, t0027, t0032, t0034 and t0052, with t0026, t0030 and t0047 from LOOK-RDX5: fit the passage and choices above 768, and one scene that grows.
  - the r4-7 card line breaks and its capital-letter items.
  - After the fixes, another session looks again. I cannot, having looked now.
