/* Kriyah Kingdom: the lesson, lived inside the kingdom (COURSE-PLAN.md). course.js decides WHAT he reads; this is HOW it feels.
   HoS 2026-12-16: "immersive ... floating ... the kids can fly through it ... we shouldn't be having so many labels".
   One lesson = one quest in a land of the kingdom: the castle is the room, the General stands beside him and talks,
   every card floats in from the sky, a right answer flies into his treasure chest, a slip turns into "fix it" right away.
   The grown-up listens and taps (blueprint): one line tells him what to listen for, two buttons (Right / Not yet). */
(function(root){
"use strict";
const C = () => root.KriahCourse, GK = () => root.KriahGate, PG = () => root.KriahPegs || {letters:{}, neks:{}, pairs:{}};
const S = () => root.KriahSound || {}; const snd = (n, ...a) => { const f = S()[n]; if(f) f(...a); };
const esc = t => String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const heb = t => `<bdi dir="rtl" lang="he">${esc(t).replace(/[^\s]*\u05BE[^\s]*/g, m=>`<span class="qnb">${m}</span>`)}</bdi>`;   // words joined by a maqaf stay on one line (LESSONS)
const PHASES = [['review','Warm up'],['meet','Meet'],['ido','Watch me'],['wedo','Together'],['youdo','You read'],['words','Real words'],['check','Show me']];
let Q = null;   // the quest that is running
/* the lands' pictures (named here in full so tools/site-art.js copies them): kk-garden-open kk-garden-closed kk-fortress-open kk-fortress-closed
   kk-bridge-open kk-bridge-closed kk-tower-open kk-tower-closed kk-secrets-open kk-secrets-closed kk-siddur-open kk-siddur-closed */

/* o: {S (his state), day, name, save(now), start(it), clip(it, mark), onDone(result), onStop()} */
async function play(o){
  const Co = C(), i = o.at!=null ? o.at : o.ear ? 'ear:'+o.ear : Co.next ? Co.next(o.S) : Co.at(o.S), L = Co.lesson(i, o.S, o.day); if(!o.ear && Co.begin) Co.begin(o.S, L.id);   // THE ONE SYSTEM: a repair lesson first when one is due   // a listening game from the Warm-up Garden never moves him on the road if(!L) return o.onStop();
  const HT = root.KriahHeart; if(HT && !o.ear){   // HEART (heart.js): 3 he already has first, so he starts with "I can"; calm: fewer, bigger
    const rp = /^rep:/.test(String(i)) && o.S.sys && o.S.sys.repair, at = typeof i==='number' ? i : rp ? rp.lesson : Co.at(o.S); L.wins = HT.wins(o.S, o.day, at, L.review||[]); if(window.__kriah) window.__kriah.lastWins = L.wins;   /* for the screen tests (play-heart) */ HT.visit(o.S, o.day);
    if(HT.calm(o.S)){ L.review = (L.review||[]).slice(0, 4); L.youdo = (L.youdo||[]).slice(0, 4); } }
  const land = L.land, open = L.kind!=='check';
  const lights = roomLights(o.S, L), W = await GK().land({pic: land.pic + (open ? '-open' : '-closed'), label: L.t, line: L.again ? 'Again today. You can do it!' : L.hook, room: {land: land.id, lights: lights.map(x=>x.on), secret: !o.ear && L.u!=null && landDone(o.S, L.u)}, from: 'warm'});   // through the door's warm light, no white flash (FEEL E2)
  Q = {o, L, W, i, steps: plan(L), k: 0, right: 0, score: 0, total: 0, firstTry: {}, lights};
  const F = W.front;
  F.insertAdjacentHTML('beforeend', `
    <div class="qtop"><button class="qx" data-q="stop" aria-label="Stop for now (saved)">&#x2715;</button>
      <div class="qpath qdash" aria-hidden="true"><b class="qdroad"></b><b class="qdfill"></b>${PHASES.filter(([p])=>Q.steps.some(s=>s.ph===p)).map(([p,t])=>`<i data-ph="${p}" title="${t}" style="left:${(4+88*Q.steps.findIndex(s=>s.ph===p)/Math.max(1,Q.steps.length)).toFixed(1)}%"></i>`).join('')}<img class="qdgoal" src="art/kk-icon-crown.webp" alt=""><span class="qdme"><img src="art/kk-yanky-jump.webp" alt=""></span></div>
      <div class="qchest" aria-label="Right the first time"><b>0</b></div></div>
    <div class="qbanner"><small>${esc(land.name)}</small><b>${esc(L.t)}</b></div>
    <div class="qstage" aria-live="polite"></div>
    <div class="qadult" hidden></div>`);
  { const a0 = F.querySelector('.qadult'); if(root.ResizeObserver && a0) new ResizeObserver(() => document.body.style.setProperty('--qadH', Math.round(a0.offsetHeight) + 'px')).observe(a0); }   // GATE 12-23: a phone's key rides on top of the strip, however tall a pasuk makes it (site.css)
  if(W.room){ seat(F); look(F, 3000); }   // HOS 2026-12-20: a moment to look at the whole room before the first card // indoors: the card rests on the reading stand, the grown-up's strip lies along the bottom edge
  if(L.kind==='lesson' && (L.meet||[]).length){   // HOS-1218-11: the General names today's new ones, and here they are on the stand (never an empty stand), each on its own tile
    /* CLEAR-3 (the first minute): each new one comes onto the stand as the General names it, its memory picture big over it; a
       nekudah lands under its letter (the plain letter first, then the mark drops in, gold). Same ones, same order. */
    const P0 = PG(), pk = m => m.kind==='let' ? P0.letters[m.t] : m.kind==='nek' ? P0.neks[m.t] : null;
    const tc = card(F.querySelector('.qstage'), `<div class="qtoday" dir="rtl">${L.meet.map((m, k) => { const pp = pk(m), base = m.kind==='nek' ? (m.glyph||'').replace(/[\u0591-\u05C7]/g, '') : '';
      return `<div class="qtile${base ? ' nek' : ''}" data-k="${k}">${pp && pp.pic ? `<img class="qtpic" src="art/${esc(pp.pic)}.webp" alt="">` : ''}<div class="qbig glyph">${base ? `<span class="qbase">${heb(base)}</span><span class="qfull">${heb(m.glyph)}</span>` : heb(m.glyph)}</div></div>`; }).join('')}</div>`, 'today');
    const tiles = [...tc.querySelectorAll('.qtile')], gap = 800;   // about the General's pace: "Alef, ... Beis, ... Kometz."
    tiles.forEach((t, k) => setTimeout(() => {   /* not W.after: with reduced motion too, one at a time as he names it (only the movement goes) */ if(!t.isConnected) return; t.classList.add('on'); snd('coin', k);
      const r = t.getBoundingClientRect(); if(r.width) W.R.burst(r.left+r.width/2, r.top+r.height/3, 16, ['#ffd34d','#fff'], 180, .6);
      if(t.classList.contains('nek')) setTimeout(() => t.classList.add('landed'), 450); }, 250 + k*gap));
    F.querySelector('.qbanner').classList.add('gone');   // the room's English title steps aside: nothing covers the card
    const ad = F.querySelector('.qadult'), ns = L.meet.map(m => esc(m.name));
    const nl = ns.length > 1 ? ns.slice(0,-1).join(', ') + ' and ' + ns[ns.length-1] : ns[0];   // a repair day: he knows it already, it slipped
    ad.innerHTML = `<p class="qwhat">${L.repair ? `Today he makes <b>${nl}</b> strong again.` : `Today he meets <b>${nl}</b>.`} ${ns.length > 1 ? 'Point to each one.' : 'Point to it.'}</p>`; ad.hidden = false; }
  document.body.classList.toggle('kkreading', !!W.room);
  if(W.room) lamps(F);   // before he starts: he can tap any light and hear what it is
  if(W.room && W.room.secret && HT && HT.secret){ const sc = HT.secret(o.S, L.u); if(sc && sc.line) W.after(2700, () => { say(sc.line); if(W.room.look && W.room.look(4500)){ F.classList.add('secretpeek'); W.after(4500, () => F.classList.remove('secretpeek')); } }); }   /* a phone: the room glides to the secret place while the guide points to it */   // HEART's secret place: shown, the first time the guide points to it
  W.tap(F.querySelector('[data-q="stop"]'), () => { snd('tap'); stop(); });
  W.after(2600, () => { const b = F.querySelector('.qbanner'); if(b) b.classList.add('gone'); });
  // one gold "Start" (also the gesture the microphone wants)
  go(F, 'Start', () => { const b = F.querySelector('.qbanner'); if(b){ b.style.transition = 'opacity .3s'; b.classList.add('gone'); } next(); }, 1000);   // a quick Start: the room's name leaves at once, never over the first card   // HOS-1218-2: ready as soon as the room is open, no dead wait
}
/* THE ROOM (WORLD-PLAN 1.3-1.4, seat ROOMS-STAGE): his lights are the land's skills; a skill he ever made SOLID keeps its light lit
   (read from the one record, S.sys.r, never a second record): 3 right in a row, no help, on 2 days, at any time in his history */
function everSolid(S, id){ const Y = root.KriahSystem; if(!Y) return false; const T = Y.TUNE, h = Y.hist(S, id).filter(x=>x[3]!=='p');
  for(let i=T.solidRun-1; i<h.length; i++){ const run = h.slice(i-T.solidRun+1, i+1); if(run.every(x=>x[1] && !x[2]) && new Set(run.map(x=>x[0])).size >= T.solidDays) return true; }
  return false; }
// the record keeps only his newest tries per skill, so a light, once lit, is remembered in S.rooms.lit (what his room shows, not a learning record)
const litOf = S => { const R = S.rooms = S.rooms || {}; R.lit = R.lit || []; return R.lit; };
const jewel = (S, id) => ((S.sys||{}).jewels||[]).some(j=>j.id===id);
const landDone = (S, u) => { const Co = C(), at = Co.at(S), s = Co.SEQ[at], last = Co.SEQ[Co.SEQ.length-1];
  return !!s && (s.u > u || (s === last && last.u === u && !!((S.course||{}).done||{})[last.id])); };   // at() stops at the last lesson: the last land is done when its check is (REVIEW)   // GLORY: a land he finished keeps every light lit
function roomLights(S, L){ const Y = root.KriahSystem; if(!Y || L.u==null || L.kind==='ear') return []; const lit = litOf(S), all = landDone(S, L.u);
  return Y.landSkills(L.u).filter((id,n,a)=>a.indexOf(id)===n).map(id => { const on = all || lit.includes(id) || everSolid(S, id) || jewel(S, id); if(on && !lit.includes(id)) lit.push(id); return {id, on}; }); }
function seat(F){ if(!F.querySelector('.qlip')) F.insertAdjacentHTML('beforeend', '<div class="qlip" aria-hidden="true"></div>'); F.classList.add('inroom');
  const rm = Q.W.room;   // the painted room (when its pictures are in): its picture right above the 3D canvas, its stand lip in front of the card
  if(rm.layer && !rm.layer.isConnected){ const cv = Q.W.host.querySelector('canvas.kk3d'); if(cv) cv.after(rm.layer); else Q.W.host.prepend(rm.layer); }
  if(rm.lip && !rm.lip.isConnected){ F.appendChild(rm.lip); F.classList.add('painted'); }
  icons(F);
  if(rm.layer && root.KriahTeach && Q.L.u != null && Q.L.kind !== 'ear') root.KriahTeach.mount(F, {land: Q.L.land && Q.L.land.id, u: Q.L.u, i: Q.L.i, say, tap: Q.W.tap, snd});   // the room teaches its land: letters on shields, nekudos as real objects (teach.js, seat ROOMS-ART)
  const put = () => { if(!Q || !Q.W.room) return; const r = Q.W.room.stand(); F.style.setProperty('--standTop', Math.round(r.top)+'px'); F.style.setProperty('--standL', Math.round(r.left)+'px'); F.style.setProperty('--standW', Math.round(r.right-r.left)+'px'); F.querySelectorAll('.qcard').forEach(fit); };
  put(); [400, 1000, 1900].forEach(ms => Q.W.after(ms, put)); addEventListener('resize', put); Q.unseat = () => removeEventListener('resize', put); }
/* floating icons, not buttons (WORLD-PLAN 5): in the room the way out is a little door and his right answers go into a real chest;
   objects that float softly, a carved plate with the name under each (drawn in code until the ROOMS-2 sprites come) */
const ICON = {
  door: `<svg viewBox="0 0 64 72" aria-hidden="true"><defs><linearGradient id="kid1" x1="0" x2="1"><stop offset="0" stop-color="#8a5226"/><stop offset=".5" stop-color="#b8763a"/><stop offset="1" stop-color="#7a4620"/></linearGradient></defs>
    <path d="M6 70V30a26 26 0 0 1 52 0v40z" fill="#5a3416"/><path d="M11 70V31a21 21 0 0 1 42 0v39z" fill="url(#kid1)"/><path d="M32 10v60" stroke="#5a3416" stroke-width="2"/>
    <path d="M11 34h42M11 54h42" stroke="#3a2410" stroke-width="3"/><circle cx="40" cy="45" r="3" fill="#ffd34d"/><path d="M31 12v58" stroke="#ffe7a0" stroke-width="1.2" opacity=".7"/></svg>`,
  chest: `<svg viewBox="0 0 72 60" aria-hidden="true"><defs><linearGradient id="kic1" x1="0" y1="0" y2="1"><stop offset="0" stop-color="#b8763a"/><stop offset="1" stop-color="#6a3a14"/></linearGradient></defs>
    <circle cx="24" cy="12" r="6" fill="#ffd34d"/><circle cx="36" cy="8" r="6" fill="#ffe27a"/><circle cx="48" cy="12" r="6" fill="#f2b51e"/>
    <path d="M6 26a30 14 0 0 1 60 0v6H6z" fill="url(#kic1)" stroke="#e8b84a" stroke-width="2.5"/><rect x="6" y="30" width="60" height="26" rx="3" fill="url(#kic1)" stroke="#e8b84a" stroke-width="2.5"/>
    <path d="M22 14v42M50 14v42" stroke="#e8b84a" stroke-width="4"/><rect x="31" y="30" width="10" height="11" rx="2" fill="#ffd34d" stroke="#8a5a10"/></svg>`
};
function icons(F){ const x = F.querySelector('.qx'), ch = F.querySelector('.qchest'), hov = e => e.addEventListener('pointerenter', () => snd('hover'));
  if(x && !x.classList.contains('kkicon')){ x.classList.add('kkicon'); hov(x); }   // FLOW 12-22: the stop key is the grown-up's one key (bar.js draws it, bottom-left)
  if(ch && !ch.classList.contains('kkicon')){ ch.classList.add('kkicon'); ch.insertAdjacentHTML('afterbegin', ICON.chest); ch.querySelector('b').classList.add('kkplate');
    ch.addEventListener('click', () => { if(!Q) return; snd('tap'); ch.classList.remove('pop'); void ch.offsetWidth; ch.classList.add('pop'); say('Every one you read right the first time goes in your chest!'); }); } }   // CLEAR-4: it looks like a button, so a tap says what it counts
/* his lights can be tapped (on the first screen and at the end): the guide says what each one is. Lit: yours for good; taught but not
   yet lit: read it to light it; not taught yet: coming soon. Invisible 48 px buttons over the lights, kept on them as the room breathes. */
function lamps(F){ const rm = Q && Q.W.room; if(!rm || !Q.lights.length) return; unlamp(F); const Co = C(), at = Co.at(Q.o.S);
  const box = document.createElement('div'); box.className = 'qlamps'; F.appendChild(box);
  const nameOf = id => { const n = Co.skillName(id); return /[֐-׿]/.test(n) ? 'This line' : n; };
  Q.lights.forEach((l, i) => { const b = document.createElement('button'); b.className = 'qlamp'; b.setAttribute('aria-label', nameOf(l.id)); box.appendChild(b);
    Q.W.tap(b, () => { if(!Q) return; snd('tap'); const on = rm.lights ? rm.lights()[i] : l.on, nm = nameOf(l.id);
      say(on ? `${nm}: yours for good!` : Co.teachOf(l.id) < at || Co.teachOf(l.id) === at ? `${nm}: read it to light it!` : `${nm}: coming soon!`); }); });
  const put = () => { if(!rm.at) return; box.querySelectorAll('.qlamp').forEach((b, i) => { const p = rm.at(i); const out = !p || p[0] < 24 || p[0] > innerWidth-24 || p[1] < 90 || p[1] > innerHeight-110;
    b.hidden = out; if(p){ b.style.left = p[0]+'px'; b.style.top = p[1]+'px'; } }); };
  put(); Q.lampT = setInterval(put, 400); }
function unlamp(F){ if(Q && Q.lampT){ clearInterval(Q.lampT); Q.lampT = 0; } const b = F && F.querySelector('.qlamps'); if(b) b.remove(); }
/* a new light the end card hides (the painted Fortress hangs half its lanterns behind the card at 1366): the card steps aside for it too */
function behind(ec){ const r = ec.getBoundingClientRect(); return (Q.newLit||[]).some(i => { const p = Q.W.room.at(i); return p && p[0] > r.left && p[0] < r.right && p[1] > r.top && p[1] < r.bottom; }); }
/* at the end: every light whose skill turned SOLID today flares up, one after another */
function glow(all){ if(!Q || !Q.W.room || !Q.lights.length) return 0; const S = Q.o.S, W = Q.W; let n = 0; Q.newLit = [];   // all: the land is done, GLORY
  Q.lights.forEach((l, i) => { if(l.on || !(all || everSolid(S, l.id) || jewel(S, l.id))) return; l.on = true; litOf(S).push(l.id); Q.newLit.push(i); const k = n++;
    W.after(900 + k*(all ? 350 : 900), () => { if(!Q || !W.room.light(i)) return; snd('jewel', k); const p = W.room.at(i); if(p) W.R.burst(p[0], p[1], 36, ['#ffd34d','#fff6c8','#ffffff'], 260, 1.1); }); });
  if(n) Q.o.save(true); return n; }
function plan(L){
  const st = []; const add = (ph, type, xs, extra) => (xs||[]).forEach(it => st.push(Object.assign({ph, type, it}, extra||{})));
  const own = (L.teach||[]).length > 0;   // SHIP 12-23 (HoS: the first success fast): his own mix-up is fixed first; otherwise he opens with 3 wins
  if(!own) add('review','read', L.wins, {score:false, win:true});   // HEART: first, what he already reads well
  (L.teach||[]).forEach(m => st.push({ph:'review', type:'meet', it:m}));   // a look-alike he mixes up: its card first
  add('review','read', L.drill, {score:false});   // PRACTICE: then a quick "Which one is ...?" drill on that pair (or a pair children mix up most)
  if(own) add('review','read', L.wins, {score:false, win:true});
  add('review','read', L.review, {score:false});
  if(L.kind==='lesson'){ (L.meet||[]).forEach(m => st.push({ph:'meet', type:'meet', it:m})); add('ido','model', L.ido); add('wedo','together', L.wedo); }
  if(L.kind==='ear'){ add('ido','model', L.ido); add('wedo','together', L.wedo); }
  if(L.kind==='phrase'){ (L.meet||[]).forEach(m => st.push({ph:'meet', type:'meet', it:m})); add('ido','model', L.ido); add('wedo','together', L.wedo); }
  add('youdo','read', L.youdo, {score:false});
  add('words','read', L.words, {score:false});
  if((L.youdo||[]).length >= 5) st.push({ph:'check', type:'stretch'});   // CLEAR-4: the stretch is the doorway to "Show me", never between two parts of the teaching
  add('check','read', L.check, {score:true});
  st.push({ph:'end', type:'end'});
  return st;
}
const MICSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1a7 7 0 0 0 6-6.9z"/></svg>';   // the same microphone as app.js
function stop(){ if(!Q) return; document.body.classList.remove('kkreading'); if(Q.unseat) Q.unseat(); if(Q.lampT) clearInterval(Q.lampT); const o=Q.o; Q=null; try{ root.KriahVoice && root.KriahVoice.cancel(); }catch(e){} o.save(true); GK().close(); o.onStop(); }

/* one floating gold button (the one gold thing on the screen) */
function go(F, label, fn, delay){ const old = F.querySelector('.qgo'); if(old) old.remove();
  const b = document.createElement('button'); b.className = 'qgo' + (/^(Got it|He said|We read|Next)/.test(label) ? ' forad' : ''); b.innerHTML = `<span>${esc(label)}</span>`; F.appendChild(b);   // FLOW 12-22: a grown-up's button (Got it, He said it) sits on the grown-up's strip, right end; the gold spot is the boy's
  setTimeout(() => { lift(F, b); b.classList.add('in'); }, delay||200); Q.W.tap(b, () => { if(b.disabled) return; b.disabled = true; snd('tap'); b.classList.add('gone'); setTimeout(()=>b.remove(), 400); fn(); }); return b; }
const say = (t, heb) => { if(t && Q) Q.W.G.say(t, heb); };   // heb: the line carries a Hebrew sound, so no machine voice says it (say.js)
/* on a phone the grown-up's panel can be tall (fix it: the rule and 3 steps): the gold button and the General stand just above it, never on it */
function lift(F, b){ const ad = F.querySelector('.qadult:not([hidden])'), g = F.querySelector('.kkguide'); if(innerWidth > 760) return;
  const up = ad ? Math.ceil(innerHeight - ad.getBoundingClientRect().top + 12) : 0;
  if(b) b.style.bottom = up > 128 ? up + 'px' : ''; if(g) g.style.bottom = up > 118 ? up + 'px' : ''; }
function setPhase(ph){ if(!Q) return; Q.W.front.querySelectorAll('.qpath i').forEach(x => { x.classList.toggle('on', x.dataset.ph===ph); });
  const all=[...Q.W.front.querySelectorAll('.qpath i')], at=ph==='end' ? all.length : all.findIndex(x=>x.dataset.ph===ph); all.forEach((x,n)=>x.classList.toggle('done', n<at)); }   // CLEAR-4: at the end every diamond is gold

function next(){
  if(Q && Q.lampT) unlamp(Q.W.front);
  if(!Q) return; { const sc = Q.W.front.querySelector('.kkguide .kkscroll'); if(sc && Q.cheered && sc.textContent.trim()===Q.cheered) sc.classList.add('stale'); Q.cheered = ''; }   // FLOW 12-22: last card's praise never sits over the next card
  const s = Q.steps[Q.k++]; if(Q.W.step) Q.W.step((Q.k-1)/Math.max(1,Q.steps.length-1)); dash(); if(!s) return;   // in 3D he walks a step closer to the castle
  const F = Q.W.front, stage = F.querySelector('.qstage'), ad = F.querySelector('.qadult'); ad.hidden = true; ad.innerHTML = ''; delete ad.dataset.done;
  stage.querySelectorAll('.qcard:not(.out)').forEach(old => { old.classList.add('out'); setTimeout(()=>old.remove(), 500); });   // every card still showing (a quick tap can leave two)
  setPhase(s.ph); document.body.classList.toggle('kkreading', !/^(stretch|end|breathe)$/.test(s.type));   // CLEAR-3: while he reads, the card is the brightest thing in the room
  const first = s.type!=='stretch' && Q.steps.findIndex(x=>x.ph===s.ph && !x.win===!s.win && x.type!=='stretch') === Q.k-1;   // HEART's wins open the warm-up with their own line; CLEAR-4: after the stretch, the check still opens with its own line
  if(first && Q.k > 1 && s.ph !== 'review' && s.type !== 'end') look(F, 1800);   // HOS 2026-12-20: between sets the card steps aside and he sees the room again
  if(first) say(s.win ? 'You know these. Read them!' : {review:'First, a warm-up. Read me these!', meet:null, ido:'Watch me first. Listen.', wedo:'Now together with me!', youdo:'Now you read!', words:'Real words now!', check:'Show me you have it!'}[s.ph] || Q.L.hook);
  ({read, meet, model, together, stretch, end, breathe})[s.type](s, stage, ad, F); lift(F, null);
}

/* ---- the card: it floats in from the sky ---- */
/* in a room a card must fit between the top of the screen and the stand it rests on (a painted stand can sit high: the Letter
   Fortress's is at 52% of a 1366x768 screen); a card too tall is drawn smaller, never pushed off the top (ROOMS-ART, for ROOMS-STAGE) */
function fit(c){ const F = c.closest('.kkfront.inroom'); if(!F || !c.isConnected) return; c.style.zoom = ''; c.style.translate = '';
  c.querySelectorAll('[data-fit]').forEach(e => { e.style.fontSize = e.style.width = ''; delete e.dataset.fit; });
  const top = parseFloat(getComputedStyle(F).getPropertyValue('--standTop')) || innerHeight*.72, h = c.offsetHeight;
  // HoS 2026-12-18 (FEEDBACK HOS-1218-13): "the Aleph card, it like covers ...". The card never hides one of his lights: the lowest
  // light above it is its ceiling; if it does not fit between that light and the stand, it gives way first (below), then
  // comes down in front of the stand (the stand's lip steps back), never over the lights, the grown-up's strip or the gold button.
  let ceil = 70; const wide = innerWidth >= innerHeight;
  { const r = c.getBoundingClientRect(); document.querySelectorAll('.kkroompic .kkrl').forEach(l => { const b = l.getBoundingClientRect(), ix = b.width*.2;
    if(b.width && b.right - ix > r.left && b.left + ix < r.right) ceil = Math.max(ceil, b.bottom - b.height*.1 + 6); }); }
  const up = top - ceil - 6, low = Math.max(top, Math.min(innerHeight - (wide ? 170 : 280), top + innerHeight*.3)),   /* a phone keeps the General, his gold button and the strip clear */ room = h > up && low > top ? low - ceil : up;
  const settle = () => { const z = parseFloat(c.style.zoom) || 1, v = Math.min(c.offsetHeight * z, room), drop = Math.max(0, Math.round(v - up)); c.style.translate = drop ? `0 ${Math.ceil(drop / z)}px` : '';   /* offsetHeight is before the zoom and the zoom scales the translate too */ F.classList.toggle('lowcard', drop > 0); };
  if(h <= room || room <= 120) return settle();
  // first the picture gives way, then the big Hebrew down to a floor it never goes below (a siddur line or pasuk with its nekudos stays
  // readable: line 36 px, word 56 px, letter 80 px; PROOF a22fa0e): the tap circles and the small lines keep their size (REVIEW dc04216)
  const shrink = sel => { const big = [...c.querySelectorAll(sel)].filter(e => e.offsetHeight > 0), ex = c.offsetHeight - room; if(!big.length || ex <= 0) return;
    const rs = big.map(e => e.getBoundingClientRect()), z = parseFloat(getComputedStyle(c).zoom) || 1, H = (Math.max(...rs.map(r => r.bottom)) - Math.min(...rs.map(r => r.top))) / z, k = Math.max(.5, (H - ex) / H);
    big.forEach(e => { e.dataset.fit = 1; if(e.classList.contains('qbig')){ const f = parseFloat(getComputedStyle(e).fontSize), m = e.classList.contains('line') ? 36 : e.classList.contains('word') ? 56 : 80; e.style.fontSize = Math.max(Math.min(f, m), f * k).toFixed(1) + 'px'; } else e.style.width = (e.offsetWidth * k).toFixed(1) + 'px'; }); };
  shrink('.qposter,.qsvg,.qwpic'); shrink('.qbig');   // the word picture he earned (qwpic) grows the card after a right answer: fitted again then
  const h2 = c.offsetHeight; if(h2 > room) c.style.zoom = (room / h2).toFixed(3);   // still too tall: the whole card, a little
  settle(); }
function card(stage, inner, cls){ const c = document.createElement('div'); c.className = 'qcard ' + (cls||''); c.innerHTML = inner; stage.appendChild(c);
  fit(c); c.querySelectorAll('img').forEach(i => i.addEventListener('load', () => fit(c), {once: true}));
  requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('in'))); snd('word');
  const pad = c.querySelector('.qpad'); if(pad) Q.W.tap(pad, () => { const d = c.querySelector('.qdots'); if(d.children.length >= 8) d.innerHTML = '';   // he claps on the drum: one light a beat
    d.insertAdjacentHTML('beforeend', '<i></i>'); snd('tap'); pad.classList.remove('hit'); void pad.offsetWidth; pad.classList.add('hit'); const r = pad.getBoundingClientRect(); Q.W.R.burst(r.left+r.width/2, r.top+r.height/2, 14, ['#ffd34d','#fff'], 160, .6); });
  return c; }
