/* v2/app/games/switch-yard/express/express.js: THE RUNAWAY EXPRESS (G-SWITCH railway flagship, 2026-12-24; Meir 00:35, 00:46, 00:52 ET).
   He drives a steam train through one long railway: the Yard, the Countryside, the Mountain with its bridge and tunnels, to the city station.
   THE SKILL IS THE TRACK. Before each junction the signal board shows a car's sentence; he throws the switch (a button, 1-4, or Left/Right).
   The signal stays red and the train waits until he has set it: no clock on his thinking, no credit for waiting. When the train crosses the
   points, the branch he set is his answer and the train really takes it:
     right: the train runs to that place (the main line, the repair depot, a platform...) and the car couples on / the freight is unloaded;
     wrong: the train stops at the buffer of that branch, the why shows in kid words, and he backs up and takes the right branch at once
            (no pay for it; the car comes back later in the run).
   THREE STAGES THAT PLAY DIFFERENTLY (one continuous run, about 5 minutes):
     1 The Yard: route each car (a worked move first); right cars couple on, the train grows.
     2 Countryside Freight: deliveries at each platform, hills to climb with Go, animals on the line to brake for; banked steam boost (earned).
     3 Bridge and Tunnel: the bridge-keeper's MANIFEST (find the wrong line and fix it) before the bridge and before the last tunnel; the
       branches end in tunnel portals; the headlamp (earned) lights the tunnel. Then the city station.
   What is reused: the Switch Yard's answer banks, judge and why lines (../bank.js), the 2.0 stage (preview money, streak, chizuk, voice),
   the shared 3D kit (gfx-kit.js: quality, particles, crisp labels, frame meter) and the shared course geometry (race-loop.js course()),
   library models and textures (named so v2/build.js copies them): /models/game-pine-2.glb /models/game-house-2.glb /models/game-peak-2.glb
   /models/game-rock-2.glb /models/game-lantern-2.glb /models/game-shul-2.glb /models/game-cloud.glb /pics/game-tex-gravel.webp
   /pics/game-tex-meadow.webp /pics/game-tex-canyon.webp /pics/game-tex-trail.webp /pics/game-race-pano-meadow.webp /pics/game-race-pano-peak.webp
   /pics/game-race-pano-forest.webp /pics/kabc-pic-goat.webp /pics/game-e3-station.webp /pics/game-e5-crate-front.webp /pics/game-e3-reb-yona.webp
   Sounds: /sounds/game-sfx-couple.mp3 /sounds/game-sfx-lever.mp3 /sounds/game-sfx-rails.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-animal-goats.mp3
   /sounds/game-jingle-summit.mp3 /sounds/game-jingle-start.mp3 /sounds/game-sfx-wind.mp3 /sounds/sfx-whoosh.mp3; music /sounds/game-music-play.mp3.
   The engine is built from shapes to Dot's painted engine (/pics/game-e3-engine.webp: green boiler, brass bands, black stack, red wheels,
   wooden cab) until its 3D order arrives (docs/art-orders/GAME-RX-1.md). Test: v2/tests/switch-yard-express.js. */
import GFX from '../../../stage/gfx-kit.js';
import { course } from '../../../stage/race-loop.js';
import { GLTFLoader } from '../../../lib/GLTFLoader.js';
import { runHump } from './hump.js';
const THREE = GFX.THREE, { clamp, lerp, calm } = GFX;
const B = window.SWBANK, S = window.STAGE, $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lit = (h) => h.replace(/\*([^*]+)\*/, '<mark>$1</mark>');
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const Q0 = new URLSearchParams(location.search), FROM = Q0.get('from') === 'lesson' && window.parent !== window;
const KEY = 'rx1';
let SAVE = { best: {}, paint: 0, runs: 0 }; try { SAVE = Object.assign(SAVE, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(SAVE)); } catch (e) {} };
const SND = {}; let muteAll = false;
function sfx(n, v) { if (S.mute || muteAll) return; try { const a = (SND[n] = SND[n] || new Audio('/sounds/' + n + '.mp3')).cloneNode(); a.volume = v == null ? 0.6 : v; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
const MUS = { a: null, on: false };
function music(on) { MUS.on = on; try { if (!MUS.a) { MUS.a = new Audio('/sounds/game-music-play.mp3'); MUS.a.loop = true; MUS.a.volume = 0.25; } if (on && !S.mute) { const p = MUS.a.play(); if (p && p.catch) p.catch(() => {}); } else MUS.a.pause(); } catch (e) {} }
/* the rails clatter with the train's speed; the wind blows on the bridge */
const LOOP = {}; function loop(n, vol) { try { const a = LOOP[n] || (LOOP[n] = Object.assign(new Audio('/sounds/' + n + '.mp3'), { loop: true, volume: 0 }));
  const v = S.mute || muteAll ? 0 : clamp(vol, 0, 1); a.volume = lerp(a.volume, v, 0.15); if (a.volume > 0.02 && a.paused) { const p = a.play(); if (p && p.catch) p.catch(() => {}); } else if (a.volume <= 0.02 && !a.paused) a.pause(); } catch (e) {} }
setInterval(() => { if (MUS.a && MUS.on) { if (S.mute && !MUS.a.paused) MUS.a.pause(); else if (!S.mute && MUS.a.paused) music(true); } }, 800);

/* ---------- 1. what he practises: the line the lesson asked for, or the showcase run ---------- */
function linesFor() {
  const lv = Q0.get('lv'), sk = Q0.get('skill');
  const one = lv && B.level(lv) ? lv : sk && B.rung(sk).length ? B.rung(sk)[0].id : '';
  return one ? [one, one, one] : ['S1', 'AV2', 'E10'];   /* showcase: sentence or fragment, how / when / where, the word that fits */
}
const LINES = linesFor();
/* where each track goes: a real place in the railway, so the answer sends the train somewhere (Meir 00:35) */
const PLACE = { Sentence: 'Main line', Fragment: 'Repair depot', How: 'The workshop', When: 'Clock tower', Where: 'Harbor sheds' };
const STAGES = [
  { id: 'yard', name: 'The Yard', theme: 'yard', n: 6, goal: 'Route each car. The right track couples it on.', job: 'cars' },
  { id: 'country', name: 'Countryside Freight', theme: 'country', n: 6, goal: 'Deliver the freight. Climb the hills. Brake for animals!', job: 'freight', hazards: true },
  { id: 'mountain', name: 'Bridge and Tunnel', theme: 'mountain', n: 4, goal: "Fix the bridge-keeper's manifest. Pick the open tunnel.", job: 'tunnel', manifests: 2 }
];
function tracksOf(lv) { const l = B.level(lv); return B.PAIR[l.op] ? null : B.tracks[l.op]; }
/* a car: the bank's own item; the branches are its levers (sort lines: the tracks; word lines: the two words) */
function deal(lv, n, avoid) {
  const l = B.level(lv); let idx = []; for (let i = 0; i < l.count; i++) if (!avoid[lv + '#' + i]) idx.push(i);
  if (idx.length < n) { idx = []; for (let i = 0; i < l.count; i++) idx.push(i); }   /* one short line for all three stages: cars may ride again in a later stage */
  for (let t = 0; t < 60 && idx.length >= n; t++) { const a = shuffle(idx.slice()).slice(0, n); let ok = true;
    for (let k = 2; k < a.length; k++) { const r = (x) => B.judge(lv, x, '').right; if (r(a[k]) === r(a[k - 1]) && r(a[k]) === r(a[k - 2])) ok = false; }
    if (ok) { a.forEach((i) => { avoid[lv + '#' + i] = 1; }); return a.map((i) => ({ lv, i })); } }
  const out = []; while (out.length < n) shuffle(idx.slice()).forEach((i) => { if (out.length < n) out.push({ lv, i }); }); return out;
}

/* ---------- 2. the railway: one long line, laid out from the stages ---------- */
const EV = [];   /* events in order along the line: { kind: 'j' | 'm' | 'hz' | 'bridge' | 'stage' | 'end', s, ... } */
const SEGS = [];
(function layout() {
  let s = 0; const seg = (len, theme, curve, hill) => { SEGS.push({ len, theme, curve: curve || 0, hill: hill || 0 }); s += len; };
  seg(56, 'yard');
  STAGES.forEach((st, si) => {
    EV.push({ kind: 'stage', s: s - 40, st: si });
    const plan = [];
    for (let k = 0; k < st.n; k++) plan.push('j');
    if (st.manifests) { plan.splice(2, 0, 'm', 'bridge'); plan.splice(5, 0, 'm'); }
    let flip = 1, jk = 0;
    plan.forEach((p, k) => {
      if (p === 'j') { EV.push({ kind: 'j', s: s + 36, st: si, n: jk++ }); seg(36, st.theme, 0, 0); seg(78, st.theme, 0, 0);   /* the junction stretch is straight */
        const bend = (si === 0 ? 0.006 : 0.012) * flip; flip = -flip;
        if (st.hazards && k % 2 === 1) { EV.push({ kind: 'hz', s: s + 34, st: si }); }
        seg(20, st.theme, bend, st.hazards ? 0.07 : si === 2 ? 0.03 : 0); seg(20, st.theme, -bend * 0.6, st.hazards ? -0.05 : 0); }
      else if (p === 'm') { EV.push({ kind: 'm', s: s + 30, st: si }); seg(46, st.theme, 0, 0); }
      else if (p === 'bridge') { EV.push({ kind: 'bridge', s: s, len: 130, st: si }); seg(130, 'bridge', 0, 0); seg(20, st.theme, 0, 0); }
    });
    seg(40, si < 2 ? STAGES[si + 1].theme : 'city');
  });
  EV.push({ kind: 'end', s: s + 50 }); seg(150, 'city');
})();
const C = course(SEGS, 0);
const at = (s) => C.at(clamp(s, 0, C.len - 1));
const JUNCS = EV.filter((e) => e.kind === 'j');
const OFFS = { 2: [-2.7, 2.7], 3: [-4.3, 0, 4.3], 4: [-6.3, -2.1, 2.1, 6.3] };
const DIV = 20;   /* metres to swing out to a branch, and back */
function profile(j, s) { const a = s - j.s, b = j.s + 76 - s; if (a <= 0 || b <= 0) return 0; return smooth(a / DIV) * smooth(b / DIV); }
/* the line's sideways offset at s: inside a junction, the branch the train took (or is about to take); else 0 */
function offAt(s, which) { for (const j of JUNCS) { if (s > j.s && s < j.s + 76) { const k = which != null ? which : (j.took != null ? j.took : j.set != null ? j.set : null); return k == null ? 0 : profile(j, s) * j.offs[k]; } } return 0; }
function P3(s, off, up) { const a = at(s); return new THREE.Vector3(a.x + Math.cos(a.h) * off, a.y + (up || 0), -s + Math.sin(a.h) * off); }

/* ---------- 3. the world ---------- */
const box = $('#world'), canvas = document.createElement('canvas'); box.appendChild(canvas);
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { renderer = null; }
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(56, 1, 0.1, 1400);
const THEME = {
  yard: { ground: '/pics/game-tex-gravel.webp', pano: '/pics/game-race-pano-meadow.webp', fog: 0xe8dcc2, sky: 0x9cc3e6, rep: 40 },
  country: { ground: '/pics/game-tex-meadow.webp', pano: '/pics/game-race-pano-meadow.webp', fog: 0xdbe9f2, sky: 0x86b7e8, rep: 26 },
  bridge: { ground: '/pics/game-tex-cliffrock.webp', pano: '/pics/game-race-pano-peak.webp', fog: 0xd7e2ee, sky: 0x7aa9dc, rep: 24 },
  mountain: { ground: '/pics/game-tex-granite.webp', pano: '/pics/game-race-pano-peak.webp', fog: 0xd7e2ee, sky: 0x7aa9dc, rep: 24 },
  city: { ground: '/pics/game-tex-cobble.webp', pano: '/pics/game-race-pano-forest.webp', fog: 0xf0dcc0, sky: 0xf2c48a, rep: 40 }
};
let Q = null, F = null, LBL = null; const M = GFX.meter();
const TL = new THREE.TextureLoader(), texC = {};
function tex(u, r) { const k = u + (r || ''); if (texC[k]) return texC[k]; const t = TL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (r) t.repeat.set(r[0], r[1]); return (texC[k] = t); }
const MAT = {
  rail: new THREE.MeshStandardMaterial({ color: 0xb8bcc4, metalness: 0.85, roughness: 0.32 }),
  sleeper: new THREE.MeshStandardMaterial({ color: 0x4a3324, roughness: 0.9 }),
  glow: new THREE.MeshBasicMaterial({ color: 0xffd84a, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
  red: new THREE.MeshBasicMaterial({ color: 0xff3b2f }), green: new THREE.MeshBasicMaterial({ color: 0x3bff6a }), off: new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.6 }),
  post: new THREE.MeshStandardMaterial({ color: 0x2b2f36, roughness: 0.5, metalness: 0.4 }), white: new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.7 }),
  stone: new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-dressed-stone.webp'), roughness: 0.95 }), wood: new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-planks.webp'), color: 0xc8a07a, roughness: 0.85 }),
  roof: new THREE.MeshStandardMaterial({ color: 0x8c2f22, roughness: 0.8 }), dark: new THREE.MeshStandardMaterial({ color: 0x15110d, roughness: 1 }),
  water: new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-water.webp'), color: 0x9fc8e8, roughness: 0.2, metalness: 0.2 })
};
function ribbon(sA, sB, cols, step, offFn, liftFn, mat, uvx, uvz) {   /* a strip along the line: cols = list of sideways offsets */
  const pos = [], uv = [], idx = []; let rows = 0;
  for (let s = sA; s <= sB + 0.001; s += step) { const o = offFn ? offFn(s) : 0; const a = at(s);
    cols.forEach((c, j) => { const off = o + c; pos.push(a.x + Math.cos(a.h) * off, a.y + liftFn(j, s), -s + Math.sin(a.h) * off); uv.push((j / (cols.length - 1)) * uvx, s / uvz); }); rows++; }
  const n = cols.length; for (let r = 0; r < rows - 1; r++) for (let j = 0; j < n - 1; j++) { const a = r * n + j, b = a + n; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); scene.add(m); return m;
}
const BR = EV.find((e) => e.kind === 'bridge');
const inBridge = (s) => BR && s > BR.s && s < BR.s + BR.len;
const gorge = (s) => { if (!BR) return 0; const a = (s - BR.s) / BR.len; return a <= 0 || a >= 1 ? 0 : Math.sin(a * Math.PI) ** 0.6; };
let SLEEPERS = null, sleeperN = 0; const sm4 = new THREE.Matrix4(), sq = new THREE.Quaternion(), sv = new THREE.Vector3(), ss = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
function track(sA, sB, offFn, glowMat) {   /* ballast, sleepers and two rails from sA to sB, following offFn */
  const of = offFn || (() => 0);
  ribbon(sA, sB, [-1.7, -1.25, 1.25, 1.7], 2, of, (j) => (j === 0 || j === 3 ? -0.05 : 0.12), new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-gravel.webp'), color: 0xb9ab98, roughness: 1 }), 1, 4);
  [-0.72, 0.72].forEach((g) => { ribbon(sA, sB, [g - 0.07, g - 0.07, g + 0.07, g + 0.07], 2, of, (j) => (j === 0 || j === 3 ? 0.14 : 0.32), MAT.rail, 1, 1); });
  if (glowMat) return ribbon(sA, sB, [-0.9, 0.9], 2, of, () => 0.36, glowMat, 1, 1);
  for (let s = sA; s < sB && sleeperN < SLEEPERS.count; s += 0.95) { const p = P3(s, of(s), 0.2), p2 = P3(s + 0.5, of(s + 0.5), 0.2); const yaw = Math.atan2(p2.x - p.x, p2.z - p.z);
    sq.setFromAxisAngle(up, yaw); sm4.compose(p, sq, ss); SLEEPERS.setMatrixAt(sleeperN++, sm4); }
  return null;
}
function signPlate(text, sub, color) { const el = document.createElement('div'); el.className = 'rx-sign'; el.style.setProperty('--c', color || '#2f6fd0'); el.innerHTML = '<b>' + esc(text) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : ''); return el; }
const COLS = ['#2e8b57', '#c0392b', '#d98a00', '#2f6fd0'];
const loader = new GLTFLoader(), MODELS = {};
function model(name) { return MODELS[name] || (MODELS[name] = new Promise((res) => loader.load('/models/' + name + '.glb', (g) => res(g.scene), undefined, () => res(null)))); }
function heightOf(o) { const b = new THREE.Box3().setFromObject(o); return { h: b.max.y - b.min.y || 1, y0: b.min.y }; }
function cutout(url, h, aspect) { const m = new THREE.Mesh(new THREE.PlaneGeometry(h * (aspect || 1), h), new THREE.MeshBasicMaterial({ map: tex(url), transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })); m.geometry.translate(0, h / 2, 0); return m; }

