#!/usr/bin/env node
/* 2.0 ROYAL ROAD, Lane 5 (docs/world-home/SOUND.md): the palace's sounds, made in code (synthesis only, no samples), so the school owns them.
   Run:  node tools/royal-road/sounds.js [outDir] [only-id ...]
   Writes <id>.wav into outDir (default: a temp folder), then, with ffmpeg, art/sounds/<id>.ogg and art/sounds/<id>.mp3.
   The feel: gold, wood, marble, water and birds. Short, warm and soft; nothing beeps. The same seed gives the same file.
   Instruments come from tools/game-art/sounds.js (lib). Loops are seamless: events wrap around the end, and the reverb is
   run over two copies with the second kept, so the tail of the end flows into the start. */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const L = require('../game-art/sounds.js').lib;
const { SR, TAU, rnd, setSeed, NOTE, mtof, buf, add, env, lowpass, bandpass, highpass, onepole, noise, mul, strings, pluck, mallet, pad, reverb, normalize, fadeEdges, wav } = L;

/* ---------- small makers ---------- */
function render(sec, fn, rv) { const st = buf(sec); fn(st); return rv === false ? st : reverb(st, rv || { room: 0.8, wet: 0.25 }); }
function loopRender(sec, fn, rv) {   /* seamless loop: fn adds with wrap-around; reverb over two copies, keep the second */
  const st = buf(sec); fn(st); const n = st[0].length, two = [new Float32Array(2 * n), new Float32Array(2 * n)];
  for (let c = 0; c < 2; c++) { two[c].set(st[c], 0); two[c].set(st[c], n); }
  const r = reverb(two, rv || { room: 0.85, wet: 0.3 }); return [r[0].slice(n), r[1].slice(n)]; }
const BELL = [[1, 1, 1], [2.32, 0.45, 1.7], [4.25, 0.22, 3], [6.8, 0.1, 5]];
const COIN = [[1, 1, 1], [2.76, 0.45, 1.8], [5.4, 0.16, 3.5]];
const WOOD = [[1, 1, 1], [3.93, 0.25, 4], [9.6, 0.08, 8]];
function bird(o) {   /* one bird phrase: a few quick sweeping chirps */
  o = o || {}; const notes = o.notes || (3 + Math.floor(rnd() * 4)), base = o.base || (2600 + rnd() * 1800);
  const parts = []; let t = 0;
  for (let k = 0; k < notes; k++) { const len = 0.045 + rnd() * 0.06, f0 = base * (0.85 + rnd() * 0.35), f1 = f0 * (rnd() < 0.5 ? 1.35 : 0.72);
    const n = Math.ceil(len * SR), y = new Float32Array(n); let ph = 0;
    for (let i = 0; i < n; i++) { const u = i / n, f = f0 + (f1 - f0) * u + 180 * Math.sin(TAU * 38 * i / SR); ph += f / SR; y[i] = Math.sin(TAU * ph) * Math.sin(Math.PI * u) ** 1.5; }
    parts.push([y, t]); t += len + 0.025 + rnd() * 0.07; }
  const out = new Float32Array(Math.ceil((t + 0.05) * SR)); for (const [y, at] of parts) { const o2 = Math.round(at * SR); for (let i = 0; i < y.length; i++) out[o2 + i] += y[i]; }
  return out; }
function creak(sec, o) {   /* wood stick-slip: an impulse train whose rate wanders, through the door's wooden body */
  o = o || {}; const n = Math.ceil(sec * SR), y = new Float32Array(n); let ph = 0;
  for (let i = 0; i < n; i++) { const u = i / n, rate = (o.lo || 38) + (o.hi || 70) * (0.5 + 0.5 * Math.sin(TAU * (u * 1.7 + 0.2))) + 12 * Math.sin(TAU * 9 * i / SR);
    ph += rate / SR; if (ph >= 1) { ph -= 1; y[i] = 0.6 + rnd() * 0.4; } }
  let w = bandpass(y, 320, 6), w2 = bandpass(y, 760, 5), w3 = bandpass(y, 1500, 4);
  const out = new Float32Array(n); for (let i = 0; i < n; i++) { const u = i / n; out[i] = (w[i] + 0.7 * w2[i] + 0.35 * w3[i]) * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.7; }
  return lowpass(out, 3000, 0.7); }
