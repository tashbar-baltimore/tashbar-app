/* THE GAME CHECKS (games master prompt 2.0, Part 4, gate 0 d; board row G-KIT). Run on every pull request against EVERY game, so a new
   game gets them by registering itself; nothing here names a game.
   server(): on the real server code, for every game in GC_GAMES:
     - B11 LADDER ORDER: every level's skill is a real rung of its subject's ladder (src/Placement.js: the K-8 lists, and for a subject with
       no list of its own, e.g. Lashon Kodesh LK.*, the curriculum index in id order, plIdxList_), and the levels run in the ladder's order
       (a level never comes after a level on a later rung of the same ladder);
     - ANSWER KEY: every level has items, no item twice, and the server gives every item ONE right answer (a non-empty string), the same
       one the page will be told; masters only names real rungs and real levels; practices only names real rungs, never a masters key;
     - its target speed is a number of milliseconds for every grade 2-8.
   Games that were live before these checks and break one are listed in tests/gamecheck-baseline.json with what they break; that list may
   only shrink (never add a game or a break to it), and a listed game may not break anything new.
   page(pg): the browser part (B1, B3, B4, B5, B6, B7 played by a simulated boy) is added game by game as each game exposes its check log
   (window.GAMECHECK); see docs/games/GAME-KIT-PLAN.md. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm'), fs = require('fs'), path = require('path');

function server() {
  const fails = [], oks = [];
  const rt = createRuntime({ store: { books: {}, props: {} } });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const all = JSON.parse(vm.runInContext(`(function () {
    plCore_();
    var lists = [MATH_K8, READ_K8, SCI_K8, LANG_K8, SS_K12], out = {};
    function ladderOf(skill) {
      for (var i = 0; i < lists.length; i++) { var ids = (lists[i] || []).map(function (x) { return x[0]; }), n = ids.indexOf(skill); if (n >= 0) return { lad: 'K8-' + i, at: n }; }
      var seg = String(skill).split('.')[0], ix = plIdxList_(seg).map(function (x) { return x[0]; }), m = ix.indexOf(skill);
      return m >= 0 ? { lad: 'IDX-' + seg, at: m } : null;
    }
    Object.keys(GC_GAMES).forEach(function (g) {
      var G = GC_GAMES[g], o = { levels: [], masters: G.masters || {}, practices: G.practices === undefined ? [] : G.practices, target: [] };
      for (var gr = 2; gr <= 8; gr++) o.target.push(G.target ? G.target(gr) : null);
      (G.levels || []).forEach(function (l) {
        var items = [], keys = {}, dup = 0, noAns = 0;
        try { items = l.items() || []; } catch (e) { items = []; }
        items.forEach(function (d) { var k = JSON.stringify(d); if (keys[k]) dup++; keys[k] = 1; var a = gcRight_(G, l.id, d); if (a == null || String(a) === '') noAns++; });
        o.levels.push({ id: l.id, skill: l.skill, rung: ladderOf(l.skill), n: items.length, dup: dup, noAns: noAns });
      });
      out[g] = o;
    });
    return JSON.stringify(out);
  })()`, rt.ctx));
  let base = {};
  try { base = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'gamecheck-baseline.json'), 'utf8')).games || {}; } catch (e) { base = {}; }
  const ids = Object.keys(all);
  ids.forEach(g => {
    const G = all[g], bad = [];
    G.levels.forEach(l => {
      if (!l.rung) bad.push('B11 ' + l.id + ': ' + l.skill + ' is not a rung of any ladder');
      if (!l.n) bad.push('KEY ' + l.id + ': no items');
      if (l.dup) bad.push('KEY ' + l.id + ': ' + l.dup + ' items twice');
      if (l.noAns) bad.push('KEY ' + l.id + ': ' + l.noAns + ' items with no right answer');
    });
    /* order: on each ladder, a level never comes after a level on a later rung */
    const top = {};
    G.levels.forEach(l => {
      if (!l.rung) return; const t = top[l.rung.lad];
      if (t && l.rung.at < t.at) bad.push('B11 ' + l.id + ' (' + l.skill + ') comes after ' + t.id + ' (' + t.skill + '), a later rung');
      if (!t || l.rung.at > t.at) top[l.rung.lad] = { at: l.rung.at, id: l.id, skill: l.skill };
    });
    const lvIds = G.levels.map(l => l.id), skills = G.levels.map(l => l.skill);
    Object.keys(G.masters).forEach(sk => {
      if (skills.indexOf(sk) < 0) bad.push('KEY masters names ' + sk + ', which no level teaches');
      (G.masters[sk] || []).forEach(id => { if (lvIds.indexOf(id) < 0) bad.push('KEY masters ' + sk + ' names level ' + id + ', which does not exist'); });
    });
    /* practices (BOTH skills, docs/games/CORE-API.md): a list of real skills its levels practise, never also a masters key (the lesson check decides those) */
    if (!Array.isArray(G.practices)) bad.push('KEY practices must be a list of skill ids (got ' + JSON.stringify(G.practices) + ')');
    else G.practices.forEach(sk => {
      if (skills.indexOf(sk) < 0) bad.push('KEY practices names ' + sk + ', which no level teaches');
      if (Object.prototype.hasOwnProperty.call(G.masters, sk)) bad.push('KEY practices names ' + sk + ', which is also a masters key (a skill is GAME or BOTH, not both)');
    });
    if (G.target.some(t => !(t > 0))) bad.push('KEY target(grade) must give milliseconds for grades 2-8 (got ' + G.target.join(',') + ')');
    const known = base[g] || [], fresh = bad.filter(b => known.indexOf(b) < 0);
    fresh.forEach(b => fails.push('game checks: ' + g + ': ' + b));
    const gone = known.filter(b => bad.indexOf(b) < 0);
    if (gone.length) fails.push('game checks: ' + g + ' no longer breaks ' + gone.length + ' line(s) of tests/gamecheck-baseline.json: take them out (the list only shrinks): ' + gone.slice(0, 3).join(' | '));
  });
  Object.keys(base).forEach(g => { if (ids.indexOf(g) < 0) fails.push('game checks: tests/gamecheck-baseline.json lists ' + g + ', which is not a game: take it out'); });
  oks.push('game checks (server): ' + ids.length + ' games (' + ids.join(', ') + '): every level a real rung in ladder order, every item one right answer, masters and practices real' + (Object.keys(base).length ? ' (known breaks of live games held in tests/gamecheck-baseline.json)' : ''));
  return { fails, oks };
}

