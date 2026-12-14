// Joins the one-visit film: node assemble2.js tall|wide [music]  (cuts between pages, fades only at the opening and closing cards)
const fs = require('fs'), path = require('path'), cp = require('child_process');
const TAG = process.argv[2] || 'tall', MUSIC = process.argv[3] || null;
const SIZE = TAG === 'tall' ? [1080, 1920] : [1920, 1080], FULLH = TAG === 'tall' ? 768 : 720;
const RAW = path.join(__dirname, 'raw2', TAG), WORK = path.join(__dirname, 'work2', TAG); fs.mkdirSync(WORK, { recursive: true });
const FPS = 30, XF = 0.4, SPEED = +(process.env.SPEED || 1.18);
// trims (seconds of the filmed segment) and how each one joins the one before
const TRIM = { title: [0, 2.3], signin: [0.5, 99], 'world-gems': [0.5, 99], room: TAG === 'tall' ? [0, 12.4] : [0, 99], board: [0, 2.8], end: [0, 2.4] };
const FADE_IN = new Set(['signin', 'board', 'end']);   // soft fade into these; every other join is a straight cut (a tap that opens the next page)
const sh = a => { const r = cp.spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a], { stdio: 'inherit' }); if (r.status) throw new Error('ffmpeg failed'); };
// 1. the words, as pictures (one per caption)
const segs = fs.readdirSync(RAW).filter(d => fs.existsSync(path.join(RAW, d, 'meta.json'))).sort().map(d => ({ d, name: d.replace(/^\d+-/, ''), M: JSON.parse(fs.readFileSync(path.join(RAW, d, 'meta.json'))) })).filter(s => !(process.env.SKIP || '').split(',').includes(s.name));
const capList = []; let carry = null;
for (const s of segs) { const caps = s.M.caps.slice();
  if (s.M.h < FULLH && carry && (!caps.length || caps[0].t > 0.3)) caps.unshift({ t: 0, big: carry.big, small: carry.small, noFade: true });
  s.caps = caps; caps.forEach((c, i) => { c.png = path.join(WORK, `cap-${s.d}-${i}.png`); capList.push({ file: c.png, big: c.big, small: c.small }); });
  carry = s.M.h < FULLH ? (caps[caps.length - 1] || null) : null; }
