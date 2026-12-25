#!/usr/bin/env node
/* GAMES SPRINT, ART AND SOUND seat (docs/games/PROMPTS.md section 8): the shared sounds and music of the game worlds, made in code.
   Run:  node tools/game-art/sounds.js [outDir] [only-id ...]
   Writes <id>.wav into outDir (default: a temp folder), then, when ffmpeg is on the machine, art/sounds/<id>.ogg and art/sounds/<id>.mp3.
   Everything here is synthesis written for Tashbar (no samples, no packs), so the school owns it. The same seed gives the same file.
   The look of the sound (docs/WORLD.md): the Mountain Kingdom = strings and wind, calm and strong; the Golden City = bright and bouncy.
   Every music loop is seamless: it is rendered twice and the second pass is kept, so the reverb tail of the end flows into the start. */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const SR = 44100, TAU = Math.PI * 2;

/* ---------- small tools ---------- */
let seed = 1;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = n => { const m = n.match(/^([A-G])(#|b)?(-?\d)$/); const b = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); return 12 * (+m[3] + 1) + b; };
function buf(sec) { return [new Float32Array(Math.ceil(sec * SR)), new Float32Array(Math.ceil(sec * SR))]; }
function add(dst, src, at, gain, pan) {   /* mono src into stereo dst at time at (s), equal-power pan -1..1 */
  pan = pan || 0; const l = Math.cos((pan + 1) * Math.PI / 4) * gain, r = Math.sin((pan + 1) * Math.PI / 4) * gain;
  const o = Math.round(at * SR), n = dst[0].length;
  for (let i = 0; i < src.length; i++) { let j = o + i; if (j >= n) j -= n; if (j < 0) continue; dst[0][j] += src[i] * l; dst[1][j] += src[i] * r; }
}
function env(n, a, d, s, r, hold) {   /* ADSR in seconds; hold = time the note is held before release */
  const e = new Float32Array(n), A = a * SR, D = d * SR, H = hold * SR, R = r * SR;
  for (let i = 0; i < n; i++) {
    let v; if (i < A) v = i / A; else if (i < A + D) v = 1 - (1 - s) * (i - A) / D; else if (i < H) v = s; else v = s * Math.max(0, 1 - (i - H) / R);
    if (i >= H && i < A + D) v = v * Math.max(0, 1 - (i - H) / R);
    e[i] = v;
  }
  return e;
}
function lowpass(x, fc, q) {   /* state-variable filter; fc may be a number or a function of i */
  let lp = 0, bp = 0; const y = new Float32Array(x.length); q = q || 0.7;
  for (let i = 0; i < x.length; i++) {
    const f = 2 * Math.sin(Math.PI * Math.min(0.45 * SR, typeof fc === 'function' ? fc(i) : fc) / SR);
    lp += f * bp; const hp = x[i] - lp - bp / q; bp += f * hp; y[i] = lp;
  }
  return y;
}
function bandpass(x, fc, q) { let lp = 0, bp = 0; const y = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) { const f = 2 * Math.sin(Math.PI * (typeof fc === 'function' ? fc(i) : fc) / SR); lp += f * bp; const hp = x[i] - lp - bp / q; bp += f * hp; y[i] = bp; } return y; }
function highpass(x, fc) { let lp = 0, bp = 0; const y = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) { const f = 2 * Math.sin(Math.PI * fc / SR); lp += f * bp; const hp = x[i] - lp - bp / 0.7; bp += f * hp; y[i] = hp; } return y; }
function onepole(x, a) { let z = 0; const y = new Float32Array(x.length); for (let i = 0; i < x.length; i++) { z += a * (x[i] - z); y[i] = z; } return y; }   /* gentle top cut (the SVF is unstable above about SR/6) */
function noise(n) { const y = new Float32Array(n); for (let i = 0; i < n; i++) y[i] = rnd() * 2 - 1; return y; }
function mul(x, e) { for (let i = 0; i < x.length; i++) x[i] *= e[i] === undefined ? 0 : e[i]; return x; }

/* ---------- instruments (mono note buffers) ---------- */
function saw(ph) { return 2 * (ph - Math.floor(ph + 0.5)); }
/* strings: 5 detuned saws through a soft low-pass, slow attack, gentle vibrato */
function strings(m, dur, o) { o = o || {}; const rel = o.rel || 1.2, n = Math.ceil((dur + rel) * SR), f = mtof(m), y = new Float32Array(n);
  const det = [-0.11, -0.05, 0, 0.06, 0.12].map(c => f * Math.pow(2, c / 12)); const ph = det.map(() => rnd());
  for (let i = 0; i < n; i++) { const t = i / SR, vib = 1 + 0.003 * Math.sin(TAU * 5.2 * t) * Math.min(1, t / 0.6); let s = 0;
    for (let k = 0; k < det.length; k++) { ph[k] += det[k] * vib / SR; s += saw(ph[k] % 1); } y[i] = s / det.length; }
  const out = lowpass(y, o.bright || Math.min(4200, f * 5), 0.6);
  return mul(out, env(n, o.att || 0.45, 0.3, 0.85, rel, dur)); }
/* plucked string (harp, pizzicato): Karplus-Strong */
function pluck(m, o) { o = o || {}; const f = mtof(m), dur = o.dur || 2.2, n = Math.ceil(dur * SR), N = Math.max(2, Math.round(SR / f)), y = new Float32Array(n);
  const line = new Float32Array(N); let lp = 0; for (let i = 0; i < N; i++) { lp = lp * 0.5 + (rnd() * 2 - 1) * 0.5; line[i] = lp; }
  const damp = o.damp || 0.996; let p = 0;
  for (let i = 0; i < n; i++) { const a = line[p], b = line[(p + 1) % N]; const v = (a + b) * 0.5 * damp; line[p] = v; y[i] = a; p = (p + 1) % N; }
  const e = env(n, 0.002, dur * 0.9, 0.0, 0.05, dur); return mul(lowpass(y, o.bright || 5000, 0.7), e); }
/* mallet (marimba, bells): modal synthesis */
function mallet(m, o) { o = o || {}; const f = mtof(m), dur = o.dur || 1.4, n = Math.ceil(dur * SR), y = new Float32Array(n);
  const modes = o.modes || [[1, 1, 1.0], [3.93, 0.32, 3.2], [9.6, 0.12, 7]];   /* ratio, gain, extra decay */
  for (const [r, g, dk] of modes) { const fr = f * r; if (fr > SR * 0.45) continue; const tau = (o.decay || 0.55) / dk;
    for (let i = 0; i < n; i++) { const t = i / SR; y[i] += g * Math.sin(TAU * fr * t) * Math.exp(-t / tau); } }
  for (let i = 0; i < Math.min(n, 220); i++) y[i] *= i / 220; return y; }
/* flute-like lead: sine + a little 2nd and 3rd harmonic, breath noise, delayed vibrato */
function flute(m, dur, o) { o = o || {}; const f = mtof(m), rel = 0.25, n = Math.ceil((dur + rel) * SR), y = new Float32Array(n); let ph = 0;
  const br = bandpass(noise(n), f * 2, 2.5);
  for (let i = 0; i < n; i++) { const t = i / SR, vib = 1 + 0.006 * Math.sin(TAU * 5 * t) * Math.min(1, Math.max(0, (t - 0.25) / 0.4));
    ph += f * vib / SR; y[i] = Math.sin(TAU * ph) + 0.18 * Math.sin(TAU * 2 * ph) + 0.06 * Math.sin(TAU * 3 * ph) + 0.10 * br[i]; }
  return mul(y, env(n, o.att || 0.06, 0.15, 0.8, rel, dur)); }
/* brass-like (bright, for fanfares): saws with a filter that opens on the attack */
function horn(m, dur, o) { o = o || {}; const f = mtof(m), rel = 0.35, n = Math.ceil((dur + rel) * SR), y = new Float32Array(n), ph = [rnd(), rnd(), rnd()], d = [f, f * 1.003, f * 0.997];
  for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < 3; k++) { ph[k] += d[k] / SR; s += saw(ph[k] % 1); } y[i] = s / 3; }
  const fl = lowpass(y, i => f * (1.5 + 4 * Math.min(1, i / (0.08 * SR)) * Math.exp(-i / (0.9 * SR)) + 1.2), 0.8);
  return mul(fl, env(n, 0.03, 0.2, 0.75, rel, dur)); }