const bigOf = it => { const w = it.show||''; const len = w.replace(/[^א-ת]/g,'').length; return it.ear ? 'ear' : len>9 ? 'line' : len>4 ? 'word' : ''; };
/* Part B (KRIYAH-PLAN section 2, LADDER section 1): aloud, whisper, think. In a lesson with names (L.names: the Kometz-Pasach sets and
   their first real words), the names show under each letter, the nekudah first ("Kometz Beis"): in I do and we do they show (aloud);
   in you do they are faded and a tap on a letter brings its names back (whisper; the app counts the cards he tapped on); in the check
   they are hidden (think), unless he tapped on more than a third of the you-do cards: then the check stays at whisper and the lesson
   comes back tomorrow. The names are never spoken by the machine voice (Hebrew waits for the rebbe's recording). */
const DOTS = /[\u05BC\u05C1\u05C2]/g;
function nameOf(c){ const Co = C(), N = Co.NEK || {}, dots = (c.m.match(DOTS)||[]).join(''), key = Co.nfc ? Co.nfc(c.b + dots) : c.b + dots, ln = (Co.NAME||{})[key] || (Co.NAME||{})[c.b] || '';
  const v = Object.keys(N).find(k => N[k] && N[k][0] && N[k][0].length===1 && c.m.includes(N[k][0]));
  return v ? N[v][1] + ' ' + ln : ln; }
