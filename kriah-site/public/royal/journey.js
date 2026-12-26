/* Kriyah Kingdom 2.0, The Royal Journey: lane A shell (state machine, one START/CONTINUE, grown-up reader setup, microphone
   check or grown-up-listens mode, a short probe, the first chapter through the 1.0 engine's lesson, the fixed grown-up strip,
   local save on every attempt and exact resume, the grown-up report).
   Contract (docs/kriah/ROYAL-BOARD.md): every attempt is {syntheticReaderKey, skillId, itemId, mode, aidUsed, verifiedBy, result,
   version, at}; only mode 'read' + verifiedBy 'adult' counts toward spoken mastery; 'recognize' is counted apart; 'replay' writes no mastery.
   Private test build: made-up readers only; this device only (localStorage); the microphone is opened only to check it works
   (a level meter for a moment), never recorded, kept or sent. */
(function(){
'use strict';
const C = window.KriahCourse, P = window.KriahPegs || {letters:{}, neks:{}, pairs:{}};
const VERSION = 'rj-1', KEY = 'royal-journey-v1', ART = window.ROYAL_ART || '../art/';
const $ = (s, r) => (r || document).querySelector(s), esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('rj-calm');
const now = () => new Date().toISOString(), day = () => new Date().toISOString().slice(0, 10);

/* ---------------- the record (device only) ---------------- */
let DB = load();
function load(){ try{ const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if(d && d.v === 1) return d; }catch(e){} return {v:1, readers:{}, last:null, sound:true}; }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(DB)); }catch(e){ /* private mode: the session still works, nothing kept */ } }
const R = () => DB.readers[DB.last] || null;
function newReader(name){ const key = 'synth-' + Math.random().toString(36).slice(2, 10);
  DB.readers[key] = {key, name, created:now(), mic:null, place:null, ch:null, events:[], done:{}, t0:Date.now()}; DB.last = key; save(); return DB.readers[key]; }

/* every attempt: one event, saved at once */
/* attemptId (lane B CONTRACT.md, Dot a1b37efe, COORD 034e5918): ONE id per grown-up press or tap, the same on every skill event of that
   press, saved with them; records.js counts an attemptId + skill once, and the run moves and counts by presses, never by skills */
function attempt(it, o){ const r = R(); if(!r) return;
  const ids = it.skills || (C ? [...C.skillsOf(it.show, it.kind, it.answer)] : []), attemptId = 'att-' + r.key.replace(/^synth-/, '') + '-' + (r.att = (r.att || 0) + 1), at = now();
  (ids.length ? ids : ['?']).forEach(skillId => keep(r, {syntheticReaderKey:r.key, skillId, itemId:o.itemId || it.show, mode:o.mode, itemSkills:ids.length > 1 ? ids : undefined,   // lane B: a Not yet on a word is pinned on its newest sign
    aidUsed:!!o.aid, verifiedBy:o.by || 'adult', result:o.ok ? 'right' : 'notyet', version:VERSION, at, attemptId, run:o.run || undefined, activeMs:o.ms || undefined}));
  save(); const rr = o.run && window.RoyalJourney && window.RoyalJourney.run; if(rr) try{ rr.advance(r.events[r.events.length - 1]); }catch(e){}   // lane C royal/run: Shmuli moves for this press once (its attemptId check ignores a second skill event of it); help and Not yet never move him
  return attemptId; }
/* every event goes to the reader's list; lane B's records (royal/learning/records.js) check it against the contract and keep a refusal list */
function keep(r, ev){ const RR = window.RoyalRecords; if(RR && r.rec && r.rec.version !== RR.VERSION){ r.rec = RR.empty(r.key); r.events.forEach(e => RR.add(r.rec, e)); }   // lane B rj-records-2: rebuilt by the new rule
  r.events.push(ev);
  if(window.RoyalRecords){ try{ r.rec = r.rec && r.rec.reader === r.key ? r.rec : window.RoyalRecords.empty(r.key); const res = window.RoyalRecords.add(r.rec, ev); if(!res.ok) r.refused = (r.refused || 0) + 1; }catch(e){ r.refused = (r.refused || 0) + 1; } } }

/* the status of each skill, from events only (pure) */
function resolve(events){ const out = {};   // an unaided read counts its written item, whatever step read it (read:, again:, gate:, run:...), as lane B's records key it
  events.forEach(e => { const s = out[e.skillId] = out[e.skillId] || {read:{right:0, notyet:0}, recog:{right:0, notyet:0}, unaided:new Set(), days:new Set(), aided:0};
    if(e.mode === 'replay') return;
    if(e.mode === 'recognize'){ s.recog[e.result]++; return; }
    if(e.mode === 'read' && e.verifiedBy === 'adult'){ s.read[e.result]++; if(e.result === 'right'){ if(e.aidUsed) s.aided++; else { s.unaided.add(String(e.itemId).replace(/^[a-z]+:/, '').replace(/\|[a-z]+$/, '')); s.days.add(e.at.slice(0, 10)); } } } });
  Object.values(out).forEach(s => { s.status = s.unaided.size >= 3 && s.days.size >= 2 ? 'retained' : s.unaided.size >= 3 ? 'independent' : s.aided || s.unaided.size ? 'guided' : 'learning'; });
  if(window.RoyalRecords && events.length){ const RR = window.RoyalRecords, R = RR.empty(events[0].syntheticReaderKey); events.forEach(e => RR.add(R, e));
    Object.keys(out).forEach(id => { if(R.skills[id]) out[id].status = R.skills[id].status === 'unknown' ? 'learning' : R.skills[id].status; }); }
  return out; }
const STATUS = {learning:'learning: not read alone yet, or practising a miss again', guided:'read with help', independent:'read on his own (3 different reads)', retained:'read on his own again on a later day'};

/* ---------------- the screen ---------------- */
const root = $('#rj');
root.innerHTML = `
  <div class="rj-bg"><img class="rj-bga" alt=""><img class="rj-bgb" alt=""></div>
  <header class="rj-top" hidden><div class="rj-today"><small>YOUR GOAL</small><b></b></div><div class="rj-chips" dir="rtl"></div><div class="rj-next"></div></header>
  <main class="rj-scene"></main>
  <div class="rj-guide" hidden><img alt=""><p></p><button class="rj-again-say" type="button" aria-label="Hear it again">🔊</button></div>
  <footer class="rj-strip">
    <button class="rj-grown" type="button">For grown-ups</button>
    <p class="rj-line"></p>
    <div class="rj-score"><button class="rj-ok" type="button" aria-keyshortcuts="R">✓ Right <kbd>R</kbd></button><button class="rj-no" type="button" aria-keyshortcuts="N">Not yet <kbd>N</kbd></button></div>
  </footer>
  <button class="rj-snd" type="button" aria-label="Sound on or off"></button>`;
const scene = $('.rj-scene'), strip = $('.rj-strip'), line = $('.rj-line'), okB = $('.rj-ok'), noB = $('.rj-no');
let onScore = null;
function score(text, fn){ line.innerHTML = text || ''; onScore = fn || null; strip.classList.toggle('on', !!fn); okB.disabled = noB.disabled = !fn; }
/* ONE hold (Dot 7f23f2c9): the page hidden, or any panel open (For grown-ups, D's microphone pause). While held nothing is scored, the
   road's reading clock stops and lane C's run pauses. Every click and key asks scoreOK(); nothing keeps its own copy */
