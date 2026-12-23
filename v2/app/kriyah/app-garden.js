/* Kriyah Kingdom: the Warm-up Garden games (Catch, Build, Which picture?, Trace it, the race, Read a page); their door is in app.js (Gate.garden onGo).
   Split out of app.js (STRUCTURE, 2026-12-18) with no change in behaviour. It shares app.js's names (who, K, BID, RUN, app,
   esc, save, ...): every app*.js file is a classic script, so their top-level names are one shared scope. index.html loads
   these files before app.js; nothing here runs until app.js has started. */
"use strict";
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
      <ul class="won"><li>${r.miss?`Next time, look closely at <bdi dir="rtl" class="hx">${esc(pair[1])}</bdi>: ${esc(P.cue)}`:`You never tapped <bdi dir="rtl" class="hx">${esc(pair[1])}</bdi>. Sharp eyes!`}</li>
      <li>&#9733; ${nb?`A new best: <b>${r.hit}</b>!`:`Your best: ${best}`}</li></ul>
      <div class="row"><button class="gold" data-go="catch">Play again</button><button data-go="garden">Back</button><button class="kkbk" data-kkbar="grownups" data-go="adult" aria-label="For grown-ups"></button></div></section>`; endSay(stars, nb); }, {demo: round<3});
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
  return {train:t(()=>trainRounds(trainMet()).length<8), mistake:t(()=>mistakeRounds(trainMet()).length<6), memory:t(()=>memoryPairs().length<4), ends:t(()=>endPairs().length<3), build:t(()=>buildWords().length<4), pegs:t(()=>pegRound().pool.length<3), trace:t(()=>!traceList().length), race:t(()=>K.raceItems().length<5)}; }
function notYet(t){ app.innerHTML=`<section class="panel"><h2>Not yet</h2><p>${t}</p><div class="row"><button class="gold" data-go="home">Back</button></div></section>`; if(window.KKSay) KKSay.speak('Not yet! Your lessons open it.'); }
function buildPage(){
  const ws=buildWords();
  if(ws.length<4){ return notYet(`Build the word opens once ${hisName()} reads words with two letters in his lessons.`); }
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
    app.querySelectorAll('.btile').forEach(b=>b.onclick=()=>{ const t=tiles[+b.dataset.k]; if(app.querySelector('.btiles.resting')) return;
      if(t.p===ps[at]){ const sl=app.querySelector(`.slot[data-s="${at}"]`); sl.textContent=t.p; sl.classList.add('full'); b.disabled=true; b.classList.add('used'); Game.Sound.play('sfx-pop-1'); at++;
        if(at===ps.length){ if(!slip) clean++; Stage.right(app.querySelector('.kid .big'), !slip); Game.Sound.play('sfx-coin-1'); Stage.setCount(clean); n++; setTimeout(()=>n<ws.length?one():end(), 900); } }
      else { slip=true; miss++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); Game.Sound.play('sfx-pop-1', .35);
        /* a miss costs a step (HoS 2026-12-18: never more fun than a right answer): his last piece comes off its slot, and the tiles rest under a second */
        if(at>0){ at--; const sl=app.querySelector(`.slot[data-s="${at}"]`); sl.textContent=''; sl.classList.remove('full'); const back=[...app.querySelectorAll('.btile')].find(x=>x.classList.contains('used')&&tiles[+x.dataset.k].p===ps[at]); if(back){ back.disabled=false; back.classList.remove('used'); } }
        const box=app.querySelector('.btiles'); box.classList.add('resting'); setTimeout(()=>box.classList.remove('resting'), 700);
        const h=app.querySelector('.bhint'); h.textContent=t.i<0&&tw?`Look again: ${tw.cue}`:'Look again. Right to left.'; } });
    // his first 3 games: the hand SHOWS where to start and which piece goes first (WORLD-PLAN section 8: a non-reader is shown, not told)
    if(n===0) Stage.demo([[app.querySelector('.slot[data-s="0"]'), 'Start here!'], [app.querySelector(`.btile[data-k="${tiles.findIndex(t=>t.i===0)}"]`), 'Find this piece!'], [app.querySelector('.slot[data-s="0"]'), 'Put it here!']], ()=>{}, ()=>!!app.querySelector('.build'), (K.S.builds||[]).length>=3); };   // after 3 rounds: no hand, the ear still has the direction
  const end=()=>{ const day=today(), best=Math.max(0,...(K.S.builds||[]).map(b=>b.clean)), nb=clean>best;
    K.S.builds=(K.S.builds||[]).concat([{day,clean,miss,of:ws.length}]).slice(-40); save();
    const stars=clean===ws.length?3:clean>=ws.length-2?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars); Stage.off(); RUN=null;
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>You built ${ws.length} words!</h2><ul class="won"><li>${clean} built with no slip.</li><li>&#9733; ${nb?`A new best: <b>${clean}</b>!`:`Your best: ${best}`}</li></ul>
     <div class="row"><button class="gold" data-go="build">Play again</button><button data-go="garden">Back</button><button class="kkbk" data-kkbar="grownups" data-go="adult" aria-label="For grown-ups"></button></div></section>`; endSay(stars, nb); };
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
  KriahLibrary.open({app, K, name:hisName, esc, save, today, play:n=>Game.Sound.play(n), mixed:mixedPage, back:home}); }
