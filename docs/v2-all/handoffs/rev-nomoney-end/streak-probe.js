/* REV-NOMONEY-END probe: the shared stage (v2/app/stage/stage.js) with money OFF must show no amount anywhere a boy looks:
   the jar, the flying coin, the "10 in a row!" banner and the end card. Cases: the server's no-pay answer (body.st-nomoney,
   as stage/server.js sets it), ?nomoney=1, and money ON (amounts must still show). A lesson page and a game page. Run:
   NODE_PATH=$(npm root -g) node docs/v2-all/handoffs/rev-nomoney-end/streak-probe.js   (from a checkout with v2/) */
const path = require('path'), fs = require('fs');
const R = path.resolve(__dirname, '..', '..', '..', '..'), APP = path.join(R, 'v2', 'app');
const PAGE = '<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/stage/stage.css"></head><body><div id="q"><button id="b">7</button></div><script src="/stage/stage.js"></script></body></html>';
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const cases = [['lesson', '/g2-math/probe.html', 'server-nopay'], ['lesson', '/g2-math/probe.html?nomoney=1', 'nomoney=1'], ['lesson', '/g2-math/probe.html', 'money on'],
    ['game', '/games/probe/index.html', 'server-nopay'], ['game', '/games/probe/index.html', 'money on']];
  for (const [kind, url, how] of cases) for (const W of [[1366, 768], [390, 844]]) {
    const tag = kind + ' ' + how + ' ' + W[0];
    const pg = await browser.newPage({ viewport: { width: W[0], height: W[1] } });
    await pg.route('http://v2.test/**', r => { const u = new URL(r.request().url()); if (/probe/.test(u.pathname)) return r.fulfill({ contentType: 'text/html', body: PAGE });
      const f = path.join(APP, u.pathname); if (fs.existsSync(f)) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); });
    const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 120)));
    await pg.goto('http://v2.test' + url);
    const res = await pg.evaluate(async ([how]) => {
      const S = window.STAGE, seen = []; new MutationObserver(m => m.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1 && (n.className === 'st-banner' || n.className === 'st-coin')) seen.push(n.className + ': ' + n.textContent); }))).observe(document.body, { childList: true });
      document.querySelector('#q').insertAdjacentHTML('beforebegin', '<div class="st-hud"></div>'); S.mount({ grower: { slots: 20, label: 'tower' } });
      if (how === 'server-nopay') document.body.classList.add('st-nomoney');   /* what stage/server.js does when the server says nopay */
      S.redraw(); const el = document.querySelector('#b');
      for (let i = 0; i < 10; i++) { S.item(); S.right(el); }
      await new Promise(r => setTimeout(r, 2600));   /* the banner comes at 400 ms */
      const vis = s => [...document.querySelectorAll(s)].some(e => { const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && e.getClientRects().length; });
      const card = S.finish(3), cardText = (() => { const d = document.createElement('div'); d.innerHTML = card; return d.textContent; })();
      return { seen, jar: vis('#st-jar'), card: cardText.replace(/\s+/g, ' ').slice(0, 160) };
    }, [how]);
    const money = /\$\d+\.\d\d|\d+¢/;
    const shown = res.seen.filter(s => money.test(s) && !/st-coin/.test(s) || (/st-coin/.test(s) && how === 'money on'));
    if (how === 'money on') {
      if (!res.seen.some(s => /in a row!.*\+\$\d\.\d\d/.test(s)) || !/\$\d+\.\d\d earned/.test(res.card) || !res.jar) out.fails.push(tag + ': money ON lost an amount: ' + JSON.stringify(res));
      else out.oks.push(tag + ': money on: jar, banner "' + res.seen.find(s => /in a row/.test(s)) + '", card "' + res.card.match(/\$\d+\.\d\d earned/)[0] + '"');
    } else {
      const bad = []; if (res.jar) bad.push('the jar shows'); res.seen.filter(s => /st-banner/.test(s) && money.test(s)).forEach(s => bad.push('banner "' + s + '"'));
      if (money.test(res.card)) bad.push('end card "' + res.card + '"');
      if (bad.length) out.fails.push(tag + ': money OFF but ' + bad.join('; ')); else out.oks.push(tag + ': money off: no jar, banner "' + (res.seen.find(s => /in a row/.test(s)) || '-') + '", card "' + res.card.slice(0, 70) + '"');
    }
    if (errs.length) out.fails.push(tag + ': page errors ' + errs.join(' | '));
    await pg.close();
  }
  return out;
};
if (require.main === module) (async () => { const b = await require('playwright').chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); console.log('FAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
