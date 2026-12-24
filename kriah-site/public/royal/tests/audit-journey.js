// Royal Journey (2.0, lane A): the journey BEYOND the first chapter, audited screen by screen for three made-up readers.
//   Ari    a 4-year-old new reader, 390x844 touch: knows nothing at placement; plays chapter after chapter through the first
//          letters (a miss on a read, a lamp sign missed twice so the chapter is tried again) into the first land's review.
//   Shmuel a 12-year-old remedial reader, 1366x768 mouse: knows every letter, no nekudos; placed at the nekudos; plays the
//          nekudah chapters and the look-alike pair that follows, with a wrong tap.
//   Eli    a returning reader, 1366x768 keys: one chapter, closes the page, comes back the NEXT DAY (lane B's review first),
//          then the grown-up starts the first land's review.
// On EVERY screen: a purpose (the guide says what to do, or the flight's own goal), ONE obvious action for the boy (one gold
// button, or the signs to tap, or reading aloud while only the grown-up scores), the goal bar with today's signs, no grown-up
// words on his cards, no mystical or magic claims anywhere. Once per kind of screen: the page is reloaded mid-step and CONTINUE
// goes back to the same step (safe resume). Throughout: a tap or a flight is never counted as reading (recognition events are
// never adult-verified, never lift a skill above "seen", never light a goal sign). The grown-up controls (switch or add a
// reader, recording answers, delete) are locked behind a press-and-hold; a single tap opens nothing sensitive.
// No real child, no real record, nothing recorded: Chromium's synthetic microphone, made-up permission states, a fake voice.
// Run: node kriah-site/public/royal/tests/audit-journey.js [shots dir]   (BUNDLE=dir plays a bundle; ONLY=ari|shmuel|eli)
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
const MYSTIC = /\b(magic\w*|spell\w*|enchant\w*|mystic\w*|kabbal\w*|segul\w*|holy power|secret power|powers?|miracle\w*|wizard\w*|charm\w*|cast)\b/i;

// one screen, as he sees it: the checks that hold on every screen of a chapter
async function look(p, who, tag){ const s = await J(p, () => { const vis = e => !!e && !!e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
    const t = sel => [...document.querySelectorAll(sel)].filter(vis).map(e => e.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' | ');
    const st = window.RoyalJourney.step() || {}, top = document.querySelector('.rj-top'), strip = document.querySelector('.rj-strip');
    const inScene = sel => [...document.querySelectorAll('.rj-scene ' + sel)].filter(e => vis(e) && !e.disabled && !e.closest('.rj-panel'));
    return {t:st.t, k:st.k, lesson:st.lesson, shape:st.shape, top:!!top && !top.hidden, goal:t('.rj-today b'), chips:document.querySelectorAll('.rj-top .rj-chip').length,
      gold:inScene('.rj-go').length, signs:inScene('.rj-sign').length, flight:!!document.querySelector('.rj-flight'), scored:strip.classList.contains('on'),
      guide:t('.rj-guide:not([hidden]) p'), child:t('.rj-scene .rj-card, .rj-scene .rj-goal, .rj-scene .rj-say, .rj-scene .rj-runsay, .rj-scene .rj-runcap, .rj-guide:not([hidden]) p'), runsay:t('.rj-runsay p'), all:document.body.innerText, line:t('.rj-line'),
      fgoal:t('.rf-goal .rf-ask'), panel:!!document.querySelector('.rj-panel'), latin:[...document.querySelectorAll('.rj-scene .rj-on')].filter(vis).map(e => e.innerText).filter(x => /[A-Za-z]/.test(x)).join(' ')}; });
  const where = `${who} L${s.lesson} ${s.shape} ${tag}`;
  if(!s.t) return s;
  const one = s.flight ? true : /^(pick|ear|eargate)$/.test(s.t) ? s.signs >= 2 && !s.gold && !s.scored : s.scored ? !s.gold && !s.signs : s.gold === 1 && !s.signs;
  const purpose = s.flight ? !!s.fgoal : s.t === 'run' ? /walk to the gate/i.test(s.goal) : s.t === 'end' ? !!s.guide || /walked to the gate/.test(s.child) : !!s.guide;
  const goal = s.top && /by yourself|tell these apart|hear if|walk to the gate/i.test(s.goal) && s.chips >= 1;
  const adultOnCard = /grown-up:|\bhe reads\b|\bhe should\b|ask him|show him|\bhe taps\b/i.test(s.child);   // words for the grown-up ("Listen to the grown-up" is for him and is fine)
  const mystic = (s.all.match(MYSTIC) || [])[0];
  const bad = [!one && `actions: gold ${s.gold}, signs ${s.signs}, scored ${s.scored}`, !purpose && 'no purpose line', !goal && `goal bar: "${s.goal}" ${s.chips} signs`, adultOnCard && `grown-up words on his card: "${s.child.slice(0, 80)}"`, mystic && `mystical word "${mystic}"`, s.latin && `Latin letters on the scroll: "${s.latin}"`].filter(Boolean);
  s.bad = bad; if(bad.length) ok(false, `${where}: ${bad.join('; ')}`);
  return s; }