function buildWorld() {
  scene.background = new THREE.Color(THEME.yard.sky); scene.fog = new THREE.Fog(THEME.yard.fog, 70, 420);
  WORLD.hemi = new THREE.HemisphereLight(0xf4f8ff, 0x7a6a55, 1.25); scene.add(WORLD.hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.1); sun.position.set(40, 70, 30); scene.add(sun, sun.target); WORLD.sun = sun;
  if (Q) Q.shadowLight(sun, 22);
  const pano = new THREE.Mesh(new THREE.CylinderGeometry(700, 700, 800, 40, 1, true), new THREE.MeshBasicMaterial({ map: tex(THEME.yard.pano, [3, 1]), side: THREE.BackSide, fog: false }));
  pano.position.y = 230; scene.add(pano); WORLD.pano = pano;
  /* the ground: one ribbon per theme stretch; it rises into hills away from the line; a gorge under the bridge */
  let i = 0; const T = C.T;
  while (i < C.n - 1) { let k = i; while (k < C.n - 1 && T[k + 1] === T[i]) k++; const th = THEME[T[i]] || THEME.yard, sA = i * 2, sB = Math.min(C.len - 1, (k + 1) * 2);
    const cols = [-160, -60, -22, -6, 6, 22, 60, 160], lift = [14, 4, 0.6, -0.15, -0.15, 0.6, 4, 14];
    ribbon(sA, sB, cols, 4, null, (j, s) => { const g = gorge(s); return lift[j] * (T[i] === 'mountain' || T[i] === 'bridge' ? 1.8 : 1) - (j >= 2 && j <= 5 ? 34 * g : j === 1 || j === 6 ? 18 * g : 0); },
      new THREE.MeshStandardMaterial({ map: tex(th.ground, [1, 1]), roughness: 0.97 }), th.rep, 320 / th.rep);
    i = k + 1; }
  if (BR) { const w = ribbon(BR.s + 10, BR.s + BR.len - 10, [-40, 40], 6, null, () => -30, MAT.water, 4, 20); w.material = MAT.water;
    const pier = new THREE.InstancedMesh(new THREE.BoxGeometry(2.2, 1, 1.4), MAT.stone, 40); let n = 0;
    for (let s = BR.s + 8; s < BR.s + BR.len - 6 && n < 40; s += 11) { const p = P3(s, 0, 0), d = 34 * gorge(s) + 2; sm4.compose(new THREE.Vector3(p.x, p.y - d / 2, p.z), sq.identity(), new THREE.Vector3(1, d, 1)); pier.setMatrixAt(n++, sm4); }
    pier.count = n; scene.add(pier);
    [-1.9, 1.9].forEach((o) => ribbon(BR.s, BR.s + BR.len, [o - 0.08, o + 0.08], 2, null, () => 1.1, MAT.wood, 1, 1));   /* the bridge's hand rails */
    ribbon(BR.s, BR.s + BR.len, [-2, 2], 2, null, () => 0.02, MAT.wood, 1, 2); }
  /* the track: the main line between junctions, and every branch of every junction */
  SLEEPERS = new THREE.InstancedMesh(new THREE.BoxGeometry(2.6, 0.14, 0.26), MAT.sleeper, 9000); scene.add(SLEEPERS);
  let last = 0;
  JUNCS.forEach((j) => {
    track(last, j.s + 1); last = j.s + 75;
    j.glow = []; j.offs.forEach((o, k) => { track(j.s, j.s + 76, (s) => profile(j, s) * o); const gm = MAT.glow.clone(); gm.opacity = 0; j.glow.push(gm); track(j.s - 6, j.s + 40, (s) => profile(j, s) * o, gm); });
    /* the signal: red until he sets the switch, then green */
    const sp = P3(j.s - 9, -2.6, 0), sig = new THREE.Group(); sig.position.copy(sp);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 4.2, 8), MAT.post); pole.position.y = 2.1; sig.add(pole);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 0.4), MAT.post); head.position.y = 4.4; sig.add(head);
    j.lampR = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), MAT.red); j.lampR.position.set(0, 4.7, 0.22); sig.add(j.lampR);
    j.lampG = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), MAT.off); j.lampG.position.set(0, 4.15, 0.22); sig.add(j.lampG);
    scene.add(sig);
    /* the switch stand by the points: its lever swings to the branch he set */
    const st = new THREE.Group(); st.position.copy(P3(j.s - 2, 2.4, 0)); const base = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.7), MAT.wood); base.position.y = 0.25; st.add(base);
    j.lever = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 6), MAT.post); j.lever.geometry.translate(0, 0.75, 0); j.lever.position.y = 0.5; st.add(j.lever);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), MAT.red); knob.position.y = 1.5; j.lever.add(knob); scene.add(st);
    /* each branch ends in a buffer (seen only when he takes the wrong branch: he stops there) and passes its place */
    j.buf = j.offs.map((o) => { const b = new THREE.Group(), p = P3(j.s + 44, o, 0); b.position.copy(p); const bar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 0.3), MAT.red); bar.position.y = 1.0; b.add(bar);
      [-0.7, 0.7].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.2, 0.2), MAT.post); l.position.set(x, 0.6, 0); b.add(l); }); b.visible = false; b.lookAt(P3(j.s + 30, o, 0)); scene.add(b); return b; });
  });
  track(last, C.len - 1);
  /* the yard: two sidings beside the line with wagons parked on them, so stage 1 is a real rail yard */
  const yEnd = EV.find((e) => e.kind === 'stage' && e.st === 1).s;
  [-8.5, 8.5].forEach((o, k) => { track(10, yEnd - 20, () => o); for (let s = 30 + k * 17; s < yEnd - 40; s += 34 + ((s * 7) % 23)) { const c = makeCar(s % 3 ? 'box' : 'flat', (s / 34) | 0); const p = P3(s, o, 0), q = P3(s + 1, o, 0); c.position.copy(p); c.lookAt(q); scene.add(c); } });
  SLEEPERS.count = sleeperN; SLEEPERS.instanceMatrix.needsUpdate = true;
  /* the tunnel portals (the mountain's junctions): a rock wall across all branches, one stone arch per branch */
  JUNCS.filter((j) => j.st === 2 && (j.n === 2 || j.n === 3)).forEach((j) => { const s = j.s + 50, wall = new THREE.Group();
    const a = at(s), cen = P3(s, 0, 0); wall.position.copy(cen); wall.rotation.y = -a.h;
    const rg = new THREE.PlaneGeometry(120, 40, 24, 8), rp = rg.attributes.position;   /* a cliff face, rough and leaning back, with the portals cut into its foot */
    for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), y = rp.getY(i) + 20; const edge = Math.abs(x) > 12 || y > 9; rp.setXYZ(i, x, y - (Math.abs(x) / 60) ** 2 * 18, edge ? -(y * 0.35) - Math.sin(x * 0.7 + y) * 1.4 : -0.3); }
    rg.computeVertexNormals(); const rock = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-cliffrock.webp', [6, 2]), roughness: 1, side: THREE.DoubleSide })); rock.position.set(0, 0, -0.4); wall.add(rock);
    j.offs.forEach((o) => { const arch = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.45, 8, 16, Math.PI), MAT.stone); arch.position.set(o, 3.2, 0.1); wall.add(arch);
      const hole = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 5.4), MAT.dark); hole.position.set(o, 2.6, 0.05); wall.add(hole); });
    scene.add(wall); j.tunnel = wall; });
  /* props: pines and houses by the line, peaks far away, lanterns in the yard, the city at the end */
  const list = { pine: [], house: [], rock: [], lantern: [] };
  for (let s = 20; s < C.len; s += 9) { const th = C.T[Math.min(C.n - 1, (s / 2) | 0)]; if (th === 'bridge') continue;
    const side = (Math.random() < 0.5 ? -1 : 1), d = 12 + Math.random() * 40;
    if (th === 'yard') { if (s % 36 < 9) list.lantern.push([s, side * 3.4]); if (Math.random() < 0.35) list.house.push([s, side * (16 + Math.random() * 20)]); }
    else if (th === 'country') { if (Math.random() < 0.7) list.pine.push([s, side * d]); if (Math.random() < 0.18) list.house.push([s, -side * (18 + Math.random() * 30)]); }
    else if (th === 'mountain') { list.pine.push([s, side * d]); if (Math.random() < 0.6) list.pine.push([s + 4, -side * (10 + Math.random() * 30)]); if (Math.random() < 0.6) list.rock.push([s, -side * (8 + Math.random() * 24)]); }
    else if (th === 'city') { if (Math.random() < 0.6) list.house.push([s, side * (11 + Math.random() * 14)]); }
  }
  const H = { pine: 7, house: 7, peak: 120, rock: 2.5, lantern: 3.2, cloud: 9 };
  Object.keys(list).forEach((k) => { const name = { pine: 'game-pine-2', house: 'game-house-2', peak: 'game-peak-2', rock: 'game-rock-2', lantern: 'game-lantern-2', cloud: 'game-cloud' }[k];
    model(name).then((m) => { if (!m || !list[k].length) return; const hh = heightOf(m), sc = H[k] / hh.h, P = GFX.propsFromModel(scene, m, list[k].length, Q);
      list[k].forEach((q, i) => { const p = P3(q[0], q[1], k === 'cloud' ? 40 + Math.random() * 30 : k === 'peak' ? -20 : 0); const base = p.y - hh.y0 * sc + (k === 'house' || k === 'pine' ? Math.abs(q[1]) > 22 ? 1.5 : 0 : 0); P.place(i, p.x, base, p.z, Math.random() * 6.28, sc * (0.8 + Math.random() * 0.4)); }); }); });
  /* the stations: the yard station at the start, the city station and its shul at the end */
  const st1 = cutout('/pics/game-e3-station.webp', 15, 1.5); st1.position.copy(P3(30, -16, 0)); st1.lookAt(P3(60, 0, 0)); scene.add(st1);
  const st2 = cutout('/pics/game-e3-station.webp', 18, 1.5); const END = EV.find((e) => e.kind === 'end'); st2.position.copy(P3(END.s + 30, 0, 0)); st2.lookAt(P3(END.s - 40, 0, 6)); scene.add(st2);
  model('game-shul-2').then((m) => { if (!m) return; const hh = heightOf(m), o = m.clone(true); o.scale.setScalar(16 / hh.h); o.position.copy(P3(END.s + 10, 24, -hh.y0 * 16 / hh.h)); scene.add(o); });
}
const WORLD = {};

