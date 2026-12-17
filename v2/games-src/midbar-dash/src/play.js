// THE RUN in 3D: the boy (painted billboards), walls with three doors, the storm, the camel, chests, light orbs, rocks, his freed
// friends, the camp, and the swooping camera. What a door MEANS (right or wrong, what is recorded) is decided in main.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LANE, LANES, clamp, lerp, smooth, rnd, cv, tex, T, V, scene, camera, sun, doorLight, finalPass, bloom, billboard, faceCam, spawn, goldBurst, sandPuff, partsTick, partsClear,
  envTick, propsTick, groundY, picMesh, rockPick, PIC, buildCamp, campClear, addExtra, theme, sunScreen, COLLAPSE, dropAt, leapAt, nightApply } from './scene.js';
import { momentsReset, momentsTick, owns, lampDraw, finCam, buildFlags, buildRidges, buildLedges, buildGap, onSlope, waterY } from './moments.js';
import { joined, whenAll } from './art.js';
import { AU } from './audio.js';

/* order 9 sheets: [cell width, cell height, the tallest boy's usual height] in pixels (Tzvi, the smallest, stays smaller), and the ground line, 18 px above the cell's bottom */
const N9 = [256, 256, 210], G9 = 18 / 256;
export const DW = 2.15, DH = 3.2, WH = 4.7, WT = 1.5, BOY_H = 1.75;
export const HEB = "'MD3Heb','Frank Ruhl Libre','Noto Serif Hebrew',serif", LAT = "'Andika','Trebuchet MS','Segoe UI',system-ui,Arial,sans-serif";
export const P = { x: 0, z: 0, y: 0, vy: 0, lane: 1, speed: 0, lean: 0, fall: 0, fallWall: null, knock: 0, land: 0, takeoff: 0, air: false, lock: -1, stumble: 0, dist: 0, step: 0 };
export const R = { on: false, walls: [], orbs: [], rocks: [], chests: [], storm: 0, gold: 0, shake: 0, swoop: 0, slowT: 0, timeScale: 1, ride: false, streak: 0, base: 13.5, boost: 0, paused: false, wait: false, go: false,
  focus: false, reduce: false, camp: null, ended: false, endT: 0, t: 0, camRoll: 0, dip: 0, mode: 'title', friends: [], hooks: {}, dark: 0, gustT: 0 };
const input = { left: 0, right: 0, jump: 0 };
export function steer(d) { if (d < 0) input.left = 1; else if (d > 0) input.right = 1; else input.jump = 1; }

/* ---------------- the boy, his camel, his friends ---------------- */
let boy = null, boyShadow = null, camel = null, rider = null, BT = {};
function sheet(base, n) { const j = joined(base); if (!j) return null; const t = tex(j); t.repeat.set(1 / n, 1); return { t, n, fw: j.width / n, fh: j.height }; }
export function setRunner(id, D) {
  const sh = D.sheets[id] || D.sheets.ari; BT = { run16: sheet('dash-run16-' + id, 16), turn: sheet('dash-turn-' + id, 12), act: sheet('dash-act-' + id, 16), run: sheet('dash-run-' + id, 10), moves: sheet('dash-moves-' + id, 6), ride: sheet('dash-ride-' + id, 2), camel: sheet('dash-camel-run', 6), runH: sh.run, movesH: sh.moves, rideH: (D.ride || {})[id], camelH: (D.ride || {}).camel };
  if (!boy) { boy = billboard(T.glow, 1, 1, { color: 0xffffff, fog: false }); boy.material.alphaTest = 0.4;
    boyShadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: T.blob, transparent: true, depthWrite: false, color: 0x2a1405, opacity: 0.8 })); scene.add(boyShadow);
    camel = billboard(T.glow, 1, 1, { color: 0xfff6ea }); rider = billboard(T.glow, 1, 1, { color: 0xffffff, fog: false }); camel.visible = rider.visible = false; }
  if (BT.camel) { camel.material.map = BT.camel.t; camel.customDepthMaterial.map = BT.camel.t; camel.material.needsUpdate = camel.customDepthMaterial.needsUpdate = true; }
  if (BT.ride) { rider.material.map = BT.ride.t; rider.customDepthMaterial.map = BT.ride.t; rider.material.needsUpdate = rider.customDepthMaterial.needsUpdate = true; }
  boy.visible = !!BT.run;
  /* RULES 17: never a boy drawn in code; while his pictures are still coming he is not shown, and he steps in the moment they arrive */
  if (!(BT.run16 && BT.turn && BT.act) && !setRunner.wait) { setRunner.wait = 1; whenAll(['dash-run16-' + id, 'dash-turn-' + id, 'dash-act-' + id, 'dash-run-' + id, 'dash-moves-' + id], 20000).then(() => { setRunner.wait = 0; if (pics9(id) || joined('dash-run-' + id)) setRunner(id, D); }); }
}
const pics9 = (id) => joined('dash-run16-' + id) && joined('dash-turn-' + id) && joined('dash-act-' + id);
export function setFriends(ids) {
  R.friends.forEach((f) => scene.remove(f.m)); R.friends = [];
  ids.forEach((id, i) => { const n9 = !!joined('dash-run16-' + id), s = n9 ? sheet('dash-run16-' + id, 16) : sheet('dash-run-' + id, 10); if (!s) return; const m = billboard(s.t, 1, 1, { color: 0xffffff }); R.friends.push({ id, m, s, n9, side: i % 2 ? 1 : -1, row: Math.floor(i / 2), ph: 0.31 * (i + 1) }); });
}

/* a friend (or anyone in the caravan) cheering toward us: the last of his six moves */
export function cheerSprite(id, D) { const a9 = sheet('dash-act-' + id, 16); if (a9) { a9.t.offset.x = 9 / 16; const bh = BOY_H * N9[1] / N9[2], m = billboard(a9.t, bh, 1, { color: 0xffffff }); m.geometry = m.geometry.clone().translate(0, -G9, 0); return m; }
  const s = sheet('dash-moves-' + id, 6), hh = D.sheets[id] && D.sheets[id].moves; if (!s || !hh) return null; s.t.offset.x = 5 / 6;
  const bh = BOY_H * hh[1] / hh[2], m = billboard(s.t, bh, hh[0] / hh[1], { color: 0xffffff }); return m; }

