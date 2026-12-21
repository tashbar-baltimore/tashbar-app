// THE ONE SYSTEM, ITEMS (PROMPT B6, B9): every fixed item list is whole, readable with only what was taught, written
// the way a printed page writes it, sounded right, and clean. Run: node kriah-site/tests/check-items.js
'use strict';
const C = require('../public/course.js'), I = require('../public/course-items.js').ITEMS, T = require('../tools/item-check.js');
const {SEQ, need, can, knownAfter} = C;
let bad = 0; const fail = (id, k, x, why) => { bad++; if(bad<=80 || process.env.ALL) console.log('FAIL', id, k, x ? JSON.stringify(x.show)+' '+JSON.stringify(x.say) : '', '-', why); };
const LISTS = ['ido','wedo','youdo','check','check2'];
const words = s => s.split(/\s+/).filter(Boolean);
const NAMES = new Set(Object.values(C.NAME));
function readable(w, K){ if(!can(w, K)) return false; if(T.DOUBLE(w) && !K.has('dagesh')) return false; if(T.KAT.has(w) && !K.has('katan')) return false; return true; }
function printed(w){   // a word as a printed page writes it
  const cs = T.clusters(w), first = cs[0], last = cs[cs.length-1], why = [];
  if('בכפת'.includes(first.b) && !first.m.includes('\u05BC')) why.push('soft '+first.b+' at the start');
  if('גד'.includes(first.b) && !first.m.includes('\u05BC')) why.push(first.b+' with no dot at the start');
  cs.forEach((c,i)=>{ if(i<cs.length-1 && 'ךםןףץ'.includes(c.b)) why.push('end letter in the middle'); });
  if(cs.length>1 && 'כמנפצ'.includes(last.b)) why.push('not an end letter at the end');   /* a printed page ends a word with ך ם ן ף ץ, even with a nekudah (ךָ) */
  if(cs.length>1 && 'םןףץ'.includes(last.b) && /[\u05B0-\u05BB]/.test(last.m)) why.push('a nekudah under an end letter that never has one');
  if(cs.length>1 && last.b==='ה' && /[\u05B0-\u05BB]/.test(last.m) && !last.m.includes('\u05BC')) why.push('a Hei at the end with a nekudah (a printed page leaves it quiet)');
  if(last.b==='ך' && !/[\u05B0-\u05BB]/.test(last.m) && cs.length>1) why.push('bare Chaf at the end (a rebbe question)');
  /* a Ches or Ayin at the end after ee, ay, eh, o or oo always has its Pasach on a printed page (רוּחַ, not רוּח) */
  if(cs.length>1 && 'חע'.includes(last.b) && !/[\u05B0-\u05BB]/.test(last.m)){ const p = cs[cs.length-2], pp = cs[cs.length-3], nv = m => /[\u05B4\u05B5\u05B6\u05B9\u05BA\u05BB]/.test(m);
    if(nv(p.m) || (p.b==='ו' && /[\u05B9\u05BA\u05BC]/.test(p.m) && !/[\u05B0-\u05B8\u05BB]/.test(p.m)) || (p.b==='י' && !p.m && pp && nv(pp.m))) why.push('a bare '+last.b+' at the end after ee, ay, eh, o or oo (a printed page puts a Pasach under it)'); }
  return why; }
