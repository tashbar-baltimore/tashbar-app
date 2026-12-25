/* Quiz Showdown — a quiz show for the whole class on any topic.
   Games ("boards") come from boards/*.js, from the Game Maker (maker.js) or from a game file.
   The teacher runs it: a team answers out loud, the teacher shows the answer and taps RIGHT or WRONG. */
(function(){
'use strict';
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const R = window.R || (p => p);               // the one-file build turns a path into the file itself
const app = $('#app'), ov = $('#ov');
const COLORS = ['#ff5a5f','#3fa7ff','#ffd23f','#5ee07a','#c77dff','#ff9f43'];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* G-QS-FIX (REV-QUIZ-SHOW MUST 2, 2026-12-25): the show keeps POINTS, never dollars. 2.0 money is real and only the server sets it (HoS 12-20),
   so a class show must not pay out '$1,100' next to the money jar. The name money() stays: it is the one place for squares, scores and bets. */
const money = n => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-US');
const pts = n => money(n) + (Math.abs(n) === 1 ? ' point' : ' points');
const wait = ms => new Promise(r => setTimeout(r, ms));
const focusBtn = sel => setTimeout(() => { const b = $(sel); if (b) b.focus(); }, 60);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const THEMES = [
  {id:'forest',  name:'Forest Trail', sw:['#1f7a50','#93602e','#ffcc4d']},
  {id:'studio',  name:'TV Studio',    sw:['#ff3d9a','#3d2bd9','#ffe14d']},
  {id:'space',   name:'Outer Space',  sw:['#0b1f45','#2f6fb3','#5fd3ff']},
  {id:'stadium', name:'Stadium',      sw:['#c8102e','#1b1b1b','#ff9e1a']},
  {id:'scroll',  name:'Gold Scroll',  sw:['#20366b','#e8d29b','#6b2d0b']}
];
const MUSIC = {
  gameshow:{name:'Game Show',  emoji:'🎺', board:'mus-gameshow-board', think:'mus-gameshow-think', win:'mus-win-epic'},
  rock:    {name:'Rock Arena', emoji:'🎸', board:'mus-rock-board',     think:'mus-rock-think',     win:'mus-win-epic'},
  silly:   {name:'Silly',      emoji:'🤪', board:'mus-silly-board',    think:'mus-silly-think',    win:'mus-win-silly'},
  off:     {name:'No music',   emoji:'🔇'}
};

/* ---------- settings, saving, my games ---------- */
const settings = {sound:true, music:true, read:true, timer:30, penalty:false, bonus:1, final:true, n:3,
  names:['Team 1','Team 2','Team 3','Team 4','Team 5','Team 6']};
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch(e) { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e) { return false; } },
  del(k){ try { localStorage.removeItem(k); } catch(e) {} }
};
Object.assign(settings, store.get('qs-settings', {}));
const saveSettings = () => store.set('qs-settings', settings);
let G = null;     // the game being played (a board)
let S = null;     // the match: teams, scores, used squares
let C = null;     // the open question
let busy = false, keyHandler = null;
const save = () => { if (S) store.set('qs-save', S); };
const loadSave = () => store.get('qs-save', null);
const clearSave = () => store.del('qs-save');
const myGames = () => store.get('qs-my-games', []);
const setMyGames = list => store.set('qs-my-games', list);
const builtIn = () => (window.QS_BOARDS || []);
const findGame = id => builtIn().concat(myGames(), window.QS_ONLY ? [window.QS_ONLY] : []).find(b => b.id === id);

/* the board's numbers */
const nCats = b => b.cats.length;
const nRows = b => Math.min(...b.cats.map(c => c.clues.length));
const valueOf = (b, r) => (b.values && b.values[r]) || (r + 1) * 100;
const gameName = b => [b.title.top, b.title.main, b.title.sub].filter(Boolean).join(' ');

/* ---------- pictures ---------- */
/* a picture is a library path (/pics/<file>, from art/pics) or a picture a teacher added in the Game Maker (data:) */
function pic(src){ if (!src) return ''; return /^(data:|https?:|blob:)/.test(src) ? src : R(src.charAt(0) === '/' ? src : '/pics/' + src); }
function picInto(el, src){
  if (!el || !src) return;
  const u = pic(src), im = new Image();
  im.onload = () => { if (el.isConnected) { el.innerHTML = ''; im.alt = ''; el.appendChild(im); el.classList.add('has-art'); } };
  im.src = u;
}
function applyLook(theme, bg){
  document.body.dataset.theme = theme || 'forest';
  document.body.style.backgroundImage = bg ? `linear-gradient(rgba(3,10,8,.35),rgba(3,10,8,.62)),url("${pic(bg)}")` : '';
  document.body.style.setProperty('--stars', bg ? 0 : '');
}
const hostEmoji = () => (G && G.emoji) || '🎤';
const hostHTML = mood => `<div class="host-slot" data-mood="${mood || ''}"><span class="emoji">${hostEmoji()}</span></div>`;
function setHost(mood){ $$('.clue-host, .corner-host').forEach(h => { h.innerHTML = hostHTML(mood); }); }