// the honesty rule, over everything he did so far: only a read that the grown-up scored can count
async function honest(p, who){ const r = await J(p, () => { const R = window.RoyalJourney.reader(), ev = R.events, st = window.RoyalJourney.resolve(ev);
    const recog = ev.filter(e => e.mode === 'recognize' || e.mode === 'replay'), badRec = recog.filter(e => e.verifiedBy !== 'none');
    const tapsAsRead = ev.filter(e => e.mode === 'read' && /^(pick|fly):/.test(e.itemId));
    const onlyRec = Object.keys(st).filter(id => id !== '?' && ev.filter(e => e.skillId === id).every(e => e.mode !== 'read')), lifted = onlyRec.filter(id => st[id].status !== 'learning');
    const by = {}; ev.forEach(e => (by[e.attemptId] = by[e.attemptId] || []).push(e)); const noId = ev.filter(e => !e.attemptId).length, mixed = Object.values(by).filter(g => new Set(g.map(e => e.itemId + '|' + e.at + '|' + e.result)).size > 1 || new Set(g.map(e => e.skillId)).size < g.length).length;
    return {n:ev.length, recog:recog.length, badRec:badRec.length, tapsAsRead:tapsAsRead.length, onlyRec:onlyRec.length, lifted, noId, mixed, presses:Object.keys(by).length, ex:ev.filter(e => !e.attemptId).slice(0, 2).map(e => e.itemId + ' ' + e.mode).concat(Object.values(by).filter(g => new Set(g.map(e => e.itemId + '|' + e.at + '|' + e.result)).size > 1 || new Set(g.map(e => e.skillId)).size < g.length).slice(0, 2).map(g => g.map(e => e.itemId + '/' + e.skillId).join(','))).join(' ; ')}; });
  ok(!r.noId && !r.mixed, `${who}: every event carries its press's attemptId (${r.presses} presses or taps for ${r.n} skill events; none without an id, none mixing two reads or repeating a skill)${r.ex ? ' ' + r.ex : ''}`);
  ok(!r.badRec && !r.tapsAsRead && !r.lifted.length, `${who}: honest record: ${r.n} events, ${r.recog} taps/flights all unverified, none saved as reading; ${r.onlyRec} skills only tapped stay "seen" ${r.lifted.join(',')}`); return r; }