/* drums */
function tom(m, o) { o = o || {}; const n = Math.ceil(0.6 * SR), y = new Float32Array(n), f0 = mtof(m); let ph = 0; const nz = lowpass(noise(n), 1800);
  for (let i = 0; i < n; i++) { const t = i / SR, f = f0 * (1 + 0.6 * Math.exp(-t / 0.03)); ph += f / SR; y[i] = (Math.sin(TAU * ph) + 0.25 * nz[i] * Math.exp(-t / 0.02)) * Math.exp(-t / (o.decay || 0.18)); }
  return y; }
function shaker(o) { o = o || {}; const n = Math.ceil(0.12 * SR); const y = onepole(highpass(noise(n), 5000), 0.55); for (let i = 0; i < n; i++) { const t = i / SR; y[i] *= 0.45 * Math.min(1, t / 0.008) * Math.exp(-t / 0.03); } return y; }
function pad(m, dur) { return strings(m, dur, { att: 1.2, rel: 2.0, bright: 1400 }); }
function wind(n, o) { o = o || {}; const nz = noise(n); const slow = i => (o.lo || 300) + (o.hi || 900) * (0.5 + 0.5 * Math.sin(TAU * i / SR / (o.period || 7) + 1.3)) ;
  const y = lowpass(bandpass(nz, slow, 1.2), 1500); return y; }

/* ---------- reverb (Freeverb: 8 combs + 4 allpasses per side) ---------- */
function reverb(st, o) { o = o || {}; const room = o.room || 0.84, damp = o.damp || 0.3, wet = o.wet == null ? 0.28 : o.wet, n = st[0].length;
  const combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617], aps = [556, 441, 341, 225];
  const out = [new Float32Array(n), new Float32Array(n)];
  for (let ch = 0; ch < 2; ch++) { const sp = ch ? 23 : 0, inp = new Float32Array(n);
    for (let i = 0; i < n; i++) inp[i] = (st[0][i] + st[1][i]) * 0.015;
    const acc = new Float32Array(n);
    for (const c of combs) { const L = c + sp, b = new Float32Array(L); let p = 0, f = 0;
      for (let i = 0; i < n; i++) { const v = b[p]; f = v * (1 - damp) + f * damp; b[p] = inp[i] + f * room; acc[i] += v; p = (p + 1) % L; } }
    for (const a of aps) { const L = a + sp, b = new Float32Array(L); let p = 0;
      for (let i = 0; i < n; i++) { const bo = b[p], v = -acc[i] + bo; b[p] = acc[i] + bo * 0.5; acc[i] = v; p = (p + 1) % L; } }
    for (let i = 0; i < n; i++) out[ch][i] = st[ch][i] * (1 - wet * 0.5) + acc[i] * wet * 3; }
  return out; }