function mixedPage(){
  const ws=pageWords(); Stage.off();
  if(ws.length<12){ return notYet(`A page opens once ${hisName()} reads enough letters and nekudos right. Keep going with today's lesson.`); }
  const slip=new Set(), lines=[0,1,2,3].map(r=>ws.slice(r*4,r*4+4)).filter(l=>l.length);
  app.innerHTML=`<section class="panel readpage"><h2>A page for ${hisName()} to read</h2>
   <p class="muted">Every word here uses only letters and nekudos he already reads right. He reads the whole page out loud. Tap any word he slips on.</p>
   <div class="page" dir="rtl">${lines.map(l=>`<p>${l.map(w=>`<button class="pw" data-w="${esc(w.id)}">${esc(w.show)}</button>`).join(' ')}</p>`).join('')}</div>
   <div class="row"><button class="gold" id="pdone">He read it all</button><button data-go="home">Back</button></div></section>`;
  app.querySelectorAll('.pw').forEach(b=>b.onclick=()=>{ const id=b.dataset.w; slip.has(id)?slip.delete(id):slip.add(id); b.classList.toggle('slip', slip.has(id)); Game.Sound.play('sfx-pop-1'); });
  document.getElementById('pdone').onclick=()=>{ const day=today(); slip.forEach(id=>K.record(id,false,'WRONG',null,day,'page'));
    K.S.pages=(K.S.pages||[]).concat([{day,words:ws.length,slips:slip.size}]).slice(-60); save();
    const clean=ws.length-slip.size, stars=!slip.size?3:slip.size<=2?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars);
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>${hisName()} read a whole page: ${ws.length} words!</h2>
     <ul class="won"><li>${clean} read with no slip.</li><li>Pages read so far: ${K.S.pages.length}</li>
     ${slip.size?`<li>Read these with him again soon: <bdi dir="rtl" class="hx">${ws.filter(w=>slip.has(w.id)).map(w=>esc(w.show)).join('  ')}</bdi></li>`:''}</ul>
     <div class="row"><button class="gold" id="pmore">Another page</button><button data-go="garden">Back</button><button class="kkbk" data-kkbar="grownups" data-go="adult" aria-label="For grown-ups"></button></div></section>`;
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
  if(R.pool.length<3){ return notYet(`Which picture? opens once ${hisName()} has learned 3 letters in his lessons.`); }
  let n=0, clean=0; const again=new Set(); Stage.on(); Stage.setCount(0);
  const one=()=>{ handOff(); const it=R.qs[n], P=pegFor(it), nek=it.step==='nek', tw=(nek?ntwinsOf(it.neks[0]):twinsOf(it.parts[0]||it.show)).map(t=>t.o);
    const others=(nek?R.Nk:R.L).filter(x=>pegFor(x).name!==P.name), near=others.filter(x=>tw.includes(nek?x.neks[0]:(x.parts[0]||x.show)));
    const pick=near.concat(others.filter(x=>!near.includes(x)).sort(()=>Math.random()-.5)).slice(0,2);
    const ch=[it].concat(pick).sort(()=>Math.random()-.5); let slip=false;
    app.innerHTML=`<section class="panel run pegq"><div class="hud"><div class="top"><span>Which picture?</span><span>${n+1} of ${R.qs.length}</span></div></div>
     <div class="kid"><div class="big" dir="rtl">${esc(it.show)}</div>
     <div class="pchoices">${ch.map((x,k)=>`<button class="pchoice" data-k="${k}"><span class="pegpic">${pegFor(x).svg}</span></button>`).join('')}</div>
     <p class="bhint">Tap its picture.</p></div>
     <div class="row"><button data-go="home">Stop</button></div></section>`;
    app.querySelectorAll('.pchoice').forEach(b=>b.onclick=()=>{ handOff(); const x=ch[+b.dataset.k]; if(app.querySelector('.pchoices.resting')) return;
      if(x===it){ if(!slip) clean++; b.classList.add('right'); Stage.right(app.querySelector('.kid .big'), !slip); Game.Sound.play('sfx-coin-1'); Stage.setCount(clean);
        app.querySelector('.bhint').textContent=P.line; app.querySelectorAll('.pchoice').forEach(c=>c.disabled=true); n++; setTimeout(()=>n<R.qs.length?one():end(), 1600); }
      else { if(!slip && !again.has(it)){ again.add(it); R.qs.push(it); app.querySelector('.hud .top span:last-child').textContent=`${n+1} of ${R.qs.length}`; }   // a miss costs a step: this one comes back at the end (HoS 2026-12-18)
        slip=true; b.disabled=true; b.classList.add('wrongpick'); Game.Sound.play('sfx-pop-1', .35); app.querySelector('.bhint').textContent=`That one is ${pegFor(x).name}. Look again.`;
        const box=app.querySelector('.pchoices'); box.classList.add('resting'); setTimeout(()=>box.classList.remove('resting'), 700); } });
    // his first 3 games: the hand shows the letter, then sweeps the pictures (it does not pick one for him)
    if(n===0) Stage.demo([[app.querySelector('.kid .big'), 'Look at this one.'], ...[...app.querySelectorAll('.pchoice')].map((b,k)=>[b, k ? '' : 'Which picture goes with it?'])], ()=>{}, (sec=>()=>sec.isConnected)(app.querySelector('.pegq')), (K.S.pegrevs||[]).length>=3); };   // the hand lives only in this round's screen (GATE 4)
  const end=()=>{ const day=today(), best=Math.max(0,...(K.S.pegrevs||[]).map(b=>b.clean)), nb=clean>best;
    K.S.pegrevs=(K.S.pegrevs||[]).concat([{day,clean,of:R.qs.length}]).slice(-40); save();
    const stars=clean===R.qs.length?3:clean>=R.qs.length-2?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars); Stage.off(); RUN=null;
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>${clean} of ${R.qs.length} on the first try!</h2><ul class="won"><li>&#9733; ${nb?`A new best: <b>${clean}</b>!`:`Your best: ${best}`}</li></ul>
     <div class="row"><button class="gold" data-go="pegs">Play again</button><button data-go="garden">Back</button><button class="kkbk" data-kkbar="grownups" data-go="adult" aria-label="For grown-ups"></button></div></section>`; endSay(stars, nb); };
  RUN={race:true, stop:()=>{}}; one(); }
