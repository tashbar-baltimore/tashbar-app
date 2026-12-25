/* Sky Command sound, shared by Valley Post and Island Relief (the race keeps its own, the same idea).
   Library recordings only (art/sounds, catalog rows); no sound is made in code. Nothing plays before his first tap or key.
   - the engine: two loops (motor, air) whose pitch and loudness follow the plane every frame (speed, throttle, turbo, on the ground);
   - events: the game says what happened (turbo, ring, drop, touchdown, takeoff, right, miss ...) and this file picks the recordings;
     every event is written to A.log with its time, so a test can check that the sound came at the moment it happened;
   - spoken words come first: loops and music go quiet while the voice speaks; one volume, kept between flights; pause stops all.
   The motor loop is the race's stand-in (sfx-launch, slowed); a real propeller loop is ordered from the art desk (docs/art-orders/SKY-AUDIO-1.md). */
export function skyAudio(files, opt = {}) {
  const OFF = opt.off === true;
  let ac = null, master = null, vol = +(localStorage.getItem('sky-vol') ?? 0.8), muted = localStorage.getItem('sky-mute') === '1', paused = false;
  const buf = {}, L = {}, last = {}, log = [], T0 = performance.now();
  const talking = () => { try { return speechSynthesis.speaking; } catch (e) { return false; } };
  const EVENTS = Object.assign({   /* event -> [recording, loudness, speed]; one event can be two recordings */
    turbo: [['boost', 0.7, 1.15], ['whoosh', 0.55, 1.2]], ring: [['sparkle', 0.55, 1.25]], drop: [['whoosh', 0.45, 0.9]],
    touchdown: [['land', 0.8, 1]], takeoff: [['boost', 0.45, 0.8]], approach: [['wind', 0.45, 0.9]],
    right: [['right', 0.8, 1]], miss: [['miss', 0.8, 1]], storm: [['thunder', 0.55, 1], ['miss', 0.7, 1]], cloud: [['whoosh', 0.6, 0.85]],
    load: [['load', 0.6, 1]], kit: [['kit', 0.7, 1]], win: [['win', 0.8, 1]], splash: [['water', 0.6, 1]], horn: [['horn', 0.45, 1]] }, opt.events || {});   /* a page can name other recordings for an event (the SKY-AUDIO-1 preview set) */
  const ld = (k) => fetch(files[k]).then((r) => r.arrayBuffer()).then((a) => ac.decodeAudioData(a)).then((b) => { buf[k] = b; }).catch(() => {});
  const loop = (k) => { if (!buf[k] || L[k]) return; const src = ac.createBufferSource(), g = ac.createGain(); src.buffer = buf[k]; src.loop = true; g.gain.value = 0; src.connect(g).connect(master); src.start(); L[k] = { src, g }; };
  const A = {
    log, stats: { plays: 0, loops: 0 }, set: opt.set || 'library', loaded: () => Object.keys(buf), state: () => (ac ? ac.state : 'none'), gain: () => (master ? master.gain.value : null),
    start() { if (ac || OFF) return; try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = muted ? 0 : vol; master.connect(ac.destination);
      Promise.all(Object.keys(files).map(ld)).then(() => { ['motor', 'air', 'music'].forEach(loop); A.stats.loops = Object.keys(L).length; }); } catch (e) {} },
    play(k, g = 0.8, r = 1) { if (!ac || !buf[k] || paused) return false; const now = performance.now(); if (last[k] && now - last[k] < 110) return false; last[k] = now;
      const src = ac.createBufferSource(), gn = ac.createGain(); src.buffer = buf[k]; src.playbackRate.value = r; gn.gain.value = g * (talking() ? 0.45 : 1); src.connect(gn).connect(master); src.start(); A.stats.plays++; return k; },
    event(name, info) { const L0 = { t: +((performance.now() - T0) / 1000).toFixed(2), e: name, ...(info || {}) }; log.push(L0); if (log.length > 400) log.shift();
      L0.played = (EVENTS[name] || [[name, 0.8, 1]]).map(([k, g, r]) => A.play(k, g, r)).filter(Boolean); },   /* which recordings really started, in the same call */
    /* every frame: v = speed, vmax = top speed, thr = -1..1 (Slower..Faster), surge = turbo left (0..1), ground = on the runway, still = paused or not started */
    engine(s) { if (!ac || !L.motor) return; const q = s.still || paused ? 0 : talking() ? 0.35 : 1, sp = Math.min(1.3, s.v / (s.vmax || 40)), t = ac.currentTime;
      const mr = (s.ground ? 0.42 : 0.55) + sp * 0.5 + (s.thr || 0) * 0.06 + (s.surge || 0) * 0.22, mg = ((s.ground ? 0.05 : 0.07) + sp * 0.07 + (s.surge || 0) * 0.05) * q;
      L.motor.src.playbackRate.setTargetAtTime(mr, t, 0.08); L.motor.g.gain.setTargetAtTime(mg, t, 0.1);
      if (L.air) { L.air.src.playbackRate.setTargetAtTime(0.6 + sp * 0.55 + (s.surge || 0) * 0.2, t, 0.12); L.air.g.gain.setTargetAtTime((s.ground ? 0.01 : 0.03 + sp * 0.12 + (s.surge || 0) * 0.08) * q, t, 0.15); }
      if (L.music) L.music.g.gain.setTargetAtTime((opt.music ?? 0.06) * q, t, 0.3);
      A.now = { motorRate: +mr.toFixed(3), motorGain: +mg.toFixed(3) }; },
    pause(on) { paused = on; if (ac) { if (on) ac.suspend(); else ac.resume(); } },
    setVol(x) { vol = x; localStorage.setItem('sky-vol', x); if (master && !muted) master.gain.value = x; },
    mute(on) { muted = on; localStorage.setItem('sky-mute', on ? '1' : '0'); if (master) master.gain.value = on ? 0 : vol; },
    muted: () => muted, running: () => !!ac };
  const go = () => A.start(); addEventListener('pointerdown', go, true); addEventListener('keydown', go, true);
  return A; }
