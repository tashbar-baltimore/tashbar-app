/* Usage: node tools/tower-sample.js "$PWD" <outdir> [width height]   (env EVERY=ms between frames, LOCKS=picks). Frames go to <outdir>, never into the project. Turns off the slow-device guard so a machine without a graphics card shows the real hall. */
/* gate-2 sample: a made-up Grade 2 boy (the lesson's grade) opens The Word Tower from the Ending Smart lesson (READ.PHON.L02.04); plays the Gate Hall round at a boy's pace with misses */
const { chromium } = require('playwright'); const fs = require('fs'); const R = process.argv[2], OUT = process.argv[3], W = +(process.argv[4] || 1366), H = +(process.argv[5] || 768);
const B = require(R + '/tests/lib/build.js'); const src = fs.readFileSync(R + '/tests/run.js', 'utf8'); const FAKE = eval('(' + src.slice(src.indexOf('const FAKE = ') + 13, src.indexOf('\nasync function openPage')).trim().replace(/;$/, '') + ')');
const { createRuntime } = require(R + '/server/runtime.js'), vm = require('vm');
const rt = createRuntime({ store: { books: {}, props: {} } });
const VIEW = JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES.tower; G.id = "tower"; var v = gcView_(G, { lv: {}, days: {}, boss: {}, placed: true }, "TEST-GT9", 2, "2026-12-03"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
const MAP = [['/vendor/', R + '/web/vendor/'], ['/pics/', R + '/art/pics/'], ['/models/', R + '/art/models/']];
(async () => { fs.mkdirSync(OUT, { recursive: true }); const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); const K = B.kid();
  const ctx = await browser.newContext({ viewport: { width: W, height: H } }); await ctx.addInitScript(FAKE, K); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.href === 'http://app.test/') return r.fulfill({ contentType: 'text/html', body: K.page });
    for (const [p, d] of MAP) if (u.pathname.startsWith(p)) { const f = d + u.pathname.slice(p.length); if (fs.existsSync(f)) return r.fulfill({ path: f }); } return r.abort(); });
  await pg.goto('http://app.test/'); await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500 && window.TLGAME && TLGAME.has('tower'), null, { timeout: 180000 });
  let n = 0, on = true; const loop = (async () => { while (on) { await new Promise(x => setTimeout(x, +(process.env.EVERY || 1500))); if (!on) break; try { await pg.screenshot({ path: OUT + '/f' + String(n++).padStart(3, '0') + '.jpg', type: 'jpeg', quality: 70 }); } catch (e) {} } })();
  const log = await pg.evaluate(async (V) => {
    const out = [], sleep = ms => new Promise(x => setTimeout(x, ms)), AT = { end: 2, endw: 2 };
    const orig = window.google.script.run;
    const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
      return (...a) => setTimeout(() => { out.push('call ' + k);
        if (k === 'gcMine' || k === 'gcFromLesson') return okf && okf(JSON.parse(JSON.stringify(V)));
        if (k === 'gcStart') return okf && okf({ ok: true, id: 'rs' + Math.random().toString(36).slice(2, 10) });
        if (k === 'gcSave') { const n = a[3].answers.filter(x => x.ok !== false).length; return okf && okf({ ok: true, today: { cents: 100, cap: 2500 }, paid: [{ why: 'right answer', cents: 100 }], cents: 100, qualified: true, newBest: false, best: 3000, mastered: [], built: a[3].lv, cur: 'L1', levels: V.levels, today: V.today, boss: {}, masteredSkills: [], balance: 20 }); }
        return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 60); } });
    window.google.script.run = chain(null, null); if (window.TLStage && !window.__nos) { window.__nos = 1; const mk = TLStage.make; TLStage.make = (el, o) => mk(el, Object.assign({}, o, { onSlow: () => out.push('slow (ignored for the sample)') })); }
    SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GT9', name: 'Made-up Boy' }); A.st.grade = 2; A.st.skills = {}; A.st.balance = 12; A.view = 'hub';
    try { localStorage.setItem('tlg-tower-seen-TEST-GT9', '1'); } catch (e) {}
    out.push('open ' + TLGAME.open('tower', { from: 'lesson', skill: 'READ.PHON.L02.04' }));
    const t0 = Date.now(); while (Date.now() - t0 < 15000 && !(TLGAME.state() && TLGAME.state().round)) await sleep(100);
    await sleep(3500);   /* he looks at the hall */
    const MISS = { 2: 1, 7: 1, 13: 1 };
    for (let i = 0; i < (V.__lk || 26); i++) { const st = TLGAME.state(); if (!st || !st.round) { out.push('no round at ' + i); break; } const Rr = st.round; if (!Rr.item) { await sleep(300); continue; }
      const keys = Rr.world ? Rr.world.map(x => x.v) : (Rr.choices || []), right = String(Rr.item.a), v = MISS[i] ? keys.find(k => k !== right) : right;
      out.push(i + ' ' + (Rr.world ? 'world' : 'tiles') + ' ' + JSON.stringify(Rr.item.d).slice(0, 80) + ' ' + right + (MISS[i] ? ' MISS' : ''));
      const it = Rr.item; await sleep(MISS[i] ? 3000 : 2200); { const pb = document.querySelector('.tw-pick [data-tw="endw"]'); if (pb && pb.offsetParent && !window.__pk) { window.__pk = 1; out.push('picked word sums at ' + i); pb.click(); await sleep(400); } } if (TLGAME.state().round.world) TLGAME.pick(v); else { const i = (Rr.choices || []).indexOf(v); const b = document.querySelector('#tlg [data-tlg="c"][data-c="' + i + '"]'); if (b) b.click(); }
      const t1 = Date.now(); while (Date.now() - t1 < 9000) { const s2 = TLGAME.state(); if (!s2 || !s2.round || s2.round.item !== it) break; const b = document.querySelector('#tlg [data-tlg="next"],#tlg [data-tlg="again"]'); if (MISS[i] && b && Date.now() - t1 > 4000) { b.click(); } await sleep(150); }
      if (MISS[i]) await sleep(600); }
    await sleep(9000); out.push('end ' + (document.querySelector('#tlg') ? document.querySelector('#tlg').innerText.slice(0, 200).replace(/\n/g, ' | ') : 'closed'));
    return out; }, Object.assign(VIEW, { __lk: +(process.env.LOCKS || 26) }));
  on = false; await loop; console.log(log.join('\n')); errs.forEach(e => console.log('ERR ' + e)); await browser.close(); })().catch(e => { console.log('CRASH ' + e); process.exit(1); });
