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
  /* ---------- 1. the bank ---------- */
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
  /* the Sky Line's cables (G-CABLE 2026-12-23): every job's three cables hold the right answer once and two near misses that judge()
     calls wrong; the right cable's place is spread (a third each), never a cycle; always-left, always-middle or always-right cannot pass */
  { const pos = [0, 0, 0], kinds = {}; let n = 0, run = 0, prev = -1, longest = 0, same = 0, longestRight = 0, shortRight = 0, numeric = 0;
    for (let r = 0; r < 400; r++) for (const l of B.levels) for (let k = 0; k < l.jobs; k++) { const e = B.make(l.id, k), d = B.deal(e), tt = l.id + '#' + k + ' ' + e.kind;
      const rights = d.vals.map(v => B.judge(e, B.val(e, v)).ok); if (rights.filter(Boolean).length !== 1 || new Set(d.vals).size !== 3) { bad.push(tt + ': cables ' + JSON.stringify(d.vals)); continue; }
      if (d.show.some(s => !s || s.length > 9)) bad.push(tt + ': a plaque too long ' + JSON.stringify(d.show));
      if (e.kind === 'cmp') { if (d.vals.join('') !== '<=>') bad.push(tt + ': the signs out of order'); continue; }
      { const nv = v => /:/.test(v) ? (+v.split(':')[0] % 12) * 60 + +v.split(':')[1] : +v, vs = d.vals.map(nv), rk = [...vs].sort((x, y) => x - y).indexOf(vs[rights.indexOf(true)]); (kinds[e.kind] = kinds[e.kind] || [0, 0, 0])[rk]++; }
      if (/:/.test(d.vals[0])) { const hm = v => v.split(':'), at0 = rights.indexOf(true), t = d.vals;
        /* rev6: no sharing rule picks the right time (the one in the middle, sharing most, sharing least) */
        const sc = t.map((v, i) => t.reduce((a, w, j) => a + (i !== j && hm(v)[0] === hm(w)[0]) + (i !== j && hm(v)[1] === hm(w)[1]), 0) + Math.random() * 0.5);
        let mid = -1; for (let i = 0; i < 3; i++) { const a = hm(t[i]), b = hm(t[(i + 1) % 3]), c = hm(t[(i + 2) % 3]); if ((a[0] === b[0] && a[1] === c[1]) || (a[0] === c[0] && a[1] === b[1])) mid = i; }
        const g = (kinds.clock = kinds.clock || { n: 0, mid: 0, most: 0, least: 0 }); g.n++; if (mid === at0) g.mid++; if (sc.indexOf(Math.max(...sc)) === at0) g.most++; if (sc.indexOf(Math.min(...sc)) === at0) g.least++; }
      const at = rights.indexOf(true); pos[at]++; n++; run = at === prev ? run + 1 : 1; prev = at; if (run > longest) longest = run;
      if (/^\d+$/.test(d.vals[at])) { numeric++; const lens = d.vals.map(v => v.length); if (lens[at] > Math.max(...lens.filter((x, i) => i !== at))) longestRight++; if (lens[at] < Math.min(...lens.filter((x, i) => i !== at))) shortRight++; } }
    pos.forEach((c, i) => { if (c / n < 0.28 || c / n > 0.39) bad.push('the right cable is ' + ['left', 'middle', 'right'][i] + ' in ' + Math.round(100 * c / n) + '% of jobs'); });
    if (longest > 3) bad.push('the right cable was in the same place ' + longest + ' times running');
    if (longestRight / numeric > 0.5) bad.push('the longest number is the right one in ' + Math.round(100 * longestRight / numeric) + '% of jobs');
    if (shortRight / numeric > 0.5) bad.push('the shortest number is the right one in ' + Math.round(100 * shortRight / numeric) + '% of jobs');
    const clk = kinds.clock; delete kinds.clock;
    if (clk) ['mid', 'most', 'least'].forEach(k => { if (clk[k] / clk.n > 0.45) bad.push('watch jobs: the time that ' + { mid: 'shares its hour with one and its minutes with the other', most: 'shares the most', least: 'shares the least' }[k] + ' is right in ' + Math.round(100 * clk[k] / clk.n) + '%'); });
    Object.keys(kinds).forEach(k => { const c = kinds[k], tt = c[0] + c[1] + c[2]; c.forEach((x, i) => { if (x / tt > 0.45) bad.push(k + ' jobs: the right answer is the ' + ['smallest', 'middle', 'largest'][i] + ' of the three in ' + Math.round(100 * x / tt) + '%'); }); });
    out.cables = 'right cable left/middle/right ' + pos.map(c => Math.round(100 * c / n) + '%').join('/') + ', longest run ' + longest + ', longest number right ' + Math.round(100 * longestRight / numeric) + '%, shortest number right ' + Math.round(100 * shortRight / numeric) + '%; by size the right one is never over 45% smallest, middle or largest (' + Object.keys(kinds).length + ' job kinds); watch times: no sharing rule over 45% (middle ' + Math.round(100 * clk.mid / clk.n) + '%, most ' + Math.round(100 * clk.most / clk.n) + '%, least ' + Math.round(100 * clk.least / clk.n) + '%)'; }
  if (bad.length) out.fails.push('Cable Car bank: ' + bad.length + ' problems: ' + [...new Set(bad)].slice(0, 5).join('; '));
  else out.oks.push('Cable Car bank: ' + B.levels.length + ' stops, 300 rounds of every job: every answer worked twice, one watch setting right, the lesson\'s mistakes named; the Sky Line cables: ' + out.cables);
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
  try {
    const { ctx, pg, errs } = await page(1366, 768, 'games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,T2,T3&from=lesson&flat=1');
    await pg.click('#go'); let s = await ready(pg);
    if (s.R.path.join() !== 'T1,T2,T3' || s.R.lv !== 'T1') throw new Error('opened ' + JSON.stringify(s.R));
    /* the same slip twice: off by 5 minutes on the first job, twice */
    let taught = false, missBar = false, back = false;
    for (let i = 0; i < 2; i++) {
      s = await ready(pg); await pg.evaluate(v => window.__cable.send(v), wrong5(s, ''));
      await pg.waitForSelector('.gk-miss', { timeout: 5000 }); missBar = true; await pg.click('.gk-miss .gk-gotit');
    }
    await pg.waitForSelector('.cc-teach li.on', { timeout: 5000 }).then(() => { taught = true; }).catch(() => {});
    back = !!(await pg.$('.cc-teach .cc-back'));
    if (!taught || !back) out.fails.push('Cable Car: the same slip twice did not open the teaching with "Back to the lesson" (teach ' + taught + ', back ' + back + ')');
    if (taught) await pg.click('.cc-teach .st-go');
    for (let n = 0; n < 60; n++) {
      s = await ready(pg); if (s.end) break;
      if (s.payoff) { await pg.click('.gk-pay .st-go'); await pg.waitForTimeout(300); continue; }
      if (s.move) { await pg.click('.cc-move .st-go'); continue; }
      if (s.teach) { await pg.click('.cc-teach .st-go'); continue; }
      if (s.miss) { await pg.click('.gk-miss .gk-gotit'); continue; }
      const seq = s.seq; await pg.evaluate(() => window.__cable.send(window.__cable.right()));
      await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.end || x.move || x.payoff; }, seq, { timeout: 10000 });
    }
    s = await st(pg); const stage = await pg.evaluate(() => STAGE.state()), wide = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    const gold = await pg.textContent('.cc-end #go').catch(() => '');
    if (!s.end || gold !== 'Back to the lesson') out.fails.push('Cable Car: the trip did not end on the end card with "Back to the lesson" (' + gold + ')');
    else { await pg.click('.cc-end #go'); if (await pg.evaluate(() => window.__half) !== 1) out.fails.push('Cable Car: "Back to the lesson" did not post half-done'); }
    if (stage.firstTry < 18 || stage.cents !== stage.firstTry * 2 + stage.bonuses * 20) out.fails.push('Cable Car: pay ' + JSON.stringify(stage));
    if (wide) out.fails.push('Cable Car: wider than the screen at 1366');
    const kw = await pg.evaluate(() => GKIT.warnings); if (kw.length) out.fails.push('Cable Car: game kit warnings: ' + kw.slice(0, 2).join(' | '));
    if (errs.length) out.fails.push('Cable Car: page errors: ' + errs.slice(0, 3).join(' | '));
    if (!out.fails.length) out.oks.push('Cable Car 1366: time3\'s trip T1-T3, the same slip twice opens the teaching with "Back to the lesson", ' + stage.firstTry + ' first-try jobs paid (preview), payoff, end card, half-done');
    await ctx.close();
  } catch (e) { out.fails.push('Cable Car 1366: ' + String(e).slice(0, 240)); }
  /* 2b. the units trip at 390: a miss keeps the question and the bar on screen */
  try {
    const { ctx, pg, errs } = await page(390, 844, 'games/cable-car/index.html?skill=MATH.MEAS.L05.01&lv=U1,U2&from=lesson&flat=1');
    await pg.click('#go'); let s = await ready(pg); const f0 = [];
    for (let n = 0; n < 3; n++) { s = await ready(pg); const seq = s.seq; await pg.evaluate(() => window.__cable.send(window.__cable.right())); await pg.waitForFunction(q => window.__cable.state().seq !== q, seq, { timeout: 10000 }); }
    s = await ready(pg); await pg.evaluate(() => window.__cable.send('1')); await pg.waitForSelector('.gk-miss', { timeout: 5000 }); await pg.waitForTimeout(700);
    const box = await pg.evaluate(() => { const h = document.querySelector('.cc-card h1').getBoundingClientRect(), b = document.querySelector('.gk-miss').getBoundingClientRect(), g = document.querySelector('.gk-gotit').getBoundingClientRect();
      return { h1top: h.top, h1bottom: h.bottom, barTop: b.top, barBottom: b.bottom, gotit: g.bottom <= innerHeight && g.top >= 0, wide: document.documentElement.scrollWidth > innerWidth + 1 }; });
    if (box.h1top < box.barBottom && box.h1bottom > box.barTop) f0.push('the miss bar covers the question ' + JSON.stringify(box));
    if (!box.gotit) f0.push('Got it is off the screen'); if (box.wide) f0.push('wider than the screen');
    if (errs.length) f0.push('page errors: ' + errs.slice(0, 2).join(' | '));
    if (f0.length) out.fails.push('Cable Car 390: ' + f0.join('; ')); else out.oks.push('Cable Car 390: unit3\'s trip U1-U2, 3 jobs right and a miss: the question and the Got it bar both on screen');
    await ctx.close();
  } catch (e) { out.fails.push('Cable Car 390: ' + String(e).slice(0, 240)); }
  /* 2d. G-CABLE (12-22): keyboard play, the compare in two steps, and the ride between two stops (its job, then the next stop) */
  try {
    const { ctx, pg, errs } = await page(1366, 768, 'games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,U2&from=lesson&flat=1');
    await pg.click('#go'); const f = []; let s, keySet = false, cmpSteps = false, rode = false, rideJob = false, arrived = false;
    const tot = (h, m) => (h % 12) * 60 + m;
    for (let n = 0; n < 40 && !(keySet && cmpSteps && arrived); n++) {
      s = await ready(pg);
      if (s.move) { arrived = rode && rideJob; await pg.click('.cc-move .st-go'); continue; }
      if (s.payoff || s.end) break;
      if (s.miss) { await pg.click('.gk-miss .gk-gotit'); continue; }
      if (s.ride) { rode = true; rideJob = !!s.cur && s.armed; }
      const seq = s.seq, c = s.cur;
      if (c.kind === 'set' && !keySet) {   /* the watch by keyboard: Shift+arrow 5 minutes, arrow 1 minute, Enter sets */
        let d = ((tot(c.h, c.m) - tot(c.sh, c.sm)) % 720 + 720) % 720; const back = d > 360; if (back) d = 720 - d;
        const k = back ? 'ArrowDown' : 'ArrowUp';
        for (let i = 0; i < Math.floor(d / 5); i++) await pg.keyboard.press('Shift+' + k);
        for (let i = 0; i < d % 5; i++) await pg.keyboard.press(k);
        await pg.keyboard.press('Enter');
        await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.miss || x.move; }, seq, { timeout: 10000 });
        if ((await st(pg)).miss) f.push('the watch set by keyboard was judged wrong'); keySet = true; continue;
      }
      if (c.kind === 'cmp' && s.step === 1) {   /* step 1: he types the small-unit amount (keyboard digits, Enter); step 2: the strip, then a sign key */
        for (const ch of String(await pg.evaluate(() => window.__cable.right()))) await pg.keyboard.press(ch);
        await pg.keyboard.press('Enter');
        await pg.waitForFunction(() => window.__cable.state().step === 2 && window.__cable.state().armed, null, { timeout: 8000 });
        const bars = await pg.$$eval('.cc-strip .cc-bar', b => b.length);
        if (bars !== 2) f.push('the compare strip shows ' + bars + ' bars');
        await pg.keyboard.press(c.ans === '<' ? '<' : c.ans === '>' ? '>' : '=');
        await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.miss || x.move; }, s.seq + 1, { timeout: 10000 });
        if ((await st(pg)).miss) f.push('the compare by keyboard was judged wrong'); cmpSteps = true; continue;
      }
      await pg.evaluate(() => window.__cable.send(window.__cable.right()));
      await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.end || x.move || x.payoff; }, seq, { timeout: 15000 });
    }
    if (!keySet) f.push('no set job was played by keyboard'); if (!cmpSteps) f.push('no compare was played in two steps');
    if (!arrived) f.push('the ride between stops did not stop for its job and then arrive (rode ' + rode + ', job ' + rideJob + ')');
    const cover = await pg.evaluate(() => { const b = document.querySelector('.cc-bubble'), c = document.querySelector('.cc-card'); if (!b || !c) return false;
      const x = b.getBoundingClientRect(), y = c.getBoundingClientRect(); return x.left < y.right && x.right > y.left && x.top < y.bottom && x.bottom > y.top; });
    if (cover) f.push('Rebbe\'s bubble covers the job card');
    if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
    if (f.length) out.fails.push('Cable Car G-CABLE: ' + f.join('; ')); else out.oks.push('Cable Car G-CABLE 1366: the watch set by arrow keys and Enter, a compare in two steps (type the small unit, then the strip and a sign key), the ride stops for one job and arrives at the next stop');
    await ctx.close();
  } catch (e) { out.fails.push('Cable Car G-CABLE: ' + String(e).slice(0, 240)); }
  /* 2e. THE SKY LINE (G-CABLE, GAME LOOP FIRST 2026-12-23): he pilots the car; the cable he is on at the switch tower is his answer.
     Played with a WebGL browser at 1366 and 390: three plaques, exactly one right, big enough to read; the car WAITS at the tower until
     he presses Go (no clock on his thinking); the right cable counts; a wrong cable is a miss with the why line and nothing taken away;
     a station docks and shows the watch card; no plaque under the job panel; no page errors. */
  try {
    const { chromium } = require('playwright'); const gb = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const f = [], notes = [];
    for (const [W, H] of [[1366, 768], [390, 844]]) {
      const ctx = await gb.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }), errs = [];
      await ctx.route('**/*', r => { const u = new URL(r.request().url());
        if (u.host === 'v2.test') { const fp = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fp.startsWith(dist) && fs.existsSync(fp) && fs.statSync(fp).isFile()) return r.fulfill({ body: fs.readFileSync(fp), contentType: TYPES[path.extname(fp)] || 'application/octet-stream' }); }
        return r.abort(); });
      await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.CC_SPEED = 3; localStorage.setItem('cc-seen', '1'); });
      const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(e.message));
      await pg.goto('http://v2.test/games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1&from=lesson'); await pg.waitForFunction(() => window.__cable && document.querySelector('#go') && window.CCRUN && (window.CCRUN.ready || window.CCRUN.failed), null, { timeout: 30000 });
      if (await pg.evaluate(() => window.CCRUN.failed)) { notes.push(W + ': no WebGL in this browser, card game played'); await ctx.close(); continue; }
      await pg.click('#go');
      const gate = () => pg.waitForFunction(() => { const c = window.__cable.state(); return c.armed && c.cur && c.cur.gate && window.__cable.sky() && window.__cable.sky().gstate === 'open'; }, null, { timeout: 30000 });
      let rights = 0, waited = false, missOk = false, station = false;
      for (let n = 0; n < 6 && !(rights >= 2 && missOk && station); n++) {
        const s0 = await pg.evaluate(() => window.__cable.state());
        if (s0.cur && s0.cur.station && !s0.cur.gate) {   /* a station: the car docks, then the card */
          await pg.waitForSelector('.cc-card', { timeout: 30000 }); station = !!(await pg.$('.cc-card .cc-watch, .cc-card .cc-fill, .cc-card .cc-pad'));
          await pg.evaluate(() => window.__cable.send(window.__cable.right())); await pg.waitForFunction(q => window.__cable.state().seq !== q, s0.seq, { timeout: 30000 }); continue; }
        await gate(); const g = await pg.evaluate(() => { const c = window.__cable.state(), tags = [...document.querySelectorAll('.cr-tag')], panel = document.querySelector('.cr-job').getBoundingClientRect();
          return { vals: c.cur.vals, lane: window.__cable.lane(), seq: c.seq, kind: c.cur.kind, misses: c.R.misses, panel: [panel.left, panel.top, panel.right, panel.bottom] }; });
        if (!g.vals || g.vals.length !== 3 || new Set(g.vals).size !== 3 || g.lane < 0) f.push(W + ': a gate without three different answers and one right (' + JSON.stringify(g.vals) + ')');
        /* wait for the tower: the car stops there until Go */
        await pg.waitForFunction(() => { const s = window.__cable.sky(); return s.wait > 0.8 || s.gstate !== 'open'; }, null, { timeout: 30000 });
        const sw = await pg.evaluate(() => { const s = window.__cable.sky(), tags = [...document.querySelectorAll('.cr-tag')].map(t => t.getBoundingClientRect()); return { s, tags: tags.map(r => [r.left, r.top, r.right, r.bottom, r.height]) }; });
        if (sw.s.gstate === 'open' && sw.s.v === 0) waited = true; else f.push(W + ': the car did not wait at the tower (' + JSON.stringify(sw.s).slice(0, 120) + ')');
        const minH = W > 700 ? 48 : 34; sw.tags.forEach((t, i) => { if (t[4] < minH) f.push(W + ': plaque ' + i + ' is ' + Math.round(t[4]) + ' px tall (at least ' + minH + ')');
          if (t[0] < 0 || t[2] > W || t[1] < 0 || t[3] > H) f.push(W + ': plaque ' + i + ' off the screen');
          if (!(t[2] < g.panel[0] || t[0] > g.panel[2] || t[3] < g.panel[1] || t[1] > g.panel[3])) f.push(W + ': plaque ' + i + ' under the job panel'); });
        const wrong = rights >= 1 && !missOk, lane = wrong ? (g.lane + 1) % 3 : g.lane;
        await pg.evaluate(l => window.__cable.drive({ lane: l, armed: true }), lane);
        await pg.waitForFunction(q => { const c = window.__cable.state(); return c.seq !== q || c.miss; }, g.seq, { timeout: 30000 });
        await pg.evaluate(() => window.__cable.drive(null));
        const a = await pg.evaluate(() => { const c = window.__cable.state(), jar = document.querySelector('.st-jar, .st-money, [class*="jar"]'); return { miss: c.miss, misses: c.R.misses, line: (document.querySelector('.gk-missline') || {}).textContent || '', right: !!document.querySelector('.cr-right') }; });
        if (wrong) { if (!a.miss || a.misses !== g.misses + 1 || !a.line || !a.right) f.push(W + ': a wrong cable did not show the miss, its line and the right answer (' + JSON.stringify(a) + ')'); else missOk = true;
          await pg.click('.gk-miss .gk-gotit').catch(() => pg.click('.gk-miss button:last-child')); }
        else if (a.miss) f.push(W + ': the right cable (' + g.vals[g.lane] + ') was judged wrong'); else rights++;
      }
      if (!waited) f.push(W + ': never saw the car wait at the tower'); if (rights < 2) f.push(W + ': only ' + rights + ' right cables counted'); if (!missOk) f.push(W + ': no miss checked');
      if (W > 700 && !station) notes.push('1366: no station in this run');
      const m = await pg.evaluate(() => window.__cable.meter()); notes.push(W + ': ' + m.fps + ' fps in this software-GL test browser (not a Chromebook number)');
      if (errs.length) f.push(W + ': page errors: ' + errs.slice(0, 2).join(' | '));
      await ctx.close();
    }
    await gb.close();
    if (f.length) out.fails.push('Cable Car Sky Line: ' + [...new Set(f)].slice(0, 6).join('; ')); else out.oks.push('Cable Car Sky Line: three plaques, one right, 48 px+ (34 on a phone), never under the job panel; the car waits at the tower until Go; right cables count; a wrong cable shows the miss, its line and the right answer; a station docks with its card. ' + notes.join('; '));
  } catch (e) { out.fails.push('Cable Car Sky Line: ' + String(e).slice(0, 240)); }
  /* 2c. played on its own: the story, then the map */
  try {
    const { ctx, pg, errs } = await page(1366, 768, 'games/cable-car/index.html');
    await pg.click('#go'); await pg.waitForSelector('.gk-open', { timeout: 5000 }); await pg.click('.gk-open .gk-skip').catch(() => {});
    await pg.waitForSelector('.cc-map', { timeout: 15000 });
    const m = await pg.evaluate(() => [...document.querySelectorAll('.cc-stop')].map(b => b.dataset.lv + (b.disabled ? '-' : '+')).join(' '));
    if (m !== 'T1+ T2- T3- U1+ U2- U3+ U4- U5- FN-') out.fails.push('Cable Car map: ' + m);
    else out.oks.push('Cable Car map: the story, then 9 stops; T1, U1 and U3 open, the last cable car locked');
    if (errs.length) out.fails.push('Cable Car map: page errors: ' + errs.slice(0, 2).join(' | '));
    await ctx.close();
  } catch (e) { out.fails.push('Cable Car map: ' + String(e).slice(0, 240)); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); })();
