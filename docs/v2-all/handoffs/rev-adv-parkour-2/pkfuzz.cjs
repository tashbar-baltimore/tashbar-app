// 3CC fuzz of parkour bank.js at db9ec23: every high/low line names a true move; word counts; door slip mix
const fs = require('fs'); global.window = {}; eval(fs.readFileSync(process.argv[2], 'utf8')); const B = window.PARKOURBANK; const M_ = '\u2212';
let lines = 0, bad = [], maxW = 0, longest = '', doorKinds = {}, doorsN = 0, pos = [0, 0, 0], countPairs = 0, items = 0;
const num = (s) => +s.replace(M_, '-');
for (const id of ['R', 'U', 'F']) for (let seed = 1; seed <= 3000; seed++) { const d = B.deal(id, seed);
  for (const it of [...d.lift, ...d.run, ...d.zip]) { items++; const lim = d.M.lim;
    for (let v = -2 * lim - 5; v <= 2 * lim + 5; v++) { if (v === it.ans) continue; const j = B.judge(it, v); if (j.slip !== 'high' && j.slip !== 'low') continue; lines++;
      const w = j.why.split(/\s+/).length; if (w > maxW) { maxW = w; longest = j.why; }
      if ((j.slip === 'high') !== (v > it.ans)) bad.push(['dir', it.q, v, j.why]);
      if (it.kind === 'chg') { if (!/Change = end . start\./.test(j.why)) bad.push(['chg', it.q, v, j.why]); continue; }
      const m = j.why.match(/From (\S+), go (up|down) (\d+)\.$/); if (!m) { bad.push(['nomove', it.q, v, j.why]); continue; }
      const a = num(m[1]), mv = (m[2] === 'up' ? 1 : -1) * +m[3]; if (a !== it.a || a + mv !== it.ans) bad.push(['math', it.q, it.ans, j.why]); }
    if (it.doors) { doorsN++; const sl = B.slips(it); const ws = it.doors.filter((x) => x !== it.ans).map((x) => { const s = sl.find((o) => o[0] === x); return s ? s[1] : 'none'; });
      ws.forEach((k) => doorKinds[k] = (doorKinds[k] || 0) + 1); if (ws.every((k) => k === 'count')) countPairs++; pos[it.doors.indexOf(it.ans)]++; } } }
const tot = Object.values(doorKinds).reduce((a, b) => a + b, 0);
console.log(JSON.stringify({ items, highLowLines: lines, bad: bad.length, badSample: bad.slice(0, 5), maxWords: maxW, longest, doorsN, wrongDoorKinds: Object.fromEntries(Object.entries(doorKinds).map(([k, v]) => [k, (100 * v / tot).toFixed(1) + '%'])), twoCountDoors: countPairs, ansPlace: pos.map((p) => (100 * p / doorsN).toFixed(1) + '%') }, null, 1));
