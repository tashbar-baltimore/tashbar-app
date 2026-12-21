# 2.0 on a school Chromebook: speed baseline (seat PERF)

Measured 2026-12-21 01:48 UTC with `node v2/perf/chromebook.js` (data: `perf/latest.json`). Handoff: `pieces/PERF-HANDOFF.md`.

**How:** desktop Chromium, CPU slowed 4x, network 1.6 Mbps down with 150 ms round trips (the usual "slow phone" profile; a cheap
Chromebook sharing busy school Wi-Fi is about this), window 1366x768, files sent the way the live host sends them (text gzipped,
scripts re-checked every visit, pictures kept an hour). **First visit** = empty cache. **Next day** = everything cached but
re-checked with the host.

**Not measured, open gap:** this container has no graphics card, so 3D pages (marked 3D) draw in software at 2-5 frames a
second even with the CPU not slowed. Their frame rate, their "first button" time and their frozen time are worst cases here, not
Chromebook facts. **A real Chromebook run is needed** (PERF-HANDOFF, next step 2). The download numbers (KB) are real on any device.

## Results
| Page | First visit: first button | KB by then | KB in all | all arrived | screen jump | Next day: first button | Next day KB | frozen ms |
|---|---|---|---|---|---|---|---|---|
| index (3D) | 10.6 s | 1153 | 6055 | 34.3 s | 0 | 11.0 s | 11 | (23398) |
| g2-math/pv1 | 1.1 s | 108 | 358 | 2.4 s | 0.01 | 0.6 s | 2 | 0 |
| g2-math/add1 | 0.9 s | 85 | 354 | 2.4 s | 0.01 | 0.5 s | 2 | 0 |
| g4-math/fact12 | 1.1 s | 107 | 372 | 2.5 s | 0.013 | 0.6 s | 2 | 0 |
| g6-math/vol7 | 1.1 s | 110 | 357 | 2.4 s | 0.014 | 0.6 s | 2 | 0 |
| reading/r3-1 | 1.0 s | 90 | 321 | 2.2 s | 0.009 | 0.5 s | 2 | 0 |
| g2-words/ws1 | 1.1 s | 116 | 311 | 2.1 s | 0.008 | 0.6 s | 2 | 0 |
| g6-words/ws5 | 1.0 s | 97 | 436 | 2.8 s | 0.015 | 0.5 s | 2 | 0 |
| grammar/g3-1 | 1.0 s | 90 | 296 | 2.1 s | 0.054 | 0.5 s | 2 | 0 |
| games/snowline/index (3D) | 9.8 s | 1486 | 3088 | 17.4 s | 0.001 | 2.8 s | 8 | (8277) |
| games/cedar-peak/index (3D) | 9.2 s | 1366 | 2988 | 16.8 s | 0.002 | 2.9 s | 8 | (8266) |
| games/sky-bridges/index (3D) | 4.5 s | 577 | 2956 | 16.5 s | 0.01 | 5.1 s | 8 | (12483) |
| games/yard/index (3D) | 11.7 s | 1647 | 4299 | 23.5 s | 0.001 | 3.4 s | 10 | (12851) |
| games/focus-cart/index (3D) | 1.1 s | 97 | 830 | 4.9 s | 0.011 | 0.7 s | 4 | (175) |
| games/case/index (3D) | 15.4 s | 2344 | 3873 | 21.4 s | 0.001 | 5.1 s | 11 | (9345) |
| games/word-tower/index | 0.7 s | 45 | 228 | 1.6 s | 0.004 | 0.6 s | 2 | 0 |
| games/market/index | 0.7 s | 54 | 233 | 1.6 s | 0.003 | 0.6 s | 2 | 0 |
| games/bakery/index | 0.7 s | 45 | 272 | 1.8 s | 0.008 | 0.6 s | 2 | 0 |

Screen jump: under 0.1 is good (all pages pass). Frozen ms in brackets = 3D, software drawing, not a real number.

## What a student sees
- **Every lesson** (math, reading, word study, grammar) and the 2D games (Word Tower, Market, Bakery): the first button in
  about 1 second on a first visit, about half a second the next day, with about 2 KB downloaded. The opening picture is painted
  by about 2.5 s on a first visit. No freezes, no jumps. **Nothing to fix.**
- **The home page (Royal Road)**: for about 3.5 s the student sees a blue sky and "Type your code" with no keys (the coins come
  with the painting). It downloads 1.2 MB before the keypad and 6 MB in all on a first visit, staged on purpose (palace after the
  first screen, rooms once they type). The next day it re-downloads 11 KB.
- **The 3D games** (Snowline, Cedar Peak, Sky Bridges, Builders' Yard, Case Files): 0.6-2.3 MB before Start on a first visit,
  3-4.3 MB in all; about 8-11 KB the next day. The Case Files waits for the most before its first button (2.3 MB).

## Worst first (confirmed items only)
1. **First visit of the 3D games and the home page on a slow network** (download-bound, real on any device): the Case Files
   2.3 MB before its first button, the Yard 1.6 MB, Snowline 1.5 MB, Cedar Peak 1.4 MB; the home page 1.2 MB before the keypad.
   Happens once per Chromebook (or after the cache is cleared), but when a whole class starts at once on one connection, 25
   Chromebooks x 3-6 MB is 75-150 MB at the same moment. Possible fixes that keep the art: show the Start button before the far
   scenery has arrived (the game seats own these files), and show the coin keys over a plain sky while the painting loads (the
   Royal Road seat owns those files). Each needs its owner, and is worth doing only after the real Chromebook run shows how long the
   wait feels with a graphics chip.
2. **3D smoothness: unknown here.** Needs the real Chromebook run.
3. Small: the build copies 14 builder notes files (`HANDOFF.md`, `README.md`, 212 KB) into the site. Never downloaded by a page,
   so no cost to students.

## Checked and ruled out
- **Textures fetched 2-6 times by the 3D games**: seen only when the browser cache is switched off. With a normal cache (the live
  host's headers) each file is fetched once: 0 repeats on Case Files, Snowline, Cedar Peak, Yard, Downhill Run.
- **Late pictures moving buttons**: fixed already (AUDIT, `v2/tests/image-shift.js`); every page here jumps less than 0.06.
