/* THE ONE SYSTEM, its proof (PROOF seat, PROMPT B10). Made-up boys walk the whole course in Node, day by day, the way the
   app plays it (C.next -> C.lesson -> C.mark each read -> C.finish), and this proves, with checks that do NOT use the
   system's own skill map (they read each item letter by letter with tools/item-check.js and course.need()):
   1. no item he sees uses a letter, nekudah or rule before its lesson (warm-ups: only what was taught before today);
   2. every item is written as a printed page writes it, and every lesson's items come from ITEMS' fixed lists;
   3. every new thing a lesson teaches is in its check (every skill taught is checked);
   4. every gap made comes back within 3 days and is repaired (look-alike letters, nekudos, a rule), and he still finishes;
   5. placement puts a boy at the first lesson he really cannot do yet, for every starting point on the road;
   6. a boy placed at the Nekudos Tower walks to the end, his warm-ups only taught things;
   7. two runs give exactly the same items, day by day.
   node kriah-site/tests/sim-system.js      (also run by tests/run.js). Made-up boys only. */
'use strict';
const path = require('path'), P = f => path.join(__dirname, '../public', f);
const C = require(P('course.js')), Y = require(P('system.js')), I = require(P('course-items.js')).ITEMS, T = require('../tools/item-check.js');
const {SEQ, need, can, knownBefore, knownAfter} = C;
let fails = 0; const seenFail = new Set();
const ok = (c, m, key) => { if(c) return; const k = key || m; if(seenFail.has(k)) { fails++; return; } seenFail.add(k); fails++; if(seenFail.size <= 60) console.log('FAIL', m); };
const words = s => String(s).split(/\s+/).filter(Boolean);

/* ---------- reading an item letter by letter (independent of the system's skill ids) ---------- */
function tokensOf(it){   // what a boy must know to read it: course letters/nekudos/rules, plus the doubling dot and the Kometz Katan
  if(it.kind==='pick') return /says/.test(it.ask||'') ? need(it.answer) : new Set([it.answer]);   // only what he is asked for; the other is its look-alike
  if(it.kind==='name') return new Set(words(it.show));
  const t = new Set(); for(const w of words(it.show)){ need(w).forEach(x=>t.add(x)); if(T.DOUBLE(w)) t.add('dagesh'); if(T.KAT.has(T.clusters(w).length && w.normalize('NFC'))) t.add('katan'); } return t; }
const taughtAt = (() => { const m = {}; SEQ.forEach(s => (s.n||[]).forEach(t => { if(m[t]==null) m[t] = s.i; })); return m; })();
const firstLesson = it => Math.max(-1, ...[...tokensOf(it)].map(t => taughtAt[t]==null ? Infinity : taughtAt[t]));
function printed(w){ const cs = T.clusters(w); if(!cs.length) return []; const f = cs[0], l = cs[cs.length-1], why = [];
  if('בכפת'.includes(f.b) && !f.m.includes('\u05BC')) why.push('soft '+f.b+' starts a word');
  if('גד'.includes(f.b) && !f.m.includes('\u05BC')) why.push(f.b+' with no dot starts a word');
  if(cs.slice(0,-1).some(c=>'ךםןףץ'.includes(c.b))) why.push('an end letter in the middle');
  if(cs.length>1 && 'כמנפצ'.includes(l.b) && !/[\u05B0-\u05BB]/.test(l.m)) why.push('no end letter at the end');
  return why; }
const LISTED = id => { const L = I[id]; return L ? new Set(['ido','wedo','youdo','check','check2'].flatMap(k => (L[k]||[]).map(x => x.show.normalize('NFC')))) : null; };

/* ---------- a made-up boy ---------- */
function boy(name, o){ return {name, S:{}, o:o||{}, knows:new Set(), log:[], days:[], miss:{}, back:{}, repairs:[]}; }
const sk = (a,b) => [a,b].sort().join('|');
/* he reads an item right when he knows every skill in it and his made-up slip (o.slip) does not hit it */
function reads(B, it, d){ const ids = C.skillsOf(it.show, it.kind, it.answer);
  for(const id of ids) if(!B.knows.has(id)) return {ok:false, code:null};
  for(const id of ids){ const c = B.o.slip && B.o.slip(id, d, B); if(c) return {ok:false, code:c, id}; } return {ok:true}; }