/* ---------------- walls with doors ---------------- */
function boxUV(g, ox, oy, oz, scale) { const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + ox, y = p.getY(i) + oy, z = p.getZ(i) + oz, ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)); uv.setXY(i, (ax > 0.5 ? z : x) / scale, (ay > 0.5 ? z : y) / scale); } }
function piece(list, w, h, d, x, y, z) { const g = new THREE.BoxGeometry(w, h, d); boxUV(g, x, y, z, 4.2); g.translate(x, y, z); list.push(g); }
/* the plaque picture, stretched by its middle (nine-slice) */
function plaque(x, W, Hh, kind, k = 110, kd = 120) {
  const src = joined('dash-plaques'), b = [[14, 74, 654, 365], [696, 75, 657, 362], [1380, 76, 654, 361]][kind];
  if (!src) { const g = x.createLinearGradient(0, 0, 0, Hh); g.addColorStop(0, kind === 1 ? '#ffe08a' : '#e8c79a'); g.addColorStop(1, kind === 1 ? '#d99a22' : '#b98a58'); x.fillStyle = g; x.beginPath(); x.roundRect(6, 6, W - 12, Hh - 12, 40); x.fill(); x.lineWidth = 10; x.strokeStyle = kind === 1 ? '#8a5a10' : '#7a5230'; x.stroke(); return; }
  const sx = [b[0], b[0] + k, b[0] + b[2] - k, b[0] + b[2]], sy = [b[1], b[1] + k, b[1] + b[3] - k, b[1] + b[3]], dx = [0, kd, W - kd, W], dy = [0, kd, Hh - kd, Hh];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) x.drawImage(src, sx[i], sy[j], sx[i + 1] - sx[i], sy[j + 1] - sy[j], dx[i], dy[j], dx[i + 1] - dx[i], dy[j + 1] - dy[j]);
}
/* write text that fits a box: Hebrew big and carved, English bold and wrapped (up to 3 lines) */
export function fitText(x, s, cx, cy, maxW, maxH, he, col) {
  x.textAlign = 'center'; x.textBaseline = 'middle';
  if (he) { x.direction = 'rtl'; let fs = maxH * 0.9; x.font = `700 ${fs}px ${HEB}`; const w = x.measureText(s).width; if (w > maxW) { fs *= maxW / w; x.font = `700 ${fs}px ${HEB}`; }
    x.fillStyle = 'rgba(255,240,205,.9)'; x.fillText(s, cx + fs * 0.02, cy + fs * 0.03 + fs * 0.05); x.fillStyle = col || '#3d2208'; x.fillText(s, cx, cy + fs * 0.05); x.direction = 'ltr'; return; }
  let fs = Math.min(maxH * 0.62, 150), lines;
  for (;;) { x.font = `900 ${fs}px ${LAT}`; lines = []; let cur = ''; String(s).split(/\s+/).forEach((wd) => { const tryL = cur ? cur + ' ' + wd : wd; if (x.measureText(tryL).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = tryL; }); if (cur) lines.push(cur);
    const tw = Math.max(...lines.map((l) => x.measureText(l).width)); if ((lines.length * fs * 1.1 <= maxH && tw <= maxW && lines.length <= 3) || fs < 18) break; fs *= 0.9; }
  lines.forEach((l, i) => { const y = cy + (i - (lines.length - 1) / 2) * fs * 1.1; x.fillStyle = 'rgba(255,245,210,.85)'; x.fillText(l, cx + 3, y + 4); x.fillStyle = col || '#3a1f06'; x.fillText(l, cx, y); });
}
export function doorCanvas(c, gold, glow) { const W = 384, Hh = 576, k = cv(W, Hh), x = k.getContext('2d'); plaque(x, W, Hh, gold ? 1 : glow ? 2 : 0, 110, 96);
  const gr = x.createRadialGradient(W / 2, Hh * 0.48, 20, W / 2, Hh * 0.48, 220); gr.addColorStop(0, 'rgba(255,240,205,.5)'); gr.addColorStop(1, 'rgba(255,240,205,0)'); x.fillStyle = gr; x.fillRect(0, 0, W, Hh);
  if (c.he) fitText(x, c.he, W / 2, Hh * 0.47, W * 0.76, Hh * 0.46, true, gold ? '#5b2c00' : '#3d2208');
  else fitText(x, c.label || '', W / 2, Hh * 0.5, W * 0.76, Hh * 0.62, false, gold ? '#5b2c00' : '#3a1f06');
  return k; }
export function signCanvas(pr, gold) { const W = 1024, Hh = 400, c = cv(W, Hh), x = c.getContext('2d'); plaque(x, W, Hh, 1, 110, 120);
  if (pr.he) fitText(x, pr.he, W / 2, Hh / 2, W * 0.8, Hh * 0.62, true, '#3a1f06'); else fitText(x, pr.text || '', W / 2, Hh / 2 + 4, W * 0.82, Hh * 0.6, false, '#3a1f06'); return c; }
/* the rooms behind the doors (order 7): light and a garden behind the right one, a dusty storeroom behind a wrong one */
let roomT = null;
function roomTex(ok) { if (!roomT) { const j = joined('dash-door-rooms'); roomT = j ? tex(j) : false; } if (!roomT) return null; const t = roomT.clone(); t.needsUpdate = true; const i = (ok ? 0 : 2) + (rnd() < 0.5 ? 1 : 0);
  t.repeat.set(0.25, 575 / 768); t.offset.set(i * 0.25, (768 - 96 - 575) / 768); return t; }
const GGK = { 1: { span: 0.52, base: 0.87, plate: 0.35, pw: 0.30 }, 2: { span: 0.66, base: 0.90, plate: 0.16, pw: 0.45 }, 3: { span: 0.47, base: 0.80, plate: 0.35, pw: 0.40 } };
/* spec: { z, choices:[{id,he,label,right}], prompt:{he,text}, glow, gold, great (1-3 or 0), boss, shuffle } */
export function makeWall(spec) {
  const n = spec.choices.length, lanes = n === 2 ? [0, 2] : [0, 1, 2], half = theme.bridge ? 6.4 : 60, bot = theme.bridge ? -36 : -7, style = spec.style || 'door';
  const grp = new THREE.Group(); grp.position.z = spec.z; grp.position.y = dropAt(spec.z); scene.add(grp);
  if (style !== 'door') return openWall(spec, grp, lanes, style);
  const gs = [], gaps = lanes.map((l) => [LANES[l] - DW / 2, LANES[l] + DW / 2]), edges = [-half]; gaps.forEach((g) => edges.push(g[0], g[1])); edges.push(half);
  for (let k = 0; k < edges.length; k += 2) { const a = edges[k], b2 = edges[k + 1]; piece(gs, b2 - a, WH - bot, WT, (a + b2) / 2, (WH + bot) / 2, 0); }
  lanes.forEach((l) => { const lx = LANES[l]; piece(gs, DW, WH - DH, WT, lx, (WH + DH) / 2, 0); piece(gs, DW + 0.9, 0.32, WT + 0.4, lx, DH + 0.16, 0); [-1, 1].forEach((s) => piece(gs, 0.42, DH + 0.1, WT + 0.3, lx + s * (DW / 2 + 0.2), (DH + 0.1) / 2, 0)); });
  for (let x = -half + 1.2; x <= half - 1.2; x += 1.7) piece(gs, 0.95, 0.75, WT + 0.08, x, WH + 0.37, 0);
  piece(gs, half * 2 + 0.4, 0.22, WT + 0.25, 0, WH - 0.1, 0);
  if (spec.boss || theme.bridge) [-1, 1].forEach((s) => { const tx = theme.bridge ? s * 5.6 : s * 6.6; piece(gs, 2.2, WH + 3.2 - bot, WT + 1.0, tx, (WH + 3.2 + bot) / 2, 0); for (let k = -1; k <= 1; k++) piece(gs, 0.6, 0.7, WT + 1.1, tx + k * 0.8, WH + 3.55, 0); });   /* towers */
  const wallMat = spec.gold ? T.gildMat : T.wallMat, wall = new THREE.Mesh(mergeGeometries(gs), wallMat); wall.castShadow = wall.receiveShadow = true; grp.add(wall);
  gs.forEach((g) => g.dispose());
  const w = { spec, z: spec.z, grp, doors: [], lanes, cleared: false, passX: null, tried: 0, shown: false, disp: [wall.geometry] };
  /* the prompt on the sign (or on the painted Great Gate's own blank plate) */
  const gg = spec.great && joined('dash-great-gate-' + spec.great);
  if (gg) { const K = GGK[spec.great], GW = (2 * LANE + DW * 1.1) / K.span, GH = GW / 2, t = tex(gg), m = new THREE.Mesh(new THREE.PlaneGeometry(GW, GH), new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.4, roughness: 0.9 }));
    m.position.set(0, (K.base + 0.06) * GH - GH / 2, WT / 2 + 0.16); m.castShadow = true; grp.add(m); w.disp.push(m.geometry, t);
    const st = tex(signCanvas(spec.prompt)), sg = new THREE.Mesh(new THREE.PlaneGeometry(GW * K.pw, GW * K.pw * 0.39), new THREE.MeshBasicMaterial({ map: st, transparent: true, alphaTest: 0.2 }));
    sg.position.set(0, m.position.y + GH / 2 - K.plate * GH, WT / 2 + 0.2); grp.add(sg); w.sign = sg; w.disp.push(st, sg.geometry);
    wall.visible = true; }
  else { const st = tex(signCanvas(spec.prompt)), sign = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.1), new THREE.MeshBasicMaterial({ map: st, transparent: true, alphaTest: 0.2, color: 0xe6d6bc }));
    sign.position.set(0, WH + 1.9, WT / 2 + 0.1); grp.add(sign); const post = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.6, 0.3), wallMat); post.position.set(0, WH + 1.75, WT / 2 - 0.1); post.castShadow = true; grp.add(post); w.sign = sign; w.disp.push(st, sign.geometry, post.geometry); }
  if (spec.boss) { const sb = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(2.2, 1.6, 0.8), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); sb.scale.set(26, 26, 1); sb.position.set(0, 6, -3); grp.add(sb); w.sunb = sb; }
  /* the doors: each in a slot (door on its hinge, the room behind it, the light that pours out) so a slot can slide when the doors switch */
  spec.choices.forEach((c, i) => {
    const l = lanes[i], slot = new THREE.Group(); slot.position.x = LANES[l]; grp.add(slot);
    const hinge = new THREE.Group(); hinge.position.set(-DW / 2, 0, WT / 2 - 0.12); slot.add(hinge);
    const ft = tex(doorCanvas(c, spec.gold, spec.glow && c.right)), faceMat = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.75, emissive: new THREE.Color(spec.glow && c.right ? 0x664010 : 0x000000) });
    const door = new THREE.Mesh(new THREE.BoxGeometry(DW, DH, 0.16), [T.darkWood, T.darkWood, T.darkWood, T.darkWood, faceMat, T.darkWood]); door.position.set(DW / 2, DH / 2, 0); door.castShadow = true; hinge.add(door);
    const rtx = roomTex(c.right), inside = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), c.right ? new THREE.MeshBasicMaterial(rtx ? { map: rtx, fog: false, transparent: true, color: new THREE.Color(1.5, 1.3, 1.05) } : { color: new THREE.Color(1.35, 0.98, 0.52), fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
      : new THREE.MeshBasicMaterial(rtx ? { map: rtx, fog: false, color: new THREE.Color(0.55, 0.5, 0.45) } : { color: new THREE.Color(0.02, 0.015, 0.01), fog: false }));
    inside.position.set(0, DH / 2, -WT / 2 + 0.2); slot.add(inside);
    const d = { c, slot, hinge, door, faceMat, lane: l, home: l, right: !!c.right, open: 0, target: 0, shut: false, inside, disp: [ft, door.geometry, inside.geometry, rtx] };
    if (c.right) { const shaft = new THREE.Mesh(new THREE.PlaneGeometry(DW * 1.25, 7).rotateX(-Math.PI / 2).translate(0, 0.04, 3.5), new THREE.MeshBasicMaterial({ map: T.shaft, color: new THREE.Color(1.3, 0.95, 0.5), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      shaft.position.set(0, 0, WT / 2); slot.add(shaft); const beam = new THREE.Mesh(new THREE.PlaneGeometry(DW * 1.1, DH * 1.4).translate(0, DH * 0.7, 0), new THREE.MeshBasicMaterial({ map: T.shaft, color: new THREE.Color(1.0, 0.75, 0.4), transparent: true, opacity: spec.glow ? 0.35 : 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      beam.position.set(0, 0, WT / 2 + 0.6); slot.add(beam); d.shaft = shaft; d.beam = beam; d.disp.push(shaft.geometry, beam.geometry); }
    if (spec.night) { faceMat.emissiveMap = ft; faceMat.emissive.setRGB(0.62, 0.52, 0.38); const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(1.1, 0.75, 0.35), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); gl.scale.set(2.2, 2.2, 1); gl.position.set(0, DH + 0.75, WT / 2 + 0.5); slot.add(gl); d.nglow = gl; }
    w.doors.push(d); });
  R.walls.push(w); return w;
}
const SHARED = () => new Set(Object.values(T).filter((v) => v && v.isMaterial));
function dropWall(w) { scene.remove(w.grp); w.grp.traverse((m) => { if (m.material) { (Array.isArray(m.material) ? m.material : [m.material]).forEach((mt) => { if (!SHARED().has(mt)) mt.dispose(); }); } });
  w.disp.concat(...w.doors.map((d) => d.disp)).forEach((x) => { if (x && x.dispose) x.dispose(); }); }
/* the moments' gates with no wall: word flags on the dune slopes, word plaques over the landing ledges (an unseen line still holds him) */
function openWall(spec, grp, lanes, style) {
  const w = { spec, z: spec.z, grp, doors: [], lanes, cleared: false, passX: null, tried: 0, shown: false, disp: [], style };
  const st = tex(signCanvas(spec.prompt)), sign = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.8), new THREE.MeshBasicMaterial({ map: st, transparent: true, alphaTest: 0.2, color: 0xe6d6bc }));
  const sy = style === 'ledges' ? 6.6 : 6.0, sz = style === 'ledges' ? -3.2 : 0; sign.position.set(0, sy, sz); grp.add(sign); w.sign = sign; w.disp.push(st, sign.geometry);
  [-1, 1].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, sy + 0.9, 6).translate(0, (sy + 0.9) / 2 - (style === 'ledges' ? 10 : 0.3), 0), T.darkWood); p.position.set(s * 2.45, 0, sz - 0.1); p.castShadow = true; grp.add(p); w.disp.push(p.geometry); });
  spec.choices.forEach((c, i) => { const l = lanes[i], slot = new THREE.Group(); slot.position.x = LANES[l]; grp.add(slot); const hinge = new THREE.Group(); slot.add(hinge);
    const d = { c, slot, hinge, door: null, faceMat: null, lane: l, home: l, right: !!c.right, open: 0, target: 0, shut: false, inside: null, disp: [], flag: style === 'flags' };
    if (style === 'flags') buildFlags(w, d, c); else buildLedges(w, d, c, i); w.doors.push(d); });
  if (style === 'flags') buildRidges(w); else buildGap(w);
  R.walls.push(w); return w;
}
export function doorAt(w, lane) { return w.doors.find((d) => d.lane === lane) || null; }
/* two doors switch places as he comes (the right one always moves) */
export function shuffleDoors(w) { const r = w.doors.find((d) => d.right), o = w.doors.filter((d) => d !== r), x = o[Math.floor(rnd() * o.length)]; if (!r || !x) return; const l = r.lane; r.lane = x.lane; x.lane = l; w.shuffled = 1; AU.whoosh(); }

