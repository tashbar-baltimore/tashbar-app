/* v2/app/grammar/gr-unit.js: the Grammar lesson maker (Core Program, Lane B). One grammar skill = one data file (g2-1.js ...).
   Skill order: her grammar books (docs/v2-all/khaver-core/sources/grammar-order.md), our own sentences (her rule: never the books' sentences).
   Method (SYSTEM.md section 2, "code and rules"): say the rule, show it on a real sentence part by part, practice with feedback, build sentences by hand.
   Same screens in every lesson (docs/LESSON-STAGE.md order): hook, hookb, two warm-ups (the lesson before), 3 "watch me" screens (the sentence's parts light up),
   4 together screens (one "Who's right?"), practice ladder (3 levels of 4, a miss gives a fresh item), the big moment (fix a boy's note step by step),
   What went wrong?, mixed review (earlier lessons), the check (6, pass at 5, a second set on a fail), done (the sentences he fixed).
   Data helpers (use them in the lesson file): GR.tap(text, find[], say, why)  tap words inside a sentence (mark 'fix' strikes them, set when the ask says wrong or mistake; pass { mark: 'find' } or { mark: 'fix' } to choose) (find needs 2+ words, each once in the text);
   GR.build(sentence, say, why, extra[])  build it from word tiles; GR.spell(word, say, sentence with ___, why)  hear it and spell it (letter tiles); GR.find(say, cards[], find[], why)  tap every card that fits (2+); GR.sort(say, bins[], [[card, bin]...], why); GR.pick(say, show, opts[], right, why);
   GR.who(say, show, [name, says], [name, says], right, why). Every item may carry hint, pay, short. */
