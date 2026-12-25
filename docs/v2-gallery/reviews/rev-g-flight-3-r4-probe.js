// REV-G-FLIGHT-3-R4 cold probe: on flood turns, where does pickAt send a tap on each drawn house, and are open crossings still reachable?
const path = require('path'), fs = require('fs');
const site = process.argv[2], W = +process.argv[3], H = +process.argv[4], LVS = (process.argv[5] || 'R1,R2,R3').split(','), TURNS = +(process.argv[6] || 6);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const testSrc = fs.readFileSync(path.join(__dirname, 'fl4/v2/tests/flight.js'), 'utf8');
const inj = testSrc.slice(testSrc.indexOf('`window.__right') + 1, testSrc.indexOf('};` });') + 2);
(async () => {
  const b = await require('playwright').chromium.launch(), out = { W, turns: [], errs: [] };
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 500 });
  await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(site, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
  await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; });
  const pg = await ctx.newPage(); pg.on('pageerror', e => out.errs.push(e.message.slice(0, 150)));
  await pg.goto('http://v2.test/games/flight/index.html?lv=G1'); await pg.waitForFunction(() => window.__flight, null, { timeout: 30000 });
  await pg.addScriptTag({ content: inj });
  await pg.waitForFunction(() => { const s = window.__flight.state(); return s.armed && s.cur; }, null, { timeout: 60000 }).catch(() => {});
  for (const lv of LVS) {
    await pg.evaluate(lv => { window.__flight.state().P.floodSeen = 1; window.__flight.start(lv); }, lv);
    for (let t = 0; t < TURNS; t++) {
      const ok = await pg.waitForFunction(lv => { const s = window.__flight.state(); return s.armed && s.cur && s.cur.lv === lv && s.cur.ok == null && !document.querySelector('.gk-miss'); }, lv, { timeout: 40000 }).then(() => true, () => false);
      if (!ok) { out.turns.push({ lv, t, stuck: true }); break; }
      await pg.waitForTimeout(600);
      const r = await pg.evaluate(() => { const F = window.__flight, Wd = F.W, c = F.state().cur, right = window.__right(), rs = Wd.roofScreen(), res = { kind: c.kind, right: right && right.key, houses: rs.map(q => q.p.join(',')), pts: { own: 0, other: [], ground: 0, none: 0 }, top: [], cover: [], rightCovered: null };
        const key = p => p && p.type === 'cross' ? p.x + ',' + p.y + (p.roof ? 'H' : '') : p ? p.type + ':' + (p.i != null ? p.i : '') : 'none';
        for (const q of rs) { const me = q.p.join(','), lift = q.ground.y - q.roof.y;
          const top = Wd.pickAt(q.roof.x, q.roof.y); res.top.push({ me, lift: Math.round(lift), got: key(top) });
          for (const f of [0.2, 0.4, 0.6, 0.8, 1.0]) for (const dx of [-8, 0, 8]) { const p = Wd.pickAt(q.roof.x + dx, q.ground.y - lift * f), k = key(p);
            if (k === me + 'H') res.pts.own++; else if (/H$/.test(k)) res.pts.other.push(me + '->' + k); else if (k === 'none') res.pts.none++; else res.pts.ground++; } }
        for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) { const s = Wd.screenAtPoint([x, y]); if (s.x < 0 || s.y < 0 || s.x > innerWidth || s.y > innerHeight) continue; const p = Wd.pickAt(s.x, s.y), k = key(p);
          if (k !== x + ',' + y && k !== x + ',' + y + 'H') { res.cover.push(x + ',' + y + '->' + k); if (right && right.key === x + ',' + y) res.rightCovered = k; } }
        return res; });
      out.turns.push(Object.assign({ lv, t }, r));
      await pg.evaluate(() => { const a = window.__right(); if (a) window.__flight.choose(a.key, a.w); });
      for (let k = 0; k < 60; k++) { const s = await pg.evaluate(() => { const s = window.__flight.state(); return s.cur ? s.cur.ok : null; }); if (s != null) break;
        await pg.keyboard.press('Space').catch(() => {}); await pg.waitForTimeout(300); }
      await pg.waitForTimeout(800);
      const nx = await pg.$('.gk-miss .gk-gotit:visible, #gotit:visible'); if (nx) await nx.click().catch(() => {});
    }
  }
  console.log(JSON.stringify(out));
  await b.close();
})();
