/* The Royal Gate and the courtyard (FRONT-DOOR-PLAN.md step 1; FRONT-DOOR-AUDIT.md for how it must feel).
   Every day he starts at the gate: he reads four letters he knows, each a gold coin that flies up and ignites a jewel.
   When all four shine, light floods the screen, the gate is open, and the camera flies in while Yanky walks.
   "Who is reading with you today?", then down through the light into the courtyard: one golden door (today's reading)
   and four side doors (Warm-up Garden, Library, Treasury, Map Room), each with its plaque hanging on it.
   The world never stands still: a drifting camera, depth that follows the pointer, light rays, sparkles in the air.
   Pictures: art/kk-*.webp (order KRIAH-GATE-1) and art/kk2-*.webp (KRIAH-GATE-2: the scenes in layers, the doors, gold, jewels, signs, the poses, the arrival). Sound: kksound.js. Never compares children. */
(function(root){
"use strict";
const A = n => 'art/'+n+'.webp';
const esc = t => String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const S = () => root.KriahSound || {};
const snd = (n, ...a) => { const f = S()[n]; if(f) f(...a); };
const JEWELS = [[59.9,19.9],[53.2,19.9],[46.5,19.9],[40.0,19.9]];            // the four settings on the gate plate (% of kk-gate-closed), lit right to left like Hebrew
const DOORS = {read:[41.6,16,17,41], garden:[5.3,45,7.2,25], library:[18.6,49,5.8,21], treasury:[76.1,49,5.9,21], map:[88.3,45,7.4,25]}; // kk-courtyard
const WHO = [['Abba','Read with Abba'],['Ima','Read with Ima'],['My rebbe','Read with my rebbe'],['A big brother','Read with my big brother'],['A tutor','Read with my tutor'],['Someone else','Read today']];
const GEN = ['kk2-general-forward','kk2-general-arms','kk2-general-salute','kk2-general-cheer','kk2-general-kneel'];   // the General's poses (order KRIAH-GATE-2), one file each, same frame
const TALK = 'kk2-general-arms-talk';   // pose 1 with his mouth open: flips while his words appear
const YK = {proud:'kk2-yanky-proud', jump:'kk2-yanky-cheer', wave:'kk2-yanky-wave', crown:'kk2-yanky-crown'};  // Yanky facing us
/* the scenes in layers: [picture, depth]. Depth < 0 is far away (moves less, zooms less), > 0 is near the camera (moves and zooms more).
   'door' is the doorway: the courtyard beyond, and two wooden leaves that swing open in 3D. */
const LAYERS = {
  gate: [['kk2-gate-sky',-.8,'sky'],['kk2-gate-far',-.45],['door'],['kk-gate-closed',0,'ground'],['kk2-gate-wall',0],['kk2-gate-road',.05],['kk2-gate-fore-left',1.5,'fore'],['kk2-gate-fore-right',1.5,'fore']],
  court: [['kk2-court-sky',-.8,'sky'],['kk2-court-back',0],['kk2-court-fountain',.2,'fountain'],['kk2-court-fore',1.4,'fore']]
};
const layerPics = kind => (LAYERS[kind]||[]).filter(l=>l[0]!=='door').map(l=>A(l[0])).concat(kind==='gate'?[A('kk2-gate-door-left'),A('kk2-gate-door-right'),A('kk2-gate-beyond')]:[]);
const layersHTML = kind => (LAYERS[kind]||[]).map(([n,d,c]) => n==='door'
  ? `<div class="kkdoorway" data-d="-.1"><i class="kkbeyond" style="background-image:url('${A('kk2-gate-beyond')}')"></i><i class="kkleaf l" style="background-image:url('${A('kk2-gate-door-left')}')"></i><i class="kkleaf r" style="background-image:url('${A('kk2-gate-door-right')}')"></i></div>`
  : `<i class="kklayer ${c||''}" data-d="${d}" style="background-image:url('${A(n)}')"></i>`).join('');
const STEPS = ['kk-yanky-step-1','kk-yanky-step-2','kk-yanky-step-3','kk-yanky-step-4','kk-yanky-step-5','kk-yanky-step-6','kk-yanky-step-7','kk-yanky-step-8'];  // Yanky walking away
const FOUNTAINS = {gate:[[8.6,56.5],[91.4,56.5]], court:[[50,51.5]], garden:[]};   // where water sparkles (% of the picture)
const ease = {inOut: t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2, out: t => 1-Math.pow(1-t,5)};

let host=null, run=null;   // run: the living scene (camera, pointer, sparkles), one at a time
function close(){ if(run) run.stop(); run=null; if(host) host.remove(); host=null; document.body.classList.remove('inkk'); snd('ambience', false); }
const after = (ms, f) => { const h=host; return setTimeout(() => { if(host && host===h) f(); }, still() ? Math.min(ms, 120) : ms); };
const load = srcs => Promise.all(srcs.map(s => new Promise(r => { const i=new Image(); i.onload=i.onerror=()=>r(); i.src=s; if(i.decode) i.decode().then(r, r); })));

/* the arrival: once a visit, the camera soars down over the whole kingdom, along the golden road, to the Royal Gate; then through bright light to the gate */
let arriving=false;
async function arrival(){
  let seen=false; try{ seen=!!sessionStorage.getItem('kk:arrived'); sessionStorage.setItem('kk:arrived','1'); }catch(e){}
  if(seen || still() || host) return;
  host=document.createElement('div'); host.className='kkstage'; document.body.appendChild(host); document.body.classList.add('inkk');
  host.setAttribute('role','dialog'); host.setAttribute('aria-label','The Kriyah Kingdom');
  await Promise.race([load([A('kk2-arrival')]), new Promise(r=>setTimeout(r,2500))]); if(!host) return;
  load(layerPics('gate'));   // the gate's pictures load while he flies
  host.innerHTML=`<div class="kkarrive" aria-hidden="true"><i style="background-image:url('${A('kk2-arrival')}')"></i></div>`; snd('ambience', true);
  host.querySelector('.kkarrive i').animate([{transform:'translateY(2%) scale(1.1)'},{transform:'translateY(0) scale(3.8)'}], {duration:2700, easing:'cubic-bezier(.5,0,.8,.35)', fill:'forwards'});
  arriving=true; await new Promise(r=>setTimeout(r,2050));
}

/* the stage: a picture world (scene) the camera moves over, a sparkle layer, and the people and words in front */
async function mount(kind, pic, label, from){
  const lay = !!LAYERS[kind], pics=(lay?layerPics(kind):[A(pic)]).concat(GEN.map(A), [A(TALK)], Object.values(YK).map(A), kind==='gate'?STEPS.map(A):[]);
  if(!host){ host=document.createElement('div'); host.className='kkstage'; document.body.appendChild(host); document.body.classList.add('inkk'); }
  else { if(arriving) from='white'; const v=document.createElement('div'); v.className='kkveil '+(from||'dark'); host.appendChild(v); }
  arriving=false;
  await load(pics);
  if(run) run.stop(); Object.keys(host.dataset).forEach(k => delete host.dataset[k]);   // a new scene starts fresh (no "going" or "opened" left from the last one)
  host.setAttribute('role','dialog'); host.setAttribute('aria-label', label);
  host.innerHTML = `<div class="kkbox"><div class="kkscene ${kind}${lay?' layered':''}" ${lay?'':`style="background-image:url('${A(pic)}')"`}>${lay?layersHTML(kind):''}<i class="kkrays" aria-hidden="true"></i>${(FOUNTAINS[kind]||[]).map(([x,y])=>`<i class="kkspring" style="left:${x}%;top:${y}%"></i>`).join('')}</div></div>
    <canvas class="kkfx" aria-hidden="true"></canvas><div class="kkfront"></div><div class="kkveil start ${from||'dark'}"></div>
    <button class="kksnd" data-kk="sound" aria-label="Sound">${root.KriahGame&&root.KriahGame.Sound.muted?'&#128263;':'&#128266;'}</button>`;
  host.querySelector('.kksnd').onclick = e => { const m=root.KriahGame.Sound.toggle(); e.currentTarget.innerHTML=m?'&#128263;':'&#128266;'; snd('ambience', !m); };
  run = live(host); requestAnimationFrame(() => requestAnimationFrame(() => host && host.querySelector('.kkveil').classList.add('gone')));
  after(1400, () => { const v=host.querySelector('.kkveil'); if(v) v.remove(); });
  snd('ambience', true);
  return {sc: host.querySelector('.kkscene'), front: host.querySelector('.kkfront')};
}

/* the living scene: the camera (zoom and position, with tweens), the pointer's depth, a slow breath, and the sparkles */
function live(h){
  const box=h.querySelector('.kkbox'), sc=h.querySelector('.kkscene'), front=h.querySelector('.kkfront'), cv=h.querySelector('.kkfx'), g=cv.getContext('2d');
  const cam={z:1,x:0,y:0}, ptr={x:0,y:0,tx:0,ty:0}, parts=[], dpr=Math.min(2,root.devicePixelRatio||1); let tw=null, raf=0, on=true, last=performance.now();
  const glow={}; const dot = c => glow[c] || (glow[c]=(()=>{ const s=document.createElement('canvas'); s.width=s.height=64; const x=s.getContext('2d'), r=x.createRadialGradient(32,32,0,32,32,32);
    r.addColorStop(0,'#fff'); r.addColorStop(.25,c); r.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=r; x.fillRect(0,0,64,64); return s; })());
  const size=()=>{ cv.width=innerWidth*dpr; cv.height=innerHeight*dpr; sc.style.fontSize=(box.offsetWidth/100)+'px'; }; size(); addEventListener('resize', size);
  const move=e=>{ ptr.tx=(e.clientX/innerWidth-.5)*2; ptr.ty=(e.clientY/innerHeight-.5)*2; }; addEventListener('pointermove', move);
  const layers=[...sc.querySelectorAll('[data-d]')].map(el=>({el, d:+el.dataset.d}));
  const springs=[...sc.querySelectorAll('.kkspring')], birds=[]; let nextBird=performance.now()+2500;
  const calm=still();
  // floating golden motes in the air
  if(!calm) for(let i=0;i<46;i++) parts.push({mote:1, x:Math.random()*innerWidth, y:Math.random()*innerHeight, vx:(Math.random()-.5)*8, vy:-4-Math.random()*10, s:2+Math.random()*5, life:1e9, ph:Math.random()*6, c:Math.random()<.7?'#ffe38a':'#ffffff'});
  function frame(t){ if(!on) return; const dt=Math.min(.05,(t-last)/1000); last=t;
    if(tw){ const k=Math.min(1,(t-tw.t0)/tw.ms), e=tw.e(k); for(const p of ['z','x','y']) cam[p]=tw.a[p]+(tw.b[p]-tw.a[p])*e; if(k>=1){ const d=tw.done; tw=null; if(d) d(); } }
    const k=1-Math.pow(.025,dt); ptr.x+=(ptr.tx-ptr.x)*k; ptr.y+=(ptr.ty-ptr.y)*k;
    const br = calm?0:Math.sin(t/4200)*.008, dx = calm?0:Math.sin(t/7300)*.4, dy = calm?0:Math.cos(t/9100)*.3;
    sc.style.transform=`translate3d(${cam.x+dx-ptr.x*1.1}%,${cam.y+dy-ptr.y*.7}%,0) scale(${cam.z*(1.04+br)})`;
    front.style.transform=`translate3d(${ptr.x*-10}px,${ptr.y*-6}px,0)`;
    // true depth: each layer slides with the finger and zooms with the camera by its own amount (near things fast, the sky slow)
    for(const L of layers){ const s=1+(cam.z-1)*L.d*.55+(calm?0:br*L.d*2); L.el.style.transform=`translate3d(${(-ptr.x*1.6+dx*.6)*L.d}%,${(-ptr.y*.9+dy*.5)*L.d+(cam.y*L.d*.12)}%,0) scale(${s})`; }
    g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,innerWidth,innerHeight);
    if(!calm){ // birds: a small flock now and then, high in the sky, wings beating
      if(t>nextBird){ nextBird=t+9000+Math.random()*9000; const dir=Math.random()<.5?1:-1, y0=innerHeight*(.06+Math.random()*.16), n=3+Math.floor(Math.random()*3);
        for(let i=0;i<n;i++) birds.push({x:dir>0?-40-i*28:innerWidth+40+i*28, y:y0+(i%2)*14+i*5, v:dir*(48+Math.random()*10), ph:Math.random()*6, s:5+Math.random()*3}); }
      g.globalCompositeOperation='source-over'; g.strokeStyle='rgba(30,40,70,.55)'; g.lineWidth=1.6; g.lineCap='round';
      for(let i=birds.length-1;i>=0;i--){ const b=birds[i]; b.x+=b.v*dt; b.ph+=dt*9; b.y+=Math.sin(b.ph*.3)*.15; if(b.x<-80||b.x>innerWidth+80){ birds.splice(i,1); continue; }
        const w=Math.sin(b.ph)*b.s*.6; g.beginPath(); g.moveTo(b.x-b.s,b.y-w); g.quadraticCurveTo(b.x-b.s*.4,b.y-w*.3-1,b.x,b.y); g.quadraticCurveTo(b.x+b.s*.4,b.y-w*.3-1,b.x+b.s,b.y-w); g.stroke(); }
      // fountains: droplets of light leap and fall
      for(const sp of springs){ const r=sp.getBoundingClientRect(); if(r.right<0||r.left>innerWidth) continue; const cx=r.left, cy=r.top, sz=box.offsetWidth/100;
        for(let i=0;i<2;i++) parts.push({x:cx+(Math.random()-.5)*sz*3, y:cy, vx:(Math.random()-.5)*sz*10, vy:-sz*(9+Math.random()*9), s:1+Math.random()*2.2, life:.8+Math.random()*.4, max:1.1, c:Math.random()<.6?'#ffffff':'#bfe6ff', g:sz*30, drag:.2}); } }
    g.globalCompositeOperation='lighter';
    for(let i=parts.length-1;i>=0;i--){ const p=parts[i];
      if(p.mote){ p.ph+=dt; p.x+=(p.vx+Math.sin(p.ph)*6)*dt+ptr.x*-.15; p.y+=p.vy*dt; if(p.y<-20){ p.y=innerHeight+10; p.x=Math.random()*innerWidth; }
        g.globalAlpha=.25+.35*Math.abs(Math.sin(p.ph*1.3)); }
      else { p.life-=dt; if(p.life<=0){ parts.splice(i,1); continue; } p.vy+=(p.g||0)*dt; p.vx*=1-(p.drag||1.2)*dt; p.vy*=1-(p.drag||1.2)*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; g.globalAlpha=Math.min(1,p.life/p.max*1.6); }
      const s=p.s*(p.mote?1:(.5+p.life/p.max)); g.drawImage(dot(p.c), p.x-s*2, p.y-s*2, s*4, s*4); }
    g.globalAlpha=1; raf=requestAnimationFrame(frame); }
  raf=requestAnimationFrame(frame);
  return {
    cam, front, sc,
    fly(b, ms, e, done){ if(calm){ Object.assign(cam,b); if(done) done(); return; } tw={a:{...cam}, b:Object.assign({...cam},b), ms, e:e||ease.inOut, t0:performance.now(), done}; },
    burst(x, y, n, colors, speed, life, grav){ if(calm) return; for(let i=0;i<n;i++){ const a=Math.random()*Math.PI*2, v=(speed||260)*(.3+Math.random()*.7);
      parts.push({x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, s:2+Math.random()*5, life:(life||1.1)*(.6+Math.random()*.6), max:life||1.1, c:colors[i%colors.length], g:grav||0, drag:1.6}); } },
    trail(x, y){ if(calm) return; for(let i=0;i<3;i++) parts.push({x:x+(Math.random()-.5)*14, y:y+(Math.random()-.5)*14, vx:(Math.random()-.5)*40, vy:20+Math.random()*30, s:2+Math.random()*4, life:.7, max:.7, c:Math.random()<.5?'#ffd34d':'#fff6c8', drag:.8}); },
    ripple(x, y){ if(calm) return; const r=document.createElement('i'); r.className='kkripple'; r.style.left=x+'px'; r.style.top=y+'px'; h.appendChild(r); setTimeout(()=>r.remove(), 700);
      for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; parts.push({x, y, vx:Math.cos(a)*120, vy:Math.sin(a)*120, s:2, life:.45, max:.45, c:'#fff6c8', drag:3}); } },
    stop(){ on=false; cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); }
  };
}

