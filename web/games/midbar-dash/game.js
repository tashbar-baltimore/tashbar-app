/* Midbar Dash: the game (MIDBAR-DASH prompt, PARTS 1, 2, 4). The boy runs down a three-lane path through the midbar; every gate is a
   reading act. The learning rules live in learn.js, the content in data.js. This file draws and plays.
   - PixiJS draws the running scene and its gates (and only those). Every menu, card and button outside the scene is the app's button kit
     (kit.js = src/UiKit.html, window.TLK): one main button per screen, icon or words.
   - ONE voice at a time: Hebrew sounds are only the rebbe's recordings (Web Audio, one context, each clip decoded once); English lines go
     to the app's teacher voice in the parent page, and the next line waits until the last one ended.
   - Nothing covers the gate or the symbols; one celebration at a time; a miss never ends the run and never takes points away.
   - Runs in a sealed frame: it talks to the app only by postMessage (progress, evidence, English lines, recorded clips, close).
   No line spoken or written to the boy is longer than 12 words (T below; tests/lib/midbardash.js checks it). */
(function () {
  'use strict';
  var D = window.MD_DATA, LE = window.MD_LEARN, K = window.TLK, PX = window.PIXI;
  function fail(why) { try { document.getElementById('ui').innerHTML = '<div class="md-cover"><p class="md-line">Something did not load. Please close and try again.</p></div>'; } catch (e) {} post({ t: 'fail', why: String(why) }); }
  if (!D || !LE || !K || !PX) { fail('missing part: ' + [!D && 'data', !LE && 'learn', !K && 'kit', !PX && 'pixi'].filter(Boolean).join(',')); return; }

  /* ---------------- every line the boy reads or hears in English (12 words or fewer each) ---------------- */
  var T = {
    title: 'Pick your runner, then press Start.',
    titleCalm: 'Calm run is on. Press Start when you are ready.',
    place: 'Let’s find your starting spot! Run through the right ones.',
    placed: 'Great! Here is where you start.',
    meet: 'Meet a new sound. Listen, say it, then trace it.',
    meetL: 'Meet a new letter. Listen, say it, then trace it.',
    say: 'Say it with me!',
    trace: 'Trace it with your finger.',
    traced: 'Beautiful! Press Next.',
    hear: 'Listen. Run through the one you hear.',
    look: 'Run through the one that matches.',
    name: 'Run to its name.',
    build: 'Build what you hear, piece by piece.',
    warm: 'Warm-up!',
    run: 'Here we go!',
    gold: 'Gold Rush!',
    again: 'Let’s look again.',
    reteach: 'Let’s meet this one again, nice and calm.',
    focusGo: 'Pick a lane, then press Go.',
    focusBreak: 'Great focus! Take a breath.',
    end: 'Great run! Tap a sound to hear it again.',
    teach: 'Teach it back: drag each one to its match.',
    taught: 'You taught it back!',
    map: 'Pick a level. Stars show what you know.',
    soon: 'Coming soon',
    locked: 'Opens at two stars',
    jump: 'Jump for the stars!'
  };
  var WORDS = K.WORDS || {};

  /* ---------------- talking to the app (the parent page) ---------------- */
  var parentOk = window.parent && window.parent !== window;
  function post(m) { m.dash = 1; try { if (parentOk) window.parent.postMessage(m, '*'); } catch (e) {} }
  var S = { p: LE.fresh(), test: true, sound: true, reduce: false, focus: false, staffFocus: false, mastered: [], grade: '', inited: false, clips: {}, lost: {}, screen: 'boot', stand: true };
  var spokeWait = {}, sayId = 0;
  window.addEventListener('message', function (e) {
    if (parentOk && e.source !== window.parent) return; var d = e.data; if (!d || d.dash !== 1) return;
    if (d.t === 'init' && !S.inited) { S.inited = true; S.stand = false; S.p = LE.load(d.p); S.test = !!d.test; S.sound = d.sound !== false; S.reduce = !!d.reduce;
      S.staffFocus = !!d.focus; S.focus = S.staffFocus || !!S.p.fm; S.mastered = Array.isArray(d.mastered) ? d.mastered.filter(function (x) { return /^LK\.KRI\./.test(x); }) : []; S.grade = d.grade; boot(); }
    else if (d.t === 'spoke' && spokeWait[d.id]) { var f = spokeWait[d.id]; delete spokeWait[d.id]; f(); }
    else if (d.t === 'clip' && typeof d.name === 'string') { if (d.buf) decode(d.name, d.buf); else S.lost[d.name] = 1; }
    else if (d.t === 'pic' && typeof d.name === 'string') { gotPic(d.name, d.buf); }
    else if (d.t === 'sound') { S.sound = !!d.on; AU.mute(!S.sound); toolsDraw(); }
  });
  post({ t: 'hello' });
  setTimeout(function () { if (!S.inited) { S.inited = true; S.stand = true; boot(); } }, parentOk ? 2500 : 50);   /* opened on its own (a preview): play silent, save nothing */

  /* ---------------- sound: one AudioContext, clips decoded once, effects and music made in code ---------------- */
  var AU = { ctx: null, master: null, music: null, fx: null, muted: false, timer: null, step: 0, next: 0, on: false,
    init: function () { if (this.ctx) return; try { var C = window.AudioContext || window.webkitAudioContext; this.ctx = new C(); this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
      this.music = this.ctx.createGain(); this.music.gain.value = 0.05; this.music.connect(this.master); this.fx = this.ctx.createGain(); this.fx.gain.value = 0.5; this.fx.connect(this.master); this.mute(!S.sound); } catch (e) { this.ctx = null; } },
    resume: function () { try { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); } catch (e) {} },
    mute: function (m) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 1; },
    tone: function (f, at, dur, vol, type, dest) { if (!this.ctx) return; var c = this.ctx, t = c.currentTime + (at || 0), o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0005, t + dur); o.connect(g); g.connect(dest || this.fx); o.start(t); o.stop(t + dur + 0.05); },
    chime: function () { this.tone(880, 0, 0.25, 0.22); this.tone(1320, 0.07, 0.35, 0.18); this.tone(1760, 0.14, 0.4, 0.1); },
    thud: function () { this.tone(140, 0, 0.22, 0.25, 'sine'); this.tone(90, 0.02, 0.25, 0.2, 'triangle'); },
    whoosh: function () { if (!this.ctx) return; var c = this.ctx, n = Math.floor(c.sampleRate * 0.18), b = this.noise || (this.noise = c.createBuffer(1, n, c.sampleRate)); if (!this.noiseMade) { var d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n); this.noiseMade = 1; }
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = 900; g.gain.value = 0.12; s.connect(f); f.connect(g); g.connect(this.fx); s.start(); },
    rise: function (k) { var b = 523 * Math.pow(2, Math.min(k, 8) / 12); this.tone(b, 0, 0.15, 0.12, 'triangle'); this.tone(b * 1.5, 0.08, 0.2, 0.1, 'triangle'); },
    sparkle: function () { this.tone(1568, 0, 0.12, 0.08); this.tone(2093, 0.05, 0.16, 0.06); },
    fanfare: function () { var self = this; [523, 659, 784, 1047].forEach(function (f, i) { self.tone(f, i * 0.1, 0.3, 0.14, 'triangle'); }); },
    /* gentle music with no words: a soft pad and a slow pentatonic tune, scheduled a moment ahead (one timer, only while running) */
    play: function (calm) { this.init(); if (!this.ctx || this.on) return; this.on = true; this.calm = !!calm; this.step = 0; this.next = this.ctx.currentTime + 0.1; var self = this; this.timer = setInterval(function () { self.sched(); }, 120); },
    stop: function () { this.on = false; if (this.timer) { clearInterval(this.timer); this.timer = null; } },
    sched: function () { var c = this.ctx; if (!c) return; var beat = this.calm ? 0.62 : 0.42, P = [0, 2, 4, 7, 9, 12, 9, 7], R = [261.6, 293.7, 329.6, 392, 440];
      while (this.next < c.currentTime + 0.3) { var k = this.step % 32, root = [0, 0, 3, 4][Math.floor(k / 8) % 4];
        if (k % 8 === 0) { [0, 4, 7].forEach(function (s, i) { this.tone(130.8 * Math.pow(2, (root + s) / 12), this.next - c.currentTime, beat * 7.5, 0.18, 'sine', this.music); }, this); }
        if (!this.calm || k % 2 === 0) this.tone(261.6 * Math.pow(2, (P[(k * 3 + root) % P.length] + root) / 12), this.next - c.currentTime, beat * 1.6, 0.22, 'triangle', this.music);
        this.next += beat; this.step++; } },
    duck: function (on) { if (this.music && this.ctx) { this.music.gain.cancelScheduledValues(this.ctx.currentTime); this.music.gain.linearRampToValueAtTime(on ? 0.015 : 0.05, this.ctx.currentTime + 0.2); } }
  };
  var BUF = {};
  function decode(name, buf) { AU.init(); if (!AU.ctx) return; try { var p = AU.ctx.decodeAudioData(buf, function (b) { BUF[name] = b; }, function () { S.lost[name] = 1; }); if (p && p.catch) p.catch(function () { S.lost[name] = 1; }); } catch (e) { S.lost[name] = 1; } }
  function clipsReady(wid) { return !!D.clipsReady[wid]; }
  function want(names) { var need = names.filter(function (n) { return n && !BUF[n] && !S.clips[n]; }); need.forEach(function (n) { S.clips[n] = 1; }); if (need.length) post({ t: 'clips', names: need }); }
  /* PICTURES (order 1): asked from the app, kept as blob links, each loaded once. A picture not here yet is drawn in code meanwhile. */
  var PIC = {}, PICW = {}, PICASK = {};
  function sliceNames(base) { var k = D.art[base]; if (!k) return []; if (k === 1) return [base]; var o = []; for (var i = 1; i <= k; i++) o.push(base + '-' + i); return o; }
  function askPics(bases) { var need = []; bases.forEach(function (b) { sliceNames(b).forEach(function (n) { if (!PIC[n] && !PICASK[n]) { PICASK[n] = 1; need.push(n); } }); }); if (need.length && !S.stand) post({ t: 'pics', names: need }); }
  function gotPic(name, buf) { if (!buf) { PIC[name] = null; } else { try { var url = URL.createObjectURL(new Blob([buf], { type: 'image/webp' })), im = new Image(); im.onload = function () { PIC[name] = im; fire(name); }; im.onerror = function () { PIC[name] = null; fire(name); }; im.src = url; return; } catch (e) { PIC[name] = null; } } fire(name); }
  function fire(name) { var l = PICW[name]; delete PICW[name]; (l || []).forEach(function (f) { try { f(); } catch (e) {} }); }
  /* all slices of a picture, or null if any is missing; whenReady(base, f) calls f once they are all here */
  function pics(base) { var n = sliceNames(base); if (!n.length) return null; var out = n.map(function (x) { return PIC[x]; }); return out.every(Boolean) ? out : null; }
  function whenReady(base, f) { if (pics(base)) return f(); var n = sliceNames(base), left = n.filter(function (x) { return PIC[x] === undefined; }); if (!left.length) return; var done = false;
    left.forEach(function (x) { (PICW[x] = PICW[x] || []).push(function () { if (!done && pics(base)) { done = true; f(); } }); }); askPics([base]); }
  /* slices side by side as one canvas (for the scene) */
  function joined(base) { var p = pics(base); if (!p) return null; var w = p.reduce(function (a, im) { return a + im.naturalWidth; }, 0), h = p[0].naturalHeight, c = cv(w, h), x = c.getContext('2d'), at = 0; p.forEach(function (im) { x.drawImage(im, at, 0); at += im.naturalWidth; }); return c; }
  /* a full-screen picture behind a screen, covering it without stretching */
  function bgDiv(base, veil) { var p = pics(base); if (!p) return ''; var n = p.length;
    return '<div class="md-bg" aria-hidden="true"><div style="background-image:' + (veil ? veil + ',' : '') + p.map(function (im) { return 'url(' + im.src + ')'; }).join(',') + ';background-size:' + (veil ? '100% 100%,' : '') + p.map(function () { return (100 / n + 0.2) + '% 100%'; }).join(',') + ';background-position:' + (veil ? '0 0,' : '') + p.map(function (im, i) { return (n > 1 ? (100 * i / (n - 1)) : 0) + '% 0'; }).join(',') + ';background-repeat:no-repeat"></div></div>'; }
  /* THE VOICE QUEUE: one thing at a time, never cut off. A line no longer needed (the gate went by) is dropped before it starts. */
  var VQ = { q: [], busy: false, cur: null,
    add: function (x) { if (this.q.length > 3) this.q = this.q.filter(function (y) { return !y.drop; }); this.q.push(x); this.go(); },
    clear: function () { this.q = []; },
    go: function () { if (this.busy) return; var x = this.q.shift(); if (!x) { AU.duck(false); return; } if (x.stale && x.stale()) return this.go(); this.busy = true; AU.duck(true); var self = this, done = false;
      var end = function () { if (done) return; done = true; self.busy = false; clearTimeout(tm); if (x.after) try { x.after(); } catch (e) {} self.go(); };
      var tm = setTimeout(end, x.clip ? 4000 : Math.min(9000, 1800 + String(x.text || '').length * 80));
      if (x.clip) { var b = BUF[x.clip]; if (!b || !AU.ctx || AU.muted) { clearTimeout(tm); tm = setTimeout(end, b ? 300 : 50); return; } try { var s = AU.ctx.createBufferSource(); s.buffer = b; s.connect(AU.master); s.onended = end; s.start(); } catch (e) { end(); } }
      else if (x.text) { if (!S.sound || S.stand) { clearTimeout(tm); tm = setTimeout(end, S.stand ? 400 : 50); return; } var id = ++sayId; spokeWait[id] = end; post({ t: 'say', id: id, text: x.text }); }
      else end(); }
  };
  function say(text, o) { o = o || {}; VQ.add({ text: text, stale: o.stale, drop: o.drop, after: o.after }); }
  function hear(clip, o) { o = o || {}; if (!clip) return; VQ.add({ clip: clip, stale: o.stale, drop: o.drop, after: o.after }); }

  /* ---------------- the screen layers ---------------- */
  var UI = document.getElementById('ui'), STAGE = document.getElementById('stage');
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function heSpan(t, cls) { return '<span class="he' + (cls ? ' ' + cls : '') + '" dir="rtl">' + E(t) + '</span>'; }
  function screen(html, name) { S.screen = name; UI.innerHTML = html; if (S.acted) try { var m = UI.querySelector('.tlk-main'); if (m && !S.touch) m.focus({ preventScroll: true }); } catch (e) {} }
  function stars(n) { return n >= 3 ? '⭐⭐⭐' : n === 2 ? '⭐⭐' : n === 1 ? '⭐' : '☆'; }
  function worldOf(lid) { var lv = D.level(lid); return lv ? lv.world : 'W1'; }
  function playable(lid) { var w = worldOf(lid); return S.test || clipsReady(w); }
  function save() { if (S.stand) return; post({ t: 'save', p: LE.pack(S.p) }); }

  /* ================= STAND-IN ART, drawn in code (PART 3.6): clean shapes and gradients until the pictures arrive ================= */
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function grad(x, y0, y1, stops) { var g = x.createLinearGradient(0, y0, 0, y1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  var LOOK = {
    oasis: { sky: [[0, '#5B8BD9'], [0.45, '#F7B58A'], [0.75, '#FFD79A'], [1, '#FFE9C2']], sun: '#FFF3C4', far: ['#B98BB0', '#D9A9B8'], mid: '#3F7A4A', haze: '#F6D5A0', sand: ['#EDB46A', '#D98A3C'], near: '#B7834F' },
    canyon: { sky: [[0, '#6FA8DC'], [0.5, '#F6C27A'], [1, '#FFD9A0']], sun: '#FFE7A8', far: ['#C2563A', '#E08452'], mid: '#9C3B26', haze: '#F2B98A', sand: ['#DE9A62', '#B8602F'], near: '#8A3A22' }
  };
  var ART = {};
  function drawSky(L) { var c = cv(64, 512), x = c.getContext('2d'); x.fillStyle = grad(x, 0, 512, L.sky); x.fillRect(0, 0, 64, 512); return c; }
  function drawSun(L) { var c = cv(256, 256), x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, L.sun); g.addColorStop(0.25, 'rgba(255,240,200,.9)'); g.addColorStop(1, 'rgba(255,220,160,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return c; }
  function drawFar(L, seed) { var c = cv(1024, 256), x = c.getContext('2d'), R = LE.rng(seed); x.fillStyle = grad(x, 60, 256, [[0, L.far[0]], [1, L.far[1]]]); x.beginPath(); x.moveTo(0, 256);
    for (var i = 0; i <= 16; i++) { var px = i * 64, py = 120 + Math.sin(i * 1.3 + seed) * 40 + R() * 40; if (i === 16) py = 120 + Math.sin(seed) * 40 + 20; x.lineTo(px, i % 2 ? py : py - 30 - R() * 50); }
    x.lineTo(1024, 256); x.closePath(); x.fill(); x.fillStyle = 'rgba(255,230,200,.35)'; x.fillRect(0, 200, 1024, 56); return c; }
  function palm(x, px, py, s) { x.strokeStyle = '#7A4E2A'; x.lineWidth = 9 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 14 * s, py - 60 * s, px + 6 * s, py - 120 * s); x.stroke();
    x.fillStyle = '#2F6B3A'; for (var k = 0; k < 6; k++) { var a = -Math.PI / 2 + (k - 2.5) * 0.55; x.beginPath(); x.ellipse(px + 6 * s + Math.cos(a) * 34 * s, py - 120 * s + Math.sin(a) * 18 * s + 10 * s, 40 * s, 10 * s, a, 0, Math.PI * 2); x.fill(); } }
  function tent(x, px, py, s, col) { x.fillStyle = col; x.beginPath(); x.moveTo(px - 46 * s, py); x.lineTo(px, py - 52 * s); x.lineTo(px + 46 * s, py); x.closePath(); x.fill();
    x.fillStyle = 'rgba(60,30,10,.35)'; x.beginPath(); x.moveTo(px - 9 * s, py); x.lineTo(px, py - 30 * s); x.lineTo(px + 9 * s, py); x.closePath(); x.fill(); }
  function drawMid(L, look) { var c = cv(1024, 256), x = c.getContext('2d'), R = LE.rng(look === 'oasis' ? 3 : 7);
    if (look === 'oasis') { x.fillStyle = '#E7B677'; x.beginPath(); x.ellipse(512, 250, 560, 60, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = '#6FB6D8'; x.beginPath(); x.ellipse(560, 236, 120, 16, 0, 0, Math.PI * 2); x.fill();
      [[120, 1], [300, 0.8], [700, 1.1], [880, 0.9], [980, 0.7]].forEach(function (p) { palm(x, p[0], 236, p[1]); });
      [[200, '#F1E2C6'], [420, '#E9D2A8'], [800, '#F3E4C8']].forEach(function (p) { tent(x, p[0], 238, 0.9, p[1]); }); }
    else { x.fillStyle = grad(x, 40, 256, [[0, '#B4492E'], [1, '#7E2E1C']]); x.beginPath(); x.moveTo(0, 256); for (var i = 0; i <= 8; i++) x.lineTo(i * 128, 80 + R() * 90); x.lineTo(1024, 256); x.closePath(); x.fill();
      x.strokeStyle = 'rgba(255,200,150,.35)'; x.lineWidth = 3; for (var j = 0; j < 6; j++) { x.beginPath(); x.moveTo(0, 150 + j * 18); x.bezierCurveTo(300, 140 + j * 18, 700, 165 + j * 18, 1024, 150 + j * 18); x.stroke(); } }
    return c; }
  function drawNear(L) { var c = cv(1024, 128), x = c.getContext('2d'), R = LE.rng(11); for (var i = 0; i < 14; i++) { var px = R() * 1024, w = 40 + R() * 70; x.fillStyle = L.near; x.beginPath(); x.ellipse(px, 128, w, 26 + R() * 26, 0, Math.PI, 0); x.fill(); x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.ellipse(px - w * 0.25, 116, w * 0.4, 8, 0, Math.PI, 0); x.fill(); }
    x.strokeStyle = '#6B8F3A'; x.lineWidth = 3; for (var k = 0; k < 30; k++) { var gx = R() * 1024; x.beginPath(); x.moveTo(gx, 128); x.lineTo(gx - 6 + R() * 12, 96 + R() * 14); x.stroke(); } return c; }
  function drawPillar() { var c = cv(96, 512), x = c.getContext('2d'); x.fillStyle = grad(x, 0, 512, [[0, '#F2D29B'], [1, '#C9935A']]); x.fillRect(8, 20, 80, 492); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(14, 20, 16, 492); x.fillStyle = 'rgba(90,50,20,.18)'; x.fillRect(70, 20, 18, 492);
    x.fillStyle = '#E8BE80'; x.fillRect(0, 0, 96, 28); x.fillRect(0, 484, 96, 28); return c; }
  function drawLintel(gold) { var c = cv(1024, 160), x = c.getContext('2d'); x.fillStyle = grad(x, 0, 160, gold ? [[0, '#FFE08A'], [1, '#E3A532']] : [[0, '#F4D7A3'], [1, '#C8925A']]); x.fillRect(0, 10, 1024, 140);
    x.fillStyle = 'rgba(255,255,255,.3)'; x.fillRect(0, 10, 1024, 12); x.fillStyle = gold ? '#FFF6D6' : '#FBF0DA'; var r = 22, px = 312, py = 26, w = 400, h = 108; x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.fill(); return c; }
  function drawTablet() { var c = cv(256, 200), x = c.getContext('2d'); x.fillStyle = 'rgba(60,30,10,.25)'; rr(x, 10, 16, 240, 178, 34); x.fill(); x.fillStyle = grad(x, 0, 200, [[0, '#FFF9EC'], [1, '#F1DDB6']]); rr(x, 6, 6, 240, 178, 34); x.fill();
    x.strokeStyle = '#D9B47A'; x.lineWidth = 6; rr(x, 6, 6, 240, 178, 34); x.stroke(); return c; }
  function rr(x, px, py, w, h, r) { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); }
  function drawGlow() { var c = cv(256, 256), x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(255,214,90,.95)'); g.addColorStop(0.5, 'rgba(255,196,60,.45)'); g.addColorStop(1, 'rgba(255,190,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return c; }
  function drawDot(col) { var c = cv(32, 32), x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 1, 16, 16, 16); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return c; }
  function drawOrb() { var c = cv(96, 96), x = c.getContext('2d'), g = x.createRadialGradient(48, 44, 4, 48, 48, 46); g.addColorStop(0, '#FFFBEA'); g.addColorStop(0.35, '#FFD75E'); g.addColorStop(0.7, 'rgba(255,180,40,.5)'); g.addColorStop(1, 'rgba(255,180,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 96, 96); return c; }
  /* the Midbar Zoomers, drawn from behind (stand-ins until their runner sheets arrive; colors follow the cast notes) */
  var CAST = { yehuda: { name: 'Yehuda', hair: '#2B1B12', kip: '#1E3A8A', shirt: '#7DB7E8', tall: 1.08 }, ari: { name: 'Ari', hair: '#D9B36B', kip: '#0F766E', shirt: '#F6A06A', tall: 1.0, laces: '#FF7A1A' },
    mendel: { name: 'Mendel', hair: '#121212', kip: '#111827', shirt: '#B9A6E8', tall: 1.0, glasses: 1, peyos: 1 }, tzvi: { name: 'Tzvi', hair: '#9A4A23', kip: '#7C2D12', shirt: '#9BD39A', tall: 0.92, big: 1 } };
  var RUNNERS = ['yehuda', 'ari', 'mendel', 'tzvi'];
  function drawBoy(id, pose, front) { var B = CAST[id], c = cv(200, 350), x = c.getContext('2d'), s = B.tall, cx = 100, base = 340;
    var leg = pose === 'runA' ? 1 : pose === 'runB' ? -1 : 0, up = pose === 'jump', arms = pose === 'cheer' ? 'up' : pose === 'stumble' ? 'out' : 'swing';
    x.save(); x.translate(cx, base); x.scale(s, s); x.translate(-cx, -base);
    x.fillStyle = 'rgba(0,0,0,.18)'; if (!up) { x.beginPath(); x.ellipse(cx, base - 2, 44, 9, 0, 0, Math.PI * 2); x.fill(); }
    var hip = base - 118; x.lineCap = 'round';
    /* legs (navy pants) and sneakers */
    function legAt(dx, lift) { x.strokeStyle = '#25304D'; x.lineWidth = 22; x.beginPath(); x.moveTo(cx + dx, hip); x.lineTo(cx + dx * 1.3, base - 20 - lift); x.stroke(); x.fillStyle = '#F8FAFC'; x.beginPath(); x.ellipse(cx + dx * 1.3, base - 12 - lift, 15, 9, 0, 0, Math.PI * 2); x.fill(); if (B.laces) { x.fillStyle = B.laces; x.fillRect(cx + dx * 1.3 - 6, base - 18 - lift, 12, 4); } }
    if (up) { legAt(-14, 34); legAt(14, 26); } else { legAt(-14, leg > 0 ? 22 : 0); legAt(14, leg < 0 ? 22 : 0); }
    /* shirt (back), tzitzis strings at the hips */
    x.fillStyle = B.shirt; rr(x, cx - 38, hip - 92, 76, 100, 22); x.fill(); x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(cx - 2, hip - 90, 4, 96);
    x.strokeStyle = '#FFFFFF'; x.lineWidth = 3; [-30, -24, 24, 30].forEach(function (d) { x.beginPath(); x.moveTo(cx + d, hip + 2); x.lineTo(cx + d * 1.05, hip + (B.big ? 44 : 34)); x.stroke(); });
    /* arms */
    x.strokeStyle = B.shirt; x.lineWidth = 18; x.fillStyle = '#F2C7A5';
    function arm(side, ax, ay) { x.strokeStyle = B.shirt; x.beginPath(); x.moveTo(cx + side * 32, hip - 80); x.lineTo(cx + side * 32 + ax * 0.55, hip - 80 + ay * 0.55); x.stroke(); x.strokeStyle = '#F2C7A5'; x.lineWidth = 14; x.beginPath(); x.moveTo(cx + side * 32 + ax * 0.55, hip - 80 + ay * 0.55); x.lineTo(cx + side * 32 + ax, hip - 80 + ay); x.stroke(); x.lineWidth = 18; }
    if (arms === 'up') { arm(-1, -16, -70); arm(1, 16, -70); } else if (arms === 'out') { arm(-1, -60, -10); arm(1, 60, -10); } else { arm(-1, -10, 62 * (leg >= 0 ? 0.8 : 1.1)); arm(1, 10, 62 * (leg >= 0 ? 1.1 : 0.8)); }
    /* head from behind: neck, ears, hair, kippah */
    x.fillStyle = '#F2C7A5'; x.fillRect(cx - 9, hip - 104, 18, 16); x.beginPath(); x.ellipse(cx - 34, hip - 132, 7, 11, 0, 0, Math.PI * 2); x.ellipse(cx + 34, hip - 132, 7, 11, 0, 0, Math.PI * 2); x.fill();
    if (front) { var sk = x.fillStyle; x.fillStyle = B.hair; x.beginPath(); x.ellipse(cx, hip - 140, 38, 36, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = sk; x.beginPath(); x.ellipse(cx, hip - 128, 31, 32, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = B.hair; x.beginPath(); x.ellipse(cx, hip - 152, 33, 13, 0, Math.PI, 0); x.fill();
      x.fillStyle = '#3B2414'; x.beginPath(); x.arc(cx - 12, hip - 134, 4, 0, 7); x.arc(cx + 12, hip - 134, 4, 0, 7); x.fill(); x.strokeStyle = '#9A4A33'; x.lineWidth = 4; x.beginPath(); x.arc(cx, hip - 122, 13, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke();
      if (B.glasses) { x.strokeStyle = '#1F2937'; x.lineWidth = 3; x.beginPath(); x.arc(cx - 13, hip - 134, 10, 0, 7); x.moveTo(cx + 23, hip - 134); x.arc(cx + 13, hip - 134, 10, 0, 7); x.stroke(); }
      if (B.big) { x.fillStyle = '#fff'; x.fillRect(cx - 4, hip - 120, 8, 5); } }
    else { x.fillStyle = B.hair; x.beginPath(); x.ellipse(cx, hip - 134, 35, 38, 0, 0, Math.PI * 2); x.fill(); }
    if (B.peyos) { x.strokeStyle = B.hair; x.lineWidth = 4; x.beginPath(); x.moveTo(cx - 34, hip - 128); x.quadraticCurveTo(cx - 40, hip - 120, cx - 35, hip - 112); x.moveTo(cx + 34, hip - 128); x.quadraticCurveTo(cx + 40, hip - 120, cx + 35, hip - 112); x.stroke(); }
    x.fillStyle = B.kip; x.beginPath(); x.ellipse(cx, hip - 166, 24, 11, 0, Math.PI, 0); x.fill(); x.fillRect(cx - 24, hip - 167, 48, 3);
    x.restore(); return c; }
  function drawZeidy() { var c = cv(220, 320), x = c.getContext('2d'), cx = 110; x.fillStyle = '#1F2937'; rr(x, cx - 48, 120, 96, 190, 26); x.fill(); x.fillStyle = '#F2C7A5'; x.beginPath(); x.ellipse(cx, 92, 34, 38, 0, 0, 7); x.fill();
    x.fillStyle = '#F8FAFC'; x.beginPath(); x.moveTo(cx - 32, 96); x.quadraticCurveTo(cx, 170, cx + 32, 96); x.closePath(); x.fill(); x.fillStyle = '#3B2414'; x.beginPath(); x.arc(cx - 12, 86, 3.5, 0, 7); x.arc(cx + 12, 86, 3.5, 0, 7); x.fill();
    x.fillStyle = '#111827'; x.fillRect(cx - 44, 52, 88, 8); rr(x, cx - 28, 14, 56, 42, 8); x.fill(); x.strokeStyle = '#1F2937'; x.lineWidth = 20; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx + 44, 140); x.lineTo(cx + 78, 90); x.stroke(); x.fillStyle = '#F2C7A5'; x.beginPath(); x.arc(cx + 82, 82, 11, 0, 7); x.fill(); return c; }
  function boyImg(id) { return drawBoy(id, 'cheer', true).toDataURL('image/png'); }
  function scene(look, w, h, who) { /* a painted still (title and end screens): sky, sun, hills, tents, path, the boys */
    var L = LOOK[look] || LOOK.oasis, c = cv(w, h), x = c.getContext('2d'); x.fillStyle = grad(x, 0, h, L.sky); x.fillRect(0, 0, w, h);
    x.drawImage(drawSun(L), w * 0.62 - h * 0.25, h * 0.2, h * 0.5, h * 0.5); var hy = h * 0.55;
    x.drawImage(drawFar(L, 2), 0, hy - h * 0.22, w, h * 0.26); x.drawImage(drawMid(L, look), 0, hy - h * 0.16, w, h * 0.22);
    x.fillStyle = grad(x, hy, h, [[0, L.sand[0]], [1, L.sand[1]]]); x.fillRect(0, hy, w, h - hy);
    x.fillStyle = 'rgba(255,240,210,.55)'; x.beginPath(); x.moveTo(w * 0.47, hy); x.lineTo(w * 0.53, hy); x.lineTo(w * 0.8, h); x.lineTo(w * 0.2, h); x.closePath(); x.fill();
    (who || []).forEach(function (b) { var ar = b.c.width / b.c.height; x.drawImage(b.c, b.x * w - b.s * h * ar / 2, h * b.y - b.s * h, b.s * h * ar, b.s * h); }); return c; }

  /* ================= THE RUNNING SCENE (PixiJS) ================= */
  var app = null, G = {}, RUN = null;
  function makeApp() {
    var res = Math.min(window.devicePixelRatio || 1, 1.5);
    /* WebGL drawn by the processor instead of a graphics chip (SwiftShader, llvmpipe: some Chromebooks, test browsers) is slower than plain canvas: use canvas there */
    var soft = false; try { var tc = document.createElement('canvas'), gl = tc.getContext('webgl'), di = gl && gl.getExtension('WEBGL_debug_renderer_info'); soft = !gl || /swiftshader|llvmpipe|software|softpipe/i.test(String(di ? gl.getParameter(di.UNMASKED_RENDERER_WEBGL) : '')); var lose = gl && gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); } catch (e) { soft = true; }
    S.renderer = soft ? 'canvas' : 'webgl';
    app = new PX.Application({ forceCanvas: soft, resizeTo: STAGE, antialias: !soft && (window.devicePixelRatio || 1) > 1, backgroundColor: 0xF6D9A8, resolution: soft ? 0.7 : res, autoDensity: true, powerPreference: 'default' });
    STAGE.appendChild(app.view);
    G.root = new PX.Container(); app.stage.addChild(G.root);
    G.sky = new PX.Sprite(); G.sun = new PX.Sprite(); G.far = strip(); G.mid = strip();
    G.ground = new PX.Graphics(); G.near = strip(); G.gates = new PX.Container(); G.tabs = new PX.Container(); G.fxl = new PX.Container(); G.runner = new PX.Sprite(); G.runner.anchor.set(0.5, 1);
    G.shadow = new PX.Graphics(); G.sun.anchor.set(0.5); G.gbg = new PX.Sprite();
    [G.sky, G.sun, G.gbg, G.far, G.mid, G.ground, G.gates, G.shadow, G.runner, G.near, G.tabs, G.fxl].forEach(function (o) { G.root.addChild(o); });
    G.tx = { pillar: PX.Texture.from(drawPillar()), lintel: PX.Texture.from(drawLintel(false)), lintelGold: PX.Texture.from(drawLintel(true)), tablet: PX.Texture.from(drawTablet()), glow: PX.Texture.from(drawGlow()),
      gold: PX.Texture.from(drawDot('#FFD75E')), white: PX.Texture.from(drawDot('#FFFFFF')), dust: PX.Texture.from(drawDot('rgba(214,170,110,.9)')), orb: PX.Texture.from(drawOrb()) };
    G.looks = {}; G.boys = {};
    app.ticker.add(tick);
    window.addEventListener('resize', layout); layout();
  }
  /* a layer that repeats sideways, made of plain sprites side by side (a canvas TilingSprite bleeds a line at its top edge).
     Same handles as a TilingSprite: texture, width, height, y, tileScale.set(s), tilePosition.x */
  function strip() { var c = new PX.Container(), st = { tex: PX.Texture.EMPTY, w: 10, h: 10, s: 1, ox: 0 };
    function lay() { var tw = Math.max(1, st.tex.width * st.s); if (!st.tex.width) { c.removeChildren(); return; } var n = Math.ceil(st.w / tw) + 2;
      while (c.children.length < n) c.addChild(new PX.Sprite()); while (c.children.length > n) c.removeChildAt(c.children.length - 1).destroy();
      var o = ((st.ox % tw) + tw) % tw - tw; c.children.forEach(function (sp, i) { sp.texture = st.tex; sp.scale.set(st.s); sp.x = Math.round(o + i * tw); sp.y = Math.round(st.h - st.tex.height * st.s); }); }
    Object.defineProperty(c, 'texture', { set: function (v) { st.tex = v || PX.Texture.EMPTY; lay(); }, get: function () { return st.tex; } });
    Object.defineProperty(c, 'width', { set: function (v) { st.w = v; lay(); }, get: function () { return st.w; } });
    Object.defineProperty(c, 'height', { set: function (v) { st.h = v; lay(); }, get: function () { return st.h; } });
    c.tileScale = { set: function (v) { st.s = v; lay(); } };
    c.tilePosition = {}; Object.defineProperty(c.tilePosition, 'x', { set: function (v) { if (v === st.ox) return; st.ox = v; var tw = Math.max(1, st.tex.width * st.s), o = ((v % tw) + tw) % tw - tw; c.children.forEach(function (sp, i) { sp.x = Math.round(o + i * tw); }); }, get: function () { return st.ox; } });
    return c; }
  function lookTex(look) { if (G.looks[look]) return G.looks[look]; var L = LOOK[look];
    return (G.looks[look] = { sky: PX.Texture.from(drawSky(L)), sun: PX.Texture.from(drawSun(L)), far: PX.Texture.from(drawFar(L, look === 'oasis' ? 1 : 4)), mid: PX.Texture.from(drawMid(L, look)), near: PX.Texture.from(drawNear(L)), L: L }); }
  function boyTex(id) { if (G.boys[id] && G.boys[id].real) return G.boys[id];
    var sheet = D.frames[id] && joined('dash-' + id + '-sheet'); if (sheet) { /* the runner sheet (both slices joined): run, jump, stumble, cheer at their measured places */
      var bt = PX.BaseTexture.from(sheet), F = D.frames[id], cut = function (i) { var f = F[i]; return new PX.Texture(bt, new PX.Rectangle(Math.max(0, f[0] - 6), Math.max(0, f[1] - 6), Math.min(sheet.width - f[0] + 6, f[2] + 12), Math.min(sheet.height - f[1] + 6, f[3] + 12))); };
      var run = cut(0); return (G.boys[id] = { real: true, h: F[0][3], runA: run, runB: run, jump: cut(1), stumble: cut(2), cheer: cut(3) }); }
    if (G.boys[id]) return G.boys[id]; var o = {}; ['runA', 'runB', 'jump', 'stumble', 'cheer'].forEach(function (p) { o[p] = PX.Texture.from(drawBoy(id, p, p === 'cheer')); }); return (G.boys[id] = o); }
  var WART = { oasis: 'dash-w1', canyon: 'dash-w2' };
  function realLook(look) { var w = WART[look]; if (!w) return null; if (G.real && G.real[look]) return G.real[look];
    var parts = ['sky', 'far', 'mid', 'near'].map(function (k) { return joined(w + '-' + k); }); if (!parts.every(Boolean)) return null;
    G.real = G.real || {}; return (G.real[look] = { sky: PX.Texture.from(parts[0]), far: PX.Texture.from(parts[1]), mid: PX.Texture.from(parts[2]), near: PX.Texture.from(parts[3]), skyAR: parts[0].width / parts[0].height, farH: parts[1].height, midH: parts[2].height, nearH: parts[3].height }); }
  function groundTex(L) { var c = cv(256, 256), x = c.getContext('2d'); x.fillStyle = grad(x, 0, 256, [[0, L.haze || '#F7D9A8'], [0.25, L.sand[0]], [1, L.sand[1]]]); x.fillRect(0, 0, 256, 256); return PX.Texture.from(c); }
  function setLook(look) { var t = lookTex(look), r = realLook(look); G.look = look; G.L = t.L; G.R = r; G.gbg.texture = t.gtex || (t.gtex = groundTex(t.L));
    G.sky.texture = r ? r.sky : t.sky; G.sun.visible = !r; G.sun.texture = t.sun; G.far.texture = r ? r.far : t.far; G.mid.texture = r ? r.mid : t.mid; G.near.texture = r ? r.near : t.near; layout();
    if (!r && WART[look]) { var w = WART[look], left = 4; ['sky', 'far', 'mid', 'near'].forEach(function (k) { whenReady(w + '-' + k, function () { if (--left === 0 && G.look === look) setLook(look); }); }); } }
  /* the camera: three lanes, the runner near the bottom, a horizon a third of the way down */
  var V = { w: 800, h: 600, hz: 220, f: 600, camH: 1.3, zR: 2.4, lane: 1.25 };
  function layout() { if (!app) return; var w = STAGE.clientWidth || window.innerWidth, h = STAGE.clientHeight || window.innerHeight; V.w = w; V.h = h; V.hz = h * 0.36;
    V.f = Math.min(0.85 * w * V.zR / (3 * V.lane), h * 1.25); V.camH = (h * 0.86 - V.hz) * V.zR / V.f;
    G.sun.width = G.sun.height = Math.min(w, h) * 0.5; G.sun.position.set(w * 0.62, V.hz * 0.72);
    G.gbg.position.set(0, V.hz); G.gbg.width = w; G.gbg.height = h - V.hz;
    var R = G.R;
    if (R) { /* the painted layers: sky covers above the horizon; far and mid stand on the horizon; near rocks at the bottom edge */
      var sh = Math.max(V.hz + 30, w / R.skyAR); G.sky.width = Math.max(w, sh * R.skyAR); G.sky.height = sh; G.sky.x = (w - G.sky.width) / 2; G.sky.y = Math.min(0, V.hz + 30 - sh);
      var fh = Math.min(h * 0.34, w * 0.32), mh = Math.min(h * 0.3, w * 0.28), nh = Math.min(h * 0.16, w * 0.14);
      G.far.width = w; G.far.height = fh; G.far.y = V.hz - fh + 4; G.far.tileScale.set(fh / R.farH);
      G.mid.width = w; G.mid.height = mh; G.mid.y = V.hz - mh + 6; G.mid.tileScale.set(mh / R.midH);
      G.near.width = w; G.near.height = nh; G.near.y = h - nh; G.near.tileScale.set(nh / R.nearH); G.near.alpha = 1; return; }
    G.sky.x = 0; G.sky.y = 0; G.sky.width = w; G.sky.height = V.hz + 40;
    G.far.width = w; G.far.height = h * 0.2; G.far.y = V.hz - h * 0.17; G.far.tileScale.set(h * 0.2 / 256);
    G.mid.width = w; G.mid.height = h * 0.17; G.mid.y = V.hz - h * 0.14; G.mid.tileScale.set(h * 0.17 / 256);
    G.near.width = w; G.near.height = h * 0.08; G.near.y = h - h * 0.08; G.near.tileScale.set(h * 0.08 / 128); G.near.alpha = 0.95; }
  function sy(z) { return V.hz + V.f * V.camH / z; }
  function sx(x, z) { return V.w / 2 + (x - V.camX) * V.f / z; }
  V.camX = 0;

  /* ---------------- input: keys, swipes, taps on the left or right third, trackpad swipes ---------------- */
  var IN = { buf: [] };
  function steer(d) { if (!RUN || RUN.paused) return; IN.buf.push(d); if (IN.buf.length > 2) IN.buf.shift(); }
  function jump() { if (!RUN || RUN.paused) return; IN.buf.push(0); if (IN.buf.length > 2) IN.buf.shift(); }
  document.addEventListener('keydown', function (e) { AU.init(); AU.resume(); var k = e.key;
    if (k === 'Escape') { e.preventDefault(); post({ t: 'close' }); return; }
    if (!RUN || S.screen !== 'run') return;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') { e.preventDefault(); steer(-1); }
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') { e.preventDefault(); steer(1); }
    else if (k === 'ArrowUp' || k === 'w' || k === 'W' || k === ' ') { e.preventDefault(); if (RUN.waiting) goNow(); else jump(); } });
  var P0 = null;
  STAGE.addEventListener('pointerdown', function (e) { AU.init(); AU.resume(); S.touch = e.pointerType === 'touch'; P0 = { x: e.clientX, y: e.clientY, t: Date.now() }; });
  STAGE.addEventListener('pointerup', function (e) { if (!P0 || S.screen !== 'run') { P0 = null; return; } var dx = e.clientX - P0.x, dy = e.clientY - P0.y, dt = Date.now() - P0.t; P0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) return steer(dx > 0 ? 1 : -1);
    if (dy < -40 && Math.abs(dy) > Math.abs(dx)) return RUN && RUN.waiting ? goNow() : jump();
    if (dt < 500 && Math.abs(dx) < 15 && Math.abs(dy) < 15) { var third = e.clientX < V.w / 3 ? -1 : e.clientX > V.w * 2 / 3 ? 1 : 0;
      if (RUN && RUN.waiting) { if (third) { RUN.lane = Math.max(-1, Math.min(1, third)); RUN.target = RUN.lane; } else goNow(); return; }
      if (third) steer(third); else jump(); } });
  var wheelAt = 0; STAGE.addEventListener('wheel', function (e) { if (S.screen !== 'run') return; if (Math.abs(e.deltaX) > 25 && Math.abs(e.deltaX) > Math.abs(e.deltaY) && Date.now() - wheelAt > 250) { wheelAt = Date.now(); steer(e.deltaX > 0 ? 1 : -1); } }, { passive: true });

  /* ================= SCREENS ================= */
  function boot() {
    var go = function () { try { makeApp(); } catch (e) { return fail(e && e.message || e); }
      AU.mute(!S.sound); var lid = LE.current(S.p); setLook(D.worlds.filter(function (w) { return w.id === worldOf(lid); })[0].look);
      S.rn = S.p.rn || 'ari'; if (!S.p.pl && !S.stand) { /* first visit: find his starting spot */ }
      askPics(['dash-title', 'dash-card', 'dash-gate', 'dash-gate-gold', 'dash-' + S.rn + '-sheet']); askPics(RUNNERS.map(function (id) { return 'dash-' + id + '-sheet'; }));
      title(); post({ t: 'ready', w: worldOf(lid), lv: lid, stars: LE.stars(S.p, lid), soon: !playable(lid) }); };
    var fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 64px MDHeb', 'בָּ'), document.fonts.ready]) : Promise.resolve();
    var timeout = new Promise(function (r) { setTimeout(r, 3000); });
    Promise.race([fonts, timeout]).then(go, go);
  }
  function toolsHtml(run) { return '<div id="tools">' + (run ? K.tool('\u25B6', 'Hear it again', 'data-md="replay"') : '') + K.tool(S.sound ? '🔊' : '🔇', S.sound ? 'Sound off' : 'Sound on', 'data-md="snd"') + '</div>'; }
  function toolsDraw() { var t = document.getElementById('tools'); if (t) t.outerHTML = toolsHtml(S.screen === 'run'); }
  function levelPills(lid) { var lv = D.level(lid), w = D.worlds.filter(function (x) { return x.id === lv.world; })[0];
    return K.pill('subj', w.name + ' · ' + lv.title) + K.pill('rank', stars(LE.stars(S.p, lid))) + (playable(lid) ? '' : K.pill('lock', T.soon)); }
  function title() { stopRun(); G.root.visible = false; titleBg(); var lid = LE.current(S.p), first = !S.p.pl;
    var tiles = RUNNERS.map(function (id) { var on = id === S.rn; return '<button type="button" class="tlk tlk-tile' + (on ? ' md-pick' : '') + '" data-md="rn" data-id="' + id + '" aria-pressed="' + on + '"><img alt="" src="' + (pics('dash-' + id + '-sheet') ? cheerImg(id) : (G.img && G.img[id] || '')) + '"><b>' + CAST[id].name + '</b>' + (on ? K.pill('now', 'Your runner') : '') + '</button>'; }).join('');
    var ok = playable(lid);
    var rb = pics('dash-title') ? bgDiv('dash-title') : '';
    screen('<div class="md-scr" id="md-title" style="' + (rb ? '' : 'background:url(' + titleBg() + ') center/cover no-repeat') + '">' + rb +
      '<h1 class="md-title">Midbar Dash</h1>' +
      '<div class="md-card"><p class="md-line">' + E(S.focus ? T.titleCalm : T.title) + '</p><div class="md-runners">' + tiles + '</div>' +
      '<div class="md-row">' + levelPills(lid) + (S.focus ? K.pill('now', 'Calm run is on') : '') + '</div>' +
      '<div class="md-row">' + (ok ? K.main(WORDS.start || 'Start', 'data-md="start"') : '') + (S.staffFocus ? '' : K.quiet(S.focus ? 'Regular run' : 'Calm run', 'data-md="calm"')) + (first && !S.stand ? '' : K.quiet('Pick a level', 'data-md="map"')) + '</div></div>' + toolsHtml() + '</div>', 'title');
    say(S.focus ? T.titleCalm : T.title, { drop: 1 });
    if (!rb) whenReady('dash-title', function () { if (S.screen === 'title') { var el = document.getElementById('md-title'); if (el) { el.style.background = ''; el.insertAdjacentHTML('afterbegin', bgDiv('dash-title')); } } });
    RUNNERS.forEach(function (id) { whenReady('dash-' + id + '-sheet', function () { var p = pics('dash-' + id + '-sheet'), im = document.querySelector('[data-md="rn"][data-id="' + id + '"] img'); if (p && im) im.src = cheerImg(id); }); }); }
  var CHEER = {};
  function cheerImg(id) { if (CHEER[id]) return CHEER[id]; var s = joined('dash-' + id + '-sheet'), f = D.frames[id] && D.frames[id][3]; if (!s || !f) return G.img && G.img[id] || '';
    var c = cv(300, 400), x = c.getContext('2d'), k = Math.min(300 / f[2], 400 / f[3]); x.drawImage(s, f[0], f[1], f[2], f[3], (300 - f[2] * k) / 2, 400 - f[3] * k, f[2] * k, f[3] * k); return (CHEER[id] = c.toDataURL('image/png')); }
  var BG = {};
  function titleBg() { if (BG.title) return BG.title; var who = [];   /* the runners are on their tiles; none drawn behind the card */
    G.img = {}; RUNNERS.forEach(function (id) { G.img[id] = boyImg(id); }); BG.title = scene('oasis', 960, 540, who).toDataURL('image/jpeg', 0.85); return BG.title; }
  function endBg() { if (BG.end) return BG.end; var who = [{ c: drawZeidy(), x: 0.78, y: 0.86, s: 0.42 }].concat(RUNNERS.map(function (id, i) { return { c: drawBoy(id, 'cheer', true), x: 0.22 + i * 0.13, y: 0.98, s: 0.32 * CAST[id].tall }; }));
    var L = { sky: [[0, '#3B2A6B'], [0.45, '#E8708A'], [0.8, '#FFB37A'], [1, '#FFD9A0']], sun: '#FFD08A', far: ['#7A4A7E', '#B76A86'], mid: '#3F7A4A', sand: ['#E7A672', '#B9774A'], near: '#7A4A2A' };
    LOOK.sunset = L; BG.end = scene('sunset', 960, 540, who).toDataURL('image/jpeg', 0.85); return BG.end; }

  document.addEventListener('pointerdown', function () { S.acted = true; }, true); document.addEventListener('keydown', function () { S.acted = true; }, true);
  UI.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-md]'); if (!b || b.disabled) return; AU.init(); AU.resume(); var a = b.getAttribute('data-md');
    if (a === 'snd') { S.sound = !S.sound; AU.mute(!S.sound); toolsDraw(); post({ t: 'sound', on: S.sound }); return; }
    if (a === 'rn') { S.rn = b.getAttribute('data-id'); S.p.rn = S.rn; save(); return title(); }
    if (a === 'calm') { S.focus = !S.focus; S.p.fm = S.focus ? 1 : 0; save(); return title(); }
    if (a === 'map') return map();
    if (a === 'back') return title();
    if (a === 'start') { VQ.clear(); return S.p.pl || S.stand ? startLevel(LE.current(S.p)) : placeIntro(); }
    if (a === 'lv') { var id = b.getAttribute('data-id'); if (!LE.open(S.p, id) || !playable(id)) return; S.p.cur = id; save(); VQ.clear(); return startLevel(id); }
    if (a === 'hearit') { var c = b.getAttribute('data-clip'); if (c) hear(c); return; }
    if (a === 'next') return MEET && MEET.next();
    if (a === 'replay') { var g0 = RUN && RUN.gates[0]; if (g0 && !g0.crossed && g0.G.prompt && g0.G.prompt.clip) hear(g0.G.prompt.clip, { drop: 1 }); return; }
    if (a === 'go') return goNow();
    if (a === 'again') { VQ.clear(); return startLevel(S.p.cur || LE.current(S.p)); }
    if (a === 'close') return post({ t: 'close' });
    if (a === 'keep') { RUN && (RUN.paused = false); UI.querySelector('#brk') && UI.querySelector('#brk').remove(); return; }
    if (a === 'place') return startPlace();
    if (a === 'placed') return startLevel(LE.current(S.p));
  });

  /* ---------------- the map: every level, its stars; locked until 2 stars (or placed) ---------------- */
  function map() { stopRun(); G.root.visible = false;
    var h = D.worlds.map(function (w) { return '<h2>' + E(w.name) + '</h2><div class="shk">' + w.levels.map(function (lv) { var open = LE.open(S.p, lv.id), ok = playable(lv.id), st = LE.stars(S.p, lv.id);
      return '<button type="button" class="tlk tlk-tile" data-md="lv" data-id="' + lv.id + '"' + (open && ok ? '' : ' aria-disabled="true"') + '><b>' + E(lv.title) + '</b><span class="md-row">' +
        (!ok ? K.pill('lock', T.soon) : !open ? K.pill('lock', 'Locked') : K.pill('rank', stars(st))) + '</span></button>'; }).join('') + '</div>'; }).join('');
    screen('<div class="md-scr" style="justify-content:flex-start;background:linear-gradient(#FDE7C0,#F4C98C)">' + bgDiv('dash-map', 'linear-gradient(rgba(255,248,235,.35),rgba(255,248,235,.35))') + K.back('data-md="back"', 'tl', K.young(S.grade)) +
      '<div class="md-card" style="max-width:920px;margin-top:56px"><p class="md-line">' + E(T.map) + '</p><div class="md-map">' + h + '</div></div></div>', 'map');
    say(T.map, { drop: 1 }); if (!pics('dash-map')) whenReady('dash-map', function () { if (S.screen === 'map') map(); }); }

  /* ---------------- MEET (PART 2.1): see it and hear it, say it with me, trace it ---------------- */
  var MEET = null;
  function meetItems(list, done, why) { if (!list.length) return done(); stopTicker(false); G.root.visible = true; RUN && (RUN.paused = true);
    var i = 0, step = 0, it = null, pad = null;
    function draw() { it = D.items[list[i]]; var c = clipOf(it);
      var big = '<p class="md-big he" dir="rtl">' + E(it.he) + '</p>', nm = '<p class="md-line">' + E(it.kind === 'syl' ? it.sound : it.name) + '</p>';
      var dots = '<div class="md-steps">' + [0, 1, 2].map(function (k) { return '<span class="' + (k <= step ? 'on' : '') + '"></span>'; }).join('') + '</div>';
      var body = step === 0 ? '<p class="md-line">' + E(it.hook) + '</p>' : step === 1 ? '<p class="md-say">' + E(T.say) + '</p><p class="md-line">' + E(it.hook) + '</p>' : '<p class="md-line">' + E(T.trace) + '</p><canvas class="md-trace" width="300" height="300" id="trace"></canvas>';
      screen('<div class="md-scr" style="background:rgba(40,20,0,.35)"><div class="md-card">' + K.pill('now', why || (list.length > 1 ? 'New ' + (i + 1) + ' of ' + list.length : 'New')) + (step < 2 ? big : '') + nm + body + dots +
        '<div class="md-row">' + (c ? K.tool('▶', 'Hear it', 'data-md="hearit" data-clip="' + c + '"') : '') + '<span id="nextslot">' + (step < 2 ? K.main('Next', 'data-md="next"') : '') + '</span></div></div>' + toolsHtml() + '</div>', 'meet');
      if (step === 0) { if (i === 0 && !why) say(it.kind === 'letter' ? T.meetL : T.meet, { drop: 1 }); hear(c); }
      if (step === 1) { say(T.say); hear(c); }
      if (step === 2) { say(T.trace, { drop: 1 }); pad = tracePad(document.getElementById('trace'), it, function () { var s = document.getElementById('nextslot'); if (s && !s.innerHTML) { s.innerHTML = K.main('Next', 'data-md="next"'); AU.chime(); say(T.traced, { drop: 1 }); } }); } }
    MEET = { pad: function () { return pad; }, next: function () { if (pad) { pad.stop(); pad = null; } step++; if (step > 2) { LE.meet(S.p, list[i], Date.now()); save(); step = 0; i++; if (i >= list.length) { MEET = null; return done(); } } draw(); } };
    draw(); }
  function clipOf(it) { return it.kind === 'nek' ? (it.vclip || it.clip) : it.clip; }
  /* TRACE: he paints over the letter's shape; done when most of the shape is covered (works for any letter or nekuda) */
  function tracePad(c, it, onDone) { if (!c) return { stop: function () {}, fill: function () {} }; var x = c.getContext('2d'), W = c.width, H = c.height;
    /* the letter is sized to fill most of the pad: measure it once, then draw it centered */
    var fs = Math.round(H * 0.8), font = function (k) { return '700 ' + Math.round(fs * k) + 'px MDHeb, "Noto Serif Hebrew", serif'; }, k = 1;
    x.font = font(1); x.direction = 'rtl'; x.textAlign = 'center'; var m0 = x.measureText(it.he), bw = (m0.actualBoundingBoxLeft + m0.actualBoundingBoxRight) || fs * 0.6, bh = (m0.actualBoundingBoxAscent + m0.actualBoundingBoxDescent) || fs * 0.7;
    k = Math.min(W * 0.72 / bw, H * 0.72 / bh, 1.6); var m1; x.font = font(k); m1 = x.measureText(it.he);
    var gx = W / 2 + (m1.actualBoundingBoxLeft - m1.actualBoundingBoxRight) / 2, gy = H / 2 + (m1.actualBoundingBoxAscent - m1.actualBoundingBoxDescent) / 2;
    function glyph(ctx, txt, col) { ctx.font = font(k); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.direction = 'rtl'; ctx.fillStyle = col; ctx.fillText(txt, gx, gy); }
    var m = cv(W, H), mx = m.getContext('2d'); glyph(mx, it.he, '#000'); if (it.kind === 'nek' && it.id !== 'n.shuruk') { mx.globalCompositeOperation = 'destination-out'; glyph(mx, it.he.charAt(0), '#000'); mx.globalCompositeOperation = 'source-over'; }
    var md = mx.getImageData(0, 0, W, H).data, pts = []; for (var yy = 0; yy < H; yy += 3) for (var xx = 0; xx < W; xx += 3) if (md[(yy * W + xx) * 4 + 3] > 100) pts.push([xx, yy]);
    var paintC = cv(W, H), px = paintC.getContext('2d'), gold = cv(W, H), gc = gold.getContext('2d');
    var hit = new Uint8Array(pts.length), n = 0, moves = 0, done = false, R = W * 0.075, R2 = R * R;
    function paint() { x.clearRect(0, 0, W, H); glyph(x, it.he, 'rgba(120,80,30,.3)');
      x.save(); x.globalAlpha = 0.55 + 0.25 * Math.sin(Date.now() / 300); x.drawImage(m, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = 'rgba(245,158,11,.7)'; x.fillRect(0, 0, W, H); x.restore();
      gc.clearRect(0, 0, W, H); gc.drawImage(m, 0, 0); gc.globalCompositeOperation = 'source-in'; gc.drawImage(paintC, 0, 0); gc.globalCompositeOperation = 'source-over';
      x.save(); x.shadowColor = 'rgba(255,190,40,.9)'; x.shadowBlur = 14; x.drawImage(gold, 0, 0); x.restore(); }
    function at(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
    var down = false, lastP = null;
    function brush(p) { px.fillStyle = '#F59E0B'; px.strokeStyle = '#F59E0B'; px.lineWidth = R * 2; px.lineCap = 'round'; px.beginPath(); if (lastP) { px.moveTo(lastP[0], lastP[1]); px.lineTo(p[0], p[1]); px.stroke(); } else { px.arc(p[0], p[1], R, 0, 7); px.fill(); } lastP = p; }
    function mark(p) { brush(p); for (var i = 0; i < pts.length; i++) if (!hit[i]) { var dx = pts[i][0] - p[0], dy = pts[i][1] - p[1]; if (dx * dx + dy * dy < R2) { hit[i] = 1; n++; } } moves++;
      if (!done && pts.length && n / pts.length > 0.6 && moves > 10) { done = true; onDone(); } }
    function pd(e) { down = true; lastP = null; try { c.setPointerCapture(e.pointerId); } catch (er) {} mark(at(e)); paint(); }
    function pm(e) { if (!down) return; mark(at(e)); paint(); }
    function pu() { down = false; lastP = null; }
    c.addEventListener('pointerdown', pd); c.addEventListener('pointermove', pm); c.addEventListener('pointerup', pu); c.addEventListener('pointercancel', pu); c.addEventListener('pointerleave', pu);
    var tm = setTimeout(function () { if (!done) { done = true; onDone(); } }, 12000);   /* a boy who cannot trace (keyboard only) is never stuck */
    var glowT = setInterval(function () { if (!document.body.contains(c)) return clearInterval(glowT); if (!down) paint(); }, 120);
    paint(); return { stop: function () { clearTimeout(tm); clearInterval(glowT); c.removeEventListener('pointerdown', pd); c.removeEventListener('pointermove', pm); },
      fill: function () { px.fillStyle = '#F59E0B'; px.fillRect(0, 0, W, H); for (var i = 0; i < pts.length; i++) hit[i] = 1; n = pts.length; moves = 99; paint(); if (!done) { done = true; onDone(); } } }; }

  /* ---------------- placement (first visit) ---------------- */
  function placeIntro() { screen('<div class="md-scr" style="background:rgba(40,20,0,.25)"><div class="md-card"><p class="md-line">' + E(T.place) + '</p><div class="md-row">' + K.main(WORDS.start || 'Start', 'data-md="place"') + '</div></div>' + toolsHtml() + '</div>', 'placeintro'); say(T.place, { drop: 1 }); }
  function startPlace() { var pl = new LE.Place(S.p, S.mastered, {}); runScene({ place: pl, lid: 'W1.1' }); }

  /* ---------------- a run ---------------- */
  function startLevel(lid) { if (!playable(lid)) return title(); S.p.cur = lid; var now = Date.now();
    var run = new LE.Run(S.p, lid, now, { focus: S.focus }); runScene({ run: run, lid: lid }); }
  function runScene(o) {
    var lid = o.lid, wid = worldOf(lid), w = D.worlds.filter(function (x) { return x.id === wid; })[0];
    askPics([WART[w.look] + '-sky', WART[w.look] + '-far', WART[w.look] + '-mid', WART[w.look] + '-near', 'dash-' + (S.rn || 'ari') + '-sheet', 'dash-end', 'dash-map']);
    setLook(w.look); G.root.visible = true; G.runner.texture = boyTex(S.rn || 'ari').runA;
    RUN = { o: o, lid: lid, wid: wid, z: 0, v: 0, lane: 0, target: 0, x: 0, lx0: 0, lt: 1, jy: 0, jt: -1, gates: [], orbs: [], fx: [], pts: 0, combo: 0, n: 0, total: 0, paused: false, waiting: false, slowT: 0, phase: '', seenKind: {}, learned: [], missed: [], gateT: 0.8, t: 0, ended: false, stumbleT: 0, cheerT: 0, focus: S.focus && !o.place, place: !!o.place };
    if (o.run) RUN.total = o.run.plan.queue.length;
    if (clipsReady(wid)) want(D.clipsFor(wid));
    var start = function () { if (RUN) RUN.paused = false; screen('<div id="hud"></div><div id="tip" hidden></div>' + toolsHtml(true), 'run'); hud(); AU.play(RUN.focus); startTicker(); };
    if (o.run && o.run.plan.meet.length) { RUN.learned = o.run.plan.meet.slice(); meetItems(o.run.plan.meet, start); } else start(); }
  function hud() { var h = document.getElementById('hud'); if (!h || !RUN) return; var lv = D.level(RUN.lid);
    h.innerHTML = '<div class="md-hudl">' + K.pill('subj', RUN.place ? 'Finding your spot' : lv.title) + (RUN.phase ? K.pill('now', RUN.phase) : '') + '</div><div class="md-hudr">' +
      (RUN.place ? '' : K.pill('prog', Math.min(RUN.n + 1, Math.max(RUN.total, RUN.n + 1)) + ' of ' + Math.max(RUN.total, RUN.n + 1))) + K.pill('rank', '⭐ ' + RUN.pts) + (RUN.combo >= 2 ? '<span class="tlk-pill tlk-rank" style="background:' + comboCol() + ';color:#4A1D00">Combo ×' + RUN.combo + '</span>' : '') + '</div>'; }
  function comboCol() { var k = Math.min(RUN.combo, 10) / 10; return 'hsl(' + Math.round(48 - k * 26) + ',95%,' + Math.round(80 - k * 18) + '%)'; }
  function tip(t) { var el = document.getElementById('tip'); if (!el) return; if (!t) { el.hidden = true; return; } el.textContent = t; el.hidden = false; }
  var ticking = false;
  function startTicker() { ticking = true; if (app) app.ticker.start(); }
  function stopTicker(hide) { ticking = false; if (app) app.ticker.stop(); if (hide && G.root) G.root.visible = false; }
  function stopRun() { AU.stop(); stopTicker(true); RUN = null; clearGates(); }
  function clearGates() { if (!G.gates) return; G.gates.removeChildren().forEach(function (c) { c.destroy({ children: true }); }); G.tabs.removeChildren().forEach(function (c) { c.destroy({ children: true }); }); G.fxl.removeChildren().forEach(function (c) { c.destroy(); }); }

  /* ---- making a gate in the scene ---- */
  var HEB = '"MDHeb","Noto Serif Hebrew","Frank Ruhl Libre",serif', LAT = 'system-ui,"Segoe UI",Roboto,Arial,sans-serif';
  function txt(s, he, size, col) { var t = new PX.Text(s, { fontFamily: he ? HEB : LAT, fontWeight: he ? '700' : '800', fontSize: size, fill: col || '#3B1F0A', padding: Math.round(size * 0.35), align: 'center' }); t.anchor.set(0.5); t.resolution = 1.5; return t; }
  function spawn(G1) { var g = { G: G1, z: 30, row: 0, rows: [], frame: new PX.Container(), done: false, crossed: false, glow: !!G1.glow };
    var gp = pics(G1.phase === 'gold' ? 'dash-gate-gold' : 'dash-gate');
    if (gp) { /* the painted gateway, stretched by its middle so the pillars keep their shape (nine-slice) */ var gt = PX.Texture.from(gp[0]); g.ns = new PX.NineSlicePlane(gt, 270, 370, 270, 60); g.frame.addChild(g.ns); }
    else { var pl = new PX.Sprite(G.tx.pillar), pr = new PX.Sprite(G.tx.pillar), li = new PX.Sprite(G1.phase === 'gold' ? G.tx.lintelGold : G.tx.lintel); g.pl = pl; g.pr = pr; g.li = li; g.frame.addChild(pl, pr, li); }
    var P = G1.prompt || {}; g.pt = P.he ? txt(P.he, true, 96) : txt(G1.kind === 'hear' ? (needClipText(G1) || '🔊') : '', false, 70); g.frame.addChild(g.pt);
    G.gates.addChildAt(g.frame, 0);
    var rows = G1.parts || [{ choices: G1.choices }];
    rows.forEach(function (r, k) { var row = { z: 30 + k * 7, tabs: [] }, n = r.choices.length, lanes = n === 2 ? [-1, 1] : [-1, 0, 1];
      r.choices.forEach(function (c, i) { var t = new PX.Container(), bg = new PX.Sprite(G.tx.tablet), gl = new PX.Sprite(G.tx.glow); bg.anchor.set(0.5); gl.anchor.set(0.5); gl.visible = false;
        var label = c.he ? txt(c.he, true, 110) : txt(c.label || '', false, c.label && c.label.length > 7 ? 44 : 56); label.y = c.he ? 6 : 0; t.addChild(gl, bg, label); t.c = c; t.lane = lanes[i]; t.gl = gl; t.label = label; row.tabs.push(t); G.tabs.addChild(t); });
      g.rows.push(row); });
    g.rowsData = rows; return g; }
  function needClipText(G1) { var it = D.items[G1.item]; if (G1.prompt && G1.prompt.clip && BUF[G1.prompt.clip] && !AU.muted) return ''; return S.test || S.stand ? (G1.prompt && G1.prompt.text || '') : ''; }
  function gateSpeak(G1, g) { var stale = function () { return !RUN || g.crossed; }, it = D.items[G1.item];
    var first = !RUN.seenKind[G1.kind]; RUN.seenKind[G1.kind] = 1; var line = T[G1.kind];
    if (first || RUN.focus) { tip(line); say(line, { stale: stale, drop: 1 }); } else tip(line);
    if (G1.kind === 'hear' || G1.kind === 'build') hear(G1.prompt.clip, { stale: stale }); }

  /* ---- the frame loop ---- */
  var SPEED = 1;
  function tick() { if (!RUN || !ticking) return; var dt = Math.min(0.05, app.ticker.deltaMS / 1000) * SPEED; RUN.t += dt; var R = RUN, reduce = S.reduce;
    /* speed: run, walk in Focus Mode, a little faster in the Gold Rush, slower for 2 s after a miss, stopped while waiting */
    var vT = R.ended ? 0 : R.paused ? 0 : R.focus ? 3.2 : R.phase === T.gold ? 8.2 : 6; if (R.slowT > 0) { R.slowT -= dt; vT *= 0.5; }
    var g0 = R.gates[0]; if (R.focus && g0 && !g0.crossed && g0.rows[g0.row].z <= 8.5 && !R.go) { vT = 0; if (!R.waiting) { R.waiting = true; waitUi(true); } }
    R.v += (vT - R.v) * Math.min(1, dt * 4); var dz = R.v * dt; R.z += dz;
    /* lane changes: about 120 ms with easing; buffered input */
    if (!R.paused && IN.buf.length && R.lt >= 0.7) { var a = IN.buf.shift(); if (a === 0) { if (R.jt < 0) { R.jt = 0; AU.whoosh(); } } else { var nt = Math.max(-1, Math.min(1, R.target + a)); if (nt !== R.target) { R.lx0 = R.x; R.target = nt; R.lt = 0; AU.whoosh(); } } }
    if (R.lt < 1) { R.lt = Math.min(1, R.lt + dt / 0.12); var e = 1 - Math.pow(1 - R.lt, 3); R.x = R.lx0 + (R.target * V.lane - R.lx0) * e; }
    if (R.jt >= 0) { R.jt += dt / 0.55; R.jy = Math.sin(Math.min(1, R.jt) * Math.PI); if (R.jt >= 1) { R.jt = -1; R.jy = 0; R.land = 0.15; puff(V.w / 2, V.h * 0.86, 5); } }
    V.camX += (R.x * 0.55 - V.camX) * Math.min(1, dt * 6);
    /* the next gate */
    if (!R.gates.length && !R.ended && !R.paused) { R.gateT -= dt; if (R.gateT <= 0) nextGate(); }
    R.gates.forEach(function (g) { g.rows.forEach(function (r) { r.z -= dz; }); });
    R.gates.forEach(function (g) { if (g.crossed) return; var row = g.rows[g.row];
      if (g.G.magnet && row.z < V.zR + 3.2) { var rt = row.tabs.filter(function (t) { return t.c.right; })[0]; if (rt && R.target !== rt.lane) { g.helped = true; R.lx0 = R.x; R.target = rt.lane; R.lt = 0; } }
      if (row.z <= V.zR) cross(g); });
    for (var i = R.gates.length - 1; i >= 0; i--) { var gg = R.gates[i], zl = gg.rows[gg.rows.length - 1].z; if (gg.crossed && zl < 0.9) { gg.frame.destroy({ children: true }); gg.rows.forEach(function (r) { r.tabs.forEach(function (t) { t.destroy({ children: true }); }); }); R.gates.splice(i, 1); } }
    /* light orbs between gates: jump to catch them (a bonus; missing one costs nothing) */
    if (!R.focus && !R.place && R.gates.length && R.gates[0].crossed === false && R.gates[0].rows[0].z > 22 && !R.orbs.length && Math.random() < dt * 0.25) orb();
    R.orbs.forEach(function (o) { o.z -= dz; }); for (var j = R.orbs.length - 1; j >= 0; j--) { var ob = R.orbs[j]; if (!ob.got && ob.z <= V.zR + 0.3 && ob.z > V.zR - 0.5 && Math.abs(ob.x - R.x) < 0.6 && R.jy > 0.4) { ob.got = 1; R.pts++; hud(); AU.sparkle(); burst(ob.sp.x, ob.sp.y, 10, G.tx.white); ob.sp.visible = false; }
      if (ob.z < 1) { ob.sp.destroy(); R.orbs.splice(j, 1); } }
    var hc = document.getElementById('howto'); if (hc && R.gates[0] && !R.gates[0].crossed && R.gates[0].rows[0].z < 10 && hc.style.opacity !== '0') hc.style.opacity = '0';
    draw(dt, reduce);
    if (R.cheerT > 0) { R.cheerT -= dt; if (R.cheerT <= 0) endRun(); } }
  function orb() { var lane = [-1, 0, 1][Math.floor(Math.random() * 3)], sp = new PX.Sprite(G.tx.orb); sp.anchor.set(0.5); G.tabs.addChild(sp); RUN.orbs.push({ z: 26, x: lane * V.lane, sp: sp }); if (!RUN.toldJump) { RUN.toldJump = 1; } }
  function draw(dt, reduce) { var R = RUN, w = V.w, h = V.h;
    /* parallax: the far layers move a little as he changes lanes */
    G.far.tilePosition.x = -V.camX * 18; G.mid.tilePosition.x = -V.camX * 40; G.near.tilePosition.x = -V.camX * 160 - (reduce ? 0 : R.z * 4);
    /* the path: sand, three lanes, pebbles and ripples that stream toward him */
    var gr = G.ground; gr.clear(); var L = G.L, zf = 60, zn = 1.2, hw = V.lane * 1.5 + 0.35;
    gr.beginFill(0xFFF1D6, 0.35); gr.drawPolygon([sx(-hw, zf), sy(zf), sx(hw, zf), sy(zf), sx(hw, zn), sy(zn), sx(-hw, zn), sy(zn)]); gr.endFill();
    var step = 3, off = R.z % step; for (var z = zn + step - off; z < 30; z += step) { var a = Math.max(0, Math.min(0.5, 6 / z)); gr.beginFill(0xFFF1D6, a * 0.5); gr.drawPolygon([sx(-hw, z), sy(z), sx(hw, z), sy(z), sx(hw, z + 0.35), sy(z + 0.35), sx(-hw, z + 0.35), sy(z + 0.35)]); gr.endFill();
      [-0.5, 0.5].forEach(function (lx) { var r = Math.max(1.5, 0.09 * V.f / z); gr.beginFill(0xA77A4A, Math.min(1, 9 / z)); gr.drawCircle(sx(lx * V.lane, z), sy(z), r); gr.endFill(); }); }
    /* the runner */
    var bt = boyTex(S.rn || 'ari'), run = R.v > 0.5; G.runner.texture = R.cheerT > 0 ? bt.cheer : R.stumbleT > 0 ? bt.stumble : R.jy > 0 ? bt.jump : run && Math.floor(R.t * (R.v > 5 ? 9 : 5)) % 2 ? bt.runB : bt.runA;
    if (R.stumbleT > 0) R.stumbleT -= dt; var sq = R.land > 0 ? (R.land -= dt, 1 - R.land * 0.8) : 1, rs, bob = 0;
    if (bt.real) { rs = Math.min(h * 0.3, w * 0.4) / bt.h; G.runner.anchor.set(0.5, 1); if (run && !R.jy && R.cheerT <= 0 && R.stumbleT <= 0) { var ph = R.t * (R.v > 5 ? 14 : 8); bob = Math.abs(Math.sin(ph)) * h * 0.012; G.runner.rotation = Math.sin(ph) * 0.035; } else G.runner.rotation = 0; }
    else { rs = Math.min(h * 0.37, w * 0.48) / 350; G.runner.anchor.set(0.5, 1); G.runner.rotation = 0; }
    G.runner.scale.set(rs * (2 - sq), rs * sq); G.runner.position.set(sx(R.x, V.zR), sy(V.zR) - R.jy * h * 0.13 - bob);
    G.shadow.clear(); G.shadow.beginFill(0x000000, 0.15 * (1 - R.jy * 0.6)); G.shadow.drawEllipse(sx(R.x, V.zR), sy(V.zR), h * 0.06 * (1 - R.jy * 0.3), h * 0.014); G.shadow.endFill();
    /* gates and their choices (kept readable: never smaller than a set size, spread apart when far) */
    R.gates.forEach(function (g) { placeGate(g); });
    R.orbs.forEach(function (o) { var s = V.f / o.z; o.sp.visible = !o.got && o.z > 1; o.sp.position.set(sx(o.x, o.z), sy(o.z) - 1.15 * s); o.sp.width = o.sp.height = Math.max(18, 0.6 * s); o.sp.alpha = Math.min(1, (28 - o.z) / 6); });
    /* effects */
    for (var i = R.fx.length - 1; i >= 0; i--) { var p = R.fx[i]; p.t += dt; p.sp.x += p.vx * dt; p.sp.y += p.vy * dt; p.vy += 600 * dt * p.gv; p.sp.alpha = Math.max(0, 1 - p.t / p.life); if (p.t >= p.life) { p.sp.destroy(); R.fx.splice(i, 1); } }
    if (R.shake > 0 && !reduce) { R.shake -= dt; G.root.position.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4); } else G.root.position.set(0, 0); }
  function hex(c) { return parseInt(String(c).replace('#', ''), 16); }
  function placeGate(g) { var minW = Math.max(84, Math.min(170, V.w * (g.rows[0].tabs.length === 2 ? 0.26 : 0.2))), w = V.w;
    var zF = g.rows[0].z, s = V.f / Math.max(0.6, zF), alpha = Math.max(0, Math.min(1, (30 - zF) / 5));
    g.rows.forEach(function (row, k) { var z = Math.max(0.6, row.z), sc = V.f / z, tw = Math.max(0.95 * sc, k === g.row || z < 18 ? minW : minW * 0.6), sp = Math.max(V.lane * sc, tw * 1.08), cx = sx(0, z), y = sy(z) - Math.max(0.95 * sc, tw * 0.62);
      row.tabs.forEach(function (t) { var a = row.z > V.zR + 0.01 ? Math.max(0, Math.min(1, (34 - row.z - k * 2) / 6)) : Math.max(0, (row.z - 0.9) / 1.5) * 0.9; t.alpha = row.done ? Math.min(t.alpha, 0.0) : a; t.visible = t.alpha > 0.01; t.position.set(cx + t.lane * sp, y); t.scale.set(tw / 256);
        t.gl.visible = g.glow && t.c.right && !row.done; if (t.gl.visible) { t.gl.scale.set(1.25 + 0.08 * Math.sin(RUN.t * 6)); } }); });
    var zg = Math.max(0.6, g.rows[g.rows.length - 1].z), sg = V.f / zg, tw0 = Math.max(0.95 * sg, minW), spg = Math.max(V.lane * sg, tw0 * 1.08), half = Math.max(1.5 * V.lane * sg + 0.45 * sg, 1.5 * spg + tw0 * 0.3), gx = sx(0, zg), gb = sy(zg);
    var tabTop = gb - Math.max(0.95 * sg, tw0 * 0.62) - tw0 * 0.39, lh = Math.max(0.5 * sg, Math.min(70, tw0 * 0.42)), gh = Math.max(2.2 * sg, gb - tabTop + lh * 0.25), pw = Math.max(0.3 * sg, Math.min(26, tw0 * 0.14));
    if (g.ns) { /* the painted gate: sized so the panel on its beam holds a big symbol; the beam sits just above the choices, the pillars outside them */
      var s = Math.max(0.08, Math.min(tw0 * 0.6, Math.max(60, tw0 * 0.42)) / 140), top = tabTop - 335 * s, GH = gb - top, GW = 2 * spg + tw0 * 1.1 + 2 * 250 * s;
      g.ns.scale.set(s); g.ns.width = GW / s; g.ns.height = Math.max(440, GH / s); g.ns.position.set(gx - GW / 2, top);
      g.pt.scale.set(Math.max(0.3, (140 * s * 0.66) / 96)); g.pt.position.set(gx, top + 212 * s); }
    else { g.pl.position.set(gx - half - pw / 2, gb - gh); g.pl.width = pw; g.pl.height = gh; g.pr.position.set(gx + half - pw / 2, gb - gh); g.pr.width = pw; g.pr.height = gh;
    g.li.position.set(gx - half - pw * 0.7, gb - gh - lh * 0.75); g.li.width = 2 * half + pw * 1.4; g.li.height = lh;
    var ps = lh * 0.62 / 96; g.pt.scale.set(Math.max(ps, 0.3)); g.pt.position.set(gx, gb - gh - lh * 0.75 + lh * 0.5); } g.frame.alpha = g.crossed ? Math.max(0, (zg - 0.9) / 1.2) : Math.max(0, Math.min(1, (34 - zg) / 6)); }
  function puff(x, y, n) { if (S.reduce) n = Math.min(n, 2); for (var i = 0; i < n; i++) { var sp = new PX.Sprite(G.tx.dust); sp.anchor.set(0.5); sp.position.set(x + (Math.random() - 0.5) * 40, y); sp.scale.set(1.2 + Math.random()); G.fxl.addChild(sp); RUN.fx.push({ sp: sp, vx: (Math.random() - 0.5) * 80, vy: -30 - Math.random() * 40, gv: 0.05, t: 0, life: 0.5 }); } }
  function burst(x, y, n, tex) { if (S.reduce) n = Math.min(n, 4); if (RUN.fx.length > 80) return; for (var i = 0; i < n; i++) { var sp = new PX.Sprite(tex || G.tx.gold); sp.anchor.set(0.5); sp.position.set(x, y); sp.scale.set(0.8 + Math.random() * 1.2); G.fxl.addChild(sp); var a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 260; RUN.fx.push({ sp: sp, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, gv: 0.6, t: 0, life: 0.7 + Math.random() * 0.4 }); } }

  /* ---- the flow of gates ---- */
  function nextGate() { var R = RUN, src = R.o.place || R.o.run, x = R.pend || src.next(Date.now()); R.pend = null;
    if (!x) { return finishRun(); }
    if (x.reteach) { var id = x.reteach; R.paused = true; tip(''); say(T.reteach); meetItems([id], function () { screen('<div id="hud"></div><div id="tip" hidden></div>' + toolsHtml(true), 'run'); hud(); R.paused = false; R.gateT = 0.6; startTicker(); }, 'Again'); return; }
    var G1 = x.gate; R.cur = G1; var ph = G1.phase === 'warm' ? T.warm : G1.phase === 'gold' ? T.gold : R.place ? '' : 'Run';
    if (ph !== R.phase) { R.phase = ph; hud(); if (ph === T.gold) { banner(T.gold); AU.fanfare(); R.pend = x; R.gateT = 1.5; return; } }   /* the banner plays BEFORE the gate comes: nothing ever covers a gate */
    var g = spawn(G1); R.gates.push(g); gateSpeak(G1, g); if (G1.kind === 'build') builtShow('');
    R.go = false; }
  function cross(g) { var R = RUN, row = g.rows[g.row], lane = R.target, pick = row.tabs.filter(function (t) { return t.lane === lane; })[0], ok = !!(pick && pick.c.right), helped = !!g.helped && ok;
    row.done = true; var rt = row.tabs.filter(function (t) { return t.c.right; })[0];
    if (g.G.kind === 'build') { g.okAll = (g.okAll !== false) && ok; builtShow((document.getElementById('built') ? document.getElementById('built').textContent : '') + rt.c.he.replace('◌', ''));
      if (ok) { AU.chime(); burst(pick.x, pick.y, 10); } else { AU.thud(); R.stumbleT = 0.45; }
      if (g.row < g.rows.length - 1) { g.row++; return; } ok = g.okAll; }
    g.crossed = true; R.waiting = false; waitUi(false); tip('');
    var res = (R.o.place || R.o.run).answer(g.G, ok, Date.now(), helped && !R.place ? true : false);
    if (g.G.kind === 'build' && ok) hear(D.items[g.G.item].clip);
    if (res && res.ev && !R.place) ev(g.G, res.ev);
    else if (R.place && !helped) ev(g.G, { id: g.G.item, ok: ok, first: ok });
    R.n++; if (ok) { R.pts++; R.combo++; AU.chime(); if (pick) burst(pick.x, pick.y - 10, 22); if (R.combo % 3 === 0) { AU.rise(R.combo); R.shake = 0.18; } }
    else { R.combo = 0; AU.thud(); R.slowT = 2; R.stumbleT = 0.5; if (R.missed.indexOf(g.G.item) < 0 && R.missed.length < 4) R.missed.push(g.G.item); if (res && res.card && !R.place) howTo(res.card, g.G); else if (R.place) say(T.again, { drop: 1 }); }
    if (!R.place && ok && R.learned.indexOf(g.G.item) < 0 && g.G.isNew) R.learned.push(g.G.item);
    if (g.G.kind === 'look' && !ok) { var pk = pick && pick.c.id; if (pk && LE.looksOf(g.G.item).indexOf(pk) >= 0 && !(R.pairs || []).some(function (q) { return q[0] === g.G.item && q[1] === pk; })) R.pairs = (R.pairs || []).concat([[g.G.item, pk]]); }
    hud(); save(); R.gateT = ok ? 0.9 : 2.6;
    if (R.focus && R.n % 5 === 0 && R.n > 0) { R.paused = true; setTimeout(function () { if (RUN === R) brk(); }, 900); }
    setTimeout(function () { var b = document.getElementById('built'); if (b) b.remove(); }, 1500); }
  function ev(G1, e) { var it = D.items[e.id]; post({ t: 'ev', skill: 'KRI.DASH.' + G1.world + '.' + e.id, item: G1.kind + ':' + (it.he || it.name), ok: !!e.ok, first: !!e.first }); }
  function builtShow(t) { var b = document.getElementById('built'); if (!b) { b = document.createElement('div'); b.id = 'built'; b.className = 'he'; b.dir = 'rtl'; UI.appendChild(b); } b.textContent = t; }
  function banner(t) { var b = document.createElement('div'); b.id = 'banner'; b.textContent = t; UI.appendChild(b); setTimeout(function () { b.remove(); }, 1300); }
  function waitUi(on) { var g = document.getElementById('go'); if (on && !g) { var d = document.createElement('div'); d.id = 'go'; d.innerHTML = K.main('Go', 'data-md="go"'); UI.appendChild(d); tip(T.focusGo); if (RUN && RUN.gates[0]) { var G1 = RUN.gates[0].G; if (G1.kind === 'hear') hear(G1.prompt.clip); } }
    if (!on && g) g.remove(); }
  function goNow() { if (!RUN || !RUN.waiting) return; RUN.go = true; RUN.waiting = false; waitUi(false); }
  function brk() { var d = document.createElement('div'); d.id = 'brk'; d.className = 'md-scr'; d.style.background = 'rgba(40,20,0,.3)'; d.innerHTML = '<div class="md-card"><p class="md-line">' + E(T.focusBreak) + '</p><div class="md-row">' + K.main('Keep going', 'data-md="keep"') + '</div></div>'; UI.appendChild(d); say(T.focusBreak, { drop: 1 }); }
  /* the "How to do it" card (PART 2.5): about 4 seconds, the music keeps going; the difference glows; never covers the gate */
  function howTo(c, G1) { var old = document.getElementById('howto'); if (old) old.remove(); var d = document.createElement('div'); d.id = 'howto'; d.setAttribute('role', 'status');
    var cp = pics('dash-card'); if (cp) { d.style.backgroundImage = 'url(' + cp[0].src + ')'; d.style.backgroundSize = '100% 100%'; }
    d.innerHTML = '<canvas width="192" height="192"></canvas><div><small>' + E(T.again) + '</small><p>' + E(c.line) + '</p></div>'; UI.appendChild(d);
    spotDraw(d.querySelector('canvas'), c); say(c.line, { drop: 1 }); hear(c.clip, { drop: 1 });
    setTimeout(function () { d.style.opacity = '0'; setTimeout(function () { d.remove(); }, 300); }, 4200); }
  function spotDraw(c, card) { var x = c.getContext('2d'), W = c.width, H = c.height; x.font = '700 ' + Math.round(H * 0.62) + 'px MDHeb, serif'; x.textAlign = 'center'; x.direction = 'rtl';
    var m = x.measureText(card.he), l = W / 2 - m.actualBoundingBoxLeft, r = W / 2 + m.actualBoundingBoxRight, base = H * 0.7, top = base - m.actualBoundingBoxAscent, bot = base + m.actualBoundingBoxDescent;
    if (card.spot) { var px = r - card.spot[0] * (r - l), py = top + card.spot[1] * (bot - top), g = x.createRadialGradient(px, py, 2, px, py, W * 0.2); g.addColorStop(0, 'rgba(255,200,50,.95)'); g.addColorStop(1, 'rgba(255,200,50,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    x.fillStyle = '#3B1F0A'; x.fillText(card.he, W / 2, base); }

  /* ---- end of a run (PART 1.7) ---- */
  function finishRun() { var R = RUN; if (R.ended) return; R.ended = true; R.cheerT = 1.4; tip(''); AU.fanfare(); }
  function endRun() { var R = RUN; if (!R) return; var now = Date.now();
    if (R.place) { R.o.place.finish(); save(); stopRun(); var lid = LE.current(S.p); setLook(D.worlds.filter(function (w) { return w.id === worldOf(lid); })[0].look);
      screen('<div class="md-scr" style="background:url(' + titleBg() + ') center/cover"><div class="md-card"><p class="md-line">' + E(T.placed) + '</p><div class="md-row">' + levelPills(lid) + '</div><div class="md-row">' + (playable(lid) ? K.main(WORDS.start || 'Start', 'data-md="placed"') : '') + K.quiet('Pick a level', 'data-md="map"') + '</div></div>' + toolsHtml() + '</div>', 'placed');
      say(T.placed, { drop: 1 }); return; }
    var fin = R.o.run.finish(now); save(); var lid2 = R.lid, missed = R.missed.slice(0, 4), learned = R.learned.slice(0, 6), pairs = (R.pairs || []).slice(0, 2); stopRun();
    var seenHe = {}; learned = learned.filter(function (i) { var h = D.items[i].he; if (seenHe[h]) return false; seenHe[h] = 1; return true; }); var sentence = 'Today you learned: ';
    var chips = learned.map(function (i) { var it = D.items[i]; return K.quiet(it.he, 'data-md="hearit" data-clip="' + (clipOf(it) || '') + '" aria-label="Hear ' + E(it.name) + '"', 'he'); }).join('') +
      '</div><div class="md-learned">' + pairs.map(function (p) { return '<span class="md-line" style="flex-basis:100%">the difference between ' + heSpan(D.items[p[0]].he) + ' and ' + heSpan(D.items[p[1]].he) + '</span>'; }).join('');
    var reviewed = !learned.length ? '<p class="md-line">You made your sounds stronger today.</p>' : '';
    var tb = missed.length ? '<p class="md-line">' + E(T.teach) + '</p>' + teachHtml(missed) : '';
    var eb = pics('dash-end') ? bgDiv('dash-end') : '';
    screen('<div class="md-scr" style="' + (eb ? '' : 'background:url(' + endBg() + ') center/cover no-repeat') + '">' + eb + '<div class="md-card">' + '<div class="md-row">' + K.pill('rank', stars(fin.stars)) + K.pill('subj', D.level(lid2).title) + K.pill('rank', '⭐ ' + R.pts) + '</div>' +
      (learned.length ? '<p class="md-line">' + E(sentence) + '</p><div class="md-learned">' + chips + '</div>' : reviewed) + tb +
      '<div class="md-row">' + K.main('Play again', 'data-md="again"') + K.quiet('Pick a level', 'data-md="map"') + K.quiet(WORDS.close || 'Close', 'data-md="close"') + '</div></div>' + toolsHtml() + '</div>', 'end');
    say(T.end, { drop: 1 }); if (missed.length) teachWire(missed);
    post({ t: 'done', lv: lid2, stars: fin.stars, w: worldOf(lid2) }); }
  /* TEACH IT BACK: drag (or tap, then tap) each item he missed to its match */
  function teachHtml(ids) { var R2 = LE.shuffle(ids, Math.random); return '<div class="md-tb"><div class="md-col">' + ids.map(function (i) { return '<div class="md-chip he" data-tb="' + i + '" tabindex="0" role="button" aria-label="' + E(D.items[i].name) + '">' + E(D.items[i].he) + '</div>'; }).join('') + '</div><div class="md-col">' +
    R2.map(function (i) { var it = D.items[i]; return '<div class="md-chip md-t" data-tt="' + i + '">' + E(it.kind === 'syl' ? it.sound : it.name) + '</div>'; }).join('') + '</div></div>'; }
  function teachWire(ids) { var sel = null, left = ids.length, drag = null;
    function done(id, t) { var c = UI.querySelector('[data-tb="' + id + '"]'); if (!c || c.classList.contains('md-ok')) return; c.classList.add('md-ok'); t.classList.add('md-ok'); t.textContent = D.items[id].he + '  ' + t.textContent; t.classList.add('he'); AU.chime(); left--; if (!left) say(T.taught, { drop: 1 }); }
    function tryAt(id, t) { if (!t) return; if (t.getAttribute('data-tt') === id) done(id, t); else { say(T.again, { drop: 1 }); } }
    UI.querySelectorAll('[data-tb]').forEach(function (c) { var id = c.getAttribute('data-tb');
      c.addEventListener('pointerdown', function (e) { if (c.classList.contains('md-ok')) return; sel = id; UI.querySelectorAll('.md-sel').forEach(function (x) { x.classList.remove('md-sel'); }); c.classList.add('md-sel'); drag = { c: c, x: e.clientX, y: e.clientY }; try { c.setPointerCapture(e.pointerId); } catch (x) {} hear(clipOf(D.items[id]), { drop: 1 }); });
      c.addEventListener('pointermove', function (e) { if (!drag || drag.c !== c) return; c.style.transform = 'translate(' + (e.clientX - drag.x) + 'px,' + (e.clientY - drag.y) + 'px)'; c.style.zIndex = 5; });
      c.addEventListener('pointerup', function (e) { if (!drag || drag.c !== c) return; c.style.transform = ''; c.style.zIndex = ''; var moved = Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 12; drag = null;
        if (moved) { c.style.visibility = 'hidden'; var t = document.elementFromPoint(e.clientX, e.clientY); c.style.visibility = ''; tryAt(id, t && t.closest && t.closest('[data-tt]')); } });
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { sel = id; c.classList.add('md-sel'); } }); });
    UI.querySelectorAll('[data-tt]').forEach(function (t) { t.addEventListener('click', function () { if (sel) tryAt(sel, t); }); }); }

  /* for the tests and the preview page: the state, and a way to answer without steering (made-up boys only) */
  window.MD_GAME = { app: function () { return app; }, S: S, T: T, run: function () { return RUN; }, V: V, VQ: VQ, AU: AU,
    steer: steer, jump: jump, go: goNow, trace: function () { var c = document.getElementById('trace'); return c; },
    laneOfRight: function () { var g = RUN && RUN.gates[0]; if (!g) return null; var t = g.rows[g.row].tabs.filter(function (x) { return x.c.right; })[0]; return t ? t.lane : null; },
    meetNext: function () { if (MEET) MEET.next(); }, traceFill: function () { var p = MEET && MEET.pad(); if (p) p.fill(); }, fast: function (k) { SPEED = k || 1; } };
})();
