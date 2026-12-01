// Morning Express sounds: the shared sound engine of Midbar 3D (tools/midbar-3d/src/audio.js: tones, noise, chimes, clips, music)
// with this game's own sounds on top (chug, whistle, switch, coupling, buffer stop, brakes) and its own tune. All made in code.
// Hebrew is NEVER made here: only the rebbe's recordings (clips), when they exist.
import { AU } from '../../midbar-3d/src/audio.js';

/* this game's tune: a steady chug in a gentle minor-to-major lift, slower and warmer than the desert */
AU.TUNES.MX = { base: 110, beat: 0.46, sc: [0, 3, 7, 10, 12, 10, 7, 5], ch: [0, 8, 3, 10] };
AU.TUNES.MXT = { base: 130.8, beat: 0.36, sc: [0, 4, 7, 11, 12, 14, 12, 7], ch: [0, 5, 9, 7] };   // the trestle at sunrise

export const SX = {
  chugAt: 0,
  /* one chug of the engine: a puff of low noise; called by the game in time with the wheels */
  chug(k, speed) { AU.noise(0.13, 'lowpass', 900 + (k % 2) * 300, 220, 0.05 + speed * 0.05); if (k % 4 === 0) AU.tone(70, 0, 0.08, 0.06, 'triangle'); },
  whistle() { if (!AU.ctx) return; [587, 740, 880].forEach((f) => { const c = AU.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f * 0.97, t); o.frequency.linearRampToValueAtTime(f, t + 0.08);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 0.06); g.gain.setValueAtTime(0.035, t + 0.7); g.gain.exponentialRampToValueAtTime(0.0005, t + 1.0); o.connect(g); g.connect(AU.fx); o.start(t); o.stop(t + 1.05); });
    AU.noise(1.0, 'bandpass', 2500, 2200, 0.03); },
  switchOver() { AU.tone(180, 0, 0.12, 0.2, 'square'); AU.noise(0.15, 'bandpass', 1400, 600, 0.12); AU.tone(240, 0.12, 0.1, 0.12, 'square'); },
  couple() { AU.tone(140, 0, 0.1, 0.25, 'square'); AU.noise(0.12, 'bandpass', 3000, 1800, 0.12); AU.chime(); },
  bump() { AU.thud(); AU.noise(0.9, 'highpass', 2500, 6000, 0.08, 0.05); },   // the buffer stop: a soft thud and snow sliding (never a buzzer)
  brake() { AU.noise(0.8, 'highpass', 4000, 8000, 0.08); },
  lantern(k) { const b = Math.pow(2, Math.min(k, 12) / 12); [660, 990, 1320].forEach((f, i) => AU.tone(f * b, i * 0.04, 0.4, 0.12 - i * 0.03)); },
  bell() { [1568, 2093].forEach((f, i) => AU.tone(f, i * 0.02, 1.2, 0.08)); },
  sunrise() { AU.fanfare(); },
};
export { AU };
