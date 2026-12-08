/* ONE BITE player tests (OneBite.html + OneBiteKit.html, HoS 2026-11-21). Runs on the kid page from tests/run.js with made-up boys only.
   1. Every hand-written bite in window.ONE_BITE: real skill, band, today line, why, a worked example (2+ steps), 2+ ways of learning,
      a Mistake Detective card, ready questions whose answer is among the choices, and a bridge that is a real skill.
      Round 2: every do/your activity is well-formed for the Activity Kit; 1-3 guided, 3-5 practice; 2+ different activity types;
      never the same activity twice in a row; Little Learners get 3 choices at most.
   2. Activity Kit at 390 px: fixture bites use all 10 activity types; each is played by TAP ONLY (taps, tap-tap, tap-dots for trace).
      Every kit screen has 6 dots, at most ONE footer button, big targets and no sideways scroll. "Your turn" stops after 3 right in a row,
      a miss resets the run, and the bite still plays to "mastered". Activity results are recorded as engine results (evidence rows).
   3. Every pilot bite, every bite with do/your and 6 auto-bites play as a TEST- boy through all six steps to "mastered": each screen before
      the questions has 6 dots, a read-aloud line and ONE forward button; no pop-up during the bite; a bite with do/your reaches Show me in
      8 activities or fewer; a bite without them plays at most 2 guided + 5 practice questions; the Bite Done screen shows.
   4. A boy who is not a TEST- boy does not get One Bite while the switch is 'test'. */

/* One tap toward solving the current Activity Kit screen. Runs in the page. It only clicks what a boy can tap
   (and, for trace, taps dots on the canvas). wrong=true makes one wrong tap on pick/sort/find/match screens. */
