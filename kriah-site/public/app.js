/* Kriah site: the screens. The practice screens are the same as the one-page tool
   (docs/kriah/index.html); around them: sign-in, "my boys", and "my class". */
(function(){
"use strict";
const {Brain, STEPS, STEP, HOLES, N, twinsOf, ntwinsOf, key} = window.KriahBrain;
const Store = window.KriahStore, Voice = window.KriahVoice;
const today = () => { const d=new Date(); return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5); };
let who = '', BID = null, K = null, saveT = null, BOY = null;

/* ---- royal ranks: earned by finishing whole parts of the ladder, never lost ---- */
const RANKS = [
  {name:'Guest of the King', steps:[]},
  {name:'Gatekeeper',    steps:['ear','let','nek'],              why:'knows every letter and nekudah'},
  {name:'Palace Guard',  steps:['beat','two','closed'],          why:'puts sounds together'},
  {name:'Royal Scribe',  steps:['sheva','long','siddur'],        why:'reads whole words'},
  {name:'Minister',      steps:['sheva2','vav','yud','quiet','chataf','dagesh','endpasach','katan'], why:'knows the reading rules'},
  {name:'Sar HaKriyah',  steps:['phrase','line'],                why:'reads the siddur smoothly'}];
function rankOf(K){ let r = 0; for(let i=1;i<RANKS.length;i++){ if(RANKS[i].steps.every(s=>K.stepDone(s))) r=i; else break; }
  r = Math.max(r, K.S.rank||0);   // a rank once earned stays
  const nx = RANKS[r+1], left = nx ? RANKS.slice(1,r+2).flatMap(x=>x.steps).filter(s=>!K.stepDone(s)).length : 0;
  return {i:r, name:RANKS[r].name, next:nx?nx.name:null, left}; }
const crown = n => `<span class="rank" title="Rank">&#9819; ${esc(n)}</span>`;

/* ---- saving: practice is saved a moment after each tap, and at once at the end ---- */
function summaryOf(K){
  const H = K.holes(), st = id => K.status(id), tried = K.BANK.filter(i=>K.S.items[i.id]&&K.S.items[i.id].h.length);
  const cur = STEPS.find(sp=>!K.stepDone(sp.id));
  return { top: H.slice(0,3).map(h=>({type:h.type, t:h.t, where:h.where||''})),
    step: cur ? cur.name : 'All steps done', stepId: cur ? cur.id : null,
    g: tried.filter(i=>['FAST','KEPT'].includes(st(i.id))).length, y: tried.filter(i=>st(i.id)==='RIGHT').length,
    r: tried.filter(i=>st(i.id)==='LEARNING').length, sessions: K.S.sessions||0, best: K.S.best||0,
    checkup: !!K.S.checkupDone, day: today(), rank: rankOf(K).name };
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
async function openBoy(b){ who = b.name; BID = b.id; BOY = b; app.innerHTML = '<section class="panel"><p>Opening...</p></section>';
  K = Brain(await Store.getState(b.id)); home(); }
const app = document.getElementById('app');
const esc = t => String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const name = () => esc(who || 'him');
function home(){
 const H = K.holes(), done = K.S.checkupDone;
 app.innerHTML = `<section class="panel">
  ${(()=>{ const R=rankOf(K); return `<p style="margin:0 0 8px">${crown(R.name)}${R.next&&done?` <span class="muted">Next rank: <b>${esc(R.next)}</b>, ${R.left} ${R.left===1?'step':'steps'} to go</span>`:''}</p>`; })()}
  <h2>${done?'Ready for today':'Start with the checkup'}</h2>
  <p class="muted">${done?'About 10 minutes. It mixes review, his top problem, and a little new.':'About 10 minutes. It is also his first practice: it only decides where to start.'}</p>
  <div class="row">${done?`<button class="gold" data-go="today">Today's practice</button><button data-go="race">One-minute race</button><button data-go="map">${name()}'s gap map</button>`:`<button class="gold" data-go="check">Start the checkup</button>`}</div>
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
  ${voicePanel()}
  <div class="row"><button data-go="boys">Back to my boys</button><button class="plain" data-go="reset">Start over for ${name()}</button></div></section>`;
}
let RUN = null;
async function startRun(kind){
 const day = today();
 if(BOY && BOY.voice && BOY.voice.rec){ Voice.on = await Voice.enable(); } else Voice.on = false;
 if(kind==='check'){ const secs=K.checkup(); RUN={kind,day,secs,si:0,q:secs[0].items.map(id=>({id})),i:0,total:secs.reduce((n,s)=>n+s.items.length,0),n:0}; }
 else { const q=K.plan(day); RUN={kind,day,q,i:0,total:q.length,n:0}; }
 show();
}
function nextSection(){ // checkup: move on, skipping a section whose foundation was mostly wrong
 while(++RUN.si<RUN.secs.length){ const s=RUN.secs[RUN.si]; if(!s.need||K.sectionOk(s.need)){ RUN.q=s.items.map(id=>({id})); RUN.i=0; return true; } RUN.total-=s.items.length; }
 return false;
}
function finish(){ if(RUN.kind==='check'){ K.S.checkupDone=true; K.place(); } K.S.sessions=(K.S.sessions||0)+1; save(true); RUN=null; map(true); }
function show(){
 if(RUN.i>=RUN.q.length){ if(RUN.kind==='check'&&nextSection()) return show(); return finish(); }
 const step=RUN.q[RUN.i], it=K.ITEM[step.id], pct=Math.round(100*RUN.n/RUN.total);
 const sec = RUN.kind==='check'?RUN.secs[RUN.si].name:(step.why||'');
 if(step.teach){ const both=(step.teach.both||[step.id]).map(id=>K.ITEM[id]);
  app.innerHTML=`<section class="panel teach flash"><div class="bar"><i style="width:${pct}%"></i></div><div class="top"><span>${esc(sec)}</span><span>Teach first (not scored)</span></div>
   <div class="big ${both.length>2||STEP[both[0].step].mean||!['let','nek','beat'].includes(both[0].step)?'word':''} ${both[0].step==='line'||both[0].step==='phrase'?'line':''}">${both.map(i=>esc(i.show)).join('&nbsp;&nbsp;&nbsp;')}</div>
   <p class="should">${both.map(i=>'<b dir="rtl">'+esc(i.show)+'</b> = '+esc(i.say)).join(' &nbsp;·&nbsp; ')}</p>
   <p class="say">${esc(step.teach.cue||'')}</p><div class="row" style="justify-content:center"><button class="gold" id="tdone">Done, go on</button></div></section>`;
  Voice.cancel(); document.getElementById('tdone').onclick=()=>{ step.teach=null; show(); }; return; }
 const sp=STEP[it.step], isMean=!!sp.mean, isLine=it.step==='line', isWord=!['let','nek','beat','ear'].includes(it.step), isEar=it.step==='ear';
 const slips = isMean?(it.step==='m4'?[['ROOT','Wrong root letters'],['MEANING','Found the root, not the meaning'],['STUCK','Did not know']]:[['READSLIP','Read the word wrong'],['MEANING','Read it right, did not know the meaning'],['STUCK','Did not know']])
  : isLine?[['SLIP','1 or 2 slips'],['MANY','More slips, or stuck']]
  : isEar?[['WRONG','Not right']]:it.step==='let'?[['TW','Said a look-alike'],['WRONG','Said another letter'],['STUCK','Did not know it']]
  : it.step==='nek'?[['NTW','Said a look-alike nekudah'],['WRONG','Said another sound'],['STUCK','Did not know it']]
  : it.step==='beat'?[['TW','Letter slip'],['NTW','Nekudah slip'],['BLEND','Said the pieces, not one beat'],['STUCK','Did not know it']]
  : [['TW','Letter slip'],['NTW','Nekudah slip'],['GUESS','Said a different word'],['ORDER','Sounds in the wrong order'],['BLEND','Sounded it out, could not put it together'],['STUCK','Stuck']];
 app.innerHTML=`<section class="panel flash"><div class="bar"><i style="width:${pct}%"></i></div><div class="top"><span>${esc(sec)}</span><span>${RUN.n+1} of ${RUN.total}</span></div>
  ${isEar?`<p class="say">${esc(it.ear)}</p><p class="should">He should say: <b>${esc(it.say)}</b></p>`
   :`<div class="big ${isLine||it.step==='phrase'?'line':isWord?'word':''}">${esc(it.show)}</div><p class="should">${isMean?(it.step==='m4'?'Ask: what are the 3 root letters, and what is it about? He should say: ':'Ask: what does it mean? He should say: '):isLine?'Read the whole line: ':'He should say: '}<b>${esc(it.say)}</b></p>`}
  <div class="answers"><button class="ok" data-a="RIGHT">${isLine?'Smooth, no slips':'Right'}</button>${slips.map(([c,t])=>`<button class="no" data-a="${c}">${esc(t)}</button>`).join('')}</div>
  <div id="ask"></div><div class="row"><button class="plain" data-go="home">Stop for now (saved)</button></div></section>`;
 const t0=performance.now(); if(!isEar) Voice.start(it.id); else Voice.cancel();
 const answer=(ok,code)=>{ keepClip(it, ok?'RIGHT':(code||'WRONG')); K.record(it.id,ok,code,Math.round(performance.now()-t0),RUN.day,RUN.kind); save(); RUN.i++; RUN.n++; show(); };
 app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const a=b.dataset.a; const ms=performance.now();
  if(a==='RIGHT') return answer(true);
  if(a==='TW'||a==='NTW'){ // which look-alike? one more tap tells the brain exactly which pair
   const opts = a==='TW' ? it.parts.flatMap(p=>twinsOf(p).map(t=>({code:'TWIN:'+key(p,t.o),label:esc(p)+' read as '+esc(t.o)})))
                       : it.neks.flatMap(k=>ntwinsOf(k).map(t=>({code:'NTWIN:'+key(k,t.o),label:esc(N[k].n)+' read as '+esc(N[t.o].n)})));
   if(!opts.length) return answer(false,a==='TW'?'LETTER':'NEKUDA');
   document.getElementById('ask').innerHTML=`<div class="ask"><b>Which one?</b><div class="row">${opts.slice(0,8).map(o=>`<button data-c="${o.code}">${o.label}</button>`).join('')}<button data-c="${a==='TW'?'LETTER':'NEKUDA'}">Something else</button></div></div>`;
   document.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{ keepClip(it, x.dataset.c); K.record(it.id,false,x.dataset.c,Math.round(ms-t0),RUN.day,RUN.kind); save(); RUN.i++; RUN.n++; show(); });
   return; }
  answer(false,a); });
}
function race(){
 const ids=K.raceItems(); if(ids.length<5){ app.innerHTML=`<section class="panel"><h2>Not yet</h2><p>The race uses things he already reads right. Do today's practice first.</p><div class="row"><button class="gold" data-go="home">Back</button></div></section>`; return; }
 let i=0,right=0,left=60,t0=performance.now(),tick; const day=today();
 const draw=()=>{ const it=K.ITEM[ids[i%ids.length]];
  app.innerHTML=`<section class="panel"><div class="timer">${left}</div><div class="top"><span>One-minute race</span><span>${right} right</span></div>
   <div class="big ${it.step==='line'||it.step==='phrase'?'line':['let','nek','beat'].includes(it.step)?'':'word'}">${esc(it.show)}</div><p class="should">${esc(it.say)}</p>
   <div class="answers"><button class="ok" id="r1">Right</button><button class="no" id="r0">Wrong</button></div></section>`;
  t0=performance.now(); document.getElementById('r1').onclick=()=>go(true,it); document.getElementById('r0').onclick=()=>go(false,it); };
 const go=(ok,it)=>{ K.record(it.id,ok,ok?null:'WRONG',Math.round(performance.now()-t0),day,'race'); if(ok) right++; i++; draw(); };
 const end=()=>{ clearInterval(tick); const best=K.S.best||0, nb=right>best; K.S.races=(K.S.races||[]).concat([{day,right}]).slice(-30); if(nb) K.S.best=right; save();
  app.innerHTML=`<section class="panel"><h2>${right} right in one minute${nb?' — a new best!':''}</h2><p class="muted">Best so far: ${Math.max(best,right)}. Last races: ${K.S.races.slice(-7).map(r=>r.right).join(', ')}</p><div class="row"><button class="gold" data-go="home">Done</button><button data-go="race">Race again</button></div></section>`; };
 tick=setInterval(()=>{ left--; const el=app.querySelector('.timer'); if(el) el.textContent=left; if(left<=0) end(); },1000); RUN={race:true,stop:()=>clearInterval(tick)}; draw();
}
function summary(){
 const H=K.holes(), st=id=>K.status(id), lines=[];
 lines.push('Kriyah Kingdom: '+(who||'my son')+' ('+new Date().toLocaleDateString()+')'); lines.push('Rank: '+rankOf(K).name);
 lines.push('Practice sessions: '+(K.S.sessions||0)+(K.S.best?'. Best one-minute race: '+K.S.best:''));
 lines.push(''); lines.push(H.length?'What it found:':'What it found: no clear gap yet.');
 H.slice(0,3).forEach((h,n)=>{ lines.push((n+1)+'. '+h.t+(h.where?' ('+h.where+')':'')+': '+h.ev); if(h.cue) lines.push('   What to look for: '+h.cue); lines.push('   What it means: '+h.means); });
 lines.push(''); lines.push('Each step (right and quick / tried):');
 STEPS.forEach(sp=>{ const xs=K.BANK.filter(i=>i.step===sp.id&&K.S.items[i.id]&&K.S.items[i.id].h.length); if(!xs.length) return;
  const g=xs.filter(i=>['FAST','KEPT'].includes(st(i.id))).length; lines.push('- '+sp.name+': '+g+' / '+xs.length+(K.S.placed&&K.S.placed[sp.id]?' (placed by the checkup)':'')); });
 const weak=K.BANK.filter(i=>['let','nek'].includes(i.step)&&['LEARNING','RIGHT'].includes(st(i.id))).map(i=>i.show);
 if(weak.length) { lines.push(''); lines.push('Letters and nekudos not solid yet: '+weak.join('  ')); }
 lines.push(''); lines.push('Does this match what you see when he reads? (Please answer when you reply.)');
 return lines.join('\n');
}
function map(justDone){
 const R=rankOf(K), rose = justDone && R.i > (K.S.rank||0); if(R.i > (K.S.rank||0)){ K.S.rank=R.i; save(true); }
 const H=K.holes(), st=id=>K.status(id), cls=s=>s==='FAST'||s==='KEPT'?'g':s==='RIGHT'?'y':s==='LEARNING'?'r':'';
 const lab={NEW:'not yet',LEARNING:'not yet right',RIGHT:'right, slow',FAST:'right, quick',KEPT:'kept'};
 const tiles=step=>K.BANK.filter(i=>i.step===step).map(i=>`<div class="tile ${cls(st(i.id))}" title="${esc(i.say)}"><b>${esc(i.show)}</b><small>${esc(lab[st(i.id)])}</small></div>`).join('');
 const bars=STEPS.map(sp=>{ const xs=K.BANK.filter(i=>i.step===sp.id&&K.S.items[i.id]&&K.S.items[i.id].h.length); if(!xs.length) return `<div><span>${esc(sp.name)}</span><span class="muted">not tried yet</span><span></span></div>`;
  const c=k=>xs.filter(i=>k.includes(st(i.id))).length/xs.length*100; const g=c(['FAST','KEPT']),y=c(['RIGHT']),r=c(['LEARNING']);
  return `<div><span>${esc(sp.name)}</span><span class="track"><i style="width:${g}%;background:var(--ok)"></i><i style="width:${y}%;background:var(--yel)"></i><i style="width:${r}%;background:var(--no)"></i></span><span class="muted">${xs.length} tried</span></div>`; }).join('');
 app.innerHTML=`${rose?`<section class="panel newrank"><div class="bigcrown">&#9819;</div><h2>${name()} is now ${esc(/^[AEIOU]/.test(R.name)?'an':'a')} ${esc(R.name)}!</h2><p>${name()} ${esc(RANKS[R.i].why)}. That is a real step up in the Kriyah Kingdom.</p></section>`:''}<section class="panel"><h2>${justDone?'Saved. ':''}${name()}'s gap map</h2>
  ${H.length?`<p class="muted">The top one is what to work on now. The daily practice works on it by itself.</p>${H.slice(0,3).map((h,n)=>`<div class="hole ${n?'second':''}"><h3>${n?'Also: ':''}${esc(h.t)}${h.where?' — <span dir="auto">'+esc(h.where)+'</span>':''}</h3><p class="muted">${esc(h.ev)}</p>
   <dl>${h.cue?`<dt>What to look for</dt><dd><b>${esc(h.cue)}</b></dd>`:''}<dt>What it means</dt><dd>${esc(h.means)}</dd><dt>The fix</dt><dd>${esc(h.fix)}</dd><dt>Tonight (2 min)</dt><dd>${esc(h.tonight)}</dd></dl></div>`).join('')}`
   :`<p>${Object.keys(K.S.items).length?'No clear gap from his answers so far. Keep the daily practice going; the map sharpens with every day.':'No answers yet. Start with the checkup.'}</p>`}
  <div class="row"><button class="gold" data-go="home">Back</button>${Object.keys(K.S.items).length?'<button data-go="send">Send to his rebbe</button>':''}</div><div id="sendbox"></div></section>
 <section class="panel"><h3 style="margin-top:0">Each step</h3><div class="steps">${bars}</div>
  <div class="legend"><span style="--c:var(--ok)">right and quick</span><span style="--c:var(--yel)">right, slow</span><span style="--c:var(--no)">not right yet</span></div></section>
 <section class="panel"><h3 style="margin-top:0">Letters</h3><div class="tiles">${tiles('let')}</div><h3>Nekudos</h3><div class="tiles">${tiles('nek')}</div>
  <p class="muted" style="margin-top:12px">Green: right and quick. Yellow: right, slow. Red: not right yet. Grey: not tried yet.</p></section>`;
}
app.addEventListener('click',e=>{ const g=e.target.closest('[data-go]'); if(!g) return; const v=g.dataset.go; Voice.cancel();
 if(RUN&&RUN.stop) RUN.stop(); RUN=null;
 if(v==='home') home(); else if(v==='check'||v==='today') startRun(v==='check'?'check':'today'); else if(v==='map') map(); else if(v==='race') race();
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
   <p>Every child here is royalty. Sit with him 10 minutes a day. He reads aloud, you tap. It finds exactly where his reading breaks, and fixes it step by step.</p>
   <p class="muted">Sign in so his practice is saved, on any phone or computer.</p>
   <div class="row"><button class="gold" id="g">Sign in with Google</button></div>
   <h3>Or with email</h3>
   <div class="row"><input class="in" id="em" type="email" placeholder="Email" autocomplete="email"><input class="in" id="pw" type="password" placeholder="Password" autocomplete="current-password"></div>
   <div class="row"><button id="si">Sign in</button><button id="su">Make an account</button><button class="plain" id="fp">Forgot password</button></div>
   <p class="err" id="err"></p>
   <p class="note">We save only what you type: his first name (or a nickname) and his practice. Nobody else sees him unless you give his rebbe's class code.</p></section>`;
  const v = id => document.getElementById(id).value, err = errBox('err');
  document.getElementById('g').onclick = () => Store.google().catch(err);
  document.getElementById('si').onclick = () => Store.signIn(v('em'), v('pw')).catch(err);
  document.getElementById('su').onclick = () => Store.signUp(v('em'), v('pw')).catch(err);
  document.getElementById('fp').onclick = () => v('em') ? Store.resetPassword(v('em')).then(()=>err({message:'We sent a link to that email.'}), err) : err({message:'Type your email first.'});
}

