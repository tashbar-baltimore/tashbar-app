# One boy's real week, on the real screens (seat WEEK, 2026-12-18)

`node kriah-site/tests/play-week.js` plays three made-up boys for 7 days each at phone size (390), with each boy's saved progress
carried from day to day and the clock set to each day. Day 4 he does not come. Every day: through his gate, the courtyard, the
gold door (warm-up + lesson, a repair, or a land gate) to the end, then the grown-up's "In the course" card, read in the evening.
`node kriah-site/tests/play-chromebook.js` runs the courtyard, a door and a lesson on a 4x slower CPU at 1366x768 (PROFILE=1 lists files and long tasks).

## The three weeks (all checks pass at 390 and at 1366x768, 0 page errors)

| Boy | Week |
|---|---|
| Moshe, "He is just starting" | Day 1 Alef, Beis and Kometz; then Veis, Gimmel, the closed beat (day 4 missed), Daled, Hei. One slip on day 2 ("Alef was tricky" the next day); crown jewels as skills turn solid (right 3 times, on 2 days); a treasure chest on day 6. Ends at Meet Vov. |
| Dovid, reads only Kometz | The checkup (43 cards) places him at Meet Pasach. Pasach, quiet letters, Chirik, the helper Yud, then on day 6 the Tower door gate ("The Nekudos Tower is yours!"), day 7 Segol. |
| Yosef, mixes Beis and Veis | The checkup places him at Meet Ayin; day 1 Ayin 5 of 6 (not passed: "Tomorrow we practice this again"); day 2 "Fix it: Beis" (the gold door and the card name it), 1 of 4; day 3 "Fix it: Beis" 4 of 4, straight back to Ayin; day 5 Ayin passed; Pei, Fei. (Played also as a boy who never improves: after 2 failed repairs the card says "worth checking".) |

## Found and fixed (each with a check in play-week.js)

- **W1** A "just starting" boy's grown-up page offered only "Start the checkup, about 10 minutes", every day; no map or card. Now, once he has passed a lesson, it is his day and his map.
- **W2** SOLID was lost the same day: the lesson said "You know Beis for good now!" and the card said "0 solid", because one lesson's 10 reads filled the record and pushed the earlier day out. Now a day's extra right reads are counted on its last entry; solid = his run since the last slip, 3+ right on 2+ days; a solid skill comes back once a week in the warm-up (2 places kept), so a skill he forgets is still found (sim sweep: 62 of 62).
- **W5** Read in the evening, the card said "Today: a warm-up, then <tomorrow's lesson>". Now "Done today: Meet Pasach. Next time: a warm-up, then ..." (or "He read today." on a day he did not pass).
- **W6** Yosef, who mixes Beis and Veis, was sent to "Fix it: Kometz" (twice, 0 of 4), and his parent would have been told Kometz was the trouble. A right "point to" tap cleared Veis from the blame. Now pointing (he knows it by sight) is kept apart from reading.
- **W9** On a repair day the gold door said "Meet Ayin" and opened "Fix it: Beis". Now it names the repair.

## For other seats

- **FIXED (fed6cd2; REVIEW: a won-back skill still celebrates), W7:** a placed boy gets "27 new crown jewels!" on day 2 (his checkup reads plus his first warm-up turn many skills solid at once). A jewel should feel earned; maybe one line "27 letters you know for good" instead of 27 jewels.
- **FIXED (fed6cd2), W8:** the checkup intro still says "He looks at the sky at the top" and "every 8, he stands up"; a boy who reads everything is asked about 100 cards.
- **FOR ROOMS-WORLD / ROOMS-STAGE, W10 (4x slower CPU, software 3D):** the courtyard from a fresh load takes 11 s (123 files, 9.3 MB; one 1-second task at 1.6 s, then 100-200 ms frames through the gate's animations); the gold door to the first lesson card takes 4.2 s (the room is up at 3.2 s), over the 3-second bar. The lesson itself is smooth (median 60 frames a second, 1 frame over 100 ms in 12 cards). A real Chromebook has a graphics chip, so its frames will be faster; the loading and the scripted waits will not. session_018i8rBu (WEEK, 05:57) measured the door: about 2 s of it is the walk through the door and 1 s the wait before Start; the room pictures now preload in the courtyard.
- **FOR LESSON-POLISH, W11 (390, Dovid day 6, the Tower door gate passed):** the end card says "Every light in your room is on!" while only 2 lights show (the land has 4), and the 3 progress diamonds are still empty at the end of a 6-of-6 gate.
