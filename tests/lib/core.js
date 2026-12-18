/* Core Growth (job T, 2026-11-24): the one way to add a new skill (src/CoreSkills.js, docs/core-growth/HOW-TO-ADD-A-SKILL.md).
   server(): with made-up rows, a new skill lands in the right place on its ladder, in the curriculum index and in plList_; a chain of
             rows follows its first row; bad rows are refused and reported. Then the REAL job lists (src/CoreData<Job>.js) have no
             problems, every data file they name exists and is under 150 KB, and the boy's page pieces still match the old loader byte for byte.
   page(pg): on the boy's page every lesson in a core data file reached BANK_ALL with no clash, and every listed skill that is "built"
             on the server is a real lesson on the page. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const B = require('./build.js');

function server() {
  const fails = [], oks = [], fail = m => fails.push('core skills: ' + m);
  /* 1. the mechanism, with made-up rows (no file is written) */
  {
    const { ctx } = B.sandbox();
    vm.runInContext(`CORE_MERGED_ = null; CORE_SKILLS = { ZZTEST: [
      ['READ.COMP.L06.91', 'Test A', 'Made-up skill A', { after: 'READ.COMP.L06.01', std: 'RI.5.2', file: 'CoreDataZZTEST1', min: 8 }],
      ['READ.COMP.L06.92', 'Test B', 'Made-up skill B', { file: 'CoreDataZZTEST1' }],
      ['LANG.GRAM.L09.91', 'Test C', 'Made-up skill C', { before: 'LANG.GRAM.L09.01', file: 'CoreDataZZTEST2' }],
      ['READ.COMP.L06.93', 'Bad level', 'Wrong level', { after: 'READ.COMP.L05.01', file: 'CoreDataZZTEST1' }],
      ['READ.COMP.L06.94', 'No place', 'Unknown place', { after: 'READ.COMP.L06.77', file: 'CoreDataZZTEST1' }],
      ['READ.COMP.L06.01', 'Dup', 'Already there', { after: 'READ.COMP.L06.02', file: 'CoreDataZZTEST1' }] ] };
      CORE_DATA_FILES = { ZZTEST: ['CoreDataZZTEST3', 'CoreDataZZTEST1', 'not a file name'] };`, ctx);
    const r = JSON.parse(vm.runInContext('JSON.stringify(coreReport_())', ctx));
    const ids = JSON.parse(vm.runInContext('JSON.stringify(plList_("READ").map(function (x) { return x[0]; }))', ctx));
    const lang = JSON.parse(vm.runInContext('JSON.stringify(plList_("LANG").map(function (x) { return x[0]; }))', ctx));
    const i = ids.indexOf('READ.COMP.L06.01');
    if (ids[i + 1] !== 'READ.COMP.L06.91' || ids[i + 2] !== 'READ.COMP.L06.92') fail('a new skill must sit right after its place, and the next row after it (got ' + ids.slice(i, i + 3).join(', ') + ')');
    if (lang[lang.indexOf('LANG.GRAM.L09.01') - 1] !== 'LANG.GRAM.L09.91') fail('"before" must put the skill right in front of its place');
    if (ids.filter(x => x === 'READ.COMP.L06.01').length !== 1) fail('an existing skill must never be added twice');
    if (ids.includes('READ.COMP.L06.93') || ids.includes('READ.COMP.L06.94')) fail('a row on the wrong level or with an unknown place must not be added');
    const need = ['READ.COMP.L06.93: its place', 'READ.COMP.L06.94: was not added', 'READ.COMP.L06.01: already on the ladder'];
    need.forEach(n => { if (!r.problems.some(p => p.indexOf(n) >= 0)) fail('the problem list must report ' + n); });
    if (r.problems.some(p => /L06\.9[12]|L09\.91/.test(p))) fail('good rows were reported as problems: ' + r.problems.filter(p => /L06\.9[12]|L09\.91/.test(p)).join(' | '));
    const ci = JSON.parse(vm.runInContext('JSON.stringify({ lad: CI_INDEX.lad.READ.map(function (x) { return x[0]; }), names: CI_INDEX.lad.READ.filter(function (x) { return x[0] === "READ.COMP.L06.91"; })[0], sk: CI_INDEX.sk["READ.COMP.L06.91"], built: CI_INDEX.built })', ctx));
    if (ci.lad.indexOf('READ.COMP.L06.91') !== ci.lad.indexOf('READ.COMP.L06.01') + 1 || !ci.names || ci.names[1] !== 'Test A' || ci.sk || !/\+core3\.[0-9a-z]+$/.test(ci.built)) fail('the curriculum index must get the new skills in the same order, with names, no "built" entry, and a new cache key');
    if (r.files[0] !== 'CoreKit' || JSON.stringify(r.files.filter(f => /^CoreData/.test(f))) !== JSON.stringify(['CoreDataZZTEST1', 'CoreDataZZTEST2', 'CoreDataZZTEST3'])) fail('the page must load CoreKit first, then each data file once, upgrade-only files (CORE_DATA_FILES) too, bad names never (got ' + r.files.join(', ') + ')');
    const again = vm.runInContext('coreMerge_(); coreMerge_(); plList_("READ").filter(function (x) { return x[0] === "READ.COMP.L06.91"; }).length', ctx);
    if (again !== 1) fail('merging twice must not add a skill twice');
    const sg = vm.runInContext('sgNames_()["READ.COMP.L06.91"]', ctx);
    if (!sg || sg[0] !== 'Test A') fail('the staff grid names must include a new Reading skill');
    if (!fails.length) oks.push('core skills: a new skill joins its ladder in the right place (after, before, chains), the curriculum index and the staff grid; bad rows are refused and named');
  }
  /* 2. the real job lists */
  {
    const { ctx, loadErrors } = B.sandbox(); if (loadErrors.length) return { fails: fails.concat(loadErrors.map(e => 'core skills: ' + e)), oks };
    const r = JSON.parse(vm.runInContext('JSON.stringify(coreReport_())', ctx));
    r.built = JSON.parse(vm.runInContext('JSON.stringify(plBuilt_())', ctx)).filter(id => r.merged.ids.includes(id));
    r.problems.forEach(p => fail(p));
    r.files.filter(f => !/^Core(Kit|Reader|Write)/.test(f)).forEach(f => { const p = path.join(B.SRC, f + '.html'); if (!fs.existsSync(p)) fail('src/' + f + '.html is listed but missing'); else if (fs.statSync(p).size > 150 * 1024) fail('src/' + f + '.html is over 150 KB: start the next file'); });
    const body = vm.runInContext('msQuestToolsBody_().js', ctx), parts = JSON.parse(vm.runInContext('JSON.stringify(msQuestToolsParts([]))', ctx));
    if (parts.order.map(h => parts.parts[h]).join('') !== body) fail("the boy's page pieces (Speed.js) do not match msQuestToolsBody_ (Photos.js)");
    const reg = fs.readdirSync(B.SRC).filter(f => /^CoreData[A-Z][A-Z0-9]*\.js$/.test(f));
    reg.forEach(f => { const t = fs.readFileSync(path.join(B.SRC, f), 'utf8'), job = f.slice(8, -3); if (t.indexOf('CORE_SKILLS.' + job + ' = [') < 0 && t.indexOf('CORE_DATA_FILES.' + job + ' = [') < 0) fail('src/' + f + ' must set CORE_SKILLS.' + job + ' or CORE_DATA_FILES.' + job + ' (its own job only)'); });
    try { const cw = require('./corewrite.js')(); cw.fails.forEach(x => fails.push(x)); if (!cw.fails.length) oks.push('writing inbox (server): draft, send, locked while the teacher has it, other boys kept out, send back needs a note, fix and resend, publish to his book, no money'); } catch (e) { fail('writing inbox server check crashed: ' + String(e).slice(0, 200)); }
    try { const cu = require('./coreunits.js').server(); cu.fails.forEach(x => fails.push(x)); (cu.oks || []).forEach(o => oks.push(o)); } catch (e) { fail('unit checks server check crashed: ' + String(e).slice(0, 200)); }
    if (!r.problems.length) oks.push('core skills: ' + r.merged.added + ' new skill(s) from ' + reg.length + ' job list(s), ' + r.files.filter(f => /^CoreData/.test(f)).length + ' data file(s), no problems');
    return { fails, oks, rep: r };
  }
}

