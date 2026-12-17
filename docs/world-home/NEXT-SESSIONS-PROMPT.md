# 2.0 Royal Road: finish and upgrade (1 to 3 sessions)

Paste this to start a session. Branch: `claude/sweet-euler-2m2yex` (2.0 only: `v2/` and `art/`; no pull request unless the HoS asks; never post APPROVED FOR 2.0 yourself).
Read first, only what you need: `CLAUDE.md` (2.0 and art rules), `docs/world-home/AUDIT-2026-12-16b.md`, `docs/world-home/PICTURE-ORDER-12.md`, `docs/world-home/LESSON-PLAYER.md`.
Preview: artifact `ed0bf4a0-faf5-4c92-b161-ec63a067e6e7` (republish after each step). Check: `node -e "require('./tests/lib/v2check.js')()"` and play it at 1366x768 and phone size.

## Where things stand (2026-12-17)
Done and in the preview: staff/parent door walk-in (doors swing, steady camera), sign-in coins with clear numbers, Canteen Crew door on the boys' side, counter hands over waiting orders, Give Work/Today remember the class, faster first screen.
Open: picture order 12 (parents walking together, parents standing, Canteen Crew icon). The HoS's picture account says all pictures came in, but nothing reached the 2.0i mailbox (the order 12 thread has no reply) and the 2.0i Drive account cannot see them. Most likely they went to the picture account's own Drive "Art Inbox" (not shared with 2.0i) or to another address.

## Session 1: pictures and the grown-ups' walk
1. Get the order 12 files. Look in Gmail (`from:` the picture account, last 7 days, any subject) and Drive (`world-r-parents`, `ycb-ic-crew`). If not found, ask the HoS in ONE line to share the Art Inbox folder with the 2.0i account or forward the files.
2. Check each picture against PICTURE-ORDER-12.md and the art rules (modest; husband and wife side by side, not touching; hair covered; no text). The woman is the HoS's own request: write the rule (g) exception in the catalog row. Add original + webp (≤200 KB, ≤1100 px) + catalog row (`node tools/art-catalog.js`).
3. Parents: when `B.role==='parent'`, use the couple sheets (PWALK 8 frames, PSTAND 4 frames) instead of the single man. Staff stay the man. Crew icon: `CREW_ROOM` in `v2/app/index.html` gets `/pics/ycb-ic-crew.webp`.
4. The walk (HoS 2026-12-17: "it's pretty cool that they walk past the main building and they walk to their building ... could be it's annoying for staff who do it many times a day"):
   - The first sign-in of the day on that computer: the full walk. Up the avenue past the boys' palace, turn to his own building, the doors swing open, he walks in. Bring the turn back from before commit "grown-ups start on their own walkway", and keep the new door, camera and walk-in.
   - Every later sign-in that day: a short walk (start on his own walkway, about 3 seconds to the door).
   - Any tap or key during the walk skips straight into the room.
   - Remember the day in localStorage (`tl2-walk-<role>` = today's date).
   - Film both at both sizes; no pull-back, no double picture.

## Session 2: one or two taps for every daily job
Make a table of each daily job and its taps, from Home: staff give work, give a boy a new code, add or remove an elective, take away or give back, start class, check work, answer a parent; boy orders food; crew hands over and sells; parent sees his son and writes to the rebbe. Every job must be 1 or 2 taps after the room opens. Fix each one that is not, and put the table in the audit doc.
- Staff Home: a "Find a boy" box at the top of Headquarters. Typing a name opens his card (give work, list, electives, take away, new code) from anywhere in Headquarters.
- Canteen Office: a staff member who is already signed in should not type the canteen code. This needs a small 1.0 change: `cnKioskSignIn` accepts a staff session with the canteen or head role. That is its own 1.0 pull request, not a 2.0 change.
- Pictures of every screen at both sizes.

## Session 3: ready for curriculum and games, fast on Chromebooks
- Intake: `v2/app/lessons/LESSONS.json` stays the only door. Add a first real, approved lesson and a first approved game only when an approver says yes (write who and when). Games: `"subject":"Games"`, `"kind":"game"`. The server alone pays money.
- Give Work for 2.0 lessons: a small 1.0 change so `libApply` accepts 2.0 lesson ids (its own 1.0 pull request), then 2.0 lessons show in Give Work.
- Speed: measure with the `ld.js` method (sign-in is 4.2 MB, three.js 654 KB). Goal under 3 MB:
  - wing pictures only for grown-ups;
  - skyline and flowerbeds after the first frame;
  - in "lite" mode on a slow Chromebook, a lower picture size.
  Check frame time on a throttled CPU (4x).
- Final sweep: play as a boy, crew boy, locked boy, staff and parent at both sizes. Fix anything that looks off. Update the audit doc and the preview, and tell the HoS in one line what changed.
