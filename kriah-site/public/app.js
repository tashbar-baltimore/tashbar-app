/* Kriah site: the screens. The practice screens are the same as the one-page tool
   (docs/kriah/index.html); around them: sign-in, "my boys", and "my class". 
   The other screens live in app-door.js, app-grownups.js, app-palace.js and app-garden.js (STRUCTURE, 2026-12-18);
   index.html loads them first. All five share one scope (classic scripts), so no code changed. */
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
function courseRank(K){ const C = window.KriahCourse; if(!C) return {r:0, left:0}; const last = C.SEQ[C.SEQ.length-1], fin = !!(K.S.course && K.S.course.done && last && K.S.course.done[last.id] != null);   /* SHIP 12-23: course.js keeps 'at' on the last lesson even after it is passed, so a finished course counts as past it (else no boy ever became Prince) */
  const at = fin ? C.SEQ.length : Math.max(C.at(K.S)||0, (K.S.course&&K.S.course.at)||0),   /* at() stops at the last lesson; after the last land is passed course.at is past it (PROOF: else no boy ever became Prince) */ endOf = u => C.SEQ.reduce((e,x,i)=>x.u===u?i:e, -1);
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
async function openBoy(b, then){ try{ localStorage.setItem('kriah:last', b.id); }catch(e){} who = b.name; if(window.KKSay) KKSay.name(b.name); BID = b.id; BOY = b; if(!Gate) app.innerHTML = '<section class="panel"><p>Opening...</p></section>';
  const [S] = await Promise.all([Store.getState(b.id), Voice.supported() ? Voice.enable() : null]);   // the microphone: his voice lights the gate (nothing is saved by it)
  K = Brain(S); fromOld(); Voice.keep = KKConsent.canRecord(K.S);   // STEP 4: recorded only with his parent's or guardian's yes
  if(Store.mode==='cloud' && Store.records && KKConsent.needsAsk(K.S) && K.S.consentLater!==today()) return consentPage(() => { Voice.keep = KKConsent.canRecord(K.S); (then||front)(); });   // before the split (or never asked): once, before he reads
  (then||front)(); }
/* a boy who practiced on the site before the course (live until the one system): no course record, but an old one. He is not sent back to Alef:
   his golden door and the grown-up's gold button open placement ("Find his place") until it ends (REVIEW, tonight's goal 4: nothing live is lost). */
function fromOld(){ const S=K.S; if(!S.course && !S.fromOld && (S.checkupDone || (S.sessions||0)>0 || Object.keys(S.items||{}).length)){ S.fromOld=1; save(true); } }
/* ---- the front door (gate.js): every day starts at the Royal Gate, then the courtyard ---- */
const Gate = window.KriahGate;
/* SHIP 12-22: the grown-ups' corner (grown.js), one place on every screen from the gate on. Outside a lesson or the tour one tap is the grown-ups' page. */
function grownTap(){ const G=window.KKGrown; if(!G) return home();
  const tourOn=document.querySelector('.kktour');
  if(tourOn) return G.ask([['Skip the tour', ()=>{ const s=document.querySelector('.kktour [data-t=skip]'); if(s) s.click(); else dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})); }, true], ['Grown-ups page', toGrown]]);
  if(document.querySelector('.qtop')) return G.ask([['Keep going', null, true], ['Leave the lesson (it is saved)', ()=>{ if(window.KriahQuest) KriahQuest.stop(); }]]);
  if(window.KriahDash && KriahDash.on()) return G.ask([['Keep running', null, true], ['Go to the Garden', ()=>KriahDash.skip()], ['Grown-ups page', ()=>{ KriahDash.stop(); toGrown(); }]]);
  toGrown(); }
function toGrown(){ if(window.KriahTour && document.querySelector('.kktour')) dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})); if(Gate) Gate.close(); Stage.off(); if(RUN&&RUN.stop) RUN.stop(); RUN=null; Voice.off&&Voice.off(); save(true); home(); }
function front(){ if(window.KriahHeart) KriahHeart.apply(K.S); if(!Gate) return home(); if(window.KKGrown) KKGrown.show(grownTap); const w=K.S.withToday;
  if(w && w.day===today()) return court();
  const auto = picked; picked = false;   // he already tapped his name on the readers' gate: it opens by itself
  if(!K.S.tourSeen && window.KriahTour){ tourNext = true; KriahTour.preload(); }   // his first time in: the tour is ready when the gate opens
  Gate.gate({name:who||'Yanky', fresh:!(window.KriahCourse?KriahCourse.at(K.S):0), auto, onOpen:()=>{ K.S.withToday={day:today(), who:roleWho()}; save(true); court(); }}); }
