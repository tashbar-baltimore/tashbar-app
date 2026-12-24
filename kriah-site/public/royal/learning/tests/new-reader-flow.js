// Lane B independent QA: one made-up NEW reader through the whole Royal Journey page (royal/index.html), synthetic microphone only.
// Run: ROOT=<checkout>/kriah-site/public LABEL=<what is tested> node kriah-site/public/royal/learning/tests/new-reader-flow.js
// Flow: name -> consent (if the build has it: "a teacher is setting him up") -> mic blocked -> unplugged -> back -> placement ->
// chapter with the mic unplugged mid-read (scoring must pause, same step after) -> one deliberate miss -> repair -> fresh read ->
// flight (no oral credit) -> gate (reward) -> reopen. Then the grown-up report and storage isolation from 1.0 keys.
// EMULATION ONLY: Playwright Chromium, a JavaScript microphone stand-in (permission and device switched by the test; any audio is
// Chromium's built-in fake tone, never a person). Not a Chromebook, not a child.
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const PUB = process.env.ROOT || path.join(__dirname, '..', '..', '..'), LABEL = process.env.LABEL || '(unlabelled)';
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/art/') ? path.join(PUB, '..', '..', 'art', 'pics', u.slice(5)) : path.join(PUB, u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':types[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let gaps = 0, errs = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'GAP  ') + m); if(!c) gaps++; return c; }, info = m => console.log('info ' + m);
const OLD = {'kriahsite:db':'{"made-up":"1.0 record, must not change"}', 'kk:made-up':'x', 'kriah:made-up':'y'};

async function open(b, phone){ const ctx = await b.newContext({viewport:phone ? {width:390, height:844} : {width:1366, height:768}, hasTouch:phone});
  await ctx.addInitScript(([old]) => {
    // synthetic microphone: the test switches permission and device; nothing is captured
    const S = JSON.parse(sessionStorage.getItem('__mic') || '{"perm":"denied","dev":true}'), status = {state:S.perm, onchange:null}, et = new EventTarget(), md = navigator.mediaDevices;
    navigator.permissions.query = d => d && d.name === 'microphone' ? Promise.resolve(status) : Promise.reject(new Error('x'));
    md.enumerateDevices = () => Promise.resolve(S.dev ? [{kind:'audioinput', deviceId:'synthetic'}] : []);
    md.addEventListener = (t, f) => et.addEventListener(t, f); md.removeEventListener = (t, f) => et.removeEventListener(t, f);
    const gum = md.getUserMedia.bind(md); md.getUserMedia = c => S.perm === 'denied' ? Promise.reject(Object.assign(new Error('blocked'), {name:'NotAllowedError'})) : !S.dev ? Promise.reject(Object.assign(new Error('none'), {name:'NotFoundError'})) : gum(c);
    window.__micSet = (perm, dev) => { const pc = perm !== S.perm, dc = dev !== S.dev; S.perm = status.state = perm; S.dev = dev; sessionStorage.setItem('__mic', JSON.stringify(S)); if(pc && status.onchange) status.onchange(); if(dc) et.dispatchEvent(new Event('devicechange')); };
    // storage watch: which keys 2.0 reads and writes
    window.__keys = {get:new Set(), set:new Set()}; const g = Storage.prototype.getItem, s = Storage.prototype.setItem; window.__raw = k => g.call(localStorage, k);
    Storage.prototype.getItem = function(k){ if(this === localStorage) window.__keys.get.add(k); return g.call(this, k); };
    Storage.prototype.setItem = function(k, v){ if(this === localStorage) window.__keys.set.add(k); return s.call(this, k, v); };
    if(!g.call(localStorage, 'kriahsite:db')) Object.entries(old).forEach(([k, v]) => s.call(localStorage, k, v));   // made-up 1.0 keys on the same site
    try{ Object.defineProperty(window, 'speechSynthesis', {value:{speak(){}, cancel(){}, getVoices:() => [], speaking:false}, configurable:true}); }catch(e){}
    document.addEventListener('DOMContentLoaded', () => { const x = document.createElement('script'); x.src = 'learning/profiles.js'; document.head.appendChild(x); });
    const wrap = () => { const L = window.RoyalLadder; if(!L || L.__w) return; const q = L.quickPlace; L.quickPlace = ask => q(it => { window.__rjItem = it; return ask(it); }); L.__w = 1; }; setInterval(wrap, 20);
  }, [OLD]);
  const p = await ctx.newPage(); p.errs = []; p.off = []; p.on('pageerror', e => { p.errs.push(e.message); errs++; });
  p.fonts = 0; p.on('request', q => { if(/fonts\.(googleapis|gstatic)/.test(q.url())) p.fonts++; else if(!/^(http:\/\/localhost|data:|blob:)/.test(q.url())) p.off.push(q.url().slice(0, 60)); }); await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  return {ctx, p}; }