async function boysPage(){ BID = null; K = null; RUN = null;
  const [boys, classes] = await Promise.all([Store.boys(), Store.classes()]);
  app.innerHTML = `<section class="panel"><h2>${boys.length ? 'Who is reading today?' : 'Add your son'}</h2>
   <div class="boys">${boys.map(b=>`<div class="boy"><div class="grow"><b>${esc(b.name)}</b> ${b.summary&&b.summary.rank?crown(b.summary.rank):''}<br><span class="muted">${b.summary ? esc(b.summary.top[0] ? 'Working on: '+b.summary.top[0].t : 'Now learning: '+b.summary.step) : 'Start with the checkup'}</span></div>
     ${dots(b.summary)}<button class="gold" data-boy="${esc(b.id)}">Start</button></div>`).join('')}</div>
   <h3>${boys.length?'Add another boy':'His first name'}</h3>
   <div class="row"><input class="in" id="bn" placeholder="First name or nickname" maxlength="30" autocomplete="off"><button id="addb" class="${boys.length?'':'gold'}">Add</button></div><p class="err" id="err"></p>
   <p class="note">First name or a nickname only. No last name is needed.</p></section>
   ${boys.length ? `<section class="panel"><h3 style="margin-top:0">His rebbe</h3><p class="muted">If his rebbe uses this too, type the class code he gives you. Then his rebbe can see his gap map and practice with him.</p>
   <div class="boys">${boys.map(b=>`<div class="boy"><div class="grow"><b>${esc(b.name)}</b> <span class="muted">${b.classId?'is in '+esc(b.className||'a class'):'no class yet'}</span></div>
     ${b.classId?`<button data-leave="${esc(b.id)}">Leave the class</button>`:`<input class="in" style="width:9em" placeholder="Class code" data-code="${esc(b.id)}"><button data-join="${esc(b.id)}">Join</button>`}
     <button class="plain" data-rm="${esc(b.id)}">Remove</button></div>`).join('')}</div><p class="err" id="err2"></p></section>`:''}
   <section class="panel"><h3 style="margin-top:0">For rebbeim: my classes</h3>
   ${classes.length?`<div class="boys">${classes.map(c=>`<div class="boy"><div class="grow"><b>${esc(c.name)}</b><br><span class="muted">Code for parents: </span><span class="code">${esc(c.code)}</span></div><button data-class="${esc(c.id)}">Open the class</button></div>`).join('')}</div>`
    :'<p class="muted">Make a class, then give its code to the parents. Each boy joins when his parent types the code.</p>'}
   <div class="row"><input class="in" id="cn" placeholder="Class name, e.g. Kitah Alef" maxlength="30" autocomplete="off"><button id="addc">Make a class</button></div><p class="err" id="err3"></p></section>`;
  const byId = Object.fromEntries(boys.map(b=>[b.id,b]));
  app.querySelectorAll('[data-boy]').forEach(x=>x.onclick=()=>openBoy(byId[x.dataset.boy]));
  app.querySelectorAll('[data-class]').forEach(x=>x.onclick=()=>classPage(x.dataset.class).catch(fail));
  document.getElementById('addb').onclick = () => Store.addBoy(document.getElementById('bn').value).then(b=>openBoy(b), errBox('err'));
  document.getElementById('bn').onkeydown = e => { if(e.key==='Enter') document.getElementById('addb').click(); };
  document.getElementById('addc').onclick = () => Store.addClass(document.getElementById('cn').value).then(boysPage, errBox('err3'));
  app.querySelectorAll('[data-join]').forEach(x=>x.onclick=()=>{ const c=app.querySelector(`[data-code="${x.dataset.join}"]`).value; Store.joinClass(x.dataset.join,c).then(boysPage, errBox('err2')); });
  app.querySelectorAll('[data-leave]').forEach(x=>x.onclick=()=>Store.leaveClass(x.dataset.leave).then(boysPage, errBox('err2')));
  app.querySelectorAll('[data-rm]').forEach(x=>x.onclick=()=>{ if(x.dataset.sure) return Store.removeBoy(x.dataset.rm).then(boysPage, errBox('err2'));
    x.dataset.sure='1'; x.textContent='Tap again to erase '+byId[x.dataset.rm].name+' and all his practice'; });
}

