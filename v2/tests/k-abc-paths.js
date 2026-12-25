/* 2.0 TEST (v2/tests/, run by tests/run.js): Kindergarten ABC, THE WAY IN (FIX-KABC-TESTS, 2026-12-24).
   Since 11-30 the K ABC page shows only the calm letter rows; the unit games (v2/app/k-abc/units/u*.js) open from the Kindergarten
   reading lessons (games/half.js, "On to <game>"), and inside a lesson the game's Home and Next go back to the lesson.
   1. Every lesson door into K ABC, at Chromebook size and phone size, on the real lesson page: the game opens over the lesson
      (HALF.open, the same call the lesson's gold button makes), it is the game the door names, it starts (no error screen), its Next
      button is on the screen, and Next brings him back to the lesson (the game closes; the lesson is still there).
   2. Every game a unit keeps (its ORDER) has a way in: a lesson door, or it is listed in RETIRED with who approved it. A game with
      no way in fails here, so the unit tests never count a game no student can reach.
   3. (G-KABC 12-25) THE REAL BUTTON: every door opens the way the lesson's gold button does (HALF.open(HALF.pick(lesson, the lesson's own
      game))), not the map line alone, so a door that only works in the test fails here. Each lesson's MORE games (the returning route:
      first time his lesson's own game, then each time he comes back the next one for the same skill) are doors too, each opened on its
      turn; the first door and the first more-door of each unit are played to the end, and Next brings him back. One lesson is walked new
      then returning (own game, each more game in order, own game again), with Next by keyboard (Enter) and by touch (a tap on a phone).
   Returns { fails, oks }. */
const path = require('path'), fs = require('fs');
const { open, build, play } = require('./k-abc-unit1.js');
const R = path.join(__dirname, '..', '..'), APP = path.join(R, 'v2', 'app');
/* games taken out on purpose: { 'u1:paths': 'approved by <name>, <date>, <where>' }. Empty: nobody has approved retiring a game. */
const RETIRED = {};
const doorId = d => d.lesson + (d.turn ? '#' + d.turn : '');
/* FIX-KABC-R25-STALL (run 8 shard 10: 'k-read/r25 at 1366: #end.on 30 s'): open() aborts the voice server, so every line falls to the device voice; on GitHub's
   runners that voice never answers, each line waits its whole fallback timer (letters x 85 ms + 2.5 s) and a full game took longer than play()'s 240 s
   (the same door: 124 s here, 364 s with a silent device voice). A steady stand-in device voice (a short pause, then "done", as a working voice does)
   makes the walk the same on every machine. The door, the game, every move and every check are unchanged. */
const steadyVoice = ctx => ctx.addInitScript(() => { try { const ss = window.speechSynthesis; if (!ss) return; let tm = [];
  ss.speak = u => { tm.push(setTimeout(() => { if (u && u.onend) u.onend({}); }, 200 + 20 * String((u && u.text) || '').length)); };
  ss.cancel = () => { tm.forEach(clearTimeout); tm = []; }; } catch (e) {} });