function named(it, mode){ const Co = C(); if(!mode || !Co.clusters || bigOf(it)==='line') return null;
  return `<div class="qbig ${bigOf(it)} qnames ${mode}"><bdi dir="rtl" lang="he">${String(it.show).trim().split(/\s+/).map(w => `<span class="qw">${Co.clusters(w).map((c, k) =>
    `<span class="qcl" data-k="${k}"><span class="qg">${esc(c.b + c.m)}</span><small class="qnm" dir="ltr">${esc(nameOf(c))}</small></span>`).join('')}</span>`).join(' ')}</bdi></div>`; }
const whisperCheck = () => { if(Q.whisper==null){ const n = Q.steps.filter(x => x.ph==='youdo' && x.type==='read' && !x.again).length; Q.whisper = n > 0 && (Q.taps||0) * 3 > n; } return Q.whisper; };   // more than a third of the you-do cards tapped: the check stays at whisper
const modeOf = s => !Q || !Q.L.names || (s.it && (s.it.ear || s.it.kind==='pick')) ? null : s.type==='together' || s.type==='model' ? 'aloud' : s.score ? (whisperCheck() ? 'whisper' : 'think') : s.type==='read' && s.ph==='youdo' ? 'whisper' : null;
function face(it, later, mode){ const nm = named(it, mode); if(nm) return nm + (it.mean && !later ? `<p class="qmean">${esc(it.mean)}</p>` : '');   // later: the meaning shows only once he has read it (he reads the word, not guesses it from its meaning) if(it.ear) return it.kid==='👏' ? `<button class="qpad" aria-label="Clap">👏</button><div class="qdots" aria-hidden="true"></div>` : `<div class="qbig ear">${esc(it.kid||'👂')}</div>`;
  return `<div class="qbig ${bigOf(it)}">${heb(it.show)}</div>${it.mean && !later ? `<p class="qmean">${esc(it.mean)}</p>` : ''}`; }