fs.writeFileSync(path.join(WORK, 'caps.json'), JSON.stringify(capList));
cp.execFileSync(process.execPath, [path.join(__dirname, 'caps2.js'), TAG, path.join(WORK, 'caps.json')], { stdio: 'inherit' });
// 2. each segment
const parts = [];
for (const s of segs) {
  const dir = path.join(RAW, s.d), M = s.M, len = (M.t1 - M.t0) / 1000, [from, to0] = TRIM[s.name] || [0, 99], to = Math.min(to0, len), dur = to - from;
  const sp = s.M.h < FULLH ? SPEED : 1, odur = dur / sp;
  const fr = M.frames, start = M.t0 + from * 1000, end = M.t0 + to * 1000;
  let list = 'ffconcat version 1.0\n', first = fr.findIndex(t => t > start); if (first < 0) first = fr.length - 1; first = Math.max(0, first - 1); let last = first;
  for (let i = first; i < fr.length; i++) { const a = Math.max(fr[i], start), b = Math.min(i + 1 < fr.length ? fr[i + 1] : end, end); if (b <= a) { if (fr[i] >= end) break; continue; }
    list += `file f${String(i).padStart(5, '0')}.jpg\nduration ${((b - a) / 1000).toFixed(4)}\n`; last = i; }
  list += `file f${String(last).padStart(5, '0')}.jpg\n`; fs.writeFileSync(path.join(dir, 'list.txt'), list);
  const inputs = ['-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt')]; let fc, n = 1;
  const appH = Math.round(SIZE[1] * M.h / FULLH);
  if (M.h < FULLH) {
    inputs.push('-loop', '1', '-t', odur.toFixed(3), '-i', path.join(WORK, 'band.png')); const bandI = n++;
    fc = `[0:v]scale=${SIZE[0]}:${appH}:flags=lanczos,trim=duration=${dur.toFixed(3)},setpts=(PTS-STARTPTS)/${sp},fps=${FPS}[app];color=c=0x1C0E3C:s=${SIZE[0]}x${SIZE[1]}:r=${FPS}:d=${odur.toFixed(3)}[bg0];[bg0][app]overlay=0:0[b0];[${bandI}:v]format=rgba[band];[b0][band]overlay=0:0:shortest=1[c0];`;
    let prev = 'c0';
    s.caps.forEach((c, i) => { const a = Math.max(0, (c.t - from) / sp), b = i + 1 < s.caps.length ? Math.max(0, (s.caps[i + 1].t - from) / sp) : odur + 1; if (b <= 0.01 || a >= odur) return;
      inputs.push('-loop', '1', '-t', odur.toFixed(3), '-i', c.png); const k = n++;
      fc += `[${k}:v]format=rgba${c.noFade || a < 0.05 && i === 0 && c.noFade ? '' : `,fade=t=in:st=${a.toFixed(3)}:d=0.35:alpha=1`}[t${i}];[${prev}][t${i}]overlay=0:0:shortest=1:enable='between(t,${a.toFixed(3)},${b.toFixed(3)})'[c${i + 1}];`; prev = `c${i + 1}`; });
    fc += `[${prev}]format=yuv420p[v];`;
  } else fc = `[0:v]scale=${SIZE[0]}:${SIZE[1]}:flags=lanczos,trim=duration=${dur.toFixed(3)},setpts=PTS-STARTPTS,fps=${FPS},format=yuv420p[v];`;
  const al = []; M.audio.forEach((t0, i) => { inputs.push('-i', path.join(dir, 'a' + i + '.webm')); const k = n++, off = (t0 - start) / 1000;
    fc += (off >= 0 ? `[${k}:a]aresample=48000,adelay=${Math.round(off * 1000)}:all=1` : `[${k}:a]aresample=48000,atrim=start=${(-off).toFixed(3)},asetpts=PTS-STARTPTS`) + `[r${k}];`; al.push(`[r${k}]`); });
  const tempo = sp !== 1 ? `,atempo=${sp}` : '';
  fc += al.length ? `${al.join('')}amix=inputs=${al.length}:normalize=0,apad,atrim=duration=${dur.toFixed(3)}${tempo},apad,atrim=duration=${odur.toFixed(3)}[a]` : `anullsrc=r=48000:cl=stereo,atrim=duration=${odur.toFixed(3)}[a]`;
  const out = path.join(WORK, s.d + '.mov');
  sh([...inputs, '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-c:a', 'pcm_s16le', '-ac', '2', '-ar', '48000', out]);
  parts.push({ f: out, dur: odur, name: s.name }); console.log(s.d, odur.toFixed(2) + 's', s.caps.length + ' words', M.audio.length + ' sounds');
}
// 3. join: straight cuts, soft fades where marked
const ins = []; parts.forEach(p => ins.push('-i', p.f));
let fc = parts.map((p, i) => `[${i}:v]settb=1/${FPS * 1000},setpts=PTS-STARTPTS,fps=${FPS}[n${i}];`).join(''), vP = '[n0]', aP = '[0:a]', t = parts[0].dur;
for (let i = 1; i < parts.length; i++) { const last = i === parts.length - 1, vo = last ? '[vj]' : `[v${i}]`, ao = last ? '[aj]' : `[a${i}]`;
  if (FADE_IN.has(parts[i].name)) { fc += `${vP}[n${i}]xfade=transition=fade:duration=${XF}:offset=${(t - XF).toFixed(3)}${vo};${aP}[${i}:a]acrossfade=d=${XF}${ao};`; t += parts[i].dur - XF; }
  else { fc += `${vP}${aP}[n${i}][${i}:a]concat=n=2:v=1:a=1[k${i}]${ao};[k${i}]settb=1/${FPS * 1000},fps=${FPS}${vo};`; t += parts[i].dur; }
  vP = vo; aP = ao; }
const total = t;
fc += `[vj]fade=t=in:st=0:d=0.4,fade=t=out:st=${(total - 0.6).toFixed(3)}:d=0.6[vf];`;
if (MUSIC) { ins.push('-i', MUSIC); const mi = parts.length;
  fc += `[${mi}:a]aresample=48000,atrim=duration=${total.toFixed(3)},afade=t=in:d=0.8,afade=t=out:st=${(total - 1.8).toFixed(3)}:d=1.8,volume=${process.env.MUSICVOL || 0.5}[m];[aj]volume=1.6[ch];[ch][m]amix=inputs=2:normalize=0,alimiter=limit=0.9[af]`;
} else fc += `[aj]volume=1.6,alimiter=limit=0.9[af]`;
const final = path.join(__dirname, `keser-girls-preview-${TAG}${MUSIC ? '-music' : ''}.mp4`);
sh([...ins, '-filter_complex', fc, '-map', '[vf]', '-map', '[af]', '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1', '-preset', 'slow', '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', final]);
console.log('done', final, total.toFixed(1) + 's');
