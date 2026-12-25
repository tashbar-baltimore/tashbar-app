# Market Empire — HANDOFF (seat ADV-MARKET-EMPIRE)

- **Seat:** session_01MRZDZKboirjkST1PMyDqfu (claimed 2026-12-25 UTC; lock `claude/claim-adv-market-empire`; work branch `claude/sweet-hopper-nqrac6`). Board row: `docs/v2-all/MONDAY.md` ADV-MARKET-EMPIRE.
- **What Meir asked (GAMES-2-REBUILD.md, adventure #17):** "Construction/business simulation: buying, selling, budgeting and change; expand from stand to marketplace." Matched to Level 7 percents, `g7-math/pct8` (MATH.ALG.L08.02: percent of, a sale, percent of change), today Sky Bridges.
- **State:** DESIGN ONLY (nothing built yet). Next step: build `bank.js` from the rules below, then the world and play, then `v2/tests/empire.js`, as Ancient Expedition (`v2/app/games/ancient/`) did.

## Design (decided)
- **The lesson's tool is the game's tool:** the price bar. The whole START price is 100%; he cuts it into 2, 4, 5 or 10 equal parts (each part shows its percent, never its dollars), shades or marks parts, and types the dollars. Percent of change: the new amount's bar lies under the start bar; he cuts the START bar (the lesson's head-on mistake: dividing by the new amount).
- **Where:** a top-down market town he walks (reuse the Ancient engine's walking, paths, camera, particles): (1) **The Stand** (a corner stand at the edge of the square, morning), (2) **The Shop** (a street of shops, noon, a rival shop across the road), (3) **The Marketplace** (the whole square at the evening rush, lanterns).
- **Moves (each a real use of percent, with world results):**
  1. **Price it (percent of / markup):** the supplier's wagon sells a crate at $W; his rule is "add p%". He carries the crate to his stall, the price bar opens: cut, shade p%, type the price; customers walk up and buy, coins fly to his till. A price too high (he added the wrong part) and customers walk past to the rival; too low and he loses money (both named).
  2. **Sale day (discount):** a "p% off" banner; mark the parts that come off; type the sale price; the crowd rushes in. Slip named: typed the part off instead of the price left.
  3. **The ledger (percent of change):** last week $O, this week $N in the shop's book; cut the START bar, type up or down %; the business grows (a new awning, a second stall, the shop sign) only when he reads his growth right. Slips: divided by the new amount; sign wrong.
  4. **Choose the deal (compare):** two suppliers: "$40, 25% off" and "$36, 10% off" — he walks to the cheaper one (a branching choice the percent decides).
- **Progression:** the business itself grows across the three places (stand → shop → marketplace); stars on first tries; kept: the shop sign, the awning colour, the second cart. Money in the game world is play money; real pay is STAGE.right / STAGE.wrong only (server sets amounts; games pay little).
- **Teaching:** Watch me (first), Together on each new kind, misses name the slip + How to do it, same slip twice → GKIT.sameTwice sendBack to the pct8 lesson, a missed item returns once unpaid with NEW numbers (City review lesson: never the same numbers).
- **Focus-training (docs/games/FOCUS-TRAINING.md):** plan a pace that adjusts every few answers (customers arrive faster after 3 first-try rights, slower after a miss), which Ancient still lacks.
