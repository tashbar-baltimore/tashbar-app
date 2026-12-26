# REV-SKY-DEPTH-2 (session_012D4Av6HF3r7TXAumKnNgpV): probes and runs

Exact: be4e8684b (Sky, G-HOVER). The net and pass code is unchanged at c1661a128, and NET-PARTS.patch applies there.
Served locally: v2/app at root; /pics, /sounds and /models from art/ (the airstrip and island-sea models from the commit itself).

- allcuts.js `<base>`: every cut, every level, against the game's own window.__netRule. Result: EVERY cut right at T2, T3 and T4.
- relief-play-cards.js / valley-play-cards.js: the builder's drivers plus a log of every card line (CARDS ...).
- run-r1366 / run-r390: Relief at be4e8684b (1366 keys L2, 390 touch L3, WRONGNET=1).
- run-r1366p / run-r390p: the same with NET-PARTS.patch applied (3 stars, 0 errors).
  - In run-r1366 and run-r390 the 2 console 404s were my server missing two models; fixed before the later runs.
- run-v1366 / run-v390: Valley (1366 keys L3 WRONGPASS=1,3; 390 touch L2 WRONGPASS=2).
- keys.js: key names under the pad buttons, phone vs laptop.
- NET-PARTS.patch: 2 lines in relief.html. The part labels show "5 × 9" without "= 45", and the total card reads "5 rows of 9 and 2 rows of 9. How many crates in all?".