function day(B, d, opts){ const plan = C.next(B.S), L = C.lesson(plan, B.S, d); if(!L) return null; C.begin(B.S, L.id);
  const rep = typeof plan==='string' && plan.startsWith('rep:'), rid = rep ? plan.slice(4) : null, li = rep ? C.teachOf(rid) : plan, s = SEQ[li];
  // he learns what today's lesson (or repair lesson) teaches
  (rep ? [rid] : (s.teaches||[]).concat(s.beats||[])).forEach(id => B.knows.add(id)); if(rep && B.o.fixed) B.o.fixed(rid, d, B);
  if(!rep && L.again && B.o.fixed) (s.teaches||[]).forEach(id => B.o.fixed(id, d, B));   // a lesson that comes back teaches its own skills again
  if(rep && B.miss[rid]!=null && B.back[rid]==null) B.back[rid] = d;
  if(rep && /^B:/.test(rid)) [...C.skillsOf(rid.slice(2))].forEach(id => { if(B.miss[id]!=null && B.back[id]==null) B.back[id] = d; });   // a beat's repair (a set beat, Part B) re-teaches its letter and nekudah too (as o.fixed counts it)
  if(!rep && L.again) (s.teaches||[]).forEach(id => { if(B.miss[id]!=null && B.back[id]==null) B.back[id] = d; });
  (L.review||[]).forEach(it => { if(it.why && B.miss[it.why]!=null && B.back[it.why]==null) B.back[it.why] = d; });
  const lim = rep ? li : li;   // items of a lesson may use what it teaches (lesson li); warm-ups only what came before it
  const look = (ph, it) => { const fl = firstLesson(it);
    ok(fl <= (ph==='review' ? li-1 : lim), `${B.name} day ${d} ${L.id} ${ph}: "${it.show}" (${it.kind}) needs lesson ${fl} (${SEQ[fl]?SEQ[fl].id:'never taught'}), he is at ${li}`, 'taught|'+L.id+'|'+it.show);
    if(!['line','part','name','pick'].includes(it.kind)) words(it.show).forEach(w => printed(w).forEach(why => ok(false, `${L.id} ${ph}: "${it.show}": ${why}`, 'printed|'+it.show+why)));
    if(!rep && ph!=='review' && I[L.id]) ok(LISTED(L.id).has(it.show.normalize('NFC')), `${L.id} ${ph}: "${it.show}" is not in ITEMS' fixed list for this lesson`, 'listed|'+L.id+'|'+it.show); };
  for(const ph of ['ido','wedo']) (L[ph]||[]).forEach(it => look(ph, it));
  let score = 0, total = 0, D = {id:L.id, items:[]};
  for(const ph of ['review','youdo','words','check']) for(const it of L[ph]||[]){ look(ph, it); D.items.push(ph[0]+':'+it.show);
    const r = reads(B, it, d); C.mark(B.S, it.show, r.ok, {day:d, src:ph==='review'?'w':ph==='check'?'l':'l', kind:it.kind, answer:it.answer, code:r.code});
    if(r.id && B.miss[r.id]==null) B.miss[r.id] = d;
    if(ph==='check'){ total++; if(r.ok) score++; }
    if(!r.ok) C.mark(B.S, it.show, reads(B, it, d).ok, {day:d, hint:true, kind:it.kind, answer:it.answer}); }
  // 3. every new thing of the lesson is in its check
  if(!rep && s.n && !opts?.quiet) s.n.forEach(t => ok((L.check||[]).some(it => tokensOf(it).has(t) || (it.kind==='pick' && it.answer===t)), `${L.id}: the check never reads the new ${t}`, 'checked|'+L.id+t));
  const res = C.finish(B.S, plan, score, total, d); if(res.repair) B.repairs.push({d, id:rid, pass:res.pass});
  B.log.push(`${d}:${L.id}:${score}/${total}:${res.pass?'P':'-'}`); B.days.push(D); return res; }
const done = B => !!(B.S.course && B.S.course.done && B.S.course.done[C.SEQ[C.SEQ.length-1].id]!=null);
const run = (B, max, opts) => { for(let d=1; d<=max && !done(B); d++) day(B, d, opts); return B; };

