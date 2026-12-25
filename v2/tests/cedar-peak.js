/* 2.0 TEST: The Cedar Peak Cup (v2/app/games/cedar-peak/), the math ski race (seat G-SKI), played as a made-up student.
   1. The bank: every level names a built lesson and a skill; every item has 3 different gates with its key among them, two near-miss gates
      that are each a named mistake, a prompt, a "How to do it" and a one-line WHY of at most 10 words for each wrong gate; every lesson that
      half.js sends here opens a level that exists.
   2. The page: builds v2/, plays the opening and one run at 1366x768 (two misses of the SAME mistake: the miss card shows the place chart,
      the second brings "Let us learn it again"), to the end card; then 4 gates at 390x844. No page errors; the page never holds the key;
      nothing wider than the screen. SHOTS=<dir> saves pictures of each screen.
   3. The course (MONDAY 2026-12-22): in the run the course bends, mogul rows come and a jump clears them, and the section changes.
   4. The fun (MONDAY 2026-12-22 humor, danger, suspense): a snow slide comes in The Wall, the Pine Ridge racer shows off and tumbles,
      and Coach Shimon's hat (SKI1 #15) blows away once, between gates: never on screen while he picks a gate.
   5. CEDAR-PEAK-2 (HoS 12-23 rules 1, 5, 6): 5 clean gates in a row bank a turbo that never fires by itself (his throttle stays 1);
      P pauses (the slope's own clock stops, no gate rises) and P again goes on; Down held slows him and lets go.
   Run alone: node v2/tests/cedar-peak.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'cedar-peak');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  /* ---------- 1. the bank ---------- */
  const win = {}; win.window = win; ['bank.js', 'help.js'].forEach(f => new Function('window', fs.readFileSync(path.join(D, f), 'utf8'))(win));
  const B = win.PEAKBANK, H = win.PEAKHELP; let n = 0;
  B.levels.forEach(l => {
    if (!fs.existsSync(path.join(R, 'v2', 'app', l.lesson + '.html'))) out.fails.push('Cedar Peak ' + l.id + ': no lesson page ' + l.lesson);
    if (!/^MATH\./.test(l.skill)) out.fails.push('Cedar Peak ' + l.id + ': no skill code');
    if (l.items.length < 30) out.fails.push('Cedar Peak ' + l.id + ': only ' + l.items.length + ' items');
    l.items.forEach((d, i) => { n++; const it = B.item(l.id, i), a = B.judge(l.id, i, '').right, tag = 'Cedar Peak ' + l.id + '#' + i + ' (' + d.q + ')';
      if (JSON.stringify(it).indexOf('"a":') >= 0) out.fails.push(tag + ': the item on the page holds its key');
      if (it.gates.length !== 3 || new Set(it.gates).size !== 3) out.fails.push(tag + ': gates ' + it.gates.join(' / '));
      if (it.gates.indexOf(a) < 0) out.fails.push(tag + ': the right answer ' + a + ' is not a gate');
      if (!H.prompt(it).say || !H.howTo(it).steps.length) out.fails.push(tag + ': no prompt or How to do it');
      it.gates.filter(g => g !== a).forEach(g => { const j = B.judge(l.id, i, g), line = H.missSay(it, j.right, j.mistake);
        if (!j.mistake || j.mistake === 'other') out.fails.push(tag + ': gate ' + g + ' is not a named mistake');
        if (line.split(/\s+/).length > 10) out.fails.push(tag + ': WHY line over 10 words: ' + line);
        if (!/cp-chart/.test(H.why(it, j.right, j.mistake))) out.fails.push(tag + ': the miss shows no place chart'); });
      if (!B.judge(l.id, i, a).ok) out.fails.push(tag + ': the judge says its own key is wrong'); });
  });
  /* the handoff: every half.js line for cedar-peak opens a level that exists */
  const hw = { location: { pathname: '/x', search: '' } }; hw.window = hw; new Function('window', 'location', 'localStorage', fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'half.js'), 'utf8'))(hw, hw.location, { getItem() { return null; }, setItem() {} });
  const HALF = hw.HALF || hw.TLHALF; const map = HALF && HALF.map ? HALF.map : null;
  if (map) Object.keys(map).filter(k => map[k].game === 'cedar-peak').forEach(k => { const h = map[k], lv = (h.lv || '').split(',')[0];
    const L = lv ? B.level(lv) : B.levels.find(x => x.skill === h.skill);
    if (!L) out.fails.push('Cedar Peak: ' + k + ' opens no level (' + (h.lv || h.skill) + ')'); else if (L.lesson !== k) out.fails.push('Cedar Peak: ' + k + ' opens ' + L.id + ', the level of ' + L.lesson); });
  if (!out.fails.length) out.oks.push('Cedar Peak bank: ' + B.levels.length + ' levels, ' + n + ' items, every wrong gate a named mistake with its line and picture');

  /* ---------- 2. the page ---------- */
  const dist = path.join(R, 'v2', 'dist'); if (!process.env.V2_BUILT) cp.execFileSync('node', [path.join(R, 'v2', 'build.js')], { stdio: 'ignore' });
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg' };
  const SH = process.env.SHOTS;
  async function play(w, h, gates) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = 'Cedar Peak ' + w + 'x' + h;
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    const shot = async (nm) => { if (SH) await pg.screenshot({ path: path.join(SH, 'cp-' + w + '-' + nm + '.png') }); };
    try {
      await pg.goto('http://v2.test/games/cedar-peak/index.html?gk5=0'); await pg.waitForFunction(() => window.__peak && document.querySelector('#go'), null, { timeout: 30000 });
      await shot('title'); await pg.click('#go');
      await pg.waitForSelector('.gk-skip', { timeout: 8000 }).catch(() => {});
      const op = await pg.evaluate(() => ({ st: window.GKIT && window.GKIT.state.opening, warn: window.GKIT ? window.GKIT.warnings.slice() : ['no GKIT'] }));
      if (!op.st || op.st.of !== 3) out.fails.push(tag + ': a first Start shows no 3-scene story'); else if (op.warn.length) out.fails.push(tag + ': game kit warnings: ' + op.warn.join(' | '));
      await pg.waitForTimeout(1200); await shot('story');
      await pg.click('.gk-skip').catch(() => {});
      await pg.waitForFunction(() => window.__peak.state().R, null, { timeout: 15000 });
      await pg.evaluate(() => { window.__peak.W.speed(40); const rec = window.__cpRec = { bend: 0, mog: 0, secs: {}, jump: 0, slide: 0, say: 0, oops: 0, hat: 0, hatOver: 0 };
        new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.classList && n.classList.contains('cp-say')) rec.say++; if (n.classList && n.classList.contains('cp-hat')) rec.hat++; }))).observe(document.body, { childList: true });
        setInterval(() => { const W = window.__peak.W, s = window.__peak.state(); rec.bend = Math.max(rec.bend, Math.abs(W.bendNow())); const m = W.moguls(); rec.mog = Math.max(rec.mog, m.length);
          if (m.some(d => d > 1 && d < 8) && W.jump()) rec.jump++; if (s.R && s.R.sec != null) rec.secs[s.R.sec] = 1; if (s.armed && W.gatesUp() && document.querySelector('.cp-hat:not(.out)')) rec.hatOver++; if (s.R) { rec.slide = Math.max(rec.slide, s.R.slides || 0); rec.oops = Math.max(rec.oops, s.R.rivalOops || 0); } }, 100); });
      await pg.evaluate(() => { const r = window.__cpThr = { max: 1, turbo: 0 }; setInterval(() => { const s = window.__peak.state(); r.max = Math.max(r.max, window.__peak.W.stats().thr); if (s.R) r.turbo = Math.max(r.turbo, s.R.turbo || 0); }, 100); });
      let made = {}, missed = 0, again = false, sawChart = false;
      let coached = 0, supply = 0;
      for (let g = 0; g < gates + coached; g++) {
        await pg.waitForFunction(() => { const s = window.__peak.state(); return !s.R || (s.armed && window.__peak.W.gatesUp()); }, null, { timeout: 60000 });
        const s = await pg.evaluate(() => { const s = window.__peak.state(); return { R: !!s.R, cur: s.cur }; });
        if (!s.R) break;
        if (g === 0 && !s.cur.coach) out.fails.push(tag + ': the first gate of a new level is not the coached Together gate (Coach shows you first)');
        if (s.cur.coach) { coached = 1; const sc = await pg.evaluate(() => { const r = window.__peak.state().R; return { right: r.right, asked: r.asked, k: r.k }; }); if (sc.right || sc.asked) out.fails.push(tag + ': Watch me counted in his score'); }
        if (JSON.stringify(s.cur).indexOf('"a"') >= 0) out.fails.push(tag + ': the item on the page holds its key');
        if (s.cur.build) {   /* SUPPLY RUN (stage 2): one row per non-zero digit; ski to the flag worth that place; a row is not a gate of its own */
          const b = s.cur.build, pl = b.places[b.row], want = String(b.dig[pl] * [100, 10, 1][pl]), w2 = await pg.evaluate(() => window.__peak.W.stats().gates);
          if (!w2.includes(want) || w2.filter(x => /^\d+$/.test(x) && +x % (b.dig[pl]) === 0).length !== 3) out.fails.push(tag + ': a supply row does not show its digit in the three places: ' + w2.join('/'));
          supply++; coached++; const seq1 = await pg.evaluate(() => window.__peak.state().seq);
          await pg.keyboard.press(String(w2.indexOf(want) + 1));
          await pg.waitForFunction(([q, r]) => { const s = window.__peak.state(); return !s.R || s.seq !== q || (s.cur && s.cur.build && s.cur.build.row > r && s.armed); }, [seq1, b.row], { timeout: 30000 });
          continue; }
        const words = await pg.evaluate(() => window.__peak.W.stats().gates), j = B.judge(s.cur.lv, s.cur.i, '');
        let lane = words.indexOf(j.right);
        /* miss on purpose (big screen): the first two times a gate's mistake matches one he already made, or the first two misses */
        let m = -1; if (gates > 10 && missed < 2 && g >= 2) words.forEach((x, k) => { if (k !== lane && m < 0) { const mk = s.cur.lv + ':' + H.family(s.cur.kind) + ':' + B.judge(s.cur.lv, s.cur.i, x).mistake; if (missed === 0 || made[mk]) m = k; } });
        if (g === 3 && SH) await shot('gates');
        const seq0 = await pg.evaluate(() => window.__peak.state().seq);
        if (m >= 0) { made[s.cur.lv + ':' + H.family(s.cur.kind) + ':' + B.judge(s.cur.lv, s.cur.i, words[m]).mistake] = 1; missed++;
          await pg.keyboard.press(String(m + 1)); await pg.waitForSelector('#skion', { timeout: 30000 });
          sawChart = sawChart || await pg.evaluate(() => !!document.querySelector('#why .cp-chart')); if (missed === 1) await shot('miss');
          await pg.click('#skion');
          if (missed === 2) { await pg.waitForSelector('.cp-again', { timeout: 5000 }).then(() => { again = true; }).catch(() => {}); await shot('again'); await pg.click('#gotit').catch(() => {}); }
        } else { await pg.keyboard.press(String(lane + 1)); await pg.waitForFunction(q => !window.__peak.state().R || window.__peak.state().seq !== q, seq0, { timeout: 30000 }); }
      }
      if (gates > 10 && !supply) out.fails.push(tag + ': Build the number had no supply run (stage 2)');
      if (gates > 10) {   /* 5. the turbo is banked, never automatic */
        const t = await pg.evaluate(() => window.__cpThr);
        if (!t.turbo) out.fails.push(tag + ': 5 clean gates in a row banked no turbo'); else if (t.max > 1) out.fails.push(tag + ': the speed went up by itself (throttle ' + t.max + ') with no turbo fired'); else out.oks.push(tag + ': a turbo was banked (' + t.turbo + ') and nothing sped him up by itself');
      } else {   /* 5. pause and exact resume; slower held and let go (keyboard) */
        const a = await pg.evaluate(() => { const s = window.__peak.state(); return { R: !!s.R, c: window.__peak.W.clock(), seq: s.seq }; });
        if (a.R) { await pg.keyboard.press('p'); await pg.waitForTimeout(150); const b = await pg.evaluate(() => ({ c: window.__peak.W.clock(), pz: !!document.querySelector('#pz') })); await pg.waitForTimeout(2000);
          const c = await pg.evaluate(() => ({ c: window.__peak.W.clock(), seq: window.__peak.state().seq })); await pg.keyboard.press('p'); await pg.waitForTimeout(600);
          const d = await pg.evaluate(() => ({ c: window.__peak.W.clock(), pz: !!document.querySelector('#pz') }));
          if (!b.pz || c.c !== b.c || d.pz || !(d.c > c.c)) out.fails.push(tag + ': P did not pause and resume the slope exactly (' + JSON.stringify([b, c, d]) + ')'); else out.oks.push(tag + ': P pauses the slope (its clock stops) and P again goes on');
          await pg.keyboard.down('ArrowDown'); await pg.waitForTimeout(200); const e = await pg.evaluate(() => window.__peak.W.stats().thr); await pg.keyboard.up('ArrowDown'); await pg.waitForTimeout(100); const f = await pg.evaluate(() => window.__peak.W.stats().thr);
          if (!(e < 1) || f !== 1) out.fails.push(tag + ': Down held did not slow him, or did not let go (' + e + ', ' + f + ')'); else out.oks.push(tag + ': Down held slows him; let go, he is back to his speed'); }
      }
      if (gates > 10) {
        const rec = await pg.evaluate(() => window.__cpRec);   /* MONDAY section 2: the course bends, mogul rows come, he jumps them, the ground changes */
        if (rec.bend < 3) out.fails.push(tag + ': the course never bent (' + rec.bend.toFixed(1) + ')'); else if (!rec.mog || !rec.jump) out.fails.push(tag + ': no mogul rows to jump');
        else if (Object.keys(rec.secs).length < 3) out.fails.push(tag + ': the course changed ' + Object.keys(rec.secs).length + ' times in a run'); else out.oks.push(tag + ': the course bends, mogul rows come and he jumps them, ' + Object.keys(rec.secs).length + ' sections in a run');
        /* HUMOR, DANGER, SUSPENSE (Meir 2026-12-22): a snow slide in The Wall, and the comic rival shows off, tumbles and talks (never about a miss) */
        if (!rec.slide) out.fails.push(tag + ': no snow slide in The Wall'); else if (!rec.oops || !rec.say) out.fails.push(tag + ': the Pine Ridge racer never did his show-off tumble (' + rec.oops + ' tumbles, ' + rec.say + ' lines)');
        else out.oks.push(tag + ': a snow slide in The Wall; the Pine Ridge racer tumbled ' + rec.oops + ' time(s), ' + rec.say + ' comic lines');
        if (rec.hat !== 1) out.fails.push(tag + ': the coach\'s hat flew ' + rec.hat + ' times in a run (want once)'); else if (rec.hatOver) out.fails.push(tag + ': the coach\'s hat was on screen while he picked a gate'); else out.oks.push(tag + ': the coach\'s hat blew away once, between gates, gone before he picked');
        if (!sawChart) out.fails.push(tag + ': a miss shows no place chart'); else out.oks.push(tag + ': a miss names the mistake and shows the place chart');
        if (!again) out.fails.push(tag + ': the same mistake twice did not bring "Let us learn it again"'); else out.oks.push(tag + ': the same mistake twice brings "Let us learn it again"');
        await pg.waitForFunction(() => !window.__peak.state().R && document.querySelector('.gk-pay, .sl-end'), null, { timeout: 90000 }).catch(() => out.fails.push(tag + ': the run never ended'));
        await pg.waitForTimeout(800); await shot('payoff');
        if (await pg.$('.gk-pay button, .gk-go')) { await pg.click('.gk-pay button, .gk-go').catch(() => {}); await pg.waitForTimeout(600); }
        await shot('end');
        if (!await pg.$('.sl-end')) out.fails.push(tag + ': no end card'); else out.oks.push(tag + ': a full run plays to the end card');
      }
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push(tag + ': wider than the screen');
      if (errs.length) out.fails.push(tag + ': page errors: ' + errs.slice(0, 3).join(' | ')); else out.oks.push(tag + ': ' + gates + ' gates, no page errors');
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200) + (errs.length ? ' (page: ' + errs[0] + ')' : '')); }
    await ctx.close();
  }
  /* G-SKI-5: PATROL PICK-UP at 1366 by keys (one extra piece, then Drop one, so the load is exact) and TRAIL MARKERS at 390 by taps */
  async function gk5(w, h, mode) {
    const tag = 'Cedar Peak ' + (mode === 'pick' ? 'Patrol Pick-up' : 'Trail Markers') + ' ' + w, touch = w < 700;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; try { localStorage.clear(); } catch (e) {} });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/cedar-peak/index.html?lv=' + (mode === 'pick' ? 'P1' : 'P4') + '&from=lesson&gk5=' + mode); await pg.waitForFunction(() => window.__peak && window.__peak.state().R, null, { timeout: 60000 });
      const S = () => pg.evaluate(() => { const s = window.__peak.state(); return { armed: s.armed, cur: s.cur, right: s.R && s.R.right, up: window.__peak.W.gatesUp(), why: !!(document.querySelector('#why') && !document.querySelector('#why').hidden), line: window.__peak.W.pk().line }; });
      let done = false, dropped = false, r0 = null, n = 0; const t0 = Date.now();
      while (!done && Date.now() - t0 < 240000) {
        const s = await S(); const c = s.cur;
        if (s.why) { const b = await pg.$('#skion'); if (b) await b.click().catch(() => {}); await pg.waitForTimeout(300); continue; }
        if (c && c.pk && c.pk.list && !c.pk.judged) { if (r0 == null) r0 = s.right;
          await pg.evaluate(() => { if (window.__ctl) return; const W = window.__peak.W; let held = null, extra = true; const press = k => { if (held === k) return; if (held) dispatchEvent(new KeyboardEvent('keyup', { key: held })); held = k; if (k) dispatchEvent(new KeyboardEvent('keydown', { key: k })); };
            window.__ctl = setInterval(() => { const c = window.__peak.state().cur; if (!c || !c.pk || c.pk.judged) { press(null); clearInterval(window.__ctl); window.__ctl = null; return; }
              const st = W.stats(), got = c.pk.got, dig = Object.assign({}, c.pk.dig), k0 = c.pk.list[0].kind; if (extra) dig[k0]++;
              if (extra && got[k0] >= dig[k0]) { extra = false; dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace' })); window.__dropped = true; }
              const up = W.__pkList().filter(o => o.s > st.Tr + 0.3).sort((a, b) => a.s - b.s), nx = up[0]; if (!nx) { press(null); return; }
              let tx; if (got[nx.kind] < dig[nx.kind]) tx = nx.x; else { const nn = up.slice(1).find(o => got[o.kind] < dig[o.kind]); const cs = [-4.2, -1.4, 1.4, 4.2].filter(x => Math.abs(x - nx.x) > 2).sort((a, b) => Math.abs(a - (nn ? nn.x : st.x)) - Math.abs(b - (nn ? nn.x : st.x))); tx = cs[0]; }
              press(st.x < tx - 0.25 ? 'ArrowRight' : st.x > tx + 0.25 ? 'ArrowLeft' : null); }, 40); });
          await pg.waitForFunction(() => { const c = window.__peak.state().cur; return !c || !c.pk || c.pk.judged; }, null, { timeout: 120000, polling: 200 });
          await pg.waitForFunction(() => window.__pkLast, null, { timeout: 10000 }).catch(() => {});
          const e = await pg.evaluate(() => { const L = window.__pkLast || {}; window.__pkLast = null; return { ok: L.ok, got: L.got, dig: L.dig, right: L.right, dropped: !!window.__dropped }; });
          /* REV-G-SKI-6 SHOULD-1: the test's own steering can miss a grab at a low frame rate; a short load on the first field gets one more field (the game's second Pick-up), a wrong judge on a full load never does */
          const short = e.got && e.dig && ['h', 't', 'o'].some(y => e.got[y] < e.dig[y]) && !['h', 't', 'o'].some(y => e.got[y] > e.dig[y]);
          if (!e.ok && short && !pg.__retried) { pg.__retried = true; r0 = null; await pg.evaluate(() => { window.__dropped = false; }); out.oks.push(tag + ': (note) the test drive missed a grab (' + JSON.stringify(e.got) + ' for ' + JSON.stringify(e.dig) + '), judged a miss as it should be; trying the next field'); continue; }
          if (!e.dropped) out.fails.push(tag + ': Drop one never ran'); if (!e.ok) out.fails.push(tag + ': an exact load (after Drop one) was not judged right: ' + JSON.stringify(e.got) + ' for ' + JSON.stringify(e.dig));
          else if (e.right !== r0 + 1) out.fails.push(tag + ': the right load did not count (' + r0 + ' then ' + e.right + ')');
          else out.oks.push(tag + ': by keys he loaded exactly ' + JSON.stringify(e.dig) + ' (one extra, then Drop one), judged right and counted'); done = true; break; }
        if (c && c.ln && !c.ln.done && s.line && !pg.__idled) {   /* REV-G-SKI-5 MUST-1: the first line he does nothing: his skis are on the gold flag, so he crosses on the start number and it is a miss, never counted */
          pg.__idled = true; const ri = s.right; await pg.waitForFunction(() => { const c = window.__peak.state().cur; return !c || !c.ln || c.ln.done; }, null, { timeout: 40000, polling: 150 });
          const e = await pg.evaluate(() => { const s = window.__peak.state(); return { ok: s.cur && s.cur.ok, right: s.R.right, at: window.__peak.W.pk().line ? window.__peak.W.pk().line.at : null }; });
          if (e.ok || e.right !== ri) out.fails.push(tag + ': a skier who never moved on the line was counted right (from the gold flag ' + c.ln.start + ')'); else out.oks.push(tag + ': still on the line: his skis sit on the gold flag (' + c.ln.start + '), crossing there is a miss, not counted');
          continue; }
        if (c && c.ln && !c.ln.done && s.line) { if (r0 == null) { r0 = s.right; c.want = +(await pg.evaluate(([lv, i]) => window.__peak.B.judge(lv, i, '').right, [c.lv, c.i])); pg.__want = c.want; }
          const at = s.line.at; if (at !== pg.__want) { if (touch) await pg.touchscreen.tap(at < pg.__want ? w * 0.9 : w * 0.1, h * 0.6); else await pg.keyboard.press(at < pg.__want ? 'ArrowRight' : 'ArrowLeft'); await pg.waitForTimeout(140); continue; }
          if (s.line.d < 3) { await pg.waitForFunction(() => { const c = window.__peak.state().cur; return !c || !c.ln || c.ln.done; }, null, { timeout: 30000, polling: 150 });
            const e = await pg.evaluate(() => { const s = window.__peak.state(); return { ok: s.cur && s.cur.ok, right: s.R.right }; });
            if (!e.ok) out.fails.push(tag + ': crossing on the right mark (' + pg.__want + ') was not judged right'); else if (e.right !== r0 + 1) out.fails.push(tag + ': the right mark did not count');
            else out.oks.push(tag + ': by ' + (touch ? 'taps' : 'keys') + ' he moved mark by mark to ' + pg.__want + ' and crossed: judged right, counted'); done = true; break; }
          await pg.waitForTimeout(150); continue; }
        if (s.armed && s.up && c && c.gates && c.gates.length) { n++; const r = String(await pg.evaluate(([lv, i]) => window.__peak.B.judge(lv, i, '').right, [c.lv, c.i])); const k = Math.max(0, c.gates.indexOf(r));
          if (touch) { const sc = await pg.evaluate(k => window.__peak.W.screenOf(k), k); if (sc) await pg.touchscreen.tap(sc.x, sc.y); await pg.waitForTimeout(200); if (await pg.$('#skigo:not([hidden])')) await pg.tap('#skigo').catch(() => {}); } else await pg.keyboard.press(String(k + 1));
          await pg.waitForFunction(q => window.__peak.state().seq !== q, await pg.evaluate(() => window.__peak.state().seq), { timeout: 40000, polling: 200 }).catch(() => {}); continue; }
        await pg.waitForTimeout(200);
      }
      if (!done) out.fails.push(tag + ': never reached ' + mode + ' (' + n + ' gates)');
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push(tag + ': wider than the screen');
      if (errs.length) out.fails.push(tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200)); }
    await ctx.close();
  }
  /* G-SKI-6 Twin Ridges (P3): rows of gates, the hundreds, the tens, the ones. 1366 by keys: the first ridge is skied with one wrong row
     on purpose (a miss that names the place, never counted); then a ridge skied right row by row is judged right and counted. 390 by taps: right. */
  async function ridge(w, h) {
    const tag = 'Cedar Peak Twin Ridges ' + w, touch = w < 700, ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; try { localStorage.clear(); } catch (e) {} });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/cedar-peak/index.html?lv=P3&from=lesson&gk5=ridge'); await pg.waitForFunction(() => window.__peak && window.__peak.state().R, null, { timeout: 60000 });
      const S = () => pg.evaluate(() => { const s = window.__peak.state(); return { armed: s.armed, cur: s.cur, right: s.R && s.R.right, seq: s.seq, up: window.__peak.W.gatesUp(), why: !!(document.querySelector('#why') && !document.querySelector('#why').hidden) }; });
      const go = async k => { if (touch) { const sc = await pg.evaluate(k => window.__peak.W.screenOf(k), k); if (sc) await pg.touchscreen.tap(sc.x, sc.y); await pg.waitForTimeout(200); if (await pg.$('#skigo:not([hidden])')) await pg.tap('#skigo').catch(() => {}); } else await pg.keyboard.press(String(k + 1)); };
      let planted = false, missSeen = false, done = false, n = 0, r0 = null; const t0 = Date.now();
      while (!done && Date.now() - t0 < 360000) {
        const s = await S(), c = s.cur;
        if (s.why) { const b = await pg.$('#skion'); if (b) await b.click().catch(() => {}); await pg.waitForTimeout(300); continue; }
        if (!(s.armed && s.up && c && c.gates && c.gates.length)) { await pg.waitForTimeout(200); continue; }
        if (c.rr) { const p = c.rr.row, a = Math.floor(c.rr.n[0] / [100, 10, 1][p]) % 10, b = Math.floor(c.rr.n[1] / [100, 10, 1][p]) % 10, want = a > b ? 0 : a < b ? 2 : 1;
          if (r0 == null) r0 = s.right;
          if (!planted) { planted = true; const bad = want === 1 ? 0 : 1; await go(bad); await pg.waitForFunction(q => window.__peak.state().seq !== q || (document.querySelector('#why') && !document.querySelector('#why').hidden), s.seq, { timeout: 40000, polling: 200 }).catch(() => {});
            await pg.waitForFunction(() => document.querySelector('#why') && !document.querySelector('#why').hidden && document.querySelector('#why .sl-mine s'), null, { timeout: 30000, polling: 150 }).catch(() => {});
            const e = await pg.evaluate(() => { const s = window.__peak.state(), q = x => { const n = document.querySelector(x); return n ? n.textContent.trim() : null; }; return { px: s.cur && s.cur.px, right: s.R.right, mine: q('#why .sl-mine s'), good: q('#why .sl-good b') || q('#why .sl-good strong') || (document.querySelector('#why .sl-good') && document.querySelector('#why .sl-good').lastChild.textContent.trim()) }; });
            const rowGates = [String(c.rr.n[0]), 'Same', String(c.rr.n[1])];   /* REV-G-SKI-6 MUST-1: his row gate vs this row's right gate, never one sign twice */
            if (e.mine !== rowGates[bad] || e.good !== rowGates[want] || e.mine === e.good) out.fails.push(tag + ': the miss card shows "' + e.mine + '" vs "' + e.good + '"; this row was "' + rowGates[bad] + '" vs "' + rowGates[want] + '"');
            if (!e.px || !/hundreds|tens|ones/.test(e.px)) out.fails.push(tag + ': a wrong row did not name the place (' + e.px + ')'); else if (e.right !== r0) out.fails.push(tag + ': a wrong ridge counted as right'); else { missSeen = true; out.oks.push(tag + ': a wrong row is a miss that names the place: "' + e.px + '"; the card shows ' + e.mine + ' (his gate) vs ' + e.good + ' (the right gate)'); }
            r0 = null; continue; }
          await go(want);
          if (want === 1) { await pg.waitForFunction(r => { const c = window.__peak.state().cur; return c && c.rr && c.rr.row > r && window.__peak.W.gatesUp(); }, p, { timeout: 40000, polling: 150 }).catch(() => {}); continue; }
          await pg.waitForFunction(q => window.__peak.state().seq !== q, s.seq, { timeout: 40000, polling: 200 }).catch(() => {});
          const e = await pg.evaluate(() => window.__peak.state().R.right);
          if (e !== r0 + 1) out.fails.push(tag + ': a ridge skied right row by row was not counted (' + r0 + ' then ' + e + ', ' + c.rr.n.join(' vs ') + ')');
          else out.oks.push(tag + ': by ' + (touch ? 'taps' : 'keys') + ' he skied ' + c.rr.n.join(' vs ') + ' place by place (' + (p + 1) + ' rows): judged right, counted'); done = true; break; }
        n++; const r = String(await pg.evaluate(([lv, i]) => window.__peak.B.judge(lv, i, '').right, [c.lv, c.i])); await go(Math.max(0, c.gates.indexOf(r)));
        await pg.waitForFunction(q => window.__peak.state().seq !== q, s.seq, { timeout: 40000, polling: 200 }).catch(() => {});
      }
      if (!done) out.fails.push(tag + ': never finished a ridge (' + n + ' gates, ' + Math.round((Date.now() - t0) / 1000) + ' s, ridges ' + JSON.stringify(await pg.evaluate(() => { const s = window.__peak.state(); return { ridges: s.R && s.R.ridges, k: s.R && s.R.k, q: s.R && s.R.q.length, cur: s.cur && { rr: s.cur.rr, kind: s.cur.kind } }; }).catch(() => null)) + ')'); if (!missSeen) out.fails.push(tag + ': the planted miss was never seen');
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push(tag + ': wider than the screen');
      if (process.env.CP_SHOT) await pg.screenshot({ path: process.env.CP_SHOT + '-ridge-' + w + '.png' });
      if (errs.length) out.fails.push(tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200)); }
    await ctx.close();
  }
  if (process.env.CP_ONLY === 'ridge') { await ridge(1366, 768); await ridge(390, 844); return out; }
  if (process.env.CP_ONLY === 'gk5') { await gk5(1366, 768, 'pick'); await gk5(390, 844, 'line'); return out; }
  await play(1366, 768, 24);
  await play(390, 844, 4);
  await gk5(1366, 768, 'pick'); await gk5(390, 844, 'line');
  await ridge(1366, 768); await ridge(390, 844);
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
