/* Kriah site: the screens. The practice screens are the same as the one-page tool
   (docs/kriah/index.html); around them: sign-in, "my boys", and "my class". */
(function(){
"use strict";
const {Brain, STEPS, STEP, HOLES, N, twinsOf, ntwinsOf, key} = window.KriahBrain;
const LINEY = ['phrase','line','pasuk'];   // read as a whole line: shown in the line size, marked by mistakes
const escH = t => esc(t).replace(/\u05BE/g, '\u05BE\u2060');   // words joined by a Makaf never break onto two lines
const Store = window.KriahStore, Voice = window.KriahVoice, Game = window.KriahGame, Stage = window.KriahStage;
const today = () => { const d=new Date(); return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5); };
let who = '', BID = null, K = null, saveT = null, BOY = null;

/* ---- royal ranks: earned by finishing whole parts of the ladder, never lost ---- */
const RANKS = [
  {name:"King's Guest", steps:[]},
  {name:'Gatekeeper',    steps:['ear','let','nek'],              why:'knows every letter and nekudah'},
  {name:'Palace Guard',  steps:['beat','two','closed'],          why:'puts sounds together'},
  {name:'Captain of the Guard', steps:['sheva','long','siddur'],        why:'reads whole words'},
  {name:'Royal Advisor', steps:['sheva2','vav','yud','quiet','chataf','dagesh','endpasach','katan'], why:'knows the reading rules'},
  {name:'Prince of the Kingdom', steps:['phrase','line'],                why:'reads the siddur and the chumash smoothly'}];
/* the course (course.js) also gives ranks: each rank is a land finished (lessons, not checkup steps) */
const RANK_LAND = [null, 2, 5, 6, 7, 9];   /* PROMPT 5b: Prince = the Chumash Hall passed (the siddur and the chumash, smoothly) */   // Gatekeeper: the Golden Gate (the whole Alef-Beis); Palace Guard: every nekudah; Captain: the Bridge (long words); Advisor: the Secret Rooms; Prince: the Siddur Hall
function courseRank(K){ const C = window.KriahCourse; if(!C) return {r:0, left:0}; const at = Math.max(C.at(K.S)||0, (K.S.course&&K.S.course.at)||0),   /* at() stops at the last lesson; after the last land is passed course.at is past it (PROOF: else no boy ever became Prince) */ endOf = u => C.SEQ.reduce((e,x,i)=>x.u===u?i:e, -1);
  let r = 0; for(let i=1;i<RANK_LAND.length;i++){ if(at > endOf(RANK_LAND[i])) r = i; else break; }
  return {r, left: RANK_LAND[r+1]!=null ? endOf(RANK_LAND[r+1]) + 1 - at : 0}; }
function rankOf(K){   // THE ONE SYSTEM, one ladder (PROMPT B7): a rank is lands of the course passed, nothing else (a rank once earned stays)
  const c = courseRank(K), r = Math.max(c.r, K.S.rank||0), nx = RANKS[r+1];
  return {i:r, name:RANKS[r].name, next:nx?nx.name:null, left: !nx ? 0 : c.r>=r ? c.left : 0, unit:'lesson'}; }
/* the rank badge always shows where he is on the ladder, so a child sees which rank is higher */
const crown = n => { const i=Math.max(0,RANKS.findIndex(r=>r.name===n));
  return `<span class="rank" title="Rank ${i+1} of ${RANKS.length}">&#9819; ${esc(n)} <span class="pips" aria-label="rank ${i+1} of ${RANKS.length}">${RANKS.map((r,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</span><small>${i+1} of ${RANKS.length}</small></span>`; };

/* ---- saving: practice is saved a moment after each tap, and at once at the end ---- */
function moveOf(K){ const W=K.S.weeks||{}, ks=Object.keys(W).map(Number).sort((a,b)=>a-b); if(ks.length<2) return 'new';
  const last=ks[ks.length-1], from=ks.find(k=>k>=last-3); return (W[last].steps>W[from].steps || W[last].solid-W[from].solid>=5 || (W[last].lessons||0)>(W[from].lessons||0)) ? 'moving' : 'steady'; }
/* he has begun: a checkup, or a course lesson passed (most boys start at lesson 1 with no checkup; ROOMS-WORLD, goal 3) */
const begun = s => !!s && (!!s.checkup || (s.lessons||0) > 0);
/* the rebbe's group lesson reads only what every boy in the group was taught before his lesson of today (REVIEW 2026-12-17);
   a summary saved before the course (no 'at') leaves the old lists as they were */
function groupKnown(g){ const C=window.KriahCourse, ats=g.map(b=>b.summary&&b.summary.at).filter(x=>typeof x==='number'); return C&&ats.length ? C.knownBefore(Math.min(...ats)) : null; }
function summaryOf(K){
  const H = K.holes(), st = id => K.status(id), tried = K.BANK.filter(i=>K.S.items[i.id]&&K.S.items[i.id].h.length);
  const cur = STEPS.find(sp=>!K.stepDone(sp.id));
  // the top gaps, with what the rebbe's group lesson needs (lesson.js): the look-alike pair, the piece, the rule
  const keep = h => Object.fromEntries(Object.entries({type:h.type, t:h.t, where:h.where||'', a:h.a, b:h.b, nek:h.nek, cue:h.cue, item:h.item, step:h.step}).filter(([,v])=>v!==undefined&&v!==null));
  return { top: H.slice(0,3).map(keep),
    step: cur ? cur.name : 'All steps done', stepId: cur ? cur.id : null,
    ...(()=>{ const C=window.KriahCourse; if(!C) return {}; if(K.S.fromOld) return {lesson: 'Finding his place (the checkup)', lessons: 0};   /* a boy from the live site not placed yet: no 'at', so his rebbe's group lesson is not cut to Alef (REVIEW) */
  const L=C.SEQ[C.at(K.S)]; return {land: C.LANDS[L.u].name, lesson: L.t, at: C.at(K.S), lessons: Object.keys((K.S.course||{}).done||{}).length}; })(),
    g: tried.filter(i=>['FAST','KEPT'].includes(st(i.id))).length, y: tried.filter(i=>st(i.id)==='RIGHT').length,
    r: tried.filter(i=>st(i.id)==='LEARNING').length, sessions: K.S.sessions||0, best: K.S.best||0,
    checkup: !!K.S.checkupDone, day: today(), rank: rankOf(K).name, shield: (window.KriahHeart && KriahHeart.shield(K.S) || [null])[0],
    // for the principal's page: signs worth checking, and whether he is moving (from the weekly snapshots)
    signs: window.KriahReport ? window.KriahReport.signs(K, today()).map(x=>x.t) : [], move: moveOf(K),
    // for the parent's card (BLUEPRINT, the parent: one card per child, his week, one thing to do at home): the days he read in the last 7, and tonight's 2 minutes for his top gap
    week: ((K.S.heart||{}).days||[]).filter(d => d > today()-7).length, home: H[0] && H[0].tonight ? String(H[0].t)+(H[0].where?' ('+H[0].where+')':'')+'. '+(H[0].cue?'What to look for: '+H[0].cue+' ':'')+H[0].tonight : '' };
}
function save(now){
  if(!BID || !K) return; clearTimeout(saveT);
  const bid = BID, k = K;
  const go = () => Promise.all([Store.putState(bid, k.S), Store.putSummary(bid, summaryOf(k))]).then(()=>setSaved(true), e=>setSaved(false, e));
  if(now) return go(); saveT = setTimeout(go, 1500);
}
function setSaved(ok, e){ const el=document.getElementById('saved'); if(el) el.textContent = ok ? '' : 'Not saved yet: '+(e&&e.message||'no connection')+'. It will try again.';
  if(!ok) setTimeout(()=>save(true), 8000); }
addEventListener('pagehide', ()=>{ if(saveT){ clearTimeout(saveT); save(true); } });
async function openBoy(b, then){ who = b.name; if(window.KKSay) KKSay.name(b.name); BID = b.id; BOY = b; if(!Gate) app.innerHTML = '<section class="panel"><p>Opening...</p></section>';
  const [S] = await Promise.all([Store.getState(b.id), Voice.supported() ? Voice.enable() : null]);   // the microphone: his voice lights the gate (nothing is saved by it)
  K = Brain(S); fromOld(); (then||front)(); }
/* a boy who practiced on the site before the course (live until the one system): no course record, but an old one. He is not sent back to Alef:
   his golden door and the grown-up's gold button open placement ("Find his place") until it ends (REVIEW, tonight's goal 4: nothing live is lost). */
function fromOld(){ const S=K.S; if(!S.course && !S.fromOld && (S.checkupDone || (S.sessions||0)>0 || Object.keys(S.items||{}).length)){ S.fromOld=1; save(true); } }
/* ---- the front door (gate.js): every day starts at the Royal Gate, then the courtyard ---- */
const Gate = window.KriahGate;
function front(){ if(window.KriahHeart) KriahHeart.apply(K.S); if(!Gate) return home(); const w=K.S.withToday;
  if(w && w.day===today()) return court();
  const auto = picked; picked = false;   // he already tapped his name on the readers' gate: it opens by itself
  Gate.gate({name:who||'Yanky', fresh:!(window.KriahCourse?KriahCourse.at(K.S):0), auto, onOpen:()=>{ K.S.withToday={day:today(), who:roleWho()}; save(true); court(); }}); }
let picked = false;
const roleWho = () => { let r=''; try{ r=localStorage.getItem('kriah:role')||''; }catch(e){} return ({parent:'Abba', rebbe:'My rebbe', tutor:'A tutor', family:'A big brother'})[r] || 'Someone else'; };
function court(won){ if(!Gate) return home(); app.innerHTML=''; const w=K.S.withToday||{}, r=Gate.WHO.find(x=>x[0]===w.who)||Gate.WHO[0], R=rankOf(K), done=K.S.checkupDone;
  const cr = courseRank(K).r, rose = cr > (K.S.rank||0); if(rose){ K.S.rank = cr; save(true); }   // a rank from the course is celebrated here; one from practice on the reward screen
  const CL = window.KriahCourse, L = CL.SEQ[CL.at(K.S)], land = CL.LANDS[L.u];
  // today's new letters and nekudos, in Hebrew, on the gold door: a boy who cannot read English still sees what he will learn (WORLD-PLAN section 8)
  const nk = (L.n||[]).find(t => CL.NEK[t] || t==='cholamvav'), mk = nk ? (nk==='shuruk' ? 'וּ' : nk==='cholamvav' ? 'וֹ' : CL.NEK[nk][0]) : '', lt = (L.n||[]).filter(t => CL.NAME[t]);
  const heb = lt.length ? lt.map(t => mk && !/^(shuruk|cholamvav)$/.test(nk) ? t+mk : t).join(' ') : mk ? (/^(shuruk|cholamvav)$/.test(nk) ? 'מ'+mk : 'מ'+mk) : '';
  Gate.courtyard({rank:crown(R.name), read: L.t, heb, land: land.id, rose, won:!!won,
    line: rose ? (window.KriahHeart ? KriahHeart.rankLine(K.S, who||'', R.name) : `${who||'You'} ${who?'is':'are'} now ${/^[AEIOU]/.test(R.name)?'an':'a'} ${R.name}!`) : won ? ((window.KriahHeart && KriahHeart.castle && KriahHeart.castle(K.S, today(), CL.at(K.S))) || `Great work today${who?', '+who:''}!`) : K.S.fromOld ? 'Show what you can read!' : (window.KriahCourse?KriahCourse.at(K.S):0) ? ((window.KriahHeart && KriahHeart.greet(K.S, today(), who||'')) || `Today: ${L.t}. ${land.line}`) : 'Your first lesson is ready. Today you start reading!',
    onGo: d => { if(d==='read') (K.S.fromOld ? placePage() : startCourse()); else if(d==='garden') Gate.garden({locked:gardenLocked(), onGo:g=>{ if(g==='court') court(); else if(g==='catch') catchPage(); else if(g==='build') buildPage(); else if(g==='race') race(); else if(g==='trace') tracePage(); else if(g==='listen'){ const E=['clap','first','blend'], n=K.S.earNext||0; K.S.earNext=(n+1)%3; save(true); startCourse(E[n]); } else pegsPage(); }});
      else if(d==='library'){ roomBack='court'; room(ROOMS.find(x=>x.id==='library')); } else if(d==='treasury'){ roomBack='court'; room(ROOMS.find(x=>x.id==='treasury')); } else if(d==='map') palace();
      else if(d==='grownups') home(); else startPage().catch(fail); }}); }
const app = document.getElementById('app');
const heb = s => esc(s).replace(/[\u0590-\u05FF][\u0590-\u05FF\s\/]*[\u0590-\u05FF]|[\u0590-\u05FF]/g, m=>'<bdi dir="rtl" class="hx">'+m+'</bdi>');
const esc = t => String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const name = () => esc(who || 'him');
function home(){
 const H = K.holes(), done = K.S.checkupDone || !!(K.S.course && Object.keys(K.S.course.done||{}).length);   /* WEEK W1: "He is just starting" has no checkup; once he passed a lesson, the page is his day and his map, not "Start the checkup" */
 app.innerHTML = `<section class="panel">
  ${(()=>{ const R=rankOf(K); return `<p style="margin:0 0 8px">${crown(R.name)}${R.next&&done?` <span class="muted">Next rank: <b>${esc(R.next)}</b>, ${R.left} ${R.unit||'step'}${R.left===1?'':'s'} to go</span>`:''}</p>`; })()}
  <h2>${K.S.fromOld?'A new course: find his place':done?'Ready for today':'Start with the checkup'}</h2>
  <p class="muted">${K.S.fromOld?`${who?name():'He'} practiced here before. A short checkup (about 10 minutes) finds where he starts, so he never goes back to the beginning.`:done?'About 10 minutes: a warm-up of what slipped, then his next lesson.':'About 10 minutes. It finds the lesson he should start with.'}</p>
  ${done?homeGame():''}
  <div class="row">${K.S.fromOld?`<button class="gold" data-go="check">Find his place</button>`:done?`<button class="gold" data-go="lesson">Today's lesson</button><button data-go="palace">The palace</button><button data-go="map">${name()}'s gap map</button>`:`<button class="gold" data-go="check">Start the checkup</button>`}</div>
  ${done&&H[0]?`<p style="margin-top:14px"><b>Working on now:</b> ${esc(H[0].t)} (${esc(H[0].where)})</p>`:''}
 </section>
 <section class="panel"><h3 style="margin-top:0">How it works</h3><ol class="how">
  <li>Sit next to him. He reads each one aloud.</li>
  <li>Tap <b>Right</b> as soon as he finishes, or tap what went wrong. Your tap also times him, so tap right away.</li>
  <li>Under each one you see what he should say.</li>
  <li>Every answer is saved on his page. It finds the gap from his answers and builds tomorrow from them.</li></ol>
  <h3>For parents: a good routine</h3><ol class="how">
  <li><b>Same time, same device, every day.</b> 10 minutes is enough. Daily matters more than long.</li>
  <li><b>Calm and kind.</b> A slip is information, not a failure. Say "Let's look again," never "No!"</li>
  <li><b>Tap what really happened,</b> even when he fixes it himself a moment later. That is how it finds the gap.</li>
  <li><b>Stop on a win.</b> If he is tired, tap "Stop for now"; it is saved.</li>
  <li><b>Once a week,</b> open his gap map and tap "Send to his rebbe."</li></ol>
  <div class="row"><button data-go="court">The courtyard</button><button data-go="boys">Back to my boys</button><button data-go="grownups">For grown-ups: ${name()}'s report</button><button class="plain" data-go="reset">Start over for ${name()}</button></div></section>`;
}
let RUN = null;
/* before the very first checkup: 30 seconds on how to sit with him */
function firstTime(go){
  app.innerHTML=`<section class="panel"><h2>Before you start (30 seconds)</h2><ol class="how big4">
   <li><b>Sit next to ${name()}.</b> He looks at the sky at the top. You tap the buttons under it.</li>
   <li><b>He reads each one aloud.</b> Under it you see what he should say.</li>
   <li><b>Tap Right the moment he finishes.</b> Your tap also times him, so tap right away.</li>
   <li><b>A slip? Tap what happened.</b> Say "Let's look again," never "No!"</li>
   <li><b>Every 8,</b> he stands up and moves for a few seconds. Do it with him.</li></ol>
   <p class="muted">The first time is a checkup: it finds where he is. Some will be hard for him. That is fine.</p>
   <div class="row"><button class="gold" id="fgo">Start</button><button data-go="home">Not now</button></div></section>`;
  document.getElementById('fgo').onclick=()=>{ K.S.introSeen=true; save(); go(); }; }
async function startRun(kind){
 if(kind==='check' && !K.S.introSeen && !K.S.checkupDone) return firstTime(()=>startRun(kind));
 const day = today();
 if(Store.mode==='cloud' && Store.records){   // every practice is recorded (agreed at sign-up), so reading needs the microphone; a device-only copy records nothing
   if(!await Voice.enable()) return micNeeded(()=>startRun(kind));
   Voice.on = true; micWatch(); }
 else Voice.on = false;
 if(kind==='check'){ const secs=K.checkup(); RUN={kind,day,secs,si:0,q:secs[0].items.map(id=>({id})),i:0,total:secs.reduce((n,s)=>n+s.items.length,0),n:0}; }
 else { const q=K.plan(day); RUN={kind,day,q,i:0,total:q.length,n:0}; }
 RUN.G = Game.Session(K, day, RUN.total);
 show();
}
/* today's lesson (course.js + quest.js): one quest in a land of the kingdom; every practice is recorded on a signed-in copy */
async function startCourse(ear){
  if(!ear && Store.mode==='cloud' && Store.records){ if(!await Voice.enable()) return micNeeded(()=>startCourse()); Voice.on = true; }
  else Voice.on = false;
  app.innerHTML = ''; const back = won => { Voice.cancel(); Voice.on = false; save(true); court(won===true); };
  const norm = x => String(x||'').normalize('NFC'), byShow = {}; K.BANK.forEach(i=>{ const k=norm(i.show); if(!byShow[k]) byShow[k]=i.id; });
  const record = (it, ok, ms, code) => { const id = byShow[norm(it.show)]; if(id) K.record(id, ok, ok?null:(code||'WRONG'), Math.round(ms), today(), 'course'); };
  const twins = it => { const i = K.ITEM[byShow[norm(it.show)]] || (() => { const ids = [...KriahCourse.skillsOf(it.show, it.kind, it.answer)];   // the look-alikes he might have said, in the checkup's words
      return {parts: ids.filter(x=>x.startsWith('L:')).map(x=>x.slice(2)), neks: ids.filter(x=>x.startsWith('N:')).map(x=>x.slice(2)).filter(k=>N[k])}; })();   // an item not in the checkup's bank: its letters and nekudos from the course's map
    const lab = o => `<bdi dir="rtl" lang="he">${esc(o)}</bdi> <small>${esc(it.kind==='name'||it.kind==='pick' ? (KriahCourse.NAME[o]||'') : (KriahCourse.V[o]||''))}</small>`;   // the letter and what it says, so a grown-up who reads no Hebrew can tap it (LESSONS)
    const KN = KriahCourse.knownAfter(KriahCourse.at(K.S)), taught = o => KN.has(o);   // only look-alikes he has been taught: he cannot say one he never learned (LESSONS seat)
    return i.parts.flatMap(p=>twinsOf(p).filter(t=>taught(t.o)).map(t=>({code:'TWIN:'+key(p,t.o), label:lab(t.o)}))).concat(i.neks.flatMap(k=>ntwinsOf(k).filter(t=>taught(t.o)).map(t=>({code:'NTWIN:'+key(k,t.o), label:esc(N[t.o].n)})))).slice(0,3); };   // the same item in the checkup's bank: the gap finder sees it
  window.KriahQuest.play({ear, S:K.S, day:today(), name:who||'', record, twins, save:n=>save(n), start:it=>Voice.start(it), clip:(it,m)=>keepClip(it,m), onDone:()=>{ if(window.KriahReport) KriahReport.snapshot(K, today()); back(true); }, onStop:()=>back()});   // the week-by-week report counts lessons (was after the old practice)
}
function nextSection(){ // checkup: move on, skipping a section whose foundation was mostly wrong
 while(++RUN.si<RUN.secs.length){ const s=RUN.secs[RUN.si]; if(!s.need||K.sectionOk(s.need)){ RUN.q=s.items.map(id=>({id})); RUN.i=0; return true; } RUN.total-=s.items.length; }
 return false;
}
function finish(){ lastWasCheck = RUN.kind==='check'; if(RUN.kind==='check'){ K.S.checkupDone=true; }   /* everyone starts at Alef: the checkup finds his gaps and sets his pace; it never skips a step */ K.S.sessions=(K.S.sessions||0)+1; window.KriahReport.snapshot(K, RUN.day); const RES = RUN.G ? RUN.G.finish() : null; save(true); RUN=null; app.innerHTML=""; Stage.gate(()=>{ Stage.off(); reward(RES); }); }
function show(){
 if(RUN.i>=RUN.q.length){ if(RUN.kind==='check'&&nextSection()) return show(); return finish(); }
 const step=RUN.q[RUN.i], it=K.ITEM[step.id], pct=Math.round(100*RUN.n/RUN.total);
 const sec = RUN.kind==='check'?RUN.secs[RUN.si].name:(step.why||'');
 Stage.on(); Stage.setCount(RUN.G&&RUN.G.g?RUN.G.g.right:0);
 if(step.teach && (step.teach.both||[step.id]).some(id=>pegFor(K.ITEM[id]))){ return teachPeg(step, pct, sec); }
 if(step.teach){ const both=(step.teach.both||[step.id]).map(id=>K.ITEM[id]);
  app.innerHTML=`<section class="panel teach flash"><div class="bar"><i style="width:${pct}%"></i></div><div class="top"><span>${esc(sec)}</span><span>Teach first (not scored)</span></div>
   <div class="big ${both.length>2||STEP[both[0].step].mean||!['let','nek','beat'].includes(both[0].step)?'word':''} ${LINEY.includes(both[0].step)?'line':''}">${both.map(i=>esc(i.show)).join('&nbsp;&nbsp;&nbsp;')}</div>
   <p class="should">${both.map(i=>'<b dir="rtl">'+esc(i.show)+'</b> = '+esc(i.say)).join(' &nbsp;·&nbsp; ')}</p>
   <p class="say">${esc(step.teach.cue||'')}</p><div class="row" style="justify-content:center"><button class="gold" id="tdone">Done, go on</button></div></section>`;
  Voice.cancel(); document.getElementById('tdone').onclick=()=>{ step.teach=null; show(); }; return; }
 const sp=STEP[it.step], isMean=!!sp.mean, isLine=it.step==='line'||it.step==='pasuk', isWord=!['let','nek','beat','ear'].includes(it.step), isEar=it.step==='ear';
 // what went wrong, in plain words, with an example from this very item
 const pairs = xs => [...new Map(xs.map(([a,b])=>[[a,b].sort().join('|'),a+' / '+b])).values()].slice(0,2).join(', ');
 const tw = it.parts ? pairs(it.parts.flatMap(p=>twinsOf(p).map(x=>[p,x.o]))) : '';
 const ntw = it.neks ? pairs(it.neks.flatMap(k=>ntwinsOf(k).map(x=>[N[k].n,N[x.o].n]))) : '';
 const first = it.parts && it.parts[0] || '';
 const L = (c,label,ex) => [c,label,ex];
 const slips = isMean?(it.step==='m4'?[L('ROOT','Picked the wrong root letters','He found other letters than the 3 root letters.'),L('MEANING','Found the root, not what it means','The letters were right; the meaning was missing.'),L('STUCK',"Didn't know",'He could not answer.')]
     :[L('READSLIP','Read the word wrong','So he could not know what it means.'),L('MEANING',"Read it right, didn't know the meaning",'The reading was fine; the meaning is what is missing.'),L('STUCK',"Didn't know",'He could not answer.')])
  : isLine?[L('SLIP','1 or 2 mistakes','Mostly smooth, with a slip or two.'),L('MANY','Many mistakes, or got stuck','He could not read it through.')]
  : isEar?[L('WRONG','Not right','He gave a different answer.')]
  : it.step==='let'?[tw&&L('TW','Mixed up a look-alike letter','Like '+tw+'. You will tap which one.'),L('WRONG','Said a different letter','Not a look-alike: another letter.'),L('STUCK',"Didn't know it",'He could not name it.')]
  : it.step==='nek'?[ntw&&L('NTW','Mixed up a look-alike nekudah','Like '+ntw+'. You will tap which one.'),L('WRONG','Said a different sound','Not a look-alike: another sound.'),L('STUCK',"Didn't know it",'He could not say it.')]
  : it.step==='beat'?[tw&&L('TW','Wrong letter sound','He read a look-alike letter: '+tw+'.'),ntw&&L('NTW','Wrong nekudah sound','He read a look-alike nekudah: '+ntw+'.'),L('BLEND','Said the 2 sounds apart, could not join them',"Like "+(first?first+'… ':'')+"then the nekudah, but not as one beat."),L('STUCK',"Didn't know it",'He could not read it.')]
  : [tw&&L('TW','Wrong letter','He read a look-alike: '+tw+'.'),ntw&&L('NTW','Wrong nekudah','He read a look-alike: '+ntw+'.'),
     L('GUESS','Said a different word he knows','He guessed from the look instead of reading the sounds.'),
     L('ORDER','Sounds in the wrong order','The right sounds, mixed up or backwards.'),
     L('BLEND','Sounded it out, could not put it together','He said each beat but not the whole word.'),
     L('STUCK','Stuck, or did not try','He could not start.')];
 app.innerHTML=`<section class="panel run"><div class="hud"><div class="bar"><i style="width:${pct}%"></i></div><div class="top"><span>${esc(sec)}</span><span>${RUN.n+1} of ${RUN.total}</span></div>${questLine()}</div>
  <div class="kid">${isEar?`<p class="say">${esc(it.ear)}</p>`:`<div class="big ${isLine||it.step==='phrase'?'line':isWord?'word':''}">${escH(it.show)}</div>`}</div>
  <div class="adult">${isEar?`<p class="should">He should say: <b>${esc(it.say)}</b></p>`
   :`<p class="should">${isMean?(it.step==='m4'?'Ask: what are the 3 root letters, and what is it about? He should say: ':'Ask: what does it mean? He should say: '):isLine?'Read the whole line: ':'He should say: '}<b>${esc(it.say)}</b></p>`}
  <div class="answers"><button class="ok" data-a="RIGHT">${isLine?'Smooth, no mistakes':'Right'}</button>${isEar?'':`<button class="slow" data-a="SLOW">Right, but slow<small>He had to stop and think.</small></button>`}${slips.filter(Boolean).map(([c,l,x])=>`<button class="no" data-a="${c}">${esc(l)}<small>${heb(x)}</small></button>`).join('')}</div>
  <details class="help"><summary>What do these mean?</summary><ul>
   <li><b>Right:</b> he ${isEar?'said':'read'} it correctly and without stopping. Tap as soon as he finishes; your tap also times him.</li>
   ${isEar?'':'<li><b>Right, but slow:</b> correct, but he had to work it out. It counts as right, and it comes back until it is quick.</li>'}
   ${slips.filter(Boolean).map(([c,l,x])=>`<li><b>${esc(l)}:</b> ${heb(x)}</li>`).join('')}
   <li>Tap what really happened, even if he fixes it a moment later. That is how it finds his gap.</li></ul></details>
  <div id="ask"></div><div class="row"><button class="plain" data-go="home">Stop for now (saved)</button>${Voice.on&&!isEar?`<span class="kkmic" title="The microphone is on. This practice is saved with no name."><i>${MICSVG}</i>Listening</span>`:''}</div></div></section>`;
 const mic=app.querySelector('.kkmic'); if(mic) Voice.pulse(mic);
 const t0=performance.now(), was=K.status(it.id), bigEl=app.querySelector('.kid .big, .kid .say'), tgt=(it.t||sp.t)*1000;
 if(scrollY>0) scrollTo(0,0);   // the next one always lands where he is looking
 Stage.enter(bigEl, RUN.kind==='today' && !(K.S.items[it.id]&&K.S.items[it.id].h.length));   // brand new to him: it bursts out of the mountain
 const fly=(ok,ms)=>{ if(ok) Stage.right(bigEl, ms<=tgt); else Stage.wrong(bigEl); }; if(!isEar) Voice.start(it.id); else Voice.cancel();
 const answer=(ok,code)=>{ const ms=Math.round(performance.now()-t0); keepClip(it, ok?'RIGHT':(code||'WRONG')); K.record(it.id,ok,code,ms,RUN.day,RUN.kind); toast(RUN.G.after(it,ok,was)); save(); fly(ok,ms); RUN.i++; RUN.n++; if(ok) next(); else fixIt(it, code, next); };
 app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const a=b.dataset.a; const ms=performance.now();
  if(a==='RIGHT') return answer(true);
  if(a==='SLOW'){ const slowMs=Math.max(Math.round(performance.now()-t0), 2*(it.t||sp.t)*1000+1); keepClip(it,'SLOW'); K.record(it.id,true,null,slowMs,RUN.day,RUN.kind); toast(RUN.G.after(it,true,was)); save(); fly(true,slowMs); RUN.i++; RUN.n++; return next(); }
  if(a==='TW'||a==='NTW'){ // which look-alike? one more tap tells the brain exactly which pair
   const opts = a==='TW' ? it.parts.flatMap(p=>twinsOf(p).map(t=>({code:'TWIN:'+key(p,t.o),label:'Read '+esc(p)+' as '+esc(t.o)})))
                       : it.neks.flatMap(k=>ntwinsOf(k).map(t=>({code:'NTWIN:'+key(k,t.o),label:'Read '+esc(N[k].n)+' as '+esc(N[t.o].n)})));
   if(!opts.length) return answer(false,a==='TW'?'LETTER':'NEKUDA');
   document.getElementById('ask').innerHTML=`<div class="ask"><b>Which look-alike did he mix up?</b><div class="row">${opts.slice(0,8).map(o=>`<button data-c="${o.code}">${o.label}</button>`).join('')}<button data-c="${a==='TW'?'LETTER':'NEKUDA'}">Something else</button></div></div>`;
   document.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{ keepClip(it, x.dataset.c); K.record(it.id,false,x.dataset.c,Math.round(ms-t0),RUN.day,RUN.kind); RUN.G.after(it,false,was); save(); fly(false); RUN.i++; RUN.n++; fixIt(it, x.dataset.c, next); });
   return; }
  answer(false,a); });
}
/* Fix it now (Orton-Gillingham correction: show it, say it together, he says it alone), right after a mistake.
   The child sees the memory picture (or the word in its beats); the grown-up gets 3 short steps.
   In today's practice the same one comes back once, a few later, so he shows he has it. */
