/* Tashbar Learning 2.0: THE ROYAL ROAD, the 3D entrance and home (three.js 0.160, our own copy in ../lib/).
   HoS 2026-12-10: "this is going to be the 2.0 sign in for the 2.0 app". Built first as a 1.0 preview (src/ShWorld.html); this is 2.0's own copy.
   Art from the shared library (art/), named here so v2/build.js copies it:
   /pics/world-r3-gate-1.webp /pics/world-r3-gate-2.webp /pics/world-r3-gate-3.webp /pics/world-r3-gate-4.webp /pics/world-r3-gate-5.webp /pics/world-r3-gate-6.webp /pics/world-r3-gate-s.webp /pics/world-signin-bg-1.webp /pics/world-signin-bg-2.webp /pics/world-r2-skyline-1.webp /pics/world-r2-skyline-2.webp /pics/world-r2-skyline-3.webp /pics/world-r2-skyline-4.webp /pics/world-r2-column.webp /pics/world-r2-fountain.webp
   /pics/world-r-door-l.webp /pics/world-r-door-r.webp /pics/world-r-room-today.webp /pics/world-r-room-arena.webp /pics/world-r-room-library.webp /pics/world-r-room-money.webp /pics/world-r-room-me.webp
   /pics/world-lawn.webp /pics/world-r-lawn-royal.webp /pics/world-r-doves.webp /pics/world-r-avenue.webp /pics/world-r-plaza-1.webp /pics/world-r-plaza-2.webp
   /pics/world-r-cypress.webp /pics/world-r-topiary-cone.webp
   /pics/world-r-flowerbed-1.webp /pics/world-r-flowerbed-2.webp /pics/world-r-flowerbed-3.webp /pics/world-r-hedge-1.webp /pics/world-r-hedge-2.webp /pics/world-r-hedge-3.webp /pics/world-r-balustrade-1.webp /pics/world-r-balustrade-2.webp
   /pics/world-r-ari-walk-1.webp /pics/world-r-ari-walk-2.webp /pics/world-r-ari-stand.webp /pics/world-r-adult-walk-1.webp /pics/world-r-adult-walk-2.webp /pics/world-r-adult-stand.webp /pics/world-r-parents-walk-1.webp /pics/world-r-parents-walk-2.webp /pics/world-r-parents-walk-3.webp /pics/world-r-parents-walk-4.webp /pics/world-r-parents-stand-1.webp /pics/world-r-parents-stand-2.webp /pics/world-r-ari-door.webp /pics/dash-run-ari-1.webp /pics/dash-run-ari-2.webp
   /pics/world-r2-hq-1.webp /pics/world-r2-hq-2.webp /pics/world-r2-clubhouse-1.webp /pics/world-r2-clubhouse-2.webp
/* THE ROYAL ROAD (HoS 2026-12-10: "take the Midbar Dash type 3D feel ... as if someone's running through the different parts of the program. Run through
   this door to do this, run through that door to do that"). A painted boy (Ari, the Midbar Zoomers sheets) runs up a marble avenue to the Academy's
   great gate: five painted doors, today's lesson in the middle (gold), the four halls on the sides. He picks a door, the boy sprints, the doors swing
   open on the hall's painted room and the camera runs through after him. All pictures from the art library (art/pics). */