const held = () => document.hidden || !!document.querySelector('.rj-panel');
const scoreOK = () => !!onScore && !held();
okB.onclick = () => scoreOK() && press(true); noB.onclick = () => scoreOK() && press(false);
function press(ok){ if(!scoreOK()) return; const f = onScore; onScore = null; okB.disabled = noB.disabled = true; f(ok); }   // one verdict per press: the next sign sets a new onScore
addEventListener('keydown', e => { if(e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if(/^[rRnN]$/.test(e.key) && (e.repeat || held())){ if(onScore) e.preventDefault(); return; }   // a held key gives one verdict (its repeats are ignored); nothing while held
  if($('.rj-panel') && e.key !== 'Escape') return;
  if(/^[rR]$/.test(e.key) && scoreOK()){ e.preventDefault(); press(true); } else if(/^[nN]$/.test(e.key) && scoreOK()){ e.preventDefault(); press(false); }
  else if((e.key === 'Enter' || e.key === ' ') && !/BUTTON|A/.test((document.activeElement||{}).tagName||'')){ const g = $('.rj-go:not([disabled])', scene); if(g){ e.preventDefault(); g.click(); } }
  else if(e.key === 'Escape' && $('.rj-panel:not(.rj-micpause)')) closePanel(); });
$('.rj-grown').onclick = () => grownUps();
$('.rj-again-say').onclick = () => replay();
const snd = $('.rj-snd'); const sndShow = () => { snd.textContent = DB.sound ? '🔊' : '🔈'; snd.classList.toggle('off', !DB.sound); }; sndShow();
snd.onclick = () => { DB.sound = !DB.sound; save(); sndShow(); if(!DB.sound) speechSynthesis && speechSynthesis.cancel(); };

/* backdrop: Dot's paintings, a soft cross-fade (no movement with reduced motion) */
let bgFlip = false;
function bg(pic, move, pos){ roomOff(); const a = $('.rj-bga'), b = $('.rj-bgb'), [show, hide] = bgFlip ? [a, b] : [b, a]; bgFlip = !bgFlip;
  show.onerror = () => { show.onerror = null; show.src = ART + (/map/.test(pic) ? 'kk-kingdom-map-t1' : 'kk-courtyard') + '.webp'; };   // a missing picture falls back to a library painting, never a blank screen
  show.style.objectPosition = pos || ''; show.src = ART + pic + '.webp'; show.className = (show === a ? 'rj-bga' : 'rj-bgb') + ' on' + (move && !RM() ? ' ' + move : ''); hide.classList.remove('on'); }
/* replay (Royal Next): the guide's line again; a line the machine may not say (a name, Hebrew), or sound off: the grown-up's line lights up for him to say */
let lastLine = '';
function replay(){ if(DB.sound && sayable(lastLine)) return speak(lastLine); strip.classList.remove('sayit'); void strip.offsetWidth; strip.classList.add('sayit'); }
function guide(pose, text){ const g = $('.rj-guide'); if(!pose){ g.hidden = true; return; } g.hidden = false; lastLine = text || ''; const gi = $('img', g); gi.onerror = () => { gi.onerror = null; gi.src = ART + 'kk-yanky-jump.webp'; }; gi.src = ART + 'kk-gen-' + pose + '.webp'; $('p', g).textContent = text; speak(text); }
/* English instructions only, short, one at a time (a placeholder voice: the machine never says Hebrew) */
/* VOICE RULE (1.0 say.js, HoS 2026-12-17): a machine never says a letter's or a nekudah's name, its memory word, or any Hebrew.
   Any line holding one of those words is shown, not spoken; the grown-up reads it. (Same filter as the Royal Flight.) */
let NAMEW = null;
function nameWords(){ if(NAMEW) return NAMEW; const w = new Set(), add = x => String(x || '').toLowerCase().split(/[^a-z']+/).forEach(t => t.length > 1 && !/^(at|the|end|in|on|of|and|with|a|no|dot|sofis|sofit)$/.test(t) && w.add(t));
  Object.values((C && C.NAME) || {}).forEach(add); Object.values((C && C.NEK) || {}).forEach(v => add(v && v[1]));
  Object.values((P && P.letters) || {}).forEach(v => { add(v.name); add(v.word); }); Object.values((P && P.neks) || {}).forEach(v => add(v.name));
  return NAMEW = w; }
const sayable = t => !!t && !/[\u0590-\u05FF]/.test(t) && !String(t).toLowerCase().split(/[^a-z']+/).some(x => nameWords().has(x));
function speak(t){ try{ if(!DB.sound || !window.speechSynthesis || !sayable(t)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.rate = .95; speechSynthesis.speak(u); }catch(e){} }
function top(on){ const h = $('.rj-top'); h.hidden = !on; if(!on) return; const c = R().ch, L = c && lessonOf(c.lesson);
  const g = c && goalOf(c); $('.rj-today b', h).textContent = g ? g.text : '';
  const key = c ? c.lesson + '|' + (c.t0 || 0) : '', was = top.lit && top.lit.key === key ? top.lit.on : null, litNow = g ? g.chips.map(x => !!x.lit) : [];
  top.lit = {key, on:litNow};
  $('.rj-chips', h).innerHTML = g ? g.chips.map((x, j) => `<span class="rj-chip${x.lit ? ' lit' : ''}${x.lit && was && !was[j] ? ' just' : ''}${x.ids ? ' word' : ''}" title="${x.lit ? 'read alone' : 'not yet alone'}">${x.icon ? `<span class="rj-icon">${x.icon}</span>` : heb(x.show)}</span>`).join('') : '';
  const lp = c && lampsOf(c.lesson), lit = lp ? lp.list.filter(x => R().done[x.id]).length : 0;
  $('.rj-next', h).innerHTML = lp ? `<img src="${ART}kk-room-${roomKey(lp.land)}-light-on.webp" alt="" onerror="this.remove()"><span><small>LAMPS</small>${lit} of ${lp.list.length}</span>` : ''; }
/* the child's goal for this chapter: today's signs (live Hebrew), each turns gold when he reads it alone today (an unaided right, marked by the grown-up) */
function goalOf(c){ const L = lessonOf(c.lesson), m = L.meet || [], r = R(), t0 = c.t0 || 0, sh = c.shape || shapeOfLesson(L);
  const rs = (c.steps || [])[c.k]; if(rs && rs.t === 'run' && rs.q && rs.goal) return {text:`Read ${rs.goal} to walk to the gate`, chips:Array.from({length:rs.goal}, (_, j) => ({show:'', icon:'👣', lit:j < rs.n}))};   // the road run: one footstep for each sign read alone
  let chips = m.filter(x => x.kind === 'let').map(x => ({show:x.glyph, skills:['L:' + x.glyph]})).concat(m.filter(x => x.kind === 'nek').map(x => ({show:x.glyph || x.t, skills:['N:' + x.t]})));
  const gs = (c.steps || []).find(x => x && x.t === 'gate'), gi = gs && gs.it;
  if(!chips.length && gi && gi.kind !== 'name' && ['rule', 'words', 'review'].includes(sh)){   // words, a rule, a tefillah: the words he reads alone today, the lamp's last
    const ws = [...new Set((c.steps || []).filter(x => x && x.t === 'read' && !x.review && !x.again && x.it).map(x => x.it.show).concat(gi.show))].slice(-3);
    chips = ws.map(x => ({show:x, ids:['read:' + x, 'again:' + x, 'gate:' + x], skills:[]})); }
  const eg = (c.steps || []).find(x => x && x.t === 'eargate');
  if(eg){ const heard = new Set(r.events.filter(e => e.mode === 'recognize' && e.result === 'right' && !e.aidUsed && Date.parse(e.at) >= t0).map(e => e.itemId));
    const cs = eg.its.map(x => ({show:'', icon:'👂', lit:heard.has('eargate:' + earWord(x))}));
    return {text:'Hear if each word is open or closed', chips:cs}; }
  if(!chips.length){ const G = gateOf(L) || {}; chips = String(G.show || '').split(/\s+/).filter(Boolean).slice(0, 4).map((x, j) => ({show:x, skills:G.skills && G.skills[j] ? [G.skills[j]] : [...C.skillsOf(x, 'name')]})); }
  const evs = r.events.filter(e => e.mode === 'read' && !e.aidUsed && e.verifiedBy === 'adult' && e.result === 'right' && Date.parse(e.at) >= t0), alone = new Set(evs.map(e => e.skillId)), items = new Set(evs.map(e => e.itemId));
  chips.forEach(x => { x.lit = x.ids ? x.ids.some(id => items.has(id)) : x.skills.some(id => alone.has(id)); });   // a word lights only when that word was read alone
  const text = {letters:chips.length > 1 ? 'Read these letters by yourself' : 'Read this letter by yourself', blend:chips.length > 1 ? 'Read these nekudos by yourself' : 'Read this nekudah by yourself', twins:'Tell these apart by yourself', review:'Read these by yourself'}[sh] || 'Read these by yourself';
  const wordy = chips.length && chips.every(x => x.ids && [...x.show.replace(/[^\u05D0-\u05EA\s]/g, '')].filter(ch => ch !== ' ').length > 1);
  if(wordy) return {text:chips.length > 1 ? 'Read these words by yourself' : /\s/.test(chips[0].show.trim()) ? 'Read this line by yourself' : 'Read this word by yourself', chips};
  return {text, chips}; }
function view(html, cls){ const fl = window.RoyalJourney && window.RoyalJourney.flight; if(fl && scene.classList.contains('fly')) try{ fl.stop(); }catch(e){}
  const rr = window.RoyalJourney && window.RoyalJourney.run; if(rr){ window.RoyalJourney.run = null; try{ rr.destroy(); }catch(e){} }   // leaving the road any way: its frames and goal callback stop   // leaving the flight any way (stop for today, another reader, consent): its keys and frames stop too, so nothing is flown unseen
  scene.className = 'rj-scene ' + (cls || ''); scene.innerHTML = html; const g = $('.rj-go', scene); if(g && !('ontouchstart' in window)) setTimeout(() => g.isConnected && g.focus({preventScroll:true}), 30); }
/* Royal Next: his own read makes the kingdom answer: a lamp rises from the scroll and flies to his goal (none with less movement) */
function grow(){ if(RM()) return; const im = new Image(); im.src = ART + 'kk-icon-lamp.webp'; im.alt = ''; im.className = 'rj-grow'; document.body.appendChild(im); setTimeout(() => im.remove(), 1400); }
function sparks(el, n){ if(RM() || !el) return; const b = el.getBoundingClientRect(); for(let i = 0; i < (n || 14); i++){ const s = document.createElement('i'); s.className = 'rj-spark';
  s.style.left = (b.left + b.width / 2) + 'px'; s.style.top = (b.top + b.height / 2) + 'px'; s.style.setProperty('--dx', (Math.cos(i) * (60 + 50 * Math.random())) + 'px'); s.style.setProperty('--dy', (Math.sin(i) * (50 + 40 * Math.random()) - 30) + 'px');
  document.body.appendChild(s); setTimeout(() => s.remove(), 900); } }
const heb = t => `<span class="rj-heb" dir="rtl" lang="he">${esc(t).replace(/\u05BE/g, '\u05BE\u2060')}</span>`;   // a word joined by a maqaf never breaks across two lines
const lessonOf = i => C.lesson(i, {}), landOf = L => L.land || C.LANDS[L.u] || C.LANDS[0];
const pegOf = it => { const g = it.glyph || it.show || ''; if(it.kind === 'nek' || P.neks[it.t]) return P.neks[it.t] || null; return P.letters[g] || P.letters[it.t] || null; };

/* ---------------- home: one gold START or CONTINUE ---------------- */
function home(){ top(false); guide(null); score(''); bg('kk-kingdom-map', 'pan');
  const r = R(), cont = r && (r.ch || r.place);
  const u = r && r.ch ? lessonOf(r.ch.lesson).u : 0, LS = C.LANDS || [], dest = (LS.find(l => /siddur/i.test(l.id)) || {}).name || 'The Siddur Palace';
  guide('forward', !cont ? 'Come! We are going to the King\'s palace.' : 'Welcome back! Press the gold button.');
  view(`<div class="rj-title"><h1>Kriyah Kingdom</h1><p>The road to ${esc(dest.replace(/^The /, 'the '))}</p></div>
    <ol class="rj-road" aria-label="The road">${LS.map((l, k) => `<li class="${k < u ? 'done' : k === u ? 'now' : ''}${/siddur|chumash/i.test(l.id) ? ' dest' : ''}" title="${esc(l.name)}"><i></i>${k === u || /siddur/i.test(l.id) ? `<span>${esc(l.name)}</span>` : ''}</li>`).join('')}</ol>
    <button class="rj-go rj-gold" type="button">${cont ? 'CONTINUE' : 'START'}</button>
    ${cont ? `<p class="rj-who">${esc(r.name)}${r.ch ? ' · ' + esc(lessonOf(r.ch.lesson).t) : ''}</p>` : ''}
    <p class="rj-test">Private test · made-up readers · saved on this device · nothing is recorded</p>`, 'home');
  const mp = roadMap(r); if(mp) score(`Grown-up: ${esc(mp.line)}${mp.due.length ? ` · today's chazara: ${mp.due.length} sign${mp.due.length === 1 ? '' : 's'}` : ''}`);   // B-NEXT: CONTINUE says exactly where he is, in one line
  $('.rj-go').onclick = () => !r ? setup() : !r.mic ? mic() : r.ch ? chapter() : r.place ? chapter() : probe(); }
/* B-NEXT (RoyalNext.map): where he is on the road, from the grown-up's verdicts only */
function roadMap(r){ if(!r || !r.ch || !window.RoyalNext || !window.RoyalRecords || !r.rec) return null;
  try{ return window.RoyalNext.map(r.rec, {lesson:r.ch.lesson, step:r.ch.k, steps:(r.ch.steps || []).length}, window.RoyalRecords.dayOf(now())); }catch(e){ return null; } }
function roadHTML(r){ const m = roadMap(r); if(!m) return '';
  const lands = m.lands.filter(x => x.state !== 'ahead' || x === m.lands.find(y => y.state === 'ahead'));
  return `<details class="rj-sec" open><summary>The road: ${esc(m.line)}</summary><table><thead><tr><th>Land</th><th></th><th>Signs</th><th>Mastered</th><th>Learning</th></tr></thead><tbody>${lands.map(x => `<tr><td>${esc(x.name)}</td><td>${x.state === 'done' ? 'behind him' : x.state === 'now' ? 'he is here' : 'next'}</td><td>${x.signs}</td><td>${x.mastered}</td><td>${x.learning}</td></tr>`).join('')}</tbody></table>
    ${m.trouble.length ? `<p>Practise: ${m.trouble.map(x => `<b dir="auto">${esc(x.name)}</b> (Not yet ${x.misses}${x.mixes.length ? ', mixes it with ' + x.mixes.map(esc).join(', ') : ''})`).join('; ')}.</p>` : ''}
    ${m.due.length ? `<p>Today's chazara: ${m.due.map(x => `<b dir="auto">${esc(x.name)}</b>${x.fix ? ' (fix)' : ''}`).join(', ')}.</p>` : ''}
    ${m.next ? `<p>Next lesson: ${esc(m.next.title)} (${esc(m.next.land)}).</p>` : ''}<p class="rj-why">${esc(window.RoyalNext.MASTERY.needs)} ${esc(window.RoyalNext.MASTERY.never)}</p></details>`; }

/* ---------------- the grown-up: who is reading (one unique name each) ---------------- */
function setup(){ score(''); bg('kk-courtyard');
  guide('forward', 'Hello! The grown-up types your name.');
  view(`<form class="rj-card rj-form"><h2>Grown-up: type his first name</h2><p>Then he starts reading right away. You press Right or Not yet for him.</p>
    <label>His first name <input id="rjname" autocomplete="off" maxlength="20" required></label><p class="rj-err" hidden></p>
    <button class="rj-go rj-gold" type="submit">Next</button></form>`, 'form');
  const f = $('form', scene), inp = $('#rjname'); setTimeout(() => inp.focus(), 50);
  f.onsubmit = e => { e.preventDefault(); const n = inp.value.trim(); if(!n) return;
    const same = Object.values(DB.readers).find(x => x.name.toLowerCase() === n.toLowerCase());
    if(same){ DB.last = same.key; save(); return home(); }   // one reader per name: the same name opens him, never a second copy
    newReader(n); const r = R(); r.mic = 'adult'; r.consentLater = true; save(); probe(); }; }   // Royal Next: no microphone, nothing recorded; the grown-up listens. The microphone check and the parent's questions are in For grown-ups
/* seat D: the parent's or guardian's two recording questions (royal/privacy, on 1.0 consent.js read only); teaching never waits on it */
function consent(){ const r = R(); if(!window.RoyalPrivacy || !window.RoyalPrivacy.needsConsent(r) || r.consentLater) return mic();
  score(''); bg('kk-courtyard'); view('', 'consent'); window.RoyalPrivacy.consentView(scene, r, {name:r.name, onDone:() => { save(); mic(); }}); }

/* ---------------- microphone: required for the voice path; checked, never recorded ---------------- */
function mic(err){ score(''); bg('kk-courtyard'); const r = R();
  const why = {NotAllowedError:'The microphone is blocked. Click the lock beside the web address, allow the microphone, then press Try again.',
    NotFoundError:'No microphone was found. Plug one in, then press Try again.', NotReadableError:'Another program is using the microphone. Close it, then press Try again.',
    frame:'This preview page is not allowed to use the microphone. Choose: the grown-up listens.', quiet:'We heard nothing. Check that the microphone is on and not muted, then press Try again.'}[err] || '';
  view(`<div class="rj-card"><h2>Microphone check</h2>
    <p>${why ? esc(why) : 'Press the button and say something. We only check that it works: nothing is recorded or kept.'}</p>
    <div class="rj-meter"><i></i></div>
    <button class="rj-go rj-gold" type="button">${err ? 'Try again' : 'Check the microphone'}</button>
    <button class="rj-plain rj-adult" type="button">No microphone today: the grown-up listens</button></div>`, 'form');
  const after = () => (r.ch || (r.place && r.place.start != null)) ? home() : probe();   // from For grown-ups: back home, his place kept
  $('.rj-adult').onclick = () => { r.mic = 'adult'; save(); after(); };
  $('.rj-go').onclick = async () => { const b = $('.rj-go'); b.disabled = true; b.textContent = 'Listening…';
    try{ const st = await navigator.mediaDevices.getUserMedia({audio:true}); const ok = await level(st); st.getTracks().forEach(t => t.stop());
      if(!ok) return mic('quiet'); r.mic = 'ok'; save(); after(); }
    catch(e){ if(window.top !== window && e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) return mic('frame'); mic(e && e.name in {NotAllowedError:1, NotFoundError:1, NotReadableError:1} ? e.name : e && e.name === 'SecurityError' ? 'NotAllowedError' : 'NotFoundError'); } }; }
function level(st){ return new Promise(ok => { try{ const ac = new (window.AudioContext || window.webkitAudioContext)(), an = ac.createAnalyser(), d = new Uint8Array(256), m = $('.rj-meter i');
  ac.createMediaStreamSource(st).connect(an); let peak = 0, t0 = performance.now();
  (function tick(){ an.getByteTimeDomainData(d); let v = 0; for(const x of d) v = Math.max(v, Math.abs(x - 128)); peak = Math.max(peak, v); if(m) m.style.width = Math.min(100, v * 2) + '%';
    if(peak > 3 || performance.now() - t0 > 4000){ ac.close(); ok(peak > 3); } else requestAnimationFrame(tick); })(); }catch(e){ ok(true); } }); }

/* ---------------- the probe: a short, honest starting place ---------------- */
const LETTERS8 = ['בּ', 'כּ', 'ד', 'ר', 'ה', 'ח', 'ש', 'ע'];
function probe(){ const r = R(); r.place = r.place || {probes:[], start:null}; save(); top(false); bg('kk-fortress-closed');
  guide('forward', 'The gate is shut. Read the signs to open it!'); nextProbe(); }
function nextProbe(){ const r = R(), pr = r.place.probes;
  if(window.RoyalLadder && window.KriahSystem && window.KriahSystem.placeSections){ let i = 0; const tok = nextProbe.tok = (nextProbe.tok || 0) + 1;
    const ask = it => { if(i < pr.length && pr[i].show === it.show) return Promise.resolve(pr[i++].ok);   // a reopened page replays his saved answers
        pr.length = i; i++; return new Promise(res => probeCard(it, ok => { pr.push({show:it.show, ok}); save(); res(ok); })); };
    (window.RoyalNext ? window.RoyalNext.place(ask) : window.RoyalLadder.quickPlace(ask))   // B-NEXT: the easiest sign first, a breather after 2 misses in a row, it ends on a success
      .then(q => { if(tok !== nextProbe.tok || R() !== r) return; Object.assign(r.place, {start:q.start, why:q.why, provisional:!q.confident, by:q.plan || q.version, later:q.verifyLater, landing:q.landing || null}); save(); placed(); });
    return; }
  const plan = probePlan(pr);
  if(plan.start != null){ r.place.start = plan.start; r.place.why = plan.why; r.place.provisional = plan.provisional; save(); return placed(); }
  probeCard(plan.it, ok => { pr.push({show:plan.it.show, ok}); save(); nextProbe(); }); }
function probeCard(it, done){ const n = (R().place.probes || []).length, dots = Array.from({length:Math.max(6, n + 2)}, (_, i) => `<i class="${i < n ? 'done' : i === n ? 'now' : ''}"></i>`).join('');
  const lastOk = n && (R().place.probes[n - 1] || {}).ok, isPick = it.kind === 'pick' && it.answer;   // REV-ROYAL-NEXT MUST-1: "Good." only after a right answer; SHOULD-3: one line, not two
  if(!isPick) guide('forward', it.landing ? 'One you know. Read it to open the gate!' : n ? (lastOk ? 'Good. The next sign.' : 'The next sign.') : 'Read this sign to the grown-up.');
  view(`<div class="rj-place"><img class="rj-pkey" src="${ART}kk-icon-key.webp" alt=""><span class="rj-pdots" aria-label="${n} signs read">${dots}</span></div><div class="rj-scroll rj-unroll"><img src="${ART}kk-scroll-open.webp" alt="A learning scroll"><div class="rj-on">${heb(it.show)}</div></div>`, 'read');
  if(it.kind === 'pick' && it.answer){ const opts = it.show.split(/\s+/).filter(Boolean);   // a look-alike pair: he points to the one the grown-up names (recognition, his own tap)
    guide('forward', 'Listen to the grown-up. Tap the sign.');
    $('.rj-scroll', scene).outerHTML = `<div class="rj-signs">${opts.map(o => `<button class="rj-sign" type="button" data-o="${esc(o)}">${heb(o)}</button>`).join('')}</div>`;
    let fin = false; const finish = (ok, by, el) => { if(fin) return; fin = true; scene.querySelectorAll('.rj-sign').forEach(x => x.disabled = true); if(el) el.classList.add(ok ? 'yes' : 'nope');
      attempt(it, {mode:'recognize', ok, by, itemId:'probe:' + it.show}); setTimeout(() => done(ok), el && !RM() ? 500 : 60); };
    score(`Ask him: <b>${esc(it.ask || 'Which one is ' + it.say + '?')}</b> He taps it. (If he points, you tap the one he points to.)`);   // Royal Next: his own tap answers; Right / Not yet stay put but are off, so it is clear who answers (recognition: never verified, never mastery)
    scene.querySelectorAll('.rj-sign').forEach(b => b.onclick = () => { if(fin) return; score(''); finish(b.dataset.o === it.answer, 'none', b); });
    return; }
  score(`He reads it to you. He should say: <b>${esc(it.say)}</b>`, ok => { attempt(it, {mode:'read', ok, itemId:'probe:' + it.show}); done(ok); }); }
function probePlan(pr){ const at = s => pr.find(x => x.show === s), L = s => ({show:s, say:(P.letters[s] || {}).name || s, kind:'name'});
  const B = (s, say) => ({show:s, say, kind:'beat'});
  if(!pr.length) return {it:L('א')};
  if(pr.length === 1) return {it:L('בּ')};
  const first2 = pr.slice(0, 2), letters = pr.filter(x => !/[\u05B0-\u05BB\u05C7]/.test(x.show));   // letters alone (a dagesh is part of the letter; a nekudah is not)
  if(first2.some(x => !x.ok)) return {start:0, provisional:false, why:'He is new to Alef and Beis, so he starts at the first lesson.'};
  const lmiss = letters.filter(x => !x.ok);
  if(lmiss.length) { const t = Math.min(...lmiss.map(x => C.teachOf('L:' + x.show)).filter(i => i >= 0)); return {start:isFinite(t) ? t : 0, provisional:false, why:`He did not know ${lmiss.map(x => (P.letters[x.show] || {}).name || x.show).join(', ')}, so he starts where it is taught.`}; }
  const nextL = LETTERS8.find(s => !at(s)); if(nextL) return {it:L(nextL)};
  if(!at('בָּ')) return {it:B('בָּ', 'baw')};
  if(!at('בַּ')) return {it:B('בַּ', 'bah')};
  const vmiss = pr.filter(x => /[ַָ]/.test(x.show) && !x.ok), kp = C.SEQ.findIndex(s => s.id === 'n:kometz+pasach');
  if(vmiss.length) return {start:kp, provisional:true, why:'He read all 10 letters we showed him, but not Kometz and Pasach. He starts at Kometz and Pasach. This is a first guess: the other letters are checked again as he goes.'};
  return {start:kp + 1, provisional:true, why:'He read 10 letters and Kometz and Pasach. He starts just after them. This is a first guess: a fuller check is in the grown-ups area.'}; }
function placed(){ const r = R(), L = lessonOf(r.place.start); score(r.place.why ? `Grown-up: ${esc(r.place.why)}` : ''); bg('kk-fortress-open'); guide('cheer', r.place.landing && r.place.landing.kind === 'together' ? 'The gate is open! We will learn it together.' : 'The gate is open! Come in.');
  view(`<div class="rj-opened"><div class="rj-gatefx" aria-hidden="true"><i></i><i></i></div><div class="rj-banner"><p class="rj-big">${esc(L.t)}</p>
    <button class="rj-go rj-gold" type="button">Go in</button></div></div>`, 'form placed');
  $('.rj-go').onclick = () => { r.ch = newChapter(r.place.start); save(); chapter(); }; }

/* ---------------- the chapter: learn the signs, fly the valley, read the gate ---------------- */
const isRead = it => !!it && it.kind !== 'pick' && it.show;
/* a chapter's shape comes from the skill it teaches (1.0 lesson data): new letters, a new nekudah (letter + nekudah = a beat),
   a look-alike pair, or a land's review. Each has its own steps; all end with the lamp's sign read alone in the room. */
const NOW = x => x && x.kind && !/^(pick)$/.test(x.kind);
function oldLetters(i, n){ const out = []; for(let j = i - 1; j >= 0 && out.length < n; j--){ ((C.SEQ[j] || {}).teaches || []).forEach(id => { const g = /^L:(.+)$/.exec(id); if(g && !out.includes(g[1]) && out.length < n) out.push(g[1]); }); } return out; }
const letterIt = g => ({show:g, say:(P.letters[g] || {}).name || (C.NAME || {})[g] || g, kind:'name'});
function letterRow(news, olds){ const seq = []; const a = news.slice(), b = olds.slice(); while(seq.length < 4 && (a.length || b.length)){ if(a.length) seq.push(a.shift()); if(b.length && seq.length < 4) seq.push(b.shift()); }
  while(seq.length < 3 && news.length) seq.push(news[seq.length % news.length]);
  return {show:seq.join('  '), say:seq.map(g => letterIt(g).say).join(' '), kind:'letters', parts:seq.map(letterIt)}; }
function shapeOfLesson(L){ const m = L.meet || []; return m.some(x => x.kind === 'let') ? 'letters' : m.some(x => x.kind === 'nek') ? 'blend' : m.some(x => x.kind === 'tw') ? 'twins' : m.length ? 'rule' : [].concat(L.wedo || [], L.youdo || [], L.check || []).some(x => x && x.ear && !x.show) ? 'listen' : /^check:/.test(L.id || '') ? 'review' : 'words'; }   // listen: the grown-up says a word, he hears if it ends open or closed (no Hebrew to read)   // rule: a reading rule (quiet letters, Sheva, Dagesh...); review: a land's checkpoint; words: a practice set (words, every nekudah, a tefillah)
const WORDK = ['real', 'part', 'line', 'made', 'beat'], nW = t => String(t || '').trim().split(/\s+/).filter(Boolean).length, ofK = (a, ks) => (a || []).filter(x => x && ks.includes(x.kind) && x.show && x.say && nW(x.show) <= 4);   // a reading target fits the scroll: at most four words
const sayIn = (L, g) => (([].concat(L.wedo || [], L.youdo || [], L.check || [])).find(x => x && x.show === g && x.say) || {}).say || letterIt(g).say;
function newChapter(i){ const L = lessonOf(i), all = [].concat(L.wedo || [], L.youdo || [], L.check || []), shape = shapeOfLesson(L);
  const picks = all.filter(x => x.kind === 'pick'), rows = all.filter(x => x.kind === 'row'), words = all.filter(x => x.kind === 'made' && partsOf(x).length > 1);
  const seen = new Set(), fresh = all.filter(x => NOW(x) && !['row', 'made', 'real'].includes(x.kind) && !seen.has(x.show) && seen.add(x.show));
  const steps = [{t:'open'}], news = (L.meet || []).filter(m => m.kind === 'let').map(m => m.glyph), G0 = gateOf(L);
  const used = new Set(G0 && G0.show ? [G0.show] : []), take = (list, n) => { const o = []; for(const x of list){ if(o.length >= n) break; if(!used.has(x.show)){ used.add(x.show); o.push(x); } } return o; };   // each word once, never the lamp's own sign
  const pk = () => picks.length && steps.push({t:'pick', its:picks.slice(0, 2)});
  (L.meet || []).forEach(m => steps.push({t:'teach', it:m}));
  const fly = () => picks.length && steps.push({t:'fly', its:picks});
  if(shape === 'letters'){
    news.forEach(g => steps.push({t:'together', it:letterIt(g)}));                    // held reading: the grown-up points, they say it together
    pk(); fly();
    steps.push({t:'row', it:letterRow(news, oldLetters(i, 2))});                       // alone: today's letters mixed with ones he knows, right to left
    fresh.filter(x => x.kind === 'name').slice(0, 2).forEach(it => steps.push({t:'read', it})); }
  else if(shape === 'blend'){
    const beats = (L.wedo || []).filter(x => x.kind === 'beat').slice(0, 2);
    (beats.length ? beats : take(ofK(L.wedo, WORDK), 1)).forEach(it => steps.push({t:'together', it}));   // no beat (Meet Sheva): one word read together first
    rows.slice(0, 1).forEach(it => steps.push({t:'row', it})); fly();
    words.slice(0, 1).forEach(it => steps.push({t:'row', it}));                         // a made-up word, beat by beat
    fresh.filter(x => x.kind === 'beat').slice(-2).forEach(it => steps.push({t:'read', it})); }
  else if(shape === 'twins'){
    (L.wedo || []).filter(x => x.kind === 'beat').slice(0, 2).forEach(it => steps.push({t:'together', it}));
    pk();
    rows.slice(0, 2).forEach(it => steps.push({t:'row', it})); fly();
    const pair = [...new Set(picks.flatMap(x => String(x.show || '').split(/\s+/).filter(Boolean)))], said = new Set(steps.filter(s => s.t === 'row').flatMap(s => String(s.it.show).split(/\s+/)));   // every look-alike LETTER of the day, read aloud alone (not only tapped); nekudah look-alikes already have their rows of syllables
    if(pair.length >= 3 && pair.every(g => /^[\u05D0-\u05EA]\u05BC?$/.test(g)) && pair.some(g => !said.has(g))) for(let k = 0; k < pair.length && k < 8; k += 4) steps.push({t:'row', it:letterRow(pair.slice(k, k + 4), pair.length - k < 3 ? pair.slice(0, k).reverse() : [])});   // a short last row mixes back in look-alikes from the first, never one letter three times
    words.slice(0, 1).forEach(it => steps.push({t:'row', it})); }
  else if(shape === 'rule'){   // a reading rule: taught on its example, read with him, then words read alone
    take(ofK(L.wedo, WORDK), 2).forEach(it => steps.push({t:'together', it}));
    rows.slice(0, 2).forEach(it => steps.push({t:'row', it})); pk(); fly();
    take(ofK(L.youdo, ['real', 'made', 'part', 'line']), 2).forEach(it => steps.push({t:'read', it})); }
  else if(shape === 'listen'){   // the grown-up says each word; he taps the open or the closed gate (a tap: recognition, never reading)
    (L.wedo || []).filter(x => x.ear).slice(0, 2).forEach(it => steps.push({t:'ear', it, demo:true}));
    (L.youdo || []).filter(x => x.ear).slice(0, 4).forEach(it => steps.push({t:'ear', it})); }
  else if(shape === 'words'){   // a practice set: one read together, then rows and words (or a tefillah's parts) read alone
    const tg = take(ofK(L.wedo, WORDK), 1); if(!tg.length && rows.length > 1) tg.push(rows.shift());   // no word to read together (a set of rows): its first row is read with him
    tg.forEach(it => steps.push({t:'together', it}));
    const lets = [...new Set(all.filter(x => x.kind === 'name').map(x => x.show))];
    for(let k = 0; k < lets.length && k < 8; k += 4) steps.push({t:'row', it:letterRow(lets.slice(k, k + 4), [])});
    rows.slice(0, 2).forEach(it => steps.push({t:'row', it})); pk(); fly();
    take(ofK(L.youdo, ['real', 'part', 'line', 'made']), 3).forEach(it => steps.push({t:'read', it})); }
  else {   // a land's review: rows of the land's letters, then its word
    const lets = [...new Set(all.filter(x => x.kind === 'name').map(x => x.show))];
    for(let k = 0; k < lets.length && k < 8; k += 4) steps.push({t:'row', it:letterRow(lets.slice(k, k + 4), [])});
    rows.slice(0, 2).forEach(it => steps.push({t:'row', it}));
    take(ofK([].concat(L.youdo || [], L.check || []), ['real', 'part', 'line']), lets.length ? 1 : 3).forEach(it => steps.push({t:'read', it}));   // a word land's checkpoint: its words, read alone
    pk(); fly(); }
  if(!steps.some(x => x.t === 'row' || x.t === 'read')) fresh.slice(0, 3).forEach(it => steps.push({t:'read', it}));
  if(shape === 'listen') steps.push({t:'eargate', its:(L.check || []).filter(x => x.ear), n:0}); else steps.push({t:'gate', it:G0}, {t:'run'});   // the lamp's sign: earned only by reading it alone; then the road run (only once the lamp is lit)
  steps.push({t:'end'});
  return {lesson:i, id:L.id, shape, k:0, mile:0, steps, misses:{}, t0:Date.now(), reads:0, right:0}; }
/* the parts he reads one at a time, right to left: a row's signs, or a made-up word's beats (only when the course gives a sound for each) */
function partsOf(it){ if(!it) return []; if(it.parts) return it.parts;
  if(it.kind === 'row'){ const sh = it.show.split(/\s+/).filter(Boolean), sy = String(it.say || '').split(/\s+/); return sh.length === sy.length ? sh.map((x, j) => ({show:x, say:sy[j], kind:'beat'})) : [it]; }
  if(it.kind === 'made'){ const sh = it.show.match(/[\u05D0-\u05EA][\u0591-\u05C7]*/g) || [], sy = String(it.say || '').split('-'); return sh.length > 1 && sh.length === sy.length ? sh.map((x, j) => ({show:x, say:sy[j], kind:'beat'})) : [it]; }
  return [it]; }
/* the gate's sign is kept in READING order (first letter first); heb() draws it right to left, so the first sits on the right. Never reverse it here. */
function gateOf(L){ const n = (L.meet || []).map(m => m.kind === 'let' ? m.glyph : null).filter(Boolean);
  if(n.length) return {show:n.join(' '), say:(L.meet || []).map(m => m.name).join(', '), kind:'name', skills:n.map(g => 'L:' + g)};
  const sh = shapeOfLesson(L), twm = sh === 'twins' && (L.meet || []).find(m => m.twins && m.twins[0]), tw = twm && twm.twins;
  if(tw && /^[\u05D0-\u05EA]/.test(tw[0][0]) && /^[\u05D0-\u05EA]/.test(tw[0][1])){ const [x, y] = tw[0]; return {show:x + ' ' + y, say:letterIt(x).say + ', ' + letterIt(y).say, kind:'name', skills:['L:' + x, 'L:' + y]}; }   // lane B: a look-alike lesson's lamp is earned by reading its pair alone, both signs in one go
  if(tw){ const [a, b] = String(twm.glyph || '').split(/\s+/); if(a && b) return {show:a + ' ' + b, say:sayIn(L, a) + ', ' + sayIn(L, b), kind:'beat', skills:['N:' + tw[0][0], 'N:' + tw[0][1]]}; }   // two nekudos that look alike (Kometz and Pasach): the pair in Hebrew, never their names
  const pool = [].concat(L.check || [], L.youdo || []), line = pool.filter(x => x && x.kind === 'line' && x.show && x.say && nW(x.show) >= 2).sort((a, b) => nW(a.show) - nW(b.show))[0];   // the shortest whole line of the tefillah or pasuk
  if(line && (sh === 'words' || sh === 'review' || sh === 'rule')) return line;   // a pasuk lesson (rule) too: its shortest line, not its longest   // a tefillah or a pasuk: the lamp is a whole line of it, read alone
  const word = sh === 'rule' || sh === 'words' ? (ofK(L.check, ['real']).find(x => x.mean) || ofK(L.check, ['real', 'made'])[0]) : null;
  if(word) return word;   // a rule or a word set: one of its own words (with its meaning when the course gives one)   // lane B: a look-alike lesson's lamp is earned by reading its pair alone, both signs in one go
  const G = sh === 'review' && ((window.KKJourney || {}).GATES || [])[L.u];   // a checkpoint only: the land's real gate word (1.0 journey.js, rebbe review), only when all of it is taught by now
  if(G && G.word && [...C.skillsOf(G.word, 'read')].every(id => { const t = C.teachOf(id); return t >= 0 && t <= L.i; })) return {show:G.word, say:G.say, kind:'read', mean:G.mean};
  if(sh === 'review' || sh === 'words'){ const lets = [...new Set([].concat(L.check || [], L.youdo || []).filter(x => x.kind === 'name').map(x => x.show))].slice(-3);   // a land's review: three of its letters, read alone in one go
    if(lets.length >= 2) return lets.every(g => /^[\u05D0-\u05EA]\u05BC?$/.test(g)) ? {show:lets.join(' '), say:lets.map(g => letterIt(g).say).join(', '), kind:'name', skills:lets.map(g => 'L:' + g)} : {show:lets.join(' '), say:lets.map(g => sayIn(L, g)).join(', '), kind:'beat'}; }
  const w = (L.check || []).concat(L.youdo || []).filter(isRead).sort((a, b) => b.show.length - a.show.length)[0]; return w; }

/* seat D's microphone watch: if the browser takes the microphone away or it is unplugged, a plain card pauses the chapter on the same step */
let micStop = null;
function watchMic(r){ if(micStop || !window.RoyalPrivacy || !r || r.mic !== 'ok') return;
  micStop = window.RoyalPrivacy.micWatch(st => { const old = $('.rj-micpause'); if(st === 'ready'){ if(old) old.remove(); return; }
    if(old) old.remove(); const p = document.createElement('div'); p.className = 'rj-panel rj-micpause'; p.setAttribute('role', 'dialog');
    p.innerHTML = `<div class="rj-pin"><h2>The microphone stopped</h2><p>${st === 'denied' ? 'The microphone was turned off for this page. Turn it on, then press Try again.' : 'The microphone is unplugged. Plug it in, then press Try again.'}</p>
      <div class="rj-prow"><button type="button" data-try class="rj-gold">Try again</button><button type="button" data-adult>The grown-up listens</button></div></div>`;
    document.body.appendChild(p);
    $('[data-try]', p).onclick = async () => { const m = await window.RoyalPrivacy.micNow(); if(m.permission !== 'denied' && m.device !== false) p.remove(); };
    $('[data-adult]', p).onclick = () => { const rr = R(); if(rr){ rr.mic = 'adult'; save(); } if(micStop){ micStop(); micStop = null; } p.remove(); }; }); }
/* every picture of this chapter is fetched and decoded before the step that shows it (no empty picture frame on the teach screen) */
const PRE = {};
function pre(pic){ if(!PRE[pic]){ const im = new Image(), d = {ok:false}; PRE[pic] = d; im.src = ART + pic + '.webp';
  d.p = (im.decode ? im.decode() : new Promise((y, n) => { im.onload = y; im.onerror = n; })).then(() => { d.ok = true; }, () => { d.ok = true; }); } return PRE[pic]; }
function chapter(){ const r = R(), c = r.ch; if(!c) return home(); watchMic(r); top(true); const s = c.steps[c.k];
  if(!s) return home();
  c.steps.forEach(x => { const pg = x && x.it && pegOf(x.it); if(pg && pg.pic) pre(pg.pic); });
  if(c.steps.some(x => x && x.t === 'fly')) ['kk-land-fortress-1', 'kk-land-fortress-2'].forEach(pre);   // the flight's land, ready before he gets there (and on a resume)
  { const k = roomKey(land()); ['wait-1', 'wait-2', 'light-off', 'light-on'].forEach(n => pre('kk-room-' + k + '-' + n)); }   // the reading room, decoded before it shows
  const pg = !s.done && (s.t === 'teach' || s.t === 'repair') && s.it && pegOf(s.it), w = pg && pg.pic && PRE[pg.pic];   // only the steps that show the picture wait for it
  if(w && !w.ok){ const k = c.k; return Promise.race([w.p, new Promise(y => setTimeout(y, 2500))]).then(() => { if(R().ch === c && c.k === k) chapter(); }); }   // at most 2.5 s, then show it anyway
  ({open, teach, together, pick, fly, row, read, gate, run, end, repair, ear, eargate})[s.t](s, c); }
function step(){ const c = R().ch; c.k++; save(); chapter(); }
function mileTo(m){ const c = R().ch; if(c.mile < m){ c.mile = m; save(); } top(true); }
const L0 = () => lessonOf(R().ch.lesson), land = () => landOf(L0());

/* ---------------- the land's reading room: Dot's painted room (kk-room-<land>-wait-1/-2, the two halves of one 2048x1152 picture) with one
   lamp (-light-off / -light-on) for each chapter of the land, on the spots 1.0 measured (rooms.json, read only). A chapter's lamp lights
   for good when he reads its gate alone, so each chapter opens in a room that shows what he has done; a land with more than 12 chapters
   shows the 12 that hold today's. If the room is not there, the land's own picture is used. ---------------- */
let RJS = null;
const roomsJ = () => RJS || (RJS = window.KKRooms ? Promise.resolve(window.KKRooms) : fetch('../rooms.json').then(x => x.ok ? x.json() : {}).catch(() => ({})));
const roomKey = ld => ld.id;
function lampsOf(i){ const L = lessonOf(i), all = C.SEQ.filter(x => x.u === L.u), k = Math.max(0, all.findIndex(x => x.i === i)), from = Math.floor(k / 12) * 12;
  return {land:landOf(L), list:all.slice(from, from + 12), at:k - from}; }
function roomOff(){ roomTok++; const el = $('.rj-room'); if(el) el.classList.remove('on'); }
const inRoom = c => room(c.lesson, 'dim');
let roomTok = 0;
function room(i, mode){ const lp = lampsOf(i), key = roomKey(lp.land), tok = ++roomTok, r = R();
  return roomsJ().then(J => { const sp = J && J[key]; if(tok !== roomTok) return;
    if(!sp || !sp.spots || !sp.spots.length) return bg(lp.land.pic + '-closed');
    const host = $('.rj-bg'); let el = $('.rj-room', host);
    const want = key + '|' + lp.list[0].i + '|' + (innerWidth < innerHeight ? 't' : 'w');
    if(!el || el.dataset.k !== want){ if(el) el.remove(); el = document.createElement('div'); el.className = 'rj-room rj-room-' + key; el.dataset.k = want; el.setAttribute('aria-hidden', 'true');
      const src = n => ART + 'kk-room-' + key + '-' + n + '.webp', PW = 2048, PH = 1152, tall = innerWidth < innerHeight, N = lp.list.length;
      const band = 100 * innerWidth / (PW * Math.max(innerWidth / PW, innerHeight / PH)) / 2;   // half of the picture's width a screen shows, in %
      const per = Math.min(6, Math.ceil(N / Math.ceil(N / 6))), w = 2 * (band - 3) / per;   // a phone sees the picture's middle: the lamps hang in one or two rows under the top bar, none behind the card
      const rows = n => Array.from({length:n}, (_, j) => [50 - (band - 3) + w * (j % per + .5), 18 + Math.floor(j / per) * 8, Math.min(7, w * .8)]);
      const SP = tall ? rows(N) : sp.spots, S = SP.length, size = sp.size || 8;
      el.innerHTML = `<div class="rj-rp"><img class="h" src="${src('wait-1')}" alt=""><img class="h r" src="${src('wait-2')}" alt="">` +
        lp.list.map((x, j) => { const q = SP[Math.min(S - 1, tall ? j : Math.floor((j + .5) * S / N))];
          return `<i class="rj-lamp" data-i="${x.i}" style="left:${q[0]}%;top:${q[1]}%;width:${Math.min(tall ? 7 : 12, q[2] || size)}%"><img class="off" src="${src('light-off')}" alt=""><img class="lit" src="${src('light-on')}" alt=""></i>`; }).join('') + '</div>';
      $('img.h', el).onerror = () => { el.remove(); bg(lp.land.pic + '-closed'); };
      host.appendChild(el);
      const fit = () => { const W = innerWidth, H = innerHeight, sc = Math.max(W / PW, H / PH), rp = $('.rj-rp', el); document.documentElement.style.setProperty('--stand', Math.round((H - PH * sc) / 2 + (sp.stand ? sp.stand[1] : 56) / 100 * PH * sc) + 'px'); if(rp) rp.style.cssText = `left:${(W - PW * sc) / 2}px;top:${(H - PH * sc) / 2}px;width:${PW * sc}px;height:${PH * sc}px`; };
      fit(); el._fit = fit; }
    addEventListener('resize', el._fit);
    el.querySelectorAll('.rj-lamp').forEach(d => { const x = C.SEQ[+d.dataset.i] || {}, today = +d.dataset.i === i;
      d.classList.toggle('on', !!r.done[x.id]); d.classList.toggle('today', today && !r.done[x.id] && mode !== 'light');
      if(today && mode === 'light'){ d.classList.add('on', 'flare'); setTimeout(() => sparks(d, 18), RM() ? 0 : 500); } });
    el.classList.toggle('dim', mode === 'dim');
    $('.rj-bga').classList.remove('on'); $('.rj-bgb').classList.remove('on'); requestAnimationFrame(() => el.classList.add('on')); }); }

function open(s, c){ score(''); const L = L0(), lp = lampsOf(c.lesson), n = (L.meet || []).length, lit = lp.list.filter(x => R().done[x.id]).length;
  if(!c.rv && window.RoyalReview && R().rec){ c.rv = 1; const its = window.RoyalReview.plan(R().rec, window.RoyalRecords.dayOf(now()), c.lesson); c.steps.splice(c.k + 1, 0, ...its.map(it => ({t:'read', it, review:it.why}))); save(); }   // lane B chazara
  room(c.lesson, 'today');
  const sh = c.shape || shapeOfLesson(L), nn = n === 1 ? 'a new letter' : n === 2 ? 'two new letters' : n + ' new letters';
  const say = {letters:`Today: ${nn}. Learn them, then read them by yourself.`, blend:'Today: a new nekudah. It sits under a letter, and you read them together.', twins:'Today: two signs that look almost the same. Learn to tell them apart.', review:gateOf(L) && gateOf(L).kind === 'name' ? 'Today: read the letters of this land by yourself.' : 'Today: read what you learned in this land, by yourself.',
    rule:`Today: ${L.t.replace(/^./, x => x.toLowerCase())}. Learn it, then read words by yourself.`,
    listen:'Today: listen to words. Is the end of each word open, or closed?',
    words:ofK([].concat(L.youdo || [], L.check || []), ['line']).length ? `Today: read ${L.t} by yourself.` : ofK(L.youdo, ['real']).length ? 'Today: read words by yourself.' : 'Today: read these signs by yourself.'}[sh];
  guide('forward', 'Learn the new signs. Then light your lamp!'); score(`Grown-up: ${esc(say)}${lit ? ` (${lit} lamp${lit === 1 ? '' : 's'} lit)` : ''}`);   // REV-ROYAL-NEXT SHOULD-4: a short line for him, the plan in the strip
  const G = goalOf(c);
  view(`<div class="rj-goal"><p class="rj-lesson">${esc(L.t)}</p><p class="rj-objective">Your goal: ${esc(G.text.toLowerCase())}</p><p class="rj-mastered big" dir="rtl">${G.chips.map(x => `<span class="rj-chip${x.lit ? ' lit' : ''}${x.ids ? ' word' : ''}">${x.icon ? `<span class="rj-icon">${x.icon}</span>` : heb(x.show)}</span>`).join('')}</p><button class="rj-go rj-gold" type="button">Go</button></div>`, 'open');
  $('.rj-go').onclick = step; }

/* what to look at and what it says, in plain words (the course's own "X has ..." lines; two letters have none there) */
const SHAPE = {'א':'It has a slanted line in the middle.', 'ו':'It is one straight line with a small head.'};
function shapeOf(name, g){ if(SHAPE[g]) return SHAPE[g]; const pool = [].concat((C.TWINS || []).map(t => t[2] || ''), (C.SEQ || []).map(q => q.hook || '')), re = new RegExp('(^|[.!?]\\s*)' + name + ' (has|is|wears|bows)([^.!?]*[.!?])');
  for(const t of pool){ const x = String(t).match(re); if(x) return 'It ' + x[2] + x[3]; } return ''; }
function coach(m){ const n = m.name || '', snd = String(m.sound || '');
  const says = /quiet|silent/i.test(snd) ? n + ' makes no sound by itself.' : snd ? n + ' says "' + snd + '".' : '';
  return ['This is ' + n + '.', m.kind === 'nek' ? '' : shapeOf(n, m.glyph || m.t), says, 'Say it with me: ' + n + '.'].filter(Boolean).join(' '); }
function teach(s, c){ const m = s.it, pg = pegOf(m) || {}; inRoom(c);
  if(m.kind === 'rule'){ const ex = m.ex || m.glyph, said = ((String(m.rule || '').match(/says "([^"]+)"/g) || []).pop() || '').replace(/^says "|"$/g, '');   // a reading rule: shown on its own example word
    guide('forward', (m.hint ? m.hint.replace(/\.?$/, '. ') : '') + 'Read it with me.');
    view(`<div class="rj-teach">${scrollV(heb(ex), 'rj-rule', fitCq(ex))}<p class="rj-say"><b>${esc(m.name)}</b></p></div>`, 'teach');
    score(`Show him: ${esc(m.rule || '')} Then read it together: <b>${esc(said || ex)}</b> Did he say it?`, ok => {
      attempt({show:ex, kind:'read'}, {mode:'read', ok, aid:true, itemId:'teach:' + ex});
      if(!ok){ guide('forward', 'That is fine. Read it with me again.'); return teach(s, c); }
      sparks($('.rj-on'), 8); step(); }); return; }
  guide('forward', s.back ? 'Let us learn it again. Say it with the grown-up.' : m.kind === 'nek' ? 'A new sign! Say it with the grown-up.' : 'A new letter! Say it with the grown-up.');
  view(`<div class="rj-teach"><div class="rj-scroll onstand rj-unroll rj-hang"><img src="${ART}kk-scroll-open.webp" alt="A learning scroll"><div class="rj-on">${heb(m.glyph || m.t)}</div>
    ${pg.pic ? `<img class="rj-peg rj-onscroll" src="${ART}${pg.pic}.webp" alt="${esc(pg.word || m.name)}" onerror="this.remove()">` : ''}</div>
    <p class="rj-say"><b>${esc(m.name)}</b>${pg.word ? ' · ' + esc(pg.word) : ''}</p></div>`, 'teach');
  score(`Point and say it together: <b>${esc(pg.line || (m.name + ', ' + m.sound))}</b> <span class="rj-more">${esc(coach(m).replace(/ ?Say it with me:.*$/, ''))}</span> Did he say it?`, ok => {
    attempt({show:m.glyph || m.t, kind:m.kind === 'nek' ? 'beat' : 'name', skills:[m.kind === 'nek' ? 'N:' + m.t : m.kind === 'tw' ? 'TW:' + String(m.glyph).split(' ').join('|') : 'L:' + (m.glyph || m.t)]}, {mode:'read', ok, aid:true, itemId:'teach:' + (m.glyph || m.t)});
    if(!ok){ guide('forward', 'That is fine. Say it with me again.'); return teach(s, c); }
    sparks($('.rj-on'), 8); step(); }); }

function together(s, c){ const it = s.it; inRoom(c); guide('forward', s.again ? 'Again, with me.' : 'Read it with me.');
  view(scrollV(heb(it.show), '', fitCq(it.show)), 'read');
  score(`Read it together: <b>${esc(it.say)}</b>`, ok => { attempt(it, {mode:'read', ok, aid:true, itemId:'together:' + it.show});
    if(!ok && !s.again){ s.again = 1; save(); return together(s, c); }   // REV-ROYAL-NEXT SHOULD-5: Not yet -> once more together
    step(); }); }

function pick(s, c){ const its = (s.its || []).filter(Boolean); if(!its.length) return step(); let k = s.n || 0; const it = its[k % its.length];
  inRoom(c); const opts = it.show.split(/\s+/).filter(Boolean);
  guide('forward', 'Listen to the grown-up. Tap the sign.');
  view(`<div class="rj-signs">${opts.map(o => `<button class="rj-sign" type="button" data-o="${esc(o)}">${heb(o)}</button>`).join('')}</div>`, 'pick');
  score(`Ask him: <b>${esc(it.ask)}</b> He taps it.`);
  scene.querySelectorAll('.rj-sign').forEach(b => b.onclick = () => { const ok = b.dataset.o === it.answer;
    attempt(it, {mode:'recognize', ok, by:'none', itemId:'pick:' + it.show});
    if(ok){ b.classList.add('yes'); sparks(b); s.n = k + 1; save(); setTimeout(() => s.n >= its.length ? (mileTo(1), step()) : pick(s, c), RM() ? 150 : 650); }
    else { b.classList.add('nope'); const right = scene.querySelector(`.rj-sign[data-o="${CSS.escape(it.answer)}"]`); right && right.classList.add('hint');
      const tip = P.pairs[it.answer + '|' + b.dataset.o] || P.pairs[b.dataset.o + '|' + it.answer] || `This one is ${(P.letters[it.answer] || {}).name || it.say}.`;
      guide('forward', tip); scene.querySelectorAll('.rj-sign').forEach(x => x.disabled = true); setTimeout(() => pick(s, c), RM() ? 400 : 1800); } }); }

/* the Royal Flight slot: lane C's game when it is combined here; until then a short, honest glide over the valley (no score) */
function fly(s, c){ score(''); mileTo(1); const its = (s.its || []).filter(Boolean);
  if(window.RoyalFlight && its.length){ guide(null); view('<div class="rj-flight"></div>', 'fly'); score('Grown-up: read him the top line only if he asks.'); const host = $('.rj-flight', scene), r = R(), L = L0();
    if(s.h0 == null){ s.h0 = r.events.length; save(); }
    const mine = () => r.events.slice(s.h0).filter(e => /^fly:/.test(e.itemId)).map(e => Object.assign({}, e, {itemId:e.itemId.slice(4)}));
    const ctl = window.RoyalFlight.play(host, {items:its, lesson:c.lesson, gates:Math.min(its.length, 8), startAt:s.fg || 0, history:mine(), teach:false, art:ART,
      reader:r.key, voice:DB.sound, calm:RM(), seed:r.key + '|' + c.lesson,
      onAttempt:(ev, info) => { keep(r, {syntheticReaderKey:r.key, skillId:ev.skillId, itemId:'fly:' + ev.itemId, mode:ev.mode === 'replay' ? 'replay' : 'recognize', aidUsed:ev.aidUsed === true || ev.aidUsed === 'retry', verifiedBy:'none', result:ev.result, version:ev.version || VERSION, at:ev.at || now(), attemptId:ev.attemptId || 'fly-' + (ev.at || now()) + '-' + ev.itemId});   // one tap, one attempt (its skills share the id)
        if(info && ev.result === 'right' && !info.retry) s.fg = Math.max(s.fg || 0, (info.gate || 0) + 1); if(info && ev.result === 'right' && info.gate + 1 >= info.of) score(''); save(); },   // the last sign: the gate opens with no grown-up line   // recognition only, saved by the journey
      onEnd:sum => { try{ ctl && ctl.stop(); }catch(e){}
        (sum && sum.reteach || []).slice(0, 2).forEach((x, j) => { const pg = P.letters[x] || {};   // a sign he missed twice in the flight is taught again, then read
          c.steps.splice(c.k + 1 + j, 0, {t:'repair', it:{show:x, say:pg.name || x, kind:'name', answer:x}, n:1}); });
        mileTo(2); save(); step(); }});
    window.RoyalJourney && (window.RoyalJourney.flight = ctl);   // test hook
    return; }
  bg(land().pic.replace(/^kk-/, 'kk-land-') + '-1', 'fly'); guide('cheer', 'You know the signs. Off to the gate!');
  view(`<div class="rj-glide"><img src="${ART}kk-yanky-jump.webp" alt=""></div><button class="rj-go rj-gold" type="button">To the gate</button>`, 'glide');
  $('.rj-go').onclick = () => { mileTo(2); step(); }; }

/* a row (or a word's beats): the lit one is read alone, the grown-up marks it, the light moves left. A miss: that sign is taught again,
   then the whole row comes back fresh, read alone (a second miss waits for next time). */
function row(s, c){ if(s.done) return step(); const parts = partsOf(s.it), k = s.p || 0; inRoom(c); mileTo(1);
  if(k >= parts.length){ s.done = 1; save(); return step(); }
  guide('forward', k ? (k === parts.length - 1 ? 'And the last one.' : 'Now the next one.') : s.again ? 'Again, all by yourself. Start on the right.' : parts.length > 1 ? 'Read them by yourself. Start on the right.' : 'Now you read. All by yourself.');
  view(`<div class="rj-scroll onstand${k || s.again ? '' : ' rj-unroll'}"><img src="${ART}kk-scroll-open.webp" alt="A learning scroll"><div class="rj-on rj-track${s.it.kind === 'made' ? ' word' : ''}" dir="rtl" style="--fs:${fitCq(parts.length * 1.25, true)}cqw">${parts.map((x, j) => `<span class="rj-part ${j < k ? 'done' : j === k ? 'now' : ''}">${x.icon ? `<span class="rj-icon">${x.icon}</span>` : heb(x.show)}</span>`).join('')}</div></div>`, 'read rowstep');
  const x = parts[k];
  score(`He reads the bright one alone. He should say: <b>${esc(x.say)}</b>`, ok => { c.reads++; if(ok) c.right++;
    attempt(x, {mode:'read', ok, itemId:(s.again ? 'again:' : 'row:') + s.it.show + '#' + k});
    if(ok){ s.p = k + 1; c.inRow = 0; save(); sparks($('.rj-part.now'), 8); if(s.p >= parts.length) grow(); return setTimeout(() => row(s, c), RM() ? 60 : 380); }
    const n = c.misses[x.show] = (c.misses[x.show] || 0) + 1; s.done = 1;
    const m2 = n === 2 && (lessonOf(c.lesson).meet || []).find(m => (m.glyph || m.t) === x.show);   // Royal Next: missed twice: back to its teaching, then the row once more
    if(m2) c.steps.splice(c.k + 1, 0, {t:'teach', it:m2, back:1}, {t:'row', it:s.it, again:true});
    else c.steps.splice(c.k + 1, 0, {t:'repair', it:Object.assign({}, x, {answer:x.show}), n}, ...(n < 2 ? [{t:'row', it:s.it, again:true}] : []));
    save(); step(); }); }
function read(s, c){ if(s.done) return step(); const it = s.it; inRoom(c); guide('forward', 'Now you read. All by yourself.');
  view(scrollV(heb(it.show), '', fitCq(it.show)), 'read');
  score(`He reads it alone. He should say: <b>${esc(it.say)}</b>`, ok => { c.reads++; if(ok) c.right++;
    attempt(it, {mode:'read', ok, itemId:(s.again ? 'again:' : 'read:') + it.show});
    if(ok){ s.done = 1; c.inRow = 0; save(); sparks($('.rj-on'), 10); grow(); guide('cheer', CHEER[(c.right + c.k) % CHEER.length]); return setTimeout(step, RM() ? 100 : 500); }
    if(s.easy){ s.done = 1; c.steps.splice(c.k + 1, 0, {t:'repair', it, n:1}); save(); return step(); }   // REV-B-NEXT-3 SHOULD-2: a missed easy sign is said together once, then on: no new easy read, no chain
    miss(it, c); }); }

/* a specific miss: the feature named, said together, then a fresh read of the same thing two steps later */
function teachStepOf(key, c){ const here = (lessonOf(c.lesson).meet || []).find(m => (m.glyph || m.t) === key); if(here) return here;   // B-NEXT: a review sign is taught from the lesson that teaches it
  let ids = []; try{ ids = [...C.skillsOf(key, 'name')]; }catch(e){} const t = ids.length === 1 ? C.teachOf(ids[0]) : -1;
  return t >= 0 ? (lessonOf(t).meet || []).find(m => (m.glyph || m.t) === key) || null : null; }
/* the grown-up's 'He should say' line in names, never in letters (round 2 nit): one name per sign, in reading order */
const namesOf = show => String(show).split(/\s+/).filter(Boolean).map(x => (P.letters[x] || {}).name || (C.NAME && (C.NAME[x] || C.NAME[x.replace(/\u05BC/g, '')])) || x).join(', ');
/* signs he read alone today (a grown-up heard them, no help), newest first, one sign each (a row's part, never a whole row), never the missed ones */
function knownToday(not, k){ const RR = window.RoyalRecords, d0 = RR ? RR.dayOf(now()) : null, skip = new Set(String(not).split(/\s+/).concat([String(not)])), out = [];
  for(const e of [...R().events].reverse()){ if(out.length >= k) break; if(e.mode !== 'read' || e.verifiedBy !== 'adult' || e.aidUsed || e.result !== 'right' || (RR && RR.dayOf(e.at) !== d0)) continue;
    const m = String(e.itemId).match(/^[a-z]+:(.*?)(?:#(\d+))?(?:\|[a-z]+)?$/); if(!m) continue; const x = m[2] != null ? m[1].split(/\s+/)[+m[2]] : m[1];
    if(x && !/\s/.test(x) && !skip.has(x) && !out.includes(x)) out.push(x); } return out; }
function nextMiss(it, c, n){ const NX = window.RoyalNext; if(!NX) return null; c.inRow = (c.inRow || 0) + 1;
  const easy = c.inRow >= 2 ? (knownToday(it.show, 1)[0] || null) : null;   // one sign he read alone today (never a whole row; REV-B-NEXT-3)
  const res = NX.afterMiss({show:it.show, missesToday:n, inRow:c.inRow, teachStep:n === 2 ? teachStepOf(it.show, c) : null, easy});
  return res.steps.map(x => x.t === 'teach' ? {t:'teach', it:x.it, back:1} : x.t === 'repair' ? {t:'repair', it, n:x.teach ? 1 : n} : x.t === 'aside' ? {t:'repair', it, n:2}
    : x.easy ? {t:'read', it:{show:x.show, say:namesOf(x.show), kind:'name'}, easy:true} : {t:'read', it, again:true, gap:x.gap}); }
function miss(it, c){ const key = it.show, n = c.misses[key] = (c.misses[key] || 0) + 1; save();
  const nx = nextMiss(it, c, n);
  if(nx){ let at = c.k + 1; const gi = c.steps.findIndex((y, i) => i > c.k && y && y.t === 'gate'), end = gi > 0 ? gi : c.steps.length;   // REV-B-NEXT-3 SHOULD-1: a re-read never lands after the gate (the gate stays last)
    nx.forEach(x => { const g = x.gap || 0; delete x.gap; const j = g ? Math.min(end, at + g) : at; c.steps.splice(j, 0, x); if(!g) at = j + 1; }); save(); return step(); }
  const m2 = n === 2 && (lessonOf(c.lesson).meet || []).find(m => (m.glyph || m.t) === key);   // Royal Next: the same sign missed twice goes back to its teaching, then one more fresh read
  if(m2){ c.steps.splice(c.k + 1, 0, {t:'teach', it:m2, back:1}, {t:'read', it, again:true}); save(); return step(); }
  c.steps.splice(c.k + 1, 0, {t:'repair', it, n}); if(n < 2) c.steps.splice(Math.min(c.steps.length - 1, c.k + 3), 0, {t:'read', it, again:true});
  save(); step(); }
function repair(s, c){ const it = s.it, pg = P.letters[it.show] || P.letters[(it.show.match(/^.\u05BC?/) || [''])[0]] || {};
  const nk = (Object.entries(P.neks).find(([k]) => C.NEK && C.NEK[k] && it.show.includes(C.NEK[k][0])) || [])[1] || null;
  const one = pg.name && [...it.show.replace(/\u05BC/g, '')].length === 1, tip = s.n >= 2 ? 'We will practise this one again next time.' : one ? coach({name:pg.name, sound:pg.sound, glyph:it.show}) : `It says ${it.say}. Say it with me.`;
  inRoom(c); guide('forward', s.n >= 2 ? 'Good try. We will come back to it.' : 'Look at the picture. Then say it together.');
  const pic = pg.pic || (nk && nk.pic) || '';
  view(`<div class="rj-teach rj-again"><div class="rj-pair"><div class="rj-lcard"><div class="rj-on rj-trace">${heb(it.show)}</div></div>${pic ? `<img class="rj-bigpeg" src="${ART}${pic}.webp" alt="" onerror="this.remove()">` : ''}</div>
    <p class="rj-say">${esc(pg.name ? pg.name + (pg.word ? ' · ' + pg.word : '') : it.say)}</p></div>`, 'teach again');
  score(`Another way: point to the picture, then to the sign${s.n >= 2 ? '' : ' (' + esc(tip.replace(/ ?Say it with me:.*$/, '')) + ')'}. Say it together: <b>${esc(it.say)}</b>`, ok => { attempt(it, {mode:'read', ok, aid:true, itemId:'repair:' + it.show}); step(); }); }

/* listening (no Hebrew to read): the grown-up says a word from the strip, he taps the open gate or the closed gate (Dot's kk-gate pictures).
   The machine voice never says the word. A tap is recognition only: it never counts as reading and never lifts a skill. */
const earWord = it => ((String(it && it.ear || '').match(/Say "([^"]+)"/) || [])[1] || '').trim();
function earView(s, c, it, onTap){ inRoom(c); const w = earWord(it);
  view(`<div class="rj-signs rj-ears">${['open', 'closed'].map(o => `<button class="rj-sign rj-ear" type="button" data-o="${o}"><img src="${ART}kk-gate-${o}.webp" alt=""><b>${o}</b></button>`).join('')}</div>`, 'pick');
  scene.querySelectorAll('.rj-ear').forEach(b => b.onclick = () => { const ok = b.dataset.o === it.say; scene.querySelectorAll('.rj-ear').forEach(x => x.disabled = true);
    if(ok){ b.classList.add('yes'); sparks(b); } else { b.classList.add('nope'); const right = scene.querySelector(`.rj-ear[data-o="${it.say}"]`); right && right.classList.add('hint'); }
    onTap(ok, w); }); return w; }
function ear(s, c){ const it = s.it;
  guide('forward', s.demo ? 'Listen. I show you first. Then you tap.' : 'Listen to the word. Is the end open, or closed? Tap the gate.');
  const w = earView(s, c, it, (ok, w) => { attempt({show:w, skills:['E:open-closed']}, {mode:'recognize', ok, by:'none', aid:!!s.demo, itemId:'ear:' + w}); c.ears = (c.ears || 0) + 1; if(ok) c.heard = (c.heard || 0) + 1; save();
    if(ok){ guide('cheer', 'Yes!'); setTimeout(step, RM() ? 150 : 650); } else { guide('forward', 'Not this one. Listen again.'); setTimeout(() => ear(s, c), RM() ? 400 : 1800); } });
  score(s.demo ? `Say "<b>${esc(w)}</b>". It ends <b>${esc(it.say)}</b>: tell him, then let him tap it.` : `Say "<b>${esc(w)}</b>". Ask: does it end open, or does a letter close it? He taps.`); }
function eargate(s, c){ const its = s.its || []; if(s.n >= its.length){ return earDone(s, c); } const it = its[s.n]; room(c.lesson, 'today'); mileTo(2);
  guide('forward', 'The last words. Hear each one by yourself, and your lamp lights up.');
  const w = earView(s, c, it, (ok, w) => { attempt({show:w, skills:['E:open-closed']}, {mode:'recognize', ok, by:'none', itemId:'eargate:' + w}); c.ears = (c.ears || 0) + 1; if(ok) c.heard = (c.heard || 0) + 1;
    if(ok){ s.n++; save(); top(true); setTimeout(() => eargate(s, c), RM() ? 150 : 650); return; }
    const k = c.misses['ear:' + w] = (c.misses['ear:' + w] || 0) + 1; if(k >= 2){ s.fail = 1; s.n = its.length; save(); return setTimeout(() => eargate(s, c), RM() ? 400 : 1500); }
    its.push(it); s.n++; save(); guide('forward', 'Not this one. We hear it again at the end.'); setTimeout(() => eargate(s, c), RM() ? 400 : 1800); });   // a miss comes back once, at the end
  score(`Say "<b>${esc(w)}</b>". Ask: open or closed? He taps, by himself.`); }
function earDone(s, c){ if(s.done) return step(); s.done = 1; score('');
  if(s.fail){ c.passed = false; save(); return step(); }
  c.passed = true; c.mile = 3; R().done[c.id] = R().done[c.id] || day(); save(); top(true); room(c.lesson, 'light'); guide('cheer', 'You heard them all. Your lamp is lit!'); setTimeout(step, RM() ? 300 : 1500); }

function gate(s, c){ if(s.done) return step(); const it = s.it; room(c.lesson, 'today'); mileTo(2);
  guide('forward', 'The last sign. Read it by yourself, and your lamp lights up.');
  view(scrollV(heb(it.show), 'gatescroll', fitCq(it.show)), 'gate');
  score(`He reads the last sign alone. He should say: <b>${esc(it.say)}</b>`, ok => {
    attempt(it, {mode:'read', ok, itemId:'gate:' + it.show});
    if(ok){ s.done = 1; c.passed = true; c.mile = 3; R().done[c.id] = R().done[c.id] || day(); save(); top(true); room(c.lesson, 'light'); guide('cheer', it.mean ? `You read it: "${it.mean}". Your lamp is lit!` : 'You read it! Your lamp is lit!'); score(''); sparks($('.rj-gatesign'), 24);
      $('.rj-gatesign').classList.add('open'); setTimeout(step, RM() ? 300 : 1750); }
    else { const n = c.misses['gate'] = (c.misses['gate'] || 0) + 1; save();
      if(n >= 3){ c.passed = false;   // REV-B-NEXT MUST-1: the lamp waits for next time, but the chapter still ends on a success: one easy sign he knows
        const NX = window.RoyalNext, e = knownToday(it.show, 1)[0] || (NX && NX.easySign ? NX.easySign(null, R().events, window.RoyalRecords ? window.RoyalRecords.dayOf(now()) : 0, it.show) : null);   // one sign he read alone today first
        if(e) c.steps.splice(c.k + 1, 0, {t:'read', it:{show:e, say:namesOf(e), kind:'name'}, easy:true});
        else c.steps.splice(c.k + 1, 0, {t:'repair', it, n:1, last:1});   // REV-B-NEXT-4: no sign he read alone yet: the gate's sign said together once, so the day still ends on a success
        save(); return step(); }
      if(n === 2){ const backs = [...new Set(String(it.show).split(/\s+/))].map(x => teachStepOf(x, c)).filter(Boolean).slice(0, 2);   // missed twice: back to the teaching of its signs, then the gate once more (still last)
        if(backs.length){ c.steps.splice(c.k + 1, 0, ...backs.map(m => ({t:'teach', it:m, back:1})), {t:'gate', it}); save(); return step(); } }
      const fresh = it.skills && it.skills.length === 2 && /\s/.test(it.show) ? Object.assign({}, it, {show:it.show.split(/\s+/).reverse().join(' '), say:String(it.say).split(', ').reverse().join(', '), skills:it.skills.slice().reverse()}) : it;   // lane B: a look-alike pair comes back in the other order, so the retry is a fresh read, not an echo of what was just said
      const gap = knownToday(it.show, 2).map(x => ({t:'read', it:{show:x, say:namesOf(x), kind:'name'}, easy:true}));   // REV-B-NEXT SHOULD: the gate comes back after up to 2 signs he read alone today (the gap-2 rule), never at once; none made up
      c.steps.splice(c.k + 1, 0, {t:'repair', it, n:1}, ...gap, {t:'gate', it:fresh}); save(); step(); } }); }

/* ---------------- the road run (blueprint Dec 24, item 1): once the lamp is lit he reads a short, steady stream of signs he has
   learned, out loud. Each one the grown-up marks Right moves Shmuli one step down the land's road at once (no waiting animation);
   at the goal the land's gate opens. Not yet stops him: they read it together, it comes back fresh two signs later, and a second
   miss puts it aside for next time (lane B's practice takes it from the record). No clock: he goes at his own pace, the grown-up
   can make the road shorter or longer in For grown-ups. Only R and N from the grown-up move him; no key of his scores anything. ---------------- */
const RUNK = ['real', 'made', 'beat', 'part'];
const taught = (it, i) => { try{ return [...C.skillsOf(it.show, it.kind, it.answer)].every(id => { const t = C.teachOf(id); return t >= 0 && t <= i; }); }catch(e){ return false; } };
function runPool(i, upTo){ const L = lessonOf(i), sh = shapeOfLesson(L);
  if(sh === 'listen') return [];
  if(sh === 'letters') return (L.meet || []).filter(m => m.kind === 'let').map(m => letterIt(m.glyph));
  const all = [].concat(L.youdo || [], L.check || [], L.wedo || []).filter(x => x && !x.ear && x.show && x.say && /[\u05D0-\u05EA]/.test(x.show) && taught(x, upTo));
  const one = all.filter(x => RUNK.includes(x.kind) && nW(x.show) === 1), two = all.filter(x => RUNK.includes(x.kind) && nW(x.show) === 2);
  const out = one.length >= 3 ? one : one.concat(two); if(out.length) return out;
  return all.filter(x => x.kind === 'name' && nW(x.show) === 1); }
const shuf = a => { const o = a.slice(); for(let j = o.length - 1; j > 0; j--){ const k = Math.floor(Math.random() * (j + 1)); [o[j], o[k]] = [o[k], o[j]]; } return o; };
function runPlan(c, r){ const N = r.road || (c.shape === 'letters' ? 5 : 8), i = c.lesson, seen = new Set(), uniq = a => a.filter(x => !seen.has(x.show) && seen.add(x.show)).map(x => ({show:x.show, say:x.say, kind:x.kind, skills:x.skills}));
  const mine = uniq(shuf(runPool(i, i)));
  let back = []; if(c.shape === 'letters') back = oldLetters(i, 8).map(letterIt); else for(let j = i - 1; j >= Math.max(0, i - 6) && back.length < 16; j--) back = back.concat(runPool(j, i));
  back = uniq(shuf(back));
  const returning = Object.values(r.done || {}).some(d => d < day()), every = returning ? 2 : 3, cyc = mine.length > 0 && mine.length < 4, q = [];   // a returning reader gets more of what he learned before (every second sign, else every third); a lesson with few new signs brings them back again
  let a = 0, b = 0;
  while(q.length < N + 4){ const want = ((q.length + 1) % every === 0 || (!cyc && a >= mine.length)) && b < back.length;
    let x = want ? back[b++] : cyc ? mine[a++ % mine.length] : a < mine.length ? mine[a++] : null;
    if(x && q.length && q[q.length - 1].show === x.show) x = b < back.length ? back[b++] : null;   // never the same sign twice in a row
    if(!x) break; q.push(x); }
  const gs = ((c.steps || []).find(x => x && x.t === 'gate') || {}).it; if(gs && q.length > 2 && q[0].show === gs.show) q.push(q.shift());   // not the lamp's sign again first
  const goal = q.length >= 3 ? Math.min(N, q.length) : 0;   // too few signs for a road (the very first letters): no run today
  return {q:q.slice(0, goal), spare:q.slice(goal), goal}; }
/* where each gate painting's door meets the ground (fractions of the 1100x619 picture), so Shmuli walks up to the door itself */
const DOOR = {'kk-fortress':[.5, .86], 'kk-bridge':[.22, .9], 'kk-gate':[.5, .8], 'kk-tower':[.5, .9], 'kk-secrets':[.5, .66], 'kk-siddur':[.5, .84], 'kk-garden':[.5, .9]};
function runPlace(s, past, at){ const w = $('.rj-walker', scene), img = $('.rj-bg img.on'); if(!w || !img) return; const [dx, dy] = DOOR[land().pic] || [.5, .85];
  const b = img.getBoundingClientRect(), sc = scene.getBoundingClientRect(), k = Math.max(b.width / 1100, b.height / 619), W = 1100 * k, H = 619 * k;
  const doorX = b.left + (b.width - W) * dx + dx * W - sc.left, doorY = Math.min(sc.height - 4, b.top + (b.height - H) * .5 + dy * H - sc.top), ww = w.offsetWidth || 60;
  const x0 = Math.max(6, Math.min(sc.width * .05, doorX - ww * 3)), x1 = past ? doorX + ww * .35 : doorX - ww * 1.15, f = at != null ? at : Math.min(1, s.n / Math.max(1, s.goal));
  w.style.left = (x0 + (x1 - x0) * f).toFixed(0) + 'px'; w.style.top = doorY.toFixed(0) + 'px'; w.style.setProperty('--z', (1 - .22 * f).toFixed(2)); }   // a little smaller as he nears the door
function run(s, c){ if(s.done || !c.passed) return step(); const r = R();
  if(!s.q){ Object.assign(s, runPlan(c, r), {n:0, k:0, tries:0, right:0, act:0, miss:{}, rid:'run-' + c.id + '-' + Date.now().toString(36)}); save(); if(!s.goal){ s.done = 1; save(); return step(); } }
  const gp = land().pic, pos = doorPos(gp);
  guide(null); bg(gp + (s.n >= s.goal ? '-open' : '-closed'), '', pos); top(true); mileTo(3);
  view(`<div class="rj-run"><div class="rj-walker" aria-hidden="true"><i style="background-image:url('${ART}kk-walk-a-side-1.webp')"></i></div><div class="rj-runon"></div></div>`, 'run');
  const RRun = window.RoyalRun, wk = $('.rj-walker', scene);
  if(RRun && wk){ wk.classList.add('rj-rrun');   // lane C royal/run (bare): one movement path; it counts presses by attemptId, eases Shmuli, and brings the end card after the gate opens
    window.RoyalJourney.run = RRun.mount(wk, {goal:s.goal, calm:RM(), history:r.events.filter(e => e.run === s.rid), move:f => runPlace(s, false, f),
      onGoal:() => { if(R() && R().ch === c && c.steps[c.k] === s && !s.done) runEnd(s, c); }});
    if(window.RoyalJourney.run.stats().done) return runEnd(s, c); }   // reloaded after the last step: the end card at once (onGoal never comes twice)
  else requestAnimationFrame(() => runPlace(s));
  runShow(s, c); }
addEventListener('resize', () => { const c = R() && R().ch, s = c && c.steps[c.k]; if(s && s.t === 'run' && scene.classList.contains('run')){ runFit(); runPlace(s); } });
function runShow(s, c){ const it = s.q[s.k], host = $('.rj-runon', scene); if(!host) return;
  if(!it || s.n >= s.goal) return runEnd(s, c);   // the gate: the end card at once, in the same press (one state, no window for a reload, no late callback); it shows the gate open with Shmuli in its doorway. Lane C's onGoal stays guarded (s.done) and its run is destroyed with the view
  runFit();
  if(s.it !== it){ s.it = it; save(); }   // like every scored step, the run names the sign being read now (lane B's checks read it)
  const first = !s.n && !s.tries && !s.fix, t = 'Read each sign out loud. Each one takes you one step to the gate.';   // the first sign is already there: no extra screen; the one line is said once
  host.innerHTML = (first ? `<p class="rj-runcap">${t}</p>` : '') + scrollV(heb(it.show), s.fix ? 'rj-runfix' : '', fitCq(it.show)); s.ts = s.fix || held() ? null : Date.now(); s.tsAcc = 0;   // hidden or a panel open: the clock starts only when he can see the sign (runPause)
  if(first && !s.said){ s.said = 1; save(); speak(t); }
  /* every press: the run's state changes first, then attempt() saves it together with the press's events (one save: a reload sees both or neither) */
  if(s.fix){ score(`Not yet. Read it together: <b>${esc(it.say)}</b>. Then press Right.`, ok => { s.ts = null;   // reading it together is help: its time is not reading time
      const m = s.miss[it.show] || 0, again = Object.assign({}, it, {again:1});
      if(m < 2) s.q.splice(Math.min(s.q.length, s.k + 3), 0, again); else if(s.spare.length) s.q.push(s.spare.shift());   // fresh, two signs later; a second miss: aside for next time, a new sign in its place
      s.fix = 0; s.k++; attempt(it, {mode:'read', ok, aid:true, itemId:'repair:' + it.show, run:s.rid}); runShow(s, c); }); return; }
  score(`He reads it alone. He should say: <b>${esc(it.say)}</b>`, ok => { const ms = runTime(s); s.tries++;
    if(ok){ s.right++; s.n++; s.k++; } else { s.miss[it.show] = (s.miss[it.show] || 0) + 1; s.fix = 1; }
    attempt(it, {mode:'read', ok, itemId:(it.again ? 'again:' : 'arcade:') + it.show, run:s.rid, ms});
    if(ok) runWalk(s); runShow(s, c); }); }
/* active reading time of one unaided sign: from the moment it shows to the grown-up's press, only while the page is in front and no
   grown-up panel is open (both stop the clock); a gap over 60 s is a pause and gives no time. Saved on the press's events as activeMs:
   lane B's precision view derives any rate from it; A shows none of its own */
function runTime(s){ const d = s.ts ? Math.max(0, Date.now() - s.ts) + (s.tsAcc || 0) : (s.tsAcc || 0); s.ts = null; s.tsAcc = 0; if(d > 60000 || !d) return undefined; s.act += d; return d; }
/* the road under the one hold (held(), above): its clock and lane C's run follow the page and the panels */
const runPause = () => { const c = R() && R().ch, s = c && c.steps[c.k]; if(!s || s.t !== 'run' || !s.q || !scene.classList.contains('run')) return; const h = held();
  const rr = window.RoyalJourney && window.RoyalJourney.run; if(rr) try{ h ? rr.pause() : rr.resume(); }catch(e){}
  if(s.fix) return;   // reading it together is help: no clock
  if(h){ if(s.ts){ s.tsAcc = (s.tsAcc || 0) + Date.now() - s.ts; s.ts = null; } } else if(!s.ts) s.ts = Date.now(); };
document.addEventListener('visibilitychange', runPause);
new MutationObserver(runPause).observe(document.body, {childList:true});
/* candidate 8: the goal bar wraps its footsteps onto two rows on a long road; only then does the scroll move down and get smaller */
function runFit(){ const on = $('.rj-runon', scene); if(!on) return; const tops = new Set([...document.querySelectorAll('.rj-top:not([hidden]) .rj-chips .rj-chip')].map(e => e.offsetTop));
  on.classList.toggle('two', tops.size > 1 && innerWidth > 700); }
function runWalk(s){ if(!(window.RoyalJourney && window.RoyalJourney.run)) runPlace(s); top(true);   // with lane C's run, the move itself comes from its eased frames
  const w = $('.rj-walker', scene); if(w && !RM()){ w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); } }
function runEnd(s, c){ s.done = 1; const reached = s.n >= s.goal;   // no pause screen: the end card comes at once, over the open gate (end())
  c.run = {right:s.right, tries:s.tries, goal:s.goal, reached, activeMs:s.act, aside:Object.entries(s.miss).filter(([, m]) => m >= 2).map(([k]) => k)}; save(); step(); }
const doorPos = gp => DOOR[gp] && DOOR[gp][0] !== .5 ? (DOOR[gp][0] * 100) + '% 50%' : '';

/* the approved learning scroll (kk-scroll-open) on the room's podium: what he reads sits in its blank area, as large as fits */
const fitCq = (t, row) => { const n = row ? t : String(t).split(/\s+/).filter(Boolean).reduce((a, w) => a + Math.max(1, (w.match(/[\u05D0-\u05EA]/g) || []).length), 0) + (row ? 0 : String(t).split(/\s+/).filter(Boolean).length - 1) * .5;
  const words = row ? 1 : String(t).split(/\s+/).filter(Boolean).length, lines = words >= 5 ? 3 : words >= 3 ? 2 : 1;   // a line of a tefillah or pasuk wraps onto 2 or 3 lines, each as large as the parchment holds
  return Math.min(row ? 20 : 26, (row ? 60 : 58) / Math.max(1, lines > 1 ? n / lines * 1.15 : n), lines > 1 ? 34 / (lines * 1.6) : 99).toFixed(1); };
const scrollV = (inner, cls, cq) => `<div class="rj-scroll onstand rj-unroll ${cls || ''}"><img src="${ART}kk-scroll-open.webp" alt="A learning scroll"><div class="rj-on${cls === 'gatescroll' ? ' rj-gatesign' : ''}" style="--fs:${cq}cqw">${inner}</div></div>`;
const CHEER = ['Yes! You read that yourself.', 'That is right. You did it on your own.', 'Strong reading!', 'You knew that one.', 'Right again. Keep going.', 'Good reading.'];
function end(s, c){ const r0 = R(), lp0 = lampsOf(c.lesson); if(c.passed) r0.done[c.id] = r0.done[c.id] || day();
  const full = c.passed && lp0.list.every(x => r0.done[x.id]) && lp0.list[lp0.list.length - 1].i === c.lesson, nland = full && C.SEQ[c.lesson + 1] && C.LANDS[C.SEQ[c.lesson + 1].u];
  const r = R(), L = L0(), nx = c.passed ? lessonOf(Math.min(C.SEQ.length - 1, c.lesson + 1)) : L, mins = Math.max(1, Math.round((Date.now() - c.t0) / 60000));
  const lis = c.shape === 'listen';
  const rn = c.run ? ` On the road: <b>${c.run.right}</b> of <b>${c.run.tries}</b> alone${c.run.aside.length ? `; for next time: <span dir="rtl" lang="he">${esc(c.run.aside.join(' '))}</span>` : ''}.` : '';
  save(); score(lis ? `Grown-up: he heard <b>${c.heard || 0}</b> of <b>${c.ears || 0}</b> right (taps: they do not count as reading). The skill map is in For grown-ups.` : `Grown-up: he read <b>${c.right + (c.passed ? 1 : 0)}</b> of <b>${c.reads + (c.misses.gate || 0) + (c.passed ? 1 : 0)}</b> alone today.${rn} The skill map is in For grown-ups.`);
  const atGate = c.run && c.run.reached; if(atGate) bg(land().pic + '-open', '', doorPos(land().pic)); else room(c.lesson, 'today'); top(true); const gl = atGate ? `You read ${c.right + 1 + c.run.right} signs by yourself today, and you walked to the gate!` : ''; if(atGate){ guide(null); speak(gl); } else guide(c.passed ? 'cheer' : 'forward', c.passed ? (lis ? 'You heard every word. One more step on the road.' : atGate ? `You read ${c.right + 1 + c.run.right} signs by yourself today, and you walked to the gate!` : `You read ${c.right + 1 + (c.run ? c.run.right : 0)} signs by yourself today. One more step on the road.`) : 'Good work today. Next time we try the last sign again.');
  view(`<div class="rj-card rj-done"><h2>${c.passed ? (full ? 'Every lamp here is lit!' : 'Your lamp is lit!') : 'Good work today'}</h2>${c.passed && full && nland ? `<p>The road to <b>${esc(nland.name)}</b> is open.</p>` : ''}
    <p class="rj-mastered" dir="rtl">${goalOf(c).chips.map(x => `<span class="rj-chip${x.lit ? ' lit' : ''}${x.ids ? ' word' : ''}">${x.icon ? `<span class="rj-icon">${x.icon}</span>` : heb(x.show)}</span>`).join('')}</p>
    <p>${atGate ? gl : c.passed ? (lis ? 'You heard these by yourself.' : 'You read these by yourself.') : 'Keep going. You are close.'}</p>
    <p class="rj-nextup"><small>NEXT TIME</small> ${esc(nx.t)}</p>
    <button class="rj-go rj-gold" type="button">${c.passed ? 'Next' : 'Try again'}</button></div>${atGate ? `<div class="rj-walker atdoor" aria-hidden="true"><i style="background-image:url('${ART}kk-walk-a-side-1.webp')"></i></div>` : ''}`, atGate ? 'end atgate' : 'end');
  if(atGate) requestAnimationFrame(() => runPlace({n:1, goal:1}, true));
  $('.rj-go').onclick = () => { r.ch = newChapter(c.passed ? Math.min(C.SEQ.length - 1, c.lesson + 1) : c.lesson); save(); home(); }; }

/* ---------------- for grown-ups: one calm panel (reader, today's reading, skill map) ---------------- */
const PREC = () => window.RoyalPrecision && window.RoyalPrecision.html ? window.RoyalPrecision : null;   // lane B's precision view: reads by press, help apart, rate only from activeMs
function grownUps(){ const r = R(); closePanel(); runPause(); const p = document.createElement('div'); p.className = 'rj-panel'; p.setAttribute('role', 'dialog');
  const st = r ? resolve(r.events) : {}, one = es => [...new Map(es.map(e => [e.attemptId || e.at + '|' + e.itemId, e])).values()];   // one press (attemptId) can name several skills: count it once
  const reads = r ? one(r.events.filter(e => e.mode === 'read' && e.verifiedBy === 'adult')) : [], rec = r ? one(r.events.filter(e => e.mode === 'recognize')) : [];
  const rows = Object.entries(st).filter(([id]) => id !== '?').map(([id, s]) => `<tr><td>${esc(id === 'E:open-closed' ? 'Hears if a word ends open or closed' : (C.skillName && C.skillName(id)) || id)}</td><td>${s.read.right}/${s.read.right + s.read.notyet}</td><td>${s.recog.right}/${s.recog.right + s.recog.notyet}</td><td>${esc(STATUS[s.status])}</td></tr>`).join('');
  p.innerHTML = `<div class="rj-pin"><h2>For grown-ups</h2>
    ${r ? `<p><b>${esc(r.name)}</b>${r.place && r.place.start != null ? ` · started at ${esc(lessonOf(r.place.start).t)}${r.place.provisional ? ' (first guess)' : ''}` : ''}${r.mic ? ' · ' + (r.mic === 'ok' ? 'microphone works (nothing recorded)' : 'grown-up listens, no microphone') : ''}</p>
    ${r.place && r.place.why ? `<p class="rj-why">${esc(r.place.why)}</p>` : ''}
    <p>Read aloud, scored by you: <b>${reads.filter(e => e.result === 'right').length}</b> right of <b>${reads.length}</b>${PREC() ? ', reads with help included (reading alone: open "Where he is")' : ''}. Tapped or flown (not reading): <b>${rec.filter(e => e.result === 'right').length}</b> of <b>${rec.length}</b>.${r.refused ? ` Not kept (broke the record rules): <b>${r.refused}</b>.` : ''}</p>
    ${roadHTML(r)}
    ${window.RoyalSkillMap && window.RoyalSkillMap.goal && r.rec && r.ch ? window.RoyalSkillMap.goal(r.rec, r.ch.lesson, window.RoyalRecords.dayOf(now())).html : ''}
    ${PREC() && r.rec ? `<details class="rj-sec"><summary>Where he is: what he reads alone, with help, and what to practise</summary>${(() => { try{ return PREC().html(r.rec); }catch(e){ return ''; } })()}</details>` : ''}
    <details class="rj-sec"><summary>Every skill, one by one</summary>${window.RoyalSkillMap && r.rec ? window.RoyalSkillMap.html(r.rec, Object.keys(r.rec.skills), window.RoyalRecords.dayOf(now())) : ''}
    <table><thead><tr><th>Skill</th><th>Read aloud</th><th>Tapped</th><th>Now</th></tr></thead><tbody>${rows || '<tr><td colspan="4">Nothing yet.</td></tr>'}</tbody></table></details>` : '<p>No reader yet.</p>'}
    <button class="rj-hold" type="button"><i></i><span>Grown-ups: press and hold to change readers or recording</span></button>
    <div class="rj-locked" hidden>${r && window.RoyalPrivacy ? window.RoyalPrivacy.panelHTML(r) : ''}
    ${r ? '<div class="rj-prow"><button type="button" data-mic>Microphone check (not needed: you score him)</button></div>' : ''}
    <div class="rj-prow">${Object.values(DB.readers).map(x => `<button type="button" data-k="${x.key}" class="${x.key === DB.last ? 'cur' : ''}">${esc(x.name)}</button>`).join('')}<button type="button" data-new>Add a reader</button></div></div>
    <div class="rj-prow">${r && r.ch ? '<button type="button" data-stop>Stop for today</button>' : ''}${r ? `<button type="button" data-road>Road: ${r.road ? r.road + ' signs' : 'usual length'}</button>` : ''}<button type="button" data-calm>${document.body.classList.contains('rj-calm') ? 'Movement on' : 'Less movement'}</button><button type="button" data-close class="rj-gold">Back</button></div></div>`;
  document.body.appendChild(p);
  if(r && window.RoyalPrivacy) window.RoyalPrivacy.bindPanel(p, r, {DB, save, ask:rr => { closePanel(); score(''); view('', 'consent'); window.RoyalPrivacy.consentView(scene, rr, {name:rr.name, full:true, onDone:() => { save(); home(); }}); }, done:() => { closePanel(); home(); }});
  p.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { DB.last = b.dataset.k; save(); closePanel(); home(); });
  $('[data-new]', p).onclick = () => { closePanel(); setup(); };
  if($('[data-mic]', p)) $('[data-mic]', p).onclick = () => { closePanel(); r.consentLater = false; save(); consent(); };
  if($('[data-road]', p)) $('[data-road]', p).onclick = () => { const o = [undefined, 4, 6, 10]; r.road = o[(o.indexOf(r.road) + 1) % o.length]; save(); closePanel(); grownUps(); };   // the grown-up sets the pace: a shorter or longer road (from the next road on)
  $('[data-calm]', p).onclick = () => { document.body.classList.toggle('rj-calm'); closePanel(); grownUps(); };
  if($('[data-stop]', p)) $('[data-stop]', p).onclick = () => { closePanel(); home(); };   // the chapter is saved at this step: CONTINUE brings him back here
  /* the controls that change who reads or what is kept open only after a 1.5 s press-and-hold (mouse, touch, or Enter/Space held): a child's tap opens nothing sensitive */
  const hold = $('.rj-hold', p); let ht = null; const unlock = () => { ht = null; hold.hidden = true; const lk = $('.rj-locked', p); lk.hidden = false; const f = $('button', lk); f && f.focus(); };
  const hold0 = e => { if(ht || (e && e.repeat)) return; if(e && e.type === 'pointerdown') try{ hold.setPointerCapture(e.pointerId); }catch(_){} hold.classList.add('on'); ht = setTimeout(unlock, 1500); };
  const hold1 = () => { if(ht){ clearTimeout(ht); ht = null; } hold.classList.remove('on'); };
  hold.addEventListener('pointerdown', hold0); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => hold.addEventListener(n, hold1));
  hold.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); hold0(e); } }); hold.addEventListener('keyup', e => { if(e.key === 'Enter' || e.key === ' ') hold1(); });
  hold.addEventListener('contextmenu', e => e.preventDefault());
  $('[data-close]', p).onclick = closePanel; $('[data-close]', p).focus({preventScroll:true}); $('.rj-pin', p).scrollTop = 0; }   // candidate 8: the panel opens at its top (name, today, this level's goal)
function closePanel(){ const p = $('.rj-panel:not(.rj-micpause)'); if(p){ p.remove(); runPause(); } }

/* test hooks (made-up readers only) */
window.RoyalJourney = {VERSION, sayable, state:() => DB, reader:R, resolve, step:() => { const c = R() && R().ch; const x = c && c.steps[c.k] || {}; return c ? {k:c.k, t:x.t, run:x.t === 'run' ? {n:x.n, goal:x.goal, k:x.k, fix:!!x.fix, show:x.q && x.q[x.k] ? x.q[x.k].show : null, again:!!(x.q && x.q[x.k] && x.q[x.k].again)} : undefined, again:!!x.again, review:x.review || null, mile:c.mile, lesson:c.lesson, shape:c.shape} : null; }, startAt:i => { const r = R(); if(!r) return; r.ch = newChapter(i); save(); chapter(); },   // test hook: the grown-up's chosen start (made-up readers only)
  runPlan:(i, rr) => runPlan(Object.assign(newChapter(i), {passed:true}), rr || {done:{}}),   // test hook: the road run's plan for any lesson (pure)
  reset:() => { DB = {v:1, readers:{}, last:null, sound:false}; save(); home(); }};
if(!C){ root.innerHTML = '<p class="rj-card">Could not load the reading course.</p>'; return; }
home();
})();
