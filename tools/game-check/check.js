// THE LOOK CHECKS for a Game Kit game (docs/games/GAME-KIT-PLAN.md, section 5). Plays the game in a browser as a made-up boy,
// with the game's own check log on (MD3.check), and measures what the HoS asked for in numbers:
//   sound on time (the rebbe's sound at least 3 s before he reaches the doors), never two voices at once,
//   he can read it (every door letter at least 60 px tall with nothing in front of it for at least 2.5 s before he chooses),
//   looks finished (no plain shape drawn in code on screen), variety (something new at least every 15 s), budget (draw calls, triangles).
// Usage: node tools/game-check/check.js <preview dir> <out dir> [speeds e.g. 1,3] [gates per run, default 8]
// The preview comes from `node tools/midbar-3d/build.js --preview <dir>`. Writes <out>/report.json, report.md and pictures.
const fs = require('fs'), path = require('path');
const RULES = { leadS: 3, readS: 2.5, readPx: 60, chooseS: 0.6, windowS: 6, freshS: 15, calls: 250, tris: 400000 };
const NAMES = { 1: 'Slow', 2: 'Medium', 3: 'Fast' };

function analyse(rep) {
  const out = { gates: [], overlaps: [], shapes: [], fresh: {}, budget: {} }, ev = rep.ev;
  const clips = ev.filter((e) => e.k === 'clip'), says = ev.filter((e) => e.k === 'say');
  rep.gates.forEach((g) => {
    const o = { n: g.n, item: g.item, arrive: g.arrive };
    if (g.clip) { const c = clips.find((x) => x.name === g.clip && x.at >= g.made - 0.2); o.lead = c && g.arrive != null ? +(g.arrive - c.at).toFixed(2) : null; o.soundOk = o.lead != null && o.lead >= RULES.leadS; }
    if (g.arrive != null) { const S = g.samples.filter((s) => s[0] >= g.arrive - RULES.windowS && s[0] <= g.arrive - RULES.chooseS);
      let good = 0; for (let i = 1; i < S.length; i++) if (S[i][1] >= RULES.readPx && !S[i][2]) good += S[i][0] - S[i - 1][0];
      o.readS = +good.toFixed(2); o.readOk = good >= RULES.readS; const last = S[S.length - 1]; o.pxAtChoose = last ? last[1] : null;
      const hid = {}; S.forEach((s) => { if (s[2]) hid[s[2]] = (hid[s[2]] || 0) + 1; }); o.blockedBy = Object.keys(hid); }
    out.gates.push(o); });
  /* two voices at once: recorded sounds with each other, and English lines over a recorded sound */
  const iv = clips.map((c) => ({ a: c.at, b: c.at + c.dur, what: 'sound ' + c.name })).concat(says.map((s) => ({ a: s.t, b: s.t + s.dur, what: 'English "' + s.text + '"' })));
  iv.sort((x, y) => x.a - y.a); for (let i = 0; i < iv.length; i++) for (let j = i + 1; j < iv.length && iv[j].a < iv[i].b; j++) { const ov = Math.min(iv[i].b, iv[j].b) - iv[j].a; if (ov > 0.15 && !(iv[i].what.startsWith('English') && iv[j].what.startsWith('English'))) out.overlaps.push({ t: iv[j].a, s: +ov.toFixed(2), a: iv[i].what, b: iv[j].what }); }
  out.shapes = Object.entries(rep.shapes).sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ shape: k, seconds: n }));
  /* variety: a "new thing" is one not seen in the 30 s before it; the longest stretch with nothing new */
  const t0 = rep.gates.length ? rep.gates[0].made : 0, t1 = Math.max(...rep.gates.map((g) => g.arrive || 0), t0), seen = {}; const fresh = [];
  ev.filter((e) => e.k === 'new').forEach((e) => { if (!(seen[e.what] > e.t - 30)) fresh.push(e); seen[e.what] = e.t; });
  let gap = 0, at = t0, gapAt = t0; fresh.filter((e) => e.t >= t0 && e.t <= t1).concat([{ t: t1 }]).forEach((e) => { if (e.t - at > gap) { gap = e.t - at; gapAt = at; } at = e.t; });
  out.fresh = { list: fresh.map((e) => e.t + ' ' + e.what), longestGap: +gap.toFixed(1), from: +gapAt.toFixed(1), ok: gap <= RULES.freshS, runS: +(t1 - t0).toFixed(1) };
  out.budget = { calls: rep.maxCalls, tris: rep.maxTris, ok: rep.maxCalls <= RULES.calls && rep.maxTris <= RULES.tris };
  const G = out.gates.filter((g) => g.arrive != null);
  out.pass = { sound: G.filter((g) => 'soundOk' in g).every((g) => g.soundOk), voices: !out.overlaps.length, read: G.every((g) => g.readOk), finished: !out.shapes.length, variety: out.fresh.ok, budget: out.budget.ok };
  return out;
}