/* ---------------- light orbs, rocks, chests ---------------- */
function orb(x, y, z) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.ball, color: new THREE.Color(1.25, 1.15, 1.0), transparent: true, depthWrite: false, fog: false })); s.scale.set(0.8, 0.8, 1); s.position.set(x, y, z); s.renderOrder = 2; scene.add(s);
  const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(1.1, 0.8, 0.35), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); h.scale.set(1.9, 1.9, 1); h.renderOrder = 1; s.add(h);
  R.orbs.push({ s, x, y, z, got: false, ph: rnd() * 6 });
}
/* a straight line of light down one lane (the hawk's trail) */
export function orbLine(x, z0, n = 7, step = 3) { for (let k = 0; k < n; k++) orb(x, 1.25, z0 - k * step); }
/* a ribbon of light that weaves across the lanes */
export function orbRibbon(z0, n = 9) { const ph = rnd() * 6.28, dir = rnd() < 0.5 ? -1 : 1; for (let k = 0; k < n; k++) orb(dir * Math.sin(ph + k * 0.55) * LANE * 1.05, 1.25, z0 - k * 2.4); }
function rockGeo() { const g = new THREE.IcosahedronGeometry(0.8, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.8 + rnd() * 0.35; p.setXYZ(i, p.getX(i) * k * 1.2, Math.max(-0.3, p.getY(i) * k * 0.8), p.getZ(i) * k); } g.computeVertexNormals(); g.translate(0, 0.35, 0); return g; }
/* each world's own obstacle, real 3D: a boulder, a red rock, a broken crate on the bridge, a rolling tumbleweed, a mossy stone */
export function rock(z, lane) {
  const w = theme.name, grp = new THREE.Group(); let roll = 0;
  /* RULES 17: the world's own rock picture (in the dunes it rolls); the shapes below only while it has not arrived */
  const rp = rockPick(), pm = rp && picMesh(rp.pic, rp.box, w === 'dunes' ? 1.0 : 0.95);
  if (pm) { if (w === 'dunes') { pm.geometry = T.rollGeo || (T.rollGeo = new THREE.PlaneGeometry(1, 1)); pm.position.y = 0.5; roll = 1; } pm.castShadow = true; grp.add(pm); }
  else if (w === 'bridge') { const m = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 1.0), T.woodMat); m.position.y = 0.45; m.rotation.y = 0.3; m.castShadow = true; grp.add(m); const m2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.3), T.darkWood); m2.position.set(0, 0.95, 0); m2.rotation.z = 0.25; grp.add(m2); }
  else if (w === 'dunes') { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 1), new THREE.MeshStandardMaterial({ color: 0x9a7040, wireframe: true })); m.position.y = 0.75; grp.add(m); const m2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 0), new THREE.MeshStandardMaterial({ color: 0x7a5530, wireframe: true })); m.add(m2); roll = 1; }
  else { const col = w === 'canyon' ? 0xc0583a : w === 'springs' ? 0x8a9a6a : w === 'camp' ? 0xa07a6a : 0xd8a070, m = new THREE.Mesh(rockGeo(), new THREE.MeshStandardMaterial({ color: col, roughness: 0.95, flatShading: true })); m.castShadow = true; grp.add(m); }
  const x = LANES[lane]; grp.position.set(x, groundY(x, z, R.t), z); scene.add(grp);
  R.rocks.push({ grp, lane, x, z, hit: false, roll, vx: roll ? (lane === 2 ? -1 : lane === 0 ? 1 : (rnd() < 0.5 ? -1 : 1)) * 1.6 : 0 });
  for (let k = -2; k <= 2; k++) orb(x, 1.3 + (1 - (k * k) / 5) * 1.7, z + k * 2.2);
}
const chestGeo = (() => { const gs = []; const b = new THREE.BoxGeometry(1.3, 0.75, 0.9); b.translate(0, 0.38, 0); gs.push(b); const l = new THREE.CylinderGeometry(0.45, 0.45, 1.3, 12, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2); l.translate(0, 0.75, 0); gs.push(l); return mergeGeometries(gs.map((g) => g.toNonIndexed())); })();
const bandGeo = (() => { const gs = [-0.45, 0.45].map((x) => { const g = new THREE.BoxGeometry(0.14, 0.82, 0.96); g.translate(x, 0.42, 0); return g.toNonIndexed(); }); const t = new THREE.BoxGeometry(1.36, 0.1, 0.96); t.translate(0, 0.76, 0); gs.push(t.toNonIndexed()); const lk = new THREE.BoxGeometry(0.22, 0.26, 0.06); lk.translate(0, 0.62, 0.46); gs.push(lk.toNonIndexed()); return mergeGeometries(gs); })();
/* three chests, each with a word over it: run through the one that says it */
export function chests(z, list) {
  list.forEach((c, i) => { const g = new THREE.Group(), pc = picMesh(PIC.chest[0], PIC.chest[1], 1.05, 0xffffff); if (pc) { pc.castShadow = true; g.add(pc); } else { const body = new THREE.Mesh(chestGeo, T.woodMat), band = new THREE.Mesh(bandGeo, T.goldMat); body.castShadow = true; g.add(body, band); }
    const lc = cv(256, 160), x = lc.getContext('2d'); x.fillStyle = 'rgba(255,248,225,.92)'; x.beginPath(); x.roundRect(8, 8, 240, 144, 36); x.fill(); fitText(x, c.he, 128, 84, 210, 120, true, '#3d2208');
    const lt = tex(lc), lab = new THREE.Sprite(new THREE.SpriteMaterial({ map: lt, transparent: true, fog: false })); lab.scale.set(1.6, 1.0, 1); lab.position.y = 2.1; g.add(lab);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(1.6, 1.2, 0.5), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); gl.scale.set(3, 3, 1); gl.position.y = 0.6; g.add(gl); g.glowS = gl;
    const lx = LANES[i]; g.position.set(lx, groundY(lx, z, R.t), z); scene.add(g); R.chests.push({ g, lane: i, z, c, lt, done: false }); });
}
function clearList(list) { list.forEach((o) => { const m = o.s || o.grp || o.g; if (m) scene.remove(m); if (o.lt) o.lt.dispose(); }); list.length = 0; }

