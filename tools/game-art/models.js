#!/usr/bin/env node
/* GAMES SPRINT, ART AND SOUND seat: the shared 3D models of the game worlds, drawn in code (docs/games/ART-KIT.md).
   Run:  node tools/game-art/models.js [only-id ...]      writes art/models/<id>.glb
   Low-poly, flat-shaded, colours in the vertices; the *-2 models also wear the painted library textures (art/pics/game-tex-*.webp, by uri, so the files stay tiny). One unit = one metre.
   Every model stands on y = 0, faces +z, and is made of named parts (nodes) so a game can move them (the eagle's wings, a boy's arms).
   The Mountain Kingdom palette (docs/WORLD.md): sky blue, meadow green, warm stone, sunrise gold, waterfall white.
   Picture rules (docs/HANDOFF-PICS.md): boys and men only, modest frum dress (kippah, long sleeves, tzitzis); no text; no other
   religions' symbols (no crossed bars, no domes, no spires); the gate is a plain post-and-beam gate. */
'use strict';
const fs = require('fs'), path = require('path');

/* ---------- colours (sRGB hex -> linear, as glTF wants) ---------- */
const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const col = h => [lin(parseInt(h.slice(1, 3), 16)), lin(parseInt(h.slice(3, 5), 16)), lin(parseInt(h.slice(5, 7), 16))];
const C = {
  stone: '#c9b49a', stoneDark: '#a8937a', stoneLight: '#ddd0bd', gold: '#f2b632', goldDeep: '#d9931e', wood: '#a06a3f', woodDark: '#7a4e2c',
  pine: '#2f7d4f', pineLight: '#3f9a60', trunk: '#6b4a2e', rock: '#8d8f94', rockLight: '#a9abb0', snow: '#f4f7fb', meadow: '#6cbf5a',
  cloud: '#ffffff', cloudShade: '#e3ecf7', eagle: '#6b4a2e', eagleHead: '#f4f1ea', beak: '#f2b632',
  skin: '#e8b98f', skinDeep: '#c98f65', shirt: '#f7f7f4', pants: '#2b2f3a', shoe: '#1d1f24', kippah: '#1f3a6b', hair: '#3b2a1e',
  plaster: '#efe6d6', roof: '#b4553a', brick: '#a4553f', slate: '#5d6670', red: '#b8352a', funnel: '#2c3036',
  suit: '#23262e', hat: '#15161a', band: '#33343c', beard: '#5a5550', tzitzis: '#ffffff', crystal: '#7fd3ff', crystalDeep: '#3fa9e0', lantern: '#ffd56a'
};

/* ---------- geometry: every builder returns { p:[x,y,z...], c:[r,g,b...] } as flat triangles (non-indexed, flat shaded) ---------- */
let rs = 7; const rnd = () => { rs = (rs * 16807) % 2147483647; return (rs - 1) / 2147483646; };
function G() { return { p: [], c: [], x: [] }; }   /* x: one painted-texture tag per triangle (null = vertex colour only) */
function tri(g, a, b, c, colr) { g.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) g.c.push(...colr); g.x.push(null); }
function quad(g, a, b, c, d, colr) { tri(g, a, b, c, colr); tri(g, a, c, d, colr); }
const tags = g => g.x && g.x.length === g.p.length / 9 ? g.x : new Array(g.p.length / 9).fill(null);
function merge(...gs) { const g = G(); for (const x of gs) { g.p.push(...x.p); g.c.push(...x.c); g.x.push(...tags(x)); } return g; }
function xf(g, f) { const o = G(); for (let i = 0; i < g.p.length; i += 3) o.p.push(...f([g.p[i], g.p[i + 1], g.p[i + 2]])); o.c = g.c.slice(); o.x = tags(g).slice(); return o; }
const move = (g, x, y, z) => xf(g, v => [v[0] + x, v[1] + y, v[2] + z]);
const scale = (g, x, y, z) => xf(g, v => [v[0] * x, v[1] * (y == null ? x : y), v[2] * (z == null ? x : z)]);
const rotY = (g, a) => xf(g, v => [v[0] * Math.cos(a) + v[2] * Math.sin(a), v[1], -v[0] * Math.sin(a) + v[2] * Math.cos(a)]);
const rotX = (g, a) => xf(g, v => [v[0], v[1] * Math.cos(a) - v[2] * Math.sin(a), v[1] * Math.sin(a) + v[2] * Math.cos(a)]);
const rotZ = (g, a) => xf(g, v => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), v[2]]);
const shade = (c, k) => c.map(v => Math.min(1, v * k));
/* a box from (x0,y0,z0) to (x1,y1,z1); top a little lighter, sides a little darker (baked light from the upper right) */
function box(x0, y0, z0, x1, y1, z1, h, o) { o = o || {}; const g = G(), c = col(h);
  const top = shade(c, o.top || 1.08), side = shade(c, 0.92), front = c, bot = shade(c, 0.7);
  quad(g, [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], top);
  quad(g, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], bot);
  quad(g, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], front);
  quad(g, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], side);
  quad(g, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], shade(c, 1.0));
  quad(g, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], side);
  return g; }
/* a bevelled slab: a box with its top edges cut (a laid stone, a plank) */
function slab(w, h, d, b, hx) { const g = G(), c = col(hx), x = w / 2, z = d / 2, t = shade(c, 1.1), s = shade(c, 0.94), s2 = shade(c, 0.86);
  const T = [[-x + b, h, -z + b], [x - b, h, -z + b], [x - b, h, z - b], [-x + b, h, z - b]], M = [[-x, h - b, -z], [x, h - b, -z], [x, h - b, z], [-x, h - b, z]], B = [[-x, 0, -z], [x, 0, -z], [x, 0, z], [-x, 0, z]];
  quad(g, T[0], T[3], T[2], T[1], t);
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, k = i % 2 ? s : s2; quad(g, M[i], T[i], T[j], M[j], shade(c, 1.02)); quad(g, B[i], M[i], M[j], B[j], k); }
  quad(g, B[0], B[1], B[2], B[3], shade(c, 0.6)); return g; }
/* a cylinder / cone (r0 at bottom, r1 at top), n sides */
function cyl(r0, r1, h, n, hx, o) { o = o || {}; const g = G(), c = col(hx), y0 = o.y0 || 0;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, k = 0.86 + 0.2 * (0.5 + 0.5 * Math.cos(a - 0.8));
    const p0 = [Math.cos(a) * r0, y0, Math.sin(a) * r0], p1 = [Math.cos(b) * r0, y0, Math.sin(b) * r0], q0 = [Math.cos(a) * r1, y0 + h, Math.sin(a) * r1], q1 = [Math.cos(b) * r1, y0 + h, Math.sin(b) * r1];
    if (r1 > 0.0001) quad(g, p0, q0, q1, p1, shade(c, k)); else tri(g, p0, q0, p1, shade(c, k));
    if (!o.open) { tri(g, [0, y0, 0], p0, p1, shade(c, 0.6)); if (r1 > 0.0001) tri(g, [0, y0 + h, 0], q1, q0, shade(c, 1.1)); } }
  return g; }
/* a low-poly sphere (an icosahedron, subdivided), with a little jitter for rocks and clouds */
function ico(r, sub, hx, jit, sq, soft) { const t = (1 + Math.sqrt(5)) / 2; let V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(nrm);
  let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let s = 0; s < (sub || 0); s++) { const NF = [], mid = {}; const m = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; if (mid[k] == null) { mid[k] = V.length; V.push(nrm([(V[a][0] + V[b][0]) / 2, (V[a][1] + V[b][1]) / 2, (V[a][2] + V[b][2]) / 2])); } return mid[k]; };
    for (const [a, b, c] of F) { const ab = m(a, b), bc = m(b, c), ca = m(c, a); NF.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); } F = NF; }
  V = V.map(v => { const k = 1 + (jit || 0) * (rnd() * 2 - 1); return [v[0] * r * k, v[1] * r * k * (sq || 1), v[2] * r * k]; });
  const g = G(), c = col(hx);
  for (const [a, b, d] of F) { const n = nrm(cross(sub3(V[b], V[a]), sub3(V[d], V[a]))), k = soft ? 0.97 + 0.08 * Math.max(0, n[0] * 0.4 + n[1] * 0.5 + n[2] * 0.75) : 0.8 + 0.3 * Math.max(0, n[0] * 0.4 + n[1] * 0.8 + n[2] * 0.45); tri(g, V[a], V[b], V[d], shade(c, k)); }
  return g; }
function nrm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function recolor(g, f) { const o = { p: g.p.slice(), c: g.c.slice(), x: tags(g).slice() }; for (let i = 0; i < o.c.length; i += 9) { const y = (o.p[i + 1] + o.p[i + 4] + o.p[i + 7]) / 3, nc = f(y, [o.c[i], o.c[i + 1], o.c[i + 2]]); if (nc) for (let k = 0; k < 3; k++) o.c.splice(i + k * 3, 3, ...nc); } return o; }
/* PAINTED (Look A, HoS 2026-12-03; docs/games/ART-KIT.md): tex(g, id, tile) wears the library texture art/pics/<id>.webp on every triangle,
   one tile per `tile` metres (box projection, so it never stretches); the vertex colour keeps only the baked light (grey, 0.55-1), so the
   painting shows its own colours. retag(g, f) picks a texture per triangle from its height and normal (snow on a peak's top). */
function tex(g, id, tile, tint) {   /* tint: an sRGB hex the painting is multiplied by (darker pine needles) */ const o = { p: g.p.slice(), c: g.c.slice(), x: new Array(g.p.length / 9).fill({ id, tile: tile || 2 }) };
  let top = 0; for (let i = 0; i < o.c.length; i += 3) top = Math.max(top, o.c[i] + o.c[i + 1] + o.c[i + 2]);
  for (let i = 0; i < o.c.length; i += 3) { const k = Math.max(0.55, Math.min(1, (o.c[i] + o.c[i + 1] + o.c[i + 2]) / (top || 1))); const tn = tint ? col(tint) : [1, 1, 1]; o.c[i] = k * tn[0]; o.c[i + 1] = k * tn[1]; o.c[i + 2] = k * tn[2]; }
  return o; }
