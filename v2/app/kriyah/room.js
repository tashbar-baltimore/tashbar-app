/* Kriyah Kingdom: THE ROOM (WORLD-PLAN 1.3, 1.4; seat ROOMS-STAGE). HoS 2026-12-17: "everything has to be thrilling ... It really is
   another world". Reading happens indoors: a warm, still, astonishing room for each land. Nobody walks past. In the middle stands the
   reading stand, and his card rests on it (quest.js puts the card where stand() says). Round the walls hang the land's lights, one per
   skill of the land: a skill he has made SOLID lights one, and it stays lit. The room grows warmer as it fills. The outside shows softly
   through the window.
   This is the STAND-IN, built in code, until the painted rooms of order KRIAH-ROOMS-1 arrive (seat ROOMS-ART): same layout (one-point
   view, the stand in the exact middle, plain floor at the bottom), so the pictures can replace the walls without moving anything.
   No letters, words or numbers anywhere; no people; plain round or six-pointed stars only.
   createRoom(THREE, canvas, {land, lights:[true|false ...], art, debug}) -> {canvas, ready, stand(), light(i), at(i), stop()} */
import {kit} from './world.js';

/* each land's room (WORLD-PLAN section 3): wall and floor colours, what shows through the window, what his light is, one feature */
const ROOMS = {
  garden:   {wall:[70,110,92],  trim:0x2e5a4a, floor:'stone', view:'kk-garden-open',   light:'blossom', glow:0xfff0a0, feature:'plants', mood:0x1d3a3a},
  fortress: {wall:[150,128,104],trim:0x5a4028, floor:'wood',  view:'world-r2-skyline', light:'lantern', glow:0xffc65a, feature:'hearth', mood:0x2b1d14},
  fortress2:{wall:[128,136,146],trim:0x3c4652, floor:'glass', view:'kk-bridge-open',   light:'orb',     glow:0xcfeeff, feature:'water',  mood:0x16222e},
  letters3: {wall:[176,128,60], trim:0x6a4216, floor:'wood',  view:'kk-gate-open',     light:'jewel',   glow:0xffe08a, feature:'alcoves',mood:0x2e1c08},
  tower:    {wall:[64,70,108],  trim:0x2a2c50, floor:'wood',  view:'night',            light:'star',    glow:0xfff6d0, feature:'dome',   mood:0x0c1026},
  tower2:   {wall:[120,132,104],trim:0x44523a, floor:'stone', view:'kk-tower-open',    light:'blossom', glow:0xffd0e0, feature:'plants', mood:0x1c2a1c},
  tower3:   {wall:[212,206,196],trim:0x8a8070, floor:'stone', view:'world-r2-skyline', light:'banner',  glow:0xffe7a0, feature:'arches', mood:0x2a2a38},
  bridge:   {wall:[132,92,58],  trim:0x4a2c14, floor:'wood',  view:'world-r2-skyline', light:'lamp',    glow:0xffc070, feature:'beams',  mood:0x24160a},
  secrets:  {wall:[96,70,52],   trim:0x3a2414, floor:'wood',  view:'kk-secrets-open',  light:'key',     glow:0xffd98a, feature:'books',  mood:0x1a1008},
  siddur:   {wall:[196,170,130],trim:0x6a4a26, floor:'marble',view:'kk-siddur-open',   light:'sefer',   glow:0xffe2a0, feature:'books',  mood:0x2a1c0c},
  chumash:  {wall:[188,150,110],trim:0x5c3a1c, floor:'stone', view:'dawn',             light:'star',    glow:0xfff2c8, feature:'table',  mood:0x2a1a12}
};
export const roomOf = id => ROOMS[id] ? id : (String(id||'').startsWith('ear') ? 'garden' : 'fortress');

