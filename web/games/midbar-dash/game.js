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
    lantern: 'Zeidy\u2019s lantern', water: 'water for the camp', home: 'everyone home', freedFriend: 'You freed {f}! He joins your caravan.', foundThing: 'You found {t}!', freedSound: 'You freed', scroll: 'Zeidy\u2019s scroll', missionNew: 'Free {n} new sounds and reach the next camp!', missionGo: 'Run to the next camp! Stay ahead of the storm!', missionBoss: 'The Great Gate! Free {f}!',
    obGap: 'A gap in the planks! Jump it!', obTumble: 'A tumbleweed! Jump it or dodge it!', obPool: 'A water pool! Jump over it!', windT: 'A wind gust! Hold on!',
    fix: 'Fix-It Tent', fixGo: 'The Fix-It Tent. We practice the tricky ones, nice and slow.', fixDone: 'You fixed', fixMore: 'Some still need practice. Come back to the tent soon!', fixAsk: 'That was a hard one. The Fix-It Tent can help!',
    ride: 'Camel ride! Four right in a row!', rideEnd: 'Great riding! The camel needs a rest.', rideMiss: 'The camel stops to rest. Read on!',
    tent: 'Treasure Tent', tentLine: 'Spend the light you earned by reading!', chest: 'A treasure chest! +5 light!', owned: 'Yours', wear: 'Use it', wearing: 'Using it', buy: 'Get it',
    stormBlew: 'The storm blew away {n} light!', water0: 'Water spilled!', waterOut: 'Out of water! The caravan rests. Try again!', waterSave: 'Your camel outran the storm!', waterCamp: 'You reached camp with water left!', shuffle: 'Watch out! The doors switch!',
    refill: 'Water refilled!', camelWait: 'Your camel waited for you!', riding: 'Riding! Don\u2019t miss!', chestRead: 'Grab the chest that says', chestRight: 'The right chest! +5 light', chestWrong: 'Empty! Look again next time.',
    sandFace: 'Pfff! A face full of sand!',
    escape: 'The storm is surging! Read fast and RUN!', escaped: 'You outran the storm! +3', escapeTry: 'Phew! Keep running!',
    rulesH: 'How to get home', rule1h: 'Read the sign', rule1: 'The right door opens. A wrong door holds you back.', rule2h: 'The storm', rule2: 'It is right behind you. Right doors push it back.', rule3h: 'Your light', rule3: 'Gather light. If the storm catches you, it blows away.', rulesGo: 'Run!',
    blocked: 'Bonk! Not this door.',
    findRight: 'Find the right door to get through!',
    gotThrough: 'That\'s it! Now you know it.',
    daily: 'Daily Gate', dailyGo: 'The Daily Gate! Every sound you know, mixed.', stormHit: 'The storm caught you! Shake it off!', storm1: 'A sandstorm is behind you! Read right to stay ahead!', quick: 'Quick Gate! Double light!',
    hear: 'Listen. Run through the one you hear.', hearW: 'Read it. Run through the one that says it.',
    look: 'Listen. Find it. Watch out for its look-alikes!',
    name: 'Read it. Run to its name or sound.',
    build: 'Build what you hear, piece by piece.',
    rule: 'Read it. Run to the group it belongs in.',
    mean: 'Read it. Run to what it means.',
    order: 'Run through the pieces in siddur order.',
    meetW: 'Meet something new. Read it, then say it with me.',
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
    jump: 'Jump for the stars!',
    rocks: 'Jump over the rocks for extra light!',
    record: 'New record!',
    trail: 'New trail of light!',
    boss: 'The Great Gate!',
    worldDone: 'World complete! The great gate is open.',
    finale: 'You reached the camp!', finale2: 'Zeidy Shlomo is so proud. You read across the whole midbar!', finaleGo: 'See my stars',
    letsGo: 'Let’s go!', pickOne: 'Pick a door! Run left or right.'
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
      S.staffFocus = !!d.focus; S.focus = S.staffFocus || !!S.p.fm; S.mastered = Array.isArray(d.mastered) ? d.mastered.filter(function (x) { return /^LK\.KRI\./.test(x); }) : []; S.grade = d.grade; S.want = typeof d.lv === 'string' && D.level(d.lv) ? d.lv : ''; boot(); }   /* lv: opened from a lesson's Done screen: his Play goes to that rung's level (if it is open to him) */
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
    whoosh: function () { if (!this.ctx) return; var c = this.ctx, n = Math.floor(c.sampleRate * 0.18), b = this.wb || (this.wb = c.createBuffer(1, n, c.sampleRate)); if (!this.noiseMade) { var d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n); this.noiseMade = 1; }
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = 900; g.gain.value = 0.12; s.connect(f); f.connect(g); g.connect(this.fx); s.start(); },
    rise: function (k) { var b = 523 * Math.pow(2, Math.min(k, 8) / 12); this.tone(b, 0, 0.15, 0.12, 'triangle'); this.tone(b * 1.5, 0.08, 0.2, 0.1, 'triangle'); },
    orb: function (k) { var f = 880 * Math.pow(2, (Math.min(k, 9) * 2) / 12); this.tone(f, 0, 0.12, 0.08); this.tone(f * 1.5, 0.04, 0.16, 0.05); },
    sparkle: function () { this.tone(1568, 0, 0.12, 0.08); this.tone(2093, 0.05, 0.16, 0.06); },
    /* noise for sand, dust and drums (made once) */
    nz: function (sec) { var c = this.ctx; this.nb = this.nb || {}; var k = Math.round(sec * 10); if (this.nb[k]) return this.nb[k]; var n = Math.floor(c.sampleRate * sec), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return (this.nb[k] = b); },
    noise: function (sec, type, f0, f1, vol, at, dest) { if (!this.ctx) return; var c = this.ctx, t = c.currentTime + (at || 0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nz(sec); f.type = type; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + sec);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.04, sec * 0.2)); g.gain.exponentialRampToValueAtTime(0.0005, t + sec); s.connect(f); f.connect(g); g.connect(dest || this.fx); s.start(t); s.stop(t + sec + 0.05); },
    /* a right answer: a bright chime on a soft low thump, with a shimmer; higher with each one in a row */
    hit: function (k) { var b = Math.pow(2, Math.min(k || 0, 8) / 24); this.tone(110, 0, 0.18, 0.22, 'sine'); this.tone(880 * b, 0, 0.3, 0.2); this.tone(1320 * b, 0.05, 0.4, 0.16); this.tone(1760 * b, 0.1, 0.5, 0.09); this.noise(0.5, 'highpass', 6000, 9000, 0.05, 0.04); },
    /* a miss: sand softly falling (never a buzzer) */
    /* the world's sounds (HoS 2026-12-01: "sound effects literally everywhere"); made in code until the recorded library arrives */
    footstep: function (k) { this.noise(0.07, 'bandpass', 900 + (k % 2) * 250, 500, 0.05); },   /* a footstep in the sand */
    hoof: function (k) { this.tone(95 + (k % 2) * 15, 0, 0.09, 0.12, 'sine'); this.noise(0.05, 'bandpass', 1600, 900, 0.04); },
    creak: function () { if (!this.ctx) return; var c = this.ctx, t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(140, t); o.frequency.linearRampToValueAtTime(260, t + 0.25); o.frequency.linearRampToValueAtTime(190, t + 0.5);
      f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 6; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.55); o.connect(f); f.connect(g); g.connect(this.fx); o.start(t); o.stop(t + 0.6); },   /* an old door swinging */
    blast: function () { this.noise(0.9, 'bandpass', 2600, 400, 0.2); this.tone(70, 0, 0.35, 0.22, 'sine'); },   /* sand in his face */
    chest: function () { this.creak(); this.tone(1047, 0.25, 0.3, 0.12); this.tone(1568, 0.32, 0.4, 0.1); this.tone(2093, 0.4, 0.5, 0.07); },
    bird: function () { var f = 2400 + Math.random() * 900; this.tone(f, 0, 0.07, 0.025); this.tone(f * 1.2, 0.09, 0.07, 0.02); },
    click: function () { this.tone(1200, 0, 0.04, 0.05, 'triangle'); this.noise(0.03, 'highpass', 3000, 2000, 0.02); },
    /* the wind: always there, louder as the storm closes in */
    wind: function (lvl) { if (!this.ctx) return; var c = this.ctx; if (!this.wn) { var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nz(2); s.loop = true; f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 0.7; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(this.fx); s.start(); this.wn = { f: f, g: g }; }
      var t = c.currentTime; this.wn.g.gain.setTargetAtTime(0.012 + 0.11 * lvl * lvl, t, 0.3); this.wn.f.frequency.setTargetAtTime(380 + 900 * lvl + 120 * Math.sin(t * 0.7), t, 0.3); },
    windOff: function () { if (this.wn && this.ctx) this.wn.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2); },
    crumble: function () { this.noise(0.6, 'bandpass', 1800, 500, 0.12); this.tone(180, 0, 0.25, 0.08, 'sine'); },
    /* a gate rising out of the sand: a low, soft rumble */
    rumble: function () { this.noise(0.9, 'lowpass', 320, 90, 0.18); },
    goldRush: function () { var self = this; [523, 659, 784, 1047, 1319].forEach(function (f, i) { self.tone(f, i * 0.08, 0.4, 0.13, 'triangle'); }); this.noise(1.2, 'highpass', 4000, 12000, 0.06, 0.1); this.tone(65, 0, 0.6, 0.25, 'sine'); },
    fanfare: function () { var self = this; [523, 659, 784, 1047].forEach(function (f, i) { self.tone(f, i * 0.1, 0.3, 0.14, 'triangle'); }); },
    /* gentle music with no words: a soft pad and a slow pentatonic tune, scheduled a moment ahead (one timer, only while running) */
    play: function (calm) { this.init(); if (!this.ctx || this.on) return; this.on = true; this.calm = !!calm; this.step = 0; this.next = this.ctx.currentTime + 0.1; var self = this; this.timer = setInterval(function () { self.sched(); }, 120); },
    stop: function () { this.on = false; if (this.timer) { clearInterval(this.timer); this.timer = null; } },
    /* each world its own tune: a warm pad, a bass, a soft drum and a melody (all made here); the Gold Rush lifts the key and the beat */
    sched: function () { var c = this.ctx; if (!c) return; var calm = this.calm, gold = RUN && RUN.phase === T.gold, look = G.look || 'oasis';
      var beat = (calm ? 0.62 : look === 'canyon' ? 0.38 : 0.42) * (gold ? 0.86 : 1), up = gold ? 2 : 0;
      var P = look === 'canyon' ? [0, 3, 5, 7, 10, 12, 10, 7] : [0, 2, 4, 7, 9, 12, 9, 7], CH = look === 'canyon' ? [0, 0, 5, 3] : [0, 0, 3, 4], base = look === 'canyon' ? 146.8 : 130.8;
      while (this.next < c.currentTime + 0.3) { var k = this.step % 32, root = CH[Math.floor(k / 8) % 4] + up, at = this.next - c.currentTime, m = this.music, r = Math.pow(2, root / 12);
        if (k % 8 === 0) { [0, 4, 7].forEach(function (st) { this.tone(base * Math.pow(2, (root + (look === 'canyon' && st === 4 ? 3 : st)) / 12), at, beat * 7.5, 0.16, 'sine', m); }, this); }
        if (!calm && k % 2 === 0) this.tone(base / 2 * r * (k % 4 === 2 ? 1.5 : 1), at, beat * 1.6, 0.26, 'triangle', m);
        if (!calm && k % 4 === 0) { this.tone(70, at, 0.16, 0.5, 'sine', m); }
        if (!calm && k % 2 === 1) this.noise(0.05, 'highpass', 7000, 9000, gold ? 0.16 : 0.09, at, m);
        if (!calm && gold && k % 4 === 2) this.noise(0.12, 'bandpass', 2200, 1400, 0.14, at, m);
        if (!calm || k % 2 === 0) this.tone(base * 2 * Math.pow(2, (P[(k * 3 + root) % P.length] + root) / 12), at, beat * 1.6, 0.22, 'triangle', m);
        if (!calm && k % 8 === 6) this.tone(base * 4 * Math.pow(2, (P[(k + 2) % P.length] + root) / 12), at, beat * 2.2, 0.08, 'sine', m);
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
  function save() { if (S.stand) return; var p = LE.pack(S.p); if (JSON.stringify(p).length > LE.MAX_SAVE) { delete p.r; p.bs = {}; p.sw = ''; }   /* never let the app drop a save for its size */
    post({ t: 'save', p: p }); }

  /* ================= STAND-IN ART, drawn in code (PART 3.6): clean shapes and gradients until the pictures arrive ================= */
  /* THE SANDSTORM behind him (HoS 2026-12-01: "where's the challenge?"): brown dust rising from the bottom and the sides */
  function stormTex() { var c = cv(128, 128), x = c.getContext('2d'), g = x.createLinearGradient(0, 128, 0, 0); g.addColorStop(0, 'rgba(120,72,30,0.95)'); g.addColorStop(0.35, 'rgba(160,104,52,0.6)'); g.addColorStop(0.75, 'rgba(190,140,80,0.12)'); g.addColorStop(1, 'rgba(190,140,80,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    ['l', 'r'].forEach(function (sd) { var h = x.createLinearGradient(sd === 'l' ? 0 : 128, 0, sd === 'l' ? 40 : 88, 0); h.addColorStop(0, 'rgba(130,80,35,0.7)'); h.addColorStop(1, 'rgba(130,80,35,0)'); x.fillStyle = h; x.fillRect(0, 0, 128, 128); }); return c; }
  /* THE CAMEL (HoS 2026-12-01: "when you get a certain amount of right answers you can jump on a camel and ride"): seen from behind, drawn
     in code until its pictures arrive: body, hump, a plain striped saddle blanket, galloping legs, the head held high */
  /* picture sheets from the art library, cut into cells once they are here; null (and asked for) until then */
  var GGK = { 1: { span: 0.52, base: 0.87, plate: 0.35, pw: 0.30 }, 2: { span: 0.66, base: 0.90, plate: 0.16, pw: 0.45 }, 3: { span: 0.47, base: 0.80, plate: 0.35, pw: 0.40 } };   /* where the doorways and the blank sign are on each Great Gate picture */
  function sheetT(base, n, cw, ch, y0) { G.SH = G.SH || {}; if (G.SH[base]) return G.SH[base]; if (!D.art || !D.art[base]) return null; var j = pics(base) && joined(base); if (!j) { askPics([base]); return null; }
    var b = PX.BaseTexture.from(j), o = []; for (var i = 0; i < n; i++) o.push(new PX.Texture(b, new PX.Rectangle(i * cw, y0 || 0, cw, ch))); return (G.SH[base] = o); }
  /* BEHIND THE DOORS: light pours from the right one; a wrong one opens on a dark dusty room (order 7 paints them; drawn in code until then) */
  function roomTex(ok) { var R7 = sheetT('dash-door-rooms', 4, 512, 575, 96); if (R7) return R7[(ok ? 0 : 2) + (Math.random() < 0.5 ? 1 : 0)]; G.roomT = G.roomT || {}; var k = ok ? 'ok' : 'no'; if (G.roomT[k]) return G.roomT[k];
    var c = cv(256, 288), x = c.getContext('2d'), g = x.createRadialGradient(128, 150, 10, 128, 150, 190);
    if (ok) { g.addColorStop(0, '#FFF6C8'); g.addColorStop(0.35, '#FFD56A'); g.addColorStop(1, '#C9781E'); } else { g.addColorStop(0, '#5A4636'); g.addColorStop(0.6, '#2E241C'); g.addColorStop(1, '#17110C'); }
    x.fillStyle = g; x.fillRect(0, 0, 256, 288);
    if (ok) { x.globalCompositeOperation = 'lighter'; for (var r = 0; r < 6; r++) { x.fillStyle = 'rgba(255,250,215,.12)'; x.beginPath(); x.moveTo(60 + r * 25, 0); x.lineTo(90 + r * 25, 0); x.lineTo(150 + r * 10, 288); x.lineTo(110 + r * 10, 288); x.fill(); } x.globalCompositeOperation = 'source-over'; }
    else { x.fillStyle = 'rgba(160,120,80,.35)'; x.beginPath(); x.moveTo(110, 0); x.lineTo(140, 0); x.lineTo(190, 288); x.lineTo(60, 288); x.fill(); }
    for (var i = 0; i < (ok ? 30 : 70); i++) { x.fillStyle = ok ? 'rgba(255,255,230,' + (0.3 + Math.random() * 0.5) + ')' : 'rgba(190,160,120,' + (0.15 + Math.random() * 0.3) + ')'; x.beginPath(); x.arc(Math.random() * 256, Math.random() * 288, ok ? 1.5 + Math.random() * 3 : 1 + Math.random() * 2, 0, 7); x.fill(); }
    return (G.roomT[k] = PX.Texture.from(c)); }
  /* LIFE (HoS 2026-12-01: "as much movement, as much variety as you can"): flocks cross the sky, a hawk circles, gazelles bound across the far plain */
  function birdTex(k) { G.birdT = G.birdT || []; if (G.birdT[k]) return G.birdT[k]; var c = cv(64, 32), x = c.getContext('2d'); x.strokeStyle = '#4A2E1C'; x.lineWidth = 4; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath();
    if (k) { x.moveTo(4, 24); x.quadraticCurveTo(18, 4, 32, 17); x.quadraticCurveTo(46, 4, 60, 24); } else { x.moveTo(4, 10); x.quadraticCurveTo(18, 22, 32, 17); x.quadraticCurveTo(46, 22, 60, 10); } x.stroke(); return (G.birdT[k] = PX.Texture.from(c)); }
  function lifeTick(dt, t) { if (!G.life || S.reduce || S.lite) return; var w = V.w, h = V.h; G.lifeT = (G.lifeT == null ? 2.5 : G.lifeT) - dt; G.herdT = (G.herdT == null ? 5 : G.herdT) - dt;
    if (G.lifeT <= 0 && G.life.children.length < 14) { G.lifeT = 7 + Math.random() * 8; var BS = sheetT('dash-birds', 4, 512, 512), HK = sheetT('dash-hawk-fly', 6, 512, 512), dir = Math.random() < 0.5 ? 1 : -1, y = V.hz * (0.18 + Math.random() * 0.4);
      if (HK && Math.random() < 0.3) { var hk = new PX.Sprite(HK[0]); hk.anchor.set(0.5); hk.fr = HK; hk.kind = 'hawk'; hk.cx = w * (0.3 + Math.random() * 0.4); hk.cy = V.hz * 0.35; hk.r = w * 0.14; hk.a0 = Math.random() * 6; hk.life = 10; hk.size = Math.min(w, h) * 0.1; G.life.addChild(hk); }
      else if (BS && Math.random() < 0.5) { var fb = new PX.Sprite(BS[Math.floor(Math.random() * 4)]); fb.anchor.set(0.5); fb.kind = 'flock'; fb.vx = dir * w * 0.05; fb.x = dir > 0 ? -w * 0.15 : w * 1.15; fb.y = y; var fs = w * 0.16 / 512; fb.scale.set(fs * dir, fs); fb.life = 40; G.life.addChild(fb); }
      else { if (AU.bird) { AU.bird(); setTimeout(function () { AU.bird(); }, 350); } var n = 3 + Math.floor(Math.random() * 5), sz = Math.min(w, h) * (0.02 + Math.random() * 0.012); for (var i = 0; i < n; i++) { var b = new PX.Sprite(birdTex(0)), kk = Math.ceil(i / 2), sd = i % 2 ? 1 : -1; b.anchor.set(0.5); b.kind = 'bird'; b.vx = dir * w * 0.06; b.x = (dir > 0 ? -w * 0.08 : w * 1.08) - dir * kk * sz * 1.3; b.y = y + sd * kk * sz * 0.5; b.ph = Math.random() * 6; b.scale.set(sz / 64); b.alpha = 0.8; b.life = 40; G.life.addChild(b); } } }
    G.life.children.slice().forEach(function (b) { b.life -= dt; if (b.kind === 'hawk') { b.a0 += dt * 0.5; b.x = b.cx + Math.cos(b.a0) * b.r; b.y = b.cy + Math.sin(b.a0) * b.r * 0.3; b.texture = b.fr[Math.floor(t * 9) % b.fr.length]; b.scale.set(b.size / 512); b.alpha = Math.max(0, Math.min(1, b.life / 1.5, (10 - b.life) / 1.5)); }
      else { b.x += b.vx * dt; if (b.kind === 'bird') { b.texture = birdTex(Math.floor(t * 7 + b.ph) % 2); b.y += Math.sin(t * 2 + b.ph) * 0.12; } }
      if (b.life <= 0 || b.x < -w * 0.4 || b.x > w * 1.4) b.destroy(); });
    var GZ = sheetT('dash-gazelle-run', 6, 512, 512); if (GZ && G.herdT <= 0 && G.herd) { G.herdT = 14 + Math.random() * 14; var d2 = Math.random() < 0.5 ? 1 : -1, k2 = 2 + Math.floor(Math.random() * 3), gs = h * (0.05 + Math.random() * 0.03);
      for (var j = 0; j < k2; j++) { var gz = new PX.Sprite(GZ[0]); gz.anchor.set(0.5, 0.92); gz.fr = GZ; gz.ph = j * 1.7; gz.vx = d2 * w * 0.16; gz.x = (d2 > 0 ? -w * 0.1 : w * 1.1) - d2 * j * gs * 1.1; gz.y0 = V.hz + h * 0.012 + (j % 2) * gs * 0.15; gz.scale.set(gs / 512 * d2, gs / 512); gz.life = 20; G.herd.addChild(gz); } }
    if (G.herd) G.herd.children.slice().forEach(function (g) { g.life -= dt; g.x += g.vx * dt; g.texture = g.fr[Math.floor(t * 12 + g.ph) % 6]; g.y = g.y0; if (g.life <= 0 || g.x < -w * 0.3 || g.x > w * 1.3) g.destroy(); }); }
  /* small desert animals beside the path (order 7), mixed into each world's props */
  function critters() { if (!G.propT || G.propT.crit || (LSET[G.look] || {}).water) return; var C = sheetT('dash-critters', 6, 512, 512); if (!C) { if (D.art && D.art['dash-critters']) whenReady('dash-critters', critters); return; }
    G.propT.crit = 1; var j = joined('dash-critters'); [0.55, 0.3, 0.45, 0.35, 0.9, 0.35].forEach(function (hh, i) { G.propT.push({ tex: PX.Texture.from(LOOKS.cutProp(j, [i * 512, 0, 512, 512], 0.04)), h: hh, wt: 0.25 }); }); }
  /* the painted wall of the world, when picture order 7 is here */
  function wallArt() { var L = LSET[G.look] || {}, b = L.props === 'canyon' ? 'dash-wall-red' : L.water ? 'dash-wall-wood' : 'dash-wall-stone'; if (!D.art || !D.art[b]) return null; if (!pics(b)) { askPics([b]); return null; } G.WA = G.WA || {}; return G.WA[b] || (G.WA[b] = PX.Texture.from(joined(b))); }
  function rideArt(id) { G.RIDEA = G.RIDEA || {}; if (G.RIDEA[id]) return G.RIDEA[id]; var cb = 'dash-camel-run', rb = 'dash-ride-' + id; if (!D.ride || !pics(cb) || !pics(rb)) { if (D.art[cb] && D.art[rb]) askPics([cb, rb]); return null; }
    var cj = PX.BaseTexture.from(joined(cb)), rj = PX.BaseTexture.from(joined(rb)), C = D.ride.camel, Rr = D.ride[id] || D.ride.ari, o = { camel: [], rider: [] };
    for (var i = 0; i < 6; i++) o.camel.push(new PX.Texture(cj, new PX.Rectangle(i * C[0], 0, C[0], C[1]))); for (var k = 0; k < 2; k++) o.rider.push(new PX.Texture(rj, new PX.Rectangle(k * Rr[0], 0, Rr[0], Rr[1])));
    return (G.RIDEA[id] = o); }
  function camelTex(ph) { G.camT = G.camT || {}; if (G.camT[ph]) return G.camT[ph]; var c = cv(256, 280), x = c.getContext('2d'), body = '#C98F52', dark = '#9A6534';
    var leg = function (lx, up) { x.fillStyle = dark; x.beginPath(); x.roundRect ? x.roundRect(lx - 13, 165 - up, 26, 100 - (up ? 18 : 0), 12) : x.rect(lx - 13, 165 - up, 26, 100); x.fill(); x.fillStyle = '#6E4522'; x.fillRect(lx - 15, 255 - up - (up ? 18 : 0), 30, 12); };
    leg(92, ph ? 22 : 0); leg(164, ph ? 0 : 22);
    var bg2 = x.createRadialGradient(100, 125, 10, 128, 150, 100); bg2.addColorStop(0, '#E2AD6E'); bg2.addColorStop(0.7, body); bg2.addColorStop(1, '#8E5A2C'); x.fillStyle = bg2; x.beginPath(); x.ellipse(128, 150, 88, 54, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = dark; x.beginPath(); x.moveTo(128, 196); x.quadraticCurveTo(122, 222, 132, 236); x.lineWidth = 6; x.strokeStyle = dark; x.stroke();
    x.fillStyle = body; x.beginPath(); x.moveTo(112, 110); x.quadraticCurveTo(116, 40, 128, 18); x.quadraticCurveTo(142, 40, 146, 110); x.fill();
    x.beginPath(); x.ellipse(129, 22, 17, 20, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = dark; x.beginPath(); x.ellipse(114, 16, 6, 9, -0.5, 0, Math.PI * 2); x.ellipse(144, 16, 6, 9, 0.5, 0, Math.PI * 2); x.fill();
    var hg = x.createRadialGradient(112, 78, 6, 128, 100, 60); hg.addColorStop(0, '#EBB97C'); hg.addColorStop(1, body); x.fillStyle = hg; x.beginPath(); x.ellipse(128, 104, 54, 42, 0, Math.PI, 0); x.fill();
    var bw = (D.treasures || []).filter(function (t) { return t.id === (S.p.eq && S.p.eq.b); })[0], st = bw ? bw.cols : ['#2E6FB0', '#F2C14E', '#C0392B', '#F2C14E', '#2E6FB0']; st.forEach(function (col, i) { x.fillStyle = col; x.fillRect(64, 104 + i * 9, 128, 9); });
    x.fillStyle = 'rgba(255,240,210,.35)'; x.beginPath(); x.ellipse(110, 135, 50, 18, -0.3, 0, Math.PI * 2); x.fill();
    return (G.camT[ph] = PX.Texture.from(c)); }
  /* THE WALL (HoS 2026-12-01: "why of all places is there a gate here? ... a wall, so the only way through is a door"): sandstone blocks across
     the whole way, battlements on top; the gate and its doors stand in it */
  function wallTex() { if (G.wallT) return G.wallT; var c = cv(256, 128), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#E2B27A'); g.addColorStop(1, '#C48A52'); x.fillStyle = g; x.fillRect(0, 0, 256, 128);
    x.strokeStyle = 'rgba(110,62,28,.55)'; x.lineWidth = 3; for (var r = 0; r < 4; r++) { var y = r * 32; x.beginPath(); x.moveTo(0, y); x.lineTo(256, y); x.stroke(); for (var b = 0; b < 4; b++) { var bx = b * 64 + (r % 2) * 32; x.beginPath(); x.moveTo(bx, y); x.lineTo(bx, y + 32); x.stroke(); } }
    for (var k = 0; k < 40; k++) { x.fillStyle = 'rgba(255,240,210,' + (0.05 + Math.random() * 0.08) + ')'; x.fillRect(Math.random() * 256, Math.random() * 128, 6 + Math.random() * 18, 3); }
    return (G.wallT = PX.Texture.from(c)); }
  function crenTex() { if (G.crenT) return G.crenT; var c = cv(128, 64), x = c.getContext('2d'); x.fillStyle = '#D9A86E'; x.fillRect(0, 24, 128, 40); x.fillRect(8, 0, 48, 30); x.fillRect(72, 0, 48, 30); x.strokeStyle = 'rgba(110,62,28,.5)'; x.lineWidth = 3; x.strokeRect(8, 1, 48, 29); x.strokeRect(72, 1, 48, 29); x.beginPath(); x.moveTo(0, 30); x.lineTo(128, 30); x.stroke(); return (G.crenT = PX.Texture.from(c)); }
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
  var app = null, G = {}, RUN = null, TX = null, LOOKS = window.MD_LOOK;
  function makeApp() {
    var res = Math.min(window.devicePixelRatio || 1, 1.5);
    /* WebGL drawn by the processor instead of a graphics chip (SwiftShader, llvmpipe: some Chromebooks, test browsers) is slower than plain canvas: use canvas there */
    var soft = false; try { var tc = document.createElement('canvas'), gl = tc.getContext('webgl'), di = gl && gl.getExtension('WEBGL_debug_renderer_info'); soft = !gl || /swiftshader|llvmpipe|software|softpipe/i.test(String(di ? gl.getParameter(di.UNMASKED_RENDERER_WEBGL) : '')); var lose = gl && gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); } catch (e) { soft = true; }
    S.renderer = soft ? 'canvas' : 'webgl'; S.gl = !soft; S.lite = soft;   /* no graphics chip: the same world with fewer full-screen layers and particles */
    app = new PX.Application({ forceCanvas: soft, resizeTo: STAGE, antialias: !soft && (window.devicePixelRatio || 1) > 1, backgroundColor: 0xF6D9A8, resolution: soft ? 0.6 : res, autoDensity: true, powerPreference: 'default' });
    STAGE.appendChild(app.view);
    var ADD = PX.BLEND_MODES.ADD, sp = function (t, ax, ay) { var s = new PX.Sprite(t || PX.Texture.EMPTY); s.anchor.set(ax == null ? 0.5 : ax, ay == null ? 0.5 : ay); return s; };
    TX = LOOKS.Textures(PX);
    G.root = new PX.Container(); app.stage.addChild(G.root);
    /* back to front: sky, light, clouds, mountains, the oasis, the ground and its path, haze, props, gates, the runner and his light, close rocks, choices, effects, grade */
    G.sky = strip(); G.sun = sp(); G.rays = sp(TX.rays); G.rays.blendMode = ADD; G.lens = sp(TX.glow); G.lens.blendMode = ADD; G.clouds = new PX.Container();
    G.far = strip(); G.dunes = strip(); G.mid = strip(); G.sky2 = new PX.Container(); G.gbg = new PX.Sprite(); G.groundL = new PX.Container(); G.ground = new PX.Graphics(); G.haze = new PX.Sprite();
    G.props = new PX.Container(); G.gates = new PX.Container(); G.shadow = sp(TX.shadow); G.behind = new PX.Container(); G.aura = sp(TX.glow); G.aura.blendMode = ADD; G.ring = sp(TX.ring); G.ring.blendMode = ADD;
    G.runner = sp(null, 0.5, 1); G.near = strip(); G.tabs = new PX.Container(); G.fxl = new PX.Container(); G.grade = new PX.Sprite(); G.grade.blendMode = ADD; G.goldG = new PX.Sprite(); G.goldG.blendMode = ADD; G.goldG.alpha = 0;
    G.vig = new PX.Sprite(TX.vig); G.storm = new PX.Sprite(PX.Texture.from(stormTex())); G.storm.alpha = 0; G.gust = new PX.Sprite(PX.Texture.WHITE); G.gust.tint = 0xE9C995; G.gust.alpha = 0; G.edge = new PX.Sprite(TX.vigGold); G.edge.blendMode = ADD; G.edge.alpha = 0; G.cele = new PX.Container();
    [G.sky, G.rays, G.lens, G.clouds, G.life = new PX.Container(), G.far, G.dunes, G.mid, G.herd = new PX.Container(), G.sky2, G.gbg, G.groundL, G.ground, G.haze, G.props, G.gates, G.shadow, G.behind, G.friends = new PX.Container(), G.camelL = new PX.Container(), G.aura, G.ring, G.runner, G.near, G.tabs, G.fxl, G.grade, G.goldG, G.vig, G.storm, G.gust, G.edge, G.cele].forEach(function (o) { G.root.addChild(o); });
    G.path = new LOOKS.Ground(PX, G.groundL, soft ? 96 : 64, !soft);   /* canvas: 96 thin bands, so the bridge's edges do not stair-step (fresh review 2026-11-30) */ G.P = new LOOKS.Particles(PX, G.fxl, soft ? 70 : 240); G.PB = new LOOKS.Particles(PX, G.behind, soft ? 24 : 90); G.PS = new LOOKS.Particles(PX, G.sky2, 40);
    [TX.cloud1, TX.cloud2, TX.cloud3].forEach(function (t, i) { var c = sp(t); c.k = i; G.clouds.addChild(c); }); G.pl = [];
    /* heat shimmer over the mountains (graphics chip only; never with Reduce motion) */
    if (!soft && !S.reduce && PX.filters && PX.filters.DisplacementFilter) try { var nc = LOOKS.cv(128, 128), nx = nc.getContext('2d'), R0 = LOOKS.rng(5), im = nx.createImageData(128, 128);
      for (var i = 0; i < im.data.length; i += 4) { var v = 128 + Math.round(Math.sin((i / 4 % 128) / 9 + R0() * 0.6) * 60); im.data[i] = v; im.data[i + 1] = 128 + Math.round(Math.cos(Math.floor(i / 512) / 7) * 50); im.data[i + 2] = 128; im.data[i + 3] = 255; } nx.putImageData(im, 0, 0);
      var nt = PX.Texture.from(nc); nt.baseTexture.wrapMode = PX.WRAP_MODES.REPEAT; G.shim = new PX.Sprite(nt); G.shim.renderable = false; G.root.addChild(G.shim); G.shimF = new PX.filters.DisplacementFilter(G.shim, 3); G.far.filters = [G.shimF]; } catch (e) { G.shimF = null; }
    G.tx = { pillar: PX.Texture.from(drawPillar()), lintel: PX.Texture.from(drawLintel(false)), lintelGold: PX.Texture.from(drawLintel(true)), tablet: TX.plaque, glow: TX.glow,
      gold: TX.gold, white: TX.dot, dust: TX.dust, orb: PX.Texture.from(drawOrb()) };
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
  function lookTex(look) { if (G.looks[look]) return G.looks[look]; var L = LOOK[look] || LOOK.oasis;
    return (G.looks[look] = { sky: PX.Texture.from(drawSky(L)), sun: PX.Texture.from(drawSun(L)), far: PX.Texture.from(drawFar(L, look === 'oasis' ? 1 : 4)), mid: PX.Texture.from(drawMid(L, look)), near: PX.Texture.from(drawNear(L)), L: L }); }
  function boyTex(id) { var b = G.boys[id]; if (b && b.v2) return b;
    /* order 2: a real 10-frame stride and six moves (lean left, lean right, take-off, in the air, landing, cheering to us) */
    var SH = D.sheets && D.sheets[id], rn = SH && pics('dash-run-' + id) && pics('dash-moves-' + id) ? [joined('dash-run-' + id), joined('dash-moves-' + id)] : null;
    if (rn) { var bt = PX.BaseTexture.from(rn[0]), bm = PX.BaseTexture.from(rn[1]), R = SH.run, M = SH.moves, fr = [], i;
      for (i = 0; i < 10; i++) fr.push(new PX.Texture(bt, new PX.Rectangle(i * R[0], 0, R[0], R[1])));
      var m = function (k) { return new PX.Texture(bm, new PX.Rectangle(k * M[0], 0, M[0], M[1])); };
      return (G.boys[id] = { real: true, v2: true, h: R[2], mk: R[2] / M[2], run: fr, runA: fr[0], runB: fr[5], leanL: m(0), leanR: m(1), take: m(2), jump: m(3), land: m(4), cheer: m(5), stumble: m(4) }); }
    if (b && b.real) return b;
    var sheet = D.frames[id] && joined('dash-' + id + '-sheet'); if (sheet) { /* the order 1 runner sheet (both slices joined): run, jump, stumble, cheer at their measured places */
      var bt1 = PX.BaseTexture.from(sheet), F = D.frames[id], cut = function (i) { var f = F[i]; return new PX.Texture(bt1, new PX.Rectangle(Math.max(0, f[0] - 6), Math.max(0, f[1] - 6), Math.min(sheet.width - f[0] + 6, f[2] + 12), Math.min(sheet.height - f[1] + 6, f[3] + 12))); };
      var run = cut(0); return (G.boys[id] = { real: true, h: F[0][3], mk: 1, runA: run, runB: run, jump: cut(1), stumble: cut(2), cheer: cut(3) }); }
    if (b) return b; var o = { mk: 1 }; ['runA', 'runB', 'jump', 'stumble', 'cheer'].forEach(function (p) { o[p] = PX.Texture.from(drawBoy(id, p, p === 'cheer')); }); return (G.boys[id] = o); }
  /* each world's look: its painted layers (order 1 and order 3), its path, and the props beside it */
  var LSET = { oasis: { sky: 'dash-w1-sky', far: 'dash-w1-far', dunes: 'dash-w1-dunes', mid: 'dash-w1-mid', near: 'dash-w1-near', path: 'dash-path', props: 'oasis' },
    canyon: { sky: 'dash-w2-sky', far: 'dash-w2-far', dunes: 'dash-w2-dunes', mid: 'dash-w2-mid', near: 'dash-w2-near', path: 'dash-path', props: 'canyon' },
    bridge: { sky: 'dash-w3-sky', far: 'dash-w3-far', mid: 'dash-w3-mid', near: 'dash-w3-near', path: 'dash-bridge-path', pw: 5, props: 'bridge', water: 1 },
    dunes: { sky: 'dash-w4-sky', far: 'dash-w4-far', mid: 'dash-w4-mid', near: 'dash-w4-near', path: 'dash-path', props: 'oasis' },   /* World 4's own (order 4) */
    springs: { sky: 'dash-w5-sky', far: 'dash-w5-far', mid: 'dash-w5-mid', near: 'dash-w5-near', path: 'dash-path', props: 'oasis' },   /* World 5's own (order 4) */
    camp: { sky: 'dash-w6-sky', far: 'dash-w6-far', mid: 'dash-w6-mid', near: 'dash-w6-near', path: 'dash-path', props: 'camp' },   /* World 6's own (order 4) */
    /* the second areas (picture order 5): each is used only once all its pictures are in the art library */
    grove: { sky: 'dash-sky-noon', far: 'dash-w1b-far', mid: 'dash-w1b-mid', near: 'dash-w1b-near', path: 'dash-path', props: 'oasis' },
    narrows: { sky: 'dash-w2-sky', far: 'dash-w2b-far', mid: 'dash-w2b-mid', near: 'dash-w2b-near', path: 'dash-path', props: 'canyon' },
    falls: { sky: 'dash-w3-sky', far: 'dash-w3b-far', mid: 'dash-w3b-mid', near: 'dash-w3b-near', path: 'dash-bridge-path', pw: 5, props: 'bridge', water: 1 },
    ridge: { sky: 'dash-w4b-sky', far: 'dash-w4b-far', mid: 'dash-w4b-mid', near: 'dash-w4b-near', path: 'dash-path', props: 'oasis' },
    reeds: { sky: 'dash-sky-noon', far: 'dash-w5b-far', mid: 'dash-w5b-mid', near: 'dash-w5b-near', path: 'dash-path', props: 'oasis' },
    tentroad: { sky: 'dash-w1-sky', far: 'dash-w6b-far', mid: 'dash-w6b-mid', near: 'dash-w6b-near', path: 'dash-path', props: 'camp' } };
  var WART = { oasis: 1, canyon: 1, bridge: 1, dunes: 1, springs: 1, camp: 1 };
  /* the AREAS of each world: a run passes from one to the next behind a gust of blowing sand (HoS 2026-12-01: "we're going to need a lot more scenery"). New areas (picture order 5) are added here as their pictures arrive; only areas on the same ground are mixed, so the bridge never turns into sand */
  var AREAS = { W1: ['oasis', 'grove', 'dunes'], W2: ['canyon', 'narrows'], W3: ['bridge', 'falls'], W4: ['dunes', 'ridge', 'oasis'], W5: ['springs', 'reeds', 'oasis'], W6: ['camp', 'tentroad', 'dunes'] };
  function areaReady(a) { return lsetPics(a).every(function (b) { return D.art && D.art[b]; }) && !!realLook(a); }
  function nextArea(R) { for (var j = 1; j < R.areas.length; j++) { var k = (R.ai + j) % R.areas.length; if (areaReady(R.areas[k])) return k; } return -1; }
  var LKEYS = ['sky', 'far', 'dunes', 'mid', 'near'];
  function lsetPics(look) { var L = LSET[look] || LSET.oasis; return LKEYS.map(function (k) { return L[k]; }).filter(Boolean); }
  function realLook(look) { var L = LSET[look]; if (!L) return null; if (G.real && G.real[look]) return G.real[look];
    var parts = {}, ok = true; LKEYS.forEach(function (k) { if (L[k]) { parts[k] = joined(L[k]); if (!parts[k]) ok = false; } }); if (!ok) return null;
    var o = { skyAR: parts.sky.width / parts.sky.height, skyH: parts.sky.height }; LKEYS.forEach(function (k) { if (parts[k]) { o[k] = PX.Texture.from(parts[k]); o[k + 'H'] = parts[k].height; } });
    G.real = G.real || {}; return (G.real[look] = o); }
  function groundTex(L) { var c = cv(256, 256), x = c.getContext('2d'); x.fillStyle = grad(x, 0, 256, [[0, L.haze || '#F7D9A8'], [0.25, L.sand[0]], [1, L.sand[1]]]); x.fillRect(0, 0, 256, 256); return PX.Texture.from(c); }
  function setLook(look) { var t = lookTex(look), r = realLook(look); G.look = look; G.L = t.L; G.R = r; G.gbg.texture = (G.gbgT && G.gbgT[look]) || t.gtex || (t.gtex = groundTex(t.L));
    G.sky.texture = r ? r.sky : t.sky; G.sun.visible = !r; G.sun.texture = t.sun; var L2 = G.L2 = LOOK2[look] || LOOK2.oasis; G.grade.texture = L2.gT || (L2.gT = TX.grade(L2.grade[0], L2.grade[1], L2.grade[2])); G.haze.texture = L2.hT || (L2.hT = TX.haze(L2.haze));
    G.goldG.texture = G.goldT || (G.goldT = TX.grade('rgba(255,206,80,.5)', 'rgba(255,180,40,.12)', 'rgba(255,165,30,.3)')); G.rays.visible = !!r && !S.lite; G.lens.visible = G.clouds.visible = !!r; if (G.propLook !== look) { G.propLook = look; propsFor(look); } pathFor(look); G.far.texture = r ? r.far : t.far; G.mid.texture = r ? (r.mid || PX.Texture.EMPTY) : t.mid; G.dunes.texture = r && r.dunes ? r.dunes : PX.Texture.EMPTY; G.near.texture = r ? r.near : t.near; layout();
    if (!r && LSET[look]) { var ls = lsetPics(look), left = ls.length; ls.forEach(function (b) { whenReady(b, function () { if (--left === 0 && G.look === look) setLook(look); }); }); } }
  /* the camera: three lanes, the runner near the bottom, a horizon a third of the way down */
  var V = { w: 800, h: 600, hz: 220, f: 600, camH: 1.3, zR: 2.4, lane: 1.25 };
  function layout() { if (!app) return; var w = STAGE.clientWidth || window.innerWidth, h = STAGE.clientHeight || window.innerHeight; V.w = w; V.h = h; V.hz = h * 0.36;
    V.f = Math.min(0.85 * w * V.zR / (3 * V.lane), h * 1.25); V.camH = (h * 0.86 - V.hz) * V.zR / V.f;
    G.sun.width = G.sun.height = Math.min(w, h) * 0.5; G.sun.position.set(w * 0.62, V.hz * 0.72);
    G.gbg.position.set(-w * 0.03, V.hz - 2); G.gbg.width = w * 1.06; G.gbg.height = h - V.hz + 4;
    G.haze.position.set(-w * 0.03, V.hz - h * 0.06); G.haze.width = w * 1.06; G.haze.height = (h - V.hz) * 0.42 + h * 0.035; [G.grade, G.goldG, G.vig, G.edge, G.gust].filter(Boolean).forEach(function (o) { o.position.set(-w * 0.03, -h * 0.03); o.width = w * 1.06; o.height = h * 1.06; }); G.grade.alpha = 0.6; G.vig.alpha = 0.55; G.grade.visible = G.vig.visible = !S.lite;
    var R = G.R;
    if (R) { /* the painted layers: sky covers above the horizon; far and mid stand on the horizon; near rocks at the bottom edge */
      var sh = Math.max(V.hz + 30, w / R.skyAR); G.sky.width = w; G.sky.height = sh; G.sky.tileScale.set(sh / R.skyH); G.sky.x = 0; G.sky.y = Math.min(0, V.hz + 30 - sh);
      var fh = Math.min(h * 0.34, w * 0.32), mh = Math.min(h * 0.3, w * 0.28), nh = Math.min(h * 0.16, w * 0.14);
      G.far.width = w; G.far.height = fh; G.far.y = V.hz - fh + 4; G.far.tileScale.set(fh / R.farH);
      if (R.mid) { G.mid.width = w; G.mid.height = mh; G.mid.y = V.hz - mh + 6; G.mid.tileScale.set(mh / R.midH); }
      if (R.dunes) { var dh = Math.min(h * 0.4, w * 0.36); G.dunes.width = w; G.dunes.height = dh; G.dunes.y = V.hz - dh + 8; G.dunes.tileScale.set(dh / R.dunesH); }
      G.near.width = w; G.near.height = nh; G.near.y = h - nh; G.near.tileScale.set(nh / R.nearH); G.near.alpha = 1; return; }
    G.sky.x = 0; G.sky.y = 0; G.sky.width = w; G.sky.height = V.hz + 40; G.sky.tileScale.set((V.hz + 40) / 512);
    G.far.width = w; G.far.height = h * 0.2; G.far.y = V.hz - h * 0.17; G.far.tileScale.set(h * 0.2 / 256);
    G.mid.width = w; G.mid.height = h * 0.17; G.mid.y = V.hz - h * 0.14; G.mid.tileScale.set(h * 0.17 / 256);
    G.near.width = w; G.near.height = h * 0.08; G.near.y = h - h * 0.08; G.near.tileScale.set(h * 0.08 / 128); G.near.alpha = 0.95; }
  function sy(z) { return V.hz + V.f * V.camH / z; }
  /* A CHEST READ (review 3: reading between gates): three chests across the lanes, each marked with a sound he has met; the rabbi says one
     (or it is written); only the right chest pays. A wrong chest is just empty: nothing is lost. The next gate waits until he is past them. */
  function chestRead() { var R = RUN, lv = D.level(R.lid), pool = (lv ? lv.items : []).concat(D.order).filter(function (i, k, a) { return a.indexOf(i) === k && LE.met(S.p, i) && LE.reachable(R.lid, i) && ['letter', 'syl', 'word'].indexOf(D.items[i].kind) >= 0; });
    if (!pool.length) return; var id = pool[Math.floor(Math.random() * Math.min(pool.length, 12))], Gc = LE.gate(S.p, R.lid, id, 3, { kind: 'hear' }); if (!Gc.choices || Gc.choices.length < 3 || !LE.fair(Gc)) return;
    var lanes = LE.shuffle([-1, 0, 1], Math.random); Gc.choices.forEach(function (c, i) { var tx = obTex('chest'), sp = new PX.Container(), body = new PX.Sprite(tx); body.anchor.set(0.5, 0.7); var lab = txt(D.items[c.id].he, true, 70, '#FFF6D8', 1); lab.y = -150; sp.addChild(body, lab); sp.body = body;
      var gl = new PX.Sprite(TX.glow); gl.visible = false; var ob = new PX.Sprite(TX.glow); ob.visible = false; sp.gl = gl; sp.ob = ob; G.props.addChild(sp); R.rocks = R.rocks || []; R.rocks.push({ z: 15, x: lanes[i] * V.lane, sp: sp, th: 136, kind: 'chest', right: !!c.right, he: D.items[c.id].he }); });
    var said = (Gc.prompt && Gc.prompt.text) || D.items[id].name; tip('🎁 ' + T.chestRead + ' ' + said + '!'); hear(Gc.prompt && Gc.prompt.clip); R.gateT = Math.max(R.gateT, 2.2); }
  /* his FRIEND OF LIGHT (Treasure Tent): a glowing companion that flies around him while he runs */
  function compTick(dt, rx, ry, rh) { var c = (D.treasures || []).filter(function (t) { return t.id === (S.p.eq && S.p.eq.c); })[0], sp = G.comp || (G.comp = (function () { var o = new PX.Sprite(TX.glow); o.anchor.set(0.5); o.blendMode = PX.BLEND_MODES.ADD; G.fxl.addChild(o); return o; })());
    sp.visible = !!c && !!RUN && !RUN.place; if (!sp.visible) return; var t = RUN.t || 0, k = rh / 256; sp.tint = c.col; sp.position.set(rx + Math.cos(t * 2.2) * rh * 0.42, ry - rh * 0.78 + Math.sin(t * 4.4) * rh * 0.08); sp.scale.set(k * (0.55 + 0.08 * Math.sin(t * 9)));
    if (!S.reduce && Math.random() < dt * 14) G.P.add({ tex: TX.spark, add: 1, x: sp.x, y: sp.y, vx: (Math.random() - 0.5) * 40, vy: 60 + Math.random() * 40, s0: 0.25, s1: 0.02, life: 0.5 }); }
  /* every right read is COLLECTED: the Hebrew he read flies up off the gate into Zeidy's scroll, and the rabbi says it again */
  function flyRead(he, x, y) { if (!he || S.reduce) return; var el = document.createElement('div'); el.className = 'md-fly'; el.dir = 'rtl'; el.textContent = he; el.style.left = x + 'px'; el.style.top = y + 'px'; UI.appendChild(el);
    var tg = document.getElementById('md-scrollc'), r = tg ? tg.getBoundingClientRect() : { left: V.w - 80, top: 12, width: 40, height: 20 };
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.style.transform = 'translate(' + (r.left + r.width / 2 - x) + 'px,' + (r.top + r.height / 2 - y) + 'px) scale(.3)'; el.style.opacity = '0.2'; }); });
    setTimeout(function () { el.remove(); var t2 = document.getElementById('md-scrollc'); if (t2) { t2.classList.remove('md-bump'); void t2.offsetWidth; t2.classList.add('md-bump'); } }, 750); }
  /* the road BENDS (HoS 2026-12-01: "is it the same running every time?"): far away the path swings left or right; at his feet it is straight, so the lanes never move */
  function bendAt(z) { var d = Math.max(0, z - V.zR); return (V.bend || 0) * d * d; }
  function sx(x, z) { return V.w / 2 + (x - V.camX + bendAt(z)) * V.f / z; }
  V.camX = 0;
  /* ---- the look of each world (part 2): where the sun is in its sky picture, its colour grade and haze, the path's tint, what drifts in the air ---- */
  var LOOK2 = { oasis: { sun: [0.47, 0.78], rays: 0.34, grade: ['rgba(255,196,110,.42)', 'rgba(255,190,110,.05)', 'rgba(255,170,90,.2)'], haze: 'rgba(255,226,184,.55)', path: null, air: 'pond', clouds: 0.5, dust: 'dust' },
    bridge: { sun: [0.53, 0.92], rays: 0.3, grade: ['rgba(255,226,170,.3)', 'rgba(200,230,255,.04)', 'rgba(120,200,220,.14)'], haze: 'rgba(225,240,245,.5)', path: null, air: 'sand', clouds: 0.3, dust: 'dust' },
    dunes: { sun: [0.62, 0.9], rays: 0.36, grade: ['rgba(255,170,90,.42)', 'rgba(255,190,110,.05)', 'rgba(240,140,70,.22)'], haze: 'rgba(255,214,170,.55)', path: null, air: 'sand', clouds: 0.3, dust: 'dust' },   /* World 4: late afternoon */
    springs: { sun: [0.5, 0.95], rays: 0.22, grade: ['rgba(255,236,190,.3)', 'rgba(190,240,240,.05)', 'rgba(120,210,210,.14)'], haze: 'rgba(230,248,240,.5)', path: null, air: 'sand', clouds: 0.35, dust: 'dust' },   /* World 5: a fresh morning */
    camp: { sun: [0.5, 0.95], rays: 0.3, grade: ['rgba(255,150,120,.4)', 'rgba(200,120,200,.06)', 'rgba(170,90,160,.22)'], haze: 'rgba(240,190,200,.5)', path: null, air: 'sand', clouds: 0.3, dust: 'dust' },   /* World 6: dusk */
    canyon: { sun: [0.55, 0.0], rays: 0.4, grade: ['rgba(255,190,120,.4)', 'rgba(255,150,90,.05)', 'rgba(230,120,70,.2)'], haze: 'rgba(252,206,164,.55)', path: 'rgba(222,120,80,.32)', air: 'sand', clouds: 0.36, dust: 'dustRed' } };
  var PATHW = 3.47;   /* how wide the path picture is, in world units: its two pebble lines sit one lane apart */
  /* order 2 pictures for the scene, cut once when they are here: carved plaques (stone, gold, glowing), light (burst, ring, orb) and clouds */
  function sceneArt() { if (!G.PLQ && pics('dash-plaques')) { var pj = joined('dash-plaques'), pb = PX.BaseTexture.from(pj), B = D.boxes['dash-plaques'], cut = function (k) { var b = B[k]; return new PX.Texture(pb, new PX.Rectangle(b[0], b[1], b[2], b[3])); };
      G.PLQ = { stone: cut(0), gold: cut(1), glow: cut(2) }; }
    if (!G.FXA && pics('dash-fx')) { var fb = PX.BaseTexture.from(joined('dash-fx')), c = function (k) { return new PX.Texture(fb, new PX.Rectangle(k * 512, 0, 512, 512)); }; G.FXA = { burst: c(0), sparks: c(1), ring: c(2), orb: c(3) }; G.ring.texture = G.FXA.ring; G.ring.k = 0.5; }
    if (!G.CLD && pics('dash-sky-fx')) { var cb = PX.BaseTexture.from(joined('dash-sky-fx')); G.CLD = D.boxes['dash-sky-fx'].map(function (b) { return new PX.Texture(cb, new PX.Rectangle(b[0], b[1], b[2], b[3])); });
      G.clouds.removeChildren().forEach(function (o) { o.destroy(); }); G.CLD.forEach(function (t, i) { var sp = new PX.Sprite(t); sp.anchor.set(0.5); sp.k = i % 3; sp.ci = i; G.clouds.addChild(sp); }); G.cx = null; } }
  function plaqueTex(kind) { return G.PLQ ? G.PLQ[kind] : TX[kind === 'stone' ? 'plaque' : kind === 'gold' ? 'plaqueGold' : 'plaqueGlow']; }
  function plaqueGhost(kind, t, s0, s1, extra) { var tex = plaqueTex(kind), k = G.PLQ ? 268 / tex.width : 0.8; return G.P.add(Object.assign({ tex: tex, x: t.x, y: t.y, s0: t.scale.x * k * s0, s1: t.scale.x * k * s1 }, extra || {})); }
  function zAt(y) { return V.f * V.camH / Math.max(0.5, y - V.hz); }
  function pathFor(look) { var L2 = LOOK2[look], LS = LSET[look] || LSET.oasis; whenReady(LS.path, function () { if (G.look !== look || G.pathLook === look) return; var im = pics(LS.path)[0], c = LOOKS.cv(im.naturalWidth, im.naturalHeight), x = c.getContext('2d'); x.drawImage(im, 0, 0);
    if (L2 && L2.path) { x.globalCompositeOperation = 'multiply'; x.fillStyle = L2.path; x.fillRect(0, 0, c.width, c.height); } G.path.set(c, LS.pw || PATHW); G.pathLook = look;
    /* the sand around the path takes the path's own colour, lit from the horizon */
    var sd = G.path.sand, col = function (k, a) { return 'rgba(' + Math.round(Math.min(255, sd[0] * k)) + ',' + Math.round(Math.min(255, sd[1] * k)) + ',' + Math.round(Math.min(255, sd[2] * k)) + ',' + (a == null ? 1 : a) + ')'; },
      gc = LOOKS.cv(64, 256), gx = gc.getContext('2d'), gd = gx.createLinearGradient(0, 0, 0, 256); if (LS.water) { gd.addColorStop(0, '#9fd6e2'); gd.addColorStop(0.3, '#46a9c4'); gd.addColorStop(1, '#1f6f8c'); } else { gd.addColorStop(0, col(1.05)); gd.addColorStop(0.3, col(0.98)); gd.addColorStop(1, col(0.84)); }   /* beside the bridge: the river */ gx.fillStyle = gd; gx.fillRect(0, 0, 64, 256);
    G.gbg.texture = (G.gbgT = G.gbgT || {})[look] = PX.Texture.from(gc); layout(); }); }
  /* props beside the path: cut from the world's own pictures (crop boxes in data.js PROPS) */
  function propsFor(look) { G.pl.forEach(function (p) { p.sp.destroy(); }); G.pl = []; G.propT = null; var list = D.props && D.props[(LSET[look] || {}).props]; if (!list) return;
    var keys = list.map(function (p) { return p.pic; }).filter(function (k, i, a) { return a.indexOf(k) === i; }), left = keys.length;
    keys.forEach(function (k) { whenReady(k, function () { if (--left || G.look !== look) return; var J = {}; keys.forEach(function (kk) { J[kk] = joined(kk); });
      G.propT = list.map(function (p) { return { tex: PX.Texture.from(LOOKS.cutProp(J[p.pic], p.box, /-near$/.test(p.pic) ? 0.2 : 0.04)), h: p.h, far: !!p.far, sway: !!p.sway, wt: p.wt || 1, rock: !!p.rock }; }); critters(); }); }); }
  function propAdd(z, back) { var T = back ? G.propT.filter(function (p) { return p.far; }) : G.propT, tot = 0; if (!T.length) return; T.forEach(function (p) { tot += p.wt; }); var r = Math.random() * tot, pick = T[0]; for (var i = 0; i < T.length; i++) { r -= T[i].wt; if (r <= 0) { pick = T[i]; break; } }
    G.side = -(G.side || 1); var side = G.side, x = side * (PATHW / 2 + 0.45 + (back ? 6 + Math.random() * 5 : pick.far ? 3.5 + Math.random() * 3 : Math.random() * 1.8)), sp = new PX.Sprite(pick.tex); sp.anchor.set(0.5, 0.97);
    if (!back) { var c = new PX.Container(), sh = new PX.Sprite(G.tx.shadow || TX.shadow); sh.anchor.set(0.5); sh.width = pick.tex.width * 0.95; sh.height = Math.max(8, pick.tex.width * 0.16); sh.y = -pick.tex.height * 0.025; sh.alpha = 0.42; c.addChild(sh, sp); sp = c; }   /* a soft shadow on the sand: nothing floats (fresh review 2026-11-30) */
    G.props.addChildAt(sp, 0); G.pl.push({ sp: sp, x: x, z: z, h: pick.h * (0.85 + Math.random() * 0.3) * (back ? 1.3 : 1), th: pick.tex.height, flip: Math.random() < 0.5 ? -1 : 1, sway: pick.sway, back: !!back }); }
  function propsTick(dz, t) { if (!G.propT) return; var far = 44, i;
    if (!G.pl.length) { for (var z = 2.5; z < far; z += 1.7) propAdd(z); for (var zb = 6; zb < far; zb += 2.6) propAdd(zb, true); }
    for (i = G.pl.length - 1; i >= 0; i--) { var p = G.pl[i]; p.z -= dz; if (p.z < 0.9) { p.sp.destroy(); G.pl.splice(i, 1); } }
    var near = G.pl.filter(function (p) { return !p.back; }), back = G.pl.filter(function (p) { return p.back; });
    var last = near.length ? near[near.length - 1].z : 0; if (last < far - (RUN && G.pgap || 1.7)) propAdd(far + Math.random() * 0.6);
    var lastB = back.length ? back[back.length - 1].z : 0; if (lastB < far - 2.6) propAdd(far + 1 + Math.random(), true);
    /* the far props stand behind the near ones */
    if (G.sortT === undefined || (G.sortT -= 1) <= 0) { G.sortT = 20; G.pl.slice().sort(function (a, b) { return b.z - a.z; }).forEach(function (p, i) { G.props.setChildIndex(p.sp, i); }); }
    G.pl.forEach(function (p) { var s = V.f / p.z, sp = p.sp, k = p.h * s / p.th; sp.position.set(sx(p.x, p.z), sy(p.z)); sp.scale.set(k * p.flip, k); sp.alpha = Math.max(0, Math.min(1, (far + 1 - p.z) / 7, (p.z - 0.9) / 1.4)); sp.visible = sp.alpha > 0.01;
      if (p.sway && !S.reduce) sp.skew.x = Math.sin(t * 1.2 + p.x) * 0.025; }); }
  function sunAt() { var L2 = G.L2, c0 = G.sky.children[0]; if (!L2 || !c0 || !G.R) return null; var u = L2.sun[0] * c0.width, best = null;
    G.sky.children.forEach(function (c) { var x = c.x + u; if (best == null || Math.abs(x - V.w * 0.5) < Math.abs(best - V.w * 0.5)) best = x; }); return [best, G.sky.y + L2.sun[1] * c0.height]; }
  function easeBack(x) { x = Math.max(0, Math.min(1, x)); var c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
  /* the sky and the air: light from the sun, clouds drifting, the oasis water sparkling, sand drifting in the canyon */
  function skyTick(dt, t, reduce) { var w = V.w, h = V.h, L2 = G.L2 || LOOK2.oasis, sun = sunAt();
    G.sky.tilePosition.x = -V.camX * 6;
    if (sun) { G.rays.position.set(sun[0], sun[1]); G.lens.position.set(sun[0], sun[1]); G.rays.scale.set(Math.max(w, h) * 1.5 / 512); G.lens.scale.set(Math.min(w, h) * 0.9 / 256);
      if (!reduce) G.rays.rotation += dt * 0.025; G.rays.alpha = L2.rays * (reduce ? 0.9 : 0.8 + 0.2 * Math.sin(t * 0.6)); G.lens.alpha = 0.55; }
    if (!G.cx) G.cx = [w * 0.12, w * 0.55, w * 0.88, w * 1.25];
    G.clouds.children.forEach(function (c, ci) { var k = c.k; if (!reduce) G.cx[ci] -= dt * (5 + k * 4); var cw = w * (0.3 - k * 0.06); c.scale.set(cw / c.texture.width); if (G.cx[ci] < -cw) G.cx[ci] = w + cw * 0.6;
      c.position.set(G.cx[ci], V.hz * (0.14 + k * 0.17)); c.alpha = L2.clouds * (G.CLD ? 1.5 : 1) * (1 - k * 0.18); });
    lifeTick(dt, t); if (G.shimF) { G.shim.x -= dt * 24; G.shim.y -= dt * 6; }
    if (reduce) return; G.airT = (G.airT || 0) - dt;
    if (G.airT <= 0 && L2.air === 'pond' && G.mid.children.length) { G.airT = 0.09; var m = G.mid.children, best = m[0]; m.forEach(function (c) { if (Math.abs(c.x + c.width * 0.48 - w / 2) < Math.abs(best.x + best.width * 0.48 - w / 2)) best = c; });
      var s = best.scale.x; G.PS.add({ tex: TX.spark, add: 1, x: best.x + (800 + Math.random() * 380) * s, y: G.mid.y + best.y + (442 + Math.random() * 26) * s, s0: 0.05, s1: 0.32 * Math.max(0.6, s * 1.6), a: 0.9, life: 0.5 + Math.random() * 0.4, w: 1 }); }
    if (G.airT <= 0 && L2.air === 'sand') { G.airT = 0.07; G.PS.add({ tex: TX.dust, x: -30, y: V.hz - h * 0.04 + Math.random() * h * 0.3, vx: 140 + Math.random() * 180, vy: -10 + Math.random() * 20, s0: 1.2 + Math.random() * 2, a: 0.22, life: (w + 60) / 220, w: 1 }); }
    G.PS.update(dt); }
  /* light bursts: a right answer opens the gate in gold light; a wrong one crumbles gently to sand (no red, no "wrong") */
  function goldBurst(x, y, s, big) { var P = G.P, red = S.reduce, i;
    P.add({ tex: TX.glow, add: 1, x: x, y: y, s0: s * 0.7, s1: s * (big ? 3.4 : 2), a: 1, life: 0.45 });
    if (!red) P.add({ tex: G.FXA ? G.FXA.burst : TX.burst, add: 1, x: x, y: y, s0: s * 0.3, s1: s * (big ? 2.4 : 1.4), a: 0.9, vr: 1.4, life: 0.6 });
    for (i = 0; i < (red ? 6 : big ? 26 : 12); i++) { var a = Math.random() * Math.PI * 2, v = (220 + Math.random() * 420) * s; P.add({ tex: TX.spark, add: 1, x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 140 * s, g: 520 * s, drag: 1.6, s0: (0.45 + Math.random() * 0.5) * s, s1: 0.05, life: 0.6 + Math.random() * 0.5 }); }
    if (big && !red) for (i = 0; i < 9; i++) P.add({ tex: TX.shard, x: x + (Math.random() - 0.5) * 120 * s, y: y, vx: (Math.random() - 0.5) * 500 * s, vy: -(260 + Math.random() * 360) * s, g: 1500 * s, vr: (Math.random() - 0.5) * 16, s0: (0.7 + Math.random() * 0.7) * s, life: 0.9 }); }
  function openGate(t) { var s = t.scale.y; t.opening = 1; if (AU.creak) AU.creak(); G.P.add({ tex: TX.glow, add: 1, x: t.x, y: t.y, s0: s * 1.6, s1: s * 3.2, a: 0.95, life: 0.55 }); goldBurst(t.x, t.y - s * 40, s * 0.7, false); }   /* golden light pours out as the door swings open */
  function thud(t) { if (!t) return; t.opening = 1; t.tint = 0x5A3C22; puff(t.x, t.y, 14); var R = RUN; if (R) { R.v *= 0.25; R.shake = 0.3; R.stumbleT = 0.7; R.sandT = 1.1; if (R.stormOn) R.storm = Math.min(0.97, R.storm + 0.05); } pop('😖 ' + T.sandFace); if (AU.creak) AU.creak(); if (AU.blast) AU.blast(); }   /* the wrong door swings open onto a dark dusty room: a blast of sand in his face, he stumbles and slows (HoS 2026-12-01: something slightly unpleasant) */
  function crumble(t) { var s = t.scale.x, P = G.P, i; plaqueGhost('stone', t, 1, 0.9, { vy: 70, life: 0.3 });
    for (i = 0; i < (S.reduce ? 10 : 34); i++) P.add({ tex: TX['sand' + (1 + i % 3)], x: t.x + (Math.random() - 0.5) * 230 * s, y: t.y + (Math.random() - 0.5) * 170 * s, vx: (Math.random() - 0.5) * 90 * s, vy: -Math.random() * 90 * s, g: 1300 * s, s0: (0.9 + Math.random() * 1.2) * s, s1: 0.5 * s, life: 0.7 + Math.random() * 0.5, fade: 0 });
    for (i = 0; i < 5; i++) P.add({ tex: TX.dust, x: t.x + (Math.random() - 0.5) * 160 * s, y: t.y + 60 * s, vx: (Math.random() - 0.5) * 60, vy: -20, s0: 1.2 * s, s1: 3.2 * s, a: 0.5, life: 0.8 }); }
  function puff(x, y, n) { if (S.reduce) n = Math.min(n, 2); for (var i = 0; i < n; i++) G.PB.add({ tex: TX[(G.L2 && G.L2.dust) || 'dust'], x: x + (Math.random() - 0.5) * 40, y: y, vx: (Math.random() - 0.5) * 90, vy: -20 - Math.random() * 40, s0: 0.8, s1: 2.4 + Math.random(), a: 0.6, life: 0.55 }); }
  function burst(x, y, n) { goldBurst(x, y, 0.8, false); }
  /* the Gold Rush entrance: one big glossy title with a sun burst behind it, before the gate comes (never over a gate) */
  function celebrate(text) { if (G.cA) { G.cA.c.destroy({ children: true }); G.cA = null; } var c = new PX.Container(), r = new PX.Sprite(G.FXA ? G.FXA.burst : TX.burst), gw = new PX.Sprite(TX.glow);
    var tx = new PX.Text(text, { fontFamily: LAT, fontWeight: '900', fontSize: 120, fill: ['#FFFDEB', '#FFE27A', '#F5A30A'], fillGradientStops: [0, 0.45, 1], stroke: '#7A3A00', strokeThickness: 12, dropShadow: true, dropShadowColor: '#4A2000', dropShadowDistance: 8, dropShadowBlur: 6, dropShadowAngle: Math.PI / 2, letterSpacing: 2, padding: 30 });
    [r, gw, tx].forEach(function (o) { o.anchor.set(0.5); }); r.blendMode = gw.blendMode = PX.BLEND_MODES.ADD; c.addChild(r, gw, tx); G.cele.addChild(c); G.cA = { c: c, r: r, gw: gw, tx: tx, t: 0 };
    if (!S.reduce) for (var i = 0; i < 30; i++) { var a = Math.random() * Math.PI * 2, v = 300 + Math.random() * 500; G.P.add({ tex: TX.spark, add: 1, x: V.w / 2, y: V.h * 0.3, vx: Math.cos(a) * v, vy: Math.sin(a) * v, drag: 1.4, g: 200, s0: 0.5 + Math.random() * 0.6, s1: 0.05, life: 1 + Math.random() * 0.5 }); } }
  function celeTick(dt) { var A = G.cA; if (!A) return; A.t += dt; var k = A.t / 1.5, e = easeBack(Math.min(1, A.t / 0.38)), fit = Math.min(1, V.w * 0.82 / Math.max(1, A.tx.width / Math.max(0.01, A.tx.scale.x)));
    A.c.position.set(V.w / 2, V.h * 0.3 - (k > 0.7 ? (k - 0.7) * V.h * 0.25 : 0)); A.tx.scale.set(fit * (S.reduce ? 1 : e)); A.r.scale.set(V.w / 512 * (0.5 + 0.6 * e)); A.gw.scale.set(V.w / 256 * 0.55); A.gw.alpha = 0.5;
    if (!S.reduce) A.r.rotation += dt * 0.9; A.c.alpha = k > 0.72 ? Math.max(0, (1 - k) / 0.28) : 1; if (k >= 1) { A.c.destroy({ children: true }); G.cA = null; } }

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
  function boot() { if (S.reduce) document.body.classList.add('md-calm');   /* Reduce motion: every screen animation stops (index.html, body.md-calm) */
    var go = function () { try { makeApp(); } catch (e) { return fail(e && e.message || e); }
      AU.mute(!S.sound); var lid = LE.current(S.p); setLook(D.worlds.filter(function (w) { return w.id === worldOf(lid); })[0].look);
      S.rn = S.p.rn || 'ari'; if (!S.p.pl && !S.stand) { /* first visit: find his starting spot */ }
      askPics(['dash-title', 'dash-card', 'dash-gate', 'dash-gate-gold', 'dash-' + S.rn + '-sheet']); askPics(RUNNERS.map(function (id) { return 'dash-moves-' + id; })); askPics(['dash-plaques', 'dash-fx', 'dash-sky-fx', 'dash-zeidy', 'dash-tablet', 'dash-markers', 'dash-end', 'dash-map', 'dash-w1-sky', 'dash-stars', 'dash-banner', 'dash-finale']);
      title(); post({ t: 'ready', w: worldOf(lid), lv: lid, stars: LE.stars(S.p, lid), soon: !playable(lid) }); };
    var fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 64px MDHeb', 'בָּ'), document.fonts.ready]) : Promise.resolve();
    var timeout = new Promise(function (r) { setTimeout(r, 3000); });
    Promise.race([fonts, timeout]).then(go, go);
  }
  function toolsHtml(run) { return '<div id="tools">' + (run ? K.tool('\u25B6', 'Hear it again', 'data-md="replay"') : '') + K.tool(S.sound ? '🔊' : '🔇', S.sound ? 'Sound off' : 'Sound on', 'data-md="snd"') + '</div>'; }
  function toolsDraw() { var t = document.getElementById('tools'); if (t) t.outerHTML = toolsHtml(S.screen === 'run'); }
  /* the trails his light has opened; he picks which one he runs with (audit 2026-12-01: "trails he chooses himself") */
  function openTrails() { return D.trails.filter(function (t) { return t.at <= (S.p.lt || 0); }); }
  function levelPills(lid) { var lv = D.level(lid), w = D.worlds.filter(function (x) { return x.id === lv.world; })[0], tr = D.trails.filter(function (t) { return t.id === (S.p.tr || 'gold'); })[0];
    return K.pill('subj', w.name + ' · ' + lv.title) + K.pill('rank', stars(LE.stars(S.p, lid))) + (S.p.lt ? K.pill('rank', '✨ ' + S.p.lt) : '') + (tr && S.p.lt ? (openTrails().length > 1 ? K.quiet('✨ ' + tr.name + ' ▸', 'data-md="trail" aria-label="Change your trail of light"') : K.pill('now', tr.name)) : '') + (playable(lid) ? '' : K.pill('lock', T.soon)); }
  /* THE MISSION (HoS 2026-12-01: "no mission ... not saving anyone ... not unlocking anything"): a storm scattered the midbar. His three
     friends are trapped behind the Great Gates of Worlds 1-3; Zeidy's lantern is lost in World 4; the camp needs water from World 5;
     World 6 brings everyone home. A freed friend runs beside him and can be his runner. */
  function friends() { var me = S.p.r0 || S.rn || 'ari'; return RUNNERS.filter(function (id) { return id !== me; }); }
  function wDone(wid) { return (S.p.wc || '').indexOf(wid) >= 0; }
  function freed() { return friends().filter(function (id, i) { return wDone('W' + (i + 1)); }); }
  function rescueOf(wid) { var i = +String(wid).slice(1) - 1, f = friends(); return i < 3 ? { who: f[i], name: CAST[f[i]].name } : wid === 'W4' ? { thing: T.lantern } : wid === 'W5' ? { thing: T.water } : { thing: T.home }; }
  function storyLine(l, w) { var r = rescueOf(w.id); return String(l).replace('{f}', r.name || ''); }
  function title() { stopRun(); G.root.visible = false; titleBg(); var lid = S.want && LE.open(S.p, S.want) && playable(S.want) ? S.want : LE.current(S.p), first = !S.p.pl; S.want = '';
    var lost = S.p.r0 ? friends().filter(function (id) { return freed().indexOf(id) < 0; }) : [];
    var tiles = RUNNERS.map(function (id) { var on = id === S.rn, lk = lost.indexOf(id) >= 0, wi = friends().indexOf(id); if (lk) return '<button type="button" class="tlk tlk-tile md-lost" disabled aria-disabled="true" title="' + E(CAST[id].name + ' is lost in the storm: free him at the Great Gate of ' + D.worlds[wi].name) + '"><img alt="" src="' + (pics('dash-moves-' + id) || pics('dash-' + id + '-sheet') ? cheerImg(id) : (G.img && G.img[id] || '')) + '"><b>' + CAST[id].name + '</b>' + K.pill('lock', '🔒 Lost') + '</button>';
      return '<button type="button" class="tlk tlk-tile' + (on ? ' md-pick' : '') + '" data-md="rn" data-id="' + id + '" aria-pressed="' + on + '"><img alt="" src="' + (pics('dash-moves-' + id) || pics('dash-' + id + '-sheet') ? cheerImg(id) : (G.img && G.img[id] || '')) + '"><b>' + CAST[id].name + '</b>' + (on ? K.pill('now', 'Your runner') : '') + '</button>'; }).join('');
    var ok = playable(lid);
    var rb = pics('dash-title') ? bgDiv('dash-title') : '';
    screen('<div class="md-scr" id="md-title" style="' + (rb ? '' : 'background:url(' + titleBg() + ') center/cover no-repeat') + '">' + rb +
      '<div class="md-rays" aria-hidden="true"></div>' + motes(18) + (function () { var bn = cropUrl('dash-banner'); return bn ? '<div class="md-ban" style="background-image:url(' + bn + ')"><h1 class="md-title md-onban" data-t="Midbar Dash">Midbar Dash</h1></div>' : '<h1 class="md-title" data-t="Midbar Dash">Midbar Dash</h1>'; })() +   /* the golden banner (order 3; allowed by the HoS 2026-12-01) */
      '<div class="md-card"><p class="md-line">' + E(S.focus ? T.titleCalm : T.title) + '</p><div class="md-runners">' + tiles + '</div>' +
      '<div class="md-row">' + levelPills(lid) + (S.focus ? K.pill('now', 'Calm run is on') : '') + '</div>' +
      '<div class="md-row">' + (ok ? K.main(WORDS.start || 'Start', 'data-md="start"') : '') + (S.p.pl ? K.quiet('📜 Scroll', 'data-md="scroll"') + K.quiet('🎁 ' + T.tent + ' · ✨ ' + lightLeft(), 'data-md="tent"') : '') + (function () { var fi = LE.fixInfo(S.p); return fi.n && ok ? K.quiet('🛠️ ' + T.fix + ' · ' + fi.n, 'data-md="fix"') : ''; })() + (function () { var di = LE.dayInfo(S.p, Date.now()); return di.ready && ok ? K.quiet((di.done ? '✓ ' : '🔥 ') + T.daily + (di.streak ? ' · ' + di.streak + (di.streak === 1 ? ' day' : ' days') : ''), 'data-md="daily"') : ''; })() + (S.staffFocus ? '' : K.quiet(S.focus ? 'Regular run' : 'Calm run', 'data-md="calm"')) + (first && !S.stand ? '' : K.quiet('Pick a level', 'data-md="map"')) + '</div></div>' + toolsHtml() + '</div>', 'title');
    say(S.focus ? T.titleCalm : T.title, { drop: 1 });
    if (!rb) whenReady('dash-title', function () { if (S.screen === 'title') { var el = document.getElementById('md-title'); if (el) { el.style.background = ''; el.insertAdjacentHTML('afterbegin', bgDiv('dash-title')); } } });
    whenReady('dash-banner', function () { var h = S.screen === 'title' && !document.querySelector('.md-ban') && document.querySelector('#md-title h1.md-title'), bn = h && cropUrl('dash-banner'); if (bn) { var w = document.createElement('div'); w.className = 'md-ban'; w.style.backgroundImage = 'url(' + bn + ')'; h.parentNode.insertBefore(w, h); h.classList.add('md-onban'); w.appendChild(h); } });
    whenReady('dash-tablet', function () {}); RUNNERS.forEach(function (id) { whenReady('dash-moves-' + id, function () { var p = pics('dash-moves-' + id), im = document.querySelector('[data-md="rn"][data-id="' + id + '"] img'); if (p && im) im.src = cheerImg(id); }); }); }
  /* part 2 screen dressing (around the kit, never the kit itself): light rays and floating motes, the stone tablet, Zeidy Shlomo's wave, the trail map */
  function motes(n) { var o = '<div class="md-motes" aria-hidden="true">'; for (var i = 0; i < (S.reduce ? 0 : n); i++) o += '<i style="left:' + Math.round(Math.random() * 100) + '%;--s:' + (4 + Math.round(Math.random() * 7)) + 'px;--d:' + (7 + Math.random() * 7).toFixed(1) + 's;--w:-' + (Math.random() * 12).toFixed(1) + 's;--x:' + Math.round(Math.random() * 80 - 40) + 'px"></i>'; return o + '</div>'; }
  var DURL = {};
  function cropUrl(base, box, key) { var k = key || base; if (DURL[k]) return DURL[k]; var j = pics(base) && joined(base); if (!j) return ''; var b = box || [0, 0, j.width, j.height], c = cv(b[2], b[3]); c.getContext('2d').drawImage(j, b[0], b[1], b[2], b[3], 0, 0, b[2], b[3]); return (DURL[k] = c.toDataURL('image/png')); }
  function tabletStyle() { var u = cropUrl('dash-tablet', [13, 170, 998, 428]); return u ? ' md-tab" style="border-image-source:url(' + u + ')' : ''; }
  var CHEER = {};
  function cheerImg(id) { if (CHEER[id]) return CHEER[id]; var SH = D.sheets && D.sheets[id], mv = SH && pics('dash-moves-' + id) && joined('dash-moves-' + id);
    if (mv) { var M = SH.moves, cm = cv(300, 400), xm = cm.getContext('2d'), km = Math.min(300 / M[0], 400 / M[1]); xm.drawImage(mv, 5 * M[0], 0, M[0], M[1], (300 - M[0] * km) / 2, 400 - M[1] * km, M[0] * km, M[1] * km); return (CHEER[id] = cm.toDataURL('image/png')); }
    var s = joined('dash-' + id + '-sheet'), f = D.frames[id] && D.frames[id][3]; if (!s || !f) return G.img && G.img[id] || '';
    var c = cv(300, 400), x = c.getContext('2d'), k = Math.min(300 / f[2], 400 / f[3]); x.drawImage(s, f[0], f[1], f[2], f[3], (300 - f[2] * k) / 2, 400 - f[3] * k, f[2] * k, f[3] * k); return (CHEER[id] = c.toDataURL('image/png')); }
  var BG = {};
  function titleBg() { if (BG.title) return BG.title; var who = [];   /* the runners are on their tiles; none drawn behind the card */
    G.img = {}; RUNNERS.forEach(function (id) { G.img[id] = boyImg(id); }); BG.title = scene('oasis', 960, 540, who).toDataURL('image/jpeg', 0.85); return BG.title; }
  function endBg() { if (BG.end) return BG.end; var who = [{ c: drawZeidy(), x: 0.78, y: 0.86, s: 0.42 }].concat(RUNNERS.map(function (id, i) { return { c: drawBoy(id, 'cheer', true), x: 0.22 + i * 0.13, y: 0.98, s: 0.32 * CAST[id].tall }; }));
    var L = { sky: [[0, '#3B2A6B'], [0.45, '#E8708A'], [0.8, '#FFB37A'], [1, '#FFD9A0']], sun: '#FFD08A', far: ['#7A4A7E', '#B76A86'], mid: '#3F7A4A', sand: ['#E7A672', '#B9774A'], near: '#7A4A2A' };
    LOOK.sunset = L; BG.end = scene('sunset', 960, 540, who).toDataURL('image/jpeg', 0.85); return BG.end; }

  document.addEventListener('pointerdown', function () { S.acted = true; }, true); document.addEventListener('keydown', function () { S.acted = true; }, true);
  UI.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-md]'); if (!b || b.disabled) return; AU.init(); AU.resume(); if (AU.click) AU.click(); var a = b.getAttribute('data-md');
    if (a === 'snd') { S.sound = !S.sound; AU.mute(!S.sound); toolsDraw(); post({ t: 'sound', on: S.sound }); return; }
    if (a === 'rn') { S.rn = b.getAttribute('data-id'); S.p.rn = S.rn; if (!S.p.r0) S.p.r0 = S.rn; save(); return title(); }
    if (a === 'trail') { var ot = openTrails(), ix = ot.map(function (t) { return t.id; }).indexOf(S.p.tr || 'gold'); S.p.tr = ot[(ix + 1) % ot.length].id; save(); AU.chime && AU.chime(); return title(); }
    if (a === 'scroll') return scroll();
    if (a === 'tent') return tent();
    if (a === 'buy') { var tb = (D.treasures || []).filter(function (t) { return t.id === b.getAttribute('data-id'); })[0]; if (tb && !owns(tb.id) && lightLeft() >= tb.cost) { S.p.ls = (S.p.ls || 0) + tb.cost; S.p.tb = (S.p.tb ? S.p.tb + ',' : '') + tb.id; S.p.eq = S.p.eq || {}; S.p.eq[tb.kind] = tb.id; G.camT = {}; save(); AU.fanfare(); } return tent(); }
    if (a === 'wear') { var tw = b.getAttribute('data-id'); if (owns(tw)) { var tk = (D.treasures || []).filter(function (t) { return t.id === tw; })[0]; S.p.eq = S.p.eq || {}; S.p.eq[tk.kind] = tw; G.camT = {}; save(); AU.chime(); } return tent(); }
    if (a === 'fix') { VQ.clear(); return startFix(); }
    if (a === 'daily') { VQ.clear(); return startDaily(); }
    if (a === 'calm') { S.focus = !S.focus; S.p.fm = S.focus ? 1 : 0; save(); return title(); }
    if (a === 'map') return map();
    if (a === 'back') return title();
    if (a === 'start') { VQ.clear(); return S.p.pl || S.stand ? startLevel(LE.current(S.p)) : placeIntro(); }
    if (a === 'lv') { var id = b.getAttribute('data-id'); if (!LE.open(S.p, id) || !playable(id)) return; S.p.cur = id; save(); VQ.clear(); return startLevel(id); }
    if (a === 'hearit') { var c = b.getAttribute('data-clip'); if (c) hear(c); return; }
    if (a === 'next') return MEET && MEET.next();
    if (a === 'replay') { var g0 = RUN && RUN.gates[0]; if (g0 && !g0.crossed && g0.G.prompt && g0.G.prompt.clip) { g0.glowT = 2.2; hear(g0.G.prompt.clip, { drop: 1 }); } return; }
    if (a === 'go') return goNow();
    if (a === 'rulesgo') { var rc = document.getElementById('md-rules'); if (rc) rc.remove(); if (RUN) RUN.paused = false; var rg = S.rulesGo; S.rulesGo = null; if (rg) rg(); return; }
    if (a === 'story') { VQ.clear(); var sg = S.storyGo; S.storyGo = null; if (sg) sg(); return; }
    if (a === 'fin') { var fg = S.finGo; S.finGo = null; if (fg) fg(); return; }
    if (a === 'again') { VQ.clear(); return startLevel(S.p.cur || LE.current(S.p)); }
    if (a === 'close') return post({ t: 'close' });
    if (a === 'keep') { RUN && (RUN.paused = false); UI.querySelector('#brk') && UI.querySelector('#brk').remove(); return; }
    if (a === 'place') return startPlace();
    if (a === 'placed') return startLevel(LE.current(S.p));
  });

  /* ---------------- the map: every level, its stars; locked until 2 stars (or placed) ---------------- */
  function map() { stopRun(); G.root.visible = false;
    var h = D.worlds.map(function (w) { return '<h2>' + E(w.name) + ((S.p.wc || '').indexOf(w.id) >= 0 ? ' ' + K.pill('rank', '🏆 Complete') : '') + '</h2><div class="shk">' + w.levels.map(function (lv) { var open = LE.open(S.p, lv.id), ok = playable(lv.id), st = LE.stars(S.p, lv.id);
      return '<button type="button" class="tlk tlk-tile" data-md="lv" data-id="' + lv.id + '"' + (open && ok ? '' : ' aria-disabled="true"') + '><b>' + E(lv.title) + '</b><span class="md-row">' +
        (!ok ? K.pill('lock', T.soon) : !open ? K.pill('lock', 'Locked') : K.pill('rank', stars(st))) + '</span></button>'; }).join('') + '</div>'; }).join('');
    h += (D.coming || []).map(function (c) { return '<h2>' + E(c.name) + '</h2><div class="shk"><div class="tlk tlk-tile" aria-disabled="true"><b>' + E(c.goal) + '</b><span class="md-row">' + K.pill('lock', 'Coming next') + '</span></div></div>'; }).join('');
    screen('<div class="md-scr" style="justify-content:flex-start;background:linear-gradient(#FDE7C0,#F4C98C)">' + bgDiv('dash-map', 'linear-gradient(rgba(255,248,235,.35),rgba(255,248,235,.35))') + K.back('data-md="back"', 'tl', K.young(S.grade)) + trailHtml() +
      '<div class="md-card" style="max-width:920px;margin-top:4px"><p class="md-line">' + E(T.map) + '</p><div class="md-map">' + h + '</div></div></div>', 'map');
    trailWire(); say(T.map, { drop: 1 }); if (!pics('dash-map')) whenReady('dash-map', function () { if (S.screen === 'map') map(); }); }

  /* the trail of his world: the path draws itself, each level a stone marker (gold when it is all strong, glowing where he is, grey when not open yet), his runner on his level */
  function trailHtml() { var cur = LE.current(S.p), wid = worldOf(cur), w = D.worlds.filter(function (x) { return x.id === wid; })[0], L = w.levels, n = L.length, B = D.boxes['dash-markers'];
    var pts = L.map(function (lv, i) { return [5 + 90 * i / Math.max(1, n - 1), 52 + Math.sin(i * 1.15) * 24]; }), d = 'M' + pts[0][0] * 10 + ' ' + pts[0][1] * 3;
    for (var i = 1; i < n; i++) { var a = pts[i - 1], b = pts[i]; d += ' C' + ((a[0] + b[0]) / 2 * 10) + ' ' + a[1] * 3 + ' ' + ((a[0] + b[0]) / 2 * 10) + ' ' + b[1] * 3 + ' ' + b[0] * 10 + ' ' + b[1] * 3; }
    var mk = L.map(function (lv, i) { var open = LE.open(S.p, lv.id) && playable(lv.id), st = LE.stars(S.p, lv.id), k = !open ? 3 : st >= 3 ? 2 : lv.id === cur ? 1 : 0, u = cropUrl('dash-markers', B[k], 'mk' + k);
      return '<div class="md-mk' + (lv.id === cur ? ' on' : '') + '" style="left:' + pts[i][0] + '%;top:' + pts[i][1] + '%;animation-delay:' + (0.3 + i * 0.12).toFixed(2) + 's">' + (u ? '<img alt="" src="' + u + '">' : '') + '<b>' + (open ? stars(st) : '') + '</b></div>'; }).join('');
    var ci = L.map(function (lv) { return lv.id; }).indexOf(cur), me = ci >= 0 ? '<img class="md-me" alt="" src="' + cheerImg(S.rn || 'ari') + '" style="left:' + pts[ci][0] + '%;top:' + Math.max(44, pts[ci][1] - 6) + '%">' : '';
    var bg = pics('dash-map') ? pics('dash-map').map(function (im) { return 'url(' + im.src + ')'; }) : [];
    return '<div class="md-trail" aria-hidden="true" style="margin-top:56px;' + (bg.length ? 'background-image:linear-gradient(rgba(255,240,210,.35),rgba(255,240,210,.35)),' + bg.join(',') + ';background-size:100% 100%,' + bg.map(function () { return (100 / bg.length + 0.2) + '% 100%'; }).join(',') + ';background-position:0 0,' + bg.map(function (x, i) { return (bg.length > 1 ? 100 * i / (bg.length - 1) : 0) + '% 0'; }).join(',') + ';background-repeat:no-repeat' : '') + '">' +
      '<svg viewBox="0 0 1000 300" preserveAspectRatio="none"><path class="md-tp2" d="' + d + '"/><path class="md-tp" d="' + d + '"/></svg>' + mk + me + '</div>'; }
  function trailWire() { var p = UI.querySelector('.md-trail .md-tp'); if (p && p.getTotalLength) try { p.style.setProperty('--L', Math.ceil(p.getTotalLength())); } catch (e) {} }
  /* ---------------- MEET (PART 2.1): see it and hear it, say it with me, trace it ---------------- */
  var MEET = null;
  function meetItems(list, done, why) { if (!list.length) return done(); stopTicker(false); G.root.visible = true; RUN && (RUN.paused = true);
    var i = 0, step = 0, it = null, pad = null;
    function draw() { it = D.items[list[i]]; var c = clipOf(it);
      var notrace = it.kind === 'rule' || it.kind === 'phrase' || it.kind === 'order';
      var big = it.kind === 'order' ? '<ol class="md-order he" dir="rtl">' + it.tiles.map(function (x) { return '<li><span class="md-glowl">' + E(x) + '</span></li>'; }).join('') + '</ol>'
        : '<p class="md-big he' + (it.he.length > 8 ? ' md-long' : '') + '" dir="rtl"><span class="md-glowl">' + E(it.he) + '</span></p>', nm = '<p class="md-line">' + E(it.kind === 'syl' ? it.sound : it.kind === 'rule' ? '“' + it.name + '”' : it.name) + '</p>';
      var dots = '<div class="md-steps">' + (notrace ? [0, 1] : [0, 1, 2]).map(function (k) { return '<span class="' + (k <= step ? 'on' : '') + '"></span>'; }).join('') + '</div>';
      var body = step === 0 ? '<p class="md-line">' + E(it.hook) + '</p>' : step === 1 ? '<p class="md-say">' + E(T.say) + '</p><p class="md-line">' + E(it.hook) + '</p>' : '<p class="md-line">' + E(T.trace) + '</p><canvas class="md-trace" width="300" height="300" id="trace"></canvas>';
      screen('<div class="md-scr" style="background:radial-gradient(ellipse at 50% 45%,rgba(255,220,150,.12),rgba(40,16,0,.5))">' + bgDiv('dash-w1-sky', 'radial-gradient(ellipse at 50% 45%,rgba(255,220,150,.05),rgba(40,16,0,.45))') + '<div class="md-rays" style="left:50%;top:45%" aria-hidden="true"></div>' + motes(10) + '<div class="md-card' + tabletStyle() + '">' + K.pill('now', why || (list.length > 1 ? 'New ' + (i + 1) + ' of ' + list.length : 'New')) + (step < 2 ? big : '') + nm + body + dots +
        '<div class="md-row">' + (c ? K.tool('▶', 'Hear it', 'data-md="hearit" data-clip="' + c + '"') : '') + '<span id="nextslot">' + (step < 2 || notrace ? K.main('Next', 'data-md="next"') : '') + '</span></div></div>' + toolsHtml() + '</div>', 'meet');
      if (step === 0) { if (i === 0 && !why) say(notrace ? T.meetW : it.kind === 'letter' ? T.meetL : T.meet, { drop: 1 }); hear(c); }
      if (step === 1) { say(T.say); hear(c); }
      if (step === 2 && !notrace) { say(T.trace, { drop: 1 }); pad = tracePad(document.getElementById('trace'), it, function () { var s = document.getElementById('nextslot'); if (s && !s.innerHTML) { s.innerHTML = K.main('Next', 'data-md="next"'); AU.chime(); say(T.traced, { drop: 1 }); } }); } }
    MEET = { pad: function () { return pad; }, next: function () { if (pad) { pad.stop(); pad = null; } var it2 = D.items[list[i]], lastStep = it2 && (it2.kind === 'rule' || it2.kind === 'phrase' || it2.kind === 'order') ? 1 : 2; step++; if (step > lastStep) { LE.meet(S.p, list[i], Date.now()); save(); step = 0; i++; if (i >= list.length) { MEET = null; return done(); } } draw(); } };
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
      x.save(); x.shadowColor = 'rgba(255,190,40,.9)'; x.shadowBlur = 14; x.drawImage(gold, 0, 0); x.restore();
      /* sparkles where his finger has been (light, added on top) */
      x.save(); x.globalCompositeOperation = 'lighter'; for (var q = sparks.length - 1; q >= 0; q--) { var sp = sparks[q]; sp.t += 1; sp.x += sp.vx; sp.y += sp.vy; var a = 1 - sp.t / 26; if (a <= 0) { sparks.splice(q, 1); continue; }
        var rr2 = 3 + 5 * a; x.fillStyle = 'rgba(255,230,150,' + a.toFixed(2) + ')'; x.beginPath(); x.moveTo(sp.x, sp.y - rr2 * 2); x.lineTo(sp.x + rr2 * 0.35, sp.y); x.lineTo(sp.x, sp.y + rr2 * 2); x.lineTo(sp.x - rr2 * 0.35, sp.y); x.closePath(); x.fill();
        x.beginPath(); x.moveTo(sp.x - rr2 * 2, sp.y); x.lineTo(sp.x, sp.y + rr2 * 0.35); x.lineTo(sp.x + rr2 * 2, sp.y); x.lineTo(sp.x, sp.y - rr2 * 0.35); x.closePath(); x.fill(); } x.restore(); }
    function at(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
    var down = false, lastP = null;
    function brush(p) { px.fillStyle = '#F59E0B'; px.strokeStyle = '#F59E0B'; px.lineWidth = R * 2; px.lineCap = 'round'; px.beginPath(); if (lastP) { px.moveTo(lastP[0], lastP[1]); px.lineTo(p[0], p[1]); px.stroke(); } else { px.arc(p[0], p[1], R, 0, 7); px.fill(); } lastP = p; }
    var sparks = [];
    function mark(p) { brush(p); if (!S.reduce && sparks.length < 40) sparks.push({ x: p[0] + (Math.random() - 0.5) * R, y: p[1] + (Math.random() - 0.5) * R, vx: (Math.random() - 0.5) * 2, vy: -0.5 - Math.random() * 1.5, t: 0 }); for (var i = 0; i < pts.length; i++) if (!hit[i]) { var dx = pts[i][0] - p[0], dy = pts[i][1] - p[1]; if (dx * dx + dy * dy < R2) { hit[i] = 1; n++; } } moves++;
      if (!done && pts.length && n / pts.length > 0.6 && moves > 10) { done = true; onDone(); } }
    function pd(e) { down = true; lastP = null; try { c.setPointerCapture(e.pointerId); } catch (er) {} mark(at(e)); paint(); }
    function pm(e) { if (!down) return; mark(at(e)); paint(); }
    function pu() { down = false; lastP = null; }
    c.addEventListener('pointerdown', pd); c.addEventListener('pointermove', pm); c.addEventListener('pointerup', pu); c.addEventListener('pointercancel', pu); c.addEventListener('pointerleave', pu);
    var tm = setTimeout(function () { if (!done) { done = true; onDone(); } }, 12000);   /* a boy who cannot trace (keyboard only) is never stuck */
    var glowT = setInterval(function () { if (!document.body.contains(c)) return clearInterval(glowT); if (!down || sparks.length) paint(); }, 80);
    paint(); return { stop: function () { clearTimeout(tm); clearInterval(glowT); c.removeEventListener('pointerdown', pd); c.removeEventListener('pointermove', pm); },
      fill: function () { px.fillStyle = '#F59E0B'; px.fillRect(0, 0, W, H); for (var i = 0; i < pts.length; i++) hit[i] = 1; n = pts.length; moves = 99; paint(); if (!done) { done = true; onDone(); } } }; }

  /* ---------------- placement (first visit) ---------------- */
  function placeIntro() { var tb = bgDiv('dash-title');   /* the desert sunrise behind it, as on the title (it stood on bare sand before) */
    screen('<div class="md-scr" style="' + (tb ? '' : 'background:url(' + titleBg() + ') center/cover no-repeat') + '">' + tb + '<div class="md-rays" aria-hidden="true"></div>' + motes(12) + '<div class="md-card' + tabletStyle() + '"><p class="md-line">' + E(T.place) + '</p><div class="md-row">' + K.main(WORDS.start || 'Start', 'data-md="place"') + '</div></div>' + toolsHtml() + '</div>', 'placeintro'); say(T.place, { drop: 1 }); }
  function startPlace() { var pl = new LE.Place(S.p, S.mastered, {}); runScene({ place: pl, lid: 'W1.1' }); }

  /* ---------------- a run ---------------- */
  /* THE STORY: the first time he enters a world, Zeidy Shlomo tells him what this part of the journey is (2 short lines) */
  function storyScreen(w, go, again) { var zu = cropUrl('dash-zeidy', [512, 0, 512, 512], 'zeidy-wave'), op = 'dash-open-' + String(w.id).toLowerCase(), sb = D.art[op] ? op : ({ W2: 'dash-w2-sky', W3: 'dash-w3-sky', W4: 'dash-w4-sky', W5: 'dash-w5-sky', W6: 'dash-w6-sky' })[w.id];   /* each world opens on its own great picture (order 7) */ if (sb && !pics(sb)) { askPics([sb]); whenReady(sb, function () { if (S.screen === 'story' && S.storyGo === go) storyScreen(w, go, true); }); }
    screen('<div class="md-scr" style="background:linear-gradient(#FDE7C0,#F4C98C)">' + bgDiv((sb && pics(sb) ? sb : null) || ({ W2: 'dash-w2-sky', W3: 'dash-w3-sky', W4: 'dash-w4-sky', W5: 'dash-w5-sky', W6: 'dash-w6-sky' })[w.id] || 'dash-title', 'radial-gradient(ellipse at 50% 60%,rgba(255,230,180,.05),rgba(40,16,0,.45))') + '<div class="md-rays" style="left:50%;top:40%" aria-hidden="true"></div>' + motes(10) +
      '<div class="md-card' + tabletStyle() + '">' + (zu ? '<img src="' + zu + '" alt="Zeidy Shlomo waves" style="width:min(170px,30vw);margin:-8px auto 0">' : '') + K.pill('subj', w.name) +
      w.story.map(function (l) { return '<p class="md-line">' + E(storyLine(l, w)) + '</p>'; }).join('') + '<div class="md-row">' + K.main(T.letsGo, 'data-md="story"') + '</div></div>' + toolsHtml() + '</div>', 'story');
    S.storyGo = go; if (!again) w.story.forEach(function (l) { say(storyLine(l, w), { drop: 1 }); }); }
  function startLevel(lid) { if (!playable(lid)) return title(); if (RUN) stopRun(); var wl = D.worlds.filter(function (x) { return x.id === worldOf(lid); })[0];
    if (wl && wl.story && (S.p.sw || '').indexOf(wl.id) < 0) { return storyScreen(wl, function () { S.p.sw = (S.p.sw || '') + wl.id; save(); startLevel(lid); }); }
    S.p.cur = lid; var now = Date.now(); if (!S.p.r0) S.p.r0 = S.rn || 'ari';
    var run = new LE.Run(S.p, lid, now, { focus: S.focus }); runScene({ run: run, lid: lid }); }
  function startFix() { var lid = LE.current(S.p); if (!playable(lid)) return title(); if (RUN) stopRun(); say(T.fixGo, { drop: 1 });
    var run = new LE.Run(S.p, lid, Date.now(), { focus: S.focus, fix: true }); if (!run.plan.queue.length) return title(); runScene({ run: run, lid: lid, fix: true }); }
  function startDaily() { var lid = LE.current(S.p); if (!playable(lid)) return title(); if (RUN) stopRun(); say(T.dailyGo, { drop: 1 });
    var run = new LE.Run(S.p, lid, Date.now(), { focus: S.focus, daily: true }); runScene({ run: run, lid: lid, daily: true }); }
  function runScene(o) {
    var lid = o.lid, wid = worldOf(lid), w = D.worlds.filter(function (x) { return x.id === wid; })[0];
    askPics(lsetPics(w.look).concat([(LSET[w.look] || LSET.oasis).path]).concat([ 'dash-' + (S.rn || 'ari') + '-sheet', 'dash-run-' + (S.rn || 'ari'), 'dash-moves-' + (S.rn || 'ari'), 'dash-end', 'dash-map', 'dash-plaques', 'dash-fx', 'dash-sky-fx']).concat([].concat.apply([], freed().map(function (id) { return ['dash-run-' + id, 'dash-moves-' + id]; }))));
    var areas = (AREAS[wid] || [w.look]).filter(function (a) { return LSET[a]; }); if (areas.indexOf(w.look) < 0) areas.unshift(w.look); areas.slice(1).forEach(function (a) { askPics(lsetPics(a).filter(function (b) { return D.art && D.art[b]; })); });
    setLook(w.look); sceneArt(); G.root.visible = true; G.runner.texture = boyTex(S.rn || 'ari').runA;
    RUN = { o: o, lid: lid, wid: wid, z: 0, v: 0, lane: 0, target: 0, x: 0, lx0: 0, lt: 1, jy: 0, jt: -1, gates: [], orbs: [], fx: [], pts: 0, combo: 0, n: 0, total: 0, paused: false, waiting: false, slowT: 0, phase: '', seenKind: {}, learned: [], missed: [], gateT: 0.8, t: 0, ended: false, stumbleT: 0, cheerT: 0, focus: S.focus && !o.place, place: !!o.place, daily: !!o.daily, fix: !!o.fix, water: null,   /* the water skins are gone (HoS 2026-12-01: 'the whole water thing seems very cheesy ... not clear'): the storm you can SEE is the danger */ areas: areas, ai: 0, gustT: 0, storm: 0, stormOn: !(S.focus && !o.place) && !o.place && !o.fix };
    if (o.run) RUN.total = o.run.plan.queue.length;
    if (!o.place) post({ t: 'run', lv: lid });   /* a new round for the game core (src/GameDash.js): his answers on this level are checked, paid and recorded there */
    rideArt(S.rn || 'ari');   /* ask for the camel pictures early */ var gw0 = { W1: 1, W2: 2, W3: 3 }[wid]; if (gw0 && D.level(lid) && D.level(lid).boss) sheetT('dash-great-gate-' + gw0, 1, 2048, 1024);
    if (S.camelNext && !RUN.focus && !RUN.fix && !RUN.place) { RUN.ride = 99; RUN.camelHi = 1; } S.camelNext = 0;
    if (clipsReady(wid)) want(D.clipsFor(wid));
    var start = function () { if (RUN) RUN.paused = false; screen('<div id="hud"></div><div id="tip" hidden></div>' + toolsHtml(true), 'run'); hud(); AU.play(RUN.focus); startTicker();
      if (RUN && RUN.stormOn && (S.p.ru || 0) < 3) { S.p.ru = (S.p.ru || 0) + 1; save(); RUN.paused = true; S.rulesGo = go2; rulesCard(); return; } go2(); },
      go2 = function () { var m = missionText(o); if (m && RUN) { RUN.gateT = 2.4; celebrate(m); tip(m); say(m, { drop: 1 }); } if (RUN && RUN.camelHi) { RUN.camelHi = 0; setTimeout(function () { pop('🐪 ' + T.camelWait); }, 800); } };   /* the mission banner comes before the first gate: nothing covers a gate */
    if (o.run && o.run.plan.meet.length) { RUN.learned = o.fix ? [] : o.run.plan.meet.slice(); meetItems(o.run.plan.meet, start); } else start(); }
  /* THE CARAVAN: the friends he has freed run with him, just ahead and outside the lanes (never over a gate) */
  function friendsTick(dt, rs, run) { var R = RUN, fr = R.place ? [] : freed(), C = G.friends;
    while (C.children.length < fr.length) { var sp0 = new PX.Sprite(); sp0.anchor.set(0.5, 1); C.addChild(sp0); }
    C.children.forEach(function (sp, i) { var id = fr[i], bt = id && boyTex(id); sp.visible = !!(bt && (bt.run || bt.runA)); if (!sp.visible) return;
      var side = i % 2 ? 1 : -1, z = V.zR + 1.6 + Math.floor(i / 2) * 1.4, x = side * (1.5 * V.lane + 0.6) + Math.sin((R.t || 0) * 0.7 + i) * 0.12, ph = (R.stride || 0) + 0.31 * (i + 1);
      sp.texture = R.cheerT > 0 && bt.cheer ? bt.cheer : run && bt.run ? bt.run[Math.floor(ph * 10) % 10] : run && bt.runB && Math.floor((R.t || 0) * 9 + i) % 2 ? bt.runB : bt.runA;
      var k = rs * (bt.v2 && sp.texture !== bt.cheer ? 1 : (bt.mk || 1)) * V.zR / z * 0.95; sp.scale.set(k, k); sp.position.set(sx(x, z), sy(z) - (run ? Math.abs(Math.sin(ph * Math.PI * 2)) * V.h * 0.004 : 0)); sp.alpha = 1; }); }
  /* THE TREASURE TENT: what his reading has earned; light left = all light he has collected minus what he has spent */
  function lightLeft() { return Math.max(0, (S.p.lt || 0) - (S.p.ls || 0)); }
  function owns(id) { return (',' + (S.p.tb || '') + ',').indexOf(',' + id + ',') >= 0; }
  function tent() { var Tr = D.treasures || [], eq = S.p.eq || {}, bal = lightLeft();
    var card = function (t) { var mine = owns(t.id), on = eq[t.kind] === t.id, sw = t.kind === 'c' ? '<span class="md-tsw" style="background:radial-gradient(circle,#fff 0%,#' + ('000000' + t.col.toString(16)).slice(-6) + ' 45%,rgba(255,255,255,0) 72%)"></span>' : '<span class="md-tsw md-tbl">' + t.cols.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span>';
      return '<div class="md-tcard' + (on ? ' on' : '') + '">' + sw + '<b>' + E(t.name) + '</b>' + (mine ? (on ? K.pill('now', T.wearing) : K.quiet(T.wear, 'data-md="wear" data-id="' + t.id + '"')) : (bal >= t.cost ? K.main('✨ ' + t.cost + ' · ' + T.buy, 'data-md="buy" data-id="' + t.id + '"') : K.pill('lock', '✨ ' + t.cost))) + '</div>'; };
    screen('<div class="md-scr" style="justify-content:flex-start;background:linear-gradient(#FDE7C0,#F4C98C)">' + bgDiv('dash-w6-sky', 'linear-gradient(rgba(255,248,235,.25),rgba(255,248,235,.25))') + '<div class="md-card md-scroll' + tabletStyle() + '"><p class="md-line"><b>🎁 ' + E(T.tent) + '</b></p><p class="md-line">' + E(T.tentLine) + '</p><div class="md-row">' + K.pill('rank', '✨ ' + bal + ' light to spend') + '</div>' +
      '<p class="md-line"><b>Friends of light</b> (they fly beside you)</p><div class="md-tgrid">' + Tr.filter(function (t) { return t.kind === 'c'; }).map(card).join('') + '</div>' +
      '<p class="md-line"><b>Camel blankets</b> (for your camel ride)</p><div class="md-tgrid">' + Tr.filter(function (t) { return t.kind === 'b'; }).map(card).join('') + '</div>' +
      '<div class="md-row">' + K.main('Back', 'data-md="back"') + '</div></div>' + toolsHtml() + '</div>', 'tent'); }
  /* ZEIDY'S SCROLL: every sound in the game, world by world: gold when strong, bright when freed, faint while still locked in a gate */
  function scroll() { var tot = 0, got = 0, gold = 0;
    var body = D.worlds.map(function (w) { var ids = []; w.levels.forEach(function (l) { l.items.forEach(function (i) { if (ids.indexOf(i) < 0) ids.push(i); }); });
      var ch = ids.map(function (i) { var it = D.items[i], x = LE.st(S.p, i); tot++; if (x.met) got++; if (x.s >= 3) gold++; var he = it.kind === 'order' ? it.tiles[0] + ' …' : it.he;
        return '<span class="md-sc ' + (x.s >= 3 ? 'g' : x.met ? 'm' : '') + '" title="' + E(x.met ? it.name : '?') + '">' + (x.met ? E(he) : '?') + '</span>'; }).join('');
      var n = ids.filter(function (i) { return LE.met(S.p, i); }).length;
      return '<div class="md-scw"><b>' + E(w.name) + '</b> <span class="md-scn">' + n + ' of ' + ids.length + '</span><div class="md-scl" dir="rtl">' + ch + '</div></div>'; }).join('');
    screen('<div class="md-scr" style="justify-content:flex-start;background:linear-gradient(#FDE7C0,#F4C98C)">' + bgDiv('dash-map', 'linear-gradient(rgba(255,248,235,.55),rgba(255,248,235,.55))') + '<div class="md-card md-scroll' + tabletStyle() + '"><p class="md-line"><b>📜 ' + E(T.scroll) + '</b></p><div class="md-row">' + K.pill('rank', '✨ ' + got + ' of ' + tot + ' freed') + K.pill('now', '⭐ ' + gold + ' strong') + '</div>' + body + '<div class="md-row">' + K.main('Back', 'data-md="back"') + '</div></div>' + toolsHtml() + '</div>', 'scroll'); }
  /* what this run is for */
  /* HOW A RUN WORKS, in pictures (HoS 2026-12-01: "it's not clear what the issue is ... much better graphics to illustrate the game's parts"): shown before his first 3 runs */
  function rulesCard() { var B = D.boxes && D.boxes['dash-plaques'], plq = B && pics('dash-plaques') ? joined('dash-plaques') : null, fx = pics('dash-fx') ? joined('dash-fx') : null, stA = pics('dash-sandstorm') ? joined('dash-sandstorm') : null;
    var pic = function (f) { var c = cv(400, 300), x = c.getContext('2d'); f(x); return c.toDataURL('image/png'); };
    var door = pic(function (x) { x.fillStyle = x.createPattern(wallTex().baseTexture.resource.source, 'repeat'); x.fillRect(0, 0, 400, 300); x.fillStyle = x.createLinearGradient(0, 230, 0, 300); x.fillStyle = '#E9B877'; x.fillRect(0, 250, 400, 50);
      [0, 1, 2].forEach(function (i) { var dx = 30 + i * 125, ok = i === 1; if (ok) { var g = x.createRadialGradient(dx + 55, 150, 10, dx + 55, 150, 120); g.addColorStop(0, 'rgba(255,230,120,.95)'); g.addColorStop(1, 'rgba(255,200,60,0)'); x.fillStyle = g; x.fillRect(dx - 60, 30, 230, 240); }
        if (plq) { var b = B[ok ? 2 : 0]; x.drawImage(plq, b[0], b[1], b[2], b[3], dx, 80, 110, 170); } else { x.fillStyle = ok ? '#F2C14E' : '#C99A62'; x.fillRect(dx, 80, 110, 170); } });
      x.font = 'bold 54px sans-serif'; x.textAlign = 'center'; x.fillStyle = '#2E7D32'; x.fillText('✓', 210, 60); });
    var storm = pic(function (x) { var g = x.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, '#FFD89A'); g.addColorStop(1, '#E7A55E'); x.fillStyle = g; x.fillRect(0, 0, 400, 300);
      if (stA) x.drawImage(stA, -60, 0, 460, 300); else for (var i = 0; i < 26; i++) { var r = 30 + Math.random() * 60, cx = Math.random() * 230 - 40, cy = 60 + Math.random() * 240, gg = x.createRadialGradient(cx, cy, 2, cx, cy, r); gg.addColorStop(0, 'rgba(120,72,30,.75)'); gg.addColorStop(1, 'rgba(150,100,50,0)'); x.fillStyle = gg; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(255,240,210,.8)'; x.lineWidth = 5; x.lineCap = 'round'; for (var k = 0; k < 7; k++) { var y = 70 + k * 30; x.beginPath(); x.moveTo(170 + k * 8, y); x.lineTo(250 + k * 10, y - 6); x.stroke(); }
      var bt = G.boys && G.boys[S.rn || 'ari'], im = bt && bt.runA && bt.runA.baseTexture.resource && bt.runA.baseTexture.resource.source; if (im) { var f0 = bt.runA.frame; x.drawImage(im, f0.x, f0.y, f0.width, f0.height, 280, 110, 100 * f0.width / f0.height * 1.6, 160); } });
    var orb = pic(function (x) { var g = x.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, '#5B3A8C'); g.addColorStop(1, '#E9905A'); x.fillStyle = g; x.fillRect(0, 0, 400, 300); x.globalCompositeOperation = 'lighter';
      [[200, 150, 1], [110, 110, 0.55], [300, 95, 0.5], [120, 220, 0.45], [295, 215, 0.6]].forEach(function (o) { if (fx) x.drawImage(fx, 1536, 0, 512, 512, o[0] - 120 * o[2], o[1] - 120 * o[2], 240 * o[2], 240 * o[2]); else { var gg = x.createRadialGradient(o[0], o[1], 2, o[0], o[1], 60 * o[2]); gg.addColorStop(0, '#FFF8D0'); gg.addColorStop(1, 'rgba(255,190,60,0)'); x.fillStyle = gg; x.fillRect(0, 0, 400, 300); } }); });
    var tile = function (img, emo, h, p) { return '<div class="md-rule">' + (img ? '<img src="' + img + '" alt="">' : '<span class="md-rule-e" aria-hidden="true">' + emo + '</span>') + '<b>' + h + '</b><span>' + p + '</span></div>'; };
    var d = document.createElement('div'); d.id = 'md-rules'; d.className = 'md-card';
    d.innerHTML = '<h2>' + T.rulesH + '</h2><div class="md-rules">' + tile(door, '', T.rule1h, T.rule1) + tile(storm, '', T.rule2h, T.rule2) + tile(orb, '', T.rule3h, T.rule3) + '</div>' + K.main(T.rulesGo, 'data-md="rulesgo"');
    UI.appendChild(d); say(T.rule1 + ' ' + T.rule2, { drop: 1 }); }
  function missionText(o) { if (o.place || o.daily) return ''; var lv = D.level(o.lid), r = rescueOf(worldOf(o.lid)), n = o.run ? o.run.plan.meet.length : 0;
    if (lv && lv.boss && !o.run.plan.focus) return r.who ? T.missionBoss.replace('{f}', r.name) : 'The Great Gate! Find ' + r.thing + '!';
    return n ? T.missionNew.replace('{n}', n) : T.missionGo; }
  /* THE CAMPS of this world along the top (HoS 2026-12-01): each level a camp; lit when done; his camp fills as the run goes */
  function camps() { var R = RUN, w = D.worlds.filter(function (x) { return x.id === R.wid; })[0]; if (!w) return ''; var p = R.total ? Math.min(1, R.n / R.total) : 0;
    return '<div class="md-camps" aria-label="' + E(w.name) + ': camps on the way">' + w.levels.map(function (l) { var d = LE.done(S.p, l.id), now = l.id === R.lid;
      return '<i class="' + (d ? 'd' : '') + (now ? ' n' : '') + (l.review ? ' r' : '') + '" title="' + E(l.title) + '"' + (now ? ' style="--p:' + Math.round(p * 100) + '%"' : '') + '></i>'; }).join('') + '</div>'; }
  function hud() { var h = document.getElementById('hud'); if (!h || !RUN) return; var lv = D.level(RUN.lid);
    var cur = RUN.gates[0] && !RUN.gates[0].crossed ? RUN.gates[0].G : null, sk = Math.round((RUN.storm || 0) * 5);
    h.innerHTML = '<div class="md-hudl">' + K.pill('subj', RUN.place ? 'Finding your spot' : RUN.daily ? '🔥 ' + T.daily : RUN.fix ? '🛠️ ' + T.fix : lv.title) + (RUN.phase && !RUN.daily ? K.pill('now', RUN.phase) : '') + (RUN.phase === T.boss ? K.pill('prog', 'Seals ' + (RUN.seals || 0) + ' of 7') : '') + (cur && cur.quick ? K.pill('now', '⚡ Quick Gate ×2') : '') + (RUN.ride > 0 ? K.pill('now', '🐪 ' + T.riding) : !RUN.focus && !RUN.fix && !RUN.place ? '<span class="tlk-pill tlk-prog md-cm" aria-label="Camel: ' + (RUN.combo % 4) + ' of 4">🐪 ' + '●'.repeat(RUN.combo % 4) + '<span style="opacity:.35">' + '●'.repeat(4 - RUN.combo % 4) + '</span></span>' : '') +
      (RUN.place || RUN.daily || RUN.fix ? '' : camps()) + '</div><div class="md-hudr">' + (RUN.water != null ? '<span class="tlk-pill tlk-prog md-water" aria-label="Water: ' + RUN.water + ' of 3">' + '💧'.repeat(RUN.water) + '<span style="opacity:.3;filter:grayscale(1)">' + '💧'.repeat(3 - RUN.water) + '</span></span>' : '') + (RUN.stormOn && RUN.n > 0 ? '<span class="tlk-pill tlk-prog md-storm" aria-label="The storm: ' + sk + ' of 5">🌪️ ' + '●'.repeat(sk) + '<span style="opacity:.35">' + '●'.repeat(5 - sk) + '</span></span>' : '') +
      (RUN.place ? '' : RUN.total && RUN.n >= RUN.total ? K.pill('now', 'Bonus gate ' + (RUN.n - RUN.total + 1)) : K.pill('prog', (RUN.n + 1) + ' of ' + Math.max(1, RUN.total))) + '<span id="md-scrollc" class="tlk-pill tlk-rank">📜 ' + D.order.filter(function (i) { return LE.met(S.p, i); }).length + '</span>' + K.pill('rank', '✨ ' + RUN.pts) + (RUN.combo >= 2 ? '<span class="tlk-pill tlk-rank" style="background:' + comboCol() + ';color:#4A1D00">Combo ×' + RUN.combo + '</span>' : '') + '</div>'; }
  function comboCol() { var k = Math.min(RUN.combo, 10) / 10; return 'hsl(' + Math.round(48 - k * 26) + ',95%,' + Math.round(80 - k * 18) + '%)'; }
  /* a quick word near the runner (never over a gate): Quick read!, Quick Gate!, the storm */
  function popHe(t, he) { var el = document.createElement('div'); el.className = 'md-pop'; el.innerHTML = E(t) + (he ? ' <span class="md-pophe" dir="rtl">' + E(he) + '</span>' : '') + '!'; popAt(el); UI.appendChild(el); setTimeout(function () { el.remove(); }, 1500); }
  function popAt(el) { var n = UI.querySelectorAll('.md-pop').length; el.style.marginBottom = (n * 48) + 'px'; }   /* pops at the same moment stack, never write over each other */
  function pop(t) { var el = document.createElement('div'); el.className = 'md-pop'; el.textContent = t; popAt(el); UI.appendChild(el); setTimeout(function () { el.remove(); }, 1300); }
  /* the storm catches him: he stumbles, his streak starts again, the storm falls back; nothing is taken away, it is never game over */
  /* THE STORM CATCHES HIM: the sand swallows the screen, he is knocked down, and the light he gathered on this run blows away (what he banked before is safe).
     The camel outruns it once. */
  function stormHit() { var R = RUN; R.gust2 = 1.4; if (R.ride > 0) { R.ride = 0; R.storm = 0.35; pop('🐪 ' + T.waterSave); hud(); return; }
    var lose = Math.min(R.pts, 5); R.pts -= lose; R.storm = 0.3; R.combo = 0; R.slowT = 1.2; R.fallT = 1.1; R.stumbleT = 1.1; R.shake = 0.4; if (AU.rumble) AU.rumble(); if (AU.whoosh) AU.whoosh();
    for (var i = 0; i < lose * 4; i++) G.P.add({ tex: (G.FXA && G.FXA.orb) || TX.glow, add: 1, x: V.w * (0.4 + Math.random() * 0.2), y: V.h * (0.45 + Math.random() * 0.2), vx: -(500 + Math.random() * 700), vy: -200 + Math.random() * 300, s0: 0.12, s1: 0.04, a: 1, life: 1.2 });
    pop('🌪️ ' + (lose ? T.stormBlew.replace('{n}', lose) : T.stormHit)); hud(); }
  /* WATER SKINS (HoS 2026-12-01: "there's nothing to lose"): 3 for the way; a miss or the storm spills one; out of water, the run stops short of the camp.
     Nothing he has banked is taken away; reaching the camp with water left earns more light. Not in Calm run, the placement run or the Fix-It Tent. */
  function spill() { var R = RUN; if (R.water == null) return; if (R.water <= 0) { R.dry = 1; pop('💧 ' + T.waterOut); hud(); setTimeout(function () { if (RUN === R && !R.ended) finishRun(); }, 900); return; }
    R.water--; pop('💧 ' + T.water0); if (AU.crumble) AU.crumble(); hud(); }   /* the storm catching him spills a skin; caught with none left, the run stops (review 3: a good reader should reach the camp) */
  function tip(t) { var el = document.getElementById('tip'); if (!el) return; if (!t) { el.hidden = true; return; } el.textContent = t; el.hidden = false; }
  var ticking = false;
  function startTicker() { ticking = true; if (app) app.ticker.start(); }
  function stopTicker(hide) { ticking = false; if (app) app.ticker.stop(); if (hide && G.root) G.root.visible = false; }
  function stopRun() { if (AU.windOff) AU.windOff(); V.bend = 0; if (G.camelS) G.camelS.visible = false; G.pgap = 1.7; if (G.gust) G.gust.alpha = 0; AU.stop(); stopTicker(true); if (RUN && RUN.rocks) { RUN.rocks.forEach(function (k) { k.sp.destroy(); }); RUN.rocks = []; } RUN = null; clearGates(); if (G.root) { G.root.scale.set(1); G.root.pivot.set(0, 0); G.root.position.set(0, 0); } }
  function clearGates() { if (!G.gates) return; G.gates.removeChildren().forEach(function (c) { c.destroy({ children: true }); }); G.tabs.removeChildren().forEach(function (c) { c.destroy({ children: true }); }); if (RUN && RUN.rocks) { RUN.rocks.forEach(function (k) { k.sp.destroy(); }); RUN.rocks = []; } G.P.clear(); G.PB.clear(); if (G.cA) { G.cA.c.destroy({ children: true }); G.cA = null; } G.edge.alpha = 0; G.goldG.alpha = 0; }

  /* ---- making a gate in the scene ---- */
  var HEB = '"MDHeb","Noto Serif Hebrew","Frank Ruhl Libre",serif', LAT = 'system-ui,"Segoe UI",Roboto,Arial,sans-serif';
  function txt(s, he, size, col, carved) { var st = { fontFamily: he ? HEB : LAT, fontWeight: he ? '700' : '800', fontSize: size, fill: col || '#3B1F0A', padding: Math.round(size * 0.35), align: 'center' };
    if (carved) { st.dropShadow = true; st.dropShadowColor = '#FFF6DC'; st.dropShadowAngle = Math.PI / 2; st.dropShadowDistance = Math.max(2, Math.round(size * 0.03)); st.dropShadowBlur = 0; st.dropShadowAlpha = 0.9; }
    var t = new PX.Text(s, st); t.anchor.set(0.5); t.resolution = 1.5; return t; }
  function spawn(G1) { sceneArt(); var g = { G: G1, z: 30, row: 0, rows: [], frame: new PX.Container(), done: false, crossed: false, rose: 1, glow: !!G1.glow, glowT: 2.6 }, gold = G1.phase === 'gold' || G1.phase === 'boss';
    var gp = pics(gold ? 'dash-gate-gold' : 'dash-gate');
    if (gp) { /* the painted gateway, stretched by its middle so the pillars keep their shape (nine-slice) */ var gk = gold ? 'gold' : 'stone', gt = (G.gateT = G.gateT || {})[gk]; if (!gt) { var im = gp[0], gc = LOOKS.cv(im.naturalWidth, im.naturalHeight), gx2 = gc.getContext('2d'); gx2.drawImage(im, 0, 0);
      /* the sand slab painted under the gateway fades into the path, so the gate stands IN the sand */ gx2.globalCompositeOperation = 'destination-out'; var gg2 = gx2.createLinearGradient(0, gc.height * 0.8, 0, gc.height); gg2.addColorStop(0, 'rgba(0,0,0,0)'); gg2.addColorStop(1, 'rgba(0,0,0,1)'); gx2.fillStyle = gg2; gx2.fillRect(0, 0, gc.width, gc.height);
      gt = G.gateT[gk] = PX.Texture.from(gc); } g.ns = new PX.NineSlicePlane(gt, 270, 370, 270, 60); g.frame.addChild(g.ns); }
    else { var pl = new PX.Sprite(G.tx.pillar), pr = new PX.Sprite(G.tx.pillar), li = new PX.Sprite(gold ? G.tx.lintelGold : G.tx.lintel); g.pl = pl; g.pr = pr; g.li = li; g.frame.addChild(pl, pr, li); }
    var ggi = G1.phase === 'boss' && RUN ? { W1: 1, W2: 2, W3: 3 }[RUN.wid] : 0, ggT = ggi ? sheetT('dash-great-gate-' + ggi, 1, 2048, 1024) : null; if (ggT) { g.gg = new PX.Sprite(ggT[0]); g.ggk = GGK[ggi]; g.frame.addChild(g.gg); }   /* THE GREAT GATE of the world, painted (order 7): the doors stand in its doorways, the word on its sign */
    g.wall = new PX.TilingSprite(wallTex(), 64, 64); g.cren = new PX.TilingSprite(crenTex(), 64, 32); g.frame.addChildAt(g.cren, 0); g.frame.addChildAt(g.wall, 0);
    /* the panel on the beam glows while its sound plays */
    if (G1.phase === 'boss') { g.bossR = new PX.Sprite(G.FXA ? G.FXA.burst : TX.burst); g.bossR.anchor.set(0.5); g.bossR.blendMode = PX.BLEND_MODES.ADD; g.frame.addChildAt(g.bossR, 0); }   /* THE GREAT GATE: a sun burst turning behind it */
    g.pg = new PX.Sprite(TX.glow); g.pg.anchor.set(0.5); g.pg.blendMode = PX.BLEND_MODES.ADD; g.frame.addChild(g.pg);
    var P = G1.prompt || {}; g.pt = P.he ? txt(P.he, true, 96, null, 1) : txt(P.always ? P.text : G1.kind === 'hear' || G1.kind === 'build' || G1.kind === 'look' ? (needClipText(G1) || '🔊') : '', false, 70, null, 1); g.frame.addChild(g.pt);
    /* it rises out of the sand: everything below the ground line is hidden while it comes up */
    g.mask = new PX.Graphics(); G.gates.addChild(g.mask); g.frame.mask = g.mask;
    G.gates.addChildAt(g.frame, 0);
    var rows = G1.parts || [{ choices: G1.choices }];
    rows.forEach(function (r, k) { var row = { z: 30 + k * 11, tabs: [] },   /* each beat's pieces come into view after the last beat is built: room to read them */ n = r.choices.length, lanes = n === 2 ? [-1, 1] : [-1, 0, 1];
      r.choices.forEach(function (c, i) { var t = new PX.Container(), pk = gold ? 'gold' : g.glow && c.right ? 'glow' : 'stone', bg, gl = new PX.Sprite(G.tx.glow);
        if (G.PLQ) { var pt = G.PLQ[pk]; bg = new PX.NineSlicePlane(pt, 120, 110, 120, 110); bg.scale.set(0.42); bg.width = 268 / 0.42; bg.height = 300 / 0.42; bg.position.set(-134, -150);   /* a DOOR standing in the gate, the word carved on it (HoS 2026-12-01: doors that swing open, not rocks to smash) */ } else { bg = new PX.Sprite(TX[pk === 'stone' ? 'plaque' : pk === 'gold' ? 'plaqueGold' : 'plaqueGlow']); bg.anchor.set(0.5); bg.scale.set(0.8); } gl.anchor.set(0.5); gl.blendMode = PX.BLEND_MODES.ADD; gl.visible = false;
        var label = c.he ? txt(c.he, true, 110, gold ? '#5B2C00' : '#45220A', 1) : txt(c.label || '', false, c.label && c.label.length >= 12 ? 38 : c.label && c.label.length > 7 ? 44 : 56, gold ? '#5B2C00' : '#45220A', 1);
        if (!c.he && c.label && c.label.length >= 12) { label.style.wordWrap = true; label.style.wordWrapWidth = 236; label.style.lineHeight = 42; }   /* a rule (World 4) wraps onto two lines */ label.y = c.he ? 6 : 0; var lw = label.width, lh2 = label.height; if (lw > 224 || lh2 > 176) label.scale.set(Math.min(224 / lw, 176 / lh2));   /* a long sound (av-raw-hawm) shrinks to fit its plaque */ t.addChild(gl, bg, label); t.c = c; t.lane = lanes[i]; t.gl = gl; t.label = label; row.tabs.push(t); var rm = new PX.Sprite(roomTex(c.right)); rm.anchor.set(0.5); rm.visible = false; G.tabs.addChild(rm); t.rm = rm; G.tabs.addChild(t); });
      row.tabs.forEach(function (t) { t.lf = t.lane; });
      g.rows.push(row); });
    g.shuf = !!(RUN && !RUN.place && !RUN.focus && !RUN.fix && !G1.glow && G1.step >= 2 && !G1.parts && rows.length === 1 && rows[0].choices.length === 3 && Math.random() < 0.4);   /* SHUFFLING DOORS: on harder gates two plaques swap places as it comes; he must follow the word, not the lane */
    g.rowsData = rows; return g; }
  /* he can hear the rabbi's clip: the panel shows only 🔊. He cannot (sound off, muted, or the clip missing): the sound is written out, so the gate is still real reading, never a guess (audit 2026-12-01) */
  function needClipText(G1) { if (G1.prompt && G1.prompt.clip && BUF[G1.prompt.clip] && !AU.muted) return ''; return G1.prompt && G1.prompt.text || ''; }
  function gateSpeak(G1, g) { var stale = function () { return !RUN || g.crossed; }, it = D.items[G1.item];
    var kk = D.items[G1.item] && D.items[G1.item].kind === 'order' ? 'order' : G1.kind, first = !RUN.seenKind[kk]; RUN.seenKind[kk] = 1; var line = it && it.ask ? it.ask : (kk === 'hear' || kk === 'look') && needClipText(G1) ? T.hearW : T[kk];   /* an item may carry its own ask (Kamatz Katan: pick the right reading, not a group) */   /* the sound is written out (no clip to hear): say so */
    if (first || RUN.focus) { tip(line); say(line, { stale: stale, drop: 1 }); } else tip(line);
    if (RUN.focus && G1.kind === 'mean') (G1.choices || []).forEach(function (c) { if (c.label && !/[\u0590-\u05FF]/.test(c.label)) say(c.label, { stale: stale }); });   /* Calm run reads each English meaning aloud (plain English words, never a sound spelling) */
    if (G1.kind === 'hear' || G1.kind === 'build' || G1.kind === 'look') hear(G1.prompt.clip, { stale: stale }); }

  /* ---- the frame loop ---- */
  var SPEED = 1;
  function tick() { if (!RUN || !ticking) return; var dt = Math.min(0.05, app.ticker.deltaMS / 1000) * SPEED; if (RUN && RUN.slowmo > 0) { RUN.slowmo -= dt; dt *= 0.32; } RUN.t += dt; var R = RUN, reduce = S.reduce;
    /* speed: run, walk in Focus Mode, a little faster in the Gold Rush, slower for 2 s after a miss, stopped while waiting */
    var vT = R.ended ? 0 : R.paused ? 0 : R.focus ? 3.2 : R.phase === T.gold || R.phase === T.boss ? 8.2 : 6.6 * (1 + 0.03 * Math.min(8, R.combo || 0));   /* fluency: the more he reads right in a row, the faster the gates come (up to a quarter faster); a miss resets it */ if (R.slowT > 0) { R.slowT -= dt; vT *= 0.5; }
    if (R.esc) { vT *= 1.22; if (R.stormOn && !R.paused) R.storm = Math.min(0.92, R.storm + dt * 0.05); } if (R.daily) vT *= 1.12; if (R.fix) vT = Math.min(vT, 4); if (R.ride > 0 && !R.paused && !R.ended) { vT *= 1.25; if (R.stormOn) R.storm = Math.max(0, R.storm - dt * 0.06); }   /* the Fix-It Tent: walking pace, time to look */ var gq = R.gates[0]; if (gq && !gq.crossed && gq.G.quick && !R.paused) vT *= 1.45;   /* a Quick Gate rushes in */
    /* the storm creeps up while he runs; right answers push it back (cross) */
    var hcUp = document.getElementById('howto'); if (R.stormOn && !R.paused && !R.ended && R.n > 0 && R.phase !== T.gold && R.phase !== T.boss && !(hcUp && hcUp.style.opacity !== '0')) { R.storm = Math.min(1, (R.storm || 0) + dt * 0.04); if (R.storm >= 1) stormHit(); var sk = Math.round(R.storm * 5); if (sk !== R.sk) { R.sk = sk; hud(); } }
    var gb0 = R.gates[0]; if (gb0 && gb0.miss1 && !gb0.crossed) vT = gb0.back > 0 || R.fallT > 0 ? 0 : Math.min(vT, 3.4);   /* blocked: he picks himself up and walks back to the wall to find the right door */
    var g0 = R.gates[0]; if (R.focus && g0 && !g0.crossed && g0.rows[g0.row].z <= 8.5 && !R.go) { vT = 0; if (!R.waiting) { R.waiting = true; waitUi(true); } }
    R.v += (vT - R.v) * Math.min(1, dt * 4); var dz = R.v * dt; R.z += dz; R.dz = dz;
    /* STRETCHES of the way: every 20-50 steps the road bends a new way and the land changes: a thick grove, open desert, or a gust of wind */
    if (!R.place) { R.segT = (R.segT == null ? 16 : R.segT) - dz; if (R.segT <= 0) { R.segT = 20 + Math.random() * 30; R.bendT = [-1, -0.6, 0, 0.6, 1][Math.floor(Math.random() * 5)] * (S.reduce || R.focus ? 0.006 : 0.015);
        var zs = ['grove', 'open', 'normal', 'wind'].filter(function (q) { return q !== R.zone; }); R.zone = zs[Math.floor(Math.random() * zs.length)]; G.pgap = R.zone === 'grove' ? 0.75 : R.zone === 'open' ? 3.6 : 1.7; if (R.zone === 'wind' && !S.reduce) AU.whoosh();
        if (R.zone === 'wind' && R.areas && R.areas.length > 1 && R.n > 0 && R.gates.every(function (g) { return g.crossed; }) && nextArea(R) >= 0) { R.gustT = 1.6; R.swapped = false; } }
      V.bend += ((R.bendT || 0) - V.bend) * Math.min(1, dt * 0.45);
      /* a gust of sand: the world fades to sand, the next area appears behind it; the next gate waits until it has passed */
      if (R.fallT > 0) R.fallT -= dt;
      if (R.gustT > 0) { R.gustT -= dt; R.gateT = Math.max(R.gateT, 0.5); if (!R.swapped && R.gustT <= 0.8) { R.swapped = true; var na = nextArea(R); if (na >= 0) { R.ai = na; setLook(R.areas[R.ai]); layout(); } } G.gust.position.set(-V.w * 0.03, -V.h * 0.03); G.gust.width = V.w * 1.06; G.gust.height = V.h * 1.06; G.gust.alpha = Math.max(0, 0.85 * Math.sin(Math.max(0, Math.min(1, (1.6 - R.gustT) / 1.6)) * Math.PI)); } else { R.sandT = Math.max(0, (R.sandT || 0) - dt); G.gust.position.set(-V.w * 0.03, -V.h * 0.03); G.gust.width = V.w * 1.06; G.gust.height = V.h * 1.06; R.gust2 = Math.max(0, (R.gust2 || 0) - dt); G.gust.alpha = Math.max(R.sandT > 0 ? Math.min(0.62, R.sandT * 0.7) : 0, R.gust2 > 0 ? Math.min(0.9, R.gust2 * 0.8) : 0); }   /* sand in his face after a wrong door */
      if (R.zone === 'wind' && !reduce && Math.random() < dt * 40) G.P.add({ tex: TX.dust || TX.spark, x: -0.1 * V.w, y: V.hz + Math.random() * (V.h - V.hz), vx: 900 + Math.random() * 500, vy: -30 + Math.random() * 60, s0: 0.6, s1: 2.2, a: 0.28, life: 1.4 });
      if (R.chestDue && !R.gates.some(function (g) { return !g.crossed; }) && !R.ended) { R.chestDue = 0; chestRead(); }
      var near0 = R.gates.some(function (g) { return !g.crossed && g.rows[g.row].z < 22; }); if (!R.focus && !near0 && R.n > 0 && !R.paused && !R.ended && Math.random() < dt * 0.22) rock(); }   /* something to jump between gates too */
    /* lane changes: about 120 ms with easing; buffered input */
    if (!R.paused && IN.buf.length && R.lt >= 0.7) { var a = IN.buf.shift(); if (a === 0) { if (R.jt < 0) { R.jt = 0; AU.whoosh(); } } else { var nt = Math.max(-1, Math.min(1, R.target + a)); if (nt !== R.target) { R.lx0 = R.x; R.target = nt; R.lt = 0; AU.whoosh(); } } }
    if (R.lt < 1) { R.lt = Math.min(1, R.lt + dt / 0.12); var e = 1 - Math.pow(1 - R.lt, 3); R.x = R.lx0 + (R.target * V.lane - R.lx0) * e; }
    if (R.jt >= 0) { R.jt += dt / 0.55; R.jy = Math.sin(Math.min(1, R.jt) * Math.PI); if (R.jt >= 1) { R.jt = -1; R.jy = 0; R.land = 0.15; puff(sx(R.x, V.zR), sy(V.zR), 6); } }
    V.camX += (R.x * 0.55 - V.camX) * Math.min(1, dt * 6);
    /* the next gate */
    var lg = R.gates[R.gates.length - 1], canNext = !R.gates.length || (R.gates.length === 1 && !R.lastMiss && !R.place && !R.focus && !R.fix && !lg.G.parts && !lg.crossed && lg.rows[lg.rows.length - 1].z < 13 && !R.pend);   /* back to back: the next gate appears while this one is still coming (review 3: twice the decisions) */
    if (canNext && !R.ended && !R.paused) { R.gateT -= dt; if (R.gateT <= 0) nextGate(); }
    R.gates.forEach(function (g) { var bk = 0; if (g.back > 0) { bk = Math.min(g.back, dt * 10); g.back -= bk; } g.rows.forEach(function (r) { r.z += bk - dz; }); });   /* after a wrong door he is thrown back from the wall */
    R.gates.forEach(function (g) { if (g.crossed) return; var row = g.rows[g.row];
      if (g.shuf && !g.shufDone && row.z < 19 && !g.wobS) g.wobS = R.t;   /* the doors shiver first: a warning */
      if (g.shuf && !g.shufDone && g.wobS && R.t - g.wobS > 0.45 && row.z > 7) { g.shufDone = 1; var tr2 = row.tabs.filter(function (t) { return t.c.right; })[0], o2 = row.tabs.filter(function (t) { return t !== tr2; }), w2 = o2[Math.floor(Math.random() * o2.length)], l2 = tr2.lane; tr2.lane = w2.lane; w2.lane = l2; AU.whoosh(); if (!R.toldShuf) { R.toldShuf = 1; pop('🔀 ' + T.shuffle); } }
      if (!g.G.parts) { var rq = row.tabs.filter(function (t) { return t.c.right; })[0]; if (rq && R.target === rq.lane) { if (g.rz == null) g.rz = row.z; } else g.rz = null; }   /* when he settled in the right lane: early = he read it fast */
      if (g.G.magnet && row.z < V.zR + 3.2) { var rt = row.tabs.filter(function (t) { return t.c.right; })[0]; if (rt && R.target !== rt.lane) { g.helped = true; R.lx0 = R.x; R.target = rt.lane; R.lt = 0; } }
      if (row.z <= V.zR) cross(g); });
    for (var i = R.gates.length - 1; i >= 0; i--) { var gg = R.gates[i], zl = gg.rows[gg.rows.length - 1].z; if (gg.crossed && zl < 0.9) { if (gg.mask) gg.mask.destroy(); gg.frame.destroy({ children: true }); gg.rows.forEach(function (r) { r.tabs.forEach(function (t) { if (t.rm && !t.rm.destroyed) t.rm.destroy(); t.destroy({ children: true }); }); }); R.gates.splice(i, 1); } }
    /* light orbs between gates: a curve of light that weaves across all three lanes; he catches them by running through them (a bonus; missing one costs nothing) */
    if (!R.focus && !R.place && (!R.gates.length || R.gates.every(function (g) { return g.crossed; })) && !R.orbs.length && R.n > 0 && Math.random() < dt * 1.1) orb();
    R.orbs.forEach(function (o) { o.z -= dz; if (R.ride > 0) o.x += (R.x - o.x) * Math.min(1, dt * 3); });   /* on the camel, light flies to him */ for (var j = R.orbs.length - 1; j >= 0; j--) { var ob = R.orbs[j]; if (!ob.got && ob.z <= V.zR + 0.3 && ob.z > V.zR - 0.5 && Math.abs(ob.x - R.x) < 0.6) { ob.got = 1; R.pts++; hud(); AU.orb(R.orbRun = (R.orbRun || 0) + 1); goldBurst(ob.sp.x, ob.sp.y, Math.max(0.5, ob.sp.scale.x * 0.9), false); ob.sp.visible = false; }
      if (ob.z < 1) { ob.sp.destroy({ children: true }); R.orbs.splice(j, 1); } }
    var hc = document.getElementById('howto'); if (hc && R.gates[0] && !R.gates[0].crossed && R.gates[0].rows[0].z < 10 && hc.style.opacity !== '0') hc.style.opacity = '0';
    draw(dt, reduce);
    if (R.cheerT > 0) { R.cheerT -= dt; if (R.cheerT <= 0) endRun(); } }
  function orb() { var ph = Math.random() * Math.PI * 2, dir = Math.random() < 0.5 ? -1 : 1; RUN.orbRun = 0;
    for (var k = 0; k < 9; k++) { var c = new PX.Container(), hl = new PX.Sprite(TX.glow), o = new PX.Sprite(G.FXA ? G.FXA.orb : G.tx.orb); if (G.FXA) { o.blendMode = PX.BLEND_MODES.ADD; o.scale.set(96 / 240); }
      hl.anchor.set(0.5); o.anchor.set(0.5); hl.blendMode = PX.BLEND_MODES.ADD; hl.scale.set(0.75); c.addChild(hl, o); c.o = o; c.hl = hl; G.tabs.addChild(c);
      RUN.orbs.push({ z: 11 + k * 1.6, x: dir * Math.sin(ph + k * 0.55) * V.lane * 1.05, sp: c }); } }
  /* ROCKS between gates: jump over one for 1 light; bumping one is only a little stumble (nothing is taken away). Never in Calm run. */
  /* each world's own obstacle, drawn in code: a gap in the bridge planks (World 3), a rolling tumbleweed (World 4), a pool at the springs (World 5) */
  function obTex(kind) { G.obT = G.obT || {}; if (G.obT[kind]) return G.obT[kind]; var c = cv(256, 160), x = c.getContext('2d');
    if (kind === 'gap') { x.fillStyle = '#2A1606'; x.beginPath(); x.ellipse(128, 100, 118, 46, 0, 0, Math.PI * 2); x.fill(); var g = x.createLinearGradient(0, 60, 0, 146); g.addColorStop(0, 'rgba(40,120,170,.9)'); g.addColorStop(1, 'rgba(10,50,80,1)'); x.fillStyle = g; x.beginPath(); x.ellipse(128, 104, 100, 36, 0, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#8A5A2B'; x.lineWidth = 10; x.beginPath(); x.moveTo(20, 70); x.lineTo(70, 64); x.moveTo(186, 64); x.lineTo(236, 72); x.stroke(); }
    else if (kind === 'tumble') { x.strokeStyle = '#8B6A3A'; x.lineWidth = 5; for (var i = 0; i < 26; i++) { x.beginPath(); var a = i * 0.9; x.arc(128 + Math.cos(a) * 8, 82 + Math.sin(a * 1.3) * 6, 34 + (i % 5) * 7, a, a + 2.2); x.stroke(); } x.strokeStyle = '#C9A266'; x.lineWidth = 3; for (var j = 0; j < 14; j++) { x.beginPath(); x.arc(128, 82, 20 + j * 3, j, j + 1.6); x.stroke(); } }
    else if (kind === 'chest') { x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.ellipse(128, 148, 92, 12, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = '#7A4A1E'; x.fillRect(48, 70, 160, 76); x.fillStyle = '#9A5F28'; x.beginPath(); x.moveTo(48, 72); x.quadraticCurveTo(128, 18, 208, 72); x.closePath(); x.fill();
      x.fillStyle = '#F2C14E'; x.fillRect(44, 66, 168, 10); x.fillRect(118, 40, 20, 106); x.fillRect(44, 136, 168, 10); x.fillStyle = '#FFF1B8'; x.fillRect(122, 84, 12, 16); x.fillStyle = 'rgba(255,230,120,.8)'; x.beginPath(); x.arc(128, 56, 8, 0, Math.PI * 2); x.fill(); }
    else { var gp = x.createRadialGradient(128, 104, 10, 128, 104, 120); gp.addColorStop(0, 'rgba(120,220,240,.95)'); gp.addColorStop(0.7, 'rgba(40,150,200,.9)'); gp.addColorStop(1, 'rgba(40,150,200,0)'); x.fillStyle = gp; x.beginPath(); x.ellipse(128, 104, 124, 44, 0, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 3; x.beginPath(); x.ellipse(110, 98, 40, 10, 0, 0, Math.PI * 2); x.stroke(); }
    return (G.obT[kind] = PX.Texture.from(c)); }
  function rock(force, laneIn) { var wk = force || ({ W3: 'gap', W4: 'tumble', W5: 'pool' })[RUN.wid];
    if (wk && (force || Math.random() < 0.7)) { var tx = obTex(wk), sp1 = new PX.Container(), body = new PX.Sprite(tx); body.anchor.set(0.5, wk === 'tumble' ? 0.95 : 0.7); var gl1 = new PX.Sprite(TX.glow); gl1.anchor.set(0.5, 0.75); gl1.blendMode = PX.BLEND_MODES.ADD; gl1.width = 300; gl1.height = 200; gl1.alpha = 0.3;
      var ob1 = new PX.Sprite(G.FXA ? G.FXA.orb : G.tx.orb); ob1.anchor.set(0.5); if (G.FXA) ob1.blendMode = PX.BLEND_MODES.ADD; ob1.width = ob1.height = G.FXA ? 190 : 100; ob1.y = -170; sp1.addChild(gl1, body, ob1); sp1.gl = gl1; sp1.ob = ob1; sp1.body = body;
      G.props.addChild(sp1); RUN.rocks = RUN.rocks || []; var lane0 = laneIn != null ? laneIn : [-1, 0, 1][Math.floor(Math.random() * 3)];
      RUN.rocks.push({ z: 13 + Math.random() * 2, x: lane0 * V.lane, sp: sp1, th: 136, kind: wk, vx: wk === 'tumble' ? (lane0 > 0 ? -1 : lane0 < 0 ? 1 : (Math.random() < 0.5 ? -1 : 1)) * 0.9 : 0 });
      if (wk === 'chest') { RUN.rocks[RUN.rocks.length - 1].z = 11; sp1.ob.visible = false; return; }
      if (!RUN.toldOb) { RUN.toldOb = 1; var tl = ({ gap: T.obGap, tumble: T.obTumble, pool: T.obPool })[wk]; tip(tl); setTimeout(function () { var el = document.getElementById('tip'); if (el && el.textContent === tl) tip(''); }, 2000); } return; }
    var T0 = G.propT && G.propT.filter(function (p) { return p.rock; }); if (!T0 || !T0.length) return; var t = T0[Math.floor(Math.random() * T0.length)], sp = new PX.Container(), sh = new PX.Sprite(TX.shadow), gl = new PX.Sprite(TX.glow), rk = new PX.Sprite(t.tex);
    sh.anchor.set(0.5); gl.anchor.set(0.5, 0.75); gl.blendMode = PX.BLEND_MODES.ADD; rk.anchor.set(0.5, 0.95); sh.width = t.tex.width * 1.2; sh.height = t.tex.height * 0.35; gl.width = t.tex.width * 1.8; gl.height = t.tex.height * 1.6; gl.alpha = 0.45; var ob = new PX.Sprite(G.FXA ? G.FXA.orb : G.tx.orb); ob.anchor.set(0.5); if (G.FXA) ob.blendMode = PX.BLEND_MODES.ADD; ob.width = ob.height = t.tex.height * (G.FXA ? 1.4 : 0.7); ob.y = -t.tex.height * 1.25; sp.addChild(sh, gl, rk, ob); sp.gl = gl; sp.ob = ob;   /* a light orb floats over it: jump to catch it */   /* a shadow under it and a soft glow: "jump me" */
    G.props.addChild(sp); RUN.rocks = RUN.rocks || []; RUN.rocks.push({ z: laneIn != null ? 9 : 13 + Math.random() * 2, x: (laneIn != null ? laneIn : [-1, 0, 1][Math.floor(Math.random() * 3)]) * V.lane, sp: sp, th: t.tex.height });
    if (!RUN.toldRocks) { RUN.toldRocks = 1; tip(T.rocks); setTimeout(function () { var el = document.getElementById('tip'); if (el && el.textContent === T.rocks) tip(''); }, 1800); } }
  function rocksTick(dt, dz) { var R = RUN; if (!R.rocks) return;
    for (var i = R.rocks.length - 1; i >= 0; i--) { var k = R.rocks[i]; k.z -= dz; if (k.vx) { k.x += k.vx * dt; if (Math.abs(k.x) > V.lane * 1.2) k.vx = -k.vx; if (k.sp.body) k.sp.body.rotation += k.vx * dt * 3; } var s = V.f / Math.max(0.6, k.z), sc = 0.55 * s / k.th; k.sp.position.set(sx(k.x, k.z), sy(k.z)); k.sp.scale.set(sc); k.sp.gl.alpha = k.done ? 0 : 0.35 + 0.25 * Math.sin(R.t * 8); k.sp.ob.visible = !k.got; k.sp.ob.y = -k.th * (1.25 + 0.08 * Math.sin(R.t * 5)); k.sp.alpha = Math.min(1, (16 - k.z) / 2);
      if (!k.done && k.kind === 'chest' && k.z <= V.zR + 0.25 && Math.abs(k.x - R.x) < 0.6) { k.done = 1; R.rocks.forEach(function (o) { if (o.kind === 'chest' && Math.abs(o.z - k.z) < 1) o.done = 1; }); if (k.right !== false) { k.got = 1; R.pts += 5; hud(); AU.fanfare(); goldBurst(k.sp.x, k.sp.y - 40, 1.2, true); pop('🎁 ' + T.chestRight); if (AU.chest) AU.chest(); } else { puff(k.sp.x, k.sp.y, 8); pop('🎁 ' + T.chestWrong); } k.sp.visible = false; tip(''); }
      if (!k.done && k.kind !== 'chest' && k.z <= V.zR + 0.25 && Math.abs(k.x - R.x) < (k.kind === 'gap' || k.kind === 'pool' ? 0.6 : 0.55)) { k.done = 1;
        if (R.jy > 0.3 || R.ride > 0) { k.got = 1; R.pts += 2; if (!S.reduce && R.jy > 0.3) R.slowmo = 0.22; hud(); AU.orb(3); goldBurst(k.sp.x, k.sp.y - k.th * k.sp.scale.y * 1.2, 0.6, false); }
        else { R.stumbleT = 0.35; R.slowT = Math.max(R.slowT, 0.5); if (R.stormOn) R.storm = Math.min(0.97, R.storm + 0.1); AU.crumble(); puff(k.sp.x, k.sp.y, 6); } }
      if (k.z < 1) { k.sp.destroy(); R.rocks.splice(i, 1); } } }
  /* his TRAIL of light (the newest one his light has opened) streams behind him while he runs */
  function trailTick(dt, rx, ry, rw, rh) { var R = RUN; if (S.reduce || R.v < 0.5) return; var id = S.p.tr || 'gold'; G.trT = (G.trT || 0) + dt * (S.lite ? 7 : 14);
    while (G.trT >= 1) { G.trT--; var x = rx + (Math.random() - 0.5) * rw * 0.35, y = ry - rh * (0.1 + Math.random() * 0.25);
      if (id === 'stars') G.PB.add({ tex: TX.spark, add: 1, x: x, y: y, vx: (Math.random() - 0.5) * 60, vy: 120 + Math.random() * 80, s0: 0.35, s1: 0.05, life: 0.6, vr: 3 });
      else if (id === 'sky') G.PB.add({ tex: TX.glowBlue, add: 1, x: x, y: y, vx: (Math.random() - 0.5) * 40, vy: 110 + Math.random() * 60, s0: 0.12, s1: 0.02, life: 0.6 });
      else if (id === 'comet') G.PB.add({ tex: TX.streak, add: 1, x: x, y: y + 10, vx: 0, vy: 260, s0: 0.5, s1: 0.2, a: 0.7, life: 0.4 });
      else if (id === 'crown') { G.PB.add({ tex: TX.gold, add: 1, x: x, y: y, vx: (Math.random() - 0.5) * 60, vy: 140, s0: 0.9, s1: 0.1, life: 0.5 }); if (Math.random() < 0.3) G.P.add({ tex: TX.spark, add: 1, x: rx + (Math.random() - 0.5) * rw, y: ry - rh * (0.85 + Math.random() * 0.2), s0: 0.05, s1: 0.4, life: 0.5, w: 1 }); }
      else G.PB.add({ tex: TX.gold, add: 1, x: x, y: y, vx: (Math.random() - 0.5) * 50, vy: 120 + Math.random() * 60, s0: 0.7, s1: 0.1, a: 0.8, life: 0.45 }); } }
  function draw(dt, reduce) { var R = RUN, w = V.w, h = V.h, t = R.t, dz = R.dz || 0;
    /* parallax: far layers move a little as he changes lanes */
    var bp = (V.bend || 0) * w * 22; G.far.tilePosition.x = -V.camX * 18 - bp * 0.5; G.dunes.tilePosition.x = -V.camX * 28 - bp * 0.75; G.mid.tilePosition.x = -V.camX * 40 - bp;   /* the horizon swings with the bend */ G.near.tilePosition.x = -V.camX * 160 - (reduce ? 0 : R.z * 4);
    skyTick(dt, t, reduce);
    /* the path: the painted sand path in perspective, streaming toward him (drawn bands; the plain sand stand-in until the picture is here) */
    var gr = G.ground; gr.clear();
    if (G.path.base) { G.groundL.visible = true; G.path.draw(V, zAt, sx, R.z, 60); }
    else { G.groundL.visible = false; var zf = 60, zn = 1.2, hw = V.lane * 1.5 + 0.35;
      gr.beginFill(0xFFF1D6, 0.35); gr.drawPolygon([sx(-hw, zf), sy(zf), sx(hw, zf), sy(zf), sx(hw, zn), sy(zn), sx(-hw, zn), sy(zn)]); gr.endFill();
      var step = 3, off = R.z % step; for (var z = zn + step - off; z < 30; z += step) { [-0.5, 0.5].forEach(function (lx) { var r = Math.max(1.5, 0.09 * V.f / z); gr.beginFill(0xA77A4A, Math.min(1, 9 / z)); gr.drawCircle(sx(lx * V.lane, z), sy(z), r); gr.endFill(); }); } }
    propsTick(dz, t);
    /* the runner: a real 10-frame stride (order 2; before it arrives, his picture and its mirror), a bounce, a lean into lane changes, take-off, air and landing */
    var bt = boyTex(S.rn || 'ari'), run = R.v > 0.5 && R.cheerT <= 0 && R.stumbleT <= 0 && !R.jy, rs, bob = 0, flip = R.flip || 1, sqx = 1, sqy = 1, rot = 0, mk = 1, tex = bt.runA;
    if (R.stumbleT > 0) R.stumbleT -= dt; var land = R.land > 0 ? (R.land -= dt, 1 - R.land * 0.8) : 1;
    var lean = Math.max(-1, Math.min(1, (R.target * V.lane - R.x) / V.lane));
    if (bt.v2) { rs = Math.min(h * 0.3, w * 0.4) / bt.h; flip = 1;
      if (R.fallT > 0 && bt.fall) { tex = bt.fall[Math.min(bt.fall.length - 1, Math.floor((1.1 - R.fallT) / 1.1 * bt.fall.length))]; mk = bt.mk; } else if (R.fallT > 0) { tex = bt.land || bt.stumble; mk = bt.mk; rot = (R.fallT > 0.5 ? -0.55 : -0.55 * R.fallT / 0.5) * (R.target >= 0 ? 1 : -1); bob = R.fallT > 0.5 ? -h * 0.02 : 0; }   /* thrown down by the door, then up again (dash-fall-<runner> when it arrives) */
      else if (R.cheerT > 0) { tex = bt.cheer; mk = bt.mk; } else if (R.stumbleT > 0) { tex = bt.stumble; mk = bt.mk; rot = Math.sin(t * 30) * 0.05; }
      else if (R.jy > 0) { tex = R.jt < 0.16 ? bt.take : bt.jump; mk = bt.mk; } else if (R.land > 0) { tex = bt.land; mk = bt.mk; }
      else if (run && Math.abs(lean) > 0.3) { tex = lean < 0 ? bt.leanL : bt.leanR; mk = bt.mk; }
      else if (run) { var ph = R.stride = (R.stride || 0) + dt * (R.v > 5 ? 1.8 : 1.2) * Math.min(1, R.v / 5 + 0.3), fi = Math.floor(ph * 10) % 10; tex = bt.run[fi]; bob = Math.abs(Math.sin(ph * Math.PI * 2)) * h * 0.006;
        var step = fi < 5 ? 0 : 1; if (step !== R.half) { R.half = step; if (!reduce && G.L2) G.PB.add({ tex: TX[G.L2.dust], x: sx(R.x, V.zR) + (step ? 12 : -12), y: sy(V.zR) - 4, vx: (Math.random() - 0.5) * 50, vy: 40 + Math.random() * 40, s0: 0.5, s1: 1.8, a: 0.5, life: 0.5, w: 1 }); } }
      rot += lean * (reduce ? 0.04 : 0.08); }
    else if (bt.real) { rs = Math.min(h * 0.3, w * 0.4) / bt.h; tex = R.cheerT > 0 ? bt.cheer : R.stumbleT > 0 ? bt.stumble : R.jy > 0 ? bt.jump : bt.runA;
      if (run) { var ph1 = R.stride = (R.stride || 0) + dt * (R.v > 5 ? 11 : 7) * Math.min(1, R.v / 5 + 0.3), half = Math.floor(ph1 / Math.PI) & 1, m1 = Math.abs(Math.sin(ph1)); bob = m1 * h * 0.014; flip = R.flip = half ? -1 : 1; sqy = 0.975 + 0.05 * m1; sqx = 1.025 - 0.04 * m1; rot = Math.sin(ph1) * 0.02;
        if (half !== R.half) { R.half = half; if (!reduce && G.L2) G.PB.add({ tex: TX[G.L2.dust], x: sx(R.x, V.zR) + flip * 10, y: sy(V.zR) - 4, vx: (Math.random() - 0.5) * 50, vy: 40 + Math.random() * 40, s0: 0.5, s1: 1.8, a: 0.5, life: 0.5, w: 1 }); } }
      else flip = 1; rot += lean * (reduce ? 0.06 : 0.16); }
    else { rs = Math.min(h * 0.37, w * 0.48) / 350; flip = 1; tex = R.cheerT > 0 ? bt.cheer : R.stumbleT > 0 ? bt.stumble : R.jy > 0 ? bt.jump : run && Math.floor(t * (R.v > 5 ? 9 : 5)) % 2 ? bt.runB : bt.runA; }
    if (R.ride > 0 && bt.v2 && bt.land) { tex = R.cheerT > 0 ? bt.cheer : bt.land; mk = bt.mk; rot = 0; }   /* on the camel: sitting low, knees bent */
    G.runner.texture = tex; rs *= mk;
    var rx = sx(R.x, V.zR), ry = sy(V.zR) - R.jy * h * 0.13 - bob;
    var cam = G.camelS || (G.camelS = (function () { var c = new PX.Sprite(); c.anchor.set(0.5, 0.92); G.camelL.addChild(c); return c; })()); cam.visible = R.ride > 0;
    if (cam.visible) { R.rideIn = Math.min(1, (R.rideIn || 0) + dt * 3); var cph = Math.floor((R.t || 0) * 7) % 2, ck = Math.min(h * 0.36, w * 0.46) / 280 * (0.6 + 0.4 * R.rideIn); cam.texture = camelTex(cph); cam.scale.set(ck); cam.position.set(rx, sy(V.zR) - (cph ? h * 0.006 : 0)); ry -= 158 * ck; rs *= 0.72; }   /* he sits up on the hump, a little smaller than on foot */
    else R.rideIn = 0;
    G.runner.scale.set(rs * sqx * (2 - land) * flip, rs * sqy * land); G.runner.rotation = rot; G.runner.position.set(rx, ry);
    var sp2 = Math.floor((R.stride || 0) * (R.ride > 0 ? 3 : 2)); if (sp2 !== R.sp2) { R.sp2 = sp2; if (R.v > 1 && !R.jy) { if (R.ride > 0) AU.hoof(sp2); else AU.footstep(sp2); } }   /* footsteps in the sand; hooves on the camel */
    var RA = R.ride > 0 ? rideArt(S.rn || 'ari') : null; if (RA) {   /* the painted camel and the boy riding it (order 6) */
      var chh = Math.min(h * 0.44, w * 0.52) * (0.6 + 0.4 * R.rideIn), cf = Math.floor((R.t || 0) * 11) % 6, ckk = chh / D.ride.camel[2]; cam.texture = RA.camel[cf]; cam.anchor.set(0.5, 1); cam.scale.set(ckk); cam.position.set(rx, sy(V.zR) + 4 - (cf % 3 === 1 ? h * 0.008 : 0));
      var rd = D.ride[S.rn || 'ari'] || D.ride.ari, rk = chh * 0.62 / rd[2], seatY = cam.y - chh * 0.70; G.runner.texture = RA.rider[R.cheerT > 0 ? 1 : 0]; G.runner.scale.set(rk); G.runner.rotation = Math.sin((R.t || 0) * 11) * 0.015; G.runner.position.set(rx, seatY + (1 - 0.58) * rd[2] * rk); }
    var rw = G.runner.width, rh = G.runner.height; rocksTick(dt, dz); trailTick(dt, rx, ry, rw, rh); friendsTick(dt, rs / (mk || 1), run); compTick(dt, rx, ry, rh);
    G.shadow.position.set(rx, sy(V.zR) + 2); G.shadow.scale.set(rw * 1.05 * (1 - R.jy * 0.35) / 128, rw * 0.7 * (1 - R.jy * 0.35) / 128 * 1.4); G.shadow.alpha = 0.85 * (1 - R.jy * 0.6);
    /* his light: a glow that grows with the combo, a ring of light from 5 in a row, sparkles streaming off him, speed lines in the Gold Rush */
    var cb = R.combo || 0, gold = R.phase === T.gold || R.phase === T.boss;
    G.aura.visible = cb >= 2 || gold; if (G.aura.visible) { G.aura.position.set(rx, ry - rh * 0.45); G.aura.scale.set(rh * (1.25 + Math.min(cb, 10) * 0.07) / 256); G.aura.alpha = Math.min(0.75, 0.2 + cb * 0.07 + (gold ? 0.2 : 0)) * (reduce ? 1 : 0.85 + 0.15 * Math.sin(t * 7)); }
    G.ring.visible = cb >= 5 || (S.p.tr === 'crown' && !reduce); if (G.ring.visible) { var rk = rw * 1.7 / 256 * (G.ring.k || 1) * (reduce ? 1 : 1 + 0.06 * Math.sin(t * 5)); G.ring.position.set(rx, ry - rh * 0.3); G.ring.scale.set(rk, rk * 0.3); G.ring.alpha = 0.8; }
    if (!reduce) { G.emit = (G.emit || 0) + dt * (cb >= 3 ? Math.min(cb, 12) * 4 : 0) + dt * (gold ? 10 : 0);
      while (G.emit >= 1) { G.emit--; G.P.add({ tex: TX.spark, add: 1, x: rx + (Math.random() - 0.5) * rw * 0.6, y: ry - rh * (0.25 + Math.random() * 0.55), vx: (Math.random() - 0.5) * 120, vy: 150 + Math.random() * 170, s0: 0.3 + Math.random() * 0.35, s1: 0.04, life: 0.7 }); }
      G.lines = (G.lines || 0) + dt * (gold || cb >= 6 ? 18 : 0);
      while (G.lines >= 1) { G.lines--; var a = -0.15 * Math.PI + Math.random() * 1.3 * Math.PI, r0 = w * 0.1; G.P.add({ tex: TX.streak, add: 1, x: w / 2 + Math.cos(a) * r0, y: V.hz + Math.sin(a) * r0 * 0.5, vx: Math.cos(a) * 1100, vy: Math.sin(a) * 700, rot: Math.atan2(Math.sin(a) * 700, Math.cos(a) * 1100) - Math.PI / 2, s0: 0.4, s1: 1.6, a: 0.45, life: 0.45 }); } }
    R.kick = Math.max(0, (R.kick || 0) - dt * 2);
    var et = (cb >= 3 ? Math.min(0.55, 0.12 + cb * 0.04) : 0) + (gold ? 0.22 : 0); G.edge.alpha += (et * (1 + R.kick * 0.7) - G.edge.alpha) * Math.min(1, dt * 5);
    G.goldG.alpha += ((gold ? 0.6 : 0) - G.goldG.alpha) * Math.min(1, dt * 2.5);
    var stA = R.stormOn ? Math.max(0, Math.min(1, (R.storm - 0.15) / 0.85)) : 0; G.storm.width = w; G.storm.height = h * (0.45 + 0.5 * stA); G.storm.y = h - G.storm.height; G.storm.alpha += (stA * 0.92 - G.storm.alpha) * Math.min(1, dt * 3); if (AU.wind) AU.wind(R.paused || R.ended ? 0 : Math.max(0.12, stA));
    if (!reduce && stA > 0.35 && dt && Math.random() < dt * 22 * stA) { var sxd = Math.random() < 0.5 ? -0.05 * w : 1.05 * w; G.P.add({ tex: TX.dust || TX.spark, x: sxd, y: h * (0.55 + Math.random() * 0.45), vx: (sxd < 0 ? 1 : -1) * (500 + Math.random() * 500), vy: -60 - Math.random() * 80, s0: 0.8, s1: 2.6, a: 0.35 * stA, life: 1.1 }); }
    /* gates and their choices (kept readable: never smaller than a set size, spread apart when far) */
    R.gates.forEach(function (g) { placeGate(g, dt); });
    R.orbs.forEach(function (o) { var s = V.f / o.z, k = Math.max(18, 0.6 * s) / 96, c = o.sp; c.visible = !o.got && o.z > 1; c.position.set(sx(o.x, o.z), sy(o.z) - 1.15 * s - (reduce ? 0 : Math.sin(t * 4 + o.x) * 0.08 * s)); c.scale.set(k);
      c.o.scale.x = (G.FXA ? 0.4 : 1) * (reduce ? 1 : 0.72 + 0.28 * Math.cos(t * 5)); c.hl.alpha = 0.6 + 0.3 * Math.sin(t * 6); c.alpha = Math.max(0, Math.min(1, (27 - o.z) / 4)); });
    G.P.update(dt); G.PB.update(dt); celeTick(dt);
    /* the camera rushes forward through an open gate and settles back (never with Reduce motion) */
    R.rush = Math.max(0, (R.rush || 0) - dt * 2.4); var zk = reduce ? 0 : Math.sin(Math.min(1, R.rush) * Math.PI) * 0.05, px = w / 2, py = h * 0.62;
    var shx = 0, shy = 0; if (R.shake > 0 && !reduce) { R.shake -= dt; shx = (Math.random() - 0.5) * 6; shy = (Math.random() - 0.5) * 4; }
    G.root.pivot.set(px, py); G.root.position.set(px + shx, py + shy); G.root.scale.set(1 + zk); }
  function hex(c) { return parseInt(String(c).replace('#', ''), 16); }
  function placeGate(g, dt) { var gi = RUN ? RUN.gates.indexOf(g) : 0, behind = gi > 0 && RUN.gates.slice(0, gi).some(function (o) { return !o.crossed; });   /* a gate behind another shows its doors only once he is through the first (they never show through each other) */ var n2 = g.rows[0].tabs.length === 2, minW = V.w < 560 ? V.w * (n2 ? 0.36 : 0.28) : Math.max(84, Math.min(170, V.w * (n2 ? 0.26 : 0.2))), w = V.w, capW = (V.w - 28) / (n2 ? 2 : 3) / 1.04;   /* every plaque stays on the screen, side by side */   /* a phone: the plaques fill the width, so words and nekudos stay big enough to read (audit 2026-12-01) */
    var zF = g.rows[0].z, s = V.f / Math.max(0.6, zF), alpha = Math.max(0, Math.min(1, (30 - zF) / 5));
    g.rows.forEach(function (row, k) { var z = Math.max(0.6, row.z), sc = V.f / z, tw = Math.min(capW, Math.max(0.95 * sc, k === g.row || z < 18 ? minW : minW * 0.6)), sp = Math.min(Math.max(V.lane * sc, tw * 1.08), V.w / 2 - tw / 2 - 8), cx = sx(0, z), y = sy(z) - tw * 0.6;   /* the door stands on the ground */
      row.tabs.forEach(function (t) { var a = row.z > V.zR + 0.01 ? Math.max(0, Math.min(1, (34 - row.z - k * 2) / 6)) : Math.max(0, (row.z - 0.9) / 1.5) * 0.9; t.alpha = row.done || k > g.row || behind ? 0 : a * (g.va == null ? 1 : g.va); t.visible = t.alpha > 0.01; var pop = 1;   /* carved into the gate: the plaques do not pop in (HoS 2026-12-01: "why are things dropping?") */ t.lf = t.lf == null ? t.lane : t.lf + (t.lane - t.lf) * Math.min(1, (dt || 0.016) * 7); t.rotation = g.wobS && !g.shufDone && !S.reduce ? Math.sin(RUN.t * 42) * 0.07 : 0; t.position.set(cx + t.lf * sp, y - (S.reduce ? 0 : Math.sin(RUN.t * 2.2 + t.lane * 1.7) * tw * 0.018)); if (t.opening) t.op = Math.min(1, (t.op || 0) + (dt || 0.016) * 5); else if (t.op > 0) t.op = Math.max(0, t.op - (dt || 0.016) * 4); if (t.shut && !t.shutK) { t.shutK = 1; if (t.children[1]) t.children[1].tint = 0x8C7A66; if (t.label) t.label.alpha = 0.4; } var opk = t.op || 0; t.scale.set(tw / 256 * (1 - 0.86 * opk), tw / 256); t.skew.y = opk * 0.32 * (t.lane >= 0 ? 1 : -1); if (t.thud > 0) { t.thud -= dt || 0.016; t.x += Math.sin(RUN.t * 70) * tw * 0.035 * t.thud / 0.45; }   /* the right door swings open; a wrong door shudders and holds */
        var hx = t.x; t.x += (t.lane >= 0 ? 1 : -1) * tw * 0.52 * 0.86 * opk; if (t.rm) { t.rm.visible = t.visible && opk > 0.02; t.rm.position.set(hx, t.y); t.rm.width = tw * 0.98; t.rm.height = tw * 1.1; t.rm.alpha = t.alpha * Math.min(1, opk * 3); }   /* hinged at its outer edge; what is behind it shows in the doorway */
        t.gl.visible = g.glow && t.c.right && !row.done; if (t.gl.visible) { t.gl.scale.set(1.25 + 0.08 * Math.sin(RUN.t * 6)); } }); });
    var zg = Math.max(0.6, g.rows[Math.min(g.row, g.rows.length - 1)].z),   /* the gate stands over the beat he is building now */ sg = V.f / zg, tw0 = Math.min(capW, Math.max(0.95 * sg, minW)), spg = Math.min(Math.max(V.lane * sg, tw0 * 1.08), V.w / 2 - tw0 / 2 - 8), half = Math.max(1.5 * V.lane * sg + 0.45 * sg, 1.5 * spg + tw0 * 0.3), gx = sx(0, zg), gb = sy(zg);
    var tabTop = gb - tw0 * 1.22, lh = Math.max(0.5 * sg, Math.min(70, tw0 * 0.42)), gh = Math.max(2.2 * sg, gb - tabTop + lh * 0.25), pw = Math.max(0.3 * sg, Math.min(26, tw0 * 0.14));
    if (g.ns) { /* the painted gate: sized so the panel on its beam holds a big symbol; the beam sits just above the choices, the pillars outside them */
      var s = Math.max(0.08, Math.min(tw0 * 0.6, Math.max(60, tw0 * 0.42)) / 140), top = tabTop - 335 * s, GH = gb - top, GW = 2 * spg + tw0 * 1.1 + 2 * 250 * s;
      g.ns.scale.set(s); g.ns.width = GW / s; g.ns.height = Math.max(440, GH / s); g.ns.position.set(gx - GW / 2, top);
      g.pt.scale.set(Math.max(0.3, (140 * s * (g.G.prompt && g.G.prompt.he ? 1.05 : 0.66)) / 96)); g.pt.position.set(gx, top + 212 * s); var pw2 = GW * 0.62; if (g.pt.width > pw2) g.pt.scale.set(g.pt.scale.x * pw2 / g.pt.width); }   /* a symbol to READ fills the panel; a word to hear is smaller */
    else { g.pl.position.set(gx - half - pw / 2, gb - gh); g.pl.width = pw; g.pl.height = gh; g.pr.position.set(gx + half - pw / 2, gb - gh); g.pr.width = pw; g.pr.height = gh;
    g.li.position.set(gx - half - pw * 0.7, gb - gh - lh * 0.75); g.li.width = 2 * half + pw * 1.4; g.li.height = lh;
    var ps = lh * 0.62 / 96; g.pt.scale.set(Math.max(ps, 0.3)); g.pt.position.set(gx, gb - gh - lh * 0.75 + lh * 0.5); } if (g.crossed) g.ca = Math.max(0, (g.ca == null ? 1 : g.ca) - (dt || 0) * 6); g.frame.alpha = g.crossed ? Math.min(g.ca, Math.max(0, (zg - 0.9) / 1.2)) : Math.max(0, Math.min(1, (34 - zg) / 6)); if (behind) { g.frame.alpha = 0; g.va = 0; } else if (!g.crossed) { g.va = Math.min(1, (g.va == null ? 1 : g.va) + (dt || 0.016) * 3); g.frame.alpha *= g.va; } if (g.pt) g.pt.visible = !behind && !g.crossed; 
    /* it rises out of the sand with a rumble and dust; the panel glows while its sound plays */
    if (g.gg) { var K2 = g.ggk, GWg = (2 * spg + tw0 * 1.1) / K2.span, GHg = GWg / 2, gtop = gb - (K2.base + 0.075) * GHg; g.gg.width = GWg; g.gg.height = GHg; g.gg.position.set(gx - GWg / 2, gtop); if (g.ns) g.ns.visible = false; [g.pl, g.pr, g.li].forEach(function (o) { if (o) o.visible = false; });
      g.pt.scale.set(1); var pk2 = Math.min(GWg * K2.pw / Math.max(1, g.pt.width), GHg * 0.11 / Math.max(1, g.pt.height)); g.pt.scale.set(Math.max(0.2, pk2)); g.pt.position.set(gx, gtop + K2.plate * GHg); }
    var gTop0 = g.ns ? top : gb - gh - lh * 0.75; if (g.wall) { g.wall.visible = g.cren.visible = !g.crossed; } if (g.wall && !g.crossed) { var wTop = gTop0 + (gb - gTop0) * 0.2, bk = Math.max(0.16, sg / 220); g.wall.position.set(-40, wTop); g.wall.width = V.w + 80; g.wall.height = Math.max(4, gb - wTop + 2); g.wall.tileScale.set(bk); g.wall.tilePosition.set(gx, 0); var ch = 64 * bk * 0.9; g.cren.position.set(-40, wTop - ch * 0.85); g.cren.width = V.w + 80; g.cren.height = ch; g.cren.tileScale.set(bk * 0.9); g.cren.tilePosition.set(gx, 0);
      var WA = wallArt(); if (WA) { if (g.wall.texture !== WA) g.wall.texture = WA; g.cren.visible = false; var wt2 = wTop - ch * 1.4, wh2 = gb + 2 - wt2; g.wall.position.set(-40, wt2); g.wall.height = wh2; g.wall.tileScale.set(wh2 / WA.height); g.wall.tilePosition.set(gx, 0); } }
    var gTop = g.ns ? top : gb - gh - lh * 0.75, rise = 1,   /* the old stone gates stand on the path; he sees them far off in the haze and runs to them (they no longer rise or drop) */ e = S.reduce ? (rise > 0 ? 1 : 0) : easeBack(rise);
    if (rise > 0 && !g.rose) { g.rose = 1; if (false) { AU.rumble(); for (var q = 0; q < 10; q++) G.P.add({ tex: TX[(G.L2 && G.L2.dust) || 'dust'], x: gx + (Math.random() - 0.5) * (g.ns ? GW : 2 * half), y: gb, vx: (Math.random() - 0.5) * 50, vy: -20 - Math.random() * 30, s0: 0.6, s1: 2.6, a: 0.6, life: 1.1, w: 1 }); } }
    g.frame.y = (1 - e) * (gb - gTop) * 1.05;
    if (g.frame.mask) { if (e >= 1 && rise >= 1) { g.frame.mask = null; g.mask.visible = false; } else { g.mask.clear(); g.mask.beginFill(0xFFFFFF); g.mask.drawRect(-20, -4000, V.w + 40, gb + 4002); g.mask.endFill(); } }
    if (!g.crossed && rise > 0.6 && dt && rise < 1) { if (Math.random() < dt * 30 && !S.reduce) G.P.add({ tex: TX[(G.L2 && G.L2.dust) || 'dust'], x: gx + (Math.random() - 0.5) * (g.ns ? GW : 2 * half), y: gb, vy: -30, s0: 0.5, s1: 2, a: 0.5, life: 0.8 }); }
    if (g.bossR) { g.bossR.position.set(gx, (g.ns ? top : gb - gh) + (gb - (g.ns ? top : gb - gh)) * 0.4); g.bossR.scale.set((g.ns ? GW : 2 * half) * 1.5 / 512); if (!S.reduce) g.bossR.rotation += (dt || 0) * 0.6; g.bossR.alpha = 0.7; }
    g.glowT -= dt || 0; var pk = g.pt.scale.x * 96 * 2.4 / 256; g.pg.position.set(g.pt.x, g.pt.y); g.pg.scale.set(pk * 1.6, pk);
    g.pg.alpha = g.glowT > 0 ? 0.35 + 0.3 * (S.reduce ? 1 : Math.sin(RUN.t * 7) * 0.5 + 0.5) : 0.12; }
  /* ---- the flow of gates ---- */
  function nextGate() { var R = RUN, src = R.o.place || R.o.run, x = R.pend || src.next(Date.now()); R.pend = null;
    if (!x) { return finishRun(); }
    if (x.reteach) { var id = x.reteach; R.paused = true; tip(''); say(T.reteach); meetItems([id], function () { screen('<div id="hud"></div><div id="tip" hidden></div>' + toolsHtml(true), 'run'); hud(); R.paused = false; R.gateT = 0.6; startTicker(); }, 'Again'); return; }
    var G1 = x.gate; R.cur = G1; var ph = G1.phase === 'warm' ? T.warm : G1.phase === 'gold' ? T.gold : G1.phase === 'boss' ? T.boss : G1.phase === 'daily' ? T.daily : G1.phase === 'fix' ? T.fix : R.place ? '' : 'Run';
    G1.quick = !R.focus && !R.place && !R.fix && (G1.phase === 'run' || G1.phase === 'daily') && !G1.glow && G1.step >= 2 && R.n >= 2 && Math.random() < 0.22;
    if (R.stormOn && R.n === 1 && !S.p.st1) { S.p.st1 = 1; tip(T.storm1); say(T.storm1, { drop: 1 }); }
    if (ph !== R.phase) { R.phase = ph; hud(); if (ph === T.gold || ph === T.boss) { howtoGone(); var wB = D.worlds.filter(function (w) { return w.id === R.wid; })[0]; celebrate(ph === T.boss ? (rescueOf(R.wid).who ? 'Free ' + rescueOf(R.wid).name + '!' : wB && wB.bossName ? wB.bossName : ph) : ph); AU.goldRush(); R.pend = x; R.gateT = 1.5; return; } }   /* the banner plays BEFORE the gate comes: nothing ever covers a gate */
    if (R.stormOn && !R.escDone && !R.esc && ph === 'Run' && R.total >= 8 && R.n >= Math.floor(R.total * 0.45) && !R.daily) {   /* THE STORM ESCAPE (a big moment in every run): it surges; three doors back to back at full speed */
      R.esc = { done: 0, ok: 0 }; R.storm = Math.max(R.storm || 0, 0.62); R.shake = 0.4; howtoGone(); celebrate('🌪️ ' + T.escape); say(T.escape, { drop: 1 }); if (AU.rumble) AU.rumble(); if (AU.goldRush) AU.goldRush(); R.pend = x; R.gateT = 1.2; hud(); return; }
    if (!R.focus && !R.fix && !R.place && R.n >= 1 && R.target === R.lastTarget) rock(null, R.target);   /* he has not moved since the last gate: a rock lands in his lane, so standing still never pays (the right door itself is a fair 1 in 3) */
    R.lastTarget = R.target; howtoGone(); var g = spawn(G1); g.t0 = Date.now(); R.gates.push(g); gateSpeak(G1, g); if (G1.quick) { AU.whoosh(); pop('⚡ ' + T.quick); hud(); } if (G1.kind === 'build') builtShow('');
    R.go = false; }
  function cross(g) { var R = RUN, row = g.rows[g.row], lane = R.target, pick = row.tabs.filter(function (t) { return t.lane === lane; })[0], ok = !!(pick && pick.c.right), helped = !!g.helped && ok;
    if (!pick && g.G.kind !== 'build' && row.tabs.length === 2) {   /* a 2-choice gate and he stayed in the middle: not a miss, the gate just comes again (fresh review 2026-11-30) */
      row.done = true; g.crossed = true; R.waiting = false; waitUi(false); tip(T.pickOne || 'Pick a door!'); say(T.pickOne || 'Pick a door!', { drop: 1 });
      var q = R.o.place ? null : R.o.run && R.o.run.q; if (q) q.splice(Math.min(1, q.length), 0, { item: g.G.item, step: g.G.step, phase: g.G.phase === 'boss' ? 'boss' : 'run', kind: g.G.kind });
      R.gateT = 1.6; return; }
    if (g.miss1 && g.G.kind !== 'build') {   /* back at the wall after a wrong door: only the right door lets him through (HoS 2026-12-01: "until you go through the right door, you can't continue running") */
      if (!ok || !pick) { bang(g, pick); return; }
      row.done = true; g.crossed = true; if (g.pt) g.pt.visible = false; if (g.pg) g.pg.visible = false; R.waiting = false; waitUi(false); tip(''); R.fallT = 0;
      AU.chime(); openGate(pick); hear(D.items[g.G.item].clip, { drop: 1 }); pop('✔️ ' + T.gotThrough); hud(); save(); R.lastMiss = true; R.gateT = 1.2; return; }
    row.done = true; var rt = row.tabs.filter(function (t) { return t.c.right; })[0];
    if (g.G.kind === 'build') { g.okAll = (g.okAll !== false) && ok; builtShow((document.getElementById('built') ? document.getElementById('built').textContent : '') + (D.items[g.G.item].kind === 'order' && g.row ? ' ' : '') + rt.c.he.replace('◌', ''));   /* siddur pieces keep their spaces */
      if (ok) { AU.chime(); openGate(pick); } else { thud(pick); }
      if (g.row < g.rows.length - 1) { g.row++; return; } ok = g.okAll; }
    g.crossed = true; if (g.pt) g.pt.visible = false; if (g.pg) g.pg.visible = false; R.waiting = false; waitUi(false); tip('');   /* the gate's word goes with it (it used to hang in the sky) */
    var res = (R.o.place || R.o.run).answer(g.G, ok, Date.now(), helped && !R.place ? true : false, pick && pick.c && pick.c.id);
    if (g.G.kind === 'build' && ok) hear(D.items[g.G.item].clip);
    if (res && res.ev && !R.place) ev(g.G, res.ev, { g: g.G.kind === 'build' ? (ok ? g.G.item : '-') : String(pick && pick.c && pick.c.id || '-'), ms: Date.now() - (g.t0 || Date.now()), h: !!g.G.glow });
    else if (R.place && !helped) ev(g.G, { id: g.G.item, ok: ok, first: ok });
    R.n++; R.okN = (R.okN || 0) + (ok ? 1 : 0);
    if (R.esc) { R.esc.done++; if (ok) R.esc.ok++; if (R.esc.done >= 3) { var es = R.esc; R.esc = null; R.escDone = 1; R.escJust = 1; setTimeout(function () { R.escJust = 0; }, 4000); setTimeout(function () { if (RUN !== R || R.ended) return; if (es.ok >= 2) { R.storm = 0.05; R.pts += 3; celebrate('🌪️ ' + T.escaped); if (AU.fanfare) AU.fanfare(); goldBurst(V.w / 2, V.h * 0.45, 1.4, true); } else pop('💨 ' + T.escapeTry); hud(); }, 500); } }
    if (R.ride > 0) { if (ok) { R.pts++; } else { R.ride = 0; pop('🐪 ' + T.rideMiss); } }   /* he rides until a miss; light doubled */

    else if (ok && !R.focus && !R.fix && !R.place && R.combo + 1 >= 4 && (R.combo + 1) % 4 === 0) { R.ride = 99; pop('🐪 ' + T.ride); AU.fanfare(); if (AU.goldRush) setTimeout(function () { if (RUN === R) AU.goldRush(); }, 300); } if (R.stormOn) R.storm = ok ? Math.max(0, R.storm - 0.24 - Math.min(0.1, R.combo * 0.01)) : Math.min(0.97, R.storm + 0.3);
    if (ok && !helped && !R.place) { var qr = g.rz != null && g.rz > V.zR + 8 && !R.focus, qg = !!g.G.quick; if (qr) { R.pts++; R.rush = 1.8; R.kick = 1.4; if (R.stormOn) R.storm = Math.max(0, R.storm - 0.08); } if (qg) R.pts++; if (qr || qg) pop(qg ? '⚡ Quick Gate! +2' : '⚡ Quick read! +1'); }
    if (ok && pick && !R.place) { var itF = D.items[g.G.item]; flyRead(itF.kind === 'order' ? '' : itF.he, pick.x, pick.y); if (g.G.kind !== 'hear' && g.G.kind !== 'build') hear(itF.clip, { drop: 1 }); }   /* see it, hear it again, collect it */
    if (ok && !R.focus && !R.fix && !R.place && R.combo + 1 >= 3 && !R.esc && !R.escJust && Math.random() < 0.35) R.chestDue = 1;   /* reading right in a row: a chest read comes when the way is clear */
    if (ok && R.water != null && R.water < 3 && R.combo + 1 >= 4 && (R.combo + 1) % 4 === 0) { R.water++; pop('💧 ' + T.refill); }   /* 4 right in a row fills a skin again */
    if (ok && g.G.phase === 'boss') R.seals = (R.seals || 0) + 1; if (ok) { R.pts++; R.combo++; R.best = Math.max(R.best || 0, R.combo); R.kick = 1; if (!S.reduce) { R.rush = 1; if (R.combo % 5 === 0 && !R.focus) { R.slowmo = 0.45; AU.whoosh(); } } AU.hit(R.combo); if (pick) openGate(pick); if (R.combo % 3 === 0) { AU.rise(R.combo); R.shake = 0.18; } }
    else { R.combo = 0; if (g.G.kind !== 'build') thud(pick); R.slowT = 2; R.stumbleT = 0.5; if (R.missed.indexOf(g.G.item) < 0 && R.missed.length < 4) R.missed.push(g.G.item); if (res && res.card && !R.place) howTo(res.card, g.G); else if (R.place) say(T.again, { drop: 1 }); }
    if (!R.place && ok && R.learned.indexOf(g.G.item) < 0 && g.G.isNew) R.learned.push(g.G.item);
    if (!R.place && ok && g.G.isNew) popHe(T.freedSound, D.items[g.G.item].kind === 'order' ? '' : D.items[g.G.item].he);   /* a sound set free from its gate goes into Zeidy's scroll */
    if (g.G.kind === 'look' && !ok) { var pk = pick && pick.c.id; if (pk && LE.looksOf(g.G.item).indexOf(pk) >= 0 && !(R.pairs || []).some(function (q) { return q[0] === g.G.item && q[1] === pk; })) R.pairs = (R.pairs || []).concat([[g.G.item, pk]]); }
    if (!R.focus && !R.place && !S.reduce && R.phase !== T.gold && Math.random() < 0.6) rock();
    hud(); save(); R.lastMiss = !ok; R.gateT = ok ? 0.2 : 2.5; if (R.esc) R.gateT = Math.min(R.gateT, 0.5);   /* on a streak, gates sometimes come back to back */
    if (R.focus && R.n % 5 === 0 && R.n > 0) { R.paused = true; setTimeout(function () { if (RUN === R) brk(); }, 900); }
    setTimeout(function () { var b = document.getElementById('built'); if (b) b.remove(); }, 1500);
    if (!ok && g.G.kind !== 'build' && pick && !R.ended) { g.miss1 = 1; row.done = false; g.crossed = false; if (g.pt) g.pt.visible = true; if (g.pg) g.pg.visible = true; bang(g, pick, true); } }
  /* A WRONG DOOR HOLDS HIM (HoS 2026-12-01: "you bang, you fall over ... the screen should stop until you go through the right door"): the door opens onto a dark dusty room,
     sand in his face, he falls over and is thrown back from the wall; that door swings shut and stays dim; the way on is only through the right door */
  function bang(g, pick, first) { var R = RUN; if (!R) return; if (pick) { if (!first) thud(pick); pick.shut = 1; setTimeout(function () { if (pick && !pick.destroyed) pick.opening = 0; }, 700); }
    R.fallT = 1.1; R.stumbleT = 1.1; R.v = 0; R.shake = 0.35; g.back = 3.6; R.slowT = 0; if (!first) { pop('😖 ' + T.blocked); if (R.stormOn) R.storm = Math.min(0.97, R.storm + 0.08); } tip(T.findRight); }
  /* one answer for the game core (src/GameDash.js re-checks it on the server): the level he is running, the item, what he picked (a door's id; a rule's
     bin 'b:<n>'; a built word: the item when every piece was right), how long from the gate's start, and h = a guided first gate (the answer was shown: practice, not proof) */
  function ev(G1, e, a) { if (!RUN || !a) return; post({ t: 'ev', lv: RUN.lid, d: e.id, g: a.g, ms: Math.max(0, Math.round(a.ms)), h: !!a.h, ok: !!e.ok }); }
  function builtShow(t) { var b = document.getElementById('built'); if (!b) { b = document.createElement('div'); b.id = 'built'; b.className = 'he'; b.dir = 'rtl'; UI.appendChild(b); } b.textContent = t; }
  function waitUi(on) { var g = document.getElementById('go'); if (on && !g) { var d = document.createElement('div'); d.id = 'go'; d.innerHTML = K.main('Go', 'data-md="go"'); UI.appendChild(d); tip(T.focusGo); if (RUN && RUN.gates[0]) { var G1 = RUN.gates[0].G; if (G1.prompt && G1.prompt.clip) hear(G1.prompt.clip); } }
    if (!on && g) g.remove(); }
  function goNow() { if (!RUN || !RUN.waiting) return; RUN.go = true; RUN.waiting = false; waitUi(false); }
  function brk() { var d = document.createElement('div'); d.id = 'brk'; d.className = 'md-scr'; d.style.background = 'rgba(40,20,0,.3)'; d.innerHTML = '<div class="md-card"><p class="md-line">' + E(T.focusBreak) + '</p><div class="md-row">' + K.main('Keep going', 'data-md="keep"') + '</div></div>'; UI.appendChild(d); say(T.focusBreak, { drop: 1 }); }
  /* the "How to do it" card (PART 2.5): about 4 seconds, the music keeps going; the difference glows; never covers the gate */
  function howTo(c, G1) { var old = document.getElementById('howto'); if (old) old.remove(); var d = document.createElement('div'); d.id = 'howto'; d.setAttribute('role', 'status');
    var cp = pics('dash-card'); if (cp) { d.style.backgroundImage = 'url(' + cp[0].src + ')'; d.style.backgroundSize = '100% 100%'; }
    var bare = String(c.he || '').replace(/[\u0591-\u05C7]/g, ''), wide = bare.length > 3, para = bare.replace(/[^\u05D0-\u05EA]/g, '').length > 9;   /* a long phrase or a siddur order: real text that wraps, not a picture */
    var ord = String(c.he || '').indexOf(' · ') > 0 ? c.he.split(' · ') : null;   /* siddur order: the pieces as a numbered list, first on top */
    d.innerHTML = (ord ? '<ol class="md-hhe md-ord" dir="rtl">' + ord.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ol>' : para ? '<b class="md-hhe" dir="rtl">' + E(c.he) + '</b>' : '<canvas ' + (wide ? 'class="wide" width="384"' : 'width="192"') + ' height="192"></canvas>') + '<div><small>' + E(T.again) + '</small><p>' + E(c.line) + '</p></div>'; UI.appendChild(d);
    if (!para) spotDraw(d.querySelector('canvas'), c); hear(c.clip, { drop: 1 });   /* the line is shown, never spoken: lesson lines spell Hebrew sounds ("Kometz says aw") and no computer voice says a Hebrew sound (audit 2026-12-01) */
    setTimeout(function () { d.style.opacity = '0'; setTimeout(function () { d.remove(); }, 300); }, 5200); }
  /* the card is about one answer: it is gone before the next gate or a celebration comes */
  function howtoGone() { var d = document.getElementById('howto'); if (d) d.remove(); }
  function spotDraw(c, card) { var x = c.getContext('2d'), W = c.width, H = c.height, fs = Math.round(H * 0.62); x.textAlign = 'center'; x.direction = 'rtl';
    x.font = '700 ' + fs + 'px MDHeb, serif'; var w0 = x.measureText(card.he).width; if (w0 > W * 0.92) { fs = Math.max(12, Math.floor(fs * W * 0.92 / w0)); x.font = '700 ' + fs + 'px MDHeb, serif'; }   /* a long phrase shrinks to fit: never cut into pieces (fresh review 2026-11-30) */
    var m = x.measureText(card.he), l = W / 2 - m.actualBoundingBoxLeft, r = W / 2 + m.actualBoundingBoxRight, base = H * 0.7, top = base - m.actualBoundingBoxAscent, bot = base + m.actualBoundingBoxDescent;
    if (card.spot) { var px = r - card.spot[0] * (r - l), py = top + card.spot[1] * (bot - top), g = x.createRadialGradient(px, py, 2, px, py, W * 0.2); g.addColorStop(0, 'rgba(255,200,50,.95)'); g.addColorStop(1, 'rgba(255,200,50,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    x.fillStyle = '#3B1F0A'; x.fillText(card.he, W / 2, base); }

  /* ---- end of a run (PART 1.7) ---- */
  function finishRun() { var R = RUN; if (R.ended) return; R.ended = true; R.cheerT = 1.4; tip(''); AU.fanfare(); }
  function endRun() { var R = RUN; if (!R) return; var now = Date.now();
    if (R.place) { R.o.place.finish(); save(); stopRun(); var lid = LE.current(S.p); setLook(D.worlds.filter(function (w) { return w.id === worldOf(lid); })[0].look);
      screen('<div class="md-scr" style="background:url(' + titleBg() + ') center/cover"><div class="md-card"><p class="md-line">' + E(T.placed) + '</p><div class="md-row">' + levelPills(lid) + '</div><div class="md-row">' + (playable(lid) ? K.main(WORDS.start || 'Start', 'data-md="placed"') : '') + K.quiet('Pick a level', 'data-md="map"') + '</div></div>' + toolsHtml() + '</div>', 'placed');
      say(T.placed, { drop: 1 }); return; }
    if (R.ride > 0 && !R.dry) S.camelNext = 1;   /* his camel waits for him at the camp */
    var wb = !R.dry && R.water ? R.water * 3 : 0; if (wb) R.pts += wb;   /* water left at the camp: +3 light each */
    var fin = R.o.run.finish(now);
    /* the fun layer: his light adds up, his best streak on this level, and a new trail when his light reaches it */
    var lt0 = S.p.lt || 0; S.p.lt = Math.min(99999, lt0 + (R.pts || 0)); S.p.bs = S.p.bs || {}; var best = R.best || 0, rec = !fin.daily && !fin.fix && best >= 3 && best > (S.p.bs[R.lid] | 0); if (rec) S.p.bs[R.lid] = best;
    var wc0 = S.p.wc || '';
    var lvB = D.level(R.lid), wdone = !!(lvB && lvB.boss && (R.focus ? fin.stars >= 2 : (R.seals || 0) >= 1));   /* Calm run has no Great Gate: 2 stars on the last level finish the world */ if (wdone && (S.p.wc || '').indexOf(lvB.world) < 0) S.p.wc = (S.p.wc || '') + lvB.world;
    var nextW = wdone ? D.worlds[D.worlds.map(function (w) { return w.id; }).indexOf(lvB.world) + 1] || (D.coming || [])[0] : null;
    var newT = D.trails.filter(function (t) { return t.at > lt0 && t.at <= S.p.lt; }).pop(), nextT = D.trails.filter(function (t) { return t.at > S.p.lt; })[0]; if (newT) S.p.tr = newT.id; save(); var lid2 = R.lid, missed = R.missed.slice(0, 4), learned = R.learned.slice(0, 6), pairs = (R.pairs || []).slice(0, 2); stopRun();
    var seenHe = {}; learned = learned.filter(function (i) { var h = D.items[i].he; if (seenHe[h]) return false; seenHe[h] = 1; return true; }); var sentence = 'Today you freed: ';
    var chips = learned.map(function (i) { var it = D.items[i]; return K.quiet(it.kind === 'order' ? it.tiles[0] + ' …' : it.he, 'data-md="hearit" data-clip="' + (clipOf(it) || '') + '" aria-label="Hear ' + E(it.name) + '"', 'he'); }).join('') +
      '</div><div class="md-learned">' + pairs.map(function (p) { return '<span class="md-line" style="flex-basis:100%">the difference between ' + heSpan(D.items[p[0]].he) + ' and ' + heSpan(D.items[p[1]].he) + '</span>'; }).join('');
    var reviewed = !learned.length ? '<p class="md-line">You made your sounds stronger today.</p>' : '';
    var tb = missed.length ? '<p class="md-line">' + E(T.teach) + '</p>' + teachHtml(missed) : '';
    post({ t: 'done', lv: lid2, stars: fin.stars, w: worldOf(lid2) });
    var lastW = D.worlds[D.worlds.length - 1], finale = wdone && lvB.world === lastW.id && wc0.indexOf(lastW.id) < 0;   /* the first time he reaches the camp: the finale, then his end card */
    if (finale) return finaleScreen(showEnd); showEnd();
    function showEnd() {
    var eb = pics('dash-end') ? bgDiv('dash-end').replace('class="md-bg"', 'class="md-bg md-endbg"') : '', zu = cropUrl('dash-zeidy'), st = fin.stars || 0;
    /* the stars fly in one by one (a chime each); Zeidy Shlomo waves from the camp */
    var sg = cropUrl('dash-stars', [0, 0, 512, 512], 'star-gold'), so = sg && cropUrl('dash-stars', [512, 0, 512, 512], 'star-off');   /* the glossy gold star and the empty sandstone one (order 3); an emoji until the picture loads */
    var starRow = !st ? '' : '<div class="md-stars" aria-label="' + st + ' stars">' + [0, 1, 2].map(function (k) { var on = k < st; return '<i class="' + (on ? '' : 'off') + (sg ? ' md-pic' : '') + '" style="animation-delay:' + (0.35 + k * 0.45) + 's' + (sg ? ';background-image:url(' + (on ? sg : so) + ')' : '') + '">' + (sg ? '' : '⭐') + '</i>'; }).join('') + '</div>';
    for (var sk = 0; sk < st; sk++) setTimeout(function (k) { return function () { if (S.screen === 'end') AU.hit(k * 3); }; }(sk), 380 + sk * 450);
    screen('<div class="md-scr" style="' + (eb ? '' : 'background:url(' + endBg() + ') center/cover no-repeat') + '">' + eb + (zu ? '<div class="md-zeidy" role="img" aria-label="Zeidy Shlomo waves" style="background-image:url(' + zu + ')"></div>' : '') + motes(14) + '<div class="md-card">' + starRow + (R.dry ? '<p class="md-line md-unlock">💧 ' + E(T.waterOut) + '</p>' : wb ? '<p class="md-line md-unlock">💧 ' + E(T.waterCamp) + ' +' + wb + ' light</p>' : '') + (fin.fix ? '<p class="md-line md-unlock">🛠️ ' + (fin.fixed.length ? E(T.fixDone) + ' ' + fin.fixed.map(function (i) { return '<span class="md-pophe" dir="rtl">' + E(D.items[i].kind === 'order' ? D.items[i].tiles[0] : D.items[i].he) + '</span>'; }).join(' ') + '!' : E(T.fixMore)) + '</p>' : '') + (fin.fix ? '' : fin.daily ? '<p class="md-line md-unlock">🔥 ' + E(T.daily + ' done! ' + (fin.streak === 1 ? 'Day 1. Come back tomorrow!' : fin.streak + ' days in a row!')) + '</p>' : st ? '' : (function () { var its = D.level(lid2).items, mt = its.filter(function (i) { return LE.met(S.p, i); }).length;   /* no star yet: how far he got, and what the first star needs (audit 2026-12-01) */
        return '<p class="md-line md-unlock">' + E(mt < its.length ? 'You met ' + mt + ' of ' + its.length + ' here! Meet them all for your first star.' : 'All ' + its.length + ' met! Come back tomorrow to make them strong.') + '</p>'; })()) + '<div class="md-row">' + (st ? K.pill('rank', stars(fin.stars)) : '') + K.pill('subj', fin.daily ? T.daily : D.level(lid2).title) + K.pill('rank', '✨ +' + R.pts + ' light') + '</div>' +
      '<div class="md-row">' + (best >= 2 ? K.pill('subj', 'Best streak ' + best) : '') + (rec ? K.pill('now', T.record) : '') + (nextT ? K.pill('prog', (nextT.at - S.p.lt) + ' light to ' + nextT.name) : '') + '</div>' +
      (wdone ? '<p class="md-line md-unlock">🏆 ' + E(T.worldDone) + '</p><p class="md-line md-unlock">' + E((function (r) { return r.who ? T.freedFriend.replace('{f}', r.name) : T.foundThing.replace('{t}', r.thing); })(rescueOf(lvB.world))) + '</p>' + (nextW ? '<p class="md-line">Next: ' + E(nextW.name) + '</p>' : '') : '') +
      (newT ? '<p class="md-line md-unlock">✨ ' + E(T.trail) + ' ' + E(newT.name) + '</p>' : '') +
      (learned.length ? '<p class="md-line">' + E(sentence) + '</p><div class="md-learned">' + chips + '</div>' : reviewed) + tb +
      (!fin.fix && (R.dry || (R.n >= 6 && R.okN != null && R.okN < 0.6 * R.n)) && LE.fixInfo(S.p).n ? '<p class="md-line">' + E(T.fixAsk) + '</p><div class="md-row">' + K.main('🛠️ ' + T.fix, 'data-md="fix"') + '</div>' : '') + '<div class="md-row">' + K.main('Play again', 'data-md="again"') + K.quiet('Pick a level', 'data-md="map"') + K.quiet(WORDS.close || 'Close', 'data-md="close"') + '</div></div>' + toolsHtml() + '</div>', 'end');
    say(T.end, { drop: 1 }); if (missed.length) teachWire(missed); if (newT || rec || wdone) setTimeout(function () { if (S.screen === 'end') AU.goldRush(); }, 1900); } }
  /* THE FINALE (fresh review 2026-11-30): the first time he finishes the last world. Zeidy Shlomo waits at the camp, the four runners cheer,
     every world he crossed is lit. The finale picture (order 4) goes behind it when it arrives; until then the camp at sunset. */
  function finaleScreen(go, again) { if (!again && !pics('dash-finale')) { askPics(['dash-finale']); whenReady('dash-finale', function () { if (S.screen === 'finale' && S.finGo === go) finaleScreen(go, true); }); }
    var fb = pics('dash-finale') ? bgDiv('dash-finale') : '', eb = !fb && pics('dash-end') ? bgDiv('dash-end').replace('class="md-bg"', 'class="md-bg md-endbg"') : '', zu = cropUrl('dash-zeidy', [512, 0, 512, 512], 'zeidy-wave'), tot = S.p.lt || 0;
    var who = fb || eb ? '' : '<div class="md-fin-boys">' + RUNNERS.map(function (id, k) { return '<img alt="" src="' + cheerImg(id) + '" style="animation-delay:' + (k * 0.18).toFixed(2) + 's">'; }).join('') + '</div>';
    screen('<div class="md-scr md-fin" style="' + (fb || eb ? '' : 'background:url(' + endBg() + ') center/cover no-repeat') + '">' + fb + eb + '<div class="md-rays" aria-hidden="true"></div>' + motes(26) + who +
      '<div class="md-card' + tabletStyle() + '">' + (zu && !fb ? '<img src="' + zu + '" alt="Zeidy Shlomo waves" style="width:min(150px,26vw);margin:-8px auto 0">' : '') +
      '<p class="md-title md-fin-t" data-t="' + E(T.finale) + '">' + E(T.finale) + '</p><p class="md-line">' + E(T.finale2) + '</p>' +
      '<div class="md-row">' + D.worlds.map(function (w) { return K.pill('rank', '✨ ' + w.name); }).join('') + '</div>' +
      '<div class="md-row">' + K.pill('now', '✨ ' + tot + ' light in all') + '</div>' +
      '<div class="md-row">' + K.main(T.finaleGo, 'data-md="fin"') + '</div></div>' + toolsHtml() + '</div>', 'finale');
    S.finGo = go; if (again) return; AU.fanfare(); setTimeout(function () { if (S.screen === 'finale') AU.goldRush(); }, 1200); say(T.finale, { drop: 1 }); say(T.finale2, { drop: 1 }); }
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
    meetNext: function () { if (MEET) MEET.next(); }, celebrate: function (t) { celebrate(t); }, traceFill: function () { var p = MEET && MEET.pad(); if (p) p.fill(); }, fast: function (k) { SPEED = k || 1; }, start: function (lid) { startLevel(lid); }, finale: function () { finaleScreen(function () { title(); }); }, title: function () { title(); } };
})();
