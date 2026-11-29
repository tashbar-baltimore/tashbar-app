/* balance (src/CoreKitActs.html, KIT-WISHLIST line 12, kit-2, HoS 2026-11-29): he makes both sides of a balance weigh the same, inside the REAL
   One Bite player, by tap only, as a TEST- boy. Every layout (the ? cup on the left or the right, one block or several) plays to "mastered".
   The scale does not move while he works; a wrong Check tips it to the heavier side and says what that means; a second wrong Check shows a way
   that balances. Any blocks that balance are right. Bad data is refused, with its reason. No sideways scroll, every control 44 px or more and
   above the Check bar. Run at 390 px and at 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    /* speech off while this test plays 18 lessons: each spoken line makes a new sound player, and Chrome refuses new ones after a few hundred (GitHub's run then fails with 'too many WebMediaPlayers'). Turned back on below. */
    if (window.speechSynthesis && !window.__balSpeak) { window.__balSpeak = speechSynthesis.speak; speechSynthesis.speak = u => { try { if (u && u.onend) u.onend(); } catch (e) {} }; }
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    if (!OBK.types.balance) { out.bad.push('balance did not join the Activity Kit'); return out; }
    const B = o => Object.assign({ type: 'balance' }, o);
    /* bad data, each refused for its own reason */
    [[B({ left: [8], right: [3, 5], pool: [1, 2] }), /exactly one \? cup/], [B({ left: ['?'], right: ['?'], pool: [1, 2] }), /exactly one \? cup/],
     [B({ left: [8], right: [3, '?'], pool: [1] }), /pool is 2-6/], [B({ left: [8], right: [3, '?'], pool: [1, 2, 3, 4, 5, 6, 7] }), /pool is 2-6/],
     [B({ left: [8], right: [9, '?'], pool: [1, 2] }), /already as heavy/], [B({ left: [8], right: [3, '?'], pool: [1, 3] }), /no blocks in the pool/],
     [B({ left: [21], right: ['?'], pool: [1, 2] }), /1-4 weights/], [B({ left: [], right: ['?'], pool: [1, 2] }), /1-4 weights/], [B({ left: [8.5], right: ['?'], pool: [1, 2] }), /1-4 weights/],
     [B({ left: [20, 20, 20, 10], right: ['?', 20, 20], pool: [10, 20] }), /60 or less/], [B({ left: [8], right: [3, '?'], pool: [4, 1], eq: 'yes' }), /eq is true or false/],
     [B({ left: [9], right: [1, 1, 1, '?'], pool: [6, 2] }), /at most 2 weights besides the cup/], [B({ left: [10], right: ['?'], pool: [1, 2, 3, 4] }), /2 blocks or fewer/], [B({ left: [5], right: ['?'], pool: [5, 2] }), /two blocks must be able/]]
      .forEach(([d, re]) => { const e = OBK.err(d, 'B23'); if (!re.test(e)) out.bad.push('bad data not refused for its reason (want ' + re + '): ' + (e || 'accepted') + ' ' + JSON.stringify(d)); });
    const G = [B({ left: [8], right: [3, '?'], pool: [1, 4, 6], say: 'Put blocks in the cup until both sides weigh the same.' }),   /* a long (11-word) say, as real lessons have, must still fit above Check, in K1 too */
       B({ left: ['?', 4], right: [10], pool: [2, 4, 6, 7] }), B({ left: [5, 4], right: [2, '?'], pool: [3, 4, 6] }),
      B({ left: [12], right: ['?'], pool: [5, 7, 9, 2] }), B({ left: [6, 6], right: [5, '?'], pool: [1, 3, 4, 9], eq: false }), B({ left: ['?'], right: [9, 6], pool: [10, 5, 4, 1] })];
    G.forEach(d => { const e = OBK.err(d, 'B23'); if (e) out.bad.push('good data was refused: ' + e); });
    if (!/3 choices at most/.test(OBK.err(B({ left: [7], right: ['?'], pool: [3, 4, 1, 2] }), 'K1'))) out.bad.push('a Little Learners (K1) pool of 4 blocks was not refused (3 at most)');
    if (OBK.err(G[0], 'K1')) out.bad.push('a K1 pool of 3 blocks was refused: ' + OBK.err(G[0], 'K1'));
    { const d = B({ left: [6, 3], right: [5, '?'], pool: [1, 2, 6] }), s = OBK.init(d); OBK.tap(d, s, 'blk', '0'); OBK.tap(d, s, 'blk', '1'); const jf = OBK.judge(d, s);   /* full cup, still too light */
      if (!/Swap for a bigger block/.test(jf.msg)) out.bad.push('a full cup that is too light must say swap for a bigger block (got "' + jf.msg + '")');
      OBK.tap(d, s, 'blk', '2'); if (!/holds 2/.test(OBK.types.balance.tell(d, s))) out.bad.push('a block refused by a full cup must say the cup holds 2'); }
    { const d = B({ left: [6], right: ['?'], pool: [1, 5, 3] }), s = OBK.init(d); OBK.tap(d, s, 'blk', '0'); OBK.tap(d, s, 'blk', '1');
      if (!OBK.judge(d, s).ok || !s.even || !/weigh 6/.test(OBK.types.balance.tell(d, s))) out.bad.push('a right Check must mark it balanced at once (before the player sets ok), so a why step never shows a false screen'); }
    /* the rules themselves: any blocks that balance are right; a wrong Check tips to the heavier side and says why, without moving while he works */
    { const d = B({ left: [7], right: ['?'], pool: [3, 4, 7] }), s = OBK.init(d);
      OBK.tap(d, s, 'blk', '0'); if (s.tilt) out.bad.push('the scale moved while he worked (before Check)');
      OBK.tap(d, s, 'blk', '1'); if (!OBK.judge(d, s).ok) out.bad.push('3 and 4 balance 7 but were marked wrong (any blocks that balance are right)'); }
    { const d = B({ left: [7], right: ['?'], pool: [3, 4, 9] }), s = OBK.init(d); OBK.tap(d, s, 'blk', '0'); const j = OBK.judge(d, s);
      if (j.ok || s.tilt !== -1 || !/left side went down/.test(j.msg) || !/Put more in the cup/.test(j.msg)) out.bad.push('too little in the cup: the left side must go down and the message must say the cup needs more (got ' + s.tilt + ', "' + j.msg + '")');
      OBK.tap(d, s, 'out', '0'); OBK.tap(d, s, 'blk', '2'); const j2 = OBK.judge(d, s);
      if (j2.ok || s.tilt !== 1 || !/right side went down/.test(j2.msg) || !/Try a smaller block|Take one out/.test(j2.msg)) out.bad.push('too much in the cup: the right side must go down and the message must say take something out (got "' + j2.msg + '")'); }
    { const d = B({ left: ['?'], right: [7], pool: [3, 4, 9] }), s = OBK.init(d); OBK.tap(d, s, 'blk', '0'); const j = OBK.judge(d, s);   /* the cup on the LEFT */
      if (j.ok || s.tilt !== 1 || !/right side went down/.test(j.msg) || !/Put more in the cup/.test(j.msg)) out.bad.push('cup on the left, too little: the right side must go down and the cup needs more (got ' + s.tilt + ', "' + j.msg + '")');
      OBK.tap(d, s, 'out', '0'); OBK.tap(d, s, 'blk', '2'); const j2 = OBK.judge(d, s);
      if (j2.ok || s.tilt !== -1 || !/left side went down/.test(j2.msg) || !/Try a smaller block|Take one out/.test(j2.msg)) out.bad.push('cup on the left, too much: the left side must go down and say take something out (got "' + j2.msg + '")'); }
    { const d = B({ left: [12], right: ['?'], pool: [1, 2, 6, 9] }), s = OBK.init(d); OBK.tap(d, s, 'blk', '0'); OBK.tap(d, s, 'blk', '1'); OBK.judge(d, s); const t0 = s.tilt;
      OBK.tap(d, s, 'blk', '2'); if (s.cup.length !== 2) out.bad.push('the cup must hold 2 blocks at most (it took ' + s.cup.length + ')');
      if (s.tilt !== t0 || !t0) out.bad.push('a block refused by a full cup must not move the scale');
      if (OBK.ready(d, s)) out.bad.push('after a tip, Check must wait until he changes the cup (a double tap would use up his second try)');
      OBK.tap(d, s, 'out', '1'); if (s.tilt || !OBK.ready(d, s)) out.bad.push('taking a block out must reset the scale and turn Check back on'); }
    /* in the real player, at this screen size */
    const hiddenUnder = (els) => { const phone = innerWidth < 600; if (phone) scrollTo(0, document.documentElement.scrollHeight);
      const ft = (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
      const bad = els.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && b.bottom > ft + 1; }); if (phone) scrollTo(0, 0); return bad; };
    const app = document.getElementById('app'), FIX = 'MATH.OPS.L02.09', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'B23', pic: '⚖️', today: 'Kit test lesson', why: 'Testing the balance.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'Equal means the ___ on both sides.', o: ['same', 'most'], a: 'same' }, order = { type: 'order', steps: ['Look at both sides.', 'Fill the cup.', 'Check.'] };
    for (let i = 0; i < G.length; i++) {
      ONE_BITE[FIX] = Object.assign({}, base, { band: i === 0 ? 'K1' : 'B23', do: [Object.assign({}, G[i]), Object.assign({}, cloze)], your: [Object.assign({}, G[(i + 1) % G.length]), Object.assign({}, order), Object.assign({}, cloze)] });
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open'); break; }
      let n = 0, err = '', lastSig = '', wrongs = 0; const fullDone = {};
      while (A.view === 'play' && A.play === p && n++ < 400) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your') { const k = p.ob.kit, d = k.acts[k.i], s0 = k.s;
          if (d.type === 'balance') { const sig = st + k.i + ':' + s0.cup.join(',') + ':' + s0.tilt;
            if (sig !== lastSig) { lastSig = sig; await sleep(30); out.seen[(d.left.indexOf('?') >= 0 ? 'left' : 'right')] = 1;
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = 'scrolls sideways at ' + innerWidth + ' px'; break; }
              const ctl = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => el.getBoundingClientRect().width > 0);
              const small = ctl.filter(el => { const b = el.getBoundingClientRect(); return Math.min(b.width, b.height) < (el.closest('.cka-bal-hang') ? 43.5 : 44); });   /* inside the swinging scale, half a pixel is rounding from the turn */
              if (small.length) { const b = small[0].getBoundingClientRect(); err = 'a control is smaller than 44 px (' + Math.round(b.width) + 'x' + Math.round(b.height) + ', cup ' + s0.cup.length + ', tilt ' + s0.tilt + ': ' + small[0].outerHTML.slice(0, 60) + ')'; break; }
              const under = hiddenUnder(ctl); if (under.length) { err = 'a control is under the Check bar at ' + innerWidth + ' px (' + under[0].outerHTML.slice(0, 60) + ')'; break; }
              if (d.eq !== false && !app.querySelector('.cka-bal-eq')) { err = 'the number sentence is missing'; break; }
              if (d.eq === false && app.querySelector('.cka-bal-eq')) { err = 'eq:false still shows the number sentence'; break; }
              await sleep(700);   /* after the swing */
              const spill = [...app.querySelectorAll('.cka-bal-hang')].find(g => { const pan = g.querySelector('.cka-bal-pan').getBoundingClientRect(), hg = g.getBoundingClientRect();
                return pan.top < hg.top + 6 || [...g.querySelectorAll('.cka-bal-pan > *')].some(c => { const b = c.getBoundingClientRect(); return b.top < pan.top - 1 || b.bottom > pan.bottom + 1 || b.left < pan.left - 1 || b.right > pan.right + 1; }); });
              if (spill) { err = 'a block spills out of its pan at ' + innerWidth + ' px (cup: ' + s0.cup.length + ')'; break; }
              const sign = (app.querySelector('.cka-bal-eq i') || {}).textContent;
              const good = s0.ok || s0.solved;
              if (d.eq !== false && (good ? sign !== '=' : s0.tilt ? sign !== '≠' : s0.cup.length && sign === '=')) { err = 'the number sentence shows "' + sign + '" when it should not (= only when it balances, and when it is shown)'; break; }
              const tl = app.querySelector('.cka-bal-tell');
              if (good && (!tl || !/weigh/.test(tl.textContent) || hiddenUnder([tl]).length)) { err = 'balanced, but the line under the scale does not say both sides weigh the same (or is under the Check bar)'; break; }
              if (!good && !s0.full && tl && /Tap|Check/.test(tl.textContent)) { err = 'the line under the scale repeats the instruction (the orange strip holds the one instruction, DESIGN.md 6b)'; break; }
              const lock = app.querySelector('.cka-bal.propped .cka-bal-lock'); if (!s0.tilt && !good && (!app.querySelector('.cka-bal.propped .cka-bal-prop') || !lock || !lock.getBoundingClientRect().width)) { err = 'before Check the scale must be locked (the ? pin and props shown): never shown level when it is not'; break; }
              if (!s0.cup.length && !fullDone[st + k.i]) { fullDone[st + k.i] = 1;   /* a full cup (2 blocks) beside its weights must still fit in the pan */
                for (let jj = 0; jj < 2; jj++) { const b = app.querySelector('[data-obk=blk]:not([disabled])'); if (b) { b.click(); await sleep(20); } }
                await sleep(80); const sp2 = [...app.querySelectorAll('.cka-bal-hang')].find(g => { const pan = g.querySelector('.cka-bal-pan').getBoundingClientRect(), hg = g.getBoundingClientRect();
                  return pan.top < hg.top + 6 || [...g.querySelectorAll('.cka-bal-pan > *, .cka-bal-cup > *')].some(c => { const b = c.getBoundingClientRect(); return b.top < pan.top - 1 || b.bottom > pan.bottom + 1 || b.left < pan.left - 1 || b.right > pan.right + 1; }); });
                if (sp2) { err = 'a full cup spills out of its pan at ' + innerWidth + ' px'; break; }
                while (s0.cup.length) { app.querySelector('[data-obk=out]').click(); await sleep(15); } lastSig = ''; continue; } }
            /* in "do": one wrong Check (it must tip and teach), and in the first lesson a second one (it must show a way that balances) */
            const sum = a => a.reduce((t, x) => t + (x === '?' ? 0 : +x), 0), qL = d.left.indexOf('?') >= 0, need = sum(qL ? d.right : d.left) - sum(qL ? d.left : d.right);
            const cup = () => s0.cup.reduce((t, j) => t + d.pool[j], 0), wantWrong = st === 'do' && !s0.over && wrongs < (i === 0 ? 2 : 1);
            if (wantWrong) { const before = s0.misses;
              const last = s0.cup.slice(); while (s0.cup.length) { app.querySelector('[data-obk=out]').click(); await sleep(3); }
              const j = d.pool.findIndex((x, jj) => x !== need && last.indexOf(jj) < 0); if (j < 0) { err = 'no wrong block to try'; break; } app.querySelector('[data-obk=blk][data-k="' + j + '"]').click(); await sleep(5);
              const cb = app.querySelector('.ob-foot [data-obk=check]:not([disabled])'); if (!cb) { err = 'no Check after putting a block in the cup'; break; } cb.click(); await sleep(15); wrongs++;
              if (s0.misses <= before) { err = 'a wrong Check was not counted'; break; }
              if (s0.solved) { out.did.solved = 1; if (cup() !== need) { err = 'after two wrong Checks the cup does not show a way that balances'; break; } }
              else { const heavy = cup() > need ? (qL ? 'l' : 'r') : (qL ? 'r' : 'l'), y = c => { const e = app.querySelector('.cka-bal-hang.' + c + ' .cka-bal-pan'); return e ? e.getBoundingClientRect().top : 0; };
                const mid = y(heavy) - y(heavy === 'l' ? 'r' : 'l'); await sleep(700); const end = y(heavy) - y(heavy === 'l' ? 'r' : 'l');
                if (!(end > 12)) { err = 'after a wrong Check the heavier side did not go down on screen'; break; }
                if (!(end > mid + 3)) { err = 'the scale did not swing (it was drawn already tipped)'; break; } out.did.swing = 1;
                const side = heavy === 'l' ? 'left' : 'right', advice = (heavy === 'l') === qL ? /Try a smaller block|Take one out/ : /Put more in the cup|Swap for a bigger block/;
                if (!new RegExp('The ' + side + ' side went down').test(s0.msg || '') || !advice.test(s0.msg || '')) { err = 'the slip reason names the wrong side or gives the wrong advice (got "' + s0.msg + '")'; break; }
                const strip = [...app.querySelectorAll('.ob-now, .obk-msg')].find(e => (e.textContent || '').indexOf('side went down') >= 0);
                if (!strip || hiddenUnder([strip]).length) { err = 'the slip reason is not shown where he can see it at ' + innerWidth + ' px'; break; }
                const cbx = app.querySelector('.ob-foot [data-obk=check]'); if (cbx && !cbx.disabled) { err = 'after a tip, Check is still on: a double tap would use up his second try'; break; }
                out.did.tip = 1; }
              continue; }
            const a = step(false); if (/^no |unknown|balance:/.test(a || '')) { err = st + ' ' + (k.i + 1) + ': ' + a; break; }
            await sleep(3); continue; }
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
  }, require('./onebite.js').obkStep.toString()).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], seen: {}, did: {} }));
  await pg.evaluate(() => { if (window.__balSpeak && window.speechSynthesis) { speechSynthesis.speak = window.__balSpeak; delete window.__balSpeak; } }).catch(() => {});   /* speech back on, even after a crash */
  r.bad.forEach(b => fails.push('balance: ' + b));
  const missing = ['left', 'right'].filter(k => !r.seen[k]).map(k => 'the ? cup on the ' + k).concat(['tip', 'swing', 'solved'].filter(k => !r.did[k]).map(k => 'the ' + k + ' step'));
  if (missing.length) fails.push('balance: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('balance: the ? cup on either side plays by tap to "mastered"; the scale stays still while he works, a wrong Check tips to the heavier side and says why, two wrong Checks show a way that balances; any blocks that balance are right; bad data refused for its reason');
  return { fails, oks };
};
