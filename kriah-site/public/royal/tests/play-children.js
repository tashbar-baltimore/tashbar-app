// Royal Journey (2.0, lane A): three made-up children play the WHOLE journey the way a child and his grown-up would.
//   Noam  new reader, 1366x768, keys and mouse; his parent answers the recording questions (no); the microphone works, is UNPLUGGED
//         in the middle of chapter 1 (pause, Try again), then turned OFF by the browser (pause, the grown-up listens); a deliberate
//         miss on his first fresh read and in the flight; chapter 1, then chapter 2 in the same sitting.
//   Eli   returning reader, 390x844, touch; a teacher sets him up; chapter 1 today; the page is closed; he comes back the NEXT DAY.
//   Moshe older remedial reader (age 12), 390x844 touch and 1366x768 mouse; the browser blocks the microphone at the check (the
//         grown-up listens); knows every letter but no nekudos; mixes Kometz and Pasach once.
// No real child, no real record, nothing recorded: the microphone is Chromium's synthetic test device, and its permission and
// plugged state are made up in the page (navigator.permissions / enumerateDevices), never a real device.
// Run: node kriah-site/public/royal/tests/play-children.js [shots dir]   Writes children.json (every screen's words) beside the shots.
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const PUB = path.join(__dirname, '..', '..'), PICS = path.join(PUB, '..', '..', 'art', 'pics'), SHOTS = process.argv[2] || null;
const BUNDLE = process.env.BUNDLE || null, ONLY = process.env.ONLY || '';
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = BUNDLE && u.startsWith('/royal/') ? path.join(BUNDLE, u.slice(7) || 'index.html') : u.startsWith('/art/') ? path.join(PICS, path.basename(u)) : path.join(PUB, u.endsWith('/') ? u + 'index.html' : u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':types[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) fails++; return c; };
const LOG = [];
const MIC = () => {   // made-up microphone state, controlled by the test: permission and whether one is plugged in
  window.__mic = {perm:'granted', device:true}; const ps = {state:'granted', onchange:null, name:'microphone'}; const n = navigator;
  const q0 = n.permissions && n.permissions.query ? n.permissions.query.bind(n.permissions) : null;
  if(n.permissions) n.permissions.query = d => d && d.name === 'microphone' ? Promise.resolve(Object.assign(ps, {state:window.__mic.perm})) : q0 ? q0(d) : Promise.reject(new Error('no'));
  if(n.mediaDevices){ const g0 = n.mediaDevices.getUserMedia.bind(n.mediaDevices);
    n.mediaDevices.enumerateDevices = () => Promise.resolve(window.__mic.device ? [{kind:'audioinput', deviceId:'synthetic', label:'', groupId:'s'}] : []);
    n.mediaDevices.getUserMedia = c => window.__mic.perm === 'denied' ? Promise.reject(Object.assign(new Error('denied'), {name:'NotAllowedError'})) : !window.__mic.device ? Promise.reject(Object.assign(new Error('none'), {name:'NotFoundError'})) : g0(c); }
  window.__setMic = (perm, device) => { window.__mic.perm = perm; window.__mic.device = device; ps.state = perm; if(ps.onchange) ps.onchange(); n.mediaDevices.dispatchEvent(new Event('devicechange')); };
  window.__said = []; const fake = {speak:u => window.__said.push(u.text), cancel:() => {}, getVoices:() => [], speaking:false};
  try{ Object.defineProperty(window, 'speechSynthesis', {value:fake, configurable:true}); }catch(e){} window.SpeechSynthesisUtterance = function(t){ this.text = t; }; };
const NEXTDAY = () => { const D = Date, off = 86400000 + 3600000; class FD extends D { constructor(...a){ a.length ? super(...a) : super(D.now() + off); } static now(){ return D.now() + off; } } window.Date = FD; };

async function page(b, phone, extra){ const ctx = await b.newContext({viewport:phone ? {width:390, height:844} : {width:1366, height:768}, hasTouch:phone, permissions:['microphone']});
  const p = await ctx.newPage(); return prep(p, ctx, extra); }
async function prep(p, ctx, extra){ p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.addInitScript(MIC); if(extra) await p.addInitScript(extra); p.ctx = ctx; return p; }
const J = (p, f, a) => p.evaluate(f, a);
async function shot(p, name){ if(SHOTS){ await p.waitForTimeout(450); await p.screenshot({path:path.join(SHOTS, name + '.png')}); } }
async function press(p, how, sel){ await p.waitForSelector(sel, {state:'visible', timeout:9000}); if(how === 'touch') await p.tap(sel); else if(how === 'keys'){ await p.focus(sel); await p.keyboard.press('Enter'); } else await p.click(sel); }
async function score(p, how, right){ await p.waitForSelector('.rj-strip.on', {timeout:9000}); if(how === 'keys') await p.keyboard.press(right ? 'r' : 'n'); else await press(p, how, right ? '.rj-ok' : '.rj-no'); await p.waitForTimeout(150); }
// what he sees: the screen's words (guide line, card, strip), the Hebrew he reads, and where it sits
const words = p => J(p, () => { const t = s => [...document.querySelectorAll(s)].filter(e => e.offsetParent).map(e => e.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const st = window.RoyalJourney.step(); return {step: st && st.t, lesson: st && st.lesson, guide: t('.rj-guide:not([hidden]) p'), card: t('.rj-card h2, .rj-card p, .rj-banner p, .rj-goal, .rj-objective'), strip: t('.rj-strip.on .rj-line'),
    heb: t('.rj-on .rj-heb, .rj-gatesign .rj-heb'), gold: [...document.querySelectorAll('.rj-gold, .rj-go')].filter(e => e.offsetParent && !e.closest('.rj-panel')).length,
    bg: ([...document.querySelectorAll('.rj-bga.on, .rj-bgb.on')][0] || {src:''}).src.split('/').pop(), lights: document.querySelectorAll('.rj-lamp').length, lit: document.querySelectorAll('.rj-lamp.on').length}; });
async function note(p, who, what){ const w = await words(p); LOG.push(Object.assign({who, what}, w)); return w; }

// the child's knowledge: placement answers and the reads he gets right (a deliberate miss where asked)
async function placement(p, how, knows, who){ let n = 0; while(!(await p.$('.rj-banner .rj-big')) && n < 16){
    await p.waitForSelector('.rj-on .rj-heb, .rj-signs .rj-sign:not([disabled]), .rj-banner .rj-big', {timeout:8000});
    if(await p.$('.rj-signs .rj-sign:not([disabled])')){   // a look-alike pair: he taps the one the grown-up names
      const pk = await J(p, () => { const m = (document.querySelector('.rj-line') || {}).textContent.match(/Which one is ([^?]+)\?/), N = window.KriahCourse.NAME || {}, nm = m && m[1].trim();
        const opts = [...document.querySelectorAll('.rj-sign')].map(b => b.dataset.o), right = opts.find(o => N[o] === nm) || opts[0]; return {opts, right}; });
      if(!n) await note(p, who, 'place-pick'), await shot(p, who + '-03d-place-pick');
      const tap = knows(pk.right) ? pk.right : pk.opts.find(o => o !== pk.right); await p.click(`.rj-sign[data-o="${tap}"]`); n++; await p.waitForTimeout(700); continue; }
    if(await p.$('.rj-banner .rj-big')) break;
    const t = (await p.textContent('.rj-on .rj-heb').catch(() => '')) || ''; await score(p, how, knows(t)); n++; await p.waitForTimeout(160); }
  await note(p, who, 'placed'); await shot(p, who + '-04-placed'); return n; }

async function flight(p, how, who, missOnce){ let missed = !missOnce, n = 0;
  for(let k = 0; k < 150; k++){ const s = await J(p, () => { const f = window.RoyalJourney.flight; if(!f) return null; const st = f.state, it = f.items[st.gate];
      return {ph:st.phase, gate:st.gate, ans:it && it.answer, signs:[...document.querySelectorAll('.rf-sign')].map(d => d.dataset.letter), sum:!!document.querySelector('.rf-card.in .rf-sum'), card:!!document.querySelector('.rf-card.in .rf-go')}; });
    if(!s){ await p.waitForTimeout(200); continue; }
    if(s.sum){ await shot(p, who + '-fly-end'); await p.click('.rf-card.in .rf-go'); return n; }
    if(s.card){ await p.click('.rf-card.in .rf-go'); await p.waitForTimeout(300); continue; }
    if(s.ph !== 'fly' || !s.signs.length){ await p.waitForTimeout(150); continue; }
    await p.waitForTimeout(700);   // human speed: he looks first
    let k2 = s.signs.indexOf(s.ans); if(!missed && s.signs.length > 1){ missed = true; k2 = (k2 + 1) % s.signs.length; }
    const sel = `.rf-sign[data-k="${k2}"]`; if(how === 'touch'){ const e = await p.$(sel); const bb = e && await e.boundingBox(); if(bb) await p.touchscreen.tap(bb.x + bb.width/2, bb.y + bb.height/2); } else await p.click(sel, {force:true}).catch(() => {});
    n++; await p.waitForFunction(g => { const f = window.RoyalJourney.flight; return !f || f.state.gate !== g || f.state.phase !== 'fly' || !!document.querySelector('.rf-card.in'); }, s.gate, {timeout:9000}).catch(() => {}); }
  return n; }

// one chapter, as he and the grown-up play it; hooks: {after: {stepKind: async fn}} run once when that step first shows
async function chapter(p, how, who, o){ o = o || {}; const seen = {}; let missRead = !!o.missRead, missPick = !!o.missPick, t0 = Date.now();
  for(let n = 0; n < 140; n++){ const st = await J(p, () => window.RoyalJourney.step()); if(!st || !st.t) break; const t = st.t;
    const key = t + (st.again ? '-again' : '') + (st.review ? '-review' : ''), first = !seen[key]; seen[key] = (seen[key] || 0) + 1;
    if(first){ await note(p, who, key); await shot(p, `${who}-L${st.lesson}-${key}`); }
    if(first && o.after && o.after[t]){ await o.after[t](); }
    if(t === 'run'){ if(await p.$('.rj-runsay .rj-go')) await press(p, how, '.rj-go'); else if(await p.$('.rj-strip.on')) await score(p, how, true); else await p.waitForTimeout(400); await p.waitForTimeout(150); continue; }   // the road run after the lamp: Go, then a Right for each sign
    if(t === 'fly'){ if(await p.$('.rj-flight')){ await flight(p, how, `${who}-L${st.lesson}`, o.missFly); await p.waitForTimeout(500); continue; } await press(p, how, '.rj-go'); continue; }
    if(t === 'open' || t === 'end'){ if(t === 'end'){ const w = await note(p, who, 'end-card'); await p.waitForSelector('.rj-go', {timeout:9000}); return {s:Math.round((Date.now() - t0) / 1000), seen, end:w, lesson:st.lesson}; } await press(p, how, '.rj-go'); await p.waitForTimeout(300); continue; }
    if(t === 'pick'){ const right = await J(p, () => { const r = window.RoyalJourney.reader(), s = r.ch.steps[r.ch.k], its = s.its.filter(Boolean); return its[(s.n || 0) % its.length].answer; });
      let sel = `.rj-sign[data-o="${right}"]`; if(missPick){ missPick = false; const w = await p.$(`.rj-sign:not([data-o="${right}"])`); if(w){ await (how === 'touch' ? w.tap() : w.click()); await p.waitForTimeout(2300); continue; } }
      await (how === 'touch' ? p.tap(sel) : p.click(sel)); await p.waitForTimeout(800); continue; }
    if(['teach', 'together', 'read', 'row', 'repair', 'gate'].includes(t)){ let right = true; if((t === 'read' || t === 'row') && missRead){ missRead = false; right = false; }
      await score(p, how, right); await p.waitForTimeout(t === 'gate' ? 2000 : 700); continue; }
    await p.waitForTimeout(300); }
  return {s:Math.round((Date.now() - t0) / 1000), seen}; }

async function begin(p, how, who, name, o){ await p.goto(o.url); await J(p, () => { window.RoyalJourney.reset(); window.RoyalJourney.state().sound = true; });   // the voice on, so the voice rule is really checked await p.waitForSelector('.rj-go'); await note(p, who, 'home'); await shot(p, who + '-00-home');
  const t0 = Date.now(); await press(p, how, '.rj-go'); await p.waitForSelector('#rjname'); await p.fill('#rjname', name); await shot(p, who + '-01-name'); await press(p, how, '.rj-go');
  await p.waitForSelector('.rj-on .rj-heb, .rj-signs .rj-sign', {timeout:12000});   // Royal Next: he reads at once; the parent's questions and the microphone are in For grown-ups
  if(!o.parent && !o.micDenied){ const setup = Math.round((Date.now() - t0) / 100) / 10; await note(p, who, 'first-read'); await shot(p, who + '-03c-first-read'); return setup; }
  await press(p, how === 'keys' ? 'mouse' : how, '.rj-grown'); await p.waitForSelector('.rj-panel'); await J(p, () => document.querySelector('[data-mic]').click());
  await p.waitForSelector('.rp-card', {timeout:9000}); await shot(p, who + '-02-consent');
  if(o.parent){ await press(p, how, '.rp-parent'); await p.waitForSelector('#kkc-rec'); await p.check('input[name="kkc-who"][value="parent"]'); await p.check('input[name="kkc-rec"][value="no"]'); await shot(p, who + '-02b-consent-parent'); await press(p, how, 'form.rp-card .rj-go'); }
  else await press(p, how, '.rp-teacher');
  if(o.micDenied) await J(p, () => window.__setMic('denied', true));
  await p.waitForSelector('.rj-meter, .rj-adult', {timeout:9000}); await shot(p, who + '-03-mic');
  if(o.micDenied){ await press(p, how, '.rj-go').catch(() => {}); await p.waitForTimeout(800); await note(p, who, 'mic-denied'); await shot(p, who + '-03b-mic-denied'); await press(p, how, '.rj-adult'); }
  else { await press(p, how, '.rj-go'); }
  await p.waitForSelector('.rj-on .rj-heb, .rj-signs .rj-sign', {timeout:12000}); const setup = Math.round((Date.now() - t0) / 100) / 10; await note(p, who, 'first-read'); await shot(p, who + '-03c-first-read');
  return setup; }

(async () => {
  await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/royal/`;
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required']});
  const res = {};
  const voice = async (p, who) => { const said = await J(p, () => window.__said.slice()); const bad = said.filter(t => /[\u0590-\u05FF]/.test(t));
    const names = await J(p, ts => ts.filter(t => !window.RoyalJourney.sayable(t)), said); ok(!bad.length && !names.length, `${who}: voice: ${said.length} lines spoken, none with a letter name or Hebrew`); };
  const events = p => J(p, () => window.RoyalJourney.reader().events.length);
  const errs = (p, who) => ok(!p.errs.length, `${who}: no page errors ${p.errs.slice(0, 2).join(' | ')}`);

  if(!ONLY || ONLY.includes('noam')){ // ---- Noam: new reader, 1366, keys; parent answers; mic unplugged then turned off mid-chapter
    const who = 'noam', p = await page(b, false), how = 'keys'; const setup = await begin(p, how, who, 'Noam', {url, parent:true});
    const n = await placement(p, how, () => false, who); await press(p, how, '.rj-go');
    const c1 = await chapter(p, how, who, {missRead:true, missPick:true, missFly:true, after:{
      together: async () => { const e0 = await events(p); await J(p, () => window.__setMic('granted', false)); const pause = await p.waitForSelector('.rj-micpause', {timeout:4000}).catch(() => null);
        ok(!!pause, `${who}: unplugged mid-chapter: a plain pause card`); await shot(p, who + '-mic-unplugged');
        await p.keyboard.press('r'); ok(await events(p) === e0, `${who}: a press while paused scores nothing`);
        const k0 = await J(p, () => window.RoyalJourney.step().k); await J(p, () => window.__setMic('granted', true)); await p.click('.rj-micpause [data-try]').catch(() => {}); await p.waitForTimeout(600);
        ok(!(await p.$('.rj-micpause')) && (await J(p, () => window.RoyalJourney.step().k)) === k0, `${who}: plugged back, Try again: the same step goes on`);
        await J(p, () => window.__setMic('denied', true)); await p.waitForSelector('.rj-micpause', {timeout:4000}).catch(() => {}); await note(p, who, 'mic-off'); await shot(p, who + '-mic-off');
        await p.click('.rj-micpause [data-adult]'); await p.waitForTimeout(400); ok(!(await p.$('.rj-micpause')) && (await J(p, () => window.RoyalJourney.reader().mic)) === 'adult', `${who}: turned off: the grown-up listens, same step`); } }});
    ok(!!c1.end, `${who}: chapter 1 ends (${c1.s} s)`); await shot(p, who + '-L0-end');
    await press(p, how, '.rj-go'); await p.waitForTimeout(600); await note(p, who, 'home-after-1'); await shot(p, who + '-05-home-after-1');
    await press(p, how, '.rj-go'); const c2 = await chapter(p, how, who, {}); ok(!!c2.end, `${who}: chapter 2 ends (${c2.s} s)`);
    await voice(p, who); errs(p, who); res[who] = {setup, placementReads:n, ch1:c1.s, ch2:c2.s, consent:await J(p, () => window.KKConsent && window.KKConsent.of(window.RoyalJourney.reader()))}; await p.ctx.close(); }

  if(!ONLY || ONLY.includes('eli')){ // ---- Eli: returning, 390 touch; teacher; chapter 1, close, next day back
    const who = 'eli', p = await page(b, true), how = 'touch'; const setup = await begin(p, how, who, 'Eli', {url});
    const n = await placement(p, how, () => false, who); await press(p, how, '.rj-go');
    const c1 = await chapter(p, how, who, {}); ok(!!c1.end, `${who}: chapter 1 ends (${c1.s} s)`); await press(p, how, '.rj-go'); await p.waitForTimeout(500);
    const ctx = p.ctx; await p.close(); const q = await prep(await ctx.newPage(), ctx, NEXTDAY); await q.goto(url); await q.waitForSelector('.rj-go');
    const h = await note(q, who, 'home-next-day'); await shot(q, who + '-06-home-next-day');
    ok(h.gold === 1, `${who}: next day: one gold button on home (${h.gold})`);
    await press(q, how, '.rj-go'); const c2 = await chapter(q, how, who, {}); ok(!!c2.end, `${who}: next day, chapter 2 ends (${c2.s} s)`);
    await voice(q, who); errs(q, who); res[who] = {setup, placementReads:n, ch1:c1.s, ch2:c2.s}; await ctx.close(); }

  for(const [phone, how] of [[true, 'touch'], [false, 'mouse']]){ if(ONLY && !ONLY.includes('moshe')) break;
    const who = 'moshe-' + (phone ? 390 : 1366), p = await page(b, phone); const setup = await begin(p, how, who, 'Moshe', {url, micDenied:true});
    const n = await placement(p, how, t => !/[\u05B0-\u05BB\u05C7]/.test(t), who); const pl = await J(p, () => window.RoyalJourney.reader().place);
    ok(/Kometz|Pasach/.test(LOG[LOG.length - 1].card.join(' ')), `${who}: placed at Kometz and Pasach after ${n} reads`); await press(p, how, '.rj-go');
    const c1 = await chapter(p, how, who, {missRead:true}); ok(!!c1.end, `${who}: chapter ends (${c1.s} s)`);
    let c2 = null;
    if(phone){ // the next day: CONTINUE goes to the look-alike chapter; lane B's review (chazara) may come first
      await press(p, how, '.rj-go'); await p.waitForTimeout(500); const ctx = p.ctx; await voice(p, who); errs(p, who); await p.close();
      const q = await prep(await ctx.newPage(), ctx, NEXTDAY); await q.goto(url); await q.waitForSelector('.rj-go'); await note(q, who, 'home-next-day'); await shot(q, who + '-06-home-next-day');
      await press(q, how, '.rj-go'); c2 = await chapter(q, how, who, {}); ok(!!c2.end, `${who}: next day, chapter ${c2.lesson} ends (${c2.s} s)`); await voice(q, who); errs(q, who); await ctx.close(); }
    else { await voice(p, who); errs(p, who); await p.ctx.close(); }
    res[who] = {setup, placementReads:n, ch1:c1.s, ch2:c2 && c2.s, place:pl && pl.start}; }

  if(!ONLY || ONLY.includes('dovi')){ // ---- Dovi: knows the fortress letters; the land's review chapter (test hook: the grown-up's chosen start)
    const who = 'dovi', p = await page(b, false), how = 'mouse'; const setup = await begin(p, how, who, 'Dovi', {url});
    await placement(p, how, () => true, who); await J(p, () => window.RoyalJourney.startAt(6));
    const c = await chapter(p, how, who, {missRead:true}); ok(!!c.end, `${who}: review chapter ends (${c.s} s)`);
    await voice(p, who); errs(p, who); res[who] = {setup, ch:c.s}; await p.ctx.close(); }

  if(SHOTS) fs.writeFileSync(path.join(SHOTS, 'children.json'), JSON.stringify({res, screens:LOG}, null, 1));
  console.log(JSON.stringify(res)); console.log(fails ? `${fails} FAIL` : 'all ok'); await b.close(); srv.close(); process.exit(fails ? 1 : 0); })();
