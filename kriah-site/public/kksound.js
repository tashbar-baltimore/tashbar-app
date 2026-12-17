/* The front door's sound (FRONT-DOOR-AUDIT.md #1): one score in one key (D major), made in code with Web Audio,
   so every sound fits the others. Bells for coins and jewels, a boom + swelling chord + harp sweep for the gate,
   soft notes for taps, and a quiet fountain, birds and a slow warm chord under everything.
   Honours the site's Sound on/off (KriahGame.Sound.muted). */
(function(root){
"use strict";
const D = {D3:146.83,A3:220,D4:293.66,Fs4:369.99,A4:440,B4:493.88,D5:587.33,E5:659.25,Fs5:739.99,A5:880,B5:987.77,D6:1174.66,E6:1318.51,Fs6:1479.98,A6:1760};
const PENTA = [D.D5,D.E5,D.Fs5,D.A5,D.B5,D.D6,D.E6,D.Fs6,D.A6];
let ctx=null, out=null, wet=null, amb=null, ambOn=false, birdT=null, padT=null, rm=null, rmOn=false, crT=null, rpT=null;
const muted = () => root.KriahGame && root.KriahGame.Sound.muted;
function boot(){
  if(ctx) { if(ctx.state==='suspended') ctx.resume(); return ctx; }
  const AC = root.AudioContext || root.webkitAudioContext; if(!AC) return null;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value=-18; comp.ratio.value=3; comp.connect(ctx.destination);
  out = ctx.createGain(); out.gain.value = .55; out.connect(comp);
  // a soft hall: a made-up echo, 2.4 seconds, fading
  const len = ctx.sampleRate*2.4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for(let c=0;c<2;c++){ const d=ir.getChannelData(c); for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3); }
  const conv = ctx.createConvolver(); conv.buffer = ir; wet = ctx.createGain(); wet.gain.value=.45; wet.connect(conv); conv.connect(out);
  return ctx; }
const now = () => ctx.currentTime;
function env(g, t, a, peak, dec){ g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(peak,t+a); g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec); }
function route(node, dry, w){ const a=ctx.createGain(); a.gain.value=dry; node.connect(a); a.connect(out); const b=ctx.createGain(); b.gain.value=w; node.connect(b); b.connect(wet); }
function bell(f, t, vol, dec){ t=t||now(); vol=vol||.22; dec=dec||2.2;
  [[1,1],[2,.32],[3,.14],[4.2,.07],[5.4,.03]].forEach(([m,a])=>{ const o=ctx.createOscillator(), g=ctx.createGain(); o.type='sine'; o.frequency.value=f*m;
    env(g,t,.004,vol*a,dec/Math.sqrt(m)); o.connect(g); route(g,.7,.5); o.start(t); o.stop(t+dec+.1); }); }
function harp(f, t, vol){ t=t||now(); vol=vol||.16; const o=ctx.createOscillator(), lp=ctx.createBiquadFilter(), g=ctx.createGain();
  o.type='triangle'; o.frequency.value=f; lp.type='lowpass'; lp.frequency.setValueAtTime(f*6,t); lp.frequency.exponentialRampToValueAtTime(f*1.5,t+1);
  env(g,t,.003,vol,1.3); o.connect(lp); lp.connect(g); route(g,.6,.6); o.start(t); o.stop(t+1.5); }
function swell(notes, t, dur, vol){ t=t||now(); vol=vol||.05;
  notes.forEach(f=>[-6,0,6].forEach(cents=>{ const o=ctx.createOscillator(), lp=ctx.createBiquadFilter(), g=ctx.createGain();
    o.type='sawtooth'; o.frequency.value=f; o.detune.value=cents; lp.type='lowpass'; lp.Q.value=.7;
    lp.frequency.setValueAtTime(260,t); lp.frequency.exponentialRampToValueAtTime(2400,t+dur*.45); lp.frequency.exponentialRampToValueAtTime(700,t+dur);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+dur*.35); g.gain.setValueAtTime(vol,t+dur*.6); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(lp); lp.connect(g); route(g,.5,.7); o.start(t); o.stop(t+dur+.1); })); }
function boom(t){ t=t||now(); const o=ctx.createOscillator(), g=ctx.createGain(); o.type='sine';
  o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(38,t+.9); env(g,t,.01,.6,1.1); o.connect(g); route(g,.8,.4); o.start(t); o.stop(t+1.3); }