async function classPage(cid){ BID = null; K = null; RUN = null;
  const cs = await Store.classes(), c = cs.find(x=>x.id===cid); if(!c) return boysPage();
  const boys = await Store.classBoys(cid), groups = {};
  boys.forEach(b=>{ const s=b.summary, k = !s||!s.checkup ? 'zz:Checkup not done yet' : s.top[0] ? s.top[0].type+':'+s.top[0].t : 'zy:No clear gap: keep going'; (groups[k]=groups[k]||[]).push(b); });
  const keys = Object.keys(groups).sort((a,b)=>groups[b].length-groups[a].length || a.localeCompare(b));
  app.innerHTML = `<section class="panel"><h2>${esc(c.name)}</h2><p class="muted">${boys.length} ${boys.length===1?'boy':'boys'}. Code for parents: <span class="code">${esc(c.code)}</span></p>
   <p>Boys with the same problem are together, so you can work with each group at once.</p>
   ${keys.map(k=>`<div class="group"><h3>${esc(k.split(':').slice(1).join(':'))} (${groups[k].length})</h3><div class="boys">${groups[k].sort((a,b)=>a.name.localeCompare(b.name)).map(b=>{ const s=b.summary;
     return `<div class="boy"><div class="grow"><b>${esc(b.name)}</b> ${s&&s.rank?crown(s.rank):''}<br><span class="muted">${s?'Step: '+esc(s.step)+(s.top[0]&&s.top[0].where?' · <bdi>'+esc(s.top[0].where)+'</bdi>':'')+' · '+s.sessions+(s.sessions===1?' practice':' practices')+(s.best?' · race best '+s.best:''):'not started'}</span></div>${dots(s)}<button class="noprint" data-cboy="${esc(b.id)}">Practice with him</button></div>`; }).join('')}</div></div>`).join('') || '<p class="muted">No boys yet. Give the parents the code.</p>'}
   <div class="row noprint"><button class="gold" data-go="boys">Back</button><button onclick="print()">Print</button></div></section>`;
  const byId = Object.fromEntries(boys.map(b=>[b.id,b]));
  app.querySelectorAll('[data-cboy]').forEach(x=>x.onclick=()=>openBoy(byId[x.dataset.cboy]));
}

