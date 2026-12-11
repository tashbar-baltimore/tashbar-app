// Puts the filmed scenes together: node assemble.js tall|wide [music.mp3]
const fs = require('fs'), path = require('path'), cp = require('child_process');
const TAG = process.argv[2] || 'tall', MUSIC = process.argv[3] || null;
const SIZE = TAG === 'tall' ? [1080, 1920] : [1920, 1080];
const RAW = path.join(__dirname, 'raw', TAG), WORK = path.join(__dirname, 'work', TAG); fs.mkdirSync(WORK, { recursive: true });
// [scene, from, to] in seconds inside each filmed scene
const PLAN = [['title', 0, 2.7], ['signin', 0.1, 3.6], ['world', 0.2, 3.9], ['chumash', 0.3, 4.2], ['rashi', 0.2, 3.9], ['gematria', 0.2, 5.4], ['timeline', 0.1, 99], ['room', 0, 5.3], ['houses', 0, 2.9], ['end', 0, 3.2]];
const XF = 0.35, FPS = 30;
const sh = (args) => { const r = cp.spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' }); if (r.status) throw new Error('ffmpeg failed'); };
const parts = [];
for (const [name, from, to0] of PLAN) {
  const dir = path.join(RAW, name), M = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json')));
  const len = (M.t1 - M.t0) / 1000, to = Math.min(to0, len), dur = to - from;
  // frames held until the next one arrives
  let list = 'ffconcat version 1.0\n'; const fr = M.frames, start = M.t0 + from * 1000, end = M.t0 + to * 1000;
  let first = fr.findIndex(t => t > start); if (first < 0) first = fr.length - 1; first = Math.max(0, first - 1);
  for (let i = first; i < fr.length; i++) { const a = Math.max(fr[i], start), b = Math.min(i + 1 < fr.length ? fr[i + 1] : end, end); if (b <= a) { if (fr[i] >= end) break; continue; }
    list += `file f${String(i).padStart(5, '0')}.jpg\nduration ${((b - a) / 1000).toFixed(4)}\n`; }
  const lastI = fr.length - 1; list += `file f${String(Math.min(lastI, fr.findIndex(t => t >= end) < 0 ? lastI : fr.findIndex(t => t >= end))).padStart(5, '0')}.jpg\n`;
  fs.writeFileSync(path.join(dir, 'list.txt'), list);
  // the app's chimes from this scene, placed at the moment they rang
  const aud = M.audio.map((t, i) => ({ f: path.join(dir, 'a' + i + '.webm'), off: (t - start) / 1000 }));
  const out = path.join(WORK, name + '.mp4');
  const inputs = ['-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt')]; let fc, base = 1;
  if (M.cap) { const appH = Math.round(SIZE[1] * M.h / (TAG === 'tall' ? 768 : 720));
    inputs.push('-loop', '1', '-t', dur.toFixed(3), '-i', path.join(WORK, 'band.png'), '-loop', '1', '-t', dur.toFixed(3), '-i', path.join(WORK, 'cap-' + name + '.png')); base = 3;
    fc = `[0:v]scale=${SIZE[0]}:${appH}:flags=lanczos,fps=${FPS},trim=duration=${dur.toFixed(3)},setpts=PTS-STARTPTS[app];color=c=0x1C0E3C:s=${SIZE[0]}x${SIZE[1]}:r=${FPS}:d=${dur.toFixed(3)}[bg0];[bg0][app]overlay=0:0[b1];[1:v]format=rgba[band];[b1][band]overlay=0:0:shortest=1[b2];[2:v]format=rgba,fade=t=in:st=0.12:d=0.45:alpha=1[cap];[b2][cap]overlay=0:0:shortest=1,format=yuv420p[v];`; }
  else fc = `[0:v]scale=${SIZE[0]}:${SIZE[1]}:flags=lanczos,fps=${FPS},trim=duration=${dur.toFixed(3)},setpts=PTS-STARTPTS,format=yuv420p[v];`;
  const al = []; aud.forEach((a, i) => { inputs.push('-i', a.f); const k = i + base;
    fc += a.off >= 0 ? `[${k}:a]aresample=48000,adelay=${Math.round(a.off * 1000)}:all=1[a${k}];` : `[${k}:a]aresample=48000,atrim=start=${(-a.off).toFixed(3)},asetpts=PTS-STARTPTS[a${k}];`; al.push(`[a${k}]`); });
  fc += al.length ? `${al.join('')}amix=inputs=${al.length}:normalize=0,apad,atrim=duration=${dur.toFixed(3)}[a]` : `anullsrc=r=48000:cl=stereo,atrim=duration=${dur.toFixed(3)}[a]`;
  sh([...inputs, '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-c:a', 'pcm_s16le', '-ac', '2', '-ar', '48000', out.replace('.mp4', '.mov')]);
  parts.push({ f: out.replace('.mp4', '.mov'), dur });
  console.log(name, dur.toFixed(2) + 's', aud.length + ' sounds');
}
// join them with soft cross-fades
const ins = []; parts.forEach(p => ins.push('-i', p.f));
let fc = '', vPrev = '[0:v]', aPrev = '[0:a]', t = parts[0].dur;
for (let i = 1; i < parts.length; i++) { const vo = i === parts.length - 1 ? '[vj]' : `[v${i}]`, ao = i === parts.length - 1 ? '[aj]' : `[a${i}]`;
  fc += `${vPrev}[${i}:v]xfade=transition=fade:duration=${XF}:offset=${(t - XF).toFixed(3)}${vo};${aPrev}[${i}:a]acrossfade=d=${XF}${ao};`; vPrev = vo; aPrev = ao; t += parts[i].dur - XF; }
const total = t;
fc += `[vj]fade=t=in:st=0:d=0.4,fade=t=out:st=${(total - 0.6).toFixed(3)}:d=0.6[vf];`;
const mi = parts.length;
if (MUSIC) { ins.push('-i', MUSIC);
  // music under the chimes: chimes stay clear, music a little lower, fades in and out
  fc += `[${mi}:a]aresample=48000,atrim=duration=${total.toFixed(3)},afade=t=in:d=0.8,afade=t=out:st=${(total - 1.6).toFixed(3)}:d=1.6,volume=0.55[m];[aj]volume=1.6[ch];[ch][m]amix=inputs=2:normalize=0,alimiter=limit=0.9[af]`;
} else fc += `[aj]volume=1.6,alimiter=limit=0.9[af]`;
const final = path.join(__dirname, `keser-girls-preview-${TAG}${MUSIC ? '-music' : ''}.mp4`);
sh([...ins, '-filter_complex', fc, '-map', '[vf]', '-map', '[af]', '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1', '-preset', 'slow', '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', final]);
console.log('done', final, total.toFixed(1) + 's');