/* read: he reads it, the grown-up taps. A letter or a word rests on Dot's open scroll (HoS 12-22 20:42, GATE); a whole line keeps the
   wide card, since the rollers would shrink its Hebrew */
function read(s, stage, ad){
  const it = s.it, c = card(stage, face(it, true, modeOf(s)), (s.score ? 'check' : '') + (it.ear || bigOf(it)==='line' ? '' : ' scroll')), id = 'c:' + (it.show || it.ear);
  const md = modeOf(s); if(md==='whisper') c.querySelectorAll('.qcl').forEach(e => Q.W.tap(e, () => { e.classList.add('shown'); if(!s.score && !s.tapped){ s.tapped = 1; Q.taps = (Q.taps||0) + 1; } }));
  const rec = {id, show:it.show, say:it.say, step:'course'}; if(!it.ear) Q.o.start(rec);
  const pn = it.real && C().wordPic ? C().wordPic(it) : null, pim = pn ? Object.assign(new Image(), {src:'art/'+pn+'.webp', alt:it.mean||''}) : null;   // his word's picture, shown once he has read it
  ad.innerHTML = `<p class="qwhat">${it.ear ? esc(it.ear)+'<br>' : ''}${it.kind==='pick' ? `Ask: <b>${esc(it.ask)}</b> He points to ${heb(it.answer)}.` : `He should say: <b>${esc(it.say).split(' ').map(w=>`<span class="qnb">${w}</span>`).join(' ')}</b>`}</p>
    <div class="qbtns"><button class="qok" data-a="1">&#10003; Right</button><button class="qno" data-a="0">Not yet</button></div>${!it.ear && root.KriahVoice && root.KriahVoice.on ? `<span class="kkmic" title="The microphone is on. His reading is saved with no name."><i>${MICSVG}</i></span>` : ''}`;
  if(md){ const w = ad.querySelector('.qwhat'); if(w) w.insertAdjacentHTML('afterbegin', md==='whisper' ? 'He whispers the names (a tap shows them). ' : 'He thinks the names. '); }
  ad.hidden = false; const t0 = performance.now(); { const mic = ad.querySelector('.kkmic'); if(mic) root.KriahVoice.pulse(mic); }   // the grown-up sees the microphone is on (as the old practice screen showed; SHIP)
  ad.querySelectorAll('[data-a]').forEach(b => Q.W.tap(b, () => { if(ad.dataset.done) return; ad.dataset.done = '1'; const ok = b.dataset.a==='1';
    if(!it.ear) Q.o.clip(rec, ok ? 'RIGHT' : 'WRONG'); const ms = performance.now()-t0, tw = !ok && !it.ear && Q.o.twins ? Q.o.twins(it) : []; if(!it.ear && Q.o.record && !tw.length) Q.o.record(it, ok, ms); const mo = {day:Q.o.day, hint:!!s.again, src:s.ph==='review'?'w':'l', kind:it.kind, answer:it.answer, say:it.say, ask:it.ask, mean:it.mean}; if(it.show && !it.ear && (ok || !tw.length)) C().mark(Q.o.S, it.show, ok, mo); Q.o.save();
    const fk = (s.score ? 'k:' : '') + id, firstTime = !Q.firstTry[fk]; Q.firstTry[fk] = 1;   // the check counts its own first tries
    Q.slipRun = ok ? 0 : (Q.slipRun||0) + 1; Q.streak = ok ? (Q.streak||0) + 1 : 0;   /* GATE 12-22: a real streak (it used to count every first-try right of the lesson) */ if(!ok && Q.slipRun===2 && !Q.breathed && root.KriahHeart && !it.ear){ Q.breathed = 1; Q.steps.splice(Q.k, 0, {ph:s.ph, type:'breathe'}); }   // HEART: a hard moment: breathe with the lantern (once a lesson), after the fix
    if(s.score && firstTime){ Q.total++; if(ok) Q.score++; }
    if(ok){ if(it.mean && !it.ear){ c.insertAdjacentHTML('beforeend', `<p class="qmean">${esc(it.mean)}</p>`); fit(c); }   // now he sees what it means
      if(firstTime){ Q.right++; const ch = Q.W.front.querySelector('.qchest b'); ch.textContent = Q.right; ch.parentNode.classList.remove('pop'); void ch.offsetWidth; ch.parentNode.classList.add('pop'); }
      if(pim && pim.complete && pim.naturalWidth){ pim.className = 'qwpic'; c.insertBefore(pim, c.firstChild); c.classList.add('haspic'); fit(c); snd('word'); say(`${it.mean}!`);
        setTimeout(() => { fly(c, true); snd('coin', Q.right); setTimeout(next, 350); }, 1000); }   // he read it: now he sees what it is
      else { fly(c, true); snd('coin', Q.right); const ch = cheer(Q.streak, performance.now()-t0, {again:!!s.again, word:!!it.real, twin:!it.ear && !!(Q.o.twins && Q.o.twins(it).length)}); say(ch); Q.cheered = ch; setTimeout(next, 350); } }   // HOS-1218-12: the next card at once (the coin still flies)
    else if(tw.length){ fly(c, false); say('Let\'s look together.');   // which look-alike did he say? (so the gap finder sees a mix-up, not only "not yet")
      ad.innerHTML = `<p class="qwhat">What did he say?</p><div class="qbtns">${tw.map(o=>`<button class="qno" data-tw="${esc(o.code)}">${o.label}</button>`).join('')}<button class="qno" data-tw="">Something else</button></div>`;
      ad.querySelectorAll('[data-tw]').forEach(b => Q.W.tap(b, () => { if(ad.dataset.tw) return; ad.dataset.tw = '1'; Q.o.record(it, false, ms, b.dataset.tw || null); C().mark(Q.o.S, it.show, false, Object.assign({}, mo, {code:b.dataset.tw || null})); Q.o.save(); delete ad.dataset.tw;
        fix(it, stage, ad, () => { if(!s.again){ Q.steps.splice(Math.min(Q.steps.length-1, Q.k+2), 0, Object.assign({}, s, {again:true, score:false})); } next(); }, b.dataset.tw); })); }
    else { fly(c, false); say('Let\'s look together.'); fix(it, stage, ad, () => { if(!s.again){ Q.steps.splice(Math.min(Q.steps.length-1, Q.k+2), 0, Object.assign({}, s, {again:true, score:false})); } next(); }); } }));
}
/* GATE 12-22 CHIZUK: praise that names what he just did (a hard one fixed, a look-alike beaten, a whole word, a real streak, a fast one),
   never the same line twice in a row, never Hebrew (the machine voice never says Hebrew). Every line is on VOICE-LINES.md (cheer-*). */
