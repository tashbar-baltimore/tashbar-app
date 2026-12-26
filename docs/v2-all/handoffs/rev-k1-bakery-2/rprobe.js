/* K1-BAKERY probe: real mouse/touch input on B1 as the lesson opens it. node docs/v2-all/handoffs/k1-bakery/probe.js [shotsDir] */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process'), { chromium } = require('playwright');
const R = path.join(__dirname, '..', '..', '..', '..'), SH = process.argv[2]; if (SH) fs.mkdirSync(SH, { recursive: true });
const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'kbk-')); cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg' };
const fails = [], oks = [];
(async () => {
  const br = await chromium.launch();
  for (const [w, h, touch] of [[1366, 768, false], [390, 844, true]]) {
    const ctx = await br.newContext({ viewport: { width: w, height: h }, hasTouch: touch, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = String(w);
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = +(new URLSearchParams(location.search).get('spd') || 1); window.__said = []; window.__cuts = [];
      /* stand-in voice: a line lasts 250 ms + 300 ms a word; cancel() while a line plays is a CUT, logged with its text */
      let cur = null, tm = 0; const V = { get speaking() { return !!cur; }, get pending() { return false; }, getVoices() { return [{ name: 'Google US English', lang: 'en-US' }]; },
        cancel() { if (cur) { window.__cuts.push({ text: cur.text, at: Date.now() - cur.t0 }); clearTimeout(tm); cur = null; } },
        speak(u) { window.__said.push(u.text); V.cancel(); cur = { text: u.text, t0: Date.now() }; tm = setTimeout(() => { cur = null; u.onend && u.onend(); }, 400 + String(u.text).split(/\s+/).length * 330); }, onvoiceschanged: null };
      Object.defineProperty(window, 'speechSynthesis', { value: V }); window.SpeechSynthesisUtterance = function (t) { this.text = t; }; window.parent.postMessage = () => {}; window.__hand = 0;
      new MutationObserver(() => { if (document.querySelector('.bk-hand.on')) window.__hand++; }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] }); });
    await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host !== 'v2.test') return r.abort(); const f = path.join(dist, decodeURIComponent(u.pathname.slice(1)));
      return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }) : r.abort(); });
    let k = 0; const shot = async n => { if (SH) await pg.screenshot({ path: path.join(SH, tag + '-' + String(k++).padStart(2, '0') + '-' + n + '.png') }); };
    const st = () => pg.evaluate(() => Object.assign(window.__bake.state(), { paid: window.STAGE.firstTry }));
    const tap = async sel => { const b = await (await pg.$(sel)).boundingBox(); if (touch) await pg.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); else await pg.mouse.click(b.x + b.width / 2, b.y + b.height / 2); };
    const drag = async (a, b) => { const r = await (await pg.$('#pie')).boundingBox(), s = Math.min(r.width, r.height) / 230, cx = r.x + r.width / 2, cy = r.y + r.height / 2;
      await pg.mouse.move(cx + a[0] * s, cy + a[1] * s); await pg.mouse.down(); await pg.mouse.move(cx + b[0] * s, cy + b[1] * s, { steps: 6 }); await pg.mouse.up(); };
    const P = (g, r) => [Math.cos(g * Math.PI / 180) * r, Math.sin(g * Math.PI / 180) * r];
    async function doIt(d, miss) {
      if (d[0] === 'cut') { if (miss) return drag([-95, -45], [95, -45]); await drag(P(200, 96), P(20, 96)); if (d[1] === 4) await drag(P(290, 96), P(110, 96)); return; }
      if (d[0] === 'box') { const n = await pg.$$eval('#pie .bk-pc', x => x.length), want = miss ? (d[2] < n ? d[2] + 1 : d[2] - 1) : d[2];
        for (let i = 0; i < want; i++) await tap('#pie .bk-pc[data-pc="' + i + '"]'); return tap('#send'); }
      if (d[0] === 'big') { const pies = await pg.$$eval('.bk-two .bk-pie', ss => ss.map(s => s.querySelectorAll('.bk-pc').length)); return tap('#pie' + pies.indexOf((miss ? Math.max : Math.min).apply(null, pies)) + ' .bk-pc'); }
    }
    const moved = q => pg.waitForFunction(q => (window.__bake.state().cur || {}).seq !== q || document.querySelector('.gk-pay, .bk-end'), q, { timeout: 15000 });
    const hushed = () => pg.waitForFunction(() => !speechSynthesis.speaking, null, { timeout: 12000 }).catch(() => {});   /* a boy who listens to the end */
    const ready = () => pg.waitForFunction(() => document.querySelector('.bk-counter.bk-in .bk-work:not(.bk-out):not(.bk-crumbs)') && !document.querySelector('.gk-miss') || document.querySelector('.gk-pay, .bk-end'), null, { timeout: 30000 });
    try {
      await pg.goto('http://v2.test/games/bakery/index.html?skill=MATH.GEO.L02.02&from=lesson&spd=' + (process.env.SPD || 1)); await pg.waitForSelector('#go'); await tap('#go');
      await pg.waitForTimeout(800); const sk = await pg.$('.gk-skip'); if (sk && !process.env.LISTEN) await sk.click(); if (process.env.LISTEN) await hushed();
      const watched = {}; let bigTaught = false, idleDone = false, missKind = null, misses = 0, taught = false, step = 0;
      for (; step < 40; step++) {
        await ready(); if (await pg.$('.gk-pay, .bk-end')) break;
        let s = await st(); const kind = s.cur.kind;
        if (await pg.$('.bk-watch')) {
          const t0 = Date.now(); await pg.waitForSelector('.bk-hand.on', { timeout: 8000 }).catch(() => fails.push(tag + ': Watch me ' + kind + ' showed no hand'));
          await pg.waitForTimeout(kind === 'cut' ? 900 : 1500); await shot('watch-' + kind);
          const tapIn = await pg.evaluate(() => { const p = document.querySelector('#pie .bk-pc'); const r = p.getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) && !!document.querySelector('.bk-watch'); });
          await pg.waitForFunction(() => !document.querySelector('.bk-watch'), null, { timeout: 20000 }); await shot('nowyou-' + kind);
          s = await st(); watched[kind] = Math.round((Date.now() - t0) / 100) / 10;
          const said = await pg.evaluate(() => window.__said.join(' | ')); if (!/Watch me/.test(said) || !/Now you!/.test(said)) fails.push(tag + ': Watch me ' + kind + ' did not say Watch me / Now you');
          if (!s.guided) fails.push(tag + ': a Watch me order was not marked guided');
          await hushed(); const p0 = s.paid, q0 = s.cur.seq; await doIt(s.cur.d, false); await moved(q0); await pg.waitForTimeout(300); s = await st();
          if (s.paid !== p0) fails.push(tag + ': the guided ' + kind + ' after Watch me was paid as a first try'); continue; }
        if (!idleDone && step >= 2) {   /* idle: hands off; the order is said again once, the 🔊 pulses */
          idleDone = true; const n0 = await pg.evaluate(() => window.__said.length); await pg.waitForTimeout(16000);
          const s2 = await st(), n1 = await pg.evaluate(() => window.__said.slice(-1)[0]), pulse = await pg.$('.bk-say.bk-pulse');
          if (s2.idles !== 1 || n1 !== s2.cur.d[s2.cur.d.length - 2] || !pulse) fails.push(tag + ': idle 16 s: idles ' + s2.idles + ', last said "' + n1 + '", pulse ' + !!pulse); else oks.push(tag + ': idle 16 s: the order said once more, 🔊 pulsed');
          await shot('idle'); await pg.waitForTimeout(9000); if ((await st()).idles !== 1) fails.push(tag + ': idle repeated more than once'); }
        if (kind === 'big' && !bigTaught) {   /* the bigger piece, missed twice: the reteach must move too */
          for (let m = 0; m < 2; m++) { await doIt(s.cur.d, true); await pg.waitForSelector('.gk-miss'); await (process.env.LISTEN ? hushed() : 0); await tap('.gk-miss .gk-gotit'); await pg.waitForTimeout(900); if (m === 0) await ready(); }
          bigTaught = true; const ok2 = await pg.$('.bk-again .bk-show2, .bk-show2');
          await pg.waitForFunction(() => document.querySelector('.bk-again button') && !document.querySelector('.bk-again button').disabled, null, { timeout: 20000 }).catch(() => {});
          const lifted = await pg.$$eval('.bk-again .bk-pc.up', x => x.length), big = await pg.$('.bk-again .bk-pc.bk-big'); await shot('reteach-big');
          if (!ok2 || lifted !== 1 || !big) fails.push(tag + ': reteach big: two pies ' + !!ok2 + ', lifted ' + lifted + ', bigger marked ' + !!big); else oks.push(tag + ': reteach big moves (2 pies, one piece of each lifted, then the bigger one stays up, green)');
          await tap('.bk-again button'); continue; }
        const miss = !taught && (kind === 'box' || kind === 'cut') && watched[kind] && (!missKind || missKind === kind);
        await (process.env.LISTEN ? hushed() : 0); await doIt(s.cur.d, miss);
        if (miss) { missKind = kind; misses++; await pg.waitForSelector('.gk-miss'); const h0 = await pg.evaluate(() => window.__hand); await (process.env.LISTEN ? hushed() : 0); await tap('.gk-miss .gk-gotit');
          await pg.waitForTimeout(900);
          if (await pg.$('.bk-again')) { taught = true; const dis = await pg.$eval('.bk-again button', b => b.disabled), pie = await pg.$('.bk-again #tpie');
            await pg.waitForSelector('.bk-hand.on', { timeout: 8000 }).catch(() => {}); await pg.waitForTimeout(1200); await shot('reteach-' + kind);
            const hand = (await pg.evaluate(() => window.__hand)) > h0; const t0 = Date.now(); await pg.waitForFunction(() => !document.querySelector('.bk-again button').disabled, null, { timeout: 20000 });
            const lifted = await pg.$$eval('.bk-again .bk-pc.up, .bk-again .bk-cnt', x => x.length), cut = await pg.$('.bk-again svg.cut');
            await shot('reteach-done-' + kind);
            if (!dis || !pie || !hand || !(lifted || cut)) fails.push(tag + ': reteach ' + kind + ': button waited ' + dis + ', pie ' + !!pie + ', hand ' + !!hand + ', moved ' + (lifted || !!cut));
            else oks.push(tag + ': reteach ' + kind + ' moves (hand, ' + (cut ? 'the cut drawn and pieces apart' : lifted / 2 + ' pieces lifted and counted') + '), Got it after ' + Math.round((Date.now() - t0) / 100) / 10 + ' s more');
            await tap('.bk-again button'); }
        } else { await moved(s.cur.seq); await pg.waitForTimeout(300); }
      }
      await pg.waitForSelector('.gk-pay', { timeout: 30000 }); await pg.waitForTimeout(1200); await hushed(); await tap('.gk-payok');
      await pg.waitForSelector('.bk-end #back', { timeout: 10000 }); await pg.waitForFunction(() => /right the first time/.test(window.__said.slice(-1)[0] || ''), null, { timeout: 9000 }).catch(() => {}); await pg.waitForTimeout(3500); await shot('end');
      const s = await st(), words = await pg.$eval('.bk-end-in', e => { const c = e.cloneNode(true); c.querySelectorAll('button').forEach(b => b.remove()); return c.innerText.split(/\s+/).filter(Boolean).length; }), last = await pg.evaluate(() => window.__said.slice(-1)[0]);
      oks.push(tag + ': big reteach seen ' + bigTaught + '; Watch me ' + JSON.stringify(watched) + ' s; guided ' + s.guided + '; first-try ' + s.firsts + ', paid ' + s.paid + '; end card ' + words + ' words (no buttons); said "' + last + '"');
      if (!watched.cut || !watched.box) fails.push(tag + ': not both Watch me seen ' + JSON.stringify(watched));
      if (s.paid !== s.firsts) fails.push(tag + ': paid ' + s.paid + ' for ' + s.firsts + ' first tries');
      if (!/right the first time/.test(last || '')) fails.push(tag + ': end card not said');
      const cuts = await pg.evaluate(() => window.__cuts), TEACH = /Watch me|the same size|Listen to the order|Two pies|is bigger|^\d+$|^One |Now you|Good Shabbos|right the first time/;
      const bad = cuts.filter(c => TEACH.test(c.text)); oks.push(tag + ': ALL CUTS ' + JSON.stringify(cuts.map(c => c.text.slice(0, 50) + '@' + c.at)));
      const endTxt = await pg.$eval('.bk-end-in .bk-sub', e => e.innerText).catch(() => ''), m = /(\d+) of (\d+)/.exec(endTxt); if (!m || +m[2] !== 9 - s.guided || +m[1] !== s.firsts) fails.push(tag + ': end card "' + endTxt + '" is not his own orders (guided ' + s.guided + ', firsts ' + s.firsts + ')'); else oks.push(tag + ': end card counts his own orders: "' + endTxt + '" (guided ' + s.guided + ')'); if (bad.length) fails.push(tag + ': teaching lines cut: ' + JSON.stringify(bad.slice(0, 6))); else oks.push(tag + ': no Watch me / reteach / end line cut (' + cuts.length + ' other cuts: ' + JSON.stringify(cuts.slice(0, 4).map(c => c.text.slice(0, 30))) + ')');
      /* the second morning on this device: no Watch me */
      await pg.click('#ridego').catch(() => {}); await pg.goto('http://v2.test/games/bakery/index.html?skill=MATH.GEO.L02.02&from=lesson'); await pg.waitForSelector('#go'); await tap('#go');
      await pg.waitForTimeout(800); const sk2 = await pg.$('.gk-skip'); if (sk2) await sk2.click();
      let seenW = false; for (let i = 0; i < 4; i++) { await ready(); if (await pg.$('.bk-watch')) seenW = true; const s3 = await st(); await doIt(s3.cur.d, false); await moved(s3.cur.seq); }
      if (seenW) fails.push(tag + ': Watch me came back on the second morning'); else oks.push(tag + ': second morning: no Watch me (4 orders)');
      /* a new sitting (new tab: sessionStorage is new): Watch me comes again */
      const pg2 = await ctx.newPage(); await pg2.route('**/*', r => { const u = new URL(r.request().url()); if (u.host !== 'v2.test') return r.abort(); const f = path.join(dist, decodeURIComponent(u.pathname.slice(1)));
        return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }) : r.abort(); });
      await pg2.goto('http://v2.test/games/bakery/index.html?skill=MATH.GEO.L02.02&from=lesson'); await pg2.waitForSelector('#go'); await pg2.click('#go'); await pg2.waitForTimeout(800); const sk3 = await pg2.$('.gk-skip'); if (sk3) await sk3.click();
      const w3 = await pg2.waitForSelector('.bk-watch', { timeout: 30000 }).then(() => true, () => false), store = await pg2.evaluate(() => sessionStorage.getItem('bk-watch')), store1 = await pg.evaluate(() => sessionStorage.getItem('bk-watch')); oks.push(tag + ': sessionStorage bk-watch: this tab ' + store1 + ', new tab ' + store);
      if (!w3) fails.push(tag + ': a new sitting (new tab) did not get Watch me'); else oks.push(tag + ': a new sitting (new tab) gets Watch me again'); await pg2.close();
    } catch (e) { fails.push(tag + ': ' + String(e).slice(0, 300)); await shot('error'); }
    if (errs.length) fails.push(tag + ': page errors ' + errs.join('; '));
    await ctx.close();
  }
  await br.close(); console.log(oks.join('\n')); console.log('FAILS ' + fails.length + '\n' + fails.join('\n'));
})();
