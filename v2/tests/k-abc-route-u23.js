/* 2.0 TEST (v2/tests/, run by tests/run.js): Kindergarten ABC Units 2 and 3 ON THE ROUTE A BOY TAKES (FIX-KABC-TESTS, 2026-12-24).
   k-abc-unit2.js / k-abc-unit3.js play every game by its own address; this test plays the way a boy really gets there:
   every Kindergarten reading lesson whose game half is a Unit 2 or Unit 3 game (games/half.js: r5-r9 -> u2, r10-r14 -> u3),
   opened over the real lesson page with HALF.open (the lesson's gold button), at Chromebook size (1366x768) and phone size (390x844),
   each played TWICE to the end, no ?fast:
   - right: every answer right first time: 3 stars, no fix, no help;
   - wrong and teach again: two wrong moves in the first round he can get wrong: a kind fix after each, and after the 2nd Mendy
     shows him the way (the game's help, G.hint); he still finishes with stars;
   then Next on the end screen takes him back to the lesson. No page errors, no outside websites, spoken lines 12 words or fewer.
   KROUTE_N=k plays only the first k doors (for a quick look; the kit runs all). Returns { fails, oks }. */
const path = require('path'), fs = require('fs');
const { open, build, play } = require('./k-abc-unit1.js');
const R = path.join(__dirname, '..', '..'), APP = path.join(R, 'v2', 'app');
const UNITS = ['2', '3'];
function doors() { const win = { location: { pathname: '/', search: '' } }; new Function('window', 'location', fs.readFileSync(path.join(APP, 'games', 'half.js'), 'utf8'))(win, win.location);
  const out = []; Object.keys(win.HALF.map).forEach(lesson => { const h = win.HALF.map[lesson], m = h && h.page && h.page.match(/\/k-abc\/play\.html\?u=([a-z0-9]+)&g=([a-z0-9-]+)/); if (m && UNITS.includes(m[1])) out.push({ lesson, u: m[1], g: m[2] }); }); return out; }
const lineBad = t => t.split(/\s+/).filter(Boolean).length > 12 || /\bbites?\b/i.test(t) || /\bG-?d\b|\bGod\b/i.test(t);
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 K ABC units 2-3 route: ' + m);
  let D = doors(); if (process.env.KROUTE_N) D = D.slice(0, +process.env.KROUTE_N);
  UNITS.forEach(u => { if (!D.some(d => d.u === u) && !process.env.KROUTE_N) bad('no lesson opens a Unit ' + u + ' game'); });
  const dist = build(); let plays = 0, helped = 0;
  try {
    for (const [w, h] of [[1366, 768], [390, 844]]) for (const d of D) for (const mode of ['right', 'wrong']) {
      const label = d.lesson + ' -> u' + d.u + ' ' + d.g + ' at ' + w + ' (' + mode + ')', t0 = Date.now();
      const { ctx, pg, errs, outside } = await open(browser, dist, w, h, '/' + d.lesson + '.html?nomoney=1');
      try {
        await pg.waitForFunction(() => window.HALF && typeof window.HALF.open === 'function', null, { timeout: 20000 });
        const ok = await pg.evaluate(k => { window.__shut = 0; return window.HALF.open(k, () => { window.__shut = 1; }); }, d.lesson);
        if (!ok) { bad(label + ': the lesson has no game to open'); continue; }
        const fr = await (await pg.waitForSelector('.half-game iframe', { timeout: 15000 })).contentFrame();
        await fr.waitForFunction(() => window.__abc && (window.__abc.ready || /nogl|nounit|nogame/.test(window.__abc.name)), null, { timeout: 60000, polling: 100 });
        const st = await fr.evaluate(() => ({ name: window.__abc.name, url: location.search }));
        if (/nogl|nounit|nogame/.test(st.name)) { bad(label + ': the game did not start (' + st.name + ')'); continue; }
        if (!new RegExp('[?&]u=' + d.u + '&g=' + d.g + '(&|$)').test(st.url)) bad(label + ': opened ' + st.url);
        const fpg = new Proxy(fr, { get: (t, k) => (k === 'mouse' ? pg.mouse : k === 'keyboard' ? pg.keyboard : typeof t[k] === 'function' ? t[k].bind(t) : t[k]) });
        const r = await play(fpg, { limit: 300000, wrong: mode === 'wrong', wrongs: 2 });
        if (mode === 'right') { if (r.stars !== 3) bad(label + ': all right first time, but ' + r.stars + ' stars'); if (r.fixes) bad(label + ': a fix with no wrong move'); }
        else { if (r.wrongs < 2) bad(label + ': the game never offered a wrong move (' + r.wrongs + ' made)');
          if (r.fixes < 2) bad(label + ': 2 wrong moves, ' + r.fixes + ' kind fixes');
          if (r.helps < 1) bad(label + ': after 2 misses in a round Mendy did not show him the way'); else helped++;
          if (!(r.stars >= 1)) bad(label + ': no stars at the end'); }
        r.said.filter(lineBad).forEach(t => bad(label + ': spoken line breaks the rules: "' + t + '"'));
        const nx = await fr.$('#end.on #next'), box = nx && await nx.boundingBox();
        if (!box || box.x < 0 || box.y < 0 || box.x + box.width > w || box.y + box.height > h) bad(label + ': the Next button is not on the end screen');
        else { await nx.click({ force: true }); await pg.waitForFunction(() => window.__shut === 1 && !document.querySelector('.half-game'), null, { timeout: 10000 }).catch(() => bad(label + ': Next did not bring him back to the lesson')); }
        errs.forEach(e => bad(label + ': page error: ' + e)); outside.forEach(x => bad(label + ': reached an outside website: ' + x));
        plays++; if (process.env.KROUTE_N) console.log('play', label, r.stars, 'stars', r.fixes, 'fixes', r.helps, 'helps', Date.now() - t0, 'ms');
      } catch (e) { bad(label + ': ' + String(e).slice(0, 180)); } finally { await ctx.close(); }
    }
  } finally { fs.rmSync(dist, { recursive: true, force: true }); }
  if (!out.fails.length) out.oks.push('2.0 K ABC units 2-3 route: ' + D.length + ' lesson doors, each played to the end over the real lesson at 1366 and 390, all right (3 stars) and with 2 misses (2 kind fixes, then Mendy shows the way, ' + helped + ' times), Next back to the lesson: ' + plays + ' plays');
  return out;
};
