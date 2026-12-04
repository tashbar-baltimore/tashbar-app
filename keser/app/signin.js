/* HER SIGN-IN (M. Heinemann 2026-11-30: "Can the girls create their own sign-in codes? ... first name and their last name and what sign-in code
   ... so they could each choose their own." She chose: the girl starts right away and a teacher OKs her; a code of 4 numbers).
   Three ways in, one screen:
   - SIGN IN: her first name, her last name and her 4-number code (the code alone opens nothing);
   - NEW HERE: her first name, last name and grade, then 4 numbers she chooses, then the same 4 again; she is in at once and shows on the
     staff page under "New girls" until a teacher OKs her;
   - A CODE FROM MY TEACHER: the 6-number code the staff page makes.
   The practice code 1234 (names left empty) works only on a look link or a test page, and saves nothing. The tests read the KSIGN object. */
const $ = id => document.getElementById(id);
const PRACTICE = '1234', OWN = 4, TEACHER = 6, GRADES = ['K', '1', '2', '3', '4', '5', '6', '7', '8'];
/* Opt-in mock-up for look links and local tests. It must never change the live sign-in or send a real code from a look link. */
const CODE_ONLY_PREVIEW = !!window.KGIRL && KGIRL.practice() && new URLSearchParams(location.search).get('code-only') === '1';
const CODE_ONLY_DEMO = '123456';
const LOCAL_TEST_BACKEND = /^(localhost|127\.)/.test(location.hostname) && !!window.KESER_API;
const S = { mode: 'in', code: '', first: '', grade: '', house: '', tries: 0, open: false, busy: false };
/* the house names in Hebrew with nekudos (M. Heinemann 2026-11-30) */
const HOUSES = [['torah', 'Keser Torah', '#6E1428', 'כֶּתֶר תּוֹרָה'], ['malchus', 'Keser Malchus', '#1E3F8F', 'כֶּתֶר מַלְכוּת'], ['kehuna', 'Keser Kehuna', '#155E3C', 'כֶּתֶר כְּהֻנָּה']];
const keys = $('keys');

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

['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back'].forEach(k => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'key' + (k.length > 1 ? ' fn' : ''); b.dataset.k = k;
  b.textContent = k === 'clear' ? 'Clear' : k === 'back' ? '⌫' : k; if (k === 'back') b.setAttribute('aria-label', 'Delete');
  b.onclick = () => press(k); keys.appendChild(b); });
GRADES.forEach(g => { const b = document.createElement('button'); b.type = 'button'; b.textContent = g; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', g === 'K' ? 'Kindergarten' : 'Grade ' + g);
  b.onclick = () => { S.grade = g; [...$('grades').children].forEach(x => x.setAttribute('aria-pressed', String(x === b))); bell(NOTE[g === 'K' ? '1' : g] || 0, 0, 0.05); }; $('grades').appendChild(b); });

HOUSES.forEach(([k, n, c, he], i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.h = k; b.style.setProperty('--c', c); b.setAttribute('aria-pressed', 'false');
  b.innerHTML = '<span lang="he" dir="rtl">' + he + '</span>'; b.setAttribute('aria-label', n);
  b.onclick = () => { S.house = k; [...$('houses').children].forEach(x => x.setAttribute('aria-pressed', String(x === b))); bell([0, 4, 7][i] + 12, 0, 0.06); }; $('houses').appendChild(b); });
