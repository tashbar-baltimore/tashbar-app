// Lane B: A's road run, end to end, through B's precision view (Dot a1b37efe + bbca72b8, A d566b57f3). Made-up reader only, nothing recorded.
// Run: ROOT=<checkout>/kriah-site/public node kriah-site/public/royal/learning/tests/run-precision.js   (emulation: Chromium 1366 keys and 390 touch)
// Checks: one grown-up press = one physical read in B's totals and rate whatever its skills; help, an open grown-up panel and a hidden page are
// never reading time; a reload sends nothing twice and changes no number; the rate shows only with 5+ timed reads alone.
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const PUB = process.env.ROOT || path.join(__dirname, '..', '..', '..');
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/art/') ? path.join(PUB, '..', '..', 'art', 'pics', u.slice(5)) : path.join(PUB, u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':types[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let gaps = 0, errs = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'GAP  ') + m); if(!c) gaps++; return c; };
async function open(b, phone){ const ctx = await b.newContext({viewport:phone ? {width:390, height:844} : {width:1366, height:768}, hasTouch:phone});
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => { p.errs.push(e.message); errs++; }); p.off = 0;
  p.offU = []; p.on('request', q => { if(/fonts\.googleapis/.test(q.url())) p.fonts = 1; else if(!/^(http:\/\/localhost|data:|blob:)/.test(q.url())){ p.off++; p.offU.push(q.url().slice(0, 80)); } }); await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort()); return {ctx, p}; }
const press = async (p, phone, sel) => { if(phone) await p.tap(sel); else { await p.waitForTimeout(120); await p.focus(sel); await p.keyboard.press('Enter'); } };   // after the page's own 30 ms focus on its gold button
const score = async (p, phone, right) => { await p.waitForSelector('.rj-strip.on', {timeout:8000}); if(phone) await p.tap(right ? '.rj-ok' : '.rj-no'); else await p.keyboard.press(right ? 'r' : 'n'); };
async function begin(p, phone, name, profile){
  await p.goto(URL); await p.evaluate(() => window.RoyalJourney.reset()); await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go');
  await p.waitForSelector('#rjname'); await p.fill('#rjname', name); await press(p, phone, '.rj-go');
  if(!(await p.waitForSelector('.rp-card, .rj-meter', {timeout:2500}).catch(() => null))){ await p.waitForSelector('.rj-grown'); await p.click('.rj-grown'); await p.waitForSelector('.rj-panel'); await p.evaluate(() => document.querySelector('[data-mic]').click()); }   // Royal Next: the name leads straight to reading; the consent and the microphone check are in For grown-ups
  if(await p.waitForSelector('.rp-card', {timeout:2500}).catch(() => null)) await press(p, phone, (await p.$('.rp-teacher')) ? '.rp-teacher' : '.rp-later');   // seat D's consent, when wired
  await p.waitForSelector('.rj-adult'); await press(p, phone, '.rj-adult');
  return place(p, phone, profile); }
// placement through the page: the made-up reader answers exactly what quickPlace asks (the item is read from the ladder, not guessed)
async function place(p, phone, profile){
  let n = 0; for(; n < 20; n++){ await p.waitForSelector('.rj-big, .rj-strip.on, .rj-sign:not([disabled])', {timeout:20000}); if(await p.$('.rj-big')) break;
    if(await p.$('.rj-sign:not([disabled])')){ const it = await p.evaluate(() => window.__rjItem), knows = await p.evaluate(([id, it]) => window.RoyalProfiles[id].answers(it), [profile, it]);   // Royal Next: a look-alike card is his own tap (Right / Not yet are off)
      const pick = knows ? it.answer : (await p.$$eval('.rj-sign', a => a.map(x => x.dataset.o))).find(x => x !== it.answer); await press(p, phone, `.rj-sign[data-o="${pick}"]`); await p.waitForTimeout(700); continue; }
    const right = await p.evaluate(id => { const it = window.__rjItem; return !!it && window.RoyalProfiles[id].answers(it); }, profile); await score(p, phone, right); await p.waitForTimeout(120); }
  return {start:await p.evaluate(() => window.RoyalJourney.reader().place.start), probes:n}; }

