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
   (2a, 2b and 2d play the old card game, ?card=1: its watch, keys, teaching and compare steps are the same code the Sky Line uses.)
   1b (THE SKY LINE, 2026-12-23): choices() for 4,000 jobs of every stop: three different boards, exactly one judged right, each slip named
      by the judge; the right board on each cable 25-42% of the time (always-top, always-middle or always-bottom cannot pass); a compare
      keeps < = > in order.
   2e (THE SKY LINE): T1 at 1366 driven like a boy (the robot steers to a cable): a right gate opens and the car speeds up; a wrong gate
      stops the car (it bumps, the true board turns green, the miss bar), and it rolls on after Got it; a tower stop for a set job (the car
      stops, the watch card, Enter sets); the station, the payoff, the end card with the crystals; 10 wrong gates take longer than 10 right
      ones; the 390 phone: boards on screen, apart, under the ask card; the controls on screen; no page errors.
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
  if (bad.length) out.fails.push('Cable Car bank: ' + bad.length + ' problems: ' + [...new Set(bad)].slice(0, 5).join('; '));
  else out.oks.push('Cable Car bank: ' + B.levels.length + ' stops, 300 rounds of every job: every answer worked twice, one watch setting right, the lesson\'s mistakes named');
  /* 1b. THE SKY LINE: the three platforms of a gate */
  { const cb = []; let n = 0; const lanes = {};
    B.levels.forEach((l) => { for (let r = 0; r < 4000; r++) { const e = B.make(l.id, r % l.jobs), js = e.kind === 'cmp' ? [B.conv(e), e] : [e];
      js.forEach((j) => { const c = B.choices(j); if (j.kind === 'set') { if (c) cb.push(l.id + ' set has boards'); return; }
        if (!c) { cb.push(l.id + ' ' + j.kind + ': no boards'); return; } n++;
        const okN = c.filter(x => x.ok).length, ts = new Set(c.map(x => x.t));
        if (c.length !== 3 || okN !== 1 || ts.size !== 3) cb.push(l.id + ' ' + j.kind + ': ' + c.map(x => x.t).join('/'));
        c.forEach((x) => { const jd = B.judge(j, x.v); if (jd.ok !== x.ok) cb.push(l.id + ' ' + j.kind + ' ' + x.t + ': the judge says ' + jd.ok); if (!x.ok && (!jd.slip || !jd.why)) cb.push(l.id + ' ' + x.t + ': slip not named'); });
        if (j.kind === 'cmp') { if (c.map(x => x.t).join('') !== '<=>') cb.push(l.id + ' compare out of order'); }
        else { const k = l.id; lanes[k] = lanes[k] || [0, 0, 0]; lanes[k][c.findIndex(x => x.ok)]++; } }); } });
    Object.keys(lanes).forEach((k) => { const a = lanes[k], t = a[0] + a[1] + a[2]; a.forEach((v, i) => { if (v / t < 0.25 || v / t > 0.42) cb.push(k + ': the right board on cable ' + i + ' ' + Math.round(100 * v / t) + '%'); }); });
    if (cb.length) out.fails.push('Cable Car Sky Line boards: ' + cb.length + ' problems: ' + [...new Set(cb)].slice(0, 5).join('; '));
    else out.oks.push('Cable Car Sky Line boards: ' + n + ' gates, each three different boards, one right, two named slips; the right board spread over the cables (' + Object.keys(lanes).map(k => k + ' ' + lanes[k].map(v => Math.round(100 * v / (lanes[k][0] + lanes[k][1] + lanes[k][2]))).join('/')).join(', ') + ')'); }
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
    const { ctx, pg, errs } = await page(1366, 768, 'games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,T2,T3&from=lesson&card=1');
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
    const { ctx, pg, errs } = await page(390, 844, 'games/cable-car/index.html?skill=MATH.MEAS.L05.01&lv=U1,U2&from=lesson&card=1');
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
    const { ctx, pg, errs } = await page(1366, 768, 'games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,U2&from=lesson&card=1');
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
  /* 2e. THE SKY LINE at 1366: drive T1 like a boy (the robot steers to a cable), right and wrong gates, the tower stop, to the end */
  const prep = async (pg, k) => { await pg.evaluate(() => localStorage.setItem('cc-seen', '1')); await pg.reload(); await pg.waitForFunction(() => window.__cable && document.querySelector('#go'), null, { timeout: 30000 });
    if (k) await pg.evaluate((k) => window.CCSKY.setTimeScale(k), k); };
  const skyRun = async (pg, plan) => {   /* plan(kind, n) -> 'right' | 'wrong'; returns what happened */
    const log = { gates: 0, rights: 0, wrongs: 0, bumps: 0, stopped: 0, tower: 0, towerCard: 0, boost: 0, missBars: 0, t0: Date.now(), n: 0, end: false };
    let lastKey = '';
    for (let i = 0; i < 1500; i++) {
      await pg.waitForTimeout(60);
      const s = await pg.evaluate(() => { const s = window.__cable.state(); return { key: s.seq + ':' + (s.cur && s.cur.step), armed: s.armed, kind: s.cur && (s.cur.step === 1 ? s.cur.conv.kind : s.cur.kind), sky: s.sky, docked: s.docked, miss: s.miss, teach: s.teach, payoff: s.payoff, move: s.move, end: s.end, card: !!document.querySelector('.cc-main .cc-card .cc-watch') }; });
      if (s.end) { log.end = true; break; }
      if (s.payoff) { await pg.click('.gk-pay .st-go').catch(() => {}); continue; }
      if (s.move) { await pg.click('.cc-move .st-go'); continue; }
      if (s.teach) { await pg.click('.cc-teach .st-go'); continue; }
      if (s.miss) { log.missBars++; if (s.sky && s.sky.mode === 'bump' && s.sky.v === 0) log.stopped++; await pg.click('.gk-miss .gk-gotit'); continue; }
      if (!s.armed || s.key === lastKey) continue; lastKey = s.key;
      const want = plan(s.kind, log.n++);
      if (s.kind === 'set') { log.tower++; if (s.docked && s.card) log.towerCard++;
        if (want === 'right') { await pg.evaluate(() => { const w = window.__cable.right(); window.__cable.send(w); }); } else await pg.evaluate(() => { const c = window.__cable.state().cur; window.__cable.send({ h: c.h, m: (c.m + 5) % 60 }); });
        if (want === 'right') log.rights++; else log.wrongs++; continue; }
      log.gates++;
      await pg.evaluate((w) => { const C = window.__cable; C.send(w === 'right' ? C.right() : C.wrongV()); }, want);
      if (want === 'right') log.rights++; else log.wrongs++;
      if (want === 'right') { const v0 = s.sky.v; await pg.waitForFunction((k) => { const z = window.__cable.state(); return z.seq + ':' + (z.cur && z.cur.step) !== k || z.end || z.payoff; }, s.key, { timeout: 30000 }).catch(() => {});
        const v1 = await pg.evaluate(() => (window.__cable.state().sky || {}).v || 0); if (v1 > v0) log.boost++; }
    }
    log.secs = (Date.now() - log.t0) / 1000; return log;
  };
  try {
    const { ctx, pg, errs } = await page(1366, 768, 'games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1&from=lesson');
    await prep(pg, 4);
    await pg.click('#go'); await pg.waitForFunction(() => { const s = window.__cable.state(); return s.sky && s.sky.gate; }, null, { timeout: 20000 });
    const f = [], s0 = await st(pg);
    if (!(s0.sky.laneY.length === 3 && s0.gate && s0.gate.length === 3)) f.push('no three cables and three boards');
    const ask = await pg.evaluate(() => { const a = document.querySelector('.ccs-ask .cc-card').getBoundingClientRect(), b = [...document.querySelectorAll('.ccs-board')].map(x => x.getBoundingClientRect()); return { askB: a.bottom, top: Math.min(...b.map(x => x.top)), n: b.length }; });
    if (ask.n !== 3 || ask.top < ask.askB) f.push('the boards are not under the ask card (' + JSON.stringify(ask) + ')');
    let wN = 0; const log = await skyRun(pg, (k, n) => (n >= 1 && k !== 'set' && wN < 2 ? (wN++, 'wrong') : 'right'));
    if (!log.end) f.push('did not reach the end card: ' + JSON.stringify(log));
    if (log.stopped < 1) f.push('a wrong gate did not stop the car');
    if (log.tower < 1 || log.towerCard < 1) f.push('no tower stop with the watch card (' + log.tower + ', ' + log.towerCard + ')');
    if (log.boost < 1) f.push('a right gate never sped the car up');
    const end = await pg.evaluate(() => (document.querySelector('.ccs-crys') || {}).textContent || '');
    if (!/Crystals: \d+/.test(end)) f.push('the end card has no crystals line');
    /* the wrong-on-purpose test: 10 wrong gates take longer than 10 right ones (fresh pages, the same speed) */
    const timed = async (how) => { const { ctx: c2, pg: p2 } = await page(1366, 768, 'games/cable-car/index.html?skill=MATH.MEAS.L05.01&lv=U1&from=lesson');
      await prep(p2, 4); await p2.click('#go');
      await p2.waitForFunction(() => { const s = window.__cable.state(); return s.sky && s.sky.gate; }, null, { timeout: 20000 });
      const t0 = Date.now(), s0 = await p2.evaluate(() => window.__cable.state().sky.s); let g = 0;
      const lg = await skyRun(p2, (k, n) => { g++; return how; });
      const s1 = await p2.evaluate(() => (window.__cable.state().sky || {}).s || 0); await c2.close(); return { ms: Date.now() - t0, gates: lg.gates, wrongs: lg.wrongs, end: lg.end };
    };
    const R10 = await timed('right'); const Wr = await (async () => { const { ctx: c3, pg: p3 } = await page(1366, 768, 'games/cable-car/index.html?skill=MATH.MEAS.L05.01&lv=U1&from=lesson');
      await prep(p3, 4); await p3.click('#go');
      await p3.waitForFunction(() => { const s = window.__cable.state(); return s.sky && s.sky.gate; }, null, { timeout: 20000 });
      const t0 = Date.now(); let n = 0; const lg = await skyRun(p3, () => (n++ < 10 ? 'wrong' : 'right')); await c3.close(); return { ms: Date.now() - t0, end: lg.end, wrongs: lg.wrongs }; })();
    if (!(Wr.ms > R10.ms)) f.push('10 wrong gates were not slower than all right (' + Wr.ms + ' ms vs ' + R10.ms + ' ms)');
    if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
    if (f.length) out.fails.push('Cable Car Sky Line 1366: ' + f.join('; ')); else out.oks.push('Cable Car Sky Line 1366: T1 driven to the end card (' + log.gates + ' gates, ' + log.tower + ' tower stops, wrong gates stop the car, a right gate speeds it up, crystals on the end card); a stop with 10 wrong first took ' + (Wr.ms / 1000).toFixed(1) + ' s against ' + (R10.ms / 1000).toFixed(1) + ' s all right');
    await ctx.close();
  } catch (e) { out.fails.push('Cable Car Sky Line 1366: ' + String(e).slice(0, 240)); }
  /* 2e. THE SKY LINE on a phone (390): the boards on screen and apart, under the ask card; the controls on screen; nothing wider than the screen */
  try {
    const { ctx, pg, errs } = await page(390, 844, 'games/cable-car/index.html?skill=MATH.MEAS.L05.02&lv=U3,U4,U5&from=lesson');
    await prep(pg, 0); await pg.click('#go');
    await pg.waitForFunction(() => { const s = window.__cable.state(); return s.sky && s.sky.gate && s.sky.gate.d < 500; }, null, { timeout: 30000 });
    const g = await pg.evaluate(() => { const r = (q) => [...document.querySelectorAll(q)].map(x => x.getBoundingClientRect()); const b = r('.ccs-board'), a = document.querySelector('.ccs-ask .cc-card').getBoundingClientRect(), pad = r('.ccs-b');
      return { b: b.map(x => [x.left, x.top, x.right, x.bottom]), askB: a.bottom, pad: pad.map(x => [x.left, x.right, x.bottom]), sw: document.documentElement.scrollWidth, font: parseFloat(getComputedStyle(document.querySelector('.ccs-board span')).fontSize) }; });
    const f = [];
    if (g.b.length !== 3 || g.b.some(x => x[0] < 0 || x[2] > 390 || x[3] > 844)) f.push('a board off the screen ' + JSON.stringify(g.b));
    for (let i = 1; i < g.b.length; i++) if (g.b[i][1] < g.b[i - 1][3]) f.push('two boards overlap');
    if (g.b.some(x => x[1] < g.askB)) f.push('a board under the ask card');
    if (g.pad.length !== 4 || g.pad.some(x => x[0] < 0 || x[1] > 390 || x[2] > 844)) f.push('the controls are not on screen');
    if (g.font < 24) f.push('board numbers too small (' + g.font + ' px)');
    if (g.sw > 391) f.push('wider than the screen (' + g.sw + ')');
    if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
    if (f.length) out.fails.push('Cable Car Sky Line 390: ' + f.join('; ')); else out.oks.push('Cable Car Sky Line 390: three boards on screen, apart and under the ask card (' + g.font + ' px numbers); the four controls on screen');
    await ctx.close();
  } catch (e) { out.fails.push('Cable Car Sky Line 390: ' + String(e).slice(0, 240)); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); })();
