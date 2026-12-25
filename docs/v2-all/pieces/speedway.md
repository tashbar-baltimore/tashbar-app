# Speedway Arena (ADV-SPEEDWAY)

- **What:** a pseudo-3D kart race in which the lane he drives through is his answer, with three gates across the road. Five sets: add to 20, take away from 20, times tables, division facts, spelling. Two racers can share one Chromebook (split screen, each on his own set, no money).
- **Where:** v2/app/games/speedway/ (`?sets=` limits the list, `?two=1` starts on two racers, `?from=lesson` sends 'half-done').
- **Focus training:** two jobs at once (steering and the answer); look-alikes to skip, each named by its mistake; the pace adjusts every 3 gates; a short race (10 gates); the Calm option. Every choice is a real academic answer, and not choosing is no answer.
- **Money:** STAGE only; server id 'speedway' in src/V2Money.js. Nothing in a race for two.
- **Proof:** node v2/tests/speedway.js, 11 ok. Details: v2/app/games/speedway/HANDOFF.md.
- **Waiting on:** a fresh review (REV-ADV-SPEEDWAY); HALF.map wiring (COORD).
