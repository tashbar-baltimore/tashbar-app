/* v2/app/games/parkour/game.js: SKYLINE PARKOUR, the play (seat ADV-PARKOUR, 2026-12-25; GAMES-2-REBUILD.md adventure #20,
   Meir 00:51 ET: "Skyline Parkour: climb/leap/route across rooftops ... math select routes and earned special moves").
   He is the city's rooftop courier. The city is a number line standing up: the street is 0, roofs are above it, the cellars,
   the canal docks and the subway are below it. Adding and taking away negatives (g6-math/int7a) IS how he moves.
   One shift = three jobs, each a different action (catalog 032):
     1 THE LIFT (morning): he rides the window-washer lift from the start floor and stops on the floor he worked out (020, 002).
     2 THE ROOFTOP RUN (noon): he runs, vaults the vents and chimneys, climbs or drops between three levels, and leaps into the
       door on the level the call names; the two other doors are real slips (017, 045). A Wall-run he earned is his to fire (053).
     3 THE ZIP LINE (dusk, rain, wind): he types the change from one roof to another (end - start); his own number sets where the
       line ends, and he rides it there (083, 026, 028). A wrong number really lands him on the wrong ledge.
   Teaching: the first call of each job is Watch me (the courier does it, step by step on the standing number line); the second is
   done together (a coach line, unpaid); then alone. A miss names his slip, shows the right path, and the call comes back at the end
   of the job unpaid (063). The same slip twice opens the lesson's teaching (GKIT.sameTwice, 065).
   Progress that stays: every delivery lights a window of the city on the title (057); gloves and spring shoes are earned by
   deliveries and change how he climbs and vaults (054); a private best per mission (068).
   Idle earns nothing: the lift waits for Deliver, the runner stops at the edge until he leaps, the zip waits for a number.
   Controls: arrows / WASD, Space (vault, leap, deliver), Enter, F (Wall-run / spin), digits and minus (zip), P / Esc pause.
   Touch: the pad. Money: STAGE.right / STAGE.wrong only; the server sets every amount. */
