// The Shining Shul sounds: the shared sound engine of Midbar 3D (tools/midbar-3d/src/audio.js) with this game's own room sounds on top,
// all made in code. No music while davening (only the room). Hebrew is NEVER made here: the chazzan's brachos are only the rebbe's recordings
// (clips shul-w1-b1 ... b6), played when the app hands them in.
import { AU } from '../../midbar-3d/src/audio.js';

export const SX = {
  door() { AU.creak(); },
  step(k) { AU.footstep(k); },
  page() { AU.noise(0.25, 'bandpass', 3000, 5000, 0.05); AU.noise(0.18, 'highpass', 5000, 8000, 0.03, 0.12); },
  light(k) { const b = Math.pow(2, Math.min(k, 8) / 12); [523, 784, 1047].forEach((f, i) => AU.tone(f * b, i * 0.07, 0.7, 0.09 - i * 0.02)); },   // a lamp lights: a soft rising chord
  hush() { AU.noise(1.2, 'lowpass', 600, 200, 0.05); AU.tone(196, 0, 1.0, 0.05); },   // the gold pause: a soft hush, never a buzzer
  count(n) { AU.tone(660 + n * 30, 0, 0.18, 0.08, 'triangle'); },
  ten() { AU.fanfare(); },
  word() { AU.tone(1400, 0, 0.03, 0.012); },
  blaze() { AU.blaze(); AU.noise(2.2, 'highpass', 3000, 9000, 0.04, 0.2); },
  tap() { AU.click(); },
};
export { AU };