let picked = false;
const roleWho = () => { let r=''; try{ r=localStorage.getItem('kriah:role')||''; }catch(e){} return ({parent:'Abba', rebbe:'My rebbe', tutor:'A tutor', family:'A big brother'})[r] || 'Someone else'; };
function court(won){ if(!Gate) return home(); if(wonLater){ won=true; wonLater=false; } { const gd = window.KKJourney && KKJourney.due(K.S, today()); if(gd != null) return KKJourney.gate({S:K.S, g:gd, app, day:today(), save:()=>save(true), done:()=>court(won)}); }   /* GATE 12-22: the gate to his new land comes first (journey.js) */ app.innerHTML=''; if(window.KKGrown) KKGrown.show(grownTap); const w=K.S.withToday||{}, r=Gate.WHO.find(x=>x[0]===w.who)||Gate.WHO[0], R=rankOf(K), done=K.S.checkupDone;
  const cr = courseRank(K).r, rose = cr > (K.S.rank||0); if(rose){ K.S.rank = cr; save(true); }   // a rank from the course is celebrated here; one from practice on the reward screen
  const CL = window.KriahCourse, L = CL.SEQ[CL.at(K.S)], land = CL.LANDS[L.u];
  // today's new letters and nekudos, in Hebrew, on the gold door: a boy who cannot read English still sees what he will learn (WORLD-PLAN section 8)
  const nk = (L.n||[]).find(t => CL.NEK[t] || t==='cholamvav'), mk = nk ? (nk==='shuruk' ? 'וּ' : nk==='cholamvav' ? 'וֹ' : CL.NEK[nk][0]) : '', lt = (L.n||[]).filter(t => CL.NAME[t]);
  const heb = lt.length ? lt.map(t => mk && !/^(shuruk|cholamvav)$/.test(nk) ? t+mk : t).join(' ') : mk ? (/^(shuruk|cholamvav)$/.test(nk) ? 'מ'+mk : 'מ'+mk) : '';
  const rp = window.KriahSystem && KriahSystem.repairDue(K.S), rk = rp && rp.id.slice(0, rp.id.indexOf(':')), rx = rp && rp.id.slice(rp.id.indexOf(':')+1);   // WEEK W9: a repair day, the gold door names the repair he is about to do, not the lesson after it
  const rheb = !rp ? '' : rk==='L' ? rx : rk==='N' ? (rx==='shuruk' ? 'וּ' : rx==='cholamvav' ? 'וֹ' : CL.NEK[rx] ? 'מ'+CL.NEK[rx][0] : '') : '';
  const cy = Gate.courtyard({rank:crown(R.name), read: rp ? 'Fix it: '+CL.skillName(rp.id) : L.t, heb: rp ? rheb : heb, land: land.id, rose, won:!!won, shut: doorsShut(), played: K.S.pathDay === today() && !rp,   /* CLEAR-2: his lesson is done today: the Garden is the gold thing, the lesson door says "Next time" */   // HOS-1218-7: one path, the lesson first
    line: rose ? (window.KriahHeart ? KriahHeart.rankLine(K.S, who||'', R.name) : `${who||'You'} ${who?'is':'are'} now ${/^[AEIOU]/.test(R.name)?'an':'a'} ${R.name}!`) : won ? (((window.KriahHeart && KriahHeart.castle && KriahHeart.castle(K.S, today(), CL.at(K.S))) || `Great work today${who?', '+who:''}!`) + (K.S.pathDay === today() ? ' The Garden is open. Come play!' : '')) : K.S.pathDay === today() && !rp ? 'The Garden is open. Come play!' : K.S.fromOld ? 'Show what you can read!' : (window.KriahCourse?KriahCourse.at(K.S):0) ? ((window.KriahHeart && KriahHeart.greet(K.S, today(), who||'')) || `Today: ${L.t}. ${land.line}`) : 'Today you start reading! Tap the gold door.',
    onGo: d => { if(d==='read') (K.S.fromOld ? placePage() : startCourse()); else if(d==='garden') toGarden();
      else if(d==='library'){ roomBack='court'; room(ROOMS.find(x=>x.id==='library')); } else if(d==='treasury'){ roomBack='court'; room(ROOMS.find(x=>x.id==='treasury')); } else if(d==='map') palace();
      else if(d==='grownups') home(); else if(d==='tour') tour(L.u); else startPage().catch(fail); }});
  if(window.KKJourney) KKJourney.watch(K.S);   // his road on the courtyard (journey.js)
  if(tourNext && !won && !rose) Promise.resolve(cy).then(() => tour(L.u), () => {}); tourNext = false; }   // the tour starts once the courtyard stands behind it
function toGarden(){ Gate.garden({locked:gardenLocked(), onGo:g=>{ if(g==='court') court(); else if(g==='grownups') home(); else if(g==='catch') catchPage(); else if(g==='build') buildPage(); else if(g==='race') race(); else if(g==='trace') tracePage(); else if(g==='train') trainPage(); else if(g==='mistake') mistakePage(); else if(g==='memory') memoryPage(); else if(g==='ends') memoryPage('ends'); else if(g==='listen'){ const E=['clap','first','blend'], n=K.S.earNext||0; K.S.earNext=(n+1)%3; save(true); startCourse(E[n]); } else pegsPage(); }}); }
/* SHIP 12-22: THE ROYAL RUN (dash.js). His lesson done, he runs from the lesson to the Garden through 6 gates of letters he was taught
   (no wait at doors, no second tap). A new rank still goes to the courtyard first: its ceremony is there. */
function runLetters(){ const C=window.KriahCourse; if(!C) return []; const met=trainMet(), L=C.SEQ[Math.max(0, C.at(K.S)-1)], todays=(L&&L.n||[]).filter(t=>C.NAME&&C.NAME[t]);
  const first=met.filter(c=>todays.some(t=>t.replace(/[\u0591-\u05C7]/g,'')===c.replace(/[\u0591-\u05C7]/g,'')));
  return first.concat(met.filter(c=>!first.includes(c)).reverse()); }
