/* Sky Command proof 13: what really reached the speakers (REV-SKY-AV asked for the audio graph, not the game's own log). Needs audprobe.js
   as an init script. In the page: for each judged drop and each takeoff / ring / approach event, a real AudioBufferSourceNode.start
   within 60 ms; peaks over full scale; the approach cue's loudness lift (RMS 0.1-0.9 s after over 0.8 s before). */
module.exports = (p) => p.evaluate(() => {
  const P = window.__ap; if (!P) return null;
  const near = (t) => P.starts.filter((s) => !s.loop && s.t >= t - 5 && s.t <= t + 60);
  const rms = (a, b) => { const x = P.lvl.filter((l) => l[0] >= a && l[0] < b && l[3] === 'r'); return x.length ? Math.sqrt(x.reduce((s, l) => s + l[1] * l[1], 0) / x.length) : null; };
  const by = (n) => P.ev.filter((e) => e.e === n);
  const judged = P.ev.filter((e) => e.e === 'right' || e.e === 'miss');
  const first = (n) => { const e = by(n)[0]; return e ? { at: +(e.t / 1000).toFixed(1), realStart: near(e.t).map((s) => s.f) } : null; };
  const lift = by('approach').map((e) => { const a = rms(e.t + 100, e.t + 900), b = rms(e.t - 800, e.t); return a && b ? +(a / b).toFixed(2) : null; }).filter((x) => x != null);
  const peaks = P.lvl.filter((l) => l[2] > 1.0), pk = P.lvl.reduce((m, l) => Math.max(m, l[2]), 0);
  return { realStarts: P.starts.length, loops: P.starts.filter((s) => s.loop).map((s) => s.f), judgedWithRealStart: judged.filter((e) => near(e.t).length).length + ' of ' + judged.length,
    firstTakeoff: first('takeoff'), firstRing: first('ring'), firstTouchdown: first('touchdown'),
    approach: { n: lift.length, liftMin: lift.length ? Math.min(...lift) : null, liftMedian: lift.length ? lift.slice().sort((a, b) => a - b)[lift.length >> 1] : null },
    peakMax: +pk.toFixed(3), samplesOverFullScale: peaks.length, samples: P.lvl.length, fetchFails: P.fails };
});