/* 1-3, 7: a boy who never errs, twice */
const A = run(boy('Never-errs'), 110), A2 = run(boy('Never-errs-again'), 110);   // the course is 102 lessons (LADDER 2026-12-20, Parts D and E)
ok(done(A), 'Never-errs did not finish: ' + A.log.filter(x=>x.endsWith('-')).slice(0,4).join(' '));
ok(A.log.length===SEQ.length, `Never-errs took ${A.log.length} days for ${SEQ.length} lessons`);
ok(!A.repairs.length, 'Never-errs got a repair lesson');
ok(JSON.stringify(A.days)===JSON.stringify(A2.days), 'two runs of the same boy gave different items');
const lessonsSeen = new Set(A.days.map(x=>x.id)); SEQ.forEach(s => ok(lessonsSeen.has(s.id), `Never-errs never had lesson ${s.id}`));

/* 4a. look-alike letters: once the newer letter is taught he reads the older one as it, until its repair lesson */
const PAIRS = [['בּ','כּ'],['ד','ר'],['ה','ח'],['ו','ז'],['ג','נ'],['ט','מ'],['שׁ','שׂ'],['ב','כ'],['ס','ם']];
for(const [a,b] of PAIRS){ const ida = 'L:'+a, idb = 'L:'+b;
  const B = run(boy('Mixes '+a+'/'+b, {slip:(id, d, B) => id===ida && B.knows.has(idb) && !B.fix ? 'TWIN:'+sk(a,b) : null, fixed:(id, d, B) => { if(id===ida) B.fix = 1; }}), 250);
  ok(B.miss[ida]!=null, `${B.name}: never slipped (the made-up boy is wrong)`);
  ok(B.repairs.some(r=>r.id===ida) || C.teachOf(ida) >= C.teachOf(idb), `${B.name}: slipped on day ${B.miss[ida]} but had no repair lesson (${B.repairs.map(r=>r.id)})`);   // a letter taught after (or with) its look-alike is repaired by its own lesson coming back
  ok(B.back[ida]!=null && B.back[ida]-B.miss[ida] <= 3, `${B.name}: slipped day ${B.miss[ida]}, came back day ${B.back[ida]}`);
  ok(done(B), `${B.name}: did not finish after the repair (${B.log.slice(-3).join(' ')})`); }
/* 4b. a forgotten nekudah or rule: from day 10 (or the day after it is taught) he misreads it, until its repair lesson */
for(const [id, code] of [['N:kometz','NTWIN:kometz|pasach'],['N:pasach','NTWIN:kometz|pasach'],['N:segol','NTWIN:segol|tzeirei'],['N:chirik','NTWIN:chirik|tzeirei'],['RU:sheva2',null],['N:cholam','NTWIN:cholam|shuruk']]){
  const from = Math.max(10, C.teachOf(id)+3);
  const B = run(boy('Forgets '+id, {slip:(x, d, B) => x===id && d>=from && !B.fix ? (code||'?') : null, fixed:(x, d, B) => { if(x===id) B.fix = 1; }}), 250);
  if(C.teachOf(id) < 0){ ok(false, `${id} is not a skill in the map`); continue; }
  ok(B.miss[id]!=null, `${B.name}: never slipped (the made-up boy is wrong)`);
  ok(B.repairs.some(r=>r.id===id), `${B.name}: slipped on day ${B.miss[id]} but had no repair lesson`);
  ok(B.back[id]!=null && B.back[id]-B.miss[id] <= 3, `${B.name}: slipped day ${B.miss[id]}, came back day ${B.back[id]}`);
  ok(done(B), `${B.name}: did not finish (${B.log.slice(-3).join(' ')})`); }

/* 4c. EVERY skill, forgotten: three days after its lesson he starts misreading it (the grown-up taps "Something else"), until it is repaired.
   Run with SIM_SWEEP=1 (tests/run.js does): every skill forgotten must be found within 3 days and repaired. */
