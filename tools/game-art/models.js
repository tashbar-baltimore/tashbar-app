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
  'game-tree-2': () => { rs = 53; const trunk = tex(merge(cyl(0.14, 0.1, 1.3, 7, C.trunk), move(rotX(cyl(0.05, 0.03, 0.6, 5, C.trunk), 0.7), 0, 0.9, 0.12)), 'game-tex-bark', 0.8);   /* review 19 #8: a round leafy tree to stand among the pines (hundreds of identical cones read as cheap) */
    const crown = tex(merge(move(ico(0.78, 1, C.pine, 0.1, 0.9, true), 0, 1.75, 0), move(ico(0.58, 1, C.pineLight, 0.12, 0.9, true), 0.5, 1.55, 0.15), move(ico(0.55, 1, C.pine, 0.12, 0.9, true), -0.45, 1.6, -0.2), move(ico(0.5, 1, C.pineLight, 0.1, 0.9, true), 0.05, 2.25, 0.1)), 'game-tex-meadow', 1.0, '#8fb878');
    return { parts: [P('tree', merge(trunk, crown))] }; },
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
  'game-house-3': () => { ONEBAR = true; try { return MODELS['game-house-2'](); } finally { ONEBAR = false; } },   /* review 18 #1: game-house-2 with every window of two tall panes (one upright bar, no cross bar); game-house-2 untouched */
  'game-boat-5': () => { ONEBAR = true; try { return MODELS['game-boat-4'](); } finally { ONEBAR = false; } },   /* review 18 #1: game-boat-4 with wheelhouse windows of one upright bar, no cross bar; game-boat-4 untouched */
  'game-shul-2': () => { const w = 8, d = 6, h = 4.6, rh = 1.3, e = 0.35;
    const walls = tex(merge(box(-w / 2, 0, -d / 2, w / 2, h, d / 2, C.stone), gableEnds(w, d, h, rh, C.stone)), 'game-tex-sandstone', 2.5);
    const cornice = tex(box(-w / 2 - 0.12, h - 0.25, -d / 2 - 0.12, w / 2 + 0.12, h, d / 2 + 0.12, C.stoneLight), 'game-tex-goldstone', 2);
    const roof = tex(gableRoof(w + 2 * e, d + 2 * e, h - 0.02, rh + 0.1, C.slate), 'game-tex-slate', 2);
    const wins = merge(...[-2.7, 2.7].map(x => arch(x, 1.2, d / 2, 0.9, 2.4)), ...[-2, 0, 2].map(z => xf(arch(z, 1.2, w / 2, 0.8, 2.2), v => [v[2], v[1], -v[0]])), ...[-2, 0, 2].map(z => xf(arch(z, 1.2, w / 2, 0.8, 2.2), v => [-v[2], v[1], v[0]])));
    const door = merge(arch(0, 0.55, d / 2, 1.5, 2.6, C.woodDark, 'game-tex-planks'), box(-0.03, 0.55, d / 2 + 0.07, 0.03, 3.1, d / 2 + 0.1, C.woodDark), box(-0.3, 1.7, d / 2 + 0.08, -0.2, 1.8, d / 2 + 0.12, C.gold), box(0.2, 1.7, d / 2 + 0.08, 0.3, 1.8, d / 2 + 0.12, C.gold));
    const stair = tex(merge(box(-1.6, 0, d / 2, 1.6, 0.18, d / 2 + 1.1, C.stoneDark), box(-1.4, 0.18, d / 2, 1.4, 0.36, d / 2 + 0.75, C.stoneDark), box(-1.2, 0.36, d / 2, 1.2, 0.55, d / 2 + 0.4, C.stoneDark)), 'game-tex-granite', 1.5);
    const base = tex(box(-w / 2 - 0.08, 0, -d / 2 - 0.08, w / 2 + 0.08, 0.45, d / 2 + 0.08, C.stoneDark), 'game-tex-granite', 2);
    return { parts: [P('shul', merge(walls, cornice, roof, wins, door, stair, base))] }; },
  /* game-shul-3: game-shul-2 with windows of two upright mullions (no cross bar anywhere) */
  'game-shul-3': () => { const w = 8, d = 6, h = 4.6, rh = 1.3, e = 0.35;
    const walls = tex(merge(box(-w / 2, 0, -d / 2, w / 2, h, d / 2, C.stone), gableEnds(w, d, h, rh, C.stone)), 'game-tex-sandstone', 2.5);
    const cornice = tex(box(-w / 2 - 0.12, h - 0.25, -d / 2 - 0.12, w / 2 + 0.12, h, d / 2 + 0.12, C.stoneLight), 'game-tex-goldstone', 2);
    const roof = tex(gableRoof(w + 2 * e, d + 2 * e, h - 0.02, rh + 0.1, C.slate), 'game-tex-slate', 2);
    const wins = merge(...[-2.7, 2.7].map(x => arch(x, 1.2, d / 2, 0.9, 2.4, null, null, true)), ...[-2, 0, 2].map(z => xf(arch(z, 1.2, w / 2, 0.8, 2.2, null, null, true), v => [v[2], v[1], -v[0]])), ...[-2, 0, 2].map(z => xf(arch(z, 1.2, w / 2, 0.8, 2.2, null, null, true), v => [-v[2], v[1], v[0]])));
    const door = merge(arch(0, 0.55, d / 2, 1.5, 2.6, C.woodDark, 'game-tex-planks'), box(-0.03, 0.55, d / 2 + 0.07, 0.03, 3.1, d / 2 + 0.1, C.woodDark), box(-0.3, 1.7, d / 2 + 0.08, -0.2, 1.8, d / 2 + 0.12, C.gold), box(0.2, 1.7, d / 2 + 0.08, 0.3, 1.8, d / 2 + 0.12, C.gold));
    const stair = tex(merge(box(-1.6, 0, d / 2, 1.6, 0.18, d / 2 + 1.1, C.stoneDark), box(-1.4, 0.18, d / 2, 1.4, 0.36, d / 2 + 0.75, C.stoneDark), box(-1.2, 0.36, d / 2, 1.2, 0.55, d / 2 + 0.4, C.stoneDark)), 'game-tex-granite', 1.5);
    const base = tex(box(-w / 2 - 0.08, 0, -d / 2 - 0.08, w / 2 + 0.08, 0.45, d / 2 + 0.08, C.stoneDark), 'game-tex-granite', 2);
    return { parts: [P('shul', merge(walls, cornice, roof, wins, door, stair, base))] }; },
  'game-shul-4': () => { const w = 8, d = 6, h = 4.6, rh = 2.0, e = 0.45;   /* review 19 #5 / 20 #1: game-shul-3 in pale gold stone a third the size, a two-step cornice and a hipped slate roof that reads from the front (no dome, no spire); game-shul-3 untouched */
    const walls = tex(box(-w / 2, 0, -d / 2, w / 2, h, d / 2, C.stone), 'game-tex-goldstone', 0.6);
    const cornice = tex(merge(box(-w / 2 - 0.12, h - 0.32, -d / 2 - 0.12, w / 2 + 0.12, h - 0.12, d / 2 + 0.12, C.stoneLight), box(-w / 2 - 0.26, h - 0.12, -d / 2 - 0.26, w / 2 + 0.26, h + 0.06, d / 2 + 0.26, C.stoneLight)), 'game-tex-goldstone', 1);
    const band = tex(box(-w / 2 - 0.06, 2.95, -d / 2 - 0.06, w / 2 + 0.06, 3.08, d / 2 + 0.06, C.stoneLight), 'game-tex-goldstone', 1);
    const hip = G(), sc = col(C.slate), X = w / 2 + e, Z = d / 2 + e, y0 = h + 0.05, rx = X - Z * 0.95, two = (a, b, c2, dd, k) => { quad(hip, a, b, c2, dd, shade(sc, k)); quad(hip, a, dd, c2, b, shade(sc, k)); }, three = (a, b, c2, k) => { tri(hip, a, b, c2, shade(sc, k)); tri(hip, a, c2, b, shade(sc, k)); };
    two([-X, y0, Z], [X, y0, Z], [rx, y0 + rh, 0], [-rx, y0 + rh, 0], 1); two([X, y0, -Z], [-X, y0, -Z], [-rx, y0 + rh, 0], [rx, y0 + rh, 0], 0.8); three([X, y0, Z], [X, y0, -Z], [rx, y0 + rh, 0], 0.92); three([-X, y0, -Z], [-X, y0, Z], [-rx, y0 + rh, 0], 0.88);
    const roof = tex(hip, 'game-tex-slate', 1.2), ridge = tex(box(-rx - 0.06, y0 + rh - 0.04, -0.08, rx + 0.06, y0 + rh + 0.1, 0.08, C.stoneDark), 'game-tex-slate', 1);
    const rw = (x, y, z, ww, wh) => { const a = ww / 2, m3 = a / 3;   /* review 20 #1: tall square-headed windows (arched lancets read as a church): glass, two upright mullions (never a cross bar), a stone lintel and sill */
      return merge(box(x - a, y, z + 0.02, x + a, y + wh, z + 0.05, C.lantern), box(x - m3 - 0.025, y, z + 0.04, x - m3 + 0.025, y + wh, z + 0.07, C.shirt), box(x + m3 - 0.025, y, z + 0.04, x + m3 + 0.025, y + wh, z + 0.07, C.shirt),
        tex(merge(box(x - a - 0.12, y - 0.06, z, x - a, y + wh, z + 0.07, C.stoneLight), box(x + a, y - 0.06, z, x + a + 0.12, y + wh, z + 0.07, C.stoneLight), box(x - a - 0.22, y + wh, z, x + a + 0.22, y + wh + 0.22, z + 0.12, C.stoneLight), box(x - a - 0.16, y - 0.16, z, x + a + 0.16, y - 0.04, z + 0.16, C.stoneLight)), 'game-tex-goldstone', 1)); };
    const wins = merge(...[-2.7, 2.7].map(x => rw(x, 1.2, d / 2, 0.9, 2.3)), ...[-2, 0, 2].map(z => xf(rw(z, 1.2, w / 2, 0.8, 2.1), v => [v[2], v[1], -v[0]])), ...[-2, 0, 2].map(z => xf(rw(z, 1.2, w / 2, 0.8, 2.1), v => [-v[2], v[1], v[0]])));
    const door = merge(arch(0, 0.55, d / 2, 1.5, 2.6, C.woodDark, 'game-tex-planks'), box(-0.02, 0.55, d / 2 + 0.07, 0.02, 2.4, d / 2 + 0.09, C.woodDark), box(-0.16, 1.4, d / 2 + 0.08, -0.11, 1.95, d / 2 + 0.12, C.gold), box(0.11, 1.4, d / 2 + 0.08, 0.16, 1.95, d / 2 + 0.12, C.gold), tex(box(-1.15, 3.3, d / 2, 1.15, 3.48, d / 2 + 0.32, C.stoneLight), 'game-tex-goldstone', 1));   /* review 20 #1: the leaves meet in a thin seam that stops at the arch, upright pull handles (short sideways handles beside the seam read as a cross), a stone hood over the door */
    const stair = tex(merge(box(-1.6, 0, d / 2, 1.6, 0.18, d / 2 + 1.1, C.stoneDark), box(-1.4, 0.18, d / 2, 1.4, 0.36, d / 2 + 0.75, C.stoneDark), box(-1.2, 0.36, d / 2, 1.2, 0.55, d / 2 + 0.4, C.stoneDark)), 'game-tex-granite', 1.5);
    const base = tex(box(-w / 2 - 0.08, 0, -d / 2 - 0.08, w / 2 + 0.08, 0.45, d / 2 + 0.08, C.stoneDark), 'game-tex-granite', 1.2);
    return { parts: [P('shul', merge(walls, cornice, band, roof, ridge, wins, door, stair, base))] }; },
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
  'game-boat-4': () => {   /* game-boat-3 with a real boat's hull (review 8: "the boat reads as boxes"): a rounded stern and a curved bow, the hull wider at the deck than at the keel, the deck line rising at bow and stern, painted green with a cream rail; fenders and red-and-white lifebuoys at the sides */
    const L = 6, W = 2.0, H = 0.75;   /* bow at +z */
    const half = [[W * 0.36, -L / 2], [W * 0.46, -L / 2 + 0.25], [W / 2, -L / 2 + 0.7], [W / 2, 0.6], [W * 0.46, 1.5], [W * 0.36, 2.2], [W * 0.2, 2.7], [0, L / 2]], ring = half.concat(half.slice(0, -1).reverse().map(([x, z]) => [-x, z]));   /* stern right, round the bow, back to stern left */
    const sheer = z => 0.24 * Math.pow(Math.abs(z) / (L / 2), 2.5), at = (k, y, f) => [ring[k][0] * f, y + sheer(ring[k][1]) * y / H, ring[k][1] * (f < 1 ? 0.96 : 1)];   /* the deck line rises toward bow and stern */
    const band = (y0, y1, f0, f1, hx, k0) => { const g = G(), c = col(hx); for (let i = 0; i < ring.length; i++) { const j = (i + 1) % ring.length, a = at(i, y0, f0), b = at(j, y0, f0), cc = at(j, y1, f1), d = at(i, y1, f1), k = k0 * (0.82 + 0.18 * (i % 2));
      quad(g, a, d, cc, b, shade(c, k)); quad(g, a, b, cc, d, shade(c, k)); } return g; };   /* both windings: whichever way the ring runs, the outside shows */
    const hull = merge(band(0, 0.26, 0.6, 0.86, '#24473a', 1), band(0.26, H - 0.24, 0.86, 0.985, '#2e5a48', 1), band(H - 0.12, H, 0.995, 1, '#efe6d6', 1));   /* painted: green below, a cream rail on top */
    const stripe = band(H - 0.24, H - 0.12, 0.985, 0.995, C.red, 1);
    const buoy = (x, z) => { const parts = []; for (let q = 0; q < 12; q++) parts.push(rotZ(box(-0.075, 0.23, -0.04, 0.075, 0.33, 0.04, q % 3 === 0 ? '#f4f1ea' : C.red), q * Math.PI / 6)); return move(rotY(merge(...parts), Math.PI / 2), x, H + 0.3, z); };   /* a lifebuoy ring, facing out */
    const extras = merge(buoy(1.0, -1.9), buoy(-1.0, -1.9), ...[-1, 1].map(sd => merge(...[-1.2, 0.1, 1.2].map(z => move(cyl(0.09, 0.09, 0.34, 8, '#3a3028'), sd * 1.04, H - 0.5, z)))));   /* fenders hang over the side */
    const deck = G(), dc = shade(col(C.wood), 1.12); for (let i = 1; i < ring.length - 1; i++) { const A = [ring[0][0], H, ring[0][1]], B = [ring[i][0], H, ring[i][1]], Cc = [ring[i + 1][0], H, ring[i + 1][1]]; tri(deck, A, B, Cc, dc); tri(deck, A, Cc, B, dc); }
    const keel = G(); for (let i = 1; i < ring.length - 1; i++) { const A = [ring[0][0] * 0.72, 0, ring[0][1] * 0.96], B = [ring[i][0] * 0.72, 0, ring[i][1] * 0.96], Cc = [ring[i + 1][0] * 0.72, 0, ring[i + 1][1] * 0.96]; tri(keel, A, B, Cc, shade(col(C.woodDark), 0.7)); tri(keel, A, Cc, B, shade(col(C.woodDark), 0.7)); }
    const cabin = merge(tex(box(-0.72, H, -2.2, 0.72, H + 1.15, -0.6, C.woodDark), 'game-tex-planks', 0.7, '#f6eedf'), tex(box(-0.85, H + 1.15, -2.35, 0.85, H + 1.27, -0.45, C.slate), 'game-tex-slate', 0.8, '#3d7a5e'),
      box(-0.85, H + 1.11, -2.35, 0.85, H + 1.15, -0.45, C.shirt), ...[1.85, 1.1].map(z => xf(win(z, H + 0.5, 0.72, 0.5, 0.42), v => [v[2], v[1], -v[0]])), ...[-1.85, -1.1].map(z => xf(win(z, H + 0.5, 0.72, 0.5, 0.42), v => [-v[2], v[1], v[0]])), win(-0.3, H + 0.5, -0.6, 0.45, 0.45), win(0.3, H + 0.5, -0.6, 0.45, 0.45),
      tex(merge(box(-0.6, H, -2.25, 0.6, H + 0.1, -2.2, C.gold)), 'game-tex-brass', 0.5));
    const funnel = merge(tex(cyl(0.18, 0.16, 0.9, 10, C.funnel, { y0: H + 1.1 }), 'game-tex-slate', 0.6), move(cyl(0.19, 0.19, 0.1, 10, C.gold, { open: true }), 0, H + 1.75, 0));
    const fz = -1.3, funnelAt = move(funnel, 0, 0, fz);
    const rails = tex(merge(...[-1, 1].map(sd => merge(box(sd * 0.82 - 0.025, H + 0.42, -L / 2 + 0.2, sd * 0.82 + 0.025, H + 0.47, L / 2 - 1.7, C.gold), ...[-2.6, -0.2, 1.1].map(z => box(sd * 0.82 - 0.025, H, z, sd * 0.82 + 0.025, H + 0.45, z + 0.05, C.gold)))), box(-0.82, H + 0.42, -L / 2 + 0.17, 0.82, H + 0.47, -L / 2 + 0.22, C.gold)), 'game-tex-brass', 1);
    const crates = tex(merge(box(-0.5, H, 0.2, 0.1, H + 0.6, 0.8, C.wood), box(0.15, H, 0.25, 0.7, H + 0.55, 0.8, C.wood), box(-0.25, H + 0.6, 0.3, 0.3, H + 1.1, 0.75, C.wood)), 'game-tex-planks', 0.6);
    return { parts: [P('boat', merge(hull, tex(deck, 'game-tex-planks', 1.5, '#e2c49e'), keel, stripe, cabin, funnelAt, rails, crates, extras))] }; },
  'game-lockgate-2': () => { const w = 2.3, h = 3.2, t = 0.28;   /* one leaf, hinged at x = 0, reaching to +x; the other side is the same leaf turned */
    const leaf = tex(merge(box(0, 0, -t / 2, w, h, t / 2, C.wood), ...[0.5, 1.4, 2.3].map(y => box(0, y, t / 2, w, y + 0.2, t / 2 + 0.06, C.woodDark)), box(0, 0, t / 2, 0.2, h, t / 2 + 0.07, C.woodDark), box(w - 0.2, 0, t / 2, w, h, t / 2 + 0.07, C.woodDark)), 'game-tex-planks', 1.2);
    const brace = tex(xf(box(-0.07, 0, -0.04, 0.07, 2.6, 0.04, C.woodDark), v => { const a = Math.atan2(w - 0.4, 2.6); return [0.2 + v[0] * Math.cos(a) + v[1] * Math.sin(a), 0.4 + v[1] * Math.cos(a) - v[0] * Math.sin(a), v[2] + t / 2 + 0.1]; }), 'game-tex-planks', 0.6);
    const beam = tex(box(-2.6, h, -0.14, w - 0.1, h + 0.26, 0.14, C.woodDark), 'game-tex-planks', 1);
    const walk = merge(tex(box(0, h + 0.26, -0.45, w, h + 0.32, 0.45, C.wood), 'game-tex-planks', 1), tex(merge(box(0, h + 0.32, -0.47, 0.04, h + 1.1, -0.43, C.gold), box(w - 0.04, h + 0.32, -0.47, w, h + 1.1, -0.43, C.gold), box(0, h + 1.06, -0.47, w, h + 1.1, -0.43, C.gold), box(0, h + 0.7, -0.47, w, h + 0.73, -0.43, C.gold)), 'game-tex-brass', 1));
    const hinge = tex(merge(box(-0.06, 0.3, -0.18, 0.06, 0.55, 0.18, C.funnel), box(-0.06, h - 0.55, -0.18, 0.06, h - 0.3, 0.18, C.funnel)), 'game-tex-slate', 0.4);
    return { parts: [P('leaf', merge(leaf, brace, beam, walk, hinge))] }; },
  'game-lockgate-3': () => { const w = 2.3, h = 3.2, t = 0.28, oak = '#4f3523', tar = '#1f1f22', white = '#ece6da';   /* game-lockgate-2 as a real canal lock gate (review 10: "the gates read as solid orange brick blocks"): dark oiled oak leaf with plank seams, iron straps, and the long black balance beam with a white tip */
    const seams = []; for (let x = 0.29; x < w - 0.2; x += 0.29) seams.push(box(x - 0.015, 0.05, t / 2, x + 0.015, h - 0.05, t / 2 + 0.02, '#2e1f15'));
    const leaf = tex(merge(box(0, 0, -t / 2, w, h, t / 2, oak), ...seams, ...[0.5, 1.4, 2.3].map(y => box(0, y, t / 2, w, y + 0.16, t / 2 + 0.05, tar)), box(0, 0, t / 2, 0.18, h, t / 2 + 0.06, tar), box(w - 0.18, 0, t / 2, w, h, t / 2 + 0.06, tar)), 'game-tex-planks', 2.2, '#4a3426');   /* the painted planks, tinted to dark oiled oak (the painting carries its own colour, so the tint does the darkening) */
    const brace = tex(xf(box(-0.06, 0, -0.035, 0.06, 2.6, 0.035, tar), v => { const a = Math.atan2(w - 0.4, 2.6); return [0.2 + v[0] * Math.cos(a) + v[1] * Math.sin(a), 0.4 + v[1] * Math.cos(a) - v[0] * Math.sin(a), v[2] + t / 2 + 0.09]; }), 'game-tex-slate', 0.4, '#2a2a2e');
    const beam = merge(tex(box(-2.2, h, -0.14, w - 0.1, h + 0.26, 0.14, tar), 'game-tex-slate', 0.5, '#2a2a2e'), box(-2.6, h, -0.145, -2.2, h + 0.265, 0.145, white));
    const walk = merge(box(0, h + 0.26, -0.45, w, h + 0.32, 0.45, oak), tex(merge(box(0, h + 0.32, -0.47, 0.04, h + 1.1, -0.43, white), box(w - 0.04, h + 0.32, -0.47, w, h + 1.1, -0.43, white), box(0, h + 1.06, -0.47, w, h + 1.1, -0.43, white), box(0, h + 0.7, -0.47, w, h + 0.73, -0.43, white)), 'game-tex-slate', 0.3));
    const hinge = tex(merge(box(-0.06, 0.3, -0.18, 0.06, 0.55, 0.18, C.funnel), box(-0.06, h - 0.55, -0.18, 0.06, h - 0.3, 0.18, C.funnel)), 'game-tex-slate', 0.4);
    return { parts: [P('leaf', merge(leaf, brace, beam, walk, hinge))] }; },
  'game-lockgate-4': () => { const w = 2.3, h = 3.2, t = 0.28, oak = '#5e4029', tar = '#1f1f22', white = '#ece6da';   /* review 18 #13: game-lockgate-3 with its seams, iron straps and brace on BOTH faces (from downstream the camera saw the plain back: "a flat brown box with one black line"), a lighter oiled oak so the planks read, and a capping rail; game-lockgate-3 untouched */
    const zb = (sg, z0, z1) => sg > 0 ? [z0, z1] : [-z1, -z0];
    const face = sg => { const g = []; for (let x = 0.29; x < w - 0.2; x += 0.29) { const [a0, a1] = zb(sg, t / 2, t / 2 + 0.02); g.push(box(x - 0.015, 0.05, a0, x + 0.015, h - 0.05, a1, '#2e1f15')); }
      [0.5, 1.4, 2.3].forEach(y => { const [a0, a1] = zb(sg, t / 2, t / 2 + 0.05); g.push(box(0, y, a0, w, y + 0.16, a1, tar)); for (let x = 0.35; x < w - 0.2; x += 0.55) { const [b0, b1] = zb(sg, t / 2 + 0.05, t / 2 + 0.075); g.push(box(x - 0.03, y + 0.05, b0, x + 0.03, y + 0.11, b1, '#55555a')); } });
      { const [a0, a1] = zb(sg, t / 2, t / 2 + 0.06); g.push(box(0, 0, a0, 0.18, h, a1, tar), box(w - 0.18, 0, a0, w, h, a1, tar)); }
      const ang = Math.atan2(w - 0.4, 2.6); g.push(xf(box(-0.06, 0, -0.035, 0.06, 2.6, 0.035, tar), v => [0.2 + v[0] * Math.cos(ang) + v[1] * Math.sin(ang), 0.4 + v[1] * Math.cos(ang) - v[0] * Math.sin(ang), v[2] + sg * (t / 2 + 0.09)]));
      return merge(...g); };
    const leaf = merge(tex(box(0, 0, -t / 2, w, h, t / 2, oak), 'game-tex-planks', 2.2, '#6a4a32'), tex(merge(face(1), face(-1)), 'game-tex-slate', 0.4, '#2a2a2e'), box(-0.02, h - 0.06, -t / 2 - 0.04, w + 0.02, h, t / 2 + 0.04, '#3a2a1c'));
    const beam = merge(tex(box(-2.2, h, -0.14, w - 0.1, h + 0.26, 0.14, tar), 'game-tex-slate', 0.5, '#2a2a2e'), box(-2.6, h, -0.145, -2.2, h + 0.265, 0.145, white));
    const walk = merge(box(0, h + 0.26, -0.45, w, h + 0.32, 0.45, oak), tex(merge(box(0, h + 0.32, -0.47, 0.04, h + 1.1, -0.43, white), box(w - 0.04, h + 0.32, -0.47, w, h + 1.1, -0.43, white), box(0, h + 1.06, -0.47, w, h + 1.1, -0.43, white), box(0, h + 0.7, -0.47, w, h + 0.73, -0.43, white)), 'game-tex-slate', 0.3));
    const hinge = tex(merge(box(-0.06, 0.3, -0.18, 0.06, 0.55, 0.18, C.funnel), box(-0.06, h - 0.55, -0.18, 0.06, h - 0.3, 0.18, C.funnel)), 'game-tex-slate', 0.4);
    return { parts: [P('leaf', merge(leaf, beam, walk, hinge))] }; },
  /* the market and dock props (review 11, player item 5: "fruit balls, bottles, crates and cranes are code shapes: library models") */
  'game-crate-2': () => { const w = 0.7, h = 0.5, d = 0.6, x = w / 2, z = d / 2, dk = '#5e4128';   /* a planked shipping crate: base at y = 0, centred */
    const body = tex(box(-x, 0, -z, x, h, z, '#a8794c'), 'game-tex-planks', 0.6, '#a07650');
    const slats = [0.06, h / 2, h - 0.06].map(y => merge(box(-x - 0.012, y - 0.04, -z - 0.012, x + 0.012, y + 0.04, z + 0.012, dk)));
    const posts = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => box(a * x - 0.05 * (a > 0 ? 1 : 0) - (a < 0 ? 0.012 : -0.012), 0, b * z - (b > 0 ? 0.05 : 0) - (b < 0 ? 0.012 : -0.012), a * x + (a < 0 ? 0.05 : 0) - (a < 0 ? 0.012 : -0.012), h, b * z + (b < 0 ? 0.05 : 0) - (b < 0 ? 0.012 : -0.012), dk));
    return { parts: [P('crate', merge(body, ...slats, ...posts))] }; },
  'game-fruit-crate': () => { rs = 71; const w = 1.0, h = 0.26, d = 0.6, x = w / 2, z = d / 2, t = 0.04, wood = '#a8794c';   /* an open crate heaped with apples, oranges and pears */
    const crate = tex(merge(box(-x, 0, -z, x, 0.04, z, wood), box(-x, 0, -z, x, h, -z + t, wood), box(-x, 0, z - t, x, h, z, wood), box(-x, 0, -z, -x + t, h, z, wood), box(x - t, 0, -z, x, h, z, wood)), 'game-tex-planks', 0.5, '#a07650');
    const F = ['#c8352a', '#e8892a', '#b9c24a', '#d8432e', '#f0a030'], fruit = [];
    for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const r = 0.068 + ((i * 7 + j * 3 + k) % 3) * 0.008; fruit.push(move(ico(r, 1, F[(i * 3 + j + k * 2) % F.length], 0.04), -x + 0.1 + i * 0.16 + k * 0.08, 0.12 + k * 0.1 + r * 0.6, -z + 0.12 + j * 0.18 + k * 0.06)); }
    return { parts: [P('fruit', merge(crate, ...fruit.slice(0, 32)))] }; },
  'game-fish-ice': () => { rs = 83; const w = 1.9, d = 0.9;   /* fish laid on a tray of crushed ice: top of the tray at y = 0.08 */
    const tray = merge(box(-w / 2, 0, -d / 2, w / 2, 0.08, d / 2, '#e8f4f8'), ...Array.from({ length: 26 }, (_, i) => move(ico(0.05, 0, '#f6fbfd', 0.3), -w / 2 + 0.08 + (i * 0.37) % (w - 0.16), 0.08, -d / 2 + 0.08 + ((i * 0.23) % (d - 0.16)))));
    const fish = []; for (let i = 0; i < 8; i++) { const fx = -0.72 + (i % 4) * 0.48, fz = i < 4 ? -0.18 : 0.2;
      fish.push(move(merge(scale(ico(0.1, 1, '#9fb3c2', 0), 3.2, 0.8, 1), move(scale(cyl(0.11, 0, 0.16, 4, '#7d93a4'), 1, 1, 0.25), 0, 0, 0)), fx, 0.14, fz));
      fish.push(move(xf(scale(cyl(0.1, 0, 0.18, 3, '#7d93a4'), 1, 1, 0.3), v => [-v[1] - 0.3, v[0] * 0.8, v[2]]), fx, 0.14, fz)); }
    return { parts: [P('fish', merge(tray, ...fish))] }; },
  'game-fish-ice-2': () => { rs = 83; const w = 1.9, d = 0.9;   /* review 17 #11: fish that read as fish (dark back, silver belly, an eye, a back fin and a forked tail), on crushed ice with parsley and lemon; top of the tray at y = 0.08 (game-fish-ice untouched) */
    const tray = merge(box(-w / 2, 0, -d / 2, w / 2, 0.08, d / 2, '#e8f4f8'), ...Array.from({ length: 40 }, (_, i) => move(ico(0.045, 0, '#f6fbfd', 0.3), -w / 2 + 0.07 + (i * 0.37) % (w - 0.14), 0.08, -d / 2 + 0.07 + ((i * 0.23) % (d - 0.14)))));
    const fish = []; for (let i = 0; i < 6; i++) { const fx = -0.6 + (i % 3) * 0.6, fz = i < 3 ? -0.2 : 0.2, fl = i % 2 ? -1 : 1;
      const back = scale(ico(0.1, 1, i % 3 === 1 ? '#5b6f80' : '#4e6476', 0), 3.0, 0.62, 0.9), belly = move(scale(ico(0.096, 1, '#d9e2e8', 0), 2.9, 0.55, 0.86), 0, -0.02, 0);
      const eye = merge(move(ico(0.026, 0, '#f4f4ee', 0), 0.22, 0.015, 0.068), move(ico(0.014, 0, '#141414', 0), 0.232, 0.016, 0.084), move(ico(0.026, 0, '#f4f4ee', 0), 0.22, 0.015, -0.068), move(ico(0.014, 0, '#141414', 0), 0.232, 0.016, -0.084));
      const fin = xf(scale(cyl(0.09, 0, 0.09, 3, '#3f5263'), 1, 1, 0.2), v => [v[0] * 1.4 - 0.02, v[1] + 0.05, v[2]]);
      const tail = merge(xf(scale(cyl(0.07, 0, 0.16, 3, '#4e6476'), 1, 1, 0.25), v => [-v[1] - 0.27, v[0] * 0.9 + 0.05, v[2]]), xf(scale(cyl(0.07, 0, 0.16, 3, '#4e6476'), 1, 1, 0.25), v => [-v[1] - 0.27, v[0] * 0.9 - 0.05, v[2]]));
      fish.push(xf(merge(back, belly, eye, fin, tail), v => [v[0] * fl + fx, v[1] + 0.14, v[2] + fz])); }
    const parsley = Array.from({ length: 14 }, (_, i) => move(ico(0.05, 0, i % 2 ? '#3f7a2e' : '#4f8f36', 0.35), -0.86 + i * 0.132, 0.11, i % 2 ? 0.0 : -0.02));
    const lemon = [-0.62, 0.0, 0.62].map(x => merge(move(cyl(0.07, 0.07, 0.02, 12, '#f2d34a'), x + 0.3, 0.09, 0.4), move(cyl(0.055, 0.055, 0.024, 12, '#fbeea0'), x + 0.3, 0.09, 0.4)));
    return { parts: [P('fish', merge(tray, ...fish, ...parsley, ...lemon))] }; },
  'game-flour-sacks': () => { const S0 = '#eee6d2', tie = '#7a5a36', sacks = [];   /* four tied sacks of challah flour in a row, 0.46 apart, centred */
    for (let k = 0; k < 4; k++) { const sx = -0.69 + k * 0.46; sacks.push(move(merge(cyl(0.21, 0.24, 0.4, 12, S0), cyl(0.1, 0.21, 0.12, 12, S0, { y0: 0.4 }), cyl(0.05, 0.05, 0.05, 8, tie, { y0: 0.52 }), cyl(0.08, 0.04, 0.08, 8, S0, { y0: 0.57 })), sx, 0, 0)); }
    return { parts: [P('sacks', merge(...sacks))] }; },
  'game-wine-crate': () => { const w = 1.9, d = 0.75, x = w / 2, z = d / 2, wood = '#a8794c', glass = '#3a0e1a', bottles = [];   /* a low crate of kosher wine bottles (no labels with words): base at y = 0 */
    const crate = tex(merge(box(-x, 0, -z, x, 0.04, z, wood), box(-x, 0, -z, x, 0.14, -z + 0.04, wood), box(-x, 0, z - 0.04, x, 0.14, z, wood), box(-x, 0, -z, -x + 0.04, 0.14, z, wood), box(x - 0.04, 0, -z, x, 0.14, z, wood)), 'game-tex-planks', 0.5, '#a07650');
    for (let k = 0; k < 10; k++) { const bx = -0.72 + (k % 5) * 0.36, bz = -0.18 + Math.floor(k / 5) * 0.36;
      bottles.push(move(merge(cyl(0.06, 0.065, 0.24, 12, glass), box(-0.061, 0.08, -0.061, 0.061, 0.15, 0.061, '#f1e9d8'), cyl(0.024, 0.06, 0.06, 12, glass, { y0: 0.24 }), cyl(0.022, 0.022, 0.08, 10, glass, { y0: 0.3 }), cyl(0.026, 0.026, 0.03, 10, '#c9a24a', { y0: 0.37 })), bx, 0.04, bz)); }
    return { parts: [P('wine', merge(crate, ...bottles))] }; },
  'game-crane-2': () => { const iron = '#2a2a2e';   /* a wooden quay crane: granite foot, planked mast with rungs, a jib leaning out to +z, a strut, an iron pulley at (0, 4.25, 3.6) where the rope hangs */
    const foot = tex(box(-0.55, 0, -0.55, 0.55, 0.25, 0.55, '#9a958c'), 'game-tex-granite', 0.6);
    const mast = tex(box(-0.17, 0.25, -0.17, 0.17, 4.3, 0.17, '#8a6038'), 'game-tex-planks', 0.5, '#8a6038');
    const rungs = []; for (let y = 0.6; y < 3.9; y += 0.4) rungs.push(box(-0.2, y, 0.17, 0.2, y + 0.04, 0.21, '#5e4128'));
    const rot = (g, a, oy, oz) => xf(g, v => [v[0], oy + (v[1]) * Math.cos(a) - v[2] * Math.sin(a), oz + v[1] * Math.sin(a) + v[2] * Math.cos(a)]);
    const jib = rot(tex(box(-0.12, -0.12, -0.3, 0.12, 0.12, 4.0, '#8a6038'), 'game-tex-planks', 0.5, '#8a6038'), -0.06, 4.05, 0);
    const strut = rot(tex(box(-0.07, -0.07, 0, 0.07, 0.07, 2.4, '#7a5532'), 'game-tex-planks', 0.4, '#7a5532'), -0.75, 2.6, 0.1);
    const pulley = merge(move(xf(cyl(0.13, 0.13, 0.08, 14, iron), v => [v[1] - 0.04, v[0], v[2]]), 0, 4.25, 3.6), box(-0.06, 4.25, 3.52, 0.06, 4.33, 3.68, iron), box(-0.25, 4.0, -0.25, 0.25, 4.12, 0.25, iron));
    return { parts: [P('crane', merge(foot, mast, ...rungs, jib, strut, pulley))] }; },
  'game-crane-3': () => { const red = '#8a3426', redD = '#6a2519', iron = '#2a2a2e', cream = '#e8dcc4';   /* review 18 #6: an iron harbour crane for the Crane Docks (game-crane-2's planked mast read as brickwork): a granite foot, a painted lattice tower braced in zigzags (never crossed bars), a cab, a counterweight, a lattice jib to +z, the cable and hook; pulley at (0, 4.25, 3.6) as game-crane-2 */
    const beam = (p, q, t, c) => { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], L = Math.hypot(...d), w = d.map(v => v / L); let u = [w[2], 0, -w[0]]; const ul = Math.hypot(...u); u = ul < 1e-6 ? [1, 0, 0] : u.map(v => v / ul); const v2 = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
      return xf(box(-t, -t, 0, t, t, L, c), v => [p[0] + u[0] * v[0] + v2[0] * v[1] + w[0] * v[2], p[1] + u[1] * v[0] + v2[1] * v[1] + w[1] * v[2], p[2] + u[2] * v[0] + v2[2] * v[1] + w[2] * v[2]]); };
    const foot = tex(box(-0.6, 0, -0.6, 0.6, 0.3, 0.6, '#9a958c'), 'game-tex-granite', 0.6);
    const a = 0.24, y0 = 0.3, y1 = 3.7, n = 6, tw = [];
    [[-a, -a], [a, -a], [a, a], [-a, a]].forEach(([x, z]) => tw.push(beam([x, y0, z], [x, y1, z], 0.04, red)));
    [[[-a, -a], [a, -a]], [[a, -a], [a, a]], [[a, a], [-a, a]], [[-a, a], [-a, -a]]].forEach(([P0, P1]) => { for (let i = 0; i < n; i++) { const ya = y0 + (y1 - y0) * i / n, yb = y0 + (y1 - y0) * (i + 1) / n, A = i % 2 ? P1 : P0, B = i % 2 ? P0 : P1; tw.push(beam([A[0], ya, A[1]], [B[0], yb, B[1]], 0.022, redD)); } tw.push(beam([P0[0], y1, P0[1]], [P1[0], y1, P1[1]], 0.03, red)); });
    const deck = box(-0.42, 3.7, -0.7, 0.42, 3.78, 0.5, iron);
    const cab = merge(tex(box(-0.36, 3.78, -0.62, 0.36, 4.42, 0.12, cream), 'game-tex-plaster', 0.6), box(-0.42, 4.42, -0.68, 0.42, 4.5, 0.18, redD), box(-0.2, 3.98, 0.12, 0.2, 4.28, 0.135, '#3a4f66'), box(0.36, 3.98, -0.4, 0.375, 4.28, -0.1, '#3a4f66'), box(-0.375, 3.98, -0.4, -0.36, 4.28, -0.1, '#3a4f66'));
    const cw = tex(box(-0.3, 3.5, -1.25, 0.3, 4.0, -0.7, '#7d7a74'), 'game-tex-granite', 0.5);
    const jb = [], jz0 = 0.15, jz1 = 3.75, jy0 = 4.05, jy1 = 4.35, jw = 0.13, jn = 7, jy = z => jy0 + (jy1 - jy0) * (z - jz0) / (jz1 - jz0);
    [-jw, jw].forEach(x => { jb.push(beam([x, jy0, jz0], [x, jy1, jz1], 0.035, red)); jb.push(beam([x, jy0 + 0.32, jz0], [0, jy1 + 0.06, jz1], 0.025, red)); for (let i = 0; i < jn; i++) { const za = jz0 + (jz1 - jz0) * i / jn, zb = jz0 + (jz1 - jz0) * (i + 1) / jn, lo = i % 2 === 0; jb.push(beam([x, jy(za) + (lo ? 0 : 0.32 * (1 - i / jn)), za], [x, jy(zb) + (lo ? 0.32 * (1 - (i + 1) / jn) : 0), zb], 0.018, redD)); } });
    const pulley = merge(move(xf(cyl(0.13, 0.13, 0.08, 14, iron), v => [v[1] - 0.04, v[0], v[2]]), 0, 4.25, 3.6), box(-0.06, 4.25, 3.52, 0.06, 4.33, 3.68, iron));
    const stay = beam([0, 4.5, -0.9], [0, jy1 + 0.06, jz1], 0.012, iron);
    return { parts: [P('crane', merge(foot, ...tw, deck, cab, cw, ...jb, pulley, stay))] }; },
  'game-buoy-2': () => { const iron = '#1d2b3a';   /* a pillar buoy (float at y = 0.1, top mark ball at 1.08) with a pointer arm to -x; part 'body' is painted white so a game colours it (red, gold), part 'trim' keeps its own colours */
    const float = tex(scale(move(ico(0.3, 2, '#ffffff'), 0, 0, 0), 1, 0.6, 1), 'game-tex-plaster', 0.5);
    const body = merge(move(float, 0, 0.1, 0), tex(cyl(0.17, 0.13, 0.6, 16, '#ffffff', { y0: 0.15 }), 'game-tex-plaster', 0.5), tex(move(ico(0.1, 1, '#ffffff'), 0, 1.08, 0), 'game-tex-plaster', 0.3));
    const band = cyl(0.165, 0.15, 0.14, 16, '#f4f2ec', { y0: 0.35, open: true });
    const mast = cyl(0.025, 0.025, 0.3, 8, iron, { y0: 0.75 }), cage = merge(...[0, 1, 2, 3].map(i => { const a = i / 4 * Math.PI * 2; return box(Math.cos(a) * 0.09 - 0.012, 0.86, Math.sin(a) * 0.09 - 0.012, Math.cos(a) * 0.09 + 0.012, 0.98, Math.sin(a) * 0.09 + 0.012, iron); }));
    const arm = tex(box(-0.67, 0.12, -0.025, -0.05, 0.16, 0.025, iron), 'game-tex-brass', 0.4, '#3a4654'), tip = box(-0.7, 0.08, -0.04, -0.66, 0.2, 0.04, iron);
    return { parts: [P('body', body), P('trim', merge(band, mast, cage, arm, tip))] }; },
  'game-lighthouse-2': () => { rs = 97; const red = '#b8322a', white = '#f2eee6', iron = '#2a2a2e', bands = [];   /* a harbour lighthouse on its rock: banded tower (base at y = 0, 9.6 tall), an iron gallery, the glass lantern (part 'lamp', lit by the game), a red cap */
    const rock = merge(...[[0, 0, 0, 2.6], [1.6, -0.2, 1.0, 1.5], [-1.5, -0.3, 0.8, 1.6], [0.4, -0.3, -1.7, 1.5]].map(([x, y, z, r]) => move(scale(ico(r, 1, '#6e6a64', 0.18), 1, 0.45, 1), x, y, z)));
    for (let k = 0; k < 6; k++) { const y0 = 0.9 + k * 1.25, r0 = 1.35 - k * 0.09, r1 = 1.35 - (k + 1) * 0.09; bands.push(tex(cyl(r0, r1, 1.25, 20, k % 2 ? red : white, { y0, open: true }), 'game-tex-plaster', 1.2, k % 2 ? red : white)); }
    const plinth = tex(cyl(1.6, 1.5, 0.9, 20, '#a49e94'), 'game-tex-granite', 1);
    const door = box(-0.32, 0.9, 1.22, 0.32, 2.2, 1.36, '#4a3424');
    const wins = [3.4, 5.9].map(y => box(-0.16, y, 1.08, 0.16, y + 0.5, 1.22, '#2c3e50'));
    const deck = cyl(1.25, 1.25, 0.16, 20, iron, { y0: 8.4 }), rails = [];
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; rails.push(box(Math.cos(a) * 1.15 - 0.03, 8.56, Math.sin(a) * 1.15 - 0.03, Math.cos(a) * 1.15 + 0.03, 9.1, Math.sin(a) * 1.15 + 0.03, iron)); }
    const railTop = cyl(1.18, 1.18, 0.05, 20, iron, { y0: 9.1, open: true });
    const lamp = cyl(0.68, 0.68, 1.0, 12, '#ffe7a0', { y0: 8.56 });
    const frame = merge(...Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2; return box(Math.cos(a) * 0.7 - 0.035, 8.56, Math.sin(a) * 0.7 - 0.035, Math.cos(a) * 0.7 + 0.035, 9.56, Math.sin(a) * 0.7 + 0.035, iron); }));
    const cap = merge(cyl(0.82, 0.82, 0.12, 16, red, { y0: 9.56 }), cyl(0.82, 0, 0.7, 16, red, { y0: 9.68 }), move(ico(0.12, 1, iron), 0, 10.45, 0));
    return { parts: [P('tower', merge(rock, plinth, ...bands, door, ...wins, deck, ...rails, railTop, frame, cap)), P('lamp', lamp)] }; },
  'game-bollard-2': () => ({ parts: [P('bollard', merge(cyl(0.26, 0.26, 0.06, 14, C.funnel), cyl(0.2, 0.14, 0.24, 14, C.funnel, { y0: 0.06, open: true }), cyl(0.14, 0.16, 0.12, 14, C.funnel, { y0: 0.3, open: true }), cyl(0.16, 0.26, 0.07, 14, C.funnel, { y0: 0.42, open: true }), cyl(0.26, 0.2, 0.1, 14, C.funnel, { y0: 0.49 })))] }),
  /* the boy (him, the player): 1.4 m, a kippah, a white long-sleeved shirt, tzitzis strings, dark trousers. Parts: head, armL, armR, legL, legR */
  'game-boy': () => person({ h: 1.0, shirt: C.shirt, pants: C.pants, kippah: true }),
  /* the guide (a rebbe): 1.8 m, a black hat, a beard, a dark suit, white shirt */
  'game-guide': () => person({ h: 1.28, shirt: C.suit, pants: C.suit, hat: true, beard: true, collar: true })
};
/* harbour helpers: a gable roof (ridge along x), the triangles under it, a lit window, an arched window or door */
function gableRoof(w, d, y, rh, hx, small) { const g = G(), c = col(hx), x = w / 2, z = d / 2, th = small ? 0.06 : 0.12;
  quad(g, [-x, y, z], [x, y, z], [x, y + rh, 0], [-x, y + rh, 0], shade(c, 1.05)); quad(g, [x, y, -z], [-x, y, -z], [-x, y + rh, 0], [x, y + rh, 0], shade(c, 0.85));
  quad(g, [-x, y - th, z], [-x, y, z], [-x, y + rh, 0], [-x, y + rh - th, 0], shade(c, 0.7)); quad(g, [x, y - th, z], [x, y + rh - th, 0], [x, y + rh, 0], [x, y, z], shade(c, 0.7));
  quad(g, [-x, y - th, -z], [-x, y + rh - th, 0], [-x, y + rh, 0], [-x, y, -z], shade(c, 0.7)); quad(g, [x, y - th, -z], [x, y, -z], [x, y + rh, 0], [x, y + rh - th, 0], shade(c, 0.7));
  quad(g, [-x, y - th, z], [-x, y + rh - th, 0], [x, y + rh - th, 0], [x, y - th, z], shade(c, 0.5)); quad(g, [-x, y - th, -z], [x, y - th, -z], [x, y + rh - th, 0], [-x, y + rh - th, 0], shade(c, 0.5)); return g; }
