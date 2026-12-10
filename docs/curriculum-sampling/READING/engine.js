/* Tashbar 6-step lesson engine (sampling). Data: window.LESSONS */
const PILLS=['Today','Let’s start','Watch me','Together','On your own','Show what you know'];
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const IMG=window.IMGSRC||(f=>'img/'+f+'.webp');
let S={};
/* Put the right answer in a fair spot: the least-used place so far, never the same place twice in a row. */
const POS={};
function place(opts){const n=opts.length,right=opts.find(o=>o[1]===true),wrong=shuffle(opts.filter(o=>o!==right));if(!right)return shuffle(opts);
 const k=POS[n]||(POS[n]={c:Array(n).fill(0),last:-1});let best=[],min=1e9;
 for(let i=0;i<n;i++){if(i===k.last)continue;if(k.c[i]<min){min=k.c[i];best=[i];}else if(k.c[i]===min)best.push(i);}
 const p=best[Math.random()*best.length|0];k.c[p]++;k.last=p;wrong.splice(p,0,right);return wrong;}

/* ---------- math pictures ---------- */
function clock(h,m){const a=(m/60)*360,b=((h%12)/12)*360+(m/60)*30;let t='';for(let i=1;i<=12;i++){const r=(i/12)*2*Math.PI;t+=`<text x="${100+70*Math.sin(r)}" y="${107-70*Math.cos(r)}" font-size="17" font-weight="700" text-anchor="middle" fill="#1f2a2e">${i}</text>`;}
let k='';for(let i=0;i<60;i++){const r=i/60*2*Math.PI,L=i%5?4:9;k+=`<line x1="${100+88*Math.sin(r)}" y1="${100-88*Math.cos(r)}" x2="${100+(88-L)*Math.sin(r)}" y2="${100-(88-L)*Math.cos(r)}" stroke="#6b6352" stroke-width="${i%5?1:2.5}"/>`;}
return `<svg viewBox="0 0 200 200" width="220"><circle cx="100" cy="100" r="94" fill="#fffdf7" stroke="#20352f" stroke-width="6"/>${k}${t}<line x1="100" y1="100" x2="${100+46*Math.sin(b*Math.PI/180)}" y2="${100-46*Math.cos(b*Math.PI/180)}" stroke="#20352f" stroke-width="8" stroke-linecap="round"/><line x1="100" y1="100" x2="${100+76*Math.sin(a*Math.PI/180)}" y2="${100-76*Math.cos(a*Math.PI/180)}" stroke="#b4442c" stroke-width="4.5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#20352f"/></svg>`;}
function bar(n,d,col){let w=300/d,s='';for(let i=0;i<d;i++)s+=`<rect x="${10+i*w}" y="6" width="${w}" height="44" fill="${i<n?(col||'#2c5d8f'):'#fff'}" stroke="#1f2a2e" stroke-width="2"/>`;return `<svg viewBox="0 0 320 56" width="320">${s}</svg>`;}
function bars(list){return `<div style="display:grid;gap:4px;justify-items:center">${list.map(([n,d,l])=>`<div style="display:flex;align-items:center;gap:8px"><b style="width:48px;text-align:right;font:700 18px Georgia">${l||(n+'/'+d)}</b>${bar(n,d)}</div>`).join('')}</div>`;}
function groups(g,n,icon){icon=icon||'🍪';let s='';for(let i=0;i<g;i++)s+=`<div style="background:#fff;border:2px solid #d8ccb1;border-radius:50%;width:92px;height:92px;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:2px;font-size:20px">${icon.repeat(n)}</div>`;return `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${s}</div>`;}
function array(r,c,icon){icon=icon||'🪑';return `<div style="display:grid;grid-template-columns:repeat(${c},34px);gap:4px;justify-content:center;font-size:26px">${(icon).repeat(r*c).match(/\p{Extended_Pictographic}️?/gu).map(x=>`<span>${x}</span>`).join('')}</div>`;}
function tags(list){return `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${list.map(([a,b])=>`<div style="background:#fff;border:2px solid #d8ccb1;border-radius:12px;padding:10px 14px;text-align:center"><div style="font:700 15px system-ui">${a}</div><div style="font:800 24px Georgia;color:#b4442c">${b}</div></div>`).join('')}</div>`;}

