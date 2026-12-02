#!/usr/bin/env node
/* Midbar Dash: the rebbe's recordings -> one small clip per Hebrew sound (docs/games/midbar-dash.md, "Recordings").
   Rabbi Khaver records each PART of docs/games/midbar-dash-recordings.md in one take, with about 2 seconds of quiet between items.
   This tool cuts each take at its quiet gaps, checks the number of pieces against the part, trims and evens out each piece, and
   writes small mono MP3s named exactly as the list says (art/sounds/md-*.mp3).

   Run:
     node tools/midbar-dash-clips.js --part 1 take1.m4a [--part 2 take2.m4a ...]          check only: how many pieces, where the cuts are
     node tools/midbar-dash-clips.js --part 1 take1.m4a --preview <dir>                    also write every clip + a listening page (index.html) to <dir>
     node tools/midbar-dash-clips.js --part 1 take1.m4a --apply                            write art/sounds/md-*.mp3 and their catalog rows
   Options: --skip <part>:<n>[,<n>]   items he did not say in that take (they stay missing; ask again for them)
            --gap <seconds>          the shortest quiet that separates two items (default: found automatically, 0.45 to 1.6)
            --th <dB>                a fixed loudness line, e.g. -35, when breaths join two names said close together (then the gap is tried from 0.2 s)
   ALWAYS check the cut by ear or with a speech model, clip by clip: a count of 32 can still be wrong (two names joined + a stray sound split off).
   Nothing is written to art/ unless every part given cuts into exactly the right number of pieces.
   After --apply: LISTEN to every clip (the preview page), then turn a world on in the SAME pull request: CLIPS_READY in
   web/games/midbar-dash/data.js and TL_DASH_CLIPS in src/MidbarDash.html (tests/lib/midbardash.js checks they match and every clip exists).
   Needs ffmpeg. No computer voice is ever used: every clip is the rebbe's own voice. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), LIST = path.join(ROOT, 'docs', 'games', 'midbar-dash-recordings.md'), SOUNDS = path.join(ROOT, 'art', 'sounds');
const RATE = 16000, FRAME = 0.02;   /* analysis: 16 kHz mono, 20 ms frames */

/* the list: part number -> [{ n, file, he, say }] in the order he says them */
function parts(text) {
  const out = {}; let cur = null;
  String(text || fs.readFileSync(LIST, 'utf8')).split('\n').forEach(line => {
    const h = /^## Part (\d+)/.exec(line); if (h) { cur = out[h[1]] = []; return; } if (/^## /.test(line)) { cur = null; return; }
    const r = /^\|\s*(\d+)\s*\|\s*`(md-[a-z0-9-]+)\.mp3`\s*\|\s*([^|]*)\|\s*([^|]*)\|/.exec(line); if (r && cur) cur.push({ n: +r[1], file: r[2], he: r[3].replace(/[⁨⁩]/g, '').trim(), say: r[4].trim() });
  });
  return out;
}
function ff(args, opt) { const r = cp.spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y'].concat(args), Object.assign({ maxBuffer: 1 << 30 }, opt || {})); if (r.status !== 0) throw new Error('ffmpeg: ' + String(r.stderr || '').slice(0, 400)); return r.stdout; }
/* decode any recording (m4a, mp3, wav, ogg, webm...) to 16 kHz mono floats */
function pcm(file) { const b = ff(['-i', file, '-ac', '1', '-ar', String(RATE), '-f', 'f32le', '-']); return new Float32Array(b.buffer, b.byteOffset, Math.floor(b.length / 4)); }
function frames(x) { const n = Math.round(RATE * FRAME), out = []; for (let i = 0; i + n <= x.length; i += n) { let s = 0; for (let j = i; j < i + n; j++) s += x[j] * x[j]; out.push(10 * Math.log10(s / n + 1e-10)); } return out; }
function pct(a, p) { const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.max(0, Math.floor(p * s.length)))]; }
/* the pieces: frames louder than a threshold set between the room's quiet and his voice, joined across short dips (inside a word),
   split at quiets of at least `gap` seconds; a blip shorter than 0.12 s is a click, not an item */