function marbleStep(v) {   /* heel click on stone with a little body */
  const n = Math.ceil(0.25 * SR), nz = bandpass(noise(n), 1500 + v * 250, 1.6), lo = lowpass(noise(n), 400, 0.8), y = new Float32Array(n), f0 = 150 + v * 18; let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += f0 / SR; y[i] = (0.9 * nz[i] * Math.exp(-t / 0.006) + 0.6 * lo[i] * Math.exp(-t / 0.02) + 0.45 * Math.sin(TAU * ph) * Math.exp(-t / 0.03)) * Math.min(1, t / 0.0015); }
  return onepole(y, 0.45); }
function gravelStep(v) {   /* many small stones shifting under a shoe */
  const n = Math.ceil(0.32 * SR), y = new Float32Array(n);
  for (let g = 0; g < 70; g++) { const at = Math.floor(Math.pow(rnd(), 1.6) * 0.2 * SR), len = Math.ceil((0.002 + rnd() * 0.006) * SR), amp = (0.3 + rnd() * 0.7) * (1 - at / (0.24 * SR));
    for (let i = 0; i < len && at + i < n; i++) y[at + i] += amp * (rnd() * 2 - 1) * (1 - i / len); }
  const hi = bandpass(y, 2000 + v * 300, 0.9), body = lowpass(y, 600, 0.7), out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = 0.7 * hi[i] + 0.7 * body[i];
  return onepole(out, 0.4); }
function fold(y, n) {   /* make a continuous layer loop: y is n + xf long; its tail is crossfaded into its head */
  const xf = y.length - n, out = y.slice(0, n); for (let i = 0; i < xf; i++) { const u = i / xf; out[i] = out[i] * Math.sin(u * Math.PI / 2) + y[n + i] * Math.cos(u * Math.PI / 2); } return out; }
function fountain(n0, period) {   /* a fountain: soft wide water noise, slowly breathing (period divides the loop), with droplets */
  const n = n0 + SR, nz = noise(n), sec = n0 / SR;
  const a = bandpass(nz, i => 1700 + 500 * Math.sin(TAU * i / SR / period), 0.7), b = lowpass(noise(n), 900, 0.6), y = new Float32Array(n);
  for (let i = 0; i < n; i++) y[i] = 0.55 * a[i] + 0.35 * b[i];
  for (let k = 0; k < sec * 9; k++) { const at = Math.floor(rnd() * n0), len = Math.ceil(0.03 * SR), f0 = 900 + rnd() * 1400; let ph = 0;
    for (let i = 0; i < len; i++) { const j = (at + i) % n, u = i / len; ph += f0 * (1 + 0.8 * u) / SR; y[j] += 0.18 * Math.sin(TAU * ph) * Math.sin(Math.PI * u); } }
  return fold(onepole(onepole(y, 0.35), 0.5), n0); }