/* ---------------- start and stop ---------------- */
export function begin(o) {
  R.walls.forEach(dropWall); R.walls = []; clearList(R.orbs); clearList(R.rocks); clearList(R.chests); partsClear();
  Object.assign(P, { x: 0, z: 0, y: 0, vy: 0, lane: 1, speed: 0, lean: 0, fall: 0, fallWall: null, knock: 0, land: 0, takeoff: 0, air: false, lock: -1, stumble: 0, dist: 0 });
  Object.assign(R, { on: true, storm: 0, gold: 0, shake: 0, swoop: 0, slowT: 0, timeScale: 1, ride: false, streak: 0, boost: 0, paused: false, wait: false, go: false, camp: null, ended: false, endT: 0, t: 0, dip: 0, mode: 'run', dark: 0, zoom: 0, zWall: null, moved: false, passN: 0, waitKind: '' }, o || {});
  camPos.set(0, 3.5, 7.6); roomT = null; momentsReset();
}
export function titleMode() { momentsReset(); campClear(); R.campv = null; R.walls.forEach(dropWall); R.walls = []; clearList(R.orbs); clearList(R.rocks); clearList(R.chests); R.on = false; R.mode = 'title'; P.x = 0; P.z = 0; P.lane = 1; P.speed = 0; P.y = 0; R.ride = false; R.storm = 0; R.ended = false; camPos.set(1.6, 2.6, 6.5); }
/* My Camp (2.0): his camp in 3D behind the My Camp card; the boy stands in it and the camera circles slowly */
export function campView(D, built, next, burst) { if (!R.campv) { titleMode(); } else campClear(); const z = -20; R.campv = { z }; buildCamp(z, D, built || [], next || null);
  scene.children.forEach((m) => { if (m.camp && m.isSprite && m.scale.x > 1.9 && m.scale.y > 1.9) { if (m.position.z > z - 5) m.visible = false; else m.scale.set(1.1, 1.1, 1); } });   /* the lantern path near the camera would blur the view */
  P.x = -0.6; P.z = z - 14.5; P.y = groundY(P.x, P.z, R.t); if (burst) goldBurst(new THREE.Vector3(burst.x, groundY(burst.x, z + burst.dz, R.t) + Math.max(0.8, burst.h * 0.5), z + burst.dz), 1.4); }
export function arrive(z, D, built, next) { R.camp = { z }; buildCamp(z, D, built || [], next || null); }

