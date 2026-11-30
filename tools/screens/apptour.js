/* The app tour (docs/APP-TOUR-PLAN.md): the lightbulb's hint, its "What do you want to learn?" pop-up, every card (tapping the real place to go on), and its card in My profile,
   at 1366x768 and 390x844. node tools/screens/apptour.js OUT TAG GRADE   (2 = grades 2-3, 5 = grade 4+). Made-up boy only.
   Prints each card's name, whether it lights something, and whether its bubble fits on the screen. */
const S = require('../../tests/lib/screens.js');
const OUT = process.argv[2], TAG = process.argv[3] || 'after', GR = Number(process.argv[4] || 5);
require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  for (const [w, h, nm] of [[1366, 768, 'cb'], [390, 844, 'ph']]) {
    const { browser, pg, errs } = await S.kidPage({ width: w, height: h, pics: true });
    await pg.evaluate(g => { window.SH_LIVE = 'off'; try { localStorage.clear(); } catch (e) {} try { speechSynthesis.speak = () => {}; } catch (e) {} TL_MAP.grade = g; A.st.grade = g; GM.tab = 'home'; GM.sig = ''; render(); }, GR);
    await pg.waitForTimeout(3500);
    await pg.screenshot({ path: `${OUT}/${TAG}-hint-${nm}.png` });
    console.log(nm, 'bulb hint', await pg.evaluate(() => (document.getElementById('tl-tourhint') || {}).textContent));
    await pg.evaluate(() => document.querySelector('#gm .gm-out [data-gm="pftour"]').click()); await pg.waitForTimeout(800);
    await pg.screenshot({ path: `${OUT}/${TAG}-choose-${nm}.png` });
    console.log(nm, 'chooser', await pg.evaluate(() => [...document.querySelectorAll('#tl-choose b')].map(b => b.textContent).join(' / ')));
    await pg.evaluate(() => document.querySelector('#tl-choose [data-tlc="app"]').click());
    await pg.waitForTimeout(900);
    for (let k = 0; k < 12; k++) {
      const st = await pg.evaluate(() => { const t = document.getElementById('tl-tour'); if (!t) return null; const b = t.querySelector('.tlt-bub').getBoundingClientRect();
        return { name: t.querySelector('h2').textContent, lit: !!t.querySelector('.tla-ring'), fits: b.top >= 0 && b.bottom <= innerHeight && b.left >= 0 && b.right <= innerWidth }; });
      if (!st) break;
      await pg.screenshot({ path: `${OUT}/${TAG}-c${k + 1}-${nm}.png` });
      console.log(nm, k + 1, JSON.stringify(st));
      await pg.evaluate(() => { const t = document.getElementById('tl-tour'), g = t.querySelector('[data-tla="next"]');
        if (g) return g.click(); const r = t.querySelector('.tla-ring'); if (!r) return t.querySelector('[data-tla="x"]').click(); const b = r.getBoundingClientRect();
        t.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.left + b.width / 2, clientY: b.top + b.height / 2 })); });
      await pg.waitForTimeout(900);
    }
    console.log(nm, 'after the tour: tab', await pg.evaluate(() => GM.tab), 'seen', await pg.evaluate(() => Object.keys(localStorage).filter(k => /apptour-seen/.test(k)).length));
    await pg.evaluate(() => { GM.tab = 'more'; GM.sig = ''; render(); }); await pg.waitForTimeout(1200);
    await pg.evaluate(() => { const c = document.querySelector('.pr-app'); c && c.scrollIntoView({ block: 'center' }); }); await pg.waitForTimeout(400);
    await pg.screenshot({ path: `${OUT}/${TAG}-profile-${nm}.png` });
    if (errs.length) console.log('page errors', errs.slice(0, 5));
    await browser.close();
  }
})();