/* ---------- sound ---------- */
let ac = null;
function actx(){
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) { return null; } }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
function tone(f, d, o = {}){
  if (!settings.sound) return; const c = actx(); if (!c) return;
  const t = c.currentTime + (o.at || 0), osc = c.createOscillator(), g = c.createGain();
  osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  osc.connect(g).connect(c.destination); osc.start(t); osc.stop(t + d + 0.05);
}
function noise(d, o = {}){
  if (!settings.sound) return; const c = actx(); if (!c) return;
  const t = c.currentTime + (o.at || 0), buf = c.createBuffer(1, Math.ceil(c.sampleRate * d), c.sampleRate), data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource(); src.buffer = buf;
  const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = o.freq || 1500;
  const g = c.createGain(); g.gain.setValueAtTime(o.vol || 0.1, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  src.connect(bp).connect(g).connect(c.destination); src.start(t);
}
const N = m => 440 * Math.pow(2, (m - 69) / 12);
/* every sound and song this game plays, all from the shared art library (art/sounds); the 2.0 build copies the ones named here */
const SOUNDS = {
  'game-jingle-start':'/sounds/game-jingle-start.mp3',
  'game-jingle-summit':'/sounds/game-jingle-summit.mp3',
  'game-sfx-sparkle':'/sounds/game-sfx-sparkle.mp3',
  'mus-gameshow-board':'/sounds/mus-gameshow-board.mp3',
  'mus-gameshow-think':'/sounds/mus-gameshow-think.mp3',
  'mus-rock-board':'/sounds/mus-rock-board.mp3',
  'mus-rock-think':'/sounds/mus-rock-think.mp3',
  'mus-silly-board':'/sounds/mus-silly-board.mp3',
  'mus-silly-think':'/sounds/mus-silly-think.mp3',
  'mus-win-epic':'/sounds/mus-win-epic.mp3',
  'mus-win-silly':'/sounds/mus-win-silly.mp3',
  'sfx-bell-1':'/sounds/sfx-bell-1.mp3',
  'sfx-coin-6':'/sounds/sfx-coin-6.mp3',
  'sfx-coin-stack-1':'/sounds/sfx-coin-stack-1.mp3',
  'sfx-combo-6':'/sounds/sfx-combo-6.mp3',
  'sfx-fanfare-1':'/sounds/sfx-fanfare-1.mp3',
  'sfx-fanfare-2':'/sounds/sfx-fanfare-2.mp3',
  'sfx-level-1':'/sounds/sfx-level-1.mp3',
  'sfx-level-3':'/sounds/sfx-level-3.mp3',
  'sfx-menu-2':'/sounds/sfx-menu-2.mp3',
  'sfx-open-2':'/sounds/sfx-open-2.mp3',
  'sfx-say-1':'/sounds/sfx-say-1.mp3',
  'sfx-say-2':'/sounds/sfx-say-2.mp3',
  'sfx-say-3':'/sounds/sfx-say-3.mp3',
  'sfx-say-4':'/sounds/sfx-say-4.mp3',
  'sfx-say-5':'/sounds/sfx-say-5.mp3',
  'sfx-say-congratulations':'/sounds/sfx-say-congratulations.mp3',
  'sfx-say-correct':'/sounds/sfx-say-correct.mp3',
  'sfx-say-final-round':'/sounds/sfx-say-final-round.mp3',
  'sfx-say-go':'/sounds/sfx-say-go.mp3',
  'sfx-say-hurry-up':'/sounds/sfx-say-hurry-up.mp3',
  'sfx-say-its-a-tie':'/sounds/sfx-say-its-a-tie.mp3',
  'sfx-say-power-up':'/sounds/sfx-say-power-up.mp3',
  'sfx-say-ready':'/sounds/sfx-say-ready.mp3',
  'sfx-say-set':'/sounds/sfx-say-set.mp3',
  'sfx-say-time-over':'/sounds/sfx-say-time-over.mp3',
  'sfx-say-you-win':'/sounds/sfx-say-you-win.mp3',
  'sfx-shuffle':'/sounds/sfx-shuffle.mp3',
  'sfx-tick':'/sounds/sfx-tick.mp3',
  'sfx-whoosh':'/sounds/sfx-whoosh.mp3',
  'sfx-zap-3':'/sounds/sfx-zap-3.mp3'
};
const snd = name => R(SOUNDS[name] || '/sounds/' + name + '.mp3');
const sndCache = {};
function play(name, vol = 1){
  if (!settings.sound) return null;
  try {
    let base = sndCache[name]; if (!base) { base = sndCache[name] = new Audio(snd(name)); base.preload = 'auto'; }
    const a = base.cloneNode(); a.volume = Math.max(0, Math.min(1, vol)); a.play().catch(() => {}); return a;
  } catch(e) { return null; }
}
['sfx-say-correct','sfx-coin-6','sfx-open-2','sfx-zap-3','sfx-tick','sfx-whoosh','game-sfx-sparkle'].forEach(n => { sndCache[n] = new Audio(snd(n)); sndCache[n].preload = 'auto'; });
let bgm = null, bgmName = '', bgmFade = 0;
function track(kind){ const p = MUSIC[(S && S.pack) || (G && G.music) || 'gameshow'] || MUSIC.gameshow; return p[kind] || ''; }
function music(name, vol = .5, loop = true){
  if (bgmName === name && bgm && !bgm.paused) return;
  stopMusic(); bgmName = name;
  if (!settings.sound || !settings.music || !name) return;
  try { bgm = new Audio(snd(name)); bgm.loop = loop; bgm.volume = vol; bgm.play().catch(() => {}); } catch(e) {}
}
function stopMusic(){ clearInterval(bgmFade); if (bgm) { try { bgm.pause(); } catch(e) {} } bgm = null; bgmName = ''; }
function fadeMusic(ms = 600){
  if (!bgm) return; const a = bgm, v0 = a.volume, t0 = Date.now(); bgm = null; bgmName = '';
  const iv = setInterval(() => { const k = (Date.now() - t0) / ms; if (k >= 1) { clearInterval(iv); try { a.pause(); } catch(e) {} } else a.volume = v0 * (1 - k); }, 40);
}
const boardMusic = () => music(track('board'), .45);
const SFX = {
  blip(i = 0){ tone(N(72 + (i % 12)), .08, {type:'square', vol:.04}); },
  select(){ play('sfx-open-2', .8); play('sfx-whoosh', .5); },
  click(){ play('sfx-menu-2', .6); },
  correct(){ [72,76,79,84].forEach((m,i) => tone(N(m), .4, {type:'triangle', vol:.16, at:i*.09})); play('sfx-coin-6', .7); setTimeout(() => play('sfx-say-correct', 1), 250); },
  wrong(){ tone(N(43), .45, {type:'sawtooth', vol:.1}); tone(N(42), .55, {type:'sawtooth', vol:.1, at:.06}); },
  tick(){ play('sfx-tick', .9); },
  timeup(){ tone(N(50), .9, {type:'square', vol:.07}); tone(N(47), .9, {type:'square', vol:.07, at:.12}); play('sfx-bell-1', .7); setTimeout(() => play('sfx-say-time-over', 1), 300); },
  buzz(){ play('sfx-zap-3', .8); },
  bonus(){ play('sfx-level-3', .9); setTimeout(() => play('sfx-coin-6', .8), 700); setTimeout(() => play('sfx-say-power-up', 1), 1000); },
  finalRound(){ play('game-jingle-start', .9); setTimeout(() => play('sfx-say-final-round', 1), 900); },
  reveal(){ play('game-sfx-sparkle', .7); play('sfx-whoosh', .7); },
  applause(){ for (let i = 0; i < 60; i++) noise(.07, {vol:.03 + Math.random()*.07, at:Math.random()*2.2, freq:1800 + Math.random()*3500}); },
  start(){ play('sfx-fanfare-2', .8); },
  win(){ play('sfx-fanfare-1', .9); setTimeout(() => play('game-jingle-summit', .9), 900); SFX.applause(); setTimeout(SFX.applause, 2000); }
};

/* ---------- reading out loud ---------- */
function say(text){
  if (!settings.read || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.rate = .95; u.pitch = 1.05; speechSynthesis.speak(u);
}

/* ---------- confetti and fireworks ---------- */
const cv = $('#fx'), cx = cv.getContext('2d');
let parts = [], fxOn = false;
function sizeFx(){ const d = window.devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d,0,0,d,0,0); }
sizeFx();
const FXC = ['#ffcc4d','#fff0b8','#ff5a5f','#3fa7ff','#5ee07a','#ffffff','#ff9f43','#c77dff'];
function confetti(n = 160){
  for (let i = 0; i < n; i++) parts.push({x:innerWidth/2 + (Math.random()-.5)*innerWidth*.4, y:innerHeight*.4, vx:(Math.random()-.5)*18, vy:-Math.random()*16-4,
    g:.35, drag:.985, s:6 + Math.random()*7, r:Math.random()*6, vr:(Math.random()-.5)*.35, c:FXC[i % FXC.length], life:200, kind:'rect'});
  runFx();
}
function firework(x, y){
  const c = FXC[Math.floor(Math.random()*FXC.length)];
  for (let i = 0; i < 70; i++) { const a = Math.random()*Math.PI*2, sp = 2 + Math.random()*6;
    parts.push({x, y, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, g:.06, drag:.975, s:2.5, c, life:70 + Math.random()*30, kind:'dot'}); }
  tone(120, .4, {type:'sine', vol:.08}); noise(.35, {vol:.08, freq:900}); runFx();
}
function fireworksShow(ms){
  const end = Date.now() + ms;
  const go = () => { if (Date.now() > end || !ov.classList.contains('show')) return;
    firework(innerWidth*(.15 + Math.random()*.7), innerHeight*(.12 + Math.random()*.4)); setTimeout(go, 280 + Math.random()*300); };
  go(); confetti(220);
}
function runFx(){ if (!fxOn) { fxOn = true; requestAnimationFrame(stepFx); } }
function stepFx(){
  cx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.life-- > 0 && p.y < innerHeight + 40);
  for (const p of parts) {
    p.vx *= p.drag; p.vy = p.vy * p.drag + p.g; p.x += p.vx; p.y += p.vy;
    cx.globalAlpha = Math.min(1, p.life / 40); cx.fillStyle = p.c;
    if (p.kind === 'rect') { p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillRect(-p.s/2, -p.s/4, p.s, p.s/2); cx.restore(); }
    else { cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 7); cx.fill(); }
  }
  cx.globalAlpha = 1;
  if (parts.length) requestAnimationFrame(stepFx); else { fxOn = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
}