/* ---------- finishing ---------- */
function normalize(st, peak) { let m = 0; for (const c of st) for (let i = 0; i < c.length; i++) m = Math.max(m, Math.abs(c[i]));
  const g = m ? peak / m : 1; for (const c of st) for (let i = 0; i < c.length; i++) { const v = c[i] * g; c[i] = Math.tanh(v * 1.1) / Math.tanh(1.1); } return st; }
function fadeEdges(st, a, b) { const n = st[0].length; for (const c of st) { for (let i = 0; i < a * SR && i < n; i++) c[i] *= i / (a * SR); for (let i = 0; i < b * SR && i < n; i++) c[n - 1 - i] *= i / (b * SR); } return st; }
function wav(file, st) { const n = st[0].length, chs = st.length, b = Buffer.alloc(44 + n * 2 * chs);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2 * chs, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(chs, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2 * chs, 28); b.writeUInt16LE(2 * chs, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2 * chs, 40);
  for (let i = 0; i < n; i++) for (let c = 0; c < chs; c++) b.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(st[c][i] * 32767))), 44 + (i * chs + c) * 2);
  fs.writeFileSync(file, b); }

/* ---------- music: a tiny sequencer ---------- */
/* chords as note-name lists; every loop renders twice, keeps the second pass (seamless reverb at the loop point) */
function loop(bars, bpm, beatsPerBar, write, rv) {
  const spb = 60 / bpm, len = bars * beatsPerBar * spb, st = buf(len * 2);
  const s0 = seed; for (let pass = 0; pass < 2; pass++) { seed = s0; write((b, beat) => pass * len + (b * beatsPerBar + beat) * spb, st, spb, pass); }
  const wet = reverb(st, rv); return [wet[0].slice(Math.round(len * SR), Math.round(len * SR) * 2), wet[1].slice(Math.round(len * SR), Math.round(len * SR) * 2)];
}

