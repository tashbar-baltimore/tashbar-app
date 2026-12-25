# REV-G-MARKET-COUNTER: Market Street "The Counter" (G-MARKET-5)

- **Exact commit reviewed:** `d22404291` on `claude/quirky-fermi-pp5z0f` (builder session_01T4M7XogVSThs6dthWizYv6).
- **Reviewer:** session_01MRZDZHQx3q5grcXoHrQ65T. Fresh: built, fixed and reviewed none of Market Street. Lock `claude/claim-rev-g-market-counter`.
- **Verdict: NOT PASSED, 1 MUST (with a tested fix below), 4 SHOULD.** The pay counter itself is good and can stay as it is. Only the change errand does not yet practise the lesson's skill.

## What I ran
- `v2/tests/market.js` on `d22404291`: **FAILS 0, OKS 59** (1013 s). The same test with the fix below (whole runs, `MK_RUNONLY=1`, every pay and change errand played at the counter): **FAILS 0, OKS 49** (793 s). The first try at the fix gave 13 fails, all from the test's own wait for a "¢": a right change errand now reads "$1". The test now waits for either.
- I built 2.0 from the exact commit and played it cold in Chromium. Only 2.0 was used, with no stubs on the game:
  - c-coins (The fruit stall) at 1366x768 with real clicks, and coin buttons pressed with Tab focus and Enter.
  - m2-change (Change from a dollar) at 390x844 with real touch, and at 1366.
  - One deliberate wrong pay per run (too little), then "Got it", the retry, and later errands.
  - 0 page errors in every run.
- Every coin in the handful was on screen at both sizes, with no scrolling.

## Good (keep)
- **The move is the skill on pay errands.** He has a real handful: the fewest coins for the price, plus the biggest coin that fits, plus a nickel or a penny. So he has to choose which coins make the price. There is no endless supply any more.
  - One tap moves a coin onto the wooden counter. A tap on the counter gives it back (084), and the counter empties.
  - The shopkeeper sorts the coins biggest first and counts on with a number over each coin, the way g1-math/coins teaches. For example, a 16¢ banana counts 10, 15, 16.
- **The mismatch is shown, not just marked wrong (047).** "5¢: not enough" appears in red on the counter. The bar line says "You paid 5¢. That is not enough for 8¢.", followed by How to do it or Got it. The wagon jolts back one shop.
- **The judge is unchanged and is the only one that decides.** It checks that the sum equals the price, so any correct set of coins passes, not just the fewest-coins answer. I checked this academically: every dealt handful contains the fewest-coins set (the test checks 7,194 dealt errands), so every errand can be solved.
- The fruit picture and the price tag stand on the counter. The instruction ("Pay 8¢."), the tag and the coins are separate pieces on screen (085).
- The time the shopkeeper spends counting is not counted against his speed.

## MUST
1. **Change errands are counted from 0, biggest first, not up from the price.**
   - Errands: m2-change and the change errands on the final streets. Lesson g2-math/money2.
   - The skill is "count up from the price to $1". The bank's own `countUp` says so: pennies to a 5, a nickel to a 10, dimes to 50, then quarters to 100. The miss line also tells him "Count up from 55¢ to 100¢".
   - But the counter labels the coins 25, 50, 55 and shows "55¢" as the total. The move he watches is counting coins, not counting up. That breaks rule 9 ("the move in the game is the skill"), and it contradicts the hint on the same screen.
   - The tray note also says "Tap Eli's coins". But in this errand he is the one giving Eli his change.
   - **Fix (tested, about 7 lines in `game.js` `tally()` and the tray note, and 3 assertions in `v2/tests/market.js`):**
     - For `e.change`, sort the coins smallest first and start the running number at the price. A 45¢ price with q, q, n counts 50, 75, 100, which matches `countUp` exactly for every fewest-coins set.
     - The total reads "$1" when right, or "80¢: not enough".
     - The tray note reads "Count up from 45¢ to $1."
     - The test now expects counting from the price, smallest first, for change, and biggest first from 0 for pay.
   - I looked at it after the fix (1366, 390): 50, 75 → 100, "80¢: not enough" after a short pay, and the bar line agrees with the counter.

