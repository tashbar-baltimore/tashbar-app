/* REV-FIX-SNOWLINE-STEER probe (session_01F5TiTzfjSzVZdqsPzEGgCU). node snow.js <site> <name> <W> <H> <keys|touch> <lesson> <gates> [release: target|random]
   Real route: the lesson's SHOW ME passed (PV.check, as half.js does) -> "On to Snowline" -> the slope in its iframe.
   Each gate: he holds an arrow (or a screen side) toward a gate, lets go, waits, pushes on (Space / Go!), and the gate he crosses is
   compared with the gate that grew when he let go (W.lineLane) and the one he aimed at. */
const path = require('path'), fs = require('fs'), http = require('http'); const { chromium } = require('playwright');
const [SITE, name, W, H, mode, lesson, NG, REL] = process.argv.slice(2); const touch = mode === 'touch', OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
const log = []; const L = (...a) => { const s = a.join(' '); log.push(s); console.log(s); };
(async () => {
  const srv = http.createServer((q, s) => { let f = path.join(SITE, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
    fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end('Not found'); } s.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml' }[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); });
  await new Promise((ok) => srv.listen(0, ok)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await br.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch }); const pg = await ctx.newPage(), errs = [];
  await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  pg.on('pageerror', (e) => errs.push(e.message.slice(0, 160)));
  let okN = 0, litN = 0, aimN = 0, n = 0; const bad = [];
  try {
    await pg.goto(`${base}/${lesson}.html?nomoney=1`); await pg.waitForFunction(() => window.PV && PV.check, null, { timeout: 30000 });
    await pg.evaluate(() => { window.__back = 0; const set = () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })); PV.ask = (sc, it, k, cb) => cb(true, it, it.n); PV.check({ id: 'check' }, set, () => { window.__back++; }); });
    await pg.waitForFunction(() => /^On to/.test((document.querySelector('#next') || {}).textContent || ''), null, { timeout: 15000 });
    L('gold button:', await pg.textContent('#next')); await pg.click('#next'); await pg.waitForSelector('.half-game iframe', { timeout: 10000 });
    L('iframe:', await pg.getAttribute('.half-game iframe', 'src'));
    const fr = await (await pg.$('.half-game iframe')).contentFrame();
    await fr.waitForFunction(() => window.__snow && (document.querySelector('#go') || window.__snow.state().R), null, { timeout: 30000 });
    if (await fr.$('#go') && await (await fr.$('#go')).isVisible()) { if (touch) await fr.tap('#go'); else await fr.click('#go'); }
    await fr.waitForSelector('.gk-skip', { timeout: 8000 }).then(() => touch ? fr.tap('.gk-skip') : fr.click('.gk-skip')).catch(() => {});
    await fr.waitForFunction(() => window.__snow.state().R, null, { timeout: 20000 });
    await fr.evaluate(() => { window.__rec = []; let last = -1, lseq = -1; (function f() { const S = window.__snow, c = S.W.stats().chosen, q = S.state().seq; if (c >= 0 && last < 0) { window.__rec.push({ seq: lseq, c }); } last = c; lseq = q; requestAnimationFrame(f); })(); });
    const ib = await (await pg.$('.half-game iframe')).boundingBox();
    if (!touch) await pg.mouse.click(ib.x + ib.width / 2, ib.y + 40);   /* focus the game (top of the slope, no gate there) */
    for (let g = 0; g < +NG; g++) {
      const up = await fr.waitForFunction(() => { const s = window.__snow.state(); return !s.R || document.querySelector('.sl-end') ? 'end' : (s.armed && window.__snow.W.gatesUp() && document.querySelector('#why').hidden) ? 'up' : false; }, null, { timeout: 90000 }).then(h => h.jsonValue()).catch(() => 'timeout');
      if (up !== 'up') { L('stop:', up); break; }
      const s0 = await fr.evaluate(() => ({ lanes: window.__snow.W.lanes(), lit: window.__snow.W.lineLane(), seq: window.__snow.state().seq, words: window.__snow.W.stats().gates }));
      let target = s0.lanes - 1 - s0.lit;  if (target === s0.lit) target = (s0.lit + 1) % s0.lanes;   /* always a real steer, often across the middle */
      if (g % 3 === 2 && s0.lanes === 3) target = 1;   /* the middle gate (where the flake was) */
      if (process.env.LEFT && s0.lit !== 0) target = 0;
      const dir = target > s0.lit ? 1 : -1, key = dir > 0 ? 'ArrowRight' : 'ArrowLeft', px = dir > 0 ? ib.x + ib.width * 0.9 : ib.x + ib.width * 0.1, py = ib.y + ib.height * 0.55;
      const t0 = Date.now(); let held = 0;
      if (touch) { await pg.mouse.move(px, py); await pg.mouse.down(); } else await pg.keyboard.down(key);
      const relAt = REL === 'random' ? 150 + Math.random() * 900 : 4000;
      for (;;) { const lit = await fr.evaluate(() => window.__snow.W.lineLane()); held = Date.now() - t0; if ((REL !== 'random' && lit === target) || held > relAt) break; await pg.waitForTimeout(30); }
      if (touch) await pg.mouse.up(); else await pg.keyboard.up(key);
      const litRel = await fr.evaluate(() => window.__snow.W.lineLane());
      await pg.waitForTimeout(700);
      const litNow = await fr.evaluate(() => window.__snow.W.lineLane());
      if (touch) { const b = await fr.$('#skigo'); if (b && await b.isVisible()) await b.tap(); else L('  no Go! button'); } else await pg.keyboard.press('Space');
      const crossed = await fr.waitForFunction((q) => { const r = window.__rec.filter(x => x.seq === q); return r.length ? 'L' + r[0].c : false; }, s0.seq, { timeout: 20000 }).then(h => h.jsonValue()).then(v => +String(v).slice(1)).catch(() => 'never');
      if (process.env.DUMP && crossed === 'never') { await pg.screenshot({ path: `${OUT}/${name}-never${g + 1}.png` }); L('   dump', JSON.stringify(await fr.evaluate(() => { const S = window.__snow, st = S.W.stats(); return { gatesUp: S.W.gatesUp(), going: S.W.going(), paused: S.W.isPaused(), lit: S.W.lineLane(), chosen: st.chosen, seq: S.state().seq, armed: S.state().armed, why: document.querySelector('#why').hidden, go: !!document.querySelector('#skigo') && !document.querySelector('#skigo').hidden, rec: window.__rec.slice(-3) }; }))); }
      n++; if (crossed === litRel) litN++; if (crossed === target) aimN++; if (crossed === litRel && litRel === litNow) okN++; else bad.push(`g${g + 1}`);
      L(`gate ${g + 1}: ${s0.lanes} gates ${JSON.stringify(s0.words)}, lit ${s0.lit} -> aim ${target}, held ${held} ms, lit at let-go ${litRel}, 0.7 s later ${litNow}, crossed ${crossed}${crossed === litRel && litRel === litNow ? '' : '  <-- DIFFERENT'}`);
      /* go on past a miss card */
      await pg.waitForTimeout(400); const sk = await fr.$('#skion'); if (sk && await sk.isVisible()) { if (touch) await sk.tap().catch(() => {}); else await sk.click().catch(() => {}); }
    }
  } catch (e) { L('ERROR', String(e).slice(0, 300)); }
  L(`SUMMARY ${name}: ${n} gates; crossed = gate lit at let-go (and still lit 0.7 s later): ${okN}/${n}; crossed = lit at let-go: ${litN}/${n}; crossed = aimed: ${aimN}/${n}; different: ${bad.join(',') || 'none'}; page errors: ${errs.length ? errs.slice(0, 3).join(' | ') : 'none'}`);
  await pg.screenshot({ path: `${OUT}/${name}-last.png` }).catch(() => {});
  fs.writeFileSync(`${OUT}/${name}.log`, log.join('\n')); await br.close(); srv.close();
})();