function cut(db, gap, frac, abs) {
  const floor = pct(db, 0.1), loud = pct(db, 0.97), th = abs != null ? abs : floor + (loud - floor) * frac, minGap = Math.round(gap / FRAME), out = [];
  let s = -1, quiet = 0;
  for (let i = 0; i < db.length; i++) { if (db[i] > th) { if (s < 0) s = i; quiet = 0; } else if (s >= 0) { quiet++; if (quiet >= minGap) { out.push([s, i - quiet + 1]); s = -1; quiet = 0; } } }
  if (s >= 0) out.push([s, db.length - quiet]);
  return out.filter(p => (p[1] - p[0]) * FRAME >= (abs != null ? 0.2 : 0.12)).map(p => ({ a: p[0] * FRAME, b: p[1] * FRAME }));
}
/* try gaps and thresholds until the count is right; prefer the setting that is right over the widest range (the most stable) */
function split(db, want, gapOpt, thOpt) {
  const gaps = gapOpt ? [gapOpt] : (thOpt != null ? [0.2, 0.25, 0.3, 0.35, 0.45] : [0.45, 0.55, 0.65, 0.8, 0.95, 1.1, 1.3, 1.6]), fracs = [0.12, 0.16, 0.2, 0.25, 0.3, 0.36];
  const hits = [], seen = {};
  gaps.forEach(g => (thOpt != null ? [null] : fracs).forEach(f => { const p = cut(db, g, f, thOpt); seen[p.length] = (seen[p.length] || 0) + 1; if (p.length === want) hits.push({ g, f, p }); }));
  if (!hits.length) { const near = Object.keys(seen).map(Number).sort((a, b) => Math.abs(a - want) - Math.abs(b - want))[0]; return { ok: false, near, best: cut(db, gapOpt || (thOpt != null ? 0.3 : 0.8), 0.2, thOpt) }; }
  hits.sort((x, y) => thOpt != null ? Math.abs(x.g - 0.3) - Math.abs(y.g - 0.3) : Math.abs(x.f - 0.2) - Math.abs(y.f - 0.2) + (Math.abs(x.g - 0.95) - Math.abs(y.g - 0.95)) * 0.5);
  let best = hits[0].p;
  /* with a fixed line (--th), widen each piece to where the sound really fades (15 dB below the line), never past halfway to its neighbour,
     so soft endings (the s of Tes, the n of Sin) are kept */
  if (thOpt != null) { const soft = thOpt - 15; best = best.map((p, i, all) => { let a = Math.round(p.a / FRAME), b = Math.round(p.b / FRAME);
    const lo = i ? Math.round((all[i - 1].b + p.a) / 2 / FRAME) : 0, hi = i < all.length - 1 ? Math.round((p.b + all[i + 1].a) / 2 / FRAME) : db.length;
    while (a - 1 > lo && db[a - 1] > soft) a--; while (b < hi && db[b] > soft) b++; return { a: a * FRAME, b: b * FRAME }; }); }
  return { ok: true, g: hits[0].g, f: hits[0].f, p: best, stable: hits.length };
}
/* one clip: a little air before and after, low rumble removed, short fades, evened out to the same loudness (never clipped), mono MP3 */
function clip(src, piece, x, to) {
  const a = Math.max(0, piece.a - 0.08), b = piece.b + 0.15, i0 = Math.floor(piece.a * RATE), i1 = Math.min(x.length, Math.ceil(piece.b * RATE));
  let peak = 1e-6, ss = 0; for (let i = i0; i < i1; i++) { const v = Math.abs(x[i]); if (v > peak) peak = v; ss += x[i] * x[i]; }
  const rms = Math.sqrt(ss / Math.max(1, i1 - i0)), gain = Math.min(0.1 / Math.max(rms, 1e-6), 0.89 / peak), dur = b - a;
  ff(['-ss', a.toFixed(3), '-t', dur.toFixed(3), '-i', src, '-af', 'highpass=f=70,volume=' + gain.toFixed(4) + ',afade=t=in:d=0.02,afade=t=out:st=' + Math.max(0, dur - 0.06).toFixed(3) + ':d=0.06',
    '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k', to]);
  return { dur, gainDb: 20 * Math.log10(gain) };
}
function args(argv) { const o = { takes: [], skip: {}, gap: 0, th: null, preview: '', apply: false };
  for (let i = 0; i < argv.length; i++) { const a = argv[i];
    if (a === '--part') { o.takes.push({ part: String(argv[++i]), file: argv[++i] }); }
    else if (a === '--skip') String(argv[++i]).split(';').forEach(s => { const m = /^(\d+):([\d,]+)$/.exec(s); if (m) o.skip[m[1]] = m[2].split(',').map(Number); });
    else if (a === '--gap') o.gap = +argv[++i]; else if (a === '--th') o.th = +argv[++i]; else if (a === '--preview') o.preview = argv[++i]; else if (a === '--apply') o.apply = true;
    else throw new Error('unknown option ' + a); }
  return o; }