async function flight(p, how){ for(let k = 0; k < 160; k++){ const s = await J(p, () => { const f = window.RoyalJourney.flight; if(!f) return null; const st = f.state, it = f.items[st.gate];
      return {ph:st.phase, gate:st.gate, ans:it && it.answer, signs:[...document.querySelectorAll('.rf-sign')].map(d => d.dataset.letter), sum:!!document.querySelector('.rf-card.in .rf-sum'), card:!!document.querySelector('.rf-card.in .rf-go')}; });
    if(!s){ if(!(await p.$('.rj-flight'))) return; await p.waitForTimeout(200); continue; }
    if(s.sum){ await p.click('.rf-card.in .rf-go'); return; }
    if(s.card){ await p.click('.rf-card.in .rf-go'); await p.waitForTimeout(300); continue; }
    if(s.ph !== 'fly' || !s.signs.length){ await p.waitForTimeout(150); continue; }
    await p.waitForTimeout(400); const sel = `.rf-sign[data-k="${s.signs.indexOf(s.ans)}"]`;
    if(how === 'touch'){ const e = await p.$(sel); const bb = e && await e.boundingBox(); if(bb) await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await p.click(sel, {force:true}).catch(() => {});
    await p.waitForFunction(g => { const f = window.RoyalJourney.flight; return !f || f.state.gate !== g || f.state.phase !== 'fly' || !!document.querySelector('.rf-card.in'); }, s.gate, {timeout:9000}).catch(() => {}); } }

// reload in the middle of a step; CONTINUE must bring back the same step (and, in a row, the same sign)
async function resume(p, how, who, s){ const a = await J(p, () => { const r = window.RoyalJourney.reader(), st = r.ch.steps[r.ch.k]; return {k:r.ch.k, t:st.t, p:st.p || 0, n:st.n || 0, ev:r.events.length}; });
  await p.reload(); await p.waitForSelector('.rj-go', {timeout:9000}); const lbl = (await p.textContent('.rj-go')).trim();
  await press(p, how, '.rj-go'); await p.waitForTimeout(900);
  const b = await J(p, () => { const r = window.RoyalJourney.reader(), st = r.ch.steps[r.ch.k]; return {k:r.ch.k, t:st.t, p:st.p || 0, n:st.n || 0, ev:r.events.length}; });
  ok(lbl === 'CONTINUE' && a.k === b.k && a.t === b.t && a.p === b.p && a.n === b.n && a.ev === b.ev, `${who} L${s.lesson}: reload on "${a.t}" (step ${a.k}${a.p ? ', sign ' + (a.p + 1) : ''}): ${lbl} brings back the same step, nothing lost or double-counted`); }

// one chapter; plan = {missRead, missPick, missGate:n (lamp sign missed n times), resumeAt:Set of step kinds}
async function chapter(p, how, who, plan, seenKinds){ plan = plan || {}; let missRead = !!plan.missRead, missPick = !!plan.missPick, missGate = plan.missGate || 0; const shapes = [];
  for(let n = 0; n < 120; n++){ const st = await J(p, () => window.RoyalJourney.step()); if(!st || !st.t) return null; const t = st.t;
    const key = t + (st.again ? '-again' : '') + (st.review ? '-review' : '');
    if(t === 'eargate' && await J(p, () => { const r = window.RoyalJourney.reader(), x = r.ch.steps[r.ch.k]; return x.done || x.n >= x.its.length; })){ await p.waitForTimeout(500); continue; }   // the lamp lights: a moment with nothing to tap
    if(t === 'run' && st.run && (st.run.n >= st.run.goal || !st.run.show)){ if(!plan.opened && st.run.n >= st.run.goal){ plan.opened = 1; await p.waitForSelector('.rj-done', {timeout:4000}).catch(() => {}); await p.waitForTimeout(300);   // lane C's run: the gate opens, then the end card
        const g = await J(p, () => { const w = document.querySelector('.rj-walker'), b = w && w.getBoundingClientRect(); return {open:/-open\.webp/.test((document.querySelector('.rj-bg img.on') || {}).src || ''), cx:b ? (b.left + b.width / 2) / innerWidth : 0}; });
        ok(g.open && g.cx > .12 && g.cx < .75, `${who} L${st.lesson} run: at the goal the land's gate opens and Shmuli stands at its door (${Math.round(g.cx * 100)}% across)`); if(SHOTS) await p.screenshot({path:path.join(SHOTS, `${who}-L${st.lesson}-run-gate.png`)}); }
      await p.waitForTimeout(400); continue; }   // the gate opens: a moment with nothing to read
    const s = await look(p, who, key); shapes.push(key);
    if(!seenKinds.has(t) && t !== 'open' && t !== 'end' && plan.resume !== false){ seenKinds.add(t); if(SHOTS) await p.screenshot({path:path.join(SHOTS, `${who}-L${st.lesson}-${key}.png`)}); await resume(p, how, who, s); continue; }
    if(t === 'fly' && plan.stopInFlight){ plan.stopInFlight = false; await p.waitForSelector('.rf-sign', {timeout:9000}); await p.waitForTimeout(600);
      await press(p, how, '.rj-grown'); await p.waitForSelector('.rj-pin'); await press(p, how, '.rj-panel [data-stop]'); await p.waitForSelector('.rj-title', {timeout:5000});
      const e0 = await J(p, () => window.RoyalJourney.reader().events.length); for(const k of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'w', 'a', 'd']){ await p.keyboard.press(k); await p.waitForTimeout(250); } await p.waitForTimeout(900);
      const a = await J(p, () => ({ev:window.RoyalJourney.reader().events.length, home:!!document.querySelector('.rj-title'), sign:!!document.querySelector('.rf-sign')}));
      ok(a.home && a.ev === e0 && !a.sign, `${who} L${st.lesson}: "Stop for today" in the middle of the flight: the road again, the flight is stopped (keys fly nothing, ${a.ev - e0} new events)`);
      const lbl = (await p.textContent('.rj-go')).trim(); await press(p, how, '.rj-go'); await p.waitForTimeout(900);
      ok(lbl === 'CONTINUE' && (await J(p, () => window.RoyalJourney.step().t)) === 'fly', `${who} L${st.lesson}: CONTINUE goes back into the flight`); continue; }
    if(t === 'fly'){ if(await p.$('.rj-flight')){ await flight(p, how); await p.waitForTimeout(500); continue; } await press(p, how, '.rj-go'); continue; }
    if(t === 'end'){ const e = await J(p, () => ({h:(document.querySelector('.rj-card h2') || {}).textContent, lit:document.querySelectorAll('.rj-card .rj-chip.lit').length, all:document.querySelectorAll('.rj-card .rj-chip').length, nx:(document.querySelector('.rj-nextup') || {}).textContent, line:document.querySelector('.rj-line').textContent}));
      if(SHOTS) await p.screenshot({path:path.join(SHOTS, `${who}-L${st.lesson}-end.png`)});
      if(plan.ran){ await p.waitForTimeout(300); const g = await J(p, () => { const w = document.querySelector('.rj-walker.atdoor i'), b = w && w.getBoundingClientRect(), cd = document.querySelector('.rj-card').getBoundingClientRect(), gd = document.querySelector('.rj-guide:not([hidden]) img'), gb = gd && gd.getBoundingClientRect();
          const over = (x, y) => x && y && x.left < y.right && y.left < x.right && x.top < y.bottom && y.top < x.bottom; return {open:/-open\.webp/.test((document.querySelector('.rj-bg img.on') || {}).src || ''), cx:b ? (b.left + b.width / 2) / innerWidth : 0, seen:!!b && b.height > 60 && b.bottom <= innerHeight && !over(b, cd) && !over(b, gb)}; });
        ok(g.open && g.seen && g.cx > .3 && g.cx < .75, `${who} L${st.lesson} run: the end card comes at once over the land's open gate, Shmuli at its door (${Math.round(g.cx * 100)}% across), not hidden by the card or the General`); }
      if(plan.ran && plan.ran.missed){ const a = await J(p, m => { const ev = window.RoyalJourney.reader().events; return {again:ev.filter(e => e.itemId === 'again:' + m && e.run && e.mode === 'read' && !e.aidUsed).length, noTime:ev.filter(e => e.run && /^repair:/.test(e.itemId)).every(e => e.activeMs === undefined), noTime:ev.filter(e => e.run && /^repair:/.test(e.itemId)).every(e => e.activeMs === undefined), fix:ev.filter(e => e.run && /^repair:/.test(e.itemId)).length > 0 && ev.filter(e => e.run && /^repair:/.test(e.itemId)).every(e => e.aidUsed), line:(document.querySelector('.rj-line') || {}).textContent || ''}; }, plan.ran.missed);
        ok(a.again >= 1 && a.fix && a.noTime && !/a minute/.test(a.line) && /On the road: \d+ of \d+ alone/.test(a.line), `${who} L${st.lesson}: the missed sign came back fresh and was read alone (${a.again}); reading it together is marked as help; the grown-up sees "${(a.line.match(/On the road[^.]*/) || [''])[0]}"`); }
      return Object.assign(e, {lesson:st.lesson, shape:st.shape, shapes, ran:!!plan.ran}); }
    if(t === 'open'){ await press(p, how, '.rj-go'); continue; }
    if(t === 'run'){ const rs = st.run || {};
      if(plan.road && !plan.roadSeen){ plan.roadSeen = 1; ok(rs.goal === plan.road, `${who} L${st.lesson}: the grown-up's road length is used (${rs.goal} signs to the gate)`); }
      if(rs.n >= rs.goal || !rs.show){ await p.waitForTimeout(400); continue; }   // the gate opens: a moment with nothing to read
      if(!plan.ran){ plan.ran = await runChecks(p, how, who, st); continue; }
      await score(p, how, true); continue; }
    if(t === 'pick'){ const right = await J(p, () => { const r = window.RoyalJourney.reader(), s = r.ch.steps[r.ch.k], its = s.its.filter(Boolean); return its[(s.n || 0) % its.length].answer; });
      if(missPick){ missPick = false; const w = await p.$(`.rj-sign:not([data-o="${right}"])`); if(w){ await (how === 'touch' ? w.tap() : w.click()); await p.waitForTimeout(2300); continue; } }
      await (how === 'touch' ? p.tap(`.rj-sign[data-o="${right}"]`) : p.click(`.rj-sign[data-o="${right}"]`)); await p.waitForTimeout(800); continue; }
    if(SHOTS && (t === 'gate' || t === 'eargate') && !plan.gshot){ plan.gshot = 1; await p.waitForTimeout(500); await p.screenshot({path:path.join(SHOTS, `${who}-L${st.lesson}-lamp-sign.png`)}); }
    if(t === 'ear' || t === 'eargate'){ const right = await J(p, () => { const r = window.RoyalJourney.reader(), s = r.ch.steps[r.ch.k]; return (s.it || s.its[s.n] || {}).say; });
      await p.waitForSelector('.rj-ear:not([disabled])', {timeout:9000}); let pickO = right; if(missPick){ missPick = false; pickO = right === 'open' ? 'closed' : 'open'; }
      await (how === 'touch' ? p.tap(`.rj-ear[data-o="${pickO}"]`) : p.click(`.rj-ear[data-o="${pickO}"]`)); await p.waitForTimeout(pickO === right ? 900 : 2300); continue; }
    if(['teach', 'together', 'read', 'row', 'repair', 'gate'].includes(t)){ let right = true;
      if((t === 'read' || t === 'row') && missRead){ missRead = false; right = false; } if(t === 'gate' && missGate > 0){ missGate--; right = false; }
      await score(p, how, right); await p.waitForTimeout(t === 'gate' ? 2000 : 650); continue; }
    await p.waitForTimeout(300); }
  return null; }

