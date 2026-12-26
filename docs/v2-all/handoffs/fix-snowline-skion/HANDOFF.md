# FIX-SNOWLINE-SKION (Snowline owner session_01GJ5WbBinfdatYX1gBAU2uy, 2026-12-26)

Run 14 (`51874035606`, candidate `61fc5dd38`) shard 12: `snowline.js` 1366 "page.click: Timeout 30000ms exceeded ... locator('#skion') ... attempting click action".

**Cause:** the miss card moves on by itself 3.5 s after it shows (`games/snowline/game.js` line 431, `setTimeout(on, 3500)`, J4 review 3); `next()` hides the card but `#skion` stays in the page. The test waits for `#skion`, reads `#why`, then clicks; on a slow runner that click lands after 3.5 s, the button is hidden, and Playwright waits 30 s for it to be visible. Test timing, not the game.

**Fix (test only, one line, `v2/tests/snowline.js`):** click Ski on with a 5 s timeout; if it is no longer visible the card already moved on by itself (as designed) and the run goes on; if it is still visible after 5 s, the error is thrown as before. `SNOW-SKION.patch` applies to the newest candidate `25c62f989` and to `claude/v2-all`.

**Proof (on `61fc5dd38`):** 3 normal runs in parallel: no natural repro (EXIT 0 x3). Forced late click (4 s wait before the click): old test fails with the exact CI line ("page.click: Timeout 30000ms exceeded"); fixed test 40 ok, EXIT 0. Fixed test normal: 40 ok, EXIT 0. No check removed or loosened (the miss, the card text and the next gate's How to do it are all still checked). No deploy.

## SNOW-SKION-2 (for the DOT note on REV-FIX-SNOWLINE-SKION: "automatic advance masks a dead button ... verify immediate actual Ski on tap")
`SNOW-SKION-2.patch` replaces `SNOW-SKION.patch` (applies to candidate `25c62f989` and v2-all; K1-SNOW.patch still applies after it).
- game.js (2 lines): the miss card notes when it showed (`R.missAt`) and how it left (`R.skiOn` = 'tap' or 'auto'); behaviour unchanged.
- snowline.js: a capture listener notes when the click on Ski on lands. If the click landed under 3.3 s after the card showed and the card did not leave by 'tap', it FAILS ("a tap on Ski on did not move on"); taps that worked are counted in an ok line.
- Proof on `25c62f989`: normal run EXIT 0, "a tap on Ski on moved on 2 time(s)"; click forced 4 s late EXIT 0 (the card left by its timer, no false failure); **dead button** (onclick does nothing) EXIT 1, "a tap on Ski on did not move on (the card left by auto)" x2.