export function createRoom(THREE, canvas, opts){
  opts = opts || {};
  const ART = opts.art || '/pics/', key = roomOf(opts.land), K = ROOMS[key];
  const small = Math.min(innerWidth, innerHeight) < 600, lite = small || (navigator.hardwareConcurrency||4) <= 4;
  const SH = kit.shared(THREE, lite), R3 = SH.R, cv = kit.attach(canvas);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(K.mood);
  const cam = new THREE.PerspectiveCamera(50, 1, .05, 120);
  const waits = [], made = [];
  const col = (rgb, k) => new THREE.Color(`rgb(${rgb.map(v=>Math.round(Math.min(255,v*(k||1)))).join(',')})`);
  const basic = (o) => new THREE.MeshBasicMaterial(Object.assign({toneMapped:false}, o));
  const lamb = (o) => new THREE.MeshLambertMaterial(o);   // walls, floor and stand take the room's light (the fire, the shaft, his lights)
  const plane = (w, h, m) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  // a texture drawn in code (stone, wood, glow): made once, freed with the scene
  function ctex(w, h, draw, rep){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'), w, h);
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; if(rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } made.push(t); return t; }
  function pic(names, o){ o=o||{}; const c=document.createElement('canvas'); c.width=c.height=2; const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; made.push(t);
    const ld = n => new Promise(r => { const i=new Image(); i.decoding='async'; i.onload=()=>r(i); i.onerror=()=>r(null); i.src=ART+n+'.webp'; });
    waits.push(Promise.all(names.map(ld)).then(ims => { if(ims.some(i=>!i)) return; const tw=ims.reduce((a,i)=>a+i.naturalWidth,0), s=Math.min(1,(o.max||3000)/tw);
      c.width=Math.round(tw*s); c.height=Math.round(ims[0].naturalHeight*s); const x=c.getContext('2d'); let at=0; ims.forEach(i=>{ const w=i.naturalWidth*s; x.drawImage(i,at,0,w,i.naturalHeight*s); at+=w; });
      t.dispose(); t.needsUpdate=true; }));
    return t; }
  let seed = 7; const rnd = () => (seed = (seed*16807) % 2147483647) / 2147483647;   // the same room every visit (nothing random a child sees change)
  const glowT = ctex(128, 128, (x,w,h) => { const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.18,'rgba(255,255,255,.75)'); g.addColorStop(.5,'rgba(255,255,255,.18)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,w,h); });
  const glowM = (color, op) => new THREE.SpriteMaterial({map:glowT, color, transparent:true, opacity:op==null?1:op, depthWrite:false, blending:THREE.AdditiveBlending, toneMapped:false});

  /* ---- the room: 12 wide, 5.2 high; the back wall at z -6 with a tall arched window; he stands at z 3.6 ---- */
  const RW=6, H=5.2, BZ=-3.9, FZ=7.5;
  const stoneT = ctex(512, 512, (x,w,h) => { const b=K.wall.map(n=>Math.min(255,n*1.15)); x.fillStyle=`rgb(${b})`; x.fillRect(0,0,w,h);
    for(let r=0;r<8;r++) for(let c=-1;c<5;c++){ const bw=w/4, bh=h/8, ox=(r%2)*bw/2, v=.82+rnd()*.3;
      x.fillStyle=`rgb(${b.map(n=>Math.round(n*v)).join(',')})`; x.fillRect(c*bw+ox+3, r*bh+3, bw-6, bh-6);
      x.fillStyle='rgba(255,240,210,.08)'; x.fillRect(c*bw+ox+3, r*bh+3, bw-6, 4); }
    for(let n=0;n<1400;n++){ x.fillStyle=`rgba(0,0,0,${rnd()*.06})`; x.fillRect(rnd()*w, rnd()*h, 2, 2); } }, [3, 1.6]);
  const woodT = ctex(512, 512, (x,w,h) => { const base=[122,78,42]; for(let i=0;i<8;i++){ const v=.8+rnd()*.35; x.fillStyle=`rgb(${base.map(n=>Math.round(n*v)).join(',')})`; x.fillRect(i*w/8,0,w/8,h);
      x.fillStyle='rgba(0,0,0,.35)'; x.fillRect(i*w/8,0,2,h); for(let k=0;k<26;k++){ x.fillStyle=`rgba(40,20,5,${rnd()*.18})`; x.fillRect(i*w/8+rnd()*w/8, 0, 1+rnd()*2, h); }
      x.fillStyle='rgba(0,0,0,.3)'; x.fillRect(i*w/8, rnd()*h, w/8, 2); } }, [6, 6]);
  const marbleT = ctex(512, 512, (x,w,h) => { x.fillStyle='#e8dcc6'; x.fillRect(0,0,w,h); for(let i=0;i<2;i++) for(let j=0;j<2;j++){ x.fillStyle=(i+j)%2?'#d9c7a6':'#efe5d2'; x.fillRect(i*w/2+2,j*h/2+2,w/2-4,h/2-4); }
      x.strokeStyle='rgba(150,120,80,.25)'; for(let n=0;n<22;n++){ x.beginPath(); let px=rnd()*w, py=rnd()*h; x.moveTo(px,py); for(let k=0;k<6;k++){ px+=rnd()*60-30; py+=rnd()*60-30; x.lineTo(px,py); } x.stroke(); } }, [8, 8]);
  const stoneFloorT = ctex(512, 512, (x,w,h) => { x.fillStyle='#6b6258'; x.fillRect(0,0,w,h); for(let i=0;i<4;i++) for(let j=0;j<4;j++){ const v=.85+rnd()*.3; x.fillStyle=`rgb(${[150,140,124].map(n=>Math.round(n*v)).join(',')})`; x.fillRect(i*w/4+3,j*h/4+3,w/4-6,h/4-6); } }, [7, 7]);
  const wallM = lamb({map:stoneT});
  const floorT = K.floor==='wood' ? woodT : K.floor==='marble' ? marbleT : stoneFloorT;
  const floorM = lamb({map:floorT});
  const floor = plane(RW*2, FZ-BZ, floorM); floor.rotation.x=-Math.PI/2; floor.position.set(0,0,(FZ+BZ)/2); scene.add(floor);
  if(K.floor==='glass'){ const g = plane(2.6, 3.4, basic({color:0x7fd0ff, transparent:true, opacity:.28})); g.rotation.x=-Math.PI/2; g.position.set(0,.01,-2.6); scene.add(g); }
  const ceil = plane(RW*2, FZ-BZ, basic({color:new THREE.Color(K.trim).multiplyScalar(.55)})); ceil.rotation.x=Math.PI/2; ceil.position.set(0,H,(FZ+BZ)/2); scene.add(ceil);
  for(let z=BZ+1; z<FZ; z+=2.2){ const b=box(RW*2, .26, .34, basic({color:new THREE.Color(K.trim).multiplyScalar(.8)})); b.position.set(0,H-.13,z); scene.add(b); }
  // the back wall with its window: an arch 3.6 wide, sill at 1.25, top at 4.65
  const tall = innerWidth < innerHeight, WW = tall ? 1.85 : 3.4, WS=1.05, WC=3.2;   // a phone sees less of the back wall: a narrower window, his lights beside it
  { const s = new THREE.Shape(); s.moveTo(-RW,0); s.lineTo(RW,0); s.lineTo(RW,H); s.lineTo(-RW,H); s.lineTo(-RW,0);
    const hole = new THREE.Path(); hole.moveTo(-WW,WS); hole.lineTo(WW,WS); hole.lineTo(WW,WC); hole.absellipse(0,WC,WW,1.5,0,Math.PI,false); hole.lineTo(-WW,WS); s.holes.push(hole);
    const g = new THREE.ShapeGeometry(s, 24), uv=g.attributes.uv, p=g.attributes.position; for(let i=0;i<uv.count;i++) uv.setXY(i, p.getX(i)/4, p.getY(i)/3.2);
    const m = new THREE.Mesh(g, wallM); m.position.z=BZ; scene.add(m);
    const sill = box(WW*2+.5, .16, .5, basic({color:K.trim})); sill.position.set(0, WS-.08, BZ+.12); scene.add(sill);
    const frameM = basic({color:new THREE.Color(K.trim).multiplyScalar(.7)});
    [[0, (WS+WC+1.5)/2, .07, WC+1.5-WS], [-WW/2, (WS+WC+1.2)/2, .05, WC+1.2-WS], [WW/2, (WS+WC+1.2)/2, .05, WC+1.2-WS], [0, WC-.2, WW*2, .07]].forEach(([x,y,w,h]) => { const b=box(w,h,.08,frameM); b.position.set(x,y,BZ+.02); scene.add(b); });
    // what is outside: the land's picture, a night sky of stars, or a desert dawn
    const VZ=BZ-6, VW=20, VH=11.2;
    let viewM;
    if(K.view==='night' || K.view==='dawn'){ const night = K.view==='night';
      viewM = basic({map:ctex(512, 512, (x,w,h) => { const g=x.createLinearGradient(0,0,0,h); if(night){ g.addColorStop(0,'#050a24'); g.addColorStop(.7,'#1a2458'); g.addColorStop(1,'#33306a'); }
        else { g.addColorStop(0,'#3a4a8a'); g.addColorStop(.55,'#f0a070'); g.addColorStop(.75,'#ffd8a0'); g.addColorStop(.76,'#8a5a3a'); g.addColorStop(1,'#5a3a28'); }
        x.fillStyle=g; x.fillRect(0,0,w,h); if(!night){ x.fillStyle='#6a4430'; x.beginPath(); x.moveTo(0,h*.78); for(let i=0;i<=8;i++) x.lineTo(i*w/8, h*(.62+rnd()*.14)); x.lineTo(w,h); x.lineTo(0,h); x.fill(); }
        for(let n=0;n<(night?260:40);n++){ x.fillStyle=`rgba(255,255,240,${(night?.3:.15)+rnd()*.6})`; x.beginPath(); x.arc(rnd()*w, rnd()*h*(night?.85:.4), rnd()*1.4+.3, 0, 7); x.fill(); } })}); }
    else viewM = basic({map:pic(K.view==='world-r2-skyline' ? ['world-r2-skyline-1','world-r2-skyline-2'] : [K.view], {max:2400})});
    const view = plane(VW, VH, viewM); view.position.set(0, WC-.2, VZ); scene.add(view);
    const veil = plane(WW*2, WC+1.5-WS, basic({color:0xffffff, transparent:true, opacity:.08, depthWrite:false})); veil.position.set(0,(WS+WC+1.5)/2,BZ-.01); scene.add(veil);   // a soft pane of glass
  }
  // the side walls, with a low wooden wainscot
  [-1,1].forEach(s => { const g=plane(FZ-BZ, H, wallM); g.rotation.y=-s*Math.PI/2; g.position.set(s*RW, H/2, (FZ+BZ)/2); scene.add(g);
    const w=plane(FZ-BZ, .9, lamb({map:woodT, color:0xb08860})); w.rotation.y=-s*Math.PI/2; w.position.set(s*(RW-.01), .45, (FZ+BZ)/2); scene.add(w); });
  { const w=plane(RW*2, .9, lamb({map:woodT, color:0xb08860})); w.position.set(0,.45,BZ+.01); scene.add(w); }
  // a round rug under the stand
  { const rug = new THREE.Mesh(new THREE.CircleGeometry(2.1, 48), basic({map:ctex(256,256,(x,w,h)=>{ const c=w/2; [[c,'#5a1e1e'],[c*.92,'#c9a24a'],[c*.86,'#7a2a26'],[c*.6,'#8e3a2e'],[c*.56,'#c9a24a'],[c*.52,'#7a2a26']].forEach(([r,f])=>{ x.fillStyle=f; x.beginPath(); x.arc(c,c,r,0,7); x.fill(); }); })}));
    rug.rotation.x=-Math.PI/2; rug.position.set(0,.012,.7); scene.add(rug); }

  /* ---- the reading stand (a carved oak shtender) in the exact middle; his card rests on its top ---- */
  const SZ=.5, ST=.82, SW=1.9;
  const oakT = ctex(256, 256, (x,w,h) => { x.fillStyle='#7a4a22'; x.fillRect(0,0,w,h); for(let k=0;k<60;k++){ x.fillStyle=`rgba(40,18,4,${.08+rnd()*.15})`; x.fillRect(0, rnd()*h, w, 1+rnd()*2); }
    x.strokeStyle='rgba(255,210,140,.35)'; x.lineWidth=6; x.strokeRect(22,22,w-44,h-44); x.strokeStyle='rgba(30,12,2,.45)'; x.lineWidth=3; x.strokeRect(30,30,w-60,h-60); });
  const oak = lamb({map:oakT});
  { const front = box(SW*.82, ST-.06, .08, oak); front.position.set(0,(ST-.06)/2,SZ+.24); scene.add(front);
    const top = box(SW, .07, .62, lamb({color:0x8a5428})); top.position.set(0, ST, SZ); top.rotation.x=.28; scene.add(top);
    const base = box(SW*.9, .09, .7, lamb({color:0x4a2a10})); base.position.set(0,.045,SZ); scene.add(base);
    const shade = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), basic({color:0x000000, transparent:true, opacity:.35, depthWrite:false})); shade.rotation.x=-Math.PI/2; shade.position.set(0,.02,SZ+.1); shade.scale.set(1,.55,1); scene.add(shade); }
  // the shaft of gold light from above, onto the stand
  const shaft = plane(2.4, H, basic({map:ctex(64, 256, (x,w,h) => { const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,'rgba(255,236,170,.0)'); g.addColorStop(.15,'rgba(255,236,170,.35)'); g.addColorStop(1,'rgba(255,236,170,0)'); x.fillStyle=g; x.fillRect(0,0,w,h);
    const s=x.createLinearGradient(0,0,w,0); s.addColorStop(0,'rgba(0,0,0,1)'); s.addColorStop(.5,'rgba(0,0,0,0)'); s.addColorStop(1,'rgba(0,0,0,1)'); x.globalCompositeOperation='destination-out'; x.fillStyle=s; x.fillRect(0,0,w,h); }),
    transparent:true, depthWrite:false, blending:THREE.AdditiveBlending}));
  shaft.position.set(0, H/2+.3, SZ-.3); scene.add(shaft);
  const pool = new THREE.Sprite(glowM(0xffe4a0, .55)); pool.position.set(0, ST+.2, SZ-.1); pool.scale.set(3.2, 2.2, 1); scene.add(pool);

  /* ---- the room's light: a soft fill, warm gold from above onto the stand, the window's daylight, and his lights (brighter as they fill) ---- */
  const amb = new THREE.HemisphereLight(0xffe8c8, new THREE.Color(K.mood).multiplyScalar(3), 1.1); scene.add(amb);
  const sun = new THREE.PointLight(0xffe0a0, 10, 10, 1.1); sun.position.set(0, 3.6, SZ+.4); scene.add(sun);
  const win = new THREE.PointLight(K.view==='night' ? 0x8090ff : 0xdfe8ff, 6, 12, 1.2); win.position.set(0, 3, BZ+1.2); scene.add(win);
  const wallL = [-1,1].map(s => { const p = new THREE.PointLight(K.glow, 0, 10, 1.2); p.position.set(s*(RW-1.2), 2.8, -2.4); scene.add(p); return p; });
  const hearthL = K.feature==='hearth' ? (() => { const p = new THREE.PointLight(0xff8a3a, 9, 8, 1.3); p.position.set(RW-.9, .9, -2.7); scene.add(p); return p; })() : null;
  /* ---- one feature that makes the room this land's ---- */
  const flick = [];
  if(K.feature==='hearth'){ const s=1, z=-2.7; const arch=plane(1.5, 1.4, basic({color:0x120804})); arch.rotation.y=-Math.PI/2; arch.position.set(s*(RW-.02), .7, z); scene.add(arch);
    const mantle=box(.3, .14, 2, basic({color:0x5a3e28})); mantle.position.set(s*(RW-.15), 1.48, z); scene.add(mantle);
    const fire=new THREE.Sprite(glowM(0xff8a2a, .95)); fire.position.set(s*(RW-.45), .45, z); fire.scale.set(1.6,1.2,1); scene.add(fire); flick.push(fire);
    const fire2=new THREE.Sprite(glowM(0xffd060, .8)); fire2.position.set(s*(RW-.5), .3, z); fire2.scale.set(.8,.6,1); scene.add(fire2); flick.push(fire2); }
  if(K.feature==='books'){ const spT = ctex(512, 256, (x,w,h) => { x.fillStyle='#2a1608'; x.fillRect(0,0,w,h); for(let r=0;r<3;r++){ let at=6; while(at<w-10){ const bw=10+rnd()*14, bh=h/3-24-rnd()*14;
        x.fillStyle=['#5a1a14','#1e2c4a','#24401e','#4a2a10','#3a1438'][Math.floor(rnd()*5)]; x.fillRect(at, r*h/3+(h/3-8-bh), bw, bh);
        x.fillStyle='#d9b45a'; x.fillRect(at+2, r*h/3+(h/3-8-bh)+8, bw-4, 3); x.fillRect(at+2, r*h/3+h/3-22, bw-4, 3); at+=bw+2; }   // plain gold bands on the spines: no writing
        x.fillStyle='#6a4020'; x.fillRect(0, r*h/3+h/3-8, w, 8); } });
    [-1,1].forEach(s => { const sh=plane(5.2, 2.6, basic({map:spT})); sh.rotation.y=-s*Math.PI/2; sh.position.set(s*(RW-.03), 2.3, -2.6); scene.add(sh); }); }
  if(K.feature==='plants' || K.feature==='water'){ for(let n=0;n<6;n++){ const s=n%2?1:-1, z=-5+n*.9; const leaf=new THREE.Sprite(glowM(K.feature==='water'?0x6ab0ff:0x5fbf6a, .25)); leaf.position.set(s*(RW-.8), .6+rnd()*.8, z); leaf.scale.set(1.6,1.6,1); scene.add(leaf); } }
  if(K.feature==='table'){ const t=box(3.2, .1, 1, basic({color:0x6a4020})); t.position.set(0,.8,-4.2); scene.add(t); }

  /* ---- his lights: one per skill of the land, round the walls (stars: in the sky through the window) ---- */
  const lit = (opts.lights||[]).slice(), N = lit.length, L = [];
  const tallR = () => innerWidth < innerHeight;
  const spots = (() => { const out = [];
    if(K.light==='star'){ for(let i=0;i<N;i++){ const a=(i+.5)/N; out.push({p:[(a-.5)*2*WW*1.05, WC+.25+Math.sin(i*2.1)*.55+(i%2)*.35, BZ-.6], sky:true}); } return out; }
    // first on the back wall, in a column each side of the window (seen on every screen), from low to high, left and right in turn;
    // then along the side walls toward him
    const cx = WW + (tall ? .5 : 1.15), rows = [1.75, 2.55, 3.35, 4.15];
    if(tall){ const R = Math.ceil(N/2), lo = 1.45, hi = 4.25; for(let i=0;i<N;i++){ const r = Math.floor(i/2); out.push({p:[(i%2 ? 1 : -1)*cx, R>1 ? lo + r*(hi-lo)/(R-1) : 2.6, BZ+.25], wall:1}); } return out; }   // a phone: every light on the back wall (the side walls are off its screen)
    for(let i=0;i<N && i<8;i++) out.push({p:[(i%2 ? 1 : -1)*cx, rows[Math.floor(i/2)], BZ+.25], wall:1});
    const side = N-8; for(let i=0;i<side;i++){ const s=(i%2 ? 1 : -1), k=Math.floor(i/2), n=Math.ceil(side/2); out.push({p:[s*(RW-.25), 2.6+(k%2)*.4, BZ+1.2+(k+.5)/n*3.6], wall:s<0?0:3}); }
    return out; })();
  const gold = basic({color:0xa8843a});
  const JEWEL = [0xff4a5a, 0x3ad07a, 0x4a8aff, 0xffc93a, 0xc05aff, 0x3ad0d0];
  spots.forEach((s, i) => { const g = new THREE.Group(); g.position.set(...s.p); if(s.wall!=null) g.rotation.y = s.wall===0 ? Math.PI/2 : s.wall===3 ? -Math.PI/2 : 0; scene.add(g);
    const kind = K.light; let body = null, onC = new THREE.Color(K.glow), offC = new THREE.Color(0x5a4a38);
    if(kind==='lantern' || kind==='lamp'){ const hook=box(.04,.32,.04,gold); hook.position.y=.32; g.add(hook); body=new THREE.Mesh(new THREE.CylinderGeometry(.11,.13,.3,6), basic({color:offC})); g.add(body);
      const cap=new THREE.Mesh(new THREE.ConeGeometry(.15,.14,6), gold); cap.position.y=.22; g.add(cap); }
    else if(kind==='orb'){ const ch=box(.015,.6,.015,gold); ch.position.y=.4; g.add(ch); body=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12), basic({color:0x2a3440})); g.add(body); }
    else if(kind==='jewel'){ const set=new THREE.Mesh(new THREE.CircleGeometry(.2,6), gold); g.add(set); body=new THREE.Mesh(new THREE.OctahedronGeometry(.13), basic({color:0x403830})); body.position.z=.06; g.add(body); onC=new THREE.Color(JEWEL[i%JEWEL.length]); }
    else if(kind==='blossom'){ const st=box(.03,.5,.03,basic({color:0x3a6a2a})); st.position.y=-.3; g.add(st); body=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8), basic({color:0x4a6a3a})); g.add(body); }
    else if(kind==='banner'){ const pole=box(.7,.04,.04,gold); pole.position.y=.5; g.add(pole); body=plane(.56,1,basic({color:i%2?0x1e2c6a:0xc9a23a, side:THREE.DoubleSide})); body.geometry.translate(0,-.5,0); body.position.y=.48; body.position.z=.03; g.add(body); onC=new THREE.Color(i%2?0x2a3c9a:0xffd34d); offC=onC.clone(); }
    else if(kind==='key'){ const board=plane(.5,.6,basic({color:0x3a2210})); g.add(board); body=new THREE.Mesh(new THREE.TorusGeometry(.08,.025,6,16), basic({color:0x2a1a0a})); body.position.set(0,.1,.03); g.add(body);
      const stem=box(.03,.26,.03,body.material); stem.position.set(0,-.08,.03); g.add(stem); }
    else if(kind==='sefer'){ const shelf=box(.6,.04,.26,basic({color:0x5a3418})); shelf.position.y=-.2; g.add(shelf); body=box(.12,.36,.24,basic({color:0x5a1a14})); g.add(body); onC=new THREE.Color(0xd9b45a); offC=new THREE.Color(0x2a1a10); }
    else if(kind==='star'){ body=null; }
    const halo = new THREE.Sprite(glowM(kind==='star' ? K.glow : onC, 0)); halo.scale.setScalar(kind==='star' ? .7 : 1.1); g.add(halo); if(body) halo.position.z = .12;
    const dot = kind==='star' ? new THREE.Sprite(glowM(0xffffff, .12)) : null; if(dot){ dot.scale.setScalar(.12); g.add(dot); }
    if(kind==='banner') body.scale.y = .15;   // a rolled-up banner: it unfurls when lit
    if(kind==='sefer') body.scale.set(1,1,1), body.visible = false;   // an empty spot on his shelf
    L.push({g, body, halo, dot, kind, onC, offC, on:false, t:0, burst:0});
  });
  function setOn(l, v, k){ l.on = v; const a = v ? 1 : 0;   // k: 0..1 of the way lit
    if(l.body){ if(l.kind==='banner') l.body.scale.y = .15 + .85*k; else if(l.kind==='sefer'){ l.body.visible = k>0; l.body.scale.y = Math.max(.05,k); l.body.material.color.copy(l.offC).lerp(l.onC, k*.4); }
      else l.body.material.color.copy(l.offC).lerp(l.onC, k); }
    l.halo.material.opacity = (l.kind==='banner'||l.kind==='sefer' ? .35 : .9) * k + (l.kind==='sefer' ? 0 : l.kind==='star' && tallR() ? .25 : .07);   // even unlit, a faint glint: a light waiting for him
    if(l.dot){ l.dot.material.opacity = (tallR() ? .75 : .12) + (tallR() ? .25 : .88)*k; l.dot.scale.setScalar((tallR() ? .2 : .12) + .1*k); }   // LESSON-POLISH: this line sat inside the comment above, so a star's dot never lit; on a phone an unlit star shows a little more
    void a; }
  L.forEach((l, i) => { setOn(l, !!lit[i], lit[i] ? 1 : 0); });
  const warm = () => L.length ? L.filter(l=>l.on).length / L.length : 0;
  function tint(){ const w = warm(); wallL.forEach(p => p.intensity = 1.5 + 9*w); amb.intensity = .5 + .25*w; pool.material.opacity = .4 + .3*w; }
  tint();

  /* ---- the camera: a 7-year-old's eyes, straight on, still; only a slow breath and a little look toward the pointer ---- */
  const EYE=1.18; let CZ=3.7, aimY=2.2;   // on a phone (tall screen) he stands further back, so the walls and his lights show beside the stand
  const ptr={x:0,y:0,tx:0,ty:0}; const move=e=>{ ptr.tx=(e.clientX/innerWidth-.5)*2; ptr.ty=(e.clientY/innerHeight-.5)*2; }; addEventListener('pointermove', move);
  function size(){ const w=innerWidth, h=innerHeight; R3.setSize(w,h,false); cam.aspect=w/h; CZ = cam.aspect<1 ? 6.2 : 3.7; aimY = cam.aspect<1 ? (L.length ? 1.55 : 1.2) : 2.2;   /* a phone looks a little lower: the stand sits higher, room for the guide and the grown-up's strip below */ cam.fov = cam.aspect<1 ? 70 : Math.min(62, Math.max(46, 2*Math.atan(Math.tan(30*Math.PI/180)/cam.aspect*1.6)*180/Math.PI)); cam.updateProjectionMatrix(); }
  /* LESSON-POLISH: on a phone the card fills the middle of the screen, so his lights hang in a band across the top of the back wall,
     under the door and chest and above the card (rows of up to 7, placed from the screen, the camera at rest), so he sees them
     while he reads and sees one light up the moment it happens */
  const rest = new THREE.PerspectiveCamera(), ray = new THREE.Vector3(), LB = {top: 132, row: 50};
  function band(){ if(!(cam.aspect < 1) || !L.length) return; rest.copy(cam); rest.position.set(0, EYE, CZ); rest.lookAt(0, aimY, BZ); rest.updateMatrixWorld(); rest.updateProjectionMatrix();
    const W = innerWidth, Hh = innerHeight, n = L.length, R = Math.ceil(n / 7), per = Math.ceil(n / R), z = BZ + .25;
    L.forEach((l, i) => { const r = Math.floor(i / per), k = i % per, m = Math.min(per, n - r*per), x = W/2 + (k - (m-1)/2) * Math.min(52, (W-40)/per), y = LB.top + r*LB.row;
      ray.set(x/W*2-1, -(y/Hh*2-1), .5).unproject(rest).sub(rest.position).normalize(); let t = (z - rest.position.z) / ray.z;
      if(rest.position.y + ray.y*t > H - .55) t = (H - .55 - rest.position.y) / ray.y;   // the back wall's top is above the ceiling there: hang it from the ceiling, nearer
      l.g.position.copy(rest.position).addScaledVector(ray, t); l.g.rotation.y = 0; l.g.scale.setScalar(l.kind==='star' ? 1.1 : .55 * t / 10 + .25); }); }
  size(); band(); addEventListener('resize', () => { size(); band(); });
  const look = new THREE.Vector3(), v = new THREE.Vector3();
  let on=true, raf=0, last=performance.now(), t0=last;
  function frame(t){ if(!on) return; raf=requestAnimationFrame(frame); const dt=Math.min(.05,(t-last)/1000); last=t; kit.pace(dt, size);
    ptr.x+=(ptr.tx-ptr.x)*Math.min(1,dt*2); ptr.y+=(ptr.ty-ptr.y)*Math.min(1,dt*2);
    const intro = Math.min(1, (t-t0)/1800), e = 1-Math.pow(1-intro, 3);   // the first moment: a soft settle toward the stand
    cam.position.set(Math.sin(t/6000)*.05 + ptr.x*.08, EYE + Math.sin(t/3200)*.012, CZ + (1-e)*1.1);
    look.set(ptr.x*.35, aimY - ptr.y*.12, BZ); cam.lookAt(look);
    if(hearthL) hearthL.intensity = 8 + 2.5*Math.sin(t/97) + 1.5*Math.sin(t/41);
    flick.forEach((f,n) => { const k = .85 + .15*Math.sin(t/(90+n*37)) + .08*Math.sin(t/53+n); f.material.opacity = Math.min(1, .75*k); f.scale.y = (n?.6:1.2)*k; });
    for(const l of L){ if(l.burst>0){ l.burst = Math.max(0, l.burst-dt/1.4); const k = 1-l.burst; setOn(l, true, Math.min(1, k*1.4)); l.halo.scale.setScalar((l.kind==='star'?.7:1.1)*(1 + 1.6*Math.sin(Math.min(1,k)*Math.PI))); if(!l.burst) l.halo.scale.setScalar(l.kind==='star'?.7:1.1); }
      else if(l.on){ l.t += dt; l.halo.material.opacity = (l.kind==='banner'||l.kind==='sefer' ? .3 : .78) + .12*Math.sin(l.t*1.7 + l.g.position.x); } }
    const still = intro >= 1 && Math.abs(ptr.tx-ptr.x) + Math.abs(ptr.ty-ptr.y) < .004 && !L.some(l => l.burst > 0);   // a still room: about 30 pictures a second leave a slow Chromebook time for the card
    if(!still || t - drawn >= 30){ drawn = t; R3.render(scene, cam); } }
  let drawn = 0; raf=requestAnimationFrame(frame);
  // where the stand's top is on the screen (quest.js rests the card there, and its lip in front)
  function stand(){ cam.updateMatrixWorld(); const ps = [[-SW/2, ST+.04, SZ+.28], [SW/2, ST+.04, SZ+.28], [0, .02, SZ+.3]].map(p => { v.set(...p).project(cam); return [(v.x+1)/2*innerWidth, (1-v.y)/2*innerHeight]; });
    return {left:ps[0][0], right:ps[1][0], top:(ps[0][1]+ps[1][1])/2, floor:ps[2][1]}; }
  // light one more (it was dark; he made the skill SOLID): it flares up, the room grows a little warmer
  function light(i){ const l = L[i]; if(!l || l.on) return false; l.on = true; l.burst = 1; tint(); return true; }
  function at(i){ const l = L[i]; if(!l) return null; l.g.getWorldPosition(v); v.project(cam); return [(v.x+1)/2*innerWidth, (1-v.y)/2*innerHeight]; }
  if(opts.debug) window.__kkr = {L, cam, K, key, at:i=>at(i)};
  const api = {canvas: cv, room: key, layer: null, lip: null, painted: false,
    stand, light, at, lights: () => L.map(l=>l.on), step(){},
    stop(){ on=false; cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); kit.cleanup(scene); made.forEach(t=>t.dispose()); if(api.unpaint) api.unpaint(); } };
  // THE PAINTED ROOM (order KRIAH-ROOMS-1, seat ROOMS-ART): when its pictures and rooms.json are in, they replace the stand-in;
  // the 3D stand-in stops drawing. Until then (or if a picture fails), the stand-in stays.
  const pp = paint(key, lit, ART, opts.secret).then(P => { if(!P || !on) return; on = false; cancelAnimationFrame(raf); Object.assign(api, P, {painted: true}); if(opts.debug) window.__kkr = {L: P.L, key, painted: true}; });
  api.ready = Promise.race([Promise.all(waits.concat([pp])), new Promise(r=>setTimeout(r,6000))]);
  return api;
}