function gableEnds(w, d, h, rh, hx) { const g = G(), c = col(hx), x = w / 2, z = d / 2; tri(g, [x, h, z], [x, h, -z], [x, h + rh, 0], shade(c, 0.95)); tri(g, [-x, h, -z], [-x, h, z], [-x, h + rh, 0], shade(c, 0.9)); return g; }
let ONEBAR = false;   /* review 18 #1: set while a model builds windows with one upright bar and no cross bar (game-house-3) */
function win(x, y, z, ww, wh) { ww = ww || 0.7; wh = wh || 0.95; const a = ww / 2; if (ONEBAR) return merge(box(x - a - 0.08, y - 0.08, z, x + a + 0.08, y + wh + 0.08, z + 0.05, C.shirt), box(x - a, y, z + 0.02, x + a, y + wh, z + 0.055, C.lantern), box(x - 0.025, y, z + 0.05, x + 0.025, y + wh, z + 0.08, C.shirt), box(x - a - 0.14, y - 0.14, z, x + a + 0.14, y - 0.06, z + 0.14, C.stoneLight));   /* a lit window in the wall at z (facing +z): a frame, four panes with a cross bar, a sill */
  return merge(box(x - a - 0.08, y - 0.08, z, x + a + 0.08, y + wh + 0.08, z + 0.05, C.shirt), box(x - a, y, z + 0.02, x + a, y + wh, z + 0.055, C.lantern),
    box(x - 0.025, y, z + 0.05, x + 0.025, y + wh, z + 0.08, C.shirt), box(x - a, y + wh / 2 - 0.025, z + 0.05, x + a, y + wh / 2 + 0.025, z + 0.08, C.shirt), box(x - a - 0.14, y - 0.14, z, x + a + 0.14, y - 0.06, z + 0.14, C.stoneLight)); }