for(let i=0;i<SEQ.length;i++){ const s=SEQ[i], L=I[s.id], K=knownAfter(i);
  if(s.ear) continue;   // an ears-only lesson (Part D step 1): the grown-up says the words, no page
  if(!L){ fail(s.id,'','','no list'); continue; }
  const siddur = s.u>=8, need8 = siddur ? 4 : 8, need6 = siddur ? 4 : 6;
  if(L.youdo.length<need8) fail(s.id,'youdo',null,'only '+L.youdo.length+' you-do items');
  if(L.check.length<need6) fail(s.id,'check',null,'only '+L.check.length+' check items');
  if(L.check2.length<need6) fail(s.id,'check2',null,'only '+L.check2.length+' second-check items');
  const key = x => x.show+'|'+(x.ask||'');
  for(const k of LISTS){ const seen=new Set(); for(const x of L[k]||[]){ if(seen.has(key(x))) fail(s.id,k,x,'twice in one list'); seen.add(key(x)); } }
  if(!siddur){ const yd=new Set(L.youdo.map(key)); L.check.forEach(x=>{ if(yd.has(key(x)) && x.kind!=='name') fail(s.id,'check',x,'also in his you-do'); });
    const c1=new Set(L.check.map(key)); L.check2.forEach(x=>{ if(c1.has(key(x)) && x.kind!=='name') fail(s.id,'check2',x,'also in the first check'); }); }
  for(const k of LISTS) for(const x of L[k]||[]){
    if(!x.show || !x.say || !x.kind) { fail(s.id,k,x,'missing show/say/kind'); continue; }
    if(T.NAME_DIVINE.test(T.skel(x.show).replace(/ /g,''))) fail(s.id,k,x,'a holy name');
    if(x.kind==='name'){ x.show.split(/\s+/).forEach(c=>{ if(!K.has(c)) fail(s.id,k,x,'name of a letter not yet taught'); }); continue; }
    if(x.kind==='pick'){ if(!x.ask || !x.answer || !x.show.split(/\s+/).includes(x.answer)) fail(s.id,k,x,'pick needs ask and an answer on the screen');
      if(!readable(x.answer,K) && !K.has(x.answer)) fail(s.id,k,x,'the answer is not taught yet');
      if(/says/.test(x.ask) && !T.same(T.sound(x.answer), x.say)) fail(s.id,k,x,'pick sound is '+T.sound(x.answer));
      if(/is (.+)\?/.test(x.ask) && !NAMES.has(x.say)) fail(s.id,k,x,'pick name unknown'); continue; }
    for(const w of words(x.show)){ if(!readable(w,K)) fail(s.id,k,x,'uses something not yet taught: '+[...need(w)].filter(t=>!K.has(t)).join(' ')+(T.DOUBLE(w)&&!K.has('dagesh')?' doubling dot':''));
      if(x.kind!=='line' && x.kind!=='part') printed(w).forEach(why=>fail(s.id,k,x,why)); }
    const want = T.sound(x.show, {katan:T.KAT.has(x.show)});
    if(!T.same(want, x.say)) fail(s.id,k,x,'sounds like "'+want+'"');
    if(x.kind!=='real' && x.kind!=='line' && x.kind!=='part' && !T.clean(x)) fail(s.id,k,x,'a made-up item that is not clean');
    if(x.kind==='made' || x.kind==='row') x.say.split(' ').forEach((w,j,ws)=>{ const b=w.split('-').map(y=>y.replace(/[^aeiouw]+$/,'')); if(b.some((y,q)=>q>0 && y===b[q-1]) || (j>0 && w===ws[j-1])) fail(s.id,k,x,'two beats that sound alike side by side'); });
    if(x.kind==='real' && !x.mean) fail(s.id,k,x,'a real word needs its meaning');
  }
  // a chumash lesson: each of its pesukim, whole and exactly as course.js PESUKIM has it, in his you-do and in each check
  for(const n of (s.ps||[])){ const P = C.PESUKIM.find(p=>p.n===n); if(!P){ fail(s.id,'',null,'no pasuk 1:'+n+' in course.js'); continue; }
    for(const k of ['youdo','check','check2']) if(!L[k].some(x=>x.kind==='line' && C.nfc(x.show)===C.nfc(P.show) && T.same(x.say,P.say))) fail(s.id,k,null,'never reads Bereishis 1:'+n+' whole (as course.js has it)'); }
  // every new thing of the lesson is read in his you-do and in each check
  const lettersOnly = ![...K].some(t=>C.NEK[t]);   // Part A (LADDER.md): the letters alone; naming one or pointing to it is how he shows it
  for(const t of (s.n||[])){ const uses = x => x.kind==='name' ? lettersOnly && x.show.split(/\s+/).includes(t) : x.kind==='pick' ? lettersOnly && x.answer===t : words(x.show).some(w=>t==='dagesh'?T.DOUBLE(w):t==='katan'?T.KAT.has(w):need(w).has(t));
    for(const k of ['youdo','check','check2']) if(!L[k].some(uses)) fail(s.id,k,null,'never reads the new '+t); }
}
// THE BANK: extra items per skill, each readable at that skill's own lesson, printed, sounded, clean, and really holding the skill
const BANK = require('../public/course-items.js').BANK || {};
/* Closed endings come in Part D (LADDER land 7), after most beats. A bank item may close a word (בִּב) before then: the system's pool
   (system.js poolOf) gives an item only once every skill in it is taught, so it waits for Part D. Nothing else may come later. */