async function play(dir, outDir, sp, gates) {
  const { chromium } = require('playwright');
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const pg = await b.newPage({ viewport: { width: 1366, height: 768 } }), errs = [];
  pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto('file://' + path.resolve(dir) + '/index.html'); await pg.waitForFunction(() => window.MD3 && MD3.screen() === 'title', null, { timeout: 60000 });
  await pg.evaluate((s) => { MD3.S.p.sp = s; MD3.S.p.hp = 9; }, sp);
  await pg.click('[data-m3="play"]');
  for (let i = 0; i < 14; i++) { const s = await pg.evaluate(() => MD3.screen()); if (s === 'run') break; const b2 = await pg.$('[data-m3="howgo"],[data-m3="next"],[data-m3="story"],[data-m3="place"]'); if (b2) await b2.click(); await pg.waitForTimeout(900); }
  await pg.evaluate(() => { MD3.check(true); MD3.fixed(true, 2); MD3.auto(true, 'RRWRRRRRRRRRRR'); });
  const shots = []; let next = 0;
  for (let k = 0; k < 2400; k++) { await pg.waitForTimeout(400);
    const st = await pg.evaluate(() => ({ t: MD3.R.t, n: MD3.RC ? MD3.RC.n : -1, s: MD3.screen() }));
    if (st.t >= next) { const f = 'sp' + sp + '-' + String(shots.length).padStart(2, '0') + '.jpg'; await pg.screenshot({ path: path.join(outDir, f), type: 'jpeg', quality: 70 }); shots.push({ t: +st.t.toFixed(1), f }); next = st.t + 5; }
    if (st.n >= gates || st.s !== 'run') break; }
  const rep = await pg.evaluate(() => MD3.ckReport()); await b.close();
  return { rep, shots, errs };
}

(async () => {
  const [dir, outDir, sps = '1,3', gates = '8'] = process.argv.slice(2); fs.mkdirSync(outDir, { recursive: true });
  const all = {};
  for (const sp of sps.split(',').map(Number)) { const r = await play(dir, outDir, sp, +gates); const a = analyse(r.rep); all[NAMES[sp]] = Object.assign(a, { shots: r.shots, errors: r.errs });
    fs.writeFileSync(path.join(outDir, 'log-' + sp + '.json'), JSON.stringify(r.rep)); console.log(NAMES[sp], JSON.stringify(a.pass)); }
  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(all, null, 1));
  /* the report in plain words */
  const L = ['# Look checks: ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC', ''];
  Object.entries(all).forEach(([nm, a]) => {
    L.push('## Speed: ' + nm, '', '| Check | Result |', '|---|---|');
    const yes = (b) => (b ? 'PASS' : '**FAIL**');
    const G = a.gates.filter((g) => g.arrive != null), lead = G.filter((g) => g.lead != null).map((g) => g.lead);
    L.push('| Sound on time (≥ ' + RULES.leadS + ' s before the doors) | ' + yes(a.pass.sound) + (lead.length ? ': shortest ' + Math.min(...lead) + ' s' : '') + ' |');
    L.push('| Never two voices at once | ' + yes(a.pass.voices) + (a.overlaps.length ? ': ' + a.overlaps.length + ' times' : '') + ' |');
    L.push('| He can read it (≥ ' + RULES.readPx + ' px, clear, ≥ ' + RULES.readS + ' s) | ' + yes(a.pass.read) + ': ' + G.filter((g) => !g.readOk).length + ' of ' + G.length + ' gates too short |');
    L.push('| Looks finished (no plain code shapes) | ' + yes(a.pass.finished) + (a.shapes.length ? ': ' + a.shapes.length + ' kinds on screen' : '') + ' |');
    L.push('| Something new every ' + RULES.freshS + ' s | ' + yes(a.pass.variety) + ': longest stretch ' + a.fresh.longestGap + ' s (from ' + a.fresh.from + ' s) |');
    L.push('| Budget (≤ ' + RULES.calls + ' draw calls, ≤ ' + RULES.tris / 1000 + 'k triangles) | ' + yes(a.pass.budget) + ': ' + a.budget.calls + ' calls, ' + Math.round(a.budget.tris / 1000) + 'k triangles |', '');
    L.push('Gates: ' + G.map((g) => '#' + g.n + ' sound ' + (g.lead == null ? '-' : g.lead + ' s') + ', readable ' + g.readS + ' s' + (g.blockedBy.length ? ' (in front: ' + g.blockedBy.join(', ') + ')' : '')).join('; '), '');
    if (a.overlaps.length) L.push('Voices at once: ' + a.overlaps.slice(0, 8).map((o) => o.t + ' s: ' + o.a + ' + ' + o.b).join('; '), '');
    if (a.shapes.length) L.push('Plain code shapes on screen (shape #colour: seconds seen): ' + a.shapes.slice(0, 25).map((s) => s.shape + ': ' + s.seconds).join(', '), '');
    L.push('New things: ' + a.fresh.list.join(', '), '');
    if (a.errors.length) L.push('Page errors: ' + a.errors.slice(0, 5).join(' | '), '');
  });
  fs.writeFileSync(path.join(outDir, 'report.md'), L.join('\n') + '\n'); console.log('report: ' + path.join(outDir, 'report.md'));
})();