/* ---------- marquee lights ---------- */
function addLights(frame, holder){
  if (!frame || !holder) return;
  const w = frame.clientWidth, h = frame.clientHeight, sp = 30;
  const nx = Math.max(2, Math.round(w / sp)), ny = Math.max(2, Math.round(h / sp)), pts = [];
  for (let i = 0; i <= nx; i++) { pts.push([i*w/nx, 0]); pts.push([i*w/nx, h]); }
  for (let j = 1; j < ny; j++) { pts.push([0, j*h/ny]); pts.push([w, j*h/ny]); }
  holder.innerHTML = pts.map(([x,y], i) => `<i class="bulb" style="left:${x}px;top:${y}px;animation-delay:${(i % 2) * .5}s"></i>`).join('');
}
function relight(){ $$('.lights').forEach(l => addLights(l.parentElement, l)); }
const ro = window.ResizeObserver ? new ResizeObserver(es => es.forEach(e => { const l = $(':scope > .lights', e.target); if (l) addLights(e.target, l); })) : null;
function watchLights(){ if (ro) $$('.lights').forEach(l => ro.observe(l.parentElement)); }
function party(){ $$('.lights').forEach(l => { l.classList.add('party'); setTimeout(() => l.classList.remove('party'), 2200); }); }
window.addEventListener('resize', () => { sizeFx(); relight(); });

/* ---------- scores ---------- */
function podsHTML(active, asButtons){
  const tag = asButtons ? 'button' : 'div';
  return S.players.map((p, i) => `<${tag} class="pod${i === active ? ' active' : ''}" data-pod="${i}" style="--c:${COLORS[i]}"${asButtons ? ` title="Tap to fix this score" aria-label="${esc(p.name)}: ${pts(p.score)}. Tap to fix the score."` : ''}>
    <div class="nm">${(p.streak || 0) >= 3 ? '<span class="emoji flame">🔥</span>' : ''}${esc(p.name)}</div><div class="sc${p.score < 0 ? ' neg' : ''}" data-sc="${i}">${money(p.score)}</div></${tag}>`).join('');
}
function renderPods(){
  const el = $('#pods'); if (!el) return;
  el.innerHTML = podsHTML(S.players.length > 1 ? S.picker : -1, true);
  $$('.pod', el).forEach(b => b.onclick = () => fixScore(+b.dataset.pod, b));
}
function fixScore(i, el){
  $$('.fix').forEach(f => f.remove());
  const step = valueOf(G, 0), f = document.createElement('div'); f.className = 'fix';
  f.innerHTML = `<div><b style="color:${COLORS[i]}">${esc(S.players[i].name)}</b>: fix the score</div>
    <div class="row"><button class="btn sm" data-d="${-step}">−${money(step)}</button><button class="btn sm" data-d="${step}">+${money(step)}</button></div>
    <button class="btn sm ghost" data-x="1">Done</button>`;
  document.body.appendChild(f);
  const r = el.getBoundingClientRect(); f.style.left = Math.max(8, Math.min(innerWidth - 220, r.left)) + 'px'; f.style.top = Math.max(8, r.top - 130) + 'px';
  $$('button', f).forEach(b => b.onclick = () => { if (b.dataset.x) { f.remove(); renderPods(); } else { addScore(i, +b.dataset.d); SFX.click(); } });
}
function highlightPod(i){ $$('.pod').forEach(el => el.classList.toggle('active', +el.dataset.pod === i)); }
function leader(){ let b = -1, best = -Infinity, tie = false;
  S.players.forEach((p, i) => { if (p.score > best) { best = p.score; b = i; tie = false; } else if (p.score === best) tie = true; });
  return (tie || best <= 0) ? -1 : b; }
function banner(html, cls){
  const b = document.createElement('div'); b.className = 'banner ' + (cls || ''); b.innerHTML = html;
  document.body.appendChild(b); setTimeout(() => b.remove(), 2400);
}
function addScore(i, d){
  const before = S.players.length > 1 ? leader() : -1;
  const p = S.players[i], from = p.score; p.score += d;
  if (d > 0) play('sfx-coin-stack-1', .5);
  if (S.players.length > 1 && !S.quietLead) { const after = leader();
    if (after !== -1 && after !== before && after === i) setTimeout(() => { banner(`👑 NEW LEADER: <span style="color:${COLORS[i]}">${esc(p.name)}</span>!`, 'lead'); play('sfx-level-1', .8); }, 1300); }
  $$(`[data-sc="${i}"]`).forEach(el => {
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 700), v = Math.round(from + (p.score - from) * (1 - Math.pow(1 - k, 3)));
      el.textContent = money(v); el.classList.toggle('neg', v < 0); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  const root = ov.classList.contains('show') ? ov : app;
  if (d) $$(`[data-pod="${i}"]`, root).forEach(el => {
    const r = el.getBoundingClientRect(), f = document.createElement('div');
    f.className = 'float ' + (d > 0 ? 'up' : 'down'); f.textContent = (d > 0 ? '+' : '−') + money(Math.abs(d));
    f.style.left = (r.left + r.width/2) + 'px'; f.style.top = (r.top - 10) + 'px';
    document.body.appendChild(f); setTimeout(() => f.remove(), 1500);
  });
  save();
}

/* ---------- timer ---------- */
let tmr = null, countVoice = false;
function startTimer(sec, onEnd){
  stopTimer(); const bar = $('#timer'), fill = $('#tfill'); if (!bar || !fill) return;
  if (!sec) { bar.style.visibility = 'hidden'; return; }
  bar.style.visibility = 'visible';
  const t0 = performance.now(); let lastS = sec; const me = {raf:0}; tmr = me;
  const step = now => {
    if (tmr !== me) return;
    const left = sec - (now - t0) / 1000;
    fill.style.transform = `scaleX(${Math.max(0, left / sec)})`; fill.classList.toggle('low', left <= 5);
    const s = Math.ceil(left);
    if (s < lastS) { lastS = s;
      if (s === 6 && sec >= 15) play('sfx-say-hurry-up', 1);
      if (s <= 5 && s > 0) { if (countVoice) play('sfx-say-' + s, 1); else SFX.tick(); } }
    if (left <= 0) { tmr = null; onEnd(); return; }
    me.raf = requestAnimationFrame(step);
  };
  me.raf = requestAnimationFrame(step);
}
function stopTimer(){ if (tmr) { cancelAnimationFrame(tmr.raf); tmr = null; } }

/* ---------- overlay ---------- */
function showOv(html){
  stopTimer(); keyHandler = null;
  ov.innerHTML = html; ov.classList.add('show');
  $$('.stage', ov).forEach(st => { const l = document.createElement('div'); l.className = 'lights'; st.prepend(l); addLights(st, l); }); watchLights();
}
function closeOv(){
  stopTimer(); keyHandler = null;
  if (window.speechSynthesis) speechSynthesis.cancel();
  ov.classList.remove('show'); ov.innerHTML = '';
}
function shake(){ const st = $('.stage', ov); if (st) { st.classList.remove('shake'); void st.offsetWidth; st.classList.add('shake'); } }
function toast(msg, err){
  const t = document.createElement('div'); t.className = 'banner'; t.style.fontSize = 'clamp(16px,2vw,26px)'; t.style.whiteSpace = 'normal';
  if (err) t.style.borderColor = '#ff7b7b'; t.innerHTML = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2400);
}

/* ================= HOME ================= */
/* G-QS-FIX (REV-QUIZ-SHOW MUST 1, 2026-12-25): one door back to where the show was opened (the Arena on the Royal Road; ONE-DOOR.md).
   Opened from the Royal Road it goes back a page, so the Arena is as he left it; opened any other way it goes to the Royal Road. */
