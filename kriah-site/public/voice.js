/* Kriyah Kingdom: recording a child reading one item aloud.
   Recording only on a signed-in copy, and only when his parent or guardian said yes to recording (STEP 4, Meir 2026-12-22:
   keep is set from his record by app.js; without it the microphone still listens, but nothing is recorded). The level meter (level, hear, pulse) only measures loudness and saves nothing.
   One short clip per item:
   it starts when the item is shown and stops when the adult taps the answer. */
(function(root){
"use strict";
const MAX_MS = 20000;   // a clip longer than this is not kept
const Voice = {
  stream: null, rec: null, chunks: [], item: null, t0: 0, timer: null, on: false, keep: false, why: '',
  supported(){ return !!(root.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && root.MediaRecorder); },
  async enable(){
    if(this.stream) return true; if(!this.supported()){ this.why = 'unsupported'; return false; }
    try{ this.stream = await navigator.mediaDevices.getUserMedia({audio:{channelCount:1, echoCancellation:true, noiseSuppression:true}}); this.why = ''; return true; }
    catch(e){ const n = e && e.name;   // why: the grown-up sees the matching way to fix it (app-door.js micHelp)
      this.why = n==='NotFoundError' || n==='OverconstrainedError' ? 'none' : n==='NotReadableError' || n==='AbortError' ? 'busy' : 'blocked'; return false; }
  },
  start(item){
    this.cancel(); if(!this.on || !this.keep || !this.stream) return;   // no yes to recording: nothing is recorded
    const mime = ['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(m=>MediaRecorder.isTypeSupported(m)) || '';
    this.chunks = []; this.item = item; this.t0 = Date.now();
    this.rec = new MediaRecorder(this.stream, mime ? {mimeType:mime, audioBitsPerSecond:24000} : {});
    this.rec.ondataavailable = e => { if(e.data && e.data.size) this.chunks.push(e.data); };
    this.rec.start(); this.timer = setTimeout(()=>this.cancel(), MAX_MS); this.talkWatch();
  },
  /* while a clip records, note WHEN someone is talking (loudness only; nothing else is kept): [start, end, start, end ...] in ms.
     A grown-up often talks him into reading while the card is up ("Come on, look at it ..."), so the clip holds chatter too.
     His reading is almost always the LAST stretch of talk before the grown-up taps; training uses these times to cut it out
     and to skip clips with too much talk (kriah LISTENER-PLAN, step 3). */
  talkWatch(){ clearInterval(this.vt); const t0 = this.t0, segs = this.talk = []; let floor = 1, cur = -1, lastOn = 0;
    this.vt = setInterval(() => { if(!this.rec){ clearInterval(this.vt); return; } const t = Date.now()-t0, lv = this.level();
      floor = Math.min(floor * 1.02 + .0002, Math.max(lv, .001));   // the room's own noise: follows the quiet moments
      const on = lv > Math.max(.012, floor * 3) && !(root.KKSay && KKSay.busy && KKSay.busy());   // the General's own voice from the speakers is never taken for talk
      if(on){ if(cur < 0) cur = t; lastOn = t; }
      else if(cur >= 0 && t - lastOn > 300){ if(lastOn - cur >= 120) segs.push(cur, lastOn); cur = -1; } }, 50);
    this.talkEnd = () => { clearInterval(this.vt); if(cur >= 0 && lastOn - cur >= 120) segs.push(cur, lastOn); cur = -1; return segs.slice(-24); }; },
  /* stops the clip; gives {blob, ms, item, type} or null */
  stop(){
    clearTimeout(this.timer); const r = this.rec, item = this.item, chunks = this.chunks, t0 = this.t0; this.rec = null;
    if(!r || r.state === 'inactive') return Promise.resolve(null);
    return new Promise(res=>{ r.onstop = () => { const type = (r.mimeType||'audio/webm').split(';')[0], blob = new Blob(chunks, {type});
      const talk = this.talkEnd ? this.talkEnd() : []; res(blob.size ? {blob, ms:Date.now()-t0, item, type, talk} : null); }; r.stop(); });
  },
  cancel(){ clearTimeout(this.timer); clearInterval(this.vt); if(this.rec && this.rec.state !== 'inactive'){ this.rec.onstop = null; try{ this.rec.stop(); }catch(e){} } this.rec = null; },
  /* how loud the microphone is right now, 0 when off (an analyser on the same stream; nothing is saved by this) */
  level(){
    if(!this.stream) return 0;
    if(this.anFor !== this.stream){ try{ const AC = root.AudioContext || root.webkitAudioContext; this.ac = this.ac || new AC();
        const src = this.ac.createMediaStreamSource(this.stream); this.an = this.ac.createAnalyser(); this.an.fftSize = 1024; src.connect(this.an);
        this.buf = new Float32Array(this.an.fftSize); this.anFor = this.stream; }catch(e){ return 0; } }
    if(this.ac.state === 'suspended') this.ac.resume();
    this.an.getFloatTimeDomainData(this.buf); let s = 0; for(let i=0;i<this.buf.length;i++) s += this.buf[i]*this.buf[i];
    return Math.sqrt(s/this.buf.length);
  },
  /* listen until a voice is heard: onLevel(0..1) every frame, onHeard() once a voice lasts ms; gives a stop function */
  hear(onLevel, onHeard, ms){
    ms = ms || 200; let on = true, acc = 0, floor = .004, last = performance.now();
    const f = t => { if(!on) return; const dt = Math.min(100, t-last); last = t; const lv = this.level();
      floor = lv < floor ? lv : floor + (lv-floor)*.002; const thr = Math.max(.02, floor*3);
      if(onLevel) onLevel(Math.min(1, lv/.12));
      acc = lv > thr ? acc + dt : Math.max(0, acc - dt*.05);   // a voice in pieces still adds up; a single click does not
      if(acc >= ms){ on = false; if(onLevel) onLevel(0); return onHeard(); }
      requestAnimationFrame(f); };
    requestAnimationFrame(f); return () => { on = false; };
  },
  /* keep el's --lv at the microphone's level while el is on the screen (the glowing microphone) */
  pulse(el){ const f = () => { if(!el.isConnected) return; el.style.setProperty('--lv', Math.min(1, this.level()/.12).toFixed(2)); requestAnimationFrame(f); }; requestAnimationFrame(f); },
  /* call lost() if the microphone is switched off or taken away */
  watch(lost){
    if(!this.stream) return; this.stream.getAudioTracks().forEach(t => { t.onended = () => { this.why = 'gone'; lost(); }; });
    try{ navigator.permissions.query({name:'microphone'}).then(p => { p.onchange = () => { if(p.state !== 'granted'){ this.why = 'blocked'; lost(); } }; }, ()=>{}); }catch(e){}
  },
  off(){ this.cancel(); if(this.stream) this.stream.getTracks().forEach(t=>t.stop()); this.stream = null; this.on = false; }
};
root.KriahVoice = Voice;
})(typeof self !== 'undefined' ? self : this);