/* ---------- 4. the train: Dot's engine in 3D shapes, the tender and the cars he couples on ---------- */
const PAINT = [{ boiler: 0x1f5a3c, trim: 0xc9a24a, name: 'Forest green' }, { boiler: 0x6e1f24, trim: 0xd8b25a, name: 'Royal maroon' }, { boiler: 0x1f3e7a, trim: 0xe6c66a, name: 'Midnight blue' }];
function makeEngine(paint) {
  const g = new THREE.Group(), boiler = new THREE.MeshStandardMaterial({ color: paint.boiler, roughness: 0.35, metalness: 0.35 }), brass = new THREE.MeshStandardMaterial({ color: paint.trim, roughness: 0.25, metalness: 0.9 });
  const black = new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.5, metalness: 0.5 }), redW = new THREE.MeshStandardMaterial({ color: 0xa52a1f, roughness: 0.45, metalness: 0.3 }), woodM = new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-planks.webp'), color: 0xd8a070, roughness: 0.7 });
  const add = (geo, mat, x, y, z, rx, ry, rz) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (rx) m.rotation.x = rx; if (ry) m.rotation.y = ry; if (rz) m.rotation.z = rz; m.castShadow = true; g.add(m); return m; };
  add(new THREE.BoxGeometry(1.9, 0.35, 6.2), black, 0, 0.95, 0.2);                                   /* the frame */
  add(new THREE.CylinderGeometry(0.78, 0.78, 3.6, 24), boiler, 0, 1.85, 1.0, Math.PI / 2);          /* the boiler */
  add(new THREE.CylinderGeometry(0.82, 0.82, 0.7, 24), black, 0, 1.85, 3.0, Math.PI / 2);           /* the smokebox */
  add(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 24), black, 0, 1.85, 3.36, Math.PI / 2);
  [0.0, 1.0, 2.0].forEach((z) => add(new THREE.CylinderGeometry(0.8, 0.8, 0.09, 24), brass, 0, 1.85, z - 0.2, Math.PI / 2));   /* brass bands */
  add(new THREE.CylinderGeometry(0.22, 0.3, 1.0, 14), black, 0, 3.0, 2.9);                          /* the stack */
  add(new THREE.CylinderGeometry(0.34, 0.24, 0.25, 14), black, 0, 3.55, 2.9);
  add(new THREE.SphereGeometry(0.34, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), brass, 0, 2.55, 1.4);   /* the dome */
  const cab = add(new THREE.BoxGeometry(1.95, 1.7, 1.6), woodM, 0, 2.1, -1.55);                     /* the wooden cab */
  const rg = new THREE.CylinderGeometry(1.6, 1.6, 2.0, 20, 1, false, Math.PI - 0.72, 1.44); rg.rotateX(Math.PI / 2);   /* the curved cab roof, in the engine's paint */
  const roofM = boiler.clone(); roofM.side = THREE.DoubleSide; add(rg, roofM, 0, 1.75, -1.55);
  [-0.99, 0.99].forEach((x) => add(new THREE.BoxGeometry(0.05, 0.08, 1.62), brass, x, 2.95, -1.55));
  add(new THREE.BoxGeometry(2.05, 0.35, 0.18), redW, 0, 1.05, 3.45);   /* the red buffer beam */
  [-0.7, 0.7].forEach((x) => add(new THREE.CylinderGeometry(0.13, 0.13, 0.3, 10), black, x, 1.05, 3.65, Math.PI / 2));
  [-0.99, 0.99].forEach((x) => add(new THREE.BoxGeometry(0.02, 0.6, 0.7), new THREE.MeshStandardMaterial({ color: 0x9fd0ff, roughness: 0.1, metalness: 0.3 }), x, 2.45, -1.4));
  const lamp = add(new THREE.CylinderGeometry(0.2, 0.24, 0.3, 12), brass, 0, 2.75, 3.25, Math.PI / 2);
  const lens = add(new THREE.CircleGeometry(0.17, 14), new THREE.MeshBasicMaterial({ color: 0xfff6c8 }), 0, 2.75, 3.41); g.userData.lens = lens;
  add(new THREE.ConeGeometry(0.95, 0.9, 4, 1, false, Math.PI / 4), redW, 0, 0.75, 3.55, -Math.PI / 2 + 0.25);   /* the cow-catcher */
  const wheels = [], wg = new THREE.CylinderGeometry(0.62, 0.62, 0.18, 20), hub = new THREE.CylinderGeometry(0.16, 0.16, 0.22, 10);
  [-0.92, 0.92].forEach((x) => [2.2, 0.9, -0.4].forEach((z, k) => { const w = new THREE.Group(); w.position.set(x, 0.62, z); w.rotation.z = Math.PI / 2;
    const tire = new THREE.Mesh(wg, redW); tire.castShadow = true; w.add(tire); const h = new THREE.Mesh(hub, brass); w.add(h);
    for (let sp = 0; sp < 4; sp++) { const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 1.1), black); spoke.rotation.x = sp * Math.PI / 4; w.add(spoke); }
    g.add(w); wheels.push(w); }));
  const rods = [-1.03, 1.03].map((x) => { const r = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.12, 2.7), black); r.position.set(x, 0.62, 0.9); g.add(r); return r; });
  g.userData.wheels = wheels; g.userData.rods = rods; g.userData.stack = new THREE.Vector3(0, 3.7, 2.9); g.userData.cab = cab;
  return g;
}
function makeTender(paint) { const g = new THREE.Group(), boiler = new THREE.MeshStandardMaterial({ color: paint.boiler, roughness: 0.4, metalness: 0.3 }), black = new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.6 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.3, 2.8), boiler); body.position.y = 1.55; body.castShadow = true; g.add(body);
  const coal = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.3, 2.4), black); coal.position.y = 2.3; g.add(coal);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.3, 3.0), black); fr.position.y = 0.85; g.add(fr); g.userData.wheels = wheelsOn(g, [0.9, -0.9]); return g; }