function obkStep(wrong) {
  const p = A.play, ob = p && p.ob, kit = ob && ob.kit; if (!kit) return 'nokit';
  const d = kit.acts[kit.i], s = kit.s, app = document.getElementById('app'), S = x => String(x);
  const q = sel => app.querySelector(sel), click = el => { if (!el || el.disabled) return false; if (el.click) el.click(); else el.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; };
  if (s.over) return click(q('.ob-foot [data-ob=knext]')) ? 'next' : 'no next button';
  if (s.phase === 'why') { const j = d.why.o.map(S).indexOf(S(d.why.a)); return click(q('[data-obk=why][data-k="' + j + '"]')) ? 'why' : 'no reason button'; }
  const check = () => click(q('.ob-foot [data-obk=check]')) ? 'check' : 'check button missing or off';
  const tap = (a, k) => click(q('[data-obk="' + a + '"]' + (k == null ? '' : '[data-k="' + k + '"]'))) ? a : 'no ' + a + ' to tap';
  const w = wrong && !s.misses;
  switch (d.type) {
    case 'tenframe': { const f = s.cells.filter(v => v === 1 || v === 2).length; if (f < d.n) { const g = s.cells.indexOf(3); return tap('cell', g >= 0 ? g : s.cells.indexOf(0)); } if (f > d.n) return tap('cell', s.cells.lastIndexOf(1)); return check(); }
    case 'hop': { const b = d.start + d.add; if (d.land) { if (s.pos !== b) return tap('land', w ? b + (d.unit || 1) * (d.add > 0 ? 1 : -1) : b); return check(); } if (s.pos < b) return tap('fwd'); if (s.pos > b) return tap('back'); return check(); }
    case 'count': { if (s.tap.length < d.n) { for (let i = 0; i < d.n; i++) if (s.tap.indexOf(i) < 0) return tap('obj', i); }
      const j = w ? s.o.findIndex((o, k) => o !== S(d.n) && !s.off[k]) : s.o.indexOf(S(d.n)); return tap('pick', j); }
    case 'balance': { const sum = a => a.reduce((t, x) => t + (x === '?' ? 0 : +x), 0), qL = d.left.indexOf('?') >= 0, need = sum(qL ? d.right : d.left) - sum(qL ? d.left : d.right), cup = s.cup.reduce((t, j) => t + d.pool[j], 0);
      if (w) { if (!s.cup.length) { const j = d.pool.findIndex(x => x !== need); if (j >= 0) return tap('blk', j); } else if (cup !== need) return check(); }   /* a wrong try: one block that does not balance, then Check */
      if (s.cup.length && cup === need) return check();
      let best = null; for (let m = 1; m < 1 << d.pool.length; m++) { let t = 0; const js = []; d.pool.forEach((x, i) => { if (m & 1 << i) { t += x; js.push(i); } }); if (t === need && (!best || js.length < best.length)) best = js; }
      if (!best) return 'balance: no way to balance'; const out = s.cup.find(j => best.indexOf(j) < 0); if (out != null) return tap('out', out);
      return tap('blk', best.find(j => s.cup.indexOf(j) < 0)); }
    case 'lines': { const P0 = OBK.types.lines.plan(d), cut = !w ? -1 : P0[0].k === 'in' ? 0 : P0.findIndex(o => o.k === 'sp'), P = P0.filter((o, j) => j !== cut), same = (a, b) => a.k === b.k && a.i === b.i;   /* a wrong try: no indent (or, with no indent, two words squeezed), then Check */
      let n = 0; while (n < s.ops.length && n < P.length && same(s.ops[n], P[n])) n++;
      if (n < s.ops.length) return tap('lun'); if (n === P.length) return check();
      return P[n].k === 'w' ? tap('lw', P[n].i) : tap({ in: 'lin', sp: 'lsp', nl: 'lnl' }[P[n].k]); }
    case 'blocks': { const T = Math.floor(d.n / 10), O = d.n % 10; if (s.t < T) return tap('ten'); if (s.t > T) return tap('rmt', 0); if (s.o < O) return tap('one'); if (s.o > O) return tap('rmo', 0); return check(); }
    case 'tiles': { for (let i = 0; i < d.w.length; i++) { const j = s.slots[i]; if (j >= 0 && s.pool[j] !== S(d.w[i])) return tap('slot', i);
        if (j < 0) { const k = s.pool.findIndex((t, kk) => t === S(d.w[i]) && !s.used[kk]); return tap('tile', k); } } return check(); }
    case 'findall': { const t = (Array.isArray(d.find) ? d.find : [d.find]).map(S); const i = d.grid.findIndex((x, k) => (w ? t.indexOf(S(x)) < 0 : t.indexOf(S(x)) >= 0 && !s.found[k])); return tap('cell', i); }
    case 'match': { const i = d.pairs.findIndex((x, k) => !s.done[k]); if (!s.sel) return tap('L', i); if (s.sel.side === 'L') return tap('R', w ? (s.sel.k + 1) % d.pairs.length : s.sel.k); return tap('L', s.sel.k); }
    case 'sort': { const cur = s.order.find(i => s.place[i] == null); const b = d.cards[cur][1]; return tap('bin', w ? (b + 1) % d.bins.length : b); }
    case 'trace': { const cv = q('canvas[data-obk-trace]'); if (!cv) return 'no trace canvas'; const tg = s.tgt || []; const left = tg.filter(i => !s.hit[i]);
      if (!s.strokes.length || left.length > tg.length * 0.1) { const r = cv.getBoundingClientRect(), n = 25;
        left.slice(0, 12).forEach(i => { const x = r.left + ((i % n) + 0.5) * 12 * r.width / 300, y = r.top + (Math.floor(i / n) + 0.5) * 12 * r.height / 300, o = { clientX: x, clientY: y, bubbles: true, pointerId: 7, isPrimary: true };
          cv.dispatchEvent(new PointerEvent('pointerdown', o)); cv.dispatchEvent(new PointerEvent('pointerup', o)); });
        if (!tg.length) { const r2 = cv.getBoundingClientRect(), o = { clientX: r2.left + 5, clientY: r2.top + 5, bubbles: true, pointerId: 7 }; cv.dispatchEvent(new PointerEvent('pointerdown', o)); cv.dispatchEvent(new PointerEvent('pointerup', o)); }
        return 'trace dots'; }
      return check(); }
    case 'listen': { const j = w ? s.o.findIndex((o, k) => o !== S(d.a) && !s.off[k]) : s.o.indexOf(S(d.a)); return tap('pick', j); }
    /* the new kinds (src/CoreKitActs.html), played by tap only, as in tests/lib/coreacts.js, so real lessons that use them play to "mastered" */
    case 'evidence': { const a = (Array.isArray(d.a) ? d.a : [d.a]).map(Number); if (w) return tap('sent', d.p.findIndex((x, k) => a.indexOf(k) < 0)); return tap('sent', a.find(k => !s.hit[k])); }
    case 'combine': { if (w) return tap('join', d.o.map(S).find(x => x !== S(d.j))); return tap('join', S(d.j)); }
    case 'cloze': { if (OBK.ready(d, s)) return check(); return tap('word', S(d.a)); }
    case 'storymap': { if (OBK.ready(d, s)) return check(); const i = s.at.indexOf(-1), want = S(d.cards[i]);
      if (s.sel < 0) return tap('card', s.pool.findIndex((x, jj) => x === want && !s.used[jj])); return tap('box', i); }
    case 'area': { const cells = []; if (Array.isArray(d.shape)) d.shape.forEach((r, y) => String(r).split('').forEach((ch, x) => { if (ch === 'x') cells.push(y * 100 + x); })); else for (let y = 0; y < d.h; y++) for (let x = 0; x < d.w; x++) cells.push(y * 100 + x);
      if (s.phase === 'tile') { const k = cells.find(c => !s.on[c]); return tap('sq', k); }
      const n = cells.length, W0 = Array.isArray(d.shape) ? String(d.shape[0]).length : d.w, H0 = Array.isArray(d.shape) ? d.shape.length : d.h;
      const ans = Array.isArray(d.o) ? String(d.a) : d.ask === 'multiply' ? H0 + ' × ' + W0 + ' = ' + n : String(n);
      const j = w ? s.order.findIndex((o, k) => o !== ans && !s.off[k]) : s.order.indexOf(ans); return tap('pick', j); }
    case 'graph': { const sc = d.kind === 'line' ? 1 : (d.scale || 1), dt = (d.kind === 'line' && d.raw && !d.data) ? d.cats.map(c => d.raw.filter(x => String(x) === String(c)).length) : d.data;
      const sh = {}; (d.show || []).forEach(k => { sh[k] = 1; }); const first = d.cats.findIndex((c, k) => !sh[k]);
      const want = d.cats.map((c, k) => w && k === first ? (dt[k] / sc ? dt[k] / sc - 1 : 1) : dt[k] / sc);   /* a wrong try: the first column one step off */
      const i = d.cats.findIndex((c, k) => !sh[k] && s.at[k] !== want[k]); if (i < 0) return check(); return tap('cell', i + '-' + (want[i] > 0 ? want[i] : 1)); }
    case 'organizer': { if (OBK.ready(d, s)) return check(); const sh = {}; (d.show || []).forEach(i => { sh[i] = 1; });
      const i = s.at.findIndex((j, k) => j < 0 && !sh[k]), F = OBK.types.organizer.fits;
      if (s.sel < 0 || !F(d, s, s.sel, i)) return tap('card', s.pool.findIndex((x, jj) => !s.used[jj] && F(d, s, jj, i))); return tap('slot', i); }
    case 'parts': case 'dictation': case 'order': { if (OBK.ready(d, s)) return check(); const list = d.parts || d.w || d.steps, i = s.slots.indexOf(-1), want = S(list[i]);
      return tap(d.type === 'parts' ? 'part' : d.type === 'order' ? 'strip' : 'tile', s.pool.findIndex((x, jj) => x === want && !s.used[jj])); }
    case 'timeline': { const j = d.events.findIndex((x, jj) => s.at[jj] == null); if (j < 0) return 'timeline has no event left'; if (s.sel !== j) return tap('ev', j);
      return tap('card', w ? (d.events[j][1] + 1) % Math.min(d.cards.length, d.open || d.cards.length) : d.events[j][1]); }
    case 'edit': { const tk = d.t.trim().split(/\s+/), core = x => x.replace(/^[^A-Za-z0-9\u0590-\u05FF']+|[^A-Za-z0-9\u0590-\u05FF']+$/g, ''), wi = x => tk.map((t, ii) => t === x.at || core(t) === x.at ? ii : -1).filter(ii => ii >= 0)[x.n || 0];
      const i = d.fix.findIndex((x, ii) => !s.done[ii]); if (i < 0) return 'edit has no mistake left';
      if (s.sel !== i) { if (w) { const o = tk.findIndex((t, ii) => !d.fix.some(x => wi(x) === ii)); if (o >= 0) return tap('w', o); } return tap('w', wi(d.fix[i])); }
      return tap('fx', w ? s.ch[i].findIndex((o, j) => o !== String(d.fix[i].to) && !(s.off[i] || {})[j]) : s.ch[i].indexOf(String(d.fix[i].to))); }
    case 'longdiv': { const FL = OBK.types.longdiv.fields(d); if (s.at >= FL.length) return check(); const fl = FL[s.at]; if (fl.k === 'b') return tap('down');
      const want = w && s.at === 0 ? String(+fl.want < 9 ? +fl.want + 1 : +fl.want - 1) : fl.want, ty = s.typing || '';   /* a wrong try: the first top digit one off, the rest right */
      if (ty !== want) { if (ty && want.indexOf(ty) !== 0) return tap('key', 'del'); return tap('key', want[ty.length]); } return tap('key', 'next'); }
    case 'protractor': { const want = w ? 180 - d.angle : d.angle;
      if (d.mode === 'draw') { if (s.ray !== want) return tap('turn', s.ray < want ? (want - s.ray >= 10 ? 10 : 5) : (s.ray - want >= 10 ? -10 : -5)); return check(); }
      const w2 = String(want); if (s.typed !== w2) { if (s.typed && w2.indexOf(s.typed) !== 0) return tap('key', 'del'); return tap('key', w2[s.typed.length]); } return check(); }
    case 'polygon': { if (s.closed) return check(); const x = OBK.init(d); OBK.types.polygon.solve(d, x); const path = w && x.v.length > 3 ? x.v.slice(0, -1) : x.v;   /* a wrong try: one corner short */
      if (s.v.length && (s.v.length > path.length || s.v.some((p, i) => !path[i] || p[0] !== path[i][0] || p[1] !== path[i][1]))) return tap('clear');
      const nx = s.v.length < path.length ? path[s.v.length] : path[0]; return tap('dot', nx.join(',')); }
    case 'ruler': { if (d.slide !== false && s.pos > 0 && !w) return tap('mv', -1); const want = w ? String(s.pos > 0 ? s.pos + d.len : d.len + 1) : String(d.len);
      if (s.typed !== want) { if (s.typed && want.indexOf(s.typed) !== 0) return tap('key', 'del'); return tap('key', want[s.typed.length]); } return check(); }
    case 'sequence': { const j = d.steps.findIndex((x, jj) => !s.at[jj]); if (j < 0) return 'sequence has no picture left'; if (s.sel !== j) return tap('pic', j);
      return tap('box', w ? d.steps.findIndex((x, ii) => ii !== j && !s.at[ii]) : j); }
    case 'partition': { if (s.phase === 'ask') { const A = (d.ask === 'multiply') ? d.rows + ' × ' + d.cols + ' = ' + d.rows * d.cols : String(d.rows * d.cols), want = d.a != null ? String(d.a) : A; return tap('pick', w && !s.off[s.order.findIndex(o => o !== want)] ? s.order.findIndex(o => o !== want) : s.order.indexOf(want)); }
      if (w && !Object.keys(s.c).length && !Object.keys(s.r).length && d.cols > 1) return tap('cut', 'c1');   /* one line in the wrong place first */
      for (const k of Object.keys(s.c)) if (+k % 2) return tap('cut', 'c' + k);
      for (const k of Object.keys(s.r)) if (+k % 2) return tap('cut', 'r' + k);
      for (let i = 1; i < d.cols; i++) if (!s.c[i * 2]) return tap('cut', 'c' + i * 2);
      for (let i = 1; i < d.rows; i++) if (!s.r[i * 2]) return tap('cut', 'r' + i * 2);
      return 'partition has nothing left to tap'; }
    case 'voice': {   /* read out loud: the bot cannot listen or read, so it marks the readers heard and moves the timer back past a quarter second a word */
      if (s.step === 0) { if (!s.heard) { s.heard = true; return tap('model'); } return tap('go'); }
      if (s.step === 1) { if (!(s.h[0] && s.h[1])) { s.h = { 0: 1, 1: 1 }; return tap('ab', 0); } return tap('pick', w && !s.off[1 - s.good] ? 1 - s.good : s.good); }
      if (s.step === 2 || s.step === 4) { if (!s.rec) return tap('go'); s.t0 = Date.now() - 20000; return tap('stop'); }
      if (s.step === 3) { if (!Object.keys(s.hard).length) return tap('word', 0); const k = Object.keys(s.hard).find(x => s.hard[x] && !s.prac[x]); return k != null ? tap('vsay', k) : tap('next'); }
      return 'voice is finished'; }
    /* scoop (src/CoreKitActs.html, KIT-WISHLIST line 36): each tap place to the model's mark (a "(/)" place left as he has it, never a long stop), then each
       strong word, then Check. A wrong try: one short pause that splits a scoop (or, with no such place, the first long stop left out), then Check */
    case 'scoop': { const M = OBK.types.scoop.model(d), G = M.g, comma = i => /[,;:]["'\u201D\u2019)]*$/.test(M.w[i]);
      if (w) { const sp = G.findIndex((m, i) => m === 0 && !comma(i)), at = sp >= 0 ? sp : G.indexOf(2);
        if (at >= 0) { if (s.g[at] === 1) return check(); if (!s.g.some(x => x > 0)) return tap('gap', at); } }
      for (let i = 0; i < G.length; i++) { const want = G[i] === 3 ? (s.g[i] === 1 ? 1 : 0) : G[i]; if (s.g[i] !== want && !(G[i] === 0 && s.g[i] === 1 && comma(i))) return tap('gap', i); }
      for (let i = 0; i < M.w.length; i++) if (!!s.st[i] !== !!M.st[i]) return tap('word', i);
      return check(); }
    case 'fbar': { const B = d.x ? [d.x, d.y] : d.eq ? [[d.eq[0] * d.d / d.eq[1], d.d]] : [[d.a, d.d || d.cut]], rel = () => { const v = d.x[0] * d.y[1] - d.y[0] * d.x[1]; return v > 0 ? 'gt' : v < 0 ? 'lt' : 'eq'; };
      if (d.cut && s.n[0] !== d.cut) return tap('cut', s.n[0] < d.cut ? 1 : -1);
      for (let b = 0; b < B.length; b++) { const c = Object.keys(s.sh[b]).length; if (B[b][0] && c < B[b][0]) return tap('part', d.shape === 'pie' ? c : b + ':' + c); }
      if (d.x) { const want = w ? (rel() === 'gt' ? 'lt' : 'gt') : rel(); if (s.rel !== want) return tap('rel', want); }
      return check(); }
    /* clock (src/CoreKitActs.html, KIT-WISHLIST line 10): the arrows move the long hand (by the step) and the short hand (by an hour); a wrong try is one step off */
    case 'clock': { const C = OBK.types.clock, st = C.step(d);
      if (d.add != null) { const want = d.add - (w ? st : 0); if (s.e !== want) return tap(s.e < want ? 'mf' : 'mb'); return check(); }
      const g = C.goal(d), want = w ? (g % 60 >= st ? g - st : g + st) : g, t = s.t;
      if (t !== want) { const dm = ((want % 60) - (t % 60) + 60) % 60; if (dm) return tap(dm <= 30 ? 'mf' : 'mb'); return tap(((want - t) + 720) % 720 <= 360 ? 'hf' : 'hb'); }
      return check(); }
    case 'label': { const i = d.spots.findIndex((x, ii) => s.at[ii] == null); if (i < 0) return 'label has no spot left'; const j = s.pool.findIndex((x, jj) => x.i === i && !s.used[jj]);
      if (s.sel !== j) return tap('lab', j); if (w) { const o = d.spots.findIndex((x, ii) => ii !== i && s.at[ii] == null); if (o >= 0) return tap('spot', o); } return tap('spot', i); }
    case 'map': { const st = d.steps[s.k]; if (!st) return 'map has no step left'; if (w) { const o = [...document.querySelectorAll('.cka-pin[data-obk=place]')].map(x => x.dataset.k).find(k => k !== st.tap); if (o) return tap('place', o); }
      return tap('place', st.tap); }
    /* scene3d (src/CoreKitActs.html, KIT-WISHLIST line 4): the 3D models, played by tap only (faces, rows, layers, place buttons, Check) */
    case 'scene3d': { const TW = { bottom: 'top', top: 'bottom', front: 'back', back: 'front', left: 'right', right: 'left' }, F = ['front', 'right', 'back', 'left', 'top', 'bottom'];
      if (d.model === 'box') {
        if (d.task === 'faces') { if (!s.sel) return tap('face', F.find(f => !s.lit[f]));
          return tap('face', w ? F.find(f => !s.lit[f] && f !== s.sel && f !== TW[s.sel]) : TW[s.sel]); }
        if (s.step !== 'twin') return tap('open');
        return tap('face', w ? F.find(f => f !== s.glow && f !== TW[s.glow]) : TW[s.glow]); }
      if (d.model === 'volume') { const per = d.l * d.w;
        if (s.layers === 0) return tap('row');
        if (w && s.layers * per !== d.v && !s.rows) return check();
        if (s.layers * per < d.v) return tap('layer'); if (s.layers * per > d.v) return tap('less'); return check(); }
      if (d.model === 'blocks') { const want = { h: Math.floor(d.n / 100), t: Math.floor(d.n / 10) % 10, o: d.n % 10 };
        if (w && OBK.ready(d, s) && (s.h * 100 + s.t * 10 + s.o !== d.n || s.o >= 10 || s.t >= 10)) return check();
        if (s.o >= 10 && s.t < 19) return tap('trade', 'o'); if (s.t >= 10 && s.h < 9) return tap('trade', 't');
        for (const k of ['h', 't', 'o']) { if (s[k] < want[k]) return tap('add', k); if (s[k] > want[k]) return tap('rm', k); }
        return check(); }
      if (OBK.types.scene3d.facts && OBK.types.scene3d.facts(d)) {   /* the solids (KIT-WISHLIST line 4b): open the net, count faces and corners, tap each part */
        if (d.task === 'unfold' && s.step === 'open') return tap('open');
        if (d.task === 'unfold' && d.model === 'cylinder') return tap('face', w ? 'top' : 'side');
        if (d.task === 'vertices') { if (w) return tap('face', d.model === 'cube' ? 'f' : 'base'); const vi = [...app.querySelectorAll('.s3-vx')].map(e => +e.dataset.k).find(i => !s.vl[i]); return tap('vert', vi); }
        if (d.task === 'explore') { const pt = Object.keys(d.parts).find(x => !s.seen[x]); return click(q('[data-part="' + pt + '"]')) ? 'part' : 'no part ' + pt; }
        if (w && q('.s3-sf[data-k=side]')) return tap('face', 'side');
        const fk = [...app.querySelectorAll('.s3-sf[data-part=face], .s3-sf[data-part=base]')].map(e => e.dataset.k).find(x => !s.lit[x]); return tap('face', fk); }
      if (d.model === 'globe') {   /* the globe (KIT-WISHLIST line 29): turn the globe to the next stop, tap its dot (a wrong try: the stop after it) */
        const R = d.route, at = s.at || 0, nx = R[at + 1] && R[at + 1][0], far = R[at + 2] && R[at + 2][0] !== R[0][0] ? R[at + 2][0] : '';
        if (!nx) return 'globe: no next stop';
        const k = w && far ? far : nx, sp = OBK.types.scene3d.spot(app, d, s, k);
        if (sp && !sp.front) { const f = OBK.types.scene3d.globe(d).face(k); s.rx = f.rx; s.ry = f.ry; if (s.inDraw) s.inDraw(); }   /* he turns the globe until the stop faces him */
        return tap('face', k); }
      if (OBK.types.scene3d.inside && OBK.types.scene3d.inside(d)) {   /* see inside (KIT-WISHLIST line 4b): the outside first, Cut it open, then the layers inward (a wrong try: one too deep) */
        const O = OBK.types.scene3d.inside(d).order, nx = d.task === 'explore' ? O.find(x => d.parts[x] && !s.seen[x]) : O[s.found.length];
        if (nx !== O[0] && !s.cut) return tap('open');
        if (w && d.task === 'layers' && O[s.found.length + 1]) { if (!s.cut) return tap('open'); return tap('face', O[s.found.length + 1]); }
        return tap('face', nx); }
      return 'unknown scene3d model ' + d.model; }
    /* write (src/CoreKitActs.html): he types into the box (an input event, as a keyboard sends); a wrong first try leaves a key idea out */
    case 'write': { const box = app.querySelector('.cka-wrin'); if (!box) return 'no writing box';
      const mine = d.start ? S(d.model).trim().slice(S(d.start).trim().length).trim() : S(d.model), want = w ? 'I think so.' : mine;
      if (s.compare && s.selfOk && box.value === mine) return tap('self', 1);
      if (box.value !== want) { box.value = want; box.dispatchEvent(new Event('input', { bubbles: true })); return 'type'; }
      return check(); }
    /* barmodel (src/CoreKitActs.html, KIT-WISHLIST line 6): pick the shape, place the numbers, pick the sign, type the answer, Check */
    case 'barmodel': { const T = OBK.types.barmodel, P = { join: ['part', 'part2', 'whole'], compare: ['big', 'small', 'diff'], times: ['small', 'times', 'big'] }[d.shape];
      if (s.step === 'shape') return tap('shape', w ? (d.choose || ['join', 'compare', 'times']).find(x => x !== d.shape) : d.shape);
      if (s.step === 'place') { const p = P.find(q => s.at[q] == null), want = q => q === d.ask ? '?' : String(d.vals[q]);
        const ok = (x, q) => d.shape === 'join' && (q === 'part' || q === 'part2') ? (x === want('part') || x === want('part2')) : x === want(q);
        if (s.sel < 0) { const j = s.pool.findIndex((x, jj) => !s.usedJ[jj] && (w ? !ok(x, p) : ok(x, p))); return tap('tile', j >= 0 ? j : s.pool.findIndex((x, jj) => !s.usedJ[jj] && ok(x, p))); }
        if (!ok(s.pool[s.sel], p)) return tap('tile', s.sel);   /* a wrong pick stays picked after a miss: let it go first */
        return tap('slot', p); }
      const op = { join: d.ask === 'whole' ? '+' : '−', compare: d.ask === 'big' ? '+' : '−', times: d.ask === 'big' ? '×' : '÷' }[d.shape];
      if (!s.op) return tap('op', w ? ['+', '−', '×', '÷'].find(o => o !== op) : op);
      const v = Object.assign({}, d.vals); { const a = d.ask; if (d.shape === 'join') v[a] = a === 'whole' ? v.part + v.part2 : v.whole - (a === 'part' ? v.part2 : v.part); else if (d.shape === 'compare') v[a] = a === 'big' ? v.small + v.diff : a === 'small' ? v.big - v.diff : v.big - v.small; else v[a] = a === 'big' ? v.small * v.times : a === 'small' ? v.big / v.times : v.big / v.small; }
      const ans = String(w ? v[d.ask] + 1 : v[d.ask]);
      if (s.typed !== ans) { if (s.typed && !ans.startsWith(s.typed)) return tap('key', 'del'); return tap('key', ans[s.typed.length]); }
      return check(); }
    /* coins (src/CoreKitActs.html, KIT-WISHLIST line 11): biggest coin that fits first, then Check; one wrong Check when asked */
    case 'coins': { const V = { p: 1, n: 5, d: 10, q: 25, D: 100 }, sum = s.bag.reduce((a, k) => a + V[k], 0), K = (d.coins || (d.total >= 100 ? ['D', 'q', 'd', 'n', 'p'] : ['q', 'd', 'n', 'p'])).slice().sort((a, b) => V[b] - V[a]);
      if (w && s.bag.length && sum !== d.total) return check();
      if (sum > d.total) return tap('rm', s.bag.length - 1); if (sum === d.total) return check(); const k = K.find(x => V[x] <= d.total - sum); if (!k) return 'no coin fits the amount left'; return tap('add', k); }
    /* share (src/CoreKitActs.html, KIT-WISHLIST line 25): One to each for a place that goes around, Trade one that cannot, Check; then type each share
       and what is left. The wrong try: one piece to the first box only, then Check (the shares are not equal); then Start over */
    case 'share': { const both = (d.ask || 'both') === 'both';
      if (s.phase === 'ask') { const q = String(Math.floor(d.n / d.groups)), r = String(d.n % d.groups), typeIn = (f, want) => { if (s.cur !== f) return tap('fld', f); const v = s.ty[f]; if (v && want.indexOf(v) !== 0) return tap('key', 'del'); return tap('key', want.charAt(v.length)); };
        if (s.ty.e !== q) return typeIn('e', q); if (both && s.ty.l !== r) return typeIn('l', r); return check(); }
      const given = s.g.some(x => x.h + x.t + x.o > 0), top = ['h', 't', 'o'].find(p => s.tb[p] > 0);
      if (w && top) { if (!given) { if (s.sel !== top) return tap('pile', top); return tap('grp', 0); } return check(); }
      const val = x => x.h * 100 + x.t * 10 + x.o; if (!s.g.every(x => val(x) === val(s.g[0]))) return tap('clear');
      s.dt = 0;   /* the kind takes a second tap on the same button within 300 ms as a double tap; a boy pauses between rounds, this bot does not */
      for (const p of ['h', 't', 'o']) { if (!s.tb[p]) continue; if (s.tb[p] >= d.groups) return tap('deal', p); if (p !== 'o') return tap('trade', p); }
      return check(); }
    /* numberline (src/CoreKitActs.html, KIT-WISHLIST line 21): cut with − and +, move each point with the arrows, Check; then the sign or the nearer end. A wrong try is one mark off */
    case 'numberline': { const N = OBK.types.numberline, g = N.goal(d), n = N.n(d);
      if (s.phase === 'cut') { const want = N.parts(d); if (s.parts !== want) return tap('cut', s.parts < want ? 1 : -1); return check(); }
      if (s.phase === 'place') { const want = g.map((x, ii) => w && ii === 0 ? (x + 1 < n ? x + 1 : x - 1) : x), i = s.at.findIndex((x, ii) => x !== want[ii]); if (i < 0) return check();
        if (s.sel !== i) return tap('pt', i); return tap('mv', s.at[i] == null || s.at[i] < want[i] ? 1 : -1); }
      if (s.phase === 'then') { if (d.then === 'compare') { const c = N.cmp(d); return tap('cmp', w ? (c === 'lt' ? 'gt' : 'lt') : c); } const r = N.rnd(d); return tap('rnd', w ? 1 - r : r); }
      return 'numberline: no step to take (phase ' + s.phase + ')'; }
    /* the two Reader kinds (src/CoreKitActs.html): the book opens over the lesson; read every page to the end, or tap the proof sentence */
    case 'read': case 'proof': { const R = window.TLCORE && TLCORE.reader, cr = document.getElementById('crd'), cq = sel => cr && cr.querySelector(sel);
      if (R && R.isOpen() && cr) { const st = R.state();
        if (d.type === 'proof' && st.ask && !st.ask.over) { const pf = st.ask.proof[0], all = [...cr.querySelectorAll('[data-crds]')].map(x => +x.getAttribute('data-crds'));
          const i = w && st.ask.tries === 0 ? all.find(k => st.ask.proof.indexOf(k) < 0) : pf; return click(cq('[data-crds="' + i + '"]')) ? 'proof' : 'no proof sentence on the page'; }
        return click(cq('[data-crd=start]') || cq('[data-crd=next]') || cq('[data-crd=finish]')) ? 'page' : 'no way forward in the book'; }
      if (s.busy) return 'book opening';
      if (s.msg && /did not open/.test(s.msg)) return 'no book: ' + s.msg;
      return tap('open'); }
  }
  return 'unknown type ' + d.type;
}

/* Runs in the page (step 1 below). On the main page: the well-formed checks and the Activity Kit fixtures; returns the list of bites
   to play. On every page: leaves the player (window.__obPlay) for step 2. worker = true: an extra page that only plays bites. */
async function oneBiteSetup(worker) {
    const sleep = ms => new Promise(res => setTimeout(res, ms)), o = { bad: [], played: 0, mastered: 0, steps: {}, notTest: null, bites: 0, kitBites: 0, kitTypes: {}, kitActs: 0 };
    if (!window.OB || !window.ONE_BITE) { o.bad.push('OneBite.html did not load (window.OB missing)'); return o; }
    if (!window.OBK) { o.bad.push('OneBiteKit.html did not load (window.OBK missing)'); return o; }
    const has = id => !!((typeof BANK_ALL !== 'undefined' && BANK_ALL[id]) || (typeof GEN !== 'undefined' && GEN[id]));
    const ids = Object.keys(ONE_BITE); o.bites = ids.length;
    if (!worker) ids.forEach(id => { const b = ONE_BITE[id], m = s => o.bad.push(id + ': ' + s);
      if (!has(id)) m('is not a real lesson id');
      (function walk(x, k) { if (!x || typeof x !== 'object') return; if (k === 'm' && x.type === 'organizer') { const e = window.TLCORE && TLCORE.orgErr ? TLCORE.orgErr(x) : 'the organizer picture kit did not load'; if (e) m('organizer picture: ' + e); return; }
        if (k === 'm' && x.type === 'numberline') { const e = window.TLCORE && TLCORE.nlErr ? TLCORE.nlErr(x) : 'the number line picture kit did not load'; if (e) m('number line picture: ' + e); return; }
        if (k === 'm' && x.type === 'area') { const e = window.TLCORE && TLCORE.areaErr ? TLCORE.areaErr(x) : 'the area picture kit did not load'; if (e) m('area picture: ' + e); return; }
        if (k === 'm' && x.type === 'graph') { const e = window.TLCORE && TLCORE.graphErr ? TLCORE.graphErr(x) : 'the graph picture kit did not load'; if (e) m('graph picture: ' + e); return; }
        if (k === 'm' && x.type === 'sequence') { const e = window.TLCORE && TLCORE.sequenceErr ? TLCORE.sequenceErr(x) : 'the sequence picture kit did not load'; if (e) m('sequence picture: ' + e); return; }
        Object.keys(x).forEach(kk => walk(x[kk], kk)); })(b, '');   /* a chart drawn as a picture (m:{type:'organizer'}) with bad data is refused and named, never shipped blank */
      if (!/^(K1|B23|E45|M68)$/.test(b.band || '')) m('band must be K1, B23, E45 or M68');
      if (b.hook || b.learn || b.play) { o.nfBites = (o.nfBites || 0) + 1;   /* NEW LESSONS (HoS 2026-11-27): hook + learn + play; the quality gate (obquality.js) checks the teaching rules */
        if (!OB.isNF(b)) { m('a new-shape lesson needs hook, learn (cards) and play (activities)'); return; }
        if (!b.today || String(b.today).split(/\s+/).length > 10) m('needs a short today line (10 words or fewer)');
        if (b.do || b.your) m('a new-shape lesson has play, not do/your');
        (b.hook.o || []).forEach((g, k) => { if (!String(g || '').trim()) m('hook guess ' + (k + 1) + ' is empty'); });
        b.learn.forEach((c, k) => { if (c && c.act) { const e = OBK.err(c.act, b.band); if (e) m('learn ' + (k + 1) + ': ' + e); } if (c && c.m && !OB.model(c.m)) m('learn ' + (k + 1) + ': the picture model does not draw'); });
        b.play.forEach((d, k) => { const e = OBK.err(d, b.band); if (e) m('play ' + (k + 1) + ': ' + e); });
        if (b.bridge && !has(b.bridge)) m('bridge ' + b.bridge + ' is not a real lesson');
        if (b.flow != null) { const e = OB.flowErr ? OB.flowErr(b) : 'the player does not know flow'; if (e) m(e); }   /* KIT-WISHLIST 31: lesson flows */
        o.kitBites++; return; }
      if (!b.today || String(b.today).split(/\s+/).length > 10) m('needs a short today line (10 words or fewer)');
      if (!b.why) m('needs a why line');
      if (!b.watch || !b.watch.steps || b.watch.steps.length < 2) m('needs a worked example with 2 or more steps');
      if (!b.ways || b.ways.length < 2) m('needs 2 or more ways of learning');
      if (!b.oops || !b.oops.wrong || !b.oops.right || !b.oops.why) m('needs a Mistake Detective card (oops: wrong, right, why)');
      (b.ready || []).forEach((q, k) => { if (!q.q || !q.o || q.o.indexOf(q.a) < 0) m('ready question ' + (k + 1) + ': the answer must be one of the choices'); });
      if (b.bridge && !has(b.bridge)) m('bridge ' + b.bridge + ' is not a real lesson');
      if (b.band === 'K1' && b.watch && b.watch.steps.some(s => String(typeof s === 'object' ? s.t : s).split(/\s+/).length > 14)) m('K1 watch steps must stay short (14 words or fewer)');
      if (b.do || b.your) { o.kitBites++;
        const D = b.do || [], Y = b.your || [];
        if (!Array.isArray(D) || D.length < 1 || D.length > 3) m('do: needs 1 to 3 guided activities (2 is best)');
        if (!Array.isArray(Y) || Y.length < 3 || Y.length > 5) m('your: needs 3 to 5 practice activities');
        D.concat(Y).forEach((d, k) => { const e = OBK.err(d, b.band); if (e) m((k < D.length ? 'do ' + (k + 1) : 'your ' + (k - D.length + 1)) + ': ' + e); });
        const types = {}; D.concat(Y).forEach(d => { if (d && d.type) types[d.type] = 1; }); if (Object.keys(types).length < 2) m('do + your must mix at least 2 different activity types');
        const ord = OB.kitOrder(id); for (let k = 1; k < ord.length; k++) if (ord[k].type === ord[k - 1].type) { m('the same activity (' + ord[k].type + ') comes twice in a row; mix the list'); break; } }
    });

    /* ---- the Activity Kit, all 10 types, tap only, at 390 px ---- */
    const kitScreen = (p, tag) => { const app = document.getElementById('app');
      if (document.querySelectorAll('#app .ob-dots li').length !== (p.ob.bite.nf ? 5 : 6)) return tag + ': no ' + (p.ob.bite.nf ? 5 : 6) + '-dot strip';
      const foot = app.querySelectorAll('.ob-foot .ob-go').length; if (foot > 1) return tag + ': ' + foot + ' footer buttons (want at most 1)';
      const say = app.querySelector('.ob-say'); if (!say || !say.dataset.text) return tag + ': no read-aloud text';
      if (document.documentElement.scrollWidth > window.innerWidth + 1) return tag + ': the page scrolls sideways at ' + window.innerWidth + ' px (' + document.documentElement.scrollWidth + ')';
      const small = [...app.querySelectorAll('.obk [data-obk]')].filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && Math.min(el.offsetWidth, el.offsetHeight) < 44 && !el.classList.contains('ob-link'); });   /* layout size, not the size mid-animation (issue #946: 43.99 px while a word snaps in) */
      if (small.length) return tag + ': a tap target is smaller than 44 px (' + small[0].className + ' ' + Math.round(small[0].getBoundingClientRect().width) + 'x' + Math.round(small[0].getBoundingClientRect().height) + ')';
      return ''; };
    const worldOf = id => { const pre = id.split('.')[0], map = /^(LK|HEB)$/.test(pre) ? 'LK' : /^(READ|WRIT|LANG)$/.test(pre) ? 'READ' : /^(SS|SOC|FACT)$/.test(pre) ? 'SS' : /^(COMP|VOC)$/.test(pre) ? 'COMP' : pre;
      return WORLD[pre] ? pre : WORLD[map] ? map : Object.keys(WORLD)[0]; };
    const fresh = () => { A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render(); };
    /* plays one bite to the end; wrongAt: index of the "your" activity that gets one wrong tap first */
    async function play(id, opt) { opt = opt || {}; const s = { id, screens: 0, err: '', kit: 0, your: 0, items: null, trail: [] };
      fresh(); await sleep(15); startMission(worldOf(id), id, 'skill'); await sleep(15);
      const p = A.play; if (!p || !p.ob) { s.err = 'did not open as a bite'; return s; }
      if (!p.ob.kitOn) { const t = p.items.filter(x => x.phase === 'teach').length, pr = p.items.filter(x => x.phase === 'practice').length; if (t > 2 || pr > 5) { s.err = 'no-kit bite plays ' + t + ' guided + ' + pr + ' practice (want at most 2 + 5)'; return s; } }
      const seen = {}; let lastKey = '';
      while (A.view === 'play' && A.play === p && s.screens < 260) { s.screens++;
        if (A.overlay) { s.err = 'a pop-up opened during the bite'; break; }
        const st = p.ob.stage;
        { const tk = st === 'learn' ? 'L' + p.ob.li : st === 'your' ? 'T' + (p.ob.kit ? p.ob.kit.i : '?') : st; if (s.trail[s.trail.length - 1] !== tk) s.trail.push(tk); }   /* the order he walks (lesson flows) */
        if (st === 'your' && p.ob.kit && p.ob.kit.help && p.ob.kit.help.length && !p.ob.kit.helped && !p.ob.kit.s.over) { p.ob.kit.helped = 1;   /* a flow's help card: open it once, then back to the work */
          const hb = document.querySelector('#app [data-ob=khelp]'); if (!hb) { s.err = 'Try it ' + (p.ob.kit.i + 1) + ' has help cards but no Help card button'; break; } hb.click(); await sleep(3);
          if (p.ob.stage !== 'learn') { s.err = 'the Help card button did not open the learn card'; break; } continue; }
        if (st === 'learn' && !p.ob.kit) { seen.learn = 1;
          if (document.querySelectorAll('#app .ob-dots li').length !== 5) { s.err = 'learn screen has no 5-dot strip'; break; }
          const w = p.ob.who, wp = document.querySelector('#app [data-ob=wpick]:not([disabled])');
          if (w && wp) { if (p.ob.wselTried) { s.err = 'Who\'s right? did not take the tap'; break; } p.ob.wselTried = 1; document.querySelector('#app [data-ob=wpick][data-k="' + (+w.a) + '"]').click(); await sleep(3); continue; }
          p.ob.wselTried = 0; const g = document.querySelectorAll('#app .ob-foot .ob-go'); if (g.length !== 1) { s.err = 'learn card ' + (p.ob.li + 1) + ' has ' + g.length + ' forward buttons (want exactly 1)'; break; }
          g[0].click(); await sleep(3); continue; }
        if (st === 'do' || st === 'your' || st === 'learn') { seen[st] = 1; const k = p.ob.kit, key = st + p.ob.li + ':' + k.i;
          if (key !== lastKey) { lastKey = key; const e = kitScreen(p, id + ' ' + st + ' ' + (k.i + 1) + ' (' + k.acts[k.i].type + ')'); if (e) { s.err = e; break; } o.kitTypes[k.acts[k.i].type] = 1; }
          const wrong = st === 'your' && opt.wrongAt === k.i; const a = window.__obkStep(wrong);
          if (/^no |missing|unknown|nokit/.test(a)) { s.err = st + ' ' + (k.i + 1) + ' (' + k.acts[k.i].type + '): ' + a; break; }
          if (/^(book opening|page|proof|open)$/.test(a)) { s.screens--; await sleep(40); continue; }   /* the book (a Reader kind) loads and turns its pages: these steps do not count as screens */
          await sleep(2); continue; }
        if (st !== 'q') { seen[st] = 1;
          const dots = document.querySelectorAll('#app .ob-dots li').length, go = document.querySelectorAll('#app .ob-foot .ob-go').length, say = document.querySelector('#app .ob-say');
          if (dots !== (p.ob.bite.nf ? 5 : 6)) { s.err = st + ' screen has ' + dots + ' dots (want ' + (p.ob.bite.nf ? 5 : 6) + ')'; break; }
          if (!say || !say.dataset.text) { s.err = st + ' screen has no read-aloud text'; break; }
          const hp = document.querySelector('#app [data-ob=hpick]:not([disabled])'); if (hp) { hp.click(); await sleep(3); continue; }
          const opt2 = document.querySelector('#app [data-ob=rpick]:not([disabled])');
          if (opt2) { const q = p.ob.bite.ready[p.ob.ri]; const k = q.o.indexOf(q.a); document.querySelector('#app [data-ob=rpick][data-k="' + k + '"]').click(); await sleep(3); continue; }
          if (go !== 1) { s.err = st + ' screen has ' + go + ' forward buttons (want exactly 1)'; break; }
          document.querySelector('#app .ob-foot .ob-go').click(); await sleep(3); continue; }
        if (!seen.q) { seen.q = 1; s.kit = p.ob.krec ? p.ob.krec.length : 0; s.first = p.results.slice(0, s.kit).filter(r => r && r.ok && r.first).length; s.your = p.ob.krec ? p.ob.krec.filter(x => x.phase === 'practice').length : 0; }
        const it = p.items[p.i]; const el = document.querySelector('.play.ob-play'); if (!el) { s.err = 'question ' + p.i + ' has no calm lesson frame'; break; }
        if (document.querySelectorAll('.play.ob-play .ob-dots li').length !== (p.ob.bite.nf ? 5 : 6)) { s.err = 'question ' + p.i + ' has no ' + (p.ob.bite.nf ? 5 : 6) + '-dot strip'; break; }
        p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
        answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); if (!(p.fb && p.fb.ok)) { s.err = 'right answer not accepted at question ' + p.i; break; }
        await sleep(2); next(); await sleep(2); }
      if (!s.err && p.ob.bite.nf) { if (!seen.hook || !seen.learn) s.err = 'skipped Think or Learn';
        else if (!seen.your) s.err = 'skipped Try it';
        else if (s.kit > 10) s.err = 'took ' + s.kit + ' activities to reach Show me (want 10 or fewer)';
        else if (!(A.st.skills[id] && A.st.skills[id].m)) s.err = 'not mastered after ' + s.screens + ' screens';
        else if (A.view !== 'result' || !document.querySelector('#app .ob-done')) s.err = 'no Done screen';
        else if (p.ob.bite.hook.pay && !document.querySelector('#app .ob-pay')) s.err = 'the Done screen does not pay off the hook';
        else s.ok = true; return s; }
      if (!s.err) { if (!seen.today || !seen.watch && p.ob.bite.watch) s.err = 'skipped Today or Watch Me';
        else if (p.ob.kitOn && !seen.your && p.ob.kitYour.length) s.err = 'skipped Your turn';
        else if (p.ob.kitOn && s.kit > 8) s.err = 'took ' + s.kit + ' activities to reach Show me (want 8 or fewer)';
        else if (p.ob.kitOn && p.results.slice(0, s.kit).some(r => !r || r.phase === 'check')) s.err = 'an activity was not recorded as a practice result';
        else if (!(A.st.skills[id] && A.st.skills[id].m)) s.err = 'not mastered after ' + s.screens + ' screens';
        else if (A.view !== 'result' || !document.querySelector('#app .ob-done')) s.err = 'no Bite Done screen';
        else if (p.ob.bite.band === 'K1' && !document.querySelector('#app .ob-party')) s.err = 'no Little Learners celebration on Bite Done';
        else s.ok = true; }
      return s; }
    window.__obO = o; window.__obPlay = id => play(id); window.__obWorldOf = worldOf;
    if (worker) return null;

    o.prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const FIX = ['MATH.OPS.L01.04', 'MATH.CNT.L01.01'].find(has) || Object.keys(BANK_ALL).find(x => /^MATH\..*\.L01\./.test(x)) || Object.keys(BANK_ALL)[0];
    const keep = ONE_BITE[FIX];
    const base = { band: 'K1', pic: '🔢', today: 'Kit test bite', why: 'Testing every activity.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const fixtures = [
      { name: 'stops after 3 right in a row', want: { kit: 5, your: 3 }, bite: { do: [{ type: 'tenframe', n: 4 }, { type: 'hop', start: 2, add: 3 }],
        your: [{ type: 'count', n: 5, pic: '🍎' }, { type: 'blocks', n: 13 }, { type: 'tiles', w: ['c', 'a', 't'], extra: ['b'], hear: 'cat' }, { type: 'findall', grid: ['b', 'd', 'b', 'p', 'q', 'b'], find: 'b' }, { type: 'match', pairs: [['🍎', 'a'], ['🐝', 'b'], ['🐱', 'c']] }] } },
      { name: 'a miss resets the run; the list ends; tap the reason', opt: { wrongAt: 0 }, want: { kit: 5, your: 3 }, bite: { do: [{ type: 'findall', grid: ['⚪', '🔺', '⚪', '🟦'], find: '⚪', findSay: 'circle' }, { type: 'match', pairs: [['1', '🍎'], ['2', '🍎🍎']] }],
        your: [{ type: 'sort', bins: ['Circle', 'Not a circle'], cards: [['⚪', 0], ['🔺', 1], ['🟠', 0], ['🟦', 1]] }, { type: 'trace', glyph: 'b' }, { type: 'listen', hear: 'ball', o: ['b', 'd', 'p'], a: 'b', why: { q: 'Why b?', o: ['Ball starts with b', 'It is round'], a: 'Ball starts with b' } }] } },
      { name: 'Explorers: real-world hop, blocks, tiles and count', want: { kit: 5, your: 3 }, bite: { band: 'E45', do: [{ type: 'hop', start: 20, add: 30, unit: 10, q: '20 + 30' }, { type: 'blocks', n: 47 }],
        your: [{ type: 'tiles', w: ['2', '4', '6', '8'] }, { type: 'count', n: 12, pic: 'art:apple', o: ['11', '12', '13', '14'] }, { type: 'tenframe', n: 13, start: 9 }] } },
      { name: 'ten-frame take-away (start > n, n = 0), \\n line breaks in cards, a thin Hebrew letter traced', want: { kit: 5, your: 3 }, bite: { do: [{ type: 'tenframe', n: 4, start: 9 }, { type: 'sort', bins: ['Ball on top', 'Box on top'], cards: [['⚽\n📦', 0], ['📦\n⚽', 1]] }],
        your: [{ type: 'tenframe', n: 0, start: 3 }, { type: 'match', pairs: [['one hundred thirteen', '113'], ['one hundred four', '104'], ['seventeen', '17']] }, { type: 'trace', glyph: 'ז', name: 'Zayin', he: true }] } } ];
    for (const f of fixtures) {
      ONE_BITE[FIX] = Object.assign({}, base, f.bite);
      try { const s = await play(FIX, f.opt); if (s.err) o.bad.push('Activity Kit (' + f.name + '): ' + s.err);
        else if (s.first !== s.kit - (f.opt && f.opt.wrongAt != null ? 1 : 0)) o.bad.push('Activity Kit (' + f.name + '): only ' + s.first + ' of ' + s.kit + ' activities were right on the first try by tap (an activity cannot be solved by tap)');
        else if (s.kit !== f.want.kit || s.your !== f.want.your) o.bad.push('Activity Kit (' + f.name + '): played ' + s.kit + ' activities (' + s.your + ' in Your turn), want ' + f.want.kit + ' (' + f.want.your + ')'); }
      catch (e) { o.bad.push('Activity Kit (' + f.name + '): ' + String(e && e.stack || e).slice(0, 200)); } }
    /* lesson flows (KIT-WISHLIST 31): a case lesson plays clue, learn card, clue, then the solve with two learn cards kept as help inside it;
       the help card opens on top of his work and Next brings him back to it as he left it; a help card he never opened plays after the Try it; Show me comes last */
    try { const fl = { band: 'B23', style: 'case', today: 'Flow test', hook: { kind: 'puzzle', t: 'A *puzzle*.', q: 'What is it?', pay: 'It was 13.' },
        learn: [{ t: '*Tens* first.', m: { type: 'blocks', tens: 1, ones: 3 } }, { t: '*Build* 13.', act: { type: 'blocks', n: 13, say: 'Build 13.', how: '1 ten, then 3 ones.' } }, { t: 'Count the *ones*.', m: { type: 'blocks', tens: 0, ones: 3 } }],
        play: [{ type: 'tenframe', n: 4, say: 'Make 4.', how: 'Tap 4 boxes.' }, { type: 'count', n: 5, pic: '🍎', say: 'Count the apples.', how: 'Tap each one.' }, { type: 'blocks', n: 21, say: 'Build 21.', how: '2 tens, then 1 one.' }],
        flow: ['hook', 'try:0', 'learn:0', 'try:1', 'help:1', 'help:2', 'try:2', 'check'] };
      const bad = [OB.flowErr(fl), OB.flowErr(Object.assign({}, fl, { flow: ['hook', 'try:0', 'learn:0', 'try:1', 'try:2', 'check'] })) ? '' : 'a flow that leaves out a learn card was not refused',
        OB.flowErr(Object.assign({}, fl, { flow: ['hook', 'learn:0', 'learn:1', 'learn:2', 'try:0', 'check', 'try:1', 'try:2'] })) ? '' : 'a flow where Show me is not last was not refused',
        OB.flowErr(Object.assign({}, fl, { flow: 'zigzag' })) ? '' : 'an unknown recipe was not refused',
        JSON.stringify(OB.flowSteps(Object.assign({}, fl, { flow: 'case' })).map(x => x.k + (x.i != null ? x.i : ''))) === JSON.stringify(['hook', 'try0', 'learn0', 'learn1', 'try1', 'learn2', 'try2', 'check']) ? '' : 'the case recipe does not give clue, learn, clue, learn, solve',
        OB.flowShape(Object.assign({}, fl, { flow: 'classic' })) === 'classic' ? '' : 'flow classic is not the old order'].filter(Boolean);
      bad.forEach(x => o.bad.push('Lesson flow: ' + x));
      ONE_BITE[FIX] = fl; const s = await play(FIX);
      if (s.err) o.bad.push('Lesson flow (case with help cards): ' + s.err);
      else if (s.trail.join(' ') !== 'hook T0 L0 T1 T2 L1 T2 L2 q') o.bad.push('Lesson flow (case with help cards): played ' + s.trail.join(' ') + ', want hook T0 L0 T1 T2 L1 T2 L2 q (the help card he did not open comes after the Try it)');
      ONE_BITE[FIX] = Object.assign({}, fl, { style: 'discover', flow: 'discover' }); const s2 = await play(FIX);
      if (s2.err) o.bad.push('Lesson flow (discover): ' + s2.err); else if (s2.trail.join(' ') !== 'hook T0 L0 L1 L2 T1 T2 q') o.bad.push('Lesson flow (discover): played ' + s2.trail.join(' ') + ', want hook T0 L0 L1 L2 T1 T2 q'); }
    catch (e) { o.bad.push('Lesson flow: ' + String(e && e.stack || e).slice(0, 200)); }
    /* fit-text and line breaks (Lane A2): long match words shrink to 2 lines and stay inside; a \n card stacks its rows */
    try { ONE_BITE[FIX] = Object.assign({}, base, fixtures[3].bite); fresh(); await sleep(10); startMission(worldOf(FIX), FIX, 'skill'); await sleep(10);
      const p = A.play, show = (list, i) => { p.ob.stage = list; const acts = list === 'do' ? p.ob.kitDo : p.ob.kitYour; p.ob.kit = { list, acts, i, streak: 0, n: 0, s: OBK.init(acts[i], {}) }; render(); };
      const lines = el => { const tops = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (!n.textContent.trim() || n.parentElement.closest('b')) continue; const r = document.createRange(); r.selectNodeContents(n); [...r.getClientRects()].forEach(q => { if (q.width > 1 && !tops.some(t => Math.abs(t - q.top) < 4)) tops.push(q.top); }); } return tops.length; };
      const mi = p.ob.kitYour.findIndex(d => d.type === 'match'); show('your', mi); await sleep(5);
      [...document.querySelectorAll('#app .obk-m')].forEach(el => { const r = el.getBoundingClientRect(), t = el.textContent.trim(); if (lines(el) > 2) o.bad.push('Activity Kit fit-text: match item "' + t + '" wraps to ' + lines(el) + ' lines at 390 px (want 2 at most)');
        const rg = document.createRange(); rg.selectNodeContents(el); const tr = rg.getBoundingClientRect(); if (tr.right > r.right + 1 || tr.left < r.left - 1) o.bad.push('Activity Kit fit-text: match item "' + t + '" sticks out of its box'); });
      const si = p.ob.kitDo.findIndex(d => d.type === 'sort'); show('do', si); await sleep(5);
      const card = document.querySelector('#app .obk-card'); if (!card || lines(card) !== 2) o.bad.push('Activity Kit: a sort card with "\\n" must show 2 stacked rows (got ' + (card ? lines(card) : 'no card') + ')');
      /* 3 bins with long names at K1 size stay on the screen */
      p.ob.kitDo[si] = { type: 'sort', bins: ['Beginning', 'Middle', 'End'], cards: [['First', 0], ['Next', 1], ['Last', 2]] }; show('do', si); await sleep(5);
      [...document.querySelectorAll('#app .obk-bin')].forEach(el => { const r = el.getBoundingClientRect(); if (r.right > innerWidth + 1 || r.left < -1) o.bad.push('Activity Kit: sort bin "' + el.textContent.trim() + '" is cut off at the edge at 390 px');
        const t = el.querySelector('.obk-bin-t'), rg = document.createRange(); rg.selectNodeContents(t); const tr = rg.getBoundingClientRect(); if (tr.right > r.right + 1 || tr.left < r.left - 1) o.bad.push('Activity Kit: sort bin name "' + t.textContent + '" sticks out of its box'); });
      /* issue #1015: a long problem in the reading panel keeps its reading size on a phone (fit-text shrank it to about 10 px) */
      p.ob.kitDo[si] = { type: 'sort', q: "Saba's water table was 11 m down. This dry summer it sank 3 m more. His well is 13 m deep. Sort each card.", bins: ['Wet', 'Dry'], cards: [['Rain', 0], ['Sun', 1]] }; show('do', si); await sleep(5);
      { const st = document.querySelector('#app .ob-read .ob-story'), fs = st && parseFloat(getComputedStyle(st).fontSize), hw = document.querySelector('#app .ob-read .obk-how li, #app .obk-how li'), hs = hw ? parseFloat(getComputedStyle(hw).fontSize) : 0;
        if (!st) o.bad.push('Activity Kit: a long problem (4+ words) must show in the reading panel'); else if (fs < 16 || fs < hs) o.bad.push('Activity Kit: the problem in the reading panel prints at ' + fs + ' px on a 390 px phone (want 16 px or more, never smaller than the How to do it text ' + hs + ' px; issue #1015)'); }
      const ti = p.ob.kitDo.findIndex(d => d.type === 'tenframe'); show('do', ti); await sleep(5);
      if (document.querySelectorAll('#app .obk-cell.on').length !== 9 || document.querySelector('#app .obk-tray')) o.bad.push('Activity Kit: take-away ten-frame must start with 9 dots he can tap off (and no dot tray)');
      const s = p.ob.kit.s, d = p.ob.kit.acts[ti]; document.querySelector('#app .obk-cell.on').click(); await sleep(2); if (!document.querySelector('#app .obk-cell.gone')) o.bad.push('Activity Kit: tapping a dot in a take-away ten-frame must take it away');
      const r1 = OBK.judge(d, p.ob.kit.s); if (r1.ok) o.bad.push('Activity Kit: take-away ten-frame accepted 8 dots for 9 take away 5'); }
    catch (e) { o.bad.push('Activity Kit (fit-text / take-away draw): ' + String(e && e.stack || e).slice(0, 200)); }
    if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX];
    OBK.list.forEach(t => { if (!o.kitTypes[t]) o.bad.push('Activity Kit: the ' + t + ' activity was never shown and played by tap'); });

    /* ---- every real bite (and 6 auto-bites) to mastered: played in step 2 (module.exports) ---- */
    o.list = ids.concat(Object.keys(BANK_ALL).filter((x, i) => i % 230 === 7).slice(0, 6));
    return o;
}

