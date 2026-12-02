# Staff portal: finish moving every classic tool in (handoff, 2026-12-01)

**HoS asked:** "do the rest of the classic tools too ... so simple. One click. Everything should have a home." Rules: `docs/ONE-DOOR.md`; every classic feature and its home: `docs/one-door/STAFF-FEATURES.md`; door count test: `tests/lib/onedoor.js` (numbers in `tests/onedoor-baseline.json` only go down).

## Done (2026-12-02)
Every classic staff tool now has a home in the portal: no portal tool opens the classic staff screen (`tests/onedoor-baseline.json`: 0). PRs #1123, #1132, #1145 and #1192 built most of them; the last four (Lesson plans, This week, Schools families and pods, Departments) came from this folder's saved pages, which are now in `src/` (so the saved copies are gone). Schools, families and pods is also the one home of moving boys between schools.

## Still to do
Rows in `docs/one-door/STAFF-FEATURES.md` that still say MISSING (e.g. 17 Teach it together, 106 the skill flow chart, 118 course map download, 183 Class Chidon, 219 open a subject for one boy). Then the classic staff screen files can be deleted once no row says OPENS OLD SCREEN, OLD LAYER, MISSING or ENGINE KEPT (docs/ONE-DOOR.md rule 6).

## How to test (made-up school only, never real names or codes)
A harness that serves the staff page from `server/runtime.js` with a made-up school, then drives it with Playwright at 1366×768 and 390 wide, LOOKING at every picture. Rebuild it from `tools/screens/staff.js` if it is not in your container. Open one PR per batch; tests are the gate; it goes live by itself.