const LATER = new Set(['closed','sheva2','kaf-sheva']), LATER_ID = new Set([...LATER].map(x=>'RU:'+x));
for(const [id, xs] of Object.entries(BANK)){ const t = C.teachOf(id); if(t<0){ fail(id,'bank',null,'a skill the course does not teach'); continue; }
  const K = new Set([...knownAfter(t), ...LATER]), seen = new Set();
  for(const x of xs){ if(!x.show || !x.say || !x.kind){ fail(id,'bank',x,'missing show/say/kind'); continue; }
    if(seen.has(x.show)) fail(id,'bank',x,'twice'); seen.add(x.show);
    if(!C.skillsOf(x.show, x.kind).has(id)) fail(id,'bank',x,'does not hold the skill');
    if([...C.skillsOf(x.show, x.kind)].some(y=>{ const q=C.teachOf(y); return q<0 || (q>t && !LATER_ID.has(y)); })) fail(id,'bank',x,'holds a skill taught later');
    if(T.NAME_DIVINE.test(T.skel(x.show).replace(/ /g,''))) fail(id,'bank',x,'a holy name');
    for(const w of words(x.show)){ if(!readable(w,K)) fail(id,'bank',x,'uses something not yet taught'); printed(w).forEach(why=>fail(id,'bank',x,why)); }
    if(!T.same(T.sound(x.show), x.say)) fail(id,'bank',x,'sounds like "'+T.sound(x.show)+'"');
    if(x.kind!=='real' && !T.clean(x)) fail(id,'bank',x,'not clean');
    if(x.kind==='made' && /-[aeiou]/.test(x.say)) fail(id,'bank',x,'two vowel beats side by side');
    if(x.kind==='made'){ const b=x.say.split('-').map(y=>y.replace(/[^aeiouw]+$/,'')); if(b.some((y,q)=>q>0 && y===b[q-1])) fail(id,'bank',x,'two beats that sound alike side by side'); }
    if(x.kind==='real' && !x.mean) fail(id,'bank',x,'a real word needs its meaning'); } }
// THE CHUMASH LAND's lists (written ahead for SPINE, PROMPT 5b): read with everything the course teaches; every part is printed
// inside one of the pesukim word for word; a part never starts with a soft ב כ פ ת (it keeps the word before it, as the page does);
// every pasuk is a whole line; each list is long enough; nothing in a check is also in the other check.
const CH = require('../public/course-items.js').CHUMASH || {};
{ const KA = knownAfter(SEQ.length-1), lines = new Set(), all = [];
  for(const [id,L] of Object.entries(CH)) for(const k of LISTS) for(const x of L[k]||[]){ all.push([id,k,x]); if(x.kind==='line') lines.add(x.show); }
  const inLine = sh => [...lines].some(l => (' '+l+' ').includes(' '+sh+' ') || (' '+l.replace(/־/g,'־ ')+' ').includes(' '+sh.replace(/־/g,'־ ')+' '));
  for(const [id,k,x] of all){
    if(!x.show || !x.say || !['part','line'].includes(x.kind)){ fail(id,k,x,'a chumash item is a part or a line, with show and say'); continue; }
    if(T.NAME_DIVINE.test(T.skel(x.show).replace(/ /g,''))) fail(id,k,x,'a holy name');
    for(const w of words(x.show)) if(!readable(w.replace(/־/g,''),KA) && !w.split('־').every(y=>readable(y,KA))) fail(id,k,x,'uses something the course never teaches');
    if(x.kind==='part'){ if(!inLine(x.show)) fail(id,k,x,'not printed in any pasuk word for word');
      const f = T.clusters(words(x.show)[0])[0]; if('בכפת'.includes(f.b) && !f.m.includes('\u05BC')) fail(id,k,x,'starts with a soft '+f.b+' (keep the word before it)'); }
    if(x.kind==='line' && !/^Bereishis \d+:\d+$/.test(x.mean||'')) fail(id,k,x,'a pasuk names where it is (Bereishis 1:1)');
    if(!T.same(T.sound(x.show), x.say)) fail(id,k,x,'sounds like "'+T.sound(x.show)+'"'); }
  for(const [id,L] of Object.entries(CH)){ if(L.youdo.length<8) fail(id,'youdo',null,'only '+L.youdo.length);
    if(L.check.length<4 || L.check2.length<4) fail(id,'check',null,'a check needs 4+');
    const c1 = new Set(L.check.filter(x=>x.kind==='part').map(x=>x.show)); L.check2.forEach(x=>{ if(c1.has(x.show)) fail(id,'check2',x,'also in the first check'); }); } }
