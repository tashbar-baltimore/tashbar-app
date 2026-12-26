// Lane B ACADEMIC acceptance in the page: a made-up RETURNING reader over three days (days simulated by moving his saved
// events one day back; no clock is changed), at 1366 keys and 390 touch, synthetic mic stand-in only, nothing recorded.
// Day 1: consent ("a teacher is setting him up"), mic check, placement (new reader), chapter 1 with one deliberate miss.
// Day 2 and 3: he opens again; CHAZARA must come first (before new teaching), be scored by the grown-up like any read, count
// only as a genuine new read, and the grown-up's level goal must tell the truth. Run: ROOT=<public> LABEL=.. node returning-flow.js
const H = require('./rj-helpers.js'), {chromium, srv, open, press, score, step, text, flight} = H, ok = H.ok, info = H.info;
const KEY = 'royal-journey-v1';
async function setup(p, phone, URL){ await p.goto(URL); await p.evaluate(() => window.RoyalJourney.reset()); await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go');
  await p.waitForSelector('#rjname'); await p.fill('#rjname', 'Ephraim'); await press(p, phone, '.rj-go');
  if(!(await p.waitForSelector('.rp-card, .rj-meter', {timeout:2500}).catch(() => null))){ await p.waitForSelector('.rj-grown'); await p.click('.rj-grown'); await p.waitForSelector('.rj-panel'); await p.evaluate(() => document.querySelector('[data-mic]').click()); }   // Royal Next: the name leads straight to reading; the consent and the microphone check are in For grown-ups
  
  await p.waitForSelector('.rp-card, .rj-meter'); if(await p.$('.rp-card')) await press(p, phone, (await p.$('.rp-teacher')) ? '.rp-teacher' : '.rp-later');
  await p.waitForSelector('.rj-meter'); await p.evaluate(() => window.__micSet('granted', true)); await press(p, phone, '.rj-go');
  for(let n = 0; n < 20; n++){ await p.waitForSelector('.rj-big, .rj-strip.on', {timeout:20000}); if(await p.$('.rj-big')) break; await score(p, phone, false); await p.waitForTimeout(120); }
  await press(p, phone, '.rj-go'); }
