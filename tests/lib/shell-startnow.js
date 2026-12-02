/* START OPENS THE LESSON (HoS DECISION 2026-12-01: "lets take out all pathfinder tests and pre lesson checks for now ... Just jump right
   into the lesson, right into a hook, and then right into learning"). On the boy page, as a made-up grade 5 boy, with every switch at its
   shipped default, starting a lesson opens the lesson itself, with no check before it:
   - a boy whose Math level check is waiting: no #pf-cf (PathfinderCard PF_LC_BEFORE 'off'); My learning's Start opens the lesson too;
   - the first lesson of a unit with 3+ skills: no unit pre-check #cun (CoreUnits CU_PRE 'off');
   - a boy who finished, but did not pass, the unit before: no unit check #cun first (CoreUnits CU_GATE 'off');
   - a boy with 2 perfect masteries in a row: no Fast track offer #tlad-ov (Adapt AD_FAST 'off').
   Each case is also run once with its switch 'on', to prove the case really reaches the check it skips (so the test is not empty).
   The level check is still there BY CHOICE: the "Level check" stop on My learning opens it.
   Restores the page afterwards. */
module.exports.page = async function (pg, map) {
  const fails = [], oks = [];
  const o = await pg.evaluate(async (map) => {
    const sleep = ms => new Promise(r => setTimeout(r, ms)), Q = s => document.querySelector(s), o = { bad: [] };
    if (!window.SHK || !window.TLCORE || !TLCORE.units || !map || !map.lc) { o.missing = true; return o; }
    const KEEP = { map: window.TL_MAP, st: A.st, view: A.view, play: A.play, overlay: A.overlay, tok: SRV.token, sw: { PF_LC_BEFORE: window.PF_LC_BEFORE, CU_PRE: window.CU_PRE, CU_GATE: window.CU_GATE, AD_FAST: window.AD_FAST, CU_LIVE: window.CU_LIVE }, run: window.google.script.run, live: window.SH_LIVE };
    const checks = () => ({ pf: !!Q('#pf-cf'), cun: !!Q('#cun'), ad: !!Q('#tlad-ov') });
    const clear = async () => { const x = Q('#pf-cf button.x'); if (x) x.click(); ['#pf-cf', '#tlad-ov'].forEach(s => { const e = Q(s); if (e) e.remove(); }); const cx = Q('#cun [data-cu=exit]'); if (cx) cx.click(); await sleep(60); const c = Q('#cun'); if (c) c.remove(); A.play = null; A.view = 'hub'; A.overlay = null; SHK.closeAll(); };
    const started = (id) => A.view === 'play' && !!A.play && A.play.id === id;
    o.defaults = { PF_LC_BEFORE: window.PF_LC_BEFORE, CU_PRE: window.CU_PRE, CU_GATE: window.CU_GATE, AD_FAST: window.AD_FAST };
    const U = TLCORE.units, made = [];
    try {
      SRV.token = 't'; window.SH_LIVE = 'on';
      const M = JSON.parse(JSON.stringify(map)); M.grade = 5;
      /* the server's level check engine is off (HoS 2026-12-01, #1164: PF_LC.ON false), so no level waits on a real map; the page is
         still tested with a check waiting at his Math level, as it would if the engine came back on */
      { const L = Number((/\.L(\d\d)\./.exec(String(M.subjects && M.subjects.MATH && M.subjects.MATH.now)) || [0, 5])[1]); M.lc = M.lc || {}; ['MATH', 'READ'].forEach(k => { if (!Array.isArray(M.lc[k])) M.lc[k] = [0, 0, 0, 0, 0, 0, 0, 0, 0]; }); M.lc.MATH = M.lc.MATH.slice(); M.lc.MATH[L - 1] = 1; M.lc.min = M.lc.min || {}; M.lc.min.MATH = (M.lc.min.MATH || [3, 3, 3, 3, 3, 3, 3, 3, 3]).slice(); } const remap = () => { window.TL_MAP = JSON.parse(JSON.stringify(M)); };   /* the made-up server has no check to give, so the page marks the level "no check"; each step starts from his real map */
      remap(); A.st = loadStudent({ id: M.sid, name: 'Made-up Boy A' }); A.st.skills = {}; A.view = 'hub'; await clear();
      o.step = 'level check'; /* 1. the level check: waiting at his Math level */
      const goMath = () => { if (typeof SHK.trail === 'function') SHK.trail('MATH'); else SHK.go('map'); };   /* his Math world on My learning (an earlier test may have left another subject there) */
      const mid = M.subjects.MATH.now; o.lcWaiting = !!window.tlLevelCheckFor(mid);
      startMission('MATH', mid, 'skill'); await sleep(300); o.lc = { open: started(mid), ...checks() }; await clear();
      remap(); window.PF_LC_BEFORE = 'on'; startMission('MATH', mid, 'skill'); o.lcOn = checks().pf;   /* at once: it shows "One moment" before the server answers */ window.PF_LC_BEFORE = KEEP.sw.PF_LC_BEFORE; await sleep(400); await clear();
      o.step = 'My learning'; /* My learning: Start opens the lesson; the "Level check" stop opens the check, by choice */
      remap(); goMath(); await sleep(200); let pgm = document.getElementById('shk-map');
      const st = pgm && pgm.querySelector('.shw-goal [data-shw="play"]'); if (st) { st.click(); await sleep(300); } o.mapStart = { found: !!st, open: started(mid), ...checks() }; await clear();
      remap(); goMath(); await sleep(200); pgm = document.getElementById('shk-map');
      const stop = pgm && pgm.querySelector('.shw-stop.s-lc'); if (stop) stop.click(); o.stop = { found: !!stop, pf: checks().pf }; await sleep(400); await clear();
      remap(); goMath(); await sleep(200); pgm = document.getElementById('shk-map');
      const lb = pgm && pgm.querySelector('.shw-goal [data-shw="lc"]'); if (lb) lb.click(); o.lcBtn = { found: !!lb, pf: checks().pf }; await sleep(400); await clear();
      o.step = 'units'; /* 2 and 3. units: two made-up units in a row, his results loaded */
      const ids = Object.keys(BANK_ALL).filter(id => /^READ\.COMP\.L05\.\d\d$/.test(id)).sort().slice(0, 7);
      if (ids.length < 7) { o.bad.push('not enough Level 5 Reading lessons for the made-up units'); return o; }
      const u1 = { id: 'ZZNOW.U01', title: 'Made-up Unit One', c: 'READ', grade: 5, skills: ids.slice(0, 3), review: [ids[6]], n: 8 };
      const u2 = { id: 'ZZNOW.U02', title: 'Made-up Unit Two', c: 'READ', grade: 5, skills: ids.slice(3, 6), review: [ids[6]], n: 8 };
      [u1, u2].forEach(u => { const e = U.err(u); if (e) o.bad.push(u.id + ' refused: ' + e); else { U.add(u); made.push(u); } }); if (o.bad.length) return o;
      const orig = window.google.script.run;
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => { if (k === 'cuMine') return okf && okf({ ok: true, live: true, units: {} }); if (k === 'cuSave') return okf && okf({ ok: true, row: {} }); return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 10); } });
      window.google.script.run = chain(null, null); window.CU_LIVE = 'on';
      const fresh = async () => { U.reset(); await U.mine(); };
      /* 2. the first lesson of a unit with 3 skills */
      await fresh(); startMission('READ', u1.skills[0], 'skill'); await sleep(300); o.pre = { open: started(u1.skills[0]), ...checks() }; await clear();
      await fresh(); window.CU_PRE = 'on'; startMission('READ', u1.skills[0], 'skill'); await sleep(200); o.preOn = !!Q('#cun'); window.CU_PRE = KEEP.sw.CU_PRE; await clear();
      o.step = 'unit before'; /* 3. unit one finished (every skill mastered) but its unit check not passed; he starts unit two */
      u1.skills.forEach(id => { A.st.skills[id] = { m: true, at: Date.now() }; });
      await fresh(); startMission('READ', u2.skills[0], 'skill'); await sleep(300); o.gate = { open: started(u2.skills[0]), ...checks() }; await clear();
      await fresh(); window.CU_GATE = 'on'; startMission('READ', u2.skills[0], 'skill'); await sleep(200); o.gateOn = !!Q('#cun'); window.CU_GATE = KEEP.sw.CU_GATE; await clear();
      window.google.script.run = orig;
      o.step = 'fast track'; /* 4. Fast track: 2 perfect masteries in a row in Math */
      const fid = Object.keys(GEN).find(id => /^MATH\.[A-Z]+\.L05\.\d\d$/.test(id) && id !== mid);   /* Math lessons are built (GEN) */
      A.st.ff = { MATH: 2 }; startMission('MATH', fid, 'skill'); await sleep(600); o.fast = { open: started(fid), ...checks() }; await clear();
      A.st.ff = { MATH: 2 }; window.AD_FAST = 'on'; startMission('MATH', fid, 'skill'); await sleep(600); o.fastOn = checks().ad; window.AD_FAST = KEEP.sw.AD_FAST; await clear();
    } catch (e) { o.bad.push('crashed at ' + o.step + ': ' + String(e && e.stack || e).slice(0, 1500)); }
    finally {
      made.forEach(u => { delete U.byId[u.id]; const i = U.list.indexOf(u); if (i >= 0) U.list.splice(i, 1); u.skills.forEach(id => { if (U.ofSkill[id] === u.id) delete U.ofSkill[id]; }); }); U.reset();
      Object.keys(KEEP.sw).forEach(k => { window[k] = KEEP.sw[k]; }); window.google.script.run = KEEP.run; window.SH_LIVE = KEEP.live;
      await clear(); window.TL_MAP = KEEP.map; A.st = KEEP.st; A.view = KEEP.view || 'hub'; A.play = KEEP.play; A.overlay = KEEP.overlay; SRV.token = KEEP.tok; try { render(); } catch (e) {}
    }
    return o;
  }, map || null);
  const J = x => JSON.stringify(x), chk = (c, m, got) => { if (!c) fails.push('start opens the lesson: ' + m + (got !== undefined ? ' (got ' + J(got) + ')' : '')); };
  if (o.missing) return { fails: ['start opens the lesson: the shell, the unit checks or the made-up map is missing'], oks };
  o.bad.forEach(b => fails.push('start opens the lesson: ' + b)); if (o.bad.length) return { fails, oks };
  const none = x => x && x.open && !x.pf && !x.cun && !x.ad;
  chk(J(o.defaults) === J({ PF_LC_BEFORE: 'off', CU_PRE: 'off', CU_GATE: 'off', AD_FAST: 'off' }), 'HoS 2026-12-01: every check before a lesson ships switched off', o.defaults);
  chk(o.lcWaiting && none(o.lc), 'a boy whose Math level check is waiting goes straight into his lesson (no #pf-cf)', o.lc);
  chk(o.lcOn, 'with PF_LC_BEFORE "on" the same start opens the level check (the case really reaches it)');
  chk(o.mapStart.found && none(o.mapStart), 'My learning\'s Start opens his lesson, no level check first', o.mapStart);
  chk(o.stop.found && o.stop.pf, 'the "Level check" stop on My learning still opens the level check, by choice', o.stop);
  chk(o.lcBtn.found && o.lcBtn.pf, 'the quiet "Level check" button on My learning opens the level check, by choice', o.lcBtn);
  chk(none(o.pre), 'the first lesson of a unit with 3 skills opens at once (no pre-check #cun)', o.pre);
  chk(o.preOn, 'with CU_PRE "on" the same start opens the pre-check (the case really reaches it)');
  chk(none(o.gate), 'a boy who finished the unit before without passing its check goes straight into his next lesson (no unit check #cun)', o.gate);
  chk(o.gateOn, 'with CU_GATE "on" the same start opens the unit check (the case really reaches it)');
  chk(none(o.fast), 'a boy with 2 perfect masteries in a row gets his lesson, no Fast track offer (#tlad-ov)', o.fast);
  chk(o.fastOn, 'with AD_FAST "on" the same start offers Fast track (the case really reaches it)');
  if (!fails.length) oks.push('start opens the lesson (HoS 2026-12-01): a waiting level check, a unit\'s first lesson, an unpassed unit before, and a Fast track streak all open the lesson itself; each check still opens with its switch on; the "Level check" stop opens the check by choice');
  return { fails, oks };
};