const SWEPT = {n:0, never:[]};
if(process.env.SIM_SWEEP){ const skills = [...new Set(SEQ.flatMap(s=>s.teaches||[]))].filter(id=>!/^PH:/.test(id) && (!process.env.SIM_ONLY || process.env.SIM_ONLY.split(',').includes(id))), slow = [];   // SIM_ONLY=B:קוּ: sweep only those
  for(const id of skills){ const from = C.teachOf(id)+4;
    const B = run(boy('Forgets '+id, {slip:(x, d, B) => x===id && d>=from && !B.fix ? '?' : null, fixed:(x, d, B) => { if(x===id || (/^B:/.test(x) && C.skillsOf(x.slice(2)).has(id))) B.fix = 1; }}), 200, {quiet:true});   // a repair of a beat (מֵ) also re-teaches its letter and nekudah
    if(B.miss[id]==null){ const d0 = B.log.length; for(let d=d0+1; d<=d0+14 && B.miss[id]==null; d++) day(B, d, {quiet:true}); }   // forgotten after the course ended: he keeps coming; his warm-ups must find it
    if(B.miss[id]==null){ SWEPT.never.push(id); continue; } SWEPT.n++;   // never read again after its lesson: nothing to find (the check below catches a skill that is never read)
    const days0 = B.log.length; for(let d=days0+1; d<=days0+4 && B.back[id]==null; d++) day(B, d, {quiet:true});   // a slip in the very last lesson: the warm-ups after the course still find it (REVIEW)
    if(process.env.SIM_ONLY) console.log(id, 'miss', B.miss[id], 'back', B.back[id], B.log.slice(B.miss[id]-1, (B.back[id]||B.miss[id])+1).join(' '), '| repairs', B.repairs.map(r=>r.id+'@'+r.day).join(','));
    ok(B.back[id]!=null && B.back[id]-B.miss[id] <= 3, `forgets ${id}: slipped day ${B.miss[id]}, came back day ${B.back[id]}`, 'sweepback'+id);
    ok(done(B), `forgets ${id}: never finished (${B.log.slice(-2).join(' ')}; repairs ${B.repairs.map(r=>r.id).join(',')})`, 'sweepdone'+id);
    if(days0 > SEQ.length+12) slow.push(id+' '+days0); }
  ok(!slow.length, 'a forgotten skill cost more than 12 extra days: ' + slow.join(', '));
  ok(!SWEPT.never.length, 'a skill never read again after its lesson, even 14 days after the course (a gap nothing would find): ' + SWEPT.never.join(' ')); }
/* 4d. a boy who fails a lesson's check twice: the second time it comes back the check is new items (check2), then he passes */
for(const id of ['n:ג+ד','n:ל+מ+ם','n:kometz+pasach','n:sheva2']){ const k = SEQ.findIndex(s=>s.id===id), checks = [];
  const B = boy('Fails '+id+' twice', {slip:(x, d, B) => (B.tries||0) < 2 && (SEQ[k].teaches||[]).includes(x) && B.inCheck ? '?' : null});
  Y.placeApply(B.S, k, 1); SEQ.slice(0,k).forEach(s => (s.teaches||[]).concat(s.beats||[]).forEach(x => B.knows.add(x)));
  for(let d=2; d<12 && C.at(B.S)===k; d++){ const L = C.lesson(C.next(B.S), B.S, d); checks.push((L.check||[]).map(x=>x.show+'|'+(x.ask||'')).sort().join(',')); B.inCheck = true; const r = day(B, d, {quiet:true}); B.inCheck = false; if(!r.pass) B.tries = (B.tries||0)+1; }
  ok(C.at(B.S) > k, `${B.name}: never passed (${B.log.join(' ')})`);
  const c0 = new Set(checks[0].split(',')), same = checks.length>=2 ? checks[1].split(',').filter(x=>c0.has(x)) : ['(only one check)'];
  ok(!same.length, `${B.name}: the check that came back repeats ${same.length} item(s): ${same.slice(0,3).join(' ')}`); }

/* 5. placement, from every point on the road: a boy who knows exactly what the lessons before k teach */
for(let k=1; k<SEQ.length; k++){ const knows = new Set(SEQ.slice(0,k).flatMap(s=>(s.teaches||[]).concat(s.beats||[])));
  const S = {}, Pl = Y.placeStart(); let it = Y.placeItem(Pl), n = 0;
  for(; it && n<400; n++) it = Y.placeAnswer(S, Pl, [...C.skillsOf(it.show, it.kind, it.answer)].every(id=>knows.has(id)), 1);
  let want = k; while(want < SEQ.length-1 && !(SEQ[want].teaches||[]).some(id=>!knows.has(id))) want++;   // the first lesson with something he cannot do
  const got = Y.placeResult(Pl).start; ok(got===want, `placement: a boy who knows lessons 1-${k} is placed at ${got} (${SEQ[got]&&SEQ[got].id}), not ${want} (${SEQ[want].id})`, 'place'+k);
  ok(n < 200, `placement for a boy at ${k} took ${n} items (too long for 2 minutes)`, 'placelen'+k); }