/* the rule in Fix it now: whole sentences up to about 170 letters (the rule and its example; the exceptions stay on the rule card),
   so the steps and the gold button fit on a phone */
const ruleShort = r => { const ss=r.split(/(?<=[.!?]"?)\s+/); let out=ss[0]; for(const x of ss.slice(1)){ if((out+' '+x).length>170) break; out+=' '+x; } return out; };
function fixIt(it, code, done){
  if(!it || it.step==='ear' || !RUN || RUN.kind!=='today'){ return done(); }   // the checkup only finds where he is; fixing is for daily practice
  const peg=c=>PEGS&&(PEGS.letters[c]?Object.assign({key:c},PEGS.letters[c]):PEGS.neks[c]?Object.assign({key:c},PEGS.neks[c]):null);
  const tw=/^N?TWIN:/.test(code||'') ? code.replace(/^N?TWIN:/,'').split('|') : null;
  let kid='', steps=[], title='Fix it now';
  if(tw && peg(tw[0]) && peg(tw[1])){ const a=peg(tw[0]), b=peg(tw[1]), anc=pairOf(tw[0],tw[1]);
    title=`He mixed up ${esc(a.name)} and ${esc(b.name)}`;
    kid=`<div class="pegrow">${[[tw[0],a],[tw[1],b]].map(([c,p])=>`<div class="pegcard"><div class="pegpic">${p.svg}</div><p class="pegline">${heb(p.line)}</p></div>`).join('')}</div>`;
    steps=[`Point to each picture. Say its line together. ${anc?heb(anc):''}`, `Say both together: "${esc(a.name)}, ${esc(a.sound)}. ${esc(b.name)}, ${esc(b.sound)}."`, `Point to one, then the other. He says each sound alone.`]; }
  else if(pegFor(it)){ const p=pegFor(it);
    kid=`<div class="pegcard solo"><div class="pegpic">${p.svg}</div><p class="pegline">${heb(p.line)}</p></div>`;
    steps=[`Show him the picture and read the line.`, `Say it together: "${esc(p.name)}, ${esc(p.sound)}."`, `Cover the picture with your hand. He says it alone.`]; }
  else if(it.step==='beat' && peg(it.parts[0]) && peg(it.neks[0]) && (window.KriahBrain.L[it.parts[0]]||{}).v){ const a=peg(it.parts[0]), b=peg(it.neks[0]);   // (a quiet letter, like אָ, is said as its nekudah alone: the word steps below)   // one beat: the letter's picture and the nekudah's picture, then slide them together
    kid=`<div class="pegrow">${[a,b].map(p=>`<div class="pegcard"><div class="pegpic">${p.svg}</div><p class="pegline">${heb(p.line)}</p></div>`).join('')}</div><div class="big word fixword">${esc(it.show)}</div>`;
    steps=[`Point to the letter's picture: "${esc(a.name)}, ${esc(a.sound)}." Then the nekudah's: "${esc(b.name)}, ${esc(b.sound)}."`, `Slide them together with him, no stop: "${esc(it.say)}".`, `He reads it alone.`]; }
  else if(it.step==='beat' && !(window.KriahBrain.L[it.parts[0]]||{}).v){ const b=peg(it.neks[0]);   // a quiet letter (אָ, עִ): only its nekudah is said
    kid=(b?`<div class="pegcard solo"><div class="pegpic">${b.svg}</div><p class="pegline">${heb(b.line)}</p></div>`:'')+`<div class="big word fixword">${esc(it.show)}</div>`;
    steps=[`This letter is quiet. Only the nekudah is said: "${esc(it.say)}".`, `Say it together.`, `He reads it alone.`]; }
  else { const beats=String(it.say||'').split(/[-\s]+/).filter(Boolean), line=LINEY.includes(it.step), mean=!!STEP[it.step].mean;
    // a word: the memory picture of a letter or nekudah in it that is not solid yet (at most 2), above the word
    const weak = mean||line ? [] : [...new Set(it.parts)].filter(c=>peg(c)&&['NEW','LEARNING'].includes(K.status('L:'+c))).concat([...new Set(it.neks)].filter(k=>peg(k)&&K.ITEM['N:'+k]&&['NEW','LEARNING'].includes(K.status('N:'+k)))).slice(0,2).map(peg);
    kid=(weak.length?`<div class="pegrow">${weak.map(p=>`<div class="pegcard mini"><div class="pegpic">${p.svg}</div><p class="pegline">${heb(p.line)}</p></div>`).join('')}</div>`:'')+`<div class="big ${line?'line':'word'} fixword">${escH(it.show)}</div>`;
    steps = mean ? [`Tell him: "${esc(it.say)}."`, `Say it together once.`, `Ask again. He says it alone.`]
      : line ? [`Read it to him once, slowly, pointing under each word.`, `Read it together.`, `He reads it alone. Your finger stays under the words.`]
      : code==='GUESS' ? [`Cover the word. Uncover one beat at a time, right to left.`, `He says each beat as it appears: ${esc(beats.join(' … '))}.`, `Then the whole word, fast: "${esc(beats.join(''))}".`]
      : code==='ORDER' ? [`Point under the first beat (on the right). He says only that one.`, `Move your finger left, beat by beat: ${esc(beats.join(' … '))}.`, `Then the whole word: "${esc(beats.join(''))}".`]
      : [`Say each beat with him, your finger sliding under it: ${esc(beats.join(' … '))}.`, `Slide them together, don't stop: "${esc(beats.join(''))}".`, `He reads the whole word alone.`];
    if(STEP[it.step].rule && !mean && !line) steps.unshift(`The rule: ${heb(ruleShort(STEP[it.step].rule))}`);   // a reading-rule step: the rule first (taught outright, OG)
    if(weak.length && !mean && !line) steps.unshift(`Show the picture${weak.length>1?'s':''} and say ${weak.length>1?'each':'its'} line together: ${weak.map(p=>`"${esc(p.name)}, ${esc(p.sound)}"`).join(', ')}.`); }
  { RUN.again=RUN.again||{}; if(!RUN.again[it.id]){ RUN.again[it.id]=1; RUN.q.splice(Math.min(RUN.q.length, RUN.i+4), 0, {id:it.id, why:'Again: show you have it'}); RUN.total++; } }
  app.innerHTML=`<section class="panel run fix"><div class="hud"><div class="top"><span>${title}</span><span>Not scored</span></div></div>
    <div class="kid">${kid}</div>
    <div class="adult"><ol class="how fixsteps">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>
    <div class="row" style="justify-content:center"><button class="gold" id="fixdone">Done, next one</button></div></div></section>`;
  if(scrollY>0) scrollTo(0,0);
  document.getElementById('fixdone').onclick=()=>done(); }
/* every 8 answers he gets up and moves (kids with gaps and ADHD do not sit still long), then the next one comes down */
function next(){ if(RUN && RUN.n%8===0 && RUN.i<RUN.q.length){ const b=Stage.breakTime(RUN.n/8, ()=>{ if(RUN) show(); }); RUN.stop=b.stop; return; } show(); }
/* Catch the letter: solo, because it trains telling two look-alikes apart by their shape; nobody needs to hear him.
   It takes the pair he mixes up most (letters or nekudos, from his practice), else a pair of letters he has met. It is not counted as reading. */
/* THE ONE SYSTEM feeds the Warm-up Garden (PROOF G1-G4): only letters, nekudos and words the course taught before today
   (a new boy: his first lesson's). null = no course loaded: the old ways. */
function gardenKnown(){ const C=window.KriahCourse; return C&&C.knownAfter ? C.knownAfter(Math.max(0,C.at(K.S)-1)) : null; }
function gardenShows(G, x){ if(!G) return true; x=String(x);   // a lone letter shape (a Catch orb), or a beat or word read with only what was taught
  return /[\u05B0-\u05BB]/.test(x) ? window.KriahCourse.can(x, G) : [...G].some(k=>k.normalize('NFC')===x.normalize('NFC')); }   // REVIEW: the dot counts (Shin is not Sin, Kaf is not Chaf: brain.js keeps them apart)
function catchPair(round){
  const cnt={}; Object.values(K.S.items||{}).forEach(s=>(s.h||[]).forEach(x=>{ if(x.code&&/^N?TWIN:/.test(x.code)) cnt[x.code]=(cnt[x.code]||0)+1; }));
  Object.entries((K.S.sys||{}).mix||{}).forEach(([c,n])=>{ cnt[c]=(cnt[c]||0)+n; });   // and the mix-ups the grown-up tapped in his lessons (THE ONE SYSTEM)
  // his top 3 mix-ups take turns, two rounds each (each look-alike once as the one to catch)
  const tops=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(e=>e[0]).filter(c=>{ const [a,b]=c.replace(/^N?TWIN:/,'').split('|');
    return c.startsWith('NTWIN:') ? N[a]&&N[b] : twinsOf(a).some(x=>x.o===b); }).slice(0,3);
  const top=tops.length ? tops[Math.floor((round||0)/2)%tops.length] : null;
  if(top && top.startsWith('NTWIN:')){ const [a,b]=top.slice(6).split('|'), tw=ntwinsOf(a).find(x=>x.o===b);   // a nekudah pair: shown under a plain Mem (מָ, מַ)
    return {pair:[a,b].map(k=>k==='shuruk'?'מוּ':'מ'+N[k].m), cue:tw?tw.cue:''}; }
  let pr=top?top.slice(5).split('|'):null;
  if(!pr){ const G=gardenKnown(), met=K.BANK.filter(i=>i.step==='let'&&(G ? gardenShows(G, i.parts[0]||i.show) : K.S.items[i.id]&&K.S.items[i.id].h.length)).map(i=>i.show);
    // THE ONE SYSTEM: a letter slipping in his record goes first (when he has no mix-up yet)
    const Cc=window.KriahCourse, Y=window.KriahSystem, weak=c=>{ try{ return !!(Cc&&Y&&K.S.sys) && ['slipping','missed'].includes(Y.state(K.S, Cc.sid(c))); }catch(e){ return false; } };
    if(G) for(const c of met.filter(weak)){ const o=twinsOf(c).find(x=>met.includes(x.o)); if(o){ pr=[c,o.o]; break; } }   // its look-alike only if taught too
    if(!pr) for(const c of met){ const o=twinsOf(c).find(x=>met.includes(x.o)); if(o){ pr=[c,o.o]; break; } }
    if(!pr && G) for(const c of met.slice().reverse()){ const o=twinsOf(c)[0]; if(o){ pr=[c,o.o]; break; } } }   // no two taught look-alikes yet: his newest letter that has one, its look-alike only the one not to catch (PROOF)
  pr=pr||['ב','כ']; const tw=twinsOf(pr[0]).find(x=>x.o===pr[1]);
  return {pair:pr, cue:tw?tw.cue:''}; }
function catchPage(){
  const round=(K.S.catches||[]).length, P=catchPair(round), G=gardenKnown(), turn=G ? (round%2 && gardenShows(G,P.pair[1])) || !gardenShows(G,P.pair[0]) : round%2, pair=turn?[P.pair[1],P.pair[0]]:P.pair;   // he catches only a letter he was taught; its untaught look-alike is only the one not to catch
  const g=Stage.catchGame(app, pair, P.cue, r=>{ /* the end of a round */
    const day=today(), best=Math.max(0,...(K.S.catches||[]).filter(c=>c.pair===pair.join('|')).map(c=>c.hit)), nb=r.hit>best;
    K.S.catches=(K.S.catches||[]).concat([{day,pair:pair.join('|'),hit:r.hit,miss:r.miss,lost:r.lost}]).slice(-40); save();
    const stars=r.hit>=12&&r.miss<=1?3:r.hit>=8&&r.miss<=3?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars); Stage.off(); RUN=null;
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(n=>`<span class="${n<=stars?'on':''}">&#9733;</span>`).join('')}</div>
      <h2>You caught ${r.hit} <bdi dir="rtl" class="hx">${esc(pair[0])}</bdi>!</h2>
      <ul class="won"><li>${r.miss?`${r.miss} times you tapped <bdi dir="rtl" class="hx">${esc(pair[1])}</bdi>. Look again: ${esc(P.cue)}`:`You never tapped <bdi dir="rtl" class="hx">${esc(pair[1])}</bdi>. Sharp eyes!`}</li>
      <li>&#9733; ${nb?`A new best: <b>${r.hit}</b>!`:`Your best: ${best}`}</li></ul>
      <div class="row"><button class="gold" data-go="catch">Play again</button><button data-go="home">Back</button></div></section>`; endSay(stars, nb); }, {demo: round<3});
  RUN={race:true, stop:g.stop}; }
/* Build the word: solo. He puts the pieces (each letter with its nekudah) in order, right to left, to match the word.
   A computer can check it without listening, so it is a warm-up only: it never counts as reading and never moves him up. */
const BUILD_STEPS=['two','closed','sheva','long','vav','yud','quiet','chataf','dagesh','endpasach','katan'];
// one tile per beat piece: a Cholam or Shuruk Vav, a helper Yud after Chirik/Tzeirei, and a quiet last א or ה
// go with the letter before them (טָטוֹר is טָ + טוֹ + ר, not טָ + ט + וֹ + ר)
const piecesOf = w => { const raw=w.match(/[א-ת][֑-ׇ]*/g)||[], out=[], hasNek=p=>/[\u05B0-\u05BB\u05C7]/.test(p.slice(1));
  raw.forEach((p,i)=>{ const prev=out[out.length-1];
    const join = prev && ((/^\u05D5[\u05B9\u05BC]$/.test(p) && !hasNek(prev)) || (p==='\u05D9' && /[\u05B4\u05B5]/.test(prev)) || (i===raw.length-1 && /^[אה]$/.test(p) && hasNek(prev)));
    if(join) out[out.length-1]=prev+p; else out.push(p); });
  return out; };
function buildWords(){
  const C=window.KriahCourse, I=window.KriahItems, G=gardenKnown();
  if(C&&I&&I.ITEMS&&G){ const seen=new Set(), xs=[];   // ITEMS' checked lists (printed-page form), the lessons before today, newest first
    for(let i=Math.max(0,C.at(K.S)-1); i>=0; i--){ const L=I.ITEMS[C.SEQ[i].id]; if(!L) continue;
      ['youdo','wedo','check','check2','ido'].forEach(k=>(L[k]||[]).forEach(it=>{ const w=String(it.show||'').normalize('NFC'), n=piecesOf(w).length;
        if(it.kind==='pick'||/\s/.test(w)||seen.has(w)||n<2||n>5||!C.can(w,G)) return; seen.add(w); xs.push({show:w, say:it.say}); })); }
    const r=((K.S.builds||[]).length*8)%Math.max(1,xs.length), turn=xs.slice(r).concat(xs.slice(0,r));
    // THE ONE SYSTEM: up to 4 words with a letter, nekudah or rule slipping in his record come first (the rest by turns, as before)
    const Y=window.KriahSystem, weak=w=>{ try{ return !!K.S.sys && [...C.skillsOf(w.show)].some(id=>/^(L|N|RU):/.test(id) && ['slipping','missed'].includes(Y.state(K.S,id))); }catch(e){ return false; } };
    const wk=Y ? turn.filter(weak).slice(0,4) : []; return wk.concat(turn.filter(w=>!wk.includes(w))).slice(0,8); }
  const known=new Set(K.BANK.filter(i=>BUILD_STEPS.includes(i.step)&&['RIGHT','FAST','KEPT'].includes(K.status(i.id))).map(i=>i.step));
  if(!known.size && K.S.checkupDone) known.add('two');
  const xs=K.BANK.filter(i=>known.has(i.step)&&piecesOf(i.show).length>=2&&piecesOf(i.show).length<=5);
  for(let i=xs.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [xs[i],xs[j]]=[xs[j],xs[i]]; }
  return xs.slice(0,8); }
/* a game or page not open yet: the words are for the grown-up; the boy HEARS it (WORLD-PLAN section 8; REVIEW 2026-12-17) */
/* a game's end, spoken (VOICE: praise he hears, never a sentence he must read; VOICE-LINES game-best, game-3, game-end) */
const endSay = (stars, nb) => { if(window.KKSay) KKSay.speak(nb ? 'A new best! Well done!' : stars===3 ? 'Three stars! Well done!' : 'Well done! Play again?'); };
/* the Garden's games his lessons have not opened yet: their plaques look locked, and a tap says "Not yet!" where he is (no dead end) */
function gardenLocked(){ const t=f=>{ try{ return !!f(); }catch(e){ return false; } };
  return {build:t(()=>buildWords().length<4), pegs:t(()=>pegRound().pool.length<3), trace:t(()=>!traceList().length), race:t(()=>K.raceItems().length<5)}; }
function notYet(t){ app.innerHTML=`<section class="panel"><h2>Not yet</h2><p>${t}</p><div class="row"><button class="gold" data-go="home">Back</button></div></section>`; if(window.KKSay) KKSay.speak('Not yet! Your lessons open it.'); }
function buildPage(){
  const ws=buildWords();
  if(ws.length<4){ return notYet(`Build the word opens once ${name()} reads words with two letters in his lessons.`); }
  let n=0, miss=0, clean=0; Stage.on(); Stage.setCount(0);
  const one=()=>{ const w=ws[n], ps=piecesOf(w.show), G=gardenKnown(), tw=twinsOf(ps[0][0]).find(t=>gardenShows(G,t.o.charAt(0)));
    // one look-alike piece is mixed in, so he has to look closely
    const dm=ps[0].slice(1), decoy=tw&&!/[ךםןףץ]/.test(tw.o)?tw.o.charAt(0)+(/[אהחער]/.test(tw.o)?dm.replace(/\u05BC/g,''):dm):null, /* never a shape that does not exist: a Ches with a dot, a final letter first */  tiles=ps.map((p,i)=>({p,i})).concat(decoy&&!ps.includes(decoy)?[{p:decoy,i:-1}]:[]);
    for(let i=tiles.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [tiles[i],tiles[j]]=[tiles[j],tiles[i]]; }
    /* never already in the word's order (2 pieces were in order half the time): he would copy, not read (REVIEW 2026-12-17) */
    const inOrder=()=>tiles.filter(t=>t.i>=0).every((t,k,a)=>!k||a[k-1].i<t.i); for(let r=0;r<tiles.length&&ps.length>1&&inOrder();r++) tiles.push(tiles.shift());
    let at=0, slip=false;
    app.innerHTML=`<section class="panel run build"><div class="hud"><div class="top"><span>Build the word</span><span>${n+1} of ${ws.length}</span></div></div>
     <div class="kid"><div class="big word" dir="rtl">${esc(w.show)}</div>
     <div class="slots" dir="rtl">${ps.map((_,i)=>`<span class="slot" data-s="${i}"></span>`).join('')}</div>
     <div class="btiles" dir="rtl">${tiles.map((t,k)=>`<button class="btile" data-k="${k}">${esc(t.p)}</button>`).join('')}</div>
     <p class="muted bhint">Start on the right.</p></div>
     <div class="row"><button data-go="home">Stop</button></div></section>`;
    app.querySelectorAll('.btile').forEach(b=>b.onclick=()=>{ const t=tiles[+b.dataset.k];
      if(t.p===ps[at]){ const sl=app.querySelector(`.slot[data-s="${at}"]`); sl.textContent=t.p; sl.classList.add('full'); b.disabled=true; b.classList.add('used'); Game.Sound.play('sfx-pop-1'); at++;
        if(at===ps.length){ if(!slip) clean++; Stage.right(app.querySelector('.kid .big'), !slip); Game.Sound.play('sfx-coin-1'); Stage.setCount(clean); n++; setTimeout(()=>n<ws.length?one():end(), 900); } }
      else { slip=true; miss++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); Game.Sound.play('sfx-pop-2');
        const h=app.querySelector('.bhint'); h.textContent=t.i<0&&tw?`Look again: ${tw.cue}`:'Look again. Right to left.'; } });
    // his first 3 games: the hand SHOWS where to start and which piece goes first (WORLD-PLAN section 8: a non-reader is shown, not told)
    if(n===0) Stage.demo([[app.querySelector('.slot[data-s="0"]'), 'Start here!'], [app.querySelector(`.btile[data-k="${tiles.findIndex(t=>t.i===0)}"]`), 'Find this piece!'], [app.querySelector('.slot[data-s="0"]'), 'Put it here!']], ()=>{}, ()=>!!app.querySelector('.build'), (K.S.builds||[]).length>=3); };   // after 3 rounds: no hand, the ear still has the direction
  const end=()=>{ const day=today(), best=Math.max(0,...(K.S.builds||[]).map(b=>b.clean)), nb=clean>best;
    K.S.builds=(K.S.builds||[]).concat([{day,clean,miss,of:ws.length}]).slice(-40); save();
    const stars=clean===ws.length?3:clean>=ws.length-2?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars); Stage.off(); RUN=null;
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>You built ${ws.length} words!</h2><ul class="won"><li>${clean} built with no slip.</li><li>&#9733; ${nb?`A new best: <b>${clean}</b>!`:`Your best: ${best}`}</li></ul>
     <div class="row"><button class="gold" data-go="build">Play again</button><button data-go="home">Back</button></div></section>`; endSay(stars, nb); };
  RUN={race:true, stop:()=>{}}; one(); }
/* A page to read (the library room): lines made only of words whose letters and nekudos he already reads right,
   plus words he already reads. He reads it aloud to a grown-up, who taps any word he slips on; those come back in practice. */
const PAGE_STEPS=BUILD_STEPS.concat(['siddur','sheva2']);
function pageWords(){
  const good=id=>['RIGHT','FAST','KEPT'].includes(K.status(id));
  const L=new Set(K.BANK.filter(i=>i.step==='let'&&good(i.id)).map(i=>i.parts[0]||i.show));
  const Nk=new Set(K.BANK.filter(i=>i.step==='nek'&&good(i.id)).map(i=>i.neks[0]));
  // only kinds of words he has already read right (no reading rule he has not met yet); first words always, once he knows letters
  const steps=new Set(K.BANK.filter(i=>PAGE_STEPS.includes(i.step)&&good(i.id)).map(i=>i.step)); if(L.size&&Nk.size) steps.add('two');
  const xs=K.BANK.filter(i=>steps.has(i.step)&&(good(i.id)||(i.parts.length&&i.parts.every(x=>L.has(x))&&i.neks.every(x=>Nk.has(x)))));
  for(let i=xs.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [xs[i],xs[j]]=[xs[j],xs[i]]; }
  return xs.slice(0,16); }
/* The library: little books he can really read (library.js); "A mixed page" is the page below. */
function pagePage(){ if(!window.KriahLibrary) return mixedPage(); Stage.off(); if(scrollY>0) scrollTo(0,0);
  KriahLibrary.open({app, K, name, esc, save, today, play:n=>Game.Sound.play(n), mixed:mixedPage, back:home}); }
function mixedPage(){
  const ws=pageWords(); Stage.off();
  if(ws.length<12){ return notYet(`A page opens once ${name()} reads enough letters and nekudos right. Keep going with today's lesson.`); }
  const slip=new Set(), lines=[0,1,2,3].map(r=>ws.slice(r*4,r*4+4)).filter(l=>l.length);
  app.innerHTML=`<section class="panel readpage"><h2>A page for ${name()} to read</h2>
   <p class="muted">Every word here uses only letters and nekudos he already reads right. He reads the whole page out loud. Tap any word he slips on.</p>
   <div class="page" dir="rtl">${lines.map(l=>`<p>${l.map(w=>`<button class="pw" data-w="${esc(w.id)}">${esc(w.show)}</button>`).join(' ')}</p>`).join('')}</div>
   <div class="row"><button class="gold" id="pdone">He read it all</button><button data-go="home">Back</button></div></section>`;
  app.querySelectorAll('.pw').forEach(b=>b.onclick=()=>{ const id=b.dataset.w; slip.has(id)?slip.delete(id):slip.add(id); b.classList.toggle('slip', slip.has(id)); Game.Sound.play('sfx-pop-1'); });
  document.getElementById('pdone').onclick=()=>{ const day=today(); slip.forEach(id=>K.record(id,false,'WRONG',null,day,'page'));
    K.S.pages=(K.S.pages||[]).concat([{day,words:ws.length,slips:slip.size}]).slice(-60); save();
    const clean=ws.length-slip.size, stars=!slip.size?3:slip.size<=2?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars);
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>${name()} read a whole page: ${ws.length} words!</h2>
     <ul class="won"><li>${clean} read with no slip.</li><li>Pages read so far: ${K.S.pages.length}</li>
     ${slip.size?`<li>Read these with him again soon: <bdi dir="rtl" class="hx">${ws.filter(w=>slip.has(w.id)).map(w=>esc(w.show)).join('  ')}</bdi></li>`:''}</ul>
     <div class="row"><button class="gold" id="pmore">Another page</button><button data-go="home">Back</button></div></section>`;
    document.getElementById('pmore').onclick=mixedPage; }; }
/* Which picture? Solo peg review: a letter he has met shows big; he taps its memory picture from three (look-alikes first).
   It strengthens the letter-picture-sound link; a computer can check it without listening, so it never counts as reading. */
function pegRound(){   // letters and nekudos he has met; a nekudah is asked among nekudos, a letter among letters
  const G=gardenKnown(), met=K.BANK.filter(i=>['let','nek'].includes(i.step)&&(G ? (i.step==='nek' ? G.has(i.neks[0]) : gardenShows(G, i.parts[0]||i.show)) : K.S.items[i.id]&&K.S.items[i.id].h.length)&&pegFor(i));
  const seen=new Set(), uniq=met.filter(i=>{ const k=pegFor(i).name; if(seen.has(k)) return false; seen.add(k); return true; });
  const mix=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const L=uniq.filter(i=>i.step==='let'), Nk=uniq.filter(i=>i.step==='nek'), ok=xs=>xs.length>=3?xs:[];
  // the letters and nekudos he mixes up (from his practice) come first, so the round works on them
  const mixL=new Set(), mixN=new Set(), code=c=>{ const m=/^(N?)TWIN:(.+)$/.exec(c||''); if(m) m[2].split('|').forEach(k=>(m[1]?mixN:mixL).add(k)); };
  Object.values(K.S.items||{}).forEach(s=>(s.h||[]).forEach(x=>code(x.code))); Object.keys((K.S.sys||{}).mix||{}).forEach(code);   // and the mix-ups the grown-up tapped in his lessons (THE ONE SYSTEM)
  // THE ONE SYSTEM: his slipping (or not yet right) letters and nekudos come first of all, then his mix-ups, then the rest
  const C=window.KriahCourse, Y=window.KriahSystem, weak=i=>{ try{ if(!C||!Y||!K.S.sys) return false; const st=Y.state(K.S, C.sid(i.step==='nek'?i.neks[0]:(i.parts[0]||i.show))); return st==='slipping'||st==='missed'; }catch(e){ return false; } };
  const isMix=i=>i.step==='nek'?mixN.has(i.neks[0]):mixL.has(i.parts[0]||i.show), first=xs=>mix(xs.filter(weak)).concat(mix(xs.filter(i=>!weak(i)&&isMix(i))), mix(xs.filter(i=>!weak(i)&&!isMix(i))));
  const nq=ok(Nk).length?Math.min(3,Nk.length):0, pick=first(ok(L)).slice(0,8-nq).concat(first(ok(Nk)).slice(0,nq)), qs=first(pick);
  return {pool:ok(L).concat(ok(Nk)), L, Nk, qs}; }
function pegsPage(){
  const R=pegRound(); Stage.off();
  if(R.pool.length<3){ return notYet(`Which picture? opens once ${name()} has learned 3 letters in his lessons.`); }
  let n=0, clean=0; Stage.on(); Stage.setCount(0);
  const one=()=>{ const it=R.qs[n], P=pegFor(it), nek=it.step==='nek', tw=(nek?ntwinsOf(it.neks[0]):twinsOf(it.parts[0]||it.show)).map(t=>t.o);
    const others=(nek?R.Nk:R.L).filter(x=>pegFor(x).name!==P.name), near=others.filter(x=>tw.includes(nek?x.neks[0]:(x.parts[0]||x.show)));
    const pick=near.concat(others.filter(x=>!near.includes(x)).sort(()=>Math.random()-.5)).slice(0,2);
    const ch=[it].concat(pick).sort(()=>Math.random()-.5); let slip=false;
    app.innerHTML=`<section class="panel run pegq"><div class="hud"><div class="top"><span>Which picture?</span><span>${n+1} of ${R.qs.length}</span></div></div>
     <div class="kid"><div class="big" dir="rtl">${esc(it.show)}</div>
     <div class="pchoices">${ch.map((x,k)=>`<button class="pchoice" data-k="${k}"><span class="pegpic">${pegFor(x).svg}</span></button>`).join('')}</div>
     <p class="bhint">Tap its picture.</p></div>
     <div class="row"><button data-go="home">Stop</button></div></section>`;
    app.querySelectorAll('.pchoice').forEach(b=>b.onclick=()=>{ const x=ch[+b.dataset.k];
      if(x===it){ if(!slip) clean++; b.classList.add('right'); Stage.right(app.querySelector('.kid .big'), !slip); Game.Sound.play('sfx-coin-1'); Stage.setCount(clean);
        app.querySelector('.bhint').textContent=P.line; app.querySelectorAll('.pchoice').forEach(c=>c.disabled=true); n++; setTimeout(()=>n<R.qs.length?one():end(), 1600); }
      else { slip=true; b.disabled=true; b.classList.add('wrongpick'); Game.Sound.play('sfx-pop-2'); app.querySelector('.bhint').textContent=`That one is ${pegFor(x).name}. Look again.`; } });
    // his first 3 games: the hand shows the letter, then sweeps the pictures (it does not pick one for him)
    if(n===0) Stage.demo([[app.querySelector('.kid .big'), 'Look at this one.'], ...[...app.querySelectorAll('.pchoice')].map((b,k)=>[b, k ? '' : 'Which picture goes with it?'])], ()=>{}, ()=>!!app.querySelector('.pegq'), (K.S.pegrevs||[]).length>=3); };
  const end=()=>{ const day=today(), best=Math.max(0,...(K.S.pegrevs||[]).map(b=>b.clean)), nb=clean>best;
    K.S.pegrevs=(K.S.pegrevs||[]).concat([{day,clean,of:R.qs.length}]).slice(-40); save();
    const stars=clean===R.qs.length?3:clean>=R.qs.length-2?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars); Stage.off(); RUN=null;
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>${clean} of ${R.qs.length} on the first try!</h2><ul class="won"><li>&#9733; ${nb?`A new best: <b>${clean}</b>!`:`Your best: ${best}`}</li></ul>
     <div class="row"><button class="gold" data-go="pegs">Play again</button><button data-go="home">Back</button></div></section>`; endSay(stars, nb); };
  RUN={race:true, stop:()=>{}}; one(); }
/* Trace it (the Warm-up Garden, BLUEPRINT: "tracing"): he traces 3 letters with his finger, 3 times each, beside each one's memory picture.
   Fed by the one record: his slipping letters first, then those read right once, then the look-alikes he mixes up, then his newest.
   Only letters the course taught before today. A warm-up: it never writes the record and never moves him up. */
function traceList(){
  const C=window.KriahCourse, T=window.KriahTracer, Y=window.KriahSystem, G=gardenKnown(); if(!T) return [];
  const met=K.BANK.filter(i=>i.step==='let' && T.has(i.parts[0]||i.show) && (G ? gardenShows(G, i.parts[0]||i.show) : K.S.items[i.id]&&K.S.items[i.id].h.length));
  const seen=new Set(), uniq=met.filter(i=>{ const k=i.parts[0]||i.show; if(seen.has(k)) return false; seen.add(k); return true; });
  const mix=new Set(); Object.keys((K.S.sys||{}).mix||{}).forEach(c=>{ const m=/^TWIN:(.+)$/.exec(c); if(m) m[1].split('|').forEach(k=>mix.add(k)); });
  Object.values(K.S.items||{}).forEach(s=>(s.h||[]).forEach(x=>{ const m=/^TWIN:(.+)$/.exec(x.code||''); if(m) m[1].split('|').forEach(k=>mix.add(k)); }));
  const st=i=>{ try{ return Y&&C&&K.S.sys ? Y.state(K.S, C.sid(i.parts[0]||i.show)) : 'new'; }catch(e){ return 'new'; } };
  const rank=i=>{ const s=st(i); return s==='slipping'||s==='missed' ? 0 : s==='once' ? 1 : mix.has(i.parts[0]||i.show) ? 2 : 3; };
  const newest=i=>{ try{ return C ? C.teachOf(C.sid(i.parts[0]||i.show)) : 0; }catch(e){ return 0; } };
  return uniq.map((i,k)=>({i,r:rank(i),n:newest(i),k})).sort((a,b)=>a.r-b.r || b.n-a.n || a.k-b.k).map(x=>x.i).slice(0,3); }
function tracePage(){
  const xs=traceList(); Stage.off();
  if(!xs.length) return notYet(`Trace it opens once ${name()} has learned a letter in his lessons.`);
  let n=0; Stage.on(); Stage.setCount(0);
  const one=()=>{ const it=xs[n], P=pegFor(it), ch=it.parts[0]||it.show; let k=0;
    app.innerHTML=`<section class="panel run traceq"><div class="hud"><div class="top"><span>Trace it</span><span>${n+1} of ${xs.length}</span></div></div>
     <div class="kid"><div class="trrow2">${P?`<span class="pegpic">${P.svg}</span>`:''}<div class="trbox"></div></div>
     <div class="trdots" aria-hidden="true"><i></i><i></i><i></i></div>
     <p class="bhint">Start at the dot. Follow the road.</p></div>
     <div class="row"><button data-go="home">Stop</button></div></section>`;
    if(window.KKSay) KKSay.speak('Start at the dot. Follow the road.');
    const box=app.querySelector('.trbox'), dots=app.querySelectorAll('.trdots i');
    const go=()=>KriahTracer.traceOnce(box, ch, ()=>{ if(!app.querySelector('.traceq')) return; dots[k].classList.add('on'); k++; Stage.setCount(n*3+k);
      Game.Sound.play(k>=3?'sfx-coin-1':'sfx-star-'+k); Stage.right(box, true);
      if(k>=3){ n++; if(P) { app.querySelector('.bhint').textContent=P.line; } setTimeout(()=>{ if(app.querySelector('.traceq')) (n<xs.length?one():end()); }, 1400); return; }
      setTimeout(()=>{ if(app.querySelector('.traceq')) go(); }, 400); });
    go();
    // his first 3 games: the hand shows where to start
    if(n===0 && (K.S.traces||[]).length<3) setTimeout(()=>{ const r=app.querySelector('.traceq .tr-ring'); if(r) Stage.demo([[r, '']], ()=>{}, ()=>!!app.querySelector('.traceq')); }, 300); };
  const end=()=>{ K.S.traces=(K.S.traces||[]).concat([{day:today(), ls:xs.map(i=>i.show).join('')}]).slice(-40); save();
    Game.Sound.play('sfx-fanfare-1'); Stage.off(); RUN=null;
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(()=>`<span class="on">&#9733;</span>`).join('')}</div>
     <h2>You traced them all!</h2><div class="trdone" dir="rtl">${xs.map(i=>`<bdi class="hx">${esc(i.show)}</bdi>`).join(' ')}</div>
     <div class="row"><button class="gold" data-go="trace">Play again</button><button data-go="home">Back</button></div></section>`;
    if(window.KKSay) KKSay.speak('You traced them all!'); };
  RUN={race:true, stop:()=>{}}; one(); }
function race(){
 const ids=K.raceItems(); if(ids.length<5){ return notYet(`The race uses things he already reads right. Do today's lesson first.`); }
 let i=0,right=0,left=60,t0=performance.now(),tick; const day=today(); Stage.on(); Stage.setCount(0);
 const draw=()=>{ const it=K.ITEM[ids[i%ids.length]];
  app.innerHTML=`<section class="panel run"><div class="hud"><div class="top"><span>One-minute race</span><span>${right} right</span></div><div class="timer">${left}</div></div>
   <div class="kid"><div class="big ${LINEY.includes(it.step)?'line':['let','nek','beat'].includes(it.step)?'':'word'}">${escH(it.show)}</div></div>
   <div class="adult"><p class="should">He should say: <b>${esc(it.say)}</b></p><div class="answers"><button class="ok" id="r1">Right</button><button class="no" id="r0">Wrong</button></div></div></section>`;
  Stage.enter(app.querySelector('.kid .big'), false);
  t0=performance.now(); document.getElementById('r1').onclick=()=>go(true,it); document.getElementById('r0').onclick=()=>go(false,it); };
 const go=(ok,it)=>{ const ms=Math.round(performance.now()-t0), el=app.querySelector('.kid .big'); /* the race is a game: it never counts as reading (THE ONE SYSTEM B7) */ if(ok){ right++; Stage.right(el, true); Game.Sound.play('sfx-coin-1'); } else Stage.wrong(el); i++; draw(); };
 const end=()=>{ clearInterval(tick); Stage.off(); const best=K.S.best||0, nb=right>best; K.S.races=(K.S.races||[]).concat([{day,right}]).slice(-30); if(nb) K.S.best=right; save();
  app.innerHTML=`<section class="panel"><h2>${right} right in one minute${nb?' — a new best!':''}</h2><p class="muted">Best so far: ${Math.max(best,right)}. Last races: ${K.S.races.slice(-7).map(r=>r.right).join(', ')}</p><div class="row"><button class="gold" data-go="home">Done</button><button data-go="race">Race again</button></div></section>`; endSay(0, nb); };
 const start=()=>{ if(tick) return; t0=performance.now(); tick=setInterval(()=>{ left--; const el=app.querySelector('.timer'); if(el) el.textContent=left; if(left<=0) end(); },1000); };
 RUN={race:true,stop:()=>{ clearInterval(tick); tick=-1; }}; draw();
 // his first 3 races: the hand shows what to do before the clock starts (WORLD-PLAN 8.4: shown, not written)
 Stage.demo([[app.querySelector('.kid .big'), 'Read it out loud!'], [app.querySelector('.timer'), 'Fast, before the clock!']], start, () => !!app.querySelector('.timer') && tick!==-1, (K.S.races||[]).length>=3);
}
function summary(){
 const H=K.holes(), st=id=>K.status(id), lines=[];
 lines.push('Kriyah Kingdom: '+(who||'my son')+' ('+new Date().toLocaleDateString()+')'); lines.push('Rank: '+rankOf(K).name); { const C=window.KriahCourse; if(C){ const L=C.SEQ[C.at(K.S)]; lines.push('In the course: '+L.t+' ('+C.LANDS[L.u].name+'), lesson '+(C.at(K.S)+1)+' of '+C.SEQ.length); } }
 lines.push('Lessons done: '+Object.keys((K.S.course||{}).done||{}).length+(K.S.best?'. Best one-minute race (a game, never counted): '+K.S.best:''));
 lines.push(''); lines.push(H.length?'What it found:':'What it found: no clear gap yet.');
 H.slice(0,3).forEach((h,n)=>{ lines.push((n+1)+'. '+h.t+(h.where?' ('+h.where+')':'')+': '+h.ev); if(h.cue) lines.push('   What to look for: '+h.cue); lines.push('   What it means: '+h.means); });
 const Y=window.KriahSystem, weak=K.BANK.filter(i=>['let','nek'].includes(i.step)&&(Y ? ['once','slipping','missed'].includes(Y.state(K.S,i.id)) : ['LEARNING','RIGHT'].includes(st(i.id)))).map(i=>i.show);   /* the one record, as on the gap map */
 if(weak.length) { lines.push(''); lines.push('Letters and nekudos not solid yet: '+weak.join('  ')); }
 lines.push(''); lines.push('Does this match what you see when he reads? (Please answer when you reply.)');
 return lines.join('\n');
}
/* the course, for the grown-up (COURSE-PLAN "Still to come": the report follows the course): where he is, what came back, what still slips */
/* THE ONE SYSTEM, the grown-up's view (PROMPT B8): where he is, each land, what is solid, right once or slipping, what comes back tomorrow and why, repair lessons */
function courseCard(){ const C=window.KriahCourse, Y=window.KriahSystem, S=K.S.course; if(!C||!Y||!S||!Object.keys(S.done||{}).length&&!(S.at)&&!Object.keys((K.S.sys||{}).r||{}).length) return '';
  const v=Y.view(K.S), x=v.lesson, nm=id=>esc(C.skillName(id)), D=today(), ago=d=>{ const n=D-d; return n<=0?'today':n===1?'yesterday':n+' days ago'; };
  const lands=v.lands.map(l=>`<li class="${l.solid+l.once===l.of&&!l.slipping?'ok':l.u===x.u?'now':''}"><b>${esc(l.name)}</b> <span class="muted">${l.solid} solid, ${l.once} right once${l.slipping?`, <b>${l.slipping} slipping</b>`:''} (of ${l.of})</span></li>`).join('');
  const pl=(K.S.sys||{}).placed, did=C.SEQ.filter(s=>S.done[s.id]===D && !(pl && pl.day===D && s.i<pl.start)).map(s=>s.t).concat(v.reps.filter(r=>r.day===D).map(r=>'Fix it: '+C.skillName(r.id)));   // WEEK W5: read at the end of the day, the card says what he did today and what comes next time
  const read=Object.values((K.S.sys||{}).r||{}).some(h=>h.some(x=>x[0]===D && x[3]!=='p' && x[3]!=='c')), nxt=()=>esc(v.line.replace(/^Today: ./, m=>m.slice(-1).toLowerCase()));
  const line=did.length ? `Done today: <b>${did.map(esc).join(', ')}</b>. Next time: ${nxt()}` : read ? `He read today. Next time: ${nxt()}` : esc(v.line);
  return `<section class="panel course"><h3>In the course</h3><p>Now: <b>${esc(x.t)}</b> in ${esc(v.land.name)} (lesson ${v.at+1} of ${C.SEQ.length}). ${line}</p>
   <ul class="lands">${lands}</ul>
   <p>Solid: <b>${v.counts.solid}</b> · Right once: <b>${v.counts.once}</b> · Slipping: <b>${v.counts.slipping+v.counts.missed}</b> <span class="muted">(solid = right 3 times in a row, on 2 different days, with no help)</span></p>
   ${v.repair?`<p><b>Repair lesson next:</b> ${nm(v.repair.id)} slipped 3 times in a row, so he goes back to the lesson that teaches it, then straight back here.</p>`:''}
   ${v.slipping.length?`<p>Slipping now: ${v.slipping.slice(0,8).map(nm).join(', ')}.</p>`:'<p class="muted">Nothing is slipping right now.</p>'}
   ${v.tomorrow.length?`<p>Comes back in tomorrow's warm-up:</p><ul class="tomorrow">${v.tomorrow.map(t=>`<li><bdi dir="rtl" lang="he" class="slip">${esc(t.show)}</bdi> ${esc(t.why)}</li>`).join('')}</ul>`:''}
   ${v.signs.length?`<p><b>Worth checking:</b> ${v.signs.map(x=>nm(x.id)).join(', ')} did not hold after 2 repair lessons. Read it with him slowly for a week; if it still slips, ask his rebbe.</p>`:''}
   ${v.reps.length?`<p>Repair lessons: ${v.reps.map(r=>`${nm(r.id)} (${ago(r.day)}${r.pass?'':', again tomorrow'})`).join('; ')}.</p>`:''}</section>`; }
function map(justDone){
 const R=rankOf(K), rose = justDone && R.i > (K.S.rank||0); if(R.i > (K.S.rank||0)){ K.S.rank=R.i; save(true); }
 const H=K.holes(), st=id=>K.status(id), cls=s=>s==='FAST'||s==='KEPT'?'g':s==='RIGHT'?'y':s==='LEARNING'?'r':'';
 const lab={NEW:'not yet',LEARNING:'not yet right',RIGHT:'right, slow',FAST:'right, quick',KEPT:'kept'};
 /* the tiles read the one record (system.js), the same as the course card above them (REVIEW 2026-12-17: Hei 'right once' above, 'not yet' below) */
 const Y=window.KriahSystem, ycls={solid:'g',once:'y',slipping:'r',missed:'r',new:''}, ylab={solid:'solid',once:'right once',slipping:'slipping',missed:'not yet',new:'not met yet'};
 const tiles=step=>K.BANK.filter(i=>i.step===step).map(i=>{ const y=Y&&Y.state(K.S,i.id); return `<div class="tile ${y?ycls[y]:cls(st(i.id))}" title="${esc(i.say)}"><b>${esc(i.show)}</b><small>${esc(y?ylab[y]:lab[st(i.id)])}</small></div>`; }).join('');
 app.innerHTML=`${rose?`<section class="panel newrank"><div class="bigcrown">&#9819;</div><h2>${name()} is now ${esc(/^[AEIOU]/.test(R.name)?'an':'a')} ${esc(R.name)}!</h2><p>${name()} ${esc(RANKS[R.i].why)}. That is a real step up in the Kriyah Kingdom.</p></section>`:''}<section class="panel"><h2>${justDone?'Saved. ':''}${name()}'s gap map</h2>
  ${H.length?`<p class="muted">The top one is what to work on now. Today's lesson works on it by itself.</p>${H.slice(0,3).map((h,n)=>`<div class="hole ${n?'second':''}"><h3>${n?'Also: ':''}${esc(h.t)}${h.where?' — <span dir="auto">'+esc(h.where)+'</span>':''}</h3><p class="muted">${esc(h.ev)}</p>
   <dl>${h.cue?`<dt>What to look for</dt><dd><b>${esc(h.cue)}</b></dd>`:''}<dt>What it means</dt><dd>${esc(h.means)}</dd><dt>The fix</dt><dd>${esc(h.fix)}</dd>${courseFor(h)}<dt>Tonight (2 min)</dt><dd>${esc(h.tonight)}</dd></dl></div>`).join('')}`
   :`<p>${Object.keys(K.S.items).length?'No clear gap from his answers so far. Keep the daily lesson going; the map sharpens with every day.':'No answers yet. Start with the checkup.'}</p>`}
  ${courseCard()}<div class="row"><button class="gold" data-go="home">Back</button>${Object.keys(K.S.items).length?'<button data-go="send">Send to his rebbe</button>':''}</div><div id="sendbox"></div></section>
 <section class="panel"><h3 style="margin-top:0">Letters</h3><div class="tiles">${tiles('let')}</div><h3>Nekudos</h3><div class="tiles">${tiles('nek')}</div>
  <p class="muted" style="margin-top:12px">${window.KriahSystem?'Green: solid (right the last 3 times, on 2 days, with no help). Yellow: right once. Red: slipping or not yet. Grey: not met yet.':'Green: right and quick. Yellow: right, slow. Red: not right yet. Grey: not tried yet.'}</p></section>`;
}
app.addEventListener('click',e=>{ const g=e.target.closest('[data-go]'); if(!g) return; const v=g.dataset.go; Voice.cancel(); Stage.off();
 if(RUN&&RUN.stop) RUN.stop(); RUN=null;
 if(v==='home'||v==='court') court(); else if(v==='adult') home(); else if(v==='check') (K.S.introSeen||K.S.checkupDone ? placePage() : firstTime(placePage)); else if(v==='lesson') startCourse(); else if(v==='today') startCourse();   /* THE ONE SYSTEM B7: the old daily practice is folded into the course (docs/kriah/ONE-LADDER.md) */ else if(v==='map') map(); else if(v==='race') race(); else if(v==='catch') catchPage(); else if(v==='build') buildPage(); else if(v==='page') pagePage(); else if(v==='pegs') pegsPage(); else if(v==='trace') tracePage();
 else if(v==='send'){ map(); const t=summary(), box=document.getElementById('sendbox');
  box.innerHTML='<div class="ask" style="background:transparent;border:2px solid var(--line)"><b>Copy this into an email to his rebbe.</b><textarea id="sumtext" readonly style="width:100%;min-height:220px;margin-top:8px;font:15px/1.45 Nunito,system-ui,sans-serif;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)"></textarea><div class="row"><button id="copysum" class="gold">Copy</button></div></div>';
  document.getElementById('sumtext').value=t; box.scrollIntoView({block:'start'});
  document.getElementById('copysum').onclick=async()=>{ const b=document.getElementById('copysum'); try{ await navigator.clipboard.writeText(t); b.textContent='Copied'; }catch(e){ const a=document.getElementById('sumtext'); a.focus(); a.select(); b.textContent='Selected: press Ctrl+C (or Copy)'; } }; }
 else if(v==='reset'){ if(g.dataset.sure){ K=Brain({}); save(true); home(); } else { g.dataset.sure='1'; g.textContent='Tap again to erase '+(who||'this reader')+'\'s answers'; } } });
/* ---------------- around the practice ---------------- */
const $acct = document.getElementById('acct');
const errBox = id => (e => { const el=document.getElementById(id); if(el) el.textContent = e && e.message || String(e); });
const dots = s => !s ? '<span class="muted">not started</span>' :
  `<span class="dots" title="right and quick / right, slow / not right yet">${'<i style="background:var(--ok)"></i>'.repeat(Math.min(s.g,12))}${'<i style="background:var(--yel)"></i>'.repeat(Math.min(s.y,8))}${'<i style="background:var(--no)"></i>'.repeat(Math.min(s.r,8))}</span>`;

function drawAcct(){ const u = Store.user();
  $acct.innerHTML = Store.mode==='local' ? '<span>Saved on this device only</span>'
    : u ? `<span>${esc(u.name)}</span><button data-go="signout">Sign out</button>` : ''; }

function signIn(){ BID = null; K = null;
  app.innerHTML = `<section class="panel"><h2>Welcome to the Kriyah Kingdom</h2>
   <p class="muted">Sign in to see your readers.</p>
   <div class="row"><button class="gold" id="g">Sign in with Google</button></div>
   <h3>Or with email</h3>
   <div class="row"><input class="in" id="em" type="email" placeholder="Email" autocomplete="email"><input class="in" id="pw" type="password" placeholder="Password" autocomplete="current-password"></div>
   <div class="row"><button id="si">Sign in</button><button class="plain" id="fp">Forgot password</button></div>
   <p class="err" id="err"></p>
   <p class="muted">New here? <button class="plain" id="newhere">Bring a reader</button></p></section>`;
  document.getElementById('newhere').onclick = () => { JOIN = newJoin(); joinStep(); };
  const v = id => document.getElementById(id).value, err = errBox('err');
  document.getElementById('g').onclick = () => Store.google().catch(err);
  document.getElementById('si').onclick = () => Store.signIn(v('em'), v('pw')).catch(err);
  document.getElementById('fp').onclick = () => v('em') ? Store.resetPassword(v('em')).then(()=>err({message:'We sent a link to that email.'}), err) : err({message:'Type your email first.'});
}

/* ---------------- the front of the kingdom: welcome, sign-up, his shield (SIGN-IN-PLAN.md) ---------------- */
const MICSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1a7 7 0 0 0 6-6.9z"/></svg>';
/* not signed in: the gate, with one big way in (Sign in) and one small one (New here? Bring a reader) */
function welcome(){ BID = null; K = null; RUN = null;
  if(!Gate) return signIn(); app.innerHTML = '';
  Gate.welcome({signin: signIn, join: () => { JOIN = newJoin(); joinStep(); }}); }
/* signed in: his shield on the gate. No boys yet: sign-up starts at "Who is bringing him?" */
async function startPage(){ BID = null; K = null; RUN = null;
  const boys = await Store.boys();
  if(!boys.length){ const [cs, ss] = await Promise.all([Store.classes(), Store.schools()]); if(cs.length || ss.length) return boysPage();
    JOIN = newJoin(); return joinStep(); }
  if(!Gate) return boysPage();
  app.innerHTML = '';
  Gate.readers({boys: boys.map(b=>({id:b.id, name:b.name, rank:b.summary&&b.summary.rank, land:b.summary&&b.summary.land, shield:b.summary&&b.summary.shield})),
    pick: id => { picked = true; openBoy(boys.find(b=>b.id===id)).catch(fail); },
    add: () => { JOIN = newJoin(true); joinStep(); },
    grownups: () => boysPage().catch(fail)}); }

/* sign-up: who is bringing him, an account (only if he has none), his first name and grade, the microphone and the agreement. Then the gate. */
let JOIN = null;
const ROLES = [['parent','Parent'],['rebbe','Rebbe or teacher'],['tutor','Tutor'],['family','Someone in the family'],['other','Someone else']];
const AGREE_V=2;
function newJoin(adding){ const signedIn = Store.mode==='local' || !!Store.user();
  return {i:0, role: adding ? (localStorage.getItem('kriah:role')||'parent') : null, grade:null, boys:[],
    flow: adding ? ['name','mic','start'] : ['who'].concat(signedIn ? [] : ['account'], ['name','mic','start'])}; }
function joinCard(body){ if(Gate) Gate.close();
  const n = JOIN.flow.length, dots = Array.from({length:n}, (_,k)=>`<i class="${k<=JOIN.i?'on':''}"></i>`).join('');
  app.innerHTML = `<section class="joinpage"><div class="joincard" role="form"><div class="dots" aria-label="Step ${JOIN.i+1} of ${n}">${dots}</div>${body}
    ${JOIN.i===0 && JOIN.flow[0]==='who' && Store.user() ? '' : '<p><button class="plain" id="jback">Back</button></p>'}</div></section>`; scrollTo(0,0);
  const jb0 = document.getElementById('jback'); if(jb0) jb0.onclick = () => { if(JOIN.i>0 && JOIN.flow[JOIN.i-1]!=='account'){ JOIN.i--; joinStep(); } else { JOIN = null; Store.user() ? startPage().catch(fail) : welcome(); } }; }
const joinNext = () => { JOIN.i++; joinStep(); };
function joinStep(){ if(!JOIN) return; const step = JOIN.flow[JOIN.i]; Voice.cancel();
  if(step==='account' && Store.user()) return joinNext();
  if(step==='who'){ joinCard(`<h2>Who is bringing him?</h2><p>Tap one.</p><div class="choices">${ROLES.map(([k,l])=>`<button data-role="${k}" class="${JOIN.role===k?'on':''}">${l}</button>`).join('')}</div>`);
    app.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{ JOIN.role = b.dataset.role; if(JOIN.role==='rebbe') JOIN.flow = JOIN.flow.filter(x=>x!=='start'); else if(!JOIN.flow.includes('start')) JOIN.flow.push('start'); try{ localStorage.setItem('kriah:role', JOIN.role); }catch(e){} joinNext(); }); return; }
  if(step==='account'){ joinCard(`<h2>Your account</h2><p>So his reading is saved on any phone or computer, and only you see his report.</p>
      <button class="gold" id="g">Continue with Google</button><p class="or">or</p>
      <input class="in" id="em" type="email" placeholder="Your email" autocomplete="email"><input class="in" id="pw" type="password" placeholder="Make a password (8 or more letters)" autocomplete="new-password">
      <button id="su" style="width:100%;min-height:52px">Make my account</button><p class="err" id="err"></p>
      <p class="muted">Already have one? <button class="plain" id="hasacct">Sign in</button></p>`);
    const v = id => document.getElementById(id).value, err = errBox('err');
    document.getElementById('g').onclick = () => Store.google().catch(err);
    document.getElementById('su').onclick = () => Store.signUp(v('em'), v('pw')).catch(err);
    document.getElementById('pw').onkeydown = e => { if(e.key==='Enter') document.getElementById('su').click(); };
    document.getElementById('hasacct').onclick = () => { JOIN = null; signIn(); }; return; }
  if(step==='name'){ const many = JOIN.role==='rebbe';
    joinCard(many ? `<h2>Your readers</h2><p>Type each boy's first name, one on each line. A nickname is fine. No last names.</p>
      <textarea id="bns" rows="6" placeholder="Moshe&#10;Dovid&#10;Yosef"></textarea>
      <p class="muted">A name for the class, if you like:</p><input class="in" id="cname" placeholder="e.g. Kitah Alef" maxlength="30" autocomplete="off">
      <button class="gold" id="addb">Next</button><p class="err" id="err"></p>
      <p class="muted">Only a class for now? Type its name and leave the boys empty: the parents add their sons with its code. <button class="plain" id="jskip">Skip for now</button></p>`
    : `<h2>Your reader</h2><p>His first name, or a nickname. No last name.</p>
      <input class="in" id="bn" placeholder="First name" maxlength="30" autocomplete="off">
      <p class="muted">His grade:</p><div class="grades">${['K','1','2','3','4','5','6+'].map(g=>`<button data-grade="${g}" class="${JOIN.grade===g?'on':''}">${g}</button>`).join('')}</div>
      <button class="gold" id="addb">Next</button><p class="err" id="err"></p>
      ${Store.canShare && JOIN.flow[0]==='who' ? `<p class="muted">Did his parent give you a code? Type it here instead.</p><div class="row"><input class="in" id="sc" placeholder="Code" maxlength="8" autocomplete="off" style="width:9em"><button id="joinb">Join</button></div><p class="err" id="err4"></p>` : ''}`);
    const jb = document.getElementById('joinb'); if(jb) jb.onclick = () => Store.joinBoy(document.getElementById('sc').value).then(() => { JOIN.boys = []; joinNext(); }, errBox('err4'));
    const sk = document.getElementById('jskip'); if(sk) sk.onclick = () => { JOIN = null; boysPage().catch(fail); };
    app.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{ JOIN.grade=b.dataset.grade; app.querySelectorAll('[data-grade]').forEach(x=>x.classList.toggle('on', x===b)); });
    const err = errBox('err'), go = document.getElementById('addb');
    go.onclick = async () => { if(go.disabled) return; go.disabled = true;
      try{ const names = many ? document.getElementById('bns').value.split(/\n+/).map(x=>x.trim()).filter(Boolean) : [document.getElementById('bn').value];
        const cn = many && document.getElementById('cname').value.trim();
        if(many && !names.length && cn){ await Store.addClass(cn); JOIN = null; return boysPage().catch(fail); }   // a class only: parents add their sons with its code
        if(!names.length || !names[0].trim()) throw new Error(many ? 'Type at least one first name, or a class name.' : 'Type his first name.');
        JOIN.boys = []; for(const n of names) JOIN.boys.push(await Store.addBoy(n));
        if(cn){ const c = await Store.addClass(cn); for(const b of JOIN.boys) await Store.joinClass(b.id, c.code); }
        joinNext(); }catch(e){ go.disabled = false; err(e); } };
    const bn = document.getElementById('bn'); if(bn){ bn.focus(); bn.onkeydown = e => { if(e.key==='Enter') go.click(); }; } return; }
  if(step==='mic') return micStep();
  if(step==='start') return startStep();
}
/* the last step for one new boy: where he starts. Just starting: his first lesson. Reads some already: the checkup finds the exact lesson (placement). */
function startStep(){ const b = JOIN.boys[0], one = esc(b.name);
  joinCard(`<h2>Where does ${one} start?</h2><p>Tap one.</p><div class="choices"><button data-start="new">He is just starting</button><button data-start="place">He reads some Hebrew</button></div>
    <p class="muted">Reads some already? A short checkup finds his exact lesson. He reads, you tap.</p>`);
  app.querySelectorAll('[data-start]').forEach(x=>x.onclick=()=>{ const place = x.dataset.start==='place'; JOIN = null;
    openBoy(b, place ? () => firstTime(placePage) : null).catch(fail); }); }
/* the microphone: he says one sound and the bar jumps with his voice. Nobody goes on until it hears him. The one-line agreement (HoS 2026-12-16: no checkbox) is on the same card. */
function micStep(){ const cloud = Store.mode==='cloud', one = JOIN.boys.length===1 ? esc(JOIN.boys[0].name) : 'him';
  joinCard(`<h2>Turn on the microphone</h2><p>Kriyah Kingdom listens while ${one} reads. The microphone must be on.</p>
    <button class="gold" id="micon">Turn on the microphone</button>
    <div id="mict" hidden><p>Now have ${one} say this, nice and loud:</p><p class="big"><bdi dir="rtl">אַ</bdi></p><p class="muted">It sounds like "ah". Say it first; he says it after you.</p>
      <div class="meter" aria-hidden="true"><b></b></div><p class="heard" id="mics" aria-live="polite">Listening...</p></div>
    <div id="micx" hidden><p class="err">The microphone is blocked.</p><ul class="help">
      <li><b>Chromebook or computer:</b> tap the small sign at the left of the web address, and set Microphone to Allow.</li>
      <li><b>iPad or iPhone:</b> tap "aA" at the left of the web address, then Website Settings, then Microphone: Allow.</li>
      <li><b>Android phone:</b> tap the small sign at the left of the web address, then Permissions, then Microphone.</li></ul>
      <button id="mictry" style="width:100%;min-height:52px">I turned it on. Try again</button>
      ${cloud ? '' : '<p class="muted">This copy saves nothing, so you may also <button class="plain" id="micskip">go on without the microphone</button>.</p>'}</div>
    ${cloud ? `<p class="agree">By going on, you agree that his reading, never with a name, may be recorded and used to help other children learn to read.</p>`
      : '<p class="muted">This copy is on this device only. It saves no recordings.</p>'}
    <button class="gold" id="micgo" hidden disabled>Go to the gate</button>`);
  let heard = false; const $ = id => document.getElementById(id), meter = app.querySelector('.meter');
  const ready = () => { $('micgo').disabled = !heard; };
  const listen = async () => { $('micx').hidden = true;
    if(!Voice.supported() || !await Voice.enable()){ $('micx').hidden = false; return; }
    $('micon').hidden = true; $('mict').hidden = false; $('micgo').hidden = false;
    Voice.hear(lv => meter.style.setProperty('--lv', lv), () => { heard = true; meter.style.setProperty('--lv', 1); $('mics').textContent = 'We heard him! ✓'; KriahSound && KriahSound.jewel && KriahSound.jewel(3); ready(); }); };
  $('micon').onclick = listen; $('mictry').onclick = listen;
  if($('micskip')) $('micskip').onclick = () => { heard = true; $('micgo').hidden = false; $('micon').hidden = true; ready(); $('micgo').click(); };
  $('micgo').onclick = async () => { if($('micgo').disabled) return; $('micgo').disabled = true;
    const consent = {v:AGREE_V, role:JOIN.role||'parent', at:Date.now(), heard:true, saves:cloud};
    try{ localStorage.setItem('kriah:agreed', JSON.stringify(consent)); }catch(e){}
    const boys = JOIN.boys, grade = JOIN.grade;
    try{ for(const b of boys){ const S = await Store.getState(b.id); S.consent = consent; if(grade) S.grade = grade; await Store.putState(b.id, S); } }catch(e){ console.warn(e); }
    if(boys.length===1 && JOIN.flow.includes('start') && !((S0=>S0&&S0.course&&S0.course.at)(await Store.getState(boys[0].id).catch(()=>null)))) return joinNext();   // a new boy: where he starts
    JOIN = null; if(boys.length===1) openBoy(boys[0]).catch(fail); else startPage().catch(fail); };
  if(Voice.stream) listen();   // already on (a second reader): go straight to listening
}
/* reading needs the microphone on a signed-in copy: when it is off, he sees how to turn it on. mid: it went off in the middle of practice */
function micNeeded(onOK, mid){ if(Gate) Gate.close(); Stage.off();
  app.innerHTML = `<section class="panel micneed"><h2>${mid?'The microphone went off':'Turn on the microphone'}</h2>
   <p>Kriyah Kingdom listens while ${name()} reads. Ask your grown-up to turn the microphone on.</p>
   <ul class="help"><li><b>Chromebook or computer:</b> tap the small sign at the left of the web address, and set Microphone to Allow.</li>
    <li><b>iPad or iPhone:</b> tap "aA" at the left of the web address, then Website Settings, then Microphone: Allow.</li>
    <li><b>Android phone:</b> tap the small sign at the left of the web address, then Permissions, then Microphone.</li></ul>
   <div class="row"><button class="gold" id="mtry">I turned it on. Try again</button><button data-go="court">Back</button></div><p class="err" id="err"></p></section>`;
  document.getElementById('mtry').onclick = async () => { if(await Voice.enable()) onOK(); else errBox('err')({message:'Still off. Look for the small sign at the left of the web address.'}); }; }
function micWatch(){ Voice.watch(() => { if(RUN && Voice.on){ Voice.off(); micNeeded(() => { Voice.on = true; micWatch(); show(); }, true); } }); }

async function boysPage(){ BID = null; K = null; RUN = null;
  const [boys, classes, schools] = await Promise.all([Store.boys(), Store.classes(), Store.schools()]);
  const staff = !boys.length && (classes.length || schools.length) ? 1 : 0;   // a rebbe or principal with no boys: the gold is his class or school (SHIP, 2026-12-17)
  app.innerHTML = `<section class="panel"><h2>${boys.length ? 'Who is reading today?' : staff ? 'Add a boy' : 'Add your son'}</h2>
   <div class="boys">${boys.map(b=>`<div class="boy"><div class="grow"><b>${esc(b.name)}</b> ${b.summary&&b.summary.rank?crown(b.summary.rank):''}<br><span class="muted">${b.summary ? esc(b.summary.lesson ? 'Today: '+b.summary.lesson+(b.summary.land?' ('+b.summary.land+')':'') : b.summary.top[0] ? 'Working on: '+b.summary.top[0].t : 'Now learning: '+b.summary.step) : 'Start with the first lesson'}</span>${b.summary&&b.summary.week!=null?`<br><span class="muted">This week: read on ${b.summary.week} of 7 days.</span>`:''}${b.summary&&b.summary.home?`<br><span class="muted">At home: ${esc(b.summary.home)}</span>`:''}</div>
     ${dots(b.summary)}<button class="gold" data-boy="${esc(b.id)}">Start</button></div>`).join('')}</div>
   <h3>${boys.length?'Add another boy':'His first name'}</h3>
   <div class="row"><input class="in" id="bn" placeholder="First name or nickname" maxlength="30" autocomplete="off"><button id="addb" class="${boys.length||staff?'':'gold'}">Add</button></div><p class="err" id="err"></p>
   <p class="note">First name or a nickname only. No last name is needed.</p></section>
   ${boys.length ? `<section class="panel"><h3 style="margin-top:0">His rebbe</h3><p class="muted">If his rebbe uses this too, type the class code he gives you. Then his rebbe can see his gap map and practice with him.</p>
   <div class="boys">${boys.map(b=>`<div class="boy"><div class="grow"><b>${esc(b.name)}</b> <span class="muted">${b.classId?'is in '+esc(b.className||'a class'):'no class yet'}</span></div>
     ${b.classId?`<button data-leave="${esc(b.id)}">Leave the class</button>`:`<input class="in" style="width:9em" placeholder="Class code" data-code="${esc(b.id)}"><button data-join="${esc(b.id)}">Join</button>`}
     ${Store.mine(b)?`<button class="plain" data-rm="${esc(b.id)}">Remove</button>`:`<button class="plain" data-step="${esc(b.id)}">Stop seeing him</button>`}</div>`).join('')}</div><p class="err" id="err2"></p></section>`:''}
   ${Store.canShare ? `<section class="panel"><h3 style="margin-top:0">A tutor or the other parent</h3>
   ${boys.filter(b=>Store.mine(b)).length ? `<p class="muted">Give them a code, so they can practice with him and see the same plan. It works for 7 days.</p>
   <div class="boys">${boys.filter(b=>Store.mine(b)).map(b=>`<div class="boy"><div class="grow"><b>${esc(b.name)}</b> <span class="code" data-shown="${esc(b.id)}" hidden></span></div><button data-share="${esc(b.id)}">Make a code</button></div>`).join('')}</div>` : ''}
   <p class="muted">Got a code from a parent? Type it here.</p>
   <div class="row"><input class="in" id="sc" placeholder="Code" maxlength="8" autocomplete="off" style="width:9em"><button id="joinb">Join</button></div><p class="err" id="err4"></p></section>` : ''}
   <section class="panel"><h3 style="margin-top:0">For rebbeim: my classes</h3>
   ${classes.length?`<div class="boys">${classes.map((c,i)=>`<div class="boy"><div class="grow"><b>${esc(c.name)}</b><br><span class="muted">Code for parents: </span><span class="code">${esc(c.code)}</span></div><button data-class="${esc(c.id)}"${staff&&!i?' class="gold"':''}>Open the class</button></div>`).join('')}</div>`
    :'<p class="muted">Make a class, then give its code to the parents. Each boy joins when his parent types the code.</p>'}
   <div class="row"><input class="in" id="cn" placeholder="Class name, e.g. Kitah Alef" maxlength="30" autocomplete="off"><button id="addc">Make a class</button></div><p class="err" id="err3"></p></section>
   ${Store.canSchool ? `<section class="panel"><h3 style="margin-top:0">For principals: my school</h3>
   ${schools.length?`<div class="boys">${schools.map(x=>`<div class="boy"><div class="grow"><b>${esc(x.name)}</b><br><span class="muted">Code for rebbeim: </span><span class="code">${esc(x.code)}</span></div><button data-school="${esc(x.id)}"${staff&&!classes.length?' class="gold"':''}>Open the school</button></div>`).join('')}</div>`
    :'<p class="muted">Make your school, then give its code to your rebbeim. Each rebbe adds his class with the code, and you see every class on one page.</p>'}
   ${schools.length?'':`<div class="row"><input class="in" id="sn" placeholder="School name" maxlength="30" autocomplete="off"><button id="adds">Make a school</button></div>`}<p class="err" id="err5"></p></section>` : ''}`;
  Store.library().then(L => { if(L && app.querySelector('.boys')) app.insertAdjacentHTML('beforeend', voiceLib(L)); }, ()=>{});
  const byId = Object.fromEntries(boys.map(b=>[b.id,b]));
  app.querySelectorAll('[data-boy]').forEach(x=>x.onclick=()=>openBoy(byId[x.dataset.boy]));
  app.querySelectorAll('[data-class]').forEach(x=>x.onclick=()=>classPage(x.dataset.class).catch(fail));
  document.getElementById('addb').onclick = () => Store.addBoy(document.getElementById('bn').value).then(b=>openBoy(b), errBox('err'));
  document.getElementById('bn').onkeydown = e => { if(e.key==='Enter') document.getElementById('addb').click(); };
  document.getElementById('addc').onclick = () => Store.addClass(document.getElementById('cn').value).then(boysPage, errBox('err3'));
  app.querySelectorAll('[data-school]').forEach(x=>x.onclick=()=>schoolPage(x.dataset.school).catch(fail));
  const ads=document.getElementById('adds'); if(ads) ads.onclick = () => Store.addSchool(document.getElementById('sn').value).then(boysPage, errBox('err5'));
  app.querySelectorAll('[data-join]').forEach(x=>x.onclick=()=>{ const c=app.querySelector(`[data-code="${x.dataset.join}"]`).value; Store.joinClass(x.dataset.join,c).then(boysPage, errBox('err2')); });
  app.querySelectorAll('[data-leave]').forEach(x=>x.onclick=()=>Store.leaveClass(x.dataset.leave).then(boysPage, errBox('err2')));
  app.querySelectorAll('[data-share]').forEach(x=>x.onclick=()=>Store.shareBoy(x.dataset.share, byId[x.dataset.share].name).then(code=>{
    const el=app.querySelector(`[data-shown="${x.dataset.share}"]`); el.textContent=code; el.hidden=false; x.textContent='Make a new code'; }, errBox('err4')));
  const jb=document.getElementById('joinb'); if(jb){ jb.onclick=()=>Store.joinBoy(document.getElementById('sc').value).then(boysPage, errBox('err4'));
    document.getElementById('sc').onkeydown=e=>{ if(e.key==='Enter') jb.click(); }; }
  app.querySelectorAll('[data-step]').forEach(x=>x.onclick=()=>{ if(x.dataset.sure) return Store.leaveBoy(x.dataset.step).then(boysPage, errBox('err2'));
    x.dataset.sure='1'; x.textContent='Tap again: you will no longer see '+byId[x.dataset.step].name; });
  app.querySelectorAll('[data-rm]').forEach(x=>x.onclick=()=>{ if(x.dataset.sure) return Store.removeBoy(x.dataset.rm).then(boysPage, errBox('err2'));
    x.dataset.sure='1'; x.textContent='Tap again to erase '+byId[x.dataset.rm].name+' and all his practice'; });
}

async function classPage(cid){ BID = null; K = null; RUN = null;
  const cs = await Store.classes(), c = cs.find(x=>x.id===cid); if(!c) return boysPage();
  const boys = await Store.classBoys(cid), groups = {};
  boys.forEach(b=>{ const s=b.summary, k = !begun(s) ? 'zz:Not started yet' : s.top[0] ? s.top[0].type+':'+s.top[0].t : 'zy:No clear gap: keep going'; (groups[k]=groups[k]||[]).push(b); });
  const keys = Object.keys(groups).sort((a,b)=>groups[b].length-groups[a].length || a.localeCompare(b));
  app.innerHTML = `<section class="panel"><h2>${esc(c.name)}</h2><p class="muted">${boys.length} ${boys.length===1?'boy':'boys'}. Code for parents: <span class="code">${esc(c.code)}</span></p>
   <p>Boys with the same problem are together. Each group has a ready 5-minute lesson: open it, teach the group, done.</p>
   ${keys.map((k,gi)=>{ const g=groups[k], h=!/^z[yz]:/.test(k)&&g[0].summary&&g[0].summary.top[0];
     return `<div class="group"><h3>${esc(k.split(':').slice(1).join(':'))} (${g.length})</h3>${h&&window.KriahLesson?`<details class="lessonbox" ${gi===0?'open':''}><summary>The 5-minute lesson for ${g.length===1?'him':'these '+g.length+' boys'}</summary>${window.KriahLesson.render(h, g.map(b=>b.name).sort(), lessonPeg, groupKnown(g))}</details>`:''}<div class="boys">${groups[k].sort((a,b)=>a.name.localeCompare(b.name)).map(b=>{ const s=b.summary;
     return `<div class="boy"><div class="grow"><b>${esc(b.name)}</b> ${s&&s.rank?crown(s.rank):''}<br><span class="muted">${s?(s.lesson?'Today: '+esc(s.lesson):'Step: '+esc(s.step))+(s.top[0]&&s.top[0].where?' · <bdi>'+esc(s.top[0].where)+'</bdi>':'')+' · '+(typeof s.lessons==='number' ? s.lessons+(s.lessons===1?' lesson':' lessons')+' done' : s.sessions+(s.sessions===1?' practice':' practices'))+(s.best?' · race best '+s.best:''):'not started'}</span></div>${dots(s)}<button class="noprint" data-cboy="${esc(b.id)}">Practice with him</button></div>`; }).join('')}</div></div>`; }).join('') || '<p class="muted">No boys yet. Give the parents the code.</p>'}
   ${Store.canSchool?`<div class="noprint schoolline">${c.schoolId?`<p class="muted">Your principal sees this class: <b>${esc(c.schoolName||'your school')}</b>. <button class="plain" id="unl">Take it out of the school</button></p>`
     :`<p class="muted">Does your principal use this? Type the school code he gives you.</p><div class="row"><input class="in" id="schc" placeholder="School code" maxlength="8" autocomplete="off" style="width:9em"><button id="lnk">Add to the school</button></div>`}<p class="err" id="err6"></p></div>`:''}
   <div class="row noprint"><button class="gold" data-go="boys">Back</button><button onclick="print()">Print</button></div></section>`;
  const byId = Object.fromEntries(boys.map(b=>[b.id,b]));
  app.querySelectorAll('[data-cboy]').forEach(x=>x.onclick=()=>openBoy(byId[x.dataset.cboy]));
  const lnk=document.getElementById('lnk'); if(lnk) lnk.onclick=()=>Store.linkClass(cid, document.getElementById('schc').value).then(()=>classPage(cid), errBox('err6'));
  const unl=document.getElementById('unl'); if(unl) unl.onclick=()=>{ if(unl.dataset.sure) return Store.unlinkClass(cid).then(()=>classPage(cid), errBox('err6'));
    unl.dataset.sure='1'; unl.textContent='Tap again: the principal will no longer see this class'; };
}

/* the principal's page: every class on one page. He sees how each class is moving and which boys show a sign worth checking; nothing to change. */
async function schoolPage(sid){ BID = null; K = null; RUN = null;
  const sc = (await Store.schools()).find(x=>x.id===sid); if(!sc) return boysPage();
  const classes = (await Store.schoolClasses(sid)).sort((a,b)=>a.name.localeCompare(b.name));
  const all = await Promise.all(classes.map(c=>Store.classBoys(c.id)));
  const kind = b => { const s=b.summary; return !begun(s) ? 'new' : s.move==='steady' ? 'stuck' : s.move==='moving' ? 'moving' : 'new'; };
  let tot={boys:0,moving:0,stuck:0,new:0}, flagged=[];
  const rows = classes.map((c,i)=>{ const bs=all[i], n={moving:0,stuck:0,new:0};
    bs.forEach(b=>{ n[kind(b)]++; const sg=(b.summary&&b.summary.signs)||[]; if(sg.length) flagged.push({c:c.name, b:b.name, sg}); });
    tot.boys+=bs.length; tot.moving+=n.moving; tot.stuck+=n.stuck; tot.new+=n.new;
    const steps={}; bs.forEach(b=>{ if(b.summary&&b.summary.checkup){ const k=b.summary.step; steps[k]=(steps[k]||0)+1; } });
    const tops={}; bs.forEach(b=>{ const t=b.summary&&b.summary.top&&b.summary.top[0]; if(t) tops[t.t]=(tops[t.t]||0)+1; });
    const top=Object.entries(tops).sort((a,b)=>b[1]-a[1])[0];
    return `<tr><td><b>${esc(c.name)}</b></td><td>${bs.length}</td><td class="ok">${n.moving}</td><td class="${n.stuck?'warn':''}">${n.stuck}</td><td>${n.new}</td>
      <td>${top?esc(top[0])+' <span class="muted">('+top[1]+')</span>':'<span class="muted">none yet</span>'}</td></tr>`; }).join('');
  app.innerHTML = `<section class="panel"><h2>${esc(sc.name)}</h2>
   <p class="muted">${classes.length} ${classes.length===1?'class':'classes'}, ${tot.boys} ${tot.boys===1?'boy':'boys'}. Code for rebbeim: <span class="code">${esc(sc.code)}</span></p>
   ${classes.length?`<div class="sumrow"><div><b>${tot.moving}</b><span>moving up</span></div><div class="${tot.stuck?'warn':''}"><b>${tot.stuck}</b><span>no new step in 3 weeks</span></div><div><b>${tot.new}</b><span>just started</span></div><div class="${flagged.length?'warn':''}"><b>${flagged.length}</b><span>signs worth checking</span></div></div>
   <div class="tablewrap"><table class="school"><thead><tr><th>Class</th><th>Boys</th><th>Moving up</th><th>No new step in 3 weeks</th><th>Just started</th><th>Most common gap</th></tr></thead><tbody>${rows}</tbody></table></div>
   <h3>Signs worth checking</h3>${flagged.length?`<p class="muted">These are signs, not a diagnosis. Talk with his rebbe and parents about a full evaluation.</p><ul class="flags">${flagged.map(f=>`<li><b>${esc(f.b)}</b> <span class="muted">(${esc(f.c)})</span>: ${f.sg.map(esc).join('; ')}</li>`).join('')}</ul>`:'<p class="muted">None right now.</p>'}`
   :'<p>No classes yet. Give your rebbeim the code above. Each rebbe opens his class and types it under "Does your principal use this?"</p>'}
   <div class="row noprint"><button class="gold" data-go="boys">Back</button>${classes.length?'<button onclick="print()">Print</button>':''}</div></section>`;
}

/* ---------------- the Voice Library: is it growing? Numbers only, never a name or a recording ---------------- */
const PLENTY = 300;   // recordings of one step that count as "plenty" for the computer listener to start learning it
function voiceLib(L){ const wk = 'w'+Math.floor(Date.now()/6048e5), week = (L.weeks||{})[wk]||0, hrs = (L.ms||0)/36e5;
  const rows = STEPS.filter(sp=>!sp.mean).map(sp=>{ const n=(L.steps||{})[sp.id]||0; return `<tr><td>${esc(sp.name)}</td><td>${n.toLocaleString()}</td><td class="${n>=PLENTY?'ok':'warn'}">${n>=PLENTY?'Plenty':'Needs more'}</td></tr>`; }).join('');
  return `<section class="panel voicelib"><h3 style="margin-top:0">The Voice Library</h3><p class="muted">Every word a boy reads aloud is saved with no name. This is how the kingdom's own computer listener learns.</p>
   <div class="sumrow"><div><b>${(L.clips||0).toLocaleString()}</b><span>words read aloud</span></div><div><b>${hrs<10?hrs.toFixed(1):Math.round(hrs)}</b><span>hours of reading</span></div><div><b>${(L.readers||0).toLocaleString()}</b><span>readers</span></div><div><b>${week.toLocaleString()}</b><span>this week</span></div></div>
   <details><summary>Which steps have plenty, and which need more</summary><div class="tablewrap"><table class="school"><thead><tr><th>Step</th><th>Recordings</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></details></section>`; }

/* ---------------- recordings: only with the parent's permission ---------------- */
/* the grown-ups' lock: a number written in words, which a young child will not read by accident */
const ONES=['','one','two','three','four','five','six','seven','eight','nine'], TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function grownups(){
  const n = 21 + Math.floor(Math.random()*79), words = TENS[Math.floor(n/10)] + (n%10 ? '-'+ONES[n%10] : '');
  app.innerHTML = `<section class="panel"><h2>For grown-ups</h2><p>This report is for parents, rebbeim and tutors.</p>
   <p>To open it, type this number in digits: <b>${words}</b></p>
   <div class="row"><input class="in" id="gnum" inputmode="numeric" autocomplete="off" style="width:7em"><button class="gold" id="gopen">Open</button><button data-go="home">Back</button></div><p class="err" id="err"></p></section>`;
  const go = () => { if(+document.getElementById('gnum').value === n){ app.innerHTML = window.KriahReport.render(K, {name:who||'him', rank:rankOf(K), today:today(), N}); window.scrollTo(0,0); }
    else errBox('err')({message:'That is not the number. Try again.'}); };
  document.getElementById('gopen').onclick = go; document.getElementById('gnum').onkeydown = e => { if(e.key==='Enter') go(); };
}

/* ---------------- memory pegs: see it, hear it, say it, write it (pegs.js) ---------------- */
const PEGS = window.KriahPegs;
function pegFor(it){ if(!it||!PEGS) return null;
  if(it.step==='let') return PEGS.letters[it.parts[0]] ? Object.assign({key:it.parts[0]}, PEGS.letters[it.parts[0]]) : null;
  if(it.step==='nek') return PEGS.neks[it.neks[0]] ? Object.assign({key:it.neks[0]}, PEGS.neks[it.neks[0]]) : null;
  return null; }
/* the picture fades as he learns it, until only the letter is left */
const fadeOf = id => ({NEW:1, LEARNING:1, RIGHT:.45, FAST:.15, KEPT:.15})[K.status(id)] ?? 1;
function pegCard(it, p){ return `<div class="pegcard"><div class="pegpic" style="--fade:${fadeOf(it.id)}">${p.svg}</div>
  <p class="pegline">${heb(p.line)}</p><p class="muted">${esc(p.name)}: <b>${esc(p.sound)}</b></p></div>`; }
/* a peg picture for the rebbe's group lesson (full picture: it is for teaching it the first time) */
const lessonPeg = (x, nek) => { const p = PEGS && (nek ? PEGS.neks[x] : PEGS.letters[x]);
  return p ? `<div class="pegcard mini"><div class="pegpic" style="--fade:1">${p.svg}</div><p class="muted">${heb(p.line)}</p></div>` : ''; };
const pairOf = (a,b) => PEGS && (PEGS.pairs[a+'|'+b] || PEGS.pairs[b+'|'+a]);
function teachPeg(step, pct, sec){
  const items=(step.teach.both||[step.id]).map(id=>K.ITEM[id]), withPeg=items.map(i=>[i,pegFor(i)]).filter(x=>x[1]);
  const two = withPeg.length===2; let anchor = two && pairOf(withPeg[0][1].key, withPeg[1][1].key);
  /* the note names the letter one way (Beis); say it the way the card does (Veis) */
  const DUO={Beis:'Veis',Veis:'Beis',Kaf:'Chaf',Chaf:'Kaf',Pei:'Fei',Fei:'Pei',Tuf:'Suf',Suf:'Tuf'};
  if(anchor) withPeg.forEach(([i,p])=>{ const o=DUO[p.name]; if(o) anchor=anchor.replace(new RegExp('\\b'+o+'\\b(?! sofis)','g'), p.name); });
  const tr = withPeg.filter(([i])=>i.step==='let' && window.KriahTracer && KriahTracer.has(i.parts[0]));
  app.innerHTML=`<section class="panel teach flash"><div class="bar"><i style="width:${pct}%"></i></div><div class="top"><span>${esc(sec)}</span><span>Learn first (not scored)</span></div>
   <h2 style="text-align:center;margin-top:10px">${two?`Two look-alikes: ${esc(withPeg[0][1].name)} and ${esc(withPeg[1][1].name)}`:`Meet ${esc(withPeg[0][1].name)}`}</h2>
   <div class="pegrow">${withPeg.map(([i,p])=>pegCard(i,p)).join('')}</div>
   ${anchor?`<p class="anchor">${heb(anchor)}</p>`:''}
   <ol class="how ogsteps">
    <li><b>See and hear:</b> point to the picture and read the line to him.</li>
    <li><b>Say it together</b> 3 times: the name, the picture, the sound.${p0say(withPeg)}</li>
    ${tr.length?`<li><b>Trace it:</b> he traces it with his finger on the screen 3 times, saying its sound each time. <span class="row trrow">${tr.map(([i,p])=>`<button data-trace="${esc(i.parts[0])}" data-trn="${esc(p.name)}">Trace ${esc(p.name)}</button>`).join('')}</span></li>`:''}
    <li><b>Write it from memory:</b> cover the screen. He writes it with his finger on the table, then you both look and check.</li>
    ${two?'<li><b>Which is which?</b> Point to one, he says its sound. Then the other. Mix them up 4 times.</li>':''}</ol>
   ${step.teach.cue?`<p class="muted"><b>What to look for:</b> ${heb(step.teach.cue)}</p>`:''}
   <div class="row" style="justify-content:center"><button class="gold" id="tdone">Done, go on</button></div></section>`;
  Voice.cancel(); Game.Sound.play('sfx-pop-2', .4);
  document.getElementById('tdone').onclick=()=>{ step.teach=null; show(); };
  app.querySelectorAll('[data-trace]').forEach(b=>b.onclick=()=>KriahTracer.open(b.dataset.trace, esc(b.dataset.trn), n=>{ if(n>=3){ b.classList.add('traced'); b.textContent='Traced '+b.dataset.trn+' \u2713'; } }));
}
const p0say = ps => ps.length ? ' <span class="muted">('+ps.map(([i,p])=>esc(p.how)).join(' ')+')</span>' : '';

/* ---------------- the game ---------------- */
function questLine(){ const g=RUN&&RUN.G&&RUN.G.g; if(!g) return '';
  const pct=Math.min(100,Math.round(100*g.right/g.goal));
  return `<div class="quest"><span>Quest: <b>${g.right}</b> / ${g.goal} right</span><span class="qbar"><i style="width:${pct}%"></i></span>${g.run>=2?`<span class="run">${g.run} in a row</span>`:''}${g.jewels.length?`<span class="gem">&#9670; ${g.jewels.length}</span>`:''}</div>`; }
let toastT=null;
function toast(m){ if(!m) return; let el=document.getElementById('toast'); if(!el){ el=document.createElement('div'); el.id='toast'; el.setAttribute('aria-live','polite'); document.body.appendChild(el); }
  el.className='toast '+m.kind; el.innerHTML=(m.kind==='jewel'?'<span class="tg">&#9670;</span> ':'')+esc(m.text)+(m.show?` <bdi dir="rtl" class="hx">${esc(m.show)}</bdi>`:'');
  el.style.display='block'; clearTimeout(toastT); toastT=setTimeout(()=>{ el.style.display='none'; }, 1800); }
function homeGame(){ const T=Game.treasure(K), HT=window.KriahHeart, came=HT?HT.month(K.S, today()):0, calm=HT&&HT.calm(K.S), goal=Game.goalFor(K.S);   // HEART: days he came this month, never a streak that breaks
  return `<div class="gamebar"><span>&#127919; Today's quest: <b>${goal} right</b></span><span>&#9670; <b>${T.total}</b> crown ${T.total===1?'jewel':'jewels'}</span>${came?`<span>&#127775; <b>${came}</b> ${came===1?'day':'days'} this month</span>`:''}
   <button class="plain snd" data-go="sound">${Game.Sound.muted?'Sound: off':'Sound: on'}</button>${HT?`<button class="plain snd" data-go="calm" title="Bigger letters, fewer items">${calm?'Slow and big: on':'Slow and big: off'}</button>`:''}</div>`; }
/* after a checkup: if he already reads whole lands solidly, the grown-up may start him further along the course (never automatic) */
let lastWasCheck = false;
/* THE ONE SYSTEM, placement (docs/kriah/PROMPT.md B3): the checkup walks the course, lesson by lesson (letters, then nekudos,
   then each rule with 4 words, then the siddur lines); a section stops after 3 misses. He starts at the first lesson with something
   he did not read right; what comes before counts as "read right once" and comes back in his warm-ups until it is solid.
   The grown-up confirms the start: nothing moves by itself. */
function placePage(){ const Y=window.KriahSystem, C=window.KriahCourse, day=today(), P=Y.placeStart(), secs=Y.placeSections();
  const norm=x=>String(x||'').normalize('NFC'), byShow={}; K.BANK.forEach(i=>{ const k=norm(i.show); if(!byShow[k]) byShow[k]=i.id; });
  Stage.off(); Voice.cancel(); let it=Y.placeItem(P), n=0;
  const draw=()=>{ if(!it) return placeEnd(P);
    const sec=secs.find(x=>x.id===it.sec), k=sec.items.findIndex(x=>x.show===it.show)+1, line=/\s/.test(it.show), word=!line&&it.show.replace(/[^א-ת]/g,'').length>1;
    const ids=[...C.skillsOf(it.show, it.kind)], lets=ids.filter(x=>x.startsWith('L:')).map(x=>x.slice(2)), neks=ids.filter(x=>x.startsWith('N:')).map(x=>x.slice(2)).filter(x=>N[x]);
    const opts=lets.flatMap(p=>twinsOf(p).map(t=>({code:'TWIN:'+key(p,t.o), label:'Said '+esc(t.o)}))).concat(neks.flatMap(q=>ntwinsOf(q).map(t=>({code:'NTWIN:'+key(q,t.o), label:'Said '+esc(N[t.o].n)})))).slice(0,3);
    app.innerHTML=`<section class="panel run place"><div class="hud"><div class="bar"><i style="width:${Math.round(100*(P.si+k/sec.items.length)/secs.length)}%"></i></div><div class="top"><span>Checkup: ${esc(sec.name)}</span><span>${k} of ${sec.items.length}</span></div></div>
      <div class="kid"><div class="big ${line?'line':word?'word':''}">${esc(it.show)}</div></div>
      <div class="adult"><p class="should">He should say: <b>${esc(it.say)}</b></p>
      <div class="answers"><button class="ok" data-a="1">Right</button>${opts.map(o=>`<button class="no" data-a="0" data-c="${esc(o.code)}">${o.label}</button>`).join('')}<button class="no" data-a="0">Not yet</button></div>
      <p class="muted">A slip is asked again later, with another card. You choose where he starts at the end.</p>
      <div class="row"><button class="plain" data-go="home">Stop for now</button></div></div></section>`;
    if(scrollY>0) scrollTo(0,0);
    app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const ok=b.dataset.a==='1', code=b.dataset.c||null, id=byShow[norm(it.show)];
      if(id) K.record(id, ok, ok?null:(code||'WRONG'), 1500, day, 'check');   // the old gap map still sees it
      it=Y.placeAnswer(K.S, P, ok, day, code); n++; save(); draw(); }); };
  draw(); }
function placeEnd(P){ const Y=window.KriahSystem, C=window.KriahCourse, r=Y.placeResult(P), L=r.lesson, land=C.LANDS[L.u];
  K.S.checkupDone=true; save(true);
  const land0=C.SEQ.findIndex(s=>s.u===L.u), earlier=land0>=0 && land0<r.start ? land0 : (r.start>0 ? r.start-1 : -1);   // starting earlier: the start of his land (or the lesson before)
  app.innerHTML=`<section class="panel placeend"><h2>Where ${name()} starts</h2>
    <p class="placeline">${esc(r.line).replace(esc(L.t), '<b>'+esc(L.t)+'</b>')}</p>
    <p class="muted">${esc(land.name)}, lesson ${r.start+1} of ${C.SEQ.length}. Everything before it comes back in his warm-ups until it is solid.</p>
    <div class="row"><button class="gold" id="placego">Start him at ${esc(L.t)}</button>${earlier>0?`<button id="placeearly">Start earlier: ${esc(C.SEQ[earlier].t)}</button>`:''}${r.start?`<button id="place0">Start at the first lesson</button>`:''}</div></section>`;
  const done=(i)=>{ if(i) Y.placeApply(K.S, i, today(), i===r.start ? r.fix : null); delete K.S.fromOld; save(true); front(); };   // front: a new boy still walks through his gate first; on a day he already did, the courtyard
  document.getElementById('placego').onclick=()=>done(r.start); const z=document.getElementById('place0'); if(z) z.onclick=()=>done(0);
  const e=document.getElementById('placeearly'); if(e) e.onclick=()=>done(earlier); }
/* the gap map names the course lesson that teaches what the gap is about (grown-ups only) */
function courseFor(h){ const C=window.KriahCourse; if(!C) return ''; const toks=[h.a,h.b,h.step].filter(Boolean);
  let i = h.type==='EAR' ? 0 : C.SEQ.findIndex(x=>(x.n||[]).some(t=>toks.includes(t) || toks.includes(t.replace('\u05BC',''))));
  if(i<0) return ''; const x=C.SEQ[i], at=(window.KriahCourse?KriahCourse.at(K.S):0)||0;
  return `<dt>In the course</dt><dd><b>${esc(x.t)}</b> (${esc(C.LANDS[x.u].name)})${i<at?'. He passed it; it comes back in his warm-ups.':'. He gets there in order.'}</dd>`; }
function reward(r){
  const R=rankOf(K), rose = R.i > (K.S.rank||0); if(rose){ K.S.rank=R.i; save(true); }
  if(!r){ return map(true); }
  Game.Sound.play(rose?'sfx-fanfare-2':r.stars===3?'sfx-fanfare-1':'sfx-star-'+r.stars);
  const nx = R.next ? `<p class="muted">Next rank: <b>${esc(R.next)}</b>, ${R.left} ${R.unit||'step'}${R.left===1?'':'s'} to go.</p>` : '';
  app.innerHTML = `${rose?`<section class="panel newrank"><div class="bigcrown">&#9819;</div><h2>${name()} is now ${/^[AEIOU]/.test(R.name)?'an':'a'} ${esc(R.name)}!</h2><p>${name()} ${esc(RANKS[R.i].why)}. That is a real step up in the Kriyah Kingdom.</p></section>`:''}
   <section class="panel reward"><div class="stars">${[1,2,3].map(n=>`<span class="${n<=r.stars?'on':''}">&#9733;</span>`).join('')}</div>
   <h2>${r.right>=r.goal?'Quest complete!':'Well done!'}</h2>
   <ul class="won"><li>&#10004; ${r.right} right today${r.right>=r.goal?` (goal: ${r.goal})`:`. Today's goal was ${r.goal}; next time!`}</li>
    <li>&#9733; ${r.newBest?`New best: <b>${r.bestRun} in a row!</b>`:`Best run today: ${r.bestRun} in a row`}</li>
    ${r.jewels.length?`<li>&#9670; <b>${r.jewels.length} new crown ${r.jewels.length===1?'jewel':'jewels'}:</b> ${r.jewels.slice(0,12).map(id=>`<bdi dir="rtl" class="hx">${esc(K.ITEM[id].show)}</bdi>`).join(' &nbsp; ')}${r.jewels.length>12?` and ${r.jewels.length-12} more`:''}</li>`:''}
    ${r.streak>1?`<li>&#128293; ${r.streak} days in a row</li>`:''}</ul>
   <p>${crown(R.name)}</p>${nx}
   <div class="row"><button class="gold" data-go="court">Done</button><button data-go="palace">The palace</button><button data-go="map">Gap map</button></div></section>`;
}
/* The palace: each new rank opens a new room (2.0 Kingdom art). His own progress only, never other children. */
const ROOMS = [
  {id:'treasury', rank:0, name:'The Treasury',  pic:'ycw-k-vault',     what:'Your crown jewels'},
  {id:'library',  rank:1, name:'The Library',   pic:'ycw-k-library',   what:'Memory pictures. Trace a letter'},
  {id:'trophies', rank:2, name:'The Trophy Hall', pic:'ycw-k-trophies', what:'Your best records'},
  {id:'study',    rank:3, name:'The Study Hall', pic:'ycw-k-hall',     what:'The road to Kriyah master'},
  {id:'light',    rank:4, name:'The Hall of Light', pic:'ycw-k-gate-hall', one:true, what:'The reading rules you know'},
  {id:'summit',   rank:5, name:'The Summit',    pic:'ycw-k-summit',    what:'The crown of the Prince'}];
/* what the General says on walking into each room (VOICE: the child never has to read English; VOICE-LINES 'room-*') */
const ROOMSAY = {treasury:'Your treasure! Every letter you learn shines here.', library:'Your library! Tap a picture to see it big.',
  trophies:'Your trophies! Can you beat your best?', study:'Your road! Every land you finish lights up.', light:'The Hall of Light! Every rule you know is a gold seal.',
  summit:'The Summit! The whole kingdom is proud of you!', palace:'Your palace! Each new rank opens a new room.', locked:'Not yet! A new rank opens it.'};
const roomSay = k => { if(window.KKSay && ROOMSAY[k]) KKSay.speak(ROOMSAY[k]); };
const roomPic = (r, part) => r.one ? `art/${r.pic}.webp` : `art/${r.pic}-${part||2}.webp`;
let roomBack='palace';   // a room opened from its courtyard door goes back to the courtyard; from the palace, to the palace (REVIEW)
function palace(){ roomBack='palace';
  const R=rankOf(K); Stage.on(); document.body.classList.add('inpalace'); if(scrollY>0) scrollTo(0,0);
  app.innerHTML=`<section class="palace"><div class="phead"><h2>${name()}'s palace</h2><p>${crown(R.name)} Each new rank opens a new room.</p></div>${palShelf()}
   <div class="rooms">${ROOMS.map(r=>{ const open=R.i>=r.rank || r.id==='library' || r.id==='treasury';   /* a room with its own courtyard door is his already: never shown locked here (REVIEW R1) */
     return `<button class="room ${open?'open':'locked'}" data-room="${r.id}"><img src="${roomPic(r)}" alt="" loading="lazy"><span class="rname">${esc(r.name)}</span>
       <small>${open?esc(r.what):'Opens for a '+esc(RANKS[r.rank].name)}</small>${open?'':'<i class="lock" aria-hidden="true">&#128274;</i>'}</button>`; }).join('')}</div>
   <div class="row" style="justify-content:center"><button class="gold" data-go="court">Back to the courtyard</button></div></section>`;
  roomSay('palace');
  app.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{ const r=ROOMS.find(x=>x.id===b.dataset.room);
    if(R.i<r.rank && r.id!=='library' && r.id!=='treasury'){ Game.Sound.play('sfx-pop-1'); roomSay('locked');
      return toast({kind:'run', text:`${r.name} opens when ${who||'he'} is a ${RANKS[r.rank].name}`+(r.rank===R.i+1&&R.left?`: ${R.left} ${R.unit}${R.left===1?'':'s'} to go.`:'.')}); }
    room(r); }); }
/* HEART: his shelf hangs in his palace as his own banner (WORLD-PLAN 4.5; ROOMS-WORLD agreed 22:55). Only his chosen words; a tap opens the Treasury, where he changes it (one door). */
function palShelf(){ const C=window.KriahCourse, sf=shelfWords(); if(!sf.length) return '';
  const pic=w=>C.wordPic&&C.wordPic(w)?`<img src="art/${C.wordPic(w)}.webp" alt="" onerror="this.remove()">`:'';
  return `<button class="myshelf palshelf" data-room="treasury" aria-label="Your shelf">${sf.map(w=>`<span class="shelfw">${pic(w)}<b><bdi dir="rtl" lang="he">${esc(w.show)}</bdi></b></span>`).join('')}</button>`; }
function room(r){
  Stage.on(); document.body.classList.add('inpalace'); Game.Sound.play('sfx-chest', .6); if(scrollY>0) scrollTo(0,0);
  const bg = r.one ? `<img src="${roomPic(r)}" alt="">` : [1,2,3].map(n=>`<img src="${roomPic(r,n)}" alt="">`).join('');
  let body='';
  if(r.id==='treasury') body=treasureTiles();
  else if(r.id==='library'){ const cm=((K.S.course||{}).met||[]).concat([...(window.KriahCourse?KriahCourse.knownBefore((K.S.course||{}).at||0):[])]).map(t=>/^[a-z]/.test(t)?'N:'+t:'L:'+t), met=K.BANK.filter(i=>['let','nek'].includes(i.step)&&((K.S.items[i.id]&&K.S.items[i.id].h.length)||cm.includes(i.id))&&pegFor(i));   // met in practice or in the course
    body=`<div class="row" style="justify-content:center;margin-bottom:12px"><button class="gold" data-go="page">Read a page (with a grown-up)</button></div>${met.length?`<p>Every letter and nekudah you have met. Tap one to see it big${window.KriahTracer?' and trace it':''}.</p>`:''}
     <div class="pegshelf">${met.map(i=>`<button class="pegmini" data-peg="${esc(i.id)}"><span class="pegpic" style="--fade:${fadeOf(i.id)}">${pegFor(i).svg}</span><small>${esc(pegFor(i).name)}</small></button>`).join('')||'<p class="muted">Your shelf fills up with every lesson.</p>'}</div>`; }
  else if(r.id==='trophies'){ const CS=courseStats(), days=[...new Set((K.S.days||[]).map(d=>d.day).concat(CS.days))].sort((a,b)=>a-b); let best=0,run=0; days.forEach((d,i)=>{ run=(i&&d===days[i-1]+1)?run+1:1; best=Math.max(best,run); });
    const cat={}; (K.S.catches||[]).forEach(c=>{ cat[c.pair]=Math.max(cat[c.pair]||0,c.hit); });
    const T=[['&#127984;','Castles won', CS.won],['&#128220;','Lessons won', CS.lessons],['&#128214;','Words you can read', CS.words],['&#127775;','Days you came this month', window.KriahHeart?KriahHeart.month(K.S, today()):0],   // his lessons first; the practice records once he has one
      ...[['&#9733;','Most in a row, right', K.S.bestRun||0],['&#9201;','One-minute race, best', K.S.best||0],['&#127919;','Most right in one day', Math.max(0,...(K.S.days||[]).map(d=>d.right))]].filter(x=>x[2]>0),
      ...Object.entries(cat).map(([p,h])=>['&#10024;',`Caught <bdi dir="rtl" class="hx">${esc(p.split('|')[0])}</bdi>, best`, h])];
    body=`<p>Your own records. Beat them!</p><div class="trophies">${T.map(([ic,l,v])=>`<div class="trophy"><span class="tic">${ic}</span><b>${v}</b><small>${l}</small></div>`).join('')}</div>`; }
  else if(r.id==='study'){ const C=window.KriahCourse, at=(window.KriahCourse?KriahCourse.at(K.S):0)||0;   // the road of the course: one stone per land
    body=`<p>The road to the Siddur. Every land you finish lights up.</p><ol class="road">${C.LANDS.map((l,u)=>{ const xs=C.SEQ.map((x,i)=>[x,i]).filter(([x])=>x.u===u), first=xs[0][1], last=xs[xs.length-1][1], d=at>last, now=!d&&at>=first;
      return `<li class="${d?'done':now?'now':''}"><span>${d?'&#10004;':now?'&#9654;':''}</span>${esc(l.name)}${now?` <small>(${at-first} of ${xs.length})</small>`:''}</li>`; }).join('')}</ol>`; }
  else if(r.id==='light'){ const C=window.KriahCourse, at=(window.KriahCourse?KriahCourse.at(K.S):0)||0;   // the course's rule lessons (not a letter, not a gate)
    const xs=C.SEQ.map((x,i)=>[x,i]).filter(([x])=>x.n&&x.n.some(t=>C.RULES[t]));   // the rule lessons, by what they teach (not by title)
    body=`<p>The reading rules. Each one you know is a gold seal.</p><div class="seals">${xs.map(([x,i])=>`<div class="seal ${at>i?'on':''}"><i>&#10022;</i><small>${esc(x.t)}</small></div>`).join('')}</div>`; }
  else if(r.id==='summit'){ body=`<div class="bigcrown">&#9819;</div><h3>${name()}, Prince of the Kingdom</h3><p>You read the Siddur smoothly. The whole kingdom is proud of you!</p>`; }
  app.innerHTML=`<section class="roomview"><div class="roombg ${r.one?'one':''}">${bg}</div><div class="roomcard"><h2>${esc(r.name)}</h2>${body}
    <div class="row"><button ${r.id==='library'?'':'class="gold" '}data-go="${roomBack}">${roomBack==='court'?'Back to the courtyard':'Back to the palace'}</button></div></div></section>`;   // one gold button: in the Library it is Read a page
  roomSay(r.id);
  if(r.id==='library') Store.library().then(L => { const c=app.querySelector('.roomcard h2'); if(!L||!c) return; const wk=(L.weeks||{})['w'+Math.floor(Date.now()/6048e5)]||0;
    if(wk) c.insertAdjacentHTML('afterend', `<p class="libline">This week the kingdom read <b>${wk.toLocaleString()}</b> words aloud. ${name()}'s voice is on the shelf too.</p>`); }, ()=>{});
  app.querySelectorAll('[data-peg]').forEach(b=>b.onclick=()=>{ const it=K.ITEM[b.dataset.peg]; if(!it) return; const p=pegFor(it); if(!p) return;
    const can=it.step==='let'&&window.KriahTracer&&KriahTracer.has(it.parts[0]);
    const o=document.createElement('div'); o.className='stageover pegover'; o.innerHTML=`<div class="tracecard">${pegCard(it,Object.assign({},p))}<p class="muted">${esc(p.how)}</p>
      <div class="row" style="justify-content:center">${can?`<button class="gold" id="ptr">Trace ${esc(p.name)}</button>`:''}<button id="pcl">Close</button></div></div>`;
    document.body.appendChild(o); o.querySelectorAll('.pegpic').forEach(x=>x.style.setProperty('--fade',1)); o.querySelector('#pcl').onclick=()=>o.remove();
    if(can) o.querySelector('#ptr').onclick=()=>{ o.remove(); KriahTracer.open(it.parts[0], esc(p.name)); }; });
}
function treasureTiles(){
  const C=window.KriahCourse, at=(window.KriahCourse?KriahCourse.at(K.S):0)||0, passed=new Set();   // a letter or nekudah whose course lesson he passed shines too
  if(C) C.SEQ.forEach((x,i)=>{ if(i<at) (x.n||[]).forEach(t=>passed.add(/^[a-z]/.test(t)?'N:'+t:'L:'+t)); });
  const T=Game.treasure(K), J=K.S.jewels||{}, solid=id=>Game.SOLID.includes(K.status(id))||J[id]||passed.has(id), have=T.all.filter(i=>solid(i.id)).length;
  const F=((K.S.heart||{}).found||[]).map(f=>C&&C.WORDS.find(w=>w.show===f.show)).filter(Boolean);   // HEART: the treasure words from his chests
  const HT=window.KriahHeart, sh=HT&&HT.shield(K.S), shTop=HT?`<div class="myshield"><button class="plain" data-go="shield" aria-label="${sh?'Your shield. Tap to change it':'Choose your shield'}">${HT.shieldArt(sh, sh?'':'blank')}</button><b>${sh?'Your shield':'Choose your shield!'}</b></div>`:'';   // HEART: his own shield
  const sf=shelfWords();
  return shTop + shelfHTML() + (F.length?`<h3 style="margin-top:0">From your treasure chests</h3><div class="tiles jewels words chestwords">${F.map(w=>`<button class="tile jw ${sf.includes(w)?'onshelf':''}" data-shelf="${esc(w.show)}"><b><bdi dir="rtl" lang="he">${esc(w.show)}</bdi></b><small>${esc(w.mean)}</small></button>`).join('')}</div>`:'') + courseJewels() + `<p>Every letter you learn is a crown jewel. ${have ? `${have} of ${T.all.length} shine!` : 'Your first ones shine after your first lesson!'}</p>
   <div class="tiles jewels">${T.all.map(i=>`<button class="tile ${solid(i.id)?'jw':''}" data-peg="${esc(i.id)}" title="${esc(i.say)}"><b>${esc(i.show)}</b><small>${solid(i.id)?'&#9670;':'&nbsp;'}</small></button>`).join('')}</div>`
; }
/* his course in numbers (the Trophy Hall): castles and lessons won, real words he read right twice, the days he won a lesson */
function courseStats(){ const C=window.KriahCourse, S=K.S.course||{}; if(!C) return {won:0, lessons:0, words:0, days:[]}; const at=S.at||0, h=S.h||{}, done=S.done||{};
  return {won:C.LANDS.filter((l,u)=>{ const last=C.SEQ.reduce((e,x,i)=>x.u===u?i:e,-1); return at>last; }).length, lessons:Object.keys(done).length,
    words:C.WORDS.filter(w=>{ const x=h[w.show]; return x&&x.length>=2&&x[x.length-1]&&x[x.length-2]; }).length, days:Object.values(done).filter(d=>typeof d==='number')}; }
/* HEART: his shelf, the words he chose to put up (WORLD-PLAN 4.5: "he chooses where things go"); empty places show where the next one goes */
function shelfWords(){ const C=window.KriahCourse, HT=window.KriahHeart, E=earnedWords(); if(!C||!HT||!HT.shelf) return [];
  return HT.shelf(K.S, E.map(w=>w.show)).map(x=>E.find(w=>C.nfc(w.show)===C.nfc(x))).filter(Boolean); }
function shelfHTML(){ const C=window.KriahCourse, HT=window.KriahHeart; if(!HT||!HT.toShelf||!earnedWords().length) return ''; const sf=shelfWords();
  const pic=w=>C.wordPic&&C.wordPic(w)?`<img src="art/${C.wordPic(w)}.webp" alt="" onerror="this.remove()">`:'';
  return `<div class="myshelf" aria-label="Your shelf">${Array.from({length:HT.SHELF},(x,i)=>sf[i]?`<button class="shelfw" data-shelf="${esc(sf[i].show)}" aria-label="${esc(sf[i].mean)}">${pic(sf[i])}<b><bdi dir="rtl" lang="he">${esc(sf[i].show)}</bdi></b></button>`:`<i class="shelfslot ${i===sf.length?'next':''}" aria-hidden="true"></i>`).join('')}</div>`; }
/* the real words he earned: his chest words and the words he read right twice in a row (course.js WORDS: checked, with meanings) */
function earnedWords(){ const C=window.KriahCourse; if(!C) return []; const h=(K.S.course&&K.S.course.h)||{}, out=[];
  ((K.S.heart||{}).found||[]).forEach(f=>{ const w=C.WORDS.find(x=>x.show===f.show); if(w&&!out.includes(w)) out.push(w); });
  C.WORDS.forEach(w=>{ const x=h[w.show]; if(x&&x.length>=2&&x[x.length-1]&&x[x.length-2]&&!out.includes(w)) out.push(w); });
  return out; }
/* from the course: each castle he won, and each word he read right twice in a row */
function courseJewels(){ const C=window.KriahCourse; if(!C) return ''; const at=(window.KriahCourse?KriahCourse.at(K.S):0)||0, h=(K.S.course&&K.S.course.h)||{};
  const won=C.LANDS.filter((l,u)=>{ const last=C.SEQ.reduce((e,x,i)=>x.u===u?i:e,-1); return at>last; }), ws=C.WORDS.filter(w=>{ const x=h[w.show]; return x&&x.length>=2&&x[x.length-1]&&x[x.length-2]; });   // real words only (made-up beats are practice, not treasure), with what each means
  if(!won.length && !ws.length) return '';
  return `<h3 style="margin-top:0">Castles won: ${won.length} of ${C.LANDS.length}</h3>${won.length?`<p>${won.map(l=>'&#127984; '+esc(l.name)).join(' &nbsp; ')}</p>`:''}
   ${ws.length?`<p>Words you can read:</p><div class="tiles jewels words">${ws.slice(-40).map(w=>`<button class="tile jw ${shelfWords().includes(w)?'onshelf':''}" data-shelf="${esc(w.show)}">${C.wordPic&&C.wordPic(w)?`<img src="art/${C.wordPic(w)}.webp" alt="" onerror="this.remove()">`:''}<b><bdi dir="rtl" lang="he">${esc(w.show)}</bdi></b><small>${esc(w.mean)}</small></button>`).join('')}</div>`:''}`; }

function keepClip(it, mark){
  Voice.stop().then(c=>{ if(c) return Store.addClip({blob:c.blob, type:c.type, ms:c.ms, item:it.id, say:it.say, step:it.step, mark, talk:c.talk}); })
    .catch(e=>console.warn('recording not saved', e)); }

document.addEventListener('click', e => { const t = e.target.closest('[data-shelf]'); if(!t || !window.KriahHeart || !KriahHeart.toShelf) return;   // HEART: his shelf (WORLD-PLAN 4.5)
  const have = earnedWords().map(w=>w.show), was = KriahHeart.shelf(K.S, have).length, now = KriahHeart.toShelf(K.S, t.dataset.shelf, have).length; save(true);   // REVIEW: both counts over the same earned words (a stale word never reads as 'full')
  Game.Sound.play(now > was ? 'sfx-coin-1' : 'sfx-pop-1', .6); if(window.KKSay) KKSay.speak(now > was ? 'On your shelf!' : now === was ? 'Your shelf is full. Tap one to take it down.' : 'Taken down.');
  const box = app.querySelector('.myshelf'); if(box) box.outerHTML = shelfHTML(); const on = new Set(shelfWords().map(w=>w.show));
  app.querySelectorAll('.tile[data-shelf]').forEach(b => b.classList.toggle('onshelf', on.has(b.dataset.shelf))); });
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if(!g) return; const v = g.dataset.go;
  if(!['sound','calm','shield','today','check','race','catch','build','pegs','trace'].includes(v)) Stage.off();
  if(v==='grownups') return grownups();
  if(v==='treasure') return room(ROOMS[0]);
  if(v==='palace') return palace();
  if(v==='sound'){ const m=Game.Sound.toggle(); g.textContent = m?'Sound: off':'Sound: on'; return; }
  if(v==='shield' && window.KriahHeart){ KriahHeart.chooser(K.S, {art:'art/kk-shields.webp', picked:()=>{ save(true); Game.Sound.play('sfx-chest', .6); room(ROOMS.find(x=>x.id==='treasury')); }}); return; }   // HEART: he chooses his shield
  if(v==='calm' && window.KriahHeart){ const on=!KriahHeart.calm(K.S); KriahHeart.setCalm(K.S, on); save(true); g.textContent = on?'Slow and big: on':'Slow and big: off'; return; }   // HEART: one tap for the grown-up

  if(v==='boys'){ Voice.off(); if(RUN&&RUN.stop) RUN.stop(); RUN=null; save(true); boysPage().catch(fail); }
  else if(v==='signout'){ save(true); Store.signOut(); } });
function fail(e){ app.innerHTML = `<section class="panel"><h2>Something did not load</h2><p>${esc(e&&e.message||e)}</p><div class="row"><button class="gold" onclick="location.reload()">Try again</button></div></section>`; }

Store.onUser(u => { drawAcct(); if(JOIN){ if(u && JOIN.flow[JOIN.i]==='account') JOIN.i++; return joinStep(); } if(!u) welcome(); else if(!BID) startPage().catch(fail); });
window.__kriah = {get K(){return K;}, RANKS, rankOf: ()=>K&&rankOf(K), Brain, Store, summaryOf: ()=>K&&summaryOf(K), piecesOf, buildWords, pegRound, traceList, catchPair};
})();