const MUSIC = {
  /* the Mountain Kingdom, calm (map, story, between rounds): strings, harp, a flute line, wind. D major, 76 bpm, 16 bars */
  'game-music-kingdom': () => { seed = 11;
    const ch = [['D3', 'A3', 'D4', 'F#4'], ['B2', 'F#3', 'D4', 'F#4'], ['G2', 'D3', 'B3', 'D4'], ['A2', 'E3', 'C#4', 'E4'],
                ['D3', 'A3', 'D4', 'F#4'], ['G2', 'D3', 'B3', 'G4'], ['E3', 'B3', 'D4', 'G4'], ['A2', 'E3', 'C#4', 'A4']];
    const mel = [[0, 0, 'F#5', 2], [0, 2, 'E5', 1], [0, 3, 'D5', 1], [1, 0, 'D5', 3], [2, 0, 'B4', 1.5], [2, 1.5, 'D5', 0.5], [2, 2, 'G5', 2], [3, 0, 'E5', 4],
                 [4, 0, 'A5', 2], [4, 2, 'F#5', 2], [5, 0, 'G5', 1], [5, 1, 'F#5', 1], [5, 2, 'D5', 2], [6, 0, 'E5', 3], [6, 3, 'D5', 1], [7, 0, 'C#5', 2], [7, 2, 'E5', 2]];
    return loop(16, 76, 4, (T, st, spb, pass) => {
      for (let b = 0; b < 16; b++) { const c = ch[b % 8];
        c.forEach((n, k) => add(st, pad(NOTE(n), 4 * spb - 0.1), T(b, 0), 0.16, -0.5 + k / 3));
        for (let s = 0; s < 8; s++) { const n = c[[0, 1, 2, 3, 2, 1, 3, 2][s]]; add(st, pluck(NOTE(n) + 12, { dur: 1.6, damp: 0.995, bright: 3800 }), T(b, s * 0.5), 0.10, 0.35); } }
      for (const half of [0, 8]) if (half === 8) for (const [b, beat, n, d] of mel) add(st, flute(NOTE(n), d * spb - 0.05), T(b + half, beat), 0.12, -0.15);
      const w = wind(Math.round(16 * 4 * spb * SR), { lo: 250, hi: 700, period: 9 }); add(st, w, T(0, 0), 0.05, 0);
    }, { room: 0.88, wet: 0.32 }); },

  /* a round (focused play): a light pulse that leaves room for the answer sounds. D major / B minor, 100 bpm, 16 bars */
  'game-music-play': () => { seed = 23;
    const ch = [['D3', 'F#3', 'A3'], ['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3'], ['A2', 'C#3', 'E3']];
    const arp = [0, 1, 2, 1, 2, 3, 2, 1];
    return loop(16, 100, 4, (T, st, spb) => {
      for (let b = 0; b < 16; b++) { const c = ch[b % 8], root = NOTE(c[0]);
        add(st, strings(root - 12, 4 * spb - 0.05, { att: 0.25, rel: 0.6, bright: 600 }), T(b, 0), 0.20, 0);
        for (let s = 0; s < 8; s++) { const k = arp[s], m = k === 3 ? NOTE(c[0]) + 12 : NOTE(c[k]);
          add(st, mallet(m + 24, { dur: 0.9, decay: 0.35 }), T(b, s * 0.5), s % 2 ? 0.07 : 0.10, s % 2 ? 0.4 : -0.3); }
        for (let s = 0; s < 4; s++) add(st, pluck(root + 12, { dur: 0.5, damp: 0.98, bright: 1800 }), T(b, s), 0.13, 0.1);
        for (let s = 0; s < 8; s++) add(st, shaker(), T(b, s * 0.5), s % 2 ? 0.05 : 0.025, 0.5);
        if (b >= 8) { add(st, tom(NOTE('D2')), T(b, 0), 0.25, 0); add(st, tom(NOTE('D2')), T(b, 2.5), 0.15, 0); }
        if (b >= 8 && b % 2 === 1) add(st, strings(NOTE(c[2]) + 12, 2 * spb, { att: 0.3, rel: 0.8, bright: 2400 }), T(b, 2), 0.07, 0.2); }
    }, { room: 0.78, wet: 0.22 }); },

  /* the chapter test (boss round): driving and bright, never dark. D mixolydian, 118 bpm, 16 bars */
  'game-music-boss': () => { seed = 37;
    const ch = [['D3', 'A3', 'D4'], ['C3', 'G3', 'C4'], ['G2', 'D3', 'G3'], ['D3', 'A3', 'D4'], ['D3', 'A3', 'D4'], ['C3', 'G3', 'E4'], ['G2', 'D3', 'B3'], ['A2', 'E3', 'A3']];
    return loop(16, 118, 4, (T, st, spb) => {
      for (let b = 0; b < 16; b++) { const c = ch[b % 8], root = NOTE(c[0]);
        for (let s = 0; s < 8; s++) add(st, strings(root + (s % 4 === 3 ? 12 : 0), 0.5 * spb * 0.8, { att: 0.01, rel: 0.12, bright: 2600 }), T(b, s * 0.5), 0.12, -0.2);
        add(st, tom(NOTE('D2'), { decay: 0.22 }), T(b, 0), 0.32, 0); add(st, tom(NOTE('D2'), { decay: 0.22 }), T(b, 1.5), 0.22, 0);
        add(st, tom(NOTE('A2'), { decay: 0.14 }), T(b, 2), 0.20, 0.3); add(st, tom(NOTE('F#2'), { decay: 0.14 }), T(b, 3), 0.18, -0.3);
        if (b % 4 === 3) [3, 3.25, 3.5, 3.75].forEach((q, k) => add(st, tom(NOTE('A2') - k * 2, { decay: 0.1 }), T(b, q), 0.16, 0.4 - k * 0.25));
        for (let s = 0; s < 8; s++) add(st, shaker(), T(b, s * 0.5), 0.05, 0.5);
        c.forEach((n, k) => add(st, pad(NOTE(n) + 12, 4 * spb), T(b, 0), 0.07, -0.4 + k * 0.4));
        if (b >= 8) { const line = [[0, 0, 2], [0, 2, 1.5], [1, 0, 2]]; const top = [NOTE(c[2]) + 12, NOTE(c[1]) + 12, NOTE(c[2]) + 14];
          line.forEach(([_, beat, d], k) => { if (k < 2) add(st, horn(top[k], d * spb - 0.05), T(b, beat), 0.10, 0.1); }); } }
    }, { room: 0.75, wet: 0.2 }); },

  /* the Golden City (free play, the Game Pavilion): bright, bouncy, bells and marimba. G major, 112 bpm, 8 bars */
  'game-music-city': () => { seed = 53;
    const ch = [['G3', 'B3', 'D4'], ['E3', 'G3', 'B3'], ['C3', 'E3', 'G3'], ['D3', 'F#3', 'A3']];
    const mel = ['B5', 'D6', 'G5', 'D6', 'B5', 'A5', 'G5', 'A5', 'G5', 'B5', 'E5', 'B5', 'G5', 'F#5', 'E5', 'G5', 'E5', 'G5', 'C6', 'G5', 'E5', 'D5', 'E5', 'G5', 'F#5', 'A5', 'D6', 'A5', 'F#5', 'E5', 'D5', 'F#5'];
    return loop(8, 112, 4, (T, st, spb) => {
      for (let b = 0; b < 8; b++) { const c = ch[b % 4], root = NOTE(c[0]);
        add(st, pluck(root - 12, { dur: 0.9, damp: 0.99, bright: 1200 }), T(b, 0), 0.25, 0); add(st, pluck(root - 5, { dur: 0.6, damp: 0.99, bright: 1200 }), T(b, 1.5), 0.18, 0);
        add(st, pluck(root - 12, { dur: 0.6, damp: 0.99, bright: 1200 }), T(b, 2), 0.2, 0); add(st, pluck(root - 10 + (b % 2 ? 2 : 0), { dur: 0.5, damp: 0.99, bright: 1200 }), T(b, 3.5), 0.15, 0);
        for (let s = 1; s < 4; s += 2) c.forEach((n, k) => add(st, mallet(NOTE(n) + 12, { dur: 0.5, decay: 0.2 }), T(b, s), 0.05, -0.3 + k * 0.3));
        for (let s = 0; s < 8; s++) add(st, mallet(NOTE(mel[(b % 4) * 8 + s]), { dur: 1.2, decay: 0.5, modes: [[1, 1, 1], [2.76, 0.25, 2.5], [5.4, 0.12, 5], [8.93, 0.06, 8]] }), T(b, s * 0.5), b >= 4 ? 0.10 : 0.07, 0.25);
        for (let s = 0; s < 8; s++) add(st, shaker(), T(b, s * 0.5), s % 2 ? 0.06 : 0.03, -0.5);
        add(st, tom(NOTE('G2'), { decay: 0.15 }), T(b, 0), 0.22, 0); add(st, tom(NOTE('G2'), { decay: 0.15 }), T(b, 2), 0.22, 0); }
    }, { room: 0.7, wet: 0.2 }); }
};

