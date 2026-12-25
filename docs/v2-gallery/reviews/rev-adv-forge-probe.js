/* REV-ADV-FORGE probe (reviewer session_01T5wrcksQfsfWNhLYhMvfid). Serve a 2.0 build of a1cae2c93 on 127.0.0.1:8766 (python3 -m http.server 8766 -d <V2_OUT>), run with node.
   Plays a Chapter 2 stamp order with real keys at 1366x768 (set the viewport to 390x844 for the phone): takes the order, goes to the anvil, types the parts joined minus one letter, screenshots the bar, Esc pauses.
   Bank part (no browser): node -e the second block below. */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1366, height: 768 } });
  const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto('http://127.0.0.1:8766/games/forge/index.html');
  await pg.waitForFunction(() => window.__forge && window.__forge.W, null, { timeout: 90000 });
  await pg.evaluate(() => { window.__forge.manual(true); window.__forge.begin(2); window.__forge.step(3); });
  const s0 = await pg.evaluate(() => window.__forge.state());
  console.log('mode', s0.mode, 'jobs', JSON.stringify(s0.jobs.map(j => j && [j.kind, j.word])));
  const j = s0.jobs.findIndex(x => x && x.kind === 'stamp');
  await pg.evaluate((j) => { const C = window.__forge, s = C.state(); C.me.x = s.jobs[j].x; C.me.z = s.jobs[j].z; C.step(1.5); }, j);
  for (let k = 0; k < 6; k++) { const s = await pg.evaluate(() => window.__forge.state()); if (s.job) break; await pg.keyboard.press('Enter'); await pg.evaluate(() => window.__forge.step(0.6)); }
  let s = await pg.evaluate(() => window.__forge.state()); console.log('job', s.job && s.job.word, s.mode, s.lastLine);
  await pg.evaluate(() => { const C = window.__forge, s = C.state(); C.me.x = s.anvil.x; C.me.z = s.anvil.z; C.step(1.5); });
  for (let k = 0; k < 4; k++) { s = await pg.evaluate(() => window.__forge.state()); if (s.mode === 'stamp') break; await pg.keyboard.press('Enter'); await pg.evaluate(() => window.__forge.step(0.8)); }
  s = await pg.evaluate(() => window.__forge.state()); console.log('mode now', s.mode, s.job && s.job.parts.map(p => p.t).join('+'));
  const naive = s.job.parts.map(p => p.t).join('');
  await pg.keyboard.type(naive.slice(0, Math.min(naive.length, s.job.word.length) - 1), { delay: 30 });
  await pg.evaluate(() => window.__forge.step(0.5));
  await pg.screenshot({ path: '/tmp/claude-0/s/821971106108/rv/stamp-typing.png' });
  await pg.keyboard.press('Escape'); await pg.evaluate(() => window.__forge.step(0.5));
  s = await pg.evaluate(() => window.__forge.state()); console.log('paused after Esc', s.paused);
  console.log('errors', errs.length ? errs : 'none'); await b.close();
})();
/* bank probe:
global.window={};require('./v2/app/games/forge/bank.js');const B=window.FORGEBANK;
for(let s=1;s<4000;s++){B.round(3,s);const o=B.make(3,'build');if(/inspect/.test(o.word))console.log(o.word,o.how[1]);}   // "in = not, spect = look"
for(const c of B.CH)for(const o of (c.set.stamp||[])){const naive=o.parts.map(p=>p.t).join(''),slip=o.word.replace(/(.)\1/,'$1');
  if(naive.length!==o.word.length||slip!==o.word)console.log(o.word,'slots',o.word.length,'joined',naive.length,'slip',slip.length);}   // 12 of 25
*/