const CHEER = {
  fixed: ['You fixed it!', 'You stuck with it, and you got it!', 'That one was hard. Not anymore!', 'See? You can do hard things!', 'You did not give up!'],
  twin:  ['The look-alike did not fool you!', 'Sharp eyes!', 'You saw the difference!', 'You knew which one it was!'],
  word:  ['You read a whole word!', 'A real word. You read it!', 'Word after word. You are a reader!', 'You put it together!'],
  fast:  ['Yes!', 'Fast and right!', 'Strong!', 'Like a prince!', 'Beautiful!', 'Quick as a royal runner!'],
  plain: ['Right!', 'Good!', 'You got it!', 'Yes, keep going!', 'Nice reading!', 'That is it!', 'Look at you go!', 'You are getting stronger!'],
  three: ['Three in a row!', 'Three in a row! Keep it going!'], five: ['Five in a row! You are on a roll!', 'Five in a row! The whole room is watching!'] };
function cheer(n, ms, x){ x = x || {}; const last = Q && Q.cheered;
  if(n && n%10===0) return `${n} in a row of gold! Amazing!`;
  const pool = x.again ? CHEER.fixed : n===5 ? CHEER.five : n===3 ? CHEER.three : x.twin && Math.random() < .6 ? CHEER.twin : x.word && Math.random() < .6 ? CHEER.word : ms < 2500 ? CHEER.fast : CHEER.plain;
  const ok = pool.filter(l => l !== last); return ok[Math.floor(Math.random() * ok.length)] || pool[0]; }
/* THE DASH (FLOW 12-22, the Midbar Dash idea inside the lesson): his own Yanky runs along the road at the top toward the crown.
   Every answer moves him on (never back). A "not yet" puts a rock on the road in front of him; once he reads it right he jumps
   it, and the rock becomes a gold star that stays on the road: what was hard is now something he did. */
function dash(ok){ if(!Q) return; const D = Q.W.front.querySelector('.qdash'); if(!D) return; const me = D.querySelector('.qdme');
  const f = Math.max(Q.dpos||0, Math.min(1, Q.k/Math.max(1, Q.steps.length))); Q.dpos = f; const x = (4 + 88*f).toFixed(1) + '%';
  me.style.left = x; D.querySelector('.qdfill').style.width = x;
  if(ok===true){ me.classList.remove('run'); void me.offsetWidth; me.classList.add('run');
    const r = D.querySelector('.qdrock:not(.won)'); if(r){ me.classList.remove('hop'); void me.offsetWidth; me.classList.add('hop'); r.classList.add('won'); r.innerHTML = '&#9733;'; snd('jewel', 1); } }
  if(ok===false && !D.querySelector('.qdrock:not(.won)')){ D.insertAdjacentHTML('beforeend', `<b class="qdrock" style="left:${(4 + 88*f + 3.5).toFixed(1)}%"></b>`); me.classList.remove('run'); } }
function fly(c, ok){ dash(!!ok); const R = Q.W.R, r = c.getBoundingClientRect(), x = r.left+r.width/2, y = r.top+r.height/2;
  if(ok){ R.burst(x, y, 40, ['#ffd34d','#fff6c8','#ffffff'], 320, 1.1); const ch = Q.W.front.querySelector('.qchest').getBoundingClientRect();
    c.style.setProperty('--fx', (ch.left+ch.width/2 - x)+'px'); c.style.setProperty('--fy', (ch.top+ch.height/2 - y)+'px'); c.classList.add('won'); }
  else c.classList.add('slip'); }

