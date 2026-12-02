/* THE AFTERNOON (Your Classes & Bucket) as a MADE-UP boy, with the world pictures: Teacher Time (one lesson, several), Independent Study
   (bucket list: start, half, done), doors a teacher opened, and the worksheet screen. Made-up server answers only.
   node tools/screens/afternoon.js OUT TAG GRADE [scenes]   scenes: tt1,tt3,is,ishalf,isdone,doors,sheet (default all)
   Saves OUT/TAG-<scene>-cb.png (1366x768) and -ph.png (390x844). Do not run it at the same time as node tests/run.js. */
const S = require('../../tests/lib/screens.js');
const OUT = process.argv[2], TAG = process.argv[3] || 'aft', GR = Number(process.argv[4] || 5);
const SC = String(process.argv[5] || 'tt1,tt3,is,ishalf,isdone,doors,sheet').split(',');
require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  for (const [w, h, nm] of [[1366, 768, 'cb'], [390, 844, 'ph']]) {
    const { browser, pg, errs } = await S.kidPage({ width: w, height: h, pics: true, grade: GR });
    await pg.evaluate(() => { const g = document.getElementById('ycgate'); if (g) g.remove(); });
    for (const sc of SC) {
      await pg.evaluate(async sc => {
        const sleep = ms => new Promise(r => setTimeout(r, ms));
        const ids = Object.keys(BANK_ALL).filter(id => /^(MATH|READ)\./.test(id) && BANK_ALL[id].name);
        const now = Date.now(), base = { by: 'Made-up Teacher', until: now + 25 * 60000, now, lessons: [], names: {} };
        const core = [{ t: 'subj', k: 'MATH', name: 'Math', skill: ids[3], lesson: BANK_ALL[ids[3]].name }, { t: 'subj', k: 'READ', name: 'Reading', skill: ids[ids.length - 2], lesson: '' },
          { t: 'lesson', k: 'MATH', name: '', skill: ids[5] }, { t: 'sheet', k: 'SHEET', name: 'Fractions practice, page 42', skill: 'SHEET.mk1' }];
        const adds = [{ t: 'subj', k: 'ELEC', name: 'Electives', skill: ids[8], lesson: BANK_ALL[ids[8]].name }, { t: 'lesson', k: 'MATH', name: '', skill: ids[9] }];
        const bucket = n => ({ core: core.map((x, i) => Object.assign({}, x, { done: i < n })), addons: adds, complete: n >= core.length });
        const R = {
          tt1: Object.assign({}, base, { id: 'yc:a', skill: ids[0], skills: [ids[0]], clsName: 'Made-up Math 4', name: BANK_ALL[ids[0]].name, subj: 'MATH', yc: { k: 'T1', label: 'Teacher Time 1', cls: 'Made-up Math 4', next: { k: 'T2', name: 'Teacher Time 2', show: '1:55' } } }),
          tt3: Object.assign({}, base, { id: 'yc:b', skill: ids[0], skills: [ids[0], ids[1], 'SHEET.mk1'], names: { 'SHEET.mk1': 'Fractions practice, page 42' }, clsName: 'Made-up Math 4', name: 'Made-up Math 4', subj: 'MATH', yc: { k: 'T2', label: 'Teacher Time 2', cls: 'Made-up Math 4', next: { k: 'IS', name: 'Independent Study', show: '2:30' } } }),
          is: Object.assign({}, base, { id: 'yc:c', skill: ids[3], skills: core.map(x => x.skill), clsName: 'Independent Study', name: 'Independent Study', yc: { k: 'IS', label: 'Independent Study', cls: 'Your bucket list', next: null, why: '' }, bucket: bucket(0), doors: [] }),
          ishalf: Object.assign({}, base, { id: 'yc:d', skill: ids[3], skills: core.map(x => x.skill), clsName: 'Independent Study', name: 'Independent Study', yc: { k: 'IS', label: 'Independent Study', cls: 'Your bucket list', next: null, why: '' }, bucket: bucket(2), doors: [] }),
          isdone: Object.assign({}, base, { id: 'yc:e', skill: ids[8], skills: adds.map(x => x.skill), clsName: 'Independent Study', name: 'Independent Study', yc: { k: 'IS', label: 'Independent Study', cls: 'Your bucket list', next: null, why: '' }, bucket: bucket(4), doors: ['canteen', 'arena'] }),
          doors: Object.assign({}, base, { id: 'yc:f', skill: ids[0], skills: [ids[0], ids[1]], clsName: 'Made-up Math 4', name: 'Made-up Math 4', subj: 'MATH', doors: ['canteen', 'arena', 'library'], yc: { k: 'T1', label: 'Teacher Time 1', cls: 'Made-up Math 4', next: { k: 'T2', name: 'Teacher Time 2', show: '1:55' } } })
        };
        R.sheet = R.tt3;
        window.__ycR = R[sc];
        if (!window.__ycStub) { window.__ycStub = 1; const G = window.google.script.run;
          const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
            if (k === 'tmMine') return () => setTimeout(() => okf && okf(window.__ycR), 20);
            if (k === 'ycSheetOpen') return () => setTimeout(() => okf && okf({ sheet: { id: 'mk1', title: 'Fractions practice, page 42', pages: 2, kind: 'text', lines: ['Write 3/4 as a decimal.', 'Draw a circle and shade 2/5 of it.', 'Which is bigger, 2/3 or 3/5? Why?', 'Add 1/4 + 2/4.', 'Show 6/8 in simplest form.'] }, work: { v: 1, pages: [] }, canEdit: true, status: 'new' }), 20);
            if (k === 'ycSheetSave') return () => setTimeout(() => okf && okf({ status: 'working' }), 20);
            let b = G; if (okf) b = b.withSuccessHandler(okf); if (nof) b = b.withFailureHandler(nof); return (...a) => b[k](...a); } });
          Object.defineProperty(window.google.script, 'run', { configurable: true, get: () => chain(null, null) }); }
        try { window.TL_SHEET && TL_SHEET.close(); } catch (e) {}
        SRV.token = SRV.token || 't'; A.view = 'hub'; window.TM_CHECK && TM_CHECK(); await sleep(400); render(); await sleep(600);
        if (sc === 'sheet') { window.TL_SHEET.open('SHEET.mk1', 'Fractions practice, page 42'); }
      }, sc);
      await pg.waitForTimeout(2600);
      await pg.screenshot({ path: `${OUT}/${TAG}-${sc}-${nm}.png` });
      const fit = await pg.evaluate(() => { const out = []; document.querySelectorAll('.ycn button,.ycn .shk-card,.ycn h2,.ycn h3,.ycn .tlk-pill,#ysheet button,#ysheet .ystl small').forEach(el => { if (!el.offsetParent) return; const r = el.getBoundingClientRect();
        if (r.right > innerWidth + 1 || r.left < -1) out.push('off screen: ' + (el.textContent || '').trim().slice(0, 40));
        if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible') out.push('cut off: ' + (el.textContent || '').trim().slice(0, 40)); });
        const nonKit = [...document.querySelectorAll('.ycn button,#ysheet button')].filter(b => b.offsetParent && !b.classList.contains('tlk')).length;
        return { out, nonKit, mains: document.querySelectorAll('.ycn .tlk-main').length, bar: (document.querySelector('.ycw-bar') || {}).textContent || '' }; });
      console.log(nm, sc, JSON.stringify(fit));
    }
    if (errs.length) console.log('page errors', errs);
    await browser.close();
  }
})();
