/* THE NEW SHELL, workstream C (src/ShWork.html, docs/SHELL-CONTRACT.md): his day (on the home) and the Trail (his map), with made-up server answers.
   Guarantees for the new places what tests/run.js (map home block) and tests/lib/dailyplan.js guarantee for the old ones:
   - His day (My work merged into the home, HoS 2026-12-02; SHK.day): no list = 3 rounds as stones, one now; Today's list = one stone per
     thing (core first, two Reading stones are two different steps), "0 of 6 done", no minutes or timers, nothing locked behind the list
     (everything is learning, school 2026-12-02); a mastered lesson shows done at once; the whole list done (the server says so) = done and it opens;
     his rebbe's pick in "From my rebbe" opens the lesson, a new shout-out opens big once on the home and "Thank you" sends sgShoutSeen; the school goal.
   - It asks the server itself (tdlToday, sgMyDesk, msSchoolGoal; kmMyMap after a mastered step), with his token.
   - The Trail: ONE quiet Start (no gold button: the only gold Start is today's lesson, HoS 2026-12-01) that opens his goal through SHK.openLesson (the lesson really starts), the level check says "then: <next>",
     the real skill, today's lesson is the big card, stops with exactly one BOSS, a locked stop says Locked; ONE door "My lessons" (HoS 2026-12-03: no
     Subjects, Skill tree or All lessons doors) opens one page (round Back to the map) with All lessons (search), My subjects (Chumash moves the map)
     and the skill tree (any subject); SHK.subjects() lists his subjects and level panels, no Find my levels anywhere (level check off, HoS 2026-12-01), a panel's lesson opens.
   - "Next" after a lesson on today's plan (HoS 2026-12-03): SHK.planNext gives the next plan item, then (all done) what the home's Start offers;
     on the Done screen the gold is "Next: <it>" and opens it, "Next level" is quiet, never two gold buttons.
   - Only kit buttons, at most one main, one house top left on a page (K-3: the bigger Home), one x top right on a pop-up.
   - The home's one Start is the lesson his day shows now (SHK.workNow).
   - Grade 2 and up only: a Grade 1 boy gets no tiles. Made-up boys only. Restores the page afterwards. */
