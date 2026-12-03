import { CK } from './check.js';
// Every sound made in code (WebAudio, one AudioContext): footsteps, doors, wind, chimes, the storm and a music loop for each world.
// Hebrew sounds are NEVER made here: they are only the rebbe's recordings (clips), played through the same context when they exist.
export const AU = {
  ctx: null, master: null, fx: null, music: null, muted: false, on: false, timer: null, step: 0, next: 0, wid: 'W1', calm: false, gold: false, BUF: {},
  init() {
    if (this.ctx) return;
    try { const C = window.AudioContext || window.webkitAudioContext; this.ctx = new C(); this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
      this.music = this.ctx.createGain(); this.music.gain.value = 0.055; this.music.connect(this.master); this.fx = this.ctx.createGain(); this.fx.gain.value = 0.55; this.fx.connect(this.master); this.mute(this.muted);
    } catch (e) { this.ctx = null; }
  },
  /* the school's shared sound library (art/sounds/sfx-*, Kenney.nl CC0; the same sounds as the app's button system, TLK.sfx in src/UiKit.html):
     handed in by the app like the rebbe's clips. Each moment tries the library first; the sounds made in code are only the fallback. */
  LIB: { right: [['sfx-right-1', 'sfx-right-2', 'sfx-right-3', 'sfx-right-4'], 0.55], combo: [['sfx-combo-1', 'sfx-combo-2', 'sfx-combo-3'], 0.5],
    wrong: [['sfx-wrong-1', 'sfx-wrong-2', 'sfx-wrong-3'], 0.4], coin: [['sfx-coin-1', 'sfx-coin-2', 'sfx-coin-3', 'sfx-coin-stack-1', 'sfx-coin-stack-2'], 0.45],
    done: [['sfx-done-1', 'sfx-done-2', 'sfx-done-3', 'sfx-done-4'], 0.55], level: [['sfx-level-1', 'sfx-level-2'], 0.5], star: [['sfx-star-1', 'sfx-star-2', 'sfx-star-3'], 0.45],
    badge: [['sfx-badge-1', 'sfx-badge-2'], 0.5], streak: [['sfx-streak-1', 'sfx-streak-2'], 0.5], tap: [['sfx-tap-1', 'sfx-tap-2', 'sfx-tap-3'], 0.45],
    sayDone: [['sfx-say-congratulations', 'sfx-say-mission-completed', 'sfx-say-objective-achieved'], 0.6], sayStreak: [['sfx-say-power-up'], 0.6] },
  libFiles() { const a = []; Object.keys(this.LIB).forEach((k) => this.LIB[k][0].forEach((f) => { if (a.indexOf(f) < 0) a.push(f); })); return a; },
  lib(name, at) { const e = this.LIB[name]; if (!e || !this.ctx || this.muted) return false; const got = e[0].filter((f) => this.BUF[f]); if (!got.length) return false;
    try { const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = this.BUF[got[Math.floor(Math.random() * got.length)]]; g.gain.value = e[1]; s.connect(g); g.connect(this.fx); s.start(c.currentTime + (at || 0)); return true; } catch (er) { return false; } },
  /* iPhone and iPad: the ringer switch on silent mutes game sound (WebAudio) unless the page plays like a video. Newer Safari: audioSession 'playback';
     older: a silent looping <audio> started on his first tap does the same. So the rebbe's letter names are heard even on silent (HoS 2026-12-02). */
  unlock() { if (this.unlocked) return; this.unlocked = true;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* not there */ }
    try { const n = 800, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => { for (let i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i); };
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44);
      let bin = ''; b.forEach((x) => { bin += String.fromCharCode(x); }); const el = new Audio('data:audio/wav;base64,' + btoa(bin)); el.loop = true; el.volume = 0.01; el.setAttribute('playsinline', ''); const p = el.play(); if (p && p.catch) p.catch(() => {}); this.silentEl = el; } catch (e) { /* fine */ } },
  resume() { this.unlock(); try { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); } catch (e) { /* fine */ } },
  mute(m) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 1; },
  tone(f, at, dur, vol, type, dest) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime + (at || 0), o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0005, t + dur); o.connect(g); g.connect(dest || this.fx); o.start(t); o.stop(t + dur + 0.05); },
  nz(sec) { const c = this.ctx; this.nb = this.nb || {}; const k = Math.round(sec * 10); if (this.nb[k]) return this.nb[k]; const n = Math.max(1, Math.floor(c.sampleRate * sec)), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return (this.nb[k] = b); },
  noise(sec, type, f0, f1, vol, at, dest) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime + (at || 0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nz(sec); f.type = type; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + sec);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.04, sec * 0.2)); g.gain.exponentialRampToValueAtTime(0.0005, t + sec); s.connect(f); f.connect(g); g.connect(dest || this.fx); s.start(t); s.stop(t + sec + 0.05); },
  /* a right door: a bright chime on a soft low thump, higher with each one in a row */
  hit(k) { if (this.lib('right')) { if (k >= 3 && k % 3 === 0) this.lib('combo', 0.12); return; } const b = Math.pow(2, Math.min(k || 0, 8) / 24); this.tone(110, 0, 0.18, 0.22); [880, 1320, 1760, 2637].forEach((f, i) => this.tone(f * b, i * 0.05, 0.35 + i * 0.08, 0.18 - i * 0.035)); this.noise(0.5, 'highpass', 6000, 9000, 0.05, 0.04); },
  chime() { if (this.lib('star')) return; this.tone(880, 0, 0.25, 0.2); this.tone(1320, 0.07, 0.35, 0.16); this.tone(1760, 0.14, 0.4, 0.1); },
  orb(k) { const f = 880 * Math.pow(2, (Math.min(k, 9) * 2) / 12); this.tone(f, 0, 0.12, 0.08); this.tone(f * 1.5, 0.04, 0.16, 0.05); },
  footstep(k) { this.noise(0.06, 'bandpass', 900 + (k % 2) * 260, 480, 0.045); },
  plank(k) { this.tone(160 + (k % 2) * 25, 0, 0.08, 0.06, 'triangle'); this.noise(0.05, 'bandpass', 700, 400, 0.04); },
  hoof(k) { this.tone(95 + (k % 2) * 15, 0, 0.09, 0.12); this.noise(0.05, 'bandpass', 1600, 900, 0.04); },
  whoosh() { this.noise(0.2, 'bandpass', 1800, 700, 0.1); },
  jump() { this.tone(392, 0, 0.16, 0.09, 'triangle'); this.tone(587, 0.05, 0.16, 0.06, 'triangle'); },
  land() { this.noise(0.12, 'lowpass', 900, 200, 0.12); },
  /* an old door swinging on its hinges */
  creak() { if (!this.ctx) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(140, t); o.frequency.linearRampToValueAtTime(260, t + 0.25); o.frequency.linearRampToValueAtTime(190, t + 0.5);
    f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 6; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.55); o.connect(f); f.connect(g); g.connect(this.fx); o.start(t); o.stop(t + 0.6); },
  /* a wrong door: a soft thud and sand (never a buzzer) */
  thud() { this.noise(0.35, 'lowpass', 500, 120, 0.4); if (!this.ctx) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.3); g.gain.setValueAtTime(0.4, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35); o.connect(g); g.connect(this.fx); o.start(t); o.stop(t + 0.4); },
  sand() { this.noise(0.7, 'bandpass', 2400, 500, 0.12); },
  slam() { this.noise(0.2, 'lowpass', 700, 150, 0.3); this.tone(80, 0, 0.2, 0.2); },
  rumble() { this.noise(1.1, 'lowpass', 300, 80, 0.25); },
  chest() { this.creak(); if (this.lib('coin', 0.25)) return; [1047, 1568, 2093].forEach((f, i) => this.tone(f, 0.25 + i * 0.07, 0.4, 0.11)); },
  fanfare() { if (this.lib('level')) return; [0, 4, 7, 12, 7, 12, 16, 19].forEach((s, i) => this.tone(392 * Math.pow(2, s / 12), i * 0.11, 0.7, 0.12, 'triangle')); },
  goldRush() { [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, i * 0.08, 0.4, 0.12, 'triangle')); this.noise(1.2, 'highpass', 4000, 12000, 0.05, 0.1); this.tone(65, 0, 0.6, 0.22); },
  click() { if (this.lib('tap')) return; this.tone(1200, 0, 0.04, 0.05, 'triangle'); },
  /* the wind is always there; louder as the storm closes in */
  wind(lvl) { if (!this.ctx) return; const c = this.ctx; if (!this.wn) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nz(2); s.loop = true; f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 0.7; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(this.fx); s.start(); this.wn = { f, g }; }
    const t = c.currentTime; this.wn.g.gain.setTargetAtTime(0.01 + 0.14 * lvl * lvl, t, 0.3); this.wn.f.frequency.setTargetAtTime(380 + 900 * lvl + 120 * Math.sin(t * 0.7), t, 0.3); },
  windOff() { if (this.wn && this.ctx) this.wn.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2); },
  /* the big moments' running sounds: the boulder's rumble, sand hissing under his feet on the dune slide, the waterfall's roar */
  LOOPS: { rumble: ['lowpass', 150, 1.2], hiss: ['bandpass', 2800, 0.7], roar: ['bandpass', 650, 0.45] },
  loop(name, vol) { if (!this.ctx) { if (!vol) return; this.init(); if (!this.ctx) return; } const c = this.ctx; this.lp = this.lp || {}; let L = this.lp[name];
    if (!L) { if (!vol) return; const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), d = this.LOOPS[name]; s.buffer = this.nz(2); s.loop = true; f.type = d[0]; f.frequency.value = d[1]; f.Q.value = d[2]; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(this.fx); s.start(); L = this.lp[name] = { g }; }
    L.g.gain.setTargetAtTime(vol || 0, c.currentTime, 0.25); },
  loopsOff() { Object.keys(this.lp || {}).forEach((k) => this.loop(k, 0)); },
  /* the boulder smashes at the end of the canyon */
  crash() { this.noise(1.6, 'lowpass', 900, 60, 0.6); this.tone(55, 0, 0.9, 0.4); this.tone(38, 0.05, 1.2, 0.35); this.noise(0.5, 'bandpass', 2200, 600, 0.2, 0.08); },
  /* into the pool */
  splash() { this.noise(0.6, 'highpass', 1800, 5000, 0.3); this.noise(0.9, 'bandpass', 900, 300, 0.2, 0.05); [0, 1, 2, 3].forEach((i) => this.tone(500 + i * 170 + Math.random() * 80, 0.15 + i * 0.07, 0.12, 0.05, 'sine')); },
  leap() { this.noise(0.5, 'bandpass', 600, 2400, 0.12); this.tone(330, 0, 0.3, 0.07, 'triangle'); this.tone(494, 0.08, 0.4, 0.06, 'triangle'); },
  /* the right door on the night run blazes up */
  blaze() { this.noise(0.9, 'highpass', 3000, 9000, 0.08); [523, 784, 1047, 1568, 2093].forEach((f, i) => this.tone(f, i * 0.05, 0.6, 0.1)); this.tone(98, 0, 0.6, 0.2); },
  /* the Great Gate swings open: a deep groan of old wood and a low boom */
  gateOpen() { if (!this.ctx) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(60, t); o.frequency.linearRampToValueAtTime(95, t + 0.9); o.frequency.linearRampToValueAtTime(70, t + 1.4);
    f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 5; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.2); g.gain.exponentialRampToValueAtTime(0.0005, t + 1.5); o.connect(f); f.connect(g); g.connect(this.fx); o.start(t); o.stop(t + 1.6);
    this.tone(49, 0, 1.4, 0.3); this.noise(1.4, 'lowpass', 400, 80, 0.2); this.goldRush(); },
  /* friends cheering: bright rising shouts and claps (no words) */
  cheer() { for (let i = 0; i < 14; i++) this.noise(0.04, 'bandpass', 1500 + Math.random() * 900, 1200, 0.1, i * 0.09 + Math.random() * 0.04);
    [0, 0.3].forEach((d) => { [392, 494, 587].forEach((f, i) => { if (!this.ctx) return; const c = this.ctx, t = c.currentTime + d + i * 0.02, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 1.5, t + 0.35);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.5); o.connect(g); g.connect(this.fx); o.start(t); o.stop(t + 0.55); }); }); },
  /* water pouring into a jar: bubbles rising in pitch as it fills */
  fill(k) { for (let i = 0; i < 9; i++) this.tone(260 + k * 60 + i * 45 + Math.random() * 30, i * 0.09, 0.08, 0.05, 'sine'); this.noise(0.9, 'bandpass', 900, 1400, 0.06); },
  lantern() { [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, i * 0.09, 0.8, 0.1)); this.noise(0.8, 'highpass', 5000, 10000, 0.04, 0.1); },
  cricket() { for (let i = 0; i < 3; i++) this.tone(4200 + Math.random() * 300, i * 0.06, 0.04, 0.012, 'sine'); },
  /* a recorded clip (the rebbe's voice), if it is here.
     One voice at a time: a clip waits for the one playing to end (never two sounds on top of each other), except a new gate's sound (o.cut), which plays at once (HoS 2026-12-03: "the sound is behind the runner"); o.fresh = skip it if this same clip began less than that many seconds ago. */
  clip(name, o) { const b = this.BUF[name]; if (!b || !this.ctx || this.muted) return false; const c = this.ctx, now = c.currentTime;
    if (o && o.fresh && this.lastClip === name && now - this.lastAt < o.fresh) return true;
    if (o && o.cut && this.cur) { try { this.cur.stop(); } catch (e) { /* ended */ } this.clipEnd = 0; }   /* the new gate's sound never waits: it cuts the old one short */
    try { const s = c.createBufferSource(), at = Math.max(now, (this.clipEnd || 0) + 0.25); s.buffer = b; s.connect(this.master); s.start(at); this.cur = s; this.clipEnd = at + b.duration; this.lastClip = name; this.lastAt = at; CK.add('clip', { name, at: +(CK.now() + at - now).toFixed(2), dur: +b.duration.toFixed(2), cut: !!(o && o.cut) }); return true; } catch (e) { return false; } },
  clipLeft() { return this.ctx && this.clipEnd ? Math.max(0, this.clipEnd - this.ctx.currentTime) : 0; },
  decode(name, buf) { this.init(); if (!this.ctx) return; try { const p = this.ctx.decodeAudioData(buf, (b) => { this.BUF[name] = b; }, () => {}); if (p && p.catch) p.catch(() => {}); } catch (e) { /* missing */ } },
  /* MUSIC: each world its own tune (pad, bass, soft drum, melody); the Gold Rush and the Great Gate lift the key and the beat */
  TUNES: { W1: { base: 130.8, beat: 0.42, sc: [0, 2, 4, 7, 9, 12, 9, 7], ch: [0, 0, 5, 7] }, W2: { base: 146.8, beat: 0.38, sc: [0, 3, 5, 7, 10, 12, 10, 7], ch: [0, 0, 5, 3] },
    W3: { base: 123.5, beat: 0.4, sc: [0, 2, 5, 7, 9, 12, 9, 5], ch: [0, 5, 7, 5] }, W4: { base: 138.6, beat: 0.4, sc: [0, 2, 3, 7, 8, 12, 8, 7], ch: [0, 0, 8, 7] },
    W5: { base: 155.6, beat: 0.44, sc: [0, 2, 4, 7, 11, 12, 11, 7], ch: [0, 5, 0, 7] }, W6: { base: 116.5, beat: 0.48, sc: [0, 2, 4, 7, 9, 12, 14, 12], ch: [0, 9, 5, 7] } },
  play(wid, calm) { this.init(); this.wid = wid || 'W1'; this.calm = !!calm; if (!this.ctx || this.on) return; this.on = true; this.step = 0; this.next = this.ctx.currentTime + 0.1; this.timer = setInterval(() => this.sched(), 120); },
  stop() { this.on = false; if (this.timer) { clearInterval(this.timer); this.timer = null; } },
  sched() { const c = this.ctx; if (!c) return; const T = this.TUNES[this.wid] || this.TUNES.W1, calm = this.calm, gold = this.gold, beat = (calm ? 0.62 : T.beat) * (gold ? 0.86 : 1), up = gold ? 2 : 0, m = this.music;
    while (this.next < c.currentTime + 0.3) { const k = this.step % 32, root = T.ch[Math.floor(k / 8) % 4] + up, at = this.next - c.currentTime, r = Math.pow(2, root / 12);
      if (k % 8 === 0) [0, 4, 7].forEach((st) => this.tone(T.base * Math.pow(2, (root + st) / 12), at, beat * 7.5, 0.15, 'sine', m));
      if (!calm && k % 2 === 0) this.tone(T.base / 2 * r * (k % 4 === 2 ? 1.5 : 1), at, beat * 1.6, 0.24, 'triangle', m);
      if (!calm && k % 4 === 0) this.tone(70, at, 0.16, 0.45, 'sine', m);
      if (!calm && k % 2 === 1) this.noise(0.05, 'highpass', 7000, 9000, gold ? 0.15 : 0.08, at, m);
      if (!calm || k % 2 === 0) this.tone(T.base * 2 * Math.pow(2, (T.sc[(k * 3 + root) % T.sc.length] + root) / 12), at, beat * 1.6, 0.2, 'triangle', m);
      if (!calm && k % 8 === 6) this.tone(T.base * 4 * Math.pow(2, (T.sc[(k + 2) % T.sc.length] + root) / 12), at, beat * 2.2, 0.07, 'sine', m);
      this.next += beat; this.step++; } },
};
