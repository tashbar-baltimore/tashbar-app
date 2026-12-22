# Kriyah Kingdom: SHIP proof (Monday Dec 28 standard)

Played 2026-12-22 by SHIP (session_01Ranvkm6S5) on GATE's newest build (adoring-thompson f7d4fc197, which holds kriyah-system) plus the SHIP fix d17b6d86a, on branch `claude/vibrant-archimedes-mq6fbd`.
Run it: `OUT=<folder> node kriah-site/tests/play-proof.js` (made-up learners only; about 4 minutes).

## What a grown-up and boy do, measured (both sizes pass)

| Step | 1366x768 | 390x844 |
|---|---|---|
| New learner, sign-up to "Where does Avi start?" | 3.4 s | 2.8 s |
| Checkup quest (reads to Mem, then misses) | 19 cards, then "He starts at Meet Nun" (lesson 10 of 103) | same |
| Right / Not yet on the checkup | fixed, 0 px movement | fixed, 0 px |
| His lesson (Meet Nun), one deliberate Not yet | 29 reads, 44 taps, 3 stars, passes to lesson 11 | same |
| Right / Not yet in the lesson (read cards and check cards) | fixed, 0 px | fixed, 0 px |
| Returning (reload): back in his courtyard | 2 taps, 2.4 s; saved lesson 11 and all 20 skills | 2 taps, 2.3 s |
| Gold door after the lesson | "Next time: Meet Samech" | same |
| Skill map (grown-ups) | expected solid, 1 gap, minutes today and this week, "Next: A warm-up, then Meet Samech" | same |
| New learner just starting | courtyard in 5 s, gold door "Meet Alef and Beis", lesson 1 with one Not yet: 16 reads, 28 taps, 3 stars, on to lesson 2 | same |
| Page errors | none | none |

## Fixed by SHIP today (d17b6d86a)
- The look-alike buttons ("Said ...") on the checkup pushed Right and Not yet up to 185 px from card to card. Right and Not yet now sit in fixed middle columns; the look-alikes go after them.
- In a lesson the whole front layer followed the mouse (up to 10 px), so Right slid under the grown-up's finger. The front now holds still in a lesson.

## Exact remaining fixes (owner in brackets)
1. **Same spot on both screens** (GATE): on a phone, Right is at x 124 on the checkup and x 182 in a lesson (the checkup keeps the key's corner free on the left). Make both the same.
2. **Pre-existing test failures on GATE's build** (GATE, before the one PR): play-firstminute "the Kometz has landed under the Alef" (both sizes); play-course: Library shelf after lesson 1, the end-of-land GLORY room and the golden door at 390. The same failures occur without the SHIP fix. GATE's HANDOFF also lists play-system, play-start, play-heart, gardentrace, play-local.
3. **Real Chromebook timing** (a person): the run above is a fast desktop; the Chromebook check (`play-chromebook.js`, throttled) and one real Chromebook are still needed.
4. **Hebrew recordings** (RECORDINGS): wait until wording is stable (HOS-1222-3).
5. **Pre-live link**: rebuilds on each push to `claude/kriyah-system`; GATE merges adoring-thompson and this branch there. No production rollout without the HoS's final clearance.