/* fix it now (Orton-Gillingham): show it, say it together, he says it alone */
function fix(it, stage, ad, done, code){   // code: the look-alike he said (TWIN:a|b, NTWIN:a|b), if the grown-up picked one
  const parts = String(it.say||'').split(/[-\s]+/).filter(Boolean), wds = String(it.say||'').split(/\s+/).filter(Boolean),   // a row: separate words, each blended on its own (never glued into one)
    pg = mixOf(it, code) || pegsOf(it), peg = pg.html;   // a mix-up: both memory pictures side by side, the right one ringed (PRACTICE: as the old practice's Fix it now did)   // memory pictures: a beat shows its letter and its nekudah; a word shows the letter he is not solid on yet
  const rus = it.show ? [...C().skillsOf(it.show, it.kind, it.answer)].filter(id=>id.startsWith('RU:') && C().RULES[id.slice(3)]).sort((a,b)=>C().teachOf(b)-C().teachOf(a)) : [], rule = rus.length ? C().RULES[rus[0].slice(3)] : null;   // the rule first (PRACTICE #1505, now in the course)
  setTimeout(() => { if(!Q) return; stage.querySelectorAll('.qcard').forEach(x=>x.remove());
    const c = card(stage, `<div class="qbig ${bigOf(it)}">${heb(it.show||'')}</div>${rule ? `<p class="qmean">${esc(rule.hint)}</p>` : ''}${peg ? `<div class="qpeg small${pg.mix ? ' qmix' : ''}">${peg}</div>` : ''}${!peg || pg.weak || (pg.mix && parts.length>1) ? `<p class="qbeats">${wds.map(w=>'<b class="qw">'+w.split('-').map(p=>`<span>${esc(p)}</span>`).join('')+'</b>').join('<i class="qgap"></i>')}</p>` : ''}`, 'fixit');
    say(it.ear ? 'Let\'s do it together. Then you alone!' : parts.length>1 ? 'Slow, beat by beat. Then fast!' : 'Look closely. Say it with me!');
    ad.innerHTML = `${rule ? `<p class="qwhat">The rule: ${esc(rule.line)}</p>` : ''}<ol class="qsteps">${(it.ear ? [`Do it together with him: ${esc(it.say)}.`, 'Now he does it alone.']
      : wds.length>1 ? [`One word at a time: slide your finger under its beats (${esc(wds.join(', '))}), then say that word fast.`, `Together: ${esc(wds.map(w=>'"'+w.replace(/-/g,'')+'"').join(', '))}.`, 'He reads the row alone.']
      : pg.mix ? [`He said ${esc(pg.said.name)} (${esc(pg.said.sound)}). Here it is ${esc(pg.right.name)} (${esc(pg.right.sound)}).${pg.anc ? ' '+esc(pg.anc) : ''}`,
          `Point to ${esc(pg.right.name)} in the ${wds.length>1 ? 'row' : 'word'}. ${parts.length>1 ? `Slide your finger under each beat: ${esc(parts.join(' … '))}. Together, fast: "${esc(parts.join(''))}".` : `Say it together: "${esc(it.say)}".`}`,
          'Cover the pictures. He reads it alone.']
      : pg.quiet ? [`This letter is quiet. Only the nekudah is said: "${esc(it.say)}".`, 'Say it together.', 'He reads it alone.']
      : pg.two ? [`Point to each picture: ${esc(pg.names.join(', then '))}.`, `Slide them together: "${esc(parts.join(''))}".`, 'Cover the pictures. He reads it alone.']
      : pg.weak ? [`Point to ${esc(pg.weak)} in the word. The picture helps him remember it.`, parts.length>1 ? `Slide your finger under each beat: ${esc(parts.join(' … '))}. Together, fast: "${esc(parts.join(''))}".` : `Say it together: "${esc(it.say)}".`, 'He reads it alone.']
      : parts.length>1 ? [`Slide your finger under each beat: ${esc(parts.join(' … '))}.`, `Together, fast: "${esc(parts.join(''))}".`, 'He reads it alone.']
      : [`Say it together: "${esc(it.say)}".`, peg ? 'Cover the picture. He says it alone.' : 'He says it alone.']).map(x=>`<li>${x}</li>`).join('')}</ol>`;
    ad.hidden = false; delete ad.dataset.done;
    go(Q.W.front, 'Got it', () => { c.classList.add('out'); done(); }, 300); }, 400);
}
function mixOf(it, code){   // the look-alike he said: its picture beside the right one's, and the tell-apart line
  const m = /^(N?)TWIN:(.+)\|(.+)$/.exec(code||''); if(!m || !it.show || it.ear) return null;
  const P = PG(), Co = C(), pegs = m[1] ? P.neks : P.letters, sk = Co.skillsOf(it.show, it.kind, it.answer), has = x => sk.has((m[1] ? 'N:' : 'L:') + x);
  const [r, w] = has(m[2]) && !has(m[3]) ? [m[2], m[3]] : has(m[3]) && !has(m[2]) ? [m[3], m[2]] : [];
  const pr = r && pegs[r], pw = w && pegs[w]; if(!pr || !pw) return null;
  const pic = p => p.pic ? `<img src="art/${esc(p.pic)}.webp" alt="">` : (p.svg||''), B = root.KriahBrain;
  const anc = P.pairs[r+'|'+w] || P.pairs[w+'|'+r] || (B && (m[1] ? B.ntwinsOf(r) : B.twinsOf(r)).filter(t=>t.o===w).map(t=>t.cue)[0]) || '';
  return {mix:true, right:pr, said:pw, anc, html:`<figure class="qright">${pic(pr)}<figcaption>${esc(pr.name)}</figcaption></figure><i class="qplus">or</i><figure>${pic(pw)}<figcaption>${esc(pw.name)}</figcaption></figure>`}; }
function pegsOf(it){ const none = {html:pegOf(it)}; if(!it.show || it.ear) return none; const P = PG(), Co = C(), Sy = root.KriahSystem;
  const sk = [...Co.skillsOf(it.show, it.kind, it.answer)], pic = p => p ? (p.pic ? `<img src="art/${esc(p.pic)}.webp" alt="">` : (p.svg||'')) : '';
  const beats = sk.filter(id=>id.startsWith('B:'));
  if(beats.length===1 && beats[0]==='B:'+Co.nfc(it.show)){   // one beat: its letter and its nekudah, side by side
    const l = sk.find(id=>id.startsWith('L:')), n = sk.filter(id=>id.startsWith('N:')).map(id=>id.slice(2)).map(x=>x==='cholamvav'?'cholam':x).find(x=>P.neks[x]);
    const pl = l && P.letters[l.slice(2)], pn = n && P.neks[n];
    if(pn && l && !Co.V[l.slice(2)]) return {html:pic(pn), quiet:true};   // a quiet letter (אָ, עִ): only its nekudah is said, so only the nekudah's picture (CHECK #1507, from the old practice)
    if(pl && pn) return {html:`${pic(pl)}<i class="qplus">+</i>${pic(pn)}`, two:true, names:[pl.name, pn.name]};
    return none; }
  if(Co.clusters(it.show).length>1 && !/\s/.test(it.show.trim()) && Sy && Q && Q.o.S){   // a word: the first letter in it he is not solid on yet
    const l = sk.find(id=>id.startsWith('L:') && P.letters[id.slice(2)] && Sy.state(Q.o.S, id)!=='solid'), p = l && P.letters[l.slice(2)];
    if(p) return {html:`${pic(p)}<span>${esc(p.line||p.name)}</span>`, weak:p.name}; }
  return none; }
function pegOf(it){ const P = PG(); if(!it.show) return ''; const cs = C().clusters(it.show); if(cs.length!==1) return '';
  const c = cs[0], id = c.b==='ש' ? (c.m.includes('ׂ')?'שׂ':'שׁ') : ('בכפת'.includes(c.b) && c.m.includes('ּ') ? c.b+'ּ' : c.b), p = P.letters[id];
  return p ? (p.pic ? `<img src="art/${esc(p.pic)}.webp" alt="">` : (p.svg||'')) + `<span>${esc(p.line||'')}</span>` : ''; }

/* CLEAR-3: "quiet" shown as a 5-year-old knows it: a finger to the lips, and the sound waves go out (drawn in the card's own colours) */
const SHH = `<svg class="qshh" viewBox="0 0 64 64" aria-hidden="true"><circle cx="28" cy="34" r="22" fill="#ffd9a8" stroke="#b07a4a" stroke-width="2"/>
  <path d="M17 29q4-3 8 0M31 29q4-3 8 0" stroke="#5a3a1c" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M20 44q8 4 16 0" stroke="#a0404f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <g class="f"><rect x="23" y="30" width="10" height="28" rx="5" fill="#f5c08c" stroke="#9a6438" stroke-width="2"/></g>
  <g fill="none" stroke="#8a7450" stroke-width="3" stroke-linecap="round"><path class="w" d="M53 28a8 8 0 0 1 0 12"/><path class="w w2" d="M57 23a14 14 0 0 1 0 22"/><path class="w w3" d="M61 18a20 20 0 0 1 0 32"/></g></svg>`;