// the road run: Right moves him at once; his own keys and taps move nothing; Not yet: read together, then the same sign fresh later
async function runChecks(p, how, who, st){ const S = () => J(p, () => { const r = window.RoyalJourney.reader(), x = r.ch.steps[r.ch.k];
    return {n:x.n, k:x.k, fix:!!x.fix, show:x.q[x.k] && x.q[x.k].show, ev:r.events.length, x:(document.querySelector('.rj-walker') || {style:{}}).style.left, word:(document.querySelector('.rj-runon .rj-heb') || {}).textContent || '', q:x.q.map(y => y.show + (y.again ? '*' : ''))}; });
  const a = await S();
  for(const k of [' ', 'Enter', 'ArrowRight', 'ArrowLeft', 'd']){ await p.keyboard.press(k); await p.waitForTimeout(120); }
  if(how === 'touch') await p.tap('.rj-runon .rj-scroll').catch(() => {}); else await p.click('.rj-runon .rj-scroll').catch(() => {});
  await p.waitForTimeout(300); const b = await S();
  ok(a.n === b.n && a.ev === b.ev && a.k === b.k, `${who} L${st.lesson} run: his keys (Space, Enter, arrows) and a tap on the scroll move nothing and count nothing`);
  const t0 = Date.now(); if(how === 'keys') await p.keyboard.press('r'); else await (how === 'touch' ? p.tap('.rj-ok') : p.click('.rj-ok'));
  await p.waitForFunction(n => { const r = window.RoyalJourney.reader(), x = r.ch.steps[r.ch.k]; return x.t !== 'run' || (x.n > n && document.querySelector('.rj-strip.on')); }, a.n, {timeout:3000});
  const dt = Date.now() - t0, tShow = Date.now(); await p.waitForTimeout(900); let c = await S();   // the next sign came at once (dt); lane C's run eases Shmuli there over a moment
  const at = await J(p, n0 => { const ev = window.RoyalJourney.reader().events.slice(n0), ids = [...new Set(ev.map(e => e.attemptId))], it = ev[0] || {};
      return {n:ev.length, ids:ids.length, id:ids[0] || '', skills:(it.itemSkills || [it.skillId]).length, arcade:ev.every(e => /^arcade:/.test(e.itemId) && e.run && e.mode === 'read' && e.verifiedBy === 'adult' && !e.aidUsed)}; }, a.ev);
  ok(at.n >= 1 && at.ids === 1 && at.id && at.n === at.skills && at.arcade, `${who} L${st.lesson} run: one Right = one spoken attempt: ${at.n} skill event(s), all with the same attemptId ${at.id}, itemId arcade:, a run id; one step (lane B contract)`);
  ok(c.n === a.n + 1 && c.x !== a.x && dt < 600, `${who} L${st.lesson} run: Right: one step at once (${dt} ms to the next sign, walker ${a.x} -> ${c.x}), "${a.word}" -> "${c.word}"`);
  if(!c.show || c.n >= (st.run || {}).goal) return {missed:null};
  // the clock: the grown-up panel open for ~1.6 s in the middle of a sign gives no reading time
  const w0 = tShow; /* the sign's clock began when it showed */ await p.waitForTimeout(400); await press(p, how === 'keys' ? 'mouse' : how, '.rj-grown'); await p.waitForSelector('.rj-pin'); await p.waitForTimeout(500); await J(p, () => document.dispatchEvent(new Event('visibilitychange'))); const h0 = await S(); await p.keyboard.press('r'); await p.keyboard.press('n'); await p.waitForTimeout(300); const h1 = await S();
  ok(h0.ev === h1.ev && h0.n === h1.n && !h1.fix, `${who} L${st.lesson} run: R and N do nothing while the grown-up panel is open (no event, no step)`); await p.waitForTimeout(800); await press(p, how === 'keys' ? 'mouse' : how, '.rj-panel [data-close]'); await p.waitForTimeout(300);
  const e0 = (await S()).ev; await score(p, how, true); const wall = Date.now() - w0, c2 = await S();
  const tm = await J(p, n0 => window.RoyalJourney.reader().events.slice(n0).map(e => e.activeMs), e0);
  ok(c2.n === c.n + 1 && tm.length && tm.every(x => x === tm[0]) && tm[0] > 300 && tm[0] < wall - 1300, `${who} L${st.lesson} run: the time the grown-up panel was open is not reading time, even when the page comes back to the front meanwhile (activeMs ${tm[0]} of ${wall} ms on the screen)`);
  if(!c2.show || c2.n >= (st.run || {}).goal) return {missed:null};
  await p.waitForTimeout(900); c = await S();   // Shmuli has eased into place
  await score(p, how, false); await p.waitForTimeout(250); const d = await S(), line = await p.textContent('.rj-line'), fix = !!(await p.$('.rj-runfix'));
  ok(d.n === c.n && d.fix && fix && d.x === c.x && /Read it together/.test(line), `${who} L${st.lesson} run: Not yet: he stops (no step), "${d.show}" stays, glowing, and the grown-up reads it with him`);
  if(SHOTS) await p.screenshot({path:path.join(SHOTS, `${who}-L${st.lesson}-run-notyet.png`)});
  await score(p, how, true); await p.waitForTimeout(200); const e = await S(), back = e.q.indexOf(d.show + '*');
  ok(!e.fix && e.n === d.n && back > e.k && back <= e.k + 2, `${who} L${st.lesson} run: after reading it together, a new sign comes; "${d.show}" comes back fresh ${back - e.k + 1} signs later (no step for the helped read)`);
  return {missed:d.show}; }