/* ---------------- recordings: only with the parent's permission ---------------- */
const isParent = () => Store.mode==='local' || !!(BOY && (BOY.guardians||[]).includes((Store.user()||{}).uid));
function keepClip(it, mark){ const bid=BID, day=RUN&&RUN.day;
  Voice.stop().then(c=>{ if(c && bid) return Store.addClip(bid, {blob:c.blob, type:c.type, ms:c.ms, item:it.id, say:it.say, step:it.step, mark, markBy:'live', day}); })
    .catch(e=>{ console.warn('recording not saved', e); const el=document.getElementById('saved'); if(el) el.textContent='A recording was not saved: '+(e&&e.message||e); }); }
function voicePanel(){
  if(!Voice.supported()) return '';
  const v = BOY && BOY.voice || {};
  return `<h3>Recording ${name()} reading</h3>` + (v.rec
    ? `<p class="muted">On. Each word he reads in practice is recorded for a few seconds.${v.train?' You also allowed using them, with no name, to build the tool that hears children read.':''}</p>
       <div class="row"><button data-go="listen">Hear ${name()} read</button>${isParent()?'<button data-go="voice">Change</button>':''}</div>`
    : `<p class="muted">${isParent()?`Off. When it is on, you and his rebbe can hear how he reads.`:'Off. Only his parent can turn it on.'}</p>${isParent()?'<div class="row"><button data-go="voice">Turn on recording</button></div>':''}`);
}
function voicePage(){
  const v = BOY.voice || {};
  app.innerHTML = `<section class="panel"><h2>Record ${name()} reading aloud?</h2><ol class="how">
    <li>In practice, each word he reads is recorded for a few seconds. Nothing else is recorded.</li>
    <li>Only you can hear it, and his rebbe if you joined his class.</li>
    <li>You can turn it off, and erase every recording, at any time.</li></ol>
   <p><label><input type="checkbox" id="vrec" ${v.rec?'checked':''}> <b>Yes, record ${name()} reading.</b></label></p>
   <p><label><input type="checkbox" id="vtrain" ${v.train?'checked':''}> Also let the school use his recordings, with no name, to build a tool that can hear children read. (You can say no and still record.)</label></p>
   <div class="row"><button class="gold" id="vsave">Save</button><button data-go="home">Back</button></div>
   <h3>Erase</h3><div class="row"><button class="plain" id="verase">Erase all ${name()}'s recordings</button></div><p class="err" id="err"></p></section>`;
  const rec = document.getElementById('vrec'), tr = document.getElementById('vtrain');
  tr.onchange = () => { if(tr.checked) rec.checked = true; }; rec.onchange = () => { if(!rec.checked) tr.checked = false; };
  document.getElementById('vsave').onclick = async () => { try{
      if(rec.checked && !(await Voice.enable())) throw new Error('This device did not allow the microphone. Allow it in the browser settings, then try again.');
      if(!rec.checked) Voice.off();
      const nv = await Store.setVoice(BID, {rec:rec.checked, train:tr.checked}); BOY.voice = nv && nv.voice || nv; home();
    }catch(e){ errBox('err')(e); } };
  document.getElementById('verase').onclick = e => { const b=e.target; if(!b.dataset.sure){ b.dataset.sure='1'; b.textContent='Tap again to erase every recording of '+who; return; }
    Store.eraseClips(BID).then(()=>{ b.textContent='Erased.'; }, errBox('err')); };
}
const MARKS = {RIGHT:'Right', WRONG:'Not right', STUCK:'Stuck', BLEND:'Could not blend', GUESS:'Guessed', ORDER:'Wrong order', SLIP:'Slips', MANY:'Many slips', READSLIP:'Read it wrong', MEANING:'Meaning', ROOT:'Root', LETTER:'Letter slip', NEKUDA:'Nekudah slip'};
const markName = m => !m ? 'not marked yet' : MARKS[m] || (/^N?TWIN:/.test(m) ? 'Look-alike '+m.split(':')[1].replace('|',' / ') : m);
async function listenPage(){
  app.innerHTML = '<section class="panel"><p>Loading...</p></section>';
  const xs = await Store.clips(BID);
  xs.sort((a,b)=>(!!a.mark)-(!!b.mark));
  app.innerHTML = `<section class="panel"><h2>Hear ${name()} read</h2>
   <p class="muted">${xs.length?'His last readings. Tap Play, listen, and tap Right or Not right if the mark is wrong.':'No recordings yet. They are made during practice.'}</p>
   <div class="boys">${xs.map(c=>{ const it=K.ITEM[c.item]||{show:'',say:c.say};
     return `<div class="boy" data-clip="${esc(c.id)}"><button data-play="${esc(c.id)}">&#9654; Play</button><div class="grow"><b dir="rtl" style="font-family:'Noto Serif Hebrew',serif;font-size:26px">${esc(it.show)}</b>
       <span class="muted">should be: ${esc(c.say||it.say)}</span><br><span class="muted">Mark: <b data-mk>${esc(markName(c.mark))}</b></span></div>
       <button class="ok" style="font-size:16px;min-height:44px" data-mark="RIGHT">Right</button><button class="no" data-mark="WRONG">Not right</button></div>`; }).join('')}</div>
   <div class="row"><button class="gold" data-go="home">Back</button></div><p class="err" id="err"></p></section>`;
  const byId = Object.fromEntries(xs.map(c=>[c.id,c])); let audio = null;
  app.querySelectorAll('[data-play]').forEach(b=>b.onclick=async()=>{ try{ if(audio) audio.pause(); audio = new Audio(await Store.clipUrl(byId[b.dataset.play])); await audio.play(); }catch(e){ errBox('err')({message:'This recording would not play on this device.'}); } });
  app.querySelectorAll('[data-mark]').forEach(b=>b.onclick=()=>{ const row=b.closest('[data-clip]'), cid=row.dataset.clip;
    Store.markClip(BID, cid, b.dataset.mark).then(()=>{ row.querySelector('[data-mk]').textContent=markName(b.dataset.mark); }, errBox('err')); });
}

document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if(!g) return; const v = g.dataset.go;
  if(v==='voice') return voicePage(); if(v==='listen') return listenPage().catch(fail);
  if(v==='boys'){ Voice.off(); if(RUN&&RUN.stop) RUN.stop(); RUN=null; save(true); boysPage().catch(fail); }
  else if(v==='signout'){ save(true); Store.signOut(); } });
function fail(e){ app.innerHTML = `<section class="panel"><h2>Something did not load</h2><p>${esc(e&&e.message||e)}</p><div class="row"><button class="gold" onclick="location.reload()">Try again</button></div></section>`; }

Store.onUser(u => { drawAcct(); if(!u) signIn(); else if(!BID) boysPage().catch(fail); });
window.__kriah = {get K(){return K;}, RANKS, rankOf: ()=>K&&rankOf(K), Brain, Store, summaryOf: ()=>K&&summaryOf(K)};
})();