function leaveShow(){
  stopMusic(); if (window.speechSynthesis) speechSynthesis.cancel();
  if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  if (window.parent !== window) { try { parent.postMessage({tl2: 'close'}, location.origin === 'null' ? '*' : location.origin); return; } catch (e) {} }   /* G-QS-FIX-2: opened over the palace in a frame: close the frame, he is in the Arena, still signed in */
  let same = false; try { same = !!document.referrer && new URL(document.referrer).origin === location.origin && !/\/games\/quiz-show\//.test(new URL(document.referrer).pathname); } catch (e) {}
  if (same && history.length > 1) history.back(); else location.href = '/';
}
function home(){
  closeOv(); S = null; G = null; $$('.fix').forEach(f => f.remove());
  if (window.QS_ONLY) return gameTitle(window.QS_ONLY);
  applyLook('studio');
  const saved = loadSave(), canCont = saved && saved.phase !== 'done' && saved.board;
  app.innerHTML = `<div class="screen home">
    <div class="spot s1"></div><div class="spot s2"></div><div class="spot s3"></div>
    <div class="title-wrap">
      <div class="logo"><div class="logo-top">THE CLASS</div><div class="logo-main">QUIZ SHOWDOWN</div><div class="logo-sub">★ ANY TOPIC · ANY CLASS ★</div></div>
      <div class="home-btns">
        <button class="btn gold big" id="hPlay"><span class="emoji">▶️</span> Play a game</button>
        <button class="btn big" id="hLessons"><span class="emoji">📚</span> Make one from lessons</button>
        <button class="btn" id="hNew"><span class="emoji">✏️</span> Make a new game</button>
        <button class="btn" id="hOpen"><span class="emoji">📂</span> Open a game file</button>
        ${canCont ? `<button class="btn" id="hCont" style="grid-column:1/-1"><span class="emoji">↻</span> Continue: ${esc(gameName(saved.board))}</button>` : ''}
        ${location.protocol === 'file:' ? '' : '<button class="btn" id="hExit" style="grid-column:1/-1">◀ Back to the Arena</button>'}
      </div>
      <p class="tagline">Teams answer out loud. The teacher shows the answer and taps right or wrong.</p>
      <button class="btn sm ghost" id="hCred">Picture, sound and music credits</button>
    </div></div>`;
  const startMusic = () => music('mus-gameshow-board', .4);
  startMusic(); document.addEventListener('pointerdown', startMusic, {once:true});
  $('#hPlay').onclick = () => { SFX.select(); pickGame('ready'); };
  $('#hLessons').onclick = () => { SFX.select(); window.QSM.fromLessons(); };
  $('#hNew').onclick = () => { SFX.select(); window.QSM.edit(window.QSM.blank()); };
  $('#hOpen').onclick = openFile;
  $('#hCred').onclick = credits;
  if ($('#hExit')) $('#hExit').onclick = leaveShow;   /* not in the one-file game a teacher emails (opened from a file, there is no Arena) */
  if (canCont) $('#hCont').onclick = () => { S = saved; G = S.board; SFX.select(); stopMusic(); applyLook(S.theme, G.bg); board(false); };
  focusBtn('#hPlay');
}
function openFile(){
  const inp = $('#fileIn'); inp.value = '';
  inp.onchange = () => { const f = inp.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => { try { const b = window.QSM.check(JSON.parse(rd.result)); b.id = 'my-' + Date.now(); window.QSM.keep(b); toast('Opened: ' + esc(gameName(b))); gameTitle(b); }
      catch(e) { toast('That file is not a Quiz Showdown game.', true); } };
    rd.readAsText(f);
  };
  inp.click();
}
function gameCard(b, mine){
  const rows = nRows(b), n = nCats(b) * rows + (b.final && b.final.q ? 1 : 0);
  return `<div class="gcard" data-id="${esc(b.id)}" role="button" tabindex="0"><div class="ge emoji">${esc(b.emoji || '🎤')}</div><div class="gt">${esc(gameName(b))}</div>
    <div class="gs">${nCats(b)} categories · ${n} questions</div>
    <div class="gtools">${mine ? `<button class="btn sm" data-ed="1">✏️ Change</button><button class="btn sm ghost" data-del="1">🗑️</button>`
      : `<button class="btn sm" data-cp="1">✏️ Copy and change</button>`}</div></div>`;
}
function pickGame(tab){
  closeOv(); applyLook('studio');
  const list = tab === 'mine' ? myGames() : builtIn();
  app.innerHTML = `<div class="screen scroll"><div class="panel wide">
    <h2 class="panel-title">PICK A GAME</h2>
    <div class="tabs"><button class="chip ${tab !== 'mine' ? 'on' : ''}" id="tReady">Ready-made games</button><button class="chip ${tab === 'mine' ? 'on' : ''}" id="tMine">My games (${myGames().length})</button></div>
    <div class="games">${list.map(b => gameCard(b, tab === 'mine')).join('') || '<p class="hint">No games here yet. Make one from lessons, or make a new game.</p>'}</div>
    <div class="btn-row"><button class="btn" id="pBack">◀ Back</button><button class="btn" id="pLessons">📚 Make one from lessons</button><button class="btn" id="pNew">✏️ Make a new game</button></div>
  </div></div>`;
  $('#tReady').onclick = () => pickGame('ready'); $('#tMine').onclick = () => pickGame('mine');
  $('#pBack').onclick = home; $('#pNew').onclick = () => window.QSM.edit(window.QSM.blank()); $('#pLessons').onclick = () => window.QSM.fromLessons();
  $$('.gcard').forEach(card => {
    const b = list.find(x => x.id === card.dataset.id);
    card.onclick = e => {
      const t = e.target.closest('button');
      if (t && t.dataset.ed) return window.QSM.edit(JSON.parse(JSON.stringify(b)));
      if (t && t.dataset.cp) return window.QSM.edit(window.QSM.copyOf(b));
      if (t && t.dataset.del) { if (confirm('Delete "' + gameName(b) + '" from My games?')) { setMyGames(myGames().filter(x => x.id !== b.id)); pickGame('mine'); } return; }
      SFX.select(); gameTitle(b);
    };
    card.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === card) { e.preventDefault(); card.click(); } };   /* G-QS-FIX: Space opens a card too, as on a button */
  });
}

/* ================= ONE GAME ================= */
function gameTitle(b){
  closeOv(); S = null; G = b; applyLook(b.theme, b.bg);
  const saved = loadSave(), canCont = saved && saved.phase !== 'done' && saved.board && saved.board.id === b.id;
  app.innerHTML = `<div class="screen home">
    <div class="spot s1"></div><div class="spot s2"></div><div class="spot s3"></div>
    <div class="title-wrap">
      <div class="emblem" id="emblem" style="width:min(22vh,190px);height:min(22vh,190px);border-radius:50%;border:5px solid var(--gold);overflow:hidden;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.4);box-shadow:0 0 40px rgba(255,204,77,.6);margin-bottom:1.5vh;animation:bob 3s ease-in-out infinite"><span class="emoji" style="font-size:min(13vh,110px)">${esc(b.emoji || '🎤')}</span></div>
      <div class="logo"><div class="logo-top">${esc(b.title.top)}</div><div class="logo-main" style="${b.title.main.length > 9 ? 'font-size:clamp(40px,' + Math.max(5, 90 / b.title.main.length).toFixed(1) + 'vw,150px)' : ''}">${esc(b.title.main)}</div><div class="logo-sub">★ ${esc(b.title.sub)} ★</div></div>
      <div class="btn-row"><button class="btn gold big" id="bNew">▶ NEW GAME</button>${canCont ? '<button class="btn big" id="bCont">↻ CONTINUE GAME</button>' : ''}</div>
      ${b.tagline ? `<p class="tagline">${esc(b.tagline)}</p>` : ''}
      <div class="btn-row">${window.QS_ONLY ? '' : '<button class="btn sm ghost" id="bAll">◀ All games</button>'}${window.QS_JUST_PLAY ? '' : '<button class="btn sm ghost" id="bEdit">✏️ Change this game</button>'}<button class="btn sm ghost" id="bCred">Credits</button></div>
    </div></div>`;
  if (b.logo) { const e = $('#emblem'); const im = new Image(); im.onload = () => { e.innerHTML = ''; im.style.cssText = 'width:100%;height:100%;object-fit:cover'; im.alt = ''; e.appendChild(im); }; im.src = pic(b.logo); }
  const startMusic = () => music(MUSIC[b.music || 'gameshow'].board || '', .5);
  startMusic(); document.addEventListener('pointerdown', startMusic, {once:true});
  $('#bNew').onclick = () => { SFX.select(); setup(); };
  if ($('#bAll')) $('#bAll').onclick = () => pickGame(b.id.startsWith('my-') ? 'mine' : 'ready');
  if ($('#bEdit')) $('#bEdit').onclick = () => window.QSM.edit(b.id.startsWith('my-') && myGames().some(x => x.id === b.id) ? JSON.parse(JSON.stringify(b)) : window.QSM.copyOf(b));
  $('#bCred').onclick = credits;
  if ($('#bCont')) $('#bCont').onclick = () => { S = saved; G = S.board; SFX.select(); stopMusic(); applyLook(S.theme, G.bg); board(false); };
  focusBtn('#bNew');
}

