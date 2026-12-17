# 2.0 Royal Road: finish and upgrade (1 to 3 sessions)

Paste this to start a session. Branch: `claude/sweet-euler-2m2yex` (2.0 only: `v2/` and `art/`; no pull request unless the HoS asks; never post APPROVED FOR 2.0 yourself).
Read first, only what you need: `CLAUDE.md` (2.0 and art rules), `docs/world-home/AUDIT-2026-12-16b.md`, `docs/world-home/PICTURE-ORDER-12.md`, `docs/world-home/LESSON-PLAYER.md`.
Preview: artifact `ed0bf4a0-faf5-4c92-b161-ec63a067e6e7` (republish after each step). Check: `node -e "require('./tests/lib/v2check.js')()"` and play it at 1366x768 and phone size.

## Where things stand (2026-12-17)
Done and in the preview: staff/parent door walk-in (doors swing, steady camera), sign-in coins with clear numbers, Canteen Crew door on the boys' side, counter hands over waiting orders, Give Work/Today remember the class, faster first screen.
Pictures (HoS 2026-12-17: "look in the folder on 1489 first"): every picture the image account makes lands in the Drive folder "Tashbar Art Inbox" (id `1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W`), and issue tashbar-baltimore/tashbar-app#1489 says every 3 hours what arrived and whose it is. Look there first, then email.
Open: picture order 12 (parents walking, parents standing, Canteen Crew icon). On 2026-12-17 it was not in the Art Inbox yet (said so on #1489). The gold-framed "C.._P.._N.." history pictures there are not ours.

## Session 1: pictures and the grown-ups' walk
1. Get the order 12 files from the Art Inbox (search the folder for `world-r-parents` and `ycb-ic-crew`; read #1489). If they are still not there, re-send order 12 to the image account once, then go on with step 4 and come back to it.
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

## Done on 2026-12-17 (do not redo)
- Session 1 step 4 (the walk): long walk the first time each day, short walk after, any tap goes in. Order 12 re-sent once (forwarded with the reference sheets); steps 1-3 wait on its pictures in the Art Inbox.
- Session 2: "Find a boy" in Headquarters; the taps table is in AUDIT-2026-12-16b.md. Canteen Office uses the staff sign-in in 2.0; its 1.0 server half is `docs/world-home/patch-1.0-canteen-office.diff` (apply on main in its own pull request when the HoS says yes).
- Next: Session 1 steps 1-3 when the pictures land; then Session 3.