const step = p => p.evaluate(() => window.RoyalJourney.step());
const hide = (p, on) => p.evaluate(h => { Object.defineProperty(document, 'hidden', {configurable: true, get: () => h}); document.dispatchEvent(new Event('visibilitychange')); }, on);
// play until the road run, answering every other step right (same moves as journey-check's play, without flights: the run lessons are read lessons)
async function toRun(p, phone){ for(let n = 0; n < 120; n++){ const s = await step(p); if(!s || !s.t || s.t === 'end') return null; if(s.t === 'run') return s;
// the flight: the same moves as journey-check's play
    if(s.t === 'fly'){ if(!(await p.$('.rj-flight'))){ await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go'); continue; }
      for(let k = 0; k < 80; k++){ const st = await p.evaluate(() => { const f = window.RoyalJourney.flight; if(!f) return null; const s = f.state, it = f.items[s.gate];
          return {ph:s.phase, gate:s.gate, k:it ? [...document.querySelectorAll('.rf-sign')].findIndex(d => d.dataset.letter === it.answer) : -1, go:!!document.querySelector('.rf-card.in .rf-go'), sum:!!document.querySelector('.rf-card.in .rf-sum')}; });
        if(st && st.go){ await p.dispatchEvent('.rf-card.in .rf-go', 'click'); if(st.sum) break; await p.waitForTimeout(250); continue; }
        if(!st || st.ph !== 'fly' || st.k < 0){ await p.waitForTimeout(200); continue; }
        await p.dispatchEvent('.rf-sign[data-k="' + st.k + '"]', 'pointerdown');
        await p.waitForFunction(g => { const f = window.RoyalJourney.flight; return !f || f.state.gate !== g || f.state.phase !== 'fly' || !!document.querySelector('.rf-card.in'); }, st.gate, {timeout:8000}).catch(() => {}); }
      await p.waitForFunction(k => (window.RoyalJourney.step() || {}).k !== k, s.k, {timeout:8000}).catch(() => {}); continue; }
    if(s.t === 'open'){ await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go'); await p.waitForTimeout(250); continue; }
    if(s.t === 'pick'){ const right = await p.evaluate(() => { const c = window.RoyalJourney.reader().ch, s = c.steps[c.k], its = s.its.filter(Boolean); return its[(s.n || 0) % its.length].answer; });
      await press(p, phone, `.rj-sign[data-o="${right}"]`); await p.waitForTimeout(900); continue; }
    await score(p, phone, true); await p.waitForTimeout(s.t === 'gate' ? 1900 : 700); } return null; }
const runEv = p => p.evaluate(() => window.RoyalJourney.reader().events.filter(e => e.run));
const prec = p => p.evaluate(() => { const r = window.RoyalJourney.reader(), V = window.RoyalPrecision.view(r.rec); return {totals: V.totals, observations: V.observations, rate: V.rate, weeks: V.weeks}; });

const hook = async p => { await p.addInitScript(() => {   // test-only, as journey-check: the made-up profiles and the item quickPlace asks
    document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'learning/profiles.js'; document.head.appendChild(s); });
    const wrap = () => { const L = window.RoyalLadder, N = window.RoyalNext, tag = ask => it => { window.__rjItem = it; return ask(it); };   // keeps the placement options (B-NEXT) and sees the landing read too
      if(L && !L.__w){ const q = L.quickPlace; L.quickPlace = (ask, o) => q(tag(ask), o); L.__w = 1; } if(N && !N.__w){ const pl = N.place; N.place = (ask, o) => pl(tag(ask), o); N.__w = 1; } };
    addEventListener('load', wrap); setInterval(wrap, 20); }); };