/* the General: breathes, slides in, and changes pose by melting from one to the next; his words on a parchment scroll, word by word */
function guide(front, pose, line, where){
  front.insertAdjacentHTML('beforeend', `<div class="kkguide ${where||''}"><div class="kkgen-wrap"><img class="kkgen a" src="${A(GEN[pose])}" alt=""><img class="kkgen b" src="${A(GEN[pose])}" alt=""><img class="kkgen m" src="${A(TALK)}" alt=""></div>
    <div class="kkscroll" aria-live="polite"><p></p></div></div>`);
  const el=front.querySelector('.kkguide'), a=el.querySelector('.kkgen.a'), b=el.querySelector('.kkgen.b'), m=el.querySelector('.kkgen.m'), p=el.querySelector('.kkscroll p'); let top=a, now=pose, mouth=null;
  const hush = () => { clearTimeout(mouth); mouth=null; m.classList.remove('on'); };
  const talk = ms => { hush(); if(now!==1 || still()) return; const end=performance.now()+ms;   // open, shut, open... like real speech, then rest with a smile
    const flip = () => { if(!host || performance.now()>end) return hush(); m.classList.toggle('on'); mouth=setTimeout(flip, m.classList.contains('on') ? 110+Math.random()*90 : 70+Math.random()*80); }; flip(); };
  const say = t => { talk(String(t).split(' ').length*150+600); p.innerHTML = esc(t).split(' ').map((w,i)=>`<span style="animation-delay:${i*70}ms">${w}</span>`).join(' ');
    p.parentNode.classList.remove('pop'); void p.offsetWidth; p.parentNode.classList.add('pop'); snd('word'); el.classList.remove('talk'); void el.offsetWidth; el.classList.add('talk'); };
  const pose2 = n => { now=n; hush(); const under = top===a?b:a; under.src=A(GEN[n]); under.classList.add('on'); top.classList.remove('on'); top=under; };
  a.classList.add('on'); after(250, () => el.classList.add('in')); after(700, () => say(line));
  return {say, pose:pose2, el};
}
/* Yanky, facing us, cheering the boy on */
function buddy(front, pose, where){
  front.insertAdjacentHTML('beforeend', `<div class="kkbuddy ${where||''}" aria-hidden="true"><img class="a on" src="${A(YK[pose])}" alt=""><img class="b" src="${A(YK[pose])}" alt=""></div>`);
  const el=front.lastElementChild, a=el.querySelector('.a'), b=el.querySelector('.b'); let top=a, rest=pose, t=null;
  const set = n => { if(top.getAttribute('src')===A(YK[n])) return; const u=top===a?b:a; u.src=A(YK[n]); u.classList.add('on'); top.classList.remove('on'); top=u; };
  after(500, () => el.classList.add('in'));
  return { el, set:n=>{ rest=n; set(n); }, hop(){ clearTimeout(t); set('jump'); el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); t=setTimeout(()=>set(rest), 900); }, away(){ el.classList.add('gone'); } };
}
/* act the moment the finger touches (things float and turn, so a finished click is not reliable); Enter and Space still work */
const tap = (el, fn) => { el.onpointerdown = e => { if(e.button>0) return; e.preventDefault(); if(run) run.ripple(e.clientX, e.clientY); fn(e); }; el.onclick = e => { if(e.detail===0) fn(e); }; };
const center = el => { const r=el.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; };

