/* REV-KABC-HOME-EXIT probe: K ABC (v2/app/k-abc/play.html) opened from a lesson, inside a full-screen frame like games/half.js.
   It plays the real game with the kit's own play() (v2/tests/k-abc-unit1.js: real mouse, test hooks) and reads what the game posts:
   - Home 3 s in            -> {half:'exit'} (not a played game)
   - Home in the final praise (stars up, __abc.name 'end', the end card not on yet: he FINISHED) -> 'half-done'
   - Home on the end card   -> 'half-done';  Next on the end card -> 'half-done'
   - opened on its own: Home goes to the K ABC map and posts nothing.
   Run (checkout with v2/): NODE_PATH=$(npm root -g) node docs/v2-all/handoffs/rev-kabc-home-exit/home-probe.js [1366|390] */
const path = require('path'), fs = require('fs');
const R = path.resolve(__dirname, '..', '..', '..', '..'), K = require(path.join(R, 'v2', 'tests', 'k-abc-unit1.js'));
const G = process.env.KG || 'train';
module.exports = async function (browser, sizes) {
  const out = { fails: [], oks: [] }, dist = K.build();
  const game = (lesson, fast) => '/k-abc/play.html?u=1&g=' + G + (lesson ? '&from=lesson' : '') + (fast ? '&fast=1' : '');
  for (const [w, h] of sizes) {
    const host = (fast) => { const f = 'host-' + (fast ? 'f' : 's') + '.html'; fs.writeFileSync(path.join(dist, f), '<!doctype html><body style="margin:0"><iframe id="f" style="position:fixed;left:0;top:0;border:0;width:100vw;height:100vh" src="' + game(true, fast) + '"></iframe><script>window.msgs=[];addEventListener("message",e=>{ if (e.source===document.getElementById("f").contentWindow) msgs.push(e.data); })</script>'); return '/' + f; };
    const inFrame = async (fast) => { const o = await K.open(browser, dist, w, h, host(fast)); await o.pg.waitForFunction(() => document.getElementById('f').contentWindow.__abc, null, { timeout: 60000 });
      const fr = o.pg.frames().find(x => /play\.html/.test(x.url()));
      const F = { evaluate: fr.evaluate.bind(fr), waitForFunction: fr.waitForFunction.bind(fr), click: fr.click.bind(fr), waitForSelector: fr.waitForSelector.bind(fr), mouse: o.pg.mouse, waitForTimeout: o.pg.waitForTimeout.bind(o.pg) };
      return Object.assign(o, { fr, F }); };
    const msgs = async (pg) => { await pg.waitForTimeout(600); return pg.evaluate(() => JSON.stringify(window.msgs)); };
    const tag = (s) => 'K ABC ' + G + ' ' + w + 'x' + h + ' ' + s;
    // A: Home 3 s in
    { const o = await inFrame(true); await o.F.waitForFunction(() => window.__abc.ready, null, { timeout: 60000 }); await o.pg.waitForTimeout(3000);
      await o.fr.click('#home', { force: true }); const m = await msgs(o.pg);
      (m === '[{"half":"exit"}]' ? out.oks : out.fails).push(tag('Home 3 s in posts ' + m + (m === '[{"half":"exit"}]' ? '' : ' (want [{"half":"exit"}])')));
      if (o.errs.length) out.fails.push(tag('A page errors ' + o.errs.join(' | '))); await o.ctx.close(); }
    // B: Home in the final praise (real speed, no fast: the praise line plays)
    { const o = await inFrame(false); let at = null;
      const watch = (async () => { const t0 = Date.now(); while (Date.now() - t0 < 300000) { const s = await o.fr.evaluate(() => ({ n: window.__abc.name, on: document.getElementById('end').classList.contains('on') })).catch(() => null);
          if (s && s.n === 'end') { if (!s.on) { at = 'in the praise (end card not on yet)'; await o.fr.evaluate(() => document.getElementById('home').click()); } else at = 'end card already on'; return; } await o.pg.waitForTimeout(40); } })();
      await K.play(o.F, {}).catch(e => { if (!/did not reach|end\.on|Timeout|detached|closed/i.test(String(e))) out.fails.push(tag('B play: ' + String(e).slice(0, 160))); });
      await watch; const m = await msgs(o.pg);
      if (at !== 'in the praise (end card not on yet)') out.fails.push(tag('B could not tap Home in the praise window (' + at + ')'));
      else (m === '["half-done"]' ? out.oks : out.fails).push(tag('finished, Home ' + at + ' posts ' + m + (m === '["half-done"]' ? '' : ' (want ["half-done"]: he played it to the end)')));
      if (o.errs.length) out.fails.push(tag('B page errors ' + o.errs.join(' | '))); await o.ctx.close(); }
    // C, D: the end card, Home and Next
    for (const btn of ['#home', '#next']) { const o = await inFrame(true); await K.play(o.F, {}); await o.fr.click(btn, { force: true }); const m = await msgs(o.pg);
      (m === '["half-done"]' ? out.oks : out.fails).push(tag(btn.slice(1) + ' on the end card posts ' + m));
      if (o.errs.length) out.fails.push(tag(btn + ' page errors ' + o.errs.join(' | '))); await o.ctx.close(); }
    // E: on its own
    { const o = await K.open(browser, dist, w, h, game(false, true)); await o.pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }); await o.pg.waitForTimeout(1500);
      await Promise.all([o.pg.waitForURL(/\/k-abc\/(index\.html)?$/, { timeout: 15000 }).catch(() => {}), o.pg.click('#home', { force: true })]);
      const u = o.pg.url(); (/\/k-abc\/(index\.html)?$/.test(u) ? out.oks : out.fails).push(tag('on its own, Home goes to ' + u.replace('http://v2.test', '')));
      await o.ctx.close(); }
  }
  return out;
};
if (require.main === module) (async () => { const b = await require('playwright').chromium.launch(); const s = process.argv[2] === '390' ? [[390, 844]] : process.argv[2] === '1366' ? [[1366, 768]] : [[1366, 768], [390, 844]];
  const r = await module.exports(b, s); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); console.log('FAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