/* ---------- the sounds ---------- */
const SHOT = {
  /* a gold coin pressed: a small clink (pitched up per digit in code) */
  'royal-coin-clink': () => { setSeed(201); return render(0.7, st => {
    const m = mallet(NOTE('D6'), { dur: 0.55, decay: 0.16, modes: COIN }), n = Math.ceil(0.02 * SR), c = bandpass(noise(n), 3200, 1.2);
    for (let i = 0; i < n; i++) m[i] += 0.25 * c[i] * (1 - i / n); add(st, onepole(m, 0.6), 0, 0.5, 0); }, { room: 0.6, wet: 0.16 }); },
  /* a spark lands on the jewel: a tiny bell */
  'royal-coin-ting': () => { setSeed(203); return render(1.0, st => { add(st, mallet(NOTE('A6'), { dur: 0.8, decay: 0.35, modes: BELL }), 0, 0.35, 0); }, { room: 0.75, wet: 0.25 }); },
  /* the right code: a harp run up into a bell chord over a soft string bed */
  'royal-code-right': () => { setSeed(207); return render(2.8, st => {
    ['D4', 'F#4', 'A4', 'D5', 'F#5', 'A5'].forEach((nm, k) => add(st, pluck(NOTE(nm), { dur: 1.6 }), k * 0.06, 0.3, -0.5 + k * 0.2));
    ['D6', 'F#6', 'A6'].forEach((nm, k) => add(st, mallet(NOTE(nm), { dur: 1.8, decay: 0.7, modes: BELL }), 0.4 + k * 0.03, 0.14, -0.3 + k * 0.3));
    ['D3', 'A3', 'F#4'].forEach((nm, k) => add(st, strings(NOTE(nm), 0.8, { att: 0.25, rel: 1.0, bright: 1600 }), 0.35, 0.12, -0.2 + k * 0.2)); }, { room: 0.85, wet: 0.32 }); },
  /* the gate opens and the camera flies in: a soft rush of air with a low string swell */
  'royal-gate-swell': () => { setSeed(211); return render(3.0, st => {
    const n = Math.ceil(2.2 * SR), air = lowpass(bandpass(noise(n), i => 300 + 1200 * Math.sin(Math.PI * i / n), 0.9), 2200);
    for (let i = 0; i < n; i++) air[i] *= Math.sin(Math.PI * i / n) ** 2; add(st, air, 0, 0.5, 0);
    ['D2', 'A2', 'D3', 'F#3'].forEach((nm, k) => add(st, strings(NOTE(nm), 1.2, { att: 0.7, rel: 1.0, bright: 1100 }), 0.1, 0.16, -0.3 + k * 0.2)); }, { room: 0.88, wet: 0.35 }); },
  'royal-step-marble-1': () => { setSeed(213); return render(0.6, st => add(st, marbleStep(0), 0, 1, -0.1), { room: 0.86, wet: 0.3 }); },
  'royal-step-marble-2': () => { setSeed(217); return render(0.6, st => add(st, marbleStep(1), 0, 1, 0.1), { room: 0.86, wet: 0.3 }); },
  'royal-step-gravel-1': () => { setSeed(219); return render(0.45, st => add(st, gravelStep(0), 0, 1, -0.1), { room: 0.4, wet: 0.08 }); },
  'royal-step-gravel-2': () => { setSeed(223); return render(0.45, st => add(st, gravelStep(1), 0, 1, 0.1), { room: 0.4, wet: 0.08 }); },
  /* he points at a door: one soft harp note (pitched per door in code) */
  'royal-door-point': () => { setSeed(227); return render(1.4, st => add(st, pluck(NOTE('D5'), { dur: 1.2, bright: 3800 }), 0, 0.5, 0), { room: 0.8, wet: 0.28 }); },
  /* the doors glow once, inviting: a soft harp glissando left to right */
  'royal-doors-invite': () => { setSeed(229); return render(2.4, st => {
    ['D5', 'E5', 'F#5', 'A5', 'B5', 'D6'].forEach((nm, k) => add(st, pluck(NOTE(nm), { dur: 1.3, bright: 4200 }), k * 0.11, 0.26, -0.8 + k * 0.32)); }, { room: 0.85, wet: 0.32 }); },
  /* a door opens: a deep wooden creak and a warm, short swell of strings */
  'royal-door-open': () => { setSeed(233); return render(2.6, st => {
    add(st, creak(0.9), 0, 0.55, -0.15);
    const n = Math.ceil(0.4 * SR), th = lowpass(noise(n), 180, 0.9); for (let i = 0; i < n; i++) th[i] *= Math.exp(-i / SR / 0.06); add(st, th, 0, 0.5, 0);
    ['D3', 'A3', 'D4', 'F#4'].forEach((nm, k) => add(st, strings(NOTE(nm), 0.7, { att: 0.3, rel: 0.9, bright: 1500 }), 0.45, 0.15, -0.3 + k * 0.2)); }, { room: 0.86, wet: 0.3 }); },
  /* he comes back out: a soft wooden close */
  'royal-door-close': () => { setSeed(239); return render(1.3, st => {
    add(st, creak(0.3, { lo: 50, hi: 40 }), 0, 0.3, 0.1);
    const n = Math.ceil(0.5 * SR), y = new Float32Array(n), lo = lowpass(noise(n), 300, 0.8); let ph = 0;
    for (let i = 0; i < n; i++) { const t = i / SR; ph += 90 * (1 + 0.5 * Math.exp(-t / 0.02)) / SR; y[i] = (0.8 * Math.sin(TAU * ph) + 0.6 * lo[i]) * Math.exp(-t / 0.08); }
    add(st, y, 0.26, 0.6, 0); }, { room: 0.75, wet: 0.22 }); },
  /* the Morning Door's light spills out: a warm shimmer */
  'royal-morning-light': () => { setSeed(241); return render(3.2, st => {
    ['D3', 'A3', 'F#4', 'A4'].forEach((nm, k) => add(st, pad(NOTE(nm), 1.0), 0, 0.1, -0.3 + k * 0.2));
    for (let k = 0; k < 10; k++) add(st, mallet(NOTE(['A5', 'D6', 'F#6', 'A6', 'E6'][k % 5]), { dur: 1.2, decay: 0.45, modes: BELL }), 0.3 + k * 0.12 + rnd() * 0.05, 0.08, rnd() * 1.4 - 0.7); }, { room: 0.88, wet: 0.38 }); },
  /* a gold "done" mark in My Learning: a bell and a soft pluck */
  'royal-done-mark': () => { setSeed(251); return render(1.8, st => {
    add(st, pluck(NOTE('A4'), { dur: 1.2 }), 0, 0.3, -0.15); add(st, pluck(NOTE('D5'), { dur: 1.2 }), 0.07, 0.3, 0.1);
    add(st, mallet(NOTE('D6'), { dur: 1.5, decay: 0.6, modes: BELL }), 0.1, 0.2, 0.1); }, { room: 0.8, wet: 0.28 }); },
  /* every core piece done, the garden glows: a warm chord with bells */
  'royal-garden-glow': () => { setSeed(257); return render(3.4, st => {
    ['D3', 'A3', 'D4', 'F#4', 'A4'].forEach((nm, k) => add(st, strings(NOTE(nm), 1.2, { att: 0.35, rel: 1.3, bright: 1800 }), 0, 0.12, -0.4 + k * 0.2));
    ['D6', 'F#6', 'A6', 'D7'].forEach((nm, k) => add(st, mallet(NOTE(nm), { dur: 1.8, decay: 0.7, modes: BELL }), 0.15 + k * 0.1, 0.13, -0.45 + k * 0.3)); }, { room: 0.88, wet: 0.35 }); },
  /* K-1 castle: lighter and brighter */
  'royal-k1-door': () => { setSeed(263); return render(1.4, st => {
    add(st, mallet(NOTE('G4'), { dur: 0.5, decay: 0.12, modes: WOOD }), 0, 0.45, -0.1); add(st, mallet(NOTE('D5'), { dur: 0.5, decay: 0.12, modes: WOOD }), 0.09, 0.4, 0.1);
    add(st, mallet(NOTE('G6'), { dur: 1.2, decay: 0.5, modes: BELL }), 0.2, 0.18, 0); }, { room: 0.7, wet: 0.22 }); },
  'royal-k1-stone': () => { setSeed(269); return render(1.1, st => add(st, mallet(NOTE('G5'), { dur: 0.9, decay: 0.4 }), 0, 0.5, 0), { room: 0.7, wet: 0.2 }); }
};
const LOOP = {
  /* in front of the doors: a fountain, birds now and then, a breath of wind */
  'royal-amb-garden': () => { setSeed(301); const sec = 24; return loopRender(sec, st => {
    const n = Math.ceil(sec * SR); add(st, fountain(n, sec / 3), 0, 0.22, -0.25);
    const w = fold(lowpass(bandpass(noise(n + SR), i => 380 + 260 * Math.sin(TAU * i / n * 2), 0.8), 1200), n); add(st, w, 0, 0.12, 0.2);
    let t = 0.6; while (t < sec) { add(st, bird(), t, 0.05 + rnd() * 0.04, rnd() * 1.6 - 0.8); t += 1.6 + rnd() * 3.2; } }, { room: 0.7, wet: 0.18 }); },
  /* inside a hall: a quiet harp and garden birds */
  'royal-amb-hall': () => { setSeed(307); const sec = 32; return loopRender(sec, st => {
    const chords = [['D4', 'F#4', 'A4', 'D5', 'E5'], ['G3', 'B3', 'D4', 'G4', 'A4'], ['B3', 'D4', 'F#4', 'B4', 'A4'], ['A3', 'C#4', 'E4', 'A4', 'B4']];
    chords.forEach((ch, c) => { const t0 = c * 8; add(st, pluck(NOTE(ch[0]) - 12, { dur: 3 }), t0, 0.2, -0.2);
      let t = t0 + 0.3; while (t < t0 + 7.6) { add(st, pluck(NOTE(ch[Math.floor(rnd() * ch.length)]) + (rnd() < 0.25 ? 12 : 0), { dur: 2.2, bright: 3600 }), t, 0.1 + rnd() * 0.05, rnd() * 1.2 - 0.6); t += 0.55 + rnd() * 0.9; } });
    let t = 1.3; while (t < sec) { add(st, bird(), t, 0.035 + rnd() * 0.03, rnd() * 1.6 - 0.8); t += 2.5 + rnd() * 4; } }, { room: 0.88, wet: 0.36 }); },
  /* the K-1 castle garden: brighter birds and a soft music box (an original tune) */
  'royal-amb-k1': () => { setSeed(311); const sec = 24; return loopRender(sec, st => {
    const tune = ['G5', 'B5', 'D6', 'B5', 'C6', 'A5', 'B5', 'G5', 'A5', 'B5', 'C6', 'E6', 'D6', 'B5', 'A5', '-', 'G5', 'B5', 'D6', 'G6', 'E6', 'C6', 'D6', 'B5', 'C6', 'A5', 'F#5', 'A5', 'G5', '-', '-', '-'];
    tune.forEach((nm, k) => { if (nm !== '-') add(st, mallet(NOTE(nm), { dur: 1.6, decay: 0.6, modes: BELL }), k * 0.75, 0.09, -0.2 + 0.4 * (k % 2)); });
    ['G3', 'C4', 'D4', 'G3'].forEach((nm, k) => add(st, mallet(NOTE(nm), { dur: 3, decay: 1.0, modes: BELL }), k * 6, 0.07, 0));
    let t = 0.9; while (t < sec) { add(st, bird({ base: 3200 + rnd() * 1600 }), t, 0.05 + rnd() * 0.04, rnd() * 1.6 - 0.8); t += 1.8 + rnd() * 2.6; } }, { room: 0.75, wet: 0.25 }); }
};