function noise(sec){ const b=ctx.createBuffer(1, ctx.sampleRate*sec, ctx.sampleRate), d=b.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; return b; }
/* a soft footstep on marble: a short low thump of noise, a little different each time */
function step(){ const t=now(), s=ctx.createBufferSource(), lp=ctx.createBiquadFilter(), g=ctx.createGain(); s.buffer=noise(.12);
  lp.type='lowpass'; lp.frequency.value=700+Math.random()*500; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.09+Math.random()*.03,t+.006); g.gain.exponentialRampToValueAtTime(.001,t+.09);
  s.connect(lp); lp.connect(g); g.connect(out); s.start(t); s.stop(t+.12); }
function air(t, from, to, dur, vol){ t=t||now(); const s=ctx.createBufferSource(), bp=ctx.createBiquadFilter(), g=ctx.createGain(); s.buffer=noise(dur+.1);
  bp.type='bandpass'; bp.Q.value=1.2; bp.frequency.setValueAtTime(from,t); bp.frequency.exponentialRampToValueAtTime(to,t+dur);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol||.12,t+dur*.4); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  s.connect(bp); bp.connect(g); route(g,.5,.6); s.start(t); s.stop(t+dur+.1); }
function shimmer(t, n, vol){ t=t||now(); for(let i=0;i<(n||6);i++) bell(PENTA[4+Math.floor(Math.random()*5)], t+i*.07, (vol||.05)*(1-i/(n||6)), 1.2); }

/* the quiet world under everything: fountain water, a bird now and then, a slow warm chord */
function ambience(on){
  if(on===ambOn) return; ambOn=on;
  if(!on){ if(amb){ const a=amb; a.g.gain.setTargetAtTime(0.0001, now(), .5); setTimeout(()=>{ try{ a.s.stop(); }catch(e){} }, 1500); amb=null; } clearTimeout(birdT); clearTimeout(padT); return; }
  if(!boot() || muted()) { ambOn=false; return; }
  const s=ctx.createBufferSource(), bp=ctx.createBiquadFilter(), g=ctx.createGain(); s.buffer=noise(4); s.loop=true;
  bp.type='bandpass'; bp.frequency.value=1800; bp.Q.value=.5; g.gain.setValueAtTime(0.0001,now()); g.gain.exponentialRampToValueAtTime(.022, now()+2);
  s.connect(bp); bp.connect(g); g.connect(out); s.start(); amb={s,g};
  const bird=()=>{ if(!ambOn) return; if(!muted()){ const t=now(), n=2+Math.floor(Math.random()*3), base=2600+Math.random()*900;
      for(let i=0;i<n;i++){ const o=ctx.createOscillator(), gg=ctx.createGain(), tt=t+i*.13; o.type='sine';
        o.frequency.setValueAtTime(base,tt); o.frequency.exponentialRampToValueAtTime(base*1.35,tt+.07); env(gg,tt,.01,.018,.09); o.connect(gg); route(gg,.6,.5); o.start(tt); o.stop(tt+.15); } }
    birdT=setTimeout(bird, 3500+Math.random()*6000); };
  birdT=setTimeout(bird, 2000);
  const CH=[[D.D4,D.Fs4,D.A4],[293.66*4/3,D.B4,D.D5*.98],[D.B4/2*1.0,D.D4,D.Fs4],[D.A3,D.D4*1.0,D.E5/2*1.0]];
  let k=0; const pad=()=>{ if(!ambOn) return; if(!muted()) swell(CH[k++%4], now(), 9, .012); padT=setTimeout(pad, 8000); }; pad();
}

/* the room's own quiet (WORLD-PLAN 1.2: the door closes and the outside sound fades to the room's quiet): a low warm hush, a fire's soft crackle now and then, a slow chord far away */
function roomTone(on){
  if(on===rmOn) return; rmOn=on;
  if(!on){ if(rm){ const a=rm; a.g.gain.setTargetAtTime(0.0001, now(), .5); setTimeout(()=>{ try{ a.s.stop(); }catch(e){} }, 1500); rm=null; } clearTimeout(crT); clearTimeout(rpT); return; }
  if(!boot() || muted()) { rmOn=false; return; }
  const s=ctx.createBufferSource(), lp=ctx.createBiquadFilter(), g=ctx.createGain(); s.buffer=noise(4); s.loop=true;
  lp.type='lowpass'; lp.frequency.value=320; g.gain.setValueAtTime(0.0001,now()); g.gain.exponentialRampToValueAtTime(.03, now()+2.5);
  s.connect(lp); lp.connect(g); g.connect(out); s.start(); rm={s,g};
  const crackle=()=>{ if(!rmOn) return; if(!muted()){ const t=now(), b=ctx.createBufferSource(), bp=ctx.createBiquadFilter(), gg=ctx.createGain(); b.buffer=noise(.04);
      bp.type='bandpass'; bp.frequency.value=1800+Math.random()*2200; bp.Q.value=2; env(gg,t,.002,.012+Math.random()*.012,.03); b.connect(bp); bp.connect(gg); route(gg,.7,.3); b.start(t); }
    crT=setTimeout(crackle, 90+Math.random()*(Math.random()<.2?1400:380)); };
  crT=setTimeout(crackle, 800);
  const CH=[[D.D3*2,D.A3*2,D.D4*1.5],[D.D4,D.Fs4,D.A4]];
  let k=0; const pad=()=>{ if(!rmOn) return; if(!muted()) swell(CH[k++%2], now(), 10, .007); rpT=setTimeout(pad, 11000); }; rpT=setTimeout(pad, 1500);
}