/* the end view over his camp: [camX, camY, camZ from the camp, lookX, lookY, lookZ from the camp]; wide, then portrait */
const CAMP_PORT = [0.2, 6.2, 0, 0.2, -3.2, -10];   /* My Camp on a phone: the camp fills the top half, above the card (test hook: MD3.R.campCam) */
const CAMV = [[-3.5, 4.8, 4, 5.5, 0, -11], [0, 12, 12, -1, -3.5, 1]];   /* test hook: MD3.R.endCam = [...] tries another */
/* ---------------- the frame ---------------- */
const laneOf = (x) => (x < -LANE / 2 ? 0 : x > LANE / 2 ? 2 : 1);
export function hintRight(w) { const r = w && w.doors.find((d) => d.right); if (r) r.hint = 1; return r; }
export function curWall() { return R.walls.find((w) => !w.cleared && w.z < P.z + 1); }
export function update(dt) {
  R.t += dt; const H0 = R.hooks;
  if (R.on && !R.paused && owns(dt)) { input.left = input.right = input.jump = 0; }
  else if (R.on && !R.paused) {
    if (P.fall <= 0 && P.lock < 0) { if (input.left && P.lane > 0) { P.lane--; AU.whoosh(); } if (input.right && P.lane < 2) { P.lane++; AU.whoosh(); } if (input.left || input.right) R.moved = true; }
    if ((input.jump || (R.waitKind === 'first' && R.moved)) && R.wait) { R.wait = false; R.go = true; if (H0.go) H0.go(); }
    else if (input.jump && !P.air && P.fall <= 0 && !R.ride && !(curWall() && curWall().style === 'ledges' && P.z < curWall().leap.edge + 6)) { P.vy = 9.2; P.air = true; P.takeoff = 0.1; AU.jump(); sandPuff(new THREE.Vector3(P.x, 0.1, P.z), 5, 0.6); }
    const w = curWall(), front = w ? w.z + WT / 2 : -1e9, dist = w ? P.z - front : 1e9;
    /* Calm run: he walks, and stops before each wall until he presses Go */
    /* 2.0: at the first door wall of a run, a boy who has not moved yet slows and waits ("Pick a door"), so he never runs into a door he did not choose */
    const first = !R.focus && !R.moved && !R.passN && w && !w.style && !w.magnet;
    if ((R.focus || first) && w && !w.cleared && dist < 12 && dist > 4 && !R.go && !w.goDone) { if (!R.wait) { R.wait = true; R.waitKind = R.focus ? 'calm' : 'first'; if (H0.wait) H0.wait(R.waitKind); } } else if (R.wait && (!w || dist <= 4)) R.wait = false;
    if (w && R.go && dist <= 4) { w.goDone = 1; R.go = false; }
    let want = (P.fall > 0 && !P.fallKind) || R.ended || R.wait ? 0 : (R.focus ? 6.2 : R.base + Math.min(3.5, R.streak * 0.45)) * (R.ride ? 1.25 : 1) * (1 + R.boost);
    P.speed = lerp(P.speed, want, 1 - Math.exp(-dt * (P.speed < want ? 1.2 : 6)));
    if (P.knock > 0) { P.z += P.knock * dt; P.knock = Math.max(0, P.knock - dt * 14); }
    if (P.fallKind) P.speed = 0;
    P.z -= P.speed * dt; P.dist += P.speed * dt;
    const tx = LANES[P.lane], dx = tx - P.x; P.x += dx * (1 - Math.exp(-dt * 11)); P.lean = clamp(dx / LANE, -1, 1);
    const gy = groundY(P.x, P.z, R.t);
    if (P.fallKind === 'sand') { P.z -= P.sv * dt; P.sv = Math.max(0, P.sv - dt * 10); P.sink = Math.min(0.6, (P.sink || 0) + dt * 0.9); P.y = gy - P.sink; if (rnd() < dt * 25) sandPuff(new THREE.Vector3(P.x, P.y + 0.3, P.z), 2, 0.9); }
    else if (P.fallKind === 'splash') { const wy = waterY(P.z); P.z -= P.sv * dt; P.sv = Math.max(0, P.sv - dt * 3);
      if (!P.wet) { P.vy -= 18 * dt; P.y += P.vy * dt; if (P.y <= wy) { P.y = wy; P.wet = true; P.sv = 0; AU.splash(); const at = new THREE.Vector3(P.x, wy + 0.2, P.z); sandPuff(at, 22, 1.6, new THREE.Color(0.85, 0.97, 1.1)); spawn(T.ring, at, { add: 1, life: 0.9, s0: 0.5, s1: 5, color: new THREE.Color(0.8, 1, 1.2) }); } }
      else { P.y = wy - 0.55 + Math.sin(R.t * 5) * 0.09; P.z += dt * 0.8; } }
    else if (P.air) { P.y += P.vy * dt; P.vy -= (P.g || 24) * dt; if (P.y <= gy) { P.y = gy; P.air = false; P.g = 0; P.land = 0.12; AU.land(); sandPuff(new THREE.Vector3(P.x, P.y + 0.1, P.z), 6, 0.7); } } else P.y = gy;
    /* the waterfall leap: off the edge he flies (slow motion), steering in the air to a ledge */
    { const lw = curWall(); if (lw && lw.style === 'ledges' && !P.air && P.fall <= 0 && !P.fallKind && P.z < lw.leap.edge + 0.3 && P.z > lw.leap.front) {
      if (P.y < gy + 0.5 && P.z < lw.leap.edge - 1) { P.z = lw.leap.edge + 6; P.y = groundY(P.x, P.z, R.t); R.fade = 1; }
      else { const tt = (P.z - (lw.leap.front - 2)) / Math.max(8, P.speed); P.air = true; P.g = 14; P.vy = (P.g * tt) / 2; P.takeoff = 0.15; AU.leap(); if (!R.reduce) { R.slowT = 0.85; R.leapCam = 1; } sandPuff(new THREE.Vector3(P.x, P.y + 0.1, P.z), 6, 0.8); } } }
    P.land = Math.max(0, P.land - dt); P.takeoff = Math.max(0, P.takeoff - dt); P.stumble = Math.max(0, P.stumble - dt);
    if (!P.air && P.speed > 2 && P.fall <= 0 && !onSlope()) { const st = Math.floor(P.dist / 1.1); if (st !== P.step) { P.step = st; if (R.ride) { if (st % 2) AU.hoof(st); } else if (theme.bridge) AU.plank(st); else AU.footstep(st); } }
    if (P.fall > 0) { P.fall -= dt; if (P.fall <= 0) { const fw = P.fallWall; if (fw && fw.tried) { fw.tried.target = 0; fw.tried.shut = true; if (!P.fallKind) AU.slam(); }
      if (P.fallKind && fw) { P.z = P.fallKind === 'splash' ? fw.leap.edge + 7 : fw.z + WT / 2 + 5; P.y = groundY(P.x, P.z, R.t); P.air = false; P.vy = 0; P.g = 0; P.sink = 0; P.wet = false; P.sv = 0; R.fade = 1; }
      P.fallKind = null; P.lock = -1; P.fallWall = null; if (H0.up) H0.up(fw); } }
    /* the wall: he reaches it in a lane, and the door there decides */
    if (w) {
      if (!w.shown && dist < 56) { w.shown = true; if (H0.near) H0.near(w); }
      if (w.spec.shuffle && !w.shuffled && dist < 26 && dist > 10) shuffleDoors(w);
      if (w.magnet && dist < 9 && P.fall <= 0) { const r = w.doors.find((d) => d.right); if (r && P.lane !== r.lane) { P.lane = r.lane; w.helped = true; } }
      const thr = w.style === 'ledges' ? 0.7 : Math.max(3.2, P.speed * 0.42), wy = w.grp.position.y;
      if (P.lock < 0 && dist < thr && P.fall <= 0) {
        const lane = laneOf(P.x), d = doorAt(w, lane); P.lock = lane; P.lane = lane; R.passN = (R.passN || 0) + 1;
        if (d && d.right) { d.target = 1.75; w.cleared = true; w.passX = w.style ? null : LANES[lane]; AU.creak(); AU.sfx('sfx-whoosh-2', 0.7); doorLight.position.set(LANES[lane], wy + 2.0, w.z + WT / 2 + 1.2); doorLight.intensity = w.spec.night ? 40 : 14;
          goldBurst(new THREE.Vector3(LANES[lane], wy + (w.style === 'ledges' ? 3.4 : w.style === 'flags' ? 3.2 : 1.6), w.z + WT / 2 + 0.3), w.spec.night ? 1.8 : R.streak >= 4 ? 1.25 : 1);
          if (w.spec.night) { d.blaze = 1; AU.blaze(); } if (w.style === 'flags') { d.wave = 1; AU.chime(); } if (H0.right) H0.right(w, d); }
        else if (w.style === 'ledges') { P.fallKind = 'splash'; P.fall = 2.6; P.fallWall = w; P.sv = P.speed * 0.45; P.vy = Math.min(P.vy, 1.5); P.wet = false; AU.creak();
          if (d && !d.shut) { w.tried = d; d.sink = 1; if (H0.wrong) H0.wrong(w, d); } else if (H0.bump) H0.bump(w, d); }
        else if (!d || d.shut) { bump(w, d); if (H0.bump) H0.bump(w, d); }
        else if (w.style === 'flags') { P.fallKind = 'sand'; P.fall = 1.7; P.fallWall = w; w.tried = d; P.sv = P.speed * 0.8; P.sink = 0; AU.sand(); d.droop = 1; if (H0.wrong) H0.wrong(w, d); }
        else { d.target = 1.1; AU.creak(); P.wrongPending = { w, d }; P.wrongT = 0.2; if (H0.wrong) H0.wrong(w, d); }
      }
      if (!w.cleared && P.z < front + 0.55 && !P.fallKind) P.z = front + 0.55;
    }
    if (P.lock >= 0) { const lw = R.walls.find((q) => Math.abs(q.z - P.z) < 14); if (!lw || P.z < lw.z - WT) P.lock = -1; }
    if (P.wrongPending) { P.wrongT -= dt; if (P.wrongT <= 0) { const { w: ww, d } = P.wrongPending; P.wrongPending = null; ww.tried = d; P.fall = 1.5; P.fallWall = ww; P.knock = 12; P.speed = 0; P.hitGround = false; shake(0.6); AU.thud(); AU.sfx('sfx-thunk', 0.6); AU.sand();
      sandPuff(new THREE.Vector3(LANES[d.lane], 0.5, ww.z + WT / 2 + 0.6), 18, 1.2);
      /* RULES 15: a sandy dead end: sand pours out of the wrong doorway after him */
      const sp = new THREE.Vector3(LANES[d.lane], ww.grp.position.y + DH * 0.45, ww.z + WT / 2 + 0.4); sandPuff(sp, R.reduce ? 10 : 30, 1.7, new THREE.Color(1, 0.84, 0.6)); d.thud = 0.5; } }
    /* orbs (on the camel, they fly to him) */
    for (const o of R.orbs) { if (o.got) continue; if (R.ride && Math.abs(o.z - P.z) < 14 && o.z < P.z) { o.x += (P.x - o.x) * Math.min(1, dt * 3); o.s.position.x = o.x; }
      if (Math.abs(o.z - P.z) < 0.9 && Math.abs(o.x - P.x) < 1.0 && Math.abs(o.y - (P.y + 1.1)) < (R.ride ? 2.2 : 1.1)) { o.got = true; o.s.visible = false; R.orbRun = (R.orbRun || 0) + 1; AU.orb(R.orbRun);
        spawn(T.glow, o.s.position, { add: 1, life: 0.3, s0: 0.5, s1: 1.5, color: new THREE.Color(1.1, 0.85, 0.5) }); if (H0.orb) H0.orb(); } }
    /* rocks: jump them; the camel smashes them */
    for (const r of R.rocks) { if (r.roll) { r.x += r.vx * dt; if (Math.abs(r.x) > LANE * 1.2) r.vx = -r.vx; r.grp.position.x = r.x; r.grp.children[0].rotation.z -= r.vx * dt * 1.4; r.lane = laneOf(r.x); }
      if (r.hit) continue; if (Math.abs(r.z - P.z) < 0.6 && Math.abs(r.x - P.x) < 1.0) { r.hit = true;
        if (R.ride) { r.grp.visible = false; sandPuff(new THREE.Vector3(r.x, 0.5, r.z), 14, 1.2); AU.thud(); if (H0.rock) H0.rock('smash'); }
        else if (P.y - groundY(P.x, P.z, R.t) < 0.55) { P.stumble = 0.5; P.speed *= 0.45; shake(0.35); sandPuff(new THREE.Vector3(P.x, 0.3, P.z), 10); AU.thud(); if (H0.rock) H0.rock('hit'); } else if (H0.rock) H0.rock('jump'); } }
    /* chests */
    for (const c of R.chests) { if (c.done) continue; if (Math.abs(c.z - P.z) < 0.7 && laneOf(P.x) === c.lane) { R.chests.forEach((o) => { if (Math.abs(o.z - c.z) < 1) o.done = true; }); c.g.visible = false;
      if (c.c.right) { goldBurst(new THREE.Vector3(c.g.position.x, 1, c.z), 1.3); AU.chest(); } else { sandPuff(new THREE.Vector3(c.g.position.x, 0.5, c.z), 10); AU.sand(); } if (H0.chest) H0.chest(c.c); } }
    if (R.camp && P.z < R.camp.z - 6 && !R.ended && H0.camp) H0.camp();
  } else if (R.mode === 'end') { R.endT += dt; P.speed = lerp(P.speed, 0, 1 - Math.exp(-dt * 2.5)); P.z -= P.speed * dt; P.x += (0 - P.x) * (1 - Math.exp(-dt * 3)); }
  input.left = input.right = input.jump = 0;
  R.gold = Math.max(0, R.gold - dt * 1.2); R.shake = Math.max(0, R.shake - dt); doorLight.intensity *= Math.exp(-dt * 1.2);
  doorsTick(dt); partsTick(dt); momentsTick(dt);
  /* drop what is behind him */
  for (let i = R.walls.length - 1; i >= 0; i--) if (R.walls[i].z > P.z + 30) { dropWall(R.walls[i]); R.walls.splice(i, 1); }
  for (const L of [R.orbs, R.rocks, R.chests]) for (let i = L.length - 1; i >= 0; i--) { const o = L[i]; if (o.z > P.z + 12) { const m = o.s || o.grp || o.g; scene.remove(m); if (o.lt) o.lt.dispose(); L.splice(i, 1); } }
  envTick(P.z, R.t);
}
export function shake(k) { if (!R.reduce) R.shake = Math.max(R.shake, k); }
function bump(w, d) { P.fall = 0.7; P.fallWall = null; P.knock = 8; shake(0.45); AU.thud(); sandPuff(new THREE.Vector3(P.x, 0.4, w.z + WT / 2 + 0.6), 12); if (d) d.thud = 0.4; }
function doorsTick(dt) {
  R.walls.forEach((w) => { w.doors.forEach((d) => {
    /* 2.0: after a miss the right door glows, so his second try teaches the answer */
    /* and rings of light pulse out of it until he runs through */
    if (d.hint && !w.cleared) { d.hintT = (d.hintT || 0) - dt; if (d.hintT <= 0) { d.hintT = 0.8; spawn(T.ring, new THREE.Vector3(LANES[d.lane], w.grp.position.y + DH * 0.55, w.z + WT / 2 + 0.4), { add: 1, life: 0.8, s0: 1.4, s1: 5.5, color: new THREE.Color(1.7, 1.35, 0.6) }); } }
    if (d.hint && d.faceMat && !w.cleared) { const k = 0.55 + 0.45 * Math.sin(R.t * 6); d.faceMat.emissive.setRGB(0.6 * k, 0.42 * k, 0.1 * k); if (d.nglow && !d.blaze) d.nglow.material.opacity = 0.6 + 0.4 * k; }
    if (w.style) { const lx = LANES[d.lane]; d.slot.position.x = lx; if (d.sink) d.slot.position.y = lerp(d.slot.position.y, -10.5, 1 - Math.exp(-dt * 2.2));
      if (d.droop && d.door) d.door.rotation.x = lerp(d.door.rotation.x, 0.9, dt * 4); if (d.wave && d.door) { d.wave += dt; d.door.rotation.y = Math.sin(d.wave * 9) * 0.35 * Math.max(0, 1.5 - d.wave); d.faceMat.emissive.setRGB(0.5 * Math.max(0, 1 - d.wave), 0.35 * Math.max(0, 1 - d.wave), 0.1 * Math.max(0, 1 - d.wave)); }
      if (d.shut && !d.dim) { d.dim = true; d.faceMat.color.set(0x7a6656); } return; }
    d.open += (d.target - d.open) * (1 - Math.exp(-dt * (d.target < d.open ? 7 : 3.6))); d.hinge.rotation.y = d.open;
    if (d.nglow) { if (d.blaze) { d.blaze += dt; d.faceMat.emissive.setRGB(1.4, 1.0, 0.5); d.nglow.material.color.setRGB(3, 2, 0.9); d.nglow.position.y = DH / 2; d.nglow.scale.setScalar(4 + Math.min(1, d.blaze * 3) * 5); } else d.nglow.material.opacity = (d.shut ? 0.3 : 1) * (0.75 + 0.1 * Math.sin(R.t * 3)) * (0.3 + 0.7 * (R.night || 0)); }
    const lx = LANES[d.lane]; d.slot.position.x += (lx - d.slot.position.x) * (1 - Math.exp(-dt * 6));
    if (d.thud > 0) { d.thud -= dt; d.hinge.position.x = -DW / 2 + Math.sin(R.t * 70) * 0.05 * d.thud; }
    if (d.shut && !d.dim) { d.dim = true; d.faceMat.color.set(0x7a6656); }
    if (d.right && P.z < w.z + WT / 2 + 3 && w.cleared) { d.inside.material.transparent = true; d.inside.material.opacity = Math.max(0, d.inside.material.opacity - dt * 3); }
    if (d.right && d.shaft) { const k = clamp(d.open / 1.6, 0, 1); d.shaft.material.opacity = k * 0.6; d.beam.material.opacity = Math.max(w.spec.glow && !w.cleared ? 0.3 + 0.15 * Math.sin(R.t * 6) : 0, k * 0.55 * (0.85 + 0.15 * Math.sin(R.t * 9))); }
  }); if (w.sunb) w.sunb.material.rotation += dt * 0.3; });
}

