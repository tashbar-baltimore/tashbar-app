/* SHARED ART LIBRARY (HoS 2026-11-24): which library files an app uses, and copying them into its site at build time.
   An app USES a file in art/pics, art/sounds or art/models when its file name appears in the app's own files
   (1.0: src/, packs/, texts/  e.g. TL_PICS in src/RealPics.html or '/sounds/theme.mp3' in src/GameMap.html).
   copyUsed(dirs, out) copies each used file to <out>/pics/, <out>/sounds/, <out>/models/ (the addresses the apps already use).
   art/originals is never copied (full-size originals are for re-cropping, not for the site). */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), ART = path.join(ROOT, 'art'), KINDS = ['pics', 'sounds', 'models'];
function textOf(dirs) { let all = ''; (function walk(ds) { for (const d of ds) { if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) { const p = path.join(d, f), s = fs.statSync(p); if (s.isDirectory()) { if (f !== 'node_modules' && f !== 'dist') walk([p]); }
    else if (/\.(html|js|css|json|txt|md)$/.test(f)) all += fs.readFileSync(p, 'utf8') + '\n'; } } })(dirs.map(d => path.isAbsolute(d) ? d : path.join(ROOT, d))); return all; }
/* Esti 2026-11-29 ("nothing looks new"): the world's pictures were never on the site. The code builds their names in pieces
   ('/pics/'+n+'.webp', 'ycw-k-gate-'+n+'.webp'), so the full file name never appears. A hyphenated name now counts as used when its
   name without the ending (ycw-ic-bank) or, for a slice, without the -1/-2/-3 (ycw-k-gate) appears in the app's files. */
function named(text, f) { if (text.includes(f)) return true; if (!f.includes('-')) return false;
  const bare = f.replace(/\.[A-Za-z0-9]+$/, ''); if (text.includes(bare)) return true;
  const base = bare.replace(/-\d+$/, ''); return base !== bare && base.includes('-') && text.includes(base); }
function used(dirs) { const text = textOf(dirs), out = {};
  for (const k of KINDS) { const d = path.join(ART, k); out[k] = fs.existsSync(d) ? fs.readdirSync(d).filter(f => !f.startsWith('.') && !f.endsWith('.md') && named(text, f)) : []; }
  for (const f of glbPics(out.models)) if (out.pics.indexOf(f) < 0) out.pics.push(f);
  return out; }
/* A painted model (Look A, docs/games/ART-KIT.md: game-stone-2 ...) names its textures INSIDE the .glb (images[].uri '../pics/game-tex-*.webp'),
   not in the app's files: a used model brings the pictures it wears, or the site would serve the model with its paintings missing. */
function glbPics(models) { const out = [];
  for (const m of models || []) { if (!/\.glb$/.test(m)) continue; try { const b = fs.readFileSync(path.join(ART, 'models', m)), j = JSON.parse(b.slice(20, 20 + b.readUInt32LE(12)).toString());
      for (const im of j.images || []) { const x = /^\.\.\/pics\/([A-Za-z0-9_.-]+)$/.exec(im.uri || ''); if (x && fs.existsSync(path.join(ART, 'pics', x[1])) && out.indexOf(x[1]) < 0) out.push(x[1]); } } catch (e) {} }
  return out; }
function copyUsed(dirs, out) { const u = used(dirs), n = {};
  for (const k of KINDS) { n[k] = u[k].length; if (!u[k].length) continue; fs.mkdirSync(path.join(out, k), { recursive: true });
    for (const f of u[k]) fs.copyFileSync(path.join(ART, k, f), path.join(out, k, f)); }
  return n; }
module.exports = { used, copyUsed, named, glbPics };