/* The letter train (ONE-COURSE 2026-12-18, from the 2.0 K Kriyah "Alef-Beis Train", docs/kriah/INTO-2.0.md section 3):
   four cars carry letters he has met, in Alef-Beis order; one car is empty and he taps the letter that belongs in it.
   Solo: a computer can check the order without listening, so it is a warm-up only: it never counts as reading and never moves him up.
   Only letters the course taught before today (the course meets them in order, so they are always the start of the Alef-Beis). */
const TRAIN_ORDER = ['א','בּ','ג','ד','ה','ו','ז','ח','ט','י','כּ','ל','מ','נ','ס','ע','פּ','צ','ק','ר','שׁ','תּ'];
const handOff = () => { document.querySelectorAll('.kkhand').forEach(h=>h.remove()); document.querySelectorAll('.kkshown').forEach(e=>e.classList.remove('kkshown')); };   // his tap (or a new round) ends the showing hand, so it never eats his next tap
function trainMet(){ const G=gardenKnown(); return G ? TRAIN_ORDER.filter(c=>gardenShows(G, c)) : TRAIN_ORDER.filter(c=>K.BANK.some(i=>i.step==='let'&&i.show===c&&K.S.items[i.id]&&K.S.items[i.id].h.length)); }
function trainRounds(met){   // 8 rounds; the empty car moves along the train; choices: the right one, its neighbours or a look-alike he has met
  const out=[], n=met.length, used=new Set(); if(n<4) return out;
  for(let r=0; r<8; r++){ const s=Math.round(r*(n-4)/7), cars=met.slice(s, s+4), tries=[3,1,2,0].map((_,k)=>[3,1,2,0][(r+k)%4]), gap=tries.find(g=>!used.has(cars[g]))??tries[0], want=cars[gap]; used.add(want);
    const tw=twinsOf(want).map(x=>x.o).filter(o=>met.includes(o)), near=[met[s+4], met[s-1]].filter(x=>x&&!cars.includes(x));
    const pick=[...new Set(tw.concat(near, met.filter(x=>x!==want&&!cars.includes(x)).reverse()))].filter(x=>x!==want).slice(0,2);
    if(pick.length<2) pick.push(...cars.filter(x=>x!==want&&!pick.includes(x)).slice(0,2-pick.length));
    out.push({cars, gap, want, ch:(a=>a.slice(r%3).concat(a.slice(0,r%3)))([want].concat(pick))}); }   // the right one moves place round by round
  return out; }