(function () {
  var CAST = { Shmuli: '/pics/core-f-cast-shmuli.webp', Eli: '/pics/core-f-cast-eli.webp', Dovid: '/pics/core-f-cast-dovid.webp', Avi: '/pics/core-f-cast-avi.webp',
    Chaim: '/pics/core-f-cast-chaim.webp', Naftali: '/pics/core-f-cast-naftali.webp',
    /* Levels 4-5 (seat 3L3): the Glen Avenue Crew, the Grades 4-5 cast (art/CATALOG.md core-c45-cast-*) */
    Avrumi: '/pics/core-c45-cast-avrumi.webp', 'Tzvi Hirsch': '/pics/core-c45-cast-tzvi.webp', Yehuda: '/pics/core-c45-cast-yehuda.webp', Binyamin: '/pics/core-c45-cast-binyamin.webp' };
  var strip = function (h) { return String(h).replace(/<[^>]+>/g, ''); };
  /* split a text into tappable words, keeping the marks after each word (as the Word Study proofread note does) */
  var split = function (text) { var cards = [], tail = [];
    text.split(/\s+/).forEach(function (t) { var m = t.match(/^(["“]?)([A-Za-z0-9'’]+)([.,!?"”]*)$/); if (!m) { if (tail.length) tail[tail.length - 1] += t + ' '; return; }
      if (m[1] && tail.length) tail[tail.length - 1] += m[1]; cards.push(m[2]); tail.push((m[3] || '') + ' '); });
    return { cards: cards, tail: tail }; };
  window.GR = {
    tap: function (text, find, say, why, o) { var s = split(text); return Object.assign({ kind: 'findall', inline: true, mark: /wrong|mistake/i.test(say) ? 'fix' : 'find', cards: s.cards, tail: s.tail, find: find.slice(), say: say, why: why, short: strip(text), ansText: find.join(', ') }, o || {}); },
    build: function (n, say, why, extra, o) { return Object.assign({ kind: 'wbuild', n: n, extra: extra || [], low: !NAMES.test(String(n).split(' ')[0]), say: say || 'Build the sentence.', why: why || ('The sentence: <b>' + n + '</b>'), short: 'Build: ' + n, ansText: n }, o || {}); },
    find: function (say, cards, find, why, o) { return Object.assign({ kind: 'findall', say: say, cards: cards, find: find, why: why, short: cards.join(' / '), ansText: find.join(' ') }, o || {}); },
    spell: function (w, say, sent, why, o) { return Object.assign({ kind: 'spell', n: w, say: say || 'Listen. Spell the word.', sent: sent, hear: w + '. ' + (sent ? sent.replace('___', w) + ' ' + w + '.' : ''), why: why, short: 'Spell "' + w + '"', ansText: w }, o || {}); },
    sort: function (say, bins, cards, why, o) { cards = cards.map(function (c) { return /[.?!]$/.test(c[0]) ? c : [lowFirst(c[0]), c[1]]; });   /* phrases without an end mark are shown small, so a capital never sorts them */
      return Object.assign({ kind: 'sort', say: say, bins: bins, cards: cards, why: why, short: cards.map(function (c) { return c[0]; }).join(' / '), ansText: bins.join(' | ') }, o || {}); },
    pick: function (say, show, opts, right, why, o) { return Object.assign({ kind: 'pick', say: say, show: show ? '<p class="spsent">' + show + '</p>' : '', opts: opts, right: right, n: strip(opts[right]), why: why, short: strip(show || say) }, o || {}); },
    who: function (say, show, a, b, right, why, o) {   /* RULE 12: o.c = [name, says], a third person, so a counted Who's right? is never a 2-way guess; the three are shuffled once, so the right one moves */
      o = Object.assign({}, o || {}); var ps = [a, b], c = o.c; delete o.c; if (c) { ps.push(c); var r = ps[right], sh = ps.slice().sort(function () { return Math.random() - .5; }); right = sh.indexOf(r); ps = sh; }
      return Object.assign({ kind: 'who', say: say, show: show ? '<p class="spsent">' + show + '</p>' : '', opts: ps.map(function (p) { return { name: p[0], pic: CAST[p[0]] || CAST.Dovid, say: p[1] }; }), right: right, n: ps[right][1], why: why, short: strip(show || say) }, o); }
  };
  /* words that keep their capital anywhere in a sentence: a small first-word tile (or card) must not give the answer away (review 1) */
  var NAMES = /^(?!Is$)(I|Abba|Zeidy|Gavriel|Ephraim|Menashe|Eli|Shmuli|Dovid|Dov|Shaul|Moshe|Yossi|Avi|Chaim|Naftali|Hop|Pita|Kiddush|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Shabbos|Sukkos|Chanukah|Purim|Pesach|Shavuos|Baltimore|Avrumi|Tzvi|Yehuda|Binyamin|Nosson|Akiva|Reb|Rabbi|Ranger|Scout|Morales|Captain|Cody|Shimon|Feldman|Gomez|Glen|Mr|Ezra|Yisroel|Menachem|Rosen|Yosef|Yaakov|Pharaoh|Bubby|Dr|July|August)('s|s|'m|'ve|'ll)?$/;   /* 's or s: a name written without its mark (Elis hat) in a 'needs a mark?' item keeps its capital */
  var lowFirst = function (c) { var w = String(c).split(' ')[0]; return NAMES.test(w) ? c : c.charAt(0).toLowerCase() + c.slice(1); };
  /* THE GAP ACT (GR-BUILD 2026-12-22, MISTAKES S1: "a sentence is built from its words"): a GR.pick whose show has a ___ blank and whose
     choices are words (1-3 words, no end mark) is played as putting the word into the sentence: the sentence stands big with its gap,
     the words are tiles under it, the tile he taps flies into the gap (green: it fits; red and struck: it does not, and why). Opt-in per
     unit (C.gap: true, or C.scene set) so older lessons keep their picks until their seat moves them; an item sets noGap: true to stay a pick. */
  var GAP = false;
  var gapOK = function (o) { return GAP && o && o.kind === 'pick' && !o.noGap && /___/.test(o.show || '') && (o.show.match(/___/g) || []).length === 1 && o.opts && o.opts.length >= 2 &&
    o.opts.every(function (x) { var s = strip(x).trim(); return s && !/<br/i.test(x) && s.split(/\s+/).length <= 3 && !/[.:!?]$/.test(s); }); };
  var gapify = function (o) { if (!gapOK(o)) return o;
    o.act = true; o.drawn = 1; o.gap = 1;
    o.draw = function (sc, head, finish, quiet) {
      if (PV.L && PV.L.shufPicks && !o.keep && !o._sh && o.opts.length > 2) { var po = PV.shuf(o.opts.map(function (x, j) { return [x, j]; })); o.right = po.map(function (x) { return x[1]; }).indexOf(o.right); o.opts = po.map(function (x) { return x[0]; }); o._sh = true; }
      var parts = o.show.split('___'), done = false;
      PV.show(sc, head + STAGE.say(o.say) + parts[0].replace('class="spsent"', 'class="spsent grgap"') + '<span class="gslot" id="gslot" aria-label="the gap"' + (/^[.,?!;:]/.test(parts[1]) ? ' style="margin-right:0"' : '') + '>&#8203;</span>' + parts[1] +
        '<div class="wbtiles grgt">' + o.opts.map(function (x, i) { return '<button class="wbt" data-gp="' + i + '">' + x + '</button>'; }).join('') + '</div>');
      PV.$$('[data-gp]').forEach(function (b) { b.onclick = function () { if (done) return; var i = +b.dataset.gp, ok = i === o.right, sl = document.getElementById('gslot');
        if (sl) { sl.innerHTML = ok ? o.opts[i] : '<s>' + o.opts[i] + '</s>'; sl.className = 'gslot ' + (ok ? 'in' : 'out'); }
        b.disabled = true; b.classList.add(ok ? 'pick' : 'nope'); STAGE.tone([[ok ? 660 : 220, .05, .1, 'sine']]);
        if (ok || quiet) done = true; finish(ok, i, b, o.why); }; });
    };
    o.auto = function (wrong) { var i = o.right; if (wrong) i = (o.right + 1) % o.opts.length; var b = document.querySelector('[data-gp="' + i + '"]'); if (b) b.click(); };
    return o; };
  if (typeof document !== 'undefined' && document.getElementById && !document.getElementById('grgapcss')) { var css = document.createElement('style'); css.id = 'grgapcss';
    css.textContent = '.spsent.grgap{font-size:30px;line-height:1.6}.gslot{display:inline-block;min-width:110px;border-bottom:4px dashed #b5651d;margin:0 6px;padding:0 6px;text-align:center;color:#2c6aad;font-weight:800;transition:transform .25s}' +
      '.gslot.in{border-bottom:4px solid #2e8b57;color:#1f6f43;transform:scale(1.08)}.gslot.out{border-bottom-color:#c0392b;color:#c0392b}.grgt{justify-content:center;margin-top:14px}.grgt .wbt{font-size:26px;padding:12px 22px}' +
      '@media (max-width:600px){.spsent.grgap{font-size:24px}.grgt .wbt{font-size:22px;padding:10px 16px}}';
    (document.head || document.documentElement).appendChild(css); }
  var copy = function (it) { var o = JSON.parse(JSON.stringify(it)); delete o.tiles; delete o.want; return gapify(o); };
  /* draw from a pool without repeats until it runs out */
  var bag = function (pool) { var left = []; return function () { if (!left.length) left = PV.shuf(pool.map(function (_, i) { return i; })); return copy(pool[left.pop()]); }; };

  /* THE SCENE IS THE LESSON (HoS 2026-12-20, LESSON-STAGE.md section 0, MISTAKES S1): the kinds where he works on the sentence itself
     (taps its words where they stand, builds it from tiles, sorts it), not a row of finished sentences to pick from */
  var ACTK = /^(findall|wbuild|sort|scene)$/, isAct = function (it) { return ACTK.test(it.kind) || gapOK(it); };   /* a gap pick (GR-BUILD's gap act, when the unit has it on) is an act */
  /* where the 'pick from a row' slots go among n slots: spread out from the end, first only when all are */
  var pickAt = function (n, np) { var at = {}; for (var j = 0; j < np; j++) at[n - 1 - Math.floor(j * n / np)] = 1; return at; };
  /* the practice ladder and the check draw so that at least two of every three questions are acts, as far as the lesson has them:
     each slot is an act slot or a choice slot (the same slot is the same sort of question every time, so the count is honest).
     A level keeps one choice question in its slots when it has any (the choice questions teach too); a lesson with too few acts
     gets as many as it has. */
  var planOf = function (C) {
    var lv = [C.L1, C.L2, C.L3].map(function (pool) { var a = pool.filter(isAct).length; return { pool: pool, a: a, p: pool.length - a }; });
    var n = C.per || (C.short ? 2 : 4), ca = C.check.filter(isAct).length, cp = C.check.length - ca;
    lv.forEach(function (l) { l.na = Math.min(l.a, Math.max(Math.ceil(n * 2 / 3), n - l.p)); });
    var cna = Math.min(ca, Math.max(4, 6 - cp)), want = Math.ceil((3 * n + 6) * 2 / 3), got = function () { return lv.reduce(function (s, l) { return s + l.na; }, cna); };
    lv.forEach(function (l) { while (got() < want && l.na < Math.min(l.a, n)) l.na++; });   /* too few acts in one level: more from another, if it has them */
    while (got() < want && cna < Math.min(ca, 6)) cna++;
    return { n: n, lv: lv, cna: cna };
  };
  var split2 = function (pool) { var A = [], P = []; pool.forEach(function (it) { (isAct(it) ? A : P).push(it); }); return { A: A, P: P }; };
  var gen = function (l, n) { var s = split2(l.pool), bA = s.A.length ? bag(s.A) : null, bP = s.P.length ? bag(s.P) : null, at = pickAt(n, n - l.na);
    return function (k) { if (k === undefined) return (bA || bP)();   /* the mixed review: today's skill, as an act when there is one */
      return (at[k % n] && bP ? bP : bA || bP)(); }; };
  /* the sentence wall grows in the scene: two rows of bricks along the bottom of the story picture, one for each first-try right answer */
  var WALL = { pieces: ['/pics/m2-cut-brick.webp'], size: 6.5, n: 24, at: (function () { var a = []; for (var i = 0; i < 24; i++) a.push([19.2 + (i % 12) * 5.6 + (i >= 12 ? 2.8 : 0), 96 - Math.floor(i / 12) * 4.6, 0]); return a; })() };   /* a low wall, bottom middle, the top row set off by half a brick */

  window.GRU = function (C) {
    GAP = !!(C.gap || C.scene);
    /* the scene: a unit's own C.scene (GR-BUILD: true or { pic, alt, grows }, filled in below) or, by default (MON-GR 2026-12-22), the lesson's
       story picture (C.hook.pic) beside every task (above it on a phone) with the sentence wall growing in it; C.scene = false or C.look = { why }: none */
    var SC = C.scene === false || (C.look && !C.scene) ? {} : C.scene ? (C.scene === true ? (C.scene = {}) : C.scene) : { pic: C.hook.pic, alt: C.hook.alt, grows: WALL };
    /* C.alt = { 'Eli and Shmuli sold plums.': ['Shmuli and Eli sold plums.'] }: other right orders for a built sentence */
    (function walk(o) { if (!o || typeof o !== 'object') return; if (o.kind === 'wbuild' && C.alt && C.alt[o.n]) o.alt = (o.alt || []).concat(C.alt[o.n]); if (o.kind === 'wbuild' && C.alt2 && C.alt2[o.n]) o.alt = (o.alt || []).concat(C.alt2[o.n]);   /* alt2: other right orders found by CHECK2 (docs/v2-all/program/tworight.js) */ for (var k in o) if (k !== 'alt') walk(o[k]); })(C);
    var S = [], H = function (t) { return '<p style="margin:0 0 4px;font-weight:800;color:' + (t[1] || '#2c6aad') + '">' + t[0] + '</p>'; };
    var seq = function (sc, items, label, color, after, each) { var i = 0, one = function () { if (i >= items.length) { after(); return; }
      PV.ask(sc, copy(items[i]), 'learn', function (ok, it, ans) { if (each) each(items[i], i, ans); i++; one(); }, { head: H([label + ' · ' + (i + 1) + ' of ' + items.length, color]) }); }; one(); };
    S.push({ id: 'hook', sec: 'warm', label: C.hook.label, run: function (sc) {
      /* RULE 14 (HoS 2026-12-16), opt-in, as in the Word Study maker: C.hook.pair = [{text, pic?, alt?}, {text, pic?, alt?}]
         and C.hook.point: the two examples side by side, biggest on the screen, the point in its own box under them.
         The story picture (C.hook.pic) is a short strip above the two cards. Without pair: the old scene. */
      if (C.hook.pair) PV.show(sc, STAGE.say(C.hook.title) + (C.hook.pic ? '<img src="' + C.hook.pic + '" alt="' + C.hook.alt + '" style="display:block;max-width:100%;max-height:150px;margin:4px auto 0;border-radius:14px">' : '') +
        '<div class="hpair">' + C.hook.pair.map(function (p, k) {
          return '<div class="hpc" style="justify-content:center">' + (p.pic ? '<img src="' + p.pic + '" alt="' + p.alt + '">' : '') + '<p><span class="hpn">' + (k + 1) + '</span>' + p.text + '</p></div>'; }).join('<div class="hpvs" aria-hidden="true">⇄</div>') +
        '</div>' + (C.hook.point ? '<div class="hpoint"><span>The point</span>' + C.hook.point + '</div>' : ''));
      else PV.show(sc, STAGE.say(C.hook.title) + '<div class="scene"><img src="' + C.hook.pic + '" alt="' + C.hook.alt + '"><div class="side">' + C.hook.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div>');
      PV.next('Let\'s see');
    } });
    S.push({ id: 'hookb', sec: 'warm', label: C.hook.label, run: function (sc) { PV.ask(sc, copy(C.hookb), 'learn', PV.go); } });
    C.warm.forEach(function (it, i) { S.push({ id: 'review' + (i + 1), sec: 'warm', label: 'Warm-up: ' + C.builds.split(':')[0], run: function (sc) { PV.ask(sc, copy(it), 'learn', PV.go, { head: H(['From the lesson before', '#8a5cc2']) }); } }); });
    /* WATCH ME: the sentence stays on screen; each "Show me" lights up a part and says the rule for it */
    var TS = [], WS = [];   /* C.short (RD-BUILD 2026-12-22, TEACH-PRACTICE-DEEPEN 1b, opt-in): each Watch me is followed by its Together; a short try of 6; no big moment, What went wrong? or mixed review (the game does those) */
    C.teach.forEach(function (t, i) { TS.push({ id: 'teach' + (i + 1), sec: 'learn', label: (C.short ? 'Watch me: ' : 'Learn: ') + t.label, run: function (sc) {
      var tk = t.text.match(t.marks ? /[A-Za-z0-9'\u2019]+(?:-[A-Za-z0-9]+)*|[.?!,;:\u201c\u201d\u2014()]/g : /[A-Za-z0-9'\u2019]+|[.?!,;:\u201c\u201d]/g), k = 0;   /* teach cards keep ; : and quote marks (3L4, g6-37, g6-38); t.marks: also twenty-one as one word, dashes and ( ) (g6-39); builds still use PV.WTOK */
      var gs = tk.map(function (w, j) { return '<span class="gw' + (/^[.?!,;:\u201d)\u2014]$/.test(w) ? ' gp' : '') + '" data-gi="' + j + '"' + (/^[\u201c(\u2014]$/.test(w) ? ' style="padding-right:1px;margin-right:-4px"' : '') + '>' + w + '</span>'; }).join(' ').replace(/ (<span class="gw gp" data-gi="\d+"[^>]*>[.?!,;:\u201d)\u2014]<)/g, '$1').replace(/([\u201c(\u2014]<\/span>) /g, '$1');   /* an opening quote mark sits right before its word */   /* a mark sits right after its word (FIX3-B review: no gap) */
      /* rule 14 (FIX3): with t.vs (the sentence it is compared with), the two sit side by side, numbered, the same size; the steps mark the second */
      PV.show(sc, STAGE.say(t.title) + (t.vs ? '<div class="hpair"><div class="hpc"><p class="gsent"><span class="hpn">1</span>' + t.vs + '</p></div><div class="hpvs" aria-hidden="true">⇄</div><div class="hpc"><p class="gsent"><span class="hpn">2</span>' + gs + '</p></div></div>' : '<p class="gsent">' + gs + '</p>') + '<ul class="steps">' + t.steps.map(function (s) { return '<li>' + s[0] + '</li>'; }).join('') + '</ul>');
      var more = function () { var s = t.steps[k]; (s[1] || []).forEach(function (j) { var g = PV.$$('.gw')[j]; if (g) g.classList.add(s[2] || 'hA'); });
        var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); } k++;
        if (k < t.steps.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul && !C.short) ul.insertAdjacentHTML('afterend', '<div class="hpoint"><span>The point</span>' + t.end + '</div>'); else PV.fb('ok', t.end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the point in its own box */
      PV.next('Show me', more);
    } }); });
    C.we.forEach(function (it, i) { WS.push({ id: 'we' + (i + 1), sec: 'together', label: it.kind === 'who' ? 'Together · Who\'s right?' : 'Together', run: function (sc) {
      if (it.hint) PV.nextHint = [it.hint, i > 0]; var c = copy(it); delete c.hint; PV.ask(sc, c, 'learn', PV.go); } }); });
    if (C.short) TS.forEach(function (t, i) { S.push(t); if (WS[i]) S.push(WS[i]); if (i === TS.length - 1) WS.slice(TS.length).forEach(function (w) { S.push(w); }); });
    else { TS.forEach(function (t) { S.push(t); }); WS.forEach(function (w) { S.push(w); }); }
    var PL = planOf(C), L = PL.lv.map(function (l) { return gen(l, PL.n); });
    S.push({ id: 'practice', sec: 'practice', label: C.short ? 'Your turn' : 'Practice', run: function (sc) { PV.ladder(sc, C.levels.map(function (nm, j) { return { name: nm, n: C.per || (C.short ? 2 : 4), gen: L[j] }; }), PV.go); } });   /* C.per (3L4, backward-safe): items per level; Level 6 uses 5, so the ladder is 15 (RULES AIM FOR, Grades 6-8) */
    /* THE BIG MOMENT: a boy's note; each step fixes one line, and the fixed lines are what he made */
    if (!C.short) S.push({ id: 'big', sec: 'build', label: C.big.label, run: function (sc) {
      var note = '<div class="story">' + (SC.pic === C.big.pic || !SC.pic ? '<img src="' + C.big.pic + '" alt="' + C.big.alt + '">' : '') + '<div>' + C.big.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div>';
      var steps = C.big.steps.map(function (st, i) { st = copy(st); if (!st.show && st.from) st.show = '<p class="spsent">The note says: <b>' + st.from + '</b></p>'; if (!i) st.show = note + (st.show || ''); return st; });
      seq(sc, steps, C.big.label, '#b5651d', PV.go, function (st, i, ans) { if (st.to) PV.log.product.push({ from: st.from, to: st.to === '*' ? (typeof ans === 'string' ? ans : st.n) : st.to }); });   /* to: '*' = his own line, as he built it */
    } });
    if (!C.short) S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
      var o = C.oops, oo = PV.shuf(o.opts.map(function (_, i) { return i; })), oR = oo.indexOf(o.right);   /* MISTAKES 3c: the right reason was always first in every lesson; shuffle the choices each time */
      PV.ask(sc, { kind: 'pick', say: o.say, show: '<div class="story"><img src="' + (CAST[o.who] || CAST.Dovid) + '" alt="' + o.who + '"><div><p>' + o.wrote + '</p></div></div>', opts: oo.map(function (i) { return o.opts[i]; }), right: oR, n: strip(o.opts[o.right]), why: o.why, pay: o.pay }, 'learn', function () {
        var fx = copy(o.fix); if (!fx.show) fx.show = '<p class="spsent">' + o.wrote + '</p>'; PV.ask(sc, fx, 'learn', PV.go); });
    } });
    if (!C.short) S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) { var m = C.mixed; seq(sc, [L[1](), m[0], L[2](), m[1], m[2]], 'Mixed review', '#2c6aad', PV.go); } });   /* today's skill twice, earlier lessons three times (review 1) */
    /* the check: set A (everyone sees it) gets its acts first; set B (after a miss and a reteach) the questions left; a short list fills up from the start */
    var stars = 1, cs = split2(C.check), set = 0, sets;
    var deal = function () { var cA = PV.shuf(cs.A.slice()), cP = PV.shuf(cs.P.slice());   /* a fresh deal for each pair of sets */
      return [PL.cna, Math.min(cA.length - PL.cna, 6)].map(function (na, h) { na = Math.max(0, Math.min(na, cA.length)); if (!cP.length) na = 6;
        var at = pickAt(6, 6 - na), ia = h ? PL.cna : 0, ip = h ? 6 - PL.cna : 0, a = [];
        for (var j = 0; j < 6; j++) a.push(at[j] ? cP[ip++ % cP.length] : cA[ia++ % cA.length]);
        return a; }); };
    var checkSet = function () { if (set % 2 === 0) sets = deal(); var a = sets[set % 2]; set++; return a.map(function (it) { var c = copy(it); delete c.hint; return c; }); };
    S.push({ id: 'check', sec: 'check', label: 'Check', run: function (sc) {
      PV.show(sc, STAGE.say('Now the <em>check</em>. No hints.') + '<p style="font-size:22px">6 questions. Get 5 right to pass.</p>');
      PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
    } });
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      PV.show(sc, STAGE.say(C.done.say) + '<div class="donepic">' + (SC.pic && !(SC.off && SC.off.test('done')) ? '<div class="donesc">' + PV.sceneHtml() + '</div>' : '<img src="' + C.done.pic + '" alt="' + C.done.alt + '">') + '<div>'   /* the end: his finished wall in the story picture */ + STAGE.finish(stars) + '</div></div>' +
        (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>' + C.done.made + '</b></p><div class="product">' +
        PV.log.product.map(function (o) { return '<div class="slip">' + (o.from ? '<s>' + o.from + '</s>' : '') + '<b>' + o.to + '</b></div>'; }).join('') + '</div>' : '') +
        '<div class="home">🏠 <b>At home:</b> ' + C.done.home + '</div>');
      window.__pv.done = true;
    } });
    /* the words are the task here: on a wide screen the task gets the wider column (sort bins and Check stay on the screen at 1366 x 768);
       on a phone the scene is a smaller picture above the task, so the words and Check fit without much scrolling (the default scene only:
       a unit's own C.scene, where he taps places in the picture, keeps the stage's sizes) */
    if (SC.pic && !C.scene) document.head.insertAdjacentHTML('beforeend', '<style>.pv-sc .pv-scwrap{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr)}.pv-sc .fagrid{gap:8px;margin:8px auto}.pv-sc .facard{font-size:21px;padding:10px 13px}' +
      '@media (max-width:999px),(orientation:portrait){.pv-sc .pv-scwrap{grid-template-columns:1fr}.pv-sc .pv-scene{width:min(100%,58vw,330px);justify-self:center}}</style>');
    window.addEventListener('DOMContentLoaded', function () { PV.run({ id: C.id, shufPicks: C.shufPicks !== false, /* MONDAY 2026-12-22: every grammar lesson shuffles its choices (MISTAKES 3c in 40 lessons); a unit sets shufPicks: false to keep an order */ skill: C.skill, builds: C.builds, game: C.game, grower: C.grower || { label: 'Sentence wall', slots: 40 }, photos: C.photos || [], guide: C.guide, screens: S,
      /* THE SCENE (GR-BUILD 2026-12-22, LESSON-STAGE.md section 0, check S1), opt-in: C.scene = { pic, alt, grows } or true (the story picture of the
         big moment, and a pinned note for each first-try right answer along its top: the notes he has fixed). C.look = { why } where a scene does not fit. */
      scene: SC.pic ? SC : undefined, look: C.look }); });
    if (C.scene) { var s0 = SC; if (!s0.pic) { var sp = C.big || C.hook; s0.pic = sp.pic; s0.alt = sp.alt; }
      if (!s0.grows) s0.grows = { pieces: ['/pics/game-e4-note.webp'], size: 8, n: 10, path: [[6, 9], [94, 9], 2] }; if (!s0.off) s0.off = /^done$/; }
  };
})();