// WHAT THE SYSTEM BUILDS ITSELF (system.js poolOf: a lone beat for a B: skill, a beat for an N: skill): every such item, for every
// skill, at its own lesson and at the end, passes the same checks: sound, printed page (a dot on גּ דּ, never a soft ב כ פ ת or an
// end letter alone, never a lone וֹ), clean (no rude sound). A beat that cannot pass goes on NOT_ALONE in course-items.js.
{ const Y = require('../public/system.js'), CI = require('../public/course-items.js'), listed = new Set(), ids = new Set();
  Object.values(I).forEach(L=>LISTS.forEach(k=>(L[k]||[]).forEach(x=>listed.add(C.nfc(x.show)))));
  SEQ.forEach(s=>(s.teaches||[]).concat(s.beats||[]).forEach(x=>ids.add(x))); Object.keys(BANK).forEach(x=>ids.add(x));
  let built = 0;
  for(const id of ids){ const t = C.teachOf(id); if(t<0) continue;
    for(const at of [t+1, SEQ.length]) for(const x of Y.poolFor(id, at)){ if(x.kind!=='beat' || listed.has(C.nfc(x.show)) || (BANK[id]||[]).some(b=>b.show===x.show)) continue; built++;
      const cs = T.clusters(x.show), f = cs[0], why = [];
      if(!T.same(T.sound(x.show), x.say)) why.push('sounds like "'+T.sound(x.show)+'"');
      if('בכפת'.includes(f.b) && !f.m.includes('\u05BC')) why.push('a soft '+f.b+' alone');
      if('גד'.includes(f.b) && !f.m.includes('\u05BC')) why.push(f.b+' with no dot');
      if((f.m.match(/\u05BC/g)||[]).length>1) why.push('two dots');
      if(cs.length===1 && 'ךםןףץ'.includes(f.b)) why.push('an end letter alone');
      if(cs.length===1 && f.b==='ו' && !/[\u05B0-\u05B8]/.test(f.m)) why.push('a lone Vav with a dot (וֹ or וּ) or Kubutz');
      if(!T.clean(x)) why.push('not clean');
      if((CI.NOT_ALONE||[]).includes(C.nfc(x.show))) why.push('on NOT_ALONE but still built');
      why.forEach(w=>fail(id,'built@'+at,x,w)); } }
  console.log('ok   items the system builds itself: '+built+' checked'); }
// the reader itself, on words that break the beat rules (SPINE 2026-12-18: a doubled letter with a said Sheva closes the beat before it)
[['דִּבְּרוּ',"dib-b'roo"],['מְצַוְּךָ',"m'tzav-v'chaw"],['יְכַבְּדוּ',"y'chab-b'doo"],['לִבְּךָ',"lib-b'chaw"],['הַלְלוּ',"ha-l'loo"],['מִצְוָה','mitz-vaw'],
 ['מִדְבָּר','mid-bawr'],['אִמָּא','im-maw'],['צִוָּה','tziv-vaw'],['וַיְהִי','vai-hee']].forEach(([w,say])=>{ if(!T.same(T.sound(w), say)) fail('item-check.js','reader',{show:w,say},'sounds like "'+T.sound(w)+'"'); });
