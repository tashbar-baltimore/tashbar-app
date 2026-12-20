/* THE ONE SYSTEM, its core (SPINE seat): made-up boys walk the whole course in Node, day by day.
   node kriah-site/tests/spine.test.js     (also run by tests/run.js)
   PROOF's fuller simulation (tests/sim-system.js) builds on this. Made-up boys only. */
'use strict';
const path = require('path'), P = f => path.join(__dirname, '../public', f);
const C = require(P('course.js')), Y = require(P('system.js'));
let fails = 0; const ok = (c, m) => { if(!c){ fails++; console.log('FAIL', m); } };

/* a made-up boy. He learns each skill the day its lesson (or its repair lesson) teaches it.
   o.wrong(id, d, B): a look-alike code (TWIN:..|.. or NTWIN:..|..) when he misreads that skill that day, else null. */
function boy(name, o){ o = o || {}; return {name, S:{}, learned:new Set(), o, repairs:[], log:[], miss:{}, back:{}}; }
function reads(B, it, d){ for(const id of C.skillsOf(it.show, it.kind)){ if(!B.learned.has(id)) return {ok:false, code:null};
    const c = B.o.wrong && B.o.wrong(id, d, B); if(c) return {ok:false, code:c, id}; } return {ok:true}; }
const steps = L => [['w', L.review], ['l', L.youdo], ['l', L.words], ['c', L.check]];
function day(B, d){ const plan = C.next(B.S), L = C.lesson(plan, B.S, d); if(!L) return null; C.begin(B.S, L.id);
  const rep = typeof plan==='string', t = rep ? C.teachOf(plan.slice(4)) : plan, upTo = rep ? t+1 : plan+1;
  (rep ? [plan.slice(4)] : (C.SEQ[plan].teaches||[]).concat(C.SEQ[plan].beats||[])).forEach(id => { B.learned.add(id); if(rep && B.o.repaired) B.o.repaired(id, d, B); });
  [].concat(L.ido||[], L.wedo||[]).forEach(it => ok(usesOnly(it, upTo), `${B.name} d${d} ${L.id}: model ${it.show} uses a skill not yet taught`));
  (L.review||[]).forEach(it => { const w = it.why; if(w && B.miss[w]!=null && B.back[w]==null) B.back[w] = d; });   // the gap came back
  if(rep && B.miss[plan.slice(4)]!=null && B.back[plan.slice(4)]==null) B.back[plan.slice(4)] = d;
  let score = 0, total = 0;
  for(const [ph, xs] of steps(L)) for(const it of xs||[]){
    ok(usesOnly(it, ph==='w' ? (rep ? t : plan) : upTo), `${B.name} d${d} ${L.id} (${ph}): ${it.show} uses a skill not yet taught`);
    const r = reads(B, it, d); C.mark(B.S, it.show, r.ok, {day:d, src:ph==='w'?'w':'l', kind:it.kind, answer:it.answer, code:r.code});
    if(r.id && B.miss[r.id]==null) B.miss[r.id] = d;
    if(ph==='c'){ total++; if(r.ok) score++; }
    if(!r.ok) C.mark(B.S, it.show, reads(B, it, d).ok, {day:d, hint:true, kind:it.kind, answer:it.answer});   // after "fix it" he reads it again (with a hint)
  }
  const res = C.finish(B.S, plan, score, total, d); if(res.repair) B.repairs.push({d, id:plan.slice(4), pass:res.pass});
  B.log.push(`${d}:${L.id}:${score}/${total}:${res.pass?'P':'-'}`); return res; }
const usesOnly = (it, upTo) => [...C.skillsOf(it.show, it.kind, it.answer)].every(id => { const t = C.teachOf(id); return t >= 0 && t < upTo; });
const run = (B, days) => { for(let d=1; d<=days && !finished(B); d++) day(B, d); return B; };
function finished(B){ return  !!(B.S.course && B.S.course.done && B.S.course.done[C.SEQ[C.SEQ.length-1].id] != null); }

/* 1. the map: every lesson but a gate teaches something; every skill taught has one lesson; every taught skill is read in its lesson */
C.SEQ.forEach(s => { if(!s.check && !s.words && !s.ear) ok((s.teaches||[]).length, `${s.id} teaches no skill`); (s.teaches||[]).forEach(id => ok(C.teachOf(id)===s.i, `${id} is taught in two lessons`)); });   /* s.words (LADDER Part B "First real words"): real words only, nothing new */