/* ---------- hub ---------- */
function hub(){
  S={};location.hash='';
  const grades=['All',...new Set(LESSONS.map(l=>l.g))];
  const f=window._gf||'All';
  $('#app').innerHTML=`<div class="hubh"><h1>${(window.HUB||{}).title||'The new lesson shape: a sampling'}</h1><p>${(window.HUB||{}).intro||''}</p></div>
  <div class="six"><b>The 6 steps (the same in every lesson)</b><ol><li><b>Today</b>: “Today we’re learning to …”, why it matters, and what he will make at the end.</li><li><b>Let’s start</b>: a quick warm-up and a first try.</li><li><b>Watch me</b>: I do it, step by step.</li><li><b>Together</b>: we do it: the same steps as Watch me, one at a time, on a new page.</li><li><b>On your own</b>: practice that climbs.</li><li><b>Show what you know</b>: 3 hard ones in a row, first try, ending with him writing or building the answer. Then “You got it” and a game.</li></ol></div>
  <div class="gchips">${grades.map(g=>`<button aria-pressed="${g===f}" data-g="${g}">${g}</button>`).join('')}</div>
  <div class="grid">${LESSONS.filter(l=>f==='All'||l.g===f).sort((a,b)=>(b.fresh?1:0)-(a.fresh?1:0)).map(l=>`<button class="card${l.fresh?' fresh':''}" data-id="${l.id}"><img src="${IMG(l.pic)}" alt=""><div>${LESSONS.some(x=>x.fresh)?(l.fresh?'<span class="badge new">NEW VERSION: play this one</span>':'<span class="badge old">Old version, not upgraded yet</span>'):''}<small>${l.subj}</small><h3>${esc(l.title)}</h3><p>I can ${esc(l.skill.toLowerCase())}.</p></div></button>`).join('')}</div>${window.PLAN_HTML||''}`;
  document.querySelectorAll('.gchips button').forEach(b=>b.onclick=()=>{window._gf=b.dataset.g;hub();});
  document.querySelectorAll('.card').forEach(b=>b.onclick=()=>start(b.dataset.id));
  scrollTo(0,0);
}
function start(id){const L=LESSONS.find(l=>l.id===id);if(!L)return hub();S={L,scr:0,i:0,miss:0,streak:0,pool:null,shown:0,first:true};location.hash=id;draw();}

/* ---------- shell ---------- */
function shell(inner){
  const p=S.scr>5?6:S.scr;
  $('#app').innerHTML=`<div class="qtop"><div class="qbar">${PILLS.map((t,i)=>`<i class="${i<=p?'on':''}" title="${t}"></i>`).join('')}</div>${S.scr>=1&&S.scr<=5?'<button class="qhelp" id="how" aria-label="How to do it">?</button>':''}</div>${inner}`;
  const h=$('#how');if(h)h.onclick=howSheet;scrollTo(0,0);
}
function howSheet(){
  const it=S.cur,L=S.L;
  const d=document.createElement('div');d.className='sheet';
  d.innerHTML=`<b style="font:800 13px system-ui;letter-spacing:.1em;color:#1d6b52">STUCK? TRY THIS</b><ol>${L.how.map(q=>`<li>${esc(q)}</li>`).join('')}</ol>${it&&it.walk?`<button class="ch" id="walk" style="text-align:center;font-weight:700">Show me on this page</button><div id="wk"></div>`:''}<button class="go" id="cl" style="float:none">OK, I’ll try</button>`;
  document.body.appendChild(d);
  d.querySelector('#cl').onclick=()=>d.remove();
  const w=d.querySelector('#walk');if(w)w.onclick=()=>{w.remove();d.querySelector('ol').remove();d.querySelector('#wk').innerHTML=it.walk.map((s,i)=>`<div class="wstep"><i>${i+1}</i><p>${s}</p></div>`).join('');};
}