/* the painted room alone, with no 3D (reduced motion, or a device without WebGL): ready resolves true when its pictures are in */
export function paintedRoom(opts){ opts = opts || {}; const lit = (opts.lights||[]).slice(), key = roomOf(opts.land); let P = null;
  const api = {canvas: document.createElement('div'), room: key, painted: true, layer: null, lip: null, step(){}, stop(){ if(P) P.unpaint(); }};
  api.canvas.className = 'kk3d';
  api.ready = paint(key, lit, opts.art || '/pics/', opts.secret).then(p => { P = p; if(p){ Object.assign(api, p); if(opts.debug) window.__kkr = {L: p.L, key, painted: true}; } return !!p; });
  return api; }

/* ---- the painted room: the WAITING picture (or GLORY when every light is on) as two sharp halves, his lights as sprites on the spots
   measured from the order's -spots picture (rooms.json, % of the 2048x1152 picture), the stand lip picture in front of the card.
   The picture covers the screen (a phone sees its middle); the card rests on the stand box rooms.json gives. ---- */
let RJ = null; const roomsJson = () => RJ || (RJ = fetch('rooms.json').then(r => r.ok ? r.json() : {}).catch(() => ({})));
// WEEK (the Chromebook test): today's room pictures load while he stands in the courtyard (prewarm), so the door opens onto a room already decoded
const PICS = new Map();
const pic = u => { if(!PICS.has(u)) PICS.set(u, new Promise(r => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().then(() => r(i), () => r(i)) : r(i)); i.onerror = () => { PICS.delete(u); r(null); }; i.src = u; })); return PICS.get(u); };
export async function prewarm(land, ART){ const key = roomOf(land), J = (await roomsJson())[key]; if(!J || !J.spots) return;
  ['wait-1','wait-2','light-off','light-on','glory-1','glory-2','stand-1','stand-2'].forEach(n => pic((ART||'/pics/') + 'kk-room-' + key + '-' + n + '.webp')); }