/* meet: the new letter, nekudah or rule, with its memory picture and a story; "say it 3 times" */
function meet(s, stage, ad){
  if(s.it.twinOnly){ if(!twins(s, stage, ad)) next(); return; }   // side by side (cmp: lessons): the pair together, its how-to-tell line
  const m = s.it, P = PG(), p = m.kind==='let' ? P.letters[m.t] : m.kind==='nek' ? P.neks[m.t] : null;
  { const C0 = Q.o.S.course = Q.o.S.course || {}; C0.met = C0.met || []; if((m.kind==='let'||m.kind==='nek') && !C0.met.includes(m.t)) C0.met.push(m.t); }   // the Library shelf fills as he meets them
  const pic = p && p.pic ? `<img class="qposter" src="art/${esc(p.pic)}.webp" alt="${esc(p.word||'')}">` : p && p.svg ? `<div class="qsvg">${p.svg}</div>` : '';
  const c = card(stage, `<div class="qmeet">${pic}<div class="qbig glyph${m.kind==='nek' ? ' nekpoint' : ''}">${heb(m.glyph)}</div></div>
    <p class="qname">${esc(m.name)}${m.sound==='quiet' ? ` <i>is</i> <b>quiet</b>${SHH}` : m.sound ? ` <i>says</i> <b>${esc(m.sound)}</b>` : ''}</p>${m.hint ? `<p class="qrule">${esc(m.hint)}</p>` : ''}
    <div class="qorbs" aria-label="Say it 3 times">${[0,1,2].map(n=>`<button class="qorb" data-n="${n}" aria-label="Said it ${n+1}"></button>`).join('')}</div>`, 'meet');
  say(m.line ? m.line + ' Say it 3 times!' : p && p.line ? p.line + ' Say it 3 times!' : m.hint ? m.hint + '. Say it 3 times!' : `This is ${m.name}. Say it 3 times!`, true);
  ad.innerHTML = `<p class="qwhat">${m.rule ? 'Tell him: '+esc(m.rule).replace(/([֐-׿]+)/g, '<bdi dir="rtl">$1</bdi>')+' ' : ''}${m.how ? esc(m.how) : p && p.how ? esc(p.how) : 'Point to it. He says it 3 times. Then tap "He said it 3 times".'}</p>`; ad.hidden = false;
  /* HoS 2026-12-18 (FEEDBACK HOS-1218-6: "3 dots and then click next ... too many"): ONE tap for the grown-up, "He said it 3 times",
     and the card moves on by itself; he may still tap a light each time he says it (the third moves on too), never a Next after it */
  let lit = 0, done = false; const orbs = [...c.querySelectorAll('.qorb')];
  const light = b => { if(b.classList.contains('on')) return; b.classList.add('on'); lit++; snd('coin', lit-1);
    const r=b.getBoundingClientRect(); Q.W.R.burst(r.left+r.width/2, r.top+r.height/2, 18, ['#ffd34d','#fff'], 200, .7); };
  const on = ms => { if(done) return; done = true; const g = Q.W.front.querySelector('.qgo'); if(g){ g.disabled = true; g.classList.add('gone'); setTimeout(()=>g.remove(), 400); }
    say(['Yes!','Now you know it!','It is yours!'][Math.floor(Math.random()*3)]); setTimeout(() => { if(Q && c.isConnected) twins(s, stage, ad) || next(); }, ms); };
  orbs.forEach(b => Q.W.tap(b, () => { if(done) return; light(b); if(lit===3) on(450); }));
  go(Q.W.front, 'He said it 3 times', () => { orbs.forEach((b, k) => setTimeout(() => light(b), k*110)); on(450); }, 300);   // HOS-1218-12: ready at once; the lights fill as it moves on
}
function twins(s, stage, ad){ const m = s.it; if(!m.twins || !m.twins.length || s.twinsShown) return false; s.twinsShown = true;
  const tw = m.twins[0], other = tw[0]===m.t ? tw[1] : tw[0], N = C().NEK, show = x => N[x] ? (x==='shuruk'?(m.base||'')+'וּ':(m.base||'מ')+N[x][0]) : x;
  stage.querySelectorAll('.qcard:not(.out)').forEach(x=>{ x.classList.add('out'); setTimeout(()=>x.remove(), 500); });
  const nm = x => N[x] ? N[x][1] : (C().NAME[x] || '');   // the boy sees two names; the how-to-tell line is for the grown-up (and the General says it)
  card(stage, `<div class="qtwins"><div><div class="qbig">${heb(show(m.t))}</div><p class="qrule">${esc(nm(m.t))}</p></div><div class="qvs">${m.same ? 'and' : 'or'}</div><div><div class="qbig">${heb(show(other))}</div><p class="qrule">${esc(nm(other))}</p></div></div>`, 'meet');
  say((m.same ? 'Two ways, one sound! ' : 'Look-alikes! ') + tw[2], true); ad.innerHTML = `<p class="qwhat">Tell him: ${esc(tw[2])} Point to one, then the other. He says each one.${m.same ? '' : ' Then mix them up.'}</p>`; ad.hidden = false;
  go(Q.W.front, 'He said both', next, 300); return true; }

/* I do: the parts float apart, then slide together into one beat; the grown-up reads the model aloud */
function model(s, stage, ad){
  const it = s.it;
  if(it.ear || !it.parts || (it.parts.length===1 && !/\s/.test(it.parts[0]))){ /* one beat: nothing to join */ card(stage, face(it, false, modeOf(s))); if(!it.ear) say(`Listen: ${it.say}!`, true); ad.innerHTML = `<p class="qwhat">${it.ear ? esc(it.ear) + ' Show him how: ' : 'Read it to him smoothly: '}<b>${esc(it.say)}</b></p>`; ad.hidden=false; go(Q.W.front, 'He said it', next, 900); return; }
  const parts = it.parts, line = bigOf(it)==='line' || parts.some(x=>/\s/.test(x)), heb1 = !line && /[֐-׿]/.test(parts[0]);
  const ps = line || !it.partsSay || it.partsSay.some(x=>/[֐-׿]/.test(x)) ? (line ? String(it.say).split(/\s+/) : (it.partsSay||parts)) : it.partsSay;   // a siddur line: whole, word by word
  const q0 = !line && ps[0]==='(quiet)';   // HOS-1218-11: a quiet letter shows one thing, its sound (no "(quiet) + aw" sum to work out)
  const c = card(stage, `<div class="qslide">${heb1 ? parts.map((p,n)=>`<span class="qpart" style="--n:${n};--of:${parts.length}">${heb(p)}</span>`).join('') : ''}</div>
    <div class="qbig ${bigOf(it)} qwhole">${heb(it.show)}</div><p class="qbeats">${q0 ? `<b>${esc(it.say)}</b>` : ps.map(p=>`<span>${esc(p)}</span>`).join(line ? ' ' : '<i>+</i>') + (line ? '' : ` <i>&rarr;</i> <b>${esc(it.say)}</b>`)}</p>${it.mean?`<p class="qmean">${esc(it.mean)}</p>`:''}`, 'model' + (heb1 ? '' : ' nosplit'));
  const quiet = !line && ps[0]==='(quiet)';   // Alef or Ayin with its nekudah: nothing to join, only the nekudah talks
  say(line ? `Listen: ${it.say}.` : quiet ? `Quiet letter! Just: ${it.say}!` : `Listen: ${ps.join(' … ')} … ${it.say}!`, true);
  setTimeout(() => { if(c.isConnected){ c.classList.add('joined'); snd('choose'); } }, 1500);
  ad.innerHTML = quiet ? `<p class="qwhat">The letter is quiet. Read it to him: <b>${esc(it.say)}</b>. He says it after you.</p>`
    : line ? `<p class="qwhat">Read it to him word by word: <b>${esc(ps.join(' … '))}</b>, then the whole line smoothly. He says it after you.</p>`
    : `<p class="qwhat">Read it to him: <b>${esc(ps.join(' … '))}</b>, then together fast: <b>${esc(it.say)}</b>. He says it after you.</p>`; ad.hidden = false;
  go(Q.W.front, 'He said it', next, 400);   // HOS-1218-12: a quick grown-up need not wait for the parts to slide together
}
/* we do: read it together (not scored) */
function together(s, stage, ad){ const it = s.it; card(stage, face(it, false, modeOf(s)));
  ad.innerHTML = `<p class="qwhat">${it.ear ? esc(it.ear) + ' Do it together.' : modeOf(s) ? 'Say the names, then read it together:' : 'Read it together, out loud:'} <b>${esc(it.say)}</b></p>`; ad.hidden = false; go(Q.W.front, it.ear ? 'We did it' : 'We read it', next, 300); }
/* every few minutes he stands up (kids with gaps and ADHD do not sit still long) */
/* HoS 2026-12-20 ("Do a moment to look first ... in between sets or during a break ... when they're stretching"): in a painted room the
   cards and the banner step aside and he sees the whole room (its teaching pieces stay: teach.js); they come back by themselves */
function look(F, ms){ if(!Q || !Q.W.room || !F) return; F.classList.add('roomlook'); clearTimeout(Q.lookT);
  const done = () => { F.classList.remove('roomlook'); F.removeEventListener('pointerdown', done, true); if(Q) clearTimeout(Q.lookT); };
  F.addEventListener('pointerdown', done, true);   // a tap brings the card back at once (and still does what it taps)
  Q.lookT = setTimeout(done, ms); }