/* ---------- screens ---------- */
function draw(){
  const L=S.L;
  if(S.scr===0){
    shell(`<div class="stage">Today</div><h1>Today we’re learning to ${esc(L.today)}</h1>${L.hello?`<div class="talk"><span class="av">🙂</span><div>${L.hello}</div></div>`:''}<img class="pic" src="${IMG(L.pic)}" alt="${esc(L.alt||'')}">
    <p style="text-align:center;font-size:18px;margin:0 0 12px">${L.why}</p>
    <div class="stage">At the end, you will make this</div><div class="frame">${L.frame}</div>
    <button class="go" id="nx">Let’s start</button>`);
    $('#nx').onclick=()=>{S.scr=1;S.i=0;draw();};return;
  }
  if(S.scr===1){
    const it=S.i===0?L.start.warm:L.start.tryit;
    item(it,{label:S.i===0?'Warm-up':'Just try it!',soft:S.i===1,done:()=>{if(S.i===0){S.i=1;draw();}else{S.scr=2;S.ws=1;draw();}}});
    return;
  }
  if(S.scr===2)return watch();
  if(S.scr===3){guided(L.together,'',()=>{S.scr=4;S.i=0;S.j=0;draw();});return;}
  if(S.scr===4){const it=L.own[S.i],n=L.own.length,lab=`${S.i+1} of ${n}`;
    const next=()=>{S.i++;S.j=0;if(S.i>=n){S.scr=5;S.i=0;S.streak=0;S.pool=L.show.slice();}draw();};
    if(it.steps){guided(it,lab+' · ',next);return;}
    const pre=it.remind?`<div class="remind">${(L.steps1||L.how).join(' → ')}</div>`:'';
    item(it,{label:lab+(it.remind?' · Steps on the screen':' · On your own'),pre,done:next});return;}
  if(S.scr===5){
    if(S.streak>=3){S.scr=6;return draw();}
    // the last of the 3 is always the make-it item (write/build); spares fill in after a slip
    const isMake=x=>x.k==='write'||x.make;
    let it;
    if(S.streak===2&&L.show.some(isMake))it=L.show.find(isMake);
    else{ if(!S.pool.some(x=>!isMake(x)))S.pool=L.show.slice().concat(L.own.slice(-2)); it=S.pool.find(x=>!isMake(x)); S.pool.splice(S.pool.indexOf(it),1); }
    const dots=[0,1,2].map(i=>`<span class="dot ${i<S.streak?'on':''}"></span>`).join('');
    item(it,{label:'',dots:`<div class="dots">${dots}&nbsp;3 in a row</div>`,strict:true,done:ok=>{
      if(ok){S.streak++;draw();}
      else{S.streak=0;draw();}
    }});
    return;
  }
  if(S.scr===6)return finish();
}

// one question, done in its steps; finished steps stay on screen with a check
function guided(T,lab,done){S.j=S.j||0;const st=T.steps[S.j],lit=new Set(T.lit||[]);
  T.steps.slice(0,S.j).forEach(x=>(x.hl||[]).forEach(h=>lit.add(h)));const pre='';
  item(Object.assign({text:T.text,vis:T.vis,pic:T.pic,pos:T.pos,ask:T.ask,small:true,why:st.a},st),{label:`${lab}Step ${S.j+1} of ${T.steps.length}`,pre,lit,done:()=>{S.j++;if(S.j>=T.steps.length){S.j=0;done();}else draw();}});}
