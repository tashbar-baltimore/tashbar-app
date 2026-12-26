# K1-BAKERY HANDOFF (session_016N866reQwYaBYvAnTjJq5X)

Job (board row): K1-AUDITION 3c (`docs/v2-all/k1-audition/BAKERY.md`): the pre-reader layer for Bakery B1 (g1-math/half). Keep the game and its math. No deploy.
Lock: `claude/claim-k1-bakery`. Code: branch `claude/loving-fermat-s5fl8q`, patch `KB-PRELAYER.patch` here (applies to `claude/v2-all`; the Bakery files are the same on v2-all 0a0f7b7).

## Done (files: `v2/app/games/bakery/game.js`, `bakery.css`, `v2/tests/bakery.js`)
1. **Watch me** before his first cut and his first box on this device (`localStorage bk-watch`): Tzvi's bubble says "Watch me!", a hand draws the cut(s) on his pie
   (halves: one down the middle; quarters: down, then across), the pieces come apart, "2 pieces, the same size"; for a box the hand taps each piece, it lifts with
   a big 1, 2, 3 on it, then taps Send. Muted, the hand still shows it all. Then the pie resets, "Now you!" and the order is said again.
   That order is a **guided copy**: `S.paid` is set so nothing is sent to the server, no first try, no coin; it is left out of the stars
   (`own = 9 - guided`; 3 stars = all own orders first try, 2 = own - 2). A Watch me order is never the golden rush order.
2. **Reteach that moves** (cut, box, and B1's bigger piece; other levels' kinds keep their list). Bigger piece: two pies side by side, the hand lifts one piece of each, the smaller goes back, the bigger stays up in green: 'The half is bigger. Fewer pieces, bigger pieces.' "Watch again" card with a pie; "Listen to the order. <order>", then the same hand
   moves (cut drawn / pieces lifted and counted). **Got it waits** until the showing ends (the audition's limit: the button used to cut the voice).
3. **Idle**: about 10 s of quiet after the order was said (no tap, no key, no voice, no pop-up open), the order is said once more and the 🔊 pulses. Once per order. No credit, nothing given.
4. **End card** short: title, stars, money line, "6 of 9 right the first time.", "New record!" only when there is one. Said aloud: "All the orders went out! 6 of 9 right the first time."
   (Oven line, "Your best", "Ticket Rush is open" lines gone; the Ticket Rush button stays.)

## Checks run (lane checkout)
- `BK_LV=B1 v2/tests/bakery.js` FAILS 0 (test updated: waits while `.bk-watch`; first tries = 9 - misses - guided right).
- Whole `v2/tests/bakery.js`: see the line at the bottom.
- `probe.js` here (real mouse at 1366, real touch at 390, voice recorded): FAILS 0. Both Watch me seen (cut 4-6 s, box 5-8 s), reteach cut/box/big each moves (hand seen), guided 2, first-try 6 = paid 6,
  idle 13 s = said once + pulse, not again in 9 more s; reteach box moves, Got it waits; end card 21-23 words, said; second morning on the device: no Watch me.
- Looked at: Watch me cut and box at 1366 and 390, reteach card, end card at 390.

## Not done / open
- NIT (plain praise "That's real skill!", "That took real thinking!") lives in the shared `v2/app/stage/stage.js` cheer lists, used by every lesson and game: not changed here (owner of the stage).
- The owner's unmerged depth branch `claude/vigilant-galileo-rpwtiy` (+522 lines in Bakery) will overlap `next()`, `right()`, `end()`: merge by hand if both land.
- Sound not heard by ear; Chromebook speed not measured. Other levels (B2+) also get the Watch me on their first cut/box if B1 was never played on the device (same code; thirds draw 3 cuts from the middle).

## Proof 2 (after REV-K1-BAKERY NOT PASSED by two fresh reviewers, MUST-1 + SHOULDs)
- **MUST-1 no cut teaching lines:** every step of a Watch me / Watch again waits for the voice to finish (`quiet()` after each step; `speechSynthesis.pending` counted too) before the next one.
- **SHOULD own orders:** the end card says and shows 'N of <own> right the first time' (own = 9 minus guided copies), the same count the stars use.
- **SHOULD end line:** said only after the payoff's 'Good Shabbos!' has finished.
- **SHOULD-3 per boy:** Watch me is once per sitting (sessionStorage), not once per device, so each boy's session on a shared cart gets it.
- probe.js now has a stand-in voice that logs every cut line: 1366 + 390 FAILS 0, no Watch me / reteach / end line cut (the other cuts logged are the opening line cut by the first order, a NIT from before this job, and miss lines the probe's quick taps cut); `BK_LV=B1 bakery.js` FAILS 0.
- SHOULD-2 (G-BAKE depth branch overlap): whoever merges second keeps the own-orders star rule (G-BAKE owner and COORD); not code here.

## Next step
Fresh review seat `REV-K1-BAKERY` (not the builder): play `?skill=MATH.GEO.L02.02&from=lesson` muted at 1366 and 390 on a clean device; check the four SHOULDs above and that a guided order is never paid.