let wonLater = false;
function canRun(){ return !!window.KriahDash && courseRank(K).r <= (K.S.rank||0) && runLetters().length >= 2; }
function royalRun(){ if(!canRun()) return court(true); app.innerHTML='';
  const PG=window.KriahPegs, picOf=c=>{ const P=PG&&PG.letters&&(PG.letters[c]||PG.letters[c.replace(/[\u0591-\u05C7]/g,'')]); return P&&P.pic ? 'art/'+P.pic+'.webp' : null; };
  wonLater = true;   /* the courtyard's own praise (and a land's castle line) comes when he walks back from the Garden */
  KriahDash.run({letters:runLetters(), pic:picOf, twins:c=>twinsOf(c.replace(/[\u0591-\u05C7]/g,'')).map(t=>t.o), S:K.S, day:today(), name:who||'', art:n=>'art/'+n+'.webp',
    onEnd:()=>{ save(true); toGarden(); }}); }
/* HOS-1218-7 ("you start, you get here, you do this"): one path a day. Until today's lesson is done, only the gold door opens;
   the other doors open after it, or when a grown-up opens them for today (For grown-ups). */
function doorsShut(){ const d = today(); return K.S.pathDay !== d && K.S.openDay !== d; }
/* HOS-1218-3: the opening tour of the kingdom (tour.js): by itself the first time he walks in, then from the courtyard's "The kingdom" button. Its gold button is his first step: the golden door. */
let tourNext = false;
function tour(here){ if(!window.KriahTour) return; KriahTour.play({here, onEnd:()=>{ if(!K.S.tourSeen){ K.S.tourSeen=true; save(true); } },
  onGo:()=>{ const d=document.querySelector('.kkdoor[data-door=read]')||document.querySelector('.kkdock [data-door=read]'); if(d) d.click(); }}); }