function watch(){
  // one idea on the screen at a time: the page marks itself, one short teacher line, then the answer
  const L=S.L,W=L.watch,n=S.ws||1,st=W.steps[n-1],mark={};
  W.steps.slice(0,n).forEach((s,k)=>(s.hl||[]).forEach(x=>mark[x]={k,tag:s.tag||''}));
  const end=n>=W.steps.length;
  shell(`<div class="watchjob">👀 This one is MY turn. Just watch me!<br><span>Then it’s your turn.</span></div><div class="qcard"><small>QUESTION</small>${esc((W.title||'').replace(/^Watch me:\s*/,''))}</div>
  ${W.pic?`<img class="pic" src="${IMG(W.pic)}" alt="">`:''}${W.vis?`<div class="vis">${W.vis}</div>`:''}
  ${W.text?`<div class="passage">${W.text.map((s,i)=>mark[i]?`<span class="s mk mk${mark[i].k}${mark[i].k===n-1&&!end?' cur':''}">${s}</span> `:`<span class="s">${s}</span> `).join('')}</div>`:''}
  ${end&&W.result?`<div class="tsay">${W.result}</div>`:`<div class="tsay">${st.say||`${st.q} <b>${st.a}</b>`}</div>`}
  <button class="go" id="nx">${end?'Your turn! I will help':'Show me the next step'}</button>`);
  $('#nx').onclick=()=>{if(!end){S.ws=n+1;watch();}else{S.scr=3;S.i=0;S.j=0;draw();}};
}

function finish(){
  const L=S.L,G=L.game;
  if(!S.gm){S.gm={i:0,score:0,cards:shuffle(G.cards).slice(0,8)};
    shell(`<div class="done-star">⭐</div><h1>You got it!</h1><p style="text-align:center;font-size:19px">Now you can ${esc(L.today.replace(/\.$/,''))}.</p>
    <div class="gm"><div class="stage" style="color:#cfe9d9">Game</div><h1 style="color:#fff;margin-bottom:6px">${esc(G.name)}</h1><p style="text-align:center;margin:0 0 10px">${esc(G.intro)}</p><button class="go" id="gs">Play</button></div>
    <button class="go" id="back" style="background:#fff;border-color:#d8ccb1">All lessons</button>`);
    $('#gs').onclick=()=>gameCard();$('#back').onclick=hub;return;}
}
function gameCard(){
  const g=S.gm,G=S.L.game;
  if(g.i>=g.cards.length){shell(`<div class="gm"><h1 style="color:#fff">${esc(G.name)}</h1><p class="q">${g.score} of ${g.cards.length}!</p><p style="text-align:center">${g.score>=7?'Champion.':g.score>=5?'Strong. Play again to beat it.':'Play again. You will get faster.'}</p><button class="go" id="ag">Play again</button></div><button class="go" id="back" style="background:#fff;border-color:#d8ccb1">All lessons</button>`);
    $('#ag').onclick=()=>{S.gm=null;finish();gameCard();};$('#back').onclick=hub;return;}
  const c=g.cards[g.i],opts=place(c.o.map((t,j)=>[t,j===0]));
  shell(`<div class="gm"><div class="score"><span>${esc(G.name)}</span><span>${g.i+1}/${g.cards.length} · ⭐ ${g.score}</span></div><div class="timer"><i id="tm"></i></div>
  ${c.v?`<div class="vis" style="background:#fff;border-radius:12px;padding:8px">${c.v}</div>`:''}<p class="q">${c.q}</p><div class="choices">${opts.map((o,j)=>`<button class="ch" data-j="${j}">${o[0]}</button>`).join('')}</div><div class="fb" id="fb"></div></div>`);
  let t=15,dead=false;const tm=$('#tm');const iv=setInterval(()=>{t-=.1;tm.style.width=(t/15*100)+'%';if(t<=0){clearInterval(iv);end(false);}},100);
  function end(ok){if(dead)return;dead=true;clearInterval(iv);if(ok)g.score++;$('#fb').className='fb '+(ok?'ok':'no');$('#fb').style.color=ok?'#9fe0b8':'#ffc2b3';$('#fb').textContent=ok?'Yes!':(c.w||'The answer: '+c.o[0].replace(/<[^>]+>/g,''));document.querySelectorAll('.gm .ch').forEach(b=>{b.disabled=true;if(opts[b.dataset.j][1])b.classList.add('ok');});setTimeout(()=>{g.i++;gameCard();},ok?700:2200);}
  document.querySelectorAll('.gm .ch').forEach(b=>b.onclick=()=>{const ok=opts[b.dataset.j][1];if(!ok)b.classList.add('no');end(ok);});
}

