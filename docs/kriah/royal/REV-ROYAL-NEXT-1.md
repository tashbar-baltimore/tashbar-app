# REV-ROYAL-NEXT round 1: Royal Next `a75800952` (COORD), compared with candidate 8 `fcde61d2f`

Reviewer: session_01RanvkmNQFv2F4bBDimMPvS. Independent: built nothing in Kriyah. 2026-12-25, 21:30-22:00 UTC.
How: a fresh worktree of exact `a75800952`, and the same person-driver and the same moments as the BEFORE ([REV-ROYAL-NEXT-C8-COLD.md](REV-ROYAL-NEXT-C8-COLD.md)): 1366x768 with mouse and keys, 390x844 with touch. The readers:
- a new pre-reader with a grown-up: a wrong tap in placement, a miss on his first read alone, then a second miss on the same letter;
- an older struggling reader: knows the letters, misses segol and tzere;
- a reload in the middle of a lesson;
- the parent's questions in For grown-ups.
Made-up name. Voice captured, never played; no mic. Emulated headless Chromium only. 0 page errors in every run. Pictures are in my scratchpad only.

## Verdict: NOT PASSED (2 MUST, 5 SHOULD). Most of the brief is now met; the two MUSTs are small fixes.

### MUST
1. **"Good." after a miss in placement (regression).** After every placement answer the guide says "Good. The next sign.", after a wrong tap and after each Not yet too. The struggling reader hears "Good." after all three of his misses. Candidate 8 had fixed this (`5d20ec91a`, "no 'Good' after a Not yet in placement"). Fix: say only "The next sign." after a miss, or after every answer.
2. **The parent still cannot save his answers.** For grown-ups, then press and hold, then "Parent or guardian: answer now", then "His parent or guardian". On that form, "Save and go on" is under the bottom strip at both sizes:
   - at 390 it runs 787-851 on an 844-high screen, fully covered, and nothing scrolls;
   - at 1366 it runs 659-724, and the point under its middle is `.rj-strip`;
   - "ask later" is under the strip too. It is off the boy's path now, but for the parent it is a dead end.
   - Fix: hide the strip on the consent view, or pad the card by the strip's height and let it scroll.

### SHOULD
1. **The map on CONTINUE:** the road dots look the same as on a fresh start, so he cannot see where he is. COORD lists this as next.
2. **The guide's bubble is clipped by its new replay button** ("Good. The next sig", "The gate is open! Come i") at 1366 and 390.
3. **The first spoken lines conflict:** "Read this sign to the grown-up." is followed at once by "Listen to the grown-up. Tap the sign."
4. **The reading-room opener is still long** for a pre-reader: "This is your reading room. Today: two new letters. Learn them, then read them by yourself. Then your lamp lights up."
5. **Not yet on a "together" step still moves on** with no second try (Alef: Not yet, then the next screen is Beis together).

## Points 1-8, before (candidate 8) and after (Royal Next)
| # | Point | Before `fcde61d2f` | After `a75800952` | Verdict |
|---|---|---|---|---|
| 1 | Starts at once, no reading | 4 grown-up screens (name, who, consent, mic) before any reading | one name screen, then he reads; big glowing START | met |
| 2 | Grown-up knows what to do; fixed strip; one goal; resume | strip fixed; goal unclear in placement; resume to the exact step | strip fixed (R/N); "Read the signs to open the gate" with a key and dots; resume to the exact step with "Welcome back!" | met, but MUST-2 (parent form) and SHOULD-1 (map) |
| 3 | Placement a short adventure | a text test, then a text card | a road to a shut gate with a key and dots; the gate swings open and the windows light ("The gate is open! Come in."); pre-reader 2 cards, struggling reader 14, lands at Chirik with a grown-up note | met, but MUST-1 |
| 4 | Teach, try, retry; two misses go back | the miss showed the same teaching again | the miss shows another way (the letter card beside its big memory picture, "Look at the picture. Then say it together."); a second miss in a row goes back to the teaching ("Let us learn it again."), then one more fresh read | met (SHOULD-5) |
| 5 | Real reading grows the world | small wall lamp, "0 of 7" | the gate opens on placement, a goal chip bursts and a lamp rises on each read he does alone, the wall lamp lights at the gate; flying and tapping grow nothing | met (modest in the room) |
| 6 | Smooth movement, one story, real art | same art, long lines | same library art; the story is clearer (gate, then fortress, then palace); the room opener is still long (SHOULD-4) | met |
| 7 | Visible skill journey and rewards | lamps 0 of 7, the grown-up's map | lamps, goal chips that burst; the road map does not show where he is (SHOULD-1) | partly |
| 8 | Sound: replay, grown-up fallback | a small speaker in the corner | a replay button on every guide line; teaching detail in the grown-up strip; short child lines | met (SHOULD-2) |

## Re-review
After a fix of both MUSTs, a quick re-review of the exact new SHA (placement lines, and the parent form at 390 and 1366) is enough. I can take it, or any fresh reviewer who is not COORD, A or B.