/* ---------- jingles and world sounds (one shot) ---------- */
function render(sec, fn, rv) { const st = buf(sec); fn(st); const out = rv === false ? st : reverb(st, rv || { room: 0.8, wet: 0.25 }); return out; }
const SHOT = {
  /* a round starts: a short rising harp run into a bright chord */
  'game-jingle-start': () => { seed = 61; return render(1.8, st => { ['D4', 'F#4', 'A4', 'D5'].forEach((n, k) => add(st, pluck(NOTE(n), { dur: 1.2 }), k * 0.07, 0.3, -0.3 + k * 0.2));
    ['D5', 'F#5', 'A5'].forEach((n, k) => add(st, mallet(NOTE(n), { dur: 1.3, decay: 0.5 }), 0.32, 0.18, -0.2 + k * 0.2)); }); },
  /* a chapter is done: a warm fanfare, horns and strings */
  'game-jingle-chapter': () => { seed = 67; return render(3.6, st => {
    [['D4', 0, 0.22], ['F#4', 0.22, 0.22], ['A4', 0.44, 0.22], ['D5', 0.66, 1.6]].forEach(([n, t, d]) => add(st, horn(NOTE(n), d), t, 0.3, 0));
    ['D3', 'A3', 'F#4'].forEach((n, k) => add(st, strings(NOTE(n), 2.2, { att: 0.15, rel: 1.0 }), 0.66, 0.2, -0.4 + k * 0.4));
    add(st, tom(NOTE('D2')), 0.66, 0.4, 0); ['A5', 'D6', 'F#6'].forEach((n, k) => add(st, mallet(NOTE(n), { dur: 1.5 }), 0.7 + k * 0.08, 0.08, 0.3)); }, { room: 0.86, wet: 0.3 }); },
  /* mastery, the Summit: bigger, a rising line that lands high and rings */
  'game-jingle-summit': () => { seed = 71; return render(5.5, st => {
    [['A3', 0], ['D4', 0.18], ['E4', 0.36], ['F#4', 0.54], ['A4', 0.72], ['B4', 0.9], ['D5', 1.08]].forEach(([n, t]) => add(st, horn(NOTE(n), 0.2), t, 0.22, -0.1));
    add(st, horn(NOTE('F#5'), 2.0), 1.26, 0.26, 0); add(st, horn(NOTE('D5'), 2.0), 1.26, 0.22, -0.2); add(st, horn(NOTE('A4'), 2.0), 1.26, 0.2, 0.2);
    ['D3', 'A3', 'D4', 'F#4'].forEach((n, k) => add(st, strings(NOTE(n), 3.0, { att: 0.3, rel: 1.5 }), 1.26, 0.16, -0.5 + k / 3));
    add(st, tom(NOTE('D2'), { decay: 0.3 }), 1.26, 0.5, 0);
    for (let k = 0; k < 10; k++) add(st, mallet(NOTE(['D6', 'F#6', 'A6', 'D7', 'A6'][k % 5]), { dur: 1.2, decay: 0.4 }), 1.4 + k * 0.09, 0.06, -0.6 + k * 0.13); }, { room: 0.9, wet: 0.34 }); },
  /* a stone is laid (the Sky Bridges and any build game): a deep thud, a click and a short ring; 3 pitches */
  'game-sfx-stone-1': () => stone(0), 'game-sfx-stone-2': () => stone(2), 'game-sfx-stone-3': () => stone(4),
  /* a footstep on stone */
  'game-sfx-step': () => { seed = 83; return render(0.35, st => { const n = Math.ceil(0.2 * SR), y = bandpass(noise(n), 900, 1.5);
    for (let i = 0; i < n; i++) y[i] *= Math.exp(-i / SR / 0.025); add(st, y, 0, 0.8, 0); add(st, tom(NOTE('A2'), { decay: 0.03 }), 0, 0.3, 0); }, { room: 0.5, wet: 0.1 }); },
  /* a gust of wind (High Falls: steady the stone) */
  'game-sfx-wind': () => { seed = 89; return render(2.6, st => { const n = Math.ceil(2.4 * SR), y = lowpass(bandpass(noise(n), i => 300 + 900 * Math.sin(Math.PI * i / n), 1.6), 1800);
    for (let i = 0; i < n; i++) y[i] *= Math.pow(Math.sin(Math.PI * i / n), 1.5); add(st, y, 0, 0.9, -0.5); const z = lowpass(bandpass(noise(n), i => 500 + 1200 * Math.sin(Math.PI * i / n), 3), 2400);
    for (let i = 0; i < n; i++) z[i] *= Math.pow(Math.sin(Math.PI * i / n), 2); add(st, z, 0.1, 0.5, 0.6); }, { room: 0.7, wet: 0.2 }); },
  /* water: a splash and drops (River Gorge) */
  'game-sfx-water': () => { seed = 97; return render(1.4, st => { const n = Math.ceil(0.5 * SR), y = bandpass(noise(n), i => 2500 - 1800 * i / n, 1.2);
    for (let i = 0; i < n; i++) y[i] *= Math.exp(-i / SR / 0.12); add(st, y, 0, 0.7, 0);
    for (let k = 0; k < 6; k++) { const m = 600 + rnd() * 900, dn = Math.ceil(0.08 * SR), d = new Float32Array(dn); let ph = 0;
      for (let i = 0; i < dn; i++) { const t = i / SR; ph += m * (1 + 1.5 * t / 0.08) / SR; d[i] = Math.sin(TAU * ph) * Math.exp(-t / 0.02); } add(st, d, 0.1 + rnd() * 0.6, 0.25, rnd() * 1.6 - 0.8); } }); },
  /* a rise: the stone lifts above the water (streak), a soft shimmer going up */
  'game-sfx-rise': () => { seed = 101; return render(1.6, st => { ['D5', 'F#5', 'A5', 'D6', 'F#6'].forEach((n, k) => add(st, mallet(NOTE(n), { dur: 0.9, decay: 0.3, modes: [[1, 1, 1], [2.76, 0.2, 2.5]] }), k * 0.06, 0.2, -0.4 + k * 0.2));
    const n = Math.ceil(0.6 * SR), y = bandpass(noise(n), i => 1500 + 5000 * i / n, 4); for (let i = 0; i < n; i++) y[i] *= Math.sin(Math.PI * i / n); add(st, y, 0, 0.25, 0); }); },
  /* sparkle: mastery or a star, a cloud of high bells */
  'game-sfx-sparkle': () => { seed = 103; return render(2.0, st => { for (let k = 0; k < 14; k++) add(st, mallet(NOTE(['A6', 'D7', 'F#7', 'E7', 'B6'][k % 5]), { dur: 0.8, decay: 0.25, modes: [[1, 1, 1], [2.76, 0.2, 3]] }), k * 0.045 + rnd() * 0.02, 0.12, rnd() * 1.6 - 0.8); }, { room: 0.85, wet: 0.35 }); },
  /* a glide: flying (the eagle, a flight between places) */
  'game-sfx-glide': () => { seed = 107; return render(2.4, st => { const n = Math.ceil(2.0 * SR), y = lowpass(bandpass(noise(n), i => 200 + 1400 * Math.pow(Math.sin(Math.PI * i / n), 2), 2), 2600);
    for (let i = 0; i < n; i++) y[i] *= Math.pow(Math.sin(Math.PI * i / n), 1.2); for (let i = 0; i < n; i++) st[0][i] += y[i] * 0.8 * (1 - i / n); for (let i = 0; i < n; i++) st[1][i] += y[i] * 0.8 * (i / n); }, { room: 0.6, wet: 0.15 }); },
  /* a crystal ping (a gem, a key, a found piece) */
  'game-sfx-crystal': () => { seed = 109; return render(1.8, st => { ['E6', 'B6', 'G#6'].forEach((n, k) => add(st, mallet(NOTE(n), { dur: 1.6, decay: 0.8, modes: [[1, 1, 1], [2.32, 0.4, 1.6], [4.25, 0.2, 3], [6.8, 0.1, 5]] }), k * 0.05, 0.22, -0.3 + k * 0.3)); }, { room: 0.88, wet: 0.35 }); },
  /* fog rolls in (Pine Cliffs): a soft airy swell */
  'game-sfx-fog': () => { seed = 113; return render(2.8, st => { const n = Math.ceil(2.4 * SR), y = lowpass(noise(n), 700, 0.6); for (let i = 0; i < n; i++) y[i] *= Math.sin(Math.PI * i / n);
    add(st, y, 0, 0.6, -0.3); ['A3', 'E4', 'B4'].forEach((m, k) => add(st, strings(NOTE(m), 1.6, { att: 0.8, rel: 0.8, bright: 900 }), 0.1, 0.12, -0.4 + k * 0.4)); }, { room: 0.9, wet: 0.4 }); },
  /* a stone gate opens (a new place opens by mastery): a low rumble and a settling thud */
  'game-sfx-gate': () => { seed = 127; return render(2.6, st => { const n = Math.ceil(1.6 * SR), y = lowpass(noise(n), 160, 0.8);
    for (let i = 0; i < n; i++) y[i] *= Math.min(1, i / (0.2 * SR)) * (0.6 + 0.4 * Math.sin(TAU * 7 * i / SR)) * Math.min(1, (n - i) / (0.3 * SR)); add(st, y, 0, 1.4, 0);
    add(st, tom(NOTE('A1'), { decay: 0.35 }), 1.55, 0.9, 0); add(st, stoneMono(2), 1.55, 0.4, 0.2); }, { room: 0.85, wet: 0.3 }); },
  /* a soft miss (never "wrong"): a gentle low two-note, a breath down */
  'game-sfx-soft-miss': () => { seed = 131; return render(1.0, st => { add(st, mallet(NOTE('A3'), { dur: 0.6, decay: 0.25, modes: [[1, 1, 1], [3.0, 0.15, 3]] }), 0, 0.35, -0.1); add(st, mallet(NOTE('F#3'), { dur: 0.7, decay: 0.3, modes: [[1, 1, 1], [3.0, 0.15, 3]] }), 0.12, 0.35, 0.1); }, { room: 0.6, wet: 0.15 }); },
  /* ---- world sounds the game designs ask for (ART AND SOUND seat, 2026-12-08) ---- */
  /* a lever is thrown (The Switch Yard): a short iron clack and a latch click */
  'game-sfx-lever': () => { seed = 137; return render(0.7, st => { add(st, clank(NOTE('E3'), 0.06), 0, 0.8, -0.1); add(st, clank(NOTE('B4'), 0.025), 0.09, 0.45, 0.15); }, { room: 0.55, wet: 0.12 }); },
  /* wheels over rail joints (a car rolls in): four soft clicks, in two pairs */
  'game-sfx-rails': () => { seed = 139; return render(1.3, st => { [0, 0.11, 0.55, 0.66].forEach((t, k) => add(st, clank(NOTE('A3') + (k % 2) * 2, 0.02), t, 0.5 - k * 0.06, -0.4 + k * 0.25)); }, { room: 0.6, wet: 0.15 }); },
  /* a car couples onto the train: a heavy clank and a short spark fizz */
  'game-sfx-couple': () => { seed = 149; return render(1.1, st => { add(st, clank(NOTE('C3'), 0.12), 0, 1, 0); add(st, tom(NOTE('C2'), { decay: 0.08 }), 0, 0.5, 0);
    const n = Math.ceil(0.35 * SR), y = highpass(noise(n), 4000); for (let i = 0; i < n; i++) { const t = i / SR; y[i] *= (0.5 + 0.5 * rnd()) * Math.exp(-t / 0.09); } add(st, onepole(y, 0.6), 0.02, 0.22, 0.3); }, { room: 0.6, wet: 0.14 }); },
  /* a harbour horn from the shore (The Harbour Pilot, 10 in a row): warm and low, never loud or scary */
  'game-sfx-horn': () => { seed = 151; return render(2.6, st => { add(st, horn(NOTE('D3'), 1.4), 0, 0.5, -0.1); add(st, horn(NOTE('A3'), 1.4), 0.02, 0.3, 0.1); }, { room: 0.88, wet: 0.35 }); },
  /* skis carve through a gate (Snowline): a quick snowy swoosh, left to right */
  'game-sfx-carve': () => { seed = 157; return render(1.0, st => { const n = Math.ceil(0.55 * SR), y = bandpass(noise(n), i => 1200 + 2600 * Math.sin(Math.PI * i / n), 1.4);
    for (let i = 0; i < n; i++) { const t = i / n; y[i] *= Math.pow(Math.sin(Math.PI * t), 1.4) * (0.8 + 0.2 * rnd()); }
    for (let i = 0; i < n; i++) { st[0][i] += y[i] * 0.7 * (1 - i / n); st[1][i] += y[i] * 0.7 * (i / n); } }, { room: 0.5, wet: 0.1 }); },
  /* a page or a note turns over (The Case Files: a clue is found) */
  'game-sfx-page': () => { seed = 163; return render(0.6, st => { const n = Math.ceil(0.3 * SR), y = bandpass(noise(n), i => 2500 + 2000 * i / n, 0.9);
    for (let i = 0; i < n; i++) { const t = i / n; y[i] *= Math.sin(Math.PI * t) * (0.4 + 0.6 * Math.abs(Math.sin(TAU * 9 * t))); } add(st, y, 0, 0.6, 0.1); }, { room: 0.4, wet: 0.08 }); },
  /* a brass click (a telescope or a dial settles on a target: The Star Chart) */
  'game-sfx-click': () => { seed = 167; return render(0.5, st => { add(st, clank(NOTE('E5'), 0.015), 0, 0.5, 0); add(st, mallet(NOTE('B6'), { dur: 0.3, decay: 0.08, modes: [[1, 1, 1], [2.7, 0.3, 2]] }), 0.005, 0.12, 0); }, { room: 0.5, wet: 0.12 }); }
};
/* ---------- SHARED-AUDIO (Meir 2026-12-25 12:01 list): the cues the library did not have. Loops are seamless (exact cycles + a crossfade, no
   reverb tail), mono, and pitched by the player (GKIT.loop(name).set(level): acceleration is the same loop played faster). */
