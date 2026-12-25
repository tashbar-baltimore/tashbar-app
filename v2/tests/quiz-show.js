/* Quiz Showdown (the Arena's class quiz show) played as a teacher with real clicks (G-QS-FIX 2026-12-25, REV-QUIZ-SHOW asked for a test).
   1366x768: Back to the Arena (from the palace, ?demo boy 8888: the show opens over it and Back lands in the Arena, signed in; and opened alone), Space opens a game card, START THE SHOW! on screen without scrolling,
   every square (every third WRONG), the bonus bet, the final round and the winner; no dollars anywhere (2.0 money is set only by the server),
   0 page errors, 0 missing files, no sideways scroll. 390x844: the menu's Back to the Arena, START on screen, no dollars on the board.
   Alone: node v2/tests/quiz-show.js   (QSW=1366 or 390 for one size) */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, ok = (c, m) => (c ? out.oks : out.fails).push('Quiz Showdown: ' + m);
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2qs-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { ok(false, 'build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const sizes = (process.env.QSW ? [+process.env.QSW] : [1366, 390]);
  for (const W of sizes) {
    const H = W < 500 ? 844 : 768, full = W >= 500, tag = W + ': ';
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, hasTouch: !full });
    const pg = await ctx.newPage(), errs = [], miss = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.confirm = () => true; HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; });
    await ctx.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dist, p.slice(1));
        if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        if (!/favicon/.test(p)) miss.push(p); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    const vis = async s => (await pg.locator(s).count()) > 0 && await pg.locator(s).first().isVisible();
    const click = async (s, soft) => { const l = pg.locator(s).first(); try { await l.scrollIntoViewIfNeeded({ timeout: 4000 }); await l.click({ timeout: 4000 }); } catch (e) { if (!soft) throw e; } await pg.waitForTimeout(450); };
    const dollars = async where => { const t = await pg.evaluate(() => document.body.innerText + ' ' + [...document.querySelectorAll('[aria-label]')].map(e => e.getAttribute('aria-label')).join(' '));
      const m = t.match(/\$\s?\d|dollar|\bmoney\b/i); ok(!m, tag + where + ': points, no dollars' + (m ? ' (found "' + m[0] + '")' : '')); };
    const onScreen = sel => pg.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight; }, sel);
    try {
      /* G-QS-FIX-2 (REV-QS-FIX MUST 1): the real way in. Preview school (?demo), made-up boy 8888 -> The Arena -> Quiz Showdown opens over the palace;
         its Back to the Arena closes it, and he is still signed in, in the Arena (it used to reload / and land on the gate, signed out) */
      await pg.goto('http://v2.test/index.html?demo'); await pg.waitForTimeout(2500);
      for (const d of '8888') { await pg.keyboard.press(d); await pg.waitForTimeout(200); }
      await pg.waitForFunction(() => document.querySelector('[data-go="map"]'), null, { timeout: 60000 });
      await pg.evaluate(() => document.querySelector('[data-go="map"]').click());
      await pg.waitForFunction(() => [...document.querySelectorAll('[data-ri]')].some(b => /Quiz Showdown/.test(b.textContent + (b.getAttribute('aria-label') || ''))), null, { timeout: 30000 });
      await pg.evaluate(() => [...document.querySelectorAll('[data-ri]')].find(b => /Quiz Showdown/.test(b.textContent + (b.getAttribute('aria-label') || ''))).click());
      await pg.waitForSelector('.lplay iframe', { timeout: 20000 }); const fr = await (await pg.$('.lplay iframe')).contentFrame(); await fr.waitForSelector('#hExit', { timeout: 20000 });
      ok(!(await vis('.lplay .lclose')), tag + 'the show opens over the palace with one way back (no second Close)');
      ok(await fr.evaluate(() => { const r = document.querySelector('#hExit').getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight; }), tag + 'menu has Back to the Arena on screen');
      await fr.locator('#hExit').click(); await pg.waitForTimeout(800);
      const back = await pg.evaluate(() => ({ frame: !!document.querySelector('.lplay'), gate: !!document.querySelector('#signin-ui') && !document.querySelector('#signin-ui').hidden, title: (document.querySelector('.rtitle') || {}).textContent || '', path: location.pathname }));
      ok(!back.frame && !back.gate && /Arena/.test(back.title), tag + 'Back to the Arena lands in the Arena, still signed in (' + JSON.stringify(back) + ')');
      await pg.goto('http://v2.test/games/quiz-show/'); await pg.waitForSelector('#hExit', { timeout: 20000 }); await dollars('menu');
      if (full) { await pg.goto('http://v2.test/games/quiz-show/'); await pg.waitForSelector('#hExit'); await click('#hExit'); await pg.waitForTimeout(800); ok(new URL(pg.url()).pathname === '/', tag + 'Back to the Arena when opened alone goes to the Royal Road'); }
      await pg.goto('http://v2.test/games/quiz-show/'); await pg.waitForSelector('#hPlay'); await click('#hPlay');
      if (full) { await pg.locator('.gcard').first().focus(); await pg.keyboard.press(' '); await pg.waitForTimeout(900); ok(!(await pg.locator('.gcard').count()), tag + 'Space on a game card opens it'); }
      else await click('.gcard');
      await click('#bNew'); await pg.waitForSelector('#bGo');
      await click('#cnt .chip[data-n="2"]'); await click('#tmr .chip[data-t="0"]'); await click('#bon .chip[data-b="1"]');
      await pg.evaluate(() => { const s = document.querySelector('#bGo').closest('.scroll') || document.scrollingElement; s.scrollTop = 0; }); await pg.waitForTimeout(300);
      ok(await onScreen('#bGo'), tag + 'START THE SHOW! on screen without scrolling'); await dollars('setup');
      await click('#bGo'); await pg.waitForTimeout(4500);
      let n = 0, seen = { bet: 0, final: 0, all: false };
      for (let step = 0; step < (full ? 320 : 12); step++) {
        if (await pg.locator('.win-sub, .splash-title').filter({ hasText: /WIN|TIE/i }).count()) break;
        if (!seen.all) seen.all = await pg.evaluate(() => document.querySelectorAll('.tile').length >= 6 && !document.querySelector('.tile:not([disabled])'));
        const ovb = await pg.evaluate(() => [...document.querySelectorAll('#ov button')].some(b => b.offsetParent));
        if (await vis('#bart')) { await pg.waitForTimeout(1500); continue; }
        if (!ovb && !(await vis('#ov .splash')) && await vis('.tile:not([disabled])')) { if (!n) await dollars('board'); if (!full) break; const before = await pg.locator('.tile:not([disabled])').count(); await click('.tile:not([disabled])', true); await pg.waitForTimeout(300); if (await pg.locator('.tile:not([disabled])').count() < before || await pg.evaluate(() => [...document.querySelectorAll('#ov button')].some(b => b.offsetParent))) n++; continue; }
        if (await vis('.bet')) { if (!seen.bet++) await dollars('bet'); await click('.bet', true); continue; }
        if (await vis('#bShow')) { await click('#bShow', true); continue; }
        if (await vis('#bYes')) { await click(n % 3 === 0 ? '#bNo' : '#bYes', true); continue; }
        if (await vis('.frow .judge.yes:not(.picked)')) { seen.final++; for (let k = 0; k < 8 && await pg.locator('.frow .judge.yes:not(.picked)').count(); k++) await click('.frow .judge.yes:not(.picked)', true); continue; }
        if (await vis('#bAdd')) { await pg.waitForTimeout(1200); await pg.locator('#bAdd').click({ force: true, timeout: 3000 }).catch(() => {}); await pg.waitForTimeout(1500); continue; }
        for (const b of ['#bBoard', '#bCont', '#bN', '#bW']) if (await vis(b)) { await click(b, true); break; }
        await pg.waitForTimeout(500);
      }
      if (full) { await pg.waitForTimeout(1500); const t = await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
        ok(/WINS THE SHOWDOWN|TIE/i.test(t) && seen.all && seen.bet > 0 && seen.final > 0, tag + 'played every square (' + n + ' taps, ' + (seen.all ? 'all used' : 'NOT all used') + '), the bonus bet and the final round to a winner');
        await dollars('winner'); }
    } catch (e) { ok(false, tag + 'stopped: ' + String(e.message || e).split('\n')[0].slice(0, 200)); }
    ok(!errs.length, tag + 'page errors: ' + errs.length + (errs.length ? ' ' + errs.slice(0, 2).join(' | ') : ''));
    ok(!miss.length, tag + 'missing files: ' + miss.length + (miss.length ? ' ' + miss.slice(0, 3).join(', ') : ''));
    ok(await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1).catch(() => false), tag + 'no sideways scroll');
    await ctx.close();
  }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const b = await require('playwright').chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); console.log('FAILS', r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
