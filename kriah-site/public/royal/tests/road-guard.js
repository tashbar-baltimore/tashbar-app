// Royal Journey (2.0, lane A), candidate 7: THE PRESS GUARD on the road run (Dot 7f23f2c9, owner 10:00 ET). One made-up reader per size
// (1366x768 keys and mouse; 390x844 touch). On the road: a held R or N gives ONE verdict (its repeats are ignored); fast deliberate presses
// still count; nothing is scored while the grown-up panel is open (keys or a click forced on the buttons) or while the page is hidden;
// a sign shown while the page is hidden starts its clock only once he can see it; one word with several skills is one read and one move;
// help never moves him and never counts as reading alone (lane B's precision view: reads by press, help apart); a reload after the
// final press and before the gate opens brings exactly one end card, then one next chapter, with no stale callback; a later day's road
// starts fresh. Emulation only: a made-up reader, a fake voice, Chromium's synthetic microphone; nothing recorded.
// Run: node kriah-site/public/royal/tests/road-guard.js [shots dir]   (BUNDLE=dir plays a bundle; LESSON=n picks the lesson)
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const PUB = path.join(__dirname, '..', '..'), PICS = path.join(PUB, '..', '..', 'art', 'pics'), SHOTS = process.argv[2] || null;
const BUNDLE = process.env.BUNDLE || null, ONLY = process.env.ONLY || '';
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = BUNDLE && u.startsWith('/royal/') ? path.join(BUNDLE, u.slice(7) || 'index.html') : u.startsWith('/art/') ? path.join(PICS, path.basename(u)) : path.join(PUB, u.endsWith('/') ? u + 'index.html' : u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':types[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) fails++; return c; };
if(SHOTS) fs.mkdirSync(SHOTS, {recursive:true});
const MIC = () => { window.__mic = {perm:'granted', device:true}; const ps = {state:'granted', onchange:null, name:'microphone'}; const n = navigator;
  const q0 = n.permissions && n.permissions.query ? n.permissions.query.bind(n.permissions) : null;
  if(n.permissions) n.permissions.query = d => d && d.name === 'microphone' ? Promise.resolve(Object.assign(ps, {state:window.__mic.perm})) : q0 ? q0(d) : Promise.reject(new Error('no'));
  if(n.mediaDevices){ const g0 = n.mediaDevices.getUserMedia.bind(n.mediaDevices);
    n.mediaDevices.enumerateDevices = () => Promise.resolve(window.__mic.device ? [{kind:'audioinput', deviceId:'synthetic', label:'', groupId:'s'}] : []);
    n.mediaDevices.getUserMedia = c => window.__mic.perm === 'denied' ? Promise.reject(Object.assign(new Error('denied'), {name:'NotAllowedError'})) : g0(c); }
  window.__setMic = (perm, device) => { window.__mic.perm = perm; window.__mic.device = device; ps.state = perm; if(ps.onchange) ps.onchange(); n.mediaDevices.dispatchEvent(new Event('devicechange')); };
  window.__said = []; const fake = {speak:u => window.__said.push(u.text), cancel:() => {}, getVoices:() => [], speaking:false};
  try{ Object.defineProperty(window, 'speechSynthesis', {value:fake, configurable:true}); }catch(e){} window.SpeechSynthesisUtterance = function(t){ this.text = t; }; };
const NEXTDAY = () => { const D = Date, off = 86400000 + 3600000; class FD extends D { constructor(...a){ a.length ? super(...a) : super(D.now() + off); } static now(){ return D.now() + off; } } window.Date = FD; };
async function prep(p, ctx, extra){ p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.addInitScript(MIC); if(extra) await p.addInitScript(extra); p.ctx = ctx; return p; }
async function page(b, phone){ const ctx = await b.newContext({viewport:phone ? {width:390, height:844} : {width:1366, height:768}, hasTouch:phone, permissions:['microphone']}); return prep(await ctx.newPage(), ctx); }
const J = (p, f, a) => p.evaluate(f, a);
async function press(p, how, sel){ await p.waitForSelector(sel, {state:'visible', timeout:9000}); if(how === 'touch') await p.tap(sel); else if(how === 'keys'){ await p.focus(sel); await p.keyboard.press('Enter'); } else await p.click(sel); }
async function score(p, how, right){ await p.waitForSelector('.rj-strip.on', {timeout:9000}); if(how === 'keys') await p.keyboard.press(right ? 'r' : 'n'); else await press(p, how, right ? '.rj-ok' : '.rj-no'); await p.waitForTimeout(150); }
let url;
async function begin(p, how, name, o){ await p.goto(o.url); await J(p, () => { window.RoyalJourney.reset(); window.RoyalJourney.state().sound = true; });
  await press(p, how, '.rj-go'); await p.waitForSelector('#rjname'); await p.fill('#rjname', name); await press(p, how, '.rj-go');
  await p.waitForSelector('.rp-card', {timeout:9000}); await press(p, how, '.rp-teacher');
  await J(p, () => window.__setMic('denied', true)); await p.waitForSelector('.rj-meter, .rj-adult', {timeout:9000});
  await press(p, how, '.rj-go').catch(() => {}); await p.waitForTimeout(700); await press(p, how, '.rj-adult');
  await p.waitForSelector('.rj-on .rj-heb, .rj-signs .rj-sign', {timeout:12000}); }
const HID = () => { let h = sessionStorage.getItem('rjhid') === '1'; window.__hide = v => { h = !!v; sessionStorage.setItem('rjhid', v ? '1' : '0'); document.dispatchEvent(new Event('visibilitychange')); };
  Object.defineProperty(Document.prototype, 'hidden', {configurable:true, get(){ return h; }}); Object.defineProperty(Document.prototype, 'visibilityState', {configurable:true, get(){ return h ? 'hidden' : 'visible'; }}); };
let LESSON = 14; const LESSONS = (process.env.LESSONS || '14,33').split(',').map(Number);   // letters on the Chromebook, words with nekudos on the phone
const S = p => J(p, () => { const RJ = window.RoyalJourney, r = RJ.reader(), c = r.ch, x = c && c.steps[c.k] || {}, rr = RJ.run, w = document.querySelector('.rj-walker');
  return {t:x.t, ck:c && c.k, cid:c && c.id, n:x.n, k:x.k, goal:x.goal, fix:!!x.fix, done:!!x.done, rid:x.rid, show:x.q && x.q[x.k] ? x.q[x.k].show : null, ev:r.events.length,
    x:w ? Math.round(parseFloat(w.style.left) || 0) : null, st:rr && rr.alive ? rr.stats() : null, ends:document.querySelectorAll('.rj-done').length, strip:!!document.querySelector('.rj-strip.on')}; });
const evs = (p, n0) => J(p, n0 => window.RoyalJourney.reader().events.slice(n0).map(e => ({id:e.attemptId, item:e.itemId, aid:!!e.aidUsed, res:e.result, ms:e.activeMs, run:e.run, sk:(e.itemSkills || [e.skillId]).length})), n0);
const tapOk = (p, how, right) => how === 'touch' ? p.tap(right ? '.rj-ok' : '.rj-no') : p.click(right ? '.rj-ok' : '.rj-no');
async function toRoad(p, how, fresh, road){ await J(p, ([L, fresh, road]) => { const RJ = window.RoyalJourney, r = RJ.reader(); r.road = road || 10; RJ.startAt(L); const c = r.ch; c.passed = true; c.k = c.steps.findIndex(s => s.t === 'run'); if(fresh) c.id += '-d2'; }, [LESSON, !!fresh, road || 10]);
  await p.click('.rj-snd'); await p.click('.rj-snd');   // the sound switch saves the state
  await p.reload(); await p.waitForSelector('.rj-go'); await press(p, how, '.rj-go'); await p.waitForSelector('.rj-runon .rj-heb', {timeout:9000}); await p.waitForTimeout(500); }
async function play(b, phone){ const how = phone ? 'touch' : 'keys', who = phone ? 'phone 390 touch' : 'Chromebook 1366 keys';
  const ctx = await b.newContext({viewport:phone ? {width:390, height:844} : {width:1366, height:768}, hasTouch:phone, permissions:['microphone']}); const p = await prep(await ctx.newPage(), ctx, HID);
  await begin(p, how === 'keys' ? 'mouse' : how, 'Test reader ' + (phone ? 'P' : 'C'), {url});
  // candidate 8: a short road (one row of footsteps) keeps candidate 7's sign size; only two rows move the scroll down
  await toRoad(p, how, false, 4); const sz = await J(p, () => { const sc = document.querySelector('.rj-runon .rj-scroll').getBoundingClientRect(), H = innerHeight, W = innerWidth;
    return {w:Math.round(sc.width), want:Math.round(W > 700 ? Math.min(520, W * .88, (H / 2 - 120) * 1.57) : W * .92), two:document.querySelector('.rj-runon').classList.contains('two')}; });
  ok(!sz.two && Math.abs(sz.w - sz.want) <= 2, `${who}: a road of 4 signs (one row of footsteps): the sign scroll is full size, ${sz.w} px (candidate 7: ${sz.want} px)`);
  await toRoad(p, how);
  let a = await S(p); ok(a.t === 'run' && a.st && a.st.presses === 0 && a.goal >= 6, `${who}: on the road of lesson ${LESSON + 1} (goal ${a.goal}, lane C's run mounted, nothing counted)`);
  if(SHOTS) await p.screenshot({path:path.join(SHOTS, `guard-${phone ? 'phone' : 'cb'}-road.png`)});
  // candidate 8: the first line sits clear of the scroll and the goal bar; Shmuli is big enough to follow
  const lay = await J(p, () => { const r = e => e && e.getBoundingClientRect(), cap = r(document.querySelector('.rj-runcap')), sc = r(document.querySelector('.rj-runon .rj-scroll')), g = r(document.querySelector('.rj-goal, .rj-top')), w = r(document.querySelector('.rj-walker i'));
    const hit = (a, b) => !!a && !!b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; return {cap:!!cap, capScroll:hit(cap, sc), scrollGoal:hit(sc, g), wh:w ? Math.round(w.height) : 0, vh:innerHeight}; });
  ok(lay.cap && !lay.capScroll && !lay.scrollGoal, `${who}: road of 10 (two rows of footsteps): the first line is clear of the scroll, and the scroll clear of the goal bar`);
  ok(lay.wh >= Math.min(phone ? 160 : 190, lay.vh * (phone ? .2 : .26)), `${who}: Shmuli on the road is ${lay.wh} px tall (big enough to follow)`);
  // fast deliberate presses: two Rights 90 ms apart are two reads and two moves
  await p.waitForTimeout(400); let e0 = a.ev; await p.keyboard.press('r'); await p.waitForTimeout(90); await p.keyboard.press('r'); await p.waitForTimeout(500); let b1 = await S(p), E = await evs(p, e0);
  ok(b1.n === a.n + 2 && new Set(E.map(e => e.id)).size === 2 && b1.st.presses === 2 && b1.st.rights === 2, `${who}: two quick deliberate Rights (90 ms apart): 2 reads, 2 attemptIds, 2 steps (n ${a.n} -> ${b1.n})`);
  // a held R: one verdict, the key's repeats ignored
  await p.waitForTimeout(400); e0 = b1.ev; await p.keyboard.down('r'); for(let i = 0; i < 5; i++){ await p.waitForTimeout(60); await p.keyboard.down('r'); } await p.keyboard.up('r'); await p.waitForTimeout(500); let c1 = await S(p); E = await evs(p, e0);
  ok(c1.n === b1.n + 1 && new Set(E.map(e => e.id)).size === 1 && c1.st.presses === b1.st.presses + 1, `${who}: R held down (5 repeats): ONE read, one attemptId, one step (n ${b1.n} -> ${c1.n}, ${E.length} skill event(s))`);
  const all = await evs(p, a.ev), byId = {}; all.forEach(e => (byId[e.id] = byId[e.id] || []).push(e)); const multi = Object.values(byId).filter(g => g.length > 1).length;
  ok(Object.values(byId).every(g => g.length === g[0].sk), `${who}: every press so far: its skill events share one attemptId (${multi} press(es) were words with several skills), and 3 presses made 3 steps`);
  // a held N: one Not yet, no step; then the grown-up reads it with him (help): no step, never his own read
  await p.waitForTimeout(400); e0 = c1.ev; await p.keyboard.down('n'); for(let i = 0; i < 5; i++){ await p.waitForTimeout(60); await p.keyboard.down('n'); } await p.keyboard.up('n'); await p.waitForTimeout(500); let d1 = await S(p); E = await evs(p, e0);
  ok(d1.fix && d1.n === c1.n && d1.x === c1.x && new Set(E.map(e => e.id)).size === 1 && E.every(e => e.res === 'notyet' && !e.aid) && d1.st.notyet === c1.st.notyet + 1, `${who}: N held down (5 repeats): ONE Not yet, no step, Shmuli stays (x ${d1.x}); its repeats did not also answer the reading together`);
  e0 = d1.ev; await tapOk(p, how, true); await p.waitForTimeout(600); let f1 = await S(p); E = await evs(p, e0);
  ok(!f1.fix && f1.n === d1.n && f1.x === d1.x && E.length && E.every(e => e.aid && /^repair:/.test(e.item) && e.ms === undefined) && f1.st.rights === d1.st.rights && f1.st.aided === d1.st.aided + 1, `${who}: read together, then Right: helped (repair:, aidUsed, no reading time), no step, not counted as his own`);
  // the grown-up panel open: R, N, and a click forced on the buttons do nothing; the run is paused
  await press(p, 'mouse', '.rj-grown'); await p.waitForSelector('.rj-pin'); await p.focus('.rj-panel [data-close]'); e0 = f1.ev;
  await p.keyboard.press('r'); await p.keyboard.press('n'); await J(p, () => { document.querySelector('.rj-ok').click(); document.querySelector('.rj-no').click(); }); await p.waitForTimeout(400); let g1 = await S(p);
  const top0 = await J(p, () => { const pin = document.querySelector('.rj-pin'); return {st:pin.scrollTop, goal:/This level's goal/.test(pin.textContent)}; });
  ok(top0.st === 0 && top0.goal, `${who}: For grown-ups opens at its top (name, today's count, this level's goal), scrollTop ${top0.st}`);
  const prec = await p.$eval('.rj-pin', e => /Exactly where he is/.test(e.textContent) && /one read = one grown-up press/.test(e.textContent)).catch(() => false);
  if(SHOTS) await p.screenshot({path:path.join(SHOTS, `guard-${phone ? 'phone' : 'cb'}-panel.png`)});
  ok(g1.ev === e0 && g1.n === f1.n && !g1.fix, `${who}: grown-up panel open, its Back button focused: R, N and clicks forced on Right / Not yet score nothing`);
  ok(prec, `${who}: For grown-ups shows lane B's precision view (reads by press, help apart) in place of the old count`);
  await press(p, how === 'keys' ? 'mouse' : how, '.rj-panel [data-close]'); await p.waitForTimeout(300);
  // the page hidden: nothing scored, the run paused
  await J(p, () => window.__hide(true)); await p.waitForTimeout(200); e0 = (await S(p)).ev; await p.keyboard.press('r'); await J(p, () => { document.querySelector('.rj-ok').click(); document.querySelector('.rj-no').click(); }); await p.waitForTimeout(400); let h1 = await S(p);
  ok(h1.ev === e0 && h1.n === f1.n && !h1.fix, `${who}: page hidden: R and clicks on Right / Not yet score nothing`);
  // a sign shown while hidden (reload in the hidden page): its clock starts only when he can see it
  await p.reload(); await p.waitForSelector('.rj-go'); await press(p, how, '.rj-go'); await p.waitForSelector('.rj-runon .rj-heb'); await p.waitForTimeout(1600);
  await J(p, () => window.__hide(false)); await p.waitForTimeout(700); e0 = (await S(p)).ev; await score(p, how, true); await p.waitForTimeout(400); E = await evs(p, e0); const i1 = await S(p);
  ok(i1.n === h1.n + 1 && E.length && E.every(e => e.ms === E[0].ms) && E[0].ms >= 500 && E[0].ms < 1500, `${who}: a sign that came up while the page was hidden: reading time only from when it showed (activeMs ${E[0] && E[0].ms}, not the 1.6 s hidden)`);
  if(LESSON >= 24) ok(multi > 0, `${who}: lesson ${LESSON + 1} has words with several skills on the road, and each was one read and one step (${multi})`);
  // up to the last sign, then the final Right and a reload before the gate opens
  let s = i1, guard = 0; while(s.n < s.goal - 1 && guard++ < 30){ await score(p, how, true); await p.waitForTimeout(250); s = await S(p); }
  e0 = s.ev; await score(p, how, true); await p.waitForTimeout(80); const z = await S(p);
  await p.reload(); await p.waitForSelector('.rj-go'); await press(p, how, '.rj-go'); await p.waitForTimeout(2500); const y = await S(p);
  const cr = await J(p, () => { const r = window.RoyalJourney.reader(); return r.ch.run || (r.ch.steps.find(x => x.t === 'run') || {}) && r.ch.run; });
  ok(z.ends === 1 && z.t === 'end' && y.ends === 1 && y.ev === z.ev && cr && cr.reached && cr.right >= s.goal, `${who}: the final Right brings the end card at once (80 ms: ${z.ends} card), and a reload right then: still ONE end card at the open gate, no event sent again (${z.ev} -> ${y.ev}), reached ${cr && cr.right} of goal ${s.goal}`);
  if(SHOTS) await p.screenshot({path:path.join(SHOTS, `guard-${phone ? 'phone' : 'cb'}-end.png`)});
  const ch0 = y.cid; await press(p, how, '.rj-go'); await p.waitForTimeout(3000); const x2 = await S(p);
  ok(x2.cid !== ch0 && x2.ends === 0 && !(await J(p, () => !!window.RoyalJourney.run)), `${who}: Next: ONE new chapter, no stale goal callback (no second end card, the old run gone)`);
  // lane B's precision view: reads by press, help apart, never mastery from help
  const V = await J(p, () => { const r = window.RoyalJourney.reader(), V = window.RoyalPrecision.view(r.rec), ev = r.events.filter(e => e.run);
    const un = new Set(ev.filter(e => !e.aidUsed && e.mode === 'read').map(e => e.attemptId)).size, hp = new Set(ev.filter(e => e.aidUsed).map(e => e.attemptId)).size; return {t:V.totals, un, hp}; });
  ok(V.t.helped >= V.hp && V.t.attempted >= V.un && V.hp >= 1, `${who}: precision view: ${V.t.attempted} reads alone (road: ${V.un} presses), ${V.t.helped} with help (road: ${V.hp}), help never counted as reading alone`);
  // a later day: the same lesson's road starts fresh, its own run id, nothing carried over
  const q = await prep(await ctx.newPage(), ctx, NEXTDAY); await p.close(); await q.addInitScript(HID); await q.goto(url); await q.waitForSelector('.rj-go'); await toRoad(q, how, true); const w = await S(q);
  e0 = w.ev; await score(q, how, true); await q.waitForTimeout(500); const w2 = await S(q); E = await evs(q, e0);
  ok(w.rid && s.rid && w.rid !== s.rid && w.st && w.st.presses === 0 && w2.n === 1 && w2.st.presses === 1 && E.every(e => e.run === w.rid), `${who}: the next day, the road again: a new run (${w.rid}), nothing carried over, one Right = one step`);
  ok(!q.errs.length && !p.errs.length, `${who}: no page errors ${[...p.errs, ...q.errs].join(' | ')}`); await ctx.close(); }
// lane B's audit (MUST-A1, A2): every look-alike of a twins day is read aloud alone in a row, not only tapped; Meet Sheva has a read-together step
async function plans(b){ const p = await page(b, false); await begin(p, 'keys', 'Plan', {url});
  const P = await J(p, () => { const RJ = window.RoyalJourney, out = [], W = t => String(t || '').split(/\s+/).filter(Boolean), LET = /^[\u05D0-\u05EA]\u05BC?$/;
    for(let i = 0; i < window.KriahCourse.SEQ.length; i++){ RJ.startAt(i); const c = RJ.reader().ch; if(c.shape !== 'twins' && i !== 45) continue;
      const tapped = [...new Set(c.steps.filter(s => s.t === 'pick' || s.t === 'fly').flatMap(s => s.its).flatMap(x => W(x.show)))];
      const read = new Set(c.steps.filter(s => s.t === 'row' || s.t === 'read').flatMap(s => W(s.it.show)));
      const dup = c.steps.filter(s => s.t === 'row' && s.it.kind === 'letters').map(s => W(s.it.show)).filter(r => new Set(r).size !== r.length).map(r => r.join(' '));
      const heb = c.steps.filter(s => s.t === 'row' && /[\u05B0-\u05C7]/.test(String(s.it.show)) && /[\u05D0-\u05EA]/.test(String(s.it.say))).length;
      const firstAlone = c.steps.findIndex(s => s.t === 'row' || (s.t === 'read' && c.steps.indexOf(s) > c.steps.findIndex(x => x.t === 'teach')));
      out.push({i, shape:c.shape, letters:tapped.length >= 3 && tapped.every(g => LET.test(g)), tapped, miss:tapped.filter(g => !read.has(g)), dup, heb, tog:c.steps.findIndex(s => s.t === 'together'), firstAlone}); }
    return out; });
  const lt = P.filter(x => x.shape === 'twins' && x.letters), all = P.filter(x => x.shape === 'twins');
  lt.forEach(x => ok(!x.miss.length, `stage ${x.i} (letter look-alikes ${x.tapped.join(' ')}): every one he taps he also reads aloud alone${x.miss.length ? ' (missing ' + x.miss.join(' ') + ')' : ''}`));
  ok([11, 12, 18].every(i => lt.some(x => x.i === i)), `B's audit stages 11, 12, 18 are among the ${lt.length} letter look-alike days checked (${lt.map(x => x.i).join(', ')})`);
  ok(all.every(x => !x.dup.length), `no row of letters on any of the ${all.length} look-alike days repeats a letter${all.filter(x => x.dup.length).map(x => ' (stage ' + x.i + ': ' + x.dup.join(' / ') + ')').join('')}`);
  ok(all.every(x => !x.heb), `no row of syllables on a look-alike day gives the grown-up Hebrew in place of the sound${all.filter(x => x.heb).map(x => ' (stage ' + x.i + ')').join('')}`);
  const sh = P.find(x => x.i === 45); ok(sh && sh.shape === 'blend' && sh.tog >= 0 && sh.tog < sh.firstAlone, `stage 45 Meet Sheva: a word read together (step ${sh && sh.tog}) before he first reads alone (step ${sh && sh.firstAlone})`);
  await p.context().close(); }
(async () => { await new Promise(r => srv.listen(0, r)); url = `http://localhost:${srv.address().port}/royal/`;
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required']});
  try{ await plans(b); LESSON = LESSONS[0]; await play(b, false); LESSON = LESSONS[1] != null ? LESSONS[1] : LESSONS[0]; await play(b, true); }catch(e){ ok(false, 'crashed: ' + (e.stack || e).toString().slice(0, 600)); }
  await b.close(); srv.close(); console.log(fails ? `${fails} FAIL` : 'ALL OK'); process.exit(fails ? 1 : 0); })();
