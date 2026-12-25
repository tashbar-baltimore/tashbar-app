# Astro Mission (ADV-ASTRO): HANDOFF

Adventure #8 of Meir's 20 (docs/v2-all/GAMES-2-REBUILD.md), in his words: "Astro Mission: Flight/adventure: asteroid avoidance, satellite repair, planets; math and problem-solving."
Skill: g8-math/exp9 (MATH.ALG.L09.02), "I can use the power rules, and write big and small numbers with powers of 10."

## What a boy does
- The map is the number line in powers of 10: rings at 10^-6 km ... 10^12 km around Earth, each ring one power farther.
- **The Asteroid Belt** (power rules): a beacon reads, say, 10^6 x 10^3. His answer is the ring he warps to, and the ship flies there.
  A wrong answer flies him to that ring, where the label reads "10^12 km: nothing here". Kinds: times, divide, negative results, power of a power, a^0.
- **The Satellite Relay** (scientific notation): he sets the relay beam. Write 7.2 x 10^5 out, or write a big or small number in scientific notation.
  The beam is drawn to the length he typed.
- **The Planet Run** (working with them): multiply in scientific notation; "how many times as far" (a scanner beam spans the gap); fly through the gate of the farthest planet.
  Choosing is steering: flying the ship into a gate (or keys 1/2/3) picks it.
- Free flight between beacons (arrows / WASD / tap), rocks to dodge, crystals to collect. Autopilot after 2.5 s so a boy who only wants the maths is never stuck.

## Shared pattern (same as Deep Sea / Escape Lab)
- Watch me, then Together (unpaid; help shows only the first How-to step plus "Now you try"), then 5 beacons, then practice of missed kinds (B.again, unpaid).
- The same slip twice opens How to do it. The scanner hint (H) is earned after 3 first tries, at most 2, and shows the first step only; that beacon is unpaid.
- Pause on P / Esc and when the tab is hidden; Calm option; best and crystals kept in localStorage.
- Money only through STAGE.right / STAGE.wrong; the server sets every amount (src/V2Money.js id 'astro').
- Art from the library only: earth-and-moon-in-space, earth-from-space, astronaut-on-the-moon. Ship, rocks and rings are drawn in code.

## Proof
`node v2/tests/astro.js`: 9 ok, 0 fails.
- Bank: 19,200 beacons, every answer checked; gate answers spread 36/32/32.
- Idle, pause, warp jump, beam/scanner/gates, full robot run (23 flights, pay 46 = 13 x 2 + 20 streak bonus), hint, phone 390, no page errors.
Looked at 1366 and 390: belt card, wrong-jump label, relay beam, planet gates (phone).

## Open
1. A fresh cold play (REV-ADV-ASTRO) by a seat that did not build it.
2. COORD: exp9's game half today is The Sky Bridges level XP (v2/app/stage/plan.js); whether Astro also serves it is COORD's call.
3. Real Chromebook fps not measured (headless only).
