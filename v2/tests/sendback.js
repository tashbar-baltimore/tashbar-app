/* v2/tests/sendback.js: THE SEND-BACK (F4, docs/TEACH-PRACTICE-DEEPEN.md section 2: "The same mistake twice sends him back"; seat F-LOOP).
   A lesson opens its game (games/half.js); in the game the same mistake twice (GKIT.sameTwice) hides the game, the lesson teaches that
   mistake (PV.reteachFor -> the lesson's own L.reteachFor / L.reteach), one gold "Back to the game" shows the game again and the game
   hears 'resume' where he was. Played on its own, the game's own steps (fallback) show instead. Run alone: node v2/tests/sendback.js. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2sb-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Send-back: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg' };
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), errs = [];
  await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await ctx.route('**/*', r => { const u = new URL(r.request().url());
    if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
    return r.abort(); });
  const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(e.message));
  const tag = 'g1-math/add1';
  try {
    await pg.goto('http://v2.test/' + tag + '.html'); await pg.waitForFunction(() => window.PV && window.HALF && document.querySelector('#next'), null, { timeout: 30000 });
    /* pass the check, open the game */
    const label = await pg.evaluate(() => new Promise(res => {
      PV.ask = (sc, it, k, cb) => cb(true, it, it.n);
      PV.check({ id: 'check', sec: 'check' }, () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })), () => { window.__done = 1; });
      setTimeout(() => res(document.querySelector('#next').textContent), 50); }));
    if (!/^On to /.test(label)) throw new Error('the passed check shows "' + label + '", not "On to <game>"');
    await pg.click('#next');
    await pg.waitForFunction(() => document.querySelector('.half-game iframe'), null, { timeout: 10000 });
    let fr = null; for (let t = 0; t < 100 && !fr; t++) { fr = pg.frames().find(f => /\/games\/[^/]+\/index\.html/.test(f.url())); if (!fr) await pg.waitForTimeout(100); }
    if (!fr) throw new Error('the game did not open in its frame');
    await fr.waitForFunction(() => window.GKIT && window.GKIT.sameTwice, null, { timeout: 30000 });
    /* the lesson's own teaching for this mistake (stubbed so the test needs no clicks through the lesson's scene) */
    await pg.evaluate(() => { PV.L.reteachFor = { carry: (sc, back, m) => { window.__taught = m; PV.show(sc, '<p class="sbtest">taught ' + m.mistake + '</p>'); PV.next('Done', back); } }; });
    const first = await fr.evaluate(() => { window.__back = null; return GKIT.sameTwice('carry', { skill: 'MATH.OPS.L02.01', line: 'You forgot the 1.', onBack: h => { window.__back = h; } }); });
    if (first) out.fails.push('Send-back: the FIRST mistake already sent him back (it must be the same mistake twice)');
    const second = await fr.evaluate(() => GKIT.sameTwice('carry', { skill: 'MATH.OPS.L02.01', line: 'You forgot the 1.', onBack: h => { window.__back = h; } }));
    if (!second) throw new Error('the same mistake twice did not send him back');
    await pg.waitForFunction(() => { const d = document.querySelector('.half-game'); return d && d.style.visibility === 'hidden' && /learn it again/i.test(document.body.textContent); }, null, { timeout: 20000 });
    const intro = await pg.evaluate(() => ({ line: (document.querySelector('.st-cmd') || document.body).textContent, btn: document.querySelector('#next').textContent }));
    if (!/You forgot the 1\./.test(intro.line)) out.fails.push('Send-back: the lesson did not say the game\'s line: ' + intro.line.slice(0, 120));
    await pg.click('#next');   /* Show me -> the lesson's reteachFor.carry */
    await pg.waitForFunction(() => document.querySelector('.sbtest'), null, { timeout: 20000 });
    const m = await pg.evaluate(() => window.__taught);
    if (!m || m.mistake !== 'carry' || m.skill !== 'MATH.OPS.L02.01') out.fails.push('Send-back: the lesson got the wrong mistake: ' + JSON.stringify(m));
    await pg.click('#next');   /* Done -> "Back to the game" */
    const home = await pg.evaluate(() => document.querySelector('#next').textContent);
    if (home !== 'Back to the game') out.fails.push('Send-back: after the teaching the button says "' + home + '", not "Back to the game"');
    await pg.click('#next');
    await fr.waitForFunction(() => window.__back, null, { timeout: 20000 }).catch(async e => { const why = await pg.evaluate(() => ({ vis: (document.querySelector('.half-game') || {style: {}}).style.visibility, sb: PV.log && PV.log.sendBack, next: (document.querySelector('#next') || {}).textContent })).catch(() => null);   /* say what the page showed, so a slow machine and a lost callback read differently */
      throw new Error('the game never got "back" in 20 s; the page showed ' + JSON.stringify(why)); });
    const st = await pg.evaluate(() => ({ vis: document.querySelector('.half-game').style.visibility, log: PV.log.sendBack }));
    const how = await fr.evaluate(() => window.__back);
    if (how !== 'lesson') out.fails.push('Send-back: the game resumed with "' + how + '", not from the lesson');
    if (st.vis === 'hidden') out.fails.push('Send-back: the game stayed hidden after "Back to the game"');
    if (!st.log || st.log.length !== 1) out.fails.push('Send-back: PV.log.sendBack has ' + JSON.stringify(st.log));
    const kept = await fr.evaluate(() => JSON.parse(localStorage.getItem('tl2-sendback') || '[]').slice(-1)[0] || {});
    if (kept.mistake !== 'carry' || kept.how !== 'lesson') out.fails.push('Send-back: not kept on the device for the comeback and the teacher: ' + JSON.stringify(kept));
    /* the game is still on and can hand back to the lesson as before */
    await fr.evaluate(() => window.parent.postMessage('half-done', location.origin));
    await pg.waitForFunction(() => !document.querySelector('.half-game') && window.__done === 1, null, { timeout: 20000 });
    if (!out.fails.length) out.oks.push('Send-back ' + tag + ': the same mistake twice in its game hid the game, the lesson taught that mistake, "Back to the game" resumed it, Done after');
  } catch (e) { out.fails.push('Send-back ' + tag + ': ' + String(e.message || e).slice(0, 300)); }
  /* the game on its own: its own steps, then back to the run */
  try {
    const p2 = await ctx.newPage(); p2.on('pageerror', e => errs.push(e.message));
    await p2.goto('http://v2.test/games/sky-bridges/index.html'); await p2.waitForFunction(() => window.GKIT && window.GKIT.sameTwice, null, { timeout: 30000 });
    const how = await p2.evaluate(() => new Promise(res => { const o = { line: 'You forgot the 1.', fallback: done => { window.__own = 1; done(); }, onBack: res };
      GKIT.sameTwice('x', o); GKIT.sameTwice('x', o); setTimeout(() => res('none-yet'), 4000); }));
    const own = await p2.evaluate(() => window.__own);
    if (how !== 'game' || own !== 1) out.fails.push('Send-back on its own: expected the game\'s own steps, got ' + how);
    else out.oks.push('Send-back on its own (no lesson): the game\'s own steps showed, then back to the run');
    await p2.close();
  } catch (e) { out.fails.push('Send-back on its own: ' + String(e.message || e).slice(0, 300)); }
  /* F-LOOP step 4: the game on its own, a skill a lesson teaches: that lesson's "learn it again" opens over the game, then back to the run */
  try {
    const p3 = await ctx.newPage(); p3.on('pageerror', e => errs.push(e.message));
    await p3.goto('http://v2.test/games/sky-bridges/index.html'); await p3.waitForFunction(() => window.GKIT && window.GKIT.sameTwice, null, { timeout: 30000 });
    await p3.evaluate(() => { window.__how = null; const o = { skill: 'MATH.OPS.L02.01', line: 'You forgot the 1.', fallback: done => { window.__own = 1; done(); }, onBack: h => { window.__how = h; } };
      GKIT.sameTwice('carry', o); GKIT.sameTwice('carry', o); });
    await p3.waitForSelector('.gk-sendback iframe', { timeout: 15000 });
    const fr = p3.frames().find(f => /g1-math\/add1\.html\?sendback=carry/.test(f.url()));
    if (!fr) throw new Error('no lesson page over the game (frames: ' + p3.frames().map(f => f.url()).join(', ') + ')');
    await fr.waitForSelector('#next', { timeout: 30000 });
    const line = await fr.evaluate(() => (document.querySelector('.st-cmd') || document.body).textContent);
    if (!/learn it again/i.test(line)) throw new Error('the lesson did not open on "learn it again": ' + line.slice(0, 120));
    await fr.evaluate(() => { window.parent.postMessage({ half: 'reteach-done' }, location.origin); });   /* the lesson's own end, as its last "Back to the game" sends it */
    await p3.waitForFunction(() => window.__how, null, { timeout: 10000 });
    const r3 = await p3.evaluate(() => ({ how: window.__how, own: window.__own || 0, left: !!document.querySelector('.gk-sendback') }));
    if (r3.how !== 'lesson' || r3.own || r3.left) out.fails.push('Send-back on its own with a lesson: expected the lesson, then back to the game; got ' + JSON.stringify(r3));
    else out.oks.push('Send-back on its own, a skill a lesson teaches: g1-math/add1 "learn it again" opened over The Sky Bridges, then back to the run');
    await p3.close();
  } catch (e) { out.fails.push('Send-back on its own with a lesson: ' + String(e.message || e).slice(0, 300)); }
  if (errs.length) out.fails.push('Send-back: page errors: ' + errs.slice(0, 3).join(' | '));
  await ctx.close(); fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); })();