/* pg: the kid page. more: extra kid pages opened the same way (tests/run.js), used only to play the real bites side by side so the
   kit finishes in time; every bite is still played, start to finish, with the same checks, on exactly one page.
   part (tests/run.js PART): this run plays only the bites part.mine picks; the other parts' runs play the rest. */
module.exports = async function oneBiteTests(pg, more, part) {
  const out = { fails: [], oks: [], counts: {} }, pages = [pg].concat(more || []);
  const size = pg.viewportSize();
  /* step 1, on every page: the player helpers (the main page also runs the well-formed checks and the Activity Kit fixtures) */
  const setup = async (page, worker) => { await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(src => { window.__obkStep = (0, eval)('(' + src + ')'); }, obkStep.toString());
    return page.evaluate(oneBiteSetup, worker); };
  const [r] = await Promise.all(pages.map((page, k) => setup(page, k > 0)));
  /* step 2: every real bite (and 6 auto-bites) to mastered, the list shared out over the pages */
  const list = (r.list || []).filter(part ? part.mine : () => true), parts = pages.length;
  const got = await Promise.all(pages.map((page, k) => page.evaluate(async ({ list, part, parts }) => {
    const res = []; window.OB_LIVE = 'test';
    for (let i = part; i < list.length; i += parts) { const id = list[i]; let s;
      /* the boy's page signs out after 5 minutes with no tap (SignOutBar.html IDLE); scripted clicks are not taps, and with 260+ bites
         this loop runs longer than that, so the test boy was signed out mid-run (A.st null). Count each lesson as a tap. */
      try { document.dispatchEvent(new Event('pointerdown')); } catch (e) {}
      try { s = await window.__obPlay(id); } catch (e) { s = { err: String(e && e.stack || e).slice(0, 200) }; }
      res.push({ i, id, err: s.err, kit: s.kit, screens: s.screens }); }
    return { res, kitTypes: window.__obO.kitTypes }; }, { list, part: k, parts })));
  got.map(g => g.res).flat().sort((a, b) => a.i - b.i).forEach(s => { if (s.err) r.bad.push(s.id + ': ' + s.err); else { r.played++; r.mastered++; r.kitActs += s.kit || 0; } r.steps[s.id] = s.screens; });
  got.forEach(g => Object.assign(r.kitTypes, g.kitTypes));
  /* step 3, on the main page: a boy who is not a TEST- boy does not get One Bite; put the page back */
  if (r.list) r.notTest = await pg.evaluate(() => { let notTest; const o = window.__obO, ids = Object.keys(ONE_BITE);
    try { A.overlay = null; A.play = null; A.res = null; A.st = loadStudent({ id: 'BOY-77', name: 'Made-up Boy B' }); A.view = 'hub'; render(); const id = ids[0] || Object.keys(BANK_ALL)[0];
      startMission(window.__obWorldOf(id), id, 'skill'); notTest = !!(A.play && A.play.ob); } catch (e) { notTest = 'crash ' + e; }
    window.OB_LIVE = o.prev; A.play = null; A.res = null; A.overlay = null; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
    return notTest; });
  if (size) await pg.setViewportSize(size);
  r.bad.forEach(b => out.fails.push('One Bite: ' + b));
  if (r.notTest !== false) out.fails.push('One Bite: a boy who is not a TEST- boy must not get One Bite while OB_LIVE is "test" (got ' + r.notTest + ')');
  out.counts = { oneBiteHandWritten: r.bites, oneBiteWithActivities: r.kitBites, oneBitePlayed: r.played, oneBiteMastered: r.mastered };
  if (!out.fails.length) out.oks.push('One Bite: ' + r.bites + ' hand-written bites well-formed (' + r.kitBites + ' with activities); Activity Kit: all ' + Object.keys(r.kitTypes).length + ' activity types played by tap at 390 px, 3-in-a-row stop works; ' + r.mastered + ' of ' + (r.played) + ' bites' + ((part && part.tag) || '') + ' played through all 6 steps to Bite Done (one button, 6 dots, read-aloud, no pop-ups); real boys untouched while in test');
  return out;
};
module.exports.obkStep = obkStep;
