/* Kriyah Kingdom: My palace and its rooms: the reward screen, the palace, the Treasury, the library room, his shelf and jewels.
   Split out of app.js (STRUCTURE, 2026-12-18) with no change in behaviour. It shares app.js's names (who, K, BID, RUN, app,
   esc, save, ...): every app*.js file is a classic script, so their top-level names are one shared scope. index.html loads
   these files before app.js; nothing here runs until app.js has started. */
"use strict";
function reward(r){
  const R=rankOf(K), rose = R.i > (K.S.rank||0); if(rose){ K.S.rank=R.i; save(true); }
  if(!r){ return map(true); }
  Game.Sound.play(rose?'sfx-fanfare-2':r.stars===3?'sfx-fanfare-1':'sfx-star-'+r.stars);
  const nx = R.next ? `<p class="muted">Next rank: <b>${esc(R.next)}</b>, ${R.left} ${R.unit||'step'}${R.left===1?'':'s'} to go.</p>` : '';
  app.innerHTML = `${rose?`<section class="panel newrank"><div class="bigcrown">&#9819;</div><h2>${hisName()} is now ${/^[AEIOU]/.test(R.name)?'an':'a'} ${esc(R.name)}!</h2><p>${hisName()} ${esc(RANKS[R.i].why)}. That is a real step up in the Kriyah Kingdom.</p></section>`:''}
   <section class="panel reward"><div class="stars">${[1,2,3].map(n=>`<span class="${n<=r.stars?'on':''}">&#9733;</span>`).join('')}</div>
   <h2>${r.right>=r.goal?'Quest complete!':'Well done!'}</h2>
   <ul class="won"><li>&#10004; ${r.right} right today${r.right>=r.goal?` (goal: ${r.goal})`:`. Today's goal was ${r.goal}; next time!`}</li>
    <li>&#9733; ${r.newBest?`New best: <b>${r.bestRun} in a row!</b>`:`Best run today: ${r.bestRun} in a row`}</li>
    ${r.jewels.length?`<li>&#9670; <b>${r.jewels.length} new crown ${r.jewels.length===1?'jewel':'jewels'}:</b> ${r.jewels.slice(0,12).map(id=>`<bdi dir="rtl" class="hx">${esc(K.ITEM[id].show)}</bdi>`).join(' &nbsp; ')}${r.jewels.length>12?` and ${r.jewels.length-12} more`:''}</li>`:''}
    ${r.streak>1?`<li>&#128293; ${r.streak} days in a row</li>`:''}</ul>
   <p>${crown(R.name)}</p>${nx}
   <div class="row"><button class="gold" data-go="court">Done</button><button data-go="palace">The palace</button><button data-go="map">Skill map</button></div></section>`;
}
/* The palace: each new rank opens a new room (2.0 Kingdom art). His own progress only, never other children. */
const ROOMS = [
  {id:'treasury', rank:0, name:'The Treasury',  pic:'ycw-k-vault',     ic:'ycw-ic-bank', what:'Your crown jewels'},
  {id:'library',  rank:1, name:'The Library',   pic:'ycw-k-library',   ic:'ycw-ic-library', what:'Memory pictures. Trace a letter'},
  {id:'trophies', rank:2, name:'The Trophy Hall', pic:'ycw-k-trophies', ic:'ycw-ic-trophy', what:'Your best records'},
  {id:'study',    rank:3, name:'The Study Hall', pic:'ycw-k-hall',     ic:'ycw-ic-tracks', what:'The road to Kriyah master'},
  {id:'light',    rank:4, name:'The Hall of Light', pic:'ycw-k-gate-hall', one:true, ic:'ycb-ic-electives', what:'The reading rules you know'},
  {id:'summit',   rank:5, name:'The Summit',    pic:'ycw-k-summit',    ic:'ycw-ic-trail', what:'The crown of the Prince'}];
/* what the General says on walking into each room (VOICE: the child never has to read English; VOICE-LINES 'room-*') */
const ROOMSAY = {treasury:'Your treasure! Every letter you learn shines here.', library:'Your library! Tap a picture to see it big.',
  trophies:'Your trophies! Can you beat your best?', study:'Your road! Every land you finish lights up.', light:'The Hall of Light! Every rule you know is a gold seal.',
  summit:'The Summit! The whole kingdom is proud of you!', palace:'Your palace! Each new rank opens a new room.', locked:'Not yet! A new rank opens it.'};
const roomSay = k => { if(window.KKSay && ROOMSAY[k]) KKSay.speak(ROOMSAY[k]); };
const roomPic = (r, part) => r.one ? `/pics/${r.pic}.webp` : `/pics/${r.pic}-${part||2}.webp`;
let roomBack='palace';   // a room opened from its courtyard door goes back to the courtyard; from the palace, to the palace (REVIEW)
function palace(){ roomBack='palace';
  const R=rankOf(K); Stage.on(); document.body.classList.add('inpalace'); if(scrollY>0) scrollTo(0,0);
  app.innerHTML=`<section class="palace"><div class="phead"><h2>${hisName()}'s palace</h2><p>${crown(R.name)} Each new rank opens a new room.</p></div>${palShelf()}
   <nav class="kkring rooms" aria-label="Rooms">${ROOMS.map(r=>{ const open=R.i>=r.rank || r.id==='library' || r.id==='treasury';   /* a room with its own courtyard door is his already: never shown locked here (REVIEW R1) */
     /* HOS-1218-14: the rooms float on a ring of icons (ring.js), the front one's name and line under it */
     return `<button class="kkri room ${open?'open':'locked kklocked'}" data-room="${r.id}"><img class="kkrimg" src="/pics/${r.ic}.webp" alt=""><b class="kkrname"><span class="rname">${open?'':'<i class="lock" aria-hidden="true">&#128274;</i> '}${esc(r.name)}</span>
       <small>${open?esc(r.what):'Opens for a '+esc(RANKS[r.rank].name)}</small></b></button>`; }).join('')}</nav>
   <div class="row" style="justify-content:center"><button class="gold" data-go="court">Back to the courtyard</button></div></section>`;
  roomSay('palace'); if(window.KriahRing) KriahRing.make(app.querySelector('.kkring.rooms'), {start: Math.max(0, ROOMS.reduce((k,r,i)=>R.i>=r.rank?i:k, 0))});   // his newest room in front
  app.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{ const r=ROOMS.find(x=>x.id===b.dataset.room);
    if(R.i<r.rank && r.id!=='library' && r.id!=='treasury'){ Game.Sound.play('sfx-pop-1'); roomSay('locked');
      return toast({kind:'run', text:`${r.name} opens when ${who||'he'} is a ${RANKS[r.rank].name}`+(r.rank===R.i+1&&R.left?`: ${R.left} ${R.unit}${R.left===1?'':'s'} to go.`:'.')}); }
    room(r); }); }
/* HEART: his shelf hangs in his palace as his own banner (WORLD-PLAN 4.5; ROOMS-WORLD agreed 22:55). Only his chosen words; a tap opens the Treasury, where he changes it (one door). */
function palShelf(){ const C=window.KriahCourse, sf=shelfWords(); if(!sf.length) return '';
  const pic=w=>C.wordPic&&C.wordPic(w)?`<img src="/pics/${C.wordPic(w)}.webp" alt="" onerror="this.remove()">`:'';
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
  else if(r.id==='summit'){ body=`<div class="bigcrown">&#9819;</div><h3>${hisName()}, Prince of the Kingdom</h3><p>You read the Siddur smoothly. The whole kingdom is proud of you!</p>`; }
  app.innerHTML=`<section class="roomview"><div class="roombg ${r.one?'one':''}">${bg}</div><div class="roomcard"><h2>${esc(r.name)}</h2>${body}
    <div class="row"><button ${r.id==='library'?'':'class="gold" '}data-go="${roomBack}">${roomBack==='court'?'Back to the courtyard':'Back to the palace'}</button></div></div></section>`;   // one gold button: in the Library it is Read a page
  roomSay(r.id);
  if(r.id==='library') Store.library().then(L => { const c=app.querySelector('.roomcard h2'); if(!L||!c) return; const wk=(L.weeks||{})['w'+Math.floor(Date.now()/6048e5)]||0;
    if(wk) c.insertAdjacentHTML('afterend', `<p class="libline">This week the kingdom read <b>${wk.toLocaleString()}</b> words aloud. ${hisName()}'s voice is on the shelf too.</p>`); }, ()=>{});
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
  const pic=w=>C.wordPic&&C.wordPic(w)?`<img src="/pics/${C.wordPic(w)}.webp" alt="" onerror="this.remove()">`:'';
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
   ${ws.length?`<p>Words you can read:</p><div class="tiles jewels words">${ws.slice(-40).map(w=>`<button class="tile jw ${shelfWords().includes(w)?'onshelf':''}" data-shelf="${esc(w.show)}">${C.wordPic&&C.wordPic(w)?`<img src="/pics/${C.wordPic(w)}.webp" alt="" onerror="this.remove()">`:''}<b><bdi dir="rtl" lang="he">${esc(w.show)}</bdi></b><small>${esc(w.mean)}</small></button>`).join('')}</div>`:''}`; }