/* where the game stood when it did not end (so a run names the round and step, not only the 30 s wait for the end screen) */
const stood = async (fr, t0) => { try { return ' [' + await fr.evaluate(() => { const a = window.__abc || {}; return 'game ' + a.name + ' round ' + a.round + ' step ' + a.step; }) + ', ' + Math.round((Date.now() - t0) / 1000) + ' s]'; } catch (e) { return ''; } };
function doorsAndOrders() {
  const win = { location: { pathname: '/', search: '' } }; new Function('window', 'location', fs.readFileSync(path.join(APP, 'games', 'half.js'), 'utf8'))(win, win.location);
  const doors = [];
  Object.keys(win.HALF.map).forEach(lesson => { const h = win.HALF.map[lesson], m = h && h.page && h.page.match(/\/k-abc\/play\.html\?u=([a-z0-9]+)&g=([a-z0-9-]+)/); if (m) doors.push({ lesson, u: m[1], g: m[2], turn: 0 });
    if (m) (h.more || []).forEach((pg, i) => { const x = pg.match(/\/k-abc\/play\.html\?u=([a-z0-9]+)&g=([a-z0-9-]+)/); if (x) doors.push({ lesson, u: x[1], g: x[2], turn: i + 1 }); }); });
  const orders = {};
  fs.readdirSync(path.join(APP, 'k-abc', 'units')).forEach(f => { const m = f.match(/^u([a-z0-9]+)\.js$/); if (!m) return;
    const om = fs.readFileSync(path.join(APP, 'k-abc', 'units', f), 'utf8').match(/ORDER\s*=\s*\[([^\]]*)\]/);
    if (om) orders[m[1]] = (om[1].match(/'([a-z0-9-]+)'/g) || []).map(x => x.slice(1, -1)); });
  return { doors, orders };
}
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 K ABC way in: ' + m);
  const { doors, orders } = doorsAndOrders();
  /* FIX-KABC-PATHS-SPLIT (run 7: 'did not end in 70 minutes'): tests/v2shard.js shares the doors out over the shards (KPATHONLY, like G2ONLY);
     every door is still walked at both sizes by exactly one shard; the unit checks and the new-then-returning walk run in the share that holds 'returning'. */
  const share = process.env.KPATHONLY ? new Set(process.env.KPATHONLY.split(',')) : null, mine = d => !share || share.has(doorId(d)), whole = !share || share.has('returning');
  /* 2. every game a unit keeps has a way in */
  const noWay = [];
  Object.keys(orders).forEach(u => orders[u].forEach(g => { if (!doors.some(d => d.u === u && d.g === g) && !RETIRED['u' + u + ':' + g]) noWay.push('u' + u + ':' + g); }));
  if (whole && noWay.length) bad(noWay.length + ' unit games have no way in (no lesson door, not approved as retired), so no student can reach them: ' + noWay.join(', '));
  if (whole) doors.forEach(d => { if (!orders[d.u] || orders[d.u].indexOf(d.g) < 0) bad(d.lesson + ' opens K ABC unit ' + d.u + ' game ' + d.g + ', which the unit does not have'); });
  /* 1. every lesson door, both sizes, on the real lesson page */
  const full = new Set(); Object.keys(orders).forEach(u => { const d = doors.find(x => x.u === u && !x.turn), e = doors.find(x => x.u === u && x.turn); if (d) full.add(d); if (e) full.add(e); });
  const dist = build(); let walked = 0;
  try {
    const only = (process.env.KPATH_N ? doors.slice(0, +process.env.KPATH_N) : doors).filter(mine);
    for (const [w, h] of [[1366, 768], [390, 844]]) for (const d of only) { const t0 = Date.now();
      const page = '/' + d.lesson + '.html';
      if (!fs.existsSync(path.join(dist, d.lesson + '.html'))) { bad(d.lesson + ': the lesson page ' + page + ' is not in the built site'); continue; }
      const { ctx, pg, errs } = await open(browser, dist, w, h, page + '?nomoney=1');
      try {
        await steadyVoice(ctx);
        await pg.waitForFunction(() => window.HALF && typeof window.HALF.open === 'function', null, { timeout: 20000 });
        await pg.waitForFunction(() => window.PV && window.PV.L, null, { timeout: 20000 });
        const shut = await pg.evaluate(([k, t]) => new Promise(res => { window.__shut = 0; if (t) localStorage.setItem('tl2-more', JSON.stringify({ [k]: t }));
          const ok = window.HALF.open(window.HALF.pick(k, window.PV.L.game), () => { window.__shut = 1; }); res(ok); }), [d.lesson, d.turn]);   /* the lesson's own button (pv.js PV.half) */
        if (!shut) { bad(d.lesson + ' at ' + w + ': the lesson has no game to open'); continue; }
        const fr = await (await pg.waitForSelector('.half-game iframe', { timeout: 15000 })).contentFrame();
        await fr.waitForFunction(() => window.__abc && (window.__abc.ready || /nogl|nounit|nogame/.test(window.__abc.name)), null, { timeout: 60000, polling: 100 });
        const st = await fr.evaluate(() => ({ name: window.__abc.name, url: location.search }));
        if (/nogl|nounit|nogame/.test(st.name)) { bad(d.lesson + ' at ' + w + ': the game did not start (' + st.name + ')'); continue; }
        if (!new RegExp('[?&]u=' + d.u + '&g=' + d.g + '(&|$)').test(st.url)) bad(d.lesson + (d.turn ? ' (coming back, turn ' + d.turn + ')' : '') + ' at ' + w + ': opened ' + st.url + ' (should be unit ' + d.u + ' game ' + d.g + ')');
        if (!full.has(d)) { walked++; continue; }   /* the other doors: the right game opens over the lesson and starts */
        /* the first door of each unit: he plays the game to its end (the same player the unit tests use), and Next on the end screen takes him back */
        const fpg = new Proxy(fr, { get: (t, k) => (k === 'mouse' ? pg.mouse : k === 'keyboard' ? pg.keyboard : typeof t[k] === 'function' ? t[k].bind(t) : t[k]) });
        const tp = Date.now(); try { await play(fpg, { limit: 240000 }); } catch (e) { throw new Error(String(e && e.message || e).split('\n')[0] + await stood(fr, tp)); }
        const nx = await fr.$('#end.on #next'), box = nx && await nx.boundingBox();
        if (!box || box.x < 0 || box.y < 0 || box.x + box.width > w || box.y + box.height > h) { bad(d.lesson + ' at ' + w + ': the Next button is not on the end screen'); continue; }
        await nx.click({ force: true });   /* it bobs, so it is never "still" */
        await pg.waitForFunction(() => window.__shut === 1 && !document.querySelector('.half-game'), null, { timeout: 10000 }).catch(() => bad(d.lesson + ' at ' + w + ': Next did not bring him back to the lesson'));
        errs.forEach(e => bad(d.lesson + ' at ' + w + ': page error: ' + e));
        walked++; if (process.env.KPATH_N) console.log('walk', d.lesson, w, Date.now() - t0, 'ms');
      } catch (e) { bad(d.lesson + ' at ' + w + ': ' + String(e).slice(0, 160)); } finally { await ctx.close(); }
    }
    /* 3. new, then returning: one lesson with more games, in one browser, opened again and again by its own button */
    const rl = Object.keys(doors.reduce((a, d) => (d.turn && (a[d.lesson] = 1), a), {}))[0], seq = doors.filter(d => d.lesson === rl).sort((a, b) => a.turn - b.turn);
    if (rl && whole) for (const [w, h, how] of [[1366, 768, 'key'], [390, 844, 'touch']]) {
      const { ctx, pg, errs } = await open(browser, dist, w, h, '/' + rl + '.html?nomoney=1', how === 'touch' ? { hasTouch: true, isMobile: true } : undefined);
      try {
        await steadyVoice(ctx);
        await pg.waitForFunction(() => window.HALF && window.PV && window.PV.L, null, { timeout: 20000 });
        for (const d of seq.concat([seq[0]])) {
          await pg.evaluate(k => { window.__shut = 0; window.HALF.open(window.HALF.pick(k, window.PV.L.game), () => { window.__shut = 1; }); }, rl);
          const fr = await (await pg.waitForSelector('.half-game iframe', { timeout: 15000 })).contentFrame();
          await fr.waitForFunction(() => window.__abc && (window.__abc.ready || /nogl|nounit|nogame/.test(window.__abc.name)), null, { timeout: 60000, polling: 100 });
          const url = await fr.evaluate(() => location.search);
          if (!new RegExp('[?&]u=' + d.u + '&g=' + d.g + '(&|$)').test(url)) bad(rl + ' at ' + w + ': visit ' + (d.turn + 1) + ' opened ' + url + ' (should be unit ' + d.u + ' game ' + d.g + ')');
          /* Next as a boy reaches it: Enter on the focused button (Chromebook), a finger tap (phone); the end button is the one he uses */
          await fr.evaluate(() => { const e = document.getElementById('end'); if (e) e.classList.add('on'); });
          if (how === 'key') { await fr.focus('#next'); await pg.keyboard.press('Enter'); }
          else { const b = await (await fr.$('#next')).boundingBox(); await pg.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); }
          await pg.waitForFunction(() => window.__shut === 1 && !document.querySelector('.half-game'), null, { timeout: 10000 }).catch(() => bad(rl + ' at ' + w + ': Next (' + how + ') did not bring him back to the lesson'));
        }
        errs.forEach(e => bad(rl + ' returning at ' + w + ': page error: ' + e));
      } catch (e) { bad(rl + ' returning at ' + w + ': ' + String(e).slice(0, 160)); } finally { await ctx.close(); }
    }
  } finally { fs.rmSync(dist, { recursive: true, force: true }); }
  if (!out.fails.length) out.oks.push('2.0 K ABC way in: ' + (share ? doors.filter(mine).length + ' of ' : '') + doors.length + ' lesson doors (each lesson\'s own game and its more games for coming back) open the right game over the lesson by the lesson\'s own button at 1366 and 390 (' + walked + ' walks); ' + [...full].filter(mine).length + ' of the ' + full.size + ' first doors of a unit played to the end at both sizes, Next on the end screen back to the lesson' + (whole ? '; every unit game has a way in; one lesson opened new, then again and again (coming back), by key at 1366 and touch at 390' : ''));
  else out.oks.push('2.0 K ABC way in: ' + walked + ' of ' + doors.filter(mine).length * 2 + ' lesson walks done');
  return out;
};
/* the shares tests/v2shard.js hands out: every door once, and 'returning' (the unit checks and the new-then-returning walk) */
module.exports.PARTS = (() => { try { return doorsAndOrders().doors.map(doorId).concat(['returning']); } catch (e) { return []; } })();
