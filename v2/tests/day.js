/* v2/tests/day.js: THE DAY (seat BLEND, PROMPT-V6 section 2 step 3.4). A made-up boy plays three days in a row in Math (Level 3),
   Grammar (Level 3) and Word Study (Level 2: Level 3 Word Study has no lessons yet), at 1366x768 and 390x844.
   Each day: the day page shows two steps, Learn and Play, and one gold Start; Start opens the lesson (?day=); a passed check marks Learn
   and its gold button goes on to the game at the same skill (or "Coming soon"); the game ends after one round (the round is made short
   here) and hands back; the lesson's end shows "Day done" back to the day page, which says Day done and names tomorrow's lesson.
   Day 1 in Math first misses every check set: the second set, then it is taught again and a third set, then Finish; never the game, and Learn stays to do.
   The next day is made by moving the saved dates back one day. Pictures: DAYSHOTS=<dir>. Run alone: node v2/tests/day.js. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2day-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Day: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.json': 'application/json' };
  const SHOTS = process.env.DAYSHOTS || ''; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const PLAN = [['math', '3'], ['grammar', '3'], ['words', '2']];
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    await ctx.addInitScript(() => { window.HALF_ROUND_MS = 4000; window.speechSynthesis && (window.speechSynthesis.speak = () => {}); });
    await ctx.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { let f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
        if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.setDefaultTimeout(30000);   /* no wait without a limit */
    for (const [s, l] of PLAN) {
      const tag = `Day ${s} L${l} ${w}`, dayUrl = `http://v2.test/day/?s=${s}&l=${l}`;
      for (let day = 1; day <= 3; day++) {
        try {
          await pg.goto(dayUrl); await pg.waitForFunction(() => window.__day, null, { timeout: 15000 });
          const v = await pg.evaluate(() => ({ steps: [...document.querySelectorAll('.step .num')].map(x => x.textContent), gold: document.querySelectorAll('.st-go').length, h1: document.querySelector('h1').textContent, lv: document.querySelector('.dlevel').textContent, wide: document.documentElement.scrollWidth }));
          if (v.steps.join('|') !== '1 · Learn|2 · Play' || v.gold !== 1) throw new Error('day page shows ' + JSON.stringify(v));
          if (v.wide > w + 1) throw new Error('day page wider than the screen (' + v.wide + ')');
          if (!new RegExp('Day ' + day + ' of').test(v.lv)) throw new Error('day ' + day + ' shows "' + v.lv + '"');
          if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, `${s}-${w}-d${day}-a.png`) });
          await Promise.all([pg.waitForNavigation(), pg.click('#start')]);
          await pg.waitForFunction(() => window.PV && window.HALF && window.HALF_PLAN && document.querySelector('#next'), null, { timeout: 30000 });
          const k = await pg.evaluate(() => location.pathname.replace(/^\//, '').replace(/\.html$/, ''));
          if (s === 'math' && day === 1) {   /* a missed check: set B, taught again, set C, then Finish; never the game; Learn not done */
            /* A missed check (TEACH-PRACTICE-DEEPEN F3, HoS 2026-12-20, engine f3f570921): set A missed -> "Try a new set" (set B); set B missed ->
               "Learn it again" (teach it again, then set C); set C missed -> "Finish" (his teacher sees it). Never the game; Learn stays to do.
               The gold button is pressed until the check ends, at most 60 presses and 20 s, so a change in the path FAILS here and never hangs. */
            const miss = await pg.evaluate(() => new Promise(res => { PV.ask = (sc, it, k2, cb) => cb(false, it, 'x'); const L = []; let fin = null, k = 0;
              PV.check({ id: 'check', sec: 'check', label: 'On your own' }, () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })), st => { fin = st; });
              const t0 = Date.now(), tick = () => { if (fin !== null) return res({ L, done: true, game: !!document.querySelector('.half-game iframe') });
                if (++k > 60 || Date.now() - t0 > 20000) return res({ L, done: false, game: !!document.querySelector('.half-game iframe') });
                const n = document.querySelector('#next'); if (n && !n.disabled) { L.push(n.textContent.trim()); n.click(); } setTimeout(tick, 250); };
              setTimeout(tick, 200); }));
            const x = await pg.evaluate(() => HALF.day.get());
            const seq = miss.L.join('|');
            if (!miss.done) throw new Error('a missed check never ended (gold buttons: ' + seq + ')');
            if (miss.L[0] !== 'Try a new set' || miss.L.indexOf('Learn it again') < 1 || miss.L[miss.L.length - 1] !== 'Finish' || miss.L.indexOf('Finish') !== miss.L.length - 1)
              throw new Error('a missed check showed ' + seq + ' (wanted: Try a new set, then Learn it again, then Finish)');
            if (miss.game || x.learn) throw new Error('a missed check ' + (miss.game ? 'opened the game' : 'marked Learn done') + ' (' + seq + ')');
            out.oks.push(tag + ': a missed check gives the second set, then teaches it again, then a third set, then Finish, never the game; Learn stays to do (' + seq + ')');
            await pg.goto(dayUrl); await pg.waitForFunction(() => window.__day, null, { timeout: 15000 });
            if (await pg.evaluate(() => !document.querySelector('.step.now') || !/Learn/.test(document.querySelector('.step.now .num').textContent))) throw new Error('after a missed check the day does not show Learn next');
            await Promise.all([pg.waitForNavigation(), pg.click('#start')]);
            await pg.waitForFunction(() => window.PV && window.HALF && document.querySelector('#next'), null, { timeout: 30000 });
          }
          /* the check passed: its gold button goes on to the game (or Coming soon) */
          const lab = await pg.evaluate(() => new Promise(res => { PV.ask = (sc, it, k2, cb) => cb(true, it, it.n); window.__st = null;
            PV.check({ id: 'check', sec: 'check', label: 'On your own' }, () => [1, 2, 3, 4, 5, 6].map(n => ({ say: 'q' + n, n: n })), st => { window.__st = st; });
            setTimeout(() => res(document.querySelector('#next').textContent), 150); }));
          const half = await pg.evaluate(() => PV.half());
          if (await pg.evaluate(() => !HALF.day.get().learn)) throw new Error('a passed check did not mark Learn');
          if (half && !/^On to /.test(lab)) throw new Error('a passed check shows "' + lab + '"');
          await pg.click('#next');
          if (half && half.ready) {
            await pg.waitForSelector('.half-game iframe', { timeout: 5000 });
            const src = await pg.getAttribute('.half-game iframe', 'src');
            if (!/[?&]skill=/.test(src) || /[?&]m=|map/.test(src)) throw new Error('the game opened at ' + src);
            await pg.waitForSelector('.half-round button', { timeout: 20000 });
            if (SHOTS && day === 1) await pg.screenshot({ path: path.join(SHOTS, `${s}-${w}-d${day}-round.png`) });
            await pg.click('.half-round button');
          } else if (half) { await pg.waitForSelector('.soon', { timeout: 5000 }); if (SHOTS && day === 1) await pg.screenshot({ path: path.join(SHOTS, `${s}-${w}-d${day}-soon.png`) }); await pg.click('#next'); }
          await pg.waitForFunction(() => window.__st != null, null, { timeout: 10000 });
          const x = await pg.evaluate(() => HALF.day.get());
          if (!x.learn || !x.play) throw new Error('after the game the day has ' + JSON.stringify(x));
          /* the lesson's end: STAGE.finish carries "Day done" back to the day page */
          const back = await pg.evaluate(() => { const d = document.createElement('div'); d.innerHTML = STAGE.finish(window.__st); document.body.appendChild(d); const a = d.querySelector('.st-dayback a'); return a ? [a.textContent, a.getAttribute('href')] : null; });
          if (!back || back[0] !== 'Day done' || !/^\/day\/\?s=/.test(back[1])) throw new Error('the lesson end shows ' + JSON.stringify(back));
          await Promise.all([pg.waitForNavigation(), pg.click('.st-dayback a')]);
          await pg.waitForFunction(() => window.__day, null, { timeout: 15000 });
          const end = await pg.evaluate(() => ({ done: !!document.querySelector('.daydone'), tom: (document.querySelector('.tomorrow') || {}).textContent || '', gold: document.querySelectorAll('.st-go').length, ticks: document.querySelectorAll('.step .tick').length, home: !!document.querySelector('a.dhome[href="/"]') }));
          const want = half && half.ready ? 2 : 1;   /* a Coming soon game is never ticked Done (BLEND-6) */
          if (!end.done || end.gold !== 0 || end.ticks !== want || !end.home) throw new Error('back on the day page: ' + JSON.stringify(end));
          if (!(half && half.ready)) {   /* Learn done, the game has no level: the Play card still says Coming soon and the gold button says what it does */
            const f = await pg.evaluate(k => { const a = JSON.parse(localStorage.getItem('tl2-day') || '{}'); if (a[k]) delete a[k].play; localStorage.setItem('tl2-day', JSON.stringify(a)); window.__day.draw();
              const b = document.querySelector('#start'); return { btn: b && b.textContent, soon: !!document.querySelector('.step .soon'), ticks: document.querySelectorAll('.step .tick').length }; }, k);
            if (f.btn !== 'Finish my day' || !f.soon || f.ticks !== 1) throw new Error('Coming soon day, Learn done: ' + JSON.stringify(f));
            await pg.click('#start');
            const g = await pg.evaluate(() => ({ done: !!document.querySelector('.daydone'), soon: !!document.querySelector('.step .soon') }));
            if (!g.done || !g.soon) throw new Error('after Finish my day: ' + JSON.stringify(g));
          }
          if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, `${s}-${w}-d${day}-b.png`) });
          out.oks.push(`${tag} day ${day}: ${k}: Learn → ${half ? (half.ready ? half.name + ' (one round)' : half.name + ' Coming soon') : 'no game'} → Day done; ${end.tom}`);
          /* the next day: move every saved date back one day */
          await pg.evaluate(() => { const a = JSON.parse(localStorage.getItem('tl2-day') || '{}'); for (const k2 in a) for (const p in a[k2]) { const d = new Date(a[k2][p] + 'T12:00:00'); d.setDate(d.getDate() - 1); a[k2][p] = d.toISOString().slice(0, 10); } localStorage.setItem('tl2-day', JSON.stringify(a)); });
        } catch (e) { out.fails.push(`${tag} day ${day}: ${String(e.message || e).slice(0, 300)}`); break; }
      }
    }
    if (errs.length) out.fails.push(`Day ${w}: page errors: ${errs.slice(0, 3).join(' | ')}`);
    await ctx.close();
  }
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach(o => console.log('ok  ', o)); r.fails.forEach(f => console.log('FAIL', f)); process.exit(r.fails.length ? 1 : 0); })();