/* 2. a boy who never errs walks all 62 lessons, one a day, with no repair */
const A = run(boy('Never-errs'), 120);
ok(finished(A), 'Never-errs did not finish the course: ' + A.log.filter(x=>x.endsWith('-')).slice(0,5).join(' '));
ok(!A.repairs.length, 'Never-errs got a repair lesson');
ok(A.log.length === C.SEQ.length, `Never-errs took ${A.log.length} days for ${C.SEQ.length} lessons (a lesson failed: ${A.log.filter(x=>x.endsWith('-')).slice(0,3).join(' ')})`);

/* 3. a boy who mixes Beis/Kaf and Daled/Reish: once Kaf (and Reish) are taught, he reads the older letter as its look-alike,
   until the repair lesson of that letter. The grown-up taps which look-alike he said. The gap comes back within 3 days and is repaired. */
const PAIRS = {'L:בּ':['L:כּ','TWIN:בּ|כּ'], 'L:ד':['L:ר','TWIN:ד|ר']}, sortKey = (a,b) => [a,b].sort().join('|');
const Bm = boy('Mixer', {wrong:(id, d, B) => { const p = PAIRS[id]; return p && B.learned.has(p[0]) && !B.fixedMix?.has(id) ? 'TWIN:'+sortKey(...p[1].slice(5).split('|')) : null; },
  repaired:(id, d, B) => { (B.fixedMix = B.fixedMix || new Set()).add(id); }});
run(Bm, 250);
Object.keys(PAIRS).forEach(id => { ok(Bm.miss[id]!=null, `Mixer: ${id} never slipped (test boy is wrong)`);
  ok(Bm.repairs.some(r=>r.id===id), `Mixer: ${id} slipped but got no repair lesson (${Bm.repairs.map(r=>r.id)})`);
  ok(Bm.back[id]!=null && Bm.back[id]-Bm.miss[id] <= 3, `Mixer: ${id} first missed day ${Bm.miss[id]}, came back day ${Bm.back[id]}`); });
ok(finished(Bm), 'Mixer did not finish after his repairs: ' + Bm.log.slice(-4).join(' '));

/* 3b. a boy who forgets Kometz 10 days after he meets it (he says Pasach) until its repair lesson (2.0 plan: Kometz comes after the letters) */
const KD = C.teachOf('N:kometz');
const Bf = boy('Forgets-Kometz', {wrong:(id, d, B) => id==='N:kometz' && d>=KD+10 && !B.fixedK ? 'NTWIN:kometz|pasach' : null, repaired:(id, d, B) => { if(id==='N:kometz') B.fixedK = 1; }});
run(Bf, 250);
ok(Bf.repairs.some(r=>r.id==='N:kometz'), 'Forgets-Kometz: no Kometz repair: ' + Bf.repairs.map(r=>r.id));
ok(Bf.back['N:kometz']!=null && Bf.back['N:kometz']-Bf.miss['N:kometz'] <= 3, `Forgets-Kometz: missed day ${Bf.miss['N:kometz']}, came back day ${Bf.back['N:kometz']}`);
ok(finished(Bf), 'Forgets-Kometz did not finish: ' + Bf.log.slice(-4).join(' '));

/* 4. two runs give the same items (nothing random) */
const a1 = run(boy('Twin-1'), 30).log.join(), a2 = run(boy('Twin-2'), 30).log.join(); ok(a1===a2, 'two runs differ');
const L1 = JSON.stringify(C.lesson(12, {}, 7)), L2 = JSON.stringify(C.lesson(12, {}, 7)); ok(L1===L2, 'same boy, same day, different items');

/* 5. placement: a boy who reads every letter and Kometz but no other nekudah starts where Pasach comes (2.0 plan: with Kometz) */
const K = boy('Letters-only'); const knowsL = id => /^L:/.test(id) || id==='N:kometz' || /^B:.ָ/.test(id) || /^B:..ָ/.test(id) || id==='RU:closed' || /^TW:/.test(id);   // he reads every letter: he tells the look-alikes apart
const P0 = Y.placeStart(); let it = Y.placeItem(P0); for(let n=0; it && n<200; n++){ const r = [...C.skillsOf(it.show, it.kind, it.answer)].every(knowsL); it = Y.placeAnswer(K.S, P0, r, 1); }
const pr = Y.placeResult(P0); ok(pr.lesson && pr.lesson.id==='n:kometz+pasach', 'Letters-only placed at ' + (pr.lesson && pr.lesson.id));
Y.placeApply(K.S, pr.start, 1); ok(C.at(K.S)===pr.start, 'placement not applied');
ok(Y.state(K.S, 'L:בּ')==='once', 'a letter before the start is not "right once": ' + Y.state(K.S, 'L:בּ'));
const w = C.lesson(C.next(K.S), K.S, 2).review; ok(w.length>0 && w.length<=Y.TUNE.warmMax, 'placed boy: warm-up has ' + w.length + ' items');

