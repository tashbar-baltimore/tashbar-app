/* scoop (src/CoreKitActs.html, KIT-WISHLIST line 36, kit-1, 2026-12-01): he marks how a passage is read (short pauses, long stops, the strong
   word) and hears it read HIS way, inside the REAL One Bite player, by tap only, as a TEST- boy. Bad data is refused for its reason; every Check
   rule names its problem in kid words (a pause that splits a scoop, a long stop missing at a period or put in the middle of a sentence, a model
   pause left out, the strong word); a pause after a comma and at a "(/)" place is fair; "Hear the reader" waits for a miss; two misses show the
   reader's marks; "Hear it my way" reads his scoops in his order, with his pauses. In the player: with stress and without, a period, a question
   mark and an exclamation mark, every lesson plays to "mastered"; the miss reason is inside the screen; every control is a real button of
   44 px or more; nothing scrolls sideways and nothing sits under the Check bar. Run at 360, 390 px and 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {}, wide: innerWidth > 600 }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    const said = []; if (window.speechSynthesis && !window.__scSpeak) { window.__scSpeak = speechSynthesis.speak; speechSynthesis.speak = u => { said.push(u && u.text); try { if (u && u.onend) u.onend(); } catch (e) {} }; }
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    if (!OBK.types.scoop) { out.bad.push('scoop did not join the Activity Kit'); return out; }
    const T = OBK.types.scoop, LS = String.fromCharCode(47, 47), D = (text, o) => Object.assign({ type: 'scoop', text: text.split('LONG').join(LS) }, o || {});
    /* bad data, each refused for its own reason */
    [[{ type: 'scoop' }, /text must be/], [D('/ Avi ran home.'), /never first/], [D('Avi ran home. /'), /never last/], [D('Avi / / ran home.'), /two marks in a row/],
     [D('Avi/ran home fast.'), /unknown mark/], [D('Avi | ran / home.'), /unknown mark/], [D('Avi ran home'), /end with \. ! or \?/], [D('Avi ran. Moshe / sat.'), /must follow "ran\."/],
     [D('Avi ran LONG home fast.'), /goes only after \. ! or \?/], [D('Avi ran home fast.'), /at least one/], [D('Go / now.'), /3 to 40 words/],
     [D(new Array(42).join('word ') + '/ end.'), /3 to 40 words/], [D('one two three four five six seven eight nine, and / ten.'), /8 words or fewer/],
     [D('The *old* *key* / was here.'), /one \*strong\* word in a scoop/], [D('In 1609 / he looked up.'), /numbers as words/], [D('Avi took a bite / of the apple.'), /bite/],
     [D('Avi said שלום / to Moshe.'), /Hebrew/], [D('Avi saw the **old / key.'), /one star on each side/], [D('Avi ran — / home fast.'), /plain English/]]
      .forEach(([d, re]) => { const e = OBK.err(d, 'E45'); if (!re.test(e)) out.bad.push('bad data not refused for its reason (want ' + re + '): ' + (e || 'accepted') + ' ' + JSON.stringify(d.text)); });
    const J = D('Night after night, the little lights (/) changed places. LONG He realized / they were *moons*, circling around Jupiter!', { q: 'Mark how to read it. Build up, pause, then the big news.' });
    const N = D('Avi set the table / and Moshe poured the juice. LONG Then they waited / for Abba / to come home.', { q: 'Mark the scoops so it sounds like talking, not a list.' });
    const Q = D('Where is the old key? LONG Dovid looked / under the mat (/) and behind the *door*!', { q: 'Mark how Dovid reads it: a question, then the search.' });
    [J, N, Q].forEach(d => { const e = OBK.err(d, 'E45'); if (e) out.bad.push('good data was refused: ' + e + ' ' + JSON.stringify(d.text)); });
    /* the Check rules, one by one (words of J: 0 Night 1 after 2 night, 3 the 4 little 5 lights 6 changed 7 places. 8 He 9 realized 10 they 11 were 12 moons, 13 circling 14 around 15 Jupiter!) */
    { const d = J, s = OBK.init(d), M = T.model(d), j = () => OBK.judge(d, s) || {};
      if (M.w.length !== 16 || M.g.join('') !== '000003020100000' || M.st.indexOf(true) !== 12) out.bad.push('the model must read 16 words, a (/) after lights, a long stop after places., a pause after realized, moons strong (got ' + M.g.join('') + ')');
      if (OBK.ready(d, s)) out.bad.push('Check must stay off until he marks something');
      if (/data-obk="model"/.test(T.view(d, s, {}))) out.bad.push('"Hear the reader" must wait for his first miss (it would give the marks away)');
      if (/cksc-g g[12]/.test(T.view(d, s, {}))) out.bad.push('no mark may show before he marks it');
      OBK.tap(d, s, 'gap', '2'); if (s.g[2] !== 1) out.bad.push('a tap on a place must put a short pause there'); OBK.tap(d, s, 'gap', '2'); if (s.g[2] !== 2) out.bad.push('a second tap must make it a long stop'); OBK.tap(d, s, 'gap', '2'); if (s.g[2] !== 0) out.bad.push('a third tap must take the mark off');
      OBK.tap(d, s, 'gap', '2'); if (!OBK.ready(d, s)) out.bad.push('Check must turn on once he marks a place');
      let r = j(); if (r.ok || !/A period ends the sentence after "places"\. Put a long stop/.test(r.msg)) out.bad.push('a pause after a comma is fair, and a missing long stop must be named first (got "' + r.msg + '")');
      OBK.tap(d, s, 'gap', '7'); r = j(); if (!/Make that pause a long stop/.test(r.msg)) out.bad.push('a short pause at a period must say to make it a long stop (got "' + r.msg + '")');
      OBK.tap(d, s, 'gap', '7'); r = j(); if (!/"He realized they were moons" is two scoops/.test(r.msg) || /realized \/|after realized/.test(r.msg)) out.bad.push('a model pause left out must name the two scoops without the answer (got "' + r.msg + '")');
      if (!s.bad || s.bad.words[0] !== 8 || s.bad.words[1] !== 12 || !/cksc-w bad[^>]*data-k="8"/.test(T.view(d, s, {}))) out.bad.push('after a miss the words of the problem must be outlined');
      OBK.tap(d, s, 'gap', '0'); if (s.bad) out.bad.push('a new tap must clear the red outline');
      r = j(); if (!/Your pause splits "Night after night"\. Keep it together\./.test(r.msg)) out.bad.push('a pause inside a scoop must say it splits the scoop (got "' + r.msg + '")');
      OBK.tap(d, s, 'gap', '0'); OBK.tap(d, s, 'gap', '0'); OBK.tap(d, s, 'gap', '9'); OBK.tap(d, s, 'gap', '9'); r = j(); if (!/"realized" does not end a sentence/.test(r.msg)) out.bad.push('a long stop in the middle of a sentence must be named (got "' + r.msg + '")');
      OBK.tap(d, s, 'gap', '9'); OBK.tap(d, s, 'gap', '9'); OBK.tap(d, s, 'gap', '5'); r = j(); if (!/Which word in "they were moons, circling around Jupiter" matters most/.test(r.msg)) out.bad.push('a (/) place must take a pause, and the strong word must be asked for (got "' + r.msg + '")');
      if (!/data-obk="model"/.test(T.view(d, s, {}))) out.bad.push('after a miss "Hear the reader" must open (the nudge)');
      OBK.tap(d, s, 'word', '12'); OBK.tap(d, s, 'word', '15'); OBK.tap(d, s, 'gap', '12'); r = j(); if (!r.ok) out.bad.push('a pause after a comma, a (/) taken, and one more strong word in another scoop must be right (got "' + r.msg + '")');
      OBK.tap(d, s, 'word', '13'); r = j(); if (!/has 2 strong words\. Keep just one/.test(r.msg)) out.bad.push('two strong words in one scoop must be named (got "' + r.msg + '")');
      OBK.tap(d, s, 'word', '13'); OBK.tap(d, s, 'word', '3'); r = j(); if (!/Too many strong words/.test(r.msg)) out.bad.push('more than one extra strong word must be named (got "' + r.msg + '")');
      const stage = document.createElement('div'); stage.className = 'cksc'; stage.hidden = true; document.body.appendChild(stage);   /* the scoop screen is "on" while the reader reads (it stops when the screen is gone) */
      said.length = 0; OBK.tap(d, s, 'word', '3'); OBK.tap(d, s, 'mine'); await sleep(4000);
      if (said.join(' | ') !== 'Night after night, | the little lights | changed places. | He realized | they were moons, | circling around Jupiter!') out.bad.push('"Hear it my way" must read his scoops, in order, pausing at his marks (got "' + said.join(' | ') + '")');
      said.length = 0; OBK.tap(d, s, 'model'); await sleep(3000); if (said.join(' | ') !== 'Night after night, the little lights changed places. | He realized | they were moons, circling around Jupiter!') out.bad.push('"Hear the reader" must read the model\'s scoops (got "' + said.join(' | ') + '")');
      said.length = 0; OBK.tap(d, s, 'mine'); stage.remove(); await sleep(1500); if (said.length > 1) out.bad.push('when the scoop screen is gone, the reader must stop (read ' + said.length + ' scoops)');
      const s2 = OBK.init(d); T.solve(d, s2); if (!OBK.judge(d, s2).ok || s2.g[5] !== 0 || s2.g[7] !== 2 || s2.g[9] !== 1 || !s2.st[12]) out.bad.push('the shown marks (after two misses) must be the model\'s and be right');
      const s3 = OBK.init(d), v = T.view(d, s3, { hint: true }); if (!/cksc-g g0 obk-pulse" data-obk="gap" data-k="7"/.test(v)) out.bad.push('on a learn card the next place to mark must glow (the long stop after places.)');
      if (/\bbites?\b/i.test(T.how(d) + T.say(d))) out.bad.push('the How or spoken line has the word bite');
      T.how(d).split(/(?<=[.!?])\s+/).forEach(x => { if (x.trim().split(/\s+/).length > 10) out.bad.push('the How line has a sentence over 10 words: ' + x); }); }
    { const d = N, s = OBK.init(d); if (/data-obk="word"/.test(T.view(d, s, {}))) out.bad.push('with no strong word in the model, the words must not be tappable');
      OBK.tap(d, s, 'gap', '3'); OBK.tap(d, s, 'gap', '8'); OBK.tap(d, s, 'gap', '8'); OBK.tap(d, s, 'gap', '11'); OBK.tap(d, s, 'gap', '13'); if (!OBK.judge(d, s).ok) out.bad.push('the right marks with no strong word must be right'); }
    { const d = Q, s = OBK.init(d); OBK.tap(d, s, 'gap', '4'); const r = OBK.judge(d, s); if (!/A question mark ends the sentence after "key"/.test(r.msg)) out.bad.push('a question mark must be named as a question mark (got "' + r.msg + '")'); }
    { const d = D('Dovid found the old key / under the mat.'), s = OBK.init(d); OBK.tap(d, s, 'gap', '3'); const r = OBK.judge(d, s); if (!/Your pause splits "Dovid found the old key"/.test(r.msg)) out.bad.push('"the old / key" must be named as a split scoop (got "' + r.msg + '")'); }
    /* in the real player, at this screen size */
    const hiddenUnder = (els) => { const phone = innerWidth < 600; if (phone) scrollTo(0, document.documentElement.scrollHeight);
      const ft = (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
      const bad = els.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && b.bottom > ft + 1; }); if (phone) scrollTo(0, 0); return bad; };
    const app = document.getElementById('app'), FIX = 'MATH.OPS.L02.09', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'E45', pic: '📖', today: 'Kit test lesson', why: 'Testing scoop.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'A long stop goes at the ___.', o: ['period', 'comma'], a: 'period' }, order = { type: 'order', steps: ['Mark the pauses.', 'Hear it your way.', 'Read it out loud.'] };
    const G = [J, N, Q];
    for (let i = 0; i < G.length; i++) {
      ONE_BITE[FIX] = Object.assign({}, base, { do: [Object.assign({}, G[i]), Object.assign({}, cloze)], your: [Object.assign({}, G[(i + 1) % G.length]), Object.assign({}, order), Object.assign({}, cloze)] });
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open'); break; }
      let n = 0, err = '', lastSig = '';
      while (A.view === 'play' && A.play === p && n++ < 600) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your') { const k = p.ob.kit, d = k.acts[k.i], s0 = k.s;
          if (d.type === 'scoop') { const sig = st + k.i + ':' + JSON.stringify(s0.g) + JSON.stringify(s0.st) + s0.misses + s0.over;
            if (sig !== lastSig) { lastSig = sig; await sleep(20); out.seen[d.text === J.text ? 'stress' : d.text === N.text ? 'plain' : 'question'] = 1;
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = 'scrolls sideways at ' + innerWidth + ' px'; break; }
              const ctl = [...app.querySelectorAll('.obk [data-obk]')].filter(el => el.getBoundingClientRect().width > 0);
              const notBtn = ctl.filter(el => el.tagName !== 'BUTTON' || el.tabIndex < 0); if (notBtn.length) { err = 'a control is not a real button he can reach with the keyboard: ' + notBtn[0].outerHTML.slice(0, 70); break; }
              const small = ctl.filter(el => { const b = el.getBoundingClientRect(); return Math.min(b.width, b.height) < 44; });
              if (small.length) { const b = small[0].getBoundingClientRect(); err = 'a control is smaller than 44 px (' + Math.round(b.width) + 'x' + Math.round(b.height) + ': ' + small[0].outerHTML.slice(0, 70) + ')'; break; }
              const under = hiddenUnder(ctl.concat([...app.querySelectorAll('.cksc-text, .cksc-why:not(.dup)')])); if (under.length) { err = 'something is under the Check bar at ' + innerWidth + ' px even after scrolling (' + st + (s0.misses ? ', after a miss' : '') + ': ' + under[0].outerHTML.slice(0, 70) + ')'; break; }
              const gaps = app.querySelectorAll('.cksc-g'); if (gaps.length !== T.model(d).g.length) { err = 'there must be a tap place between every two words (got ' + gaps.length + ')'; break; }
              if (st === 'do' && s0.misses === 1 && !s0.over && !out.did['miss' + i]) { await sleep(250);   /* after the kind brings it into view */
                const ft = (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
                const seen = [...app.querySelectorAll('.ob-now, .obk-msg, .cksc-why')].filter(e => /splits|ends the sentence/.test(e.textContent || '') && e.getBoundingClientRect().height > 0).some(e => { const b = e.getBoundingClientRect(); return b.top >= 0 && b.bottom <= ft + 1; });
                if (!seen) { err = 'the miss reason is not inside the screen at ' + innerWidth + ' px (it must be where he is looking)'; break; }
                if (!app.querySelector('.cksc .bad')) { err = 'after a miss the problem place is not outlined'; break; }
                if (!app.querySelector('.cksc [data-obk=model]')) { err = 'after a miss "Hear the reader" did not open'; break; }
                out.did['miss' + i] = 1; out.did.miss = 1; }
              if (st === 'your' && i === 0 && !s0.misses && !s0.over && !out.did.twice) {   /* two misses on one screen: the player shows the reader's marks */
                const T0 = app.querySelector('.cksc-g[data-k="0"]'); T0.click(); await sleep(10);
                for (let m = 0; m < 2; m++) { const cb = app.querySelector('.ob-foot [data-obk=check]:not([disabled])'); if (!cb) { err = 'no Check after a mark'; break; } cb.click(); await sleep(60); }
                const s1 = A.play.ob.kit.s; if (!s1.over || !s1.solved || !OBK.judge(d, s1).ok) { err = 'two misses did not show the reader\'s marks'; break; }
                if (!/reader's marks/.test((app.querySelector('.cksc-note') || {}).textContent || '')) { err = 'the shown marks do not say they are the reader\'s'; break; }
                const hm = app.querySelector('.cksc [data-obk=mine]'); said.length = 0; hm.click(); await sleep(3500); if (!said.length) { err = '"Hear it my way" did nothing on the finished screen'; break; }
                out.did.twice = 1; lastSig = ''; continue; }
              if (s0.over && s0.ok) out.did.right = 1; }
            const a = step(st === 'do'); if (/^no |unknown|scoop:/.test(a || '')) { err = st + ' ' + (k.i + 1) + ': ' + a; break; }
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
  await pg.evaluate(() => { if (window.__scSpeak && window.speechSynthesis) { speechSynthesis.speak = window.__scSpeak; delete window.__scSpeak; } }).catch(() => {});
  r.bad.forEach(b => fails.push('scoop: ' + b));
  const missing = ['stress', 'plain', 'question'].filter(k => !r.seen[k]).concat(['miss', 'twice', 'right'].filter(k => !r.did[k]).map(k => 'the ' + k + ' step'));
  if (missing.length) fails.push('scoop: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('scoop: he marks short pauses, long stops and the strong word (with stress and without; a period, a question mark, an exclamation mark) and plays to "mastered" by tap; a split scoop, a missing or misplaced long stop, a missing pause and the strong word are named in kid words; a comma pause and a (/) are fair; the reader opens after a miss; two misses show the reader\'s marks; "Hear it my way" reads his scoops; bad data refused for its reason; 44 px buttons, no sideways scroll, nothing under the Check bar');
  return { fails, oks };
};
