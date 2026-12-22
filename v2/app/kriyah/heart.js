/* Kriyah Kingdom: HEART, what brings him back (docs/kriah/WORLD-PLAN.md section 4; HoS 2026-12-17: "Everything has to pull the
   child in ... even though he might have limitations ... their feelings of worth and value. They want to keep on coming back").
   Healthy pull only: joy, mastery, belonging, worth. Never fear of losing something, never shame, never comparison with other boys.
   Built on THE ONE SYSTEM's record (system.js S.sys.r): this file keeps no second record of his reading. It keeps only
   S.heart = {days:[day...] (the days he came), snap:{day:n} (how many letters and nekudos he read right by that day), calm:bool}.
   Every line here is made from his own records, so it is always true. Lines a boy sees are short; explanations go to the grown-up.
   Shared by the site and the tests (Node), like system.js. Nothing here is random: the same boy on the same day gets the same lines. */
(function(root){
"use strict";
const CO = () => root.KriahCourse || (typeof require==='function' ? require('./course.js') : null);
const SY = () => root.KriahSystem || (typeof require==='function' ? require('./system.js') : null);
const H = S => { const h = S.heart = S.heart || {}; h.days = h.days || []; h.snap = h.snap || {}; return h; };
const dateOf = day => new Date(day*864e5);   // app.js today(): whole UTC days since 1970
const sameMonth = (a, b) => { const x = dateOf(a), y = dateOf(b); return x.getUTCFullYear()===y.getUTCFullYear() && x.getUTCMonth()===y.getUTCMonth(); };
const hash = s => { let h = 2166136261; for(const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h; };

/* letters and nekudos he reads (right once or solid): the number a boy and a grown-up both understand */
function reads(S, k){ const Y = SY(), r = (S.sys && S.sys.r) || {}, re = k ? new RegExp('^'+k+':') : /^[LN]:/; return Object.keys(r).filter(id => re.test(id) && ['solid','once'].includes(Y.state(S, id))).length; }

/* a visit (the first lesson screen of the day): note the day once; keep 400 days and 60 snapshots */
function visit(S, day){ const h = H(S), last = h.days.filter(d => d < day).slice(-1)[0];
  if(!h.days.includes(day)){ h.days.push(day); if(h.days.length > 400) h.days.splice(0, h.days.length-400); }
  h.snap[day] = [reads(S, 'L'), reads(S, 'N')]; const ks = Object.keys(h.snap).map(Number).sort((a,b)=>a-b); ks.slice(0, Math.max(0, ks.length-60)).forEach(k => delete h.snap[k]);
  return {first: last==null, gap: last==null ? 0 : day-last, month: month(S, day)}; }
/* days he came this month (never "days in a row": a count that cannot break) */
const month = (S, day) => H(S).days.filter(d => d <= day && sameMonth(d, day)).length;

/* growth, against himself only: letters (then nekudos) he reads now, and a week ago (the newest snapshot 7 or more days old) */
function growth(S, day){ const h = H(S), old = Object.keys(h.snap).map(Number).filter(d => d <= day-7).sort((a,b)=>b-a)[0], was = old==null ? null : [].concat(h.snap[old]);
  const L = reads(S, 'L'), N = reads(S, 'N'), k = was && L > was[0] ? 0 : was && N > (was[1]||0) ? 1 : -1;
  return k<0 ? {now: L+N, before: was ? was[0]+(was[1]||0) : null, up: false} : {what: k ? 'nekudos' : 'letters', now: k ? N : L, before: was[k]||0, up: true}; }

/* 1. Win in the first minute: up to 3 items he has SOLID (else read right last time), read before anything new.
   Fixed lists only (system.js itemFor); never an item already in today's warm-up; letters and nekudos first, the oldest first. */
function wins(S, day, at, skip){ const C = CO(), Y = SY(), r = (S.sys && S.sys.r) || {}, taken = new Set((skip||[]).map(it => C.nfc(it.show)));
  if(!at || !C || !Y) return [];
  const taught = Object.keys(r).filter(id => { const t = C.teachOf(id); return t>=0 && t<at && !/^PS:/.test(id); });
  const lastRight = id => { const h = r[id]; return h && h.length && h[h.length-1][1] && !h[h.length-1][2]; };
  const rank = id => Y.state(S, id)==='solid' ? 0 : Y.state(S, id)==='once' && lastRight(id) ? 1 : 9;
  const core = id => /^[LN]:/.test(id) ? 0 : 1;
  const pool = taught.filter(id => rank(id) < 9).sort((a,b) => rank(a)-rank(b) || core(a)-core(b) || (hash(a+'|'+day)-hash(b+'|'+day)));   // the same day: the same three
  const out = [];
  for(const id of pool){ if(out.length >= 3) break; const it = Y.itemFor(id, at, day, 'win'); if(!it || taken.has(C.nfc(it.show))) continue;
    if([...C.skillsOf(it.show, it.kind, it.answer)].some(x => !['solid','once'].includes(Y.state(S, x)))) continue;   // every part of it he has read right
    taken.add(C.nfc(it.show)); out.push(Object.assign({}, it, {win:true, why:id})); }
  return out; }

/* 4 and 7. The guide's first line of the day, from his own record: welcome back, yesterday's tricky one, his growth.
   Short (a boy reads it), warm, and true. null: the land's own line. */
function greet(S, day, name){ const C = CO(), Y = SY(), h = H(S), past = h.days.filter(d => d < day), last = past[past.length-1];
  if(last==null || h.days.includes(day)) return null;   // the first visit ever, or back from today's lesson: the land's own line
  const nm = name ? ', ' + name : '';
  if(day - last >= 3) return `Welcome back${nm}! Your lights stayed on.`;
  const r = (S.sys && S.sys.r) || {};
  const tricky = Object.keys(r).filter(id => /^(L|N|B|TW):/.test(id) && r[id].some(x => x[0]===last && !x[1] && x[3]!=='p') && Y.state(S, id)!=='solid')
    .sort((a,b) => C.teachOf(b)-C.teachOf(a))[0];
  const rp = Y.repairDue && Y.repairDue(S);   // WEEK (Yosef day 2): a repair today names the one it fixes, never another slip of yesterday's
  if(rp) return `${C.skillName(rp.id)} was tricky. Today you'll get it!`;
  if(tricky) return `${C.skillName(tricky)} was tricky. Today you'll get it!`;
  const g = growth(S, day); if(g.up) return `Last week: ${g.before} ${g.what}. Today: ${g.now}!`;
  return `Welcome back${nm}!`; }

/* 9. One exact thing for the grown-up to praise (specific praise from the person beside him is worth more than any jewel).
   L: today's lesson; res: {score, total, pass}. */
function praise(S, day, L, res){ const C = CO(), Y = SY(), now = (S.sys && S.sys.now && S.sys.now.right) || {};
  const s0 = L && C.SEQ.find(x => String(x.id)===String(L.id)), nw = ((s0 && s0.teaches) || []).filter(id => now[id] && /^[LNR]/.test(id)).map(id => C.skillName(id));
  const jw = (S.sys && S.sys.jewels || []).filter(j => j.day===day && !j.old).map(j => C.skillName(j.id));
  if(jw.length) return `Tell him: "You know ${jw[0]} for good now! Right 3 times, on 2 days!"`;
  if(nw.length) return `Tell him: "You read ${nw[0]} on your own today!"`;
  if(res && res.total && res.score===res.total) return `Tell him: "All ${res.total} right the first time!"`;
  const g = growth(S, day); if(g.up) return `Tell him: "A week ago you read ${g.before} ${g.what}. Now ${g.now}!"`;
  if(res && res.total) return `Tell him: "${res.score} right the first time. You kept trying!"`;
  return 'Tell him one thing he did well today.'; }

/* 10. Reading that matters: a day he read a real siddur line or pasuk, the grown-up gets one line to share at home */
function home(L){ if(!L) return null;   // a siddur or chumash lesson, or the land check made of real lines (REVIEW H2)
  const it = [].concat(L.check||[], L.youdo||[], L.ido||[]).find(x => x && x.kind==='line'); if(!it) return null;
  return {show: it.show, line: `Today he read a real ${/^ch:|chumash/.test(String(L.id)) ? 'pasuk from the chumash' : 'line from the siddur'}. Ask him to read it to the family tonight.`}; }

/* 8. Calm: "slow and big" (bigger letters, fewer items, no rush), one tap for the grown-up */
const calm = S => !!H(S).calm;
function setCalm(S, on){ H(S).calm = !!on; apply(S); }
function apply(S){ if(typeof document!=='undefined' && document.body) document.body.classList.toggle('kkcalm', calm(S)); }

/* 8. A hard moment (two slips in a row in a lesson): breathe with the lantern. Never "wrong", never a hurry. */
function breathe(name){ return {kid:'Breathe in. Breathe out.', guide:'Let\'s rest a moment. Breathe with the lantern.', ms:7000,
  adult:`A hard moment is normal. Breathe slowly with ${name||'him'}, 3 times, watching the lantern. Then say: "Slow is fine. You are learning this."`}; }

/* 11. A new rank: the guide's line, never the same twice in a row (S.heart.cer remembers the last one) */
const CER = [(n,r)=>`${n} is now ${r}!`, (n,r)=>`Make way! ${n} is ${r}!`, (n,r)=>`The kingdom cheers: ${n} is ${r}!`];
function rankLine(S, name, rank){ const h = H(S), a = /^[AEIOU]/.test(rank) ? 'an ' : 'a ', k = ((h.cer==null ? -1 : h.cer) + 1) % CER.length; h.cer = k;
  return CER[k](name || 'You', a + rank).replace(/\bYou is\b/, 'You are'); }   // every line, not only the first (REVIEW 2026-12-17)

/* 11. A land won (a castle) that brings no new rank still has its moment in the courtyard: "You won the Letter Fortress!", once.
   Only when the lesson just before his place is a land's gate he passed today (never one placement gave him). */
function castle(S, day, at){ const C = CO(), h = H(S), Cs = S.course || {}, g = C && C.SEQ[at-1], pl = (S.sys||{}).placed;
  if(!g || !g.check || (Cs.done||{})[g.id] !== day || (pl && at-1 < pl.start) || (h.castles||[]).includes(g.id)) return null;
  h.castles = (h.castles||[]).concat([g.id]); return `You won ${C.LANDS[g.u].name.replace(/^The /, 'the ')}!`; }

/* 6. An earned surprise: every 5th lesson he passes (not a land's last lesson: the castle opens then), a treasure chest.
   Inside: a real word he can read now (course.js WORDS: checked real words with their meaning), made only of what he has read
   right; one he has not found before. It is a gift to read, not a test. Never random: the same record gives the same word.
   pass(S, day, landDone) is called once when a lesson is passed; it returns the chest's word or null. */
function pass(S, day, landDone){ const C = CO(), Y = SY(), h = H(S); h.passed = (h.passed||0) + 1; h.found = h.found || [];
  if(landDone || h.passed % 5) return null;
  const done = new Set(h.found.map(f => C.nfc(f.show))), good = id => ['solid','once'].includes(Y.state(S, id));
  const w = C.WORDS.filter(x => x.real && x.mean && !done.has(C.nfc(x.show)) && [...C.skillsOf(x.show)].every(good))
    .sort((a,b) => [...C.skillsOf(b.show)].length - [...C.skillsOf(a.show)].length)[0];   // the biggest word he can read
  if(!w) return null; h.found.push({show: w.show, day}); if(h.found.length > 200) h.found.shift();
  return {show: w.show, say: w.say, mean: w.mean}; }

/* 5. His own shield: he chooses it (choosing makes it his). art/pics/kk-shields.webp: 12 shields, 6 across, 2 down.
   The moon (row 2, 5th) is left out until its creator says yes: a crescent with stars can read as another religion's sign (art rule g). */
const SHIELDS = [['lion',0,0],['eagle',1,0],['deer',2,0],['horse',3,0],['star',4,0],['crown',5,0],['tree',0,1],['mountain',1,1],['ship',2,1],['sun',3,1],['key',5,1]];
const shield = S => { const k = H(S).shield; return SHIELDS.find(x => x[0]===k) || null; };
function setShield(S, name){ if(SHIELDS.some(x => x[0]===name)) H(S).shield = name; }
const shieldArt = (x, cls, h) => { h = h || 96; const k = h/240, w = Math.round(h*.7), cx = 100 + (x ? x[1] : 0)*179.5, cy = x && x[2] ? 432 : 174;   // each shield: about 168 x 240 in the 1100 x 619 sheet
  return `<i class="kkshield ${cls||''}" role="img" aria-label="${x ? 'the '+x[0]+' shield' : 'a shield'}" style="width:${w}px;height:${h}px;background-size:${(1100*k).toFixed(1)}px ${(619*k).toFixed(1)}px;background-position:${(w/2-cx*k).toFixed(1)}px ${(h/2-cy*k).toFixed(1)}px"></i>`; };
/* the chooser: all the shields, one tap picks (o.art(name) gives the picture's address) */
function chooser(S, o){ const d = document.createElement('div'); d.className = 'stageover kkshields'; const now = shield(S);
  d.innerHTML = `<div class="tracecard"><h3>Choose your shield</h3><div class="shieldgrid">${SHIELDS.map(x => `<button class="shieldbtn ${now && now[0]===x[0] ? 'on' : ''}" data-sh="${x[0]}">${shieldArt(x, '', 84)}</button>`).join('')}</div>
    <div class="row" style="justify-content:center"><button id="shx">Close</button></div></div>`;
  document.body.appendChild(d); d.querySelectorAll('.kkshield').forEach(e => e.style.backgroundImage = `url('${o.art}')`);
  d.querySelector('#shx').onclick = () => d.remove();
  d.querySelectorAll('[data-sh]').forEach(b => b.onclick = () => { setShield(S, b.dataset.sh); d.remove(); if(o.picked) o.picked(b.dataset.sh); });
  return d; }

/* 5. His own shelf (WORLD-PLAN 4.5: "he chooses where things go"): in his Treasury he taps words he earned (his chest words and the
   real words he read right twice) to put up to 5 on his shelf, in the order he chose; a tap on the shelf takes one down. Only words
   from course.js WORDS (checked lists), never a word he has not earned (the caller passes what he has). */
const SHELF = 5;
const shelf = (S, have) => { const C = CO(), h = H(S), ok = have ? new Set(have.map(w => C.nfc(w))) : null;
  return (h.shelf || []).filter(w => !ok || ok.has(C.nfc(w))); };
function toShelf(S, show, have){ const C = CO(), h = H(S), w = C.nfc(show); h.shelf = shelf(S, have).map(x => C.nfc(x));
  if(!C.WORDS.some(x => C.nfc(x.show)===w) || (have && !have.some(x => C.nfc(x)===w))) return h.shelf;   // only a real, earned word
  const i = h.shelf.indexOf(w); if(i>=0) h.shelf.splice(i, 1); else if(h.shelf.length < SHELF) h.shelf.push(w);
  return h.shelf; }

/* 6. The secret place in a land's room (order kriah-site/orders/KRIAH-HEART-1.md): open once every lesson of land u is passed.
   The first time he walks in after that, the guide points it out. For ROOMS-STAGE (room.js): show kk-room-<name>-secret then. */
function secret(S, u){ const C = CO(), done = (S.course && S.course.done) || {}, ls = C.SEQ.filter(x => x.u===u);
  if(!ls.length || done[ls[ls.length-1].id]==null) return null;
  const h = H(S); h.secrets = h.secrets || []; const first = !h.secrets.includes(u); if(first) h.secrets.push(u);
  return {open: true, first, line: first ? 'Look! A secret door, just for you!' : null}; }

const API = {castle, secret, SHELF, shelf, toShelf, SHIELDS, shield, setShield, shieldArt, chooser, pass, breathe, rankLine, visit, month, growth, reads, wins, greet, praise, home, calm, setCalm, apply};
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.KriahHeart = API;
})(typeof self !== 'undefined' ? self : this);