async function begin(p, how, name, o){ await p.goto(o.url); await J(p, () => { window.RoyalJourney.reset(); window.RoyalJourney.state().sound = true; });
  await press(p, how, '.rj-go'); await p.waitForSelector('#rjname'); await p.fill('#rjname', name); await press(p, how, '.rj-go');
  await p.waitForSelector('.rp-card', {timeout:9000}); await press(p, how, '.rp-teacher');
  await J(p, () => window.__setMic('denied', true)); await p.waitForSelector('.rj-meter, .rj-adult', {timeout:9000});
  await press(p, how, '.rj-go').catch(() => {}); await p.waitForTimeout(700); await press(p, how, '.rj-adult');
  await p.waitForSelector('.rj-on .rj-heb, .rj-signs .rj-sign', {timeout:12000}); }
async function placement(p, how, knows){ let n = 0; while(!(await p.$('.rj-card .rj-big')) && n < 16){
    await p.waitForSelector('.rj-on .rj-heb, .rj-signs .rj-sign:not([disabled]), .rj-card .rj-big', {timeout:8000});
    if(await p.$('.rj-signs .rj-sign:not([disabled])')){ const pk = await J(p, () => { const m = (document.querySelector('.rj-line') || {}).textContent.match(/Which one is ([^?]+)\?/), N = window.KriahCourse.NAME || {}, nm = m && m[1].trim();
        const opts = [...document.querySelectorAll('.rj-sign')].map(b => b.dataset.o); return {opts, right:opts.find(o => N[o] === nm) || opts[0]}; });
      const tap = knows(pk.right) ? pk.right : pk.opts.find(o => o !== pk.right); await p.click(`.rj-sign[data-o="${tap}"]`); n++; await p.waitForTimeout(700); continue; }
    if(await p.$('.rj-card .rj-big')) break; const t = (await p.textContent('.rj-on .rj-heb').catch(() => '')) || ''; await score(p, how, knows(t)); n++; await p.waitForTimeout(160); }
  return {n, start:await J(p, () => window.RoyalJourney.reader().place.start)}; }