// the course's own words and siddur lines (course.js WORDS, PHRASES, MORE: warm-ups and repairs read them) sound as the reader works out
C.WORDS.concat(C.PHRASES, C.MORE, C.PESUKIM).forEach(x=>{ const want = T.sound(x.show, {katan:T.KAT.has(x.show)}); if(!T.same(want, x.say)) fail('course.js','words',x,'sounds like "'+want+'"');
  if(T.NAME_DIVINE.test(T.skel(x.show).replace(/ /g,''))) fail('course.js','words',x,'a holy name'); });
// every Kometz Katan word the reader knows (T.KAT) is one the course knows too, so the system counts it for the Kometz Katan lesson (REVIEW)
[...T.KAT].forEach(w=>{ if(!C.skillsOf(w,'real').has('RU:katan')) fail('course.js','KATAN',{show:w,say:''},'a Kometz Katan word course.js KATAN does not know'); });
Object.keys(I).forEach(id=>{ if(!SEQ.some(s=>s.id===id)) fail(id,'','','a list for a lesson the course does not have'); });
// a rule's example word is shown big on its teach card: only what was taught by the lesson that teaches the rule (REVIEW, ROOMS-WORLD: closed's מָשָׁל came 20 letters early)
Object.entries(C.RULES).forEach(([t,R])=>{ const i=C.SEQ.findIndex(L=>(L.n||[]).includes(t)); if(i<0||!R.ex) return; const K=C.knownBefore(i+1), miss=[...C.need(R.ex)].filter(x=>!K.has(x));
  if(miss.length) fail('course.js','RULES.'+t,{show:R.ex,say:''},'its example uses what is not taught by lesson '+i+': '+miss.join(' ')); });
// the rebbe's list (ITEMS-SPELLED.md) spells back every item as it is now (REVIEW 2026-12-17)
try { require('child_process').execFileSync(process.execPath, [__dirname+'/../tools/spell-items.js','--check'], {stdio:'pipe'}); }
catch(e){ bad++; console.log(String(e.stdout||'').trim() || 'FAIL ITEMS-SPELLED.md check did not run'); }
// PICTURES-TRUE (PROMPT seat 3, 2026-12-18): no Hebrew he has not been taught, pictures included. Every picture the site uses has a
// row in tests/picture-hebrew.js (the Hebrew it shows, looked at by eye); a memory picture is first shown in the lesson that teaches
// its letter or nekudah, so everything in it must be taught by then (lesson 1's Kometz picture showed a Mem, taught in lesson 17).
{ const PH = require('./picture-hebrew.js'), dup = PH.none.filter(f=>PH.hebrew[f]);
  const used = [...new Set(require('../tools/site-art.js').used.filter(f=>f.endsWith('.webp')).map(f=>f.slice(0,-5).replace(/-\d$/,'')))];
  used.forEach(f=>{ if(!PH.hebrew[f] && !PH.none.includes(f)) fail('picture', f, '', 'not in tests/picture-hebrew.js: look at it and write the Hebrew it shows'); });
  dup.forEach(f=>fail('picture', f, '', 'both "none" and with Hebrew in tests/picture-hebrew.js'));
  const PG = require('../public/pegs.js').KriahPegs; let n = 0;
  [['letters'],['neks']].forEach(([g])=>Object.entries(PG[g]).forEach(([key,p])=>{ if(!p.pic) return; n++; const h = PH.hebrew[p.pic];
    if(!h){ fail('pegs.js', key, '', p.pic+' has no row in tests/picture-hebrew.js'); return; }
    if(JSON.stringify(p.heb) !== JSON.stringify(h)) fail('pegs.js', key, '', 'its heb '+JSON.stringify(p.heb)+' is not what the table says '+p.pic+' shows: '+JSON.stringify(h));
    const at = C.teachOf(C.sid(key)), late = h.filter(t=>!(C.teachOf(C.sid(t)) <= at));
    if(late.length) fail('pegs.js', key, '', p.pic+' shows '+late.join(' ')+', not taught by lesson '+at+' where the picture is first shown'); }));
  // the plain letter a picture washes out to keeps its dagesh or its Shin/Sin dot (a learned Beis must never look like Veis)
  ['בּ','כּ','פּ','תּ','שׁ','שׂ'].forEach(c=>{ const g = (PG.letters[c].svg.match(/<g class="glyph ghost">.*?<\/g>/)||[''])[0];
    if(!/<circle /.test(g)) fail('pegs.js', c, '', 'its picture washes out to the letter without its dot'); });
  // the look-alike nekudos card (quest.js twins) draws each nekudah under a Mem (Shuruk in a Vov): that letter must be taught by then
  C.SEQ.forEach((sq,i)=>{ if(!sq.n) return; (C.lesson(i,null,20000).meet||[]).forEach(m=>{ if(!m.twins || !m.twins.length || !C.NEK[m.t]) return;
    m.twins[0].slice(0,2).forEach(x=>{ const on = x==='shuruk' ? 'ו' : 'מ'; if(C.teachOf(C.sid(on)) > i) fail(sq.id, 'twins', '', 'the look-alike card draws '+x+' on '+on+', taught after lesson '+i); }); }); });
  if(!bad) console.log('ok   pictures: '+used.length+' the site uses, each with its Hebrew written down; '+n+' memory pictures show only what is taught by their lesson'); }