function retag(g, f) { const o = { p: g.p.slice(), c: g.c.slice(), x: tags(g).slice() }; for (let t = 0; t < o.x.length; t++) { const i = t * 9, y = (o.p[i + 1] + o.p[i + 4] + o.p[i + 7]) / 3; const n = f(y, o.x[t]); if (n !== undefined) o.x[t] = n; } return o; }

/* ---------- the models: { parts: [{ name, g, t:[x,y,z] (pivot), children? }] } ---------- */
const P = (name, g, t, children) => ({ name, g, t: t || [0, 0, 0], children: children || [] });
const MODELS = {
  /* a bridge stone: 1.2 wide, 0.35 thick, 1.0 deep; the top is at y = 0.35 */
  'game-stone': () => ({ parts: [P('stone', slab(1.2, 0.35, 1.0, 0.06, C.stone))] }),
  /* a glowing gold stone (a right answer just laid it; the game can fade it to game-stone) */
  'game-stone-gold': () => ({ parts: [P('stone', slab(1.2, 0.35, 1.0, 0.06, C.gold))] }),
  /* a wooden plank with two cross boards (a rope bridge piece) */
  'game-plank': () => ({ parts: [P('plank', merge(slab(1.3, 0.12, 0.34, 0.025, C.wood), move(box(-0.6, -0.08, -0.17, -0.5, 0, 0.17, C.woodDark), 0, 0, 0), move(box(0.5, -0.08, -0.17, 0.6, 0, 0.17, C.woodDark), 0, 0, 0)))] }),
  /* a pine: a trunk and three tiers */
  'game-pine': () => ({ parts: [P('pine', merge(cyl(0.12, 0.09, 0.6, 6, C.trunk), cyl(0.85, 0, 1.3, 7, C.pine, { y0: 0.45 }), cyl(0.68, 0, 1.1, 7, C.pineLight, { y0: 1.05 }), cyl(0.48, 0, 0.9, 7, C.pine, { y0: 1.6 })))] }),
  /* a rock, 1 m across */
  'game-rock': () => { rs = 19; return { parts: [P('rock', move(ico(0.55, 1, C.rock, 0.18, 0.7), 0, 0.3, 0))] }; },
  /* a cloud: puffs */
  'game-cloud': () => { rs = 29; return { parts: [P('cloud', merge(move(ico(0.9, 1, C.cloud, 0.06), 0, 0.8, 0), move(ico(0.7, 1, C.cloud, 0.06), 0.95, 0.6, 0.1), move(ico(0.65, 1, C.cloudShade, 0.06), -0.95, 0.55, -0.05), move(ico(0.55, 1, C.cloud, 0.06), 0.4, 1.3, -0.1)))] }; },
  /* a mountain peak with snow (8 m wide, 7 m high) */
  'game-peak': () => { rs = 41; const m = xf(ico(4, 1, C.rock, 0.12, 1), v => [v[0], Math.max(0, v[1] * 1.6 + 1.2), v[2]]);
    return { parts: [P('peak', recolor(m, (y, c) => y > 5.0 ? col(C.snow) : y < 1.4 ? shade(col(C.meadow), 0.9 + rnd() * 0.15) : null))] }; },
  /* a floating island (meadow on top, rock below): a place on the trail */
  'game-island': () => { rs = 53; const top = xf(cyl(2.4, 2.4, 0.4, 9, C.meadow), v => [v[0] * (1 + 0.06 * rnd()), v[1], v[2]]);
    const under = xf(cyl(2.3, 0.2, 2.2, 9, C.stoneDark), v => [v[0], -v[1], v[2]]); return { parts: [P('island', merge(move(under, 0, 0.0, 0), top))] }; },
  /* the eagle: body, head, tail and two wings that pivot at the shoulders (wingL, wingR) */
  'game-eagle': () => { const body = merge(scale(ico(0.28, 1, C.eagle, 0), 0.8, 0.7, 1.4), move(ico(0.16, 1, C.eagleHead, 0), 0, 0.12, 0.42), move(rotX(cyl(0.06, 0, 0.16, 5, C.beak), Math.PI / 2), 0, 0.1, 0.55),
      move(xf(slab(0.5, 0.04, 0.4, 0.01, C.eagleHead), v => [v[0] * (0.6 + 0.8 * (v[2] + 0.2)), v[1], v[2]]), 0, 0, -0.55));
    const wing = side => { const g = G(), c = col(C.eagle), tip = shade(c, 0.75), s = side;
      quad(g, [0, 0, 0.18], [s * 0.7, 0.05, 0.22], [s * 0.7, 0.05, -0.18], [0, 0, -0.2], shade(c, 1.05)); quad(g, [0, -0.01, -0.2], [s * 0.7, 0.04, -0.18], [s * 0.7, 0.04, 0.22], [0, -0.01, 0.18], shade(c, 0.8));
      quad(g, [s * 0.7, 0.05, 0.22], [s * 1.35, 0.12, 0.08], [s * 1.35, 0.12, -0.2], [s * 0.7, 0.05, -0.18], tip); quad(g, [s * 0.7, 0.04, -0.18], [s * 1.35, 0.11, -0.2], [s * 1.35, 0.11, 0.08], [s * 0.7, 0.04, 0.22], shade(tip, 0.8));
      return g; };
    return { parts: [P('eagle', body, [0, 0, 0], [P('wingL', wing(1), [0.12, 0.05, 0]), P('wingR', wing(-1), [-0.12, 0.05, 0])])] }; },
  /* a stone gateway: a thick wall with a square doorway, a gold band on the lintel (no overhang, no arch, no cross bars: never a shrine gate) */
  'game-gate': () => ({ parts: [P('gate', merge(box(-2.2, 0, -0.5, -0.9, 3.4, 0.5, C.stone), box(0.9, 0, -0.5, 2.2, 3.4, 0.5, C.stone), box(-0.9, 2.6, -0.45, 0.9, 3.4, 0.45, C.stoneLight),
      box(-2.3, -0.01, -0.6, 2.3, 0.3, 0.6, C.stoneDark), box(-2.25, 3.4, -0.55, 2.25, 3.62, 0.55, C.stoneDark), box(-0.9, 2.95, 0.451, 0.9, 3.1, 0.47, C.gold), box(-0.9, 2.95, -0.47, 0.9, 3.1, -0.451, C.gold)))] }),
  /* a lantern on a post: four corner posts, a glowing core, a roof and a ring handle (lit at the end of a bridge) */
  'game-lantern': () => ({ parts: [P('lantern', merge(cyl(0.06, 0.05, 1.6, 6, C.woodDark), box(-0.17, 1.6, -0.17, 0.17, 1.64, 0.17, C.goldDeep),
      box(-0.17, 1.64, -0.17, -0.13, 1.98, -0.13, C.goldDeep), box(0.13, 1.64, -0.17, 0.17, 1.98, -0.13, C.goldDeep), box(-0.17, 1.64, 0.13, -0.13, 1.98, 0.17, C.goldDeep), box(0.13, 1.64, 0.13, 0.17, 1.98, 0.17, C.goldDeep),
      move(ico(0.11, 1, C.lantern, 0, 1.3, true), 0, 1.81, 0), cyl(0.24, 0, 0.16, 4, C.goldDeep, { y0: 1.98 }), box(-0.015, 2.14, -0.015, 0.015, 2.2, 0.015, C.goldDeep),
      move(rotX(cyl(0.05, 0.05, 0.015, 8, C.goldDeep, { open: true }), Math.PI / 2), 0, 2.25, 0)))] }),
  /* a crystal (a found piece, a key) */
  'game-crystal': () => ({ parts: [P('crystal', merge(cyl(0.18, 0.26, 0.35, 6, C.crystalDeep), cyl(0.26, 0, 0.6, 6, C.crystal, { y0: 0.35 })))] }),
  /* ---- PAINTED versions (Look A, HoS 2026-12-03): the same shapes wearing the GAME-TEX-1 paintings (art/pics/game-tex-*.webp, loaded
     by the model itself: three.js GLTFLoader fetches ../pics/<id>.webp next to /models/). New ids; the flat-coloured files above never change. ---- */
  'game-stone-2': () => ({ parts: [P('stone', tex(slab(1.2, 0.35, 1.0, 0.06, C.stone), 'game-tex-goldstone', 3))] }),
  'game-plank-2': () => ({ parts: [P('plank', tex(merge(slab(1.3, 0.12, 0.34, 0.025, C.wood), box(-0.6, -0.08, -0.17, -0.5, 0, 0.17, C.woodDark), box(0.5, -0.08, -0.17, 0.6, 0, 0.17, C.woodDark)), 'game-tex-planks', 1.4))] }),
  'game-pine-2': () => ({ parts: [P('pine', merge(tex(cyl(0.12, 0.09, 0.6, 6, C.trunk), 'game-tex-bark', 0.8), tex(merge(cyl(0.85, 0, 1.3, 7, C.pine, { y0: 0.45 }), cyl(0.68, 0, 1.1, 7, C.pineLight, { y0: 1.05 }), cyl(0.48, 0, 0.9, 7, C.pine, { y0: 1.6 })), 'game-tex-meadow', 1.2, '#7fae86')))] }),
  'game-rock-2': () => { rs = 19; return { parts: [P('rock', tex(move(ico(0.55, 1, C.rock, 0.18, 0.7), 0, 0.3, 0), 'game-tex-granite', 1.5))] }; },
  'game-peak-2': () => { rs = 41; const m = tex(xf(ico(4, 1, C.rock, 0.12, 1), v => [v[0], Math.max(0, v[1] * 1.6 + 1.2), v[2]]), 'game-tex-granite', 4);
    return { parts: [P('peak', retag(m, y => y > 5.0 ? { id: 'game-tex-snow', tile: 4 } : y < 1.4 ? { id: 'game-tex-meadow', tile: 4 } : undefined))] }; },
  'game-island-2': () => { rs = 53; const top = xf(cyl(2.4, 2.4, 0.4, 9, C.meadow), v => [v[0] * (1 + 0.06 * rnd()), v[1], v[2]]);
    const under = xf(cyl(2.3, 0.2, 2.2, 9, C.stoneDark), v => [v[0], -v[1], v[2]]);
    return { parts: [P('island', merge(tex(under, 'game-tex-canyon', 3), retag(tex(top, 'game-tex-trail', 3), (y) => y > 0.39 ? { id: 'game-tex-meadow', tile: 4 } : undefined)))] }; },
  'game-gate-2': () => ({ parts: [P('gate', merge(tex(merge(box(-2.2, 0, -0.5, -0.9, 3.4, 0.5, C.stone), box(0.9, 0, -0.5, 2.2, 3.4, 0.5, C.stone), box(-0.9, 2.6, -0.45, 0.9, 3.4, 0.45, C.stoneLight),
      box(-2.3, -0.01, -0.6, 2.3, 0.3, 0.6, C.stoneDark), box(-2.25, 3.4, -0.55, 2.25, 3.62, 0.55, C.stoneDark)), 'game-tex-goldstone', 2.2), tex(merge(box(-0.9, 2.95, 0.451, 0.9, 3.1, 0.47, C.gold), box(-0.9, 2.95, -0.47, 0.9, 3.1, -0.451, C.gold)), 'game-tex-brass', 1)))] }),
  'game-lantern-2': () => ({ parts: [P('lantern', merge(tex(cyl(0.06, 0.05, 1.6, 6, C.woodDark), 'game-tex-planks', 0.8), tex(merge(box(-0.17, 1.6, -0.17, 0.17, 1.64, 0.17, C.goldDeep),
      box(-0.17, 1.64, -0.17, -0.13, 1.98, -0.13, C.goldDeep), box(0.13, 1.64, -0.17, 0.17, 1.98, -0.13, C.goldDeep), box(-0.17, 1.64, 0.13, -0.13, 1.98, 0.17, C.goldDeep), box(0.13, 1.64, 0.13, 0.17, 1.98, 0.17, C.goldDeep),
      cyl(0.24, 0, 0.16, 4, C.goldDeep, { y0: 1.98 }), box(-0.015, 2.14, -0.015, 0.015, 2.2, 0.015, C.goldDeep), move(rotX(cyl(0.05, 0.05, 0.015, 8, C.goldDeep, { open: true }), Math.PI / 2), 0, 2.25, 0)), 'game-tex-brass', 0.5),
      move(ico(0.11, 1, C.lantern, 0, 1.3, true), 0, 1.81, 0)))] }),
  /* winter (Snowline, the peaks): a pine with snow on each tier, and a peak mostly under snow */
  'game-pine-snow-2': () => { const T = [[0.85, 1.3, 0.45], [0.68, 1.1, 1.05], [0.48, 0.9, 1.6]];
    const needles = tex(merge(...T.map(([r, h, y0]) => cyl(r, 0, h, 7, C.pine, { y0 }))), 'game-tex-meadow', 1.2, '#7fae86');
    const R = ([r, h, y0], y) => r * (1 - (y - y0) / h) * 1.03;   /* the tier's radius at height y, a hair outside so the snow sits on it */
    const caps = tex(merge(...T.map((t, i) => { const top = i < 2 ? T[i + 1][2] + 0.04 : t[2] + t[1], a = t[2] + (top - t[2]) * (i < 2 ? 0.35 : 0.55);
      return cyl(R(t, a), i < 2 ? R(t, top) : 0, top - a, 7, C.snow, { y0: a, open: true }); })), 'game-tex-snow', 1.2);   /* snow on the part of each tier he sees */
    return { parts: [P('pine', merge(tex(cyl(0.12, 0.09, 0.6, 6, C.trunk), 'game-tex-bark', 0.8), needles, caps))] }; },
  'game-peak-snow-2': () => { rs = 41; const m = tex(xf(ico(4, 1, C.rock, 0.12, 1), v => [v[0], Math.max(0, v[1] * 1.6 + 1.2), v[2]]), 'game-tex-granite', 4);
    return { parts: [P('peak', retag(m, y => y > 2.6 ? { id: 'game-tex-snow', tile: 2 } : undefined))] }; },
  /* the harbour town (The Harbour Pilot, G-E1X): painted like Look A. A town house, the shul (a plain hall: no dome, no spire), a canal boat, one lock-gate leaf, a mooring bollard */
  'game-house-2': () => { const w = 4, d = 4, h = 3.2, rh = 1.5, e = 0.3;
    const walls = tex(merge(box(-w / 2, 0, -d / 2, w / 2, h, d / 2, C.plaster), gableEnds(w, d, h, rh, C.plaster)), 'game-tex-plaster', 2);
    const roof = tex(gableRoof(w + 2 * e, d + 2 * e, h - 0.05, rh + 0.1, C.roof), 'game-tex-rooftile', 1.6);
    const chim = tex(box(0.8, h + 0.6, -0.5, 1.3, h + 2.1, 0, C.brick), 'game-tex-brick', 1);
    const wins = merge(win(-0.95, 1.9, d / 2), win(0.95, 1.9, d / 2), win(0.95, 0.75, d / 2), xf(merge(win(-0.8, 1.9, d / 2), win(0.8, 1.9, d / 2)), v => [v[2], v[1], -v[0]]), xf(merge(win(-0.8, 1.9, d / 2), win(0.8, 1.9, d / 2)), v => [-v[2], v[1], v[0]]));
    const door = merge(tex(box(-1.35, 0, d / 2, -0.55, 1.9, d / 2 + 0.06, C.woodDark), 'game-tex-planks', 0.8), box(-1.45, 1.9, d / 2, -0.45, 2.0, d / 2 + 0.1, C.stoneLight), box(-0.7, 0.95, d / 2 + 0.06, -0.64, 1.01, d / 2 + 0.1, C.gold));
    const base = tex(box(-w / 2 - 0.06, 0, -d / 2 - 0.06, w / 2 + 0.06, 0.35, d / 2 + 0.06, C.stoneDark), 'game-tex-granite', 1.5);
    return { parts: [P('house', merge(walls, roof, chim, wins, door, base))] }; },
  'game-shul-2': () => { const w = 8, d = 6, h = 4.6, rh = 1.3, e = 0.35;
    const walls = tex(merge(box(-w / 2, 0, -d / 2, w / 2, h, d / 2, C.stone), gableEnds(w, d, h, rh, C.stone)), 'game-tex-sandstone', 2.5);
    const cornice = tex(box(-w / 2 - 0.12, h - 0.25, -d / 2 - 0.12, w / 2 + 0.12, h, d / 2 + 0.12, C.stoneLight), 'game-tex-goldstone', 2);
    const roof = tex(gableRoof(w + 2 * e, d + 2 * e, h - 0.02, rh + 0.1, C.slate), 'game-tex-slate', 2);
    const wins = merge(...[-2.7, 2.7].map(x => arch(x, 1.2, d / 2, 0.9, 2.4)), ...[-2, 0, 2].map(z => xf(arch(z, 1.2, w / 2, 0.8, 2.2), v => [v[2], v[1], -v[0]])), ...[-2, 0, 2].map(z => xf(arch(z, 1.2, w / 2, 0.8, 2.2), v => [-v[2], v[1], v[0]])));
    const door = merge(arch(0, 0.55, d / 2, 1.5, 2.6, C.woodDark, 'game-tex-planks'), box(-0.03, 0.55, d / 2 + 0.07, 0.03, 3.1, d / 2 + 0.1, C.woodDark), box(-0.3, 1.7, d / 2 + 0.08, -0.2, 1.8, d / 2 + 0.12, C.gold), box(0.2, 1.7, d / 2 + 0.08, 0.3, 1.8, d / 2 + 0.12, C.gold));
    const stair = tex(merge(box(-1.6, 0, d / 2, 1.6, 0.18, d / 2 + 1.1, C.stoneDark), box(-1.4, 0.18, d / 2, 1.4, 0.36, d / 2 + 0.75, C.stoneDark), box(-1.2, 0.36, d / 2, 1.2, 0.55, d / 2 + 0.4, C.stoneDark)), 'game-tex-granite', 1.5);
    const base = tex(box(-w / 2 - 0.08, 0, -d / 2 - 0.08, w / 2 + 0.08, 0.45, d / 2 + 0.08, C.stoneDark), 'game-tex-granite', 2);
    return { parts: [P('shul', merge(walls, cornice, roof, wins, door, stair, base))] }; },
  'game-boat-2': () => { const L = 6, W = 2.0, H = 0.75;   /* bow at +z */
    const half = [[W / 2, -L / 2], [W / 2, L / 2 - 1.6], [W * 0.3, L / 2 - 0.5], [0, L / 2]], ring = half.concat(half.slice(0, -1).reverse().map(([x, z]) => [-x, z]));   /* stern right, round the bow, back to stern left */
    const at = (k, y, f) => [ring[k][0] * f, y, ring[k][1] * (f < 1 ? 0.96 : 1)];
    const band = (y0, y1, f0, f1, hx, k0) => { const g = G(), c = col(hx); for (let i = 0; i < ring.length; i++) { const j = (i + 1) % ring.length, a = at(i, y0, f0), b = at(j, y0, f0), cc = at(j, y1, f1), d = at(i, y1, f1), k = k0 * (0.82 + 0.18 * (i % 2));
      quad(g, a, d, cc, b, shade(c, k)); quad(g, a, b, cc, d, shade(c, k)); } return g; };   /* both windings: whichever way the ring runs, the outside shows */
    const hull = merge(band(0, H - 0.24, 0.72, 0.985, C.wood, 1), band(H - 0.12, H, 0.995, 1, C.wood, 1));
    const stripe = band(H - 0.24, H - 0.12, 0.985, 0.995, C.red, 1);
    const deck = G(), dc = shade(col(C.wood), 1.12); for (let i = 1; i < ring.length - 1; i++) { const A = [ring[0][0], H, ring[0][1]], B = [ring[i][0], H, ring[i][1]], Cc = [ring[i + 1][0], H, ring[i + 1][1]]; tri(deck, A, B, Cc, dc); tri(deck, A, Cc, B, dc); }
    const keel = G(); for (let i = 1; i < ring.length - 1; i++) { const A = [ring[0][0] * 0.72, 0, ring[0][1] * 0.96], B = [ring[i][0] * 0.72, 0, ring[i][1] * 0.96], Cc = [ring[i + 1][0] * 0.72, 0, ring[i + 1][1] * 0.96]; tri(keel, A, B, Cc, shade(col(C.woodDark), 0.7)); tri(keel, A, Cc, B, shade(col(C.woodDark), 0.7)); }
    const cabin = merge(tex(box(-0.7, H, -2.2, 0.7, H + 1.1, -0.6, C.plaster), 'game-tex-plaster', 1), tex(move(gableRoof(1.8, 1.9, H + 1.08, 0.45, C.roof, true), 0, 0, -1.4), 'game-tex-rooftile', 1),
      ...[1.85, 0.95].map(z => xf(win(z, H + 0.45, 0.7, 0.42, 0.45), v => [v[2], v[1], -v[0]])), ...[-1.85, -0.95].map(z => xf(win(z, H + 0.45, 0.7, 0.42, 0.45), v => [-v[2], v[1], v[0]])), win(0, H + 0.45, -0.6, 0.7, 0.45));
    const funnel = merge(tex(cyl(0.18, 0.16, 0.9, 10, C.funnel, { y0: H + 1.1 }), 'game-tex-slate', 0.6), move(cyl(0.19, 0.19, 0.1, 10, C.gold, { open: true }), 0, H + 1.75, 0));
    const fz = -1.3, funnelAt = move(funnel, 0, 0, fz);
    const rails = tex(merge(...[-1, 1].map(sd => merge(box(sd * 0.82 - 0.025, H + 0.42, -L / 2 + 0.2, sd * 0.82 + 0.025, H + 0.47, L / 2 - 1.7, C.gold), ...[-2.6, -0.2, 1.1].map(z => box(sd * 0.82 - 0.025, H, z, sd * 0.82 + 0.025, H + 0.45, z + 0.05, C.gold)))), box(-0.82, H + 0.42, -L / 2 + 0.17, 0.82, H + 0.47, -L / 2 + 0.22, C.gold)), 'game-tex-brass', 1);
    const crates = tex(merge(box(-0.5, H, 0.2, 0.1, H + 0.6, 0.8, C.wood), box(0.15, H, 0.25, 0.7, H + 0.55, 0.8, C.wood), box(-0.25, H + 0.6, 0.3, 0.3, H + 1.1, 0.75, C.wood)), 'game-tex-planks', 0.6);
    return { parts: [P('boat', merge(tex(hull, 'game-tex-planks', 1.2), tex(deck, 'game-tex-planks', 1.5), keel, stripe, cabin, funnelAt, rails, crates))] }; },
  'game-boat-3': () => {   /* game-boat-2 with a proper wheelhouse: planked walls, wide windows, a flat slate roof with an overhang (review: the tile roof read as a cottage) */
    const L = 6, W = 2.0, H = 0.75;   /* bow at +z */
    const half = [[W / 2, -L / 2], [W / 2, L / 2 - 1.6], [W * 0.3, L / 2 - 0.5], [0, L / 2]], ring = half.concat(half.slice(0, -1).reverse().map(([x, z]) => [-x, z]));   /* stern right, round the bow, back to stern left */
    const at = (k, y, f) => [ring[k][0] * f, y, ring[k][1] * (f < 1 ? 0.96 : 1)];
    const band = (y0, y1, f0, f1, hx, k0) => { const g = G(), c = col(hx); for (let i = 0; i < ring.length; i++) { const j = (i + 1) % ring.length, a = at(i, y0, f0), b = at(j, y0, f0), cc = at(j, y1, f1), d = at(i, y1, f1), k = k0 * (0.82 + 0.18 * (i % 2));
      quad(g, a, d, cc, b, shade(c, k)); quad(g, a, b, cc, d, shade(c, k)); } return g; };   /* both windings: whichever way the ring runs, the outside shows */
    const hull = merge(band(0, H - 0.24, 0.72, 0.985, C.wood, 1), band(H - 0.12, H, 0.995, 1, C.wood, 1));
    const stripe = band(H - 0.24, H - 0.12, 0.985, 0.995, C.red, 1);
    const deck = G(), dc = shade(col(C.wood), 1.12); for (let i = 1; i < ring.length - 1; i++) { const A = [ring[0][0], H, ring[0][1]], B = [ring[i][0], H, ring[i][1]], Cc = [ring[i + 1][0], H, ring[i + 1][1]]; tri(deck, A, B, Cc, dc); tri(deck, A, Cc, B, dc); }
    const keel = G(); for (let i = 1; i < ring.length - 1; i++) { const A = [ring[0][0] * 0.72, 0, ring[0][1] * 0.96], B = [ring[i][0] * 0.72, 0, ring[i][1] * 0.96], Cc = [ring[i + 1][0] * 0.72, 0, ring[i + 1][1] * 0.96]; tri(keel, A, B, Cc, shade(col(C.woodDark), 0.7)); tri(keel, A, Cc, B, shade(col(C.woodDark), 0.7)); }
    const cabin = merge(tex(box(-0.72, H, -2.2, 0.72, H + 1.15, -0.6, C.woodDark), 'game-tex-planks', 0.7), tex(box(-0.85, H + 1.15, -2.35, 0.85, H + 1.27, -0.45, C.slate), 'game-tex-slate', 0.8),
      box(-0.85, H + 1.11, -2.35, 0.85, H + 1.15, -0.45, C.shirt), ...[1.85, 1.1].map(z => xf(win(z, H + 0.5, 0.72, 0.5, 0.42), v => [v[2], v[1], -v[0]])), ...[-1.85, -1.1].map(z => xf(win(z, H + 0.5, 0.72, 0.5, 0.42), v => [-v[2], v[1], v[0]])), win(-0.3, H + 0.5, -0.6, 0.45, 0.45), win(0.3, H + 0.5, -0.6, 0.45, 0.45),
      tex(merge(box(-0.6, H, -2.25, 0.6, H + 0.1, -2.2, C.gold)), 'game-tex-brass', 0.5));
    const funnel = merge(tex(cyl(0.18, 0.16, 0.9, 10, C.funnel, { y0: H + 1.1 }), 'game-tex-slate', 0.6), move(cyl(0.19, 0.19, 0.1, 10, C.gold, { open: true }), 0, H + 1.75, 0));
    const fz = -1.3, funnelAt = move(funnel, 0, 0, fz);
    const rails = tex(merge(...[-1, 1].map(sd => merge(box(sd * 0.82 - 0.025, H + 0.42, -L / 2 + 0.2, sd * 0.82 + 0.025, H + 0.47, L / 2 - 1.7, C.gold), ...[-2.6, -0.2, 1.1].map(z => box(sd * 0.82 - 0.025, H, z, sd * 0.82 + 0.025, H + 0.45, z + 0.05, C.gold)))), box(-0.82, H + 0.42, -L / 2 + 0.17, 0.82, H + 0.47, -L / 2 + 0.22, C.gold)), 'game-tex-brass', 1);
    const crates = tex(merge(box(-0.5, H, 0.2, 0.1, H + 0.6, 0.8, C.wood), box(0.15, H, 0.25, 0.7, H + 0.55, 0.8, C.wood), box(-0.25, H + 0.6, 0.3, 0.3, H + 1.1, 0.75, C.wood)), 'game-tex-planks', 0.6);
    return { parts: [P('boat', merge(tex(hull, 'game-tex-planks', 1.2), tex(deck, 'game-tex-planks', 1.5), keel, stripe, cabin, funnelAt, rails, crates))] }; },
  'game-lockgate-2': () => { const w = 2.3, h = 3.2, t = 0.28;   /* one leaf, hinged at x = 0, reaching to +x; the other side is the same leaf turned */
    const leaf = tex(merge(box(0, 0, -t / 2, w, h, t / 2, C.wood), ...[0.5, 1.4, 2.3].map(y => box(0, y, t / 2, w, y + 0.2, t / 2 + 0.06, C.woodDark)), box(0, 0, t / 2, 0.2, h, t / 2 + 0.07, C.woodDark), box(w - 0.2, 0, t / 2, w, h, t / 2 + 0.07, C.woodDark)), 'game-tex-planks', 1.2);
    const brace = tex(xf(box(-0.07, 0, -0.04, 0.07, 2.6, 0.04, C.woodDark), v => { const a = Math.atan2(w - 0.4, 2.6); return [0.2 + v[0] * Math.cos(a) + v[1] * Math.sin(a), 0.4 + v[1] * Math.cos(a) - v[0] * Math.sin(a), v[2] + t / 2 + 0.1]; }), 'game-tex-planks', 0.6);
    const beam = tex(box(-2.6, h, -0.14, w - 0.1, h + 0.26, 0.14, C.woodDark), 'game-tex-planks', 1);
    const walk = merge(tex(box(0, h + 0.26, -0.45, w, h + 0.32, 0.45, C.wood), 'game-tex-planks', 1), tex(merge(box(0, h + 0.32, -0.47, 0.04, h + 1.1, -0.43, C.gold), box(w - 0.04, h + 0.32, -0.47, w, h + 1.1, -0.43, C.gold), box(0, h + 1.06, -0.47, w, h + 1.1, -0.43, C.gold), box(0, h + 0.7, -0.47, w, h + 0.73, -0.43, C.gold)), 'game-tex-brass', 1));
    const hinge = tex(merge(box(-0.06, 0.3, -0.18, 0.06, 0.55, 0.18, C.funnel), box(-0.06, h - 0.55, -0.18, 0.06, h - 0.3, 0.18, C.funnel)), 'game-tex-slate', 0.4);
    return { parts: [P('leaf', merge(leaf, brace, beam, walk, hinge))] }; },
  'game-bollard-2': () => ({ parts: [P('bollard', merge(cyl(0.26, 0.26, 0.06, 14, C.funnel), cyl(0.2, 0.14, 0.24, 14, C.funnel, { y0: 0.06, open: true }), cyl(0.14, 0.16, 0.12, 14, C.funnel, { y0: 0.3, open: true }), cyl(0.16, 0.26, 0.07, 14, C.funnel, { y0: 0.42, open: true }), cyl(0.26, 0.2, 0.1, 14, C.funnel, { y0: 0.49 })))] }),
  /* The Valley Flight (C-GEO): Zeidy's small red mail plane, a high-wing bush plane; nose toward +z; one metre a unit.
     Parts: plane (body, wings, tail, wheels) and prop (the propeller, centred on its hub, so a game spins it about z). */
  /* Canyon Wings (ADV-CANYON): a natural red-rock arch to fly under (span 14 m wide, 12 m clear under it, 4 m deep) and a hoodoo pillar */
  'game-canyon-arch-2': () => { rs = 83; const leg = (x) => xf(cyl(2.6, 2.0, 13, 7, '#b5552f'), v => [v[0] * (1 + 0.12 * rnd()) + x, v[1], v[2] * 1.15]);
    const span = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8, x = -9 * Math.cos(a), y = 12 + 5.5 * Math.sin(a);
      span.push(move(scale(ico(2.4, 0, '#c4643a', 0.18), 1.3, 0.85 + 0.25 * Math.sin(a), 1.1), x, y, 0)); }
    return { parts: [P('arch', tex(merge(leg(-9), leg(9), ...span, move(scale(ico(3, 0, '#9e4a2a', 0.2), 1.4, 0.5, 1.3), -9, 0, 0), move(scale(ico(3, 0, '#9e4a2a', 0.2), 1.4, 0.5, 1.3), 9, 0, 0)), 'game-tex-canyon', 6))] }; },
  'game-canyon-pillar-2': () => { rs = 89; const parts = [cyl(3.2, 2.4, 6, 7, '#a8502d'), move(cyl(2.4, 1.8, 7, 7, '#c4643a'), 0, 6, 0), move(cyl(1.9, 1.5, 6, 6, '#b5552f'), 0, 13, 0),
      move(scale(ico(2.2, 0, '#d98a52', 0.15), 1.25, 0.55, 1.25), 0, 19.4, 0)];
    return { parts: [P('pillar', tex(xf(merge(...parts), v => [v[0] * (1 + 0.08 * rnd()), v[1], v[2] * (1 + 0.08 * rnd())]), 'game-tex-canyon', 6))] }; },
  'game-plane-2': () => {
    const L = 5.2, z0 = -L / 2;
    const along = g => rotX(g, Math.PI / 2);   /* a cylinder made along y, laid along +z */
    const body = (merge(move(along(cyl(0.16, 0.52, 3.4, 10, C.red)), 0, 0.95, z0), move(along(cyl(0.52, 0.5, 1.3, 10, C.red)), 0, 0.95, z0 + 3.4)));
    const cowl = tex(move(along(cyl(0.5, 0.38, 0.5, 10, C.slate)), 0, 0.95, z0 + 4.7), 'game-tex-slate', 0.6);
    const stripe = move(along(cyl(0.535, 0.535, 0.16, 10, C.plaster, { open: true })), 0, 0.95, z0 + 3.2);
    const glass = col(C.crystal), cab = G();
    [-1, 1].forEach(sd => { const x = sd * 0.5; quad(cab, [x, 1.05, z0 + 3.6], [x, 1.05, z0 + 4.4], [x, 1.38, z0 + 4.35], [x, 1.38, z0 + 3.65], shade(glass, 1)); quad(cab, [x, 1.05, z0 + 3.6], [x, 1.38, z0 + 3.65], [x, 1.38, z0 + 4.35], [x, 1.05, z0 + 4.4], shade(glass, 1)); });
    quad(cab, [-0.42, 1.2, z0 + 4.62], [0.42, 1.2, z0 + 4.62], [0.34, 1.45, z0 + 4.4], [-0.34, 1.45, z0 + 4.4], shade(glass, 1.1)); quad(cab, [-0.42, 1.2, z0 + 4.62], [-0.34, 1.45, z0 + 4.4], [0.34, 1.45, z0 + 4.4], [0.42, 1.2, z0 + 4.62], shade(glass, 1.1));
    const wing = (merge(box(-4.6, 1.48, z0 + 3.45, 4.6, 1.6, z0 + 4.55, C.red, { top: 1.12 }), box(-0.9, 1.6, z0 + 3.45, 0.9, 1.62, z0 + 4.55, C.plaster)));
    const tips = (merge(box(-4.9, 1.48, z0 + 3.45, -4.6, 1.6, z0 + 4.55, C.plaster), box(4.6, 1.48, z0 + 3.45, 4.9, 1.6, z0 + 4.55, C.plaster)));
    const strut = sd => tex(xf(box(-0.04, 0, -0.04, 0.04, 1.9, 0.04, C.slate), v => { const a = Math.atan2(2.2, 1.0); return [sd * (0.45 + v[1] * Math.sin(a)) + v[0], 0.62 + v[1] * Math.cos(a) * 0.47, v[2] + z0 + 3.95]; }), 'game-tex-slate', 0.4);
    const tailH = box(-1.5, 1.0, z0 - 0.1, 1.5, 1.08, z0 + 0.7, C.red);
    const fin = G(), fc = col(C.red); [[0.04], [-0.04]].forEach(([x]) => { quad(fin, [x, 1.05, z0 - 0.05], [x, 1.05, z0 + 0.9], [x, 1.35, z0 + 0.9], [x, 2.0, z0 + 0.15], fc); quad(fin, [x, 1.05, z0 - 0.05], [x, 2.0, z0 + 0.15], [x, 1.35, z0 + 0.9], [x, 1.05, z0 + 0.9], fc); });
    const wheel = x => move(rotZ(cyl(0.26, 0.26, 0.16, 12, C.funnel), Math.PI / 2), x + 0.08, 0.26, z0 + 4.0);
    const legs = tex(merge(...[-1, 1].map(sd => xf(box(-0.04, 0, -0.04, 0.04, 0.72, 0.04, C.slate), v => [sd * (0.32 + v[1] * 0.6) + v[0], 0.26 + v[1] * 0.75, v[2] + z0 + 4.0]))), 'game-tex-slate', 0.4);
    const tailWheel = move(rotZ(cyl(0.1, 0.1, 0.08, 8, C.funnel), Math.PI / 2), 0.04, 0.55, z0 + 0.2);
    const blades = merge(box(-0.07, -1.05, -0.03, 0.07, 1.05, 0.03, C.woodDark), move(along(cyl(0.14, 0.02, 0.3, 8, C.gold)), 0, 0, 0));
    return { parts: [P('plane', merge(body, cowl, stripe, cab, wing, tips, strut(-1), strut(1), tailH, fin, wheel(-0.9), wheel(0.9), legs, tailWheel)), P('prop', tex(blades, 'game-tex-planks', 0.5), [0, 0.95, z0 + 5.25])] };
  },
  /* The Valley Flight: a supply crate on a parachute. Parts: crate (stands on y = 0) and chute (the canopy and its cords, so a game
     can fold it away when the crate lands). */
  'game-crate-chute-2': () => {
    const crate = tex(merge(box(-0.9, 0, -0.9, 0.9, 1.4, 0.9, C.wood), ...[0.15, 1.15].map(y => box(-0.93, y, -0.93, 0.93, y + 0.12, 0.93, C.woodDark)), box(-0.93, 0, -0.93, -0.8, 1.4, -0.8, C.woodDark), box(0.8, 0, -0.93, 0.93, 1.4, -0.8, C.woodDark), box(-0.93, 0, 0.8, -0.8, 1.4, 0.93, C.woodDark), box(0.8, 0, 0.8, 0.93, 1.4, 0.93, C.woodDark)), 'game-tex-planks', 0.8);
    const dome = G(), n = 12, R = 2.6, H = 1.3, y0 = 5.2, wc = col(C.shirt), rc = col(C.red);
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, cc = i % 2 ? wc : rc;
      const p0 = [Math.cos(a) * R, y0, Math.sin(a) * R], p1 = [Math.cos(b) * R, y0, Math.sin(b) * R], m0 = [Math.cos(a) * R * 0.7, y0 + H * 0.75, Math.sin(a) * R * 0.7], m1 = [Math.cos(b) * R * 0.7, y0 + H * 0.75, Math.sin(b) * R * 0.7], top = [0, y0 + H, 0];
      quad(dome, p0, m0, m1, p1, shade(cc, 0.95)); quad(dome, p0, p1, m1, m0, shade(cc, 0.8)); tri(dome, m0, top, m1, shade(cc, 1.05)); tri(dome, m0, m1, top, shade(cc, 0.85)); }
    const cords = merge(...[0, 1, 2, 3].map(k => { const a = k * Math.PI / 2 + Math.PI / 4, x = Math.cos(a), z = Math.sin(a);
      return xf(box(-0.02, 0, -0.02, 0.02, 1, 0.02, C.slate), v => [x * 0.85 + (x * R * 0.95 - x * 0.85) * v[1] + v[0], 1.4 + (y0 - 1.4) * v[1], z * 0.85 + (z * R * 0.95 - z * 0.85) * v[1] + v[2]]); }));
    return { parts: [P('crate', crate), P('chute', tex(merge(dome), 'game-tex-cloth-white', 1.2), [0, 0, 0], [P('cords', cords)])] };
  },
  /* the boy (him, the player): 1.4 m, a kippah, a white long-sleeved shirt, tzitzis strings, dark trousers. Parts: head, armL, armR, legL, legR */
  /* ADV-JUNGLE (Jungle Rescue, 2026-12-24): the rainforest the rescue helicopter flies over. Painted with library textures (bark, meadow
     leaves tinted rainforest green), like game-pine-2. A tall canopy tree with buttress roots, a palm with drooping fronds, a low fern clump. */
  'game-jungle-tree-2': () => { rs = 71; const trunk = merge(cyl(0.42, 0.24, 6.2, 6, C.trunk, { open: true }), ...[0, 1, 2].map(i => rotY(move(scale(cyl(0.4, 0.02, 1.3, 3, C.trunk, { open: true }), 0.35, 1, 1.5), 0, 0, 0.38), i * 2.09)));
    /* light enough for a Chromebook forest (about 330 triangles): three big leaf masses and three small ones */
    const B = [[0, 6.6, 0, 2.3, 0.6, 1], [1.7, 6.3, 0.5, 1.7, 0.62, 1], [-1.6, 6.4, -0.5, 1.7, 0.6, 1], [0.3, 7.3, -1.2, 1.4, 0.6, 0], [-0.5, 6.0, 1.6, 1.3, 0.6, 0], [1.0, 7.4, 1.0, 1.2, 0.62, 0]];
    const crown = merge(...B.map(([x, y, z, r, sq, sub], i) => move(scale(ico(r, sub, i % 2 ? C.pineLight : C.pine, 0.2), 1.2, sq, 1.15), x, y, z)));
    return { parts: [P('tree', merge(tex(trunk, 'game-tex-bark', 1.4, '#c9a27e'), tex(crown, 'game-tex-meadow', 1.8, '#a9d98a')))] }; },
  'game-palm-2': () => { rs = 83; const segs = []; let x = 0, y = 0;
    for (let i = 0; i < 7; i++) { const nx = x + 0.06 + i * 0.025; segs.push(move(cyl(0.17 - i * 0.012, 0.15 - i * 0.012, 0.62, 6, C.trunk), x, y, 0)); x = nx; y += 0.6; }
    const frond = a => { const g = G(), c = col(C.pineLight); const L = 2.3; for (let k = 0; k < 5; k++) { const t0 = k / 5, t1 = (k + 1) / 5, d0 = -0.9 * t0 * t0, d1 = -0.9 * t1 * t1, w0 = 0.42 * Math.sin(Math.PI * (0.15 + t0 * 0.85)), w1 = 0.42 * Math.sin(Math.PI * (0.15 + t1 * 0.85));
        quad(g, [-w0, d0, t0 * L], [w0, d0, t0 * L], [w1, d1, t1 * L], [-w1, d1, t1 * L], shade(c, 1.0)); quad(g, [-w0, d0, t0 * L], [-w1, d1, t1 * L], [w1, d1, t1 * L], [w0, d0, t0 * L], shade(c, 0.7)); }
      return move(rotY(rotX(g, -0.25), a), x, y, 0); };
    const fr = []; for (let i = 0; i < 8; i++) fr.push(frond(i * 0.785 + 0.2));
    return { parts: [P('palm', merge(tex(merge(...segs), 'game-tex-bark', 0.9), tex(merge(...fr), 'game-tex-meadow', 1.0, '#b8e090')))] }; },
  'game-fern-2': () => { rs = 97; const g = [];
    for (let i = 0; i < 9; i++) { const a = i * 0.698 + rnd() * 0.3, h = 0.5 + rnd() * 0.4; g.push(rotY(move(scale(ico(0.35, 0, C.pine, 0.25), 0.8, 0.45, 1.8), 0, h * 0.5, 0.55), a)); }
    return { parts: [P('fern', tex(merge(move(scale(ico(0.5, 0, C.pineLight, 0.2), 1, 0.7, 1), 0, 0.3, 0), ...g), 'game-tex-meadow', 0.8, '#a6d283'))] }; },
  'game-boy': () => person({ h: 1.0, shirt: C.shirt, pants: C.pants, kippah: true }),
  /* the guide (a rebbe): 1.8 m, a black hat, a beard, a dark suit, white shirt */
  'game-guide': () => person({ h: 1.28, shirt: C.suit, pants: C.suit, hat: true, beard: true, collar: true }),
  /* ADV-KINGDOM (Kingdom Defense, 2026-12-25): the village's storm repairs. One unit = one foot of the game's grid.
     sandbag: a plump burlap bag 1 long (laid end to end round a garden: one bag per foot of the edge).
     board: one square roof board, 1 by 1 (one board = one square foot: the area the boy loads and lays).
     cart: the repair cart he drives (bed, two wheels that turn: parts wheelL / wheelR, a handle).
     shed: a small shed with walls and roof beams but no roof (the boards go on top); 1 by 1 inside per board, made at 1 x 1 and scaled by the game.
     floodgate: two stone posts with grooves on a low wall; the plank slides down between them. */
  'game-sandbag-2': () => { rs = 97; const bag = xf(ico(0.5, 1, '#c8a86b', 0.05, 0.55, true), v => [v[0] * 1.02, v[1] + 0.26, v[2] * 0.62]);
    const tie = merge(move(cyl(0.07, 0.05, 0.12, 6, '#7a5a34'), 0.5, 0.2, 0), move(cyl(0.07, 0.05, 0.12, 6, '#7a5a34'), -0.5, 0.2, 0));
    return { parts: [P('sandbag', merge(tex(bag, 'game-tex-cloth-white', 0.8, '#c9a874'), tie))] }; },
  'game-board-2': () => ({ parts: [P('board', tex(merge(slab(0.98, 0.08, 0.98, 0.02, C.wood), box(-0.49, 0.08, -0.03, 0.49, 0.1, 0.03, C.woodDark)), 'game-tex-planks', 1.0))] }),
  'game-cart-2': () => { const bed = tex(merge(box(-0.8, 0.55, -1.1, 0.8, 0.65, 1.1, C.wood), box(-0.8, 0.65, -1.1, -0.72, 1.05, 1.1, C.woodDark), box(0.72, 0.65, -1.1, 0.8, 1.05, 1.1, C.woodDark),
      box(-0.8, 0.65, -1.1, 0.8, 1.05, -1.02, C.woodDark), box(-0.8, 0.65, 1.02, 0.8, 1.05, 1.1, C.woodDark)), 'game-tex-planks', 1.2);
    const handle = merge(box(-0.6, 0.85, 1.1, -0.52, 0.93, 2.0, C.woodDark), box(0.52, 0.85, 1.1, 0.6, 0.93, 2.0, C.woodDark), box(-0.6, 0.85, 1.95, 0.6, 0.95, 2.05, C.goldDeep), box(-0.05, 0, 0.9, 0.05, 0.6, 1.0, C.woodDark));
    const wheel = () => merge(rotZ(cyl(0.48, 0.48, 0.1, 12, C.woodDark), Math.PI / 2), rotZ(cyl(0.12, 0.12, 0.16, 8, C.slate), Math.PI / 2), box(-0.04, -0.44, -0.04, 0.04, 0.44, 0.04, C.wood), box(-0.04, -0.04, -0.44, 0.04, 0.04, 0.44, C.wood));
    return { parts: [P('cart', merge(bed, handle, box(-0.95, 0.42, -0.35, 0.95, 0.52, -0.25, C.slate)), [0, 0, 0], [P('wheelL', move(wheel(), -0.05, 0, 0), [0.9, 0.48, -0.3]), P('wheelR', move(wheel(), 0.05, 0, 0), [-0.9, 0.48, -0.3])])] }; },
  'game-shed-2': () => { const t = 0.14;   /* pieces the game lays along any outline: wall (1 long, 1 high, plaster), beam (1 long, the dark top), door */
    return { parts: [P('shed', G(), [0, 0, 0], [P('wall', tex(box(-0.5, 0, -t / 2, 0.5, 1, t / 2, C.plaster), 'game-tex-plaster', 1.2)), P('beam', box(-0.5, 0, -t / 2 - 0.03, 0.5, 0.08, t / 2 + 0.03, C.woodDark), [0, 1, 0]),
      P('door', box(-0.18, 0, 0, 0.18, 0.7, 0.02, C.woodDark), [0, 0, t / 2])])] }; },
  'game-floodgate-2': () => { const post = () => merge(tex(merge(box(-0.35, 0, -0.35, 0.35, 2.4, 0.35, C.stone), box(-0.4, 2.4, -0.4, 0.4, 2.55, 0.4, C.stoneDark)), 'game-tex-dressed-stone', 1.4), box(-0.02, 0.1, -0.12, 0.02, 2.4, 0.12, C.slate));
    return { parts: [P('floodgate', G(), [0, 0, 0], [P('postL', post(), [-0.85, 0, 0]), P('postR', post(), [0.85, 0, 0])])] }; },
  /* ADV-FORGE (Wordsmith's Forge, 2026-12-25): the smith's courtyard.
     anvil: a dark iron anvil (horn at +x) on a wooden stump; its face is at y = 0.95.
     hearth: a stone forge with a hood and a bed of coals (part coals, so the game can make them glow); the bellows on the left.
     rack: a wooden rack 2.4 wide with six pegs on its top bar (y = 1.45), where the word bars hang.
     bar: one iron bar 1 long (part bar), plain; the game heats it (emissive) and sets its word as a label.
     chisel: a cold chisel point-down (part chisel, the tip at y = 0).
     wheel: a mill wheel 4 across that turns about x (part wheel); its paddles are game-board-2, fitted by the game one by one. */
  'game-anvil-2': () => { const iron = '#3c4048', ironL = '#575c66';
    const stump = tex(cyl(0.42, 0.46, 0.55, 10, C.woodDark), 'game-tex-bark', 1.0);
    const body = merge(box(-0.32, 0.55, -0.2, 0.32, 0.65, 0.2, iron), box(-0.18, 0.65, -0.12, 0.18, 0.8, 0.12, iron), box(-0.42, 0.8, -0.17, 0.38, 0.95, 0.17, ironL, { top: 1.25 }),
      move(rotZ(cyl(0.14, 0.0, 0.42, 8, iron), -Math.PI / 2), 0.38, 0.88, 0), box(-0.55, 0.84, -0.1, -0.42, 0.95, 0.1, iron));
    return { parts: [P('anvil', merge(stump, body))] }; },
  'game-hearth-2': () => { const st = (g) => tex(g, 'game-tex-dressed-stone', 1.2);
    const base = st(merge(box(-1.1, 0, -0.8, 1.1, 0.9, 0.8, C.stone), box(-1.2, 0.9, -0.9, 1.2, 1.05, 0.9, C.stoneDark)));
    const hood = st(merge(box(-0.9, 2.2, -0.75, 0.9, 2.5, 0.75, C.stoneDark), box(-0.5, 2.5, -0.45, 0.5, 4.2, 0.45, C.stone), box(-0.95, 1.05, -0.8, -0.8, 2.2, -0.6, C.stoneDark), box(0.8, 1.05, -0.8, 0.95, 2.2, -0.6, C.stoneDark)));
    rs = 131; const coals = merge(...Array.from({ length: 14 }, (_, i) => move(ico(0.13, 0, i % 3 ? '#4a2a1a' : '#7a2d14', 0.25), -0.7 + (i % 7) * 0.23, 1.08, -0.35 + Math.floor(i / 7) * 0.4)));
    const bellows = merge(tex(box(-1.75, 0.6, -0.35, -1.25, 0.8, 0.35, C.wood), 'game-tex-leather', 0.8), box(-1.75, 0.8, -0.3, -1.25, 0.86, 0.3, C.woodDark), box(-2.2, 0.75, -0.05, -1.75, 0.8, 0.05, C.woodDark));
    return { parts: [P('hearth', merge(base, hood, bellows), [0, 0, 0], [P('coals', coals)])] }; },
  'game-rack-2': () => { const w = tex(merge(box(-1.25, 0, -0.08, -1.1, 1.6, 0.08, C.woodDark), box(1.1, 0, -0.08, 1.25, 1.6, 0.08, C.woodDark), box(-1.3, 1.45, -0.1, 1.3, 1.6, 0.1, C.wood),
      box(-1.25, 0.3, -0.06, 1.25, 0.38, 0.06, C.wood), box(-1.45, 0, -0.35, -0.9, 0.08, 0.35, C.woodDark), box(0.9, 0, -0.35, 1.45, 0.08, 0.35, C.woodDark)), 'game-tex-planks', 1.2);
    const pegs = merge(...Array.from({ length: 6 }, (_, i) => move(rotX(cyl(0.03, 0.03, 0.2, 6, C.slate), Math.PI / 2), -1.0 + i * 0.4, 1.4, 0.05)));
    return { parts: [P('rack', merge(w, pegs))] }; },
  'game-bar-2': () => ({ parts: [P('bar', merge(box(-0.5, 0, -0.09, 0.5, 0.12, 0.09, '#5b606a', { top: 1.2 }), box(-0.5, 0.12, -0.07, 0.5, 0.14, 0.07, '#6c717b')))] }),
  'game-chisel-2': () => ({ parts: [P('chisel', merge(move(cyl(0.0, 0.05, 0.12, 6, '#8c9099'), 0, 0, 0), move(cyl(0.05, 0.05, 0.45, 6, '#8c9099'), 0, 0.12, 0), move(cyl(0.07, 0.07, 0.08, 8, '#575c66'), 0, 0.57, 0)))] }),
  'game-wheel-2': () => { const wd = (g) => tex(g, 'game-tex-planks', 1.0); const n = 8, R = 2;
    const rim = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, b = (i + 1) / 16 * Math.PI * 2; rim.push(xf(box(-0.36, -0.07, 0, 0.36, 0.07, 1, C.woodDark), v => { const t = v[2], ang = a + (b - a) * t, r = R + v[1]; return [v[0], Math.sin(ang) * r, Math.cos(ang) * r]; })); }
    const spokes = merge(...Array.from({ length: n }, (_, i) => rotX(box(-0.06, -0.05, 0, 0.06, 0.05, R, C.woodDark), i / n * Math.PI * 2)));
    const hub = rotZ(cyl(0.3, 0.3, 0.8, 10, C.slate, { y0: -0.4 }), Math.PI / 2);
    return { parts: [P('wheel', merge(wd(merge(...rim, spokes)), hub), [0, 2.3, 0])] }; }

};
/* harbour helpers: a gable roof (ridge along x), the triangles under it, a lit window, an arched window or door */
function gableRoof(w, d, y, rh, hx, small) { const g = G(), c = col(hx), x = w / 2, z = d / 2, th = small ? 0.06 : 0.12;
  quad(g, [-x, y, z], [x, y, z], [x, y + rh, 0], [-x, y + rh, 0], shade(c, 1.05)); quad(g, [x, y, -z], [-x, y, -z], [-x, y + rh, 0], [x, y + rh, 0], shade(c, 0.85));
  quad(g, [-x, y - th, z], [-x, y, z], [-x, y + rh, 0], [-x, y + rh - th, 0], shade(c, 0.7)); quad(g, [x, y - th, z], [x, y + rh - th, 0], [x, y + rh, 0], [x, y, z], shade(c, 0.7));
  quad(g, [-x, y - th, -z], [-x, y + rh - th, 0], [-x, y + rh, 0], [-x, y, -z], shade(c, 0.7)); quad(g, [x, y - th, -z], [x, y, -z], [x, y + rh, 0], [x, y + rh - th, 0], shade(c, 0.7));
  quad(g, [-x, y - th, z], [-x, y + rh - th, 0], [x, y + rh - th, 0], [x, y - th, z], shade(c, 0.5)); quad(g, [-x, y - th, -z], [x, y - th, -z], [x, y + rh - th, 0], [-x, y + rh - th, 0], shade(c, 0.5)); return g; }
