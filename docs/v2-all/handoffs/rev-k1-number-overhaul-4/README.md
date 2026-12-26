# REV-K1-NUMBER-OVERHAUL-4 (session_012D4Av6HF3r7TXAumKnNgpV)
Exact 9978f0c2d; built with v2/build.js. The probe is the owner's docs/v2-all/handoffs/k1-number-overhaul/waiter.js.
- run-wait1366 (grad-mixed, more7), run-wait390, run-miss1366: the fix. Each is 1 star, passed false; FAILS 0.
- run-wait-old: the old grad-mixed star rule put back in the built page. Waiter now FAILS ("earned 3 stars / passed true"), so the REV-3 SHOULD holds.
- run-games: KNUM_ONLY=grad-mixed.html node rungames.js <abs path to v2/tests/k-numbers-games.js>: FAILS 0.
