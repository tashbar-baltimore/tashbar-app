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

let host=null, run=null, wentIn=null;   // wentIn: the door he went through, so he comes back out of it   // run: the living scene (camera, pointer, sparkles), one at a time
function close(){ if(W3){ W3.stop(); W3=null; } if(run) run.stop(); run=null; if(host) host.remove(); host=null; document.body.classList.remove('inkk'); snd('ambience', false); snd('room', false); }
const after = (ms, f) => { const h=host; return setTimeout(() => { if(host && host===h) f(); }, still() ? Math.min(ms, 120) : ms); };
const load = srcs => Promise.all(srcs.map(s => new Promise(r => { const i=new Image(); i.onload=i.onerror=()=>r(); i.src=s; if(i.decode) i.decode().then(r, r); })));

/* THE WALK in 3D (world.js; HoS 2026-12-16: "much more like the Royal Road ... other people walking in and walking around").
   Used when the device can draw 3D and motion is allowed; otherwise the picture scenes below (also with ?flat in the address). */
let W3=null, W3P=null;
const world3 = () => W3P || (W3P = (async () => { try{
  if(still() || /[?&]flat\b/.test(location.search)) return null;
  const c=document.createElement('canvas'); if(!(c.getContext('webgl2')||c.getContext('webgl'))) return null;
  const [T, M] = await Promise.all([import('./lib/three.module.min.js'), import('./world.js')]);
  const Rm = await import('./room.js').catch(e => (console.warn('rooms off:', e && e.message), null)); return {T, M, Rm};   // the lesson rooms (room.js, seat ROOMS-STAGE)
} catch(e){ console.warn('3D walk off:', e && e.message); return null; } })());
async function mount3(K, at, label){
  if(W3 && host && host.dataset.w3) return {front: host.querySelector('.kkfront'), reuse:true};
  if(!host){ host=document.createElement('div'); host.className='kkstage'; document.body.appendChild(host); document.body.classList.add('inkk'); }
  if(run) run.stop(); Object.keys(host.dataset).forEach(k => delete host.dataset[k]); const from=arriving?'white':wentIn?'warm':'dark'; arriving=false;
  host.setAttribute('role','dialog'); host.setAttribute('aria-label', label);
  host.innerHTML = `<canvas class="kk3d" aria-hidden="true"></canvas><div class="kkbox w3"><div class="kkscene"></div></div><div class="kkdoors3"></div>
    <canvas class="kkfx" aria-hidden="true"></canvas><div class="kkfront"></div><div class="kkveil start ${from}"></div>
    <button class="kksnd" data-kk="sound" aria-label="Sound">${root.KriahGame&&root.KriahGame.Sound.muted?'&#128263;':'&#128266;'}</button>`;
  host.dataset.w3='1';
  host.querySelector('.kksnd').onclick = e => { const m=root.KriahGame.Sound.toggle(); e.currentTarget.innerHTML=m?'&#128263;':'&#128266;'; snd('ambience', !m); };
  W3 = K.M.createWorld(K.T, host.querySelector('.kk3d'), {at, art:'art/', onStep:()=>snd('step'), onDoor:o=>snd('door', o), debug:/[?&]debug\b/.test(location.search)});
  run = live(host, {w3:true}); await Promise.all([W3.ready, load(GEN.map(A).concat([A(TALK)], Object.values(YK).map(A)))]);
  requestAnimationFrame(() => requestAnimationFrame(() => { const v = host && host.querySelector('.kkveil'); if(v) v.classList.add('gone'); }));
  after(1400, () => { const v=host.querySelector('.kkveil'); if(v) v.remove(); });
  snd('ambience', true);
  return {front: host.querySelector('.kkfront'), reuse:false};
}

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
  const lay = !!LAYERS[kind], pics=(lay?layerPics(kind):[A(pic)]).concat(GEN.map(A), [A(TALK)], Object.values(YK).map(A));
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
  run = live(host); requestAnimationFrame(() => requestAnimationFrame(() => { const v = host && host.querySelector('.kkveil'); if(v) v.classList.add('gone'); }));
  after(1400, () => { const v=host.querySelector('.kkveil'); if(v) v.remove(); });
  snd('ambience', true);
  return {sc: host.querySelector('.kkscene'), front: host.querySelector('.kkfront')};
}