function trainPage(){
  const met=trainMet(), R=trainRounds(met); Stage.off();
  if(R.length<8){ return notYet(`The letter train opens once ${hisName()} has learned 4 letters in his lessons.`); }
  let n=0, clean=0; Stage.on(); Stage.setCount(0); if(window.KKSay) KKSay.speak('Fix the train! Which letter goes in the empty car?');
  const one=()=>{ handOff(); const q=R[n]; let slip=false; const ch=q.ch;
    app.innerHTML=`<section class="panel run trainq"><div class="hud"><div class="top"><span>The letter train</span><span>${n+1} of ${R.length}</span></div></div>
     <div class="kid"><div class="train" dir="rtl">${q.cars.map((c,k)=>`<span class="tcar${k===q.gap?' gap':''}">${k===q.gap?'':`<bdi class="hx">${esc(c)}</bdi>`}</span>`).join('')}<span class="tengine" aria-hidden="true"></span></div>
     <div class="pchoices">${ch.map((c,k)=>`<button class="pchoice tchoice" data-k="${k}"><bdi class="hx">${esc(c)}</bdi></button>`).join('')}</div>
     <p class="bhint">Which letter goes in the empty car?</p></div>
     <div class="row"><button data-go="home">Stop</button></div></section>`;
    app.querySelectorAll('.tchoice').forEach(b=>b.onclick=()=>{ handOff(); const x=ch[+b.dataset.k]; if(app.querySelector('.pchoices.resting')) return;
      if(x===q.want){ if(!slip) clean++; const car=app.querySelector('.tcar.gap'); car.innerHTML=`<bdi class="hx">${esc(x)}</bdi>`; car.classList.add('in');
        b.classList.add('right'); Stage.right(car, !slip); Game.Sound.play('sfx-coin-1'); Stage.setCount(clean);
        app.querySelectorAll('.tchoice').forEach(c=>c.disabled=true); n++; setTimeout(()=>n<R.length?one():end(), 1300); }
      else { slip=true; b.disabled=true; b.classList.add('wrongpick'); Game.Sound.play('sfx-pop-1', .35); app.querySelector('.bhint').textContent='Look at the cars on each side. Try again.';
        const box=app.querySelector('.pchoices'); box.classList.add('resting'); setTimeout(()=>box.classList.remove('resting'), 700); } });
    if(n===0) Stage.demo([[app.querySelector('.tcar.gap'), 'This car is empty.'], [app.querySelector('.tchoice'), 'Which letter goes in it?']], ()=>{}, (sec=>()=>sec.isConnected)(app.querySelector('.trainq')), (K.S.trains||[]).length>=3); };
  const end=()=>{ const day=today(), best=Math.max(0,...(K.S.trains||[]).map(b=>b.clean)), nb=clean>best;
    K.S.trains=(K.S.trains||[]).concat([{day,clean,of:R.length}]).slice(-40); save();
    const stars=clean===R.length?3:clean>=R.length-2?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars); Stage.off(); RUN=null;
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>${clean} of ${R.length} on the first try!</h2><ul class="won"><li>&#9733; ${nb?`A new best: <b>${clean}</b>!`:`Your best: ${best}`}</li></ul>
     <div class="row"><button class="gold" data-go="train">Play again</button><button data-go="garden">Back</button><button class="kkbk" data-kkbar="grownups" data-go="adult" aria-label="For grown-ups"></button></div></section>`; endSay(stars, nb); };
  RUN={race:true, stop:()=>{}}; one(); }
/* Find the mistake (ONE-COURSE 2026-12-18, from the 2.0 K Kriyah "Find the Mistake", docs/kriah/INTO-2.0.md section 3):
   Yaakov built a letter train and one car is wrong: a look-alike in its place (ד for ר, ב with no dot) or a letter out of order.
   He taps the wrong car, then picks the right letter for it. The 2.0 game had the computer say the letter's name; here nothing Hebrew
   is said (decided: the machine never says Hebrew), he sees it. Solo, a warm-up only: it never counts and never moves him up. */
function mistakeRounds(met){
  const G=gardenKnown(), knows=c=>G ? gardenShows(G, c) : met.includes(c), out=[], n=met.length; if(n<4) return out;
  for(let r=0; r<6; r++){ const s=Math.round(r*(n-4)/5), cars=met.slice(s, s+4), at=[2,0,3,1,2,1][r];
    const tw=twinsOf(cars[at]).map(x=>x).find(x=>knows(x.o) && !cars.includes(x.o));
    const bad=tw ? tw.o : met.find((c,k)=>Math.abs(k-(s+at))>1 && !cars.includes(c));
    if(!bad) continue;
    const other=met.find(c=>c!==cars[at] && c!==bad && !cars.includes(c)) || cars[(at+1)%4];
    out.push({cars, at, bad, want:cars[at], cue:tw ? tw.cue : '', ch:(a=>a.slice(r%3).concat(a.slice(0,r%3)))([cars[at], bad, other])}); }
  return out; }
function mistakePage(){
  const R=mistakeRounds(trainMet()); Stage.off();
  if(R.length<6){ return notYet(`Find the mistake opens once ${hisName()} has learned 4 letters in his lessons.`); }
  let n=0, clean=0; Stage.on(); Stage.setCount(0); if(window.KKSay) KKSay.speak('Yaakov made a mistake on his train. Find it!');
  const one=()=>{ handOff(); const q=R[n]; let slip=false, found=false;
    app.innerHTML=`<section class="panel run trainq mistakeq"><div class="hud"><div class="top"><span>Find the mistake</span><span>${n+1} of ${R.length}</span></div></div>
     <div class="kid"><div class="tbuilder"><img alt="" src="/pics/kkriyah-yaakov-think.webp"></div>
     <div class="train" dir="rtl">${q.cars.map((c,k)=>`<button class="tcar" data-k="${k}"><bdi class="hx">${esc(k===q.at?q.bad:c)}</bdi></button>`).join('')}<span class="tengine" aria-hidden="true"></span></div>
     <div class="pchoices" hidden>${q.ch.map((c,k)=>`<button class="pchoice tchoice" data-k="${k}"><bdi class="hx">${esc(c)}</bdi></button>`).join('')}</div>
     <p class="bhint">Tap the car that is wrong.</p></div>
     <div class="row"><button data-go="home">Stop</button></div></section>`;
    const hint=t=>{ app.querySelector('.bhint').textContent=t; };
    app.querySelectorAll('.tcar').forEach(b=>b.onclick=()=>{ handOff(); if(found) return; const k=+b.dataset.k;
      if(k===q.at){ found=true; b.classList.add('gap','wrongcar'); app.querySelector('.pchoices').hidden=false; hint(q.cue ? 'Yes! '+q.cue+' Now pick the right letter.' : 'Yes! It is out of order. Now pick the right letter.');
        if(window.KKSay) KKSay.speak('Yes! Now pick the right letter.'); }
      else { slip=true; b.classList.add('shake'); setTimeout(()=>b.classList.remove('shake'), 500); Game.Sound.play('sfx-pop-1', .35); hint('That car is right. Look again.'); } });
    app.querySelectorAll('.tchoice').forEach(b=>b.onclick=()=>{ handOff(); const x=q.ch[+b.dataset.k]; if(app.querySelector('.pchoices.resting')) return;
      if(x===q.want){ if(!slip) clean++; const car=app.querySelector('.tcar.wrongcar'); car.innerHTML=`<bdi class="hx">${esc(x)}</bdi>`; car.classList.remove('gap','wrongcar'); car.classList.add('in');
        b.classList.add('right'); Stage.right(car, !slip); Game.Sound.play('sfx-coin-1'); Stage.setCount(clean);
        app.querySelectorAll('.tchoice,.tcar').forEach(c=>c.disabled=true); n++; setTimeout(()=>n<R.length?one():end(), 1300); }
      else { slip=true; b.disabled=true; b.classList.add('wrongpick'); Game.Sound.play('sfx-pop-1', .35); hint('Look at the cars on each side. Try again.');
        const box=app.querySelector('.pchoices'); box.classList.add('resting'); setTimeout(()=>box.classList.remove('resting'), 700); } });
    if(n===0) Stage.demo([[app.querySelector('.tbuilder img'), 'One car is wrong.'], [app.querySelector('.tcar'), 'Tap the car that is wrong.']], ()=>{}, (sec=>()=>sec.isConnected)(app.querySelector('.mistakeq')), (K.S.mistakes||[]).length>=3); };
  const end=()=>{ const day=today(), best=Math.max(0,...(K.S.mistakes||[]).map(b=>b.clean)), nb=clean>best;
    K.S.mistakes=(K.S.mistakes||[]).concat([{day,clean,of:R.length}]).slice(-40); save();
    const stars=clean===R.length?3:clean>=R.length-2?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars); Stage.off(); RUN=null;
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>${clean} of ${R.length} on the first try!</h2><ul class="won"><li>&#9733; ${nb?`A new best: <b>${clean}</b>!`:`Your best: ${best}`}</li></ul>
     <div class="row"><button class="gold" data-go="mistake">Play again</button><button data-go="garden">Back</button><button class="kkbk" data-kkbar="grownups" data-go="adult" aria-label="For grown-ups"></button></div></section>`; endSay(stars, nb); };
  RUN={race:true, stop:()=>{}}; one(); }