/* 5b. placement is exact (PLACE, PROMPT 2026-12-18 seat 1): four made-up boys a rebbe would place himself.
   answer(it, n) says if he reads item n right; the checkup must land him where the rebbe would, in about 2 minutes. */
function placeRun(answer){ const S = {}, Pl = Y.placeStart(), seen = []; let it = Y.placeItem(Pl), n = 0;
  for(; it && n<400; n++){ seen.push(it); it = Y.placeAnswer(S, Pl, answer(it, n), 1); }
  return Object.assign(Y.placeResult(Pl), {n, seen, S}); }
const knowsBefore = k => new Set(SEQ.slice(0,k).flatMap(s=>(s.teaches||[]).concat(s.beats||[])));
const pReads = (knows, it) => [...C.skillsOf(it.show, it.kind, it.answer)].every(id=>knows.has(id));
const atId = id => SEQ.findIndex(s=>s.id===id);
let PLACE5B = 0;
// (1) a strong reader (reads to the Bridge of Beats) with one nervous slip on his 3rd card: the slip is asked again and changes nothing
for(const k of [atId('n:sheva'), atId('n:chirik'), atId('ph:0')]){ const knows = knowsBefore(k), r0 = placeRun(it=>pReads(knows,it)), r = placeRun((it,n)=>n===2 ? false : pReads(knows,it));
  ok(r.start===r0.start, `nervous slip: a boy who reads to ${SEQ[k].id} slipped once on ${r.seen[2].show} and was placed at ${SEQ[r.start].id}, not ${SEQ[r0.start].id}`);
  ok(r.seen.filter(x=>x.again && x.skill===r.seen[2].skill).length===1 && r.seen.find(x=>x.again).show!==r.seen[2].show, `nervous slip: his slip on ${r.seen[2].show} was not asked again once with a different item`);
  ok(!r.fix && r.n < 200, `nervous slip: ${r.n} items, fix ${r.fix}`); PLACE5B++; }
// (2) a boy who guesses: reads the first lessons, then guesses (right 1 time in 3); a lucky guess never moves him more than a lesson past what he knows
for(const k of [6, 12, atId('n:kometz+pasach'), atId('n:tzeirei+segol')]) for(const seed of [0,1,2]){ const knows = knowsBefore(k);
  const r = placeRun((it,n)=>pReads(knows,it) || (n+seed)%3===0);
  let want = k; while(want < SEQ.length-1 && !(SEQ[want].teaches||[]).some(id=>!knows.has(id))) want++;
  ok(r.start>=want && r.start<=want+1 && !r.fix, `guesser: knows to ${SEQ[k].id} (seed ${seed}), placed at ${SEQ[r.start].id}${r.fix?' fixing '+r.fix:''}`);
  ok(r.n < 200, `guesser: ${r.n} items`); PLACE5B++; }
// (3) a boy who knows every letter (and Kometz, and the closed beat) but no other nekudah: he starts at Pasach
{ const knows = id => /^L:/.test(id) || /^TW:/.test(id) || id==='N:kometz' || /^B:.ָ$/.test(id) || /^B:..ָ$/.test(id) || id==='RU:closed';
  const r = placeRun(it=>[...C.skillsOf(it.show, it.kind, it.answer)].every(knows));
  ok(r.lesson.id==='n:kometz+pasach' && !r.fix, `letters, no nekudos: placed at ${r.lesson.id}`);
  ok(/every letter/.test(r.line) && /Kometz/.test(r.line) && /Pasach/.test(r.line), `letters, no nekudos: the grown-up's sentence: "${r.line}"`); PLACE5B++; }