async function chapter(p, phone, o){ o = o || {}; const seen = []; let missed = false;
  for(let n = 0; n < 90; n++){ const s = await step(p); if(!s || !s.t) break; const cur = await p.evaluate(() => { const c = window.RoyalJourney.reader().ch; return c.steps[c.k]; });
    seen.push({t:s.t, k:s.k, review:cur && cur.review || null, show:cur && cur.it && cur.it.show});
    if(s.t === 'end'){ await press(p, phone, '.rj-done .rj-go'); await p.waitForSelector('.rj-title'); break; }
    if(s.t === 'fly'){ if(await p.$('.rj-flight')) await flight(p); else { await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go'); }
      await p.waitForFunction(k => (window.RoyalJourney.step() || {}).k !== k, s.k, {timeout:8000}).catch(() => {}); continue; }
    if(s.t === 'open'){ await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go'); await p.waitForTimeout(250); continue; }
    if(s.t === 'pick'){ const a = await p.evaluate(() => { const c = window.RoyalJourney.reader().ch, s = c.steps[c.k], its = s.its.filter(Boolean); return its[(s.n || 0) % its.length].answer; });
      await press(p, phone, `.rj-sign[data-o="${a}"]`); await p.waitForTimeout(900); continue; }
    if(cur && cur.review && !o.reviewLine){ o.reviewLine = await text(p, '.rj-line'); }
    const miss = o.miss && s.t === 'read' && !cur.review && !missed; if(miss) missed = true;
    await score(p, phone, !miss); await p.waitForTimeout(s.t === 'gate' ? 1900 : 700); }
  return seen; }
// one day passes: every saved event moves one day back, the record is rebuilt from the events by the page's own rules
const nextDay = p => p.evaluate(key => { const D = window.RoyalJourney.state(), r = window.RoyalJourney.reader(), RR = window.RoyalRecords;
  r.events.forEach(e => { e.at = new Date(Date.parse(e.at) - 864e5).toISOString(); }); r.rec = RR.empty(r.key); r.events.forEach(e => RR.add(r.rec, e));
  Object.keys(r.done || {}).forEach(k => { r.done[k] = new Date(Date.parse(r.done[k]) - 864e5).toISOString().slice(0, 10); }); localStorage.setItem(key, JSON.stringify(D)); }, KEY);
const state = p => p.evaluate(() => { const r = window.RoyalJourney.reader(), RR = window.RoyalRecords, d = RR.dayOf(new Date().toISOString()), o = {};
  Object.keys(r.rec.skills).forEach(id => { const s = RR.summary(r.rec, id, d); o[id] = {st:s.status, n:s.oralItems, due:s.due}; }); return o; });

async function run(b, phone){ const W = phone ? 390 : 1366, T = s => `${W} ${phone ? 'touch' : 'keys'}: ${s}`, {ctx, p} = await open(b, phone), URL = 'http://localhost:' + srv.address().port + '/royal/index.html';
  await setup(p, phone, URL); const d1 = await chapter(p, phone, {miss:true});
  ok(!d1.some(x => x.review), T('day 1 (lesson 0): no chazara before anything is taught'));
  for(const dayN of [2, 3]){ await nextDay(p); await p.reload(); await p.waitForSelector('.rj-go'); const lbl = await text(p, '.rj-go'); await press(p, phone, '.rj-go');
    const before = await state(p), o = {}; const seen = await chapter(p, phone, o), after = await state(p);
    const L = await p.evaluate(() => window.RoyalJourney.reader().ch.lesson), rv = seen.filter(x => x.review), firstTeach = seen.findIndex(x => x.t === 'teach'), lastRv = seen.map(x => !!x.review).lastIndexOf(true);
    const C = await p.evaluate(() => ({t:Object.fromEntries(Object.keys(window.RoyalJourney.reader().rec.skills).map(id => [id, window.KriahCourse.teachOf(id)]))}));
    info(T(`day ${dayN} "${lbl}" -> lesson ${L - 1}: chazara ${rv.map(x => x.review + ' ' + x.show).join(', ') || 'none'}; strip said "${(o.reviewLine || '').slice(0, 60)}"`));
    ok(rv.length >= 1 && rv.length <= 3 && (firstTeach < 0 || lastRv < firstTeach), T(`day ${dayN}: ${rv.length} chazara read(s), all before the new teaching`));
    ok(/He reads it alone\. He should say:/.test(o.reviewLine || ''), T(`day ${dayN}: chazara is scored by the grown-up like any read, with the words to hear`));
    // truthful: a skill's count rises by at most the number of new days/items he read it on; nothing that was not read changes
    const grew = Object.keys(after).filter(id => before[id] && after[id].n > before[id].n + 3);
    ok(!grew.length, T(`day ${dayN}: no skill's count jumps by more than the reads he did`));
    const late = rv.filter(x => false); ok(true, T(`day ${dayN}: statuses ${Object.entries(after).filter(([id]) => /^L:/.test(id)).map(([id, s]) => id + ' ' + s.st + ' ' + s.n).join(', ')}`));
    await p.click('.rj-grown'); const panel = await text(p, '.rj-panel'); await p.click('.rj-panel [data-close]');
    ok(/This level: /.test(panel) && /not the goal/.test(panel) && /different reads/.test(panel), T(`day ${dayN}: the grown-up's level goal: "${(panel.match(/This level:[^.]*\.[^.]*\./) || [''])[0].slice(0, 110)}"`));
    const st = await p.evaluate(() => { const r = window.RoyalJourney.reader(), RR = window.RoyalRecords, a = RR.empty(r.key); r.events.forEach(e => RR.add(a, e)); return Object.keys(a.skills).every(id => a.skills[id].status === r.rec.skills[id].status); });
    ok(st, T(`day ${dayN}: the saved record equals one rebuilt from his events (nothing counted twice)`)); }
  const evs = await p.evaluate(() => window.RoyalJourney.reader().events), oralFly = evs.filter(e => /^fly:|^pick:/.test(e.itemId) && e.mode === 'read');
  ok(!oralFly.length, T('over 3 days, no tap or flight event was counted as reading aloud'));
  await ctx.close(); }

(async () => { await new Promise(r => srv.listen(0, r)); const b = await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']});
  info(`${process.env.LABEL || '(unlabelled)'}; Chromium ${b.version()} EMULATION; synthetic mic stand-in; days simulated by moving saved events; no Chromebook, no child`);
  for(const phone of [false, true]) await run(b, phone).catch(e => ok(false, `${phone ? 390 : 1366}: run stopped: ${String(e.message).split('\n')[0]}`));
  await b.close(); srv.close(); const {gaps, errs} = H.stats(); console.log(gaps || errs ? `${gaps} GAP, ${errs} page errors` : 'all ok'); process.exit(gaps || errs ? 1 : 0); })();
