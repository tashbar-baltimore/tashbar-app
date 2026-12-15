/* Kriyah Kingdom: recording a child reading one item aloud.
   Only used when his parent turned recording on. One short clip per item:
   it starts when the item is shown and stops when the adult taps the answer. */
(function(root){
"use strict";
const MAX_MS = 20000;   // a clip longer than this is not kept
const Voice = {
  stream: null, rec: null, chunks: [], item: null, t0: 0, timer: null, on: false,
  supported(){ return !!(root.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && root.MediaRecorder); },
  async enable(){
    if(this.stream) return true; if(!this.supported()) return false;
    try{ this.stream = await navigator.mediaDevices.getUserMedia({audio:{channelCount:1, echoCancellation:true, noiseSuppression:true}}); return true; }
    catch(e){ return false; }
  },
  start(item){
    this.cancel(); if(!this.on || !this.stream) return;
    const mime = ['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(m=>MediaRecorder.isTypeSupported(m)) || '';
    this.chunks = []; this.item = item; this.t0 = Date.now();
    this.rec = new MediaRecorder(this.stream, mime ? {mimeType:mime, audioBitsPerSecond:24000} : {});
    this.rec.ondataavailable = e => { if(e.data && e.data.size) this.chunks.push(e.data); };
    this.rec.start(); this.timer = setTimeout(()=>this.cancel(), MAX_MS);
  },
  /* stops the clip; gives {blob, ms, item, type} or null */
  stop(){
    clearTimeout(this.timer); const r = this.rec, item = this.item, chunks = this.chunks, t0 = this.t0; this.rec = null;
    if(!r || r.state === 'inactive') return Promise.resolve(null);
    return new Promise(res=>{ r.onstop = () => { const type = (r.mimeType||'audio/webm').split(';')[0], blob = new Blob(chunks, {type});
      res(blob.size ? {blob, ms:Date.now()-t0, item, type} : null); }; r.stop(); });
  },
  cancel(){ clearTimeout(this.timer); if(this.rec && this.rec.state !== 'inactive'){ this.rec.onstop = null; try{ this.rec.stop(); }catch(e){} } this.rec = null; },
  off(){ this.cancel(); if(this.stream) this.stream.getTracks().forEach(t=>t.stop()); this.stream = null; this.on = false; }
};
root.KriahVoice = Voice;
})(typeof self !== 'undefined' ? self : this);
