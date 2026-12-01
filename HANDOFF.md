# HANDOFF: kit-2, KIT-WISHLIST 34 (phone: nothing under Check)
Seat taken over 2026-12-01 02:30 by https://claude.ai/code/session_01Ub8m787SQukuA7a6e5vY2g. Line 32 is #1027, line 33 is #1028 (both open, tests written, pass locally).
Done so far on 34 (findings only, no fix yet):
- tools/lesson-redesign/undercheck-probe.js (a copy of audit.js with a check per screen) lists every button/card under the Check bar on FIRST view at 390 x 844.
- Scrolled to the bottom, nothing stays under the bar (the page pads enough). The problem is the first view: the work is taller than the phone, and the tray or targets start under the bar.
- Found on READ.FLU.L05.03 and READ.LIT.L05.35: storymap boxes (learn card, page already scrolled 230 px), voice "Hear the reader", dictation tiles, order strips.
- Tray classes differ by kind: cka-cards (order), cka-tlpool (timeline), cka-lbpool (label), storymap boxes cka-box, dictation/tiles obk tiles, organizer pool (see ORG_HOW in src/CoreKitActs.html ~1607).
Tried 2026-12-01 03:40 and undone (not pushed): position:sticky on the trays (.cka-cards, .obk-pool, .cka-tlpool, .cka-lbpool, .cko-poolw) just above the Check bar. It does nothing inside a Try it, because an ancestor (.ob-do) has overflow:hidden (sticky needs overflow visible or clip). A dictation tile pool is about 338 px tall on a phone, so a pinned tray would cover a third of the screen; a pinned tray works best for one row of cards.
Choices for the next pass (a design call; say which in the pull request):
 (a) on a phone, the work card (orange line + targets) before the reading panel, like Show me in #1027;
 (b) scroll the work's orange line to the top when a Try it screen opens (the panel is still above, one swipe up);
 (c) .ob-do overflow:clip on a phone so a sticky one-row tray can ride above the Check bar; long pools stay in flow;
 (d) fold the reading panel's "How to do it" box behind its button on a phone (as Show me does), which alone lifts the targets about 100 px.
Next: on a phone, make the card tray / tile pool of storymap, organizer, timeline, label, order, dictation and tiles sticky just above the Check bar (position: sticky; bottom: the foot's height), and scroll the work so its orange line is at the top when a screen opens; a test in the style of tests/lib/showmefirst.js that fails on today's player; issue #670 (Show me arrays wrap on a phone).