const app = document.getElementById('app');
const heb = s => esc(s).replace(/[\u0590-\u05FF][\u0590-\u05FF\s\/]*[\u0590-\u05FF]|[\u0590-\u05FF]/g, m=>'<bdi dir="rtl" class="hx">'+m+'</bdi>');
const esc = t => String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const catchN = () => window.KriahCourse && KriahCourse.catchUp ? KriahCourse.catchUp(K.S).length : 0;   // lessons the new course put before his place (optional; his place never moves back)
const hisName = () => esc(who || 'him');
function home(){ if(window.KKGrown) KKGrown.hide();   // the grown-ups' page itself: the corner steps away (its own buttons lead back)
 const H = K.holes(), done = K.S.checkupDone || !!(K.S.course && Object.keys(K.S.course.done||{}).length);   /* WEEK W1: "He is just starting" has no checkup; once he passed a lesson, the page is his day and his map, not "Start the checkup" */
 app.innerHTML = `<section class="panel">
  ${(()=>{ const R=rankOf(K); return `<p style="margin:0 0 8px">${crown(R.name)}${R.next&&done?` <span class="muted">Next rank: <b>${esc(R.next)}</b>, ${R.left} ${R.unit||'step'}${R.left===1?'':'s'} to go</span>`:''}</p>`; })()}
  <h2>${K.S.fromOld?'A new course: find his place':done?'Ready for today':'Start with the checkup'}</h2>
  <p class="muted">${K.S.fromOld?`${who?hisName():'He'} practiced here before. A short checkup (10 to 15 minutes) finds where he starts, so he never goes back to the beginning.`:done?'About 10 minutes: a warm-up of what slipped, then his next lesson.':'10 to 15 minutes. It finds the lesson he should start with.'}</p>
  ${done?homeGame():''}
  <div class="row">${K.S.fromOld?`<button class="gold" data-go="check">${K.S.placeP&&(K.S.placeP.res||[]).length?'Go on with the checkup':'Find his place'}</button>`:done?`<button class="gold" data-go="lesson">Today's lesson</button>${catchN()?`<button data-go="catchup">A catch-up lesson (${catchN()} left)</button>`:''}<button data-go="palace">The palace</button><button data-go="map">${hisName()}'s skill map</button>`:`<button class="gold" data-go="check">${K.S.placeP&&(K.S.placeP.res||[]).length?'Go on with the checkup':'Start the checkup'}</button><button data-go="map">${hisName()}'s skill map</button>`}</div>${K.S.placeP&&(K.S.placeP.res||[]).length?`<p class="muted">Checkup saved: ${K.S.placeP.res.length} cards read. It goes on from the card where he stopped. Nothing is set until the end.</p>`:''}
  ${done&&catchN()?`<p class="muted">The course got new short lessons before his place. Play them any day you like. His place stays where it is.</p>`:''}
  ${done&&H[0]?`<p style="margin-top:14px"><b>Working on now:</b> ${esc(H[0].t)} (${esc(H[0].where)})</p>`:''}
 </section>
 <section class="panel"><h3 style="margin-top:0">How it works</h3><ol class="how">
  <li>Sit next to him. He reads each one aloud.</li>
  <li>Tap <b>Right</b> as soon as he finishes, or tap what went wrong. Your tap also times him, so tap right away.</li>
  <li>Under each one you see what he should say.</li>
  <li>Every answer is saved. From his answers it finds what he still needs and plans tomorrow.</li></ol>
  <h3>For parents: a good routine</h3><ol class="how">
  <li><b>Same time, same device, every day.</b> 10 minutes is enough. Daily matters more than long.</li>
  <li><b>Calm and kind.</b> A slip is information, not a failure. Say "Let's look again," never "No!"</li>
  <li><b>Tap what really happened,</b> even when he fixes it himself a moment later. That is how it finds what he still needs.</li>
  <li><b>Stop on a win.</b> If he is tired, tap <b>Grown-ups</b> (bottom right), then "Leave the lesson"; it is saved.</li>
  <li><b>Once a week,</b> open his skill map and tap "Send to his rebbe."</li></ol>
  <div class="row"><button data-go="court">The courtyard</button><button data-go="tour">The kingdom tour</button>${doorsShut()?`<button data-go="opendoors">Open every door today</button>`:''}<button data-go="boys">Back to my boys</button><button data-go="grownups">For grown-ups: ${hisName()}'s report</button>${Store.mode==='cloud'&&Store.records?`<button data-go="consent">Recording: ${KKConsent.canRecord(K.S)?'yes':'no'}</button>`:''}<button class="plain" data-go="reset">Start over for ${hisName()}</button></div></section>`;
}
let RUN = null, unloading = false; addEventListener('pagehide', () => { unloading = true; }); addEventListener('pageshow', () => { unloading = false; });   // a page that is closing stops its microphone: that is not "the microphone went off"
/* before the very first checkup: 30 seconds on how to sit with him */
function firstTime(go){
  app.innerHTML=`<section class="panel"><h2>Before you start (30 seconds)</h2><ol class="how big4">
   <li><b>Sit next to ${hisName()}.</b> He reads the big card at the top. You tap the buttons under it.</li>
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
 if(Store.mode==='cloud' && Store.records){   // reading needs the microphone (Meir 12-22: required); it records only with his parent's yes (voice.js keep); a device-only copy records nothing
   if(!await Voice.enable()) return micNeeded(()=>startRun(kind));
   Voice.on = true; micWatch(); }
 else Voice.on = false;
 if(kind==='check'){ const secs=K.checkup(); RUN={kind,day,secs,si:0,q:secs[0].items.map(id=>({id})),i:0,total:secs.reduce((n,s)=>n+s.items.length,0),n:0}; }
 else { const q=K.plan(day); RUN={kind,day,q,i:0,total:q.length,n:0}; }
 RUN.G = Game.Session(K, day, RUN.total);
 show();
}
/* today's lesson (course.js + quest.js): one quest in a land of the kingdom; every practice is recorded on a signed-in copy */
async function startCourse(ear, at){   // at: a catch-up lesson (its place in the course), played as an extra
  let lost = false;   // the microphone went off in the middle of the lesson (unplugged, or permission taken away): stop (saved), say so, Try again comes back to today's lesson
  if(!ear && Store.mode==='cloud' && Store.records){ if(!await Voice.enable()) return micNeeded(()=>startCourse(ear, at)); Voice.on = true;
    Voice.watch(() => { if(Voice.on && !lost && !unloading){ lost = true; Voice.off(); window.KriahQuest.stop(); } }); }
  else Voice.on = false;
  app.innerHTML = ''; const back = won => { Voice.cancel(); Voice.on = false; save(true); court(won===true); };
  const norm = x => String(x||'').normalize('NFC'), byShow = {}; K.BANK.forEach(i=>{ const k=norm(i.show); if(!byShow[k]) byShow[k]=i.id; });
  const record = (it, ok, ms, code) => { const id = byShow[norm(it.show)]; if(id) K.record(id, ok, ok?null:(code||'WRONG'), Math.round(ms), today(), 'course'); };
  const twins = it => { const i = K.ITEM[byShow[norm(it.show)]] || (() => { const ids = [...KriahCourse.skillsOf(it.show, it.kind, it.answer)];   // the look-alikes he might have said, in the checkup's words
      return {parts: ids.filter(x=>x.startsWith('L:')).map(x=>x.slice(2)), neks: ids.filter(x=>x.startsWith('N:')).map(x=>x.slice(2)).filter(k=>N[k])}; })();   // an item not in the checkup's bank: its letters and nekudos from the course's map
    const lab = o => `<bdi dir="rtl" lang="he">${esc(o)}</bdi> <small>${esc(it.kind==='name'||it.kind==='pick' ? (KriahCourse.NAME[o]||'') : (KriahCourse.V[o]||''))}</small>`;   // the letter and what it says, so a grown-up who reads no Hebrew can tap it (LESSONS)
    const KN = KriahCourse.knownAfter(KriahCourse.at(K.S)), taught = o => KN.has(o);   // only look-alikes he has been taught: he cannot say one he never learned (LESSONS seat)
    return i.parts.flatMap(p=>twinsOf(p).filter(t=>taught(t.o)).map(t=>({code:'TWIN:'+key(p,t.o), label:lab(t.o)}))).concat(i.neks.flatMap(k=>ntwinsOf(k).filter(t=>taught(t.o)).map(t=>({code:'NTWIN:'+key(k,t.o), label:esc(N[t.o].n)})))).slice(0,3); };   // the same item in the checkup's bank: the gap finder sees it
  window.KriahQuest.play({ear, at, run:r=>!ear && at==null && canRun() && !(r && r.landDone), opens:!ear && doorsShut(), S:K.S, day:today(), name:who||'', record, twins, save:n=>save(n), start:it=>Voice.start(it), clip:(it,m)=>keepClip(it,m), onDone:res=>{ if(!ear && at==null) K.S.pathDay = today(); /* HOS-1218-7: today's path is done, every door opens */ if(window.KriahReport) KriahReport.snapshot(K, today()); if(!ear && at==null && canRun() && !(res && res.landDone)){ Voice.cancel(); Voice.on = false; save(true); return royalRun(); } back(true); }, onStop:()=>lost ? micNeeded(()=>startCourse(ear, at), true) : back()});   // the week-by-week report counts lessons (was after the old practice)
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
   <li>Tap what really happened, even if he fixes it a moment later. That is how it finds what he still needs.</li></ul></details>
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
   ${v.signs.length?`<p><b>Worth checking:</b> ${v.signs.map(x=>nm(x.id)).join(', ')} still slips after 2 repair lessons. Read it with him slowly for a week. If it still slips, ask his rebbe.</p>`:''}
   ${v.reps.length?`<p>Repair lessons: ${v.reps.map(r=>`${nm(r.id)} (${ago(r.day)}${r.pass?'':', again tomorrow'})`).join('; ')}.</p>`:''}</section>`; }