/* The gate. o: {name, coins:[{show, pic, name}], fresh, onOpen(reader)} */
async function gate(o){
  await arrival();
  const {sc, front} = await mount('gate', 'kk-gate-closed', 'The Royal Gate'); const R=run; let lit=0;
  R.cam.z=1.22; R.cam.y=6; R.fly({z:1,y:0}, 3200, ease.out);   // the camera settles down onto the gate
  sc.insertAdjacentHTML('beforeend', JEWELS.map(([x,y],i)=>`<i class="kkjewel" data-j="${i}" style="left:${x}%;top:${y}%;--j:${i}"><b></b></i>`).join('')
    + `<img class="kkyanky" src="${A(STEPS[0])}" alt="" aria-hidden="true">`);
  const V = root.KriahVoice; let ears = !!(o.mic && V && V.stream);   // with the microphone on, his voice lights each coin
  const G = guide(front, 0, ears ? (o.fresh ? 'Say each letter with me, out loud. Your voice lights it!' : 'Read me these four letters out loud. Your voice opens the gate!')
    : (o.fresh ? 'Say these four letters with me. Then tap each one!' : 'Read me these four letters, and the gate opens!'));
  front.insertAdjacentHTML('beforeend', `<div class="kkcoins" role="group" aria-label="Four gold coins">${o.coins.map((c,i)=>`<button class="kkcoin" style="--i:${i}" data-c="${i}" aria-label="${esc(c.name)}"><span class="face"><img src="${A(c.pic)}" alt=""><bdi dir="rtl" class="kkl">${esc(c.show)}</bdi><i class="glint"></i></span></button>`).join('')}</div>
    <p class="kkhelp"><span class="kkhint"></span> <button class="kkskip" data-kk="skip">Skip today</button></p>`);
  const hint = front.querySelector('.kkhint');
  const setHint = () => { hint.innerHTML = ears ? (o.fresh?'Say each letter with him. The glowing coin is listening.':'He reads each letter aloud. The glowing coin is listening.')
    : `${o.fresh?'Say each letter with him.':'He reads each letter aloud.'} Then tap it.${o.askMic?' <button class="kkmicoff" data-kk="mic">The microphone is off. Turn it on</button>':''}`;
    const m = hint.querySelector('[data-kk="mic"]'); if(m) tap(m, () => { snd('tap'); o.askMic().then(ok => { if(!ok||!host) return; ears = !!V.stream; setHint(); G.say('I can hear you now! Say the letter on the glowing coin.'); armNext(); }); }); };
  setHint();
  tap(front.querySelector('[data-kk="skip"]'), () => { snd('tap'); opened(true); });
  const Y = buddy(front, 'proud');
  const coinsEl = front.querySelector('.kkcoins');   // the coins lean a little toward the finger
  coinsEl.onpointermove = e => coinsEl.querySelectorAll('button.kkcoin').forEach(b => { const [x,y]=center(b), dx=e.clientX-x, dy=e.clientY-y, d=Math.hypot(dx,dy), f=Math.max(0,1-d/260)*8;
    b.style.setProperty('--mx', (dx/(d||1)*f)+'px'); b.style.setProperty('--my', (dy/(d||1)*f)+'px'); });
  coinsEl.onpointerleave = () => coinsEl.querySelectorAll('button.kkcoin').forEach(b => { b.style.setProperty('--mx','0px'); b.style.setProperty('--my','0px'); });
  let stopEar = null, quiet = null, nudged = 0, armed = null;
  const unarm = () => { if(stopEar) stopEar(); stopEar = null; clearTimeout(quiet); if(armed){ armed.classList.remove('listen'); armed.style.setProperty('--lv', 0); } armed = null; };
  function arm(b){ unarm(); if(!host || b.disabled) return; armed = b; b.classList.add('listen');
    stopEar = V.hear(lv => b.style.setProperty('--lv', lv.toFixed(2)), () => { unarm(); fire(b); });
    quiet = setTimeout(() => { if(!host || armed!==b) return; nudged++;
      if(nudged===1) G.say("I can't hear you! Say it nice and loud.");
      else { G.say('Still quiet. Ask your grown-up: is the microphone on? You can tap the coin, too.'); b.dataset.tapok='1'; front.querySelectorAll('button.kkcoin').forEach(x=>x.dataset.tapok='1'); } }); }
  function armNext(){ if(!ears) return; const n = front.querySelector('button.kkcoin:not(.spent):not([disabled])'); if(n) arm(n); }
  front.querySelectorAll('.kkcoin').forEach(b => { b.onpointerenter = () => snd('hover'); tap(b, () => {
    if(b.disabled) return; if(ears && !b.dataset.tapok && armed!==b) return arm(b); if(ears && !b.dataset.tapok) return; unarm(); fire(b); }); });
  if(ears) after(1500, armNext);
  function fire(b){
    if(b.disabled) return; b.disabled = true; const i = lit++, j = sc.querySelector(`[data-j="${i}"]`), c = o.coins[+b.dataset.c];
    snd('coin', i); const [x1,y1]=center(b), [x2,y2]=center(j), r1=b.getBoundingClientRect(), s=j.getBoundingClientRect().width/r1.width;
    const fly = document.createElement('div'); fly.className='kkcoin kkfly'; fly.innerHTML=b.innerHTML+'<i class="edge"></i>'; Object.assign(fly.style,{left:r1.left+'px',top:r1.top+'px',width:r1.width+'px',height:r1.height+'px'});
    host.appendChild(fly); b.classList.add('spent'); R.burst(x1, y1, 14, ['#ffd34d','#fff6c8'], 160, .6);
    const lift = Math.min(160, innerHeight*.18), ms = still()?10:780;
    const an = fly.animate([{transform:'translate(0,0) scale(1) rotateY(0deg)'},{transform:`translate(${(x2-x1)*.45}px,${(y2-y1)*.5-lift}px) scale(${(1+s)/2*1.15}) rotateY(540deg)`, offset:.5},
      {transform:`translate(${x2-x1}px,${y2-y1}px) scale(${s}) rotateY(1080deg)`}], {duration:ms, easing:'cubic-bezier(.45,0,.25,1)', fill:'forwards'});
    let tr=true; const trail=()=>{ if(!tr||!host) return; const [x,y]=center(fly); R.trail(x,y); requestAnimationFrame(trail); }; trail();
    an.onfinish = () => { tr=false; fly.remove(); if(!host) return; const [jx,jy]=center(j);
      j.classList.add('on'); j.querySelector('b').innerHTML=`<bdi dir="rtl">${esc(c.show)}</bdi>`; snd('jewel', i);
      R.burst(jx, jy, 46, ['#ffd34d','#fff6c8','#ffffff','#9ad7ff'], 340, 1.2); sc.style.setProperty('--charge', i+1); Y.hop(); if(i===3) Y.set('crown');
      if(i < 3){ after(350, armNext); return G.say(['Yes! Three more.','Two more. Strong reading!','One more, and the gate opens!'][i]); }
      G.pose(3); G.say('Well done, '+o.name+'! Open the gate!'); front.querySelectorAll('.kkcoins,.kkhelp').forEach(x=>x.classList.add('away'));
      after(1100, () => opened(false)); };
  }
  function opened(skip){ if(host.dataset.opened) return; host.dataset.opened='1'; unarm();
    front.querySelectorAll('.kkcoins,.kkhelp,.kkskip').forEach(x=>x.classList.add('away'));
    const plate = sc.querySelector('[data-j="1"]'), [px,py] = plate ? center(plate) : [innerWidth/2, innerHeight/4];
    if(!skip){ snd('open'); sc.classList.add('flare'); R.burst(px-40, py, 140, ['#ffd34d','#fff6c8','#ffffff','#ffe9a8','#9ad7ff'], 620, 1.8, 120); }
    const bloom=document.createElement('i'); bloom.className='kkbloom'; host.appendChild(bloom);
    after(skip?50:450, () => { bloom.classList.add('on'); after(500, () => { sc.classList.add('opening'); bloom.classList.remove('on'); bloom.classList.add('off');
      Y.away(); const yi=sc.querySelector('.kkyanky'); let f=0; const wt=setInterval(() => { if(!host) return clearInterval(wt); yi.src=A(STEPS[f++%8]); }, 95); setTimeout(() => clearInterval(wt), 4300);
      R.fly({z:1.32, y:5}, skip?600:3400, ease.inOut, () => who()); }); });
  }
  function who(){ G.pose(4); G.say('Who is reading with you today?');
    front.insertAdjacentHTML('beforeend', `<div class="kkwho" role="group" aria-label="Who is reading with you today?">${WHO.map(([w],i)=>`<button class="kkplaque ${i?'':'first'}" style="--i:${i}" data-w="${i}"><span>${esc(w)}</span></button>`).join('')}</div>`);
    front.querySelectorAll('[data-w]').forEach(b => { b.onpointerenter = () => snd('hover'); tap(b, () => { if(b.disabled) return; snd('choose'); const [x,y]=center(b); R.burst(x,y,30,['#ffd34d','#fff'],260,.9);
      front.querySelectorAll('.kkwho button').forEach(x=>x.disabled=true); b.classList.add('chosen'); R.fly({z:1.9, y:12}, 1100, ease.inOut);
      after(650, () => { const v=document.createElement('i'); v.className='kkveil white'; host.appendChild(v); after(450, () => o.onOpen(WHO[+b.dataset.w])); }); }); });
    after(400, () => { const f = front.querySelector('[data-w]'); if(f) f.focus({preventScroll:true}); });
  }
}

