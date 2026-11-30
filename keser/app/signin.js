/* HER SIGN-IN: four digits; the right code goes straight into her 3D world, where she chooses קודש, Timeline or General Studies.
   Until the girls' records are built (keser/STAFF-PROMPT.md: a separate girls' database, M. Heinemann 2026-11-26), the only code is the
   practice code 1234 and nothing is sent anywhere. The tests read the KSIGN object. */
const $ = id => document.getElementById(id);
const PRACTICE = '1234', S = { code: '', tries: 0, open: false };
const keys = $('keys');
['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back'].forEach(k => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'key' + (k.length > 1 ? ' fn' : ''); b.dataset.k = k;
  b.textContent = k === 'clear' ? 'Clear' : k === 'back' ? '⌫' : k; if (k === 'back') b.setAttribute('aria-label', 'Delete');
  b.onclick = () => press(k); keys.appendChild(b); });
/* A CHIME FOR EVERY NUMBER (M. Heinemann 2026-11-30: "put sound in for when I put in my code ... for each different number to be like a different chime").
   Each key rings its own soft bell note, climbing a gentle scale from 1 to 9 and 0; Delete and Clear ring softly downward; the right code plays
   a happy little run of notes before she goes in; a wrong code plays a gentle low "try again". The sound button in her world turns it off for here too. */
let ac = null;
const soundOn = () => { try { return localStorage.getItem('keser.sound') !== '0'; } catch (e) { return true; } };
const NOTE = { '1': 0, '2': 2, '3': 4, '4': 7, '5': 9, '6': 12, '7': 14, '8': 16, '9': 19, '0': 21 };
function bell(semi, when, vol) {
  if (!soundOn()) return;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime + (when || 0), f = 659.25 * Math.pow(2, semi / 12), out = ac.createGain();
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(vol || 0.08, t + 0.006); out.gain.exponentialRampToValueAtTime(0.0001, t + 1.2); out.connect(ac.destination);
    [[1, 1], [2.003, 0.3], [3.01, 0.1], [4.2, 0.04]].forEach(([m, g]) => { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = f * m; og.gain.value = g; o.connect(og).connect(out); o.start(t); o.stop(t + 1.25); });
  } catch (e) {}
}
const sound = {
  key: k => bell(NOTE[k]),
  back: () => bell(-5, 0, 0.05),
  clear: () => { bell(-3, 0, 0.05); bell(-8, 0.09, 0.04); },
  right: () => [0, 4, 7, 12, 16, 19].forEach((n, i) => bell(n, i * 0.085, 0.07)),
  wrong: () => { bell(-10, 0, 0.06); bell(-14, 0.16, 0.05); },
};
function show() { [...$('dots').children].forEach((d, i) => d.classList.toggle('on', i < S.code.length)); }
function press(k) {
  if (S.open) return;
  if (k === 'clear') { S.code = ''; sound.clear(); } else if (k === 'back') { S.code = S.code.slice(0, -1); sound.back(); } else if (S.code.length < 4) { S.code += k; sound.key(k); }
  show();
  if (S.code.length === 4) {
    if (S.code === PRACTICE) { S.open = true; $('msg').textContent = 'Welcome!'; setTimeout(sound.right, 120); setTimeout(() => { location.href = 'world.html'; }, 900); }   /* time for the happy notes to ring */
    else { S.tries++; setTimeout(sound.wrong, 120); const p = $('pad'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); $('msg').textContent = 'That code is not right. Try again.';
      setTimeout(() => { S.code = ''; show(); }, 400); }
  }
}
addEventListener('keydown', e => { if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('back'); });
window.KSIGN = { state: S, press, practice: PRACTICE, notes: NOTE };
