#!/usr/bin/env node
/* GAMES SPRINT, ART AND SOUND seat: does a texture tile with no seam? (docs/art-orders/GAME-ART.md, GAME-TEX-1 checklist)
   Run:  node tools/game-art/tile-check.js <picture> [--x-only] [--out tiled.png]
   Scores each wrap edge: the colour jump across the seam (last column -> first column, last row -> first row),
   divided by a large normal jump (90th percentile) between neighbouring columns/rows. 1.0 = the seam looks like any other line.
   Pass: every score under 1.5. --x-only for strips that tile left-right only (rope, far layers).
   --out writes the picture tiled 3 x 3 (or 3 x 1) to look at by eye. Needs ffmpeg (decodes webp/png/jpg). */
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const args = process.argv.slice(2), oi = args.indexOf('--out'), file = args.find((a, i) => !a.startsWith('--') && (oi < 0 || i !== oi + 1));
const xOnly = args.includes('--x-only'), out = oi >= 0 ? args[oi + 1] : null;
if (!file || !fs.existsSync(file)) { console.error('usage: node tools/game-art/tile-check.js <picture> [--x-only] [--out tiled.png]'); process.exit(2); }
const probe = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file]).toString().trim().split(',');
const W = +probe[0], H = +probe[1];
const px = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1 << 28 });
const at = (x, y, c) => px[(y * W + x) * 3 + c];
const diff = (x1, y1, x2, y2) => { let d = 0; for (let c = 0; c < 3; c++) d += Math.abs(at(x1, y1, c) - at(x2, y2, c)); return d; };
function colJump(a, b) { let s = 0; for (let y = 0; y < H; y++) s += diff(a, y, b, y); return s / H; }
function rowJump(a, b) { let s = 0; for (let x = 0; x < W; x++) s += diff(x, a, x, b); return s / W; }
function normal(jump, n) { const v = []; for (let i = 0; i < n - 1; i += Math.max(1, Math.floor(n / 64))) v.push(jump(i, i + 1)); v.sort((p, q) => p - q); return Math.max(v[Math.floor(v.length * 0.9)] || 0, 6); } /* the 90th percentile of normal neighbour jumps (6 = floor for very smooth pictures) */
const sx = colJump(W - 1, 0) / normal(colJump, W);
const sy = xOnly ? null : rowJump(H - 1, 0) / normal(rowJump, H);
const ok = sx < 1.5 && (xOnly || sy < 1.5);
console.log(`${file}: ${W}x${H}  seam left-right ${sx.toFixed(2)}${xOnly ? '' : `  top-bottom ${sy.toFixed(2)}`}  ${ok ? 'PASS' : 'FAIL (seam shows)'}`);
if (out) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-filter_complex', xOnly ? '[0][0][0]hstack=3' : '[0][0][0]hstack=3,split=3[a][b][c];[a][b][c]vstack=3', '-frames:v', '1', out]);
process.exit(ok ? 0 : 1);
