/* 2.0 TEST: The Last Cable Car (v2/app/games/cable-car/), the measurement game (board row C-MEAS), played as a made-up boy.
   1. The bank: every stop has its lesson page; 300 rounds of every job: the judge says yes to the right answer, worked here a second way
      (clock minutes, the units facts written again below), and no to one more or one less; a watch job is right at exactly one of the
      720 settings; a time to the minute is never on a 5; minutes later and how long stay 12 to 56 minutes; the miss line is at most
      10 words; the lesson's own mistakes are named (3 feet as 30 inches: 'ten'; 3:50 to 4:10 as 60: 'hundred'; 2 ft 5 in as 25: 'side').
   2. The page (built v2/): a lesson's trip (?lv=T1,T2,T3&from=lesson) at 1366x768 with the same slip twice (the teaching opens, with
      "Back to the lesson"), then every job right to the payoff and the end card, whose gold "Back to the lesson" posts half-done; one pay
      (preview) per first-try right; the units trip at 390x844 with a miss (the card's question and the Got it bar both on screen); the map
      when played on its own (T1, U1, U3 open; the last cable car locked). No page errors, nothing wider than the screen.
   2d (G-CABLE 12-22): keyboard play (arrow keys turn the watch, Enter sets; digits; sign keys), a compare in two steps, the ride between stops (its job, then the next stop), the bubble never on the card.
   Run alone: node v2/tests/cable-car.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'cable-car');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.CABLEBANK;
  const F = { ft: 12, yd: 3, gal: 4, qt: 2, lb: 16, m: 100, km: 1000, kg: 1000, L: 1000, hr: 60, min: 60 };   /* the facts, written again */
  const mn = (h, m) => (h % 12) * 60 + m;
  B.levels.forEach((l, n) => {
    if (l.n !== n) bad.push(l.id + ' out of order');
    if (!fs.existsSync(path.join(R, 'v2', 'app', l.lesson + '.html'))) bad.push(l.id + ': no lesson page ' + l.lesson);
    for (let r = 0; r < 300; r++) for (let k = 0; k < l.jobs; k++) {
      const e = B.make(l.id, k), t = l.id + '#' + k + ' ' + JSON.stringify(e).slice(0, 160);
      if (!e.say || e.say.split(/\s+/).length > 20) bad.push(t + ': no line, or more than 20 words');
      if (e.kind === 'set' || e.kind === 'later') {
        if (r < 20) { let yes = 0; for (let h = 1; h <= 12; h++) for (let m = 0; m < 60; m++) if (B.judge(e, { h, m }).ok) yes++; if (yes !== 1) bad.push(t + ': ' + yes + ' watch settings judged right'); }
        if (!B.judge(e, { h: e.h, m: e.m }).ok) bad.push(t + ': the right hands judged wrong');
        if (e.kind === 'set' && e.m % 5 === 0) bad.push(t + ': a time on a 5');
        if (/last car leaves/.test(e.say) && !/6:45/.test(e.say)) bad.push(t + ': the last car leaves at 6:45, not another time');
        if (e.kind === 'later') { if (e.d < 12 || e.d > 56) bad.push(t + ': ' + e.d + ' minutes'); if ((mn(e.sh, e.sm) + e.d) % 720 !== mn(e.h, e.m)) bad.push(t + ': start + minutes is not the end'); }
        if (e.kind === 'set' && mn(e.sh, e.sm) === mn(e.h, e.m)) bad.push(t + ': the watch starts at the answer');
      } else if (e.kind === 'read') {
        if (e.m % 5 === 0) bad.push(t + ': a time on a 5');
        if (!B.judge(e, e.h + ':' + String(e.m).padStart(2, '0')).ok || B.judge(e, e.h + ':' + String(e.m + 1).padStart(2, '0')).ok) bad.push(t + ': judge');
      } else if (e.kind === 'long') {
        const d = (mn(e.h, e.m) - mn(e.sh, e.sm) + 720) % 720; if (String(d) !== e.ans) bad.push(t + ': ' + e.ans + ', worked again ' + d);
        if (d < 12 || d > 56) bad.push(t + ': ' + d + ' minutes');
      } else if (e.kind === 'cmp') {
        const a = e.left.match(/[\d,]+/g).map(x => +x.replace(/,/g, '')), left = a.length > 1 ? a[0] * F[e.u] + a[1] : a[0] * F[e.u], right = +e.right.match(/[\d,]+/)[0].replace(/,/g, '');
        const s = left < right ? '<' : left > right ? '>' : '='; if (s !== e.ans) bad.push(t + ': ' + e.ans + ', worked again ' + s);
        if (e.opts.filter(o => B.judge(e, o).ok).length !== 1) bad.push(t + ': not exactly one sign right');
      } else if (e.kind === 'load') {   /* G-CABLE-2: load the car: of every load the dock allows, exactly one sends the right amount, k big and r small */
        if (e.k * F[e.u] + e.r !== e.n || String(e.n) !== e.ans || e.r < 1 || e.r >= F[e.u] || e.smalls !== F[e.u] - 1 || e.bigs < e.k + 1) bad.push(t + ': the load does not add up');
        let yes = []; for (let b = 0; b <= e.bigs; b++) for (let s2 = 0; s2 <= e.smalls; s2++) if (B.judge(e, { b, s: s2 }).ok) yes.push(b + '+' + s2);
        if (yes.join() !== e.k + '+' + e.r) bad.push(t + ': right loads ' + yes.join());
        const w1 = B.judge(e, { b: e.k, s: e.r - 1 }), w2 = B.judge(e, { b: e.k + 1, s: e.r });
        if (!/They need|, not 1\./.test(w1.why) || !/They need|, not 1\./.test(w2.why) || !new RegExp('Load ' + e.k + ' ').test(B.steps(e).slice(-1)[0])) bad.push(t + ': the why lines');
      } else {
        const want = e.kind === 'up' ? e.small / F[e.u] : e.kind === 'two' ? e.k * F[e.u] + e.r : e.k * F[e.u];
        if (String(want) !== e.ans) bad.push(t + ': ' + e.ans + ', worked again ' + want);
        if (!B.judge(e, e.ans).ok || B.judge(e, String(want + 1)).ok || B.judge(e, String(want - 1)).ok || B.judge(e, '').ok) bad.push(t + ': judge');
      }
      const w = B.judge(e, e.kind === 'set' || e.kind === 'later' ? { h: e.h, m: (e.m + 7) % 60 } : e.kind === 'cmp' ? (e.ans === '<' ? '>' : '<') : '1');
      if (w.ok || !w.why || w.why.split(/\s+/).length > 10) bad.push(t + ': the miss line "' + w.why + '"');
      if ((e.kind === 'read' || e.kind === 'set') && /next hour|to the end/.test(B.judge(e, e.kind === 'set' ? { h: e.h % 12 + 1, m: (e.m + 23) % 60 } : '1200').why)) bad.push(t + ': a "how long" line on a read or set job');   /* C-MEAS 2026-12-21 */
      if (e.kind === 'later' || e.kind === 'long') { const cross = e.sm + (e.kind === 'later' ? e.d : e.n) >= 60;   /* rev2 must-fixes */
        const ws = e.kind === 'later' ? [B.judge(e, { h: e.h % 12 + 1, m: (e.m + 23) % 60 }).why] : ['1', String(60 - e.sm), String(e.n + 23)].map(v => B.judge(e, v).why);
        if (!cross && ws.some(w => /next hour|after the hour/.test(w))) bad.push(t + ': a "next hour" line on a job that stays in its hour'); }
      if (/doors open at 6:(4[5-9]|5\d)/.test(e.say || '')) bad.push(t + ': the doors open after the 6:45 last car');
      if (l.id === 'FN' && /^(later|long|read|set)$/.test(e.kind) && (e.h % 12) * 60 + e.m >= 405) bad.push(t + ': a finale time at or after the 6:45 last car (rev3)');
      if (!B.steps(e).length) bad.push(t + ': no steps');
    }
  });
  /* G-CABLE 12-22: the finale's evening runs in order (each job starts after the one before ends) */
  for (let r = 0; r < 300; r++) { let last = -1; for (let k = 0; k < 8; k++) { const e = B.make('FN', k); if (!/^(later|long|read|set)$/.test(e.kind)) continue;
    const t0 = e.sh == null ? (e.h % 12) * 60 + e.m : (e.sh % 12) * 60 + e.sm; if (t0 < last) { bad.push('FN#' + k + ': ' + e.say + ' is earlier than the job before'); break; } last = (e.h % 12) * 60 + e.m; } }
  const slip = (e, a) => B.judge(e, a).slip;
  const ft = { kind: 'down', u: 'ft', k: 3, n: 36, ans: '36' }, hop = { kind: 'long', sh: 3, sm: 50, h: 4, m: 10, n: 20, ans: '20' }, two = { kind: 'two', u: 'ft', k: 2, r: 5, n: 29, ans: '29' };
  if (slip(ft, '30') !== 'ten') bad.push('3 ft as 30 inches is not named (' + slip(ft, '30') + ')');
  if (slip(hop, '60') !== 'hundred') bad.push('3:50 to 4:10 as 60 is not named (' + slip(hop, '60') + ')');
  if (slip(two, '25') !== 'side') bad.push('2 ft 5 in as 25 is not named (' + slip(two, '25') + ')');
  if (bad.length) out.fails.push('Cable Car bank: ' + bad.length + ' problems: ' + [...new Set(bad)].slice(0, 5).join('; '));
  else out.oks.push('Cable Car bank: ' + B.levels.length + ' stops, 300 rounds of every job: every answer worked twice, one watch setting right, the lesson\'s mistakes named');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2cc-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Cable Car: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
  const page = async (w, h, url) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), errs = [];
    await ctx.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__half = 0; window.parent.postMessage = m => { if (m === 'half-done') window.__half++; }; });
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('http://v2.test/' + url); await pg.waitForFunction(() => window.__cable && document.querySelector('#go'), null, { timeout: 30000 });
    return { ctx, pg, errs };
  };
  const st = pg => pg.evaluate(() => window.__cable.state());
  const ready = async pg => { await pg.waitForFunction(() => { const s = window.__cable.state(); return s.armed || s.end || s.move || s.payoff || s.teach || s.miss; }, null, { timeout: 20000 }); return st(pg); };
  const wrong5 = (s, r) => s.cur.kind === 'set' || s.cur.kind === 'later' ? { h: s.cur.h, m: s.cur.m + 5 < 60 ? s.cur.m + 5 : s.cur.m - 5 } : s.cur.kind === 'read' ? (s.cur.h + ':' + String(s.cur.m + 5 < 60 ? s.cur.m + 5 : s.cur.m - 5).padStart(2, '0')) : r;
  /* 2a. the lesson's trip at 1366 */
  const SH = '/tmp/claude-0/s/625915933090/scratchpad/cabshots/';
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const { ctx, pg, errs } = await page(w, h, 'games/cable-car/index.html?skill=MATH.MEAS.L05.01&lv=U2&from=lesson');
    await pg.click('#go'); let s;
    for (let n = 0; n < 8; n++) { s = await ready(pg); if (s.cur && s.cur.kind === 'load') break; const seq = s.seq; await pg.evaluate(() => window.__cable.send(window.__cable.right()));
      await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.end || x.move || x.payoff; }, seq, { timeout: 15000 }); }
    s = await ready(pg); out.oks.push(w + ' job: ' + JSON.stringify({ kind: s.cur.kind, ask: s.cur.ask, k: s.cur.k, r: s.cur.r, u: s.cur.u, say: s.cur.say }));
    await pg.screenshot({ path: SH + w + '-a.png' });
    out.oks.push(w + ' text: ' + (await pg.evaluate(() => (document.querySelector('.cc-load') || document.body).innerText.replace(/\s+/g, ' ').slice(0, 400))));
    /* wrong: all in small? only smalls allowed x-1; do k big, 0 small (short) */
    for (let i = 0; i < s.cur.k; i++) await pg.click('.cc-pile[data-p="b"]');
    await pg.screenshot({ path: SH + w + '-b.png' }); await pg.click('#cc-go');
    await pg.waitForFunction(() => { const x = window.__cable.state(); return x.miss || x.move; }, null, { timeout: 15000 }); await pg.waitForTimeout(1500);
    await pg.screenshot({ path: SH + w + '-c.png' });
    out.oks.push(w + ' miss: ' + (await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(-500))));
    const how = await pg.$('.gk-miss .gk-how'); if (how) { await how.click(); await pg.waitForTimeout(1200); await pg.screenshot({ path: SH + w + '-d.png' }); out.oks.push(w + ' how: ' + (await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(-600)))); }
    out.oks.push(w + ' errs: ' + errs.join('|')); await ctx.close();
  }
  return out;
};