let URL;
(async () => { await new Promise(r => srv.listen(0, r)); URL = 'http://localhost:' + srv.address().port + '/royal/index.html';
  const b = await chromium.launch();
  for(const phone of [false, true]){ const tag = phone ? '390 touch' : '1366 keys', {ctx, p} = await open(b, phone);
    await begin(p, phone, 'Dovid', 'returning'); await press(p, phone, '.rj-go');
    let s = null; for(const i of [10, 14, 20, 30]){ await p.evaluate(i => window.RoyalJourney.startAt(i), i); await p.waitForTimeout(400); s = await toRun(p, phone); if(s) break; }
    if(!ok(!!s, `${tag}: reached a road run`)) { await ctx.close(); continue; }
    await p.addScriptTag({url: '/royal/learning/precision.js'}); const P0 = await prec(p), ev0 = (await runEv(p)).length;
    const log = []; let last = Date.now(), fresh = 1;   // fresh: the sign showed before this test's clock started (first sign, after a reload): no upper bound   // the sign shows right after the previous press: on-screen time is measured from it   // what this test did on each press: kind, wall ms on screen, ms the clock should have stopped
    for(let n = 0; n < 40; n++){ const st = await step(p); if(!st || st.t !== 'run' || !st.run || !st.run.show || st.run.n >= st.run.goal) break;
      await p.waitForSelector('.rj-strip.on', {timeout: 8000}); const fix = st.run.fix, k = log.length; let stop = 0;
      await p.waitForTimeout(500);
      if(k === 1){ await hide(p, true); await p.waitForTimeout(1500); await hide(p, false); stop = 1500; }                                        // the page hidden for 1.5 s
      if(k === 2){ await p.click('.rj-grown'); await p.waitForSelector('.rj-pin, .rj-panel'); await p.waitForTimeout(1500); await p.click('.rj-panel [data-close]'); stop = 1500; }   // the grown-up panel
      const miss = k === 3 && !fix; await score(p, phone, !miss); const now = Date.now(), wall = now - last; last = now; await p.waitForTimeout(700);
      log.push({k, fix, miss, wall, stop, fresh, again: st.run.again}); fresh = 0;
      if(k === 5){ const before = await runEv(p), V1 = await prec(p); await p.reload(); await p.waitForSelector('.rj-go, .rj-strip.on', {timeout: 9000}).catch(() => {});
        if(await p.$('.rj-go') && !(await p.$('.rj-strip.on'))) await press(p, phone, '.rj-go'); await p.waitForTimeout(600); last = Date.now(); fresh = 1; await p.addScriptTag({url: '/royal/learning/precision.js'});
        const after = await runEv(p), V2 = await prec(p);
        ok(after.length === before.length && JSON.stringify(V1) === JSON.stringify(V2), `${tag}: reload mid-run: no event sent again (${before.length} -> ${after.length}), totals, weeks and rate unchanged`); } }
    const ev = await runEv(p), P1 = await prec(p), ids = [...new Set(ev.map(e => e.attemptId))], by = id => ev.filter(e => e.attemptId === id);
    ok(ev.every(e => e.attemptId) && ids.every(id => new Set(by(id).map(e => e.activeMs)).size === 1 && new Set(by(id).map(e => e.skillId)).size === by(id).length),
      `${tag}: every run event carries its press's attemptId; all skill events of one press share one activeMs, no skill twice (${ids.length} presses, ${ev.length} skill events)`);
    ok(ids.length === log.length, `${tag}: presses made ${log.length} = physical reads in the log ${ids.length}`);
    const helped = ids.filter(id => by(id)[0].aidUsed), alone = ids.filter(id => !by(id)[0].aidUsed);
    ok(helped.length >= 1 && helped.every(id => by(id)[0].activeMs === undefined), `${tag}: the read-together press after the Not yet is help with no reading time (${helped.length})`);
    ok(P1.totals.attempted - P0.totals.attempted === alone.length && P1.totals.helped - P0.totals.helped === helped.length, `${tag}: B's totals count ${alone.length} reads alone + ${helped.length} with help (skill observations kept apart: +${P1.observations.attempted - P0.observations.attempted})`, [P0.totals, P1.totals]);
    const ms = alone.map(id => by(id)[0].activeMs), L = log.filter(x => !x.fix);
    ok(L.every((x, j) => ms[j] === undefined || x.fresh || (ms[j] <= x.wall - x.stop + 150)) && L.filter(x => x.stop).every(x => { const j = L.indexOf(x); return ms[j] !== undefined && ms[j] < x.wall - 1300; }),
      `${tag}: hidden page and open panel are not reading time (activeMs ${ms.join(', ')} ms; on screen ${L.map(x => x.wall).join(', ')} ms)`);
    const timed = ms.filter(x => typeof x === 'number' && x > 0 && x <= 60000), run = P1.rate.find(r => r.run === ev[0].run);
    ok(timed.length >= 5 ? !!run && run.reads === timed.length && Math.abs(run.activeSec - timed.reduce((a, x) => a + x, 0) / 1000) < 0.1 : !run,
      `${tag}: one rate, B's: ${run ? run.perMin + ' a minute from ' + run.reads + ' timed reads alone in ' + run.activeSec + ' s (' + run.right + ' right)' : 'not applicable (' + timed.length + ' timed reads)'}`);
    const end = await p.evaluate(() => document.body.innerText); ok(!/a minute/.test(end), `${tag}: A's screens show no rate of their own`);
    ok(!p.errs.length && !p.off, `${tag}: no page errors (${p.errs.join(' | ')}), no offsite requests (${p.off})`); await ctx.close(); }
  await b.close(); srv.close(); console.log(gaps || errs ? `${gaps} GAP, ${errs} page errors` : 'ALL OK'); process.exit(gaps || errs ? 1 : 0); })().catch(e => { console.error(e); process.exit(1); });