/* the grown-up's LIVE SKILL MAP (HoS 2026-12-22 11:30 ET, FIX-PROMPT item 5): expected skill, his unaided right answers, the gap, the next action, time.
   One row per skill the course has taught by his lesson now, gaps first, then today's lesson; the rest fold under one line. system.js skillMap reads the one record. */
function skillCard(){ const Y=window.KriahSystem; if(!Y||!Y.skillMap||!window.KriahCourse) return '';
  const m=Y.skillMap(K.S, today()), hx=t=>esc(t).replace(/[\u0590-\u05FF][\u0590-\u05FF\s\/+]*[\u0590-\u05FF]|[\u0590-\u05FF]/g, x=>'<bdi dir="rtl" lang="he" class="hx">'+x+'</bdi>');
  const row=r=>`<tr class="${r.gap?'gap':r.now?'now':r.state==='solid'?'ok':''}"><td>${hx(r.name)}</td><td>${r.now?'today':'lesson '+(r.lesson+1)}</td><td>${r.reads?`<b>${r.right}</b> of ${r.reads}`:'<span class="muted">none yet</span>'}</td><td>${esc(r.word)}</td><td>${esc(r.next)}</td></tr>`;
  const head='<tr><th>Skill</th><th>Expected by</th><th>Right, no help</th><th>Now</th><th>What happens next</th></tr>';
  const first=m.rows.filter(r=>r.gap).concat(m.rows.filter(r=>r.now)), rest=m.rows.filter(r=>!r.gap&&!r.now).reverse();
  return `<section class="panel skillmap"><h3 style="margin-top:0">${hisName()}'s skill map</h3>
   <p class="smsum"><span><b>${m.solid}</b> of ${m.expected} expected skills solid</span><span class="${m.gaps.length?'bad':''}"><b>${m.gaps.length}</b> gap${m.gaps.length===1?'':'s'}</span><span>Reading time: <b>${m.today}</b> min today, <b>${m.week}</b> min this week</span></p>
   <p><b>Next:</b> ${hx(m.next.replace(/^Today: ./, x=>x.slice(-1).toUpperCase()))} <span class="muted">(lesson ${m.at+1}, ${esc(m.land.name)})</span></p>
   <table class="smtab">${head}${first.map(row).join('')}</table>
   ${rest.length?`<details><summary>The other ${rest.length} skills he has had, newest first</summary><table class="smtab">${head}${rest.map(row).join('')}</table></details>`:''}
   <p class="muted">Solid: right 3 times in a row, on 2 different days, with no help. A gap: a skill he has had that is slipping or not right yet. "Right, no help" counts his own reads (his last 10), not pointing or the checkup.</p></section>`; }