/* The courtyard. o: {rank (html), read: words on the golden door, line, onGo(where)} where = read|garden|library|treasury|map|grownups|boys */
async function courtyard(o){
  const {sc, front} = await mount('court', 'kk-courtyard', 'The courtyard', 'white'); const R=run;
  R.cam.z=1.3; R.cam.y=-7; R.fly({z:1,y:0}, 2800, ease.out); snd('enter');
  const NAME = {read:[o.read,'10 minutes'], garden:['Warm-up Garden','He plays alone'], library:['Library','Memory pictures'], treasury:['Treasury','His jewels'], map:['Map Room','His rooms']};
  sc.insertAdjacentHTML('beforeend', `<i class="kkdoorlight" aria-hidden="true"></i>` + Object.entries(DOORS).map(([k,[l,t,w,h]],i)=>
    `<button class="kkdoor ${k==='read'?'kkgold':''}" data-door="${k}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;--i:${i}" aria-label="${esc(NAME[k][0])}">
      <span class="kkhang"><b>${esc(NAME[k][0])}</b><small>${esc(NAME[k][1])}</small></span></button>`).join(''));
  front.insertAdjacentHTML('beforeend', `<div class="kktop">${o.rank}<span class="grow"></span><button class="kkglass" data-door="boys">Readers</button><button class="kkglass" data-door="grownups">For grown-ups</button></div>
    <nav class="kkdock" aria-label="Doors">${['read','garden','library','treasury','map'].map((k,i)=>`<button class="kkplaque ${k==='read'?'first main':''}" style="--i:${i}" data-door="${k}"><span>${esc(NAME[k][0])}</span><small>${esc(NAME[k][1])}</small></button>`).join('')}</nav>`);
  guide(front, 1, o.line, 'court');
  buddy(front, 'wave', 'court');
  host.querySelectorAll('[data-door]').forEach(b => { b.onpointerenter = () => snd('hover'); tap(b, () => { const d=b.dataset.door; if(host.dataset.going) return;
    if(d==='boys'||d==='grownups'){ snd('tap'); close(); return o.onGo(d); }
    host.dataset.going='1'; snd(d==='read'?'enter':'choose'); const door=sc.querySelector(`.kkdoor[data-door="${d}"]`), [l,t,w,h]=DOORS[d];
    if(door){ const [x,y]=center(door); R.burst(x,y,60,['#ffd34d','#fff6c8','#fff'],380,1.2); door.classList.add('chosen'); }
    // the camera flies to that door, then through the light
    R.fly({z:2.4, x:(50-(l+w/2))*1.4, y:(50-(t+h/2))*1.4}, still()?10:1200, ease.inOut);
    after(800, () => { const v=document.createElement('i'); v.className='kkveil white'; host.appendChild(v); after(420, () => { close(); o.onGo(d); }); }); }); });
}

