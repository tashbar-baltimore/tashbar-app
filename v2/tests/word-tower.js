/* 2.0 TEST: The Word Tower (v2/app/games/word-tower/), the reading game, played as a made-up boy.
   1. The bank: one level per reading lesson that names the Word Tower, in skill order, each with the lesson's skill code and page;
      8 items a level; every pick has 3 different lanterns; every 'word' key is a word of its message; every 'line' key is exactly one
      sentence of its message; the judge says yes to the key and no to every other choice on the screen.
   2. The page: builds v2/, opens a floor the way a lesson does (?skill=...&from=lesson), plays the opening and the whole night at
      1366x768 with 2 misses on purpose, and the first 3 messages at 390x844. Checks: no page errors; a miss shows the bar and the
      message comes back; the night ends on the payoff and the end card; "Back to the lesson" posts half-done; one pay (preview) per
      first-try right; nothing wider than the screen. WT_SHOTS=<dir> saves pictures.
   Run alone: node v2/tests/word-tower.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'word-tower');
  /* ---------- 1. the bank ---------- */
  const win = {}; if (fs.existsSync(path.join(D, 'rr-bank.js'))) new Function('window', fs.readFileSync(path.join(D, 'rr-bank.js'), 'utf8'))(win); new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.TOWERBANK, bad = [];
  B.levels.forEach((l, n) => {
    if (l.n !== n) bad.push(l.id + ' out of order');
    if (!fs.existsSync(path.join(R, 'v2', 'app', l.lesson + '.html'))) bad.push(l.id + ': no lesson page ' + l.lesson);
    else if (fs.readFileSync(path.join(R, 'v2', 'app', l.lesson + '.js'), 'utf8').indexOf("code: '" + l.skill + "'") < 0) bad.push(l.id + ': ' + l.lesson + ' is not ' + l.skill);
    if (l.items.length < 8) bad.push(l.id + ': ' + l.items.length + ' items (want 8)');
    l.items.forEach((d, i) => { const t = l.id + '#' + i;
      if (!d[2] || !d[4]) bad.push(t + ': no ask or no why');
      /* review GAME6-ART-3: a Level 1 message has its own miss reason, and the reason never holds the answer */
      if (/^R1-/.test(l.id)) { if (!d[5]) bad.push(t + ': no miss reason'); else { const ans = d[0] === 'pick' ? d[3][0] : d[0] === 'word' ? d[3][0] : '';
        if (ans && new RegExp('\\b' + ans.replace(/[^A-Za-z ]/g, '') + '\\b', 'i').test(d[5])) bad.push(t + ': the miss reason gives the answer (' + ans + ')'); } }
      let screen = [];
      if (d[0] === 'pick') { if (new Set(d[3]).size !== 3) bad.push(t + ': not 3 different lanterns'); screen = d[3]; }
      else if (d[0] === 'word') { const toks = d[1].split(/\s+/).map(w => w.replace(/^[“"']+|[.,!?;:”"']+$/g, '')).filter(Boolean); d[3].forEach(k => { if (!toks.some(w => B.norm(w) === B.norm(k))) bad.push(t + ': key ' + k + ' is not in the message'); }); screen = toks; }
      else if (d[0] === 'line') { const ls = B.lines(d[1]); if (ls.filter(s => s === d[3]).length !== 1) bad.push(t + ': the key is not one sentence of the message'); if (ls.length < 3) bad.push(t + ': fewer than 3 sentences to aim at'); screen = ls; }
      else bad.push(t + ': unknown kind ' + d[0]);
      const yes = screen.filter(c => B.judge(l.id, i, c).ok);
      if (d[0] !== 'word' && yes.length !== 1) bad.push(t + ': ' + yes.length + ' choices on the screen are judged right');
      if (d[0] === 'word' && yes.length < 1) bad.push(t + ': no word judged right'); }); });
  /* every built reading lesson whose game is the Word Tower has its floor */
  const pw = {}; new Function('window', fs.readFileSync(path.join(R, 'v2', 'app', 'stage', 'plan.js'), 'utf8'))(pw);
  const want = Object.keys(pw.HALF_PLAN || {}).filter(k => pw.HALF_PLAN[k].game === 'word-tower' && fs.existsSync(path.join(R, 'v2', 'app', k + '.html')));
  want.forEach(k => { if (!B.levels.some(l => l.lesson === k)) bad.push(k + ' is built but has no floor'); });
  if (bad.length) out.fails.push('Word Tower bank: ' + bad.slice(0, 8).join('; ')); else out.oks.push('Word Tower bank: ' + B.levels.length + ' floors, ' + B.levels.reduce((a, l) => a + l.items.length, 0) + ' messages; every key judged right and every other choice wrong; ' + want.length + ' built lessons each have a floor');
  if (!browser) return out;
  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2tower-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Word Tower: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
  const SHOTS = process.env.WT_SHOTS; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  async function play(w, h, all, misses, lv, flat) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], tag = w + 'x' + h + '-' + lv.id;
    /* REV-K1-TOWER MUST-1: on Level 1 a stand-in voice (speaks 300 ms + 70 ms a letter) logs every line and every line cut short */
    if (/^R1-/.test(lv.id)) await pg.addInitScript(() => { window.SpeechSynthesisUtterance = function (t) { this.text = t; }; const ss = {}; let busy = 0, tm = null; window.__said = [];
      try { Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true }); } catch (e) { window.speechSynthesis = ss; }
      ss.getVoices = () => [{ name: 'Google US English', lang: 'en-US', default: true }]; Object.defineProperty(ss, 'speaking', { get: () => !!busy }); Object.defineProperty(ss, 'pending', { get: () => false });
      ss.cancel = () => { if (busy) window.__said.push('CUT'); busy = 0; clearTimeout(tm); };
      Object.defineProperty(ss, 'speak', { writable: false, value: (u) => { if (busy) window.__said.push('CUT'); clearTimeout(tm); busy = 1; window.__said.push(String(u.text)); tm = setTimeout(() => { busy = 0; if (u.onend) u.onend({}); }, (300 + 70 * String(u.text).length) / 3); } }); });   /* not replaced by the quiet voice below; a third of real time, as the run is sped up */
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = 8; window.__wtRobot = true; window.WTSAIL_SPEED = 3; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.__posted = []; const p = window.parent; window.parent.postMessage = function (m) { window.__posted.push(m); }; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: 'no' }); }
      return r.abort(); });
    let k = 0, tshot = 0; const shot = async n => { if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, tag + '-' + String(k++).padStart(2, '0') + '-' + n + '.png') }); };
    try {
      await pg.goto('http://v2.test/games/word-tower/index.html?skill=' + lv.skill + '&from=lesson' + (flat ? '&flat=1' : '')); await pg.waitForSelector('#go', { timeout: 20000 }); await shot('title');
      await pg.click('#go');
      await pg.waitForSelector('.gk-open', { timeout: 8000 }).catch(() => {}); await pg.waitForTimeout(500); await shot('opening');
      const skip = await pg.$('.gk-skip'); if (skip) await skip.click();
      if (/^R1-/.test(lv.id)) {   /* K1-TOWER: a Level 1 floor opens with Watch me: a hand shows one move on a message of its own, never scored */
        const dm = await pg.waitForSelector('.wt-demo ~ .wt-hand.on', { timeout: 9000, state: 'attached' }).catch(() => null); if (dm) { await pg.waitForSelector('.wt-demo .wt-dv.lit', { timeout: 4000 }).catch(() => {}); await pg.waitForTimeout(400); await shot('watch-me'); }
        const d0 = await pg.evaluate(() => ({ s: window.__tower.state(), ask: !!document.querySelector('.wt-card .wt-ask'), lit: !!document.querySelector('.wt-demo .wt-dv.ans'), mine: document.querySelectorAll('.wt-card [data-v]').length }));
        if (!dm || !d0.lit || d0.ask || d0.mine || !(d0.s.demo && d0.s.demo.shown) || d0.s.firsts || d0.s.done) out.fails.push('Word Tower ' + tag + ': no Watch me before the first message, or it could be answered or scored ' + JSON.stringify({ hand: !!dm, ask: d0.ask, mine: d0.mine, demo: d0.s.demo, firsts: d0.s.firsts }));
        else out.oks.push('Word Tower ' + tag + ': Watch me came first (a ' + d0.s.demo.kind + ' message of its own; nothing to tap, nothing scored)');
      }
      await pg.waitForSelector('.wt-card .wt-ask', { timeout: 20000 });
      if (/^R1-/.test(lv.id)) {   /* K1-TOWER: he does nothing: the question is said again once; the boat is never bumped while he reads */
        const i0 = await pg.evaluate(() => window.__tower.state()); await pg.waitForTimeout(13000); const i1 = await pg.evaluate(() => window.__tower.state());
        const bumped = i0.sail && i1.sail && i1.sail.hits > i0.sail.hits;
        if (i1.reminders !== 1 || (i1.cur || {}).seq !== (i0.cur || {}).seq || bumped) out.fails.push('Word Tower ' + tag + ': idle: ' + JSON.stringify({ reminders: i1.reminders, bumped: bumped }));
        else out.oks.push('Word Tower ' + tag + ': 13 s with no touch: the question was said once more, the message stayed' + (i1.sail ? ', no rock bumped the boat' : ''));
        /* HoS DEC25 23:55: Level 1 is not read to him by force: on opening he heard the question, not the message; the speaker reads the message */
        const rd = await pg.evaluate(() => { const t = window.__tower.state(), d = window.__tower.B.by[t.lv].items[t.cur.i], said = (window.__said || []).filter(x => x !== 'CUT');
          const msg = d[1] ? d[1].replace(/<[^>]+>/g, '').split(/(?<=[.!?])\s/)[0].trim() : '', open = said.filter(x => x.indexOf(d[2]) >= 0)[0] || '';
          return { msg, open, ask: d[2] }; });
        await pg.click('.wt-card .wt-say'); await pg.waitForTimeout(400);
        const sp = await pg.evaluate(() => (window.__said || []).filter(x => x !== 'CUT').slice(-1)[0] || '');
        const forced = rd.msg && rd.open.indexOf(rd.msg.split(' ').slice(0, 3).join(' ')) >= 0 && rd.open !== sp;
        if (!rd.open || forced || (rd.msg && sp.indexOf(rd.msg.split(' ').slice(0, 3).join(' ')) < 0)) out.fails.push('Word Tower ' + tag + ': Level 1 reading: opened with "' + rd.open.slice(0, 90) + '", the speaker said "' + sp.slice(0, 90) + '"');
        else out.oks.push('Word Tower ' + tag + ': Level 1 opens with the question only ("' + rd.open.slice(0, 50) + '"); the speaker reads the message ("' + sp.slice(0, 40) + '...")');
      }
      let missed = 0, seen = 0, wide = 0, steered = 0, sea = 0;
      for (let step = 0; step < 30; step++) {
        await pg.waitForFunction(() => document.querySelector('.wt-card .wt-ask') && !document.querySelector('.gk-miss') || document.querySelector('.gk-pay') || document.querySelector('.wt-end'), null, { timeout: 15000 });
        if (await pg.$('.gk-pay, .wt-end')) break;
        const st = await pg.evaluate(() => window.__tower.state());
        if (!all && seen >= 3) break;
        const cs = await pg.$$eval('.wt-card [data-v]', bs => bs.map(b => b.dataset.v));
        const keys = cs.filter(c => B.judge(lv.id, st.cur.i, c).ok), no = cs.filter(c => !B.judge(lv.id, st.cur.i, c).ok);
        if (!keys.length) { out.fails.push('Word Tower ' + tag + ': no right choice on the screen for item ' + st.cur.i); break; }
        if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2)) wide++;
        if (seen === 0) await shot('message');
        /* G-TOWER pass 4: P pauses: the clock stands still and a break box has the focus; Escape goes on from the same message */
        if (st.sail && seen === 2) { await pg.keyboard.press('p'); await pg.waitForTimeout(300); const t1 = await pg.evaluate(() => window.__tower.sail().state().t); await pg.waitForTimeout(1200);
          const pz = await pg.evaluate(() => ({ t: window.__tower.sail().state().t, box: !!document.querySelector('.wt-pause'), f: !!document.activeElement.closest('.wt-pause') }));
          if (pz.t !== t1 || !pz.box || !pz.f) out.fails.push('Word Tower ' + tag + ': Pause did not stop the clock or hold the focus (' + JSON.stringify(pz) + ')');
          await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); const back = await pg.evaluate(() => ({ seq: window.__tower.state().cur.seq, box: !!document.querySelector('.wt-pause') }));
          if (back.box || back.seq !== st.cur.seq) out.fails.push('Word Tower ' + tag + ': after Pause the same message did not come back'); }
        const miss = missed < misses && no.length && seen % 3 === 1;
        const v = miss ? no[0] : keys[0];
        const sel = '.wt-card [data-v="' + v.replace(/"/g, '\\"') + '"]';
        /* THE SAIL HOME (sail.js): on a 3D night, one pick is answered the boat's way: he steers into the gap of his lantern and sails through */
        const st3 = st.sail; if (st3) sea++;
        if (st3 && !miss && !steered && st.cur.kind === 'pick' && st3.labels) {
          const j = st3.labels.indexOf(v); await pg.evaluate(j => window.__tower.sail().drive({ lane: j, go: true }), j);
          await pg.waitForFunction(q => { const t = window.__tower.state(); return (t.cur || {}).seq !== q || (t.sail && t.sail.gstate !== 'open') || document.querySelector('.gk-pay, .wt-end'); }, st.cur.seq, { timeout: 20000 })
            .then(() => { steered = 1; }).catch(() => out.fails.push('Word Tower ' + tag + ': steering into the gap of the right lantern did not answer'));
          await pg.evaluate(() => window.__tower.sail() && window.__tower.sail().drive({})); await shot('steered');
        } else await pg.click(sel);
        await pg.waitForTimeout(500); if (seen === 0) await shot('aim');
        if (st3) {   /* 3D: a right answer lights the safe gap (or she is already through it); a wrong pick puts its lantern out */
          const t = await pg.evaluate(() => window.__tower.state());
          if (t.cur && t.cur.seq === st.cur.seq && t.sail) { const ok = ['clear', 'passed', 'none', 'home'].indexOf(t.sail.gstate) >= 0;
            if (!miss && !ok) out.fails.push('Word Tower ' + tag + ': a right answer did not light the gap (' + t.sail.gstate + ')');
            if (miss && ok) out.fails.push('Word Tower ' + tag + ': a miss lit the gap');
            if (miss && st.cur.kind === 'pick' && st3.labels && !t.sail.out.some(Boolean)) out.fails.push('Word Tower ' + tag + ': a wrong pick did not put its lantern out'); }
        } else {
        /* the beam swings from the lamp onto what he tapped (GAME6-1 review) */
        const bm = await pg.evaluate(s => { const t = window.__tower.state(), el = document.querySelector(s), orb = [].filter.call(document.querySelectorAll('#gal [data-v]'), x => x.dataset.v === el.dataset.v)[0], b = (orb || el).getBoundingClientRect(), a = document.querySelector('#aim').getBoundingClientRect();
          const tx = b.left + b.width / 2, ty = b.top + b.height / 2, ex = t.lamp.x + Math.cos(t.aim.ang * Math.PI / 180) * t.aim.len, ey = t.lamp.y + Math.sin(t.aim.ang * Math.PI / 180) * t.aim.len;
          return { off: Math.hypot(ex - tx, ey - ty), on: document.querySelector('#aim').classList.contains('on'), box: a.width > 20 }; }, sel);
        if (!bm.on || !bm.box || bm.off > 25) out.fails.push('Word Tower ' + tag + ': the beam did not land on his pick (' + JSON.stringify(bm) + ')'); }
        if (miss) {
          missed++;
          if (missed >= 2) {   /* review GAME6-ART-2: the second miss on a floor opens How to do it by itself (from a lesson, with "Back to the lesson") */
            await pg.waitForSelector('.wt-why', { timeout: 5000 }).catch(() => out.fails.push('Word Tower ' + tag + ': the second miss did not open How to do it'));
            const bk = await pg.evaluate(() => !!document.querySelector('#wt-back')), fromL = /from=lesson/.test(pg.url());
            if (bk !== fromL) out.fails.push('Word Tower ' + tag + ': "Back to the lesson" on the second miss ' + (fromL ? 'missing' : 'shown outside a lesson'));
            if (missed === 2) await shot('teach');
            await pg.click('.wt-why .wt-gold').catch(() => {}); await pg.waitForTimeout(300);
            const same2 = await pg.evaluate(() => window.__tower.state().cur);
            if (same2.i !== st.cur.i || same2.seq !== st.cur.seq) out.fails.push('Word Tower ' + tag + ': after the teaching the same message did not stay');
            seen++; continue;
          }
          await pg.waitForSelector('.gk-miss', { timeout: 5000 }); await pg.waitForTimeout(400); await shot('miss');
          const zs = await pg.evaluate(() => window.__tower.state()); if (zs.zoom || zs.pops) out.fails.push('Word Tower ' + tag + ': a miss got a zoom or a trick name (ZOOM-AND-TRICKS)');
          const sm = await pg.evaluate(s => ({ shown: !!document.querySelector('.wt-show, .wt-ok'), dim: document.querySelector(s).disabled, moved: [document.documentElement, document.body, document.querySelector('#ui'), document.querySelector('.wt-play')].some(e => e && (e.scrollLeft || e.scrollTop)) }), sel);
          if (sm.moved) out.fails.push('Word Tower ' + tag + ': the scene scrolled away on a miss');
          if (sm.shown) out.fails.push('Word Tower ' + tag + ': a miss showed the answer');
          if (!sm.dim) out.fails.push('Word Tower ' + tag + ': his wrong pick is not dimmed');
          /* G-TOWER pass 4: keyboard focus stays in the feedback box (Tab never reaches the message behind it) */
          if (missed === 1) { const fin = []; for (let z = 0; z < 4; z++) { await pg.keyboard.press('Tab'); fin.push(await pg.evaluate(() => !!document.activeElement.closest('.gk-miss'))); }
            if (fin.some(x => !x)) out.fails.push('Word Tower ' + tag + ': Tab left the miss box (' + fin.join(',') + ')'); }
          const how = await pg.$('.gk-miss .gk-how'); if (how && missed === 1) { await how.click(); await pg.waitForSelector('.wt-why'); await pg.waitForTimeout(1500); await shot('how');
            /* G-TOWER pass 4: on a find-the-sentence message How to do it is a worked example: each sentence checked, exactly one shows it */
            const co = await pg.evaluate(() => { const c = document.querySelector('.wt-coach'); return c ? { yes: c.querySelectorAll('.wt-rows li.yes').length, no: c.querySelectorAll('.wt-rows li.no').length, inBox: !!document.activeElement.closest('.wt-coach') } : null; });
            if (st.cur.kind !== 'word' && (co ? co.yes !== 1 || co.no < 1 : !(await pg.evaluate(() => /Ask: does this one show/.test((document.querySelector('.wt-why') || {}).textContent || ''))))) out.fails.push('Word Tower ' + tag + ': How to do it neither worked an example (exactly one Yes) nor gave the check-each-sentence steps (' + JSON.stringify(co) + ')');
            if (co && !co.inBox) out.fails.push('Word Tower ' + tag + ': the worked example does not have the focus');
            await pg.click('.wt-why .wt-gold'); }
          else await pg.click('.gk-miss .gk-gotit');
          await pg.waitForTimeout(300);
          const same = await pg.evaluate(() => window.__tower.state().cur);
          if (same.i !== st.cur.i || same.seq !== st.cur.seq) out.fails.push('Word Tower ' + tag + ': after a miss the same message did not stay');
        } else { await pg.waitForTimeout(300); if (seen === 2) await shot('right'); if (!tshot && (await pg.evaluate(() => window.__tower.state().pops))) { tshot = 1; await shot('trick'); }
          await pg.waitForFunction(q => (window.__tower.state().cur || {}).seq !== q || document.querySelector('.gk-pay, .wt-end'), st.cur.seq, { timeout: 20000 }); }
        seen++;
      }
      if (!flat && !sea) out.fails.push('Word Tower ' + tag + ': no 3D sea (he never steered)');
      if (flat && sea) out.fails.push('Word Tower ' + tag + ': ?flat=1 still opened the 3D sea');
      if (all && !flat && !steered) out.fails.push('Word Tower ' + tag + ': no pick was answered by steering');
      if (all) {
        await pg.waitForSelector('.gk-pay', { timeout: 20000 }); await pg.waitForTimeout(600); await shot('payoff'); await pg.click('.gk-payok');
        await pg.waitForSelector('.wt-end #back', { timeout: 8000 }); await shot('end');
        const s = await pg.evaluate(() => window.__tower.state());
        if (s.stage.firstTry !== s.firsts) out.fails.push('Word Tower ' + tag + ': paid ' + s.stage.firstTry + ' times for ' + s.firsts + ' first-try right answers');
        if (s.firsts !== 8 - missed) out.fails.push('Word Tower ' + tag + ': ' + s.firsts + ' first-try, want ' + (8 - missed));
        /* zoom and tricks: quick first-try right answers play tricks, never the same twice in a row */
        const tr = s.tricks || []; if (tr.length < 2) out.fails.push('Word Tower ' + tag + ': quick right answers played ' + tr.length + ' tricks');
        for (let k = 1; k < tr.length; k++) if (tr[k] === tr[k - 1]) out.fails.push('Word Tower ' + tag + ': the same trick twice in a row (' + tr[k] + ')');
        await pg.click('#back'); const posted = await pg.evaluate(() => window.__posted);
        if (posted.indexOf('half-done') < 0) out.fails.push('Word Tower ' + tag + ': Back to the lesson did not post half-done');
        else out.oks.push('Word Tower ' + tag + ': opened at ' + lv.id + ' from the lesson, played the night with ' + missed + ' misses, ' + (steered ? 'a pick steered through its gap, ' : '') + (s.secs ? 'home in ' + s.secs + ' s, ' : '') + ' tricks ' + (s.tricks || []).join(' ') + ', (he found each one himself, the answer never shown), the beam on every pick, payoff and end card, ' + s.firsts + ' paid, Back to the lesson posts half-done');
      } else out.oks.push('Word Tower ' + tag + ': first ' + seen + ' messages played');
      if (/^R1-/.test(lv.id)) { const said = await pg.evaluate(() => window.__said || []), SEA = /^(Rocks!|Follow the beam|Bump!|A rock!|That lantern is out|Steer into a gap|Read it first|First tap the answer)/;
        const sea = said.filter(x => SEA.test(x)).length, cut = said.filter((x, i) => SEA.test(x) && said[i + 1] === 'CUT').length;
        if (said.length < 3) out.fails.push('Word Tower ' + tag + ': the stand-in voice heard ' + said.length + ' lines (the check saw nothing)');
        else if (cut) out.fails.push('Word Tower ' + tag + ': ' + cut + ' of ' + sea + ' sea lines were cut off by the next line: ' + JSON.stringify(said.slice(0, 30)).slice(0, 400));
        else out.oks.push('Word Tower ' + tag + ': ' + sea + ' sea lines said, none cut off (' + said.length + ' lines said; ' + said.filter(x => x === 'CUT').length + ' other lines cut, by his own taps)'); }
      if (wide) out.fails.push('Word Tower ' + tag + ': wider than the screen on ' + wide + ' messages');
      if (errs.length) out.fails.push('Word Tower ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      if (SHOTS) { await pg.goto('http://v2.test/games/word-tower/index.html'); await pg.waitForSelector('#go'); await pg.evaluate(() => window.__tower.map()); await pg.waitForTimeout(300); await shot('map'); }
    } catch (e) { out.fails.push('Word Tower ' + tag + ': ' + String(e).slice(0, 220)); }
    await ctx.close();
  }
  await play(1366, 768, true, 2, B.levels[8]);   /* R6-3: a two-boat night (floors take turns: storm, fog, two boats) */
  await play(390, 844, false, 1, B.levels[1]);   /* R3-2: a fog night */
  await play(1366, 768, false, 1, B.levels[0], true);   /* R3-1: a storm night on the painting (?flat=1: a screen without 3D) */
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach(x => console.log(' ok ' + x)); r.fails.forEach(x => console.log(' FAIL ' + x)); console.log('FAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
}
