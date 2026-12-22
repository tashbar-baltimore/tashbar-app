/* lines (src/CoreKitActs.html, KIT-WISHLIST line 18, kit-2, HoS 2026-11-29): he copies a sentence onto three-line writing paper inside the REAL
   One Bite player, by tap only, as a TEST- boy: the next word, Indent, Finger space, New line, Undo. A word too long for the room left is drawn cut
   at the edge. Check finds the first problem (no indent, no finger space, two spaces, a split word, a new line too soon, a space or indent in the
   wrong place), rings it on the paper and says it in the strip; a second wrong Check shows the neat way. Bad data is refused, with its reason.
   No sideways scroll, every control 44 px or more and above the Check bar. Run at 360, 390 and 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    /* speech off while this test plays its lessons (each spoken line makes a new sound player; Chrome refuses new ones after a few hundred). Back on below. */
    if (window.speechSynthesis && !window.__lnSpeak) { window.__lnSpeak = speechSynthesis.speak; speechSynthesis.speak = u => { try { if (u && u.onend) u.onend(); } catch (e) {} }; }
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    const L = OBK.types.lines; if (!L) { out.bad.push('lines did not join the Activity Kit'); return out; }
    const D = o => Object.assign({ type: 'lines' }, o);
    /* bad data, each refused for its own reason */
    [[D({ t: 5 }), /t is the sentence/], [D({ t: 'Run fast.' }), /3 to 12 words/], [D({ t: 'Bubby lets me braid the challah.', cols: 40 }), /cols is a whole number 14-30/],
     [D({ t: 'Bubby lets me braid the challah.', rows: 4 }), /rows is 2 or 3/], [D({ t: 'Bubby lets me braid the challah.', indent: 'yes' }), /indent is true or false/],
     [D({ t: 'We read Mishnayosshebeaachmekomos today.', cols: 16 }), /every word must fit/], [D({ t: 'I can run.', cols: 20 }), /must need a second line/],
     [D({ t: 'Dovi packed his lunch for the long bus ride.', cols: 16, rows: 3 }), /needs 4 lines/], [D({ t: 'Abcdefgh klmnopq at', cols: 18 }), /3 or more letters/], [D({ t: 'We sing - at the Shabbos table.', cols: 16 }), /every word has a letter/],
     [D({ t: 'אבא נתן לי ספר טוב היום', cols: 16 }), /Hebrew/], [D({ t: 'Bubby lets me braid the challah.', cols: 19, q: 'Bubby lets me bake the challah.' }), /same sentence as t/],
     [D({ t: 'Bubby lets me braid the challah.', cols: 20 }), /only just misses|too near the edge/], [D({ t: 'The fish swim to the top when Yosef comes in.', cols: 20 }), /too near the edge/]]
      .forEach(([d, re]) => { const e = OBK.err(d, 'B23'); if (!re.test(e)) out.bad.push('bad data not refused for its reason (want ' + re + '): ' + (e || 'accepted') + ' ' + JSON.stringify(d)); });
    const G = [D({ t: 'Bubby lets me braid the challah.', cols: 19, say: 'Copy the sentence onto the lines.' }), D({ t: 'Dovi packed lunch for the long bus ride.', cols: 16, rows: 3 }),
      D({ t: 'We sing at the Shabbos table.', cols: 17, rows: 2, indent: false }), D({ t: 'Yosef feeds our fish two small flakes.', cols: 20, rows: 3 })];   /* the last is the real lesson's (WRIT.HAND.L03.01) */
    G.forEach(d => { const e = OBK.err(d, 'B23'); if (e) out.bad.push('good data was refused: ' + e); });
    /* the rules: each mistake is found, named and placed */
    { const d = G[0], P = L.plan(d), j = (ops) => { const s = OBK.init(d); s.ops = ops.map(o => Object.assign({}, o)); return { j: OBK.judge(d, s), s }; };
      const k = P.map(o => o.k + (o.i == null ? '' : o.i)).join(' ');
      if (k !== 'in w0 sp w1 sp w2 nl w3 sp w4 sp w5') out.bad.push('the neat way is wrong: ' + k);
      if (!j(P).j.ok) out.bad.push('the neat way was marked wrong');
      const cases = [[P.slice(1), /You started at the edge/, 0, 0], [P.filter((o, n) => n !== 2), /squeezed "Bubby" and "lets" together/, 0, 7],
        [P.slice(0, 3).concat([{ k: 'sp' }], P.slice(3)), /Too big a gap before "lets"/, 0, 7],
        [P.map(o => o.k === 'nl' ? { k: 'sp' } : o), /"braid" got split/, 0, 16],
        [P.slice(0, 4).concat([{ k: 'nl' }, { k: 'w', i: 2 }, { k: 'nl' }, { k: 'w', i: 3 }], P.slice(8)), /moved down too soon. "me" still fit/, 0, 12],
        [P.slice(0, 7).concat([{ k: 'in' }], P.slice(7)), /Line 2 got an indent/, 1, 0], [P.slice(0, 3).concat([{ k: 'in' }], P.slice(3)), /indent between words/, 0, 7], [P.slice(0, 7).concat([{ k: 'sp' }], P.slice(7)), /A new line starts at the edge/, 1, 0],
        [P.slice(0, 6).concat([{ k: 'sp' }], P.slice(6)), /space at the line's end/, 0, 15], [P.slice(0, 6).concat([{ k: 'sp' }, { k: 'sp' }], P.slice(6)), /space at the line's end/, 0, 15], [[P[0], { k: 'sp' }].concat(P.slice(1)), /The indent is enough/, 0, 2],
        [[P[0], P[0]].concat(P.slice(1)), /second indent/, 0, 2]];
      cases.forEach(([ops, re, row, x]) => { const { j: v, s } = j(ops); if (v.ok || !re.test(v.msg || '')) out.bad.push('a mistake was not named (want ' + re + '): ' + (v.ok ? 'marked right' : v.msg));
        else if (!s.mark || s.mark.r !== row || s.mark.x !== x) out.bad.push('the ring is in the wrong place for ' + re + ' (got ' + JSON.stringify(s.mark) + ', want row ' + row + ' at ' + x + ')'); });
      const cut = j(P.map(o => o.k === 'nl' ? { k: 'sp' } : o)).s, svg = L.paper(d, cut, cut.ops);
      if (!/>br-<\/text>/.test(svg) || !/>aid<\/text>/.test(svg)) out.bad.push('a word that did not fit is not drawn cut at the edge (chal- / lah)');
      G.forEach(g => { const W = g.t.split(' '), C = g.cols, ops = []; if (g.indent !== false) ops.push({ k: 'in' }); W.forEach((w, n) => { if (n) ops.push({ k: 'sp' }); ops.push({ k: 'w', i: n }); });   /* he never taps New line: every word must still be drawn inside the paper */
        const lay = OBK.types.lines.paper(g, OBK.init(g), ops), vb = +(/stroke-dasharray="7 7"/.test(lay) && /<path d="M([\d.]+) 10V/.exec(lay) || [])[1] + 1, xs = [...lay.matchAll(/<text x="([\d.]+)"[^>]*textLength="([\d.]+)"/g)].map(m => +m[1] + +m[2]);
        if (!xs.length || xs.length < W.length || xs.some(x => x > vb)) out.bad.push('a word runs off the paper (past the edge line) when he never taps New line: "' + g.t + '"');
        const s8 = OBK.init(g); s8.ops = ops; const f8 = OBK.judge(g, s8); if (f8.ok || !/got split/.test(f8.msg || '') || !/-<\/text>/.test(lay)) out.bad.push('a missed New line must show a split word and say so: "' + g.t + '" (got ' + (f8.ok ? 'right' : f8.msg) + ')'); });
      { const g = G[0], ops9 = L.plan(g).slice(0, 6).concat([{ k: 'sp' }, { k: 'sp' }, { k: 'sp' }, { k: 'w', i: 3 }]), lay9 = L.paper(g, OBK.init(g), ops9);   /* extra spaces leave no room: the word starts the next line, never past the edge */
        if (!/>braid<\/text>/.test(lay9)) out.bad.push('a word with no room at all must start the next line whole'); }
      { const s5 = OBK.init(d); s5.ops = P.slice(1).map(o => Object.assign({}, o)); OBK.judge(d, s5); OBK.tap(d, s5, 'lbk'); if (s5.ops.length !== 0 || s5.mark) out.bad.push('Back to the ring did not go back to just before the missing indent');
        const s6 = OBK.init(d); s6.ops = P.map(o => o.k === 'nl' ? { k: 'sp' } : o); OBK.judge(d, s6); OBK.tap(d, s6, 'lbk'); if (s6.ops.length !== 6) out.bad.push('Back to the ring after a split word must keep the indent and "Bubby lets me" and take away the space (kept ' + s6.ops.length + ' steps)'); }
      { const s10 = OBK.init(d); OBK.tap(d, s10, 'lw', '0'); OBK.tap(d, s10, 'lin'); if (s10.ops.length !== 1) out.bad.push('Indent was taken after the first word (it goes only before the first word)'); }
      const s2 = OBK.init(d); OBK.tap(d, s2, 'lw', '1'); if (s2.ops.length) out.bad.push('a word out of order was taken (he copies in order)');
      OBK.tap(d, s2, 'lw', '0'); OBK.tap(d, s2, 'lun'); if (s2.ops.length) out.bad.push('Undo did not take back the last word');
      const s3 = OBK.init(d); s3.ops = P.slice(1).map(o => Object.assign({}, o)); OBK.judge(d, s3); if (OBK.ready(d, s3)) out.bad.push('after a wrong Check, Check must wait until he changes something');
      OBK.tap(d, s3, 'lun'); OBK.tap(d, s3, 'lw', '5'); if (!OBK.ready(d, s3) || s3.mark) out.bad.push('a change after a wrong Check must clear the ring and turn Check back on');
      const s4 = OBK.init(G[2]); s4.ops = [{ k: 'in' }].concat(L.plan(G[2])); if (!/starts at the edge/.test(OBK.judge(G[2], s4).msg || '')) out.bad.push('an indent where none is wanted was not named');
      const s7 = OBK.init(G[2]); s7.ops = [{ k: 'sp' }].concat(L.plan(G[2])); if (!/space first. This one starts at the edge/.test(OBK.judge(G[2], s7).msg || '')) out.bad.push('a space first where no indent is wanted was not named'); }
    /* in the real player, at this screen size */
    const hiddenUnder = (els) => { const phone = innerWidth < 600; if (phone) scrollTo(0, document.documentElement.scrollHeight);
      const ft = (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
      const bad = els.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && b.bottom > ft + 1; }); if (phone) scrollTo(0, 0); return bad; };
    const app = document.getElementById('app'), FIX = 'WRIT.HAND.L03.01', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'B23', pic: '📝', today: 'Kit test lesson', why: 'Testing the lines.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'Leave a ___ space between words.', o: ['finger', 'big'], a: 'finger' }, order = { type: 'order', steps: ['Indent.', 'Write a word.', 'Leave a finger space.'] };
    const press = async (ops) => { for (const o of ops) { const b = app.querySelector(o.k === 'w' ? '[data-obk=lw][data-k="' + o.i + '"]' : '[data-obk=' + { in: 'lin', sp: 'lsp', nl: 'lnl' }[o.k] + ']'); if (!b || b.disabled) return 'the ' + o.k + ' button is missing or off'; b.click(); await sleep(2); } return ''; };
    for (let i = 0; i < G.length; i++) {
      ONE_BITE[FIX] = Object.assign({}, base, { do: [Object.assign({}, G[i]), Object.assign({}, cloze)], your: [Object.assign({}, G[(i + 1) % G.length]), Object.assign({}, order), Object.assign({}, cloze)] });
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('READ', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open'); break; }
      let n = 0, err = '', lastSig = '', wrongs = 0;
      while (A.view === 'play' && A.play === p && n++ < 600) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your') { const k = p.ob.kit, d = k.acts[k.i], s0 = k.s;
          if (d.type === 'lines') { const sig = st + k.i + ':' + s0.ops.length + ':' + !!s0.mark + ':' + !!s0.solved;
            if (sig !== lastSig) { lastSig = sig; await sleep(20);
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = 'scrolls sideways at ' + innerWidth + ' px'; break; }
              const ctl = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => el.getBoundingClientRect().width > 0);
              const small = ctl.filter(el => { const b = el.getBoundingClientRect(); return Math.min(b.width, b.height) < 44; });
              if (small.length) { const b = small[0].getBoundingClientRect(); err = 'a control is smaller than 44 px (' + Math.round(b.width) + 'x' + Math.round(b.height) + ': ' + small[0].outerHTML.slice(0, 70) + ')'; break; }
              const under = hiddenUnder(ctl); if (under.length) { err = 'a control is under the Check bar at ' + innerWidth + ' px (' + under[0].outerHTML.slice(0, 70) + ')'; break; }
              const paper = app.querySelector('.cka-ln-svg'); if (!paper || paper.getBoundingClientRect().width < Math.min(300, innerWidth - 110)) { err = 'the writing paper is missing or too small at ' + innerWidth + ' px'; break; }
              if (hiddenUnder([paper]).length && innerWidth > 600) { err = 'the writing paper runs under the Check bar at ' + innerWidth + ' px'; break; }
              { const tools = app.querySelector('.cka-ln-tools'), words = app.querySelector('.cka-ln-words'), ft = (app.querySelector('.ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;   /* the paper and every button fit on screen together, with no scrolling between them */
                const lo = Math.max(tools.getBoundingClientRect().bottom, words.getBoundingClientRect().bottom), hi = paper.getBoundingClientRect().top;
                if (lo - hi > ft - 8) { err = 'the paper and its buttons do not fit on the screen together at ' + innerWidth + ' px (' + Math.round(lo - hi) + ' px tall, room ' + Math.round(ft) + ')'; break; }
                const off = [...app.querySelectorAll('.cka-ln-b:disabled')].find(b => getComputedStyle(b).opacity > .6); if (off) { err = 'a switched-off button looks switched on: ' + off.textContent; break; } }
              if (s0.ops.length && !s0.ok && !s0.solved) { const ib = app.querySelector('[data-obk=lin]'); if (ib && !ib.disabled) { err = 'Indent is still on after he started writing'; break; } }
              if (s0.ok || s0.solved) { const tl = app.querySelector('.cka-ln-tell'); if (!tl || !/finger space/.test(tl.textContent) || hiddenUnder([tl]).length) { err = 'done, but the line under the paper does not say what made it neat (or is hidden)'; break; } } }
            /* in "do": one wrong Check (no indent: it must ring the spot and say it); in the first lesson a second one (it must show the neat way) */
            const wantWrong = st === 'do' && !s0.over && !s0.ok && wrongs < (i === 0 ? 2 : 1) && d.indent !== false;
            if (wantWrong) { const before = s0.misses;
              while (s0.ops.length) { app.querySelector('[data-obk=lun]').click(); await sleep(2); }
              const e = await press(L.plan(d).slice(1)); if (e) { err = e; break; }
              const cb = app.querySelector('.ob-foot [data-obk=check]:not([disabled])'); if (!cb) { err = 'no Check after copying every word'; break; } cb.click(); await sleep(15); wrongs++;
              if (s0.misses <= before) { err = 'a wrong Check was not counted'; break; }
              if (s0.solved) { out.did.solved = 1; if (s0.ops.map(o => o.k).join() !== L.plan(d).map(o => o.k).join()) { err = 'after two wrong Checks the paper does not show the neat way'; break; } }
              else { if (!/You started at the edge/.test(s0.msg || '')) { err = 'the slip reason does not name the missing indent (got "' + s0.msg + '")'; break; }
                const strip = [...app.querySelectorAll('.ob-now, .obk-msg')].find(x => (x.textContent || '').indexOf('started at the edge') >= 0);
                if (!strip || hiddenUnder([strip]).length) { err = 'the slip reason is not shown where he can see it at ' + innerWidth + ' px'; break; }
                if (!app.querySelector('.cka-ln-svg circle[stroke="#C62828"]')) { err = 'the problem is not ringed on the paper'; break; }
                const cbx = app.querySelector('.ob-foot [data-obk=check]'); if (cbx && !cbx.disabled) { err = 'after a wrong Check, Check is still on: a double tap would use up his second try'; break; }
                const bk = app.querySelector('[data-obk=lbk]'); if (!bk || bk.disabled || hiddenUnder([bk]).length) { err = 'after a wrong Check there is no Back to the ring button he can reach'; break; }
                out.did.slip = 1; }
              continue; }
            if (st === 'do' && s0.ops.some(o => o.k === 'nl')) out.did.newline = 1;
            const a = step(false); if (/^no |unknown|lines:/.test(a || '')) { err = st + ' ' + (k.i + 1) + ': ' + a; break; }
            await sleep(2); continue; }
          const a = step(false); if (/^no |unknown/.test(a || '')) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; } await sleep(3); continue; }
        if (st !== 'q') { const o = app.querySelector('[data-ob=rpick]:not([disabled])'); if (o) { const q = p.ob.bite.ready[p.ob.ri]; app.querySelector('[data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]').click(); await sleep(3); continue; }
          const go = app.querySelector('.ob-foot .ob-go'); if (!go) { err = st + ': no forward button'; break; } go.click(); await sleep(3); continue; }
        const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
        answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); await sleep(2); next(); await sleep(2); }
      if (!err && !(A.st.skills[FIX] && A.st.skills[FIX].m)) err = 'the lesson did not reach "mastered" (stage ' + (A.play && A.play.ob && A.play.ob.stage) + ')';
      if (err) out.bad.push('lesson ' + (i + 1) + ': ' + err);
    }
    if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX]; window.OB_LIVE = prev; A.overlay = null; A.play = null; A.view = 'hub'; render();
    return out;
  }, require('./onebite.js').obkStep.toString()).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], did: {} }));
  await pg.evaluate(() => { if (window.__lnSpeak && window.speechSynthesis) { speechSynthesis.speak = window.__lnSpeak; delete window.__lnSpeak; } }).catch(() => {});   /* speech back on, even after a crash */
  r.bad.forEach(b => fails.push('lines: ' + b));
  const missing = ['slip', 'solved', 'newline'].filter(k => !r.did[k]);
  if (missing.length) fails.push('lines: never played: the ' + missing.join(', ') + ' step');
  if (!fails.length) oks.push('lines: he copies a sentence onto writing paper word by word (Indent, Finger space, New line, Undo) to "mastered"; a word that will not fit is drawn cut; Check rings and names the first problem (indent, finger space, two spaces, split word, new line too soon); a second wrong Check shows the neat way; bad data is refused with its reason; no sideways scroll, 44 px controls above Check at 360, 390 and 1366 px');
  return { fails, oks };
};
