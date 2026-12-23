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
   1b, 2e (G-CABLE 12-23): THE CABLE RUN: every switch's 3 signs (one right, two real slips); he steers, the car waits at a switch with no timer,
      a wrong line is the long way round (the right sign glows, one more tower), then the stop.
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
  /* 1b. G-CABLE 12-23: the Cable Run's signs: three, exactly one right (judge), the two others real slips; every place dealt (no fixed spot) */
  const cbad = []; let nch = 0;
  B.levels.forEach(l => { for (let r = 0; r < 200; r++) { const e = B.make(l.id, r), c = B.choices(e); nch++;
    const t = l.id + ' ' + e.kind + ' ' + e.ask; if (c.length !== 3) cbad.push(t + ': ' + c.length + ' signs');
    if (c.filter(x => B.judge(e, x.v).ok).length !== 1) cbad.push(t + ': ' + c.map(x => x.label).join(' / ') + ' not exactly one right');
    if (new Set(c.map(x => x.label)).size !== c.length) cbad.push(t + ': two signs say the same');
    if (e.kind !== 'cmp' && c.some(x => !x.ok && x.slip === 'other')) cbad.push(t + ': a sign that is no real mistake');
    if (c.some(x => !!x.clock !== (e.kind === 'set'))) cbad.push(t + ': watch signs only on set jobs'); } });
  if (cbad.length) out.fails.push('Cable Car run signs: ' + cbad.length + ' problems: ' + [...new Set(cbad)].slice(0, 4).join('; '));
  else out.oks.push('Cable Car run signs: ' + nch + ' switch towers over 9 stops: 3 signs, exactly one right, the others real slips');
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
  const ready = async pg => { await pg.waitForFunction(() => { const s = window.__cable.state(); return s.armed || s.end || s.move || s.payoff || s.teach || s.miss || s.run; }, null, { timeout: 20000 }); return st(pg); };
  /* G-CABLE 12-23: THE CABLE RUN between stops: a boy who holds Go and takes the right line at every switch tower (or a wrong one, when told) */
  const driveRun = async (pg, wrongAt) => {
    const seen = { switches: 0, wrong: 0, kinds: [] };
    await pg.keyboard.down('ArrowRight');
    for (let t = 0; t < 400; t++) {
      const r = await pg.evaluate(() => window.CABLERUN.active ? window.CABLERUN.debug.state() : null); if (!r) break;
      if (await pg.$('.cc-teach')) { await pg.click('.cc-teach .st-go'); continue; }
      if ((r.phase === 'ask' || r.phase === 'wait') && seen.k !== r.k) { seen.k = r.k; seen.switches++; seen.kinds.push(r.kind);
        const w = wrongAt === seen.switches; if (w) seen.wrong++; await pg.evaluate(w => w ? window.CABLERUN.debug.wrong() : window.CABLERUN.debug.right(), w); }
      if (r.phase === 'wait') { if (seen.wk !== r.k) { seen.wk = r.k; seen.waits = (seen.waits || 0) + 1; } await pg.keyboard.up('ArrowRight'); await pg.keyboard.down('ArrowRight'); }
      await pg.waitForTimeout(150);
    }
    await pg.keyboard.up('ArrowRight'); seen.res = await pg.evaluate(() => window.CABLERUN.last); return seen;
  };
  const wrong5 = (s, r) => s.cur.kind === 'set' || s.cur.kind === 'later' ? { h: s.cur.h, m: s.cur.m + 5 < 60 ? s.cur.m + 5 : s.cur.m - 5 } : s.cur.kind === 'read' ? (s.cur.h + ':' + String(s.cur.m + 5 < 60 ? s.cur.m + 5 : s.cur.m - 5).padStart(2, '0')) : r;
  /* 2a. the lesson's trip at 1366 */
  try {
    const { ctx, pg, errs } = await page(1366, 768, 'games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,T2,T3&from=lesson');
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
      if (s.run) { await driveRun(pg); continue; }
      if (s.move) { await pg.click('.cc-move .st-go'); continue; }
      if (s.teach) { await pg.click('.cc-teach .st-go'); continue; }
      if (s.miss) { await pg.click('.gk-miss .gk-gotit'); continue; }
      const seq = s.seq; await pg.evaluate(() => window.__cable.send(window.__cable.right()));
      await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.end || x.move || x.payoff || x.run; }, seq, { timeout: 10000 });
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
    const { ctx, pg, errs } = await page(390, 844, 'games/cable-car/index.html?skill=MATH.MEAS.L05.01&lv=U1,U2&from=lesson');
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
    const { ctx, pg, errs } = await page(1366, 768, 'games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,U2&from=lesson');
    await pg.click('#go'); const f = []; let s, keySet = false, cmpSteps = false, rode = false, rideJob = false, arrived = false;
    const tot = (h, m) => (h % 12) * 60 + m;
    for (let n = 0; n < 40 && !(keySet && cmpSteps && arrived); n++) {
      s = await ready(pg);
      if (s.move) { arrived = rode && rideJob; await pg.click('.cc-move .st-go'); continue; }
      if (s.payoff || s.end) break;
      if (s.miss) { await pg.click('.gk-miss .gk-gotit'); continue; }
      if (s.run) { const rr = await driveRun(pg); rode = true; rideJob = rr.switches >= 3 && !!rr.res; continue; }
      const seq = s.seq, c = s.cur;
      if (c.kind === 'set' && !keySet) {   /* the watch by keyboard: Shift+arrow 5 minutes, arrow 1 minute, Enter sets */
        let d = ((tot(c.h, c.m) - tot(c.sh, c.sm)) % 720 + 720) % 720; const back = d > 360; if (back) d = 720 - d;
        const k = back ? 'ArrowDown' : 'ArrowUp';
        for (let i = 0; i < Math.floor(d / 5); i++) await pg.keyboard.press('Shift+' + k);
        for (let i = 0; i < d % 5; i++) await pg.keyboard.press(k);
        await pg.keyboard.press('Enter');
        await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.miss || x.move || x.run; }, seq, { timeout: 10000 });
        if ((await st(pg)).miss) f.push('the watch set by keyboard was judged wrong'); keySet = true; continue;
      }
      if (c.kind === 'cmp' && s.step === 1) {   /* step 1: he types the small-unit amount (keyboard digits, Enter); step 2: the strip, then a sign key */
        for (const ch of String(await pg.evaluate(() => window.__cable.right()))) await pg.keyboard.press(ch);
        await pg.keyboard.press('Enter');
        await pg.waitForFunction(() => window.__cable.state().step === 2 && window.__cable.state().armed, null, { timeout: 8000 });
        const bars = await pg.$$eval('.cc-strip .cc-bar', b => b.length);
        if (bars !== 2) f.push('the compare strip shows ' + bars + ' bars');
        await pg.keyboard.press(c.ans === '<' ? '<' : c.ans === '>' ? '>' : '=');
        await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.miss || x.move || x.run; }, s.seq + 1, { timeout: 10000 });
        if ((await st(pg)).miss) f.push('the compare by keyboard was judged wrong'); cmpSteps = true; continue;
      }
      await pg.evaluate(() => window.__cable.send(window.__cable.right()));
      await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.end || x.move || x.payoff || x.run; }, seq, { timeout: 15000 });
    }
    if (!keySet) f.push('no set job was played by keyboard'); if (!cmpSteps) f.push('no compare was played in two steps');
    if (!arrived) f.push('the Cable Run between stops did not take its switch towers and then arrive (rode ' + rode + ', switches ' + rideJob + ')');
    const cover = await pg.evaluate(() => { const b = document.querySelector('.cc-bubble'), c = document.querySelector('.cc-card'); if (!b || !c) return false;
      const x = b.getBoundingClientRect(), y = c.getBoundingClientRect(); return x.left < y.right && x.right > y.left && x.top < y.bottom && x.bottom > y.top; });
    if (cover) f.push('Rebbe\'s bubble covers the job card');
    if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
    if (f.length) out.fails.push('Cable Car G-CABLE: ' + f.join('; ')); else out.oks.push('Cable Car G-CABLE 1366: the watch set by arrow keys and Enter, a compare in two steps (type the small unit, then the strip and a sign key), the Cable Run takes its switch towers and arrives at the next stop');
    await ctx.close();
  } catch (e) { out.fails.push('Cable Car G-CABLE: ' + String(e).slice(0, 240)); }
  /* 2e. G-CABLE 12-23: THE CABLE RUN at 1366 and 390: he drives (Up moves the car a line), the car waits at a switch with no timer and
     Bunk Gimmel waits too; a wrong line is the long way round with the right sign glowing and one more tower; then the stop */
  for (const [w, h] of [[1366, 768], [390, 844]]) try {
    const { ctx, pg, errs } = await page(w, h, 'games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,T2&from=lesson');
    await pg.click('#go'); const f = []; let s;
    for (let n = 0; n < 30; n++) { s = await ready(pg); if (s.run) break; if (s.miss) { await pg.click('.gk-miss .gk-gotit'); continue; }
      const q = s.seq; await pg.evaluate(() => window.__cable.send(window.__cable.right())); await pg.waitForFunction(q => { const x = window.__cable.state(); return x.seq !== q || x.run; }, q, { timeout: 10000 }); }
    if (!s.run) throw new Error('no Cable Run after the first stop');
    const D = () => pg.evaluate(() => window.CABLERUN.debug.state());
    let r = await D(); const l0 = r.lane; await pg.keyboard.press('ArrowUp'); r = await D(); if (r.lane !== Math.max(0, l0 - 1)) f.push('Up did not move the car a line');
    await pg.waitForFunction(() => window.CABLERUN.debug.state().phase === 'wait', null, { timeout: 30000 });
    const a1 = await D(); await pg.waitForTimeout(1500); const a2 = await D();
    if (a2.phase !== 'wait' || a2.s !== a1.s || a2.rival !== a1.rival) f.push('the car or Bunk Gimmel moved while he was thinking at the switch');
    const hint = await pg.isVisible('.cr-hint'); if (!hint) f.push('no "Pick a line" hint while the car waits');
    const signs = await pg.$$eval('.cr-sign', b => b.map(x => { const r = x.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }));
    if (signs.length !== 3 || signs.some(b => b.l < 0 || b.r > w || b.t < 0 || b.b > h)) f.push('the 3 signs are not all on screen ' + JSON.stringify(signs));
    for (let i = 0; i < signs.length; i++) for (let j = i + 1; j < signs.length; j++) { const A = signs[i], B2 = signs[j]; if (A.l < B2.r && A.r > B2.l && A.t < B2.b && A.b > B2.t) f.push('two signs overlap'); }
    const ask = await pg.evaluate(() => { const a = document.querySelector('.cr-ask').getBoundingClientRect(), s = [...document.querySelectorAll('.cr-sign')].map(x => x.getBoundingClientRect()); return s.some(b => b.top < a.bottom && b.bottom > a.top && b.left < a.right && b.right > a.left); });
    if (ask) f.push('the question card covers a sign');
    await pg.evaluate(() => window.CABLERUN.debug.wrong()); await pg.keyboard.press('Enter');
    await pg.waitForFunction(() => window.CABLERUN.debug.state().phase === 'loop', null, { timeout: 8000 });
    const glow = await pg.$$eval('.cr-sign.right', b => b.length), why = await pg.isVisible('.cr-why');
    if (glow !== 1) f.push('after a wrong line the right sign does not glow'); if (!why) f.push('no why line after a wrong line');
    const rr = await driveRun(pg); if (!rr.res || rr.res.rights < 3) f.push('the run did not end with 3 right lines ' + JSON.stringify(rr.res));
    if ((rr.waits || 0) !== rr.switches) f.push('holding Go rode through a switch without stopping (' + (rr.waits || 0) + ' stops at ' + rr.switches + ' towers)');
    if (rr.switches + 1 !== 4) f.push('a miss did not add a switch tower (' + (rr.switches + 1) + ' towers)');
    await pg.waitForSelector('.cc-move', { timeout: 10000 }).catch(() => f.push('no next-stop card after the run'));
    const race = await pg.textContent('.cc-move .cc-race').catch(() => ''); if (!/Bunk Gimmel|First to the stop/.test(race)) f.push('the next-stop card does not tell the race');
    if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) f.push('wider than the screen');
    if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
    if (f.length) out.fails.push('Cable Car run ' + w + ': ' + f.join('; '));
    else out.oks.push('Cable Car run ' + w + ': he steers, the car and Bunk Gimmel wait at the switch (no timer), a wrong line goes the long way with the right sign glowing and one more tower, then 3 right lines and the stop (' + rr.res.kept + ' keepsakes, simulated ' + rr.res.fps + ' fps)');
    await ctx.close();
  } catch (e) { out.fails.push('Cable Car run ' + w + ': ' + String(e).slice(0, 240)); }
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