```diff
diff --git a/v2/app/games/market/game.js b/v2/app/games/market/game.js
index 3b14b51..511ff70 100644
--- a/v2/app/games/market/game.js
+++ b/v2/app/games/market/game.js
@@ -411,7 +411,7 @@
     var tag = e.change ? '<span class="mk-ptag big">It costs ' + e.price + '¢</span><span class="mk-ptag big">Eli gave $1</span>' : '<span class="mk-ptag">' + e.n + '¢</span>',
       goods = e.change ? '' : (PIC.fruit[e.what] || []).map(function (u) { return '<img class="mk-good" src="' + u + '" alt="' + esc(e.what) + '">'; }).join('');
     return '<div class="mk-counter"><div class="mk-goods" id="goods">' + goods + tag + '</div>' +
-      '<div class="mk-tray mk-ctop" id="tray" aria-label="The counter"><span class="mk-traynote">Tap Eli\'s coins to put them here.</span></div><div class="mk-sum" id="mksum" aria-live="polite"></div></div>' +
+      '<div class="mk-tray mk-ctop" id="tray" aria-label="The counter"><span class="mk-traynote">' + (e.change ? 'Count up from ' + e.price + '¢ to $1.' : 'Tap Eli\'s coins to put them here.') + '</span></div><div class="mk-sum" id="mksum" aria-live="polite"></div></div>' +
       '<div class="mk-purse" id="purse" aria-label="Eli\'s coins">' + e.purse.map(function (c, i) {
         return '<button class="mk-coin mk-pc c-' + c + '" data-c="' + c + '" data-i="' + i + '" aria-label="' + B.CN[c] + ', ' + B.CV[c] + ' cents"><img src="' + PIC.coin[c] + '" alt=""><span>' + B.CV[c] + '¢</span></button>'; }).join('') + '</div>' +
       '<button class="mk-gold" id="paybtn">Pay</button>';
@@ -427,18 +427,19 @@
     var e = cur.e, t = $('#tray'); if (!t) return;
     [].forEach.call(document.querySelectorAll('.mk-pc'), function (b) { b.classList.toggle('gone', cur.tray.indexOf(+b.dataset.i) >= 0); b.disabled = cur.tray.indexOf(+b.dataset.i) >= 0; });
     t.innerHTML = cur.tray.length ? cur.tray.map(function (i, k) { var c = e.purse[i]; return '<button class="mk-tc c-' + c + '" data-k="' + k + '" aria-label="Take back a ' + B.CN[c] + '"><img src="' + PIC.coin[c] + '" alt=""><em></em></button>'; }).join('')
-      : '<span class="mk-traynote">Tap Eli\'s coins to put them here.</span>';
+      : '<span class="mk-traynote">' + (e.change ? 'Count up from ' + e.price + '¢ to $1.' : 'Tap Eli\'s coins to put them here.') + '</span>';
     [].forEach.call(t.querySelectorAll('.mk-tc'), function (b) { b.onclick = function () { if (busy || cur.tallying) return; cur.tray.splice(+b.dataset.k, 1); trayDraw2(); }; });   /* catalog 084: a coin goes back with one tap */
     var s = $('#mksum'); if (s) { s.textContent = ''; s.className = 'mk-sum'; }
   }
   /* Pay: the shopkeeper counts on, biggest coin first (the way the lesson teaches), one number over each coin; then the judge decides */
   function tally(e, btn) {
     cur.tallying = true; var t0 = Date.now();
-    cur.tray.sort(function (a, b) { return B.CV[e.purse[b]] - B.CV[e.purse[a]]; }); trayDraw2();
-    var coins = cur.tray.map(function (i) { return e.purse[i]; }), els = document.querySelectorAll('#tray .mk-tc'), run = 0, k = 0, gap = still() ? 0 : Math.round(330 / (window.GKIT_SPEED || 1));
+    /* REV-G-MARKET-COUNTER: change is counted UP from the price, smallest coin first (g2-math/money2): 45, 50, 75, 100 */
+    var up = !!e.change; cur.tray.sort(function (a, b) { return up ? B.CV[e.purse[a]] - B.CV[e.purse[b]] : B.CV[e.purse[b]] - B.CV[e.purse[a]]; }); trayDraw2();
+    var coins = cur.tray.map(function (i) { return e.purse[i]; }), els = document.querySelectorAll('#tray .mk-tc'), run = up ? e.price : 0, k = 0, gap = still() ? 0 : Math.round(330 / (window.GKIT_SPEED || 1));
     var step = function () {
       if (k < coins.length) { run += B.CV[coins[k]]; var x = els[k]; if (x) { x.querySelector('em').textContent = run; x.classList.add('on'); } if (K && gap) K.sound('sfx-coin-1', 0.35); k++; return gap ? setTimeout(step, gap) : step(); }
-      var s = $('#mksum'), ok = run === e.n; if (s) { s.textContent = run + '¢' + (ok ? '' : run > e.n ? ': too much' : ': not enough'); s.className = 'mk-sum ' + (ok ? 'ok' : 'no'); }
+      var goal = up ? 100 : e.n, s = $('#mksum'), ok = run === goal; if (s) { s.textContent = (up && ok ? '$1' : run + '¢') + (ok ? '' : run > goal ? ': too much' : ': not enough'); s.className = 'mk-sum ' + (ok ? 'ok' : 'no'); }
       cur.tallying = false; if (cur.t0) cur.t0 += Date.now() - t0;   /* the count is the shopkeeper's time, not his */
       if (ok && !still()) { [].forEach.call(document.querySelectorAll('#goods .mk-good'), function (g) { g.classList.add('mk-bought'); }); if (K) K.sound('sfx-coin-stack-1', 0.5); }
       answer(coins, btn);
diff --git a/v2/tests/market.js b/v2/tests/market.js
index e397ee5..103d960 100644
--- a/v2/tests/market.js
+++ b/v2/tests/market.js
@@ -107,12 +107,12 @@ module.exports = async function (browser) {
       for (const c of cs) await pg.click('.mk-pc:not(.gone)[data-c="' + c + '"]');
       if (wrong) await pg.click('.mk-pc:not(.gone)');   /* one coin too many */
       await pg.click('#paybtn');
-      await pg.waitForFunction(() => /¢/.test((document.querySelector('#mksum') || {}).textContent || ''), null, { timeout: 8000 }).catch(() => {});
+      await pg.waitForFunction(() => /¢|\$1/.test((document.querySelector('#mksum') || {}).textContent || ''), null, { timeout: 8000 }).catch(() => {});
       const t = await pg.evaluate(() => ({ lab: [...document.querySelectorAll('#tray .mk-tc em')].map(x => +x.textContent), cv: [...document.querySelectorAll('#tray .mk-tc')].map(x => x.className.match(/c-(\w)/)[1]), sum: (document.querySelector('#mksum') || {}).textContent || '' }));
-      let run = 0; const want = t.cv.map(c => (run += B.CV[c]));
+      let run = e.change ? e.price : 0; const want = t.cv.map(c => (run += B.CV[c]));   /* change: counted up from the price */
       if (t.lab.join() !== want.join()) f('the count-on numbers ' + t.lab.join(',') + ' are not the running total ' + want.join(','));
-      if (t.cv.some((c, i) => i && B.CV[c] > B.CV[t.cv[i - 1]])) f('the shopkeeper did not count biggest coin first: ' + t.cv.join(''));
-      if (wrong ? !/too much/.test(t.sum) : t.sum !== e.n + '¢') f('the counter total says "' + t.sum + '"');
+      if (t.cv.some((c, i) => i && (e.change ? B.CV[c] < B.CV[t.cv[i - 1]] : B.CV[c] > B.CV[t.cv[i - 1]]))) f('the shopkeeper did not count in the taught order (' + (e.change ? 'smallest first, up from the price' : 'biggest first') + '): ' + t.cv.join(''));
+      if (wrong ? !/too much/.test(t.sum) : t.sum !== (e.change ? '$1' : e.n + '¢')) f('the counter total says "' + t.sum + '"');
       counterOk.push(e.n + '¢ ' + (wrong ? 'one too many: "' + t.sum + '"' : t.cv.join('') + ' counted ' + t.lab.join(',')));
       return; }
     else if (e.kind === 'pay') { const cs = B.fewest(e.n, (e.coinset || []).indexOf('q') >= 0); if (wrong) cs.push('p'); for (const c of cs) await pg.click('.mk-coin[data-c="' + c + '"]'); await pg.click('#paybtn'); }
```

## SHOULD
1. **Change errands: label the gold button "Give change", not "Pay".** He is not paying.
2. **The same change price can come twice in a row.** In one 390 run, 45¢ came back to back with a different handful. `change(true)` draws from 16 prices, so this happens about 1 time in 16. Do not deal the same price twice in a row.
3. **The handful has only two extra coins (catalog 038, "actual scarcity and tradeoffs").** For small prices the choice is close to "take the fewest coins". Next time, when the price allows, deal a handful where two different sets work (for example 2 dimes and 4 nickels for 20¢), so the choice is real.
4. **Count errands ("How much does Eli have?") still use the number pad.** The builder's own Next step 2 (slide the coins in the order you count, then type the total) would make them use the counter too.

## Catalog claims (001 002 029 038 044 047 084 085)
- Hold: 001 (coins are moved one by one), 002 (the fruit leaves for the wagon when the pay is right), 029/044 (coin and stack sounds, the fruit flies off, separate cues for right and miss), 047, 084, 085.
- 038 holds only thinly; see SHOULD 3.
- Simulated browser only. No Chromebook FPS was measured.

No merge, no deploy, no approval line.
