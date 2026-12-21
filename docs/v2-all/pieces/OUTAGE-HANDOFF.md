# OUTAGE: handoff (session_019CjfB4rBtypzD5y5pQ3sHy, 2026-12-21)

Ask (CONTINUE-PROMPT section 5): "Outage resilience: write the plan (what students and teachers do when the site or school server is down; what is saved on the device). Build only what needs no new service or cost."

## Done
- Plan: `docs/v2-all/OUTAGE.md`.
- **Defect proven and fixed** (shared `v2/app/stage/server.js`, every 2.0 lesson that loads it):
  - Before: one failed `v2LessonStart` (server or Wi-Fi out when the lesson opened) made the whole sitting a preview: nothing saved, nothing paid, no sign to the student. Answers waiting to be sent were lost on a reload. A game round whose `gcSave` failed was lost.
  - Seen before the fix (`node v2/tests/outage.js`): "the sitting never opened after the server came back (calls: [v2LessonStart(down)])", "jar still says preview", "the 5 answers from before the reload (pv1) were lost, sent []".
  - After: opening the sitting is retried (2 s doubling to 60 s) and answers are kept meanwhile; only the server's own "no" makes a preview. Unsent answers are mirrored to `sessionStorage['tl2-wait']`; a page left behind (pagehide, or no heartbeat for 60 s) is adopted by the next page that loads server.js and sent in its own sitting. A game round that cannot reach the server is kept and sent later. Network failure = fetch rejected, HTTP 5xx or not JSON (`e.net`); a server error answer is not retried at the start.
- Checks: `v2/tests/outage.js` 5 OK; `G2ONLY=pv1,pv2` g2-math-pv play test 0 fails (failed 2 of 3 before the fix; case 4 is new with the game part); `v2/tests/server-pay.js` passes.
- Looked: g2-math/pv1 at 1366x768 and 390x844 with the server unreachable: the lesson plays as usual, no page errors; the jar says "preview" (step 1 below).

- **Jar word (done 2026-12-21):** while a signed-in student's answers wait for the server, the jar and end card say "saving…" instead of "preview" (`TLS.lesson(id, onLive, onWait)`, `stage.js`). It failed in outage.js before the change and passes after. Fresh review `reviews/outage-jar-rev1.md`: 3/4/5/5, no must-fix. Looked at 1366 and 390: fits.

## Next (exact)
1. (optional, from the review) The end card amount could read as a promise while "saving…"; if a reader shows it confuses students, word it "so far".
2. Service worker plan for a site outage (OUTAGE.md 4.2): write the update rule and its check before building.
3. Real Chromebook run with Wi-Fi off mid-lesson (needs a device).

## Decided and why
- `sessionStorage`, not `localStorage`: shared Chromebooks; nothing outlives the tab.
- No server change: the server already accepts late answers inside a 3-hour sitting and never pays for more time than passed; answers from a long outage arrive in later batches (the client backs off on "time" up to 60 s).

## How to run the checks
`node v2/tests/outage.js` (about 2-3 minutes) · `node v2/tests/server-pay.js`