/* ---------------- draw: the boy, the camera, the light ---------------- */
export const camPos = new THREE.Vector3(1.6, 2.6, 6.5); const camLook = new THREE.Vector3(), tmp = new THREE.Vector3();
function frameOf(s, f) { s.t.offset.x = f / s.n; }
export function draw(dt, rdt) {
  const t = R.t, reduce = R.reduce;
  /* the boy's picture for this moment */
  if (BT.run) {
    let s = BT.run, frame = 0, hh = BT.runH, rot = 0, sy = 1, sx = 1, fallY = 0;
    if (R.mode === 'end' && R.endT > 0.5 && BT.moves) { s = BT.moves; hh = BT.movesH; frame = 5; sy = 1 + Math.abs(Math.sin(R.endT * 6)) * 0.03; }
    else if (R.finPose === 'cheer' && BT.moves) { s = BT.moves; hh = BT.movesH; frame = 5; fallY = reduce ? 0 : Math.abs(Math.sin(t * 7)) * 0.16; }
    else if (P.fallKind === 'sand' && BT.moves) { s = BT.moves; hh = BT.movesH; frame = 4; sy = 0.92; rot = 0.12 * Math.sin(t * 6); }
    else if (P.fallKind === 'splash' && BT.moves && !P.wet) { s = BT.moves; hh = BT.movesH; frame = 3; rot = 0.5; }
    else if (P.fallKind === 'splash') { frame = Math.floor(t * 6) % 10; rot = 0.1 * Math.sin(t * 3); }
    else if (P.fall > 0 && P.fallWall && BT.moves) { const tf = 1.5 - P.fall; s = BT.moves; hh = BT.movesH; frame = tf < 0.42 ? 3 : 4;
      rot = tf < 0.42 ? smooth(0, 0.42, tf) * 1.3 : tf < 1.05 ? 1.3 : 1.3 * (1 - smooth(1.05, 1.4, tf)); fallY = tf < 0.42 ? Math.sin(Math.PI * tf / 0.42) * 0.75 : 0;
      if (tf >= 0.42 && !P.hitGround) { P.hitGround = true; shake(0.35); sandPuff(new THREE.Vector3(P.x - 0.6, 0.15, P.z), 14, 1); AU.thud(); } }
    else if (P.fall > 0 && BT.moves) { s = BT.moves; hh = BT.movesH; frame = 4; rot = 0.35 * Math.sin(Math.PI * clamp(P.fall / 0.7, 0, 1)); sy = 0.95; }
    else if (P.air && BT.moves) { s = BT.moves; hh = BT.movesH; frame = P.takeoff > 0 ? 2 : 3; }
    else if (onSlope() && BT.moves) { s = BT.moves; hh = BT.movesH; frame = Math.abs(P.lean) > 0.28 ? (P.lean < 0 ? 0 : 1) : 4; sy = 0.97; rot = -P.lean * 0.15; }
    else if (P.land > 0 && BT.moves) { s = BT.moves; hh = BT.movesH; frame = 4; sy = 0.94; sx = 1.04; }
    else if (Math.abs(P.lean) > 0.28 && BT.moves) { s = BT.moves; hh = BT.movesH; frame = P.lean < 0 ? 0 : 1; rot = reduce ? 0 : -P.lean * 0.14; }   /* banks into the turn */
    else if (R.mode === 'title' && BT.moves) { s = BT.moves; hh = BT.movesH; frame = 5; sy = 1 + (R.reduce ? 0 : Math.abs(Math.sin(t * 3)) * 0.02); }
    else if (P.speed < 0.5) frame = R.fin ? 0 : 0;
    else { frame = Math.floor(P.dist / 0.55) % 10; if (P.stumble > 0) rot = Math.sin(P.stumble * 20) * 0.15; }
    let gnd = 0;
    if (BT.run16 && BT.turn && BT.act) {   /* order 9: the 16-frame run, real turning views and action poses (256 px cells, one ground line) */
      const st = P.speed < 0.5 ? 0 : Math.floor(P.dist / 0.34) % 16, A = BT.act, tf = 1.5 - P.fall; hh = N9; gnd = G9;
      if (s === BT.run) { s = BT.run16; frame = P.fallKind === 'splash' ? Math.floor(t * 10) % 16 : st; }
      else if (frame === 0 || frame === 1) { s = BT.turn; frame = (st % 6) + frame * 6; rot *= 0.3; }          /* leaning into a lane change */
      else if (frame === 2 || (frame === 3 && P.air && !(P.fall > 0))) { s = BT.run16; frame = 6; }          /* take-off and in the air: the highest stride */
      else if (frame === 3) { s = A; frame = 1; rot = 0; }                                                     /* knocked back by a wall, or into the water */
      else if (frame === 4) { rot = P.fallKind === 'sand' ? rot * 0.3 : 0; sy = 1; sx = 1;
        if (P.fallKind === 'sand') { s = A; frame = 0; }                                                       /* sliding through the sand */
        else if (P.fall > 0 && P.fallWall) { s = A; frame = tf > 1.12 ? 3 : 2; }                               /* sits up, dazed, then gets up */
        else if (P.fall > 0) { s = A; frame = 2; }
        else if (P.land > 0) { s = A; frame = 15; }                                                            /* lands, knees bent */
        else { s = BT.run16; frame = st; } }
      else if (frame === 5) { s = A; frame = R.finPose === 'cheer' ? 10 : 9; }                                 /* cheering to us; jumping for joy at the finish */
    }
    if (boy.material.map !== s.t) { boy.material.map = s.t; boy.customDepthMaterial.map = s.t; boy.material.needsUpdate = boy.customDepthMaterial.needsUpdate = true; }
    frameOf(s, frame); const bh = BOY_H * hh[1] / hh[2]; boy.scale.set(bh * hh[0] / hh[1] * sx, bh * sy, 1);
    boy.position.set(P.x, P.y - bh * sy * gnd + fallY + (R.on && !P.air && P.fall <= 0 && !reduce ? Math.abs(Math.sin(t * 15)) * 0.04 : 0), P.z);
    boy.rotation.set(0, 0, 0); boy.rotation.y = Math.atan2(camera.position.x - P.x, camera.position.z - P.z) * (R.finPose ? 1 : 0.6); boy.rotateZ(rot); boy.visible = !R.ride;
  }
  /* the camel ride: the camel runs, he rides on top */
  const riding = R.ride && BT.camel && BT.ride; camel.visible = rider.visible = !!riding;
  if (riding) { const ch = BT.camelH, H2 = 2.7, cf = Math.floor(P.dist / 0.9) % 6; frameOf(BT.camel, cf); camel.scale.set(H2 * ch[1] / ch[2] * ch[0] / ch[1], H2 * ch[1] / ch[2], 1); camel.position.set(P.x, P.y + (reduce ? 0 : Math.abs(Math.sin(t * 9)) * 0.06), P.z);
    camel.rotation.set(0, Math.atan2(camera.position.x - P.x, camera.position.z - P.z) * 0.6, 0);
    const rh = BT.rideH, H3 = 1.55; frameOf(BT.ride, R.streak % 4 === 0 && R.rideCheer > 0 ? 1 : 0); rider.scale.set(H3 * rh[0] / rh[2], H3 * rh[1] / rh[2], 1); rider.position.set(P.x, camel.position.y + H2 * 0.6, P.z + 0.05); rider.rotation.copy(camel.rotation); }
  if (R.rideCheer > 0) R.rideCheer -= dt;
  boyShadow.position.set(P.x, groundY(P.x, P.z, t) + 0.03, P.z); const ss = Math.max(0.3, 1.0 - (P.y - groundY(P.x, P.z, t)) * 0.25) * (riding ? 1.6 : 1); boyShadow.scale.set(1.1 * ss, 1, 0.6 * ss * (riding ? 1.5 : 1));
  /* his freed friends run beside him, outside the lanes */
  R.friends.forEach((f) => { const z = P.z - 2.2 - f.row * 2.4, x = f.side * (R.friendsClose ? 1.3 + f.row * 0.4 : 4.5), sh = f.n9 ? BOY_H * N9[1] / N9[2] : BOY_H * 1.03, fn = f.s.n, fr = Math.floor((P.dist / (f.n9 ? 0.34 : 0.55)) + f.ph * fn) % fn; f.m.material.map.offset.x = (R.mode === 'title' ? 0 : fr) / fn;
    f.m.scale.set(sh * f.s.fw / f.s.fh, sh, 1); f.m.position.set(x, groundY(x, z, t) - (f.n9 ? sh * G9 : 0), z); faceCam(f.m, 0.6); });
  R.orbs.forEach((o) => { if (o.got) return; o.s.position.y = o.y + groundY(o.x, o.z, t) + Math.sin(t * 3 + o.ph) * 0.12; });
  R.chests.forEach((c) => { c.g.glowS.material.opacity = 0.5 + 0.3 * Math.sin(t * 5); c.g.position.y = groundY(c.g.position.x, c.z, t); });
  R.rocks.forEach((r) => { r.grp.position.y = groundY(r.x, r.z, t); });
  /* the camera: behind and above; leans into lane changes; swoops low on a streak; ducks through a doorway */
  const swoopWant = R.on && R.streak >= 3 && !reduce ? 1 : 0; R.swoop = lerp(R.swoop, swoopWant, 1 - Math.exp(-rdt * 1.6));
  const port = camera.aspect < 0.9; let want;
  if (R.mode === 'end') { const k = smooth(0, 3, R.endT);
    /* in his camp (2.0): the camera rises back over the camp so every piece he built shows, framed left of the end card (port: above it) */
    if (R.camp) { const cz = R.camp.z, gy = P.y, E = R.endCam || CAMV[port ? 1 : 0];
      want = tmp.set(lerp(P.x, E[0], k), gy + lerp(3.4, E[1], k), lerp(P.z + 7.5, cz + E[2], k)); camLook.set(lerp(P.x, E[3], k), gy + lerp(1.3, E[4], k), lerp(P.z - 10, cz + E[5], k)); }
    else { want = tmp.set(P.x + lerp(0, 2.2, k), lerp(3.4, 1.9, k) + P.y, P.z + lerp(7.5, 5.4, k)); camLook.set(P.x - k * 0.4, lerp(1.3, 1.6, k) + P.y, P.z - 10); } }
  else if (R.mode === 'title' && R.campv) { const cz = R.campv.z, E = R.campCam || (port ? CAMP_PORT : CAMV[0]), sw = reduce ? 0 : Math.sin(t * 0.18) * 1.2, gy = groundY(0, cz, t);
    want = tmp.set(E[0] + sw, gy + E[1], cz + E[2] + Math.cos(t * 0.13) * (reduce ? 0 : 0.6)); camLook.set(E[3] + sw * 0.4, gy + E[4], cz + E[5]); }
  else if (R.mode === 'title') { const a = reduce ? 0.4 : 0.4 + Math.sin(t * 0.15) * 0.35; want = tmp.set(P.x + Math.sin(a) * 4.6, 1.15 + (port ? 0.5 : 0), P.z + Math.cos(a) * 4.6); camLook.set(P.x - 0.3, port ? -1.3 : -0.55, P.z - 2); }
  else { const base = dropAt(P.z), ry = Math.max(-6, P.y - base), slope = onSlope() ? 1 : 0; R.leapCam = lerp(R.leapCam || 0, P.air && R.leapCam > 0.05 && !reduce ? 1 : 0, 1 - Math.exp(-rdt * (P.air ? 3 : 1.5)));
    want = tmp.set(P.x * 0.82 + P.lean * -0.25 + R.leapCam * 4.2, lerp(3.5, 1.85, R.swoop) + (riding ? 1.3 : 0) + (P.y - groundY(P.x, P.z, t)) * 0.25 * (1 - R.leapCam) + base + ry * 0.6 + (port ? 0.9 : 0) + slope * 1.6 + R.leapCam * 0.4, P.z + lerp(7.6, 5.6, R.swoop) + (riding ? 1.5 : 0) + (port ? -2.1 : 0) + (COLLAPSE.on ? 2.4 : 0) + slope * 1.4 - R.leapCam * 3.5); if (COLLAPSE.on) want.y += 0.8;
    camLook.set(P.x * 0.9 - R.leapCam * 0.6, lerp(1.25, 1.55, R.swoop) + base + ry * 0.8 + (riding ? 1 : 0) + (port ? -0.7 : 0) - slope * 2.2, P.z - (port ? 7 : 10));
    if (R.look > 0 && !reduce) { const k = smooth(0, 0.5, R.look); want.set(lerp(want.x, P.x + 3.4, k), lerp(want.y, base + 7.5, k), lerp(want.z, P.z + 33, k)); camLook.set(lerp(camLook.x, P.x, k), lerp(camLook.y, base + 1.2, k), lerp(camLook.z, P.z - 3, k)); }
    /* phone (2.0): about 2 s before a wall the camera closes in on its doors, so each door is big enough to read and tap (90px+); it lets go ~1 s before */
    { const zw = port && !reduce && R.zoomOn !== false && !R.look ? curWall() : null; let zk = 0;
      if (zw && !zw.cleared && !zw.style && P.fall <= 0) { const zd = P.z - (zw.z + WT / 2), sp = Math.max(6, P.speed); zk = smooth(sp * 4.0, sp * 3.0, zd) * smooth(4, 12, zd);   /* GDIR 2026-12-17 feel: about 3 s to read the doors at 60 px or more */ R.zWall = zw; }
      R.zoom = lerp(R.zoom || 0, zk, 1 - Math.exp(-rdt * 8));
      /* the "Find the door" card steps aside to the corner once the wall is close, so it never covers the gold sign */
      { const cw = curWall(), cd = cw && !cw.cleared ? P.z - (cw.z + WT / 2) : 1e9, near = cd < Math.max(6, P.speed) * 3.0 && cd > -2;
        const fe = R.findEl || (R.findEl = document.getElementById('find')); if (fe && fe.classList.contains('aside') !== near) fe.classList.toggle('aside', near); }
      if (R.zoom > 0.01 && R.zWall) { const zy = R.zWall.grp.position.y; camLook.set(lerp(camLook.x, 0, R.zoom), lerp(camLook.y, zy + (R.zLookY != null ? R.zLookY : 0.5), R.zoom), lerp(camLook.z, R.zWall.z, R.zoom)); } }
    if (P.fallKind === 'splash') { want.set(P.x * 0.6, base + 5.2, P.z + 7.5); camLook.set(P.x, Math.max(P.y, base - 9) + 0.8, P.z - 3); }
    if (R.cut && R.cut.k === 'cave') { want.set(P.x + 4.2, base + 2.8, P.z + 7); camLook.set(P.x + 2.5, base + 1.6, P.z - 6); }
    if (finCam(want, camLook, base)) { if (reduce) camPos.copy(want); } }
  let dip = 0, dipX = P.x; R.walls.forEach((w) => { if (w.passX != null) { const k = 1 - smooth(2.2, 6, Math.abs(want.z - w.z)); if (k > dip) { dip = k; dipX = w.passX; } } });
  if (dip > 0) { want.y = lerp(want.y, 2.25 + P.y, dip); want.x = lerp(want.x, dipX, dip); }
  camPos.lerp(want, 1 - Math.exp(-rdt * (R.mode === 'end' ? 2 : R.mode === 'title' ? 1.5 : 7)));
  if (dip > 0.5) { camPos.x = lerp(camPos.x, dipX, dip); camPos.y = Math.min(camPos.y, lerp(3.4, 2.5, dip) + P.y); } R.dip = dip;
  camera.position.copy(camPos); if (R.shake > 0 && !reduce) camera.position.add(new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, 0).multiplyScalar(R.shake * 0.5));
  camera.lookAt(camLook); R.camRoll = lerp(R.camRoll, reduce ? 0 : -P.lean * 0.06, 1 - Math.exp(-rdt * 6)); camera.rotateZ(R.camRoll);
  const baseFov = Math.max(52, 2 * Math.atan(0.62 / camera.aspect) * 180 / Math.PI); const fovW = Math.min(100, baseFov + R.swoop * 8 + (R.slowT > 0 ? -6 : 0) + Math.min(5, (P.speed - 13) * 0.6)); let fovT = fovW; if (R.zoom > 0.01 && R.zWall && R.mode === 'run') { const zd = Math.max(1, camPos.z - R.zWall.z), fit = 2 * Math.atan((R.fitW || 4.15) / zd / camera.aspect) * 180 / Math.PI; fovT = lerp(fovW, clamp(fit, 24, fovW), R.zoom); }
  camera.fov = lerp(camera.fov, fovT, 1 - Math.exp(-rdt * (R.zoom > 0.01 ? 6 : 3))); camera.updateProjectionMatrix();
  propsTick(t);
  lampDraw(); nightApply(R.night || 0, P.x, P.y, P.z); if (R.night > 0.001) { const lp = new THREE.Vector3(P.x, P.y + 1.0, P.z).project(camera); finalPass.uniforms.uLamp.value.set(lp.x * 0.5 + 0.5, lp.y * 0.5 + 0.5); }
  sun.target.position.set(P.x, P.y, P.z - 18); sun.position.copy(sun.target.position).addScaledVector(T.lightDir, 80);
  const sc = sunScreen(), u = finalPass.uniforms; u.uSun.value.set(sc.x * 0.5 + 0.5, sc.y * 0.5 + 0.5, sc.z < 1 ? 1 - R.dip * 0.9 : 0); u.uTime.value = t;
  u.uStorm.value = R.mode === 'run' ? smooth(0.1, 0.9, R.storm) * (port ? 0.45 : 0.75) : 0; u.uHaze.value = R.mode === 'run' && !R.reduce ? smooth(0.05, 0.95, R.storm) : 0;   /* lighter: the path and doors stay clear, most of all on a phone */ u.uGold.value = R.gold * 0.3; u.uDark.value = Math.max(R.dark, (R.fade || 0) * 0.95); u.uFocus.value = port ? 0.36 : 0.40;
  bloom.strength = 0.55 + R.gold * 0.8 + (R.mode === 'end' ? 0.3 : 0);
}
export { laneOf, input };
/* for the tests: how wide each door of the wall ahead looks on screen (px), and how far it is */
export function doorPx() { const w = curWall(); if (!w || !w.doors) return null; const W = innerWidth, y = w.grp.position.y + DH / 2, z = w.z + WT / 2;
  const px = (x) => { const v = new THREE.Vector3(x, y, z).project(camera); return (v.x + 1) / 2 * W; };
  return { dist: Math.round(P.z - z), sp: Math.round(P.speed), w: w.doors.map((d) => Math.round(Math.abs(px(LANES[d.lane] + DW / 2) - px(LANES[d.lane] - DW / 2)))) }; }