/* Memory match (ONE-COURSE 2026-12-18, from the 2.0 K Kriyah "Memory Match", docs/kriah/INTO-2.0.md section 3): cards lie face down;
   he turns two at a time and pairs each letter with ITS memory picture (Kingdom's one picture for that letter, pegs.js; the 2.0 game
   paired an English word's first sound). 4 pairs of letters taught before today, his slipping letters and mix-ups first (pegRound).
   After two misses in a row, the partner of the card he just turned glows. Solo, a warm-up only: it never counts. */
function memoryPairs(){ const R=pegRound(), seen=new Set(), out=[];
  for(const it of R.qs.concat(R.L)){ if(it.step!=='let') continue; const P=pegFor(it); if(!P || seen.has(P.name)) continue; seen.add(P.name); out.push({show:it.show, P}); if(out.length===4) break; }
  return out; }
/* End partners (ONE-COURSE, from the 2.0 K Kriyah "Partner Match", Unit 9): the same cards, each letter with its end form
   (כ ך, מ ם, נ ן, פ ף, צ ץ), only end letters his lessons taught. 3 pairs or more. */
const ENDS = [['כ','ך'],['מ','ם'],['נ','ן'],['פ','ף'],['צ','ץ']];
function endPairs(){ const G=gardenKnown(), knows=c=>G ? gardenShows(G, c) : K.BANK.some(i=>i.show===c&&K.S.items[i.id]&&K.S.items[i.id].h.length);
  return ENDS.filter(([a,b])=>knows(a)&&knows(b)).slice(-4).map(([a,b])=>({show:a, end:b})); }