/* the living scene: the camera (zoom and position, with tweens), the pointer's depth, a slow breath, and the sparkles */
function live(h, o){
  const indoor = !!(o && o.indoor);   // in a room: still and calm (WORLD-PLAN 1.3): no birds across the ceiling, a little dust in the light
  const w3 = !!(o && o.w3);   // the 3D walk has its own sky and water: no second layer of motes and birds over it (HoS 2026-12-18 "choppy"; FEEDBACK HOS-1218-1)
  const box=h.querySelector('.kkbox'), sc=h.querySelector('.kkscene'), front=h.querySelector('.kkfront'), cv=h.querySelector('.kkfx'), g=cv.getContext('2d');
  let walking=0, dirty=true; const cam={z:1,x:0,y:0}, ptr={x:0,y:0,tx:0,ty:0}, parts=[], dpr=Math.min(2,root.devicePixelRatio||1); let tw=null, raf=0, on=true, last=performance.now();
  const glow={}; const dot = c => glow[c] || (glow[c]=(()=>{ const s=document.createElement('canvas'); s.width=s.height=64; const x=s.getContext('2d'), r=x.createRadialGradient(32,32,0,32,32,32);
    r.addColorStop(0,'#fff'); r.addColorStop(.25,c); x.fillStyle=c; const h=x.fillStyle; r.addColorStop(1, h[0]==='#' ? h+'00' : h.replace(/rgba?\(([^,]+),([^,]+),([^,)]+).*$/,'rgba($1,$2,$3,0)'));   /* fade to the same colour, see-through: fading to black drew grey rings, like dust on the sky */ x.fillStyle=r; x.fillRect(0,0,64,64); return s; })());
  const size=()=>{ cv.width=innerWidth*dpr; cv.height=innerHeight*dpr; sc.style.fontSize=(box.offsetWidth/100)+'px'; }; size(); addEventListener('resize', size);
  const move=e=>{ ptr.tx=(e.clientX/innerWidth-.5)*2; ptr.ty=(e.clientY/innerHeight-.5)*2; }; addEventListener('pointermove', move);
  const layers=[...sc.querySelectorAll('[data-d]')].map(el=>({el, d:+el.dataset.d}));
  const springs=[...sc.querySelectorAll('.kkspring')], birds=[]; let nextBird=performance.now()+2500;
  const calm=still();
  // floating golden motes in the air
  if(!calm && !w3) for(let i=0;i<(indoor?12:46);i++) parts.push({mote:1, x:Math.random()*innerWidth, y:Math.random()*innerHeight, vx:(Math.random()-.5)*(indoor?4:8), vy:indoor?-1.5-Math.random()*3:-4-Math.random()*10, s:indoor?1.2+Math.random()*1.8:2+Math.random()*5, life:1e9, ph:Math.random()*6, c:Math.random()<.7?'#ffe38a':'#ffffff'});
  function frame(t){ if(!on) return; if(document.body.classList.contains('kkhold')){ last=t; raf=requestAnimationFrame(frame); return; }   // the opening tour covers it (tour.js)
    const dt=Math.min(.05,(t-last)/1000); last=t;
    if(tw){ const k=Math.min(1,(t-tw.t0)/tw.ms), e=tw.e(k); for(const p of ['z','x','y']) cam[p]=tw.a[p]+(tw.b[p]-tw.a[p])*e; if(k>=1){ const d=tw.done; tw=null; if(d) d(); } }
    const k=1-Math.pow(.025,dt); ptr.x+=(ptr.tx-ptr.x)*k; ptr.y+=(ptr.ty-ptr.y)*k;
    const br = calm?0:Math.sin(t/4200)*.008, dx = calm?0:Math.sin(t/7300)*.4, dy = calm?0:Math.cos(t/9100)*.3;
    const wb = walking ? -Math.abs(Math.sin(t/300))*.9*walking : 0, ws = walking ? Math.sin(t/600)*.25*walking : 0;   // walking: a soft step bob and sway
    sc.style.transform=`translate3d(${cam.x+dx-ptr.x*1.1+ws}%,${cam.y+dy-ptr.y*.7+wb}%,0) scale(${cam.z*(1.04+br)})`;
    front.style.transform=front.classList.contains('inroom')?'none':`translate3d(${ptr.x*-10}px,${ptr.y*-6}px,0)`;   // SHIP 12-22: in a lesson the front holds still, so Right / Not yet never drift with the mouse
    // true depth: each layer slides with the finger and zooms with the camera by its own amount (near things fast, the sky slow)
    for(const L of layers){ const s=1+(cam.z-1)*L.d*.55+(calm?0:br*L.d*2); L.el.style.transform=`translate3d(${(-ptr.x*1.6+dx*.6)*L.d}%,${(-ptr.y*.9+dy*.5)*L.d+(cam.y*L.d*.12)}%,0) scale(${s})`; }
    const busy = parts.length || birds.length || (!calm && !w3 && (springs.length || !indoor));   // an empty layer is not cleared and redrawn every frame
    if(busy || dirty){ g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,innerWidth,innerHeight); } dirty = busy;
    if(!calm && !w3){ // birds: a small flock now and then, high in the sky, wings beating
      if(t>nextBird && !indoor){ nextBird=t+9000+Math.random()*9000; const dir=Math.random()<.5?1:-1, y0=innerHeight*(.06+Math.random()*.16), n=3+Math.floor(Math.random()*3);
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
    walk(on){ walking = calm ? 0 : (on ? 1 : 0); },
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
    <div class="kkscroll" aria-live="polite" title="Say it again"><p></p><span class="kkear" aria-hidden="true"></span></div></div>`);
  const el=front.querySelector('.kkguide'), a=el.querySelector('.kkgen.a'), b=el.querySelector('.kkgen.b'), m=el.querySelector('.kkgen.m'), p=el.querySelector('.kkscroll p'); let top=a, now=pose, mouth=null;
  el.querySelector('.kkscroll').addEventListener('click', e => { e.stopPropagation(); if(root.KKSay && KKSay.again()) talk(String(KKSay.last()).split(' ').length*150+600); });   // tap the scroll: he hears it again
  const hush = () => { clearTimeout(mouth); mouth=null; m.classList.remove('on'); };
  const talk = ms => { hush(); if(now!==1 || still()) return; const end=performance.now()+ms;   // open, shut, open... like real speech, then rest with a smile
    const flip = () => { if(!host || performance.now()>end) return hush(); m.classList.toggle('on'); mouth=setTimeout(flip, m.classList.contains('on') ? 110+Math.random()*90 : 70+Math.random()*80); }; flip(); };
  const say = (t, heb) => { talk(String(t).split(' ').length*150+600); p.innerHTML = esc(t).split(' ').map((w,i)=>`<span style="animation-delay:${i*70}ms">${w}</span>`).join(' ');
    p.parentNode.classList.remove('pop','stale'); void p.offsetWidth; p.parentNode.classList.add('pop'); p.parentNode.classList.remove('aloud');
    if(!(root.KKSay && KKSay.speak(t, heb))){ snd('word'); if(root.KKSay && KKSay.why==='heb') aloud(); } el.classList.remove('talk'); void el.offsetWidth; el.classList.add('talk'); };
  /* VOICE: a line that waits for its recording (it has Hebrew in it) still works for a boy who cannot read: the Hebrew he is looking at
     glows, and unless the grown-up's own panel already tells her what to say, the scroll asks the grown-up to read it to him */
  const aloud = () => after(60, () => { const big = front.querySelector('.qcard:not(.out) .qbig, .qcard:not(.out) .qtwins');
    if(big){ big.classList.remove('kksaid'); void big.offsetWidth; big.classList.add('kksaid'); }
    const ad = front.querySelector('.qadult:not([hidden])'); if(!(ad && ad.textContent.trim())) p.parentNode.classList.add('aloud'); });
  const pose2 = n => { now=n; hush(); const under = top===a?b:a; under.src=A(GEN[n]); under.classList.add('on'); top.classList.remove('on'); top=under; };
  a.classList.add('on'); after(250, () => el.classList.add('in')); after(700, () => { if(!document.body.classList.contains('kkhold')) say(line); else p.textContent = line; });   // under the opening tour: his words wait in the scroll, said when it ends (tour.js)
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
/* a place to go (a door, a garden game): with a mouse he points first (hoverSay), so one click goes. On a touch screen the first tap
   says its name and makes it glow; the same place tapped again goes there (WORLD-PLAN 8.2: a boy who cannot read hears where he is going
   before he is in; before, the same touch also walked, and the walk's line cut the name off). Keyboard and grown-ups' buttons: one tap. */
let armed = '';
/* SHIP 12-22: his ONE way today (the gold door before his lesson, the Garden after it) goes on the first touch: the General already
   said where it leads, and the gold is unmistakable. Every other place keeps "first tap says its name". */
const goldWay = b => { const d = b.dataset && b.dataset.door; if(!d) return false; return b.closest('.kkplayed') ? d==='garden' : d==='read'; };
const go = (b, key, fn) => tap(b, e => { if(e && e.pointerType==='touch' && armed!==key && !goldWay(b)){ armed = key;
    host.querySelectorAll('.kkarm').forEach(x => x.classList.remove('kkarm')); host.querySelectorAll(`[data-door="${key}"],[data-g="${key}"]`).forEach(x => x.classList.add('kkarm'));
    snd('hover'); hoverSay(b); return; }
  armed = ''; fn(e); });
const center = el => { const r=el.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; };

/* The gate. o: {name, fresh, onOpen(reader)}
   HoS 2026-12-16: "to read these 4 letters to make the thing open is like ... random ... Just put in your code is easier. There's reading once the thing starts."
   and "the boy should be walking forward ... like he's choosing to walk into the door that he does his learning in."
   So: his own name glows on the doors; he taps it; the doors swing open; the camera WALKS him through (step by step) into the courtyard. */
async function gate(o){
  const K = await world3(); if(K) return gate3(o, K);
  await arrival();
  const {sc, front} = await mount('gate', 'kk-gate-closed', 'The Royal Gate'); const R=run;
  R.cam.z=1.22; R.cam.y=6; R.fly({z:1,y:0}, 4200, ease.out);   // the camera settles down onto the gate, slowly
  sc.insertAdjacentHTML('beforeend', JEWELS.map(([x,y],i)=>`<i class="kkjewel" data-j="${i}" style="left:${x}%;top:${y}%;--j:${i}"><b></b></i>`).join(''));
  const G = guide(front, 0, o.auto ? `Welcome, ${o.name}! The gate opens for you.` : o.fresh ? `Welcome, ${o.name}! Tap the gold sign. The gate opens for you!` : `Welcome back, ${o.name}! Tap the gold sign to come in.`);
  front.insertAdjacentHTML('beforeend', `<button class="kkname" data-kk="open" aria-label="Open the gate, ${esc(o.name)}"><span>${esc(o.name)}</span><i class="glint"></i></button>`);
  const nm = front.querySelector('.kkname'); nm.onpointerenter = () => snd('hover');
  tap(nm, () => opened());
  if(o.auto) after(1600, () => opened());
  function opened(){ if(!host || host.dataset.opened) return; host.dataset.opened='1'; nm.classList.add('away');
    const [px,py] = center(nm); snd('open'); sc.classList.add('flare'); R.burst(px, py, 140, ['#ffd34d','#fff6c8','#ffffff','#ffe9a8','#9ad7ff'], 620, 1.8, 120);
    G.pose(3); G.say('Come in!'); sc.querySelectorAll('.kkjewel').forEach((j,i) => after(i*140, () => { j.classList.add('on'); const [jx,jy]=center(j); R.burst(jx, jy, 30, ['#ffd34d','#fff6c8','#9ad7ff'], 260, 1); snd('jewel', i); }));
    const bloom=document.createElement('i'); bloom.className='kkbloom'; host.appendChild(bloom);
    after(450, () => { bloom.classList.add('on'); after(600, () => { sc.classList.add('opening'); bloom.classList.remove('on'); bloom.classList.add('off');
      G.el.classList.add('away');
      // he walks in: step, step, step through the doorway (the camera bobs with each step)
      after(700, () => { R.walk(1); R.fly({z:1.9, y:9}, 4600, ease.inOut, () => { R.walk(0); const v=document.createElement('i'); v.className='kkveil white'; host.appendChild(v);
        after(500, () => o.onOpen(WHO[0])); }); }); }); });
  }
}

/* the gate in 3D: he walks up the road with the others, his name opens the gate, everyone walks in */
async function gate3(o, K){
  await arrival();
  const {front} = await mount3(K, 'road', 'The Royal Gate'); const W=W3;
  W.approach();
  const G = guide(front, 0, o.auto ? `Welcome, ${o.name}! The gate opens for you.` : o.fresh ? `Welcome, ${o.name}! Tap the gold sign. The gate opens for you!` : `Welcome back, ${o.name}! Tap the gold sign to come in.`, 'w3');
  front.insertAdjacentHTML('beforeend', `<button class="kkname w3" data-kk="open" aria-label="Open the gate, ${esc(o.name)}"><span>${esc(o.name)}</span><i class="glint"></i></button>`);
  const nm = front.querySelector('.kkname'); nm.onpointerenter = () => snd('hover');
  // his four jewels sit in the gold settings on the arch and follow them as he walks
  const jl = host.querySelector('.kkdoors3'); jl.innerHTML = JEWELS.map((j,i)=>`<i class="kkjewel w3" data-j="${i}" style="--j:${i}"><b></b></i>`).join('');
  const jw = [...jl.querySelectorAll('.kkjewel')];
  const placeJ = () => { if(!host || W3!==W || host.dataset.w3!=='1' || !jl.isConnected) return; jw.forEach((el,i) => { const q=W.jewelAt(JEWELS[i]); if(!q){ el.style.display='none'; return; }
      const o=el._q; if(!o) el.style.display='';   // written only when it moved (its own animation owns transform)
      if(!o || Math.abs(o.x-q.x)>.4 || Math.abs(o.y-q.y)>.4){ el.style.left=q.x.toFixed(1)+'px'; el.style.top=q.y.toFixed(1)+'px'; }
      const w=Math.max(14,q.d*.72); if(!o || Math.abs(o.w-w)>1){ el.style.width=w.toFixed(0)+'px'; el._q={...q, w}; } else el._q={...q, w:o.w}; }); requestAnimationFrame(placeJ); };
  placeJ();
  tap(nm, () => opened()); if(o.auto) after(2600, () => opened());
  function opened(){ if(!host || host.dataset.opened) return; host.dataset.opened='1'; nm.classList.add('away');
    const [px,py] = center(nm); snd('open'); run.burst(px, py, 140, ['#ffd34d','#fff6c8','#ffffff','#ffe9a8','#9ad7ff'], 620, 1.8, 120);
    G.pose(3); G.say('Come in!'); jw.forEach((j,i) => after(i*140, () => { j.classList.add('on'); const [jx,jy]=center(j); run.burst(jx, jy, 30, ['#ffd34d','#fff6c8','#9ad7ff'], 260, 1); snd('jewel', i); }));
    after(700, () => W.open());
    after(1300, () => { G.el.classList.add('away'); snd('enter'); W.through(() => { if(host && W3===W) o.onOpen(WHO[0]); }); });
  }
}
/* HOS-1218-7 (one path) and HOS-1218-8 (what each door does): each door's plaque shows a small picture of what is inside, its name
   under it; until today's lesson is done (o.shut) only the gold door opens: the others wear a lock, and a tap on one points him to the gold door */
const DOORPIC = {garden:'kk-warmup-garden', library:'ycw-k-library-1', treasury:'ycw-k-chest', map:'ycw-k-trophies-2'};
function doorDress(scope, o){
  scope.querySelectorAll('.kkdock .kkplaque, .kkdoor .kkhang').forEach(b => { const k=(b.closest('[data-door]')||b).dataset.door; if(DOORPIC[k] && !b.querySelector('.kkpic')) b.insertAdjacentHTML('afterbegin', `<img class="kkpic" alt="" src="${A(DOORPIC[k])}">`); });
  /* CLEAR-1 (HoS 2026-12-18: "random icons ... I don't know what to do next"): on the wide courtyard a door he cannot use yet is part of
     the painting, not a button: no plaque, no lock, no tap, no tab stop. It opens up, with its own moment, the day it is earned (doorsOpen). */
  if(!o.shut){ try{ if(localStorage.getItem('kk:shutday')===new Date().toDateString()){ localStorage.removeItem('kk:shutday'); scope.dataset.justOpened='1'; } }catch(e){} return; }
  try{ localStorage.setItem('kk:shutday', new Date().toDateString()); }catch(e){}
  scope.querySelectorAll('.kkdoor').forEach(b => { if(!DOORPIC[b.dataset.door]) return; b.classList.add('kkshut'); b.tabIndex=-1; b.setAttribute('aria-hidden','true'); });
  scope.querySelectorAll('.kkdock .kkplaque').forEach(b => { if(!DOORPIC[b.dataset.door]) return; b.classList.add('kkshut');
    (b.querySelector('.kkhang') || b).insertAdjacentHTML('beforeend', '<i class="kklock" aria-hidden="true">&#128274;</i>'); b.setAttribute('aria-label', (b.getAttribute('aria-label') || b.textContent.trim())+', after your lesson'); }); }
/* CLEAR-2 (with CLEAR-4): his lesson is done today: the Garden wears the gold (the General says "The Garden is open. Come play!");
   today's lesson door goes quiet and says "Next time" (a grown-up can still take him in) */
function playedDress(scope, o){ scope.classList.toggle('kkplayed', !!o.played); if(!o.played) return;
  scope.querySelectorAll('.kkdoor[data-door=read] .kkhang, .kkdock .kkplaque.main').forEach(b => { if(b.classList.contains('kkplaque')) b.classList.add('quiet'); if(!b.querySelector('.kknext')) b.insertAdjacentHTML('afterbegin', '<small class="kknext">Next time</small>'); }); }
function shutTap(d, o, G, scope){ if(!o.shut || !DOORPIC[d]) return false;
  snd('tap'); G.say('First your lesson! Then this door opens.'); G.pose && G.pose(3);
  scope.querySelectorAll('.kkdoor[data-door=read], .kkdock [data-door=read]').forEach(g => { g.classList.remove('kkcall'); void g.offsetWidth; g.classList.add('kkcall'); });
  return true; }
/* CLEAR-1: the side doors open up, one by one, the first time he sees the courtyard after today's lesson (or after a grown-up opened them):
   each plaque drops onto its door with a burst of light and a chime, then, after his lesson, the Garden (the gold thing then) calls him */
function doorsOpen(scope, G, burst, still3, rose){ if(!scope.dataset.justOpened) return; delete scope.dataset.justOpened; if(rose) return;   // a new rank has its own ceremony
  const ks = ['garden','library','treasury','map'], base = still3 ? 1800 : 1200;   // FLOW 12-22: the Garden (his next place) lights up while he is still looking, not 5 s later
  ks.forEach((k, i) => after(base + i*300, () => { const d = scope.querySelector(`.kkdoor[data-door=${k}]`); if(!d) return;
    d.classList.add('kkopening'); const r = d.getBoundingClientRect(); if(r.width && r.right > 0 && r.left < innerWidth){ const [x,y] = center(d); burst(x, y, 70, ['#ffd34d','#fff6c8','#ffffff','#9ad7ff'], 420, 1.4, 90); }
    snd('jewel', i); after(1600, () => d.classList.remove('kkopening')); }));
  after(base + ks.length*300 + 200, () => { if(!scope.classList.contains('kkplayed')) return;   // after his lesson the Garden is the gold thing (CLEAR-2's line says so); a grown-up's opening keeps the gold on the lesson
    G.pose && G.pose(3); scope.querySelectorAll('.kkdoor[data-door=garden], .kkdock [data-door=garden]').forEach(g => { g.classList.remove('kkcall'); void g.offsetWidth; g.classList.add('kkcall'); }); }); }
/* the courtyard in 3D: the five doors are real buttons laid over the painted doors; he walks to the one he taps */
async function court3(o, K){
  const {front, reuse} = await mount3(K, 'court', 'The courtyard'); const W=W3;
  host.setAttribute('aria-label','The courtyard'); delete host.dataset.going;
  // back from a door he went through a short while ago: he walks out of it into the courtyard, and it closes behind him (WORLD-PLAN 1.5)
  const back = !reuse && wentIn && Date.now()-wentIn.at < 3*3600e3 ? wentIn.k : null; wentIn = null;
  if(reuse) front.innerHTML=''; else if(back && W.fromDoor) W.fromDoor(back); else W.court();   // he can tap a door while he is still walking out
  const NAME = {read:o.read, garden:'Garden', library:'Library', treasury:'Treasury', map:'My palace'};   // it opens his palace of rooms by rank, not a map (REVIEW R2)
  const layer = host.querySelector('.kkdoors3');
  layer.innerHTML = Object.keys(DOORS).map((k,i)=>`<button class="kkdoor ${k==='read'?'kkgold':''}" data-door="${k}" style="--i:${i}" aria-label="${esc(NAME[k])}"><span class="kkhang">${k==='read'&&o.heb?`<bdi class="kkheb" dir="rtl">${esc(o.heb)}</bdi>`:''}<b>${esc(NAME[k])}</b></span></button>`).join('');
  const btns = [...layer.querySelectorAll('.kkdoor')];
  // HOS-1218-4 ("labels covering some of the pictures"): the gold plate hangs below the fountain, never on it; people fade out behind any plate
  // or the General's words (W.clear). The boxes are read first, from the layout already drawn, then the doors are moved.
  const keep = () => [...btns.map(b => b.querySelector('.kkhang')), ...front.querySelectorAll('.kkdock .kkplaque, .kkring .kkri.front .kkrname'), front.querySelector('.kkguide .kkscroll')].filter(Boolean);   // on a phone the plates are the dock
  let dropW = -1;
  // the buttons follow the painted doors: moved by transform (no new layout), resized only when the size really changes (FEEDBACK HOS-1218-1)
  let placed = false;   // placed once, they rest while the opening tour covers the courtyard
  const place = () => { if(!host || W3!==W) return; if(placed && document.body.classList.contains('kkhold')) return requestAnimationFrame(place); placed = true;
    if(W.clear){ W.clear.length=0; for(const e of keep()){ const q=e.getBoundingClientRect(); if(q.width>0) W.clear.push({left:q.left-6, top:q.top-6, right:q.right+6, bottom:q.bottom+6}); } }
    const fr=W.fountainRect && W.fountainRect();
    for(const b of btns){ const r=W.doorRect(b.dataset.door); if(!r){ if(b.style.display!=='none') b.style.display='none'; b._r=null; continue; }
      const o=b._r; if(!o){ b.style.display=''; b.style.left='0px'; b.style.top='0px'; }
      if(!o || Math.abs(o.left-r.left)>.4 || Math.abs(o.top-r.top)>.4) b.style.transform=`translate3d(${r.left.toFixed(1)}px,${r.top.toFixed(1)}px,0)`;
      if(!o || Math.abs(o.width-r.width)>1 || Math.abs(o.height-r.height)>1){ b.style.width=r.width.toFixed(0)+'px'; b.style.height=r.height.toFixed(0)+'px'; b.style.fontSize=Math.max(9,Math.min(18,r.width/7)).toFixed(0)+'px'; b._r={...r}; }
      else b._r={...r, width:o.width, height:o.height};
      if(b.classList.contains('kkgold')){ const d=Math.round(fr ? Math.max(0, fr.bottom-(r.top+r.height)) : 0); if(d!==dropW){ dropW=d; b.style.setProperty('--drop', d+'px'); } } }
    hangDock(fr); requestAnimationFrame(place); };
  // CLEAR-2: on a narrow screen the gold sign hangs right under the fountain, before the gold door (the words point there), never at the far bottom
  const narrow = matchMedia('(max-aspect-ratio:1599/1000)'); let dockY = -1, dockH = 0, dockRO = null;
  // GATE 12-23: with the grown-ups' strip on, the sign stops above the grown-ups' key (its one spot, bar.js), not just above the strip:
  // after his lesson the places and the "Next time" sign are taller, and the key sat on the sign
  const KEYUP = () => { const k = document.querySelector('.kkbarkey:not([hidden])'), r = k && k.getBoundingClientRect(); return r && r.height ? Math.max(90, Math.round(innerHeight - r.top + 6)) : 90; };
  const hangDock = fr => { const d = front.querySelector('.kkdock.kknear'); if(!d || !fr || !narrow.matches){ if(d && dockY>=0){ d.style.transform=''; d.style.top=''; dockY=-1; } return; }
    if(!dockRO){ dockRO = new ResizeObserver(() => { dockH = d.offsetHeight; dockY = -1; }); dockRO.observe(d); dockH = d.offsetHeight; d.style.top = '0px'; d.style.bottom = 'auto'; }
    const y = Math.round(Math.max(60, Math.min(fr.bottom + 4, innerHeight - dockH - (document.body.classList.contains('kkbarred') ? KEYUP() : 34)))); if(Math.abs(y-dockY) < 1) return; dockY = y; d.style.transform = `translate3d(-50%,${y}px,0)`; };
  place();
  front.insertAdjacentHTML('beforeend', `<div class="kktop">${o.rank}<span class="grow"></span><button class="kkglass" data-door="grownups">For grown-ups</button></div>
    <nav class="kkdock" aria-label="Doors">${['read','garden','library','treasury','map'].map((k,i)=>`<button class="kkplaque ${k==='read'?'first main':''}" style="--i:${i}" data-door="${k}">${k==='read'&&o.heb?`<bdi class="kkheb" dir="rtl">${esc(o.heb)}</bdi>`:''}<span>${esc(NAME[k])}</span></button>`).join('')}</nav>`);
  doorDress(host, o); playedDress(host, o); ringDock(front, o);   // HOS-1218-14: the places float on a ring (the ROOMS-STAGE icon plates, iconDock, are folded into it)
  if(o.land && K.Rm && K.Rm.prewarm) after(2500, () => { if(W3===W) K.Rm.prewarm(o.land, 'art/'); });   // today's room is ready before he taps the gold door (WEEK, the Chromebook test)
  if(o.land && W.doorArt) fetch('rooms.json').then(r => r.ok ? r.json() : {}).then(J => { if(J && J[o.land] && J[o.land].door && W3===W) W.doorArt('read', o.land); }).catch(() => {});   // today's door wears its land's leaves (KRIAH-ROOMS-2), when they are in
  const G = guide(front, o.rose ? 3 : 1, o.line, 'court w3');
  const Y = buddy(front, o.rose ? 'crown' : 'wave', 'court w3');
  doorsOpen(host, G, (...a) => run.burst(...a), !!back, o.rose);
  if(o.rose){ G.pose(4); after(back ? 3000 : 1600, () => { if(W3===W && W.ceremony){ const L=host.querySelector('.kkdoors3'); if(L){ const end = () => L.classList.remove('cheer'); L.classList.add('cheer'); after(10500, end); host.addEventListener('pointerdown', end, {once:true, capture:true}); }   // HOS-1218-4: the plates step aside while the people stand round him
      let v=0; try{ const last=+localStorage.getItem('kk:cere')||0; v=1-(last?1:0); localStorage.setItem('kk:cere', v); }catch(e){} W.ceremony(v); }
      after(1400, () => G.pose(3)); snd('open'); for(let k=0;k<6;k++) after(k*380, () => { run.burst(innerWidth*(.15+.7*Math.random()), innerHeight*(.15+.35*Math.random()), 70, ['#ffd34d','#fff6c8','#ffffff','#9ad7ff'], 440, 1.5, 90); });
      Y.hop(); after(1000, () => Y.set('crown')); }); }
  else if(o.won){   // out of the door with a lesson done: the people near him turn to him, the General cheers, a little gold in the air (WORLD-PLAN 1.5)
    after(back ? 1900 : 500, () => { if(W3!==W || !host) return; if(W.welcome) W.welcome(); G.pose(3); Y.hop(); snd('jewel');
      for(let k=0;k<3;k++) after(k*300, () => run.burst(innerWidth*(.3+.4*Math.random()), innerHeight*(.2+.25*Math.random()), 40, ['#ffd34d','#fff6c8','#ffffff'], 380, 1.3, 90));
      after(2600, () => { if(W3===W) G.pose(1); }); }); }
  armed = ''; host.querySelectorAll('[data-door]').forEach(b => { b.onpointerenter = () => { snd('hover'); hoverSay(b); }; (/^(boys|grownups|tour)$/.test(b.dataset.door) ? (f => tap(b, f)) : (f => go(b, b.dataset.door, f)))(() => { const d=b.dataset.door; if(host.dataset.going) return;
    if(d==='tour'){ snd('tap'); return o.onGo(d); }   /* the opening tour plays over the courtyard (tour.js) */
    if(d==='boys'||d==='grownups'){ snd('tap'); close(); return o.onGo(d); }
    if(shutTap(d, o, G, host)) return;
    host.dataset.going='1'; snd(d==='read'?'enter':'choose'); const door=layer.querySelector(`.kkdoor[data-door="${d}"]`);
    if(door){ const [x,y]=center(door); run.burst(x,y,60,['#ffd34d','#fff6c8','#fff'],380,1.2); door.classList.add('chosen'); }
    G.el.classList.add('away'); Y.away();
    layer.classList.add('going'); wentIn = {k:d, at:Date.now()};
    // the door swings open as he comes; he glides through into its warm light; the outside sound fades behind him (WORLD-PLAN 1.2)
    W.toDoor(d, () => { snd('ambience', false); const v=document.createElement('i'); v.className='kkveil warm'; host.appendChild(v); after(280, () => { close(); o.onGo(d); }); }); }); });
}

/* The courtyard. o: {rank (html), read: words on the golden door, line, onGo(where)} where = read|garden|library|treasury|map|grownups|boys */
async function courtyard(o){
  const K = await world3(); if(K) return court3(o, K);
  const {sc, front} = await mount('court', 'kk-courtyard', 'The courtyard', 'white'); const R=run;
  R.cam.z=1.45; R.cam.y=-9; R.walk(1); R.fly({z:1,y:0}, 4200, ease.out, () => R.walk(0)); snd('enter');   // he is still walking in from the gate
  const NAME = {read:[o.read,''], garden:['Garden',''], library:['Library',''], treasury:['Treasury',''], map:['My palace','']};   // HoS: fewer labels
  sc.insertAdjacentHTML('beforeend', `<i class="kkdoorlight" aria-hidden="true"></i>` + Object.entries(DOORS).map(([k,[l,t,w,h]],i)=>
    `<button class="kkdoor ${k==='read'?'kkgold':''}" data-door="${k}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;--i:${i}" aria-label="${esc(NAME[k][0])}">
      <span class="kkhang">${k==='read'&&o.heb?`<bdi class="kkheb" dir="rtl">${esc(o.heb)}</bdi>`:''}<b>${esc(NAME[k][0])}</b>${NAME[k][1]?`<small>${esc(NAME[k][1])}</small>`:''}</span></button>`).join(''));
  front.insertAdjacentHTML('beforeend', `<div class="kktop">${o.rank}<span class="grow"></span><button class="kkglass" data-door="grownups">For grown-ups</button></div>
    <nav class="kkdock" aria-label="Doors">${['read','garden','library','treasury','map'].map((k,i)=>`<button class="kkplaque ${k==='read'?'first main':''}" style="--i:${i}" data-door="${k}">${k==='read'&&o.heb?`<bdi class="kkheb" dir="rtl">${esc(o.heb)}</bdi>`:''}<span>${esc(NAME[k][0])}</span></button>`).join('')}</nav>`);
  doorDress(host, o); playedDress(host, o); ringDock(front, o);   // HOS-1218-14: the places float on a ring (the ROOMS-STAGE icon plates, iconDock, are folded into it)
  const G = guide(front, o.rose ? 3 : 1, o.line, 'court');
  const Y = buddy(front, o.rose ? 'crown' : 'wave', 'court');
  doorsOpen(host, G, (...a) => R.burst(...a), false, o.rose);
  if(o.rose){   // a new rank: the whole courtyard celebrates (HoS: the castle ceremony on a new rank)
    after(1600, () => { snd('open'); for(let k=0;k<6;k++) after(k*380, () => { R.burst(innerWidth*(.15+.7*Math.random()), innerHeight*(.15+.35*Math.random()), 70, ['#ffd34d','#fff6c8','#ffffff','#9ad7ff'], 440, 1.5, 90); });
      Y.hop(); after(1000, () => Y.set('crown')); }); }
  else if(o.won) after(600, () => { if(!host || run!==R) return; G.pose(3); Y.hop(); snd('jewel');   // a lesson done: the General cheers, as in 3D (WORLD-PLAN 1.5)
    for(let k=0;k<3;k++) after(k*300, () => R.burst(innerWidth*(.3+.4*Math.random()), innerHeight*(.2+.25*Math.random()), 40, ['#ffd34d','#fff6c8','#ffffff'], 380, 1.3, 90));
    after(2600, () => { if(run===R) G.pose(1); }); });
  armed = ''; host.querySelectorAll('[data-door]').forEach(b => { b.onpointerenter = () => { snd('hover'); hoverSay(b); }; (/^(boys|grownups|tour)$/.test(b.dataset.door) ? (f => tap(b, f)) : (f => go(b, b.dataset.door, f)))(() => { const d=b.dataset.door; if(host.dataset.going) return;
    if(d==='tour'){ snd('tap'); return o.onGo(d); }   /* the opening tour plays over the courtyard (tour.js) */
    if(d==='boys'||d==='grownups'){ snd('tap'); close(); return o.onGo(d); }
    if(shutTap(d, o, G, host)) return;
    host.dataset.going='1'; snd(d==='read'?'enter':'choose'); const door=sc.querySelector(`.kkdoor[data-door="${d}"]`), [l,t,w,h]=DOORS[d];
    if(door){ const [x,y]=center(door); R.burst(x,y,60,['#ffd34d','#fff6c8','#fff'],380,1.2); door.classList.add('chosen'); }
    // he walks up to that door, then through the light
    R.walk(1); R.fly({z:2.4, x:(50-(l+w/2))*1.4, y:(50-(t+h/2))*1.4}, still()?10:2000, ease.inOut);
    after(1500, () => { const v=document.createElement('i'); v.className='kkveil white'; host.appendChild(v); after(420, () => { close(); o.onGo(d); }); }); }); });
}

/* The Warm-up Garden: games he plays alone. They never count as his reading. */
async function garden(o){
  const LK = o.locked || {};   // games his lessons have not opened yet (app.js gardenLocked)
  // the Warm-up Garden is a place he walks into, like the rest of the kingdom (3D, the garden painting all round); the picture scene when 3D is off
  const K = await world3(), L3 = K && K.M.createLand ? await land3({pic:'kk-warmup-garden', label:'The Warm-up Garden', pose:2, line:'Warm up your eyes and ears! These games are just for you.'}, K) : null;
  let front;
  if(L3){ front=L3.front; L3.G.el.classList.remove('land'); L3.G.el.classList.add('court','w3'); }   // the General stands as in the courtyard: clear of the games
  else { ({front} = await mount('garden', 'kk-warmup-garden', 'The Warm-up Garden', 'white')); const R=run;
    R.cam.z=1.25; R.cam.x=-5; R.fly({z:1,x:0}, 2600, ease.out); snd('enter');
    guide(front, 2, 'Warm up your eyes and ears! These games are just for you.'); }
  buddy(front, 'jump', 'garden');
  // HOS-1218-14: the games float on a ring of picture icons (like 2.0's Royal Road rooms), the front one's name under it; the way back stays a quiet plaque
  const GAMES = [['catch','Catch the letter','ycw-ic-games'],['build','Build the word','ycw-ic-blocks'],['pegs','Which picture?','ycw-ic-detective'],['trace','Trace it','ycb-ic-worksheet'],['train','The letter train','kkriyah-toytrain'],['mistake','Find the mistake','kkriyah-yaakov-think'],['memory','Memory match','ycw-ic-detective'],['ends','End partners','kkriyah-shoe'],['listen','Listening game','ycw-ic-music'],['race','One-minute race','ycw-ic-trophy']];
  const firstOpen = Math.max(0, GAMES.findIndex(([g]) => !LK[g]));
  front.insertAdjacentHTML('beforeend', `<nav class="kkring kkgames" aria-label="Games">${GAMES.map(([g,t,ic])=>
    `<button class="kkri ${LK[g]?'kklocked':''}" data-g="${g}"><img class="kkrimg" alt="" src="${A(ic)}"><b class="kkrname"><span>${t}</span>${LK[g]?'<small><i aria-hidden="true">&#128274;</i> Not yet</small>':''}</b></button>`).join('')}</nav>
    <button class="kkplaque quiet kkringback" data-g="court"><span>Back to the courtyard</span></button><button class="kkglass" data-kkbar="grownups">For grown-ups</button>`);
  { const gk = front.querySelector('[data-kkbar]'); tap(gk, () => { if(host.dataset.going) return; snd('tap'); close(); o.onGo('grownups'); }); }   // FLOW 12-22: the grown-up's one key is here too (bar.js)
  if(root.KriahRing) KriahRing.make(front.querySelector('.kkgames'), {start: firstOpen});
  armed = ''; front.querySelectorAll('[data-g]').forEach(b => { b.onpointerenter = () => { snd('hover'); hoverSay(b); };
    // a game his lessons have not opened: it stays here, shakes, and the General says "Not yet!" (VOICE-LINES not-yet)
    if(LK[b.dataset.g]) return tap(b, () => { armed = ''; snd('tap'); b.classList.remove('kkshake'); void b.offsetWidth; b.classList.add('kkshake'); if(root.KKSay) KKSay.speak('Not yet! Your lessons open it.'); });
    go(b, b.dataset.g, () => { if(host.dataset.going) return; host.dataset.going='1'; snd('choose');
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
  front.querySelectorAll('[data-kk]').forEach(b => { b.onpointerenter = () => { snd('hover'); hoverSay(b); }; tap(b, () => { snd('tap'); close(); (b.dataset.kk==='join'?o.join:o.signin)(); }); });
}
/* pointing at a place says its name (WORLD-PLAN section 8); today's door says what it is, not the lesson's letter names */
const hoverSay = b => { if(!root.KKSay) return; const d = b.dataset || {}; const t = d.door==='read' ? "Today's lesson!" : d.door==='grownups' || d.kk==='grownups' ? 'For grown-ups' : d.kk==='add' ? 'Add a reader' : (b.querySelector('.kkhang b') || b.querySelector('span') || b).textContent; KKSay.label(String(t).replace(/[^\p{L}\p{N}\s'!?,.-]/gu, '').replace(/\s+/g, ' ').trim()); };   // only the words: never a lock or other badge read aloud ("Library🔒")
/* a non-reader finds himself by his own shield (WORLD-PLAN section 8): the shield he chose, on his button */
const shieldOf = k => { const H=root.KriahHeart, x = H && k && H.SHIELDS.find(s => s[0]===k); return x ? H.shieldArt(x, 'onplaque', 64).replace('style="', `style="background-image:url('${A('kk-shields')}');`) : ''; };
async function readers(o){
  await arrival();
  const {front} = await mount('gate', 'kk-gate-closed', 'Who is reading today?'); const R=run;
  R.cam.z=1.18; R.cam.y=5; R.fly({z:1,y:0}, 3000, ease.out);
  guide(front, 4, 'Who is reading today?');
  buddy(front, 'proud');
  front.insertAdjacentHTML('beforeend', `<div class="kktop"><span class="grow"></span><button class="kkglass" data-kk="grownups">For grown-ups</button></div>
    <nav class="kkdock always kkfirst" aria-label="Readers">${o.boys.map((b,i)=>`<button class="kkplaque ${i?'':'first main'}" style="--i:${i}" data-boy="${esc(b.id)}">${shieldOf(b.shield)}<span>${esc(b.name)}</span>${b.rank||b.land?`<small>${esc([b.rank, b.land].filter(Boolean).join(' · '))}</small>`:''}</button>`).join('')}
    <button class="kkplaque quiet small" style="--i:${o.boys.length}" data-kk="add"><span>Add a reader</span></button></nav>`);
  host.querySelectorAll('[data-boy],[data-kk="add"],[data-kk="grownups"]').forEach(b => { b.onpointerenter = () => { snd('hover'); hoverSay(b); }; tap(b, () => { if(host.dataset.going) return;
    if(!b.dataset.boy){ snd('tap'); close(); return (b.dataset.kk==='add'?o.add:o.grownups)(); }
    host.dataset.going='1'; snd('choose'); const [x,y]=center(b); R.burst(x,y,30,['#ffd34d','#fff'],260,.9); b.classList.add('chosen'); o.pick(b.dataset.boy); }); });
}

/* a land of the course (quest.js): the castle of this unit is the room, the camera drifts in slowly, the General stands beside him.
   o: {pic, label, line, pose}. Gives the parts quest.js builds on. */
/* a lesson's land in 3D (world.js createLand): he walks a step toward the castle as the lesson goes on (step(k)) */
const INDOOR = /kk-(secrets|siddur)/;
async function land3(o, K){
  if(host){ const v=document.createElement('div'); v.className='kkveil '+(o.from||(wentIn?'warm':'white')); host.appendChild(v); }
  else { host=document.createElement('div'); host.className='kkstage'; host.innerHTML=`<div class="kkveil ${o.from||'white'}" style="animation:none;opacity:1"></div>`; document.body.appendChild(host); document.body.classList.add('inkk'); }   // the door's light stays on while the room loads (no bare page between: ROOMS-STAGE)
  if(W3){ W3.stop(); W3=null; } if(run) run.stop(); Object.keys(host.dataset).forEach(k => delete host.dataset[k]);
  const pre=document.createElement('canvas'); pre.className='kk3d';
  const dbg=/[?&]debug\b/.test(location.search), L = (o.room && K.Rm && (() => { try{ return K.Rm.createRoom(K.T, pre, Object.assign({art:'art/', debug:dbg}, o.room)); } catch(e){ console.warn('room off:', e && e.message); return null; } })())   // a lesson: indoors, in this land's room (room.js); the walk if it cannot be built
    || K.M.createLand(K.T, pre, {pic:o.pic, indoor:INDOOR.test(o.pic), art:'art/', onStep:()=>snd('step'), debug:dbg});
  await Promise.all([L.ready, load(GEN.map(A).concat([A(TALK)]))]); if(!host){ L.stop(); return null; }
  host.setAttribute('role','dialog'); host.setAttribute('aria-label', o.label);
  host.innerHTML = `<div class="kkbox w3"><div class="kkscene"></div></div><canvas class="kkfx" aria-hidden="true"></canvas><div class="kkfront"></div><div class="kkveil start ${o.from||(wentIn?'warm':'white')}"></div>
    <button class="kksnd" data-kk="sound" aria-label="Sound">${root.KriahGame&&root.KriahGame.Sound.muted?'&#128263;':'&#128266;'}</button>`;
  host.prepend(L.canvas||pre); host.dataset.land3='1'; W3=L;
  const hum = L.stand ? 'room' : 'ambience';   // indoors: the room's own quiet, not the birds outside (WORLD-PLAN 1.2)
  host.querySelector('.kksnd').onclick = e => { const m=root.KriahGame.Sound.toggle(); e.currentTarget.innerHTML=m?'&#128263;':'&#128266;'; snd(hum, !m); };
  run = live(host, {indoor:!!L.stand}); const R=run; snd(hum, true); if(!L.stand) snd('enter');
  requestAnimationFrame(() => requestAnimationFrame(() => { const v = host && host.querySelector('.kkveil.start'); if(v) v.classList.add('gone'); }));
  after(1400, () => host.querySelectorAll('.kkveil').forEach(v=>v.remove()));
  const front=host.querySelector('.kkfront'), sc=host.querySelector('.kkscene');
  const G = guide(front, o.pose==null?1:o.pose, o.line, 'land');
  return {front, sc, R, G, host, tap, center, still, after, step:k=>{ if(W3===L) L.step(k); }, room: L.stand ? L : null};
}
async function land(o){
  /* GATE 12-23 (HOS-1222-7): a lesson room with its paintings opens the painted room straight away (its pictures load in the
     courtyard), not the 3D stand-in it used to build, upload and then hide behind them (a freeze as the door opened) */
  if(o.room){ const Rm = await import('./room.js').catch(() => null), P = Rm && Rm.paintedRoom ? Rm.paintedRoom(Object.assign({art:'art/', debug:/[?&]debug\b/.test(location.search)}, o.room)) : null;
    if(P && await Promise.race([P.ready, new Promise(r => setTimeout(() => r(false), 1500))])){ const r = await land3(o, {Rm:{createRoom:() => P}, M:{}}); if(r) return r; } else if(P) P.stop(); }
  const K = await world3(); if(K && K.M.createLand){ const r = await land3(o, K); if(r) return r; }
  if(o.room){ const Rm = await import('./room.js').catch(() => null), P = Rm && Rm.paintedRoom ? Rm.paintedRoom(Object.assign({art:'art/', debug:/[?&]debug\b/.test(location.search)}, o.room)) : null;   // no 3D: the painted room, when its pictures are in (ROOMS-STAGE)
    if(P && await P.ready){ const r = await land3(o, {Rm:{createRoom:() => P}, M:{}}); if(r) return r; } }
  const {sc, front} = await mount('land', o.pic, o.label, o.from||(wentIn?'warm':'white')); const R=run;
  R.cam.z=1.3; R.cam.y=-5; R.fly({z:1.04,y:0}, 5200, ease.out); snd('enter');
  const G = guide(front, o.pose==null?1:o.pose, o.line, 'land');
  return {front, sc, R, G, host, tap, center, still, after};
}
/* the courtyard's places as floating objects (WORLD-PLAN 5, seat ROOMS-STAGE): when the icon pictures are in (order KRIAH-ROOMS-2;
   rooms.json "icons": true, set when they are brought in), the dock's places become a lamp, a scroll, a chest and a crown on carved
   plates; today's door stays the one gold plaque. Until then the painted plaques, as now. */
/* HOS-1218-14: on a phone the courtyard's four places float on the ring (ring.js) above today's gold plaque: an icon each, the front one's
   name under it; a shut door (HOS-1218-7) keeps its lock in the line under its name, never on the picture. Wide screens walk to the doors. */
const PLACEIC = {garden:'ycw-ic-skills', library:'ycw-ic-library', treasury:'ycw-ic-bank', map:'ycw-ic-arena'};
function ringDock(front, o){ const d = front.querySelector('.kkdock'); if(!d) return; o = o || {};
  /* CLEAR-2 (phone): before today's lesson the dock is the gold sign alone (a shut place is no button, no sticker: its door is part of the
     painting); his lesson's end is named on the sign. The places rise on the ring the day they are open, with a little gold. */
  if(o.shut){ d.classList.add('kknear', 'kkalone');   // the shut plaques stay in the page, hidden (site.css), so a wide screen's doors keep their names
    const m = d.querySelector('.main'); if(m && !m.querySelector('.kkthen')) m.insertAdjacentHTML('beforeend', '<small class="kkthen">Then the Garden opens</small>'); return; }
  if(!root.KriahRing) return;
  const nav = document.createElement('nav'); nav.className = 'kkring kkplaces'; nav.setAttribute('aria-label', 'Places');
  d.querySelectorAll('.kkplaque:not(.main)').forEach(b => { const k = b.dataset.door; if(!PLACEIC[k]) return; const t = (b.querySelector('span')||b).textContent.trim(), shut = b.classList.contains('kkshut');
    b.className = 'kkri' + (shut ? ' kkshut' : ''); b.removeAttribute('style');
    b.innerHTML = `<img class="kkrimg" alt="" src="${A(PLACEIC[k])}"><b class="kkrname"><span>${esc(t)}</span>${shut ? '<small><i aria-hidden="true">&#128274;</i> After your lesson</small>' : ''}</b>`; nav.appendChild(b); });
  if(!nav.children.length) return; d.classList.add('kkringdock', 'kknear'); if(o.won) nav.classList.add('kkrise'); d.appendChild(nav); KriahRing.make(nav, {start: 0}); }
function iconDock(front){ const d = front.querySelector('.kkdock'); if(!d) return;
  fetch('rooms.json').then(r => r.ok ? r.json() : {}).then(J => { if(!J || !J.icons || !d.isConnected) return; const I = {garden:'lamp', library:'scroll', treasury:'chest', map:'crown'};
    d.classList.add('kkicons'); d.querySelectorAll('.kkplaque:not(.main)').forEach((b, i) => { const k = I[b.dataset.door]; if(k){ b.classList.add('kkobjb'); b.style.setProperty('--b', (i*.45)+'s'); { const q=b.querySelector('.kkpic'); if(q) q.remove(); } b.insertAdjacentHTML('afterbegin', `<img class="kkobj" alt="" src="${A('kk-icon-'+k)}">`); } }); }).catch(() => {}); }
root.KriahGate = {gate, courtyard, garden, welcome, readers, land, close, WHO, art:A, still};
})(window);