/* the catalog rows for the clips (tools/art-catalog.js keeps what is written here) */
function catalog(done) {
  cp.execFileSync(process.execPath, [path.join(ROOT, 'tools', 'art-catalog.js')], { stdio: 'inherit' });
  const CAT = path.join(ROOT, 'art', 'CATALOG.md'); let t = fs.readFileSync(CAT, 'utf8'); const day = new Date().toISOString().slice(0, 10);
  done.forEach(d => { const re = new RegExp('^\\| ' + d.file + ' \\| `sounds/' + d.file + '\\.mp3` \\|.*$', 'm'), m = re.exec(t); if (!m) return;
    const c = m[0].replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map(s => s.trim());
    const set = (k, v) => { if (!c[k]) c[k] = v; };
    set(2, 'sound: Rabbi Khaver says ' + d.say + ' (' + d.he + '), Litvish havara, for Midbar Dash'); set(4, 'B23, E45, M68'); set(5, 'recorded by Rabbi Khaver for Tashbar Baltimore (Midbar Dash recording list, part ' + d.part + ' #' + d.n + ')');
    set(6, 'made for Tashbar Baltimore, owned by the school'); set(7, 'Rabbi Meir Khaver'); set(8, 'Midbar Dash builder (tools/midbar-dash-clips.js)'); set(10, day); set(11, 'Rabbi Khaver saying ' + d.say);
    t = t.replace(m[0], '| ' + c.join(' | ') + ' |'); });
  fs.writeFileSync(CAT, t);
}
function main() {
  const o = args(process.argv.slice(2)), P = parts();
  if (!o.takes.length) { console.log('Parts in the list: ' + Object.keys(P).map(k => 'part ' + k + ' (' + P[k].length + ')').join(', ') + '. Usage: see the top of this file.'); return 0; }
  const plan = [], tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'mdclips-')); let bad = 0;
  o.takes.forEach(t => {
    const items = (P[t.part] || []).filter(it => !(o.skip[t.part] || []).includes(it.n)); if (!items.length) { console.log('part ' + t.part + ': not in the list'); bad++; return; }
    const x = pcm(t.file), db = frames(x), r = split(db, items.length, o.gap, o.th), len = (x.length / RATE).toFixed(1);
    if (!r.ok) { bad++; console.log('PART ' + t.part + ' (' + t.file + ', ' + len + ' s): ' + items.length + ' items expected, the quiet gaps give ' + r.near + ' at best. Nothing written.');
      console.log('  Pieces at a 0.8 s gap: ' + r.best.map((p, i) => (i + 1) + ') ' + p.a.toFixed(1) + '-' + p.b.toFixed(1)).join('  '));
      console.log('  Listen around a piece that is too long (two items said close together) or a stray sound, then cut the take or use --skip / --gap.'); return; }
    console.log('PART ' + t.part + ': ' + items.length + ' items, cut at quiet gaps of ' + r.g + ' s (' + r.stable + ' settings agree)');
    items.forEach((it, i) => plan.push({ it, src: t.file, x, piece: r.p[i], part: t.part }));
  });
  if (bad) { console.log('Not written: fix the part(s) above first.'); return 1; }
  const outDir = o.apply ? SOUNDS : (o.preview || tmp); fs.mkdirSync(outDir, { recursive: true });
  const done = plan.map(q => { const to = path.join(outDir, q.it.file + '.mp3'), m = clip(q.src, q.piece, q.x, to), kb = fs.statSync(to).size / 1024;
    const warn = m.dur > 3.2 ? 'LONG (two items together?)' : m.dur < 0.35 ? 'SHORT (cut off?)' : m.gainDb > 18 ? 'QUIET (said very softly?)' : '';
    console.log('  #' + q.it.n + ' ' + q.it.file + '  ' + q.it.say + '  ' + m.dur.toFixed(2) + ' s  ' + kb.toFixed(0) + ' KB' + (warn ? '  <-- ' + warn : ''));
    return Object.assign({ part: q.part, warn }, q.it); });
  if (o.preview) { const pg = path.join(o.preview || outDir, 'index.html'), rel = o.preview && !o.apply ? '' : path.relative(path.dirname(pg), outDir) + '/';
    if (o.preview) { fs.mkdirSync(o.preview, { recursive: true }); if (o.apply) done.forEach(d => fs.copyFileSync(path.join(outDir, d.file + '.mp3'), path.join(o.preview, d.file + '.mp3'))); }
    fs.writeFileSync(o.preview ? path.join(o.preview, 'index.html') : pg, '<!doctype html><meta charset="utf-8"><title>Midbar Dash clips</title><style>body{font:16px system-ui;margin:16px}td{padding:4px 8px}.he{font-size:28px}.w{color:#B45309;font-weight:700}</style><h1>Listen to every clip</h1><table>' +
      done.map(d => '<tr><td>' + d.n + '</td><td class="he" dir="rtl">' + d.he + '</td><td>' + d.say + '</td><td><audio controls preload="none" src="' + (o.preview ? '' : rel) + d.file + '.mp3"></audio></td><td>' + d.file + '</td><td class="w">' + d.warn + '</td></tr>').join('') + '</table>');
    if (o.preview) console.log('Listening page: ' + path.join(o.preview, 'index.html')); }
  if (o.apply) { catalog(done); console.log('Wrote ' + done.length + ' clips to art/sounds with catalog rows. LISTEN to every one before turning a world on.'); }
  else if (!o.preview) console.log('Check only: nothing written. Add --preview <dir> to listen, --apply to write art/sounds.');
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
  return 0;
}
module.exports = { parts, cut, split, frames };
if (require.main === module) { try { process.exitCode = main(); } catch (e) { console.error(e.message || e); process.exitCode = 1; } }