/* ---------- items ---------- */
const DO={choice:'Tap the answer that is right.',tap:'Tap the sentence (or word) in the text.',order:'Tap them in order: first, then next, to last.',build:'Tap the pieces to fill the boxes, left to right.',write:'Write it in the box. Then tap “Check my answer”.'};
function todo(t){return t?`<div class="todo"><span class="ic">👇</span>${t.replace(/\b(tap|pick|find|read|write|fill)\b/gi,'<b>$1</b>')}</div>`:'';}
function qline(it){if(it.ask)return todo(it.q);const d=DO[it.k]||'';return /\b(tap|write|build|put)\b/i.test((it.q||'').replace(/<[^>]+>/g,''))&&!it.ask?todo(d):todo(d);}
function head(it,o){
  return `${o.dots||''}
  ${it.talk?`<div class="talk"><span class="av">🙂</span><div>${it.talk}</div></div>`:''}<div class="qcard"><small>QUESTION</small>${it.ask||it.q||S.L.Q}</div>
  ${it.pic?`<img class="pic" style="${it.small?'max-height:190px;':''}object-position:${it.pos||'center 30%'}" src="${IMG(it.pic)}" alt="">`:''}${it.vis?`<div class="vis">${it.vis}</div>`:''}
  ${it.text&&it.k!=='tap'?`<div class="passage">${[].concat(it.text).map((x,i)=>`<span class="s ${o.lit&&o.lit.has(i)?'lit':''}">${x}</span>`).join(' ')}</div>`:''}${it.k!=='tap'?(o.pre||''):''}
  ${o.hint&&it.hint?`<div class="hint"><b>Hint:</b> ${it.hint}</div>`:''}
  ${it.k==="tap"?"":qline(it)}`;
}
function item(it,o){
  S.cur=it;let tries=0;
  const fail=(msg,el)=>{tries++;if(el)el.classList.add('no');
    const fb=$('#fb');fb.className='why no';fb.innerHTML=(msg||'Not quite. Look again.')+(o.soft?'':tries>=2&&it.walk?' <b>Let’s do it together:</b>'+it.walk.map((s,i)=>`<div class="wstep" style="margin-top:6px"><i>${i+1}</i><p>${s}</p></div>`).join(''):'');
    if(o.soft||o.strict){lock();$('#nx').style.display='block';if(o.strict)$('#nx').textContent='Try a new one';$('#nx').onclick=()=>o.done(false);if(o.strict){if(it.k==='choice'){const r=document.querySelector('.choices .ch[data-ok]');if(r)r.classList.add('ok');}if(it.k==='tap')it.ok.forEach(i=>{const e=document.querySelector(`.passage.tap .s[data-i="${i}"]`);if(e)e.classList.add('ok');});fb.innerHTML+=' <b>Let’s look again. </b>'+(it.walk?it.walk.map((s,i)=>`<div class="wstep" style="margin-top:6px"><i>${i+1}</i><p>${s}</p></div>`).join(''):'');}}
  };
  const win=()=>{lock();const fb=$('#fb');fb.className='why';fb.innerHTML='<b>Yes!</b> '+(it.why||'');$('#nx').style.display='block';$('#nx').onclick=()=>o.done(tries===0);};
  const lock=()=>document.querySelectorAll('.ch,.tile,.passage.tap .s').forEach(b=>{b.disabled=true;b.style.pointerEvents='none';});
  const nx='<div id="fb"></div><button class="go" id="nx" style="display:none">Next</button>';
  if(it.k==='choice'){
    const opts=it.keep?it.opts:place(it.opts);
    shell(head(it,o)+`<div class="choices">${opts.map((x,j)=>`<button class="ch" data-j="${j}"${x[1]===true?' data-ok="1"':''}>${x[0]}</button>`).join('')}</div>`+nx);
    document.querySelectorAll('.choices .ch').forEach(b=>b.onclick=()=>{const x=opts[b.dataset.j];if(x[1]===true){b.classList.add('ok');win();}else fail(x[1],b);});
  }else if(it.k==='tap'){
    shell(head(it,o)+qline(it)+`<div class="passage tap">${it.text.map((s,i)=>`<span class="s ${o.lit&&o.lit.has(i)?'lit':''}" data-i="${i}">${s}</span> `).join('')}</div>${o.pre||''}`+nx);
    document.querySelectorAll('.passage.tap .s').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(it.ok.includes(i)){b.classList.add('ok');win();}else fail((it.no&&it.no[i])||it.nomsg,b);});
  }else if(it.k==='order'){
    const ord=shuffle(it.steps.map((t,j)=>[t,j]));let next=0;
    shell(head(it,o)+`<div class="ordl">${ord.map((x,j)=>`<button class="ch" data-j="${j}"><b></b>${x[0]}</button>`).join('')}</div>`+nx);
    document.querySelectorAll('.ordl .ch').forEach(b=>b.onclick=()=>{const x=ord[b.dataset.j];if(x[1]===next){b.classList.add('ok');b.querySelector('b').textContent=++next;b.disabled=true;if(next===it.steps.length)win();}else{b.classList.add('no');setTimeout(()=>b.classList.remove('no'),600);fail(it.nomsg||'Not yet. What happens before that?');}});
  }else if(it.k==='build'){
    const tl=shuffle(it.tiles.map((t,j)=>({t:t[0],s:t[1],r:t[2],j})));const fill=[];
    const paint=()=>{$('#slots').innerHTML=it.slots.map((s,i)=>`<div class="slot"><small>${s}</small>${fill[i]?esc(fill[i]):'&nbsp;'}</div>`).join('');};
    shell(head(it,o)+`<div class="slotrow" id="slots"></div><div class="tiles">${tl.map((x,j)=>`<button class="tile ch" style="width:auto" data-j="${j}">${esc(x.t)}</button>`).join('')}</div>`+nx);paint();
    document.querySelectorAll('.tiles .tile').forEach(b=>b.onclick=()=>{const x=tl[b.dataset.j],cur=fill.length;if(x.s===cur){fill.push(x.t);b.classList.add('sel');b.disabled=true;paint();if(fill.length===it.slots.length)win();}else{b.classList.add('no');setTimeout(()=>b.classList.remove('no'),700);fail(x.r||'That piece does not go here yet. Read the label on the empty box.');}});
  }else if(it.k==='write'){
    shell(head(it,o)+`${it.frame?`<div class="frame">${it.frame}</div>`:''}<textarea class="wr" id="wr" placeholder="Write here."></textarea><ul class="checks">${it.checks.map(c=>`<li>${c[0]}</li>`).join('')}</ul><button class="go" id="ck">Check my answer</button>`+nx);
    const lis=document.querySelectorAll('.checks li');
    const test=()=>{const v=$('#wr').value,long=v.trim().split(/\s+/).length>=3;let all=true;it.checks.forEach((c,i)=>{const ok=long&&new RegExp(c[1],'i').test(v);lis[i].className=ok?'ok':'';if(!ok)all=false;});return all;};
    $('#wr').oninput=test;
    $('#ck').onclick=()=>{if(test()){$('#ck').style.display='none';$('#wr').readOnly=true;const fb=$('#fb');fb.className='why';fb.innerHTML='<b>You made it!</b> '+(it.why||'')+(it.model?`<div class="frame" style="margin-top:8px;font-size:18px">One good answer: ${it.model}</div>`:'');$('#nx').style.display='block';$('#nx').onclick=()=>o.done(true);}else{const fb=$('#fb');fb.className='why no';fb.innerHTML='Almost! Every line needs a ✓.';}};
  }
}

window.addEventListener('load',()=>{const id=location.hash.slice(1),f=LESSONS.find(l=>l.fresh);id?start(id):f?start(f.id):hub();});
