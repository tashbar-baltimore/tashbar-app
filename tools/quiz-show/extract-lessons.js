/* Quiz Showdown: pulls every lesson's tap questions out of the 1.0 boy's page, so a teacher can make a quiz-show board from any topic.
   Run:  node tools/quiz-show/extract-lessons.js [out.js]   (then tools/quiz-show/clean.js rules are applied)
   How:  builds the boy's page exactly like the test kit (tests/lib/build.js), opens it in the pre-installed Chromium with the kit's
         fake server, waits for BANK_ALL to fill, and keeps the items the Chavrusa Arena already counts as clean (src/ShCity.html okItem):
         a question and 2-6 short choices whose FIRST choice is the right answer. Generated lessons (GEN) are sampled the Arena's way.
   Out:  { made, subjects:[{code,name,emoji, units:[{code,name, lessons:[{id,name, items:[{q,a}]}]}]}] } */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const B = require(path.join(ROOT, 'tests', 'lib', 'build.js'));
const { chromium } = require('playwright');
const { cleanBank } = require('./clean.js');
const runSrc = fs.readFileSync(path.join(ROOT, 'tests', 'run.js'), 'utf8');
const FAKE = eval('(' + runSrc.slice(runSrc.indexOf('const FAKE =') + 'const FAKE ='.length, runSrc.indexOf('async function openPage')).trim().replace(/;\s*$/, '') + ')');
(async () => {
  const out = process.argv[2] || path.join(__dirname, '../../v2/app/games/quiz-show/boards/lesson-bank.js');
  const K = B.kid(); if (K.loadErrors.length) console.error('server files that failed to load:', K.loadErrors.slice(0, 5));
  const browser = await chromium.launch(); const ctx = await browser.newContext();
  await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  const pg = await ctx.newPage(); pg.on('console', m => { if (/^skipped/.test(m.text())) console.log(m.text()); });
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/', { waitUntil: 'commit' });
  await pg.waitForFunction(() => typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 240000 });
  await pg.waitForTimeout(20000);                       /* the late lesson parts */
  const data = await pg.evaluate(() => {
    const SUBJ = [['LK','Kodesh','📜'],['HEB','Lashon Hakodesh','א'],['MATH','Math','➗'],['READ','Reading','📖'],['WRIT','Writing','✏️'],['LANG','Language','🔤'],['SCI','Science','🔬'],['SOC','Social Studies','🌎'],['SS','Social Studies','🌎'],['COMP','Computing','💻'],['ELEC','Electives','⚛️'],['LIFE','Life Skills','🧭'],['ART','Arts','🎨'],['FF','Fact Finders','🔎']];
    const okItem = it => it && typeof it === 'object' && (!it.t || it.t === 'mc') && typeof it.q === 'string' && it.q.length < 300 && Array.isArray(it.o) && it.o.length >= 2 && it.o.length <= 6 && it.o.every(x => typeof x === 'string' && x && x.length < 160 && x.indexOf('<') < 0) && new Set(it.o).size === it.o.length && (!it.pic || !/\b(picture|pictured|shown|show|this|these|see|look|photo|map|diagram)\b/i.test(it.q));
    const genMc = it => { if (!it || typeof it.q !== 'string' || /</.test(it.q)) return null; if (okItem(it)) return it;
      const a = typeof it.a === 'number' ? it.a : (/^-?\d+(\.\d+)?$/.test(String(it.a || '')) ? Number(it.a) : null); if (a === null) return null;
      const u = it.unit ? String(it.unit) : '', f = x => u === '¢' ? x + '¢' : (u === '$' ? '$' + x : String(x)); return { q: it.q.replace(/\s*\(type[^)]*\)/i, ''), o: [f(a)] }; };
    const G = typeof GEN !== 'undefined' ? GEN : {}, BK = BANK_ALL, bad = s => /<|\{|\}|\[pic|__/.test(s);
    const itemsOf = id => { const out = [], seen = new Set(), add = it => { if (!it || seen.has(it.q) || bad(it.q) || bad(it.o[0])) return; seen.add(it.q); out.push({ q: it.q.trim(), a: String(it.o[0]).trim() }); };
      if (G[id] && !BK[id] && typeof G[id].gen === 'function') { for (let t = 0; t < 60 && out.length < 12; t++) { try { add(genMc(G[id].gen())); } catch (e) {} } return out; }
      const sk = BK[id]; if (!sk) return out; ['check', 'practice', 'teach'].forEach(ph => (sk[ph] || []).forEach(it => { if (okItem(it)) add(it); })); return out; };
    const ids = Object.keys(BK).concat(Object.keys(G).filter(k => !BK[k])).sort();
    const subjects = {};
    for (const id of ids) {
      const p = id.split('.'), S = SUBJ.find(x => x[0] === p[0]); if (!S || p.length < 3) continue;
      const items = itemsOf(id); if (items.length < 3) continue;
      const sk = BK[id] || G[id] || {}; const unit = p.slice(0, 3).join('.');
      const sub = subjects[S[1]] = subjects[S[1]] || { code: S[0], name: S[1], emoji: S[2], units: {} };
      const lv = /^L(\d+)$/.exec(p[2]);
      const u = sub.units[unit] = sub.units[unit] || { code: unit, name: (p[1].charAt(0) + p[1].slice(1).toLowerCase()) + (lv ? ' · Level ' + Number(lv[1]) : ''), lessons: [] };
      u.lessons.push({ id, name: String(sk.name || id).replace(/<[^>]*>/g, '').slice(0, 60), items: items.slice(0, 12) });
    }
    const skipped = {}; ids.forEach(id => { const k = id.split('.')[0]; if (!Object.values(subjects).some(s => s.units[id.split('.').slice(0, 3).join('.')] && s.units[id.split('.').slice(0, 3).join('.')].lessons.some(l => l.id === id))) skipped[k] = (skipped[k] || 0) + 1; });
    console.log('skipped lessons by subject (fewer than 3 clean questions): ' + JSON.stringify(skipped));
    return Object.values(subjects).map(s => Object.assign(s, { units: Object.values(s.units) }));
  });
  await browser.close();
  const cl = cleanBank({ subjects: data }); console.log('cleaned: dropped', cl.dropped, 'changed', cl.changed);
  const n = data.reduce((a, s) => a + s.units.reduce((b, u) => b + u.lessons.length, 0), 0);
  fs.writeFileSync(out, '/* Made by tools/quiz-show/extract-lessons.js: questions from the lessons, first answer is the right one. */\nwindow.QS_BANK = ' + JSON.stringify({ made: new Date().toISOString().slice(0, 10), subjects: data }) + ';\n');
  console.log('subjects', data.length, 'lessons', n, 'size', Math.round(fs.statSync(out).size / 1024) + ' KB ->', out);
  data.forEach(s => console.log(' ', s.name, s.units.length, 'units'));
})().catch(e => { console.error(e); process.exit(1); });
