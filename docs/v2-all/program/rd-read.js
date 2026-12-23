/* docs/v2-all/program/rd-read.js: rule 11 for Reading Level 1 lessons (RD-BUILD 2026-12-22; the check RD ran from a scratchpad, now kept).
   Run: node docs/v2-all/program/rd-read.js reading/r1-4 [reading/r1-5 ...]   (no browser)
   Lists every word in the lesson's data (story, questions, choices, why lines, hook, done) that Word Study Level 1 has not taught
   by its end (v2/app/g1-words/check-read.js ok(), n = 16.5), unless it is a Level 1 heart word, a name, a word of 1-2 letters,
   or named in the lesson's own comment "RD-READ-OK: word, word" (Hebrew words and the like). Spoken-only lines are listed too:
   keep them easy, but the screen words are what count. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '../../..'), G1 = path.join(ROOT, 'v2/app/g1-words');
const okSrc = fs.readFileSync(path.join(G1, 'check-read.js'), 'utf8');
const ok = vm.runInNewContext(okSrc.slice(okSrc.indexOf('const SHORT'), okSrc.indexOf('const strip')) + ';ok');
/* heart words of every Level 1 unit */
const heart = new Set();
for (const u of fs.readdirSync(G1).filter(f => /^ws\d+[bc]?\.js$/.test(f))) {
  const el = { appendChild() {}, style: {} }, win = { addEventListener() {} };
  const ctx = { window: win, document: { getElementById: () => null, createElement: () => el, head: el, addEventListener() {} }, console };
  win.window = win; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(G1, 'l1-unit.js'), 'utf8'), ctx); ctx.L1U = win.L1U;
  vm.runInContext(fs.readFileSync(path.join(G1, u), 'utf8'), ctx);
  ((win.__L1 && win.__L1.cfg.heart) || []).forEach(h => heart.add(String(h[0]).toLowerCase()));
}
const NAMES = new Set('hop shmuli eli naftali avi dovid chaim zaidy zeidy abba ima rebbe shul shabbos challah hashem sefer sefarim pita tzedakah mezuzah dov moshe yehuda shimon nachum'.split(' '));
const SPOKEN = /^(say|hint|pay|why)$/;
const DUMP = process.argv.includes('--dump');   /* --dump: print every word as JSON [[word, 'screen'|'spoken'], ...] (Level 2: rd-read2.py checks them by her Level 2 units) */
for (const page of process.argv.slice(2).filter(a => !/^--/.test(a))) {
  const fp = path.join(ROOT, 'v2/app', page + '.js'), src = fs.readFileSync(fp, 'utf8');
  const extra = new Set(((src.match(/RD-READ-OK:([^*\n]*)/) || [])[1] || '').split(',').map(x => x.trim().split(/\s+/)[0].toLowerCase()).filter(Boolean));
  let C = null; const win = { addEventListener() {} }; win.window = win;
  const del = { appendChild() {}, style: {} }, ctx = { window: win, document: { getElementById: () => null, createElement: () => del, head: del, body: del, addEventListener() {} }, console, PV: {}, STAGE: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'v2/app/grammar/gr-unit.js'), 'utf8'), ctx);
  ctx.GR = win.GR; ctx.GRU = ctx.RDU = c => { C = c; }; vm.runInContext(src, ctx);   /* RD-NEWCHECK2: RDU pages (r1-1..r1-3, rd-unit.js) give the same config */
  const flags = new Map(), ALL = [];
  (function walk(o, key) {
    if (typeof o === 'string') { if (/^\/pics\/|^[a-z0-9-]+$/.test(o) && /\//.test(o)) return;
      if (/^(id|code|pic|alt|kind|mark|game|skill)$/.test(key)) return;
      for (const w of (o.replace(/<[^>]+>/g, ' ').replace(/___/g, ' ').match(/[A-Za-z]+(?:['’][a-z]+)?/g) || [])) {
        const lw = w.toLowerCase().replace(/['’].*/, '');
        if (DUMP) { if (!extra.has(lw)) ALL.push([lw, SPOKEN.test(key) ? 'spoken' : 'screen']); continue; }
        if (lw.length <= 2 || NAMES.has(lw) || heart.has(lw) || extra.has(lw) || ok(lw, 16.5)) continue;
        const where = SPOKEN.test(key) ? 'spoken' : 'screen'; flags.set(lw, (flags.get(lw) || new Set()).add(where));
      } return; }
    if (Array.isArray(o)) o.forEach(x => walk(x, key)); else if (o && typeof o === 'object') for (const k in o) walk(o[k], k);
  })(C, '');
  if (DUMP) { console.log(JSON.stringify(ALL)); continue; }
  const scr = [...flags].filter(([, s]) => s.has('screen')), sp = [...flags].filter(([, s]) => !s.has('screen'));
  console.log(page + ': ' + scr.length + ' on screen' + (scr.length ? ': ' + scr.map(x => x[0]).join(', ') : '') + (sp.length ? ' | spoken only: ' + sp.map(x => x[0]).join(', ') : ''));
}