function stretch(s, stage, ad, F){ const moves = [['Stand up tall like a guard!','kk-yanky-salute'],['Jump 3 times!','kk-yanky-jump'],['Touch your toes, then reach the sky!','kk2-yanky-cheer']], m = moves[Math.floor(Math.random()*moves.length)];   // CLEAR-4: Yanky shows the move (one art style)
  const sc = card(stage, `<img class="qyanky" alt="" src="${GK().art(m[1])}"><p class="qname">${esc(m[0])}</p>`, 'stretch'); say('Royal stretch! ' + m[0]); ad.innerHTML = '<p class="qwhat">Stretch with him. Tap his card when he is done.</p>'; ad.hidden = false;   /* the recorded lines str-guard, str-jump, str-toes (VOICE-LINES) */ Q.W.G.pose(3);
  let sd = false; const sgo = () => { if(sd || !Q || !sc.isConnected) return; sd = true; Q.W.G.pose(1); next(); }; setTimeout(sgo, 5000); setTimeout(() => { if(!sd && Q && sc.isConnected) look(F, 2500); }, 2400);   /* while he stretches, the card steps aside: the room */ Q.W.tap(sc, sgo); }   // HOS-1218-12: a tap on the card goes on at once   // nothing to tap: the stretch moves on by itself (HOS-1218-6)

/* HEART: the treasure chest: a real word he can read now, a gift (no Right / Not yet) */
function treasure(w, stage, ad, r){ stage.querySelectorAll('.qcard').forEach(x => { x.classList.add('out'); setTimeout(()=>x.remove(), 500); });
  card(stage, `<p class="qname">A treasure word!</p><div class="qbig ${bigOf(w)}">${heb(w.show)}</div><p class="qmean">${esc(w.mean)}</p>`, 'chest'); snd('jewel', 3); say('A treasure word! You can read it!');
  const R = Q.W.R; R.burst(innerWidth/2, innerHeight*.35, 70, ['#ffd34d','#fff6c8','#ffffff'], 420, 1.4, 80);
  ad.innerHTML = `<p class="qwhat">He reads it to you: <b>${esc(w.say)}</b> (${esc(w.mean)}). It goes into his treasury.</p>`; ad.hidden = false;
  go(Q.W.front, Q.o.run && Q.o.run(r) ? 'Run to the Garden!' : 'Back to the courtyard', () => { const res = Object.assign({score:Q.score, total:Q.total}, r); const oo = Q.o; Q = null; GK().close(); oo.onDone(res); }, 900); }
/* HEART: two slips in a row: a calm moment with a breathing lantern; the grown-up gets the words to say (WORLD-PLAN 4.8) */
function breathe(s, stage, ad){ const B = root.KriahHeart.breathe(Q.o.name);
  card(stage, `<div class="qlantern" aria-hidden="true"><i></i></div><p class="qname">${esc(B.kid)}</p>`, 'breathe'); say(B.guide);
  ad.innerHTML = `<p class="qwhat">${esc(B.adult)}</p>`; ad.hidden = false; go(Q.W.front, 'Next', next, B.ms); }
/* the end: the check decides (80%); a new jewel; the castle opens at the end of a land */
function end(s, stage, ad){
  const o = Q.o, r = typeof Q.i==='string' && !Q.i.startsWith('rep:') ? {pass:true, next:-1, landDone:false, land:Q.L.land} : C().finish(o.S, Q.i, Q.score, Q.total, o.day, {whisper: !!(Q.L.names && Q.whisper)}); o.save(true); setPhase('end');
  { Q.k = Q.steps.length; dash(true); const g = Q.W.front.querySelector('.qdgoal'); if(g) setTimeout(() => g.classList.add('got'), 450); }   // THE DASH: he reaches the crown
  const nextL = C().SEQ[r.next];
  Q.W.G.pose(r.pass ? 3 : 4);
  const stars = Q.total ? (Q.score===Q.total ? 3 : Q.score/Q.total>=.8 ? 2 : 1) : 3;
  const jw = root.KriahSystem && !String(Q.i).startsWith('ear:') ? root.KriahSystem.jewelsOn(o.S, o.day).length : 0;
  card(stage, `<div class="qstars">${[0,1,2].map(n=>`<i class="${n<stars?'on':''}" style="--n:${n}">&#9733;</i>`).join('')}</div>
    <p class="qname">${r.pass ? (r.landDone ? esc(r.land.name) + ' is yours!' : 'You have it!') : 'Strong work today!'}</p>
    <p class="qmean">${Q.total ? `${Q.score} of ${Q.total} on the first try` : ''}</p>${(() => { const n = Q.W.front.querySelectorAll('.qdrock.won').length; return n ? `<p class="qmean qrocks">&#9733; ${n === 1 ? 'You got past a hard one!' : `You got past ${n} hard ones!`}</p>` : ''; })()}
    ${jw ? `<p class="qnext qgot">${jw} new crown ${jw===1?'jewel':'jewels'}!</p>` : ''}
    ${r.pass && nextL ? `<p class="qthen">${o.opens ? 'Now the Garden is open! ' : ''}Next time: <b>${esc(nextL.t)}</b></p>` : !r.pass ? `<p class="qthen">${o.opens ? 'Now the Garden is open! ' : ''}Tomorrow we practice this again, and it will get easy.</p>` : o.opens ? '<p class="qthen">Now the Garden is open!</p>' : ''}`, 'end');   // CLEAR-4: what comes next stands in its own band at the foot of the card
  { const nl = glow(r.pass && r.landDone), ec = [...stage.querySelectorAll('.qcard.end')].pop(); if(nl && ec && (innerWidth < innerHeight || behind(ec))){ ec.classList.add('peek'); Q.W.after(Math.min(6200, 2200 + (nl-1)*(r.pass && r.landDone ? 350 : 900)), () => ec.classList.remove('peek')); }   /* a phone, or a new light behind the card: it steps aside while they light */ if(nl && ec){ const th = ec.querySelector('.qthen'), lt = `<p class="qnext qgot">${r.pass && r.landDone ? 'Every light in your room is on!' : nl===1 ? 'A new light in your room!' : nl+' new lights in your room!'}</p>`; if(th) th.insertAdjacentHTML('beforebegin', lt); else ec.insertAdjacentHTML('beforeend', lt); } }   // THE ROOM: what he made SOLID lights up
  snd(r.pass ? 'open' : 'jewel', 3);
  const R = Q.W.R; for(let k=0;k<(r.pass?5:2);k++) setTimeout(() => R.burst(innerWidth*(.2+.6*Math.random()), innerHeight*(.25+.3*Math.random()), 60, ['#ffd34d','#fff6c8','#ffffff','#9ad7ff'], 420, 1.4, 80), k*350);
  say(r.pass ? (r.landDone ? 'The castle is yours!' : `Well done, ${o.name}!` + (jw > 1 ? ' New jewels for your crown!' : jw ? ' A new jewel for your crown.' : '')) : 'I am proud of you. Tomorrow it gets easier!');
  if(r.pass && r.landDone && !Q.W.room){ const pic = r.land.pic + '-open'; const v = document.createElement('div'); v.className = 'qcastle'; v.innerHTML = `<i style="background-image:url('${GK().art(pic)}')"></i>`; (Q.W.sc || Q.W.host).appendChild(v); requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add('in'))); }
  const HT = root.KriahHeart, hm = HT && !o.ear && r.pass ? HT.home(Q.L) : null, pr = HT && !o.ear ? HT.praise(o.S, o.day, Q.L, {score:Q.score, total:Q.total, pass:r.pass}) : '';   // HEART: one exact thing to praise; a real line to share at home
  ad.innerHTML = pr ? `<p class="qwhat qpraise">${esc(pr)}</p>${hm ? `<p class="qwhat qhome">${esc(hm.line)} ${heb(hm.show)}</p>` : ''}` : ''; ad.hidden = !pr;
  const chest = HT && !o.ear && r.pass && typeof Q.i==='number' ? HT.pass(o.S, o.day, r.landDone) : null; if(chest) o.save(true);   // HEART: every 5th lesson passed, a treasure chest
  if(Q.W.room) Q.W.after(2600 + 900*Math.min(12, Q.lights.filter(l=>l.on).length), () => { if(Q) lamps(Q.W.front); });   // after the lights flare: tap one to hear it
  if(chest) return go(Q.W.front, 'Open the chest!', () => treasure(chest, stage, ad, r), 900);
  go(Q.W.front, Q.o.run && Q.o.run(r) ? 'Run to the Garden!' : 'Back to the courtyard', () => { const res = Object.assign({score:Q.score, total:Q.total}, r); const oo = Q.o; if(Q.unseat) Q.unseat(); if(Q.lampT) clearInterval(Q.lampT); Q = null; GK().close(); oo.onDone(res); }, 900);
}

root.KriahQuest = {play, stop:()=>stop()};
})(typeof self !== 'undefined' ? self : this);
