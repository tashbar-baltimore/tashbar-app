/* 2.0 ROYAL ROAD, Lane 5: the palace's sounds (plan: docs/world-home/SOUND.md; the sounds are made in code by tools/royal-road/sounds.js).
   Soft by default; silent until his first tap; a speaker button beside Sign out, remembered on this computer; no sound with
   "reduce motion" unless he turned it on; staff and parents get no ambience. Files load only after the first tap.
   Every call is safe at any time: before the first tap, with sound off, or before a file has loaded, it does nothing.
   Other files call it as  self.RoyalSound?.coin(n)  (one line each; the table of hooks is in SOUND.md). */
const KEY = 'tl2.sound', MASTER = 0.35, AMB = 0.3;
/* every file, named in full so v2/build.js copies it from art/sounds (ogg for Chrome and Chromebooks, mp3 for the rest) */
const FILES = {
  'royal-coin-clink': ['/sounds/royal-coin-clink.ogg', '/sounds/royal-coin-clink.mp3'],
  'royal-coin-ting': ['/sounds/royal-coin-ting.ogg', '/sounds/royal-coin-ting.mp3'],
  'royal-code-right': ['/sounds/royal-code-right.ogg', '/sounds/royal-code-right.mp3'],
  'game-sfx-soft-miss': ['/sounds/game-sfx-soft-miss.ogg', '/sounds/game-sfx-soft-miss.mp3'],
  'royal-gate-swell': ['/sounds/royal-gate-swell.ogg', '/sounds/royal-gate-swell.mp3'],
  'royal-step-marble-1': ['/sounds/royal-step-marble-1.ogg', '/sounds/royal-step-marble-1.mp3'],
  'royal-step-marble-2': ['/sounds/royal-step-marble-2.ogg', '/sounds/royal-step-marble-2.mp3'],
  'royal-step-gravel-1': ['/sounds/royal-step-gravel-1.ogg', '/sounds/royal-step-gravel-1.mp3'],
  'royal-step-gravel-2': ['/sounds/royal-step-gravel-2.ogg', '/sounds/royal-step-gravel-2.mp3'],
  'royal-door-point': ['/sounds/royal-door-point.ogg', '/sounds/royal-door-point.mp3'],
  'royal-doors-invite': ['/sounds/royal-doors-invite.ogg', '/sounds/royal-doors-invite.mp3'],
  'royal-door-open': ['/sounds/royal-door-open.ogg', '/sounds/royal-door-open.mp3'],
  'royal-door-close': ['/sounds/royal-door-close.ogg', '/sounds/royal-door-close.mp3'],
  'royal-morning-light': ['/sounds/royal-morning-light.ogg', '/sounds/royal-morning-light.mp3'],
  'royal-done-mark': ['/sounds/royal-done-mark.ogg', '/sounds/royal-done-mark.mp3'],
  'royal-garden-glow': ['/sounds/royal-garden-glow.ogg', '/sounds/royal-garden-glow.mp3'],
  'royal-k1-door': ['/sounds/royal-k1-door.ogg', '/sounds/royal-k1-door.mp3'],
  'royal-k1-stone': ['/sounds/royal-k1-stone.ogg', '/sounds/royal-k1-stone.mp3'],
  'game-sfx-sparkle': ['/sounds/game-sfx-sparkle.ogg', '/sounds/game-sfx-sparkle.mp3']
};
const LOOPS = {
  garden: ['/sounds/royal-amb-garden.ogg', '/sounds/royal-amb-garden.mp3'],
  hall: ['/sounds/royal-amb-hall.ogg', '/sounds/royal-amb-hall.mp3'],
  k1: ['/sounds/royal-amb-k1.ogg', '/sounds/royal-amb-k1.mp3']
};
/* the pitched sets, in semitones: the coins climb a D major chord, the doors a D scale, the K-1 stones a G pentatonic path */
const COIN = [0, 4, 7, 12], TING = [-7, -3, 0, 5], DOOR = [0, 2, 4, 7, 9], STONE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
const semi = s => Math.pow(2, s / 12);

const store = { get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }, set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} } };
const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const isOn = () => { const v = store.get(); return v === 'on' || (v !== 'off' && !reduced()); };

let AC = null, out = null, ambBus = null, ext = null, who = 'boy', wantAmb = null, amb = null;
const bufs = {}, loading = {}, playing = {}, buttons = new Set();

function pick(pair) { if (ext == null) { try { ext = new Audio().canPlayType('audio/ogg; codecs="vorbis"') ? 0 : 1; } catch (e) { ext = 1; } } return pair[ext]; }
function load(id, pair) {
  if (bufs[id] || loading[id] || !AC) return loading[id];
  return (loading[id] = fetch(pick(pair)).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))
    .then(b => new Promise((ok, no) => AC.decodeAudioData(b, ok, no))).then(b => { bufs[id] = b; return b; }).catch(() => { delete loading[id]; }));
}
/* the first tap (or key) anywhere wakes the sound: capture phase, so the coin he pressed already clinks */
function wake() {
  if (AC || !isOn()) return;
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  out = AC.createGain(); out.gain.value = MASTER; out.connect(AC.destination);
  ambBus = AC.createGain(); ambBus.gain.value = AMB; ambBus.connect(out);
  if (AC.state === 'suspended') AC.resume();
  Object.entries(FILES).forEach(([id, p]) => load(id, p));
  if (wantAmb) setAmbience(wantAmb);
}
['pointerdown', 'keydown', 'touchstart'].forEach(t => addEventListener(t, wake, { capture: true, passive: true }));
document.addEventListener('visibilitychange', () => { if (!AC) return; if (document.hidden) AC.suspend(); else if (isOn()) AC.resume(); });

