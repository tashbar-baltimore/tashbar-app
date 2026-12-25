# LOOK-21-A, reviewer session_01F5TiTzfjSzVZdqsPzEGgCU (built none of these lessons)

Robot `v2/tests/g2-math-pv.js` (1366 all right + 390 with misses) on a local v2 build of claude/v2-all b2d2026c1 (files unchanged to 99a96fea2): ws4, g6 ws9, g6 ws15, r7-3, est9, sys9: 0 fails, 12 ok. Swiftshader browser, not a Chromebook.

| lesson | result |
|---|---|
| reading/r7-3 | PASSED, look recorded (feel 4, words 4, teach 4, game 4, teaching pass). Check above the fold now (FIX-SORT-FOLD). SHOULD: after a right answer Next can sit just below the 1366 fold (stage pv.js, PV.fb scrolls the feedback only; owner: stage); bracket cards mix capitals ("With a sigh" next to "here it is"). |
| g5-words/ws4 | NOT PASSED. MUST: the trail signs show the very words the spelling test asks (ON_SIGN; checkSet draws from the same list): in 312 of 400 test sets a word he must spell is on a sign. Fix in LOOK21A-FIX.patch (draw() returns '' while PV.inCheck), committed 4f611a1e8 on claude/happy-brahmagupta-6a5v1e; robot ws4 1366+390 0 fails, signs blank during the test. Owner: CORE29 ws builder / COORD to take in. Needs a new look by someone else. |
| g6-words/ws9, ws15 | NOT PASSED. MUST: at 1366 the 4-pile sorts (practice "Sort by the first part", check "Sort them") push Check below 768 (pages 903-1019 tall); he must scroll to answer (same as the r7-3 ruling). Fix: ws-unit.js passes sortSide, ws9/ws15 set sortSide: true (same commit 4f611a1e8). After: every check screen 768 tall, Check and Next on screen; robot 0 fails. SHOULD: once filled, the 4th pile hangs a little below the fold (Check still visible). Content of both read right (ws15 drop/keep e, ws9 anti/inter/super/semi). Needs a new look by someone else. |
| g8-math/est9, sys9 | Robot 0 fails; not passed: wait on art (M8-SYS9 OPEN; est9 bare floor, feel 3 last look). |
