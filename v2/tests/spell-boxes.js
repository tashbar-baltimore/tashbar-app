/* v2/tests/spell-boxes.js: WORD STUDY spelling boxes (audit leads 2026-12-20, Grade 2 Word Study Unit 1 warm-up "cat").
   1. The box count never contradicts Watch me: a maker that hides the word's length (more boxes than letters) gets a growing line,
      one box per letter put plus one empty box, never a row of 5 boxes for a 3-sound word.
   2. A wrong spelling shows its letters in red (never the plain "put" colour under a red message); a right one in green.
   3. The message after Check is on the screen at Chromebook (1366x768) and phone (390x844) size.
   Variants: right answer, a plausible wrong answer (a missing first letter), a letter taken back and put again.
   Run alone: node v2/tests/spell-boxes.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary' };
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2spell-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('spell-boxes: build failed: ' + String(e.stderr || e).slice(0, 300)); return out; }
  const CASES = [{ page: 'g2-words/ws1', screen: 'review1', word: 'cat' }, { page: 'g2-words/ws1', screen: 'review2', word: 'pin' }];
  for (const C of CASES) for (const [w, h] of [[1366, 768], [390, 844]]) for (const mode of ['right', 'wrong', 'undo']) {
    const tag = `${C.page} ${C.screen} ${w}x${h} ${mode}`;
    const pg = await browser.newPage({ viewport: { width: w, height: h } }); const errs = [];
    pg.on('pageerror', e => errs.push(e.message));
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto(`http://v2.test/${C.page}.html`); await pg.waitForTimeout(500);
      const ok = await pg.evaluate(id => { const s = (PV.L.screens || []).find(x => x.id === id); if (!s) return false; window.__pv = { id }; s.run(s); return true; }, C.screen);
      if (!ok) { out.fails.push(tag + ': no screen ' + C.screen); await pg.close(); continue; }
      await pg.waitForTimeout(300);
      const nBox = () => pg.$$eval('.spbox', x => x.length);
      const word = await pg.evaluate(() => (document.querySelector('#sph') ? 1 : 0));
      if (!word) { out.fails.push(tag + ': not a spelling screen'); await pg.close(); continue; }
      const b0 = await nBox();
      if (b0 > C.word.length) out.fails.push(`${tag}: ${b0} empty boxes for "${C.word}" before any letter (the count must not contradict Watch me)`);
      const put = async L => { const t = await pg.$(`.sptile:not([disabled]):text-is("${L}")`); if (!t) throw new Error('no tile ' + L); await t.click(); await pg.waitForTimeout(40); };
      const letters = mode === 'wrong' ? C.word.slice(1).split('') : C.word.split('');
      for (const L of letters) await put(L);
      if (mode === 'undo') { await pg.click('.spbox >> nth=1'); await pg.waitForTimeout(40); await put(C.word[1]); }
      const b1 = await nBox();
      if (b1 > letters.length + 1) out.fails.push(`${tag}: ${b1} boxes after ${letters.length} letters (one empty box at most)`);
      await pg.click('#spk'); await pg.waitForTimeout(400);
      const st = await pg.evaluate(() => { const f = document.querySelector('#fb'), r = f.getBoundingClientRect();
        return { cls: f.className, onScreen: r.top >= 0 && r.bottom <= innerHeight + 1 && r.height > 0,
          boxes: [...document.querySelectorAll('.spbox')].map(b => (b.textContent ? b.textContent : '_') + (b.classList.contains('good') ? '+' : b.classList.contains('bad') ? '-' : '')) }; });
      const want = mode === 'wrong' ? 'no' : 'ok';
      if (!new RegExp('\\b' + want + '\\b').test(st.cls)) out.fails.push(`${tag}: message is "${st.cls}", expected ${want}`);
      if (!st.onScreen) out.fails.push(`${tag}: the message after Check is off the screen`);
      const mark = mode === 'wrong' ? '-' : '+';
      if (!st.boxes.length || st.boxes.some(b => b === '_' || !b.endsWith(mark))) out.fails.push(`${tag}: boxes after Check ${st.boxes.join(' ')} (every letter ${mark === '-' ? 'red' : 'green'}, no empty box)`);
      if (st.boxes.map(b => b[0]).join('') !== letters.join('')) out.fails.push(`${tag}: boxes show ${st.boxes.join('')}, put ${letters.join('')}`);
    } catch (e) { out.fails.push(tag + ': ' + e.message); }
    if (errs.length) out.fails.push(tag + ': page error ' + errs[0]);
    await pg.close();
  }
  if (!out.fails.length) out.oks.push('spelling boxes: growing line, red/green letters, message on screen (2 words x 2 sizes x right/wrong/undo)');
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  console.log(r.fails.length ? 'FAILS\n' + r.fails.join('\n') : r.oks.join('\n')); process.exit(r.fails.length ? 1 : 0); })();