let pick = null;   // the choices on the setup screen
function setup(){
  if (!pick || pick.id !== G.id) pick = {id:G.id, theme:G.theme || 'forest', pack:G.music || 'gameshow'};
  const st = settings, hasFinal = !!(G.final && G.final.q);
  app.innerHTML = `<div class="screen scroll"><div class="panel">
    <h2 class="panel-title">HOW MANY TEAMS?</h2>
    <div class="chips" id="cnt">${[1,2,3,4,5,6].map(n => `<button class="chip ${n === st.n ? 'on' : ''}" data-n="${n}">${n} ${n === 1 ? 'team' : 'teams'}</button>`).join('')}</div>
    <div class="names">${Array.from({length:st.n}, (_, i) => `<label class="name-row"><span class="dot" style="--c:${COLORS[i]}"></span><input class="inp name-in" data-i="${i}" maxlength="16" value="${esc(st.names[i])}" aria-label="Name of team ${i+1}"></label>`).join('')}</div>
    <h3>LOOK</h3>
    <div class="themes" id="thm">${THEMES.map(t => `<button class="theme-card ${t.id === pick.theme ? 'on' : ''}" data-t="${t.id}"><div class="sw">${t.sw.map(c => `<i style="background:${c}"></i>`).join('')}</div><div class="tn">${t.name}</div></button>`).join('')}</div>
    <h3>MUSIC</h3>
    <div class="music-row" id="mus">${Object.keys(MUSIC).filter(k => !MUSIC[k].board || !window.ASSETS || window.ASSETS[SOUNDS[MUSIC[k].board]]).map(k => `<button class="chip ${k === pick.pack ? 'on' : ''}" data-m="${k}"><span class="emoji">${MUSIC[k].emoji}</span> ${MUSIC[k].name}</button>`).join('')}</div>
    <h3>SHOW SETTINGS</h3>
    <div class="set-row"><span>Thinking timer</span><div class="chips" id="tmr">${[0,20,30,45,60].map(t => `<button class="chip ${st.timer === t ? 'on' : ''}" data-t="${t}">${t ? t + ' sec' : 'Off'}</button>`).join('')}</div></div>
    <div class="set-row"><span>Hidden bonus squares</span><div class="chips" id="bon">${[0,1,2].map(n => `<button class="chip ${st.bonus === n ? 'on' : ''}" data-b="${n}">${n || 'None'}</button>`).join('')}</div></div>
    ${hasFinal ? `<div class="set-row"><span>Final round at the end</span><button class="chip ${st.final ? 'on' : ''}" id="sFin">${st.final ? 'On' : 'Off'}</button></div>` : ''}
    <div class="set-row"><span>Read the questions out loud</span><button class="chip ${st.read ? 'on' : ''}" id="sRead">${st.read ? 'On' : 'Off'}</button></div>
    <div class="set-row"><span>Take points away for a wrong answer</span><button class="chip ${st.penalty ? 'on' : ''}" id="sPen">${st.penalty ? 'On' : 'Off'}</button></div>
    <div class="btn-row go-row"><button class="btn" id="bBack">◀ Back</button><button class="btn gold big" id="bGo">START THE SHOW!</button></div>
  </div></div>`;
  applyLook(pick.theme, G.bg);
  const redo = () => { saveSettings(); setup(); };
  $$('.name-in').forEach(inp => inp.oninput = () => { st.names[+inp.dataset.i] = inp.value; saveSettings(); });
  $$('#cnt .chip').forEach(b => b.onclick = () => { st.n = +b.dataset.n; SFX.blip(st.n * 2); redo(); });
  $$('#thm .theme-card').forEach(b => b.onclick = () => { pick.theme = b.dataset.t; SFX.select(); setup(); });
  $$('#mus .chip').forEach(b => b.onclick = () => { pick.pack = b.dataset.m; stopMusic(); if (MUSIC[pick.pack].board) music(MUSIC[pick.pack].board, .5); setup(); });
  $$('#tmr .chip').forEach(b => b.onclick = () => { st.timer = +b.dataset.t; SFX.blip(3); redo(); });
  $$('#bon .chip').forEach(b => b.onclick = () => { st.bonus = +b.dataset.b; SFX.blip(5); redo(); });
  if ($('#sFin')) $('#sFin').onclick = () => { st.final = !st.final; redo(); };
  $('#sRead').onclick = () => { st.read = !st.read; updateTop(); redo(); };
  $('#sPen').onclick = () => { st.penalty = !st.penalty; redo(); };
  $('#bBack').onclick = () => gameTitle(G);
  $('#bGo').onclick = () => { newMatch(Array.from({length:st.n}, (_, i) => (st.names[i] || '').trim() || 'Team ' + (i+1))); stopMusic(); readySetGo().then(() => board(true)); };
  $$('.panel .chip').forEach(b => b.addEventListener('click', SFX.click));
}
function newMatch(names){
  S = {board:G, theme:pick ? pick.theme : G.theme, pack:pick ? pick.pack : G.music, players:names.map(n => ({name:n, score:0, streak:0})),
       picker:0, turn:0, used:[], bonusKeys:pickBonus(settings.bonus), final:{w:[]}, finalOn:settings.final && !!(G.final && G.final.q), phase:'board'};
  save();
}
function pickBonus(n){
  const keys = []; for (let c = 0; c < nCats(G); c++) for (let r = 1; r < nRows(G); r++) keys.push(c + '-' + r);
  return shuffle(keys).slice(0, n);
}
async function readySetGo(){
  for (const [w, snd] of [['READY?','sfx-say-ready'],['SET...','sfx-say-set'],['GO!','sfx-say-go']]) {
    showOv(`<div class="splash rsg"><div class="rays"></div><h1 class="splash-title" style="animation:shine 2s linear infinite,zoomIn .5s cubic-bezier(.2,1.5,.4,1)">${w}</h1></div>`);
    play(snd, 1); if (w === 'GO!') { SFX.start(); confetti(120); }
    await wait(900);
  }
  closeOv();
}