const safe = f => function(){ if(muted() || !boot()) return; try{ f.apply(null, arguments); }catch(e){} };
root.KriahSound = {
  boot,
  ambience: on => { try{ ambience(on); }catch(e){} },
  room: on => { try{ roomTone(on); }catch(e){} },
  tap:   safe(() => harp(D.A5, 0, .08)),
  hover: safe(() => bell(D.D6*2, 0, .012, .4)),
  coin:  safe(i => { bell(PENTA[[0,2,3,5][i%4]], 0, .2); shimmer(now()+.05, 4, .035); air(now(), 900, 4000, .6, .05); }),
  jewel: safe(i => { const f=PENTA[[0,2,3,5][i%4]]*2; bell(f, 0, .16, 2.6); harp(f/2, now()+.02, .1); }),
  open:  safe(() => { const t=now(); boom(t); swell([D.D3,D.A3,D.D4,D.Fs4,D.A4], t+.05, 4.2, .045);
    [D.D4,D.E5/2*2,D.Fs4,D.A4,D.B4,D.D5,D.E5,D.Fs5,D.A5,D.B5,D.D6].forEach((f,i)=>harp(f, t+.35+i*.085, .11)); shimmer(t+1.3, 10, .05); air(t+.1, 300, 2500, 1.6, .09); }),
  choose: safe(() => { bell(D.A5, 0, .12); bell(D.D6, now()+.12, .12); }),
  enter: safe(() => { air(now(), 2500, 400, 1.1, .07); swell([D.D4,D.Fs4,D.A4,D.D5], now(), 2.6, .03); shimmer(now()+.2, 8, .04); }),
  // a big wooden door on its hinges (WORLD-PLAN 1.2): opening, a low creak, a breath of warm air and a soft chord; closing, a soft thud
  door:  safe(open => { const t=now();
    if(open){ const o=ctx.createOscillator(), lp=ctx.createBiquadFilter(), g=ctx.createGain(), lfo=ctx.createOscillator(), lg=ctx.createGain(); o.type='sawtooth';
      o.frequency.setValueAtTime(78,t); o.frequency.linearRampToValueAtTime(64,t+1.1); lfo.frequency.value=23; lg.gain.value=5; lfo.connect(lg); lg.connect(o.frequency);
      lp.type='lowpass'; lp.frequency.value=520; lp.Q.value=4; env(g,t,.18,.035,1.0); o.connect(lp); lp.connect(g); route(g,.7,.3); o.start(t); lfo.start(t); o.stop(t+1.3); lfo.stop(t+1.3);
      air(t+.15, 400, 1600, 1.4, .06); swell([D.D4,D.Fs4,D.A4,D.D5], t+.4, 2.8, .03); shimmer(t+.7, 6, .03); }
    else { const b=ctx.createOscillator(), bg=ctx.createGain(); b.type='sine'; b.frequency.setValueAtTime(90,t); b.frequency.exponentialRampToValueAtTime(45,t+.4); env(bg,t,.01,.22,.45); b.connect(bg); route(bg,.8,.3); b.start(t); b.stop(t+.6);
      const s=ctx.createBufferSource(), lp=ctx.createBiquadFilter(), g=ctx.createGain(); s.buffer=noise(.3); lp.type='lowpass'; lp.frequency.value=260;
      env(g,t,.005,.25,.22); s.connect(lp); lp.connect(g); route(g,.8,.25); s.start(t); } }),
  step:  safe(() => step()),
  word:  safe(() => harp(D.D5*[1,1.122,1.26,1.5][Math.floor(Math.random()*4)], 0, .025))
};
})(window);