function map(justDone){
 const R=rankOf(K), rose = justDone && R.i > (K.S.rank||0); if(R.i > (K.S.rank||0)){ K.S.rank=R.i; save(true); }
 const H=K.holes(), st=id=>K.status(id), cls=s=>s==='FAST'||s==='KEPT'?'g':s==='RIGHT'?'y':s==='LEARNING'?'r':'';
 const lab={NEW:'not yet',LEARNING:'not yet right',RIGHT:'right, slow',FAST:'right, quick',KEPT:'kept'};
 /* the tiles read the one record (system.js), the same as the course card above them (REVIEW 2026-12-17: Hei 'right once' above, 'not yet' below) */
 const Y=window.KriahSystem, ycls={solid:'g',once:'y',slipping:'r',missed:'r',new:''}, ylab={solid:'solid',once:'right once',slipping:'slipping',missed:'not yet',new:'not met yet'};
 const tiles=step=>K.BANK.filter(i=>i.step===step).map(i=>{ const y=Y&&Y.state(K.S,i.id); return `<div class="tile ${y?ycls[y]:cls(st(i.id))}" title="${esc(i.say)}"><b>${esc(i.show)}</b><small>${esc(y?ylab[y]:lab[st(i.id)])}</small></div>`; }).join('');
 app.innerHTML=`${skillCard()}${rose?`<section class="panel newrank"><div class="bigcrown">&#9819;</div><h2>${hisName()} is now ${esc(/^[AEIOU]/.test(R.name)?'an':'a')} ${esc(R.name)}!</h2><p>${hisName()} ${esc(RANKS[R.i].why)}. That is a real step up in the Kriyah Kingdom.</p></section>`:''}<section class="panel"><h2>${justDone?'Saved. ':''}Mix-ups to watch at home</h2>
  ${H.length?`<p class="muted">The top one is what to work on now. Today's lesson works on it by itself.</p>${H.slice(0,3).map((h,n)=>`<div class="hole ${n?'second':''}"><h3>${n?'Also: ':''}${esc(h.t)}${h.where?' — <span dir="auto">'+esc(h.where)+'</span>':''}</h3><p class="muted">${esc(h.ev)}</p>
   <dl>${h.cue?`<dt>What to look for</dt><dd><b>${esc(h.cue)}</b></dd>`:''}<dt>What it means</dt><dd>${esc(h.means)}</dd><dt>The fix</dt><dd>${esc(h.fix)}</dd>${courseFor(h)}<dt>Tonight (2 min)</dt><dd>${esc(h.tonight)}</dd></dl></div>`).join('')}`
   :`<p>${Object.keys(K.S.items).length||Object.keys((K.S.sys||{}).r||{}).length?'No pattern of mistakes so far. Keep the daily lesson going.':'No reading yet. His first lesson starts the map.'}</p>`}
  ${courseCard()}<div class="row"><button class="gold" data-go="home">Back</button>${Object.keys(K.S.items).length?'<button data-go="send">Send to his rebbe</button>':''}</div><div id="sendbox"></div></section>
 <section class="panel"><h3 style="margin-top:0">Letters</h3><div class="tiles">${tiles('let')}</div><h3>Nekudos</h3><div class="tiles">${tiles('nek')}</div>
  <p class="muted" style="margin-top:12px">${window.KriahSystem?'Green: solid (right the last 3 times, on 2 days, with no help). Yellow: right once. Red: slipping or not yet. Grey: not met yet.':'Green: right and quick. Yellow: right, slow. Red: not right yet. Grey: not tried yet.'}</p></section>`;
}
app.addEventListener('click',e=>{ const g=e.target.closest('[data-go]'); if(!g) return; const v=g.dataset.go; Voice.cancel(); Stage.off();
 if(RUN&&RUN.stop) RUN.stop(); RUN=null;
 if(v==='tour'){ tourNext = true; court(); return; }   // CLEAR-1: the tour is behind the grown-up door now (the courtyard's top bar keeps only his rank and sound)
 if(v==='opendoors'){ K.S.openDay = today(); save(true); court(); } else if(v==='home'||v==='court') court(); else if(v==='garden') toGarden();   /* GATE 12-22: a Garden game's Back goes back to the Garden (he picks the next game), not the courtyard */ else if(v==='adult') home(); else if(v==='check') (K.S.introSeen||K.S.checkupDone ? placePage() : firstTime(placePage)); else if(v==='lesson') startCourse(); else if(v==='catchup'){ const c=KriahCourse.catchUp(K.S); if(c.length) startCourse(undefined, c[0]); else home(); } else if(v==='today') startCourse();   /* THE ONE SYSTEM B7: the old daily practice is folded into the course (docs/kriah/ONE-LADDER.md) */ else if(v==='map') map(); else if(v==='race') race(); else if(v==='catch') catchPage(); else if(v==='build') buildPage(); else if(v==='page') pagePage(); else if(v==='pegs') pegsPage(); else if(v==='trace') tracePage(); else if(v==='train') trainPage(); else if(v==='mistake') mistakePage(); else if(v==='memory') memoryPage(); else if(v==='ends') memoryPage('ends');
 else if(v==='send'){ map(); const t=summary(), box=document.getElementById('sendbox');
  box.innerHTML='<div class="ask" style="background:transparent;border:2px solid var(--line)"><b>Copy this into an email to his rebbe.</b><textarea id="sumtext" readonly style="width:100%;min-height:220px;margin-top:8px;font:15px/1.45 Nunito,system-ui,sans-serif;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)"></textarea><div class="row"><button id="copysum" class="gold">Copy</button></div></div>';
  document.getElementById('sumtext').value=t; box.scrollIntoView({block:'start'});
  document.getElementById('copysum').onclick=async()=>{ const b=document.getElementById('copysum'); try{ await navigator.clipboard.writeText(t); b.textContent='Copied'; }catch(e){ const a=document.getElementById('sumtext'); a.focus(); a.select(); b.textContent='Selected: press Ctrl+C (or Copy)'; } }; }
 else if(v==='reset'){ if(g.dataset.sure){ K=Brain({}); save(true); home(); } else { g.dataset.sure='1'; g.textContent='Tap again to erase '+(who||'this reader')+'\'s answers'; } } });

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
/* GATE 12-22 (HoS 12-22 09:32 ET: "placement becomes a happy first quest; its validity stays"): the checkup is his first quest in the
   kingdom. The gate behind it, the General greeting him on the first card (no extra screen, no waiting), a lantern for each part of
   the checkup that lights when the part is done (never for right or wrong: the scoring stays neutral, no hints, no clock), a word at
   each checkpoint, and the grown-up's Right / Not yet on the same bottom strip as in a lesson. Stopping keeps his place: the next
   checkup goes on from the card he stopped at. Nothing about where he starts is set until the end, when the grown-up confirms. */
const PQ_HI = ['Welcome to the kingdom! Read me what you can.', 'Welcome back! On we go.'];
const PQ_CHECK = ['A lantern is lit! On to the next part.', 'One more lantern shines! Keep going.', 'Another part done! The road is getting brighter.'];
function placePage(){ const Y=window.KriahSystem, C=window.KriahCourse, day=today(), secs=Y.placeSections();
  const back = K.S.placeP && !K.S.placeP.done && K.S.placeP.v===1 && (K.S.placeP.res||[]).length ? K.S.placeP : null, P = back || Object.assign(Y.placeStart(), {v:1, seen:[]});
  K.S.placeP = P; let hi = back ? PQ_HI[1] : PQ_HI[0], pose = 'forward', lastSec = null, cp = 0;
  const norm=x=>String(x||'').normalize('NFC'), byShow={}; K.BANK.forEach(i=>{ const k=norm(i.show); if(!byShow[k]) byShow[k]=i.id; });
  Stage.off(); Voice.cancel(); let it=Y.placeItem(P), n=0, yes=0, firstYes=!back;
  const draw=()=>{ if(!it){ delete K.S.placeP; return placeEnd(P); }
    if(lastSec && it.sec!==lastSec && !P.seen.includes(lastSec)) P.seen.push(lastSec);
    if(lastSec && it.sec!==lastSec){ hi = PQ_CHECK[cp++ % PQ_CHECK.length]; pose = 'cheer'; } lastSec = it.sec;
    const lamps = secs.map(s=>`<span class="pq-lamp ${s.id===it.sec?'now'+(yes?' yes':''):P.seen.includes(s.id)?'lit':''}" title="${esc(s.name)}"></span>`).join('');
    const sec=secs.find(x=>x.id===it.sec), k=sec.items.findIndex(x=>x.show===it.show)+1, line=/\s/.test(it.show)&&it.show.replace(/[^א-ת]/g,'').length>4, word=!line&&it.show.replace(/[^א-ת]/g,'').length>1;   /* a look-alike pair (ז ו) is big on the scroll, not a small line */
    const ids=[...C.skillsOf(it.show, it.kind)], lets=ids.filter(x=>x.startsWith('L:')).map(x=>x.slice(2)), neks=ids.filter(x=>x.startsWith('N:')).map(x=>x.slice(2)).filter(x=>N[x]);
    const opts=lets.flatMap(p=>twinsOf(p).map(t=>({code:'TWIN:'+key(p,t.o), label:'Said '+esc(t.o)}))).concat(neks.flatMap(q=>ntwinsOf(q).map(t=>({code:'NTWIN:'+key(q,t.o), label:'Said '+esc(N[t.o].n)})))).slice(0,3);
    app.innerHTML=`<section class="panel run place kkquest"><div class="pq-lamps" aria-hidden="true">${lamps}</div><div class="hud"><div class="bar"><i style="width:${Math.round(100*(P.si+k/sec.items.length)/secs.length)}%"></i></div><div class="top"><span>Checkup: ${esc(sec.name)}</span><span>${k} of ${sec.items.length}</span></div></div>
      ${hi?`<div class="pq-hi"><img src="art/kk2-general-${pose==='cheer'?'cheer':'forward'}.webp" alt=""><p>${esc(hi)}</p></div>`:''}
      <div class="kid"><div class="big ${line?'line':word?'word':''}">${esc(it.show)}</div></div>
      <div class="adult pq-adult"><p class="should">He should say: <b>${esc(it.say)}</b></p>
      <div class="answers"><button class="ok qok" data-a="1">&#10003; Right</button><button class="no qno" data-a="0">Not yet</button>${opts.length?`<div class="pq-tw">${opts.map(o=>`<button class="no qno" data-a="0" data-c="${esc(o.code)}">${o.label}</button>`).join('')}</div>`:''}</div>
      <p class="muted">If he slips, another card asks it again later. At the end, you choose where he starts.</p>
      <div class="row"><button class="plain" data-go="home" data-kkbar="stopcheck">Stop for now</button></div></div></section>`;
    if(scrollY>0) scrollTo(0,0); if(hi && window.KKSay) KKSay.speak(hi); hi = '';
    app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const ok=b.dataset.a==='1', code=b.dataset.c||null, id=byShow[norm(it.show)];
      if(id) K.record(id, ok, ok?null:(code||'WRONG'), 1500, day, 'check');   // the old gap map still sees it
      /* Meir 12-23 12:56 AM: he hears it is right at once (a bell and his lantern flashes; his very first Right, the General says so);
         Not yet stays quiet and neutral, and nothing waits: the next card comes straight away */
      yes = ok ? 1 : 0; if(ok){ if(window.KriahSound) KriahSound.jewel(n); if(firstYes && !hi){ hi = 'Yes! You read it!'; pose = 'cheer'; firstYes = false; } }
      it=Y.placeAnswer(K.S, P, ok, day, code); n++; save(); draw(); }); };
  draw(); }
function placeEnd(P){ const Y=window.KriahSystem, C=window.KriahCourse, r=Y.placeResult(P), L=r.lesson, land=C.LANDS[L.u];
  K.S.checkupDone=true; save(true);
  const land0=C.SEQ.findIndex(s=>s.u===L.u), earlier=land0>=0 && land0<r.start ? land0 : (r.start>0 ? r.start-1 : -1);   // starting earlier: the start of his land (or the lesson before)
  if(window.KKSay) KKSay.speak('Every lantern is lit! Your road starts here.');
  app.innerHTML=`<section class="panel placeend kkquest"><div class="pq-lamps done" aria-hidden="true">${Y.placeSections().map(()=>'<span class="pq-lamp lit"></span>').join('')}</div><h2>Where ${hisName()} starts</h2>
    <p class="placeline">${esc(r.line).replace(esc(L.t), '<b>'+esc(L.t)+'</b>')}</p>
    <p class="muted">${esc(land.name)}, lesson ${r.start+1} of ${C.SEQ.length}. Everything before it comes back in his warm-ups until it is solid.</p>
    <div class="row"><button class="gold" id="placego">Start him at ${esc(L.t)}</button>${earlier>0?`<button id="placeearly">Start earlier: ${esc(C.SEQ[earlier].t)}</button>`:''}${r.start?`<button id="place0">Start at the first lesson</button>`:''}</div></section>`;
  const done=(i)=>{ if(i) Y.placeApply(K.S, i, today(), i===r.start ? r.fix : null); K.S.journey = Object.assign(K.S.journey||{}, {from: C.SEQ[i||0].u});   /* journey.js: his road starts in the land the checkup placed him in (no gate behind him is asked) */ delete K.S.fromOld; save(true); front(); };   // front: a new boy still walks through his gate first; on a day he already did, the courtyard
  document.getElementById('placego').onclick=()=>done(r.start); const z=document.getElementById('place0'); if(z) z.onclick=()=>done(0);
  const e=document.getElementById('placeearly'); if(e) e.onclick=()=>done(earlier); }
/* the gap map names the course lesson that teaches what the gap is about (grown-ups only) */
function courseFor(h){ const C=window.KriahCourse; if(!C) return ''; const toks=[h.a,h.b,h.step].filter(Boolean);
  let i = h.type==='EAR' ? 0 : C.SEQ.findIndex(x=>(x.n||[]).some(t=>toks.includes(t) || toks.includes(t.replace('\u05BC',''))));
  if(i<0) return ''; const x=C.SEQ[i], at=(window.KriahCourse?KriahCourse.at(K.S):0)||0;
  return `<dt>In the course</dt><dd><b>${esc(x.t)}</b> (${esc(C.LANDS[x.u].name)})${i<at?'. He passed it; it comes back in his warm-ups.':'. He gets there in order.'}</dd>`; }

function keepClip(it, mark){   /* the microphone still listens; a recording is SAVED only with his parent's or guardian's yes (consent.js) */
  if(!(window.KKConsent && KKConsent.canRecord(K.S))){ Voice.cancel(); return; }   // no yes: nothing recorded (voice.js keep is off too)
  const tag = window.KKConsent && KKConsent.canRecord(K.S) ? KKConsent.tag(K.S) : null;
  Voice.stop().then(c=>{ if(c && tag) return Store.addClip(Object.assign({blob:c.blob, type:c.type, ms:c.ms, item:it.id, say:it.say, step:it.step, mark, talk:c.talk}, tag)); })
    .catch(e=>console.warn('recording not saved', e)); }

document.addEventListener('click', e => { const t = e.target.closest('[data-shelf]'); if(!t || !window.KriahHeart || !KriahHeart.toShelf) return;   // HEART: his shelf (WORLD-PLAN 4.5)
  const have = earnedWords().map(w=>w.show), was = KriahHeart.shelf(K.S, have).length, now = KriahHeart.toShelf(K.S, t.dataset.shelf, have).length; save(true);   // REVIEW: both counts over the same earned words (a stale word never reads as 'full')
  Game.Sound.play(now > was ? 'sfx-coin-1' : 'sfx-pop-1', .6); if(window.KKSay) KKSay.speak(now > was ? 'On your shelf!' : now === was ? 'Your shelf is full. Tap one to take it down.' : 'Taken down.');
  const box = app.querySelector('.myshelf'); if(box) box.outerHTML = shelfHTML(); const on = new Set(shelfWords().map(w=>w.show));
  app.querySelectorAll('.tile[data-shelf]').forEach(b => b.classList.toggle('onshelf', on.has(b.dataset.shelf))); });
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if(!g) return; const v = g.dataset.go;
  if(!['sound','calm','shield','today','check','race','catch','build','pegs','trace','train','mistake','memory','ends'].includes(v)) Stage.off();
  if(v==='grownups') return grownups();
  if(v==='consent') return consentPage(home, true);
  if(v==='treasure') return room(ROOMS[0]);
  if(v==='palace') return palace();
  if(v==='sound'){ const m=Game.Sound.toggle(); g.textContent = m?'Sound: off':'Sound: on'; return; }
  if(v==='shield' && window.KriahHeart){ KriahHeart.chooser(K.S, {art:'art/kk-shields.webp', picked:()=>{ save(true); Game.Sound.play('sfx-chest', .6); room(ROOMS.find(x=>x.id==='treasury')); }}); return; }   // HEART: he chooses his shield
  if(v==='calm' && window.KriahHeart){ const on=!KriahHeart.calm(K.S); KriahHeart.setCalm(K.S, on); save(true); g.textContent = on?'Slow and big: on':'Slow and big: off'; return; }   // HEART: one tap for the grown-up

  if(v==='boys'){ Voice.off(); if(RUN&&RUN.stop) RUN.stop(); RUN=null; save(true); (Store.mode==='school' ? startPage() : boysPage()).catch(fail); }   // in school (inside 2.0) there is one boy: his own kingdom
  else if(v==='signout'){ save(true); Store.signOut(); } });
function fail(e){ app.innerHTML = `<section class="panel"><h2>Something did not load</h2><p>${esc(e&&e.message||e)}</p><div class="row"><button class="gold" onclick="location.reload()">Try again</button></div></section>`; }

Store.onUser(u => { drawAcct(); if(Store.mode==='school') return u ? startPage().catch(fail) : schoolLost(); if(JOIN){ if(u && JOIN.flow[JOIN.i]==='account') JOIN.i++; return joinStep(); } if(!u) welcome(); else if(!BID) startPage().catch(fail); });
window.__kriah = {get K(){return K;}, court: ()=>court(), RANKS, rankOf: ()=>K&&rankOf(K), Brain, Store, summaryOf: ()=>K&&summaryOf(K), piecesOf, buildWords, pegRound, traceList, catchPair};
