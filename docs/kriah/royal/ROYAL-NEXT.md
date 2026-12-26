# Royal Next: the next Kriyah Kingdom experience (private)

Meir, Dec 25 14:54 ET: "Kriyah Kingdom full force, usability still needs HUGE work, not just passing scripts or waiting on voice."
**Candidates 7 (`0b6cfd93e`) and 8 (`fcde61d2f`) stay frozen.** Royal Next is new private work on its own branch, built from candidate 8. No release, no deploy, no real child, no child recordings, no machine Hebrew (a machine never says a letter name or Hebrew; the grown-up says it, or an approved recording once it exists).

## What a person must see (the bar; judged by playing, not by scripts)
1. **A new 4-year-old, or an older boy who struggles, starts at once without reading.** One big START. No words he has to read to begin. The first thing he does is a real reading act.
2. **The grown-up knows what to do on every screen.** The Right / Not yet strip is fixed in one place on every scored screen (keys R and N). There is one clear goal for right now ("Read 2 signs to open the gate"). Resume and the map are simple: CONTINUE goes to the exact step, and the map shows where he is.
3. **Placement is a short adventure**, not a test: a few signs on the road, and he lands where he can succeed.
4. **Teach, try, retry.** A new sign is shown and said by the grown-up, he tries, a miss shows him again a different way, and he tries again. Two misses in a row go back to the teaching.
5. **Real reading makes the world grow.** Each right read visibly builds or opens something (a lamp lights, a bridge plank appears, the gate opens). Nothing grows for a tap that is not reading.
6. **Smooth movement and a coherent, exciting story** in the existing breathtaking art (no cartoons, no flat screens): one journey with a goal he cares about, chapter by chapter.
7. **A visible skill journey and rewards**: the signs he has mastered, the next land, stars earned by reading.
8. **Sound**: a clear replay button for every spoken line; when there is no approved recording, the grown-up line is shown big for the grown-up to say (offline adult fallback). No long tests.

## Lanes (one owner each; existing seats; write session + UTC time on ROYAL-BOARD, then start)
| Lane | Job | Owner |
|---|---|---|
| **A-NEXT** (build) | The child flow above on `claude/kriyah-royal-next` (from candidate 8 `fcde61d2f`): first screen, placement adventure, teach/try/retry, world growth, map and resume, replay and adult fallback. Hand a tested SHA. | Seat A (04, session_01BjE2Da3Uzti7UJB4ywb37K); free under the 2-hour rule if A is quiet: first idle builder |
| **B-NEXT** (learning design) | The learning side for A: the placement path (which signs, how few), the retry rule, what counts as mastered, what the grown-up map shows. Written as data A reads, plus checks. | Seat B (00, session_01DTZeS6fHAK3NWaT6FKnWgp); same rule |
| **REV-ROYAL-NEXT** (fresh, not A or B) | Play A's SHA cold as a person would: a new 4-year-old (grown-up at his side), a struggling 10-year-old, a miss and retry, leaving and coming back. 1366 and 390. Compare with the BEFORE pictures of candidate 8 (below). Verdict per point 1-8, with pictures. | First idle reviewer who built none of it |

C keeps SPEECH-ENGINES and the adult-only offline kit (separate). COORD publishes the newest private link (only Meir's account opens it) from each tested A SHA that passed REV-ROYAL-NEXT, and keeps this page current.

## BEFORE (candidate 8, exact `fcde61d2f`)
`node kriah-site/public/royal/tests/play-royal.js <dir>` on a fresh worktree of `fcde61d2f` (pictures in `<dir>`; not stored in the project): **198 checks, all ok**. The scripts pass; a person sees this (COORD looked at novice 1366 and 390):
1. **He waits before he reads.** Three grown-up forms (name, who is setting up, microphone) come before any reading; the guide's home line ("This road goes to the Siddur Palace...") stays on all three.
2. **Who answers?** On the placement cards the boy can tap a card AND the grown-up has Right / Not yet, with the ask in small type in the strip.
3. **Words for a pre-reader.** The teaching bubble is four lines ("This is Alef. It has a slanted line in the middle..."); the strip repeats it; Right / Not yet sits on a teaching step.
4. **The miss shows the same thing again** (repair = the teaching screen), not another way.
5. **The world does not answer his reading.** Being placed is a text card ("Your journey starts here"); the lamps that grow are small, at the edge, "0 of 7" in small type.
6. Home: title plus three lines of text a 4-year-old cannot read; the replay button is a small speaker in the corner.
REV-ROYAL-NEXT compares the same moments (first minute, placement, teach, miss, retry, return) before and after.

## Private link (COORD, 2026-12-26 00:00 UTC)
Updated the owner-only private link https://claude.ai/artifact/TA8yQdU3QK3xHYeEVTyR2B (only Meir's account opens it) to Royal Next `77c9e0a59`, built with `royal/tests/bundle.js` (90 files, sha256 list in its MANIFEST.txt; every changed file and all 9 newly used library pictures were read first). Checked on the built folder at 1366 and 390: Start, the name, then the first sign at the shut gate, with no page errors.
Reviews: REV-ROYAL-NEXT PASSED round 2 on `b7128bd7e` (its one nit is fixed in `77c9e0a59`). REV-B-NEXT: the MUST is fixed in `25ccc5d71`, and the **re-check is not done yet**. The link carries that fix unreviewed; the manifest says so. Candidates 7 and 8 are unchanged. No server, no release.