function seamless(P, xf, make) {   /* render P + xf seconds, then fold the extra tail over the start so the end flows into the beginning */
  const n = Math.round(P * SR), m = Math.round(xf * SR), st = buf(P + xf + 0.01); make(st); const out = [new Float32Array(n), new Float32Array(n)];
  for (let c = 0; c < 2; c++) for (let i = 0; i < n; i++) { const w = i < m ? i / m : 1; out[c][i] = st[c][i] * w + (i < m ? st[c][n + i] * (1 - w) : 0); }
  return out; }
const LOOPS = {
  /* an engine / propeller hum at idle (the flight, the moto, any vehicle): 55 Hz with its harmonics, cylinder pulses at 13.5 Hz, a breath of air */
  'game-loop-engine': () => { seed = 211; return seamless(2.0, 0.25, st => { const n = st[0].length, nz = bandpass(noise(n), 420, 0.8);
    for (let i = 0; i < n; i++) { const t = i / SR, pulse = 0.72 + 0.28 * Math.pow(0.5 + 0.5 * Math.sin(TAU * 13.5 * t), 3);
      let v = 0; [[1, 1], [2, 0.55], [3, 0.32], [4, 0.2], [6, 0.08]].forEach(([h, g]) => { v += g * Math.sin(TAU * 55 * h * t + h * 0.7); });
      v = Math.tanh(v * 0.9) * pulse * 0.7 + nz[i] * 0.22 * pulse; st[0][i] += v; st[1][i] += v; }
    const lp = lowpass(st[0], 1600, 0.7); st[0].set(lp); st[1].set(lp); }); },
  /* air rushing past (flight, ski, a fast slide): soft wide noise that swells once every 3 s */
  'game-loop-air': () => { seed = 223; return seamless(3.0, 0.4, st => { const n = st[0].length;
    const a = bandpass(noise(n), i => 700 + 500 * Math.sin(TAU * (i / SR) / 3), 0.6), b = lowpass(noise(n), 2400, 0.6);
    for (let i = 0; i < n; i++) { const t = i / SR, sw = 0.75 + 0.25 * Math.sin(TAU * t / 3 + 1.1); st[0][i] += (a[i] * 0.8 + b[i] * 0.25) * sw; st[1][i] += (a[i] * 0.7 + b[i] * 0.3) * sw; } }); }
};
Object.assign(SHOT, {
  /* a boost (a turbo gate, a power-up he earned): a rising rush of air and a tone that climbs into a bright chord */
  'game-sfx-boost': () => { seed = 229; return render(1.3, st => { const n = Math.ceil(0.8 * SR), y = bandpass(noise(n), i => 500 + 3800 * Math.pow(i / n, 1.6), 1.1); let ph = 0;
    for (let i = 0; i < n; i++) { const t = i / n, f = 220 * Math.pow(4, t); ph += f / SR; y[i] = y[i] * Math.pow(t, 0.8) * (1 - Math.pow(t, 8)) * 0.8 + 0.25 * Math.sin(TAU * ph) * t * (1 - Math.pow(t, 6)); }
    add(st, y, 0, 0.8, 0); ['A5', 'C#6', 'E6'].forEach((m, k) => add(st, mallet(NOTE(m), { dur: 0.6, decay: 0.25 }), 0.72 + k * 0.02, 0.14, -0.2 + k * 0.2)); }, { room: 0.6, wet: 0.16 }); },
  /* a big arcade burst (a combo, a boss beaten): a deep boom, a bright crack, a fast run up of bells */
  'game-sfx-burst': () => { seed = 233; return render(1.8, st => { add(st, tom(NOTE('A1'), { decay: 0.35 }), 0, 0.9, 0);
    const n = Math.ceil(0.35 * SR), c = highpass(noise(n), 1500); for (let i = 0; i < n; i++) c[i] *= Math.exp(-i / SR / 0.06); add(st, c, 0, 0.45, 0);
    ['A4', 'C#5', 'E5', 'A5', 'C#6', 'E6', 'A6'].forEach((m, k) => add(st, mallet(NOTE(m), { dur: 0.9, decay: 0.3 }), 0.06 + k * 0.045, 0.16, -0.6 + k * 0.2));
    add(st, strings(NOTE('A3'), 0.6, { att: 0.05, rel: 0.8 }), 0.05, 0.18, 0); }, { room: 0.82, wet: 0.3 }); }
});
/* a metal clank: a noisy strike and a few inharmonic rings (lever, rails, couplings) */
function clank(m, decay) { const n = Math.ceil(0.4 * SR), y = new Float32Array(n), nz = bandpass(noise(n), mtof(m) * 3, 1.2); const f = mtof(m), modes = [[1, 1], [2.41, 0.5], [3.93, 0.3], [5.6, 0.15]];
  for (let i = 0; i < n; i++) { const t = i / SR; let s = 0; for (const [r, g] of modes) s += g * Math.sin(TAU * f * r * t); y[i] = (0.6 * s * Math.exp(-t / (decay * 2.5)) + 0.8 * nz[i] * Math.exp(-t / decay)) * Math.min(1, t / 0.001); }
  return y; }