if (require.main === module) {
  const out = process.argv[2] && !/^royal-/.test(process.argv[2]) ? process.argv[2] : fs.mkdtempSync(path.join(os.tmpdir(), 'royal-sounds-'));
  const only = process.argv.slice(2).filter(a => /^royal-/.test(a));
  const ffmpeg = (() => { try { cp.execSync('ffmpeg -version', { stdio: 'ignore' }); return true; } catch (e) { return false; } })();
  const lib = path.join(__dirname, '..', '..', 'art', 'sounds');
  for (const [id, make] of Object.entries(Object.assign({}, SHOT, LOOP))) { if (only.length && only.indexOf(id) < 0) continue;
    const loop = id in LOOP; let st = make(); st = normalize(st, loop ? 0.5 : 0.85); if (!loop) fadeEdges(st, 0.002, 0.05);
    const w = path.join(out, id + '.wav'); wav(w, st);
    if (ffmpeg) {   /* loops: stereo, modest bitrate (they load only after his first tap); one-shots: mono is plenty */
      const ac = loop ? '-ac 2' : '-ac 1', q = loop ? ['-q:a 1', '-b:a 80k'] : ['-q:a 3', '-b:a 80k'];
      cp.execSync(`ffmpeg -y -loglevel error -i "${w}" ${ac} -c:a libvorbis ${q[0]} "${path.join(lib, id + '.ogg')}"`);
      cp.execSync(`ffmpeg -y -loglevel error -i "${w}" ${ac} -c:a libmp3lame ${q[1]} "${path.join(lib, id + '.mp3')}"`); }
    console.log(id, (st[0].length / SR).toFixed(1) + 's', ffmpeg ? 'ogg+mp3' : 'wav only (no ffmpeg)'); }
  console.log('wav files in', out);
}
module.exports = { SHOT, LOOP };