// PRACTICE: the look-alike drill ("Which one is Veis?") made for every lesson and every taught pair: both on the screen, both taught, named and sounded right
{ let n = 0; const b0 = bad; SEQ.forEach((sq,i)=>{ if(!i) return; const K0 = C.knownBefore(i), S = {course:{at:i, v:2}, sys:{}};
    const sets = C.TWINS.filter(t=>K0.has(t[0])&&K0.has(t[1])).map(t=>C.drill(S, K0, 0, {t:t[0], twins:[t]})).concat([0,1,2,3,4,5,6,7,8,9].map(d=>C.drill(S, K0, d, null)));
    sets.forEach(xs=>xs.forEach(x=>{ n++; const two = x.show.split(/\s+/), f = m => { console.log('FAIL '+sq.id+' drill '+x.show+' / '+x.ask+': '+m); bad++; };
      if(two.length!==2 || !two.includes(x.answer)) f('the answer is not one of the two');
      two.forEach(w=>{ if(!readable(w,K0) && !K0.has(w)) f(w+' is not taught before this lesson'); });
      if(/says/.test(x.ask) && !T.same(T.sound(x.answer), x.say)) f('sound is '+T.sound(x.answer));
      if(/is (.+)\?/.test(x.ask) && !NAMES.has(x.say)) f('name unknown'); })); });
  if(bad === b0) console.log('ok   look-alike drills: '+n+' cards over every lesson and taught pair, both on the screen, taught, named and sounded right'); }
// LESSON-POLISH: a rule's lines (its meet card and the grown-up's strip, on the boy's screen) show only Hebrew taught by its lesson
{ let n = 0; const b0 = bad; SEQ.forEach((sq,i)=>{ (sq.n||[]).forEach(t=>{ const r = C.RULES[t]; if(!r) return; n++;
    ([r.line,r.hint,r.name,r.ex].join(' ').match(/[\u05D0-\u05EA\u05B0-\u05C7]+/g)||[]).forEach(w=>{ if(!can(w, knownAfter(i))) { console.log('FAIL '+sq.id+' rule '+t+': '+w+' is not taught by lesson '+i); bad++; } }); }); });
  if(bad === b0) console.log('ok   rule lines: '+n+' rules, every Hebrew word in them taught by their lesson'); }
if(bad){ console.log(bad+' problems'); process.exit(1); } console.log('ok   chumash lists (ahead of the land): '+Object.keys(CH).length+' lessons'); console.log('ok   every item list: '+SEQ.length+' lessons, whole, taught-only, printed-page, sounded, clean; bank: '+Object.keys(BANK).length+' skills, '+Object.values(BANK).flat().length+' items');