(function () {
  'use strict';
  const S = window.STAGE, K = window.GKIT, B = window.PARKOURBANK;
  const $ = (q) => document.querySelector(q);
  const Q = new URLSearchParams(location.search);
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  const N = B.N, SKILL = 'MATH.NUM.L07.01';
  const PIC = { open: '/pics/game-harbour-title.webp', end: '/pics/baltimore-skyline.webp' };
  const SND = { step: 'game-sfx-step', bump: 'sfx-bump-1', vault: 'sfx-swish-1', leap: 'sfx-whoosh', zip: 'sfx-whoosh-2', lift: 'game-sfx-lever',
    door: 'royal-door-open', right: 'sfx-right-5', job: 'sfx-fanfare-1', click: 'game-sfx-click', rise: 'game-sfx-rise', splash: 'game-sfx-water',
    wind: 'game-sfx-wind', spark: 'game-sfx-sparkle', pop: 'sfx-pop-1', boing: 'sfx-boing-1', cat: 'sfx-animal-cat' };
  /* (the files, named so v2/build.js copies them: /sounds/game-sfx-step.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-swish-1.mp3 /sounds/sfx-whoosh.mp3
     /sounds/sfx-whoosh-2.mp3 /sounds/game-sfx-lever.mp3 /sounds/royal-door-open.mp3 /sounds/sfx-right-5.mp3 /sounds/sfx-fanfare-1.mp3
     /sounds/game-sfx-click.mp3 /sounds/game-sfx-rise.mp3 /sounds/game-sfx-water.mp3 /sounds/game-sfx-wind.mp3 /sounds/game-sfx-sparkle.mp3
     /sounds/sfx-pop-1.mp3 /sounds/sfx-swish-2.mp3 /sounds/sfx-boing-1.mp3 /sounds/sfx-animal-cat.mp3 /sounds/game-music-city.mp3 /sounds/game-music-play.mp3
     /sounds/game-music-boss.mp3 /sounds/game-jingle-summit.mp3) */
  const JOBS = [
    { id: 'lift', name: 'Job 1 · The Lift', goal: 'Ride the lift. Stop on the answer floor.', sky: 'morning' },
    { id: 'run', name: 'Job 2 · The Rooftop Run', goal: 'Run, vault, and leap into the right door.', sky: 'noon' },
    { id: 'zip', name: 'Job 3 · The Zip Line', goal: 'Type the change. Your number flies you.', sky: 'dusk' }
  ];
  const snd = (n, v) => K.sound(SND[n] || n, v == null ? 0.55 : v);
  /* spoken the way a teacher reads it: "1 + (−2)" is "1 plus negative 2" (REV2) */
  const spoken = (t) => String(t).replace(/\(([\u2212-])(\d+)\)/g, 'negative $2').replace(/\s[\u2212-]\s/g, ' minus ').replace(/\s\+\s/g, ' plus ').replace(/\s=\s/g, ' equals ').replace(/[\u2212-](\d)/g, 'negative $1');
  const say = (t) => S.speak(spoken(t));

  /* ---------------- saved on this device (never money) ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('pk-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('pk-' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const GEAR = [
    { id: 'gloves', at: 12, name: 'Grip gloves', does: 'You climb a level twice as fast.' },
    { id: 'shoes', at: 30, name: 'Spring shoes', does: 'Your vaults fly higher and faster.' },
    { id: 'line', at: 50, name: 'Silver zip line', does: 'Your zip ride throws sparks and spins.' }
  ];
  const JACKETS = [['#d84a2b', 'Red'], ['#2b6fd8', 'Blue'], ['#2c9a5a', 'Green'], ['#7a4bd0', 'Purple'], ['#e0a21c', 'Gold']];
  const lit = () => store.get('lit', 0), has = (g) => lit() >= GEAR.find((x) => x.id === g).at;
  const best = (id) => store.get('best-' + id, 0);

  /* ---------------- canvas ---------------- */
  const cv = $('#world'), cx = cv.getContext('2d');
  let VW = 0, VH = 0, DPR = 1, phone = false, quality = 1;
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, quality > 0.7 ? 1.5 : 1);
    VW = innerWidth; VH = innerHeight; phone = VW < 700;
    cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR); cv.style.width = VW + 'px'; cv.style.height = VH + 'px';
    cx.setTransform(DPR, 0, 0, DPR, 0, 0); city = null;
  }
  addEventListener('resize', resize);

  /* a seeded random, so the skyline is the same every frame */
  function rng(seed) { let s = seed | 0; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

  /* the far city: three bands of buildings with water towers, cranes and lit windows, made once per size */
  let city = null;
  function makeCity() {
    const r = rng(77), bands = [];
    for (let b = 0; b < 3; b++) {
      const list = []; let x = -100;
      while (x < 2600) {
        const w = 40 + r() * (90 - b * 10), h = (60 + r() * 160) * (1 + b * 0.35);
        const top = r() < 0.25 ? 'tank' : r() < 0.2 ? 'crane' : r() < 0.35 ? 'step' : r() < 0.3 ? 'spire' : 'flat';
        const wins = []; for (let i = 0; i < 18; i++) wins.push([r(), r(), r() < 0.45]);
        list.push({ x, w, h, top, wins, tone: r() }); x += w + 2 + r() * 14;
      }
      bands.push(list);
    }
    city = { bands };
  }
  const SKY = {
    morning: { top: '#7fb6e8', mid: '#c9e3f4', low: '#f6e7c8', sun: [0.78, 0.22, '#fff6d0'], far: ['#9fb4c8', '#7f97ad', '#5c7489'], win: 'rgba(255,240,190,.55)' },
    noon: { top: '#4f9be0', mid: '#a6d2f2', low: '#e6f1f6', sun: [0.2, 0.12, '#fffbe6'], far: ['#a9bccd', '#8aa1b6', '#677f95'], win: 'rgba(255,240,190,.35)' },
    dusk: { top: '#1d2a55', mid: '#7d4f7e', low: '#f08a4b', sun: [0.7, 0.62, '#ffb35c'], far: ['#4b3f66', '#3a3256', '#2a2442'], win: 'rgba(255,214,120,.9)' },
    night: { top: '#0b1430', mid: '#1c2b57', low: '#3c3f73', sun: [0.15, 0.15, '#f4f1dc'], far: ['#2a3358', '#202849', '#161d38'], win: 'rgba(255,220,130,.95)' }
  };
  function drawSky(kind, scroll, horizon) {
    const k = SKY[kind] || SKY.noon, g = cx.createLinearGradient(0, 0, 0, VH);
    g.addColorStop(0, k.top); g.addColorStop(0.55, k.mid); g.addColorStop(1, k.low); cx.fillStyle = g; cx.fillRect(0, 0, VW, VH);
    const [sx, sy, sc] = k.sun, rg = cx.createRadialGradient(VW * sx, VH * sy, 4, VW * sx, VH * sy, 140);
    rg.addColorStop(0, sc); rg.addColorStop(0.25, sc); rg.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = rg; cx.fillRect(0, 0, VW, VH);
    /* clouds drift */
    cx.fillStyle = kind === 'dusk' || kind === 'night' ? 'rgba(80,70,110,.45)' : 'rgba(255,255,255,.7)';
    for (let i = 0; i < 6; i++) { const x = ((i * 420 - scroll * 0.05 - T * 6) % (VW + 400) + VW + 400) % (VW + 400) - 200, y = 40 + (i * 53) % 140;
      cx.beginPath(); cx.ellipse(x, y, 70, 16, 0, 0, 7); cx.ellipse(x + 40, y - 8, 50, 14, 0, 0, 7); cx.ellipse(x - 40, y + 2, 44, 11, 0, 0, 7); cx.fill(); }
    if (!city) makeCity();
    const base = horizon == null ? VH * 0.72 : horizon;
    city.bands.forEach((list, b) => {
      const par = [0.08, 0.16, 0.3][b], off = (scroll * par) % 2500, sc2 = phone ? 0.75 : 1;
      cx.fillStyle = k.far[b];
      for (const bd of list) {
        let x = bd.x - off; if (x + bd.w < -50) x += 2500; if (x > VW + 50) continue;
        const w = bd.w * sc2, h = bd.h * sc2 * (0.7 + b * 0.15), y = base - h + b * 18;
        cx.fillRect(x, y, w, VH - y);
        if (bd.top === 'tank') { cx.fillRect(x + w * 0.3, y - 22, w * 0.3, 16); cx.fillRect(x + w * 0.33, y - 6, 2, 6); cx.fillRect(x + w * 0.55, y - 6, 2, 6); cx.beginPath(); cx.moveTo(x + w * 0.28, y - 22); cx.lineTo(x + w * 0.45, y - 32); cx.lineTo(x + w * 0.62, y - 22); cx.fill(); }
        else if (bd.top === 'crane') { cx.fillRect(x + w * 0.5, y - 60, 4, 60); cx.fillRect(x + w * 0.5 - 50, y - 60, 90, 4); cx.fillRect(x + w * 0.5 - 46, y - 56, 1, 26); }
        else if (bd.top === 'step') { cx.fillRect(x + w * 0.15, y - 14, w * 0.7, 14); cx.fillRect(x + w * 0.3, y - 26, w * 0.4, 12); }
        else if (bd.top === 'spire') { cx.fillRect(x + w * 0.45, y - 30, 4, 30); }
        if (b === 2 || kind === 'dusk' || kind === 'night') {
          cx.fillStyle = k.win;
          for (const [wx, wy, on] of bd.wins) if (on) cx.fillRect(x + 4 + wx * (w - 10), y + 8 + wy * Math.min(h - 16, 220), 3, 4);
          cx.fillStyle = k.far[b];
        }
      }
    });
  }

  /* ---------------- the courier (drawn, so his feet, hands and head always face where he goes; catalog 012, 025) ---------------- */
  const jacket = () => (JACKETS[store.get('jacket', 0)] || JACKETS[0])[0];
  function courier(x, y, s, pose, ph, face) {
    /* pose: 'run' | 'stand' | 'jump' | 'vault' | 'hang' | 'climb' | 'fall' | 'roll'; ph = the run phase; face = 1 right, -1 left */
    s = s || 1; face = face || 1; cx.save(); cx.translate(x, y); cx.scale(face * s, s);
    const sw = Math.sin(ph), sw2 = Math.sin(ph + Math.PI);
    let lean = 0, legA = 0, legB = 0, armA = 0, armB = 0, kneeA = 0, kneeB = 0, crouch = 0, rot = 0;
    if (pose === 'run') { lean = 0.22; legA = sw * 0.9; legB = sw2 * 0.9; kneeA = Math.max(0, -sw) * 1.3 + 0.2; kneeB = Math.max(0, -sw2) * 1.3 + 0.2; armA = -sw * 1.0; armB = -sw2 * 1.0; crouch = Math.abs(Math.cos(ph)) * 2; }
    else if (pose === 'jump') { lean = 0.15; legA = 0.8; legB = -0.5; kneeA = 1.5; kneeB = 0.8; armA = -2.2; armB = -1.6; }
    else if (pose === 'vault') { lean = 0.5; legA = 1.3; legB = 1.0; kneeA = 1.6; kneeB = 1.4; armA = 1.4; armB = 1.2; }
    else if (pose === 'fall') { lean = -0.1; legA = 0.3; legB = -0.3; kneeA = 0.4; kneeB = 0.6; armA = -2.6; armB = -2.4; }
    else if (pose === 'hang') { lean = 0; legA = 0.25 + sw * 0.15; legB = -0.1 + sw2 * 0.15; kneeA = 0.5; kneeB = 0.3; armA = -2.9; armB = -2.9; }
    else if (pose === 'climb') { lean = -0.05; legA = sw * 0.6 + 0.4; legB = sw2 * 0.6 + 0.4; kneeA = 1.2; kneeB = 1.2; armA = -2.5 + sw * 0.5; armB = -2.5 + sw2 * 0.5; }
    else if (pose === 'roll') { rot = ph; legA = 1.4; legB = 1.2; kneeA = 2.2; kneeB = 2.0; armA = 1.0; armB = 1.2; crouch = 6; }
    else { lean = 0.02; legA = 0.08; legB = -0.08; kneeA = 0.05; kneeB = 0.05; armA = 0.15 + Math.sin(T * 2) * 0.03; armB = -0.1; }
    cx.rotate(rot); cx.translate(0, crouch);
    const limb = (x0, y0, a, k, l1, l2, col, w) => { cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round';
      const x1 = x0 + Math.sin(a) * l1, y1 = y0 + Math.cos(a) * l1, x2 = x1 + Math.sin(a - k) * l2, y2 = y1 + Math.cos(a - k) * l2;
      cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); return [x2, y2]; };
    const hipX = 0, hipY = -30, shX = Math.sin(lean) * 22, shY = hipY - Math.cos(lean) * 22;
    /* back leg and arm (darker) */
    const fB = limb(hipX, hipY, legB, -kneeB, 15, 15, '#2a2f3a', 6); cx.fillStyle = '#1b1b1f'; cx.fillRect(fB[0] - 2, fB[1] - 2, 9, 4);
    limb(shX, shY + 2, armB, 0.6, 11, 11, '#8a2d1a', 5);
    /* body: jacket with parcel bag strap, tzitzis strings at the hip */
    cx.strokeStyle = jacket(); cx.lineWidth = 11; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(hipX, hipY); cx.lineTo(shX, shY); cx.stroke();
    cx.strokeStyle = '#5b3a1e'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(shX + 3, shY); cx.lineTo(hipX - 4, hipY + 2); cx.stroke();
    cx.fillStyle = '#a5753f'; cx.fillRect(hipX - 11, hipY - 9, 8, 9);   /* the parcel bag */
    cx.strokeStyle = '#f4f1e8'; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(hipX + 3, hipY + 1); cx.lineTo(hipX + 4 + Math.sin(ph) * 2, hipY + 9); cx.moveTo(hipX + 5, hipY + 1); cx.lineTo(hipX + 6 + Math.sin(ph + 1) * 2, hipY + 8); cx.stroke();
    /* front leg */
    const fA = limb(hipX, hipY, legA, -kneeA, 15, 15, '#353b48', 6.5); cx.fillStyle = '#111'; cx.fillRect(fA[0] - 2, fA[1] - 2, 10, 4.5);
    /* head: face toward travel, black kippah */
    const hx = shX + Math.sin(lean) * 9, hy = shY - 9;
    cx.fillStyle = '#e9b98f'; cx.beginPath(); cx.arc(hx, hy, 7.5, 0, 7); cx.fill();
    cx.fillStyle = '#3a2a1c'; cx.beginPath(); cx.arc(hx - 1, hy - 1, 7.6, Math.PI * 1.05, Math.PI * 1.75); cx.fill();
    cx.fillStyle = '#111'; cx.beginPath(); cx.ellipse(hx - 0.5, hy - 6.5, 5, 2.2, -0.15, 0, 7); cx.fill();
    cx.fillStyle = '#222'; cx.fillRect(hx + 3.5, hy - 1.5, 1.6, 1.6);
    /* front arm */
    limb(shX, shY + 2, armA, 0.6, 11, 11, jacket(), 5.5);
    cx.restore();
  }

  /* ---------------- sparks, dust, confetti, rain (adaptive: fewer when the frame is slow or Calm is on) ---------------- */
  const parts = [];
  function puff(x, y, n, col, sp, up) {
    if (K.still()) n = Math.min(n, 4); n = Math.round(n * quality);
    for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * sp, vy: -Math.random() * sp * (up || 0.6), t: 0, life: 0.6 + Math.random() * 0.6, c: col || '#d9c7a4', r: 2 + Math.random() * 3 });
  }
  function confetti(x, y, n) { const cs = ['#ffd54a', '#ff7a59', '#5ad1ff', '#7cf08a', '#ffffff', '#ff9ee0']; for (let i = 0; i < (K.still() ? 8 : n || 40); i++) parts.push({ x, y, vx: (Math.random() - 0.5) * 420, vy: -150 - Math.random() * 380, t: 0, life: 1.3 + Math.random(), c: cs[i % cs.length], r: 2.5 + Math.random() * 2.5, g: 520, sq: true }); }
  function drawParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; if (p.t > p.life) { parts.splice(i, 1); continue; }
      p.vy += (p.g || 160) * dt; p.x += p.vx * dt; p.y += p.vy * dt; cx.globalAlpha = 1 - p.t / p.life; cx.fillStyle = p.c;
      if (p.sq) { cx.save(); cx.translate(p.x - camX, p.y - camY); cx.rotate(p.t * 8); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore(); }
      else { cx.beginPath(); cx.arc(p.x - camX, p.y - camY, p.r, 0, 7); cx.fill(); } }
    cx.globalAlpha = 1;
  }
  let rain = [];
  function drawRain(dt, wind) {
    if (K.still()) return; const want = Math.round(140 * quality);
    while (rain.length < want) rain.push({ x: Math.random() * VW, y: Math.random() * VH, s: 500 + Math.random() * 300 });
    cx.strokeStyle = 'rgba(200,215,255,.45)'; cx.lineWidth = 1; cx.beginPath();
    for (const d of rain) { d.y += d.s * dt; d.x += wind * 60 * dt; if (d.y > VH) { d.y = -10; d.x = Math.random() * VW; } if (d.x > VW) d.x -= VW; if (d.x < 0) d.x += VW;
      cx.moveTo(d.x, d.y); cx.lineTo(d.x + wind * 4, d.y + 12); }
    cx.stroke();
  }

  /* ---------------- the page ---------------- */
  const ui = $('#ui');
  let R = null, paused = false, last = 0, T = 0, camX = 0, camY = 0;
  const keys = {};
  const P = { mission: Q.get('m') || null, from: Q.get('from') || '' };

  function title() { delete document.documentElement.dataset.pkMiss;
    K.hush(); R = null; paused = false; mode = 'title';
    const rec = P.mission || (best('R') >= 2 ? (best('U') >= 2 ? 'F' : 'U') : 'R');
    const n = lit(), next = GEAR.find((g) => n < g.at);
    ui.innerHTML = `<div class="pk-title"><div class="pk-tcard">
      <h1>Skyline Parkour</h1><p class="pk-tline">The city is a number line. The street is 0. Roofs are up, cellars and docks are down. Deliver every parcel to the right level.</p>
      <div class="pk-missions" role="radiogroup" aria-label="Mission">${B.missions.map((m) => `<button class="pk-mis${m.id === rec ? ' on' : ''}" data-m="${m.id}" role="radio" aria-checked="${m.id === rec}">
        <b>${m.name}</b><span>${m.grade}</span><em>${'★'.repeat(best(m.id))}${'☆'.repeat(3 - best(m.id))}</em></button>`).join('')}</div>
      <p class="pk-log">${n ? 'Windows you have lit in the city: <b>' + n + '</b>' : 'Every parcel you deliver lights a window in the city.'}${next ? ' · <b>' + next.name + '</b> at ' + next.at + '.' : ''}</p>
      <div class="pk-gear">${GEAR.map((g) => `<span class="${n >= g.at ? 'on' : ''}" title="${esc(g.does)}">${n >= g.at ? '✔' : '🔒'} ${esc(g.name)}</span>`).join('')}
        <span class="pk-jk">Jacket: ${JACKETS.map((j, i) => `<button class="pk-jbtn${store.get('jacket', 0) === i ? ' on' : ''}" data-j="${i}" aria-label="${j[1]} jacket" style="background:${j[0]}" ${i > 0 && n < i * 8 ? 'disabled' : ''}></button>`).join('')}</span></div>
      <button class="st-go pk-start" id="go">Start the shift</button>
      <p class="pk-keys"><span>← →</span> run · <span>↑ ↓</span> climb and drop · <span>Space</span> vault, leap, deliver · <span>F</span> wall-run · <span>P</span> pause</p>
    </div></div>`;
    let pick = rec;
    ui.querySelectorAll('.pk-mis').forEach((b) => { b.onclick = () => { pick = b.dataset.m; ui.querySelectorAll('.pk-mis').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
    ui.querySelectorAll('.pk-jbtn').forEach((b) => { b.onclick = () => { store.set('jacket', +b.dataset.j); ui.querySelectorAll('.pk-jbtn').forEach((x) => x.classList.toggle('on', x === b)); snd('pop', 0.4); }; });
    $('#go').onclick = () => { snd('click', 0.4); P.mission = pick; if (Q.get('skipopen') === '1' || store.get('seen', 0)) begin(); else opening(); };
  }
  function opening() {
    store.set('seen', 1);
    K.opening({ title: 'Skyline Parkour', music: 'game-music-city', scenes: [
      { bg: PIC.open, line: 'The city climbs up from the canal.', alt: 'A harbour town where stone locks climb a hill between red roofs', focus: { x: 50, y: 50, zoom: 1 } },
      { bg: PIC.open, line: 'The street is 0. Roofs are up. Docks are down.', alt: 'Red roofs above the canal and the docks below them', focus: { x: 30, y: 70, zoom: 1.6 } },
      { bg: PIC.open, line: 'You are the courier. Your math is your route.', alt: 'The high roofs of the town in the evening light', focus: { x: 70, y: 30, zoom: 1.6 } }], onDone: begin });
  }

  /* ---------------- a shift ---------------- */
  let mode = 'title';
  function begin() {
    const M = B.mission(P.mission), deal = B.deal(M.id, Q.get('seed') != null ? +Q.get('seed') : null);
    R = { M, deal, job: 0, k: 0, items: [], cur: null, first: 0, paid: 0, misses: 0, slips: {}, retry: [], state: 'intro', log: [], gt: 0,
      flow: 0, walls: 0, spins: 0, lit: 0, tq: 0 };
    const total = ['lift', 'run', 'zip'].reduce((n, j) => n + deal[j].filter((it) => !it.model && !it.coach).length, 0); R.total = total;
    S.mount({ grower: { label: 'Parcels', slots: total }, key: 'parkour-' + M.id });
    ui.innerHTML = `<div class="pk-run">
      <div id="hud"></div>
      <div class="pk-top"><div class="pk-stage" id="stg"></div><div class="pk-flow" id="flow" aria-label="Flow banked"></div><button class="pk-pause" id="pz" aria-label="Pause">⏸</button></div>
      <div class="pk-card" id="card" aria-live="polite"></div>
      <div class="pk-coach" id="coach" hidden></div>
      <div class="pk-pad" id="pad"></div></div>`;
    $('#pz').onclick = () => pause(true);
    K.music.play('game-music-city'); K.music.level(0);
    mode = 'run'; startJob({ lift: 0, run: 1, zip: 2 }[Q.get('job')] || 0);   /* ?job=run opens one job (for a teacher's look and the tests) */
  }
  function hud() { const h = $('#hud'); if (!h) return; h.innerHTML = S.hud(); S.wire();
    const f = $('#flow'); if (f) f.innerHTML = '<b>Flow</b>' + [0, 1, 2].map((i) => '<i class="' + (i < R.flow ? 'on' : '') + '"></i>') .join('') + (R.wall > 0 ? '<em>WALL-RUN!</em>' : '');
    const bw = $('#bwall'); if (bw) bw.disabled = !(R.flow > 0) || R.wall > 0 || !run || run.state !== 'go'; }
  function banner(a, b) { const d = document.createElement('div'); d.className = 'pk-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(() => d.remove(), 2200); }
  function card(h) { const c = $('#card'); if (c) c.innerHTML = h; }
  function coach(t) { const c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }
  function sayBtn(t) { return '<button class="pk-say" data-say="' + esc(t) + '" aria-label="Hear it again">🔊</button>'; }
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.pk-say'); if (b) say(b.dataset.say); });
  const later = (s, f) => R.wait.push({ at: R.gt + s, f });
  function pad(html) { const p = $('#pad'); if (p) { p.innerHTML = html; p.className = 'pk-pad pk-pad-' + JOBS[R.job].id + (touchy() ? '' : ' pk-mouse'); } }
  const touchy = () => navigator.maxTouchPoints > 0 || 'ontouchstart' in window;

  function startJob(n) {
    R.job = n; R.k = 0; R.items = R.deal[JOBS[n].id].slice(); R.retry = []; R.cur = null; R.wait = R.wait || []; R.state = 'intro';
    const J = JOBS[n]; $('#stg').innerHTML = '<b>' + J.name + '</b><span>' + J.goal + '</span>';
    banner(J.name.split(' · ')[1], J.goal); snd('job', 0.4);
    if (n === 2) K.music.play('game-music-boss');
    lift = run = zip = null; parts.length = 0; const cd = $('#card'); if (cd) cd.classList.remove('pk-left');
    if (J.id === 'lift') liftSetup(); else if (J.id === 'run') runSetup(); else zipSetup();
    later(2.0, next); hud();
  }
  /* the next call; the ones that came back after a miss go last, as practice */
  function next() {
    if (!R || R.state === 'done') return;
    if (R.k >= R.items.length) { if (R.retry.length) { R.items.push(...R.retry); R.retry = []; } else return jobDone(); }
    const it = R.cur = R.items[R.k]; it.tries = it.tries || 0;
    if (!it.model) { S.item(); if (it.tries || it.coach) { S.miss = true; S.prevMiss = !!it.tries; } }   /* a call that came back, or done together: practice, not a first try */
    R.tq = R.gt; R.state = it.model ? 'model' : 'ask';
    delete document.documentElement.dataset.pkMiss;
    const J = JOBS[R.job].id, tag = it.model ? '<span class="pk-tag">Watch me</span>' : it.coach ? '<span class="pk-tag pk-we">Together</span>' : it.tries ? '<span class="pk-tag pk-again">Try again</span>' : '';
    const ask = J === 'lift' ? 'Ride from ' + N(it.a) + '. Stop on the answer floor.' : J === 'run' ? 'Leap into the door on the answer level.' : 'Type the change: end \u2212 start. Down is \u2212.';
    const sum = J === 'zip' && (it.model || it.coach || it.tries);   /* the end − start sum is shown only on a guided call; after Together he sets it up himself (REV-ADV-PARKOUR SHOULD 1) */
    card(tag + '<p class="pk-ask"><span class="pk-num">' + esc(sum ? N(it.e) + ' \u2212 ' + B.P(it.s) : it.q) + '</span>' + (sum ? '<span class="pk-sub">' + esc(it.q) + '</span>' : '') + '</p><p class="pk-q">' + esc(ask) + '</p>' + sayBtn(J === 'zip' ? it.say + '. What is the change?' : it.say));
    coach(it.coach ? '<b>Together:</b> ' + esc(B.howTo(it)[1]) : '');
    if (!it.model && !it.coach && !it.tries) say(J === 'zip' ? it.say : it.say);
    if (J === 'lift') liftAsk(it); else if (J === 'run') runAsk(it); else zipAsk(it);
    hud();
  }
  /* he answered v (a floor, a door's level, a typed change) */
  function answer(v, el) {
    const it = R.cur, j = B.judge(it, v), rt = R.gt - R.tq;
    R.log.push({ job: JOBS[R.job].id, q: it.q, v, ok: j.ok, first: !it.tries && !it.coach && !it.model, t: +rt.toFixed(1), slip: j.slip || null });
    if (j.ok) {
      const first = !it.tries && !it.coach && !it.model;
      if (first) { R.first++; if (R.flow < 3) { R.flow++; snd('spark', 0.4); } }
      if (!it.model) S.right(el || $('#card'), { what: ['the floor', 'the door', 'the change'][R.job] });
      if (first) { R.lit++; store.set('lit', lit() + 1); }   /* only real first-try deliveries light the city (REV2) */
      R.k++; hud(); return true;
    }
    it.tries++; R.misses++; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1;
    S.wrong(el || $('#card'));
    if (!it.again) { it.again = true; R.retry.push(it); }
    R.state = 'miss'; document.documentElement.dataset.pkMiss = '1'; band.mt = 0; const pd = $('#pad'); if (pd) pd.hidden = true;   /* the miss bar and How to do it are never under the pad */
    const back = () => { if (!R || R.state !== 'miss') return; delete document.documentElement.dataset.pkMiss; band.mt = 0; const pd2 = $('#pad'); if (pd2) pd2.hidden = false; R.state = 'between'; R.k++; later(0.4, next); };
    const sent = it.model || it.coach ? false : K.sameTwice(j.slip, { skill: SKILL, line: j.why, onBack: back, fallback: (done) => howTo(it, { close: done }) });
    if (!sent) K.miss({ line: j.why, host: $('.pk-run') || document.body, howTo: (h) => howTo(it, h), onGo: back });
    hud(); return false;
  }
  function howTo(it, h) {
    R.howOpen = true; const box = document.createElement('div'); box.className = 'pk-how';
    box.innerHTML = '<div class="pk-howcard"><h2>How to do it</h2><ol>' + B.howTo(it).map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol>' + numberLine(it) + '<button class="st-go" id="howok">Got it</button></div>';
    ui.appendChild(box); say(B.howTo(it).join(' '));
    $('#howok').onclick = () => { R.howOpen = false; box.remove(); if (h && h.close) h.close(false); };
  }
  /* the standing number line inside How to do it: start, the move, the answer */
  function numberLine(it) {
    const a = it.kind === 'chg' ? it.s : it.a, e = it.ans + (it.kind === 'chg' ? it.s : 0) - (it.kind === 'chg' ? 0 : 0), end = it.kind === 'chg' ? it.e : it.ans;
    const lo = Math.min(a, end, 0) - 1, hi = Math.max(a, end, 0) + 1, n = hi - lo, step = n > 24 ? (n > 50 ? 10 : 5) : 1, h = 220;
    const y = (v) => 10 + (hi - v) / n * h;
    let s = '<svg class="pk-nl" viewBox="0 0 160 ' + (h + 20) + '" aria-label="A standing number line from ' + N(a) + ' to ' + N(end) + '"><line x1="60" x2="60" y1="10" y2="' + (h + 10) + '" stroke="#456" stroke-width="3"/>';
    for (let v = lo; v <= hi; v++) { const big = v % step === 0; s += '<line x1="' + (big ? 50 : 55) + '" x2="70" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#456" stroke-width="' + (v === 0 ? 3 : 1) + '"/>';
      if (big || v === a || v === end) s += '<text x="44" y="' + (y(v) + 4) + '" text-anchor="end" font-size="14" font-weight="' + (v === 0 || v === a || v === end ? 800 : 400) + '" fill="' + (v === 0 ? '#1a5' : '#234') + '">' + N(v) + (v === 0 ? ' street' : '') + '</text>'; }
    s += '<path d="M78 ' + y(a) + ' C 120 ' + y(a) + ', 120 ' + y(end) + ', 82 ' + y(end) + '" fill="none" stroke="#e8710a" stroke-width="3" marker-end="url(#pkar)"/>' +
      '<defs><marker id="pkar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e8710a"/></marker></defs>' +
      '<circle cx="60" cy="' + y(a) + '" r="6" fill="#2b6fd8"/><circle cx="60" cy="' + y(end) + '" r="6" fill="#1a9e4b"/>' +
      '<text x="124" y="' + ((y(a) + y(end)) / 2 + 4) + '" font-size="12" font-weight="800" fill="#e8710a">' + (end > a ? '+' : '') + N(end - a) + '</text></svg>';
    void e; return s;
  }
  function jobDone() {
    coach(''); R.state = 'between';
    card('<p class="pk-ask">' + ['The Lift: done!', 'The Rooftop Run: done!', 'The Zip Line: done!'][R.job] + '</p>');
    confetti(camX + VW / 2, camY + VH * 0.35, 60); snd('job', 0.5);
    if (R.job < 2) later(1.6, () => startJob(R.job + 1)); else later(1.6, finish);
  }

  /* ================= JOB 1: THE LIFT (a standing number line; he rides it and stops on the answer floor) ================= */
  let lift = null;
  function liftSetup() {
    const [lo, hi] = R.M.lift; const fh = clamp(Math.round((VH * 0.62) / 15), 22, 40);
    lift = { lo, hi, fh, f: 0, y: 0, tf: 0, moved: 0, hold: 0, dir: 0, rep: 0, door: null, ghost: null, path: null, step: 0 };
    lift.y = lift.f; camY = -fh * 0 - VH * 0.5;
    $('#card').classList.add('pk-left'); pad('<div class="pk-lbtns"><button class="pk-b pk-up" id="lu" aria-label="Lift up">▲<small>up</small></button><button class="pk-b pk-dn" id="ld" aria-label="Lift down">▼<small>down</small></button></div><button class="pk-b pk-deliver" id="ldel">Deliver<small>Space</small></button>');
    hold($('#lu'), 'u'); hold($('#ld'), 'd'); $('#ldel').onclick = () => liftDeliver();
  }
  const towerX = () => (phone ? VW * 0.36 : VW * 0.5);
  const floorY = (f) => -f * lift.fh;   /* world y of a floor (the street, 0, is y 0) */
  function liftAsk(it) {
    lift.f = it.a; lift.moved = 0; lift.door = null; lift.path = null; lift.ghost = null; lift.goTo = it.a; lift.start = it.a;
    snd('lift', 0.35);
    if (it.model) { const st = B.howTo(it); let i = 0; const mv = (it.op === '+' ? it.b : -it.b), d = Math.sign(mv); lift.auto = { left: Math.abs(mv), d, t: 1.8 };
      const show = () => { if (!R || R.state !== 'model' || R.cur !== it) return; coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(st[i])); say(st[i]); i++; if (i < st.length) later(2.4, show); };
      show(); }
  }
  function liftMove(d) {
    if (!lift || R.state !== 'ask' || paused) return;
    const nf = clamp(lift.f + d, lift.lo, lift.hi); if (nf === lift.f) { snd('bump', 0.3); return; }
    lift.f = nf; lift.moved += d; snd('step', 0.18);
  }
  function liftDeliver() {
    if (!lift || R.state !== 'ask' || paused || Math.abs(lift.y - lift.f) > 0.15) return;
    if (lift.f === lift.start && lift.moved === 0) { coach('<b>First ride the lift.</b> ▲ or ▼, then Deliver.'); return; }
    const it = R.cur, ok = answer(lift.f, $('#ldel'));
    lift.door = { f: lift.f, ok, t: 0 };
    if (ok) { snd('door', 0.5); confetti(towerX() + 70, floorY(lift.f) - lift.fh * 0.5, 36); later(1.1, next); R.state = 'between'; }
    else { lift.path = { from: it.a, to: it.ans }; }
  }
  function liftStep(dt) {
    const L = lift, it = R.cur;
    if (L.auto && R.state === 'model' && it) { L.auto.t -= dt; if (L.auto.t <= 0 && L.auto.left > 0) { L.f += L.auto.d; L.moved += L.auto.d; L.auto.left--; L.auto.t = 0.42; snd('step', 0.15); }
      if (L.auto.left === 0 && L.auto.t <= 0 && !L.auto.done) { L.auto.done = true; L.door = { f: L.f, ok: true, t: 0 }; snd('door', 0.5); confetti(towerX() + 70, floorY(L.f) - L.fh * 0.5, 24); answer(L.f); R.state = 'between'; later(2.2, next); } }
    /* held arrow repeats, faster the longer he holds (the Free Runner tower is tall) */
    const d = (keys.u ? 1 : 0) - (keys.d ? 1 : 0);
    if (d && R.state === 'ask') { if (L.dir !== d) { L.dir = d; L.hold = 0; L.rep = 0; } else { L.hold += dt; const rate = L.hold < 0.45 ? 0 : clamp(3 + L.hold * 4, 3, R.M.id === 'F' ? 16 : R.M.id === 'U' ? 9 : 5); L.rep += rate * dt; while (L.rep >= 1) { L.rep--; liftMove(d); } } }
    else L.dir = 0;
    L.y = lerp(L.y, L.f, Math.min(1, dt * 12)); if (Math.abs(L.y - L.f) < 0.01) L.y = L.f;
    if (L.door) L.door.t += dt;
    /* the camera keeps the lift a little above the middle */
    const want = L.path ? (floorY(L.path.from) + floorY(L.path.to)) / 2 - (band.top + (band.bot || VH)) / 2 : floorY(L.y) - VH * 0.52; camY = lerp(camY, want, Math.min(1, dt * 5)); camX = 0;
  }
  function liftDraw() {
    const it = R.cur, L = lift, tx = towerX(), tw = phone ? 120 : 210, fh = L.fh, top = floorY(L.hi) - fh, bot = floorY(L.lo);
    drawSky('morning', 0, -camY > 0 ? VH * 0.72 : VH * 0.72 - camY * 0.2);
    /* the street and the ground cut away below it */
    const sy = 0 - camY;
    const g = cx.createLinearGradient(0, sy, 0, bot - camY + 60); g.addColorStop(0, '#6b5a48'); g.addColorStop(0.08, '#58493b'); g.addColorStop(1, '#2d2620');
    cx.fillStyle = g; cx.fillRect(0, sy, VW, Math.max(0, VH - sy));
    /* below the street, by depth: cellars, the subway (a train runs through at -8), big pipes, deep tunnels with lamps */
    for (let f = -1; f >= L.lo - 3; f--) { const y = floorY(f + 1) - camY; if (y > VH || y + fh < sy) continue;
      cx.fillStyle = f > -6 ? (f % 2 ? '#5d4c3c' : '#594837') : f > -16 ? (f % 2 ? '#463f43' : '#423b3f') : f > -30 ? (f % 2 ? '#37434d' : '#334049') : (f % 2 ? '#2c3140' : '#292e3c');
      cx.fillRect(0, y, VW, fh + 1); if (f % 5 === 0) { cx.fillStyle = '#ffd98a'; cx.beginPath(); cx.arc(tx - 40, y + fh * 0.4, 3, 0, 7); cx.fill(); cx.beginPath(); cx.arc(tx + tw + 110, y + fh * 0.4, 3, 0, 7); cx.fill(); } }
    if (L.lo <= -9) { const y = floorY(-7) - camY, h = fh * 2; if (y < VH && y + h > 0) {
      cx.fillStyle = '#1d1a1e'; cx.fillRect(0, y, VW, h); cx.fillStyle = '#6b6f75'; cx.fillRect(0, y + h - 5, VW, 3);
      const tl = 520, trx = ((T * 160) % (VW + tl * 2)) - tl; cx.fillStyle = '#c8d2dc'; cx.fillRect(trx, y + h * 0.18, tl, h * 0.74); cx.fillStyle = '#2b6fd8'; cx.fillRect(trx, y + h * 0.62, tl, 4);
      cx.fillStyle = '#fff2b8'; for (let wx = trx + 14; wx < trx + tl - 20; wx += 34) cx.fillRect(wx, y + h * 0.28, 20, h * 0.24);
      cx.font = '700 12px system-ui'; cx.fillStyle = 'rgba(255,255,255,.75)'; cx.textAlign = 'left'; cx.fillText('subway', 10, y + 12); } }
    if (L.lo <= -19) { const y = floorY(-18) - camY + fh * 0.3; if (y > -20 && y < VH) { cx.fillStyle = '#7d8c96'; cx.fillRect(0, y, VW, 10); cx.fillRect(0, y + 16, VW, 7); cx.fillStyle = '#b5482e'; for (let px = 60; px < VW; px += 240) cx.fillRect(px, y - 4, 8, 18); } }
    cx.fillStyle = 'rgba(0,0,0,.12)'; for (let f = -2; f >= L.lo - 2; f -= 3) { const y = floorY(f) - camY; if (y > 0 && y < VH) cx.fillRect(0, y, VW, 2); }
    for (let i = 0; i < 40; i++) { cx.fillStyle = 'rgba(0,0,0,.08)'; cx.fillRect((i * 97) % VW, sy + 20 + ((i * 53) % Math.max(40, bot - camY - sy)), 18, 5); }
    cx.fillStyle = '#8f8a83'; cx.fillRect(0, sy - 6, VW, 10); cx.fillStyle = '#4a4744'; cx.fillRect(0, sy + 4, VW, 4);
    /* the tower: above the street brick and glass, below it stone cellars */
    for (let f = L.hi; f >= L.lo; f--) {
      const y = floorY(f) - camY; if (y < -fh || y - fh > VH) continue;
      const above = f > 0;
      cx.fillStyle = above ? (f % 2 ? '#b8735a' : '#b06c53') : (f % 2 ? '#6d6a63' : '#66635c'); cx.fillRect(tx, y - fh, tw, fh);
      cx.fillStyle = 'rgba(0,0,0,.18)'; cx.fillRect(tx, y - 2, tw, 2);
      /* windows: lit when he delivered there this shift */
      for (let w = 0; w < 4; w++) { const wx = tx + 14 + w * (tw - 28) / 4, ww = (tw - 28) / 4 - 10;
        const on = L.door && L.door.f === f && L.door.ok && w === 3;
        cx.fillStyle = on ? '#ffe28a' : above ? '#cfe6f2' : '#3c3a37'; cx.fillRect(wx, y - fh + 5, ww, fh - 11);
        if (above && !on) { cx.fillStyle = 'rgba(255,255,255,.35)'; cx.fillRect(wx + 2, y - fh + 6, 3, fh - 13); } }
      /* the floor name on the left: every floor (Rookie), every 5 or 10 (Runner, Free Runner), always 0 */
      const big = f === 0 || f % R.M.label === 0;
      cx.fillStyle = f === 0 ? '#1a7a3c' : '#24313d'; cx.fillRect(tx - (big ? 16 : 9), y - 1, big ? 16 : 9, 2);
      if (big) { cx.font = '800 ' + (f === 0 ? 17 : 15) + 'px system-ui, sans-serif'; cx.textAlign = 'right'; cx.textBaseline = 'middle';
        const t = f === 0 ? 'Street 0' : N(f); const w = cx.measureText(t).width + 10; cx.fillStyle = f === 0 ? 'rgba(26,122,60,.92)' : 'rgba(255,255,255,.92)'; cx.fillRect(tx - 22 - w, y - 11, w, 22);
        cx.fillStyle = f === 0 ? '#fff' : '#1b2a38'; cx.fillText(t, tx - 27, y); }
    }
    /* the roof: a water tank */
    const ry = top - camY; cx.fillStyle = '#7a4c34'; cx.fillRect(tx - 6, ry + fh - 8, tw + 12, 8);
    cx.fillStyle = '#6a5a4a'; cx.fillRect(tx + tw * 0.6, ry - 26 + fh - 8, 36, 26); cx.beginPath(); cx.moveTo(tx + tw * 0.6 - 4, ry + fh - 34); cx.lineTo(tx + tw * 0.6 + 18, ry + fh - 48); cx.lineTo(tx + tw * 0.6 + 40, ry + fh - 34); cx.fill();
    /* the cables and the lift */
    const ly = floorY(L.y) - camY, lx = tx + tw + 6;
    cx.strokeStyle = '#333'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(lx + 8, ry + fh - 8); cx.lineTo(lx + 8, ly - 46); cx.moveTo(lx + 62, ry + fh - 8); cx.lineTo(lx + 62, ly - 46); cx.stroke();
    cx.fillStyle = '#e8b21c'; cx.fillRect(lx, ly - 4, 72, 8); cx.fillStyle = '#c8930c'; cx.fillRect(lx, ly - 30, 3, 26); cx.fillRect(lx + 69, ly - 30, 3, 26); cx.fillRect(lx, ly - 30, 72, 3);
    /* the floor readout on the lift */
    cx.fillStyle = '#10202c'; cx.fillRect(lx + 46, ly - 62, 44, 24); cx.fillStyle = '#7cf08a'; cx.font = '800 16px ui-monospace, monospace'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(N(L.f), lx + 68, ly - 50);
    courier(lx + 26, ly - 4, 1.05, R.state === 'ask' && (keys.u || keys.d) ? 'climb' : 'stand', T * 6, -1);
    /* the parcel door at the floor he stopped on */
    if (L.door) { const dy = floorY(L.door.f) - camY, open = Math.min(1, L.door.t * 3);
      cx.fillStyle = L.door.ok ? 'rgba(255,226,138,' + (0.5 + 0.5 * open) + ')' : 'rgba(255,120,90,.55)'; cx.fillRect(tx + tw - 40, dy - fh + 4, 36, fh - 8); }
    /* after a miss: the right path, start to the answer floor */
    if (L.path) { const a = floorY(L.path.from) - camY, b = floorY(L.path.to) - camY, x = tx - 70;
      cx.strokeStyle = '#1a9e4b'; cx.lineWidth = 4; cx.setLineDash([8, 6]); cx.beginPath(); cx.moveTo(x, a - fh / 2); cx.lineTo(x, b - fh / 2); cx.stroke(); cx.setLineDash([]);
      cx.fillStyle = '#1a9e4b'; cx.beginPath(); cx.arc(x, b - fh / 2, 9, 0, 7); cx.fill(); cx.font = '800 15px system-ui'; cx.textAlign = 'right'; cx.fillText(N(L.path.to), x - 14, b - fh / 2); }
    /* moves so far (Rookie only: the number line model, counted for him) */
    if (R.state === 'ask' && L.moved && it && (it.coach || it.tries)) { cx.font = '700 14px system-ui'; cx.fillStyle = '#fff'; cx.textAlign = 'left'; cx.fillText((L.moved > 0 ? 'up ' : 'down ') + Math.abs(L.moved), lx + 96, ly - 50); }
  }

  /* ================= JOB 2: THE ROOFTOP RUN (three levels; climb, drop, vault; leap into the door on the answer level) ================= */
  let run = null;
  const SEG = 2300, GAP = 170;
  function runSetup() {
    run = { x: 0, v: 0, tier: 1, ty: 1, climb: 0, from: 1, jump: null, seg: 0, segX: 0, obs: [], birds: [], cat: null, state: 'go', stumble: 0, doors: null, ph: 0, edge: false, msg: 0 };
    R.wall = 0; camX = 0; camY = 0;
    pad('<div class="pk-lbtns"><button class="pk-b pk-up" id="ru" aria-label="Climb up a level">▲<small>climb</small></button><button class="pk-b pk-dn" id="rd" aria-label="Drop down a level">▼<small>drop</small></button></div>' +
      '<div class="pk-rbtns"><button class="pk-b pk-slow" id="rs" aria-label="Slow down">◀<small>slow</small></button><button class="pk-b pk-fast" id="rf" aria-label="Run faster">▶<small>fast</small></button></div>' +
      '<button class="pk-b pk-wall" id="bwall">Wall-run<small>F</small></button><button class="pk-b pk-deliver" id="rj">Vault / Leap<small>Space</small></button>');
    $('#ru').onclick = () => runClimb(-1); $('#rd').onclick = () => runClimb(1); hold($('#rs'), 'l'); hold($('#rf'), 'r'); $('#rj').onclick = () => runJump(); $('#bwall').onclick = () => wallRun();
  }
  const tierY = (i) => { const d = phone ? [0.5, 0.76] : [0.45, 0.79];
    let t0 = Math.max(VH * d[0], band.top + 92), t2 = Math.min(VH * d[1], (band.bot || VH) - 28); if (t2 - t0 < 120) t2 = Math.min(VH - 30, t0 + 120);
    return t0 + (t2 - t0) * i / 2; };
  function runAsk(it) {
    const r = rng((it.ans + 50) * 131 + run.seg * 7);
    run.doors = it.doors.slice(); run.segX = run.x + 140; run.edgeX = run.segX + SEG; run.doorX = run.edgeX + GAP; run.state = it.model ? 'model' : 'go'; run.seg++;
    run.obs = []; const n = R.M.id === 'R' ? 3 : 5;
    for (let i = 0; i < n * 3; i++) { const t = i % 3, x = run.segX + 380 + r() * (SEG - 1000); if (run.obs.some((o) => o.t === t && Math.abs(o.x - x) < 260)) continue;
      run.obs.push({ t, x, k: r() < 0.5 ? 'vent' : r() < 0.6 ? 'chimney' : 'box', hit: false }); }
    run.birds = []; for (let i = 0; i < 4; i++) run.birds.push({ t: i % 3, x: run.segX + 300 + r() * (SEG - 600), fly: 0 });
    run.cat = r() < 0.6 ? { t: 2, x: run.segX + SEG * 0.5, hop: 0 } : null;
    run.model = it.model ? { t: 0 } : null;
    if (it.model) { const st = B.howTo(it); let i = 0; const show = () => { if (!R || R.cur !== it || run.state === 'judged') return; coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(st[i])); say(st[i]); i++; if (i < st.length) later(2.6, show); }; show(); }
  }
  function runClimb(d, auto) {
    if (!run || paused || run.jump || run.climb > 0 || !(run.state === 'go' || run.state === 'edge' || (auto && run.state === 'model'))) return;
    const nt = clamp(run.tier + d, 0, 2); if (nt === run.tier) { snd('bump', 0.2); return; }
    run.from = run.tier; run.tier = nt; run.climb = 1; snd(d < 0 ? 'vault' : 'leap', 0.35);
    if (run.state === 'edge') run.state = 'go';
  }
  function runJump() {
    if (!run || paused || run.climb > 0 || run.jump) return;
    if (run.state === 'edge' || (run.state === 'go' && run.edgeX - run.x < 230)) { return leap(); }
    if (run.state !== 'go') return;
    run.jump = { t: 0, dur: has('shoes') ? 0.62 : 0.5, h: has('shoes') ? 70 : 52 }; snd('vault', 0.35); puff(run.x, tierY(run.ty), 6);
  }
  function leap() {
    if (R.state !== 'ask') return;
    run.state = 'leap'; run.jump = { t: 0, dur: 0.75, h: 60, leap: true, x0: run.x }; snd('leap', 0.5);
  }
  function wallRun() { if (!run || R.flow <= 0 || R.wall > 0 || run.state !== 'go') return; R.flow--; R.wall = 5; R.walls++; snd('rise', 0.5); banner('Wall-run!', 'Nothing can stop you for 5 seconds.'); hud(); }
  function runStep(dt) {
    const it = R.cur, rn = run;
    /* the model run: the courier climbs to the answer level and leaps in himself */
    if (rn.state === 'model' && it && it.model) { const want = rn.doors.indexOf(it.ans); if (rn.edgeX - rn.x < 900 && rn.tier !== want && !rn.climb) runClimb(Math.sign(want - rn.tier), true); if (rn.edgeX - rn.x < 120 && !rn.jump) { R.state = 'ask'; leap(); } }
    let target = 230 * (R.M.id === 'F' ? 1.1 : 1);
    if (keys.r) target *= 1.7; if (keys.l) target = 40; if (R.wall > 0) target *= 1.45; if (rn.stumble > 0) target = 70;
    if (rn.state === 'edge' || R.state === 'miss' || R.state === 'between' && rn.state !== 'leap' && rn.state !== 'next') target = 0;
    rn.v = lerp(rn.v, target, Math.min(1, dt * 3));
    /* the edge: he stops by himself until he leaps (idle never answers) */
    if (rn.state === 'go' && rn.x >= rn.edgeX - 8) { rn.x = rn.edgeX - 8; rn.v = 0; rn.state = 'edge'; if (!(R.cur && R.cur.coach)) coach('<b>The edge!</b> Pick your level (▲ ▼), then <b>Space</b> to leap.'); }
    if (rn.state !== 'edge') rn.x += rn.v * dt;
    rn.ph += rn.v * dt * 0.045;
    if (rn.climb > 0) { rn.climb -= dt / (has('gloves') ? 0.22 : 0.42); if (rn.climb <= 0) { rn.climb = 0; puff(rn.x, tierY(rn.tier), 6); } }
    rn.ty = rn.climb > 0 ? lerp(rn.tier, rn.from, rn.climb) : rn.tier;
    if (rn.stumble > 0) rn.stumble -= dt; if (R.wall > 0) { R.wall -= dt; if (R.wall <= 0) { R.wall = 0; hud(); } if (!K.still() && Math.random() < 0.6) puff(rn.x - 10, tierY(rn.ty) - 20, 1, '#ffd54a', 60, 0.2); }
    /* obstacles: vault them (Space), or a wall-run takes them; a bump only slows him (never costs a parcel or credit) */
    for (const o of rn.obs) if (!o.hit && o.t === rn.tier && !rn.climb && Math.abs(o.x - rn.x) < 16) {
      const air = rn.jump && !rn.jump.leap && rn.jump.t > 0.05 && rn.jump.t < rn.jump.dur - 0.05;
      o.hit = true;
      if (air || R.wall > 0) { o.cleared = true; if (R.wall > 0) puff(o.x, tierY(o.t) - 20, 8, '#ffd54a', 140); }
      else { rn.stumble = 0.7; snd('bump', 0.4); puff(o.x, tierY(o.t), 10); o.bump = 1; }
    }
    for (const b of rn.birds) if (!b.fly && b.t === rn.tier && b.x - rn.x < 90 && b.x > rn.x) { b.fly = 0.01; if (Math.random() < 0.3) K.sound('sfx-swish-2', 0.25); }
    if (rn.cat && rn.cat.t === rn.tier && Math.abs(rn.cat.x - rn.x) < 60 && !rn.cat.hop) { rn.cat.hop = 0.01; snd('cat', 0.35); }
    if (rn.jump) { rn.jump.t += dt;
      if (rn.jump.leap) { rn.x = lerp(rn.jump.x0, rn.doorX + 26, Math.min(1, rn.jump.t / rn.jump.dur)); }
      if (rn.jump.t >= rn.jump.dur) { const lp = rn.jump.leap; rn.jump = null; if (lp) landDoor(); else puff(rn.x, tierY(rn.ty), 6); } }
    let cwant = rn.x - VW * (phone ? 0.3 : 0.32);
    if (rn.doorX != null) { const k = clamp(1 - (rn.edgeX - rn.x) / 700, 0, 1), ec = clamp(rn.doorX + (phone ? 150 : 290) - VW, rn.x - VW * 0.85, rn.x - 40); cwant = lerp(cwant, ec, k); }
    camX = lerp(camX, cwant, Math.min(1, dt * 4)); camY = 0;
    if (rn.state === 'next' && rn.t0 != null) { rn.t0 -= dt; if (rn.t0 <= 0) { rn.t0 = null; rn.state = 'go'; } }
  }
  function landDoor() {
    const rn = run, v = rn.doors[rn.tier]; rn.state = 'judged'; coach('');
    const ok = answer(v, $('#rj')); rn.result = { tier: rn.tier, ok, t: 0 };
    if (ok) { snd('door', 0.5); confetti(rn.doorX + 30, tierY(rn.tier) - 40, 50); R.state = 'between'; later(1.0, () => { rn.x = rn.doorX + 60; rn.state = 'next'; rn.t0 = 0.3; rn.result = null; next(); }); }
    else { rn.missPos = rn.doors.indexOf(R.cur.ans); const back = R.cur; void back; later(0.05, () => {}); rn.onBack = () => { rn.x = rn.doorX + 60; rn.result = null; }; }
  }
  function runDraw() {
    const rn = run; drawSky('noon', camX, VH * 0.5);
    const lv = rn.doors || [6, 0, -6], sc = phone ? 1.05 : 1.35;
    /* the street (0) lies between the levels above and below it, at its true place between them */
    let streetY = VH * 0.6;
    if (lv[2] > 0) streetY = Math.min(VH - 40, tierY(2) + 70); else if (lv[0] < 0) streetY = tierY(0) - 70;
    else for (let i = 0; i < 2; i++) if (lv[i] >= 0 && lv[i + 1] <= 0) streetY = lerp(tierY(i), tierY(i + 1), lv[i] / Math.max(1, lv[i] - lv[i + 1]));
    /* the canal below the street */
    const wg = cx.createLinearGradient(0, streetY, 0, VH); wg.addColorStop(0, '#6a8b99'); wg.addColorStop(1, '#2a4d61'); cx.fillStyle = wg; cx.fillRect(0, streetY, VW, VH - streetY);
    cx.fillStyle = 'rgba(255,255,255,.2)'; for (let i = 0; i < 16; i++) cx.fillRect(((i * 131 - camX * 0.7 + T * 30) % VW + VW) % VW, streetY + 18 + (i % 5) * ((VH - streetY) / 5), 34, 2);
    /* the quay and the street along it (always there: it is 0) */
    cx.fillStyle = '#9c968c'; cx.fillRect(0, streetY - 5, VW, 10); cx.fillStyle = '#6d6861'; cx.fillRect(0, streetY + 5, VW, 5);
    for (let lx = Math.floor((camX * 0.9) / 260) * 260; lx < camX * 0.9 + VW + 260; lx += 260) { const x = lx - camX * 0.9; cx.fillStyle = '#3d4247'; cx.fillRect(x, streetY - 46, 3, 41); cx.fillStyle = '#ffe9a8'; cx.beginPath(); cx.arc(x + 1.5, streetY - 48, 5, 0, 7); cx.fill(); }
    const xe = rn.edgeX != null ? rn.edgeX - camX : VW + 50;
    /* pass 1: what holds each level up (a building, scaffolding, piles), fading so the level below stays clear */
    for (let i = 0; i < 3; i++) {
      const y = tierY(i), v = lv[i], down = i < 2 ? tierY(i + 1) - y - 18 : VH - y;
      if (v > 0) { const g = cx.createLinearGradient(0, y, 0, y + down); g.addColorStop(0, ['#a8634b', '#b47a5c', '#9b6a52'][i]); g.addColorStop(0.75, 'rgba(160,100,80,.55)'); g.addColorStop(1, 'rgba(160,100,80,0)');
        cx.fillStyle = g; cx.fillRect(-10, y, xe + 10, down);
        cx.fillStyle = 'rgba(205,232,245,.6)'; for (let wx = Math.floor(camX / 110) * 110; wx < camX + xe; wx += 110) { const sx = wx - camX + 30; if (sx > xe - 30) break; cx.fillRect(sx, y + 18, 26, Math.min(30, down * 0.4)); } }
      else if (v < 0) { cx.fillStyle = '#4a3624'; for (let wx = Math.floor(camX / 70) * 70; wx < camX + xe; wx += 70) { const sx = wx - camX; if (sx > xe) break; cx.fillRect(sx + 4, y + 8, 6, VH - y); } }
      else { cx.fillStyle = '#7b766e'; cx.fillRect(-10, y + 6, xe + 10, 14); }
    }
    /* pass 2: the surface he runs on, its signs, what is on it */
    const plates = [];
    for (let i = 0; i < 3; i++) {
      const y = tierY(i), v = lv[i];
      if (v > 0) { cx.fillStyle = '#3b3436'; cx.fillRect(-10, y - 2, xe + 10, 9); cx.fillStyle = '#c9a48a'; cx.fillRect(-10, y - 6, xe + 10, 5); }
      else if (v < 0) { cx.fillStyle = '#8a6a45'; cx.fillRect(-10, y - 2, xe + 10, 9); cx.fillStyle = 'rgba(0,0,0,.25)'; for (let wx = Math.floor(camX / 24) * 24; wx < camX + xe; wx += 24) cx.fillRect(wx - camX, y - 2, 1, 9);
        cx.strokeStyle = '#5a4630'; cx.lineWidth = 2; cx.beginPath(); for (let wx = Math.floor(camX / 70) * 70; wx < camX + xe; wx += 70) { const sx = wx - camX; cx.moveTo(sx + 7, y - 2); cx.lineTo(sx + 7, y - 22); } cx.moveTo(-10, y - 18); cx.lineTo(xe, y - 18); cx.stroke(); }
      else { cx.fillStyle = '#9c968c'; cx.fillRect(-10, y - 2, xe + 10, 9); }
      /* the edge: a clear drop into the alley */
      cx.fillStyle = 'rgba(0,0,0,.35)'; cx.fillRect(xe - 4, y - 6, 4, 22);
      for (let sx = (rn.segX || 0) + 260; sx < (rn.edgeX || 0) - 150; sx += 560) { const px = sx - camX; if (px < -90 || px > VW + 90) continue; levelSign(px, y + 16, v); }
      for (const o of rn.obs) if (o.t === i) { const px = o.x - camX; if (px < -60 || px > VW + 60) continue; obstacle(px, y, o, sc); }
      for (const b of rn.birds) if (b.t === i) { const px = b.x - camX; if (px < -40 || px > VW + 40) continue; if (b.fly) b.fly += 1 / 60; bird(px + b.fly * 160, y - 8 - b.fly * 220, b.fly); }
      if (rn.cat && rn.cat.t === i) { const px = rn.cat.x - camX; if (rn.cat.hop) rn.cat.hop = Math.min(1, rn.cat.hop + 1 / 50); cat(px, y - rn.cat.hop * 30 * Math.sin(rn.cat.hop * Math.PI), rn.cat.hop); }
      /* across the alley: the door on this level, its address plate above it */
      const dx = rn.doorX - camX;
      if (rn.doorX != null && dx < VW + 260) {
        const res = rn.result, glow = R.state === 'miss' && rn.doors && rn.doors[i] === (R.cur && R.cur.ans), bh = i < 2 ? tierY(i + 1) - y - 22 : VH - y;
        cx.fillStyle = v < 0 ? '#596a72' : v === 0 ? '#8d8a84' : '#c98a5e'; const top2 = Math.min(phone ? 104 : 132, VH * 0.17 + 20); cx.fillRect(dx, y - top2, 240, top2 + bh * 0.6);
        cx.fillStyle = '#6b3e2a'; cx.fillRect(dx - 4, y - top2 - 4, 248, 8); cx.fillStyle = '#3b3436'; cx.fillRect(dx - 6, y - 2, 252, 8);
        const open = res && res.tier === i ? Math.min(1, (res.t += 1 / 60) * 3) : 0;
        cx.fillStyle = glow ? '#1a9e4b' : res && res.tier === i ? (res.ok ? '#ffe28a' : '#ff8a6a') : '#2c1f18'; cx.fillRect(dx + 20, y - 78, 54, 78);
        cx.fillStyle = '#6a4630'; cx.fillRect(dx + 20 + open * 46, y - 78, 54 - open * 46, 78); cx.fillStyle = '#d9b44a'; cx.fillRect(dx + 64 - open * 40, y - 42, 4, 4);
        cx.fillStyle = 'rgba(205,232,245,.7)'; cx.fillRect(dx + 100, y - 100, 40, 44); cx.fillRect(dx + 170, y - 100, 40, 44);
        plates.push([dx + 84, y - 72, v, glow]);   /* drawn after every storey, so a squeezed level above never covers it (REV-ADV-PARKOUR SHOULD 4) */
      }
    }
    for (const q of plates) levelSign(q[0], q[1], q[2], true, q[3]);
    const sl = 'Street 0'; cx.font = '800 15px system-ui'; cx.textAlign = 'left'; cx.textBaseline = 'middle'; const w = cx.measureText(sl).width + 16;
    const slx = streetY > VH - 230 ? 100 : 8; cx.fillStyle = 'rgba(26,122,60,.95)'; cx.fillRect(slx, streetY - 12, w, 24); cx.fillStyle = '#fff'; cx.fillText(sl, slx + 8, streetY);
    /* the courier */
    const y = lerp(tierY(Math.floor(rn.ty)), tierY(Math.ceil(rn.ty)), rn.ty - Math.floor(rn.ty));
    let jy = 0, pose = rn.v > 20 ? 'run' : 'stand';
    if (rn.jump) { const k = rn.jump.t / rn.jump.dur; jy = -Math.sin(Math.PI * k) * rn.jump.h; pose = rn.jump.leap ? 'jump' : 'vault'; }
    if (rn.climb > 0) pose = rn.tier < rn.from ? 'climb' : 'fall';
    if (rn.stumble > 0.4) pose = 'roll';
    if (R.wall > 0 && !K.still()) { cx.fillStyle = 'rgba(255,213,74,.35)'; cx.beginPath(); cx.ellipse(rn.x - camX - 24, y - 40 + jy, 44, 24, 0, 0, 7); cx.fill(); }
    courier(rn.x - camX, y + jy, sc, pose, rn.ph, 1);
    if (rn.state === 'edge' && R.state === 'ask') { const t = 'Space: leap!'; cx.font = '800 16px system-ui'; cx.textAlign = 'center'; const tw = cx.measureText(t).width + 16;
      let lx = rn.x - camX, ly = y - 100 * sc / 1.15; if (ly - 14 < band.top + 4) { ly = y - 40; lx -= tw / 2 + 24; }   /* never under the card: beside him instead */
      cx.fillStyle = 'rgba(20,28,60,.85)'; cx.fillRect(lx - tw / 2, ly - 14, tw, 26); cx.fillStyle = '#ffd65a'; cx.fillText(t, lx, ly); }
  }
  function levelSign(x, y, v, big, glow) {
    const t = N(v), s = big ? 22 : 16; cx.font = '900 ' + s + 'px system-ui, sans-serif'; const w = Math.max(cx.measureText(t).width + 18, big ? 54 : 40);
    cx.fillStyle = glow ? '#1a9e4b' : v < 0 ? '#16324a' : v === 0 ? '#1a7a3c' : '#fff7e6'; cx.strokeStyle = '#2a2a2a'; cx.lineWidth = 2;
    cx.beginPath(); cx.roundRect ? cx.roundRect(x, y, w, s + 14, 6) : cx.rect(x, y, w, s + 14); cx.fill(); cx.stroke();
    cx.fillStyle = glow || v <= 0 ? '#fff' : '#1b2a38'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(t, x + w / 2, y + (s + 14) / 2 + 1);
  }
  function obstacle(x, y, o, k) {
    k = k || 1; cx.save(); cx.translate(x, y); cx.scale(k, k); cx.translate(-x, -y);
    const sh = o.bump ? Math.sin(T * 40) * 2 * (o.bump -= 1 / 60, Math.max(0, o.bump)) : 0;
    if (o.k === 'vent') { cx.fillStyle = '#9aa3a8'; cx.fillRect(x - 14 + sh, y - 22, 28, 22); cx.fillStyle = '#6d777c'; for (let i = 0; i < 4; i++) cx.fillRect(x - 10 + sh, y - 18 + i * 5, 20, 2); }
    else if (o.k === 'chimney') { cx.fillStyle = '#8c4a36'; cx.fillRect(x - 11 + sh, y - 34, 22, 34); cx.fillStyle = '#5f3122'; cx.fillRect(x - 13 + sh, y - 38, 26, 6);
      if (!K.still()) { cx.fillStyle = 'rgba(220,220,220,.35)'; cx.beginPath(); cx.arc(x + 4 + Math.sin(T * 2) * 4, y - 48 - (T * 20 % 20), 7, 0, 7); cx.fill(); } }
    else { cx.fillStyle = '#b48a52'; cx.fillRect(x - 13 + sh, y - 24, 26, 24); cx.strokeStyle = '#7c5a30'; cx.lineWidth = 2; cx.strokeRect(x - 13 + sh, y - 24, 26, 24); cx.beginPath(); cx.moveTo(x - 13 + sh, y - 24); cx.lineTo(x + 13 + sh, y); cx.stroke(); }
    cx.restore();
  }
  function bird(x, y, f) { cx.strokeStyle = '#444'; cx.lineWidth = 2; const w = f ? Math.sin(T * 30) * 6 : 1; cx.beginPath(); cx.moveTo(x - 7, y - w); cx.quadraticCurveTo(x - 3, y - 4, x, y); cx.quadraticCurveTo(x + 3, y - 4, x + 7, y - w); cx.stroke(); if (!f) { cx.fillStyle = '#777'; cx.beginPath(); cx.ellipse(x, y + 2, 5, 3.5, 0, 0, 7); cx.fill(); } }
  function cat(x, y, h) { cx.fillStyle = '#e08a3a'; cx.beginPath(); cx.ellipse(x, y - 8, 11, 7, 0, 0, 7); cx.fill(); cx.beginPath(); cx.arc(x + 10, y - 14, 5.5, 0, 7); cx.fill();
    cx.beginPath(); cx.moveTo(x + 7, y - 18); cx.lineTo(x + 8, y - 24); cx.lineTo(x + 11, y - 19); cx.moveTo(x + 11, y - 19); cx.lineTo(x + 14, y - 24); cx.lineTo(x + 15, y - 17); cx.fill();
    cx.strokeStyle = '#e08a3a'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x - 10, y - 8); cx.quadraticCurveTo(x - 20, y - 20 - h * 6, x - 14, y - 24); cx.stroke(); }

  /* ================= JOB 3: THE ZIP LINE (he types the change; his own number sets where the line ends) ================= */
  let zip = null;
  function zipSetup() {
    zip = { s: 0, e: 0, typed: '', fire: null, end: null, wind: 0, flash: 0, spin: 0 };
    camX = 0; camY = 0;
    pad('<div class="pk-keypad" role="group" aria-label="Type the change">' + ['7', '8', '9', '4', '5', '6', '1', '2', '3', '\u2212', '0', '⌫'].map((k) => '<button class="pk-k" data-k="' + k + '">' + k + '</button>').join('') +
      '</div><div class="pk-zipbox"><output id="zout" class="pk-out" aria-live="polite">?</output><button class="pk-b pk-deliver" id="zgo">Fire the line<small>Enter</small></button><button class="pk-b pk-wall" id="bwall">Spin<small>F</small></button></div>');
    ui.querySelectorAll('.pk-k').forEach((b) => { b.onclick = () => zipKey(b.dataset.k); });
    $('#zgo').onclick = () => zipFire(); $('#bwall').onclick = () => zipSpin();
  }
  function zipAsk(it) {
    zip.s = it.s; zip.e = it.e; zip.typed = ''; zip.fire = null; zip.end = null; zipOut();
    if (it.model) { const st = B.howTo(it); let i = 0; const show = () => { if (!R || R.cur !== it) return; coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(st[i])); say(st[i]); i++;
        if (i < st.length) later(2.6, show); else later(1.2, () => { zip.typed = String(it.ans).replace('-', '\u2212'); zipOut(); later(0.8, () => { R.state = 'ask'; zipFire(); }); }); }; show(); }
  }
  function zipOut() { const o = $('#zout'); if (o) o.textContent = zip.typed || '?'; }
  function zipKey(k) {
    if (!zip || R.state !== 'ask' || zip.fire || paused) return; snd('click', 0.25);
    if (k === '⌫') zip.typed = zip.typed.slice(0, -1);
    else if (k === '\u2212' || k === '-') zip.typed = zip.typed.startsWith('\u2212') ? zip.typed.slice(1) : '\u2212' + zip.typed;
    else if (zip.typed.replace('\u2212', '').length < 3) zip.typed += k;
    zipOut();
  }
  function zipFire() {
    if (!zip || R.state !== 'ask' || zip.fire || paused) return;
    const v = parseInt(zip.typed.replace('\u2212', '-'), 10); if (isNaN(v) || v === 0) { coach('<b>Type the change first.</b> Use \u2212 for down.'); return; }
    zip.fire = { v, t: 0, dur: 1.7 }; zip.end = zip.s + v; snd('zip', 0.55); R.state = 'zipping';
  }
  function zipSpin() { if (!zip || !zip.fire || R.flow <= 0 || zip.spin > 0) return; R.flow--; R.spins++; zip.spin = 1; snd('boing', 0.4); hud(); }
  function zipRange() { const lo = Math.min(zip.s, zip.e, 0, zip.end == null ? 0 : zip.end) - 2, hi = Math.max(zip.s, zip.e, 0, zip.end == null ? 0 : zip.end) + 2; return [lo, hi]; }
  function zipY(v) { const [lo, hi] = zipRange(), pd = $('#pad'), ph = pd && !phone ? 0 : 0, top0 = Math.max(VH * (phone ? 0.4 : 0.44), band.top + 46), bot = Math.max(top0 + 110, Math.min(VH * (phone ? 0.66 : 0.9) - ph, (band.bot || VH) - 34)), top = Math.min(top0, bot - 110); return top + (hi - v) / (hi - lo) * (bot - top); }
  function zipStep(dt) {
    zip.wind = Math.sin(T * 0.7) * 1.5 + Math.sin(T * 2.3) * 0.5;
    if (!K.still() && Math.random() < dt * 0.08) { zip.flash = 1; }
    zip.flash = Math.max(0, zip.flash - dt * 3); if (zip.spin > 0) zip.spin = Math.max(0, zip.spin - dt * 1.4);
    if (zip.fire) { zip.fire.t += dt; if (zip.fire.t >= zip.fire.dur && !zip.fire.done) { zip.fire.done = true; zipLand(); } }
  }
  function zipLand() {
    const it = R.cur, v = zip.fire.v, ok = answer(v, $('#zgo'));
    const [lo, hi] = zipRange(); void lo; void hi;
    if (ok) { snd('door', 0.5); confetti(VW * 0.78, zipY(zip.e) - 30, 60); R.state = 'between'; later(2.0, next); }
    else { if (zip.end < Math.min(zip.s, zip.e) - 1 && zip.end < 0) { snd('splash', 0.5); puff(VW * 0.78, zipY(zip.end), 20, '#bfe3ff', 200, 1.2); } }
    void it;
  }
  function zipDraw() {
    drawSky('dusk', T * 8, VH * 0.6);
    const kp = $('.pk-keypad'), kr = kp && kp.getBoundingClientRect(); if (kr && kr.width) zip.kl = kr.left;   /* hidden during a miss: keep the last place */
    const kl = !phone && zip.kl ? zip.kl : VW, ax = phone ? VW * 0.22 : VW * 0.2, bx = phone ? VW * 0.8 : Math.min(VW * 0.6, kl - 110), y0 = zipY(0), sy = zipY(zip.s), ey = zipY(zip.e);
    /* water and the street (0) */
    cx.fillStyle = '#26384f'; cx.fillRect(0, y0, VW, VH - y0); cx.fillStyle = 'rgba(255,190,120,.25)'; for (let i = 0; i < 10; i++) cx.fillRect(((i * 157 + T * 25) % VW), y0 + 20 + (i % 4) * 24, 40, 2);
    cx.fillStyle = '#8f8a83'; cx.fillRect(0, y0 - 3, VW, 6);
    /* the standing number line on the left: a mark every level, a name on 0, start, end (and every 5 or 10) */
    const [lo, hi] = zipRange(), px = phone ? 26 : 52; cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(px, zipY(hi)); cx.lineTo(px, zipY(lo)); cx.stroke();
    cx.font = '800 15px system-ui'; cx.textAlign = 'left'; cx.textBaseline = 'middle';
    const step = hi - lo > 30 ? 10 : hi - lo > 14 ? 5 : 1;
    const done = [];
    for (const v of [0, zip.s, zip.e, ...Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((v) => v % step === 0)]) {   /* 0, start and end first; no label on top of another */
      const y = zipY(v); if (done.some((d) => Math.abs(d - y) < 15)) continue; done.push(y); cx.fillStyle = v === 0 ? '#7cf08a' : '#fff'; cx.fillText(v === 0 ? (phone ? '0' : '0 street') : N(v), px + 14, y); }
    for (let v = lo; v <= hi; v++) { const y = zipY(v); cx.fillStyle = 'rgba(255,255,255,.8)'; cx.fillRect(px - 4, y - 0.5, v % step === 0 ? 14 : 8, 1.5); }
    /* the two roofs (or a dock below 0) */
    const bld = (x, y, w, below) => { cx.fillStyle = below ? '#3b4a56' : '#5a3a40'; cx.fillRect(x - w / 2, y, w, VH - y); cx.fillStyle = below ? '#7b6448' : '#3a2428'; cx.fillRect(x - w / 2 - 4, y - 4, w + 8, 8);
      cx.fillStyle = 'rgba(255,214,120,.85)'; for (let i = 0; i < 12; i++) { const wy = y + 18 + Math.floor(i / 3) * 34; if (wy > VH) break; if ((i * 7) % 3) cx.fillRect(x - w / 2 + 12 + (i % 3) * (w - 24) / 3, wy, 14, 18); } };
    bld(ax, sy, phone ? 90 : 150, zip.s < 0); bld(bx, ey, phone ? 90 : 150, zip.e < 0);
    levelSign(ax - 26, sy + 10, zip.s, true); levelSign(bx - 26, ey + 10, zip.e, true);   /* on the building fronts: never under the card */
    /* the wrong end: a ledge where his number put the line */
    const bw2 = phone ? 45 : 75, wx0 = phone ? bx - bw2 - 84 : bx + bw2 + 10;   /* a wrong number ends the line beside the roof, where his number put it: a ledge above the canal, a mooring post in it */
    if (zip.fire && zip.end !== zip.e) { const wy = zipY(zip.end); if (zip.end >= 0) { cx.fillStyle = '#b07a3a'; cx.fillRect(wx0, wy, 70, 8); cx.fillStyle = '#7a5226'; cx.fillRect(wx0 + 4, wy + 8, 6, 18); }
      else { cx.fillStyle = '#6b4a2a'; cx.fillRect(wx0 + 24, wy, 14, VH - wy); cx.fillStyle = '#e44'; cx.fillRect(wx0 + 22, wy - 4, 18, 6); }
      levelSign(phone ? wx0 - 48 : wx0 + 78, wy - 14, zip.end, false); }
    /* the line and the ride */
    if (zip.fire) { const ty = zipY(zip.end), tx2 = zip.end === zip.e ? bx : wx0 + 30, k = Math.min(1, zip.fire.t / zip.fire.dur), e2 = k * k * (3 - 2 * k);
      cx.strokeStyle = has('line') ? '#e8eef5' : '#2b2b2b'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(ax, sy - 60); cx.lineTo(tx2, ty - 40); cx.stroke();
      const rx = lerp(ax, tx2, e2), ry = lerp(sy - 60, ty - 40, e2);
      if (!K.still() && k < 1 && Math.random() < 0.7 * quality) puff(rx + camX, ry + camY, 2, has('line') ? '#cfe8ff' : '#ffd27a', 80, 0.3);
      cx.save(); cx.translate(rx, ry + 44); if (zip.spin > 0) cx.rotate((1 - zip.spin) * Math.PI * 2); cx.translate(-rx, -(ry + 44));
      courier(rx, ry + 44, phone ? 1 : 1.15, k < 1 ? 'hang' : 'stand', T * 8, zip.end > zip.s || bx > ax ? 1 : -1); cx.restore();
      if (k >= 1) { /* landed */ } }
    else courier(ax + 10, sy, phone ? 1 : 1.15, 'stand', T, 1);
    if (R.state === 'miss') { /* the right line, dotted green */ cx.strokeStyle = '#7cf08a'; cx.setLineDash([8, 6]); cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ax, sy - 60); cx.lineTo(bx, ey - 40); cx.stroke(); cx.setLineDash([]); }
    drawRain(1 / 60, zip.wind);
    if (zip.flash > 0) { cx.fillStyle = 'rgba(255,255,255,' + (zip.flash * 0.35) + ')'; cx.fillRect(0, 0, VW, VH); }
  }

  /* ---------------- the end ---------------- */
  function finish() {
    R.state = 'done'; K.music.play(null);
    const pct = R.first / R.total, stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1;
    if (stars > best(R.M.id)) store.set('best-' + R.M.id, stars);
    const mins = R.gt / 60, dpm = R.log.length / Math.max(0.5, mins);
    window.__pkEnd = { stars, first: R.first, total: R.total, walls: R.walls, spins: R.spins, decisionsPerMin: +dpm.toFixed(1), log: R.log.slice(), slips: Object.assign({}, R.slips) };
    K.payoff({ bg: PIC.end, alt: 'Tall city buildings lit up in the evening, reflected in the harbour water', line: 'Every parcel delivered! The city lights up.', stars, go: 'Next', onDone: () => endCard(stars) });
  }
  function endCard(stars) {
    mode = 'title-end';
    const lesson = P.from === 'lesson', n = lit(), got = GEAR.filter((g) => n >= g.at && n - R.lit < g.at);
    ui.innerHTML = '<div class="pk-end"><div class="pk-tcard"><h1>' + (stars === 3 ? 'All 3 stars!' : 'Shift done') + '</h1>' + S.finish(stars) +
      '<p class="pk-tline">' + R.first + ' of ' + R.total + ' right the first time · ' + R.walls + ' wall-runs · windows lit in the city: <b>' + n + '</b></p>' +
      (got.length ? '<p class="pk-unlock">New gear: <b>' + got.map((g) => esc(g.name)).join(', ') + '</b>. ' + esc(got[0].does) + '</p>' : '') +
      (lesson ? '<button class="st-go" id="back">Back to the lesson</button><button class="pk-plain" id="again">Run again</button>' : '<button class="st-go" id="again">Run again</button><button class="pk-plain" id="home">Choose a mission</button>') + '</div></div>';
    $('#again').onclick = () => begin();
    if ($('#home')) $('#home').onclick = () => title();
    if ($('#back')) $('#back').onclick = () => { K.hush(); window.parent.postMessage('half-done', location.origin); };
  }

  /* ---------------- pause ---------------- */
  function pause(on) {
    if (!R || R.state === 'done' || on === paused) return; paused = on;
    let p = $('#pause'); if (p) p.remove();
    if (on) { p = document.createElement('div'); p.id = 'pause'; p.className = 'pk-pausebox';
      p.innerHTML = '<div class="pk-tcard"><h1>Paused</h1><p class="pk-tline">Take a break. Nothing moves until you come back.</p><button class="st-go" id="resume">Keep running</button>' +
        '<label class="pk-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (no rain, fewer sparkles)</label><button class="pk-plain" id="quit">Choose a mission</button></div>';
      ui.appendChild(p); $('#resume').onclick = () => pause(false); $('#quit').onclick = () => { paused = false; title(); };
      $('#calm').onchange = (e) => { K.still(e.target.checked); };
      try { speechSynthesis.cancel(); } catch (e) {} }
    last = 0; for (const k in keys) keys[k] = false;
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });

  /* ---------------- input ---------------- */
  const CODE = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
  addEventListener('keydown', (e) => {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.state !== 'done' && !R.howOpen) { pause(!paused); e.preventDefault(); } return; }
    if (paused || !R || mode !== 'run') return;
    const J = JOBS[R.job].id, c = CODE[e.code];
    if (c) { if (!keys[c] && !e.repeat && J === 'run') { if (c === 'u') runClimb(-1); if (c === 'd') runClimb(1); }
      if (!keys[c] && !e.repeat && J === 'lift' && (c === 'u' || c === 'd') && lift) { liftMove(c === 'u' ? 1 : -1); lift.dir = c === 'u' ? 1 : -1; lift.hold = 0; lift.rep = 0; }
      keys[c] = true; e.preventDefault(); }
    if (J === 'lift' && (e.code === 'Space' || (e.code === 'Enter' && !(e.target && e.target.tagName === 'BUTTON')))) { liftDeliver(); e.preventDefault(); }
    if (J === 'run' && e.code === 'Space') { if (!e.repeat) runJump(); e.preventDefault(); }
    if (J === 'run' && e.code === 'KeyF') wallRun();
    if (J === 'zip') {
      if (/^(Digit|Numpad)\d$/.test(e.code)) zipKey(e.code.slice(-1));
      else if (e.code === 'Minus' || e.code === 'NumpadSubtract') zipKey('-');
      else if (e.code === 'Backspace') { zipKey('⌫'); e.preventDefault(); }
      else if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !(e.target && e.target.tagName === 'BUTTON')) { zipFire(); e.preventDefault(); }
      else if (e.code === 'KeyF') zipSpin();
    }
  });
  addEventListener('keyup', (e) => { const c = CODE[e.code]; if (c) keys[c] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  function hold(el, k) { if (!el) return; const on = (e) => { e.preventDefault(); if (!keys[k]) { if (R && JOBS[R.job].id === 'lift') liftMove(k === 'u' ? 1 : -1); } keys[k] = true; if (lift) { lift.dir = k === 'u' ? 1 : -1; lift.hold = 0; lift.rep = 0; } };
    const off = () => { keys[k] = false; };
    el.addEventListener('pointerdown', on); el.addEventListener('pointerup', off); el.addEventListener('pointerleave', off); el.addEventListener('pointercancel', off); }

  /* ---------------- the loop ---------------- */
  let frames = [], fps = 0;
  /* the clear band of the screen: below the card and coach, above the pad or the miss bar (REV2 MUSTs 6, A, B: nothing he must see is drawn under them) */
  const band = { top: 0, bot: 0, mt: 0 };
  function measure(dt) {
    band.mt -= dt; if (band.mt > 0 && band.bot) return; band.mt = 0.2;
    let top = 0, bot = VH;
    for (const e of [$('#card'), $('#coach')]) if (e && !e.hidden) { const r = e.getBoundingClientRect(); if (r.height && r.top < VH * 0.5) top = Math.max(top, r.bottom); }
    for (const e of [document.querySelector('.gk-miss'), $('#pad')]) if (e && !e.hidden) { const r = e.getBoundingClientRect(); if (r.height && r.top > VH * 0.45) bot = Math.min(bot, r.top); }
    const k = band.bot ? 0.5 : 1; band.top = lerp(band.top, top, k); band.bot = lerp(band.bot || bot, bot, k);
  }
  function step(dt) {
    measure(dt);
    T += dt;
    if (!R || mode !== 'run' || paused || R.howOpen) return;
    R.gt += dt;
    for (let i = R.wait.length - 1; i >= 0; i--) if (R.wait[i].at <= R.gt) { const w = R.wait.splice(i, 1)[0]; w.f(); }
    if (lift) liftStep(dt); if (run) runStep(dt); if (zip) zipStep(dt);
    if (run && R.state === 'between' && run.onBack && R.k > 0) { /* after a miss: back on the roof, the next call */ }
    if (run && run.state === 'judged' && R.state === 'between' && run.onBack) { run.onBack(); run.onBack = null; run.state = 'next'; run.t0 = 0.4; }
    if (zip && R.state === 'between' && zip.fire && zip.fire.done && !zip.ok0) { /* the next call resets the line */ }
  }
  function draw(dt) {
    if (mode === 'run' && R) { if (lift) liftDraw(); else if (run) runDraw(); else if (zip) zipDraw(); else drawSky(JOBS[R.job].sky, 0); drawParts(paused ? 0 : dt); }
    else { drawSky('night', T * 10, VH * 0.78); drawTitleCity(); }
  }
  function drawTitleCity() {
    /* the city at night: one window lit for every parcel he has delivered (saved on this device) */
    const n = lit(), r = rng(9), base = VH * 0.98; let x = -20, k = 0;
    while (x < VW + 20) { const w = 60 + r() * 70, h = 120 + r() * VH * 0.45; cx.fillStyle = '#121a33'; cx.fillRect(x, base - h, w, h);
      for (let wy = base - h + 12; wy < base - 10; wy += 22) for (let wx = x + 8; wx < x + w - 12; wx += 16) { const on = k < n; k++; cx.fillStyle = on ? '#ffd27a' : 'rgba(255,255,255,.06)'; cx.fillRect(wx, wy, 7, 10); }
      x += w + 6; }
  }
  function frame(ts) {
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; last = ts;
    step(dt); draw(dt);
    /* adaptive quality (catalog 095): a slow machine gets fewer particles and a sharper-but-smaller canvas, never smaller labels */
    frames.push(dt); if (frames.length > 90) { const avg = frames.reduce((a, b) => a + b, 0) / frames.length; fps = Math.round(1 / avg); frames = [];
      if (avg > 0.03 && quality > 0.5) { quality -= 0.25; resize(); } else if (avg < 0.02 && quality < 1) { quality += 0.25; resize(); } }
    requestAnimationFrame(frame);
  }

  /* ---------------- for the tests (a made-up boy presses the real keys; nothing here answers for him) ---------------- */
  window.__parkour = {
    state: () => R && { job: JOBS[R.job].id, state: R.state, k: R.k, cur: R.cur, first: R.first, total: R.total, flow: R.flow, wall: R.wall, gt: R.gt, misses: R.misses,
      lift: lift && { f: lift.f, y: lift.y, start: lift.start, moved: lift.moved }, run: run && { x: run.x, v: run.v, tier: run.tier, climb: run.climb, jump: !!run.jump, state: run.state, doors: run.doors, edgeX: run.edgeX, obs: run.obs.map((o) => ({ t: o.t, x: o.x, hit: o.hit, cleared: !!o.cleared })) },
      zip: zip && { s: zip.s, e: zip.e, typed: zip.typed, fire: !!zip.fire, end: zip.end }, paused, fps, quality },
    step: (dt) => { step(dt); draw(dt); }
  };

  resize(); title(); requestAnimationFrame(frame);
})();