/* a few gold clinks made here, for the very first taps before the files have arrived */
function synth(id, rate) {
  const t0 = AC.currentTime, f = id === 'royal-coin-ting' ? 1760 : 1175;
  [[1, .5], [2.76, .2]].forEach(([r, v]) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f * r * rate;
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .005); g.gain.exponentialRampToValueAtTime(.0001, t0 + .35);
    o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + .4); });
}
function play(id, o) {
  if (RoyalSound.log) RoyalSound.log.push(id);   /* a test may set RoyalSound.log = [] to hear what played */
  if (!AC || !isOn() || !FILES[id]) return; o = o || {};
  if (AC.state === 'suspended') AC.resume();
  const b = bufs[id];
  if (!b) { if (/coin-/.test(id)) synth(id, o.rate || 1); else load(id, FILES[id]); return; }
  if ((playing[id] || 0) >= 2) return;
  const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; s.playbackRate.value = o.rate || 1; g.gain.value = o.vol == null ? 1 : o.vol;
  let node = g; if (o.pan && AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, o.pan)); g.connect(p); node = p; }
  s.connect(g); node.connect(out); playing[id] = (playing[id] || 0) + 1; s.onended = () => { playing[id]--; }; s.start();
}
/* the ambience: one loop at a time, crossfaded over 1.2 s */
function setAmbience(name) {
  if (RoyalSound.log) RoyalSound.log.push('amb:' + (name || 'none'));
  wantAmb = name || null; if (!AC) return;
  const now = AC.currentTime, fade = 1.2;
  if (amb && amb.name === wantAmb && isOn() && who === 'boy') return;
  if (amb) { const a = amb; a.g.gain.cancelScheduledValues(now); a.g.gain.setValueAtTime(a.g.gain.value, now); a.g.gain.linearRampToValueAtTime(0, now + fade); setTimeout(() => { try { a.s.stop(); } catch (e) {} }, fade * 1000 + 100); amb = null; }
  if (!wantAmb || !LOOPS[wantAmb] || !isOn() || who !== 'boy') return;
  const name0 = wantAmb, id = 'amb-' + name0;
  Promise.resolve(bufs[id] || load(id, LOOPS[name0])).then(b => {
    if (!b || wantAmb !== name0 || amb || !isOn() || who !== 'boy') return;
    const s = AC.createBufferSource(), g = AC.createGain(), t = AC.currentTime; s.buffer = b; s.loop = true;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + fade); s.connect(g); g.connect(ambBus); s.start(); amb = { name: name0, s, g };
  });
}
function setOn(on) {
  store.set(on ? 'on' : 'off');
  if (on) { wake(); if (AC) { AC.resume(); out.gain.setTargetAtTime(MASTER, AC.currentTime, .05); setAmbience(wantAmb); } }
  else if (AC) { out.gain.setTargetAtTime(0, AC.currentTime, .05); const w = wantAmb; setAmbience(null); wantAmb = w; }
  buttons.forEach(paint);
}
/* the speaker button: the kit's quiet button, beside Sign out */
const ICON_ON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ICON_OFF = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function paint(b) { const on = isOn(); b.innerHTML = on ? ICON_ON : ICON_OFF; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('aria-label', on ? 'Sound is on' : 'Sound is off'); b.title = on ? 'Sound on' : 'Sound off'; }
function button(el) {
  if (!el) return null; let b = el.querySelector('button[data-sound]'); if (b) { paint(b); return b; }
  b = document.createElement('button'); b.type = 'button'; b.className = 'quiet'; b.dataset.sound = ''; b.style.lineHeight = '0'; b.style.marginLeft = 'auto';   /* beside Sign out, even where the bar spreads its items (look log N2) */
  b.addEventListener('click', () => setOn(!isOn())); paint(b); buttons.add(b);
  const so = el.querySelector('#out'); if (so) el.insertBefore(b, so); else el.appendChild(b); return b;
}

const RoyalSound = {
  play, button, on: isOn,
  ambience: setAmbience,
  who(kind) { who = kind === 'staff' || kind === 'parent' ? kind : 'boy'; setAmbience(wantAmb); },
  coin(i) { play('royal-coin-clink', { rate: semi(COIN[Math.max(0, Math.min(3, i | 0))]) }); },
  ting(i) { play('royal-coin-ting', { rate: semi(TING[Math.max(0, Math.min(3, i | 0))]), vol: .7 }); },
  doorPoint(i) { i = Math.max(0, Math.min(4, i | 0)); play('royal-door-point', { rate: semi(DOOR[i]), vol: .6, pan: (i - 2) * .3 }); },
  k1Stone(i) { play('royal-k1-stone', { rate: semi(STONE[Math.max(0, i | 0) % STONE.length]), vol: .8 }); },
  _step: 0,
  step(surface) { const k = (RoyalSound._step ^= 1) + 1; play('royal-step-' + (surface === 'gravel' ? 'gravel' : 'marble') + '-' + k, { rate: .94 + Math.random() * .12, vol: .55, pan: k === 1 ? -.12 : .12 }); }
};
self.RoyalSound = RoyalSound;
export default RoyalSound;