async function paint(key, lit, ART, secret){   // secret: a land he finished (HEART's order KRIAH-HEART-1): -secret in place of -glory, when it is in
  const J = (await roomsJson())[key]; if(!J || !J.spots || !J.spots.length) return null;
  const src = n => ART + 'kk-room-' + key + '-' + n + '.webp';
  const load = n => pic(src(n));
  const N = lit.length, all = N > 0 && lit.every(Boolean);
  const need = ['wait-1','wait-2','light-off','light-on'], want = ['glory-1','glory-2','stand-1','stand-2'].concat(secret ? ['secret-1','secret-2'] : []);
  const got = await Promise.all(need.concat(want).map(load)); if(got.slice(0, need.length).some(i => !i)) return null;
  const [w1, w2, off, onI, G1, G2, s1, s2, x1, x2] = got, sec = !!(x1 && x2), g1 = sec ? x1 : G1, g2 = sec ? x2 : G2, PW = 2048, PH = 1152, size = (innerWidth < innerHeight && J.phoneSize) || J.size || 8;   // phoneSize: a phone's lights may be smaller (a garland in the little it sees)
  const pane = (a, b, cls) => { const d = document.createElement('div'); d.className = 'kkrp ' + (cls||''); [a, b].forEach((im, k) => { const i = im.cloneNode(); i.alt = ''; i.className = 'kkrh' + (k ? ' r' : ''); d.appendChild(i); }); return d; };
  const layer = document.createElement('div'); layer.className = 'kkroompic'; layer.setAttribute('aria-hidden', 'true');
  const wait = pane(w1, w2, 'wait'), glory = g1 && g2 ? pane(g1, g2, 'glory' + (sec ? ' secret' : '')) : null; layer.appendChild(wait); if(glory) layer.appendChild(glory);
  // his lights: a land's skills spread over the room's spots (12 in every room), the same spot for the same skill every visit; a phone (it sees the picture's middle) may have its own list, rooms.json `phone`
  const tallP = innerWidth < innerHeight, band = 100 * innerWidth / (PW * Math.max(innerWidth/PW, innerHeight/PH)) / 2, inView = sp => Math.abs(sp[0] - 50) < band - 4;
  const cols = n => Array.from({length: n}, (_, i) => [50 + (i%2 ? 1 : -1) * (band - 7), 18 + Math.floor(i/2) * 24 / Math.max(1, Math.ceil(n/2) - 1)]);   // two columns at the edges of what a phone sees, above the card; one spot per light, so none stack
  const SP = tallP && J.phone && J.phone.length ? J.phone : tallP && J.spots.filter(inView).length < Math.min(N, J.spots.length) ? cols(Math.min(N, J.spots.length)) : J.spots, S = SP.length, L = lit.map((v, i) => { const sp = SP[Math.min(S-1, Math.floor((i + .5) * S / N))], d = document.createElement('div'); d.className = 'kkrl' + (v ? ' on' : '');
    d.style.cssText = `left:${sp[0]}%;top:${sp[1]}%;width:${sp[2] || size}%;--d:${(i*.37)%2}s`; const a = off.cloneNode(), b = onI.cloneNode(); a.alt = b.alt = ''; a.className = 'off'; b.className = 'lit'; d.append(a, b); wait.appendChild(d); return {d, on: !!v}; });
  const lip = s1 && s2 ? (() => { const d = document.createElement('div'); d.className = 'kkroomlip'; d.setAttribute('aria-hidden', 'true'); d.appendChild(pane(s1, s2, 'stand')); return d; })() : null;
  let box = {s: 1, ox: 0, oy: 0};
  const glorious = () => { if(glory) glory.classList.toggle('in', L.length > 0 && L.every(l => l.on)); };
  function place(){ const W = innerWidth, H = innerHeight, sc = Math.max(W/PW, H/PH); box = {s: sc, ox: (W - PW*sc)/2, oy: (H - PH*sc)/2};
    layer.querySelectorAll('.kkrp').forEach(p => { p.style.cssText = `left:${box.ox}px;top:${box.oy}px;width:${PW*sc}px;height:${PH*sc}px`; });
    if(lip) lip.querySelectorAll('.kkrp').forEach(p => { p.style.cssText = `left:${box.ox}px;top:${box.oy}px;width:${PW*sc}px;height:${PH*sc}px`; }); }
  place(); addEventListener('resize', place); glorious();
  const pt = (x, y) => [box.ox + x/100*PW*box.s, box.oy + y/100*PH*box.s];
  return {layer, lip, L, secret: sec,
    stand(){ const b = J.stand || [38, 62, 24, 6], a = pt(b[0], b[1]), c = pt(b[0] + b[2], b[1]); return {left: a[0], right: c[0], top: a[1], floor: pt(0, b[1] + b[3])[1]}; },
    light(i){ const l = L[i]; if(!l || l.on) return false; l.on = true; l.d.classList.add('on', 'flare'); setTimeout(glorious, 1400); return true; },
    at(i){ const l = L[i]; if(!l) return null; const r = l.d.getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2]; },
    lights: () => L.map(l => l.on),
    // a phone sees only the picture's middle: to show the secret place (rooms.json `secret`: its middle, % of the picture's width) the room glides to it, then back
    look(ms){ const x = J.secret; if(!sec || x == null || innerWidth >= innerHeight) return false; const W = innerWidth, cx = box.ox + x/100*PW*box.s;
      if(cx > W*.3 && cx < W*.7) return false; const d = Math.max(box.ox + PW*box.s - W > 0 ? -(box.ox + PW*box.s - W) : 0, Math.min(-box.ox, W/2 - cx));
      const els = [...layer.querySelectorAll('.kkrp')].concat(lip ? [...lip.querySelectorAll('.kkrp')] : []);   /* the pictures move inside their frames (a frame clips) */ els.forEach(e => { e.style.transition = 'transform 1.4s ease-in-out'; e.style.transform = `translateX(${Math.round(d)}px)`; });
      setTimeout(() => els.forEach(e => { e.style.transform = ''; }), ms || 4500); return true; },
    unpaint(){ removeEventListener('resize', place); } };
}
