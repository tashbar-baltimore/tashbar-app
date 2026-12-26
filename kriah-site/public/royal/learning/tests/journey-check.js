// Lane B's independent check of lane A's combined Royal Journey (royal/index.html), made-up readers only, nothing recorded.
// Run: ROOT=<checkout>/kriah-site/public node kriah-site/public/royal/learning/tests/journey-check.js
// Emulation only (Playwright Chromium at 1366x768 keys and 390x844 touch); no physical Chromebook.
// Prints "ok"/"GAP" lines: a GAP is a wiring difference lane A owns; the run exits 1 only if a GAP or a page error is found.
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const PUB = process.env.ROOT || path.join(__dirname, '..', '..', '..');
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/art/') ? path.join(PUB, '..', '..', 'art', 'pics', u.slice(5)) : path.join(PUB, u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':types[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let gaps = 0, errs = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'GAP  ') + m); if(!c) gaps++; };
const info = m => console.log('info ' + m);
// distinct written items exactly as records.js counts them (A 11:42 UTC: key by records.itemKey + day; arcade:/read:/again: of one sign = one item)
const RK = require(path.join(PUB, 'royal', 'learning', 'records.js')), KEY = e => RK.itemKey(e.itemId, e) + '@' + RK.dayOf(e.at), ALONE = /independent|retained/, STX = x => x && typeof x === 'object' ? x.a + ' ' + x.b : String(x || '');

async function open(b, phone){ const ctx = await b.newContext({viewport:phone ? {width:390, height:844} : {width:1366, height:768}, hasTouch:phone});
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => { p.errs.push(e.message); errs++; }); p.off = 0;
  p.offU = []; p.on('request', q => { if(/fonts\.googleapis/.test(q.url())) p.fonts = 1; else if(!/^(http:\/\/localhost|data:|blob:)/.test(q.url())){ p.off++; p.offU.push(q.url().slice(0, 80)); } }); await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort()); return {ctx, p}; }
const press = async (p, phone, sel) => { if(phone) await p.tap(sel); else { await p.waitForTimeout(120); await p.focus(sel); await p.keyboard.press('Enter'); } };   // after the page's own 30 ms focus on its gold button
const score = async (p, phone, right) => { await p.waitForSelector('.rj-strip.on', {timeout:8000}); if(phone) await p.tap(right ? '.rj-ok' : '.rj-no'); else await p.keyboard.press(right ? 'r' : 'n'); };
const step = p => p.evaluate(() => window.RoyalJourney.step());
// the fixed strip: on top at both buttons, never over the Hebrew, never moves
const stripLook = p => p.evaluate(() => { const s = document.querySelector('.rj-strip').getBoundingClientRect(), top = el => { const r = el.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!h && (h === el || el.contains(h)); };
  const heb = [...document.querySelectorAll('.rj-on .rj-heb, .rj-gatesign')].filter(e => e.offsetParent);
  return {pos:[s.x, s.y, s.width, s.height].map(Math.round).join(','), top:top(document.querySelector('.rj-ok')) && top(document.querySelector('.rj-no')), clear:heb.every(e => e.getBoundingClientRect().bottom <= s.top + 1)}; });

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

// play the chapter; o.miss: Not yet on the first fresh read; o.stopAt: stop on that step kind (index)
async function play(p, phone, tag, o){ o = o || {}; const pos = new Set(); let missed = false, bad = [];
  for(let n = 0; n < 80; n++){ const s = await step(p); if(!s || !s.t) break; if(o.stopAt && s.k >= o.stopAt) return {stopped:s};
    if(s.t === 'end'){ break; }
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
    const L = await stripLook(p); pos.add(L.pos); if(!L.top || !L.clear) bad.push(`${s.t}@${s.k}`);
    const miss = o.miss && s.t === 'read' && !missed; if(miss) missed = true;
    await score(p, phone, !miss); await p.waitForTimeout(s.t === 'gate' ? 1900 : 700); }
  ok(pos.size === 1, `${tag}: strip held in one place on every scored screen (${[...pos].join(' | ')})`);
  ok(!bad.length, `${tag}: strip on top and Hebrew never under it${bad.length ? ' (failed: ' + bad.join(' ') + ')' : ''}`);
  return {}; }

