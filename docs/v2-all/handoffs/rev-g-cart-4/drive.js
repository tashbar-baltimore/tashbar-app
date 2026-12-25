/* REV-G-CART-4 cold-play driver (session_01F5TiTzfjSzVZdqsPzEGgCU). Usage: node drive.js <name> <W> <H> <lesson> <how:type|keys|tap> <misses:comma gate idx> [idle gate] [extra]
   Real route: the lesson page -> SHOW ME passed (PV.check as half.js does) -> gold "On to ..." -> the game in its iframe -> races -> Back to the lesson. */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require('playwright');
const SITE = '/tmp/claude-0/s/410353458362/scratchpad/site', OUT = '/tmp/claude-0/s/410353458362/scratchpad/out';
fs.mkdirSync(OUT, { recursive: true });
const [name, W, H, lesson, how, missS, idleS, extra] = process.argv.slice(2);
const MISS = (missS || '').split(',').filter(Boolean).map(Number), IDLE = idleS && idleS !== '-' ? Number(idleS) : -1;
const touch = how === 'tap';
const log = []; const L = (...a) => { const s = a.join(' '); log.push(s); console.log(s); };
(async () => {
  const srv = http.createServer((q, s) => { let f = path.join(SITE, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
    fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end('Not found'); } s.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml' }[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); });
  await new Promise((ok) => srv.listen(0, ok)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await br.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch });
  const pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', (e) => errs.push('page: ' + e.message));
  pg.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
  const shot = (fr, n) => pg.screenshot({ path: `${OUT}/${name}-${n}.png` }).catch(() => {});
  try {
    await pg.goto(`${base}/g3-math/${lesson}.html?nomoney=1`);
    await pg.waitForFunction(() => window.PV && PV.check, null, { timeout: 30000 });
    await pg.evaluate(() => { window.__back = 0; const set = () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })); PV.ask = (sc, it, k, cb) => cb(true, it, it.n); PV.check({ id: 'check' }, set, () => { window.__back++; }); });
    await pg.waitForFunction(() => /^On to/.test((document.querySelector('#next') || {}).textContent || ''), null, { timeout: 15000 });
    L('lesson gold button:', await pg.textContent('#next'));
    await pg.click('#next');
    await pg.waitForSelector('.half-game iframe', { timeout: 10000 });
    const src = await pg.getAttribute('.half-game iframe', 'src'); L('iframe src:', src);
    const fr = await (await pg.$('.half-game iframe')).contentFrame();
    fr.page && 0;
    await fr.waitForSelector('#go', { timeout: 30000 });
    const start = await fr.evaluate(() => document.querySelector('.dr-panel').innerText.replace(/\n+/g, ' | '));
    L('start card:', start); await shot(fr, '0start');
    let races = +(extra || 1), raceN = 0, idleDone = false, howShown = 0, pauseDone = false;
    const t0 = Date.now();
    if (touch) await fr.tap('#go'); else await fr.click('#go');
    while (raceN < races) {
      await fr.waitForFunction(() => window.__run && window.__run.R && window.__run.G.started, null, { timeout: 60000 });
      const rs = Date.now(); let gi = 0; const seen = new Set();
      if (!touch) { const b = await pg.$('.half-game iframe'); const bb = await b.boundingBox(); await pg.mouse.click(bb.x + bb.width / 2, bb.y + bb.height * 0.45); }
      for (let guard = 0; guard < 400; guard++) {
        const st = await fr.evaluate(() => { const G = window.__run.G, R = window.__run.R; const end = document.querySelector('.dr-end');
          const how = document.querySelector('.dr-panel[aria-label="How to do it"]');
          return { open: G.open, gate: document.getElementById('card').dataset.gate, done: !!end, how: how ? how.innerText.replace(/\n+/g, ' | ') : '', logN: G.log.length, bank: R.P.bank || 0, turbo: R.P.turbo, paused: R.paused,
            card: document.getElementById('card').innerText.replace(/\n+/g, ' / '), lanes: [...document.querySelectorAll('#lanes span')].filter(e => e.style.display !== 'none').map(e => e.textContent),
            mission: document.getElementById('mission').textContent, place: R.P.place, fps: R.M ? Math.round(R.M.fps) : null, q: R.Q && R.Q.level != null ? R.Q.level : (R.Q && R.Q.q) }; });
        if (process.env.TRACE && (st.open+'|'+st.gate) !== global.__last) { global.__last = st.open+'|'+st.gate; L(`   trace t=${((Date.now()-rs)/1000).toFixed(1)} open=${st.open} gate=${st.gate} logN=${st.logN} card="${st.card.slice(0,60)}"`); }
        if (st.logN + 0 >= 11 || st.done) { const rv = await fr.evaluate(() => { const R = window.__run.R; return { s: Math.round(R.P.s), v: +(R.P.v||0).toFixed(1), done: R.P.done, place: R.P.place, len: R.ctx.C ? Math.round(R.ctx.C.len) : null, riv: R.ctx.rivals.map(r => r.name + ':' + Math.round(r.s) + '@' + (r.v||0).toFixed(1) + (r.kick > 0 ? 'K' : '')).join(' ') }; }); if (process.env.PROBE) L('   probe', JSON.stringify(rv)); }
        if (st.done) break;
        if (st.how) { howShown++; L('  HOW TO DO IT:', st.how); await shot(fr, 'howto' + howShown); if (touch) await fr.tap('.dr-panel .st-go'); else await pg.keyboard.press('Enter'); await pg.waitForTimeout(400); continue; }
        if (st.open && !seen.has(st.gate)) {
          seen.add(st.gate); const g = +st.gate;
          const info = await fr.evaluate(() => { const G = window.__run.G, R = window.__run.R; const i = +document.getElementById('card').dataset.gate, c = G.cur[i]; return { i, kind: c.q.kind, re: c.re, fact: c.q.it.a + 'x' + c.q.it.b, p: c.q.p, rk: c.q.items.findIndex(x => x.right), items: c.q.items.map(x => x.v) }; });
          L(`  gate ${g + 1} [${info.kind}${info.re ? ' back' : ''}] "${st.card}" lanes ${JSON.stringify(st.lanes)} right=${info.items[info.rk]} (${info.fact}) | ${st.mission} | place ${st.place} fps ${st.fps}`);
          if (g === 0 || g === 4 || g === 8) await shot(fr, 'g' + (g + 1));
          if (g === IDLE && !idleDone) { idleDone = true; L('   -> IDLE: no input this gate'); await fr.waitForFunction((n) => (window.__run.G.idle || 0) > n, await fr.evaluate(() => window.__run.G.idle || 0), { timeout: 60000 }).catch(() => L('   idle wait timed out'));
            const ii = await fr.evaluate(() => ({ idle: window.__run.G.idle, logN: window.__run.G.log.length, toast: (document.getElementById('toast') || {}).textContent, cents: window.STAGE.cents })); L('   idle result', JSON.stringify(ii)); continue; }
          const wrong = MISS.includes(g); const k = wrong ? (info.rk + 1 + (g % 2)) % 3 : info.rk; const val = info.items[k];
          await pg.waitForTimeout(touch ? 900 : 600 + Math.random() * 700);   /* thinking time */
          if (how === 'tap') await fr.tap(`#lanes span[data-k="${k}"]`);
          else if (how === 'type' && !/×/.test(val)) { for (const ch of val) await pg.keyboard.press('Digit' + ch); }
          else { /* keys: steer to the lane with arrows */
            const want = [-3.7, 0, 3.7][k];
            for (let t = 0; t < 40; t++) { const o = await fr.evaluate(() => window.__run.R.P.off), d = want - o; if (Math.abs(d) < 0.6) break; const key = d < 0 ? 'ArrowLeft' : 'ArrowRight'; await pg.keyboard.down(key); await pg.waitForTimeout(Math.min(220, Math.abs(d) * 60)); await pg.keyboard.up(key); }
            await pg.keyboard.press(want < 0 ? 'ArrowLeft' : want > 0 ? 'ArrowRight' : 'ArrowLeft'); if (want === 0) await pg.keyboard.press('ArrowRight');
            /* keep holding the lane until the gate */
            for (let t = 0; t < 200; t++) { const o = await fr.evaluate(() => [window.__run.R.P.off, window.__run.G.open]); if (!o[1]) break; const d = want - o[0]; if (Math.abs(d) > 0.6) { const key = d < 0 ? 'ArrowLeft' : 'ArrowRight'; await pg.keyboard.down(key); await pg.waitForTimeout(Math.min(180, Math.abs(d) * 50)); await pg.keyboard.up(key); } else await pg.waitForTimeout(120); } }
          if (!pauseDone && g === 5) { pauseDone = true; const s1 = await fr.evaluate(() => window.__run.R.P.s);
            if (touch) await fr.tap('#pause'); else await pg.keyboard.press('KeyP'); await pg.waitForTimeout(1500); const s2 = await fr.evaluate(() => ({ s: window.__run.R.P.s, paused: window.__run.R.paused, open: window.__run.G.open })); await shot(fr, 'paused');
            if (touch) await fr.tap('#goon'); else await pg.keyboard.press('KeyP'); await pg.waitForTimeout(300); L(`   PAUSE: s ${s1.toFixed(1)} -> ${s2.s.toFixed(1)} paused=${s2.paused} gateOpen=${s2.open}`); }
          const before = st.logN;
          await fr.waitForFunction((n) => window.__run.G.log.length > n || !window.__run.G.open && window.__run.G.log.length > n - 1 && false, before, { timeout: 60000 }).catch(() => {});
          const r = await fr.evaluate(() => ({ log: window.__run.G.log.slice(-1)[0], card: document.getElementById('card').innerText.replace(/\n+/g, ' / '), cls: document.getElementById('card').className, toast: (document.getElementById('toast') || {}).textContent, bank: window.__run.R.P.bank, cents: window.STAGE.cents }));
          L(`   chose ${val}${wrong ? ' (PLANNED MISS)' : ''} -> ${r.log ? (r.log.ok ? 'RIGHT' : 'WRONG') + ' chose=' + r.log.chose : 'no log'} | card(${r.cls}) "${r.card}" | bank ${r.bank} cents ${r.cents}`);
          if (wrong) await shot(fr, 'miss' + (g + 1));
          gi++;
        }
        /* fire a saved turbo on a straight when no gate is open */
        if (st.bank > 0 && !st.open && !st.turbo) { if (touch) await fr.tap('#turbo').catch(() => {}); else await pg.keyboard.press('KeyT'); }
        if (!touch && !st.open && process.env.ROAD) { const o = await fr.evaluate(() => window.__run.R.P.off); if (Math.abs(o) > 2.5) { const key = o > 0 ? 'ArrowLeft' : 'ArrowRight'; await pg.keyboard.down(key); await pg.waitForTimeout(Math.min(200, Math.abs(o) * 40)); await pg.keyboard.up(key); } }
        if (!touch) await pg.keyboard.down('Space');
        await pg.waitForTimeout(250);
      }
      if (!touch) await pg.keyboard.up('Space');
      await fr.waitForSelector('.dr-end', { timeout: 60000 });
      await pg.waitForTimeout(800);
      const end = await fr.evaluate(() => ({ t: document.querySelector('.dr-end').innerText.replace(/\n+/g, ' | '), r: window.__runEnd, log: window.__run.G.log, idle: window.__run.G.idle, cents: window.STAGE.cents, ls: Object.keys(localStorage).filter(k => /focus/.test(k)).map(k => k + '=' + localStorage.getItem(k)) }));
      raceN++;
      L(`RACE ${raceN} END (${((Date.now() - rs) / 1000).toFixed(0)} s wall): ${end.t}`);
      L('  runEnd', JSON.stringify(end.r && { stars: end.r.stars, place: end.r.place, right: end.r.right, first: end.r.first, time: end.r.time }), 'idle', end.idle, 'cents', end.cents);
      L('  wrong logged:', end.log.filter(x => !x.ok).map(x => `g${x.gate + 1} ${x.fact} chose ${x.chose}`).join('; ') || 'none', '| retries', end.log.filter(x => x.retry).map(x => x.fact + (x.ok ? ' ok' : ' miss')).join(','));
      L('  storage', end.ls.join(' ; '));
      await shot(fr, 'end' + raceN);
      const box = await fr.evaluate(() => { const p = document.querySelector('.dr-end').getBoundingClientRect(); const bs = [...document.querySelectorAll('.dr-end button')].map(b => { const r = b.getBoundingClientRect(); return b.textContent + '@' + Math.round(r.top) + '-' + Math.round(r.bottom); }); return { top: p.top, bottom: p.bottom, sh: document.querySelector('.dr-end').scrollHeight, ch: document.querySelector('.dr-end').clientHeight, bs, ih: innerHeight }; });
      L('  end box', JSON.stringify(box));
      if (raceN < races) { const a = await fr.$('#again'); if (!a) { L('  no Race again button'); break; } if (touch) await fr.tap('#again'); else await fr.click('#again'); await fr.waitForTimeout(1500); }
    }
    L('total wall', ((Date.now() - t0) / 1000).toFixed(0), 's; how-to shown', howShown);
    if (touch) await fr.tap('#done'); else await fr.click('#done');
    await pg.waitForFunction(() => !document.querySelector('.half-game') && window.__back === 1, null, { timeout: 10000 }).catch(() => {});
    L('after Back to the lesson: game closed', !(await pg.$('.half-game')), 'lesson went on', await pg.evaluate(() => window.__back));
    await shot(null, 'back');
  } catch (e) { L('ERROR', String(e).slice(0, 400)); await shot(null, 'error'); }
  L('page errors:', errs.length ? errs.slice(0, 6).join(' || ') : 'none');
  fs.writeFileSync(`${OUT}/${name}.log`, log.join('\n'));
  await br.close(); srv.close();
})();