/* the browser half: a simulated boy plays every game that is on the page and has a server side, in staff preview (nothing saved or
   paid), at Chromebook size and phone size, and the check measures (games master prompt 2.0, Part 2):
     B1  at most 3 s with no question on screen after an answer (dead time), and the answers a minute a boy who thinks 1.5 s would reach
         (12 for letter, word and fact games; 4 for a game that registers pace: 'build');
     B3  every answer changes the screen within 100 ms (sound and motion at once), and a miss shows its why for 2 s (nothing new for 1.8 s);
     B4  the thing he answers is big: the question's text (in a choices game, the key tiles; in a world-input game (TLGAME.isWorld()), the star or lamp he answers, from TLGAME.targetPx()) at least 48 px at 1366x768, 40 px on a phone;
     B5  a spoken line for every item (read-aloud has words to say before he answers);
     B6  nothing unfinished: no page error, no "TODO", "undefined", "NaN", "null" or "[object" text, and the world draws something (a canvas);
     B7  frames a second while playing, with the CPU slowed 4 times (measured and reported; a gate once the kit's world is in: CI machines
         have no graphics card, so a number there is not yet a Chromebook's).
   Live games' known breaks are in tests/gamecheck-baseline.json under "page" (only shrinks). */
function views() {
  const rt = createRuntime({ store: { books: {}, props: {} } });
  return JSON.parse(vm.runInContext(`(function () { var out = {}; Object.keys(GC_GAMES).forEach(function (g) { var G = GC_GAMES[g]; G.id = g;
    var v = gcView_(G, { lv: {}, days: {}, boss: {} }, 'TEST-GK1', 5, '2026-12-03'); v.levels.forEach(function (l) { l.state = 'open'; }); v.placed = true; v.preview = true; v.cur = v.levels[0].id;
    v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; out[g] = v; }); return JSON.stringify(out); })()`, rt.ctx));
}
async function page(pg) {
  const fails = [], oks = [], V = views(), seen = {};
  let base = {}; try { base = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'gamecheck-baseline.json'), 'utf8')).page || {}; } catch (e) { base = {}; }
  let cdp = null; try { cdp = await pg.context().newCDPSession(pg); } catch (e) { cdp = null; }
  const errs = []; const onErr = e => errs.push(String(e).slice(0, 200)); pg.on('pageerror', onErr);
  const ids = await pg.evaluate(gs => gs.filter(g => window.TLGAME && TLGAME.has(g)), Object.keys(V));
  const fps = {};
  for (const vp of [{ width: 1366, height: 768, px: 48 }, { width: 390, height: 844, px: 40 }]) {
    await pg.setViewportSize({ width: vp.width, height: vp.height });
    for (const g of ids) {
      errs.length = 0;
      if (cdp && vp.width > 1000) try { await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); } catch (e) {}
      let r; try { r = await pg.evaluate(async ([g, V0, PX, wide]) => {
        const out = { bad: [], m: {} }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
        const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 5000)) { if (fn()) return true; await sleep(30); } return false; };
        const orig = window.google.script.run;
        const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
          return (...a) => setTimeout(() => { if (k === 'gcPreview') return okf && okf(JSON.parse(JSON.stringify(V0))); return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
        window.google.script.run = chain(null, null);
        const KEEP = { st: A.st, view: A.view, tok: SRV.token };
        try {
          SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GK1', name: 'Made-up Boy' }); A.st.grade = 5; A.st.skills = {};
          TLGAME.open(g, { from: 'test', preview: 'staff-test', grade: 5 });
          if (!(await waitFor(() => Q('#tlg [data-tlg="old"]'), 8000))) { bad('B6 the map with its levels did not open'); return out; }
          const lvs = [...document.querySelectorAll('#tlg [data-tlg="old"]')].map(b => b.getAttribute('data-lv'));
          const pick = [lvs[0], lvs[Math.floor(lvs.length / 2)], lvs[lvs.length - 1]].filter((x, i, a) => x && a.indexOf(x) === i);
          const m = { dead: 0, fb: 0, px: 999, say: 0, items: 0, miss: 0, missHold: 99, frames: 0, ms: 0, txt: '' };
          for (const lv of pick) {
            const b = Q('#tlg [data-tlg="old"][data-lv="' + lv + '"]') || [...document.querySelectorAll('#tlg [data-tlg="old"]')].find(x => x.getAttribute('data-lv') === lv);
            if (!b) { if (!Q('#tlg [data-tlg="old"]')) { TLGAME.close(); TLGAME.open(g, { from: 'test', preview: 'staff-test', grade: 5 }); await waitFor(() => Q('#tlg [data-tlg="old"]'), 8000); } const b2 = [...document.querySelectorAll('#tlg [data-tlg="old"]')].find(x => x.getAttribute('data-lv') === lv); if (!b2) continue; b2.click(); } else b.click();
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play' && TLGAME.state().round && !TLGAME.state().round.lock, 6000))) { bad('B6 level ' + lv + ' did not start a round'); continue; }
            if (!Q('#tlg canvas')) bad('B6 the world draws nothing (no canvas) on level ' + lv);
            let n = 0, f0 = 0, t0 = performance.now(); const tick = () => { f0++; if (TLGAME.state() && TLGAME.state().round) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
            while (TLGAME.state() && TLGAME.state().round && n < 6) {
              if (TLGAME.isLive) await waitFor(() => !TLGAME.state() || !TLGAME.state().round || TLGAME.isLive(), 9000);   /* a game with the key gate (liveGate) takes answers once its targets show */
              const S = TLGAME.state(), Rr = S.round; if (!Rr) break; m.items++;
              if ((S.say || '').trim()) m.say++;
              /* B4: the target's size */
              const q = Q('#tlg .tlg-q'), tiles = [...document.querySelectorAll('#tlg .tlg-keys [data-tlg="c"], #tlg [data-tlg="o"]:not([data-o="del"])')];   /* choice tiles, or an order item's tiles */
              const fsz = e => e ? parseFloat(getComputedStyle(e).fontSize) : 0;
              const world = !!(TLGAME.isWorld && TLGAME.isWorld()), target = world ? Number(TLGAME.targetPx && TLGAME.targetPx()) || 0 : tiles.length ? Math.min(...tiles.map(fsz)) : fsz(q); if (target < m.px && q && !world && !tiles.length) m.pxq = JSON.stringify(q.textContent).slice(0, 60) + ' (' + q.scrollWidth + '/' + q.clientWidth + ' px, card ' + Math.round((q.parentNode || q).getBoundingClientRect().width) + ', long ' + q.classList.contains('long') + ', font ' + getComputedStyle(q).fontFamily.slice(0, 30) + ')'; m.px = Math.min(m.px, target);   /* a world-input game (input: 'world') reports the size of the star or lamp he answers */
              await sleep(wide ? 300 : 120);
              const miss = n === 1, right = String(Rr.item.a);
              let mut = 0; const mo = new MutationObserver(() => { if (!mut) mut = performance.now(); }); mo.observe(Q('#tlg'), { subtree: true, childList: true, attributes: true, characterData: true });
              const ta = performance.now();
              if (Rr.line) {   /* a fill or step lock (G-E1X): step the gauge to the answer with its own keys, then Check, as a boy does */
                const L = Rr.line, keys = [...document.querySelectorAll('#tlg [data-tlg="ln"]')].map(k => k.getAttribute('data-ln')).filter(v => v !== 'ok').map(Number).filter(v => v).sort((x, y) => Math.abs(y) - Math.abs(x));
                const k0 = L.count ? Math.round(Number(right)) : Math.round((Number(right) - L.min) / L.step), want = !miss ? k0 : k0 < L.n ? k0 + 1 : k0 - 1;   /* the miss is one step off, downward when the answer is at the top, so it is never the answer itself */
                for (let guard = 0; guard < 400 && TLGAME.state().round && TLGAME.state().round.line && TLGAME.state().round.line.k !== want; guard++) {
                  const d = want - TLGAME.state().round.line.k, k = keys.find(v => Math.sign(v) === Math.sign(d) && Math.abs(v) <= Math.abs(d)); if (k == null) break;
                  const el = Q('#tlg [data-tlg="ln"][data-ln="' + k + '"]'); if (!el) break; el.click(); }
                const okb = Q('#tlg [data-tlg="ln"][data-ln="ok"]'); if (okb) okb.click(); }
              else if (Rr.slide) {   /* a place-value slide (G-E1X): move the digits a place at a time until the number is the answer (a miss: not the answer) */
                const sl = v => { const el = Q('#tlg [data-tlg="sl"][data-sl="' + v + '"]'); if (el) el.click(); return !!el; }, val = () => Number(TLGAME.state().round.typed);
                if (miss) { if (val() === Number(right) && !sl(1)) sl(-1); }   /* the miss: Check the slide where it starts (never the answer); only if it starts on the answer, one place off */
                else for (let guard = 0; guard < 10 && TLGAME.state().round && val() !== Number(right); guard++) if (!sl(val() < Number(right) ? 1 : -1)) break;
                const okb = Q('#tlg [data-tlg="sl"][data-sl="ok"]'); if (okb) okb.click(); }
              else if (Rr.order) {   /* an order item (G-E5): tap the tiles in the right order; the miss taps them as they are laid out (never already right), or reversed */
                const want = right.split(', ').map(t => Rr.order.indexOf(t)), laid = Rr.order.map((t, i) => i), seq = !miss ? want : laid.join() !== want.join() ? laid : laid.slice().reverse();
                for (const i of seq) { const k = Q('#tlg [data-tlg="o"][data-o="' + i + '"]'); if (k) k.click(); } }
              else if (world) TLGAME.pick(miss ? right + ' (not this one)' : right);
              else if (Rr.choices) { let i = Rr.choices.indexOf(right); if (miss) i = Rr.choices.findIndex(c => String(c) !== right); const k = Q('#tlg [data-tlg="c"][data-c="' + i + '"]'); if (k) k.click(); }
              else { const ans = miss ? (isNaN(Number(right)) ? right + 'x' : String(Number(right) + 1)) : right; for (const ch of ans) { const k = Q('#tlg [data-tlg="k"][data-k="' + ch + '"]'); if (k) k.click(); } const okb = Q('#tlg [data-tlg="k"][data-k="ok"]'); if (okb) okb.click(); }
              await sleep(120); mo.disconnect(); m.fb = Math.max(m.fb, mut ? mut - ta : 999);
              const prevIt = Rr.item;   /* the same item can come back (a missed one does), so wait for a NEW item object, not a different one */
              const t1 = performance.now(); await waitFor(() => { const S2 = TLGAME.state(); return !S2 || !S2.round || (S2.screen === 'play' && !S2.round.lock && S2.round.item !== prevIt) || S2.screen !== 'play'; }, 8000);
              const dt = (performance.now() - t1 + 120) / 1000; if (miss) { m.miss++; m.missHold = Math.min(m.missHold, dt); } else m.dead = Math.max(m.dead, dt);
              n++;
            }
            m.frames += f0; m.ms += performance.now() - t0;
            m.txt += ' ' + (Q('#tlg') || {}).innerText;
            TLGAME.close(); await sleep(150); TLGAME.open(g, { from: 'test', preview: 'staff-test', grade: 5 }); await waitFor(() => Q('#tlg [data-tlg="old"]'), 8000);
          }
          TLGAME.close();
          const pace = ((window.__TLGAME_PACE || {})[g]) || 12;
          out.m = { dead: +m.dead.toFixed(2), perMin: +(60 / (1.5 + m.dead)).toFixed(1), fbMs: Math.round(m.fb), px: m.px, say: m.say + '/' + m.items, missHold: +m.missHold.toFixed(2), fps: m.ms ? +(m.frames * 1000 / m.ms).toFixed(1) : 0 };
          if (m.dead > 3) bad('B1 ' + m.dead.toFixed(1) + ' s with no question on screen after a right answer (at most 3 s)');
          if (60 / (1.5 + m.dead) < pace) bad('B1 a quick boy reaches only ' + (60 / (1.5 + m.dead)).toFixed(1) + ' answers a minute (needs ' + pace + ')');
          if (m.fb > 100) bad('B3 the screen answered ' + Math.round(m.fb) + ' ms after his answer (at most 100 ms)');
          if (m.miss && m.missHold < 1.8) bad('B3 a miss shows its why for only ' + m.missHold.toFixed(1) + ' s (2 s)');
          if (m.px < PX) bad('B4 the thing he answers is ' + m.px + ' px (at least ' + PX + ' px at this size)' + (m.pxq ? ': ' + m.pxq : ''));
          if (m.say < m.items) bad('B5 ' + (m.items - m.say) + ' of ' + m.items + ' items had nothing for read-aloud to say');
          const junk = /\bTODO\b|\bundefined\b|\bNaN\b|\[object |\bnull\b/.exec(m.txt); if (junk) bad('B6 the screen shows "' + junk[0] + '"');
        } catch (e) { bad('B6 the check could not play it: ' + String(e).slice(0, 160)); }
        finally { try { TLGAME.close(); } catch (e) {} window.google.script.run = orig; A.st = KEEP.st; A.view = KEEP.view; SRV.token = KEEP.tok; }
        return out;
      }, [g, V[g], vp.px, vp.width > 1000]); } catch (e) { r = { bad: ['B6 the check could not play it: ' + String(e).slice(0, 160)], m: {} }; }
      finally { if (cdp) try { await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); } catch (e) {} }   /* the CPU is never left slowed */
      errs.forEach(e => r.bad.push('B6 page error: ' + e));
      const at = vp.width + 'px', known = (base[g] || {})[at] || [];
      r.bad.forEach(b => { const key = b.replace(/\b\d[\d.]*/g, '#'); seen[g + at + key] = 1; if (known.indexOf(key) < 0) fails.push('game checks: ' + g + ' at ' + at + ': ' + b); });
      known.forEach(k => { if (!seen[g + at + k]) fails.push('game checks: ' + g + ' at ' + at + ' no longer breaks "' + k + '": take it out of tests/gamecheck-baseline.json (page)'); });
      if (vp.width > 1000) fps[g] = r.m.fps;
      oks.push('game checks (page, ' + at + '): ' + g + ' ' + JSON.stringify(r.m));
    }
  }
  pg.off('pageerror', onErr);
  if (!ids.length) fails.push('game checks (page): no game is on the page (TLGAME missing)');
  oks.push('game checks (page): ' + ids.length + ' games played as a boy in preview at 1366 and 390 px; frames a second with the CPU slowed 4x (B7, reported): ' + JSON.stringify(fps));
  return { fails, oks };
}

module.exports = { server, page };