function stoneMono(up) { const n = Math.ceil(0.5 * SR), y = new Float32Array(n), nz = lowpass(noise(n), 2500); const f0 = mtof(NOTE('D2') + up);
  let ph = 0; for (let i = 0; i < n; i++) { const t = i / SR; ph += f0 * (1 + 0.8 * Math.exp(-t / 0.02)) / SR; y[i] = 0.9 * Math.sin(TAU * ph) * Math.exp(-t / 0.09) + 0.5 * nz[i] * Math.exp(-t / 0.012); }
  const ring = mallet(NOTE('D5') + up, { dur: 0.5, decay: 0.12, modes: [[1, 1, 1], [2.4, 0.3, 2]] }); for (let i = 0; i < ring.length && i < n; i++) y[i] += 0.12 * ring[i]; return y; }
function stone(up) { seed = 79 + up; return render(0.9, st => add(st, stoneMono(up), 0, 1, 0), { room: 0.6, wet: 0.14 }); }

/* ---------- main ---------- */
if (require.main === module) {
  const out = process.argv[2] && !/^game-/.test(process.argv[2]) ? process.argv[2] : fs.mkdtempSync(path.join(os.tmpdir(), 'game-sounds-'));
  const only = process.argv.slice(2).filter(a => /^game-/.test(a));
  const ffmpeg = (() => { try { cp.execSync('ffmpeg -version', { stdio: 'ignore' }); return true; } catch (e) { return false; } })();
  const lib = path.join(__dirname, '..', '..', 'art', 'sounds');
  for (const [id, make] of Object.entries(Object.assign({}, MUSIC, SHOT, LOOPS))) { if (only.length && only.indexOf(id) < 0) continue;
    const music = id in MUSIC, isLoop = id in LOOPS; let st = make(); st = normalize(st, music ? 0.6 : isLoop ? 0.7 : 0.85); if (!music && !isLoop) fadeEdges(st, 0, 0.05);   /* a loop keeps its edges: they meet */
    const w = path.join(out, id + '.wav'); wav(w, st);
    if (ffmpeg) {   /* music: stereo, modest bitrate (it loads only when a game opens); one-shots: mono is plenty */
      const ac = music ? '-ac 2' : '-ac 1', q = music ? ['-q:a 2', '-b:a 96k'] : ['-q:a 3', '-b:a 80k'];
      cp.execSync(`ffmpeg -y -loglevel error -i "${w}" ${ac} -c:a libvorbis ${q[0]} "${path.join(lib, id + '.ogg')}"`);
      cp.execSync(`ffmpeg -y -loglevel error -i "${w}" ${ac} -c:a libmp3lame ${q[1]} "${path.join(lib, id + '.mp3')}"`); }
    console.log(id, (st[0].length / SR).toFixed(1) + 's', ffmpeg ? 'ogg+mp3' : 'wav only (no ffmpeg)'); }
  console.log('wav files in', out);
}
module.exports = { MUSIC, SHOT, LOOPS, lib: { SR, TAU, rnd, setSeed: s => { seed = s; }, mtof, NOTE, buf, add, env, lowpass, bandpass, highpass, onepole, noise, mul, strings, pluck, mallet, flute, pad, wind, reverb, normalize, fadeEdges, wav, clank } };   /* lib: the instruments, shared with tools/royal-road/sounds.js */