import {core} from './core.js';
import {garden,gardenLight} from './garden.js';
import {gate} from './gate.js';
import {cover,coverLayout,coins} from './signin.js';
import {wings} from './wings.js';
import {walkers} from './walkers.js';
import {createLife} from './life.js';   /* Lane 2: the living palace */
export function createRoad(THREE,canvas,hooks,opts){ opts=opts||{};
 /* the parts, built in this order (the order things are added to the scene stays exactly as it was in one file) */
 const $r={THREE,canvas,hooks,opts,s:{}};
 core($r); garden($r); gate($r); cover($r); wings($r); coverLayout($r); gardenLight($r); walkers($r); coins($r);
 $r.life=createLife($r.THREE,{loadImg:$r.loadImg,scene:$r.scene,gate:$r.gateG,GS:$r.GS,GH:$r.GH,reduce:$r.reduce,lite:$r.lite,boy:$r.boy,firstDoves:/[?&]doves=1/.test(location.search),fountains:[-1,1].map(k=>({x:k*25,y:0,z:$r.WZ+8.5,h:4.8}))});   /* Lane 2: banners, doves, fountains, cloud shadows, Ari's breath */
 const $s=$r.s, {reduce,lite,R3,scene,cam,dirty,flushLater,GZ,WX,WZ,faces,PROPS,lamps,glints,archTop,doors,HNAME,door,codeLights,setPlate,ENTD,layoutDoors,layoutSun,FAR,doorSet,WING,BW,layoutCover,sparks,WALK,STAND,PUSH,ARI_H,WK,ST,boyMat,boy,blob,pose,coinG,flies,jewelPos,dropSparks,snd,press,codeIn,stepSparks,burstS,sunS,stepCoins,pickCoin}=$r;
 /* ---------- motion: arriving, standing ready, choosing, running through ---------- */
 const REST=-8;                                     /* where he stands: the front of the plaza */
 const B={x:0,z:REST,lean:0,dist:0,speed:0,mode:'arrive',t:0,target:null,cb:null,hop:0,cheer:0}; $r.B=B;
 let laneX=0, idleAt=performance.now();
 /* signing in: he walks up the avenue to the entry doors and waits by the keypad; the right code opens them and he walks on to the plaza */
 let snap=true;
  function wait(){ $s.coverA=1; $s.zoomK=0; $s.doorOpen=0; B.role=null; B.mode='gate'; B.ph='stand'; B.t=0; B.z=REST+FAR; B.x=0; B.speed=0; laneX=0; B.target=null; B.cb=null; B.cheer=0; Object.values(doors).forEach(o=>{ o.want=0; o.open=0; }); flash=0; snap=true; dropSparks(); $s.lit=0; $s.badT=0; $s.badPend=false; $s.afterBad=null; $s.codeDone=false; $s.coinsGone=false; $s.unlockFx=0; coinG.visible=false; codeLights(0,''); dirty(); }
 function enter(){ if(B.role&&!B.long){ B.x=WING[B.role].side*WSTART; B.z=WZ; } if(B.mode!=='gate'||reduce||B.quick){ dropSparks(); codeLights(4,'done'); $s.codeDone=true; $s.coverA=0; snap=true; arrive(); return; } B.mode='enter'; B.ph='unlock'; B.ut=0; B.pt=0; B.t=0; B.speed=0; dirty(); }
 function arrive(){ setTimeout(flushLater,1500); if(B.role&&!B.long){ B.mode='wing'; B.ph='walk'; B.t=0; B.wd=0; B.speed=0; B.x=WING[B.role].side*WSTART; B.z=WZ; B.hx=WING[B.role].side; B.hz=0; B.cb=null; delete WPATH[B.role]; if(B.camIn) snap=true; B.camIn=false; dirty(); return; }
  B.mode='arrive'; B.t=0; B.z=REST+(reduce?0:9); B.speed=0; B.x=0; laneX=0; B.target=null; B.cb=null; B.cheer=0; Object.values(doors).forEach(o=>{ o.want=0; o.open=reduce?0:o.open; }); flash=0; dirty(); }
 /* back Home from a hall (look log B6): he stands at the doors again, in front of the door he came out of, and it swings shut behind him; no walk again.
    Grown-ups and a boy who never went through a door get arrive(), as before. */
 function back(){ const id=B.target&&B.target.id; if(B.role||!id||(B.mode!=='gone'&&B.mode!=='run')){ arrive(); return; }
  B.mode='ready'; B.t=0; B.ph='walk'; B.wd=0; B.speed=0; B.hx=0; B.hz=-1; B.z=REST; B.x=cam.aspect<1&&doors[id]?doors[id].x:0; B.x0=B.x; laneX=0; B.target=null; B.cb=null; B.cheer=0; flash=0;
  Object.values(doors).forEach(o=>{ o.want=0; }); hot=id; snap=true; self.RoyalSound?.play('royal-door-close'); dirty(); }
 function runTo(id,cb){ const o=doors[id]; if(!o){ cb&&cb(); return; } if(reduce){ cb&&cb(); return; } B.mode='run'; B.ph='walk'; B.t=0; B.x0=B.x; B.target=o; B.cb=cb; B.speed=1.2; dirty(); }
 let hot=null, propsOff=false;
 function focus(id){ const o=doors[id]; if(!o||B.mode!=='ready') { hot=id; return; } if(hot!==id) self.RoyalSound?.doorPoint(ORDER.indexOf(id)); hot=id; idleAt=performance.now(); dirty(); }
 const ORDER=['map','library','@today','bank','profile'];
 function step(n){ const ids=ORDER.filter(id=>doors[id]&&doors[id].g.visible); let i=ids.indexOf(hot||'@today'); if(i<0) i=ids.indexOf('@today'); i=Math.max(0,Math.min(ids.length-1,i+n)); focus(ids[i]); return ids[i]; }
 /* the halls on show (a hall a boy cannot open is not drawn: its door is walled up) */
 let sig='';
 function layout(Hs){ const k=Hs.map(h=>h.id).join(); if(k===sig) return; sig=k;
  ['map','library','bank','profile'].forEach(id=>{ const h=Hs.find(x=>x.id===id); if(h) HNAME[id]=h.name; if(!doors[id]&&h) door(id,h.css,h.pic); if(doors[id]) doors[id].g.visible=!!h; });
  dirty(); }
 /* ---------- pointer: tap a door to run through it ---------- */
 const ray=new THREE.Raycaster(), ndc=new THREE.Vector2(); $r.ray=ray; $r.ndc=ndc;
 function pick(ev){ const r=canvas.getBoundingClientRect(); ndc.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1); ray.setFromCamera(ndc,cam);
  const hit=ray.intersectObjects(Object.values(doors).filter(o=>o.g.visible).map(o=>o.g),true)[0]; let o=hit&&hit.object; while(o&&!(o.userData&&o.userData.id)) o=o.parent; return o?o.userData.id:null; }
 canvas.addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse') return; const id=pick(e); canvas.classList.toggle('sw-hot',!!id); if(id&&id!==hot) focus(id); });
 canvas.addEventListener('pointerdown',e=>{ if(B.mode!=='gate') return; const c=pickCoin(e); if(c){ e.preventDefault(); hooks.key&&hooks.key(c.d); } });
 canvas.addEventListener('pointermove',e=>{ if(B.mode!=='gate'){ if($s.hotCoin){ $s.hotCoin=null; canvas.classList.remove('sw-hot'); } return; } const c=e.pointerType==='mouse'?pickCoin(e):null; if(c!==$s.hotCoin){ $s.hotCoin=c; canvas.classList.toggle('sw-hot',!!c); dirty(); } });
 let sw=null; canvas.addEventListener('pointerdown',e=>{ sw=B.mode==='ready'?{x:e.clientX,y:e.clientY}:null; });
 canvas.addEventListener('pointerup',e=>{ if(B.mode!=='ready') return; if(sw&&cam.aspect<1){ const dx=e.clientX-sw.x, dy=e.clientY-sw.y; sw=null; if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)){ if(!document.querySelector('.locked')) step(dx<0?1:-1); return; } }   /* a boy in class stays at his class door */ const id=pick(e); if(id) hooks.open(id,e.clientX,e.clientY); });
 /* ---------- the frame ---------- */
 $s.vo=0; let raf=0, running=false, last=0, t0=performance.now(); $s.dirtyN=3; let lastW=0, lastH=0, flash=0; const tmp=new THREE.Vector3(), camPos=new THREE.Vector3(), camLook=new THREE.Vector3(), curLook=new THREE.Vector3();
 function sizeUp(){ const w=canvas.clientWidth, h=canvas.clientHeight; if(!w||!h) return; if(w!==lastW||h!==lastH){ lastW=w; lastH=h; R3.setSize(w,h,false); cam.aspect=w/h; cam.fov=w/h<1?64:40; cam.updateProjectionMatrix(); $s.dirtyN=3; } }
 const ease=k=>k*k*(3-2*k);
 /* the walk to a wing: a smooth curve from where he stands, across the plaza and down the walkway to the wing's steps */
 const WSTART=15, WPATH={}; function wingDist(w){ const tn=Math.tan(cam.fov*Math.PI/360); return cam.aspect<1?Math.min(24,w.BH*.62/tn):Math.min(40,Math.max(BW*.55/(tn*cam.aspect),w.BH*.6/tn)); }   /* a phone frames the door and its sign, not the whole building */
 function wingPath(r){ if(WPATH[r]) return WPATH[r]; const sd=WING[r].side, c=[sd*(WX-Math.max(7.5,Math.min(18,wingDist(WING[r])-(cam.aspect<1?8.5:7)))),WZ], a=B.long?[0,REST]:[sd*WSTART,WZ], b=B.long?[0,WZ]:[(a[0]+c[0])/2,WZ], pts=[]; let L=0, px=a[0], pz=a[1];   /* the first time today: up the avenue past the palace, then the turn to his own building (HoS 2026-12-17: "pretty cool"); later today: his own walkway */   /* grown-ups start on their own walkway, facing their building (HoS 2026-12-16: the turn past the boys' doors made no sense) */
  for(let i=0;i<=80;i++){ const t=i/80, u=1-t, x=u*u*a[0]+2*u*t*b[0]+t*t*c[0], z=u*u*a[1]+2*u*t*b[1]+t*t*c[1]; L+=Math.hypot(x-px,z-pz); px=x; pz=z; pts.push({x,z,d:L}); }
  return WPATH[r]={pts,L}; }
 function wpAt(wp,d){ const p=wp.pts; let i=1; while(i<p.length-1&&p[i].d<d) i++; const A=p[i-1], C=p[i], k=C.d>A.d?(d-A.d)/(C.d-A.d):1, l=Math.hypot(C.x-A.x,C.z-A.z)||1; return {x:A.x+(C.x-A.x)*k,z:A.z+(C.z-A.z)*k,tx:(C.x-A.x)/l,tz:(C.z-A.z)/l}; }
 let lastMode='';
 /* ?fps=1 on the page: a small meter in the corner for reading the real speed on a school Chromebook (frames a second, the time to draw one, the slowest in the last second) */
 const meter=opts.fps?(()=>{ const el=document.createElement('div'); el.style.cssText='position:fixed;left:6px;top:6px;z-index:99;padding:3px 7px;border-radius:6px;background:rgba(0,0,0,.66);color:#9F9;font:600 12px/1.3 monospace;pointer-events:none;white-space:pre'; document.body.appendChild(el);
  let n=0, drawSum=0, worst=0, prev=0, t0=0; return (now,draw)=>{ if(prev) worst=Math.max(worst,now-prev); prev=now; n++; drawSum+=draw; if(!t0) t0=now; if(now-t0>=1000){ el.textContent=`${Math.round(n*1000/(now-t0))} fps  draw ${(drawSum/n).toFixed(1)} ms  slowest ${Math.round(worst)} ms`+(lite?'  (lite)':''); n=0; drawSum=0; worst=0; t0=now; } }; })():null;
 /* HoS 2026-12-20: walking through the doorway the screen melts into the room page's own picture, framed as the page frames it (cover),
    so he walks into that room, never into a brown box and never a jump to "another room". The page then opens over the same picture. */
 let fadeEl=null, fadeOp=0; function walkFade(o,op){ if(op===fadeOp&&(!o||!fadeEl||fadeEl._pic===o.pic)) return; fadeOp=op;
  if(!fadeEl){ if(!op) return; fadeEl=document.createElement('div'); fadeEl.className='walkfade'; fadeEl.style.cssText='position:fixed;inset:0;pointer-events:none;background:#000 center/cover no-repeat;opacity:0;z-index:4'; document.body.appendChild(fadeEl); }
  if(o&&o.pic&&fadeEl._pic!==o.pic){ fadeEl._pic=o.pic; fadeEl.style.backgroundImage=`url(/pics/${o.pic}.webp)`; }
  fadeEl.style.opacity=op; if(!op&&fadeEl.style.backgroundImage) fadeEl.style.transition='opacity .5s'; else fadeEl.style.transition=''; }
 function frame(now){ raf=0; if(!running) return; raf=requestAnimationFrame(frame);
  if(B.mode!==lastMode){ lastMode=B.mode; hooks.mode&&hooks.mode(B.mode); if(B.mode==='ready') self.RoyalSound?.ambience('garden'); else if(B.mode==='gate') self.RoyalSound?.ambience(null); }
  if(lite&&B.mode==='ready'&&now-last<32) return; const dt=Math.min(.12,(now-(last||now))/1000); last=now;
  const moving=B.mode!=='ready'||Math.abs(B.x-laneX)>.01; if(reduce&&!moving&&$s.dirtyN<=0) return; $s.dirtyN--;
  sizeUp(); const t=(now-t0)/1000, tall=cam.aspect<1; B.t+=dt;
  /* the boy: he walks calmly, stands, pushes the doors open and steps in */
  const STEP=.3;
  { const k=Math.floor(B.dist/(STEP*4)); if(k!==B.fs){ if(k>B.fs&&B.t-(B.ft??-9)>=.4){ self.RoyalSound?.step(B.mode==='wing'?'gravel':'marble'); B.ft=B.t; } B.fs=k; } }   /* HoS 2026-12-20 "the walking is more similar to a drumroll": when the walk speeds up the steps bunched up, so never more than one step in 0.4 s (a calm walking pace) */   /* Lane 5: a footstep each time a foot comes down (SOUND.md) */   /* the page shows the phone arrows only while he stands at the doors (mode 'ready') */
  boy.visible=$s.coverA<1&&!((B.mode==='run'||B.mode==='gone')&&B.z<GZ-.6);   /* staff and parents: the grown-up walker (WK/ST) */
  if(B.mode!=='wingin'){ if(boyMat.opacity!==1) boyMat.opacity=1; B.y=0; Object.values(WING).forEach(w=>{ if(w.rig&&w.rig.open) doorSet(w,0); }); }
  if(B.mode==='gate'){ pose(...ST(),0); }
  else if(B.mode==='enter'){ pose(...ST(),0);   /* the right walker from the first frame the gate fades (no boy before a grown-up) */
   if(B.ph==='unlock'){ if(!flies.length){ if(!B.ut){ codeLights(4,'done'); $s.codeDone=true; snd('done'); } B.ut+=dt; $s.unlockFx=Math.sin(Math.min(1,B.ut/1)*Math.PI); if(B.ut>=.8){ self.RoyalSound?.play('royal-gate-swell'); B.ph='zoom'; B.pt=0; } } }
   else { B.pt+=dt; $s.doorOpen=Math.min(1,Math.max(0,(B.pt-.05)/1.5)); const k=Math.min(1,B.pt/3.8); $s.zoomK=k*k*(3-2*k); if(B.pt>.4) $s.unlockFx=Math.max(0,$s.unlockFx-dt*1.6); { const f=B.role&&!B.long?Math.max(0,Math.min(1,(k-.66)/.22)):Math.max(0,Math.min(1,(k-.45)/.5)); $s.coverA=1-f*f*(3-2*f); }   /* grown-ups: a short, clean fade to their walkway (no long double picture) */ if(k>=1){ $s.coverA=0; $s.zoomK=0; $s.doorOpen=0; arrive(); if(!B.role||B.long) B.z=REST+FAR; } } }
  else if(B.mode==='arrive'){ flash=Math.max(0,flash-dt*1.4); const spd=reduce?99:Math.min(5.2,.9+(B.z-REST)*.55); B.z=Math.max(REST,B.z-spd*dt); B.dist+=spd*dt;
   if(B.t>12) B.z=REST; if(B.z>REST) pose(...WK(),Math.floor(B.dist/STEP)%8); else pose(...ST(),0); if(B.z<=REST){ B.mode=B.role?'wing':'ready'; B.t=0; B.ph='walk'; B.wd=0; B.speed=0; B.hx=0; B.hz=-1; delete WPATH[B.role]; } }
  else if(B.mode==='wing'){ if(B.ph==='walk'){ const wp=wingPath(B.role); B.speed=reduce||B.quick?999:Math.min(4.6,B.speed+dt*3); B.wd=Math.min(wp.L,B.wd+B.speed*dt); B.dist+=B.speed*dt; const q=wpAt(wp,B.wd); B.x=q.x; B.z=q.z; B.hx=q.tx; B.hz=q.tz;
    pose(...WK(),Math.floor(B.dist/STEP)%8); if(B.wd>=wp.L){ B.ph='stand'; B.t=0; } } else { const tx=WING[B.role].side*(WX-3.2), gap=tx-B.x;   /* he walks on up to the door while the camera frames the building */
    if(B.quick&&Math.abs(gap)>.05){ B.x=tx; snap=true; }   /* staff came in fast: when they come back out, they stand at their door */
    if(!reduce&&Math.abs(gap)>.05){ const st=Math.min(Math.abs(gap),3*dt); B.x+=Math.sign(gap)*st; B.dist+=st; pose(...WK(),Math.floor(B.dist/STEP)%8); } else { pose(...ST(),!reduce?[0,1,0,2,0,3][Math.floor(B.t/1.6)%6]:0); if(B.auto){ const a=B.auto; B.auto=null; a(); } } } }
  else if(B.mode==='wingin'){ const w=WING[B.role], tx=w.side*(WX-3.2), gap=tx-B.x;
   if(B.ph!=='in'&&Math.abs(gap)>.05){ const st=Math.min(Math.abs(gap),2.2*dt); B.x+=Math.sign(gap)*st; B.dist+=st; pose(...WK(),Math.floor(B.dist/STEP)%8); B.t=0; B.z=WZ; }
   else { if(B.ph!=='in'){ B.ph='in'; B.t=0; self.RoyalSound?.play('royal-door-open'); } const o=Math.min(1,B.t/1.1); doorSet(w,o*o*(3-2*o));
    if(B.t<.8) pose(...ST(),0); else { const k=Math.min(1,(B.t-.8)/1.9), yb=Math.max(0,w.P.y-w.dh/2); B.x=tx+w.side*k*3.9; B.y=yb*Math.min(1,k*1.6); B.dist+=1.9*dt; pose(...WK(),Math.floor(B.dist/STEP)%8); boyMat.opacity=1-Math.max(0,(k-.88)/.12); }   /* up the steps and through the open door */
    if(B.t>3.1&&B.cb){ const cb=B.cb; B.cb=null; cb(); } } }
  else if(B.mode==='ready'){ flash=Math.max(0,flash-dt*1.4); const o=hot&&doors[hot], gap=tall&&o?o.x-B.x:0;   /* phones: he walks along the front to the door being looked at */
   if(Math.abs(gap)>.04){ const st=Math.min(Math.abs(gap),(reduce?99:3.2)*dt); B.x+=Math.sign(gap)*st; B.dist+=st; pose(WALK,ARI_H,Math.floor(B.dist/STEP)%8); }
   else { if(!tall&&Math.abs(B.x)>.04) B.x+=(0-B.x)*Math.min(1,dt*3); const look=o&&o.x<B.x-1?2:o&&o.x>B.x+1?3:(t%4.2>3.6?1:0); pose(STAND,ARI_H,reduce?0:look); } }
  else if(B.mode==='run'){ const o=B.target, stopZ=GZ+1.3;
   if(B.ph==='walk'){ B.speed=Math.min(4,B.speed+dt*5); const dz=Math.min(B.speed*dt,B.z-stopZ); B.z-=dz; B.dist+=dz;
    const k=Math.min(1,Math.max(0,(REST-B.z)/(REST-stopZ))); B.x=(B.x0||0)+(o.x-(B.x0||0))*ease(k); pose(WALK,ARI_H,Math.floor(B.dist/STEP)%8);
    if(B.z<=stopZ+.001){ B.ph='push'; B.pt=0; self.RoyalSound?.play('royal-door-open'); self.RoyalSound?.ambience('hall'); } }
   else if(B.ph==='push'){ B.pt+=dt; o.want=1; pose(PUSH,ARI_H,B.pt<.3?0:1); if(B.pt>.75){ B.ph='in'; B.speed=2.2; } }
   else { const dz=B.speed*dt; B.z-=dz; B.dist+=dz; pose(PUSH,ARI_H,2+Math.floor(B.dist/.45)%2); }
   if(((B.z<GZ-2.8&&cam.position.distanceTo(camPos)<.12)||B.t>9)&&B.cb){ const cb=B.cb; B.cb=null; cb(); }
   if(B.z<GZ-4) { B.mode='gone'; } }
  else if(B.mode==='gone'){ }
  boy.position.y=0;
  boy.position.x=B.x; boy.position.y=B.y||0; boy.position.z=B.z; blob.position.set(B.x,.03+(B.y||0),B.z+.1); blob.visible=boy.visible;
  /* the doors swing, glow */
  $s.rattle=Math.max(0,$s.rattle-dt*2.2); layoutCover(t); layoutDoors(); layoutSun(t);
  const walkingIn=B.mode==="run"||B.mode==="gone"; Object.values(doors).forEach(o=>{ const inV=!walkingIn||B.target===o; o.inside.forEach(m=>m.visible=inV);   /* the rooms are wider than their doorways: only his room is there while he walks in */
  const w=o.want?1:0; o.open+=(w-o.open)*Math.min(1,dt*(w?2.2:3)); $r.aimDoor(o,dt,t,o.id===hot&&B.mode==='ready',B.mode==='ready'?(performance.now()-idleAt)/1000:-1);   /* Lane 2: the name lights, the leaves part, the invitation */
   const a=ease(Math.min(1,o.open))*1.45+o.part; o.L.rotation.y=a; o.R.rotation.y=-a; o.rev.material.opacity=Math.max(0,1-o.open*4); });
  /* the camera runs behind him */
  const restDist=tall?31:(B.mode==='ready'||B.mode==='run'?18.5:26.5), restH=tall?3.6:2.4, lookY=tall?9:(B.mode==='ready'||B.mode==='run'?8.6:10);   /* low and looking up: the palace soars over the doors */
  let cz=B.z+restDist, cy=restH, cx=0, lz=GZ, ly=lookY, lx=0;
  if(B.mode==='gate'||B.mode==='enter'){ const far=FAR; cz=REST+far+restDist+far*.25; ly=lookY+far*.36; cy=restH+far*.06; }   /* where the walk-up begins: the palace he sees through the painted door */
  if(B.mode==='arrive'){ const far=B.z-REST; cz=B.z+restDist+far*.25; ly=lookY+far*.36; cy=restH+far*.06; }   /* first far back, the whole palace towering over the avenue, then up to the doors */
  if(B.mode!=='run'&&B.mode!=='gone') walkFade(null,0);
  if(B.mode==='run'||B.mode==='gone'){ const o=B.target, k=ease(Math.min(1,Math.max(0,(REST-B.z)/(REST-(GZ-2.8))))), tn=Math.tan(cam.fov*Math.PI/360), rz=GZ-(o.rd||4.95), d=Math.max(.6,Math.min(o.rw/(2*tn*cam.aspect),o.rh/(2*tn)));   /* exactly as the room page frames its picture (ring.js: cover), so the page takes over with no jump */
   walkFade(o,Math.min(1,Math.max(0,(rz+d+1.9-cam.position.z)/1.6))); cz=REST+restDist+(rz+d-(REST+restDist))*k; cy=restH+(o.rcy-restH)*k; cx=o.x*k; lz=GZ+(rz-GZ)*k; ly=lookY+(o.rcy-lookY)*k; lx=o.x*k; }   /* into the room's own picture: no flash */
  if(B.mode==='wing'||B.mode==='wingin'||(B.mode==='enter'&&B.role&&!B.long)){ const fb=tall?8.5:7, fh=tall?3.4:3.1, hx=B.mode==='wing'&&B.ph==='walk'?B.hx:WING[B.role].side, hz=B.mode==='wing'&&B.ph==='walk'?B.hz:0;   /* walking: the camera follows just behind, looking down the walkway */
   cx=B.x-hx*fb; cy=fh; cz=B.z-hz*fb; lx=B.x+hx*12; ly=3.4; lz=B.z+hz*12; }
  if(B.mode==='wingin'||(B.mode==='wing'&&B.ph==='stand')){ const w=WING[B.role], tn=Math.tan(cam.fov*Math.PI/360), fs=tall?10:9, ds=3.2+fs, din=w.dh*.62/tn, ly0=w.P.y+(tall?1.7:.5), cy0=tall?3.2:2.6;   /* one steady shot from behind him: he walks up, the doors open, he goes in (never pulls back) */
   if(B.mode==='wing'){ const k=ease(Math.min(1,B.t/1.2)), d=Math.max(ds,Math.abs(w.P.x-B.x)+fs); cx=cx+(w.P.x+w.N.x*d-cx)*k; cy=cy+(cy0-cy)*k; cz=cz+(w.P.z-cz)*k; lx=lx+(w.P.x-lx)*k; ly=ly+(ly0-ly)*k; lz=lz+(w.P.z-lz)*k; }
   else { const q=B.ph==='in'?ease(Math.min(1,Math.max(0,(B.t-.6)/2.4))):0, d=ds+(din-ds)*q; cx=w.P.x+w.N.x*d; cy=cy0+(w.P.y-cy0)*q; cz=w.P.z; lx=w.P.x; ly=ly0+(w.P.y-ly0)*q; lz=w.P.z; } }
  /* phones (HoS 2026-12-17: no buttons under the palace; the doors are the buttons): close on one door at a time, its name big enough to read,
     the next doors just showing at the sides. A swipe or the arrows move along the front; he walks with it. */
  if(tall&&(B.mode==='ready'||B.mode==='run'||B.mode==='gone')){ const o=B.mode==='ready'?(hot&&doors[hot])||doors['@today']:B.target, tn=Math.tan(cam.fov*Math.PI/360), pd=10.5/(2*tn*cam.aspect), pz=GZ+pd, py=2.2, ply=5.6;
   if(o&&B.mode==='ready'){ cx=o.x; lx=o.x; cz=pz; cy=py; lz=GZ; ly=ply; }
   else if(o){ const k=ease(Math.min(1,Math.max(0,(REST-B.z)/(REST-(GZ-2.8))))), rz=GZ-(o.rd||4.95), d=Math.max(.6,Math.min(o.rw/(2*tn*cam.aspect),o.rh/(2*tn)));   /* exactly as the room page frames its picture (ring.js: cover), so the page takes over with no jump */
    cx=o.x; lx=o.x; cz=pz+(rz+d-pz)*k; cy=py+(o.rcy-py)*k; lz=GZ+(rz-GZ)*k; ly=ply+(o.rcy-ply)*k; } }
  { const clear=tall&&(B.mode==='ready'||B.mode==='run'||B.mode==='gone'); if(clear||propsOff){ propsOff=clear; PROPS.forEach(p=>{ if(p.wz===undefined){ p.m.getWorldPosition(tmp); p.wx=tmp.x; p.wz=tmp.z; }
   const hide=clear&&p.wz>GZ+2&&p.wz<cz&&Math.abs(p.wx-cx)<p.hw+4.2; p.m.visible=!hide; if(p.sh) p.sh.visible=!hide; }); } }
  camPos.set(cx,cy,cz); camLook.set(lx,ly,lz);
  /* on a tall screen the keypad sits at the bottom: lift the picture so the doors stand above it */
  { const vt=0; $s.vo=snap?vt:$s.vo+(vt-$s.vo)*Math.min(1,dt*1.5); if($s.vo>.002){ cam.setViewOffset(lastW,lastH,0,$s.vo*lastH,lastW,lastH); } else if(cam.view&&cam.view.enabled){ cam.clearViewOffset(); } }
  if(reduce||snap){ cam.position.copy(camPos); curLook.copy(camLook); snap=false; } else { const e=1-Math.exp(-dt*3.2); cam.position.lerp(camPos,e); curLook.lerp(camLook,1-Math.exp(-dt*4.5)); }   /* both ease by time, so a slow frame never jerks */
  cam.lookAt(curLook);
  faces.forEach(m=>{ m.rotation.y=Math.atan2(cam.position.x-m.position.x,cam.position.z-m.position.z); }); boy.rotation.y=Math.atan2(cam.position.x-boy.position.x,cam.position.z-boy.position.z);
  /* little life */
  if(!reduce){ lamps.forEach((h,i)=>h.material.opacity=.45+Math.sin(t*2+i)*.1);
   glints.forEach(g=>{ const u=((t+g.ph)%g.per)/.7; const v=u<1?Math.sin(u*Math.PI):0; g.m.visible=v>.01; if(v>.01){ g.m.material.opacity=v; const k=g.s*(.4+v*.8); g.m.scale.set(k,k,1); g.m.material.rotation=t*.8; } });
   const P=sparks[0].geometry.attributes.position; for(let i=0;i<P.count;i++){ let y=P.array[i*3+1]+dt*.6; if(y>12) y=0; P.array[i*3+1]=y; } P.needsUpdate=true; }
  stepSparks(dt); stepCoins(dt,t,tall);
  $s.burst=Math.max(0,$s.burst-dt*2.4); burstS.visible=$s.burst>.01; if(burstS.visible){ jewelPos(Math.max(0,$s.lit-1),burstS.position); const b=(.25+(1-$s.burst)*.7)*($s.coverA>.5?4:1); burstS.scale.set(b,b,1); burstS.material.opacity=$s.burst; }
  { const sv=0; sunS.visible=false; if(sunS.visible){ ENTD.plate.getWorldPosition(sunS.position); const b=(1.2+$s.unlockFx*2.6)*(1+$s.zoomK*4); sunS.scale.set(b*1.6,b,1); sunS.material.opacity=sv; } }
  $r.life.step(dt,t,cam,B);   /* Lane 2: the living palace */
  if($r.morning&&$r.morning.tick(dt,doors['@today']?doors['@today'].open:0)) dirty();   /* Lane 3: the Morning Door's light (today.js) */
  if($r.mirror&&$s.coverA<1) $r.mirror(cam);   /* the polished marble's mirror (garden.js) */
  if(meter){ const r0=performance.now(); R3.render(scene,cam); meter(now,performance.now()-r0); } else R3.render(scene,cam);
  hooks.flash&&hooks.flash(flash);
  /* the names on their doors */
  const r=canvas.getBoundingClientRect(), hide=B.mode==='run'||B.mode==='gone'||B.mode==='gate'||B.mode==='enter';
  { const el=hooks.label('@entry'); if(el&&el.classList.contains('sw-door')){ el.classList.remove('sw-door'); el.style.transform=''; el.style.opacity=''; el.style.visibility=''; } }
  { const el=hooks.label('@wing'); if(el){ const w=WING[B.role]; if(w&&B.mode==='wing'&&B.ph==='stand'&&B.t>2&&!B.auto){ el.style.visibility=''; el.style.opacity=String(Math.min(1,(B.t-2)/.6));
   /* the door itself is the way in (HoS 2026-12-15: "engraved into the hall", not a floating button): the tap area sits on the doorway */
   const c=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([sx,sy])=>{ tmp.set(w.P.x,w.P.y+sy*w.dh/2,w.P.z+sx*w.ww/2); tmp.project(cam); return [r.left+(tmp.x+1)/2*r.width, r.top+(1-tmp.y)/2*r.height]; });
   const x0=Math.min(...c.map(q=>q[0])), x1=Math.max(...c.map(q=>q[0])), y0=Math.min(...c.map(q=>q[1])), y1=Math.max(...c.map(q=>q[1]));
   el.style.left=x0.toFixed(1)+"px"; el.style.top=y0.toFixed(1)+"px"; el.style.width=(x1-x0).toFixed(1)+'px'; el.style.height=(y1-y0).toFixed(1)+'px'; } else { el.style.visibility='hidden'; } } }
  Object.values(doors).forEach(o=>{ const el=hooks.label(o.id); if(!el) return; if(!o.g.visible||tall){ el.style.transform=''; el.style.visibility=tall?'':'hidden'; return; }
   tmp.set(o.x,o.id==='@today'?archTop(o.id)+1.15:o.s.lh*.8,o.id==='@today'?GZ+.3:GZ-.5); tmp.project(cam);
   const x=r.left+(tmp.x+1)/2*r.width, y=r.top+(1-tmp.y)/2*r.height;
   el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${o.id==='@today'?'-100%':'-50%'})`; el.style.visibility=hide?'hidden':''; el.style.opacity=B.mode==='arrive'?String(Math.min(1,Math.max(0,(B.t-1)/.8))):String(Math.max(0,1-o.open*3)); el.classList.toggle('sw-on',o.id===hot); });
  { const el=hooks.label('@step'), o=doors['@today']; if(el&&o){ if(tall||!o.g.visible){ el.style.transform=''; } else { tmp.set(o.x+o.s.lw*1.15,.35,GZ+1.6); tmp.project(cam); el.style.transform=`translate(${(r.left+(tmp.x+1)/2*r.width).toFixed(1)}px,${(r.top+(1-tmp.y)/2*r.height).toFixed(1)}px) translate(-50%,-50%)`; } el.style.visibility=hide||(tall&&hot&&hot!=='@today')?'hidden':''; el.style.opacity=String(Math.max(0,1-o.open*3)); } }   /* Lane 3: the gold Start on the Morning Door's step */
 }
 if(opts.start==='wait') wait(); else arrive();
 return { layout, focus, step, cam, arrive, back, wait, enter, runTo, wing:(r,auto,long)=>{ B.role=WING[r]?r:null; B.auto=B.role&&auto||null; B.long=!!(B.role&&long); delete WPATH.staff; delete WPATH.parent; }, enterWing:cb=>{ if(!B.role){ cb&&cb(); return; } if(reduce){ cb&&cb(); return; } B.mode='wingin'; B.ph='go'; B.t=0; B.cb=cb; B.camIn=true; dirty(); }, plate:setPlate, morning:(f,on)=>{ if(!$r.morning&&f&&doors['@today']) $r.morning=f(THREE,doors['@today']); if($r.morning) $r.morning.set(on); dirty(); },   /* Lane 3: the Morning Door (today.js morningDoor) */ code:codeIn, quick:on=>{ B.quick=!!on; },   /* staff get in fast (HoS 2026-12-18: "they just want to get their work done as fast as possible"): no unlock show, no walk */
  press, get mode(){ return B.mode; },
  start(){ if(running) return; running=true; $s.dirtyN=3; last=0; if(!raf) raf=requestAnimationFrame(frame); },
  stop(){ running=false; if(raf){ cancelAnimationFrame(raf); raf=0; } },
  dirty, dive(id,ms,cb){ runTo(id,cb); } }; }
