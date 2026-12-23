/* The Keser website (M. Heinemann 2026-12-02: "i want to create a website for keser using the app so that they match and look the same"), at /school/:
   builds, is served like the real site, opens at Chromebook (1366x768) and phone size with no errors, fits the screen, stands in the same Keser
   Academy hall as the app; the entrance (doors and Enter, or Skip) plays once per visit; then the round hall: ten places turn (arrows, dots),
   tapping each place opens its room with every picture, Back to the hall brings her out, Our Girls opens the app, every menu word opens a room,
   the calendar is kept with the site, outside links are https and open in a new tab, and the phone menu opens and closes. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.txt': 'text/plain', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.pdf': 'application/pdf', '.woff2': 'font/woff2' };
module.exports = async (browser) => {
  const fails = [], oks = [], out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-s-'));
  cp.execFileSync(process.execPath, [path.join(__dirname, '..', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = 'http://127.0.0.1:' + srv.address().port + '/school/';
  const shots = path.join(__dirname, '..', '..', 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  const bad = (n, m) => fails.push('Keser website (' + n + '): ' + m);
  try {
    if (!fs.existsSync(path.join(out, 'school', 'keser-calendar-2026-27.pdf'))) bad('build', 'the 2026-27 calendar is not kept with the site');
    for (const [name, w, h] of [['chromebook', 1366, 768], ['phone', 390, 800]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h } }), pg = await ctx.newPage(), errs = [];
      pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      pg.on('requestfailed', q => { if (q.url().startsWith('http://127.0.0.1')) errs.push('could not load ' + q.url()); });
      await pg.route(u => !String(u).startsWith('http://127.0.0.1'), r => r.abort());   /* never reach the real outside sites from a test */
      await pg.goto(url); await pg.waitForTimeout(1200);
      /* THE ENTRANCE (M. Heinemann 2026-12-02): the doors show first; Open the doors (Chromebook) or Skip (phone) brings her in */
      const ent = await pg.evaluate(() => { const e = document.getElementById('entrance'), r = e && e.getBoundingClientRect();
        return { up: !!(e && r.width >= innerWidth - 1 && getComputedStyle(e).visibility !== 'hidden'), doors: document.querySelectorAll('#entrance .ent-door').length, locked: document.documentElement.classList.contains('ent-lock') }; });
      if (!ent.up || ent.doors !== 2) bad(name, 'the entrance with its two doors does not show first');
      if (!ent.locked) bad(name, 'the website can be scrolled behind the entrance');
      await pg.screenshot({ path: path.join(shots, 'keser-school-' + name + '-entrance.png') });
      if (!/Enter/.test(await pg.locator('#ent-open').textContent())) bad(name, 'the entrance button does not say Enter');
      if (name === 'chromebook') { await pg.click('#ent-open'); await pg.waitForTimeout(900); await pg.screenshot({ path: path.join(shots, 'keser-school-chromebook-doors-open.png') }); await pg.waitForTimeout(2200); }
      else { await pg.click('#ent-skip'); await pg.waitForTimeout(1300); }
      const after = await pg.evaluate(() => ({ gone: !document.getElementById('entrance'), locked: document.documentElement.classList.contains('ent-lock') }));
      if (!after.gone || after.locked) bad(name, (name === 'chromebook' ? 'Enter' : 'Skip') + ' does not bring her into the website');
      await pg.reload(); await pg.waitForTimeout(600);
      if (await pg.evaluate(() => !!document.getElementById('entrance'))) bad(name, 'the entrance plays again on the same visit');
      /* THE HALL (M. Heinemann 2026-12-02): the places turn around her; tapping one walks her into its room; Back to the hall brings her out */
      await pg.waitForTimeout(400);
      const hv = await pg.evaluate(() => ({ places: [...document.querySelectorAll('#ring .place')].map(p => p.getAttribute('href')), front: (document.querySelector('.place.front') || {}).getAttribute && document.querySelector('.place.front').getAttribute('href'),
        dots: document.querySelectorAll('#dots button').length, girls: document.getElementById('door-girls') && document.getElementById('door-girls').getAttribute('href') }));
      if (hv.places.length !== 10) bad(name, 'the hall has ' + hv.places.length + ' places, not 10');
      if (hv.dots !== hv.places.length) bad(name, 'there is not one jewel dot per place');
      if (hv.girls !== '/') bad(name, 'Our Girls does not open the Keser Girls app');
      ['#about', '#philosophy', '#academics', '#judaic', '#life', '#team', '#admissions', '#families', '#contact'].forEach(h => { if (!hv.places.includes(h)) bad(name, 'no place in the hall leads to ' + h); });
      const f0 = await pg.evaluate(() => document.querySelector('.place.front').getAttribute('href'));
      await pg.click('#turn-r'); await pg.waitForTimeout(1100);
      const f1 = await pg.evaluate(() => document.querySelector('.place.front').getAttribute('href'));
      if (f0 === f1) bad(name, 'the arrow does not turn the hall');
      await pg.screenshot({ path: path.join(shots, 'keser-school-' + name + '.png') });
      /* walk into every room by tapping its place (each one turned to the front first) */
      const roomsSeen = [];
      for (let k = 0; k < 9; k++) {
        const href = ['#about', '#philosophy', '#academics', '#judaic', '#life', '#team', '#admissions', '#families', '#contact'][k];
        await pg.evaluate(h => { const p = [...document.querySelectorAll('#ring .place')].findIndex(x => x.getAttribute('href') === h); document.querySelectorAll('#dots button')[p].click(); }, href);
        await pg.waitForTimeout(1100);
        await pg.locator('#ring .place[href="' + href + '"]').click({ timeout: 4000 }).catch(e => bad(name, 'the place for ' + href + ' cannot be tapped: ' + String(e).split('\n')[0]));
        await pg.waitForTimeout(1000);
        const st = await pg.evaluate(h => { const r = document.querySelector(h); return { hash: location.hash, on: !!(r && r.classList.contains('on') && r.getBoundingClientRect().width > 0), wide: r && r.scrollWidth > r.clientWidth + 1,
          kit: r ? [...r.querySelectorAll('a,button')].filter(b => b.offsetParent && !b.matches('.k-btn,.k-icon,.k-link,dd a')).map(b => b.textContent.trim()) : [] }; }, href);
        if (st.hash !== href || !st.on) { bad(name, 'tapping the place for ' + href + ' does not open its room'); continue; }
        if (st.wide) bad(name, 'the room ' + href + ' is wider than the screen');
        st.kit.forEach(t => bad(name, 'a button not from the Keser kit in ' + href + ': "' + t + '"'));
        await pg.evaluate(async h => { const r = document.querySelector(h); for (let y = 0; y < r.scrollHeight; y += 400) { r.scrollTop = y; await new Promise(z => setTimeout(z, 50)); } r.scrollTop = 0; }, href);
        await pg.waitForFunction(h => [...document.querySelector(h).querySelectorAll('img')].every(i => i.complete && i.naturalWidth > 0), href, { timeout: 6000 }).catch(() => {});
        const broken = await pg.evaluate(h => [...document.querySelector(h).querySelectorAll('img')].filter(i => !(i.complete && i.naturalWidth > 0)).map(i => i.getAttribute('src')), href);
        broken.forEach(s => bad(name, 'a picture did not load in ' + href + ': ' + s));
        if (k === 2) await pg.screenshot({ path: path.join(shots, 'keser-school-' + name + '-room.png') });
        roomsSeen.push(href);
        await pg.click(href + ' .room-bar .k-icon'); await pg.waitForTimeout(900);
        if (await pg.evaluate(() => document.body.classList.contains('in-room'))) bad(name, 'Back to the hall does not bring her out of ' + href);
      }
      const r = await pg.evaluate(() => {
        const imgs = [...document.querySelectorAll('#hall img, .top img')], hall = document.querySelector('.k-hall');
        const nav = [...document.querySelectorAll('#nav a[href^="#"]')].map(a => [a.textContent.trim(), a.getAttribute('href'), !!document.querySelector(a.getAttribute('href') + '.room')]);
        const outside = [...document.querySelectorAll('a[href^="http"]')].map(a => [a.textContent.trim(), a.href, a.target, a.rel]);
        return { text: document.body.innerText, wide: document.documentElement.scrollWidth > window.innerWidth,
          broken: imgs.filter(i => !(i.complete && i.naturalWidth > 0)).map(i => i.getAttribute('src')),
          hall: !!(hall && /gradient/.test(getComputedStyle(hall).backgroundImage) && hall.querySelectorAll('.k-banner').length >= 4),
          nav, outside, cal: document.getElementById('calendar') && document.getElementById('calendar').getAttribute('href'),
          kitBtns: [...document.querySelectorAll('.top a, .top button, #hall a, #hall button')].filter(b => b.offsetParent && !b.closest('#nav') && !b.matches('.k-btn,.k-icon,.k-link,.place,.brand,.k-dots button')).map(b => b.textContent.trim()) };
      });
      if (!/High standards; innovative teaching/.test(r.text)) bad(name, 'the welcome ("High standards; innovative teaching ...") is not shown in the hall');
      if (r.wide) bad(name, 'the page is wider than the screen');
      if (!r.hall) bad(name, 'the Keser Academy hall with its house banners is not behind the page');
      r.broken.forEach(s => bad(name, 'a picture in the hall did not load: ' + s));
      if (r.nav.length < 9) bad(name, 'the menu leads to only ' + r.nav.length + ' rooms');
      r.nav.filter(n => !n[2]).forEach(n => bad(name, '"' + n[0] + '" leads to ' + n[1] + ', which is not a room'));
      if (r.cal !== 'keser-calendar-2026-27.pdf') bad(name, 'the calendar link does not open the calendar kept with the site');
      r.outside.filter(o => !/^https:\/\//.test(o[1]) || o[2] !== '_blank' || !/noopener/.test(o[3])).forEach(o => bad(name, 'the outside link "' + o[0] + '" must be https and open in a new tab'));
      if (/tempurl\.host/.test(JSON.stringify(r.outside))) bad(name, 'a link still points to the old practice WordPress site');
      r.kitBtns.forEach(t => bad(name, 'a button not from the Keser kit: "' + t + '"'));
      {   /* the menu button: on a phone and on a Chromebook (ten rooms do not fit in the bar) */
        const menu = pg.locator('#menu');
        if (!(await menu.isVisible())) bad(name, 'the menu button does not show');
        else {
          await menu.click(); await pg.waitForTimeout(500);
          if (!(await pg.locator('#nav a[href="#admissions"]').isVisible())) bad(name, 'the menu does not open');
          await pg.screenshot({ path: path.join(shots, 'keser-school-' + name + '-menu.png') });
          await pg.locator('#nav a[href="#admissions"]').click(); await pg.waitForTimeout(1200);
          if (await pg.evaluate(() => document.getElementById('nav').classList.contains('open'))) bad(name, 'the menu stays open after a tap');
          if (!(await pg.evaluate(() => document.getElementById('admissions').classList.contains('on')))) bad(name, 'tapping Join Keser in the menu does not open the admissions room');
        }
      }
      errs.forEach(e => bad(name, e));
      await ctx.close();
    }
  } finally { srv.close(); fs.rmSync(out, { recursive: true, force: true }); }
  if (!fails.length) oks.push('Keser website (/school/): the entrance (Enter or Skip, once per visit), then the round hall at Chromebook and phone size: 10 places turn, each opens its room with every picture, Back to the hall, Our Girls opens the app, menu opens rooms, calendar kept with the site, no errors');
  return { fails, oks };
};