/* ---------- the board ---------- */
function board(intro){
  closeOv(); applyLook(S.theme, G.bg); boardMusic();
  if (S.phase === 'final') return finalIntro();
  const cats = G.cats, rows = nRows(G), nc = cats.length;
  const longWord = Math.max(...cats.map(c => Math.max(...c.name.split(/\s+/).map(w => w.length)))), longName = Math.max(...cats.map(c => c.name.length));
  const catfs = Math.max(12, Math.min(38, 1000 / nc / Math.max(6, longWord * 1.05), 2600 / nc / Math.max(8, longName)));
  const tilefs = Math.min(68, 300 / nc + 6, 52 * 5 / Math.max(5, rows + 1));
  let cells = cats.map(c => `<div class="cat${intro ? ' pre' : ''}"><div class="cat-icon" data-img="${esc(c.img || '')}"><span class="emoji">${esc(c.emoji || '')}</span></div><div class="cat-name">${esc(c.name)}</div></div>`).join('');
  for (let r = 0; r < rows; r++) for (let c = 0; c < nc; c++) {
    const k = c + '-' + r, used = S.used.includes(k);
    cells += `<button class="tile${used ? ' used' : ''}${intro ? ' pre' : ''}" data-k="${k}" ${used ? 'disabled' : ''} aria-label="${esc(cats[c].name) + ' for ' + pts(valueOf(G, r))}">${used ? '' : money(valueOf(G, r))}</button>`;
  }
  app.innerHTML = `<div class="screen board-screen" style="--catfs:${catfs.toFixed(1)}px;--tilefs:${tilefs.toFixed(1)}px">
    <div class="board-head"><div class="mini-logo">${esc(G.title.top)} <b>${esc(G.title.main)}</b> ${esc(G.title.sub)}</div><div class="turn" id="turn"></div></div>
    <div class="board-frame" id="frame"><div class="lights"></div><div class="board" style="grid-template-columns:repeat(${nc},minmax(0,1fr));grid-template-rows:auto repeat(${rows},1fr)">${cells}</div></div>
    <div class="podiums" id="pods"></div>
  </div>`;
  $$('.cat-icon').forEach(el => { if (el.dataset.img) picInto(el, el.dataset.img); });
  renderPods(); relight(); watchLights();
  const left = nc * rows - S.used.length, p = S.players[S.picker];
  $('#turn').innerHTML = !left ? '' : S.players.length > 1
    ? `<span style="color:${COLORS[S.picker]}">${esc(p.name)}</span>, it's your turn! Pick a square!` : 'Pick a square!';
  $$('.tile').forEach(t => t.onclick = () => {
    if (t.classList.contains('used') || busy) return;
    $$('.fix').forEach(f => f.remove());
    const [c, r] = t.dataset.k.split('-').map(Number); openClue(c, r, t);
  });
  if (intro) introAnim();
  if (!left) setTimeout(() => S.finalOn ? finalIntro() : winner(), 900);
}
async function introAnim(){
  busy = true;
  const tiles = shuffle($$('.tile.pre'));
  play('sfx-shuffle', .8);
  for (let i = 0; i < tiles.length; i++) { await wait(Math.max(30, 900 / tiles.length)); tiles[i].classList.remove('pre'); SFX.blip(i); }
  await wait(250);
  for (const c of $$('.cat.pre')) { c.classList.remove('pre'); SFX.select(); await wait(380); }
  say(`Let's play! The categories are ${G.cats.map(c => c.name).join(', ')}.`);
  busy = false;
}

/* ---------- a question: the teacher shows the answer and taps right or wrong ---------- */
const many = () => S.players.length > 1;
const teamName = i => `<span style="color:${COLORS[i]}">${esc(S.players[i].name)}</span>`;
const bonusName = () => G.bonusName || 'BONUS SQUARE';
const finalName = () => G.finalName || 'FINAL ROUND';
async function openClue(c, r, tile){
  busy = true;
  const clue = G.cats[c].clues[r], turn = (S.turn || 0) % S.players.length;
  C = {c, r, k:c + '-' + r, clue, cat:G.cats[c].name, value:valueOf(G, r), isBonus:(S.bonusKeys || []).includes(c + '-' + r),
       team:turn, turnTeam:turn, shown:false, done:false, timerStarted:false};
  fadeMusic(400); SFX.select();
  await zoomFrom(tile);
  if (C.isBonus) await bonusSplash(); else showClue();
  busy = false;
}
function zoomFrom(tile){
  return new Promise(res => {
    const r = tile.getBoundingClientRect(), z = document.createElement('div');
    z.className = 'zoom'; z.textContent = tile.textContent;
    Object.assign(z.style, {left:r.left + 'px', top:r.top + 'px', width:r.width + 'px', height:r.height + 'px'});
    document.body.appendChild(z);
    requestAnimationFrame(() => requestAnimationFrame(() => { Object.assign(z.style, {left:'3vw', top:'3vh', width:'94vw', height:'94vh'}); z.classList.add('go'); }));
    setTimeout(() => { res(); setTimeout(() => z.remove(), 80); }, 520);
  });
}
const fitText = (s, big, mid, small) => { const n = String(s).length; return n <= 50 ? big : n <= 110 ? mid : small; };
function clueShell(inner){
  return `<div class="stage clue-screen">
    <div class="clue-top"><span class="clue-cat">${esc(C.cat)}</span><span class="clue-val">${C.isBonus ? esc(bonusName()) + ' · ' : ''}${money(C.value)}</span></div>
    ${inner}
    <div class="cpods">${podsHTML(-1)}</div>
    <div class="clue-host">${hostHTML()}</div>
  </div>`;
}
function teamButtons(){
  return `<div class="buzzers small">${S.players.map((p, i) => `<button class="btn buzz${i === C.team ? ' on' : ''}" style="--c:${COLORS[i]}" data-i="${i}"><span class="num">${i+1}</span>${esc(p.name)}</button>`).join('')}</div>`;
}
function wireTeamButtons(after){ $$('#act .buzz').forEach(b => b.onclick = () => { C.team = +b.dataset.i; SFX.buzz(); after(); }); }
function showClue(){
  const fs = fitText(C.clue.q, 'clamp(26px,4.2vw,66px)', 'clamp(22px,3.2vw,50px)', 'clamp(18px,2.4vw,38px)');
  showOv(clueShell(`<div class="clue-body" id="cbody"><div class="ans-pic" id="qpic"></div><div class="clue-text" style="--cluefs:${fs};${C.clue.q.length > 60 ? 'max-width:34ch' : ''}">${esc(C.clue.q)}</div></div>
    <div class="timer" id="timer"><div class="timer-fill" id="tfill"></div></div><div class="act" id="act"></div>`));
  picInto($('#qpic'), C.clue.qimg);
  say(C.clue.q);
  setTimeout(() => { if (C && !C.shown && $('#act')) music(track('think'), .35); }, 1200);
  askPhase();
}
function askPhase(){
  highlightPod(C.team);
  const canSwitch = many() && !C.isBonus;
  $('#act').innerHTML = `<div class="prompt">${many() ? teamName(C.team) + ', what is your answer? Say it out loud!' : 'What is your answer? Say it out loud!'}</div>
    <button class="btn gold big" id="bShow">🔄 Show the answer</button>
    ${canSwitch ? `<div class="prompt sm">A different team is answering? Tap it:</div>${teamButtons()}` : ''}`;
  if (canSwitch) wireTeamButtons(askPhase);
  $('#bShow').onclick = showAnswer; focusBtn('#bShow');
  keyHandler = e => { const n = parseInt(e.key, 10);
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); showAnswer(); }
    else if (canSwitch && n >= 1 && n <= S.players.length) { C.team = n - 1; SFX.buzz(); askPhase(); } };
  if (!C.timerStarted) { C.timerStarted = true;
    startTimer(settings.timer, () => { SFX.timeup(); fadeMusic(); const b = $('#bShow'); if (b) b.classList.add('pulse'); }); }
}
function showAnswer(){
  if (C.shown) return; C.shown = true; keyHandler = null; stopTimer(); fadeMusic(300);
  SFX.reveal();
  const fs = fitText(C.clue.a, 'clamp(38px,6.2vw,100px)', 'clamp(28px,4vw,64px)', 'clamp(20px,2.8vw,44px)');
  $('#cbody').innerHTML = `<div class="ans-pic" id="apic"></div><div class="ans-box flip"><div class="ans-label">THE ANSWER IS</div>
    <div class="ans-text" style="--ansfs:${C.clue.a.length > 14 ? fs : 'clamp(38px,6.2vw,100px)'}">${esc(C.clue.a)}</div>${C.clue.note ? `<div class="ans-note">${esc(C.clue.note)}</div>` : ''}</div>`;
  if (C.clue.img) picInto($('#apic'), C.clue.img);
  else if (C.clue.card) { const k = C.clue.card, el = $('#apic');
    el.innerHTML = `<div class="acard ${esc(k.style || '')}"><div class="acard-top">${esc(k.top || '')}</div><div class="emoji acard-emoji">${esc(k.emoji || '')}</div><div class="acard-sub">${esc(k.sub || '')}</div></div>`; el.classList.add('has-art'); }
  $('#timer').style.visibility = 'hidden';
  say('The answer is ' + C.clue.a + '. ' + (C.clue.note || ''));
  judgePhase();
}
function judgePhase(){
  highlightPod(C.team);
  const canSwitch = many() && !C.isBonus;
  $('#act').innerHTML = `<div class="prompt">Did ${many() ? teamName(C.team) : 'you'} get it right?</div>
    <div class="btn-row"><button class="btn judge yes" id="bYes">✓ RIGHT</button><button class="btn judge no" id="bNo">✗ WRONG</button></div>
    ${canSwitch ? `<div class="prompt sm">A different team answered? Tap it first:</div>${teamButtons()}` : ''}`;
  if (canSwitch) wireTeamButtons(judgePhase);
  $('#bYes').onclick = () => judged(true); $('#bNo').onclick = () => judged(false);
  keyHandler = e => { const k = e.key.toLowerCase(), n = parseInt(k, 10);
    if (k === 'r' || k === 'y') judged(true); else if (k === 'w' || k === 'n') judged(false);
    else if (canSwitch && n >= 1 && n <= S.players.length) { C.team = n - 1; SFX.buzz(); judgePhase(); } };
}
function judged(ok){
  if (C.done) return; C.done = true; keyHandler = null;
  const i = C.team, v = C.value, lose = !ok && (C.isBonus || settings.penalty);
  C.undo = {streaks:S.players.map(p => p.streak || 0), turn:S.turn || 0, delta:ok ? v : (lose ? -v : 0)};
  if (ok) {
    addScore(i, v);
    S.players.forEach((p, j) => { if (j !== i) p.streak = 0; });
    const st = S.players[i].streak = (S.players[i].streak || 0) + 1;
    SFX.correct(); setTimeout(SFX.applause, 300); confetti(); party(); setHost('cheer');
    if (st >= 3 && st % 2 === 1) setTimeout(() => { banner(`🔥 ${esc(S.players[i].name)} IS ON FIRE! 🔥<small>${st} in a row!</small>`, 'fire'); play('sfx-combo-6', .9);
      $$('.pod').forEach(el => { if (+el.dataset.pod === i && !el.querySelector('.flame')) el.querySelector('.nm').insertAdjacentHTML('afterbegin', '<span class="emoji flame">🔥</span>'); }); }, 900);
  } else {
    if (lose) addScore(i, -v);
    S.players[i].streak = 0;
    SFX.wrong(); shake(); setHost('oops');
  }
  if (!S.used.includes(C.k)) S.used.push(C.k);
  S.turn = C.turnTeam + 1; S.picker = S.turn % S.players.length;   // next team's turn
  save();
  const who = many() ? esc(S.players[i].name) : 'YOU';
  $('#act').innerHTML = `<div class="stamp ${ok ? 'good' : 'bad'}">${ok ? `+${money(v)} for ${who}!` : (lose ? `−${money(v)}` : 'NOT THIS TIME!')}</div>
    <div class="btn-row"><button class="btn gold big" id="bBoard">Back to the board ▶</button><button class="btn sm ghost" id="bUndo">Oops, undo</button></div>`;
  $('#bBoard').onclick = () => { SFX.select(); board(false); };
  $('#bUndo').onclick = () => {
    const u = C.undo; if (u.delta) addScore(i, -u.delta);
    S.players.forEach((p, j) => p.streak = u.streaks[j]); S.turn = u.turn; S.picker = u.turn % S.players.length;
    S.used = S.used.filter(k => k !== C.k); C.done = false; setHost(); save(); judgePhase();
  };
  keyHandler = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); board(false); } };
  focusBtn('#bBoard');
}

