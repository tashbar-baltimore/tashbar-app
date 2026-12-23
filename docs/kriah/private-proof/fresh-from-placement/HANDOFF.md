# Private proof: "fresh from placement" (external reviewer, not a seat; private, not merged)
Reviewer session_01BjE2Da3Uzti7UJB4ywb37K, 2026-12-23. Build: `claude/kriyah-system` 7baf8576b (base) vs the same + `proto.patch` (proto).
No seat claimed (GATE, RECORDINGS, ONE-COURSE, SHIP all held). Shared implementation untouched. For the owner (SHIP/GATE) to decide.

## Played (local mode, made-up boy "Dov", Chromium fake microphone only, 1366 and 390)
Sign-up -> checkup: 40 cards (all letters right, Not yet after) -> "Start him at Meet Kometz and Pasach" -> gate -> courtyard -> lesson.
Biggest friction: before the new skill the lesson asks **13 warm-up cards** (Which one is Mem / Mem at the end / Shin / Sin / Alef ... Zayin,
Kaf, Nun, Reish) about letters he got right in the checkup minutes earlier. A same-day re-read cannot make a skill solid (system.js
TUNE.solidDays 2), so it is busywork; the new skill (Kometz) starts at card 21.

## Fix (proto.patch, system.js `warmup`, 4 lines)
A skill he got right TODAY (read, pointed or practised), with no miss today, is not asked again in today's warm-up. Missed skills still
come back; the next day nothing changes. Effect for Dov: warm-up list 8 -> 0 items; he keeps the 3 easy wins; Kometz starts at card 4
(was 14 among warm-up cards). Trade-off for the owner: a placement read no longer gets a same-day second read toward solidRun 3,
so solid comes one read later (stricter, never looser).

## Checks
spine.test.js: all passed on base and proto. SIM_SWEEP=1 sim-system.js: identical on both (the same 2 FAILs on base, e.g.
"forgets B:קוּ: slipped day 53, came back day 66": already there before this patch).
Comparison: `node compare.js <base kriah-site> <proto kriah-site> out.json` (made-up boys Dov and Gap; 1366 mouse, 1366 keyboard,
390 touch, 390 touch with a resize).

## Results (base -> proto, robot taps, headless Chromium; not a real Chromebook or child)
| Run | Warm-up items | New skill reached | First 27 s |
|---|---|---|---|
| Dov, 1366 mouse | 8 -> 0 | card 15 (8.4 s) -> card 5 (2.8 s) | 39 cards -> 29 cards in 22 s |
| Dov, 1366 keyboard / 390 touch / 390 resize | same pattern | same pattern | same pattern |
| Gap (missed Tes and Samech) | 2 (his misses come back) | card 9 | unchanged where he missed |
All runs: 0 page errors, buttons on screen, Right -> next card median about 390 ms.
For the owner (SHIP): take the 4 lines in proto.patch or not; independent QA reruns compare.js.

## How to rerun
git worktree add base 7baf8576b; git worktree add proto 7baf8576b; (cd proto && git apply <this folder>/proto.patch); node compare.js base/kriah-site proto/kriah-site out.json