// (4) one hole in the middle: reads to Chirik, but every Veis is read as Beis. He starts at Chirik; his first day is a short fix of Veis
for(const k of [atId('n:chirik'), atId('n:sheva')]){ const knows = knowsBefore(k); [...knows].filter(id=>id==='L:ב' || /^B:ב[^\u05BC]/.test(id)).forEach(id=>knows.delete(id));
  const r = placeRun(it=>pReads(knows,it)), full = knowsBefore(k);
  let want = k; while(want < SEQ.length-1 && !(SEQ[want].teaches||[]).some(id=>!full.has(id))) want++;
  ok(r.start===want && r.fix==='L:ב', `Veis hole: reads to ${SEQ[k].id} but not Veis: placed at ${SEQ[r.start].id}, fix ${r.fix} ("${r.line}")`);
  ok(/mixes up Veis/.test(r.line), `Veis hole: the sentence does not name the fix: "${r.line}"`);
  const B = boy('Veis hole at '+SEQ[k].id); Y.placeApply(B.S, r.start, 1, r.fix);
  ok(Y.today(B.S, 2).repair && Y.today(B.S, 2).repair.id==='L:ב' && C.at(B.S)===r.start, `Veis hole: his first day is not the Veis repair (${JSON.stringify(Y.today(B.S,2).repair)})`);
  ok(r.n < 200, `Veis hole: ${r.n} items`); PLACE5B++; }
// (4b) a boy who reads nothing yet: it ends after his first 3 cards, kindly, at the first lesson
{ const r = placeRun(()=>false); ok(r.start===0 && r.n<=3, `reads nothing: ${r.n} cards, placed at ${r.start}`); PLACE5B++; }
// (4c) REVIEW 2026-12-18: a lone hole never moves him past what no card asked (a skill whose items all need the hole is not known)
for(const [k, gap, want] of [['ph:2','L:ו','ph:1'], ['n:endpasach','L:ך','n:kaf-sheva'], ['set:b1:3','N:kometz','n:kometz+pasach']]){ const kk = typeof k==='number' ? k : atId(k), knows = knowsBefore(kk);
  [...knows].filter(id => id===gap || (gap.startsWith('L:') && id.startsWith('B:'+gap.slice(2)) && !/^B:.\u05BC/.test(id))).forEach(id=>knows.delete(id));
  const r = placeRun(it=>pReads(knows,it)), w = typeof want==='number' ? want : atId(want);
  ok(r.start===w, `no ${gap}, reads to ${SEQ[kk].id}: placed at ${SEQ[r.start].id}, not ${SEQ[w].id} ("${r.line}")`); PLACE5B++; }
// (4d) a re-ask is never the very same card; a strong reader is done in at most 80 cards
{ const r = placeRun(it=>!['siddur','chumash'].includes(it.sec) || it.again);
  ok(r.seen.filter(x=>x.again).every(a => !r.seen.some(x=>!x.again && x.skill===a.skill && x.show===a.show)), 'a re-ask showed the same card again');
  for(const k of [atId('n:kubutz+shuruk'), atId('ch:0'), SEQ.length-1]){ const q = placeRun(it=>pReads(knowsBefore(k),it)); ok(q.n <= 95, `a boy who reads to ${SEQ[k].id} took ${q.n} cards (about 2 minutes: at most 95)`);   /* 90 until Part E (2026-12-20: four new ending rules, a card each); 80 until 2026-12-20; the 2.0 plan (LADDER.md) adds Part B sets and side-by-side lessons the checkup must each find (one card a set: skipping a set misplaced a boy weak in it, tried and reverted): 86 with steps 1-3 */ } PLACE5B++; }
// (5) starting earlier, by the grown-up's choice, before the hole: no repair (he meets Veis in its lesson)
{ const B = boy('Earlier start'); Y.placeApply(B.S, 1, 1, 'L:ב'); ok(!Y.today(B.S, 2).repair, 'a start before the hole still repairs it first'); }

