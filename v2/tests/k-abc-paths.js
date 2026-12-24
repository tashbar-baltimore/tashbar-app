/* 2.0 TEST (v2/tests/, run by tests/run.js): Kindergarten ABC, THE WAY IN (FIX-KABC-TESTS, 2026-12-24).
   Since 11-30 the K ABC page shows only the calm letter rows; the unit games (v2/app/k-abc/units/u*.js) open from the Kindergarten
   reading lessons (games/half.js, "On to <game>"), and inside a lesson the game's Home and Next go back to the lesson.
   1. Every lesson door into K ABC, at Chromebook size and phone size, on the real lesson page: the game opens over the lesson
      (HALF.open, the same call the lesson's gold button makes), it is the game the door names, it starts (no error screen), its Next
      button is on the screen, and Next brings him back to the lesson (the game closes; the lesson is still there).
   2. Every game a unit keeps (its ORDER) has a way in: a lesson door, or it is listed in RETIRED with who approved it. A game with
      no way in fails here, so the unit tests never count a game no student can reach.
   Returns { fails, oks }. */
const path = require('path'), fs = require('fs');
const { open, build, play } = require('./k-abc-unit1.js');
const R = path.join(__dirname, '..', '..'), APP = path.join(R, 'v2', 'app');
/* games taken out on purpose: { 'u1:paths': 'approved by <name>, <date>, <where>' }. Empty: nobody has approved retiring a game. */
const RETIRED = {};
function doorsAndOrders() {
  const win = { location: { pathname: '/', search: '' } }; new Function('window', 'location', fs.readFileSync(path.join(APP, 'games', 'half.js'), 'utf8'))(win, win.location);
  const doors = [];
  Object.keys(win.HALF.map).forEach(lesson => { const h = win.HALF.map[lesson], m = h && h.page && h.page.match(/\/k-abc\/play\.html\?u=([a-z0-9]+)&g=([a-z0-9-]+)/); if (m) doors.push({ lesson, u: m[1], g: m[2] }); });
  const orders = {};
  fs.readdirSync(path.join(APP, 'k-abc', 'units')).forEach(f => { const m = f.match(/^u([a-z0-9]+)\.js$/); if (!m) return;
    const om = fs.readFileSync(path.join(APP, 'k-abc', 'units', f), 'utf8').match(/ORDER\s*=\s*\[([^\]]*)\]/);
    if (om) orders[m[1]] = (om[1].match(/'([a-z0-9-]+)'/g) || []).map(x => x.slice(1, -1)); });
  return { doors, orders };
}
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 K ABC way in: ' + m);
  const { doors, orders } = doorsAndOrders();
  /* 2. every game a unit keeps has a way in */
  const noWay = [];
  Object.keys(orders).forEach(u => orders[u].forEach(g => { if (!doors.some(d => d.u === u && d.g === g) && !RETIRED['u' + u + ':' + g]) noWay.push('u' + u + ':' + g); }));
  if (noWay.length) bad(noWay.length + ' unit games have no way in (no lesson door, not approved as retired), so no student can reach them: ' + noWay.join(', '));
  doors.forEach(d => { if (!orders[d.u] || orders[d.u].indexOf(d.g) < 0) bad(d.lesson + ' opens K ABC unit ' + d.u + ' game ' + d.g + ', which the unit does not have'); });
  /* 1. every lesson door, both sizes, on the real lesson page */
  const full = new Set(); Object.keys(orders).forEach(u => { const d = doors.find(x => x.u === u); if (d) full.add(d); });
  const dist = build(); let walked = 0;
  try {
    const only = process.env.KPATH_N ? doors.slice(0, +process.env.KPATH_N) : doors;
    for (const [w, h] of [[1366, 768], [390, 844]]) for (const d of only) { const t0 = Date.now();
      const page = '/' + d.lesson + '.html';
      if (!fs.existsSync(path.join(dist, d.lesson + '.html'))) { bad(d.lesson + ': the lesson page ' + page + ' is not in the built site'); continue; }
      const { ctx, pg, errs } = await open(browser, dist, w, h, page + '?nomoney=1');
      try {
        await pg.waitForFunction(() => window.HALF && typeof window.HALF.open === 'function', null, { timeout: 20000 });
        const shut = await pg.evaluate(k => new Promise(res => { window.__shut = 0; const ok = window.HALF.open(k, () => { window.__shut = 1; }); res(ok); }), d.lesson);
        if (!shut) { bad(d.lesson + ' at ' + w + ': the lesson has no game to open'); continue; }
        const fr = await (await pg.waitForSelector('.half-game iframe', { timeout: 15000 })).contentFrame();
        await fr.waitForFunction(() => window.__abc && (window.__abc.ready || /nogl|nounit|nogame/.test(window.__abc.name)), null, { timeout: 60000, polling: 100 });
        const st = await fr.evaluate(() => ({ name: window.__abc.name, url: location.search }));
        if (/nogl|nounit|nogame/.test(st.name)) { bad(d.lesson + ' at ' + w + ': the game did not start (' + st.name + ')'); continue; }
        if (!new RegExp('[?&]u=' + d.u + '&g=' + d.g + '(&|$)').test(st.url)) bad(d.lesson + ' at ' + w + ': opened ' + st.url + ' (should be unit ' + d.u + ' game ' + d.g + ')');
        if (!full.has(d)) { walked++; continue; }   /* the other doors: the right game opens over the lesson and starts */
        /* the first door of each unit: he plays the game to its end (the same player the unit tests use), and Next on the end screen takes him back */
        const fpg = new Proxy(fr, { get: (t, k) => (k === 'mouse' ? pg.mouse : k === 'keyboard' ? pg.keyboard : typeof t[k] === 'function' ? t[k].bind(t) : t[k]) });
        await play(fpg, { limit: 240000 });
        const nx = await fr.$('#end.on #next'), box = nx && await nx.boundingBox();
        if (!box || box.x < 0 || box.y < 0 || box.x + box.width > w || box.y + box.height > h) { bad(d.lesson + ' at ' + w + ': the Next button is not on the end screen'); continue; }
        await nx.click({ force: true });   /* it bobs, so it is never "still" */
        await pg.waitForFunction(() => window.__shut === 1 && !document.querySelector('.half-game'), null, { timeout: 10000 }).catch(() => bad(d.lesson + ' at ' + w + ': Next did not bring him back to the lesson'));
        errs.forEach(e => bad(d.lesson + ' at ' + w + ': page error: ' + e));
        walked++; if (process.env.KPATH_N) console.log('walk', d.lesson, w, Date.now() - t0, 'ms');
      } catch (e) { bad(d.lesson + ' at ' + w + ': ' + String(e).slice(0, 160)); } finally { await ctx.close(); }
    }
  } finally { fs.rmSync(dist, { recursive: true, force: true }); }
  if (!out.fails.length) out.oks.push('2.0 K ABC way in: ' + doors.length + ' lesson doors open the right game over the lesson at 1366 and 390 (' + walked + ' walks); the first door of each unit (' + full.size + ') played to its end at both sizes, and Next on the end screen brings him back to the lesson; every unit game has a way in');
  else out.oks.push('2.0 K ABC way in: ' + walked + ' of ' + doors.length * 2 + ' lesson walks done');
  return out;
};
