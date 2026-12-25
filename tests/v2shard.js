/* tests/v2shard.js: the 2.0 tests (v2/tests/*.js) in small shards, each shard on its own fresh GitHub machine (candidate; Dot 2026-12-24 09:00 ET).
   Why: tests/run.js ran ALL 169 2.0 tests in each of its 3 parts, one after another in one browser; every part filled GitHub's disk at
   about 22-25 minutes and the logs were lost (runs 51564429903, 51570004467, 51574669431, 51584487696).
   V2SHARD=k/N: this shard runs the files whose place in the sorted list is k-1, k-1+N, k-1+2N, ...; the N shards together run every file
   exactly once (nothing skipped, nothing changed); g2-math-pv.js (every lesson) is shared out by lesson instead (SPLIT). Each test runs alone in its own process with its own browser, its name is printed when it
   starts and ends, it has a time limit (V2TEST_MIN, 70 minutes: yard.js and k-numbers-games.js take about 40-50 on GitHub), and the temp folders it made are removed after it. Exit 1 on any FAIL.
   Run one shard: V2SHARD=3/12 node tests/v2shard.js   ·   list the shards only: V2SHARD=list node tests/v2shard.js */
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..'), V2T = path.join(R, 'v2', 'tests');
const all = fs.existsSync(V2T) ? fs.readdirSync(V2T).filter(x => x.endsWith('.js')).sort() : [];
const S = process.env.V2SHARD || '1/1', LIMIT = Number(process.env.V2TEST_MIN || 70) * 60000;
/* g2-math-pv.js plays EVERY lesson (772) at both sizes, about 3.5 hours on one machine: instead of one shard, every shard plays its own
   share of its lessons (G2ONLY, which the test already reads), round-robin over the test's own LESSONS list; the shares cover every lesson once. */
const SPLIT = { 'g2-math-pv.js': { env: 'G2ONLY', items: (() => { try { const s = fs.readFileSync(path.join(V2T, 'g2-math-pv.js'), 'utf8'), m = /const LESSONS = \[([\s\S]*?)\];\n/.exec(s);
  return m ? [...m[1].matchAll(/page: '([^']+)'/g)].map(x => x[1]) : []; } catch (e) { return []; } })() },
  /* FIX-SWITCH-YARD-TEST 969834b6f: its 50 browser parts (1366 line, G6 tapping, each 390 line) shared out, one at a time in a share */
  'switch-yard.js': { env: 'SWONLY', items: (() => { try { return require(path.join(V2T, 'switch-yard.js')).PARTS; } catch (e) { return []; } })() },
  'k-abc-paths.js': { env: 'KPATHONLY', items: (() => { try { return require(path.join(V2T, 'k-abc-paths.js')).PARTS; } catch (e) { return []; } })() },
  /* k-numbers-games.js: its 106 games shared out (run 8: did not end in 70 min whole; run 7 took 56). KNUM_ONLY is the test's own game list filter. */
  'k-numbers-games.js': { env: 'KNUM_ONLY', items: (() => { try { const w = {}; new Function('window', fs.readFileSync(path.join(V2T, '..', 'app', 'k-numbers', 'units.js'), 'utf8'))(w); return [].concat(...w.NK_UNITS.map(u => u.stops)).filter(s => s[1] !== 'peek.html').map(s => s[1]); } catch (e) { return []; } })() }};   /* run 7: 70+ min whole; its doors shared out (FIX-KABC-PATHS-SPLIT) */
/* NOT A TEST (named, with the reason; COORD 2026-12-24): a file here runs as a script when loaded and exports no test, so it can never pass or fail.
   It is left out only while it really has no module.exports; once it exports a test it runs like every other file. Every shard prints this list. */
const NOTEST = { 'math-status.js': 'a status writer, not a test: it rewrites docs/v2-math/STATUS.json and STATUS.md and never reports a pass or a fail (run by hand: node v2/tests/math-status.js); its lesson plays are g2-math-pv.js, which every shard runs' };
const notest = all.filter(f => NOTEST[f] && !/module\.exports\s*=/.test(fs.readFileSync(path.join(V2T, f), 'utf8')));
const whole = all.filter(f => !SPLIT[f] && !notest.includes(f));
/* balanced by time (tests/v2shard-times.json, measured on GitHub): longest file first onto the shard with the least time so far; the same
   list and n always give the same shards, and every file lands on exactly one. A file not in the table counts as 300 s. */
const TIMES = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'v2shard-times.json'), 'utf8')).times || {}; } catch (e) { return {}; } })();
const plan = n => { const load = Array(n).fill(0), out = Array.from({ length: n }, () => []), t = f => TIMES[f] || 300;
  whole.slice().sort((a, b) => t(b) - t(a) || (a < b ? -1 : 1)).forEach(f => { let j = 0; for (let i = 1; i < n; i++) if (load[i] < load[j]) j = i; out[j].push(f); load[j] += t(f); });
  return out.map(x => x.sort()); };