/* 6. a boy placed at the Nekudos Tower walks to the end */
{ const B = boy('Placed at the Tower'), first = SEQ.findIndex(s=>s.id==='n:kometz+pasach');
  SEQ.slice(0, first).forEach(s => (s.teaches||[]).concat(s.beats||[]).forEach(id => B.knows.add(id)));
  Y.placeApply(B.S, first, 1); ok(C.at(B.S)===first, 'Tower boy: placement not applied');
  run(B, 120); ok(done(B), 'Tower boy did not finish: ' + B.log.filter(x=>x.endsWith('-')).slice(0,4).join(' '));
  ok(B.log.length <= SEQ.length-first+3, `Tower boy took ${B.log.length} days for ${SEQ.length-first} lessons`);
  ok(!B.days.some(x=>{ const q = SEQ.find(y=>y.id===x.id); return q && q.u<=2; }), 'Tower boy was sent back to a letter lesson he knows'); }

let CHN = 0;
// THE CHUMASH LISTS (ITEMS, for the Chumash land, PROMPT 5b): every item is an exact run of words of a pasuk as the live chumash
// step prints it (brain.js PASUK: checked mark by mark against the printed page), letter, nekudah, dagesh and maqaf; and its sound
// is the pasuk's, word for word, but for how a doubling dagesh is spelled (ham-ma-yim / ha-ma-yim: the same reading). Never from memory.
{ const fs = require('fs'), src = fs.readFileSync(P('brain.js'), 'utf8'), m = src.match(/const PASUK = (\[[\s\S]*?\]\]);/), CH = Object.assign({}, require(P('course-items.js')).CHUMASH || {}, require(P('course-items.js')).CHUMASH_NEXT || {});   // the ready-not-on-the-road lessons too
  // and what the boy really sees in the Chumash Hall: every list of every lesson in the land, the guide's model (I do) too
  C.SEQ.forEach((s, i) => { if(!/chumash/i.test((C.LANDS[s.u]||{}).name||'')) return; const L = C.lesson(i, {course:{at:i, v:2}}, 20000);
    CH['seen '+s.id] = {}; ['ido','wedo','youdo','check','check2'].forEach(k => { if(Array.isArray(L[k])) CH['seen '+s.id][k] = L[k].filter(x => x && x.show); }); });
  ok(!!m, 'brain.js PASUK found (the printed pesukim the chumash lists are checked against)');
  const NF = x => String(x).normalize('NFC'), dbl = x => x.replace(/(sh|ch|tz|[a-z])-\1/g, '-$1').replace(/ai-y/g, 'a-y');
  const PS = m ? new Function('return ' + m[1])().map(([he, say]) => ({w: NF(he).split(' '), s: say.replace(/^[^:]*:[^:]*:\s*/, '').split(' ')})) : [];
  PS.forEach((p, i) => ok(p.w.length === p.s.length, 'pasuk ' + (i+1) + ': as many sounds as words'));
  Object.entries(CH).forEach(([lid, L]) => Object.entries(L).forEach(([k, xs]) => Array.isArray(xs) && xs.forEach(it => {
    CHN++; const w = NF(it.show).split(' '); let hit = null;
    for(const p of PS){ for(let i = 0; !hit && i + w.length <= p.w.length; i++) if(w.every((x, j) => x === p.w[i+j])) hit = {p, i}; if(hit) break; }
    ok(!!hit, 'chumash ' + lid + ' ' + k + ': ' + it.show + ' is an exact run of a pasuk as printed');
    if(hit) ok(dbl(hit.p.s.slice(hit.i, hit.i + w.length).join(' ')) === dbl(it.say), 'chumash ' + lid + ' ' + k + ': ' + it.show + ' sounds as the pasuk: ' + it.say + ' / ' + hit.p.s.slice(hit.i, hit.i + w.length).join(' ')); })));
  if(!Object.keys(CH).length) ok(C.SEQ.some(s => /^ch:|chumash/.test(s.id)), 'the chumash lists exist (CHUMASH in course-items.js, or the land in the course)'); }
console.log(fails ? `${fails} FAIL` : 'sim-system: all passed', `(${SEQ.length} lessons; never-errs ${A.log.length} days; ${PAIRS.length} look-alike boys, 6 forgetting boys, ${SEQ.length-1} placements, ${PLACE5B} exact-placement boys, a Tower boy, ${CHN} chumash items)`);
if(process.env.SIM_SWEEP) console.log(`sweep: ${SWEPT.n} skills forgotten and found again; never read again after their lesson (nothing to find): ${SWEPT.never.length?SWEPT.never.join(' '):'none'}`);
process.exit(fails ? 1 : 0);