async function next(p, how){ await press(p, how, '.rj-go'); await p.waitForSelector('.rj-home, .rj-title', {timeout:9000}).catch(() => {}); await p.waitForTimeout(400); await press(p, how, '.rj-go'); }

// the grown-up controls: a tap shows the reading summary only; switching, adding, recording answers and delete need a press-and-hold
async function adultLock(p, how, who){ await press(p, how === 'keys' ? 'mouse' : how, '.rj-grown'); await p.waitForSelector('.rj-pin');
  const a = await J(p, () => { const vis = e => !!e && !!e.getClientRects().length; const P = document.querySelector('.rj-panel');
    return {summary:/Read aloud, scored by you/.test(P.innerText), sens:[...P.querySelectorAll('[data-k], [data-new], [data-rp]')].filter(vis).length, hold:vis(P.querySelector('.rj-hold')), stop:vis(P.querySelector('[data-stop]'))}; });
  ok(a.summary && !a.sens && a.hold && a.stop, `${who}: For grown-ups by one tap: today's reading, Stop for today and Back; switch/add reader, recording answers and delete are hidden behind a hold button (${a.sens} showing)`);
  await press(p, how === 'keys' ? 'mouse' : how, '.rj-hold'); await p.waitForTimeout(300);
  ok(!(await J(p, () => [...document.querySelectorAll('.rj-panel [data-new]')].some(e => e.getClientRects().length))), `${who}: a quick tap on the hold button unlocks nothing`);
  const bb = await (await p.$('.rj-hold')).boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.waitForTimeout(1700); await p.mouse.up(); await p.waitForTimeout(200);
  const b = await J(p, () => [...document.querySelectorAll('.rj-panel [data-new], .rj-panel [data-rp="del"], .rj-panel [data-k]')].filter(e => e.getClientRects().length).length);
  ok(b >= 3, `${who}: held for 1.5 s: the grown-up controls open (readers, add a reader, delete)`);
  if(SHOTS) await p.screenshot({path:path.join(SHOTS, `${who}-grownups-open.png`)});
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); ok(!(await p.$('.rj-panel')), `${who}: Escape closes it`); }