module.exports.page = async function (pg, map) {
  const fails = [], oks = [];
  const o = await pg.evaluate(async M0 => {
    const sleep = ms => new Promise(r => setTimeout(r, ms)), o = {}, K = window.SHK;
    if (!K || !window.SHW) { o.missing = true; return o; }
    const keep = { st: A.st, view: A.view, tok: SRV.token, map: window.TL_MAP, play: A.play, ov: A.overlay, ol: K.openLesson };
    const body0 = new Set(document.body.children);   /* a lesson or game window this test opens (a panel's lesson can open the Kriyah games) is closed again at the end */
    const G = window.google.script.run, D0 = Object.getOwnPropertyDescriptor(window.google.script, 'run'), calls = [], ans = {};
    const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
      if (ans[k]) return (...a) => { calls.push([k].concat(a)); setTimeout(() => okf && okf(ans[k](...a)), 20); };
      let b = G; if (okf) b = b.withSuccessHandler(okf); if (nof) b = b.withFailureHandler(nof); return (...a) => { calls.push([k].concat(a)); return b[k](...a); }; } });
    Object.defineProperty(window.google.script, 'run', { configurable: true, get: () => chain(null, null) });
    const opened = []; K.openLesson = function (id) { opened.push(id); return keep.ol.apply(this, arguments); };
    const called = (k, ...a) => calls.some(c => c[0] === k && c[1] === 't' && a.every((x, i) => JSON.stringify(c[i + 2]) === JSON.stringify(x)));
    const onlyKit = el => [...el.querySelectorAll('button')].every(b => b.classList.contains('tlk'));
    const house = el => { const h = el.querySelectorAll('.tlk-home'), r = h[0] && h[0].getBoundingClientRect(); return h.length === 1 && !!(r && r.left < 220 && r.top < 90); };
    const skipFly = async () => { await sleep(30); const f = document.querySelector('.shk-fly'); if (f) f.click(); await sleep(420); };
    const open = async id => { K.closeAll(); K.go(id); await skipFly(); await sleep(150); return document.getElementById('shk-' + id); };
    const hub = async () => { K.closeAll(); A.view = 'hub'; A.play = null; A.overlay = null; render(); await sleep(60); };
    try {
      const M = JSON.parse(JSON.stringify(M0)); M.sid = 'TEST-SHWORK'; M.grade = 5; window.TL_MAP = M; SRV.token = 't';
      const nm = id => (M.names && M.names[id] ? M.names[id][0] : id), now = Date.now(), rid = M.subjects.READ.now, mid = M.subjects.MATH.now, cid = M.kodesh['K:CHU'].now;
      ans.tdlToday = () => null; ans.msSchoolGoal = () => ({ month: 'Kislev', goal: 100, total: 40, top: [] });
      ans.sgMyDesk = () => ({ sid: M.sid, picks: [{ id: cid, by: 'Rabbi Made-up', note: 'Made-up note' }], shouts: [{ id: 'sh1', kind: 'praise', text: 'Made-up praise for a made-up boy', by: 'Rabbi Made-up', at: now }] });
      ans.sgShoutSeen = () => ({ ok: true }); ans.kmMyMap = () => null;
      A.st = loadStudent({ id: M.sid, name: 'Made-up Boy C' }); A.st.skills = A.st.skills || {}; A.view = 'hub'; A.overlay = null; render(); await sleep(40);
      o.on = K.on(); o.tiles = K.places('k').filter(d => d.id === 'work' || d.id === 'map').map(d => d.id).join(',');

      /* 1. HIS DAY ON THE HOME (My work merged into the home, HoS 2026-12-02): SHK.day() = the 3 rounds as stones, one now; the server asked;
         a new shout-out opens big once on the home; "From my rebbe" holds the pick; the school goal (for Me) */
      const stub = document.getElementById('sh-home') ? null : document.body.appendChild(Object.assign(document.createElement('div'), { id: 'sh-home' }));   /* the shout-out waits for the home */
      K.closeAll(); await K.refreshDay(); await sleep(150);
      o.calls1 = called('tdlToday') && called('sgMyDesk') && called('msSchoolGoal');
      let D = K.day(); o.rounds = D.stones.length; o.live = D.stones.filter(x => x.st === 'now').length; o.pick = D.picks.some(x => x.id === cid); o.notes = D.notes;
      o.sameNow = !!D.now && K.workNow() === D.now.id; o.goal = /School goal for Kislev/.test(K.goalHTML()); o.lock1 = K.today().lock; o.noWork = !K.places().some(d => d.id === 'work');
      const sp = document.getElementById('shk-shw-shout'); o.shout = !!sp;
      if (sp) { const xs = sp.querySelectorAll('.tlk-x'), r = xs[0] && xs[0].getBoundingClientRect(), c = sp.querySelector('.shk-card').getBoundingClientRect(); o.shoutX = xs.length === 1 && !!(r && r.left > c.left + c.width / 2 && r.top < c.top + 80) && onlyKit(sp);
        o.shoutText = /Made-up praise/.test(sp.textContent); const ty = sp.querySelector('.tlk-main'); ty && ty.click(); await sleep(60); }
      o.thanks = called('sgShoutSeen', ['sh1'], true); o.shoutGone = !document.getElementById('shk-shw-shout');
      if (stub) stub.remove();
      K.openRebbe(); await sleep(60); const rp = document.getElementById('shk-shw-rebbe');
      o.rebbe = !!rp && onlyKit(rp) && /Made-up praise/.test(rp.textContent); const pk = rp && rp.querySelector('.shw-pick[data-id="' + cid + '"]');
      pk && pk.click(); await sleep(400); o.workPlay = opened.indexOf(cid) >= 0 && A.view === 'play' && !!A.play && A.play.id === cid && !document.getElementById('shk-shw-rebbe');
      await hub();

      /* 2. TODAY'S LIST (Grade 2 up): one stone per thing, core first, one now, no minutes, locked until done, done at once, all done opens */
      const items = [{ k: 'READ', n: 2, c: 0, ids: [], w: 'READ', name: 'Reading' }, { k: 'LANG', n: 1, c: 0, ids: [], w: 'LANG', name: 'Writing' },
        { k: 'MATH', n: 1, c: 0, ids: [], w: 'MATH', name: 'Math' }, { k: 'KODESH', n: 1, c: 0, ids: [], w: 'K:CHU', name: 'Kodesh' }, { k: 'KNOW', n: 1, c: 0, ids: [], w: 'SCI', name: 'Science' }];
      ans.tdlToday = () => ({ v: 1, on: true, items, done: 0, total: 6, complete: false, paid: false });
      await K.refreshDay(); await sleep(60); K.closeAll(); D = K.day();
      o.lRows = D.stones.length; o.lLive = D.stones.filter(x => x.st === 'now').length; o.lHead = D.done + ' of ' + D.total + ' done'; o.lFirst = D.now && D.now.id;
      o.lRead = D.stones.filter(x => x.t === 'Reading' && x.id).map(x => x.id); o.lTimer = /minute|timer|⏱/i.test(JSON.stringify(D)); o.lToday = K.today();
      A.st.skills[rid] = { m: true, at: Date.now(), first: true, stars: 3 }; D = K.day(); o.lAfter = D.done + ' of ' + D.total + ' done'; o.lWon = D.stones.filter(x => x.st === 'done').length;
      ans.tdlToday = () => ({ v: 1, on: true, items: items.map(x => Object.assign({}, x, { c: x.n, ids: Array.from({ length: x.n }, (_, i) => x.k + '.X.L05.0' + i) })), done: 6, total: 6, complete: true, paid: true });
      await K.refreshDay(); await sleep(60); K.closeAll(); o.lDone = K.day().open; o.lOpen = K.today().open;
      /* 2b. GAMES ARE CURRICULUM (school 2026-12-02, "Game is his Math"): a Math line the server marks as a game (item.game) IS the game:
         his now is the game by name, and Start opens the game itself (TLGAME), not a lesson */
      delete A.st.skills[rid];
      ans.tdlToday = () => ({ v: 1, on: true, items: items.map(x => x.k === 'MATH' ? Object.assign({}, x, { game: { id: 'sky', name: 'The Sky Bridges', skill: 'GAME.sky' } }) : Object.assign({}, x, { c: x.n, ids: Array.from({ length: x.n }, (_, i) => x.k + '.X.L05.0' + i) })), done: 5, total: 6, complete: false, paid: false });
      await K.refreshDay(); await sleep(60); K.closeAll(); D = K.day();
      /* C-FLOW step 2: before his first half today, Start on that line opens the LESSON (it hands to the game after SHOW ME) */
      o.gFirst = D.now && D.now.id; o.gFirstStone = D.stones.filter(x => x.st === 'now').map(x => x.t).join(',');
      try { localStorage.setItem('tl-half-' + o.gFirst, new Date().toDateString()); } catch (e) {}
      K.closeAll(); D = K.day();
      o.gNow = D.now && [D.now.id, D.now.name, D.now.subj]; o.gStone = D.stones.filter(x => x.st === 'now').map(x => x.t + ':' + x.id).join(',');
      if (window.TLGAME && TLGAME.has('sky')) { K.openLesson('GAME.sky'); o.gOpen = !!(TLGAME.state() && TLGAME.state().id === 'sky' && TLGAME.state().from === 'today') && !(A.play && A.play.id === 'GAME.sky'); try { TLGAME.close(); } catch (e) {} await sleep(100); } else o.gOpen = 'no game';
      /* 2c. "NEXT" AFTER A LESSON ON TODAY'S PLAN (HoS 2026-12-03): he masters his first Reading step; the Done screen's ONE gold button is
         "Next: <the next plan item>" and opens it the way the home's Start does; "Next level" is quiet. The last plan lesson: the gold is what the
         home's Start offers now. A lesson that is not on his plan keeps its "Next level". */
      {
        const done = async (id, c) => { A.res = { id, c, outcome: 'mastered', right: 3, total: 3, stars: 3, payout: [], newB: [], kind: 'skill', pt: 0, pf: 0, shown: true }; A.play = null; A.overlay = null; A.view = 'result'; render(); await sleep(60);
          const row = document.querySelector('#app .res-btns'); if (!row) return { none: true };
          const g = row.querySelectorAll('.tlk-main'); return { golds: g.length, gold: g[0] ? g[0].textContent : '', to: g[0] ? g[0].getAttribute('data-shnext') : null, quiet: [...row.querySelectorAll('.tlk-quiet')].map(b => b.textContent).join('|'), kit: onlyKit(row) }; };
        ans.tdlToday = () => ({ v: 1, on: true, items, done: 0, total: 6, complete: false, paid: false }); await K.refreshDay(); await sleep(60); K.closeAll();
        A.st.skills[rid] = { m: true, at: Date.now(), first: true, stars: 3 }; const want = K.day().now; o.nWant = want && want.id;
        o.nx1 = await done(rid, 'READ'); o.nPlan = K.planNext(rid);
        const g1 = document.querySelector('#app .res-btns [data-shnext]'); const n0 = opened.length; g1 && g1.click(); await sleep(400);
        o.nOpen = opened.length > n0 && opened[opened.length - 1] === o.nWant && A.view === 'play' && !!A.play && A.play.id === o.nWant; await hub();
        const off = (M.subjects.MATH.skills || []).map(x => x[0]).concat(Object.keys(typeof BANK_ALL !== 'undefined' ? BANK_ALL : {}).filter(id => /^MATH\./.test(id))).find(id => id !== mid && !K.day().stones.some(x => x.id === id)) || ''; o.nOffId = off; o.nOff = off ? K.planNext(off) : 'no id';
        const all = items.map(x => Object.assign({}, x, { c: x.n, ids: x.k === 'READ' ? [rid, 'READ.X.L05.01'] : Array.from({ length: x.n }, (_, i) => x.k + '.X.L05.0' + i) }));
        ans.tdlToday = () => ({ v: 1, on: true, items: all, done: 6, total: 6, complete: true, paid: true }); await K.refreshDay(); await sleep(60); K.closeAll();
        const hs = K.day().now; o.nHome = hs && hs.id; o.nx2 = await done(rid, 'READ');
        delete A.st.skills[rid]; await hub();
      }
      ans.tdlToday = () => null; await K.refreshDay(); K.closeAll(); await hub();

      /* 3. THE TRAIL: one Start into his goal (level check says what comes next), one BOSS, locked says so, Change subject, skill tree */
      p = await open('map'); o.map = !!p;
      if(p){ const sc=p.querySelector('.shw-scroll'), dock=p.querySelector('.shw-dock'); o.dockSeparate=!!(sc&&dock&&dock.querySelector('.shk-ledge')&&getComputedStyle(sc).overflowY==='auto'&&sc.getBoundingClientRect().bottom<=dock.getBoundingClientRect().top+1); }
      if (p) { o.mHouse = house(p); o.mKit = onlyKit(p); o.mMains = p.querySelectorAll('.tlk-main').length; o.goalH = (p.querySelector('.shw-goal h2') || {}).textContent || '';
        o.goalM = (p.querySelector('.shw-goal .m') || {}).textContent || ''; o.learn = (p.querySelector('.shw-goal .shw-learn') || {}).textContent || ''; o.lc = !!p.querySelector('.shw-goal.shw-lcg');
        { const hc = p.querySelector('.shw-hero'), r = hc && hc.getBoundingClientRect(); o.hero = !!hc && !!(r && r.width >= 320 && r.height >= 200) && /Today's lesson/.test(hc.textContent) && (hc.querySelector('.shw-hero h2') ? parseFloat(getComputedStyle(hc.querySelector('h2')).fontSize) >= 28 : false); }
        o.doors = [...p.querySelectorAll('.shk-ltags .tlk-tile')].map(b => (b.querySelector('.shk-tlab') || {}).textContent || '').join('|');
        o.oldDoors = p.querySelectorAll('[data-shw="subjects"],[data-shw="tree"],[data-shp="lessons"]').length; o.oneDoor = p.querySelectorAll('.shk-ltags [data-shw="lessons"]').length;
        o.stops = p.querySelectorAll('.shw-stop').length; o.boss = p.querySelectorAll('.shw-stop.s-boss').length; o.nowStop = p.querySelectorAll('.shw-stop.s-now').length;
        const st0 = p.querySelector('.shw-goal .tlk-quiet[data-shw="play"]'); o.mGoId = st0 && st0.getAttribute('data-id'); st0 && st0.click(); await sleep(400);
        o.mPlay = opened[opened.length - 1] === mid && A.view === 'play' && !!A.play && A.play.id === mid && !document.getElementById('shk-map'); }
      await hub(); p = await open('map');
      if (p) { const ml = p.querySelector('.shk-ltags [data-shw="lessons"]'); ml && ml.click(); await sleep(80); let lp = document.getElementById('shk-shw-lessons');
        const tab = async t => { const b = lp && lp.querySelector('[data-shw="lt"][data-t="' + t + '"]'); b && b.click(); await sleep(60); lp = document.getElementById('shk-shw-lessons'); return !!b && !!(lp && lp.querySelector('[data-shw="lt"][data-t="' + t + '"][aria-selected="true"]')); };
        o.lp = !!lp && lp.querySelectorAll('.tlk-back').length === 1 && house(lp) && onlyKit(lp) && lp.querySelectorAll('.tlk-main').length === 0;
        o.lpTabs = lp ? [...lp.querySelectorAll('[data-shw="lt"]')].map(b => b.getAttribute('data-t')).join(',') : '';
        /* All lessons: the search and the filters, and a lesson opens */
        o.lpAll = !!(lp && lp.querySelector('#shp-q') && lp.querySelectorAll('[data-shp="lf"]').length === 6 && lp.querySelectorAll('.shp-node').length > 0);
        { const q = document.getElementById('shp-q'); if (q) { q.value = 'zzzz-nothing'; q.dispatchEvent(new Event('input', { bubbles: true })); await sleep(40); o.lpNone = document.querySelectorAll('#shk-shw-lessons .shp-node').length === 0; q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); await sleep(40); } }
        o.lpDup = !!(lp && lp.querySelector('[data-k="library"],[data-k="passport"]'));   /* one door: My Library and Torah Tracks are stones on Learn */
        /* My subjects: Chumash moves the map to its goal */
        o.subjTab = await tab('subj'); o.subjChu = !!(lp && lp.querySelector('[data-shw="world"][data-k="K:CHU"]')); o.panels = lp ? lp.querySelectorAll('[data-shw="panel"]').length : 0;
        /* the skill tree, for any of his subjects */
        o.treeTab = await tab('tree'); o.tree = !!lp && lp.querySelectorAll('.shw-node').length > 0 && onlyKit(lp);
        const tw = lp && lp.querySelector('[data-shw="tw"][data-k="READ"]'); tw && tw.click(); await sleep(60); lp = document.getElementById('shk-shw-lessons');
        o.treeRead = !!(lp && lp.querySelector('[data-shw="tw"][data-k="READ"][aria-pressed="true"]') && lp.querySelector('.shw-node[data-id^="READ."]'));
        await tab('subj'); const ch = lp && lp.querySelector('[data-shw="world"][data-k="K:CHU"]'); ch && ch.click(); await sleep(120);
        o.subjGone = !document.getElementById('shk-shw-lessons'); o.chuGoal = (p.querySelector('.shw-goal h2') || {}).textContent || '';
        const lk = p.querySelector('.shw-stop.s-lock'); if (lk) { lk.click(); await sleep(60); o.lockMsg = (p.querySelector('.shw-msg') || {}).textContent || ''; } else o.lockMsg = 'no locked stop';
        const ml2 = p.querySelector('.shk-ltags [data-shw="lessons"]'); ml2 && ml2.click(); await sleep(80); const bk = document.querySelector('#shk-shw-lessons .tlk-back'); bk && bk.click(); await sleep(60);
        o.lpBack = !document.getElementById('shk-shw-lessons') && !!document.getElementById('shk-map'); }
      window.SHW && (window.SHW.world = undefined);
      /* a mastered step: the Trail fetches his fresh map (kmMyMap) */
      calls.length = 0; A.st.skills[mid] = { m: true, at: Date.now() }; await open('map'); await sleep(60); o.km = called('kmMyMap'); delete A.st.skills[mid];

      /* 4. SHK.subjects(): his subjects and level panels; a panel page; NO Find my levels (HoS 2026-12-01: the level check is off everywhere) */
      const S = K.subjects(); o.sMap = S.filter(x => x.kind === 'map').map(x => x.k).sort().join(','); o.sPanels = S.filter(x => x.kind === 'panel').length; o.sFind = S.some(x => x.kind === 'find');
      const lkp = S.find(x => x.k === 'lkpanel' && x.items.some(i => i.state === 'go')) || S.find(x => x.kind === 'panel' && x.items.some(i => i.state === 'go'));
      if (lkp) { lkp.open(); await sleep(80); const pp = document.getElementById('shk-shw-panel'); o.panelPage = !!pp && onlyKit(pp) && pp.querySelectorAll('.tlk-back').length === 1 && pp.querySelectorAll('[data-shw="item"]').length > 0;
        const it = pp && pp.querySelector('[data-shw="item"]'); const n0 = opened.length; it && it.click(); await sleep(400); o.panelPlay = A.view === 'play' || opened.length > n0; o.panelName = lkp.name; }
      await hub(); p = await open('map'); const sj2 = p && p.querySelector('[data-shw="lessons"]'); sj2 && sj2.click(); await sleep(80);
      { const st = document.querySelector('#shk-shw-lessons [data-shw="lt"][data-t="subj"]'); st && st.click(); await sleep(60); }
      const lv = document.querySelector('#shk-shw-lessons [data-shw="levels"]'); lv && lv.click(); await sleep(60); const lp = document.getElementById('shk-shw-levels');
      o.levels = !lv && !lp && !document.querySelector('[data-shw="levels"], [data-shw="check"], [data-shp="check"], [data-hp="levels"], [data-hp="check"], .tlfind') && typeof window.tlOpenCheck !== 'function';

      /* 5. K-3 gets the bigger Home; Grade 1 gets nothing */
      K.closeAll(); M.grade = 3; p = await open('map'); o.k3 = !!(p && p.querySelector('.tlk-home.tlk-home-k3'));
      K.closeAll(); M.grade = 1; o.g1 = K.places('k').filter(d => d.id === 'work' || d.id === 'map').length;
    } catch (e) { o.err = String(e && e.stack || e).slice(0, 300); }
    finally {
      [...document.body.children].forEach(el => { if (!body0.has(el) && el.querySelector && el.querySelector('iframe')) el.remove(); });
      K.closeAll(); K.openLesson = keep.ol; if (D0) Object.defineProperty(window.google.script, 'run', D0);
      window.TL_MAP = keep.map; SRV.token = keep.tok; A.st = keep.st; A.play = keep.play; A.overlay = keep.ov; A.view = keep.view === 'play' ? 'hub' : keep.view; try { render(); } catch (e) {}
      await sleep(30); o.left = K.open.length;
    }
    return o;
  }, map);
  const chk = (c, m) => { if (!c) fails.push('new shell C (his day, the Trail): ' + m); };
  if (o.missing) { fails.push('new shell C: window.SHK or src/ShWork.html did not load'); return { fails, oks }; }
  const J = x => JSON.stringify(x);
  chk(!o.err, 'the test crashed: ' + o.err);
  chk(o.dockSeparate, 'the Learn dock has its own space below the independently scrolling trail');
  chk(o.on && o.tiles === 'map' && o.noWork, 'a Grade 5 boy has the Learn door and no My work door (his work is on the home) (got ' + J([o.on, o.tiles, o.noWork]) + ')');
  chk(o.rounds === 3 && o.live === 1, 'with no list, his day has the 3 rounds as stones, one now (got ' + o.rounds + ' stones, ' + o.live + ' now)');
  chk(o.lock1 === '', 'nothing is locked behind his work (everything is learning, school 2026-12-02): SHK.today().lock is empty (got "' + o.lock1 + '")');
  chk(o.calls1, 'his day asks the server for his list (tdlToday), his rebbe\'s desk (sgMyDesk) and the school goal (msSchoolGoal), with his token');
  chk(o.pick && o.notes === 1 && o.goal, 'his rebbe\'s pick and note count are in his day, and the school goal is ready for Me (got ' + J([o.pick, o.notes, o.goal]) + ')');
  chk(o.shout && o.shoutX && o.shoutText, 'a new shout-out opens big once on the home, as a pop-up with one x top right and only kit buttons (got ' + J([o.shout, o.shoutX, o.shoutText]) + ')');
  chk(o.thanks && o.shoutGone, '"Thank you" sends sgShoutSeen(token, [id], true) and closes it');
  chk(o.rebbe && o.workPlay, '"From my rebbe" is a pop-up with only kit buttons; his rebbe\'s pick opens the lesson through SHK.openLesson (got ' + J([o.rebbe, o.workPlay]) + ')');
  chk(o.lRows === 6 && o.lLive === 1, 'with Today\'s list, one stone per thing on the list, one now (got ' + o.lRows + ' stones, ' + o.lLive + ' now)');
  chk(o.lHead === '0 of 6 done', 'his day says "0 of 6 done" (got "' + o.lHead + '")');
  chk(o.lToday && o.lToday.line === '0 of 6 done today' && o.lToday.lock === '', 'SHK.today() gives "0 of 6 done today" and no lock (got ' + J(o.lToday) + ')');
  chk(o.lFirst === map.subjects.READ.now, 'the lesson he does now is his next Reading step, core first (got ' + o.lFirst + ')');
  chk(o.lRead && o.lRead.length === 2 && o.lRead[0] !== o.lRead[1], 'two Reading stones are this step and the one after it (got ' + J(o.lRead) + ')');
  chk(!o.lTimer, 'no minutes and no timers in his day');
  chk(o.lAfter === '1 of 6 done' && o.lWon === 1, 'a lesson he masters shows as done at once (got "' + o.lAfter + '", ' + o.lWon + ')');
  chk(o.gFirst && !/^GAME\./.test(o.gFirst) && /^MATH\./.test(o.gFirst) && o.gFirstStone === 'Math', 'a game line before his first half today opens the Math LESSON first, on the same Math stone (got ' + J([o.gFirst, o.gFirstStone]) + ')');
  chk(J(o.gNow) === J(['GAME.sky', 'The Sky Bridges', 'Math']) && o.gStone === 'Math:GAME.sky', 'a Math line the server marks as a game IS the game: his now is The Sky Bridges on the Math stone (got ' + J([o.gNow, o.gStone]) + ')');
  chk(o.gOpen === true, 'Start on a game line opens the game itself (TLGAME), not a lesson (got ' + J(o.gOpen) + ')');
  chk(o.lDone && o.lOpen, 'when the server says the whole list is done, his day is done (got ' + J([o.lDone, o.lOpen]) + ')');
  { const a = o.nx1 || {}, b = o.nx2 || {};
    chk(o.nWant && a.golds === 1 && a.to === o.nWant && /^Next: /.test(a.gold) && a.kit && /Home/.test(a.quiet || '') && !/Next level/.test(a.gold) && o.nPlan && o.nPlan.id === o.nWant, 'after a lesson on today\'s plan, the Done screen has ONE gold button "Next: <next plan item>" (the one the home\'s Start now opens); Next level and Home are quiet (got ' + J([o.nWant, a, o.nPlan]) + ')');
    chk(o.nOpen, 'the gold "Next: ..." opens that plan item through SHK.openLesson (got ' + J(o.nOpen) + ')');
    chk(o.nOff === null, 'a lesson that is not on today\'s plan keeps its own Done screen (SHK.planNext gives null) (got ' + J([o.nOffId, o.nOff]) + ')');
    chk(b.golds === 1 && ((o.nHome && o.nHome !== map.subjects.READ.now) ? (b.to === o.nHome && /^Next: /.test(b.gold)) : /Home/.test(b.gold)), 'after the LAST lesson on his plan, the one gold button is what the home\'s Start offers now, or Home (got ' + J([o.nHome, b]) + ')'); }
  chk(o.hero, 'Learn: today\'s lesson is the big card (at least 320 x 200, its name in big letters, "Today\'s lesson") (got ' + J(o.hero) + ')');
  chk(o.oneDoor === 1 && o.oldDoors === 0 && /^My lessons\|/.test(o.doors || '') && !/Subjects|Skill tree|All lessons/.test(o.doors || ''), 'Learn has ONE door "My lessons" and no Subjects, Skill tree or All lessons doors (got ' + J([o.doors, o.oneDoor, o.oldDoors]) + ')');
  chk(o.map && o.mHouse && o.mKit && o.mMains === 0, 'My map is a full page with one house top left, only kit buttons and no gold button (its Start is quiet; the only gold Start is today\'s lesson) (got ' + J([o.map, o.mHouse, o.mKit, o.mMains]) + ')');
  chk(o.lc ? (/Level Check/.test(o.goalH) && o.goalM.indexOf('then: ' + (map.names[map.subjects.MATH.now] || [''])[0]) >= 0) : (o.goalH === (map.names[map.subjects.MATH.now] || [''])[0] && /learn|Real skill/.test(o.learn)), 'the goal card shows his next level and the real skill (a level check says "then: <next>") (got ' + J([o.lc, o.goalH, o.goalM, o.learn]) + ')');
  chk(o.stops > 0 && o.boss === 1 && o.nowStop === 1, 'the trail shows his stops with exactly one BOSS and one "you are here" (got ' + J([o.stops, o.boss, o.nowStop]) + ')');
  chk(o.mGoId === map.subjects.MATH.now && o.mPlay, 'Start opens his goal through SHK.openLesson and the shell steps away during the lesson (got ' + J([o.mGoId, o.mPlay]) + ')');
  chk(o.lp && o.lpTabs === 'all,subj,tree', 'My lessons is one page with the round Back and the house, only kit buttons, no gold button, and three parts: All lessons, My subjects, Skill tree (got ' + J([o.lp, o.lpTabs]) + ')');
  chk(o.lpAll && o.lpNone && !o.lpDup, 'My lessons > All lessons: the search and the 6 filters, every lesson by subject, and no second door to My Library or Torah Tracks (got ' + J([o.lpAll, o.lpNone, o.lpDup]) + ')');
  chk(o.subjTab && o.subjChu && o.subjGone && o.chuGoal === (map.names[map.kodesh['K:CHU'].now] || [''])[0], 'My lessons > My subjects: Chumash moves the map to its goal (got ' + J([o.subjTab, o.subjChu, o.subjGone, o.chuGoal]) + ')');
  chk(/Locked/.test(o.lockMsg || ''), 'a locked stop says Locked (got "' + o.lockMsg + '")');
  chk(o.treeTab && o.tree && o.treeRead, 'My lessons > Skill tree shows his skills, and any of his subjects (got ' + J([o.treeTab, o.tree, o.treeRead]) + ')');
  chk(o.lpBack, 'the round Back on My lessons returns to Learn');
  chk(o.sameNow, 'the home\'s one Start (SHK.workNow) is the lesson his day shows now');
  chk(o.km, 'after a mastered step the Trail asks the server for his fresh map (kmMyMap)');
  chk(o.sMap === 'K:CHU,MATH,READ' && o.sPanels > 0 && !o.sFind, 'SHK.subjects() lists his map subjects and his level panels, and no Find my levels (got ' + J([o.sMap, o.sPanels, o.sFind]) + ')');
  chk(o.panels > 0 && o.panelPage && o.panelPlay, 'a level panel opens as a page (round Back, kit only) and its lesson starts (got ' + J([o.panels, o.panelPage, o.panelPlay, o.panelName]) + ')');
  chk(o.levels, 'level check off (HoS 2026-12-01): no Find my levels button, pop-up or check anywhere on his screens');
  chk(o.k3, 'a K-3 boy gets the bigger Home on the Trail');
  chk(o.g1 === 0, 'a Grade 1 boy gets no Learn door (K-1 keep their games)');
  chk(o.left === 0, 'every page is closed at the end (got ' + o.left + ')');
  if (!fails.length) oks.push('new shell C: his day on the home (3 rounds or Today\'s list as stones, one now, no timers, done at once, nothing locked; rebbe pick and From my rebbe, shout-out + Thank you, school goal; tdlToday/sgMyDesk/msSchoolGoal asked) and the Trail (one Start through SHK.openLesson, level check, one BOSS, locked says so, Change subject, skill tree, kmMyMap), SHK.subjects() with no Find my levels; kit buttons only; K-1 get nothing');
  return { fails, oks };
};