function gableEnds(w, d, h, rh, hx) { const g = G(), c = col(hx), x = w / 2, z = d / 2; tri(g, [x, h, z], [x, h, -z], [x, h + rh, 0], shade(c, 0.95)); tri(g, [-x, h, -z], [-x, h, z], [-x, h + rh, 0], shade(c, 0.9)); return g; }
function win(x, y, z, ww, wh) { ww = ww || 0.7; wh = wh || 0.95; const a = ww / 2;   /* a lit window in the wall at z (facing +z): a frame, four panes with a cross bar, a sill */
  return merge(box(x - a - 0.08, y - 0.08, z, x + a + 0.08, y + wh + 0.08, z + 0.05, C.shirt), box(x - a, y, z + 0.02, x + a, y + wh, z + 0.055, C.lantern),
    box(x - 0.025, y, z + 0.05, x + 0.025, y + wh, z + 0.08, C.shirt), box(x - a, y + wh / 2 - 0.025, z + 0.05, x + a, y + wh / 2 + 0.025, z + 0.08, C.shirt), box(x - a - 0.14, y - 0.14, z, x + a + 0.14, y - 0.06, z + 0.14, C.stoneLight)); }
function arch(x, y, z, ww, wh, hx, texId) { const a = ww / 2, g = G(), c = col(hx || C.lantern), n = 10, yt = y + wh - a;   /* a round-topped opening: a rectangle and a half disc, with a stone surround */
  quad(g, [x - a, y, z + 0.04], [x + a, y, z + 0.04], [x + a, yt, z + 0.04], [x - a, yt, z + 0.04], c);
  for (let i = 0; i < n; i++) { const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n; tri(g, [x, yt, z + 0.04], [x + a * Math.cos(t0), yt + a * Math.sin(t0), z + 0.04], [x + a * Math.cos(t1), yt + a * Math.sin(t1), z + 0.04], c); }
  const rim = G(), rc = col(C.stoneLight), b = a + 0.14; for (let i = 0; i < n; i++) { const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
    quad(rim, [x + a * Math.cos(t1), yt + a * Math.sin(t1), z + 0.05], [x + a * Math.cos(t0), yt + a * Math.sin(t0), z + 0.05], [x + b * Math.cos(t0), yt + b * Math.sin(t0), z + 0.05], [x + b * Math.cos(t1), yt + b * Math.sin(t1), z + 0.05], rc); }
  const sides = merge(box(x - b, y - 0.1, z, x - a, yt, z + 0.06, C.stoneLight), box(x + a, y - 0.1, z, x + b, yt, z + 0.06, C.stoneLight), box(x - b, y - 0.16, z, x + b, y, z + 0.16, C.stoneLight));
  const pane = texId ? tex(g, texId, 1) : merge(g, box(x - 0.025, y, z + 0.04, x + 0.025, yt + a, z + 0.07, C.shirt), box(x - a, yt - 0.02, z + 0.04, x + a, yt + 0.02, z + 0.07, C.shirt));
  return merge(pane, tex(merge(rim, sides), 'game-tex-goldstone', 1)); }
