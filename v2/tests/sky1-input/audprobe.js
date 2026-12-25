/* REV-SKY-AV probe (Enterprise session_01JPKZXDSYPw7HZBdZUg2t7c, docs/v2-all/handoffs/rev-sky-av/audprobe.js), copied unchanged below this line: every real
   AudioBufferSourceNode.start with its file, every __aud.event, and the level reaching the speakers (analyser before the destination, 25 ms). */
(() => {
  const P = window.__ap = { starts: [], ev: [], lvl: [], dests: 0, fails: [] }; const tags = new WeakMap(), names = new WeakMap();
  const of = window.fetch; window.fetch = function (u, ...a) { return of.call(this, u, ...a).then((r) => { if (!r.ok) P.fails.push(String(u) + ' ' + r.status); const ab = r.arrayBuffer.bind(r); r.arrayBuffer = () => ab().then((x) => { tags.set(x, String(u)); return x; }); return r; }, (e) => { P.fails.push(String(u) + ' ' + e); throw e; }); };
  const dd = BaseAudioContext.prototype.decodeAudioData; BaseAudioContext.prototype.decodeAudioData = function (ab, ...r) { const n = tags.get(ab); return dd.call(this, ab, ...r).then((b) => { if (n) names.set(b, n.split('/').pop()); return b; }, (e) => { P.fails.push('decode ' + n + ' ' + e); throw e; }); };
  const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { P.starts.push({ t: performance.now(), f: this.buffer ? names.get(this.buffer) || '?' : 'none', loop: this.loop, st: this.context.state }); return st.apply(this, a); };
  const cn = AudioNode.prototype.connect; AudioNode.prototype.connect = function (d, ...r) {
    if (d instanceof AudioDestinationNode) { const c = this.context; if (!P.an) { P.an = c.createAnalyser(); P.an.fftSize = 2048; cn.call(P.an, d); const buf = new Float32Array(2048);
        setInterval(() => { P.an.getFloatTimeDomainData(buf); let s = 0, pk = 0; for (const v of buf) { s += v * v; pk = Math.max(pk, Math.abs(v)); } P.lvl.push([Math.round(performance.now()), +Math.sqrt(s / 2048).toFixed(4), +pk.toFixed(4), c.state[0]]); if (P.lvl.length > 40000) P.lvl.shift(); }, 25); }
      P.dests++; cn.call(this, P.an); return d; }
    return cn.call(this, d, ...r); };
  const iv = setInterval(() => { const A = window.__aud; if (A && !A.__w) { A.__w = 1; const e0 = A.event; A.event = function (n, i) { P.ev.push({ t: performance.now(), e: n, talk: (() => { try { return speechSynthesis.speaking; } catch (x) { return null; } })() }); return e0.call(this, n, i); }; clearInterval(iv); } }, 50);
})();
