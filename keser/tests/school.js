/* The Keser website (M. Heinemann 2026-12-02: "i want to create a website for keser using the app so that they match and look the same"), at /school/:
   builds, is served like the real site, opens at Chromebook (1366x768) and phone size with no errors, fits the screen, stands in the same Keser
   Academy hall as the app, shows every picture, every menu word leads to its part of the page, the three doors (Families, Our Girls, Join Keser)
   go to the right places, the girls' door opens the app, the calendar is kept with the site, outside links are https and open in a new tab,
   the phone menu opens and closes, and the entrance (doors that open into the website; Skip) plays once per visit. */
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
      if (name === 'chromebook') { await pg.click('#ent-open'); await pg.waitForTimeout(900); await pg.screenshot({ path: path.join(shots, 'keser-school-chromebook-doors-open.png') }); await pg.waitForTimeout(2200); }
      else { await pg.click('#ent-skip'); await pg.waitForTimeout(1300); }
      const after = await pg.evaluate(() => ({ gone: !document.getElementById('entrance'), locked: document.documentElement.classList.contains('ent-lock') }));
      if (!after.gone || after.locked) bad(name, (name === 'chromebook' ? 'Open the doors' : 'Skip') + ' does not bring her into the website');
      await pg.reload(); await pg.waitForTimeout(600);
      if (await pg.evaluate(() => !!document.getElementById('entrance'))) bad(name, 'the entrance plays again on the same visit');
      /* scroll to the end so every lazy picture loads */
      await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } window.scrollTo({ top: 0, behavior: 'instant' }); });
      await pg.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0), null, { timeout: 8000 }).catch(() => {});
      const r = await pg.evaluate(() => {
        const imgs = [...document.images], hall = document.querySelector('.k-hall');
        const nav = [...document.querySelectorAll('#nav a[href^="#"], .doors a[href^="#"]')].map(a => [a.textContent.trim(), a.getAttribute('href'), !!document.querySelector(a.getAttribute('href'))]);
        const outside = [...document.querySelectorAll('a[href^="http"]')].map(a => [a.textContent.trim(), a.href, a.target, a.rel]);
        const d = id => (document.getElementById(id) || {}).getAttribute && document.getElementById(id).getAttribute('href');
        return { text: document.body.innerText, wide: document.documentElement.scrollWidth > window.innerWidth,
          broken: imgs.filter(i => !(i.complete && i.naturalWidth > 0)).map(i => i.getAttribute('src')), pics: imgs.length,
          hall: !!(hall && /gradient/.test(getComputedStyle(hall).backgroundImage) && hall.querySelectorAll('.k-banner').length >= 4),
          nav, outside, fam: d('door-families'), girls: d('door-girls'), neu: d('door-new'), cal: d('calendar'),
          kitBtns: [...document.querySelectorAll('a,button')].filter(b => b.offsetParent && !b.closest('#nav') && !b.matches('.k-btn,.k-icon,.k-link,.door,.brand,dd a')).map(b => b.textContent.trim()) };
      });
      if (!/Keser Academy for Girls/.test(r.text) || !/Rooted in Torah/.test(r.text)) bad(name, 'the welcome ("Rooted in Torah. Reaching Higher.") is not shown');
      if (r.wide) bad(name, 'the page is wider than the screen');
      if (!r.hall) bad(name, 'the Keser Academy hall with its house banners is not behind the page');
      if (r.pics < 7) bad(name, 'only ' + r.pics + ' pictures (the logo, the uniform pictures and the four student-life pictures should all show)');
      r.broken.forEach(s => bad(name, 'a picture did not load: ' + s));
      if (r.nav.length < 8) bad(name, 'the menu and doors lead to only ' + r.nav.length + ' parts of the page');
      r.nav.filter(n => !n[2]).forEach(n => bad(name, '"' + n[0] + '" leads to ' + n[1] + ', which is not on the page'));
      if (r.fam !== '#families') bad(name, 'the Families door does not lead to the family information');
      if (r.girls !== '/') bad(name, 'the Our Girls door does not open the Keser Girls app');
      if (r.neu !== '#admissions') bad(name, 'the Join Keser door does not lead to admissions');
      if (r.cal !== 'keser-calendar-2026-27.pdf') bad(name, 'the calendar link does not open the calendar kept with the site');
      r.outside.filter(o => !/^https:\/\//.test(o[1]) || o[2] !== '_blank' || !/noopener/.test(o[3])).forEach(o => bad(name, 'the outside link "' + o[0] + '" must be https and open in a new tab'));
      if (/tempurl\.host/.test(JSON.stringify(r.outside))) bad(name, 'a link still points to the old practice WordPress site');
      r.kitBtns.forEach(t => bad(name, 'a button not from the Keser kit: "' + t + '"'));
      await pg.screenshot({ path: path.join(shots, 'keser-school-' + name + '.png') });
      await pg.screenshot({ path: path.join(shots, 'keser-school-' + name + '-full.png'), fullPage: true });
      if (name === 'phone') {
        const menu = pg.locator('#menu');
        if (!(await menu.isVisible())) bad(name, 'the menu button does not show on a phone');
        else {
          await menu.click(); await pg.waitForTimeout(500);
          if (!(await pg.locator('#nav a[href="#admissions"]').isVisible())) bad(name, 'the phone menu does not open');
          await pg.screenshot({ path: path.join(shots, 'keser-school-phone-menu.png') });
          await pg.locator('#nav a[href="#admissions"]').click(); await pg.waitForTimeout(2500);
          if (await pg.evaluate(() => document.getElementById('nav').classList.contains('open'))) bad(name, 'the phone menu stays open after a tap');
          const top = await pg.evaluate(() => document.getElementById('admissions').getBoundingClientRect().top);
          if (top < -20 || top > 200) bad(name, 'tapping Admissions in the menu does not bring admissions into view');
        }
      }
      errs.forEach(e => bad(name, e));
      await ctx.close();
    }
  } finally { srv.close(); fs.rmSync(out, { recursive: true, force: true }); }
  if (!fails.length) oks.push('Keser website (/school/): in the Keser hall at Chromebook and phone size, every picture shows, every menu word and door leads to its place, the girls\' door opens the app, the calendar is kept with the site, phone menu works, the entrance doors open into it once per visit (and Skip), no errors');
  return { fails, oks };
};