const press = async (p, phone, sel) => { if(phone) await p.tap(sel); else { await p.waitForTimeout(120); await p.focus(sel); await p.keyboard.press('Enter'); } };
const score = async (p, phone, right) => {   // candidate 7 (A 36495ec9c): after the last road press lane C's run walks Shmuli to the gate before the end card; no Right/Not yet is shown then. Wait it out, and fail if the end card never comes
  const h = await p.waitForFunction(() => { const s = window.RoyalJourney.step() || {}, on = document.querySelector('.rj-strip.on'); if(on) return 'score'; if(s.t === 'run' && s.run && s.run.n >= s.run.goal) return 'walk'; if(s.t === 'end') return 'end'; return false; }, null, {timeout:15000}).then(x => x.jsonValue());
  if(h === 'walk'){ await p.waitForFunction(() => (window.RoyalJourney.step() || {}).t !== 'run', null, {timeout:10000}); return; }
  if(h === 'end') return;
  if(phone) await p.tap(right ? '.rj-ok' : '.rj-no'); else await p.keyboard.press(right ? 'r' : 'n'); };
const step = p => p.evaluate(() => window.RoyalJourney.step());
const nev = p => p.evaluate(() => (window.RoyalJourney.reader() || {events:[]}).events.length);
const text = (p, sel) => p.textContent(sel).then(t => t.replace(/\s+/g, ' ').trim()).catch(() => '');

async function flight(p){ for(let k = 0; k < 80; k++){ const st = await p.evaluate(() => { const f = window.RoyalJourney.flight; if(!f) return null; const s = f.state, it = f.items[s.gate];
      return {ph:s.phase, gate:s.gate, k:it ? [...document.querySelectorAll('.rf-sign')].findIndex(d => d.dataset.letter === it.answer) : -1, go:!!document.querySelector('.rf-card.in .rf-go'), sum:!!document.querySelector('.rf-card.in .rf-sum')}; });
    if(st && st.go){ await p.dispatchEvent('.rf-card.in .rf-go', 'click'); if(st.sum) return; await p.waitForTimeout(250); continue; }
    if(!st || st.ph !== 'fly' || st.k < 0){ await p.waitForTimeout(200); continue; }
    await p.dispatchEvent('.rf-sign[data-k="' + st.k + '"]', 'pointerdown');
    await p.waitForFunction(g => { const f = window.RoyalJourney.flight; return !f || f.state.gate !== g || f.state.phase !== 'fly' || !!document.querySelector('.rf-card.in'); }, st.gate, {timeout:8000}).catch(() => {}); } }