(async () => {
  await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/royal/`;
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required']});
  const out = {};
  const voice = async (p, who) => { const said = await J(p, () => window.__said.slice()); const bad = said.filter(t => /[\u0590-\u05FF]/.test(t));
    const names = await J(p, ts => ts.filter(t => !window.RoyalJourney.sayable(t)), said); ok(!bad.length && !names.length, `${who}: voice: ${said.length} lines, none with Hebrew or a letter name`); };
  const errs = (p, who) => ok(!p.errs.length, `${who}: no page errors ${p.errs.slice(0, 2).join(' | ')}`);

  if(!ONLY || ONLY.includes('plan')){ // ---- the road run's plan for every lesson of the course: taught signs only, Hebrew only, never twice in a row, a real goal or none
    const p = await page(b, false); await p.goto(url); await p.waitForFunction(() => window.RoyalJourney && window.KriahCourse);
    const res = await J(p, () => { const C = window.KriahCourse, out = []; for(let i = 0; i < C.SEQ.length; i++){ const L = C.lesson(i, {}), a = window.RoyalJourney.runPlan(i), b2 = window.RoyalJourney.runPlan(i, {done:{x:'2000-01-01'}});
        const bad = []; for(const pl of [a, b2]){ pl.q.forEach((x, k) => { if(!/[\u05D0-\u05EA]/.test(x.show) || /[A-Za-z]/.test(x.show)) bad.push('not Hebrew ' + x.show); if(k && pl.q[k - 1].show === x.show) bad.push('twice in a row ' + x.show);
          if(![...C.skillsOf(x.show, x.kind)].every(id => { const t = C.teachOf(id); return t >= 0 && t <= i; })) bad.push('not taught yet ' + x.show); if(x.show.trim().split(/\s+/).length > 2) bad.push('long ' + x.show); });
          if(pl.goal && (pl.goal < 3 || pl.q.length !== pl.goal)) bad.push('goal ' + pl.goal); }
        out.push({i, goal:a.goal, rgoal:b2.goal, bad, ex:a.q.slice(0, 4).map(x => x.show).join(' ')}); } return out; });
    const none = res.filter(x => !x.goal).map(x => x.i), bad = res.filter(x => x.bad.length);
    ok(!bad.length, `plan: the road run in all ${res.length} lessons: only signs taught by then, Hebrew only, at most 2 words, never twice in a row (${bad.slice(0, 3).map(x => 'L' + x.i + ' ' + x.bad.slice(0, 2).join(', ')).join(' | ')})`);
    ok(none.length <= 6, `plan: a road run follows the lamp in ${res.length - none.length} lessons; none in ${none.join(', ')} (listening, or too few signs yet)`);
    out.plan = {none, ex:[0, 3, 12, 22, 27, 40, 70, 95, 100].map(i => res[i] && `L${i}:${res[i].goal}/${res[i].rgoal} ${res[i].ex}`)}; await p.ctx.close(); }

  if(!ONLY || ONLY.includes('ari')){ const who = 'ari', how = 'touch', p = await page(b, true), seen = new Set(), path_ = [];
    await begin(p, how, 'Ari', {url}); const pl = await placement(p, how, () => false); ok(pl.start === 0, `${who}: a 4-year-old who knows nothing starts at the first lesson (${pl.n} cards)`); await press(p, how, '.rj-go');
    const plans = [{missRead:true}, {missGate:2}, {}, {stopInFlight:true}, {}, {}, {}, {}];
    for(const pln of plans){ const e = await chapter(p, how, who, pln, seen); if(!ok(!!e, `${who}: chapter ends`)) break; path_.push(`${e.lesson}:${e.shape}${pln.missGate ? '(lamp missed twice)' : ''} ${e.lit}/${e.all} gold`);
      await next(p, how); const r = await J(p, () => ({ch:window.RoyalJourney.reader().ch.lesson}));
      if(pln.missGate){ ok(/Good work/.test(e.h) && r.ch === e.lesson && e.lit < e.all + 1, `${who} L${e.lesson}: lamp sign missed twice: no lamp, "Good work today", the same lesson comes back`); }
      else ok(/lamp/i.test(e.h) && r.ch === e.lesson + 1 && e.lit === e.all, `${who} L${e.lesson}: "${e.h}", all ${e.all} goal signs gold, next is lesson ${r.ch}`); }
    await honest(p, who); await adultLock(p, how, who); await voice(p, who); errs(p, who); out[who] = {place:pl, path:path_}; await p.ctx.close(); }

  if(!ONLY || ONLY.includes('shmuel')){ const who = 'shmuel', how = 'mouse', p = await page(b, false), seen = new Set(), path_ = [];
    await begin(p, how, 'Shmuel', {url}); const pl = await placement(p, how, t => !/[\u05B0-\u05BB\u05C7]/.test(t)); ok(pl.start > 10, `${who}: a 12-year-old who knows the letters starts at the nekudos (lesson ${pl.start}, ${pl.n} cards)`); await press(p, how, '.rj-go');
    for(const pln of [{missPick:true, missRead:true}, {missPick:true}, {}, {}]){ const e = await chapter(p, how, who, pln, seen); if(!ok(!!e, `${who}: chapter ends`)) break; path_.push(`${e.lesson}:${e.shape} ${e.lit}/${e.all} gold`);
      ok(/lamp/i.test(e.h) && e.lit === e.all, `${who} L${e.lesson} (${e.shape}): "${e.h}", ${e.lit} of ${e.all} goal signs gold`); await next(p, how); }
    await honest(p, who); await voice(p, who); errs(p, who); out[who] = {place:pl, path:path_}; await p.ctx.close(); }

  if(!ONLY || ONLY.includes('eli')){ const who = 'eli', how = 'keys', p = await page(b, false), seen = new Set(), path_ = [];
    await begin(p, how, 'Eli', {url}); const pl = await placement(p, how, t => /^[אבגדה]$/.test(t.replace(/\u05BC/g, ''))); await press(p, how, '.rj-go');
    const e1 = await chapter(p, how, who, {}, seen); ok(!!e1, `${who}: day 1 chapter ends (lesson ${e1 && e1.lesson})`); path_.push(`day1 ${e1.lesson}:${e1.shape}`); await press(p, how, '.rj-go'); await p.waitForTimeout(500);
    const ctx = p.ctx; await p.close(); const q = await prep(await ctx.newPage(), ctx, NEXTDAY); await q.goto(url); await q.waitForSelector('.rj-go');
    ok((await q.textContent('.rj-go')).trim() === 'CONTINUE', `${who}: next day: one CONTINUE on the road`); await press(q, how, '.rj-go');
    const e2 = await chapter(q, how, who, {}, seen); ok(!!e2, `${who}: next day chapter ends`); path_.push(`day2 ${e2.lesson}:${e2.shape} [${e2.shapes.filter(x => /review/.test(x)).length} review reads]`);
    const rv = await J(q, () => window.RoyalJourney.reader().events.filter(e => /^read:/.test(e.itemId) && e.mode === 'read' && e.verifiedBy === 'adult').length);
    ok(e2.shapes.some(x => /review/.test(x)), `${who}: next day: yesterday's signs come back first to be read alone (lane B's review), ${rv} adult-scored reads in all`);
    await q.click('.rj-go').catch(() => {}); await q.waitForTimeout(400);
    await J(q, () => window.RoyalJourney.startAt(6)); const e3 = await chapter(q, how, who, {missRead:true, resume:false}, seen); ok(!!e3 && e3.shape === 'review', `${who}: the land's review chapter (${e3 && e3.shape}): "${e3 && e3.h}"`); path_.push(`review ${e3.lesson}:${e3.shape} ${e3.lit}/${e3.all} gold`);
    await honest(q, who); await adultLock(q, how, who); await voice(q, who); errs(q, who); out[who] = {place:pl, path:path_}; await ctx.close(); }

  if(!ONLY || ONLY.includes('avi')){ // ---- Avi: further along (made-up); the grown-up picks chapters from the later course: a rule, words, a checkpoint, listening, a tefillah, the Siddur Palace, the Chumash
    const who = 'avi', how = 'touch', p = await page(b, true), seen = new Set(['teach', 'together', 'read', 'row', 'pick', 'fly', 'repair', 'gate']), path_ = [];
    await begin(p, how, 'Avi', {url}); await placement(p, how, () => true);
    await press(p, how, '.rj-grown'); await p.waitForSelector('.rj-pin'); await press(p, how, '.rj-panel [data-road]'); await p.waitForSelector('.rj-panel [data-road]');
    ok(/Road: 4 signs/.test(await p.textContent('.rj-panel [data-road]')), `${who}: For grown-ups: the road length is set by the grown-up (now 4 signs)`); await press(p, how, '.rj-panel [data-close]');
    for(const [i, pln] of [[27, {missRead:true}], [28, {}], [29, {}], [69, {missPick:true}], [93, {}], [97, {}], [99, {missGate:1}]]){
      await J(p, i => window.RoyalJourney.startAt(i), i); const e = await chapter(p, how, who, Object.assign({road:4}, pln), seen); if(!ok(!!e, `${who}: lesson ${i} chapter ends`)) break;
      const st = await J(p, () => { const c = window.RoyalJourney.reader().ch; return {steps:c.steps.map(x => x.t), gate:((c.steps.find(x => x.t === 'gate') || {}).it || {}).show || ''}; });
      const reads = st.steps.filter(t => /^(read|row|together)$/.test(t)).length, listen = st.steps.includes('eargate');
      ok(/lamp/i.test(e.h) && e.lit === e.all && e.all >= 1 && (listen || reads >= 2), `${who} L${i} (${e.shape}): ${listen ? 'listening' : reads + ' reading steps'} before the lamp${st.gate ? ' "' + st.gate + '"' : ''}; "${e.h}", ${e.lit} of ${e.all} goal chips gold`);
      path_.push(`${i}:${e.shape} ${listen ? 'listen' : reads + ' reads'} gate ${st.gate}`); await press(p, how, '.rj-go'); await p.waitForTimeout(400); }
    await honest(p, who); await voice(p, who); errs(p, who); out[who] = {path:path_}; await p.ctx.close(); }

  console.log(JSON.stringify(out)); console.log(fails ? `${fails} FAIL` : 'all ok'); await b.close(); srv.close(); process.exit(fails ? 1 : 0); })();