/* The Warm-up Garden: games he plays alone. They never count as his reading. */
async function garden(o){
  const {front} = await mount('garden', 'kk-warmup-garden', 'The Warm-up Garden', 'white'); const R=run;
  R.cam.z=1.25; R.cam.x=-5; R.fly({z:1,x:0}, 2600, ease.out); snd('enter');
  guide(front, 2, 'Warm up your eyes! These games are just for you.');
  buddy(front, 'jump', 'garden');
  front.insertAdjacentHTML('beforeend', `<nav class="kkdock always" aria-label="Games">${[['catch','Catch the letter'],['build','Build the word'],['pegs','Which picture?'],['court','Back to the courtyard']].map(([g,t],i)=>
    `<button class="kkplaque ${g==='court'?'quiet':''}" style="--i:${i}" data-g="${g}"><span>${t}</span></button>`).join('')}</nav>`);
  front.querySelectorAll('[data-g]').forEach(b => { b.onpointerenter = () => snd('hover'); tap(b, () => { if(host.dataset.going) return; host.dataset.going='1'; snd('choose');
    const v=document.createElement('i'); v.className='kkveil white'; host.appendChild(v); after(380, () => { close(); o.onGo(b.dataset.g); }); }); });
}

/* Before the gate, at the front of the kingdom. Not signed in: welcome (o.signin, o.join). Signed in: his shield (o.boys, o.pick, o.add, o.grownups). */
async function welcome(o){
  await arrival();
  const {front} = await mount('gate', 'kk-gate-closed', 'Welcome to the Kriyah Kingdom'); const R=run;
  R.cam.z=1.18; R.cam.y=5; R.fly({z:1,y:0}, 3000, ease.out);
  guide(front, 1, 'Welcome to the Kriyah Kingdom! Every child here is royalty.');
  buddy(front, 'wave');
  front.insertAdjacentHTML('beforeend', `<nav class="kkdock always kkfirst" aria-label="Come in"><button class="kkplaque first main" data-kk="signin"><span>Sign in</span><small>I have an account</small></button>
    <button class="kkplaque quiet small" data-kk="join"><span>New here? Bring a reader</span></button></nav>`);
  front.querySelectorAll('[data-kk]').forEach(b => { b.onpointerenter = () => snd('hover'); tap(b, () => { snd('tap'); close(); (b.dataset.kk==='join'?o.join:o.signin)(); }); });
}
async function readers(o){
  await arrival();
  const {front} = await mount('gate', 'kk-gate-closed', 'Who is reading today?'); const R=run;
  R.cam.z=1.18; R.cam.y=5; R.fly({z:1,y:0}, 3000, ease.out);
  guide(front, 4, 'Who is reading today?');
  buddy(front, 'proud');
  front.insertAdjacentHTML('beforeend', `<div class="kktop"><span class="grow"></span><button class="kkglass" data-kk="grownups">For grown-ups</button></div>
    <nav class="kkdock always kkfirst" aria-label="Readers">${o.boys.map((b,i)=>`<button class="kkplaque ${i?'':'first main'}" style="--i:${i}" data-boy="${esc(b.id)}"><span>${esc(b.name)}</span>${b.rank?`<small>${esc(b.rank)}</small>`:''}</button>`).join('')}
    <button class="kkplaque quiet small" style="--i:${o.boys.length}" data-kk="add"><span>Add a reader</span></button></nav>`);
  host.querySelectorAll('[data-boy],[data-kk="add"],[data-kk="grownups"]').forEach(b => { b.onpointerenter = () => snd('hover'); tap(b, () => { if(host.dataset.going) return;
    if(!b.dataset.boy){ snd('tap'); close(); return (b.dataset.kk==='add'?o.add:o.grownups)(); }
    host.dataset.going='1'; snd('choose'); const [x,y]=center(b); R.burst(x,y,30,['#ffd34d','#fff'],260,.9); b.classList.add('chosen'); o.pick(b.dataset.boy); }); });
}

root.KriahGate = {gate, courtyard, garden, welcome, readers, close, WHO};
})(window);
