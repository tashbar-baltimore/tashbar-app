/* Sky Command proof 12: the sound controls, by real keys and clicks (emulated Chromium, headless audio device; nobody listens).
   For Valley Post and Island Relief, with the SKY-AUDIO-1 procedural preview set and with ?sndset=library:
   1. nothing heard before his first key: after the page has loaded and waited 3 s the context is made but suspended and every file is
      already decoded (proof 13, REV-SKY-AV SHOULD-4: the first takeoff and ring are not silent while files load);
   2. the first key starts it: running, 3 loops, the set named, every preview file loaded (none 404);
   3. pause (P) suspends all sound; Go on resumes it;
   4. Sound: off on the pause screen sets the master volume to 0 and is kept after a reload; Sound: on brings it back.
   node sound-controls.js <base url> */
const { chromium } = require('playwright');
const [base] = process.argv.slice(2);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] }); const out = [];
  for (const game of ['valley', 'relief']) for (const set of ['', 'library']) {
    const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } }), p = await ctx.newPage(), bad = [], errs = [];
    p.on('response', (r) => { if (/\.mp3$/.test(r.url()) && r.status() >= 400) bad.push(r.status() + ' ' + r.url().split('/').pop()); }); p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    const url = base + '/lab/sky1/' + game + '.html?level=2&n=6' + (set ? '&sndset=' + set : '');
    await p.goto(url); await p.waitForFunction(() => window.__models && window.__aud, null, { timeout: 90000 }); await p.waitForTimeout(3000);
    const before = await p.evaluate(() => ({ running: window.__aud.running(), state: window.__aud.state(), preloaded: window.__aud.preloaded ? window.__aud.preloaded() : 0, files: window.__aud.loaded().length }));
    await p.keyboard.press('Enter'); await p.waitForTimeout(5000);
    const started = await p.evaluate(() => ({ running: window.__aud.running(), state: window.__aud.state(), loops: window.__aud.stats.loops, set: window.__aud.set, gain: window.__aud.gain(), events: window.__aud.log.map((x) => x.e) }));
    await p.keyboard.press('KeyP'); await p.waitForTimeout(600); const paused = await p.evaluate(() => window.__aud.state());
    await p.click('#sndB'); await p.waitForTimeout(200); const off = await p.evaluate(() => ({ gain: window.__aud.gain(), muted: window.__aud.muted(), label: document.getElementById('sndB').textContent, kept: localStorage.getItem('sky-mute') }));
    await p.click('#goon'); await p.waitForTimeout(600); const resumed = await p.evaluate(() => window.__aud.state());
    await p.reload(); await p.waitForFunction(() => window.__models && window.__aud, null, { timeout: 90000 }); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
    const afterReload = await p.evaluate(() => ({ muted: window.__aud.muted(), gain: window.__aud.gain() }));
    await p.keyboard.press('KeyP'); await p.waitForTimeout(400); await p.click('#sndB'); await p.waitForTimeout(200); const on = await p.evaluate(() => ({ gain: window.__aud.gain(), muted: window.__aud.muted() })); await p.click('#goon');
    const ok = !before.running && /suspended/.test(before.state) && before.preloaded >= 10 && before.preloaded === before.files && started.running && started.state === 'running' && started.loops === 3 && started.set === (set ? 'library' : 'procedural-preview') && paused === 'suspended' && off.gain === 0 && off.muted && off.kept === '1' && resumed === 'running' && afterReload.muted && afterReload.gain === 0 && !on.muted && on.gain > 0 && !bad.length && !errs.length;
    out.push({ game, set: set || 'preview(default)', ok, before, started: { ...started, events: started.events.slice(0, 6) }, paused, off, resumed, afterReload, on, bad, errs });
    await ctx.close(); }
  await b.close(); console.log(JSON.stringify({ ok: out.every((r) => r.ok), runs: out })); process.exit(out.every((r) => r.ok) ? 0 : 1); })();