async function page(pg, rep) {
  if (!rep) rep = server().rep;
  const fails = [], oks = [], fail = m => fails.push('core skills (page): ' + m);
  const got = await pg.evaluate(ids => {
    const C = window.TLCORE || { ids: {}, clash: [] }, BA = (typeof BANK_ALL !== 'undefined') ? BANK_ALL : {};
    return { kit: !!window.TLCORE, clash: C.clash || [], mine: Object.keys(C.ids || {}), missing: ids.filter(id => !BA[id] || !BA[id].name), bad: Object.keys(C.ids || {}).filter(id => { const L = BA[id]; return !L || !Array.isArray(L.check) || L.check.length < 3; }) };
  }, (rep && rep.merged.ids) || []);
  const files = (rep && rep.files) || [];
  if (!got.kit) fail('CoreKit did not load on the boy\'s page');
  got.clash.forEach(c => fail('a core lesson tried to replace an existing lesson: ' + c + ' (improve it in its own file, or pick a new id)'));
  got.bad.forEach(id => fail(id + ' needs 3 or more check questions'));
  const built = new Set(rep && rep.built || []);
  got.missing.filter(id => built.has(id)).forEach(id => fail(id + ' is "built" on the server but not a lesson on the page'));
  const notYet = got.missing.filter(id => !built.has(id));
  /* the content store: a made-up text, served the way the site serves /texts/<ID>.json, loads only when asked, once */
  {
    const F = require('../../tools/core/textfmt.js');
    const r = F.parse(FIXTURE_TEXT, 'fixture'); const probs = r.problems.concat(F.check(r.text, null));
    if (probs.length) fail('the made-up text has problems: ' + probs.join('; '));
    let hits = 0;
    await pg.route('**/texts/ZZTEST.ANTS.01.json', route => { hits++; route.fulfill({ contentType: 'application/json', body: JSON.stringify(r.text) }); });
    await pg.route('**/texts/ZZTEST.NOPE.01.json', route => route.fulfill({ status: 404, body: 'not found' }));
    const t = await pg.evaluate(async () => {
      const a = await TLCORE.text('ZZTEST.ANTS.01'), b = await TLCORE.text('ZZTEST.ANTS.01');
      let miss = ''; try { await TLCORE.text('ZZTEST.NOPE.01'); } catch (e) { miss = String(e.message || e); }
      let bad = ''; try { await TLCORE.text('../x'); } catch (e) { bad = String(e.message || e); }
      return { same: a === b, title: a.title, pages: a.pages.length, n: TLCORE.textSentences(a).length, word: a.glossary.colony, miss, bad };
    });
    if (hits !== 1 || !t.same) fail('a text must be fetched once and kept (fetched ' + hits + ' times)');
    if (t.title !== 'The Busy Ant Colony' || t.pages !== 2 || t.n !== r.text.pages.reduce((n, pg) => n + pg.reduce((m, p) => m + p.s.length, 0), 0) || !t.word) fail('the text did not arrive whole: ' + JSON.stringify(t));
    if (!/not on the site/.test(t.miss) || !/not a text id/.test(t.bad)) fail('a missing text or a bad id must give a clear error (got ' + t.miss + ' | ' + t.bad + ')');
    const T = require('../../tools/core/texts.js').load(); T.problems.forEach(p => fail('text: ' + p));
    if (!fails.length) oks.push('content store: a long text loads only when opened, once; ' + T.out.length + ' real text(s) in texts/, no problems');
  }
  /* the Reader (src/CoreReader.html), with a made-up chapter (tests/fixtures/ZZTEST.KEY.01.txt), as a boy taps it */
  {
    const F = require('../../tools/core/textfmt.js');
    const RT = F.parse(fs.readFileSync(path.join(__dirname, '..', 'fixtures', 'ZZTEST.KEY.01.txt'), 'utf8'), 'fixture').text;
    await pg.route('**/texts/ZZTEST.KEY.01.json', route => route.fulfill({ contentType: 'application/json', body: JSON.stringify(RT) }));
    const sents = []; RT.pages.forEach((pg2, i) => pg2.forEach(par => par.s.forEach(x => sents.push({ page: i, s: x }))));
    const proof = sents.findIndex(x => /Dovid gasped/.test(x.s)), wrong = sents.findIndex(x => /flowerpot/.test(x.s));
    const one = async (vp) => {
      await pg.setViewportSize(vp);
      return pg.evaluate(async ([proof, wrong]) => {
        const out = { steps: [] }, Q = s => document.querySelector(s), tick = () => new Promise(r => setTimeout(r, 60));
        const look = async name => { await new Promise(r => setTimeout(r, 380)); for (let w = 0; w < 30 && document.getAnimations && document.getAnimations().some(a => a.playState === 'running' && isFinite((a.effect && a.effect.getComputedTiming().endTime) || 0)); w++) await new Promise(r => setTimeout(r, 100));   /* issue #680: measure after the page slide has finished (finite animations only, up to 3 s) */ const el = Q('#crd'); const mains = el.querySelectorAll('.tlk-main').length, all = [...el.querySelectorAll('button')];
          out.steps.push({ name, mains, ownButtons: all.filter(b => !b.classList.contains('tlk')).length, wide: el.scrollWidth > innerWidth + 1 || (Q('#crd .crd-main') && Q('#crd .crd-main').scrollWidth > innerWidth + 1), exitTL: !!el.querySelector('.tlk-home.tlk-at-tl,.tlk-x.tlk-at-tl') }); };
        if (!A.st) A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' });   /* the Reader keeps his page in his own state */
        try { if (A.st) delete (A.st.reads || {})['ZZTEST.KEY.01']; } catch (e) {}
        const pr = TLCORE.reader.open('ZZTEST.KEY.01', { grade: 3 }); await new Promise(r => { const t = setInterval(() => { if (Q('#crd .crd-cover')) { clearInterval(t); r(); } }, 30); });
        await look('cover'); Q('#crd [data-crd=start]').click(); await tick(); await look('page 1');
        out.backOnFirst = !!Q('#crd [data-crd=back]'); out.prog = (Q('#crd .tlk-pill') || {}).textContent;
        const g = Q('#crd .crd-g'); g.click(); await tick(); out.bubble = (Q('#crd .crd-bub') || {}).textContent || '';
        Q('#crd [data-crd=next]').click(); await tick(); await look('page 2'); out.back2 = !!Q('#crd [data-crd=back]');
        Q('#crd [data-crd=next]').click(); await tick(); Q('#crd [data-crd=next]').click(); await tick(); await look('end'); out.end = (Q('#crd .crd-end h2') || {}).textContent;
        Q('#crd [data-crd=finish]').click(); out.res = await pr; out.closed = !Q('#crd'); out.saved = A.st && A.st.reads && A.st.reads['ZZTEST.KEY.01'];
        const pa = TLCORE.reader.open('ZZTEST.KEY.01', { grade: 3, exit: 'x', ask: { q: 'Which sentence shows Dovid was surprised?', proof: 'Dovid gasped', how: 'Find the words that show a surprise.', look: 'how Dovid felt' } });
        await new Promise(r => { const t = setInterval(() => { if (Q('#crd.pick')) { clearInterval(t); r(); } }, 30); });
        await look('ask'); out.askOpenEarlyAnswer = !!Q('#crd .crd-s.yes'); out.askMain = Q('#crd .tlk-main') ? Q('#crd .tlk-main').textContent : '';
        Q('#crd [data-crds="' + wrong + '"]').click(); await tick(); out.miss = (Q('#crd .crd-fb') || {}).textContent;
        Q('#crd [data-crds="' + proof + '"]').click(); await tick(); out.hit = (Q('#crd .crd-fb') || {}).textContent; out.yes = !!Q('#crd [data-crds="' + proof + '"].yes'); await look('proof');
        Q('#crd [data-crd=finish]').click(); out.askRes = await pa; out.afterAsk = A.st && A.st.reads && A.st.reads['ZZTEST.KEY.01'];
        const pk = TLCORE.reader.open('ZZTEST.KEY.01', { grade: 0, page: 0 }); await new Promise(r => { const t = setInterval(() => { if (Q('#crd .crd-cover')) { clearInterval(t); r(); } }, 30); });
        out.k1 = Q('#crd').className; out.k1home = !!Q('#crd .tlk-home-k3'); TLCORE.reader.close(); out.k1res = await pk;
        return out;
      }, [proof, wrong]);
    };
    for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
      const at = vp.width + 'px: '; let o;
      try { o = await one(vp); } catch (e) { fail(at + 'the Reader crashed: ' + String(e).slice(0, 200)); continue; }
      o.steps.forEach(st => { if (st.mains > 1) fail(at + st.name + ' has ' + st.mains + ' main buttons (at most one)'); if (st.ownButtons) fail(at + st.name + ' draws ' + st.ownButtons + ' button(s) outside the button system'); if (st.wide) fail(at + st.name + ' scrolls sideways'); if (!st.exitTL) fail(at + st.name + ': the way out must be top left'); });
      if (o.backOnFirst) fail(at + 'no Back on the first page');
      if (!o.back2) fail(at + 'Grade 3 gets ‹ Back on page 2');
      if (o.prog !== 'Page 1 of 3') fail(at + 'progress must say Page 1 of 3 (got ' + o.prog + ')');
      if (!/puzzled/.test(o.bubble) || !/figure it out/.test(o.bubble)) fail(at + 'tapping a word must show its meaning (got ' + o.bubble + ')');
      if (o.end !== 'Chapter 1 done!' || !o.res.done || !o.closed || o.saved !== 'd') fail(at + 'finishing must show "Chapter 1 done!", close, and keep it as done (' + JSON.stringify({ end: o.end, res: o.res, saved: o.saved }) + ')');
      if (o.askOpenEarlyAnswer) fail(at + 'the proof must not be shown before he tries');
      if (!/does not say it/.test(o.miss || '') || !/Yes!/.test(o.hit || '') || !o.yes) fail(at + 'tap the sentence: a miss names what to look for, the proof lights up (' + o.miss + ' | ' + o.hit + ')');
      if (o.afterAsk !== 'd') fail(at + 'a question must not change where he stopped reading (got ' + o.afterAsk + ')');
      if (!o.askRes.proof || !o.askRes.proof.right || o.askRes.proof.tries !== 2) fail(at + 'the proof result must say right after 2 tries (' + JSON.stringify(o.askRes.proof) + ')');
      if (!/b-K1/.test(o.k1) || !o.k1home) fail(at + 'a K boy gets the big K1 type and the K-3 Home button (' + o.k1 + ')');
    }
    /* a real book (HoS 2026-12-01: "as close to real reading as can get"): every screen page of a long chapter fits without scrolling, every sentence shows once, in order, and the page turning over is a dead copy */
    for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
      await pg.setViewportSize(vp);
      const bk = await pg.evaluate(async () => {
        const Q = s => document.querySelector(s), out = { seen: [], over: [], live: 0, pages: 0 }, wait = ms => new Promise(r => setTimeout(r, ms));
        if (!A.st) A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' });
        const pr = TLCORE.reader.open('C45.B5.08', { grade: 5, page: 0 }); for (let i = 0; i < 100 && !Q('#crd .crd-cover'); i++) await wait(30);
        if (!Q('#crd .crd-cover')) return { err: 'no cover' };
        Q('#crd [data-crd=start]').click(); await wait(40); out.live = Math.max(out.live, document.querySelectorAll('#crd .crd-flip .crd-s, #crd .crd-flip [data-crd], #crd .crd-flip [data-crds]').length); await wait(700);
        for (let k = 0; k < 80 && TLCORE.reader.state() && TLCORE.reader.state().view === 'page'; k++) {
          const m = Q('#crd .crd-main'); out.pages++; if (m.scrollHeight > m.clientHeight + 1) out.over.push(out.pages + ': ' + (m.scrollHeight - m.clientHeight) + 'px');
          document.querySelectorAll('#crd .crd-main > .crd-page .crd-s').forEach(x => out.seen.push(+x.getAttribute('data-crds')));
          Q('#crd [data-crd=next]').click(); await wait(40); out.live = Math.max(out.live, document.querySelectorAll('#crd .crd-flip .crd-s, #crd .crd-flip [data-crd], #crd .crd-flip [data-crds]').length); await wait(650); }
        TLCORE.reader.close(); await pr; try { out.total = TLCORE.textSentences(await TLCORE.text('C45.B5.08')).length; } catch (e) { out.total = -1; } return out; });
      const at = vp.width + 'px: ';
      if (bk.err) { fail(at + 'the Reader did not open Chapter 8 of Shabbos at the Lighthouse (' + bk.err + ')'); continue; }
      const inOrder = bk.seen.every((x, i) => x === i) && bk.seen.length === bk.total;
      if (!inOrder || !bk.seen.length) fail(at + 'every sentence of a long chapter must show once, in order, across its screen pages (got ' + bk.seen.length + ' of ' + bk.total + ' sentences, all once and in order: ' + inOrder + ')');
      if (bk.over.length) fail(at + 'a screen page of a long chapter must fit without scrolling: ' + bk.over.join(', '));
      if (bk.live) fail(at + 'the page turning over must be a dead copy (no live sentence, button or proof spot in it): found ' + bk.live);
      if (bk.pages < 6) fail(at + 'Chapter 8 must be cut into screen pages (got ' + bk.pages + ')');
    }
    await pg.setViewportSize({ width: 1366, height: 768 });
    if (!fails.length) oks.push('Reader: cover, pages that fit the screen (a long chapter: every sentence once, in order, nothing scrolls, the turning page is a dead copy), tap a word for its meaning, Back from Grade 3, chapter done and kept, tap the sentence that proves it (miss names the step, no early answer), K-1 band; button system only, no sideways scroll at 1366 and 390');
  }
  try { const k1 = await require('./corek1.js')(pg); k1.fails.forEach(f => fails.push(f)); k1.oks.forEach(o => oks.push(o)); } catch (e) { fail('K-1 games crashed: ' + String(e).slice(0, 200)); }
  try { const ks = await require('./corestory.js')(pg); ks.fails.forEach(f => fails.push(f)); ks.oks.forEach(o => oks.push(o)); } catch (e) { fail('K-1 listen-along story test crashed: ' + String(e).slice(0, 200)); }   /* job F helper: the story piece (CoreK1.html) and CoreDataFH3 */
  try { const un = await require('./coreunits.js').page(pg); un.fails.forEach(f => fails.push(f)); un.oks.forEach(o => oks.push(o)); } catch (e) { fail('unit checks (page) crashed: ' + String(e).slice(0, 200)); }
  try { const su = await require('./ssunits.js').page(pg); su.fails.forEach(f => fails.push(f)); su.oks.forEach(o => oks.push(o)); } catch (e) { fail('Social Studies unit checks crashed: ' + String(e).slice(0, 200)); }   /* HoS 2026-11-25 (#432): src/CoreDataS11.html */
  try { const cu = await require('./corewriteui.js')(pg); cu.fails.forEach(f => fails.push(f)); cu.oks.forEach(o => oks.push(o)); } catch (e) { fail('Writing Workshop screens crashed: ' + String(e).slice(0, 200)); }
  try { const qw = await require('./quickwrite.js')(pg); qw.fails.forEach(f => fails.push(f)); qw.oks.forEach(o => oks.push(o)); } catch (e) { fail('quick writes crashed: ' + String(e).slice(0, 200)); }   /* W13 helper, HoS 2026-11-27: src/CoreDataW13H7.html */
  try { for (const [w, h] of [[360, 740], [390, 844], [1366, 768]]) { await pg.setViewportSize({ width: w, height: h }); const ba = await require('./balance.js')(pg); ba.fails.forEach(f => fails.push((w < 600 ? w + 'px: ' : '') + f)); if (w > 600) ba.oks.forEach(o => oks.push(o)); } } catch (e) { fail('balance crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 12, kit-2 */
  try { for (const [w, h] of [[360, 740], [390, 844], [1366, 768]]) { await pg.setViewportSize({ width: w, height: h }); const ln = await require('./lines.js')(pg); ln.fails.forEach(f => fails.push((w < 600 ? w + 'px: ' : '') + f)); if (w > 600) ln.oks.forEach(o => oks.push(o)); } } catch (e) { fail('lines crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 18, kit-2 */
  try { for (const [w, h] of [[360, 740], [390, 844], [1366, 768]]) { await pg.setViewportSize({ width: w, height: h }); const sh = await require('./share.js')(pg); sh.fails.forEach(f => fails.push((w < 600 ? w + 'px: ' : '') + f)); if (w > 600) sh.oks.forEach(o => oks.push(o)); } } catch (e) { fail('share crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 25, kit-4 */
  try { for (const [w, h] of [[360, 740], [390, 844], [1366, 768]]) { await pg.setViewportSize({ width: w, height: h }); const sc = await require('./scoop.js')(pg); sc.fails.forEach(f => fails.push((w < 600 ? w + 'px: ' : '') + f)); if (w > 600) sc.oks.forEach(o => oks.push(o)); } } catch (e) { fail('scoop crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 36, kit-1 */
  try { for (const [w, h] of [[360, 740], [390, 844], [1366, 768]]) { await pg.setViewportSize({ width: w, height: h }); const ma = await require('./mapatlantic.js')(pg); ma.fails.forEach(f => fails.push((w < 600 ? w + 'px: ' : '') + f)); if (w > 600) ma.oks.forEach(o => oks.push(o)); } } catch (e) { fail('map atlantic crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 28, kit-4 */
  await pg.setViewportSize({ width: 390, height: 844 });
  try { const ca = await require('./coreacts.js')(pg); ca.fails.forEach(f => fails.push('390px: ' + f)); } catch (e) { fail('new activity kinds (390 px) crashed: ' + String(e).slice(0, 200)); }
  try { const s3 = await require('./scene3d.js')(pg); s3.fails.forEach(f => fails.push('390px: ' + f)); } catch (e) { fail('scene3d (390 px) crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 4 */
  try { const s4 = await require('./scene3d2.js')(pg); s4.fails.forEach(f => fails.push('390px: ' + f)); } catch (e) { fail('scene3d part 2 (390 px) crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 4b */
  try { const bm = await require('./barmodel.js')(pg); bm.fails.forEach(f => fails.push('390px: ' + f)); } catch (e) { fail('barmodel (390 px) crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 6 */
  try { const co = await require('./coins.js')(pg); co.fails.forEach(f => fails.push('390px: ' + f)); } catch (e) { fail('coins (390 px) crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 11 */
  try { const s5 = await require('./scene3d3.js')(pg); s5.fails.forEach(f => fails.push('390px: ' + f)); } catch (e) { fail('scene3d see inside (390 px) crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 4b, see inside */
  await pg.setViewportSize({ width: 1366, height: 768 });
  try { const ca = await require('./coreacts.js')(pg); ca.fails.forEach(f => fails.push(f)); ca.oks.forEach(o => oks.push(o)); } catch (e) { fail('new activity kinds crashed: ' + String(e).slice(0, 200)); }
  try { const s3 = await require('./scene3d.js')(pg); s3.fails.forEach(f => fails.push(f)); s3.oks.forEach(o => oks.push(o)); } catch (e) { fail('scene3d crashed: ' + String(e).slice(0, 200)); }
  try { const s4 = await require('./scene3d2.js')(pg); s4.fails.forEach(f => fails.push(f)); s4.oks.forEach(o => oks.push(o)); } catch (e) { fail('scene3d part 2 crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 4b */
  try { const bm = await require('./barmodel.js')(pg); bm.fails.forEach(f => fails.push(f)); bm.oks.forEach(o => oks.push(o)); } catch (e) { fail('barmodel crashed: ' + String(e).slice(0, 200)); }
  await pg.setViewportSize({ width: 1366, height: 650 });   /* a real Chromebook tab is shorter than its screen */
  try { const s3 = await require('./scene3d.js')(pg); s3.fails.forEach(f => fails.push('1366x650: ' + f)); } catch (e) { fail('scene3d (1366x650) crashed: ' + String(e).slice(0, 200)); }
  await pg.setViewportSize({ width: 1366, height: 768 });
  try { const co = await require('./coins.js')(pg); co.fails.forEach(f => fails.push(f)); co.oks.forEach(o => oks.push(o)); } catch (e) { fail('coins crashed: ' + String(e).slice(0, 200)); }
  try { const s5 = await require('./scene3d3.js')(pg); s5.fails.forEach(f => fails.push(f)); s5.oks.forEach(o => oks.push(o)); } catch (e) { fail('scene3d see inside crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 4b, see inside */
  /* TLCORE.upgrade: a One Bite lesson for a skill that already has its lesson (job S), with nothing replaced; refusals are named */
  {
    const u = await pg.evaluate(() => {
      const C = window.TLCORE, out = { bad: [] }; if (!C || !C.upgrade) return { bad: ['TLCORE.upgrade is missing'] };
      const id = Object.keys(BANK_ALL).filter(x => /^SCI\.[A-Z]+\.L0[5-9]\.\d\d$/.test(x) && !(window.ONE_BITE || {})[x] && !(C.up || {})[x]).sort()[0];
      if (!id) return { bad: ['no Science skill without a One Bite lesson to test with'] };
      const keepQ = JSON.stringify(BANK_ALL[id]), n0 = C.clash.length, bite = { band: 'E45', today: 'Test', do: [], your: [] };
      const n = C.upgrade('ZZTEST', { bite: { [id]: bite, 'SCI.NOPE.L05.99': bite } });
      if (n !== 1 || ONE_BITE[id] !== bite) out.bad.push('a real skill must get its One Bite lesson (got ' + n + ')');
      if (JSON.stringify(BANK_ALL[id]) !== keepQ) out.bad.push('the skill\'s own questions must not change');
      if (!C.clash.slice(n0).some(x => /SCI\.NOPE\.L05\.99: upgrade of a skill that has no lesson/.test(x))) out.bad.push('a skill with no lesson must be refused and named');
      const other = { band: 'E45', today: 'Other' }; C.upgrade('ZZTEST2', { bite: { [id]: other } });
      if (ONE_BITE[id] !== bite || !C.clash.slice(n0).some(x => x.indexOf('ZZTEST2 ' + id) === 0)) out.bad.push('a second upgrade must never replace the first, and must be named');
      delete ONE_BITE[id]; delete C.up[id]; C.clash.length = n0;   /* put the page back */
      return out;
    }).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 200)] }));
    u.bad.forEach(b => fail('TLCORE.upgrade: ' + b));
    if (!u.bad.length) oks.push('TLCORE.upgrade: an existing skill gets a One Bite lesson with its questions untouched; a skill with no lesson, and a second upgrade, are refused and named');
  }
  try { const rk = await require('./corereadkinds.js')(pg); rk.fails.forEach(f => fails.push(f)); rk.oks.forEach(o => oks.push(o)); } catch (e) { fail('read and proof kinds crashed: ' + String(e).slice(0, 200)); }
  try { const sm = await require('./showmefirst.js')(pg); sm.fails.forEach(f => fails.push(f)); sm.oks.forEach(o => oks.push(o)); } catch (e) { fail('Show me first crashed: ' + String(e).slice(0, 200)); }
  try { const cs = await require('./calmshow.js')(pg); cs.fails.forEach(f => fails.push(f)); cs.oks.forEach(o => oks.push(o)); } catch (e) { fail('Calm celebrations crashed: ' + String(e).slice(0, 200)); }
  try { const cc = await require('./calmcoins.js')(pg); cc.fails.forEach(f => fails.push(f)); cc.oks.forEach(o => oks.push(o)); } catch (e) { fail('Coins off the lesson crashed: ' + String(e).slice(0, 200)); }   /* HoS 2026-12-01 */
  try { const qm = await require('./quietmode.js')(pg); qm.fails.forEach(f => fails.push(f)); qm.oks.forEach(o => oks.push(o)); } catch (e) { fail('Quiet mode crashed: ' + String(e).slice(0, 200)); }   /* issue #469 */
  try { const bo = await require('./bonustests.js').page(pg); bo.fails.forEach(f => fails.push(f)); bo.oks.forEach(o => oks.push(o)); } catch (e) { fail('Bonus offer crashed: ' + String(e).slice(0, 200)); }   /* HoS 2026-12-01: the bonus offer after a lesson (src/BonusOffer.html) */
  try { const hf = await require('./howfold.js')(pg); hf.fails.forEach(f => fails.push(f)); hf.oks.forEach(o => oks.push(o)); } catch (e) { fail('Phone How to do it fold crashed: ' + String(e).slice(0, 200)); }
  try { const lp = await require('./learnpeek.js')(pg); lp.fails.forEach(f => fails.push(f)); lp.oks.forEach(o => oks.push(o)); } catch (e) { fail('Long learn card crashed: ' + String(e).slice(0, 200)); }   /* HoS 2026-12-18 */
  try { const sz = pg.viewportSize(); for (const [w, h] of [[390, 844], [1366, 768]]) { await pg.setViewportSize({ width: w, height: h }); const gl = await require('./scene3dglobe.js')(pg); gl.fails.forEach(f => fails.push((w < 600 ? '390px: ' : '') + f)); if (w > 600) gl.oks.forEach(o => oks.push(o)); } if (sz) await pg.setViewportSize(sz); } catch (e) { fail('scene3d globe crashed: ' + String(e).slice(0, 200)); }   /* KIT-WISHLIST line 29, kit-2 */
  try { const ef = await require('./effects.js')(pg); ef.fails.forEach(f => fails.push(f)); ef.oks.forEach(o => oks.push(o)); } catch (e) { fail('Effects switch crashed: ' + String(e).slice(0, 200)); }   /* HoS 2026-12-01 */
  if (!fails.length) oks.push('core skills (page): ' + got.mine.length + ' core lesson(s) loaded, no clash' + (notYet.length ? '; listed, no lesson yet (hidden from boys): ' + notYet.length : ''));
  return { fails, oks };
}

const FIXTURE_TEXT = `id: ZZTEST.ANTS.01
title: The Busy Ant Colony
grade: 5
kind: article
topic: Ants
source: original
---
${'An ant colony is like a busy town. Every ant has a job to do, and the whole colony works together. '.repeat(30)}

The queen lays the eggs. Worker ants find food, and soldier ants guard the nest.
===
When Avi and his Zaidy watched an ant hill in the park, they counted more than fifty ants in one minute. "They never stop," said Avi.
--- words
colony: a big group of ants that live and work together
`;

module.exports = { server, page };