const WHEEL_G = new THREE.CylinderGeometry(0.42, 0.42, 0.16, 16), WHEEL_M = new THREE.MeshStandardMaterial({ color: 0x2a2a2c, roughness: 0.5, metalness: 0.6 });
function wheelsOn(g, zs) { const out = []; [-0.85, 0.85].forEach((x) => zs.forEach((z) => { const w = new THREE.Mesh(WHEEL_G, WHEEL_M); w.position.set(x, 0.42, z); w.rotation.z = Math.PI / 2; g.add(w); out.push(w); })); return out; }
const CAR_COL = [0xa4492f, 0x2f6a8f, 0x7a8a2f, 0x8a5a9a, 0xb07a2a];
function makeCar(kind, n) { const g = new THREE.Group(), col = CAR_COL[n % CAR_COL.length];
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, kind === 'flat' ? 0.4 : 1.6, 3.2), new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-planks.webp'), color: col, roughness: 0.75 })); body.position.y = kind === 'flat' ? 1.0 : 1.75; body.castShadow = true; g.add(body);
  if (kind !== 'flat') { const roof = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 3.35, 18, 1, false, Math.PI - 0.44, 0.88), new THREE.MeshStandardMaterial({ color: 0x5b5f66, roughness: 0.6, metalness: 0.3, side: THREE.DoubleSide })); roof.geometry.rotateX(Math.PI / 2); roof.position.y = 0.38; g.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.94, 1.1, 1.0), new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 0.8 })); door.position.y = 1.7; g.add(door); }
  else { const crate = cutout('/pics/game-e5-crate-front.webp', 0.9, 1.6); crate.position.set(0, 1.2, 0); g.add(crate); }
  const fr = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.25, 3.3), new THREE.MeshStandardMaterial({ color: 0x1b1b1d })); fr.position.y = 0.8; g.add(fr);
  g.userData.wheels = wheelsOn(g, [1.0, -1.0]); return g; }

/* ---------- 5. the run ---------- */
const R = { s: 4, v: 0, want: 0, go: 0, br: 0, boost: 0, steam: 0, slow: false, paused: false, started: false, done: false, cars: [], first: 0, asked: 0, fix: 0, mf: 0, mfN: 0,
  delivered: 0, coupled: 0, hz: { hit: 0, smooth: 0 }, back: 0, stage: -1, earn: { boost: false, lamp: false }, decisions: [], t0: 0, pausedMs: 0, seq: 0 };
let TRAIN = null, armedJ = null, card = null;
function stageOf(s) { let k = 0; EV.forEach((e) => { if (e.kind === 'stage' && s >= e.s) k = e.st; }); return k; }
function assign() {   /* the cars for each junction and the manifests, from the stage's line; worked move first */
  const used = {};
  STAGES.forEach((st, si) => { const lv = LINES[si], js = JUNCS.filter((j) => j.st === si), cars = deal(lv, js.length + 4, used);
    js.forEach((j, k) => { const c = cars[k]; j.lv = lv; j.i = c.i; const it = B.item(lv, c.i); j.levers = it.levers.slice(); j.offs = OFFS[j.levers.length] || OFFS[2]; });
    st.spare = cars.slice(js.length); });
  const j0 = JUNCS[0], h = B.howTo(j0.lv), l = B.level(j0.lv);   /* the worked move: the How to do it example, if it is one of the line's cars */
  let ex = -1; for (let i = 0; i < l.count; i++) if (h && B.plain(B.item(j0.lv, i).text) === h.exSent) ex = i;
  if (ex >= 0) { j0.i = ex; j0.levers = B.item(j0.lv, ex).levers.slice(); j0.offs = OFFS[j0.levers.length] || OFFS[2]; }
  j0.worked = true;
}
function placeName(lv, lever, k) { const tr = tracksOf(lv); if (!tr) return ''; return PLACE[lever] || ['Freight yard', 'Repair depot', 'Platform 3', 'Platform 4'][k] || ''; }

function buildTrain() {
  const paint = PAINT[SAVE.paint % PAINT.length] || PAINT[0];
  TRAIN = { eng: makeEngine(paint), tender: makeTender(paint), cars: [] };
  scene.add(TRAIN.eng, TRAIN.tender);
  for (let k = 0; k < 2; k++) addCar(false);   /* two cars to start: the engine always pulls a short train */
}
function addCar(fx) { const c = makeCar(R.stage >= 1 ? 'flat' : 'box', TRAIN.cars.length); scene.add(c); TRAIN.cars.push(c); if (fx && F) { const p = c.position.clone(); F.sparks(p.setY(p.y + 1.5), 24); } }
const LEN = { eng: 0, tender: 5.2, car: 3.9 };
function place(o, s) { const off = offAt(s), p = P3(s, off, 0), q2 = P3(s + 0.8, offAt(s + 0.8), 0); o.position.copy(p); o.lookAt(q2.x, p.y + (q2.y - p.y), q2.z); }
function placeTrain() {
  place(TRAIN.eng, R.s); place(TRAIN.tender, R.s - LEN.tender); TRAIN.cars.forEach((c, k) => place(c, R.s - LEN.tender - LEN.car * (k + 1)));
}

/* the camera: behind and above the engine, looking ahead; it pulls back for the bridge and on a phone */
const CAM = { p: new THREE.Vector3(), l: new THREE.Vector3(), init: false, shake: 0 };
function camUpdate(dt) {
  const tall = innerWidth / innerHeight < 0.9, wide = inBridge(R.s) ? 1.5 : 1, back = (tall ? 12 : 7.6) * wide, hgt = (tall ? 6.2 : 7.2) * wide, side = (tall ? 1.6 : 3.6) * wide;
  const behind = R.s - back, pc = P3(behind, offAt(behind) + side, hgt), la = P3(R.s + (tall ? 34 : 13), offAt(R.s + 12) * 0.8, tall ? 3.5 : 1.0);
  if (!CAM.init) { CAM.p.copy(pc); CAM.l.copy(la); CAM.init = true; }
  const k = 1 - Math.exp(-4 * dt); CAM.p.lerp(pc, k); CAM.l.lerp(la, k);
  camera.position.copy(CAM.p); if (CAM.shake > 0 && !calm()) { CAM.shake -= dt; camera.position.x += (Math.random() - 0.5) * 0.25; camera.position.y += (Math.random() - 0.5) * 0.2; }
  camera.lookAt(CAM.l); const fov = 56 + (R.boost > 0 && !calm() ? 8 : 0); if (Math.abs(camera.fov - fov) > 0.1) { camera.fov = lerp(camera.fov, fov, k); camera.updateProjectionMatrix(); }
  if (WORLD.pano) { WORLD.pano.position.x = camera.position.x; WORLD.pano.position.z = camera.position.z; }
  if (WORLD.sun) { WORLD.sun.position.set(camera.position.x + 40, camera.position.y + 70, camera.position.z + 30); WORLD.sun.target.position.copy(TRAIN.eng.position); }
}