function person(o) { const s = o.h;   /* s scales a 1.4 m boy */
  const torso = merge(box(-0.2, 0, -0.12, 0.2, 0.46, 0.12, o.shirt), o.collar ? box(-0.07, 0.36, 0.115, 0.07, 0.47, 0.125, C.shirt) : G(),
    /* tzitzis: four white strings at the hips */
    ...(o.kippah ? [box(-0.222, -0.2, 0.03, -0.2, 0.02, 0.05, C.tzitzis), box(-0.222, -0.17, -0.02, -0.2, 0.02, 0.0, C.tzitzis), box(0.2, -0.2, 0.03, 0.222, 0.02, 0.05, C.tzitzis), box(0.2, -0.17, -0.02, 0.222, 0.02, 0.0, C.tzitzis)] : []),
    box(-0.205, -0.02, -0.125, 0.205, 0.06, 0.125, o.pants));
  const head = merge(move(ico(0.15, 2, C.skin, 0, 1.08, true), 0, 0.15, 0), box(-0.04, -0.02, -0.04, 0.04, 0.04, 0.04, C.skin),
    /* hair: a cap over the top and back of the head, leaving the forehead and face clear */
    !o.hat ? move(scale(ico(0.158, 1, C.hair, 0), 1.0, 0.62, 0.98), 0, 0.235, -0.035) : move(scale(ico(0.156, 1, C.hair, 0), 1, 0.7, 1), 0, 0.2, -0.05),
    o.kippah ? move(scale(ico(0.12, 1, C.kippah, 0, 0.32), 1, 1, 1), 0, 0.29, -0.035) : G(),
    o.hat ? merge(move(cyl(0.24, 0.22, 0.022, 14, C.hat), 0, 0.26, 0), move(cyl(0.15, 0.118, 0.095, 14, C.hat), 0, 0.278, 0), move(cyl(0.152, 0.146, 0.026, 14, C.band, { open: true }), 0, 0.282, 0)) : G(),
    o.beard ? merge(move(scale(ico(0.12, 1, C.beard, 0), 1.05, 1.0, 0.75), 0, 0.02, 0.07), move(scale(ico(0.09, 1, C.beard, 0), 1, 1.2, 0.7), 0, -0.07, 0.08)) : G(),
    /* eyes, eyebrows and a smile line, just in front of the face */
    box(-0.06, 0.165, 0.138, -0.03, 0.2, 0.152, C.shoe), box(0.03, 0.165, 0.138, 0.06, 0.2, 0.152, C.shoe),
    box(-0.068, 0.215, 0.132, -0.022, 0.228, 0.148, C.hair), box(0.022, 0.215, 0.132, 0.068, 0.228, 0.148, C.hair),
    o.beard ? G() : box(-0.03, 0.09, 0.142, 0.03, 0.098, 0.15, C.skinDeep));
  const arm = () => merge(box(-0.055, -0.42, -0.055, 0.055, 0, 0.055, o.shirt), box(-0.045, -0.5, -0.045, 0.045, -0.42, 0.045, C.skin));
  const leg = () => merge(box(-0.075, -0.52, -0.07, 0.075, 0, 0.07, o.pants), box(-0.08, -0.6, -0.08, 0.08, -0.52, 0.12, C.shoe));
  const sc = g => scale(g, s);
  return { parts: [P('body', sc(torso), [0, 0.6 * s, 0], [P('head', sc(head), [0, 0.47 * s, 0]), P('armL', sc(arm()), [0.255 * s, 0.44 * s, 0]), P('armR', sc(arm()), [-0.255 * s, 0.44 * s, 0]),
    P('legL', sc(leg()), [0.09 * s, 0, 0]), P('legR', sc(leg()), [-0.09 * s, 0, 0])])] }; }

