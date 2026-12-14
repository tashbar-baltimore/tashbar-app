# G-E1G The Sky Bridges (rebuild 3.1): gate 2 review brief

You did not build this game. Play it as a boy from the pictures and the video, read the code where you need to, and score it.

Read first (only these): docs/games/PROMPTS.md Part 2d (rules D1-D10) and GATE 2 / GATE 5; docs/games/TASTE.md; docs/games/designs/G-E1G-v31.md; docs/games/designs/G-E1G-art-orders.md.
The game: src/GameSkyUI.html (world code is the part after the "world" header). The core it plugs into: src/GameCoreUI.html.
Pictures and video: PICS_DIR (cb-* = Chromebook 1366x768, ph-* = phone 390x844; *-grey = greyscale/blur copy for D7; 6finale = Great Gap finale; 8monkey = after 5 minutes of random tapping; *.webm = video of a Chromebook run). The test browser draws 3D in software at ~10 fps, so motion in the video is slower and jerkier than on a real Chromebook; judge timing from the code (the swing, holds and freezes are in tick(), impact(), answered()).
Stand-ins: art and sounds on the orders page are not here yet; judge whether the stand-ins are good enough to show and whether the finished art would close the gap.

Score with both gate-5 briefs, then the 3.1 additions:
1. THE ART DIRECTOR: "You are the art director of the best game studio in the world. Find every flaw: jagged or flickering edges, blur, clipping, popping, seams, cut-off text, filler with no meaning, anything tacky, cheap or babyish, anything that does not match the approved pictures. Score the look 1-5, where 5 is breathtaking and flawless."
2. THE PLAYER AND TEACHER (only what a 30-second sample can show): the skill IS the mechanic (D1 broccoli test); feel (D2/D3: tap to motion, landing weight, miss feedback); excitement; a struggling Grade 2 can play within 20 seconds without reading; every answer correct (any wrong answer = 1); readability at a glance (D7, use the grey pictures).
3. Fun and feel (3.1): "Would a 10-year-old choose this over free time?" Name the first moment he would stop, and what looks cheaper than the best game he plays at home. "Good for an educational game" is a fail.

Give a 5 only if you cannot name one flaw; otherwise give 4 and name the flaw. For every score under 5 say exactly what to change (file, function, what). Reply with a score table and a numbered fix list, most important first. Do not edit any file.

## Round 2 (2026-12-14)
Round 1 failed (look 2, flat 1, feel 2, excitement 2, fun 2; correctness 5); the fixes are listed in HANDOFF.md ("Gate-2 review round 1"). You are a NEW reviewer: judge what is there now, not the old list.
Out of scope for gate 2 (they are gate 3, already planned in HANDOFF.md NEXT 2): the lesson handoff, first-round teaching, server level order and rung tags. Core screens shared by every game (the question card, the miss card's strike, the end card's star line) are noted as OPEN; mention them only if a boy would be hurt.