const need = () => S.mode === 'teacher' ? TEACHER : OWN;
const say = (m, bad) => { $('msg').textContent = m || ''; $('msg').classList.toggle('bad', !!bad); };
function show() {
  const d = $('dots'); if (d.children.length !== need()) d.innerHTML = '<i></i>'.repeat(need());
  [...d.children].forEach((x, i) => x.classList.toggle('on', i < S.code.length));
}
function setMode(m) {
  S.mode = m; S.code = ''; S.first = ''; S.busy = false;
  $('title').textContent = m === 'in' ? 'Sign in' : m === 'teacher' ? 'Code from my teacher' : 'Make my sign-in';
  $('names').hidden = m === 'teacher'; $('grades').hidden = m !== 'new'; $('houses').hidden = m !== 'new';
  $('pad').classList.toggle('small', m !== 'in');
  $('ask').textContent = m === 'in' ? 'My code' : m === 'teacher' ? 'The 6 numbers my teacher gave me' : 'Choose 4 numbers for my code';
  $('toNew').hidden = m === 'new'; $('toIn').hidden = m === 'in'; $('toTeacher').hidden = m === 'teacher';
  say(m === 'in' && window.KGIRL && KGIRL.practice() ? 'Practice code: 1234' : m === 'new' ? 'Remember your 4 numbers!' : '');
  if (CODE_ONLY_PREVIEW) {
    $('title').textContent = 'Sign in';
    $('pad').classList.remove('small');
    $('toNew').hidden = $('toIn').hidden = $('toTeacher').hidden = true;
    $('ask').textContent = 'Enter your 6-digit code';
    if (!LOCAL_TEST_BACKEND) say('Preview only. Try 123456.');
  }
  show();
}
$('toNew').onclick = () => setMode('new'); $('toIn').onclick = () => setMode('in'); $('toTeacher').onclick = () => setMode('teacher');

function nope(m) {
  S.tries++; S.busy = false; setTimeout(sound.wrong, 120); const p = $('pad'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); say(m, true);
  setTimeout(() => { S.code = ''; show(); }, 400);
}
function goIn(me) {
  S.open = true; say(me && me.first ? 'Welcome, ' + me.first + '!' : 'Welcome!'); setTimeout(sound.right, 120);
  setTimeout(() => { location.href = 'world.html'; }, 900);   /* time for the happy notes to ring */
}
const names = () => ({ first: $('first').value.trim(), last: $('last').value.trim() });
function whole() {
  const code = S.code, K = window.KGIRL;
  if (CODE_ONLY_PREVIEW && !LOCAL_TEST_BACKEND) {
    return code === CODE_ONLY_DEMO ? goIn(null) : nope('That code did not open. For this preview, try 123456.');
  }
  if (S.mode === 'teacher') { S.busy = true; return K.codeSignIn(code).then(goIn, e => nope(e.message)); }
  const n = names();
  if (S.mode === 'in') {
    if (!n.first && !n.last && code === PRACTICE && K && K.practice()) return goIn(null);   /* look links and tests only */
    if (!n.first || !n.last) return nope('Type your first name and your last name.');
    S.busy = true; return K.nameSignIn(n.first, n.last, code).then(goIn, e => nope(e.message));
  }
  /* new here: choose 4 numbers, then the same 4 again */
  if (!n.first || !n.last) return nope('Type your first name and your last name.');
  if (!S.grade) return nope('Tap your grade.');
  if (!S.house) return nope('Tap your house.');
  if (!S.first) { S.first = code; S.code = ''; show(); $('ask').textContent = 'Type the same 4 numbers again'; say('One more time, to be sure.'); return; }
  if (S.first !== code) { S.first = ''; $('ask').textContent = 'Choose 4 numbers for my code'; return nope('Those were not the same. Choose your 4 numbers again.'); }
  S.busy = true; return K.signUp({ first: n.first, last: n.last, grade: S.grade, house: S.house, code }).then(goIn, e => { S.first = ''; $('ask').textContent = 'Choose 4 numbers for my code'; nope(e.message); });
}
function press(k) {
  if (S.open || S.busy) return;
  if (k === 'clear') { S.code = ''; sound.clear(); } else if (k === 'back') { S.code = S.code.slice(0, -1); sound.back(); } else if (S.code.length < need()) { S.code += k; sound.key(k); }
  show();
  if (S.code.length === need()) whole();
}
addEventListener('keydown', e => { if (e.target && e.target.tagName === 'INPUT') { if (e.key === 'Enter') { e.preventDefault(); const nx = e.target.id === 'first' ? $('last') : null; nx ? nx.focus() : e.target.blur(); } return; }
  if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('back'); });
setMode(CODE_ONLY_PREVIEW ? 'teacher' : 'in');
window.KSIGN = { state: S, press, practice: PRACTICE, notes: NOTE, setMode };
