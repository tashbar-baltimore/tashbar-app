/* 2.0 TEST (v2/tests/, run by tests/run.js): Kindergarten ABC, the calm way (v2/app/k-abc/learn.html, learn.js), Esti 2026-11-27.
   Plays the five games of the sample letter (hear, meet, write, find, read) to the end as a made-up boy with a real mouse,
   at Chromebook size (1366x768, one wrong move each where he can make one: a gentle fix must follow) and phone size (390x844, played perfectly):
   - no page errors, no outside websites; every painted picture on the screen has loaded;
   - each picture is big (at least 1/5 of the screen height on a Chromebook) and on the screen;
   - perfect play earns 3 stars; spoken lines are 12 words or fewer, never "bite", never a letter name, never the Divine Name;
   - every button he can see is 64 px or more; the next button leads to the next game in order.
   Shares the games out between the test kit parts like the other K ABC tests. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
/* the player (the same one the 3D K ABC tests use): builds v2/, opens a page with a real mouse, plays a game to the end through window.__abc */
function build() { const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2abc-'));
  cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); return dist; }
async function open(browser, dist, w, h, url) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: false }), pg = await ctx.newPage(), errs = [], outside = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => { const u = new URL(r.request().url());
    if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f });
      if (f.startsWith(dist) && fs.existsSync(path.join(f, 'index.html'))) return r.fulfill({ path: path.join(f, 'index.html') }); return r.fulfill({ status: 404, body: '' }); }
    if (!/^tts-/.test(u.host)) outside.push(u.host); return r.abort(); });
  await pg.goto('http://v2.test' + url);
  return { ctx, pg, errs, outside };
}
async function act(pg, a) {
  if (!a) return;
  if (a.kind === 'tap') { await pg.mouse.click(a.x, a.y); return; }
  if (a.kind === 'drag') { await pg.mouse.move(a.x, a.y); await pg.mouse.down(); for (let i = 1; i <= 4; i++) await pg.mouse.move(a.x + (a.x2 - a.x) * i / 4, a.y + (a.y2 - a.y) * i / 4); await pg.mouse.up(); return; }
  if (a.kind === 'trace') { const strokes = await pg.evaluate(() => window.__abc.traceStrokes ? window.__abc.traceStrokes() : [window.__abc.tracePts()]);   /* one finger stroke per letter stroke */
    for (const pts of strokes) { await pg.mouse.move(pts[0].x, pts[0].y); await pg.mouse.down();
      for (let i = 4; i < pts.length; i += 4) await pg.mouse.move(pts[i].x + 3, pts[i].y - 2); await pg.mouse.move(pts[pts.length - 1].x, pts[pts.length - 1].y); await pg.mouse.up(); await pg.waitForTimeout(60); } }
}
/* play one game to the end. opt.wrong: make one wrong move in the first round; opt.shot(name): called at key moments */
async function play(pg, opt = {}) {
  await pg.waitForFunction(() => window.__abc && (window.__abc.ready || /nogl|nounit|nogame/.test(window.__abc.name)), null, { timeout: 60000, polling: 100 });
  const nm = await pg.evaluate(() => window.__abc.name); if (/nogl|nounit|nogame/.test(nm)) throw new Error('did not start: ' + nm);
  if (opt.shot) await opt.shot('start');
  await pg.click('#play', { force: true });
  let wronged = !opt.wrong, waitWrong = 0, shotRounds = new Set(); const t0 = Date.now();
  while (Date.now() - t0 < (opt.limit || 240000)) {
    const st = await pg.evaluate(() => ({ name: window.__abc.name, step: window.__abc.step || 0, round: window.__abc.round || 0, fixes: window.__abc.fixes, next: window.__abc.nextScreen(), wrong: window.__abc.wrongScreen ? window.__abc.wrongScreen() : null }));
    if (process.env.ABC_DEBUG) console.log((Date.now() % 100000) + ' ' + st.name + ' r' + st.round + ' step' + st.step + ' ' + (st.next && st.next.kind));
    if (st.name === 'end') break;
    if (opt.stopAt && st.round >= opt.stopAt) return pg.evaluate(() => ({ partial: true, items: window.__abc.items(), said: window.__abc.said.slice(), fixes: window.__abc.fixes, mendy: window.__abc.mendyScreen() }));
    if (!st.next) { await pg.waitForTimeout(60); continue; }
    if (opt.shot && !shotRounds.has(st.round)) { shotRounds.add(st.round); await opt.shot('round' + st.round); }
    if (!wronged && !st.wrong && st.next.kind !== 'trace') { waitWrong = waitWrong || Date.now(); if (Date.now() - waitWrong < 8000) { await pg.waitForTimeout(100); continue; } }   /* moving pictures: wait a moment for a wrong one to come by */
    if (!wronged && st.wrong) { wronged = true; await act(pg, st.wrong);
      await pg.waitForFunction(f => window.__abc.fixes > f, st.fixes, { timeout: 4000, polling: 100 }).catch(() => {});
      if (opt.shot) await opt.shot('fix'); continue; }
    await act(pg, st.next);
    await pg.waitForFunction(s => window.__abc.step !== s || window.__abc.name === 'end', st.step, { timeout: 5000, polling: 50 }).catch(() => {});
  }
  await pg.waitForSelector('#end.on', { timeout: 30000 });
  if (opt.shot) await opt.shot('end');
  return pg.evaluate(() => ({ stars: window.__abc.stars, fixes: window.__abc.fixes, rounds: window.__abc.rounds, said: window.__abc.said.slice(), helps: window.__abc.helps }));
}
const T = { build, open, play };
const GAMES = ['hear', 'meet', 'write', 'find', 'read'], L = 'p';
module.exports = async function (shared) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 K ABC calm games (' + L + '): ' + m);
  let browser = shared, own = null; try { own = await require('playwright').chromium.launch(); browser = own; } catch (e) {}
  try {
    let dist; try { dist = T.build(); } catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
    for (const f of ['learn.html', 'learn.js', 'art/pics/pot.webp', 'art/mendy-idle.webp']) if (!fs.existsSync(path.join(dist, 'k-abc', f))) bad(f + ' is not in the built site');
    const pm = /^(\d+)\/(\d+)$/.exec(process.env.PART || '1/1'), pk = pm ? +pm[1] : 1, pn = pm ? +pm[2] : 1, MINE = GAMES.filter((g, i) => i % pn === pk - 1);
    for (const [w, h] of [[1366, 768], [390, 844]]) for (const g of MINE) {
      const label = g + ' ' + w + 'x' + h, { ctx, pg, errs, outside } = await T.open(browser, dist, w, h, '/k-abc/learn.html?l=' + L + '&g=' + g + '&fast=1');
      try {
        const wrong = w === 1366 && g !== 'write';
        let looked = false;
        const r = await T.play(pg, { wrong, shot: async nm => { if (!/^round[2-3]$/.test(nm) || looked) return; looked = true;
          await pg.waitForFunction(() => [...document.querySelectorAll('#board img')].every(i => i.complete), null, { timeout: 5000 }).catch(() => {});   /* give the pictures a moment to load */
          const it = await pg.evaluate(() => ({ items: window.__abc.items(), imgs: [...document.querySelectorAll('#board img')].map(i => ({ ok: i.complete && i.naturalWidth > 0, src: i.getAttribute('src'), h: i.parentElement.getBoundingClientRect().height })) }));
          it.imgs.forEach(i => { if (!i.ok) bad(label + ': the picture ' + i.src + ' did not load'); if (w === 1366 && i.h < h / 5) bad(label + ': the picture ' + i.src + ' is small (' + Math.round(i.h) + ' px)'); });
          it.items.forEach(i => { if (i.x < 0 || i.x > w || i.y < 0 || i.y > h) bad(label + ': "' + i.name + '" is off the screen'); }); } });
        if (wrong && r.fixes < 1) bad(label + ': a wrong move got no gentle fix');
        if (!wrong && r.stars !== 3) bad(label + ': all right first time, but only ' + r.stars + ' stars');
        if (!r.said.length) bad(label + ': nothing was spoken');
        r.said.forEach(t => { if (t.split(/\s+/).filter(Boolean).length > 12) bad(label + ': a spoken line is longer than 12 words: "' + t + '"');
          if (/\bbites?\b/i.test(t)) bad(label + ': the voice says "bite"');
          if (/\b(ess|em|ay|tee|pee|dee)\b/i.test(t) || /\bletter [a-z]\b/i.test(t) || /(^|[^'\w])[b-hj-zB-HJ-Z](?=[\s!,.?]|$)/.test(t)) bad(label + ': the voice may say a letter name: "' + t + '"');
          if (/\bG-?d\b|\bGod\b/i.test(t)) bad(label + ': the voice says the Divine Name'); });
        const small = await pg.evaluate(() => [...document.querySelectorAll('.btn')].filter(b => getComputedStyle(b).opacity > 0.5 && getComputedStyle(b).pointerEvents !== 'none').map(b => b.getBoundingClientRect()).filter(r => r.width && (r.width < 64 || r.height < 64)).length);
        if (small) bad(label + ': ' + small + ' button(s) smaller than 64 px');
        const nx = await pg.evaluate(() => document.getElementById('next').getAttribute('href')), want = GAMES[GAMES.indexOf(g) + 1];
        if (want ? !nx.startsWith('learn.html?l=' + L + '&g=' + want) : nx !== './') bad(label + ': the next button goes to ' + nx);
      } catch (e) { bad(label + ': ' + String(e).slice(0, 220)); }
      errs.forEach(e => bad(label + ': page error: ' + e)); outside.forEach(x => bad(label + ': reached an outside website: ' + x));
      await ctx.close();
    }
    /* the menu: the letter's row has its five games in order, each with a picture */
    { const { ctx, pg } = await T.open(browser, dist, 1366, 768, '/k-abc/');
      try { await pg.waitForSelector('a.game', { timeout: 20000 });
        const tiles = await pg.evaluate(l => [...document.querySelectorAll('[data-unit="calm-' + l + '"] a.game')].map(a => ({ href: a.getAttribute('href'), img: a.querySelector('img').getAttribute('src') })), L);
        const ids = tiles.map(t => (t.href.match(/[?&]g=([a-z]+)/) || [])[1]);
        if (ids.join() !== GAMES.join()) bad('the menu shows ' + ids.join(', ') + ' (should be ' + GAMES.join(', ') + ')');
        tiles.forEach(t => { if (!fs.existsSync(path.join(dist, 'k-abc', t.img))) bad('the menu button ' + t.href + ' has no picture'); });
      } catch (e) { bad('menu: ' + String(e).slice(0, 200)); } await ctx.close(); }
    if (!out.fails.length) out.oks.push('2.0 K ABC calm games (' + L + '): ' + (pn > 1 ? MINE.length + ' of the ' + GAMES.length + ' games (part ' + pk + ' of ' + pn + ')' : 'all ' + GAMES.length + ' games') + ' (hear, meet, write, find, read) play to the end at Chromebook and phone size; wrong moves get a gentle fix; big painted pictures that load; short spoken lines; big buttons; the menu row in order');
  } finally { if (own) await own.close().catch(() => {}); }
  return out;
};