/* ---------- the hidden bonus square ---------- */
async function bonusSplash(){
  const words = bonusName().split(' ');
  showOv(`<div class="splash"><div class="rays"></div><div class="bonus-art" id="bart"><span class="emoji">🏆</span></div><h1 class="splash-title">${words.map(esc).join('<br>')}!</h1></div>`);
  if (G.bonusPic) picInto($('#bart'), G.bonusPic); else picInto($('#bart'), '/pics/game-race-trophy.webp');
  SFX.bonus(); setTimeout(() => confetti(140), 900); say(bonusName() + '!');
  await wait(2800);
  bonusWager();
}
function betButtons(max, extra){
  const step = valueOf(G, 0), opts = [1,2,3,4,5,10].map(x => x * step).filter(x => x < max);
  return `<div class="bets">${extra || ''}${opts.map(x => `<button class="btn bet" data-v="${x}">${money(x)}</button>`).join('')}<button class="btn gold bet" data-v="${max}">ALL IN! ${money(max)}</button></div>`;
}
function bonusWager(){
  const i = C.team, p = S.players[i], max = Math.max(p.score, valueOf(G, nRows(G) - 1));
  showOv(`<div class="stage center-stage">
    <h2 class="gold-title">${esc(bonusName())}!</h2>
    <div class="prompt">${many() ? teamName(i) + ', you' : 'You'} found a hidden bonus square!<br>The category is <span style="color:var(--gold)">${esc(C.cat)}</span>.</div>
    <div class="prompt sm">How many points do you bet? Right: you win them. Wrong: you lose them.</div>
    ${betButtons(max)}
    <div class="corner-host">${hostHTML('cheer')}</div></div>`);
  $$('.bet').forEach(b => b.onclick = () => { C.value = +b.dataset.v; play('sfx-coin-stack-1', .8); showClue(); });
}