/* ---------- 6. the junction: the card, the switch, the signal ---------- */
function nextJ() { return JUNCS.find((j) => !j.passed); }
function cardFor(j) {
  const it = B.item(j.lv, j.i), st = STAGES[j.st], js = JUNCS.filter((x) => x.st === j.st), n = js.indexOf(j) + 1, h = B.howTo(j.lv);
  let q = esc(it.text); if (it.op !== 'find' && it.text.indexOf('_') >= 0) q = q.replace('_', '<span class="rx-gap"></span>');
  if (/^(ask|cmd|kind4|ceq)$/.test(it.op)) q += '<span class="rx-end"></span>';
  const head = j.worked ? '<div class="rx-tag new">Watch me first</div>' : '<div class="rx-tag">' + esc(st.name) + ' · car ' + n + ' of ' + js.length + (j.again ? ' · this car is back' : '') + '</div>';
  const watch = j.worked ? '<p class="rx-model">' + esc(B.reveal(j.lv, j.i).why) + ' So it goes to <b>' + esc(B.label(B.judge(j.lv, j.i, '').right)) + '</b>. Tap that switch.</p>' : '';
  return head + '<div class="rx-q' + (it.text.length > 36 ? ' long' : '') + '">' + lit(q) + '</div><div class="rx-ask">' + esc(it.ask) + '</div>' + watch +
    (h ? '<details class="rx-how"><summary>How to do it</summary><ol>' + h.steps.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol></details>' : '');
}
function showJ(j) {
  armedJ = j; j.shown = true; R.seq++; S.item(); j.t0 = performance.now();
  const it = B.item(j.lv, j.i); $('#card').hidden = false; $('#card').innerHTML = cardFor(j);
  const right = B.judge(j.lv, j.i, '').right;
  $('#switches').innerHTML = j.levers.map((t, k) => { const pl = placeName(j.lv, t, k), dis = j.worked && t !== right;
    return '<button class="rx-sw' + (j.worked && t === right ? ' hint' : '') + '" data-k="' + k + '" style="--c:' + COLS[k] + '" aria-keyshortcuts="' + (k + 1) + '"' + (dis ? ' disabled' : '') + '><b>' + esc(it.pair ? t : B.label(t)) + '</b>' + (pl ? '<small>' + esc(pl) + '</small>' : '') + '</button>'; }).join('');
  $('#switches').className = 'rx-switches n' + j.levers.length; document.documentElement.style.setProperty('--swh', ($('#switches').offsetHeight || 80) + 'px');
  /* the branch signs in the world: the same words, where each branch goes */
  if (LBL) { (j.pins || []).forEach((p) => LBL.drop(p)); j.pins = j.levers.map((t, k) => LBL.pin(signPlate(it.pair ? t : B.label(t), placeName(j.lv, t, k), COLS[k]), P3(j.s + 26, j.offs[k], 3.6), { row: 'j' + j.s, minPx: 34 })); }
  S.speak((j.worked ? 'Watch me first. ' : '') + it.say + ' ' + it.ask);
}
function setSwitch(k) {
  const j = armedJ; if (!j || R.paused || j.locked) return; if (k < 0 || k >= j.levers.length) return;
  if (j.worked && j.levers[k] !== B.judge(j.lv, j.i, '').right) return;
  if (j.set !== k) sfx('game-sfx-lever', 0.5); j.set = k;
  [].forEach.call(document.querySelectorAll('.rx-sw'), (b) => { const on = +b.dataset.k === k; b.classList.toggle('set', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  j.glow.forEach((m, i) => { m.opacity = i === k ? 0.6 : 0; });
  j.lampR.material = MAT.off; j.lampG.material = MAT.green; j.lever.rotation.z = (k - (j.levers.length - 1) / 2) * -0.5;
  (j.pins || []).forEach((p, i) => p.el.classList.toggle('on', i === k));
  if (TRAIN && R.v < 1 && R.s > j.s - 14) R.want = Math.max(R.want, 6);   /* stopped at the red signal: it goes green and he rolls */
}
/* the train crosses the points: the branch set is his answer */
function cross(j) {
  j.took = j.set; j.locked = true; const pick = j.levers[j.took], jd = B.judge(j.lv, j.i, pick), btn = document.querySelector('.rx-sw[data-k="' + j.took + '"]');
  const first = !j.tried && !j.again && !j.worked; j.tried = true;
  if (jd.ok) {
    if (first) { R.first++; tally(true); S.right(btn, { what: B.label(pick) }); R.steam = Math.min(2, R.steam + (R.earn.boost ? 1 : 0)); steamUi(); }
    else if (!j.worked) { R.fix++; S.right(btn); }
    if (!j.worked) R.asked += first ? 1 : 0;
    R.decisions.push({ ok: true, first, ms: performance.now() - j.t0 }); j.ok = true;
    $('#card').insertAdjacentHTML('beforeend', '<div class="rx-why ok"><b>' + esc(S.cheerLine || 'Yes!') + '</b> ' + esc(B.reveal(j.lv, j.i).why) + '</div>');
    later(0.9, () => arrive(j));   /* game time: a pause right after the crossing holds the payoff too */
  } else {
    if (first) { R.asked++; tally(false); S.wrong(btn); }
    R.decisions.push({ ok: false, first, ms: performance.now() - j.t0 }); j.wrong = (j.wrong || 0) + 1; (j.bad = j.bad || []).push(j.took);
    j.buf[j.took].visible = true; j.stopAt = j.s + 40;   /* he will stop at this branch's buffer */
    const rv = B.reveal(j.lv, j.i), right = B.judge(j.lv, j.i, '').right;
    const oldNo = $('#card .rx-why.no'); if (oldNo) oldNo.remove();
    $('#card').insertAdjacentHTML('beforeend', '<div class="rx-why no"><p><b>' + esc(wrongQuip(j, pick)) + '</b></p><p>' + esc(rv.why) + '</p>' + (rv.whole ? '<p class="rx-whole">' + esc(rv.whole) + '</p>' : '') +
      '<p>It goes to <b>' + esc(B.PAIR[B.level(j.lv).op] ? right : B.label(right)) + '</b>. Back up and take that track.</p></div>');
    S.speak(rv.why);
    if (!j.again && j.wrong === 1) { const st = STAGES[j.st], sp = st.spare.shift(); if (sp) R.comeback.push({ lv: j.lv, i: j.i }); }   /* this car comes back later in the run */
    [].forEach.call(document.querySelectorAll('.rx-sw'), (b) => { b.disabled = true; });
  }
}
function wrongQuip(j, pick) { const pl = placeName(j.lv, pick, j.took);
  if (pl === 'Repair depot') return 'The repair crew looks. "Nothing to fix here!"';
  if (pl === 'Main line') return 'The guard waves you down. "That car is not whole!"';
  if (pl) return 'Wrong platform! ' + (/^the /i.test(pl) ? pl : 'The ' + pl.toLowerCase()) + ' did not order this.';
  return ['Dead end! That word does not fit.', 'Buffers ahead! Not that word.', 'Whoa! That track is closed.'][j.n % 3]; }
/* stopped at the buffer: he picks the right branch, the train backs up to the points and takes it (fast recovery, no pay) */
function isBad(j, k) { return (j.bad || []).indexOf(k) >= 0; }
function retryPick() {
  const j = armedJ; if (!j) return; j.retry = true;
  $('#switches').innerHTML = j.levers.map((t, k) => '<button class="rx-sw" data-k="' + k + '" style="--c:' + COLS[k] + '"' + (isBad(j, k) ? ' disabled' : '') + '><b>' + esc(B.item(j.lv, j.i).pair ? t : B.label(t)) + '</b><small>' + (isBad(j, k) ? 'not this one' : 'back up to here') + '</small></button>').join('');
}
function backUp(k) {
  const j = armedJ; if (!j || !j.retry || R.paused || !(k >= 0 && k < j.levers.length) || isBad(j, k)) return; j.retry = false; j.buf[j.took].visible = false;
  R.reverse = { to: j.s - 6, k }; sfx('game-sfx-lever', 0.5); $('#switches').innerHTML = '<div class="rx-note">Backing up…</div>';
}
function arrive(j) {   /* the payoff of a right answer: the place does its job */
  const st = STAGES[j.st]; const p = P3(j.s + 34, j.offs[j.took], 2);
  if (j.worked) say('Like that! Now you.', 1500);
  else if (st.job === 'cars') { addCar(true); R.coupled++; sfx('game-sfx-couple', 0.6); say(['Coupled! The train grows.', 'Clank! One more car.', 'On the main line!'][R.coupled % 3], 1400); }
  else if (st.job === 'freight') { R.delivered++; if (F) F.sparks(p, 28); dropCrate(p); sfx('game-sfx-couple', 0.5); say(['Delivered!', 'Freight unloaded!', 'Right platform!'][R.delivered % 3], 1300); }
  else { if (F && !calm()) F.fireworks && F.fireworks(P3(j.s + 60, 0, 8), 1); say(['Through the open tunnel!', 'Clear track!', 'Into the mountain!'][j.n % 3], 1300); }
  if (F) F.sparks(P3(j.s + 2, j.offs[j.took], 0.6), 30);
}
const CRATES = [];
function dropCrate(p) { const c = cutout('/pics/game-e5-crate-front.webp', 1.1, 1.6); c.position.copy(p).setY(p.y + 2.5); c.lookAt(camera.position.x, c.position.y, camera.position.z); scene.add(c); CRATES.push({ o: c, t: 0, y0: p.y - 1.4 }); }

/* ---------- 7. the manifest (stage 3): find the wrong line, fix it ---------- */
function showManifest(m) {
  armedJ = null; m.shown = true; R.seq++; S.item(); m.t0 = performance.now(); const st = STAGES[2], lv = LINES[2];
  let pool = (st.spare || []).splice(0, 3); while (pool.length < 3) { const i = Math.floor(Math.random() * B.level(lv).count); if (!pool.some((x) => x.i === i)) pool.push({ lv, i }); }
  const bad = Math.floor(Math.random() * 3), pair = !!B.item(lv, pool[0].i).pair;
  m.rows = pool.map((c, k) => { const it = B.item(c.lv, c.i), r = String(B.judge(c.lv, c.i, '').right), o = it.levers.filter((x) => x !== r), w = o[Math.floor(Math.random() * o.length)];
    const use = k === bad ? w : r; const txt = pair ? (it.op === 'find' ? B.plain(it.text) + ' → ' + use : it.text.replace('_', '*' + use + '*')) : B.plain(it.text) + ' → ' + B.label(use);
    return { c, txt, bad: k === bad, right: r, why: B.reveal(c.lv, c.i).why }; });
  m.tries = 0; armedM = m;
  $('#card').hidden = false;
  $('#card').innerHTML = '<div class="rx-tag new">The bridge-keeper\'s manifest</div><p class="rx-ask">One line is wrong. The train may not cross until you find it. Tap the wrong line.</p>' +
    '<ol class="rx-man">' + m.rows.map((r, k) => '<li><button class="rx-mrow" data-m="' + k + '" aria-keyshortcuts="' + (k + 1) + '">' + lit(esc(r.txt)) + '</button></li>').join('') + '</ol>';
  $('#switches').innerHTML = '';
  S.speak('The bridge-keeper\'s manifest. One line is wrong. Tap the wrong line.');
  [].forEach.call(document.querySelectorAll('.rx-mrow'), (b) => { b.onclick = () => pickRow(+b.dataset.m); });
}
let armedM = null;
function pickRow(k) {
  const m = armedM; if (!m || m.ok || R.paused || !(k >= 0 && k < m.rows.length)) return; const r = m.rows[k], btn = document.querySelector('.rx-mrow[data-m="' + k + '"]'); if (!r || !btn || btn.disabled) return; m.tries++;
  if (r.bad) { m.ok = true; armedM = null; if (m.tries === 1) { R.mf++; R.first++; R.asked++; tally(true); S.right(btn, { what: 'the wrong line' }); } else { R.fix++; S.right(btn); } R.mfN++;
    btn.classList.add('fixed'); btn.innerHTML = lit(esc(r.txt.replace(/→ .*$/, '→ ' + (B.item(r.c.lv, r.c.i).pair ? r.right : B.label(r.right))).replace(/\*[^*]+\*/, '*' + r.right + '*'))) + ' <span class="rx-tick">fixed</span>';
    $('#card').insertAdjacentHTML('beforeend', '<div class="rx-why ok"><b>Fixed!</b> ' + esc(r.why) + ' The signal is green.</div>');
    R.decisions.push({ ok: true, first: m.tries === 1, ms: performance.now() - m.t0 });
    m.lampG = true; sfx('game-sfx-lever', 0.5); say('Manifest right. Cross!', 1500); later(0.6, () => { R.want = Math.max(R.want, 8); });
  } else { if (m.tries === 1) { R.asked++; tally(false); S.wrong(btn); } R.decisions.push({ ok: false, first: m.tries === 1, ms: performance.now() - m.t0 }); btn.classList.add('nope'); btn.disabled = true;
    const old = $('#card .rx-why'); if (old) old.remove(); $('#card').insertAdjacentHTML('beforeend', '<div class="rx-why no"><b>That line is right.</b> ' + esc(r.why) + ' Look at the other lines.</div>'); S.speak(r.why); }
}

/* ---------- 8. hazards (stage 2): an animal on the line; brake and it walks off ---------- */
const HZ = EV.filter((e) => e.kind === 'hz');
function buildHazards() { HZ.forEach((h) => { const g = cutout('/pics/kabc-pic-goat.webp', 1.8, 1.2); g.position.copy(P3(h.s, 0, 0.2)); scene.add(g); h.o = g; h.state = 'on'; }); }
function hazardStep(dt) {
  if (!R.started || R.paused || R.done) return;
  for (const h of HZ) { if (h.state === 'gone') continue; const d = h.s - R.s - 3.6;
    if (h.state === 'on' && d < 60 && !h.warned) { h.warned = true; say('A goat on the line! Brake!', 1800); sfx('sfx-animal-goats', 0.4); }
    if (h.state === 'on' && h.warned && d < 60 && R.v < 3.5) { h.state = 'off'; R.hz.smooth++; say(['Good stop! Off you go, goat.', 'Gently! The goat thanks you.'][R.hz.smooth % 2], 1500); }
    if (h.state === 'on' && d < 1) { h.state = 'off'; R.hz.hit++; R.v *= 0.35; CAM.shake = 0.4; sfx('sfx-bump-1', 0.5); say('Bump! The goat jumped clear. Brake sooner!', 1800); if (F) F.dust(P3(h.s, 0, 0.5), 20, 0xd9c49a); }
    if (h.state === 'off') { h.t = (h.t || 0) + dt; h.o.position.copy(P3(h.s, 6 * smooth(h.t / 1.4), 0.2 + Math.abs(Math.sin(h.t * 9)) * 0.3)); if (h.t > 1.6) { h.state = 'gone'; scene.remove(h.o); } }
    if (h.o && h.state !== 'gone') h.o.lookAt(camera.position.x, h.o.position.y, camera.position.z); }
}

/* ---------- 9. driving ---------- */
function say(t, ms) { if (!LBL || !TRAIN) return; const el = document.createElement('div'); el.className = 'rx-quip'; el.textContent = t; const it = LBL.pin(el, TRAIN.eng.position.clone().add(new THREE.Vector3(0, 4.6, 0)), { scale: false, row: 'q' }); setTimeout(() => LBL.drop(it), ms || 1500); }
function steamUi() { const s = $('#gauge .rx-steam'); if (s) s.dataset.n = R.steam; const b = $('#tboost'); if (b) { b.hidden = !R.earn.boost; b.disabled = !R.steam; } }
function safeBoost() { const j = nextJ(); if (j && j.s - R.s < 70) return false; const m = EV.find((e) => e.kind === 'm' && !e.ok && e.s > R.s); if (m && m.s - R.s < 70) return false; const h = HZ.find((x) => x.state === 'on' && x.s > R.s); if (h && h.s - R.s < 80) return false; return true; }
function fireBoost() { if (!R.earn.boost || !R.steam || R.boost > 0 || R.paused) return; if (!safeBoost()) { say('Boost on the next straight.', 1200); return; } R.steam--; R.boost = 3.5; steamUi(); sfx('sfx-whoosh', 0.5); say('Full steam!', 1000); }
/* things that happen a moment after an answer run on game time: frozen while paused, never while he is not playing */
const LATER = [];
function later(sec, fn) { LATER.push({ t: sec, fn }); }
function laterStep(dt) { for (let i = 0; i < LATER.length; i++) { const q = LATER[i]; q.t -= dt; if (q.t <= 0) { LATER.splice(i--, 1); try { q.fn(); } catch (e) { console.error(e); } } } }
function step(dt) {
  if (!R.started || R.paused || R.done) return;
  laterStep(dt);
  const st = stageOf(R.s); if (st !== R.stage) enterStage(st);
  /* where must he stop? a red signal (switch not set), a manifest not fixed, the buffer of a wrong branch, the end */
  const j = nextJ(); let stopS = Infinity;
  const m = EV.find((e) => e.kind === 'm' && !e.ok && e.s > R.s - 2);
  if (j) { if (!j.shown && j.s - R.s < 150 && !armedM && !(m && m.s < j.s) && !EV.some((e) => e.kind === 'm' && e.shown && !e.done && e.s < j.s)) showJ(j); if (j.set == null || armedJ !== j) stopS = j.s - 11; }
  if (m) { if (!m.shown && m.s - R.s < 60 && (!j || j.passed || j.s > m.s)) showManifest(m); if (!m.ok) stopS = Math.min(stopS, m.s - 6); }
  if (armedJ && armedJ.stopAt) stopS = Math.min(stopS, armedJ.stopAt - 3);
  const end = EV.find((e) => e.kind === 'end'); stopS = Math.min(stopS, end.s);
  const hill = (at(R.s + 1).y - at(R.s - 1).y) / 2;   /* up a hill he must hold Go; down a hill the train runs on */
  const cruise = R.slow ? 5 : 10, top = R.slow ? 8 : 17;
  if (R.br) { R.boost = 0; R.want = 0; }   /* the brake always wins: over boost, hills and the roll-on after a green signal */
  let target = R.go ? top : cruise; if (R.boost > 0) { R.boost -= dt; target = top + 7; }
  if (hill > 0.03 && !R.go && R.boost <= 0) target = Math.max(3, cruise - 60 * hill);
  if (R.br) target = 0;
  const dist = stopS - R.s, maxV = Math.sqrt(Math.max(0, 2 * 4.5 * Math.max(0, dist)));   /* the train always brakes in time: never through a red signal */
  target = Math.min(target, maxV);
  if (R.reverse) { target = 0; R.v = Math.max(-7, R.v - 9 * dt); R.s += R.v * dt; if (R.s <= R.reverse.to) { const jj = armedJ; R.s = R.reverse.to; R.v = 0; jj.took = null; jj.locked = false; jj.stopAt = 0; jj.set = null; const k = R.reverse.k; R.reverse = null; jj.retried = true; setSwitch(k); jj.locked = true; R.want = 6; }   /* no credit yet: cross() judges this branch like any other */ return; }
  const acc = target > R.v ? (R.boost > 0 ? 9 : 3.2) : R.br ? 10 : 7.5; R.v += clamp(target - R.v, -acc * dt, acc * dt); if (R.want) { R.v = Math.max(R.v, Math.min(R.want, maxV)); R.want = 0; }
  R.s += Math.max(0, R.v) * dt;
  if (j && j.set != null && armedJ === j && j.took == null && R.s >= j.s) { cross(j); }
  if (j && j.took != null && R.s > j.s + 46 && j.ok) { j.passed = true; armedJ = null; (j.pins || []).forEach((p) => LBL.drop(p)); j.pins = null; $('#card').hidden = true; $('#switches').innerHTML = ''; comeback(); }
  if (armedJ && armedJ.stopAt && R.v < 0.05 && armedJ.stopAt - R.s < 5 && !armedJ.retry && !R.reverse) retryPick();
  EV.forEach((e) => { if (e.kind === 'm' && e.ok && !e.done && R.s > e.s + 4) { e.done = true; if (!armedJ) $('#card').hidden = true; } });
  if (R.s >= end.s - 0.5 && R.v < 0.1) finish();
}
R.comeback = [];
R.st = STAGES.map(() => ({ asked: 0, first: 0 }));   /* unaided accuracy per stage: what earns gear, stars and paints */
function tally(first) { const t = R.st[Math.max(0, R.stage)]; t.asked++; if (first) t.first++; }
const acc = (t) => (t.asked ? t.first / t.asked : 0);
function comeback() {   /* a car he missed rides again at a later junction of the same stage (not paid: it is a second chance) */
  if (!R.comeback.length) return; const c = R.comeback[0], j = JUNCS.find((x) => !x.shown && x.lv === c.lv && x.st === stageOf(R.s) && !x.worked); if (!j) return;
  R.comeback.shift(); j.i = c.i; j.again = true; j.levers = B.item(c.lv, c.i).levers.slice(); }
function enterStage(si) {
  R.stage = si; const st = STAGES[si], th = THEME[st.theme];
  if (si === 1) { const ok = R.st[0].first >= 3 && acc(R.st[0]) >= 0.6; R.earn.boost = ok; if (ok) banner('Earned: the steam boost!', 'Each right car the first time fills a steam bar. Press Boost (T) on a straight.'); }
  if (si === 2) { const ok = R.st[1].first >= 3 && acc(R.st[1]) >= 0.6; R.earn.lamp = ok; if (ok) { banner('Earned: the brass headlamp!', 'It lights the tunnels.'); if (TRAIN) TRAIN.eng.userData.lens.material.color.set(0xfff6a0); } }
  if (si > 0) { sfx('game-jingle-start', 0.5); }
  S.banner('<b>' + esc(st.name) + '</b>'); if (si === 0 || !(si === 1 ? R.earn.boost : R.earn.lamp)) banner(st.name, st.goal); steamUi();   /* the stage's goal wraps in its own card (one line clipped on a phone) */
  scene.fog.color.setHex(th.fog); scene.background.setHex(th.sky); if (WORLD.pano) { WORLD.pano.material.map = tex(th.pano, [3, 1]); WORLD.pano.material.needsUpdate = true; }
}
function banner(t, sub) { const d = document.createElement('div'); d.className = 'rx-earn'; d.innerHTML = '<b>' + esc(t) + '</b><span>' + esc(sub) + '</span>'; document.body.appendChild(d); setTimeout(() => d.remove(), 3200); }

function draw(dt) {
  if (!TRAIN) return; placeTrain();
  const spin = (R.v * dt) / 0.62; TRAIN.eng.userData.wheels.forEach((w) => { w.rotation.x += spin; });
  const a = TRAIN.eng.userData.wheels[0].rotation.x; TRAIN.eng.userData.rods.forEach((r, k) => { r.position.y = 0.62 + Math.sin(a + k * Math.PI / 2) * 0.28; r.position.z = 0.9 + Math.cos(a + k * Math.PI / 2) * 0.28; });
  [TRAIN.tender].concat(TRAIN.cars).forEach((c) => c.userData.wheels.forEach((w) => { w.rotation.x += (R.v * dt) / 0.42; }));
  if (F && R.v > 0.3 && Math.random() < dt * (2 + R.v * 0.5)) { const p = TRAIN.eng.localToWorld(TRAIN.eng.userData.stack.clone()); F.dust ? F.dust(p, 3, 0xf4f1ea) : null; }
  if (R.boost > 0 && F) F.sparks(TRAIN.eng.localToWorld(new THREE.Vector3(0, 0.6, -1)), 2);
  /* inside a tunnel the world goes dark for a moment; the earned headlamp keeps it brighter */
  const inT = JUNCS.some((j) => j.tunnel && R.s > j.s + 49 && R.s < j.s + 76), dim = inT ? (R.earn.lamp ? 0.45 : 0.2) : 1;
  WORLD.dim = lerp(WORLD.dim == null ? 1 : WORLD.dim, dim, Math.min(1, dt * 4)); if (WORLD.hemi) { WORLD.hemi.intensity = 1.25 * WORLD.dim; WORLD.sun.intensity = 2.1 * WORLD.dim; }
  loop('game-sfx-rails', R.started && !R.paused && !R.done ? Math.abs(R.v) / 22 * 0.55 : 0); loop('game-sfx-wind', R.started && !R.paused && inBridge(R.s) ? 0.45 : 0);
  CRATES.forEach((c) => { c.t += dt; c.o.position.y = Math.max(c.y0, c.o.position.y - dt * 6); });
  for (const e of EV) if (e.kind === 'm' && e.lamp == null && LBL) { e.lamp = 1; e.pin = LBL.pin(signPlate('Bridge-keeper', 'manifest check', '#6b4a1a'), P3(e.s - 4, -3.4, 3.2), { minPx: 26 }); }
  const g = $('#gauge'); if (g) { g.style.setProperty('--v', clamp(R.v / 22, 0, 1).toFixed(3)); const lb = g.querySelector('b'), j = nextJ();
    const tx = R.reverse ? 'Backing up' : armedM ? 'Fix the manifest' : j && armedJ === j && j.set == null && j.s - R.s < 40 ? 'Set the switch' : HZ.some((h) => h.state === 'on' && h.s - R.s < 60 && h.s > R.s) ? 'Brake!' : R.boost > 0 ? 'Full steam' : R.v < 0.2 ? 'Stopped' : R.go ? 'Go' : 'Cruising';
    if (lb.textContent !== tx) lb.textContent = tx; }
}
let lastT = 0;
function frame(now) {
  const dt0 = M.tick(now), dt = dt0 * (window.__rxSpeed || 1); if (Q) Q.tick(dt0);   /* __rxSpeed: the test kit only, to play the whole run quickly */
  try { step(dt); hazardStep(R.paused ? 0 : dt); draw(R.paused ? 0 : dt); camUpdate(dt || 0.016); if (LBL) LBL.update(); if (F) F.tick(R.paused ? 0 : dt); if (renderer) renderer.render(scene, camera); } catch (e) { console.error(e); }
  requestAnimationFrame(frame);
}
function resize() { const w = box.clientWidth || innerWidth, h = box.clientHeight || innerHeight; if (renderer) renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }

/* ---------- 10. start, pause, end ---------- */
function title() {
  const lv = LINES[0], l = B.level(lv), h = B.howTo(lv), lines = LINES.map((x) => B.level(x).name).filter((x, i, a) => a.indexOf(x) === i).join(' · ');
  $('#ui').innerHTML = '<div class="rx-panel rx-title"><small>The Switch Yard presents</small><h1>The Runaway Express</h1>' +
    '<p class="rx-lead">Drive the train. <b>Your answer throws the switch.</b> The right track takes the train where it belongs.</p>' +
    '<ol class="rx-stages">' + STAGES.map((st, i) => '<li><b>' + (i + 1) + '. ' + esc(st.name) + '</b> ' + esc(st.goal) + (SAVE.best[st.id] ? ' <span class="rx-best">best ' + SAVE.best[st.id] + '</span>' : '') + '</li>').join('') + '</ol>' +
    '<p class="rx-skill">Today: ' + esc(lines) + '</p>' +
    '<p class="rx-keys">Go: hold Up or the Go pedal · Brake: Down · Switch: 1 2 3 or the buttons · Pause: P</p>' +
    '<button class="st-go" id="go">Drive!</button>' + (PAINT.length > 1 ? '<p class="rx-paint">Engine paint: ' + PAINT.map((p, i) => '<button class="rx-pt' + (i === SAVE.paint % PAINT.length ? ' on' : '') + '" data-p="' + i + '"' + (i > unlocked() ? ' disabled' : '') + '>' + esc(p.name) + (i > unlocked() ? ' (earn: ' + PAINT_NEED[i] + ')' : '') + '</button>').join(' ') + '</p>' : '') + '</div>';
  $('#go').onclick = start;
  [].forEach.call(document.querySelectorAll('.rx-pt'), (b) => { b.onclick = () => { SAVE.paint = +b.dataset.p; save(); scene.remove(TRAIN.eng, TRAIN.tender); TRAIN.cars.forEach((c) => scene.remove(c)); buildTrain(); title(); }; });
  S.speak('The Runaway Express. Drive the train. Your answer throws the switch.');
}
/* engine paints are earned once, by mastery in one run (not by playing again and again): maroon for 8 of 10 on his own overall, blue for every stage 9 of 10 */
const PAINT_NEED = ['', '8 of 10 on your own in one run', 'every stage 9 of 10 on your own'];
function unlocked() { return (SAVE.paints || [0]).reduce((a, b) => Math.max(a, b), 0); }
/* THE SORTING YARD (G-SWITCH-7, hump.js): on a sorting line (tracks, not words) he first makes up his train in a hump yard; then the run */
const HUMP_ON = () => !/[?&]hump=0(&|$)/.test(location.search) && !!tracksOf(LINES[0]);
function sortingYard(then) {
  const used = {}, items = deal(LINES[0], 6, used).map((c) => c.i);
  $('#ui').innerHTML = ''; music(true); sfx('game-jingle-start', 0.5);
  window.__hump = runHump({ THREE, B, S, lv: LINES[0], n: 6, items, placeName, esc, lit, sfx, calm, F: null,
    rec(ok, first, ms, btn, pick) { if (ok) { if (first) { R.first++; R.asked++; tally(true); S.right(btn, { what: B.label(pick) }); } else { R.fix++; S.right(btn); } }
      else if (first) { R.asked++; tally(false); S.wrong(btn); } R.decisions.push({ ok, first, ms }); R.sorted = (R.sorted || 0) + (ok ? 1 : 0); },
    onDone(r) { window.__hump = null; if (JUNCS[0]) JUNCS[0].worked = false;   /* REV-G-SWITCH-7: the yard already showed him; no second Watch me first */ for (let k = 0; k < Math.min(4, r.main); k++) addCar(false); R.made = r.main; then(); } });
}
function start() {
  if (HUMP_ON() && !R.humped) { R.humped = true; return sortingYard(start); }
  $('#ui').innerHTML = ''; R.started = true; R.t0 = performance.now(); $('#pedals').hidden = false; $('#tools').hidden = false; music(true); sfx('game-jingle-start', 0.5);
  document.body.classList.add('rx-driving'); R.want = 5;
}
function pause(on) { if (!R.started || R.done) return; R.paused = !!on; document.body.classList.toggle('rx-paused', R.paused);
  if (R.paused) { R.pz = performance.now(); try { speechSynthesis.cancel(); } catch (e) {} music(false); const o = document.createElement('div'); o.className = 'rx-pausebox'; o.id = 'pausebox';
    o.innerHTML = '<div class="rx-panel"><h2>Paused</h2><p>The train waits for you.</p><button class="st-go" id="unpause">Go on</button></div>'; document.body.appendChild(o); $('#unpause').onclick = () => pause(false); $('#unpause').focus(); }
  else { R.pausedMs += performance.now() - (R.pz || performance.now()); const b = $('#pausebox'); if (b) b.remove(); music(true); } }
function finish() {
  if (R.done) return; R.done = true; R.v = 0; music(false); document.body.classList.remove('rx-driving'); $('#pedals').hidden = true; $('#tools').hidden = true; $('#card').hidden = true; $('#switches').innerHTML = '';
  sfx('game-jingle-summit', 0.7); if (F && !calm()) { for (let k = 0; k < 4; k++) setTimeout(() => F.fireworks && F.fireworks(P3(R.s + 20, (k - 1.5) * 8, 12), 2), k * 350); }
  const n = Math.max(1, R.asked), frac = R.first / n, stars = frac >= 0.9 ? 3 : frac >= 0.7 ? 2 : 1, secs = Math.round((performance.now() - R.t0 - R.pausedMs) / 1000);
  const dpm = R.decisions.length / Math.max(1, secs / 60);
  const sst = R.st.map((t) => (!t.asked ? 0 : acc(t) >= 0.9 ? 3 : acc(t) >= 0.7 ? 2 : 1)), fresh = [], have = SAVE.paints || [0];
  if (R.asked >= 10 && frac >= 0.8 && have.indexOf(1) < 0) fresh.push(1);
  if (R.st.every((t) => t.asked >= 2 && acc(t) >= 0.9) && have.indexOf(2) < 0) fresh.push(2);
  SAVE.paints = have.concat(fresh); SAVE.runs++; STAGES.forEach((st, i) => { SAVE.best[st.id] = Math.max(SAVE.best[st.id] || 0, sst[i]); }); delete SAVE.stars; save();
  const html = '<h2>' + (stars === 3 ? 'Right on time!' : 'The Express is in!') + '</h2>' + S.finish(stars).replace(/ · <b>\d+<\/b> on the [^<·]*/, '') +
    '<p class="rx-res">On your own: <b>' + R.first + ' of ' + n + '</b> right the first time' + (R.fix ? ' · with help: ' + R.fix + ' fixed after a miss' : '') + '</p>' +
    '<p class="rx-res2">Cars coupled: ' + R.coupled + ' · freight delivered: ' + R.delivered + ' · manifests fixed: ' + R.mfN + (R.hz.smooth + R.hz.hit ? ' · goats: ' + R.hz.smooth + ' smooth stops' + (R.hz.hit ? ', ' + R.hz.hit + ' bump' : '') : '') + '</p>' +
    '<p class="rx-res2">Run time ' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') + ' · ' + dpm.toFixed(1) + ' decisions a minute</p>' + '<p class="rx-res2">' + STAGES.map((st, i) => esc(st.name) + ': ' + R.st[i].first + ' of ' + R.st[i].asked).join(' · ') + '</p>' + (fresh.length ? '<p class="rx-res"><b>New engine paint: ' + fresh.map((k) => PAINT[k].name).join(', ') + '!</b></p>' : '');
  $('#ui').innerHTML = '<div class="rx-panel rx-endcard">' + html + '<div class="rx-btns">' + (FROM ? '<button class="st-go" id="go">Back to the lesson</button><button class="rx-plain" id="again">Drive again</button>' : '<button class="st-go" id="go">Drive again</button>') + '</div></div>';
  window.__rx.result = { st: R.st, sst, fresh, first: R.first, asked: n, fix: R.fix, stars, secs, dpm, coupled: R.coupled, delivered: R.delivered, mf: R.mfN, fps: M.report() };
  $('#go').onclick = FROM ? () => window.parent.postMessage('half-done', location.origin) : () => location.reload();
  if ($('#again')) $('#again').onclick = () => location.reload();
}

/* ---------- 11. his hands: switch buttons, keys 1-4 (and the number pad), Left/Right, Up/Down pedals, T boost, S slow, P pause ---------- */
$('#switches').addEventListener('click', (e) => { const b = e.target.closest('.rx-sw'); if (!b || b.disabled) return; const k = +b.dataset.k; if (armedJ && armedJ.retry) backUp(k); else setSwitch(k); });
const busy = (e) => e.ctrlKey || e.metaKey || e.altKey;
addEventListener('keydown', (e) => {
  if (busy(e) || !R.started) return; const k = e.key;
  if (k === 'p' || k === 'P' || (k === 'Escape' && !R.paused)) { e.preventDefault(); pause(!R.paused); return; }
  if (R.paused) return;
  const num = /^[1-4]$/.test(k) ? +k - 1 : -1;
  if (num >= 0) { e.preventDefault(); if (armedM) pickRow(num); else if (armedJ && armedJ.retry) backUp(num); else setSwitch(num); return; }
  if ((k === 'ArrowLeft' || k === 'ArrowRight') && armedJ && !armedJ.locked) { e.preventDefault(); const n = armedJ.levers.length, c = armedJ.set == null ? (k === 'ArrowLeft' ? 0 : n - 1) : clamp(armedJ.set + (k === 'ArrowLeft' ? -1 : 1), 0, n - 1); setSwitch(c); return; }
  if (k === 'ArrowUp' || k === 'w' || k === 'W' || (k === ' ' && !(document.activeElement && document.activeElement.tagName === 'BUTTON'))) { e.preventDefault(); R.go = 1; ped(); return; }
  if (k === 'ArrowDown' || k === 's') { e.preventDefault(); R.br = 1; ped(); return; }
  if (k === 't' || k === 'T' || k === 'Enter' && !(document.activeElement && document.activeElement.tagName === 'BUTTON')) { fireBoost(); return; }
  if (k === 'S') { R.slow = !R.slow; slowUi(); }
});
addEventListener('keyup', (e) => { const k = e.key; if (k === 'ArrowUp' || k === 'w' || k === 'W' || k === ' ') { R.go = 0; ped(); } if (k === 'ArrowDown' || k === 's') { R.br = 0; ped(); } });
addEventListener('blur', () => { R.go = R.br = 0; ped(); });
function ped() { $('#pgo').classList.toggle('down', !!R.go); $('#pbr').classList.toggle('down', !!R.br); }
[['go', '#pgo'], ['br', '#pbr']].forEach(([w, id]) => { const b = $(id);
  const on = (e) => { e.preventDefault(); R[w] = 1; ped(); try { b.setPointerCapture(e.pointerId); } catch (x) {} }, off = () => { R[w] = 0; ped(); };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off); b.addEventListener('contextmenu', (e) => e.preventDefault()); });
$('#tboost').onclick = fireBoost; $('#tpause').onclick = () => pause(!R.paused);
function slowUi() { const b = $('#tslow'); b.classList.toggle('on', R.slow); b.setAttribute('aria-pressed', R.slow ? 'true' : 'false'); say(R.slow ? 'Slow mode: an easy pace.' : 'Normal speed.', 1200); }
$('#tslow').onclick = () => { R.slow = !R.slow; slowUi(); };

window.__rx = { R, EV, JUNCS, B, LINES, STAGES, finish, setSwitch, pickRow, backUp, pause, fireBoost, state: () => ({ s: +R.s.toFixed(1), v: +R.v.toFixed(2), stage: R.stage, seq: R.seq, started: R.started, done: R.done, paused: R.paused,
  j: armedJ ? { lv: armedJ.lv, i: armedJ.i, set: armedJ.set, took: armedJ.took, retry: !!armedJ.retry, worked: !!armedJ.worked, levers: armedJ.levers, stop: !!armedJ.stopAt, bad: (armedJ.bad || []).slice(), ok: !!armedJ.ok, wrong: armedJ.wrong || 0 } : null,
  m: armedM ? { rows: armedM.rows.length, bad: armedM.rows.findIndex((r) => r.bad) } : null, first: R.first, asked: R.asked, fix: R.fix, steam: R.steam, boost: +R.boost.toFixed(2), hz: (() => { const h = HZ.find((x) => x.state === 'on'); return h ? { d: +(h.s - R.s).toFixed(1), warned: !!h.warned } : null; })(), hzr: R.hz, earn: R.earn, cars: TRAIN ? TRAIN.cars.length : 0, coupled: R.coupled, delivered: R.delivered, later: LATER.length, mtries: armedM ? armedM.tries : 0, fps: M.report() }), result: null };

/* boot */
S.mount({ key: 'runaway-express', grower: { slots: 18, label: 'Cars on the Express' } });
document.getElementById('hud').innerHTML = S.hud(); S.wire();
assign();
if (renderer) { Q = GFX.quality(renderer, { key: 'runaway-express', max: 2 }); renderer.shadowMap.enabled = Q.level().shadow > 0; F = GFX.fx(scene, camera, Q); LBL = GFX.labels(camera, box, { minPx: 24 }); }
buildWorld(); buildHazards(); buildTrain(); placeTrain(); resize(); addEventListener('resize', resize);
requestAnimationFrame(frame);
title();
window.__rx.ready = true;