/* ---------- GLB writer (glTF 2.0, vertex colours, flat normals; a painted part gets its own material, UVs and the library texture by uri) ---------- */
function glb(model) {
  const nodes = [], meshes = [], accessors = [], views = [], chunks = []; let off = 0;
  const pushBuf = (arr, target) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength); const pad = (4 - (b.length % 4)) % 4; views.push({ buffer: 0, byteOffset: off, byteLength: b.length, target });
    chunks.push(b, Buffer.alloc(pad)); off += b.length + pad; return views.length - 1; };
  const mats = [{ name: 'kingdom', pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.85 } }], images = [], textures = [], matOf = {};
  const material = t => { if (!t) return 0; if (matOf[t.id] == null) { images.push({ uri: '../pics/' + t.id + '.webp', mimeType: 'image/webp' });
      textures.push({ sampler: 0, source: images.length - 1, extensions: { EXT_texture_webp: { source: images.length - 1 } } });
      mats.push({ name: t.id, pbrMetallicRoughness: { baseColorTexture: { index: textures.length - 1 }, baseColorFactor: [1, 1, 1, 1], metallicFactor: t.id === 'game-tex-brass' ? 0.6 : 0, roughnessFactor: t.id === 'game-tex-brass' ? 0.45 : 0.9 } });
      matOf[t.id] = mats.length - 1; } return matOf[t.id]; };
  function prim(g, ts) {   /* the triangles ts of g as one primitive (one material) */
    const n = ts.length * 3, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), colr = new Float32Array(n * 4), t0 = g.x[ts[0]], uv = t0 ? new Float32Array(n * 2) : null;
    const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
    ts.forEach((t, j) => { for (let k = 0; k < 9; k++) pos[j * 9 + k] = g.p[t * 9 + k];
      const P3 = k => [pos[j * 9 + k * 3], pos[j * 9 + k * 3 + 1], pos[j * 9 + k * 3 + 2]], A = P3(0), B = P3(1), Cc = P3(2), nv = nrm(cross(sub3(B, A), sub3(Cc, A)));   /* from the stored 32-bit positions, as before */
      const ax = Math.abs(nv[0]) >= Math.abs(nv[1]) && Math.abs(nv[0]) >= Math.abs(nv[2]) ? 0 : Math.abs(nv[1]) >= Math.abs(nv[2]) ? 1 : 2;
      [A, B, Cc].forEach((v, k) => { const i = j * 3 + k; nor.set(nv, i * 3); colr.set([g.c[t * 9 + k * 3], g.c[t * 9 + k * 3 + 1], g.c[t * 9 + k * 3 + 2], 1], i * 4);
        for (let q = 0; q < 3; q++) { mn[q] = Math.min(mn[q], pos[i * 3 + q]); mx[q] = Math.max(mx[q], pos[i * 3 + q]); }   /* from the stored 32-bit value, as before */
        if (uv) { const tl = t0.tile, u = ax === 0 ? v[2] : v[0], w = ax === 1 ? v[2] : v[1]; uv.set([u / tl, -w / tl], i * 2); } }); });
    const pv = pushBuf(pos, 34962), nv = pushBuf(nor, 34962), cv = pushBuf(colr, 34962);
    accessors.push({ bufferView: pv, componentType: 5126, count: n, type: 'VEC3', min: mn, max: mx }, { bufferView: nv, componentType: 5126, count: n, type: 'VEC3' }, { bufferView: cv, componentType: 5126, count: n, type: 'VEC4' });
    const at = { POSITION: accessors.length - 3, NORMAL: accessors.length - 2, COLOR_0: accessors.length - 1 };
    if (uv) { accessors.push({ bufferView: pushBuf(uv, 34962), componentType: 5126, count: n, type: 'VEC2' }); at.TEXCOORD_0 = accessors.length - 1; }
    return { attributes: at, material: material(t0) }; }
  function addPart(part) {
    const g = part.g, nt = g.p.length / 9, x = tags(g); g.x = x; const groups = new Map();
    for (let t = 0; t < nt; t++) { const k = x[t] ? x[t].id + '@' + x[t].tile : ''; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(t); }
    let mesh;
    if (nt) { meshes.push({ name: part.name, primitives: [...groups.values()].map(ts => prim(g, ts)) }); mesh = meshes.length - 1; }
    const node = { name: part.name, translation: part.t }; if (mesh != null) node.mesh = mesh; nodes.push(node); const idx = nodes.length - 1;
    if (part.children.length) node.children = part.children.map(addPart);
    return idx; }
  const roots = model.parts.map(addPart);
  const json = { asset: { version: '2.0', generator: 'Tashbar tools/game-art/models.js' }, scene: 0, scenes: [{ nodes: roots }], nodes, meshes, accessors, bufferViews: views,
    materials: mats, buffers: [{ byteLength: off }] };
  if (images.length) Object.assign(json, { images, textures, samplers: [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }], extensionsUsed: ['EXT_texture_webp'] });
  let js = Buffer.from(JSON.stringify(json)); js = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 0x20)]);
  const bin = Buffer.concat(chunks), total = 12 + 8 + js.length + 8 + bin.length, h = Buffer.alloc(12);
  h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(total, 8);
  const jh = Buffer.alloc(8); jh.writeUInt32LE(js.length, 0); jh.writeUInt32LE(0x4E4F534A, 4); const bh = Buffer.alloc(8); bh.writeUInt32LE(bin.length, 0); bh.writeUInt32LE(0x004E4942, 4);
  return Buffer.concat([h, jh, js, bh, bin]); }

if (require.main === module) {
  const only = process.argv.slice(2), dir = path.join(__dirname, '..', '..', 'art', 'models'); fs.mkdirSync(dir, { recursive: true });
  for (const [id, make] of Object.entries(MODELS)) { if (only.length && only.indexOf(id) < 0) continue; const b = glb(make()); fs.writeFileSync(path.join(dir, id + '.glb'), b); console.log(id, (b.length / 1024).toFixed(1) + ' KB'); }
}
module.exports = { MODELS, glb };