let URL;
(async () => { await new Promise(r => srv.listen(0, r)); URL = 'http://localhost:' + srv.address().port + '/royal/index.html';
  const b = await chromium.launch(); const sha = process.env.SHA || '(unset)';
  info(`build ${sha}; Chromium ${b.version()} emulation; no physical Chromebook`);
  const hook = async p => { await p.addInitScript(() => {   // test-only: expose the item quickPlace asks and load the made-up profiles
    document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = 'learning/profiles.js'; document.head.appendChild(s); });
    const wrap = () => { const L = window.RoyalLadder, N = window.RoyalNext, tag = ask => it => { window.__rjItem = it; return ask(it); };   // keeps the placement options (B-NEXT) and sees the landing read too
      if(L && !L.__w){ const q = L.quickPlace; L.quickPlace = (ask, o) => q(tag(ask), o); L.__w = 1; } if(N && !N.__w){ const pl = N.place; N.place = (ask, o) => pl(tag(ask), o); N.__w = 1; } };
    addEventListener('load', wrap); setInterval(wrap, 20); }); };

  // 1. which lane B modules the combined page actually loads and calls
  { const {ctx, p} = await open(b, false); await p.goto(URL); await p.waitForSelector('.rj-go');
    const w = await p.evaluate(() => ({Records:!!window.RoyalRecords, Ladder:!!window.RoyalLadder, Chapter:!!window.RoyalChapter, SkillMap:!!window.RoyalSkillMap, Strip:!!window.RoyalStrip, Mic:!!window.RoyalMic}));
    info('loaded on index.html: ' + JSON.stringify(w));
    ok(w.Records && w.Ladder, 'records.js and ladder.js are loaded and called (placement, every event checked)');
    ok(w.SkillMap, 'skillmap.js wired: the grown-up panel shows "n of 3 different items" per skill');
    info(`chapter.js ${w.Chapter ? 'loaded' : 'not loaded'}: journey.js builds its own steps (open, teach, together, pick, fly, read, gate, end); strip.js and mic.js replaced by A's own strip and mic card (by design)`);
    await ctx.close(); }

  // 2. the entry profiles through the real page (1366 keys, 390 touch)
  const want = {novice4:0, remedial12:11, returning:1, fluent12:102};
  for(const [profile, phone] of [['novice4', false], ['remedial12', true], ['returning', false], ['fluent12', true]]){
    const {ctx, p} = await open(b, phone); await hook(p); const r = await begin(p, phone, 'Made' + profile, profile);
    ok(r.start === want[profile], `${phone ? 390 : 1366} ${profile}: placed at lesson ${r.start} (bench: ${want[profile]}) after ${r.probes} reads`); await ctx.close(); }

  // 3. novice at 1366 keys: one deliberate miss, then the whole chapter; evidence checks
  { const {ctx, p} = await open(b, false); await hook(p); await begin(p, false, 'Mendy', 'novice4'); await press(p, false, '.rj-go');
    await play(p, false, '1366 novice4', {miss:true});
    const ev = await p.evaluate(() => window.RoyalJourney.reader().events);
    const rec = ev.filter(e => e.mode === 'recognize'), oral = ev.filter(e => e.mode === 'read' && e.verifiedBy === 'adult');
    ok(rec.length > 0 && rec.every(e => e.verifiedBy === 'none'), `recognition kept apart: ${rec.length} tap/flight events, all verifiedBy none`);
    ok(oral.length > 0 && oral.every(e => e.mode === 'read'), `oral evidence: ${oral.length} adult-scored reads, none from the microphone`);
    ok(oral.some(e => e.result === 'notyet' && !e.aidUsed) && oral.some(e => /^repair:/.test(e.itemId) && e.aidUsed) && oral.some(e => /^again:/.test(e.itemId)), 'the miss: Not yet, then a repair with help, then a fresh read of it');
    ok(!(await p.evaluate(() => window.RoyalJourney.reader().refused || 0)), 'records.js refused no event');
    // the same written item under different step prefixes (read:, again:, gate:, probe:) must count once toward "3 different items"
    const per = {}; oral.filter(e => e.result === 'right' && !e.aidUsed).forEach(e => { const s = per[e.skillId] = per[e.skillId] || {ids:new Set(), shows:new Set()}; s.ids.add(e.itemId); s.shows.add(KEY(e)); });
    const st = await p.evaluate(() => { const r = window.RoyalJourney.reader(), a = window.RoyalJourney.resolve(r.events), o = {}; Object.keys(a).forEach(k => o[k] = {a:a[k].status, b:r.rec && r.rec.skills[k] ? r.rec.skills[k].status : '-'}); return o; });
    const infl = Object.entries(per).filter(([k, s]) => s.shows.size < 3 && ALONE.test(STX(st[k]))).map(([k, s]) => `${k}: ${[...s.ids].join(', ')} = ${s.shows.size} item(s), shown as "${st[k] && st[k].a}"`);
    ok(!infl.length, '"3 different items" counts different written items, not the same one under read:/again:/gate:' + (infl.length ? ' (' + infl.join('; ') + ')' : ''));
    info('statuses after chapter (journey resolve | records.js): ' + JSON.stringify(st));
    // skill map in the grown-up panel
    await p.click('.rj-grown'); const panel = await p.textContent('.rj-panel'); await p.click('.rj-panel [data-close]');
    ok(/Read aloud/.test(panel) && /Tapped or flown \(not reading\)/.test(panel), 'grown-up panel keeps read-aloud and tapped/flown apart');
    ok(/of 3 different/.test(panel), 'grown-up panel shows progress toward 3 different unaided reads per skill (RoyalSkillMap)');
    if(p.fonts) info('index.html asks fonts.googleapis.com for its fonts (blocked in this test; on a real device the page would call Google)');
    ok(!p.errs.length && !p.off, `no page errors (${p.errs.length}), no offsite requests (${p.off}${p.off ? ': ' + p.offU.join(' ') : ''})`); await ctx.close(); }

  // 3b. remedial at 390 touch, every read right: does one written item ever count as several?
  { const {ctx, p} = await open(b, true); await hook(p); await begin(p, true, 'Yanky', 'remedial12'); await press(p, true, '.rj-go'); await play(p, true, '390 remedial12');
    const ev = await p.evaluate(() => window.RoyalJourney.reader().events), per = {};
    ev.filter(e => e.mode === 'read' && e.verifiedBy === 'adult' && e.result === 'right' && !e.aidUsed).forEach(e => { const s = per[e.skillId] = per[e.skillId] || {ids:new Set(), shows:new Set()}; s.ids.add(e.itemId); s.shows.add(KEY(e)); });
    const st = await p.evaluate(() => { const r = window.RoyalJourney.reader(), a = window.RoyalJourney.resolve(r.events), o = {}; Object.keys(a).forEach(k => o[k] = a[k].status + ' | ' + (r.rec && r.rec.skills[k] ? r.rec.skills[k].status : '-')); return o; });
    const infl = Object.entries(per).filter(([k, s]) => s.shows.size < 3 && ALONE.test(STX(st[k]))).map(([k, s]) => `${k}: ${[...s.ids].join(', ')} = ${s.shows.size} written item(s), now "${st[k]}"`);
    ok(!infl.length, '390 remedial12: "3 different items" means 3 different written items' + (infl.length ? ' (' + infl.join('; ') + ')' : ''));
    const badId = await p.evaluate(() => { const C = window.KriahCourse; return [...new Set(window.RoyalJourney.reader().events.map(e => e.skillId))].filter(id => !(C.teachOf(id) >= 0)); });
    ok(!badId.length, '390 remedial12: every event names a real ladder skill' + (badId.length ? ' (not on the ladder: ' + badId.join(', ') + ')' : ''));
    info('390 remedial12 statuses (panel | records.js): ' + JSON.stringify(st)); await ctx.close(); }

  // 4. one rule for the status: a Not yet after "read on his own" drops it back (records.js) - does the panel agree?
  { const {ctx, p} = await open(b, false); await p.goto(URL); await p.waitForSelector('.rj-go');
    const r = await p.evaluate(() => { const k = 'synth-x', d = '2026-12-20T10:00:00.000Z', d2 = '2026-12-21T10:00:00.000Z', e = (id, res, at) => ({syntheticReaderKey:k, skillId:'L:ש', itemId:id, mode:'read', aidUsed:false, verifiedBy:'adult', result:res, version:'t', at});
      const evs = [e('שָׁ', 'right', d), e('שׁ', 'right', d), e('שַׁ', 'right', d), e('שָׁ', 'notyet', d2)], R = window.RoyalRecords.empty(k); evs.forEach(x => window.RoyalRecords.add(R, x));
      return {a:window.RoyalJourney.resolve(evs)['L:ש'].status, b:R.skills['L:ש'].status, a2:window.RoyalJourney.resolve(evs.slice(0, 3).concat([e('שׁ', 'right', d2)]))['L:ש'].status}; });
    ok(r.a === r.b, `after 3 unaided rights then a Not yet the next day: panel says "${r.a}", records.js says "${r.b}"`);
    info(`3 rights on day 1 and the same item again on day 2: panel says "${r.a2}" (records.js gives "retained" only for a spaced check on its due day)`); await ctx.close(); }

  // 5. exact resume: close mid-chapter and reopen; and a close inside the short pause after a Right
  for(const phone of [false, true]){ const W = phone ? 390 : 1366, {ctx, p} = await open(b, phone); await hook(p); await begin(p, phone, 'Shmuli', 'novice4'); await press(p, phone, '.rj-go');
    await play(p, phone, W + ' resume', {stopAt:3}); const s0 = await step(p); await p.close();
    const q = await ctx.newPage(); q.on('pageerror', e => errs++); await q.goto(URL); await q.waitForSelector('.rj-go'); const lbl = await q.textContent('.rj-go'); await press(q, phone, '.rj-go');
    const s1 = await step(q); ok(lbl.trim() === 'CONTINUE' && s1.k === s0.k && s1.t === s0.t, `${W}: reopened on the same step (${s0.t} ${s0.k} -> ${s1.t} ${s1.k}), button "${lbl.trim()}"`);
    // run to the first fresh read, press Right, reopen at once (before the page moves on)
    for(let n = 0; n < 20 && (await step(q)).t !== 'read'; n++) await play(q, phone, W + ' to-read', {stopAt:(await step(q)).k + 1}).catch(() => {});
    const at = await step(q); if(at.t !== 'read'){ info(`${W}: no read step reached (${at.t})`); await ctx.close(); continue; }
    const n0 = await q.evaluate(() => window.RoyalJourney.reader().events.length); await score(q, phone, true); await q.close();
    const z = await ctx.newPage(); await z.goto(URL); await z.waitForSelector('.rj-go'); await press(z, phone, '.rj-go'); const s2 = await step(z);
    const n1 = await z.evaluate(() => window.RoyalJourney.reader().events.length);
    ok(!(s2.t === 'read' && s2.k === at.k), `${W}: a Right pressed just before closing is not asked again (before ${at.t} ${at.k}, events +${n1 - n0}; after reopen ${s2.t} ${s2.k})`);
    await ctx.close(); }

  // 5. every lesson's lamp sign (lane B, 2026-12-24: the look-alike line once took vowel lessons' pair names, "kometz pasach", as two letters):
  //    shown in Hebrew only, and every skill it records is a real skill of the course
  { const {ctx, p} = await open(b, false); await hook(p); await begin(p, false, 'Lamps', 'novice4');
    const bad = await p.evaluate(() => { const C = window.KriahCourse, out = []; for(let i = 0; i < C.SEQ.length; i++){ window.RoyalJourney.startAt(i);
      const g = (window.RoyalJourney.reader().ch.steps.find(s => s.t === 'gate') || {}).it; if(!g) continue;
      const fake = (g.skills || []).filter(id => C.teachOf(id) < 0 && !/^TW:/.test(id));
      if(/[A-Za-z]/.test(g.show) || fake.length) out.push(i + ':' + g.show + (fake.length ? ' [' + fake.join(',') + ']' : '')); } return out; });
    ok(!bad.length, `every lamp sign (103 lessons) is Hebrew only and records only real skills${bad.length ? ' (failed: ' + bad.join(' | ') + ')' : ''}`); await ctx.close(); }

  await b.close(); srv.close();
  console.log(gaps || errs ? `${gaps} GAP, ${errs} page errors` : 'all ok'); process.exit(gaps || errs ? 1 : 0); })().catch(e => { console.error(e); process.exit(2); });