async function run(b, phone){ const W = phone ? 390 : 1366, T = s => `${W} ${phone ? 'touch' : 'keys'}: ${s}`, {ctx, p} = await open(b, phone);
  const URL = 'http://localhost:' + srv.address().port + '/royal/index.html';
  await p.goto(URL); await p.evaluate(() => window.RoyalJourney.reset()); await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go');
  await p.waitForSelector('#rjname'); await p.fill('#rjname', 'Zalmy'); await press(p, phone, '.rj-go');
  // consent (seat D), if wired
  await p.waitForSelector('.rp-card, .rj-meter', {timeout:8000}); const consent = !!(await p.$('.rp-card'));
  if(consent){ const t = await text(p, '.rp-card'); ok(/parent or guardian/i.test(t) && /nothing is recorded or sent/i.test(t), T('consent screen between the name and the mic check, for a parent or guardian, says nothing is recorded in this test'));
    await press(p, phone, (await p.$('.rp-teacher')) ? '.rp-teacher' : '.rp-later'); } else ok(false, T('consent screen between the name and the mic check (seat D) is shown'));
  // mic blocked, then unplugged, then back (synthetic)
  await p.waitForSelector('.rj-meter'); await press(p, phone, '.rj-go'); await p.waitForFunction(() => /blocked/.test(document.querySelector('.rj-scene').textContent), null, {timeout:8000}).catch(() => {});
  ok(/blocked/.test(await text(p, '.rj-scene')), T('mic blocked at set-up: "' + (await text(p, '.rj-card p')).slice(0, 70) + '"'));
  await p.evaluate(() => window.__micSet('granted', false)); await press(p, phone, '.rj-go'); await p.waitForFunction(() => /No microphone/.test(document.querySelector('.rj-scene').textContent), null, {timeout:8000}).catch(() => {});
  ok(/No microphone/.test(await text(p, '.rj-scene')), T('mic unplugged at set-up: "' + (await text(p, '.rj-card p')).slice(0, 70) + '"'));
  ok(await nev(p) === 0, T('no reading recorded while the mic is off at set-up'));
  await p.evaluate(() => window.__micSet('granted', true)); await press(p, phone, '.rj-go');
  // placement (made-up new reader: knows nothing yet)
  for(let n = 0; n < 20; n++){ await p.waitForSelector('.rj-card .rj-big, .rj-strip.on', {timeout:20000}); if(await p.$('.rj-card .rj-big')) break; await score(p, phone, false); await p.waitForTimeout(120); }
  const r0 = await p.evaluate(() => window.RoyalJourney.reader()); ok(r0.mic === 'ok' && r0.place.start === 0, T(`mic back -> checked (${r0.mic}); placed at lesson ${r0.place.start} after ${r0.place.probes.length} reads`));
  await press(p, phone, '.rj-go');
  // chapter
  let unplugged = false, missed = false, rewarded = false, endT = '', pausedOk = null;
  for(let n = 0; n < 90; n++){ const s = await step(p); if(!s || !s.t) break;
    if(s.t === 'end'){ endT = await text(p, '.rj-done'); break; }
    if(s.t === 'fly'){ if(await p.$('.rj-flight')) await flight(p); else { await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go'); }
      await p.waitForFunction(k => (window.RoyalJourney.step() || {}).k !== k, s.k, {timeout:8000}).catch(() => {}); continue; }
    if(s.t === 'open'){ await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go'); await p.waitForTimeout(250); continue; }
    if(s.t === 'pick'){ const a = await p.evaluate(() => { const c = window.RoyalJourney.reader().ch, s = c.steps[c.k], its = s.its.filter(Boolean); return its[(s.n || 0) % its.length].answer; });
      await press(p, phone, `.rj-sign[data-o="${a}"]`); await p.waitForTimeout(900); continue; }
    if(s.t === 'read' && !unplugged){ unplugged = true; await p.waitForSelector('.rj-strip.on');
      const e0 = await nev(p); await p.evaluate(() => window.__micSet('granted', false)); await p.waitForTimeout(600);
      const card = (await text(p, '.rj-micpause')) || (await text(p, '.rj-scene'));   // A's pause is a dialog over the page; the candidate's is a card in the scene
      const on = await p.evaluate(() => { const b = document.querySelector('.rj-strip.on .rj-ok'); if(!b || b.disabled) return false; const r = b.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!h && (h === b || b.contains(h)); });   // scoring is live only if the Right button is enabled and on top if(phone) await p.tap('.rj-ok', {timeout:1500}).catch(() => {}); else await p.keyboard.press('r'); await p.waitForTimeout(300);
      const e1 = await nev(p); await p.evaluate(() => window.__micSet('granted', true)); await p.waitForTimeout(700); if(await p.$('.rj-micpause [data-try]')){ if(phone) await p.tap('.rj-micpause [data-try]'); else await p.click('.rj-micpause [data-try]'); await p.waitForTimeout(400); }
      const s2 = await step(p), back = !!(await p.$('.rj-strip.on')) && !(await p.$('.rj-micpause'));
      pausedOk = ok(/went off|Plug it in|unplugged/.test(card) && !on && e1 === e0 && s2.k === s.k && back, T(`mic unplugged mid-read: ${/went off|Plug it in|unplugged/.test(card) ? 'recovery card "' + card.slice(0, 50) + '"' : 'no recovery card'}, Right button ${on ? 'still live' : 'paused or covered'}, Right pressed while off wrote ${e1 - e0}; plugged back -> step ${s2.t} ${s2.k} (was ${s.t} ${s.k})`));
      if(!back){ await p.reload(); await p.waitForSelector('.rj-go'); await press(p, phone, '.rj-go'); } continue; }
    const miss = s.t === 'read' && !missed; if(miss) missed = true;
    await score(p, phone, !miss);
    if(s.t === 'gate'){ rewarded = await p.waitForSelector('.rj-gatesign.open', {timeout:3000}).then(() => true, () => false); }
    await p.waitForTimeout(s.t === 'gate' ? 1900 : 700); }
  const R = await p.evaluate(() => { const r = window.RoyalJourney.reader(); return {ev:r.events, done:r.done, ch:r.ch}; }), ev = R.ev;
  const miss = ev.findIndex(e => e.result === 'notyet' && e.mode === 'read' && /^read:/.test(e.itemId)), shown = miss >= 0 ? ev[miss].itemId.slice(5) : null;
  ok(miss >= 0 && ev.slice(miss).some(e => e.itemId === 'repair:' + shown && e.aidUsed) && ev.slice(miss).some(e => e.itemId === 'again:' + shown && e.result === 'right' && !e.aidUsed), T(`deliberate miss on ${shown}: Not yet -> repair with help -> fresh read alone, right`));
  ok(rewarded && /gate is open|lamp is lit/i.test(endT) && Object.keys(R.done).length === 1, T(`reward: the gate opened on his read; end card "${endT.slice(0, 60)}"; lesson marked done`));
  // flight never gives oral credit
  const fly = ev.filter(e => /^fly:/.test(e.itemId)), oral = await p.evaluate(() => { const RR = window.RoyalRecords, evs = window.RoyalJourney.reader().events, a = RR.empty(evs[0].syntheticReaderKey), b = RR.empty(evs[0].syntheticReaderKey);
    evs.forEach(e => RR.add(a, e)); evs.filter(e => !/^fly:/.test(e.itemId)).forEach(e => RR.add(b, e)); const o = R => JSON.stringify(Object.keys(R.skills).sort().map(k => [k, R.skills[k].oral, R.skills[k].status]));
    return {same:o(a) === o(b), recogA:Object.values(a.skills).reduce((n, s) => n + s.recog.right + s.recog.notyet, 0), recogB:Object.values(b.skills).reduce((n, s) => n + s.recog.right + s.recog.notyet, 0)}; });
  ok(fly.length > 0 && fly.every(e => e.mode !== 'read' && e.verifiedBy === 'none') && oral.same && oral.recogA > oral.recogB, T(`flight: ${fly.length} events, all recognize/replay with no adult; spoken evidence and status identical with and without them (recognition count ${oral.recogB} -> ${oral.recogA})`));
  // the grown-up report
  await p.click('.rj-grown'); const panel = await text(p, '.rj-panel');
  const adult = new Map(ev.filter(e => e.mode === 'read' && e.verifiedBy === 'adult').map(e => [e.at + '|' + e.itemId, e])), rights = [...adult.values()].filter(e => e.result === 'right').length;
  if(/Read aloud, scored by you:/.test(panel)) ok(panel.includes(`Read aloud, scored by you: ${rights} right of ${adult.size}`), T(`report read-aloud total matches his events (${rights} of ${adult.size})`));
  else {   // candidate 7: A shows the lane B precision view instead: one read per grown-up press (attemptId), help apart. Counted here from his events, not from B code
    const P = new Map(ev.filter(e => e.mode === 'read' && e.verifiedBy === 'adult').map(e => [e.attemptId || e.at + '|' + e.itemId.replace(/^(read|again|repair):/, ''), e])), pr = [...P.values()], al = pr.filter(e => !e.aidUsed && !/^repair:/.test(e.itemId)), ar = al.filter(e => e.result === 'right').length, hp = pr.length - al.length;
    ok(panel.includes(`Read alone to a grown-up: ${ar} of ${al.length} reads right`) && panel.includes(`With help (not counted as reading alone): ${hp}`), T(`report (B precision view) matches his presses: ${ar} of ${al.length} read alone right, ${hp} with help, from ${adult.size} skill events`)); }
  ok(/Tapped or flown \(not reading\)/.test(panel), T('report keeps tapped and flown apart from reading aloud'));
  ok(/of 3 different/.test(panel), T('report has the skill map (n of 3 different items)'));
  ok(/microphone works \(nothing recorded\)/.test(panel), T('report says the mic works and nothing is recorded'));
  ok(/Recording is off/.test(panel) && /nothing is recorded/i.test(panel) && /Delete Zalmy/.test(panel), T('report has the recording part (off, teacher set him up) and Delete'));
  await p.click('.rj-panel [data-close]');
  // reopen after the reward
  await press(p, phone, '.rj-done .rj-go'); await p.waitForSelector('.rj-title'); const k1 = await p.evaluate(() => ({get:[...window.__keys.get], set:[...window.__keys.set]})); await p.close();
  const q = await ctx.newPage(); q.on('pageerror', e => { errs++; p.errs.push(e.message); }); await q.goto(URL); await q.waitForSelector('.rj-go');
  const lbl = await text(q, '.rj-go'), who = await text(q, '.rj-who'); await press(q, phone, '.rj-go'); const s3 = await step(q);
  ok(lbl === 'CONTINUE' && s3 && s3.lesson === 1 && s3.k === 0, T(`reopen after the reward: "${lbl}" (${who}) -> lesson ${s3 && s3.lesson}, step ${s3 && s3.k}`));
  // storage: 1.0 keys never read or changed, 2.0 writes only royal- keys
  const st = await q.evaluate(old => { const get = [...window.__keys.get], set = [...window.__keys.set]; return {vals:Object.keys(old).every(k => window.__raw(k) === old[k]), get, set}; }, OLD);
  st.get = st.get.concat(k1.get); st.set = st.set.concat(k1.set); const readOld = st.get.filter(k => !/^(royal-|__)/.test(k)), wrote = st.set.filter(k => !/^royal-/.test(k));
  ok(st.vals && !readOld.length && !wrote.length, T(`storage: made-up 1.0 keys unchanged and never read; 2.0 wrote only ${[...new Set(st.set)].join(', ')}${readOld.length ? '; READ ' + readOld.join(',') : ''}${wrote.length ? '; WROTE ' + wrote.join(',') : ''}`));
  ok(!p.errs.length && !p.off.length, T(`no page errors (${p.errs.length}${p.errs.length ? ': ' + p.errs[0] : ''}), nothing left the page (${p.off.length}${p.off.length ? ': ' + p.off.join(' ') : ''})`));
  if(p.fonts) info(T(`the page asked fonts.googleapis.com for fonts ${p.fonts} time(s) (blocked here; a real device would call Google)`));
  await ctx.close(); }

(async () => { await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']});
  info(`${LABEL}; Chromium ${b.version()} EMULATION, synthetic mic stand-in; no Chromebook, no child, nothing recorded`);
  for(const phone of [false, true]) await run(b, phone).catch(e => { ok(false, `${phone ? 390 : 1366}: run stopped: ${String(e.message).split('\n')[0]}`); });
  await b.close(); srv.close(); console.log(gaps || errs ? `${gaps} GAP, ${errs} page errors` : 'all ok'); process.exit(gaps || errs ? 1 : 0); })();