function memoryPage(mode){
  const ends=mode==='ends', pairs=ends ? endPairs() : memoryPairs(), np=pairs.length; Stage.off();
  if(np<(ends?3:4)){ return notYet(ends ? `End partners opens once ${hisName()} has learned 3 end letters in his lessons.` : `Memory match opens once ${hisName()} has learned 4 letters in his lessons.`); }
  const order=(np===3?[0,3,4,1,2,5]:[0,5,2,7,4,1,6,3]), cards=order.map(k=>({pair:k>>1, pic:!!(k&1)}));   // fixed places, the two halves of each pair apart
  let open=[], moves=0, found=0, misses=0, lock=false; Stage.on(); Stage.setCount(0); if(window.KKSay) KKSay.speak(ends ? 'Find the partners! A letter and its end letter.' : 'Find the pairs! A letter and its picture.');
  app.innerHTML=`<section class="panel run memq${ends?' endq':''}"><div class="hud"><div class="top"><span>${ends?'End partners':'Memory match'}</span><span class="mmoves">0 turns</span></div></div>
   <div class="kid"><div class="mgrid" style="--cols:${np===3?3:4}">${cards.map((c,k)=>`<button class="mcard" data-k="${k}" aria-label="card ${k+1}"><span class="mback"></span><span class="mface">${c.pic?(ends?`<bdi class="hx">${esc(pairs[c.pair].end)}</bdi>`:`<span class="pegpic">${pairs[c.pair].P.svg}</span>`):`<bdi class="hx">${esc(pairs[c.pair].show)}</bdi>`}</span></button>`).join('')}</div>
   <p class="bhint">${ends?'Turn two cards. Find a letter and its end letter.':'Turn two cards. Find a letter and its picture.'}</p></div>
   <div class="row"><button data-go="home">Stop</button></div></section>`;
  const el=k=>app.querySelector(`.mcard[data-k="${k}"]`), hint=t=>{ app.querySelector('.bhint').textContent=t; };
  app.querySelectorAll('.mcard').forEach(b=>b.onclick=()=>{ handOff(); const k=+b.dataset.k; if(lock || b.classList.contains('up')) return;
    app.querySelectorAll('.mcard.glow').forEach(x=>x.classList.remove('glow'));
    b.classList.add('up'); open.push(k); Game.Sound.play('sfx-pop-1', .25); if(open.length<2) return;
    moves++; app.querySelector('.mmoves').textContent=moves+(moves===1?' turn':' turns'); const [a,c]=open; open=[];
    if(cards[a].pair===cards[c].pair){ misses=0; found++; [a,c].forEach(x=>el(x).classList.add('done')); Stage.right(el(c), true); Game.Sound.play('sfx-coin-1'); Stage.setCount(found);
      hint(ends ? 'Partners! The end letter goes at the end of a word.' : (pairs[cards[a].pair].P.line || 'A pair!')); if(found===np) setTimeout(end, 1300); }
    else { misses++; lock=true; Game.Sound.play('sfx-pop-1', .35); hint('Not a pair. Look, then try again.');
      setTimeout(()=>{ [a,c].forEach(x=>el(x).classList.remove('up')); lock=false;
        if(misses>=2){ const partner=cards.findIndex((x,j)=>j!==c && x.pair===cards[c].pair); el(partner).classList.add('glow'); hint('Look! Its partner glows.'); } }, 1100); } });
  Stage.demo([[el(0), 'Tap a card.'], [el(1), 'Find its partner.']], ()=>{}, (sec=>()=>sec.isConnected && !sec.querySelector('.mcard.up'))(app.querySelector('.memq')), (K.S.memories||[]).length>=3);
  const end=()=>{ const day=today(), best=Math.min(99,...(K.S.memories||[]).filter(b=>(b.mode||'pics')===(mode||'pics')).map(b=>b.moves)), nb=moves<best;
    K.S.memories=(K.S.memories||[]).concat([{day,moves,mode:mode||'pics'}]).slice(-40); save();
    const stars=moves<=np+2?3:moves<=np+5?2:1; Game.Sound.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars); Stage.off(); RUN=null;
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>${np} pairs in ${moves} turns!</h2><ul class="won"><li>&#9733; ${nb&&best<99?`A new best: <b>${moves}</b> turns!`:best<99?`Your best: ${Math.min(best,moves)} turns`:'Play again to beat it!'}</li></ul>
     <div class="row"><button class="gold" data-go="${ends?'ends':'memory'}">Play again</button><button data-go="garden">Back</button><button class="kkbk" data-kkbar="grownups" data-go="adult" aria-label="For grown-ups"></button></div></section>`; endSay(stars, nb&&best<99); };
  RUN={race:true, stop:()=>{}}; }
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
  if(!xs.length) return notYet(`Trace it opens once ${hisName()} has learned a letter in his lessons.`);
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
     <div class="row"><button class="gold" data-go="trace">Play again</button><button data-go="garden">Back</button><button class="kkbk" data-kkbar="grownups" data-go="adult" aria-label="For grown-ups"></button></div></section>`;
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
 let again=false;
 const go=(ok,it)=>{ const ms=Math.round(performance.now()-t0), el=app.querySelector('.kid .big'); /* the race is a game: it never counts as reading (THE ONE SYSTEM B7) */
  if(ok){ right++; again=false; Stage.right(el, true); Game.Sound.play('sfx-coin-1'); i++; return draw(); }
  /* a miss costs him (HoS 2026-12-18: "it can't be funner to mess up"): it greys, the buttons rest under a second on his clock, then he reads the same one again (once) */
  Stage.miss(el); app.querySelectorAll('.answers button').forEach(b=>b.disabled=true);
  setTimeout(()=>{ if(!app.querySelector('#r0')||left<=0) return; if(again){ again=false; i++; } else again=true; draw(); }, 800); };
 const end=()=>{ clearInterval(tick); Stage.off(); const best=K.S.best||0, nb=right>best; K.S.races=(K.S.races||[]).concat([{day,right}]).slice(-30); if(nb) K.S.best=right; save();
  app.innerHTML=`<section class="panel"><h2>${right} right in one minute${nb?' — a new best!':''}</h2><p class="muted">Best so far: ${Math.max(best,right)}. Last races: ${K.S.races.slice(-7).map(r=>r.right).join(', ')}</p><div class="row"><button class="gold" data-go="home">Done</button><button data-go="race">Race again</button></div></section>`; endSay(0, nb); };
 const start=()=>{ if(tick) return; t0=performance.now(); tick=setInterval(()=>{ left--; const el=app.querySelector('.timer'); if(el) el.textContent=left; if(left<=0) end(); },1000); };
 RUN={race:true,stop:()=>{ clearInterval(tick); tick=-1; }}; draw();
 // his first 3 races: the hand shows what to do before the clock starts (WORLD-PLAN 8.4: shown, not written)
 Stage.demo([[app.querySelector('.kid .big'), 'Read it out loud!'], [app.querySelector('.timer'), 'Fast, before the clock!']], start, () => !!app.querySelector('.timer') && tick!==-1, (K.S.races||[]).length>=3);
}
