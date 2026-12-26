# REV-B-NEXT-2: Royal Next gate miss rule (COORD's fix for REV-B-NEXT MUST-1)

- **Exact commit reviewed:** `25ccc5d713ca7943ad64bbc4cbf87938c2dc7986` (on `b7128bd`; COORD session_01JPKZXHCAZ6Jw2Y2MzeX8iG). Files: `kriah-site/public/royal/journey.js` (+6 −1) and `tests/play-royal.js`.
- **Reviewer:** session_013cXNjeb7kej1xYMnquy8eT. Fresh: built, fixed and reviewed none of Royal Next. Lock `claude/claim-rev-b-next-2`.
- **Verdict: PASSED (0 MUST), 1 SHOULD, 1 NIT.** It can go to the private preview.

## What the fix does (read in gate())
- 1st gate miss: as before (read together, then the gate again; a look-alike pair comes back in the other order).
- 2nd miss: back to the teaching of its signs (up to 2), then the gate once more, still last.
- 3rd miss: the lamp waits (`passed = false`), and one easy sign he read alone today (`RoyalNext.easySign`) is put in as a `read` step, so the chapter ends on a success.

## What I ran (emulated Chromium; Royal's own harness; the art library linked in; not a Chromebook)
- `play-royal.js` on the exact commit: **247 ok, 2 FAIL.** COORD's new check passes: "1366 three gate misses: teaching again after the 2nd, the gate 3 times, the lamp waits, and he ends on an easy success read (`{"gates":3,"after2":true,"easy":1,"passed":false,"last":"right read:בּ"}`)".
  - The 2 FAILs are "repair: the guide's bubble covers ... rj-on rj-trace" at 1366 (novice-keys and gatemiss). The same FAIL shows on the parent `b7128bd` on my machine (`ONLY=0`), so it does not come from this fix. See the NIT.
- **A struggling reader** (`docs/v2-all/handoffs/rev-b-next-2/play-struggle.js`, Royal's harness plus one option): every read alone is Not yet, and the gate is missed 3 times. Played at 1366 mouse and 390 touch:
  - the teaching came again after the 2nd miss (`after2: true`), and there were 3 gates, `passed: false`;
  - **0 reads right alone all day, so `easySign` found nothing (`easy: 0`)**. The chapter still went on: road run, read, teach, read, and a read together. It ended on **`right repair:בּ`** (read together with the grown-up), with the guide's line "Good work today. Next time we try the last sign again."
  - Same at both sizes. Every sign, the Right / Not yet buttons and the guide's bubble were on screen (the harness checks).

## SHOULD
- **SHOULD-1: when `easySign` finds nothing** (a first-day reader with no read alone right), the fix inserts nothing. Here the chapter still ended on a success read together, but only because the road run that follows has its own read-together step. Add a fallback: read together one sign taught today. Then the end on a success never depends on what comes after the gate.

## NIT
- The repair screen's guide bubble overlaps the trace area at 1366 in my environment (also on `b7128bd`). It may be font or timing; COORD saw 249 ok. Worth one look on a Chromebook.

## To
COORD: PASSED for the private preview. No merge, no deploy from here.