function arch(x, y, z, ww, wh, hx, texId, mull) { const a = ww / 2, g = G(), c = col(hx || C.lantern), n = 10, yt = y + wh - a;   /* a round-topped opening: a rectangle and a half disc, with a stone surround */
  quad(g, [x - a, y, z + 0.04], [x + a, y, z + 0.04], [x + a, yt, z + 0.04], [x - a, yt, z + 0.04], c);
  for (let i = 0; i < n; i++) { const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n; tri(g, [x, yt, z + 0.04], [x + a * Math.cos(t0), yt + a * Math.sin(t0), z + 0.04], [x + a * Math.cos(t1), yt + a * Math.sin(t1), z + 0.04], c); }
  const rim = G(), rc = col(C.stoneLight), b = a + 0.14; for (let i = 0; i < n; i++) { const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
    quad(rim, [x + a * Math.cos(t1), yt + a * Math.sin(t1), z + 0.05], [x + a * Math.cos(t0), yt + a * Math.sin(t0), z + 0.05], [x + b * Math.cos(t0), yt + b * Math.sin(t0), z + 0.05], [x + b * Math.cos(t1), yt + b * Math.sin(t1), z + 0.05], rc); }
  const sides = merge(box(x - b, y - 0.1, z, x - a, yt, z + 0.06, C.stoneLight), box(x + a, y - 0.1, z, x + b, yt, z + 0.06, C.stoneLight), box(x - b, y - 0.16, z, x + b, y, z + 0.16, C.stoneLight));
  const m3 = a / 3, mh = yt + a * Math.sqrt(1 - 1 / 9);   /* mull: two upright mullions only, no cross bar (review 16: a centred upright and spring bar read as a cross) */
  const pane = texId ? tex(g, texId, 1) : mull ? merge(g, box(x - m3 - 0.025, y, z + 0.04, x - m3 + 0.025, mh, z + 0.07, C.shirt), box(x + m3 - 0.025, y, z + 0.04, x + m3 + 0.025, mh, z + 0.07, C.shirt)) : merge(g, box(x - 0.025, y, z + 0.04, x + 0.025, yt + a, z + 0.07, C.shirt), box(x - a, yt - 0.02, z + 0.04, x + a, yt + 0.02, z + 0.07, C.shirt));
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
