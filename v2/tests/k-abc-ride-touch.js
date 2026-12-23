/* 2.0 TEST (v2/tests/, run by tests/run.js): K ABC "ride" hunt (v2/app/k-abc/units/hunts.js, u5 b-hunt "The Picture Run"), TOUCH input.
   Regression for review rev-cart-kabc-input-1 (docs/v2-gallery/reviews/, MUST): on a touch screen the start of a swipe chose a card,
   because the lane pads and the cards act when the finger goes down (or lifts after a long slide), before the swipe is read.
   A 5-year-old who swipes to steer, as he is told, was marked wrong.
   Real touch events (Chrome DevTools Input.dispatchTouchEvent; synthetic, emulated in Chromium, not a real screen), at phone size (390x844)
   and a touch Chromebook (1366x768). Every check starts on a fresh page, in round 1, while the three cards wait:
     1. a swipe that STARTS ON A WRONG CARD steers at most; it never chooses a card;
     2. a swipe that STARTS OVER A WRONG LANE (the ground below the wrong card, 6 starting points down the lane) steers at most; never chooses;
     3. a touch on a wrong card that is CANCELLED (touchcancel) chooses nothing;
     4. control: a swipe that starts in the sky (on no card or lane) chooses nothing;
     5. an intentional TAP on the right card still chooses it (first try);
     6. an intentional TAP on the right lane still chooses it (first try): taps go down the lane until one lands on its pad; a tap that
        lands on no pad does nothing, so this also shows that the points used in check 2 reach a lane pad.
   "Chooses" = the game's step, misses or first-try count changes, or Mendy says a card line, within 1.6 s.
   Before the fix (20ed985ec): 1, 2 and 3 FAIL (a finger that lands on a wrong card or lane chooses it at once). After: all pass. Uses only the game's existing read-only hooks (window.__abc).
   Standalone: node v2/tests/k-abc-ride-touch.js   (K_RIDE_SITE=<built site> skips the build). Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const URL0 = '/k-abc/play.html?u=5&g=b-hunt&fast=1';
const sleep = ms => new Promise(r => setTimeout(r, ms));

function build() { if (process.env.K_RIDE_SITE) return process.env.K_RIDE_SITE; const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2ride-'));
  cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); return dist; }

async function open(browser, dist, w, h) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: w < 600 });
  const pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => { const u = new URL(r.request().url());
    if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); }
    return r.abort(); });
  await pg.goto('http://v2.test' + URL0);
  await pg.waitForFunction(() => window.__abc && (window.__abc.ready || /nogl|nounit|nogame/.test(window.__abc.name)), null, { timeout: 60000, polling: 100 });
  const cdp = await ctx.newCDPSession(pg);
  const t = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) });
  /* the start button, by touch */
  const pb = await pg.evaluate(() => { const r = document.getElementById('play').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await t('touchStart', [pb]); await t('touchEnd', []);
  /* wait until round 1's cards wait for him (the game names the right and a wrong one) */
  await pg.waitForFunction(() => { const A = window.__abc; return A.step >= 1 && A.nextScreen && A.nextScreen() && A.wrongScreen && A.wrongScreen() && A.mendyScreen; }, null, { timeout: 60000, polling: 100 });
  await sleep(500);
  return { ctx, pg, errs, t };
}
const state = pg => pg.evaluate(() => { const A = window.__abc, n = A.nextScreen(), b = A.wrongScreen(), m = A.mendyScreen();
  return { step: A.step, misses: A.misses, first: A.firstTry, said: A.said.length, next: n && { x: n.x, y: n.y }, wrong: b && { x: b.x, y: b.y }, me: { x: m.x, y: m.y } }; });
const chose = (a, b, saidNew) => b.step !== a.step || b.misses !== a.misses || b.first !== a.first || saidNew.some(l => /starts with|Got it/i.test(l));
async function after(pg, a) { await sleep(1600); const b = await state(pg); const saidNew = await pg.evaluate(n => window.__abc.said.slice(n), a.said); return { b, saidNew }; }
/* a point on the ground of the lane a card is in, halfway down toward Mendy's row (lanes are about 0.305 of the width apart at his row) */
const FRACS = [0.1, 0.2, 0.35, 0.5, 0.65, 0.8];   /* the lane pads sit in different screen places with the layout and the size: try down the lane */
function groundBelow(card, me, W, f) { const k = card.x < W * 0.4 ? 0 : card.x > W * 0.6 ? 2 : 1, lx = W / 2 + (k - 1) * W * 0.305;
  return [card.x + (lx - card.x) * f, card.y + (me.y - card.y) * f]; }
async function swipe(t, x0, y0, dx) { await t('touchStart', [[x0, y0]]); for (let s = 1; s <= 8; s++) { await t('touchMove', [[x0 + dx * s / 8, y0]]); await sleep(16); } await t('touchEnd', []); }

module.exports = async function (shared) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('K ABC ride touch: ' + m), good = m => out.oks.push('K ABC ride touch: ' + m);
  let own = null, browser = shared; try { own = await require('playwright').chromium.launch(); browser = own; } catch (e) {}
  if (!browser) { bad('no browser'); return out; }
  try {
    let dist; try { dist = build(); } catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
    for (const [W, H] of [[390, 844], [1366, 768]]) {
      const sz = W + 'x' + H;
      const checks = [
        ['a swipe that starts on a wrong card does not choose it', false, async (t, a) => { const dx = (a.wrong.x < W / 2 ? 1 : -1) * Math.max(120, W * 0.25); await swipe(t, a.wrong.x, a.wrong.y, dx); }],
        ['a swipe that starts over a wrong lane does not choose it (6 starts down that lane)', false, async (t, a, pg) => { for (const f of FRACS) { const [x, y] = groundBelow(a.wrong, a.me, W, f); const dx = (x < W / 2 ? 1 : -1) * Math.max(120, W * 0.25); await swipe(t, x, y, dx); await sleep(500); const c = await state(pg); if (c.step !== a.step) return; } }],
        ['a cancelled touch on a wrong card chooses nothing', false, async (t, a) => { await t('touchStart', [[a.wrong.x, a.wrong.y]]); await sleep(60); await t('touchMove', [[a.wrong.x + 4, a.wrong.y + 2]]); await sleep(60); await t('touchCancel', []); }],
        ['control: a swipe that starts in the sky chooses nothing', false, async (t, a) => { await swipe(t, W * 0.5, H * 0.12, Math.max(120, W * 0.25)); }],
        ['a tap on the right card chooses it, first try', true, async (t, a) => { await t('touchStart', [[a.next.x, a.next.y]]); await sleep(50); await t('touchEnd', []); }],
        ['a tap on the right lane chooses it, first try', true, async (t, a, pg) => { for (const f of FRACS) { const p = groundBelow(a.next, a.me, W, f); await t('touchStart', [p]); await sleep(50); await t('touchEnd', []); await sleep(500); const c = await state(pg); if (c.step !== a.step) return; } }],
      ];
      for (const [name, wantPick, run] of checks) {
        let o; try { o = await open(browser, dist, W, H); } catch (e) { bad(sz + ' ' + name + ': the ride did not reach round 1 (' + String(e).slice(0, 120) + ')'); continue; }
        try {
          const a = await state(o.pg); await run(o.t, a, o.pg); const { b, saidNew } = await after(o.pg, a);
          const did = chose(a, b, saidNew), detail = ' (step ' + a.step + '>' + b.step + ', misses ' + a.misses + '>' + b.misses + ', first try ' + a.first + '>' + b.first + (saidNew.length ? ', said: ' + saidNew.slice(0, 3).join(' / ') : '') + ')';
          if (wantPick) { if (did && b.first === a.first + 1 && b.misses === a.misses) good(sz + ' ' + name + detail); else bad(sz + ' ' + name + ': FAILED' + detail); }
          else if (!did) good(sz + ' ' + name + detail); else bad(sz + ' ' + name + ': FAILED, it chose a card' + detail);
          if (o.errs.length) bad(sz + ' ' + name + ': page errors: ' + o.errs.slice(0, 2).join(' | '));
        } finally { await o.ctx.close().catch(() => {}); }
      }
    }
  } finally { if (own) await own.close().catch(() => {}); }
  return out;
};

if (require.main === module) {
  (async () => { const r = await module.exports(null);
    r.oks.forEach(x => console.log(' ok ' + x)); r.fails.forEach(x => console.log(' FAIL ' + x)); console.log('FAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
}