/* 6. solid and slipping, by the numbers */
const T = {}; [[1,1],[1,1],[2,1]].forEach(([d,r]) => Y.recordItem(T, 'בָּ', !!r, {day:d})); ok(Y.state(T,'B:בָּ')==='solid', 'right 3 times on 2 days is not solid');
const U = {}; [[1,1],[1,1],[1,1]].forEach(([d,r]) => Y.recordItem(U, 'בָּ', !!r, {day:d})); ok(Y.state(U,'B:בָּ')==='once', 'right 3 times on 1 day is solid');
const W = {}; [[1,1],[2,0],[3,1],[4,0]].forEach(([d,r]) => Y.recordItem(W, 'בּ', !!r, {day:d, kind:'name'})); ok(Y.state(W,'L:בּ')==='slipping', '2 of the last 4 wrong is not slipping');

if(process.env.SPINE_DEBUG){ console.log(Bm.repairs, Bm.miss, Bm.back, Bm.log.filter(x=>x.endsWith("-")).join(" ")); console.log(Bf.repairs, Bf.miss, Bf.back, Bf.log.filter(x=>x.endsWith("-")).join(" ")); }
// pointing to a letter ('k') and reading it never share an entry (SPINE 2026-12-18): 3 right points, 3 right reads on day 1, 1 read on day 2 = SOLID
{ const S = {}; for(let k=0;k<3;k++) Y.recordItem(S, 'בּ', true, {day:1, kind:'pick', answer:'בּ'}); for(let k=0;k<3;k++) Y.recordItem(S, 'בָּ', true, {day:1, kind:'beat'});
  Y.recordItem(S, 'בָּ', true, {day:2, kind:'beat'}); ok(Y.state(S, 'L:בּ')==='solid', 'reads after 3 points: '+JSON.stringify(Y.hist(S, 'L:בּ'))+' is '+Y.state(S, 'L:בּ'));
  const T = {}; for(let k=0;k<3;k++) Y.recordItem(T, 'בָּ', true, {day:1, kind:'beat'}); for(let k=0;k<3;k++) Y.recordItem(T, 'בּ', true, {day:1, kind:'pick', answer:'בּ'});
  ok(Y.hist(T, 'L:בּ').filter(x=>x[3]!=='k').reduce((n,x)=>n+(x[4]||1),0)===3, 'points after 3 reads must not count as reading: '+JSON.stringify(Y.hist(T, 'L:בּ'))); }
// LADDER section 1 (aloud, whisper, think): a Part B lesson whose you-do names he tapped on more than a third of the cards comes back
{ const i = C.SEQ.findIndex(x=>x.id==='set:b1:2'), mk = () => { const S={}; C.at(S); Y.placeApply(S, i, 1); S.sys.now = {id:'set:b1:2', right:Object.fromEntries(C.SEQ[i].teaches.map(x=>[x,1]))}; return S; };   /* every new beat read right today */
  const L = C.lesson(i, mk(), 5); ok(L.names===true && C.lesson(0, {}, 5).names===false, 'names under the letters: in the Kometz-Pasach sets only');
  const a = mk(), ra = C.finish(a, i, L.check.length, L.check.length, 5, {whisper:true}), b = mk(), rb = C.finish(b, i, L.check.length, L.check.length, 5, {whisper:false});
  ok(!ra.pass && ra.why && ra.why.whisper && rb.pass, 'still at whisper: the lesson comes back; at think: he moves on ('+JSON.stringify(ra.why)+' / '+rb.pass+')'); }
console.log(fails ? `${fails} FAIL` : 'spine: all passed', `(never-errs ${A.log.length} days; mixer ${Bm.log.length} days, ${Bm.repairs.length} repairs; forgets-Kometz ${Bf.log.length} days, ${Bf.repairs.length} repairs)`);
process.exit(fails ? 1 : 0);