/* ---------- final round ---------- */
function finalIntro(){
  if (!S.finalOn) return winner();
  S.phase = 'final'; S.final = {w:[]}; save(); closeOv(); stopMusic();
  const words = finalName().split(' ');
  showOv(`<div class="splash final-splash"><div class="rays slow"></div>
    <h1 class="splash-title">${words.map(esc).join('<br>')}</h1>
    <div class="final-cat">The category is <b>${esc(G.final.cat || 'THE BIG ONE')}</b></div>
    <button class="btn gold big" id="bW">Make your bets ▶</button></div>`);
  SFX.finalRound(); setTimeout(() => say('The category is ' + (G.final.cat || 'the big one') + '.'), 2200);
  $('#bW').onclick = () => { SFX.select(); finalWager(0); };
  focusBtn('#bW');
}
function finalWager(i){
  if (i >= S.players.length) return finalClue();
  const p = S.players[i], max = Math.max(0, p.score);
  if (max === 0) {
    S.final.w[i] = 0;
    showOv(`<div class="stage center-stage"><h2 class="gold-title">${esc(finalName())}</h2>
      <div class="prompt">${many() ? teamName(i) + ', you have' : 'You have'} 0 points, so you play this one for fun!</div>
      <button class="btn gold" id="bN">OK ▶</button><div class="corner-host">${hostHTML()}</div></div>`);
    $('#bN').onclick = () => finalWager(i + 1); focusBtn('#bN'); return;
  }
  showOv(`<div class="stage center-stage"><h2 class="gold-title">YOUR BET</h2>
    <div class="prompt">${many() ? teamName(i) + ', you have' : 'You have'} ${money(p.score)}.</div>
    <div class="prompt sm">Category: <b>${esc(G.final.cat || '')}</b>. How many points do you bet?</div>
    ${betButtons(max, '<button class="btn bet" data-v="0">0</button>')}
    <div class="corner-host">${hostHTML()}</div></div>`);
  $$('.bet').forEach(b => b.onclick = () => { S.final.w[i] = +b.dataset.v; save(); play('sfx-coin-stack-1', .8); finalWager(i + 1); });
}
function finalClue(){
  const fs = fitText(G.final.q, 'clamp(26px,4.2vw,66px)', 'clamp(22px,3.2vw,50px)', 'clamp(18px,2.4vw,38px)');
  showOv(`<div class="stage clue-screen">
    <div class="clue-top"><span class="clue-cat">${esc(finalName())} · ${esc(G.final.cat || '')}</span><span></span></div>
    <div class="clue-body" id="cbody"><div class="ans-pic" id="qpic"></div><div class="clue-text" style="--cluefs:${fs}">${esc(G.final.q)}</div></div>
    <div class="timer" id="timer"><div class="timer-fill" id="tfill"></div></div>
    <div class="act" id="act"><div class="prompt">${many() ? 'Every team: write your answer on paper!' : 'Think hard!'}</div><button class="btn gold big" id="bShow">🔄 Show the answer</button></div>
    <div class="clue-host">${hostHTML()}</div></div>`);
  picInto($('#qpic'), G.final.qimg);
  say(G.final.q);
  setTimeout(() => { if ($('#bShow')) music(track('think'), .5); }, 1500);
  countVoice = true;
  const go = () => { countVoice = false; stopTimer(); fadeMusic(300); finalJudge(); };
  $('#bShow').onclick = go; focusBtn('#bShow');
  startTimer(31, () => { SFX.timeup(); fadeMusic(); countVoice = false; const b = $('#bShow'); if (b) b.classList.add('pulse'); });
}
function finalJudge(){
  const marks = S.players.map(() => null);
  SFX.reveal();
  showOv(`<div class="stage center-stage">
    <div class="clue-top"><span class="clue-cat">${esc(finalName())}</span><span></span></div>
    <div class="small-clue">${esc(G.final.q)}</div>
    <div style="display:flex;gap:3vw;align-items:center"><div class="ans-pic" id="apic" style="max-height:26vh"></div>
    <div class="ans-box flip"><div class="ans-label">THE ANSWER IS</div><div class="ans-text" style="--ansfs:${fitText(G.final.a, 'clamp(34px,5vw,80px)', 'clamp(24px,3.4vw,54px)', 'clamp(18px,2.4vw,38px)')}">${esc(G.final.a)}</div></div></div>
    <div class="prompt sm">Who got it right?</div>
    <div class="fjudge">${S.players.map((p, i) => `<div class="frow" style="--c:${COLORS[i]}"><span class="nm">${esc(p.name)}</span><span class="bet-amt">bet ${pts(S.final.w[i] || 0)}</span>
      <button class="btn judge yes sm2" data-i="${i}" data-ok="1" aria-label="${esc(p.name)} right">✓</button><button class="btn judge no sm2" data-i="${i}" data-ok="0" aria-label="${esc(p.name)} wrong">✗</button></div>`).join('')}</div>
    <button class="btn gold big" id="bAdd" disabled>Add up the scores! ▶</button>
    <div class="corner-host">${hostHTML()}</div></div>`);
  if (G.final.img) { const el = $('#apic'); picInto(el, G.final.img); el.querySelector && setTimeout(() => { const im = el.querySelector('img'); if (im) im.style.maxHeight = '26vh'; }, 300); }
  say('The answer is ' + G.final.a + '.');
  $$('.frow .judge').forEach(b => b.onclick = () => {
    const i = +b.dataset.i; marks[i] = b.dataset.ok === '1'; SFX.click();
    $$(`.frow .judge[data-i="${i}"]`).forEach(x => x.classList.toggle('picked', x === b));
    $('#bAdd').disabled = marks.some(m => m === null);
  });
  $('#bAdd').onclick = async () => {
    $('#bAdd').disabled = true; S.quietLead = true;
    const order = S.players.map((_, i) => i).sort((a, b) => S.players[a].score - S.players[b].score);
    for (const i of order) {
      const w = S.final.w[i] || 0;
      $$('.frow')[i].classList.add(marks[i] ? 'won' : 'lost');
      if (marks[i]) { addScore(i, w); SFX.correct(); confetti(80); } else { addScore(i, -w); SFX.wrong(); }
      await wait(1300);
    }
    save(); winner();
  };
}
function winner(){
  S.phase = 'done'; S.quietLead = false; clearSave();
  const ranked = S.players.map((p, i) => ({name:p.name, score:p.score, i})).sort((a, b) => b.score - a.score);
  const top = ranked[0], tie = ranked.filter(r => r.score === top.score), solo = S.players.length === 1;
  const head = solo ? 'GREAT GAME!' : tie.length > 1 ? "IT'S A TIE!" : esc(top.name);
  const sub = solo ? `You finished with ${money(top.score)}!` : tie.length > 1 ? tie.map(t => esc(t.name)).join(' & ') + ' share the win!' : 'WINS THE SHOWDOWN!';
  showOv(`<div class="splash win"><div class="rays slow"></div>
    <div class="trophy"><span class="emoji">🏆</span></div>
    <h1 class="splash-title" style="${head.length > 10 ? 'font-size:clamp(40px,7vw,110px)' : ''}">${head}</h1><div class="win-sub">${sub}</div>
    <div class="standings">${ranked.map((r, n) => `<div class="stand" style="--c:${COLORS[r.i]}"><span class="place">${n+1}</span><span class="nm">${esc(r.name)}</span><span class="sc">${money(r.score)}</span></div>`).join('')}</div>
    <div class="btn-row"><button class="btn gold big" id="bAgain">Play again</button><button class="btn" id="bHome">Main menu</button></div></div>`);
  stopMusic(); SFX.win(); fireworksShow(7000);
  setTimeout(() => { if (ov.classList.contains('show')) music(track('win') || '', .7, false); }, 1800);
  setTimeout(() => play(solo ? 'sfx-say-congratulations' : tie.length > 1 ? 'sfx-say-its-a-tie' : 'sfx-say-you-win', 1), 900);
  setTimeout(() => say(solo ? 'Great game!' : tie.length > 1 ? "It's a tie!" : top.name + ' wins the showdown!'), 2600);
  $('#bAgain').onclick = () => { newMatch(S.players.map(p => p.name)); stopMusic(); readySetGo().then(() => board(true)); };
  $('#bHome').onclick = () => { stopMusic(); home(); };
}

function credits(){
  const list = window.CREDITS || [];
  showOv(`<div class="stage center-stage credits"><h2 class="gold-title">CREDITS</h2>
    <div class="cred-list">${list.map(c => `<div><b>${esc(c.what)}</b>: ${esc(c.who)}${c.license ? ', ' + esc(c.license) : ''}${c.url ? ` (<span class="u">${esc(c.url)}</span>)` : ''}</div>`).join('')}</div>
    <button class="btn gold" id="bCx">Back</button></div>`);
  $('#bCx').onclick = closeOv; focusBtn('#bCx');
}

/* ---------- top buttons and keys ---------- */
function updateTop(){ $('#tbSound').textContent = settings.sound ? '🔊' : '🔇'; $('#tbRead').classList.toggle('off', !settings.read); $('#tbMusic').classList.toggle('off', !settings.music); }
$('#tbMusic').onclick = () => { settings.music = !settings.music; saveSettings(); updateTop(); if (!settings.music) stopMusic(); else if (S) boardMusic(); };
$('#tbSound').onclick = () => { settings.sound = !settings.sound; if (!settings.sound) stopMusic(); saveSettings(); updateTop(); };
$('#tbRead').onclick = () => { settings.read = !settings.read; if (!settings.read && window.speechSynthesis) speechSynthesis.cancel(); saveSettings(); updateTop(); };
$('#tbFull').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); };
$('#tbHome').onclick = () => {
  if (S && S.phase !== 'done' && !confirm('Go to the main menu? This game is saved, so you can continue it later.')) return;
  stopMusic(); home();
};
document.addEventListener('keydown', e => {
  const tg = e.target && e.target.tagName;
  if (keyHandler && tg !== 'INPUT' && tg !== 'TEXTAREA') keyHandler(e);
});
document.addEventListener('pointerdown', () => actx(), {once:true});

/* what the Game Maker (maker.js) uses */
window.QS = {$, $$, esc, money, shuffle, store, THEMES, MUSIC, COLORS, pic, picInto, applyLook, music, stopMusic, play, SFX, toast,
  home, pickGame, gameTitle, credits, closeOv, showOv, myGames, setMyGames, builtIn, findGame, gameName, nRows, nCats, valueOf};
updateTop();
/* ?game=<id> opens one ready-made game straight away, for a link sent to a teacher (HoS 2026-12-17: "a normal link") */
const wantGame = new URLSearchParams(location.search).get('game');
if (wantGame && !window.QS_ONLY) { const b = builtIn().find(x => x.id === wantGame); if (b) { window.QS_ONLY = b; window.QS_JUST_PLAY = true; } }
document.addEventListener('DOMContentLoaded', () => { if (window.QSM && window.QSM.init) window.QSM.init(); home(); });
})();
