/* Kriyah Kingdom: THE ONE SYSTEM (docs/kriah/PROMPT.md, section B; HoS 2026-12-17: "a real system that works and really
   takes kids from the beginning and the end and fills all gaps. No randomness junk.")
   course.js owns the map of skills (skillsOf, teachOf, SEQ[i].teaches) and the lessons. This file owns:
   - one record per skill per boy (S.sys.r), and the two words that decide what he does next: SOLID and SLIPPING;
   - the daily order: a warm-up of his slipping skills, then skills read right once but not yet solid (oldest first), then his lesson;
   - the gates (a lesson, a land) and the repair lesson (a skill that slips 3 times in a row);
   - placement that walks the course (letters, nekudos, rules): a miss is asked again with another item; 2 misses make a hole.
   Nothing here is random: the same boy on the same day gets the same items. Shared by the site and the tests (Node). */
(function(root){
"use strict";
const CO = () => root.KriahCourse || (typeof require==='function' ? require('./course.js') : null);

/* ---------- the numbers, in one place (tune here only) ---------- */
const TUNE = {
  solidRun: 3,     // SOLID: right the last 3 times ...
  solidDays: 2,    //        ... on at least 2 different days, with no hint
  slipLast: 4,     // SLIPPING: of his last 4 tries ...
  slipMiss: 2,     //           ... 2 were wrong
  keep: 10,        // tries kept per skill
  warmMax: 8,      // items in a warm-up, at most
  lessonPass: .9,  // a lesson's check: 90% right on the first try
  repairRun: 3,    // a skill wrong 3 times in a row sends him to its repair lesson
  placeStop: 3,    // placement stops a section after 3 misses not cleared by a right re-ask (a hole counts 2)
  ruleItems: 4,    // placement reads at least 4 items for each rule
  blameDays: 7,    // a slip with no look-alike tapped: the skill shared by his slips of the last 7 days ...
  blameKeep: 12,   //   ... (at most 12 of them) takes the blame
  repairTries: 2,  // a repair lesson failed twice: stop, tell the grown-up (a sign worth checking) ...
  repairRest: 7,   //   ... and no repair of that skill for 7 days
  retryMax: 3,     // a word he slipped on (no look-alike tapped) comes back in the next warm-up, at most 3 of them ...
  retryDays: 3,    //   ... for up to 3 days
  solidBack: 7,    // a SOLID skill not read for 7 days comes back in the warm-up (when there is room), so a skill he forgets is still found
  solidMax: 2      //   ... at most 2 of them a day
};

/* ---------- the record: S.sys.r[skill] = [[day, ok, hint, src], ...] ----------
   src: 'l' lesson, 'w' warm-up, 'r' repair, 'c' checkup (read in placement), 'p' placed (counted right once, not read), 'k' pointed to it right (a "point to" card) */
const sys = S => { const Y = S.sys = S.sys || {}; Y.r = Y.r || {}; Y.reps = Y.reps || []; return Y; };
const hist = (S, id) => sys(S).r[id] || [];
function state(S, id){ const h = hist(S, id); if(!h.length) return 'new';
  const read = [].concat(...h.filter(x=>x[3]!=='p' && x[3]!=='k').map(x=>Array(Math.min(50, x[4]||1)).fill(x))), last = read.slice(-TUNE.slipLast);   // x[4]: right reads counted together; 'k' (pointed to it right) is not reading it: it never makes a skill SOLID (REVIEW of WEEK c2fcf96)
  if(last.filter(x=>!x[1]).length >= TUNE.slipMiss) return 'slipping';
  let k = read.length; while(k>0 && read[k-1][1] && !read[k-1][2]) k--; const run = read.slice(k);   // his run of right reads since the last slip or hint (WEEK W2: not just the last 3, which one lesson fills in a day)
  if(run.length>=TUNE.solidRun && new Set(run.map(x=>x[0])).size >= TUNE.solidDays) return 'solid';
  return h.some(x=>x[1]) ? 'once' : 'missed'; }
const WORDS = {solid:'solid', once:'right once', slipping:'slipping', missed:'not yet', new:'not met yet'};
function push(S, id, day, ok, hint, src){ const Y = sys(S), r = Y.r, h = r[id] = r[id] || [], was = state(S, id);
  const kind = x => x==='p' ? 'p' : x==='k' ? 'k' : 'r', mine = kind(src||'l');   // reading, pointing ('k') and practice ('p') are never counted together (SPINE 2026-12-18: 3 right points then a read folded the read into a point, so state() never saw it)
  let runToday = 0; for(let j=h.length-1; j>=0 && h[j][0]===day && h[j][1] && !h[j][2] && kind(h[j][3])===mine; j--) runToday++;
  if(ok && !hint && mine!=='p' && runToday >= TUNE.solidRun){ h[h.length-1][4] = (h[h.length-1][4]||1) + 1; return; }   // WEEK W2: a day's 4th right read in a row is counted on the day's last entry (x[4]), so it never pushes his other days out of the 10 kept (a slip is always its own entry)
  h.push([day, ok?1:0, hint?1:0, src||'l']); if(h.length>TUNE.keep) h.splice(0, h.length-TUNE.keep);
  if(was!=='solid' && /^[LN]:/.test(id) && state(S, id)==='solid' && !(Y.jewels||[]).some(j=>j.id===id)){ const old = Y.placed && CO().teachOf(id) < Y.placed.start && !h.some(x=>!x[1] && x[3]!=='p' && x[3]!=='c') ? 1 : 0;   /* REVIEW of fed6cd2: a skill he slipped on and won back (a repair) is earned: its jewel is celebrated */ Y.jewels = (Y.jewels||[]).concat([old ? {id, day, old} : {id, day}]); } }   // a letter or nekudah turned SOLID: a crown jewel (blueprint); one the checkup found he already knew (taught before where he was placed) goes in his treasury quietly (WEEK W7: '27 new crown jewels!' on day 2)
const missRun = (S, id) => { let n=0; const h=hist(S,id).filter(x=>x[3]!=='p'); for(let k=h.length-1;k>=0 && !h[k][1];k--) n++; return n; };

/* a code the grown-up tapped (TWIN:בּ|כּ, NTWIN:kometz|pasach) names the skills he mixed up */
function codeSkills(code){ const m = /^(N?TWIN):(.+)\|(.+)$/.exec(code||''); if(!m) return []; const C = CO();
  return [m[2], m[3]].map(t => m[1]==='NTWIN' ? 'N:'+t : C.sid(t)).filter(Boolean); }

/* one item read: a right answer counts for every skill in it; a slip counts against the skills the grown-up named
   (a look-alike code), else against the newest skills in it that are not solid (the lesson that taught them came last),
   else against the newest ones. A skill that was really the trouble keeps collecting the misses (the look-alike codes name it).
   o: {day, hint (read right only after "fix it"), code, src, kind} */
function recordItem(S, show, ok, o){ o = o || {}; const C = CO(), day = o.day||0, ids = [...C.skillsOf(show, o.kind, o.answer)]; if(!ids.length) return [];
  let hit = ids; const Y = sys(S);
  { const now = o.now || Date.now(), g = now - (Y.tl||0); Y.t = Y.t || {};   // reading time (the grown-up's skill map): the gap since his last read, if under 90 s, counts; a longer gap is a break
    if(g > 0 && g < 90000) Y.t[day] = (Y.t[day]||0) + Math.round(g/1000); Y.tl = now; Object.keys(Y.t).map(Number).sort((a,b)=>a-b).slice(0, -14).forEach(d => delete Y.t[d]); }
  if(!ok){ const named = codeSkills(o.code).filter(id=>ids.includes(id));
    hit = named.length ? named : [blame(S, ids, day)]; if(named.length){ (Y.mix = Y.mix || {})[o.code] = (Y.mix[o.code]||0) + 1; }   // his mix-ups, for Catch the letter
    if(!named.length){ Y.miss = (Y.miss||[]).concat([{d:day, ids}]).filter(m=>day-m.d <= TUNE.blameDays).slice(-TUNE.blameKeep);
      if(o.src!=='c' && !(Y.retry||[]).some(x=>x.show===show)) Y.retry = (Y.retry||[]).concat([{show, say:o.say, kind:o.kind, answer:o.answer, ask:o.ask, mean:o.mean, d:day}]).slice(-TUNE.retryMax); } }   // the same word comes back tomorrow: a second slip shows what the trouble is
  if(ok && Y.retry && !o.hint) Y.retry = Y.retry.filter(x=>x.show!==show || x.d===day);
  hit.forEach(id => push(S, id, day, ok, o.hint, ok && o.kind==='pick' && !id.startsWith('TW:') ? 'k' : o.src));   /* telling two look-alikes apart (TW:) IS pointing: it counts */   // 'k': he pointed to it right ("Which one is Veis?"): he knows it by sight, which is not reading it (WEEK W6)
  if(Y.now && ok && !o.hint) ids.forEach(id => { Y.now.right[id] = 1; });
  if(!ok && o.src!=='c') hit.forEach(id => repairCheck(S, id, day));
  return hit; }
/* a slip with no look-alike tapped (PROOF finding F1): the skill his recent slips share takes the blame (3 slips that all have
   Tzeirei -> Tzeirei), less each time he read it right since those slips began. Ties: a letter, nekudah, rule or line before a beat; then one not solid; then the newest. */
function blame(S, ids, day){ const C = CO(), Y = sys(S), recent = (Y.miss||[]).filter(m=>day-m.d <= TUNE.blameDays);
  const d0 = recent.length ? Math.min(...recent.map(m=>m.d)) : day, cleared = id => hist(S,id).filter(x=>x[1] && !x[2] && x[3]!=='p' && x[3]!=='k' && x[0]>=d0).reduce((n,x)=>n+(x[4]||1),0);   // read right since his slips began: not the trouble
  const score = id => recent.filter(m=>m.ids.includes(id)).length - cleared(id), setBeat = id => { const q = C.SEQ[C.teachOf(id)]; return !!(q && q.set); }, core = id => id.startsWith('TW:') || id.startsWith('B:') && !setBeat(id) ? 0 : 1,   /* a missed look-alike card blames the letter, not the pair; a beat a set taught (Part B) is a skill of its own */ soft = id => state(S,id)==='solid' ? 0 : 1;
  return ids.slice().sort((a,b) => score(b)-score(a) || core(b)-core(a) || soft(b)-soft(a) || C.teachOf(b)-C.teachOf(a))[0]; }

/* ---------- the repair lesson (PROMPT B5) ----------
   A beat is never repaired alone (PROOF F3: a soft בַ cannot stand alone): its newer part (the letter or the nekudah) is.
   A repair that fails twice stops (PROOF F2): the grown-up sees it as a sign worth checking, and it is not repaired again for a week. */
function coreOf(id){ if(!id.startsWith('B:')) return id; const C = CO(), own = C.SEQ[C.teachOf(id)]; if(own && own.set && poolFor(id, own.i+1).length >= 2) return id;   // a beat a set teaches (Part B): its own set is its repair
  const parts = [...C.skillsOf(id.slice(2))].filter(x=>!x.startsWith('B:') && !x.startsWith('RU:'));
  return parts.sort((a,b)=>C.teachOf(b)-C.teachOf(a))[0] || id; }
function repairCheck(S, id0, day){ const Y = sys(S), C = CO(); if(missRun(S, id0) < TUNE.repairRun) return;
  const id = coreOf(id0), t = C.teachOf(id); if(t<0) return;
  const at = C.at(S); if(t >= at) return;   // a skill of today's lesson: the lesson itself is its repair
  if((Y.cool||{})[id] > day) return; if(!poolFor(id, t+1).length) return;   // resting after 2 failed repairs; or nothing to read
  if(!Y.repair) Y.repair = {id, lesson:t, back:at, day, fails:0}; }
const repairDue = S => sys(S).repair || null;
function repairDone(S, day, pass){ const Y = sys(S), r = Y.repair; if(!r) return; Y.reps.push({id:r.id, day, pass:!!pass}); if(Y.reps.length>30) Y.reps.shift();
  if(pass){ Y.repair = null; return; }
  r.fails = (r.fails||0) + 1;
  { const C = CO(), today = (Y.miss||[]).filter(m => m.d===day), common = today.length ? today[0].ids.filter(id => id!==r.id && /^[LN]:/.test(id) && C.teachOf(id) < C.teachOf(r.id) && today.every(m => m.ids.includes(id))) : [];
    if(r.fails===1 && common.length){ const nid = common.sort((a,b) => C.teachOf(b)-C.teachOf(a))[0]; if(poolFor(nid, C.teachOf(nid)+1).length){ Y.repair = {id:nid, lesson:C.teachOf(nid), back:r.back, day, fails:0}; return; } } }   // every slip of a failed repair shares an older letter or nekudah (וֹ needs the Cholam dot): that one is repaired next
  if(r.fails >= TUNE.repairTries){ Y.signs = (Y.signs||[]).concat([{id:r.id, day}]).slice(-10); (Y.cool = Y.cool || {})[r.id] = day + TUNE.repairRest; Y.repair = null; } }

/* ---------- items for one skill: fixed, checked lists only (never the random maker) ----------
   Sources, in order: ITEMS' lists for each lesson (course-items.js, window.KriahItems), the course's checked real words,
   the siddur lines, then the plain beat or the letter's name. Only items whose every skill was taught before lesson `at`. */
const LISTS = () => root.KriahItems || (typeof require==='function' ? (()=>{ try{ return require('./course-items.js'); }catch(e){ return null; } })() : null);
const POOL = {};   // the lists are fixed, so a skill's pool at a lesson never changes: work it out once (PROOF: warm-ups were 30 ms each)
function poolFor(id, at){ const key = id+'|'+at; return POOL[key] || (POOL[key] = poolOf(id, at)); }
function poolOf(id, at){ const C = CO(), out = [], seen = new Set(), ok = it => [...C.skillsOf(it.show, it.kind, it.answer)].every(x=>{ const t=C.teachOf(x); return t>=0 && t<at; });
  const add = it => { if(!it || !it.show || seen.has(C.nfc(it.show))) return; if(!C.skillsOf(it.show, it.kind, it.answer).has(id) || !ok(it)) return; seen.add(C.nfc(it.show)); out.push(it); };
  const I = LISTS(), LL = I && (I.ITEMS || I.LESSONS); if(LL) C.SEQ.slice(0, at).forEach(s => { const L = LL[s.id]; if(L) ['youdo','check','check2'].forEach(k => (L[k]||[]).forEach(add)); });
  if(I && I.BANK && I.BANK[id]) I.BANK[id].forEach(add);   // the checked bank (course-items.js) for skills with few items in the lessons
  C.WORDS.forEach(add); C.PHRASES.forEach(add); C.MORE.forEach(add);
  const k = id.slice(0, id.indexOf(':')), x = id.slice(id.indexOf(':')+1);
  // a beat alone is read like the start of a word, so it follows the printed page: גּ דּ with their dot; a soft ב כ פ ת never starts one (only inside a word)
  const c0 = C.clusters(x)[0]; if(k==='B' && !('בכפת'.includes(c0.b) && !c0.m.includes('\u05BC'))){ const b = /^[גד]/.test(x) && !c0.m.includes('\u05BC') ? x[0]+'\u05BC'+x.slice(1) : x; if(!(I && I.NOT_ALONE || []).includes(C.nfc(b))) add({show:C.nfc(b), say:C.sayOf(b), kind:'beat'}); }   // ITEMS: never a beat on the NOT_ALONE list by itself
  if(k==='L'){ add({show:x, say:C.NAME[x], kind:'name'}); }
  if(k==='N'){ ['מ','שׁ','ל','בּ','א'].forEach(c => { const b = x==='shuruk' ? c+'וּ' : x==='cholamvav' ? c+'וֹ' : C.NEK[x] ? c+C.NEK[x][0] : null; if(b) add({show:b, say:C.sayOf(b), kind:'beat'}); }); }
  return out; }
const hash = s => { let h = 2166136261; for(const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h; };
const itemFor = (id, at, day, salt) => { const p = poolFor(id, at); return p.length ? p[hash(id+'|'+day+'|'+(salt||''))%p.length] : null; };

/* ---------- the warm-up (PROMPT B4a): his slipping skills, then those read right once but not yet solid, oldest first ---------- */
function warmup(S, day, at){ const C = CO(), r = sys(S).r, lastDay = id => { const h=r[id]; return h&&h.length ? h[h.length-1][0] : 0; };
  const taught = Object.keys(r).filter(id => { const t = C.teachOf(id); return t>=0 && t<at; });
  const slip = taught.filter(id=>state(S,id)==='slipping').sort((a,b)=>lastDay(a)-lastDay(b) || C.teachOf(a)-C.teachOf(b));
  const beat = id => id.startsWith('TW:') ? 2 : id.startsWith('B:') ? 1 : 0;   // letters, nekudos, rules and lines first; the beats after them
  const lastWrong = id => { const h=r[id]; return h&&h.length&&!h[h.length-1][1] ? 0 : 1; };   // just missed: back the very next day
  const soft = taught.filter(id=>['once','missed'].includes(state(S,id))).sort((a,b)=>lastWrong(a)-lastWrong(b) || beat(a)-beat(b) || lastDay(a)-lastDay(b) || C.teachOf(a)-C.teachOf(b));
  const out = [], seen = new Set();
  (sys(S).retry||[]).filter(x=>x.d < day && day-x.d <= TUNE.retryDays && [...C.skillsOf(x.show, x.kind, x.answer)].every(id=>{ const t=C.teachOf(id); return t>=0 && t<at; })).slice(0, TUNE.retryMax).forEach(x => {
    const ids = [...C.skillsOf(x.show, x.kind, x.answer)], sb = ids.filter(id=>id.startsWith('B:') && (C.SEQ[C.teachOf(id)]||{}).set);
    if(sb.length > 1){ sb.forEach(id => { const lone = poolFor(id, at).find(y=>y.kind==='beat' && !seen.has(y.show)); if(lone){ seen.add(lone.show); out.push(Object.assign({}, lone, {why:id, again:true})); } }); return; }   /* a slip on beats of one set read together: each beat alone, so the next miss shows which one */
    seen.add(x.show); out.push(Object.assign({}, x, {say:x.say||C.sayOf(x.show), why:blame(S, ids, day), again:true})); });   // yesterday's slips, the same words
  const due = typeof day==='number' ? taught.filter(id=>state(S,id)==='solid' && day-lastDay(id) >= TUNE.solidBack).sort((a,b)=>beat(a)-beat(b) || lastDay(a)-lastDay(b) || C.teachOf(a)-C.teachOf(b)) : [];   // spaced review (WEEK W2): solid skills not read for a week; letters, nekudos and rules first, the longest ago first
  const room = TUNE.warmMax - Math.min(TUNE.solidMax, due.length);   // up to 2 places kept for them
  let tw = 0; for(const id of slip.concat(soft)){ if(out.length>=room) break; if(id.startsWith('TW:') && state(S,id)!=='slipping' && tw++ >= 1) continue;   /* at most one look-alike pair (TW:, Part A) a day unless it slipped: its letters come back anyway */
    if(id.startsWith('B:') && ['missed','slipping'].includes(state(S,id))){ const lone = poolFor(id, at).find(x=>x.kind==='beat' && !seen.has(x.show)); if(lone){ seen.add(lone.show); out.push(Object.assign({}, lone, {why:id})); continue; } }   /* a beat he missed comes back alone first: then a miss shows which beat it was (Part B words join beats of one set) */ if(out.some(it=>C.skillsOf(it.show, it.kind, it.answer).has(id))) continue;   // one item can warm up more than one skill
    const it = itemFor(id, at, day); if(it && !seen.has(it.show)){ seen.add(it.show); out.push(Object.assign({}, it, {why:id})); } }
  let n = 0; for(const id of due){ if(out.length>=TUNE.warmMax || n>=TUNE.solidMax) break; if(out.some(it=>C.skillsOf(it.show, it.kind, it.answer).has(id))) continue;
    const it = itemFor(id, at, day); if(it && !seen.has(it.show)){ seen.add(it.show); n++; out.push(Object.assign({}, it, {why:id})); } }
  return out; }
/* one line for the grown-up: why each skill comes back tomorrow */
function why(S, id){ const s = state(S, id), C = CO(); return C.skillName(id) + ': ' + (s==='slipping' ? 'slipped twice lately' : s==='missed' ? 'not yet right' : s==='solid' ? 'solid, read again after a week' : 'right once, needs 2 more days to be solid'); }

/* ---------- the day (PROMPT B4): (a) warm-up, (b) his lesson (or a repair lesson first), (c) nothing else that counts ---------- */
function today(S, day){ const C = CO(), r = repairDue(S), at = C.at(S);
  return {repair: r, lesson: r ? 'rep:'+r.id : at, warm: warmup(S, day, r ? r.lesson : at),
    line: r ? `Today: a short repair of ${C.skillName(r.id)}, then back to ${C.SEQ[at].t}.`   /* where he is now (WEEK Yosef day 5: queued at Ayin, he passed Ayin, the card still said Ayin) */ : `Today: a warm-up, then ${C.SEQ[at].t}.`}; }

/* the lesson being read now: which of its skills he read right (the gate needs every new one) */
function begin(S, id){ sys(S).now = {id:String(id), right:{}}; }
/* ---------- the gates (PROMPT B5) ---------- */
function lessonGate(S, i, score, total){ const C = CO(), s = C.SEQ[i], Y = sys(S), now = Y.now && Y.now.id===String(s.id) ? Y.now : {right:{}};
  const pct = total ? score/total : 1, missing = (s.teaches||[]).filter(id => !now.right[id]);
  return {pass: pct >= TUNE.lessonPass && !missing.length, pct, missing}; }
function landSkills(u){ const C = CO(); return C.SEQ.filter(s=>s.u===u).flatMap(s=>s.teaches||[]); }
function landGate(S, u){ const weak = landSkills(u).filter(id => !['solid','once'].includes(state(S, id))); return {pass: !weak.length, weak}; }

/* ---------- placement (PROMPT B3): walk the course, a section at a time ---------- */
let PSEC = null;
const needsUpTo = it => it.upTo != null ? it.upTo : (it.upTo = Math.max(it.lesson, ...[...CO().skillsOf(it.show, it.kind, it.answer)].map(x=>CO().teachOf(x))));   // the last lesson an item needs
function placeSections(){ return PSEC || (PSEC = placeSectionsOf()); }   // fixed: worked out once
function placeSectionsOf(){ const C = CO(), SEQ = C.SEQ, lastLetter = SEQ.reduce((m,s,i)=>s.u<=2 && s.n ? i : m, 0), out = [];
  const known = i => C.knownAfter(i), canAt = (w, i) => C.can(w, known(i));
  // letters, in course order: each letter by its name and sound (the closed-beat rule goes with the rules)
  // and each pair of look-alikes he learns to tell apart (TW:, Part A side by side, LADDER.md): one "point to" card
  const twCard = (s, id) => { const [b, a] = id.slice(3).split('|').sort((x,y)=>C.teachOf(C.sid(x))-C.teachOf(C.sid(y))); /* he points to the one he met last: it asks that letter too */ return {lesson:s.i, skill:id, show:b+'   '+a, say:C.NAME[a], kind:'pick', ask:'Which one is '+C.NAME[a]+'?', answer:a}; };
  const twOf = s => (s.teaches||[]).filter(id=>id.startsWith('TW:')).slice(0, 2);
  const byTw = new Set(), left = {}; SEQ.forEach(s=>{ if(s.u<=2 && s.n) left[s.i] = s.n.filter(t=>C.NAME[t]).length; });
  SEQ.filter(s=>s.cmp).flatMap(twOf).map(id=>twCard(SEQ[0], id).answer).forEach(x=>{ const i = C.teachOf(C.sid(x)); if(left[i] > 1){ left[i]--; byTw.add(x); } });   // a letter a side-by-side card asks needs no name card (each letter lesson keeps one)
  out.push({id:'letters', name:'Letters', items: SEQ.filter(s=>s.u<=2 && s.n).flatMap(s => s.n.filter(t=>C.NAME[t] && !byTw.has(t)).map(t => ({lesson:s.i, skill:C.sid(t), show:t, say:C.NAME[t]+' — '+(C.V[t]||'quiet'), kind:'name'}))
    .concat(s.cmp ? twOf(s).map(id=>twCard(s, id)) : []))});   /* two cards a side-by-side lesson (one lucky guess never moves him on); their letters need no name card */
  // nekudos: each one in two beats (with letters he has met by then) and a real word
  const nekL = SEQ.filter(s=>s.n && s.teaches.some(id=>id.startsWith('N:')));
  const I = LISTS(), LL = I && (I.ITEMS || I.LESSONS);
  const setCards = i0 => { const out2 = []; for(let i=i0; i<=i0; i++){ const s = SEQ[i], L = LL && LL[s.id]; if(!L) continue;
      const xs = (L.youdo||[]).concat(L.check||[]).filter(it => it.kind!=='pick' && it.kind!=='row' && [...C.skillsOf(it.show, it.kind)].every(x=>{ const t=C.teachOf(x); return t>=0 && t<=s.i; }));
      const mine = it => [...C.skillsOf(it.show, it.kind)].find(x=>x.startsWith('B:') && C.teachOf(x)===s.i);
      const two = xs.filter(mine).slice(0, 1); two.forEach(it => out2.push(Object.assign({lesson:s.i, skill:mine(it)}, it))); } return out2; };
  out.push({id:'nekudos', name:'Nekudos', items: nekL.flatMap(s => s.teaches.filter(x=>x.startsWith('N:')).map(id => [s, id])).flatMap(([s, id]) => { const t = id.slice(2), at = Math.max(s.i, lastLetter)+1;   // every nekudah of the lesson (2.0 plan: Kometz and Pasach come together); a set's first lesson: one beat (its next set's card is another)
    const two = s.teaches.filter(x=>x.startsWith('N:')).length > 1, beats = (s.i===0 || s.set ? (two || s.set ? [t==='kometz'?'בּ':'א'] : ['בּ','א']) : ['מ','שׁ']).map(c => t==='shuruk' ? c+'וּ' : t==='cholamvav' ? c+'וֹ' : c+C.NEK[t][0]).map(b => ({show:b, say:C.sayOf(b), kind:'beat'}));
    const word = C.WORDS.filter(w=>C.skillsOf(w.show).has(id) && canAt(w.show, Math.max(s.i, lastLetter))).sort((a,b)=>a.show.length-b.show.length)[0];
    return beats.concat(word?[word]:[]).filter(it=>C.can(it.show, known(at-1))).map(it => Object.assign({lesson:s.i, skill:id}, it)); })});
  { const nk = out[out.length-1]; nk.items = nk.items.concat(SEQ.filter(s=>s.set && !(s.n||[]).length).flatMap(s=>setCards(s.i))).sort((a,b)=>a.lesson-b.lesson); }   // each set (Part B) after its nekudos
  // rules: at least 4 real words each, only letters and nekudos that come before the rule (or the whole Alef-Beis)
  const ruleL = SEQ.filter(s=>s.n && s.teaches.some(id=>id.startsWith('RU:')));
  out.push({id:'rules', name:'Reading rules', items: ruleL.flatMap(s => { const id = s.teaches.find(x=>x.startsWith('RU:')), i = Math.max(s.i, lastLetter);
    const pool = C.WORDS.filter(w=>C.skillsOf(w.show).has(id) && canAt(w.show, i)).sort((a,b)=>a.show.length-b.show.length || (a.show<b.show?-1:1));
    return pool.slice(0, Math.max(TUNE.ruleItems, 4)).map(w => Object.assign({lesson:s.i, skill:id}, w)); })});
  out.push({id:'siddur', name:'Siddur lines', items: SEQ.filter(s=>s.phrase!=null).map(s => Object.assign({lesson:s.i, skill:'PH:'+s.phrase}, C.PHRASES[s.phrase]))});
  out.push({id:'chumash', name:'Chumash pesukim', items: SEQ.filter(s=>s.chumash!=null).map(s => Object.assign({lesson:s.i, skill:'PS:'+s.ps[0], kind:'line'}, C.PESUKIM.find(p=>p.n===s.ps[0])))});   // PROMPT 5b: the first pasuk of each chumash lesson
  return out; }
/* a placement run (PLACE, PROMPT 2026-12-18 seat 1: one slip never decides his start):
   P = {si, k, n, miss:{section:n}, res:[{lesson, skill, ok, sec}], again:[{it, after}], done}
   - a miss is asked again once, later (after 2 other items, or at the end of its section), with a different item of the same skill;
     a skill is "not yet" (a hole) only after 2 misses; one miss and one right is a slip and counts as read;
   - the checkup keeps going past a slip; once a skill is a hole, items that need it are skipped; once there are 2 holes, nothing
     after the second one is asked (it cannot change his start);
   - a section stops after real trouble: 3 misses that were not cleared by a right re-ask (a hole counts 2);
   - his start: the first hole, unless it is a lone hole (he read at least 4 items of the lessons after it, 80% right): then a short
     repair of that one skill comes first, and he starts where he really stops. */
function placeStart(){ return {si:0, k:0, n:0, miss:{}, res:[], again:[], done:false}; }
const PSK = (it) => CO().skillsOf(it.show, it.kind, it.answer);
function placeTally(P){ const t = {}; P.res.forEach(x => { const r = t[x.skill] = t[x.skill] || {miss:0, right:0, lesson:x.lesson, sec:x.sec}; if(x.ok) r.right++; else r.miss++; r.lesson = Math.min(r.lesson, x.lesson); }); return t; }
const isHole = r => r.miss >= 2;
function placeHoles(P){ const t = placeTally(P); return Object.keys(t).filter(id=>isHole(t[id])).sort((a,b)=>t[a].lesson-t[b].lesson).map(id=>({id, lesson:t[id].lesson})); }
function placeTrouble(P, secId){ const t = placeTally(P); return Object.keys(t).filter(id=>t[id].sec===secId).reduce((n,id)=>{ const r=t[id]; return n + (r.right && r.miss<2 ? 0 : Math.min(r.miss, 2)); }, 0); }
function againItem(it, P){ const t = placeTally(P), bad = new Set(Object.keys(t).filter(id=>t[id].miss && id!==it.skill)), nf = x => CO().nfc(x);
  const pool = poolFor(it.skill, needsUpTo(it)+1).filter(x => nf(x.show)!==nf(it.show) && (x.kind!=='pick' || /^(L|TW):/.test(it.skill)) && x.kind!=='name' && ![...PSK(x)].some(id=>bad.has(id)));
  const len = x => x.show.replace(/[^\u05D0-\u05EA]/g,'').length, kindRank = x => ({beat:0, made:1, real:1, part:2, line:3, row:4}[x.kind] ?? 2);
  let pick = pool.slice().sort((a,b)=> (it.kind==='line' ? 0 : kindRank(a)-kindRank(b)) || len(a)-len(b) || (a.show<b.show?-1:1))[0];
  if(!pick){ const I = LISTS(), LL = I && (I.ITEMS || I.LESSONS), L = LL && LL[CO().SEQ[it.lesson].id];   // a pasuk or siddur line alone in its skill: another line of the same lesson
    pick = L ? ['check2','check'].flatMap(k=>L[k]||[]).find(x => x.kind==='line' && nf(x.show)!==nf(it.show) && ![...PSK(x)].some(id=>bad.has(id)) && needsUpTo(Object.assign({lesson:it.lesson}, x)) <= needsUpTo(it)) : null; }
  if(!pick) return null;   // nothing else to ask: one miss counts as "not yet"
  return Object.assign({}, it, {show:pick.show, say:pick.say, kind:pick.kind==='beat'||pick.kind==='name' ? pick.kind : (it.kind==='line' ? 'line' : pick.kind), answer:pick.answer, upTo:undefined}, {again:true}); }
function placeItem(P){ const secs = placeSections(), holes = placeHoles(P), cut = holes.length >= 2 ? holes[1].lesson : Infinity, holeIds = new Set(holes.map(h=>h.id));
  const T = placeTally(P), sure = id => T[id] && T[id].right >= 2 && !T[id].miss;   // read right twice, no miss: enough (about 2 minutes)
  const cr = P.lettersBack ? credit(P) : null, proven = id => cr && (cr[id]||0) >= 2 && !(T[id] && T[id].miss);   // GATE 12-22 (HoS: "stop probing what is already clear"): a letter read right inside 2 words
  const KB = root.KriahBrain || (typeof require==='function' ? require('./brain.js') : null),
    twinCard = it => it.kind!=='pick' && KB && [...String(it.show||'')].some(c => KB.twinsOf(c).length);   // a letter with a look-alike is always asked: the twin tap is the gap evidence (HoS 12-22: "keep enough evidence to find the exact gaps")
  const skipBack = it => P.lettersBack && it.sec==='letters' && !twinCard(it) && (it.kind==='pick' ? [...PSK(it)].filter(id=>id.startsWith('L:')).every(proven) : proven(it.skill));
  const skip = it => needsUpTo(it) >= cut || sure(it.skill) || [...PSK(it)].some(id=>holeIds.has(id)) || skipBack(Object.assign({sec:secs[P.si] && secs[P.si].id}, it));
  P.again = P.again.filter(a => !holeIds.has(a.it.skill) && needsUpTo(a.it) < cut);
  if(P.res.length >= TUNE.placeStop && !P.res.some(x=>x.ok)){ P.done = true; P.none = true; return null; }   // none of his first 3 cards right: it ends, kindly (he starts at the first lesson; nothing is earlier)
  while(P.si < secs.length){ const sec = secs[P.si];
    const stop = placeTrouble(P, sec.id) >= TUNE.placeStop;
    const due = P.again.find(a => a.it.sec===sec.id && (a.after <= P.n || stop || P.k >= sec.items.length));
    if(due) return due.it;
    if(stop){ P.stopped = P.stopped || sec.id; P.si++; P.k = 0; continue; }   // real trouble in this section: on to the next section
    while(P.k < sec.items.length && skip(sec.items[P.k])) P.k++;
    if(sec.id==='letters' && !P.lettersBack && !P.fast && fastLane(P)){ P.fast = true; P.backK = P.k; P.si++; P.k = 0; continue; }   // GATE 12-22: letters are clear: on to nekudos and words; the rest of the letters come back at the end
    if(P.k < sec.items.length) return Object.assign({sec:sec.id, secName:sec.name}, sec.items[P.k]);
    P.si++; P.k = 0;
    if(P.lettersBack && sec.id==='letters'){ P.si = secs.length; break; }   // the letters that came back were the last thing to ask
    if(P.si >= secs.length && P.fast && !P.lettersBack){ P.lettersBack = true; P.si = 0; P.k = P.backK; } }   // ... only the letters no word has shown he reads
  P.done = true; return null; }
/* GATE 12-22, the fast lane (HoS 12-22: "Stop probing what is already clear, but keep enough evidence to find the exact gaps"):
   8 letter cards read right in a row, no miss in the letters: the checkup goes on to nekudos and words. At the end it comes back
   and asks only the letters (and look-alike pairs) that no 2 right-read words have shown. A miss anywhere keeps the full walk. */
const FAST = 8;
function fastLane(P){ const L = P.res.filter(x=>x.sec==='letters'); return L.length >= FAST && L.every(x=>x.ok); }
function provenCards(P, cr){ if(!P.fast) return []; const T = placeTally(P), ok = id => (cr[id]||0) >= 2 && !(T[id] && T[id].miss);   // the letter cards the fast lane skipped: shown in words, so they count as asked
  const KB = root.KriahBrain || (typeof require==='function' ? require('./brain.js') : null);
  return placeSections()[0].items.filter(it => !(it.kind!=='pick' && KB && [...String(it.show||'')].some(c => KB.twinsOf(c).length))).filter(it => it.kind==='pick' ? [...PSK(it)].filter(id=>id.startsWith('L:')).every(ok) : ok(it.skill)).map(it => it.skill); }
function credit(P){ const c = {}; P.res.forEach(x => { if(!x.ok || !x.show || x.kind==='name' || x.kind==='pick') return; [...CO().skillsOf(x.show, x.kind, x.answer)].filter(id=>id.startsWith('L:')).forEach(id => { c[id] = (c[id]||0) + 1; }); }); return c; }
function placeAnswer(S, P, ok, day, code){ const it = placeItem(P); if(!it) return null; P.res.push({lesson:it.lesson, skill:it.skill, ok:!!ok, sec:it.sec, again:!!it.again, show:it.show, kind:it.kind, answer:it.answer});
  if(!ok) P.miss[it.sec] = (P.miss[it.sec]||0) + 1;
  if(it.again) P.again = P.again.filter(a => a.it !== it); else P.k++;
  P.n++;
  if(!ok && !it.again && placeTally(P)[it.skill].miss === 1){   // a first miss: asked again later, with another item of the same skill (unless one is still to come in this section)
    const secs = placeSections(), sec = secs[P.si], ahead = sec ? sec.items.slice(P.k).some(x=>x.skill===it.skill) : false;
    const a = ahead ? null : againItem(it, P); if(a) P.again.push({it:a, after:P.n+2}); }
  recordItem(S, it.show, ok, {day, src:'c', code, kind:it.kind, answer:it.answer});
  return placeItem(P); }
/* where he starts (see above). fix: a lone hole, repaired first; misses: his holes; slips: missed once, then read right */
function placeResult(P){ const C = CO(), t = placeTally(P), holes = placeHoles(P);
  Object.keys(t).forEach(id => { if(t[id].miss===1 && !t[id].right && !holes.some(h=>h.id===id)) holes.push({id, lesson:t[id].lesson}); });   // a miss that could not be asked again: not yet
  holes.sort((a,b)=>a.lesson-b.lesson);
  if(holes.length && holes[0].id.startsWith('L:')){ const h0 = holes[0], x = h0.id.slice(2);   // one missing letter also misses its beats (Part B sets) and its look-alike cards: one gap
    const same = h => h!==h0 && (h.id.startsWith('B:') && C.skillsOf(h.id.slice(2)).has(h0.id) || h.id.startsWith('TW:') && h.id.slice(3).split('|').includes(x));
    for(let k=holes.length-1; k>0; k--) if(same(holes[k])) holes.splice(k, 1); }
  const fallback = () => { const lastRead = P.res.length ? Math.max(...P.res.map(x=>x.lesson)) : -1; return P.done && !P.stopped && lastRead>=0 ? C.SEQ.length-1 : lastRead+1; };
  let start, fix = null;
  if(!holes.length) start = fallback();
  else { const h1 = holes[0], h2 = holes.find(h=>h.lesson>h1.lesson), hi = h2 ? h2.lesson : Infinity;
    const between = P.res.filter(x => x.lesson>h1.lesson && x.lesson<hi), right = between.filter(x=>x.ok).length;
    const lone = h1.lesson > 0 && holes.filter(h=>h.lesson===h1.lesson).length===1 && right >= 4 && right >= .8*between.length
      && !C.SEQ.some((s,i) => i>h1.lesson && i<hi && s.set && s.set.v.some(v => 'N:'+v===h1.id));   // a nekudah the next sets read with every letter (Part B) is never skipped   // the first lesson (Alef, Beis, Kometz: every beat) is never a lone hole
    if(lone){ fix = h1.id; start = h2 ? h2.lesson : fallback();
      const cr = credit(P), asked = new Set(P.res.map(x=>x.skill).concat(provenCards(P, cr))), inPlace = new Set(placeSections().flatMap(sec=>sec.items.map(x=>x.skill)));
      const untold = C.SEQ.findIndex((s,i) => i < start && (s.teaches||[]).some(id => id!==fix && !(fix.startsWith('L:') && (id.startsWith('TW:') && id.slice(3).split('|').includes(fix.slice(2)) || id.startsWith('B:') && C.skillsOf(id.slice(2)).has(fix))) && inPlace.has(id) && !asked.has(id)));   /* his missing letter's look-alike pair and its beats (Part B sets) are part of the same fix */   // a skill skipped because of the hole (or never reached) is not known
      if(untold >= 0 && untold < start){ start = untold; if(untold <= h1.lesson) fix = null; } }
    else start = h1.lesson; }
  start = Math.max(0, Math.min(start, C.SEQ.length-1));
  const slips = Object.keys(t).filter(id => t[id].miss===1 && t[id].right);
  return {start, lesson:C.SEQ[start], misses:holes.map(h=>h.id), fix, slips, line:placeLine(start, fix)}; }
/* one plain sentence for the grown-up: what he reads, what gets fixed first, where he starts */
function placeLine(start, fix){ const C = CO(), name = id => C.skillName(id), before = C.SEQ.slice(0, start).flatMap(s=>s.teaches||[]).filter(id=>id!==fix);
  const and = a => a.length<=1 ? a.join('') : a.slice(0,-1).join(', ')+' and '+a[a.length-1], andAll = a => a.length<=2 ? a.join(' and ') : a.slice(0,-1).join(', ')+', and '+a[a.length-1];
  const allL = C.SEQ.filter(s=>s.u<=2).flatMap(s=>(s.teaches||[]).filter(id=>id.startsWith('L:')));
  const L = before.filter(id=>id.startsWith('L:')), N = before.filter(id=>id.startsWith('N:')), R = before.filter(id=>id.startsWith('RU:')), PH = before.filter(id=>/^P[HS]:/.test(id));
  const parts = [];
  if(L.length) parts.push(allL.every(id=>L.includes(id) || id===fix) ? 'every letter' : L.length===1 ? name(L[0]) : 'the letters up to '+name(L[L.length-1]));
  if(N.length) parts.push(N.length===1 ? name(N[0]) : N.length<=4 ? 'the nekudos '+and(N.map(name)) : N.length+' nekudos');
  if(R.length) parts.push(R.length===1 ? '1 reading rule' : R.length+' reading rules');
  if(PH.length) parts.push(PH.length===1 ? '1 siddur line' : PH.length+' siddur and chumash lines');
  const L0 = C.SEQ[start];
  return (parts.length ? 'He reads '+andAll(parts)+'. ' : '') + (fix ? (/^[LN]:/.test(fix) ? 'He still mixes up '+name(fix) : 'He still needs practice with '+(/^RU:/.test(fix) ? name(fix).charAt(0).toLowerCase()+name(fix).slice(1) : name(fix)))+': his first day starts with a short fix of it. ' : '') + (start ? 'He starts at '+L0.t+'.' : 'He starts at the very beginning: '+L0.t+'.'); }
/* the grown-up confirmed: every skill taught before the start counts as right once (it comes back in warm-ups until solid) */
function placeApply(S, start, day, fix){ const C = CO(), Y = sys(S); C.at(S); const Cs = S.course;   // C.at sets up (and carries over) his course record first
  C.SEQ.slice(0, start).forEach(s => { (s.teaches||[]).concat(s.beats||[]).forEach(id => { if(!hist(S,id).length) push(S, id, day, 1, 0, 'p'); }); if(Cs.done[s.id]==null) Cs.done[s.id] = day; });
  Cs.at = start; Y.placed = {day, start};
  if(fix){ const t = C.teachOf(fix); if(t>=0 && t<start && poolFor(fix, t+1).length) Y.repair = {id:fix, lesson:t, back:start, day, fails:0}; } }   // a lone hole: a short repair of it comes first

/* ---------- what the grown-up sees (PROMPT B8) ---------- */
function view(S){ const C = CO(), at = C.at(S), Y = sys(S), counts = {solid:0, once:0, slipping:0, missed:0};
  const lands = C.LANDS.map((L,u) => { const ids = landSkills(u), st = ids.map(id=>state(S,id)); return {u, name:L.name, of:ids.length, solid:st.filter(x=>x==='solid').length, once:st.filter(x=>x==='once').length, slipping:st.filter(x=>x==='slipping'||x==='missed').length}; });
  Object.keys(Y.r).forEach(id => { const s = state(S, id); if(counts[s]!=null) counts[s]++; });
  const slipping = Object.keys(Y.r).filter(id=>['slipping','missed'].includes(state(S,id))), soft = Object.keys(Y.r).filter(id=>state(S,id)==='once');
  const t = today(S, 'view');
  return {at, lesson:C.SEQ[at], land:C.LANDS[C.SEQ[at].u], lands, counts, slipping, soft, tomorrow:t.warm.map(it=>({show:it.show, why:why(S, it.why)})), repair:Y.repair, reps:Y.reps.slice(-5), signs:(Y.signs||[]).slice(-3), line:t.line}; }

/* THE GROWN-UP'S LIVE SKILL MAP (HoS 2026-12-22 11:30 ET, FIX-PROMPT item 5: "Expected skill, actual unaided right answers, the gap, the next
   action, time"). Read from the one record only. Expected: every skill the course has taught by his lesson now (placement counts as taught).
   Unaided: his own reads (not pointing, not counted by placement), right with no help, out of his last reads. A gap: an expected skill that
   is slipping or not yet right. Each row names what the app does next about it. Time: minutes of reading today and in the last 7 days. */
function skillMap(S, day){ const C = CO(), at = C.at(S), Y = sys(S), t = today(S, day), warm = new Set(t.warm.map(it=>it.why)), rep = Y.repair && Y.repair.id;
  const rows = [], seen = new Set();
  C.SEQ.slice(0, at+1).forEach((s, i) => (s.teaches||[]).forEach(id => { if(seen.has(id)) return; seen.add(id);
    const h = hist(S, id).filter(x=>x[3]!=='p' && x[3]!=='k' && x[3]!=='c'), last = h.slice(-10), right = last.filter(x=>x[1] && !x[2]).reduce((n,x)=>n+Math.min(50, x[4]||1), 0),
      reads = last.reduce((n,x)=>n+(x[1] && !x[2] ? Math.min(50, x[4]||1) : 1), 0), st = state(S, id), now = i === at;
    const gap = !now && ['slipping','missed'].includes(st), placed = st==='new' && !now;
    const next = st==='solid' ? 'Solid. It comes back now and then.' : id===rep ? 'Repair lesson next: the lesson that teaches it, then back.'
      : now ? 'Today\'s lesson teaches it.' : warm.has(id) ? 'In the next warm-up.' : placed ? 'Placement counted it. The warm-ups check it.'
      : st==='once' ? 'Right once. The warm-ups bring it back until it is solid.' : 'The warm-ups bring it back.';
    rows.push({id, name:C.skillName(id), lesson:i, now, state:st, word:WORDS[st], right, reads, gap, next}); }));
  const mins = d => Math.round((Y.t||{})[d]/60) || 0, week = Object.keys(Y.t||{}).map(Number).filter(d=>d>day-7 && d<=day).reduce((n,d)=>n+((Y.t||{})[d]||0), 0);
  return {at, lesson:C.SEQ[at], land:C.LANDS[C.SEQ[at].u], rows, expected:rows.filter(r=>!r.now).length, solid:rows.filter(r=>!r.now && r.state==='solid').length,
    gaps:rows.filter(r=>r.gap), next:t.line, today:mins(day), week:Math.round(week/60)}; }

const jewelsOn = (S, day) => (sys(S).jewels||[]).filter(j=>j.day===day && !j.old);   // the new ones he earned today (not the ones the checkup found he knew)
const API = {jewelsOn, TUNE, WORDS, state, recordItem, warmup, why, today, begin, lessonGate, landGate, landSkills, repairDue, repairDone, poolFor, itemFor,
  placeSections, placeStart, placeItem, placeAnswer, placeResult, placeApply, placeLine, view, hist, skillMap};
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.KriahSystem = API;
})(typeof self !== 'undefined' ? self : this);