const pick = (k, n) => plan(n)[k - 1].concat(all.filter(f => SPLIT[f]));
const slice = (f, k, n) => SPLIT[f].items.filter((x, i) => i % n === k - 1);
if (S === 'list') for (const f of notest) console.log('NOT A TEST (not run, named): ' + f + ': ' + NOTEST[f]);
if (S === 'list') { const n = Number(process.env.V2N || 12); for (let k = 1; k <= n; k++) console.log('shard ' + k + '/' + n + ': ' + pick(k, n).map(f => SPLIT[f] ? f + '[' + slice(f, k, n).length + ' of ' + SPLIT[f].items.length + ']' : f).join(' ')); process.exit(0); }
for (const f in SPLIT) if (all.includes(f) && !SPLIT[f].items.length) { console.log('FAIL  could not read the lesson list of ' + f + ' to share it out'); process.exit(1); }
const m = /^(\d+)\/(\d+)$/.exec(S), k = m ? +m[1] : 0, n = m ? +m[2] : 0;
if (!(n >= 1 && k >= 1 && k <= n)) { console.log('FAIL  V2SHARD must look like 3/12 (got "' + S + '")'); process.exit(1); }
const mine = pick(k, n);
console.log('2.0 tests shard ' + k + '/' + n + ': ' + mine.length + ' of ' + all.length + ' files: ' + mine.map(f => SPLIT[f] ? f + ' (its share: ' + slice(f, k, n).length + ' of ' + SPLIT[f].items.length + ' lessons)' : f).join(' '));

/* one test, alone: a child process launches the browser, runs the test, prints one JSON line */
const CHILD = `const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let r;
try{r=await require(process.argv[1])(b);}catch(e){r={fails:['crashed: '+String(e&&e.stack||e).slice(0,400)],oks:[]};}
await b.close().catch(()=>{});process.stdout.write('\\n@@V2RESULT '+JSON.stringify({fails:r.fails||[],oks:r.oks||[]})+'\\n');process.exit(0);})();`;
const fails = [], times = [];
const free = () => { try { const st = fs.statfsSync('/'); return (st.bavail * st.bsize / 1e9).toFixed(1); } catch (e) { return '?'; } };
for (const f of notest) console.log('NOT A TEST (not run, named): ' + f + ': ' + NOTEST[f]);
for (const f of mine) {
  const TMP = os.tmpdir(), had = new Set(fs.readdirSync(TMP)), t0 = Date.now();
  console.log('::group::2.0 test ' + f); console.log('start ' + f + ' (' + free() + ' GB free)');
  const env = Object.assign({}, process.env); if (SPLIT[f]) { env[SPLIT[f].env] = slice(f, k, n).join(','); console.log('its share (' + SPLIT[f].env + '): ' + env[SPLIT[f].env]); }
  const r = cp.spawnSync(process.execPath, ['-e', CHILD, path.join(V2T, f)], { cwd: R, env, encoding: 'utf8', timeout: SPLIT[f] ? Math.max(LIMIT, 45 * 60000) : LIMIT, killSignal: 'SIGKILL', maxBuffer: 64 << 20 });
  const out = String(r.stdout || ''), line = out.split('\n').find(l => l.startsWith('@@V2RESULT ')), s = Math.round((Date.now() - t0) / 1000);
  const own = out.split('\n').filter(l => l && !l.startsWith('@@V2RESULT ')); if (own.length) console.log(own.slice(-40).join('\n'));
  if (r.stderr) console.log(String(r.stderr).split('\n').slice(-15).join('\n'));
  let res = null; try { res = line && JSON.parse(line.slice(11)); } catch (e) {}
  if (!res) { const why = r.error && r.error.code === 'ETIMEDOUT' || r.signal === 'SIGKILL' ? 'did not end in ' + ((SPLIT[f] ? Math.max(LIMIT, 45 * 60000) : LIMIT) / 60000) + ' minutes (stopped)' : 'ended without a result (exit ' + r.status + (r.signal ? ', ' + r.signal : '') + ')';
    res = { fails: ['2.0 test ' + f + ' ' + why], oks: [] }; }
  res.oks.forEach(x => console.log('ok    ' + x)); res.fails.forEach(x => { console.log('FAIL  ' + x); fails.push(f + ': ' + x); });
  /* the temp folders this test made (a whole-site build is about 315 MB); Playwright's own folders stay */
  for (const d of fs.readdirSync(TMP)) if (!had.has(d) && !/^playwright/i.test(d)) { try { if (fs.statSync(path.join(TMP, d)).isDirectory()) fs.rmSync(path.join(TMP, d), { recursive: true, force: true }); } catch (e) {} }
  console.log('end   ' + f + ': ' + (res.fails.length ? res.fails.length + ' FAIL' : 'pass') + ', ' + res.oks.length + ' ok, ' + s + ' s (' + free() + ' GB free)'); console.log('::endgroup::');
  times.push([s, f, res.fails.length]);
}
console.log('\nshard ' + k + '/' + n + ' summary: ' + times.map(([s, f, x]) => f + ' ' + s + 's' + (x ? ' FAIL' : '')).join(' · '));
if (fails.length) { console.log('\n' + fails.length + ' FAIL in shard ' + k + '/' + n + ':\n' + fails.map(x => 'FAIL  ' + x).join('\n')); process.exit(1); }
console.log('shard ' + k + '/' + n + ': all ' + mine.length + ' 2.0 test files pass'); process.exit(0);
