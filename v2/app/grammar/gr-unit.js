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
  var split = function (text) { var cards = [], tail = [], lead = '';   /* lead: an opening quote on the first word (WS1-CONNEC 2026-12-22, it was dropped) */
    text.split(/\s+/).forEach(function (t) { var m = t.match(/^(["“]?)([A-Za-z0-9'’]+)([.,!?"”]*)$/); if (!m) { if (tail.length) tail[tail.length - 1] += t + ' '; return; }
      if (m[1]) { if (tail.length) tail[tail.length - 1] += m[1]; else lead = m[1]; } cards.push(m[2]); tail.push((m[3] || '') + ' '); });
    return { cards: cards, tail: tail, lead: lead }; };
  window.GR = {
    tap: function (text, find, say, why, o) { var s = split(text); return Object.assign({ kind: 'findall', inline: true, lead: s.lead, mark: /wrong|mistake/i.test(say) ? 'fix' : 'find', cards: s.cards, tail: s.tail, find: find.slice(), say: say, why: why, short: strip(text), ansText: find.join(', ') }, o || {}); },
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
  var NAMES = /^(?!Is$)(I|Abba|Zeidy|Gavriel|Ephraim|Menashe|Eli|Shmuli|Dovid|Dov|Shaul|Moshe|Yossi|Avi|Chaim|Naftali|Hop|Pita|Kiddush|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Shabbos|Sukkos|Chanukah|Purim|Pesach|Shavuos|Baltimore|Avrumi|Tzvi|Yehuda|Binyamin|Nosson|Akiva|Reb|Rabbi|Ranger|Scout|Morales|Captain|Cody|Shimon|Feldman|Gomez|Glen|Mr|Ezra|Yisroel|Menachem|Rosen|Yosef|Yaakov|Pharaoh|Bubby|Dr|Y|January|February|March|April|June|July|August|September|October|November|December|Shmuel|Chesapeake|Maariv|Mincha|Shacharis)('s|s|'m|'ve|'ll|\.)?,?$/;   /* 's or s: a name written without its mark (Elis hat) in a 'needs a mark?' item keeps its capital; months, titles with a period (Mr. Dr. Y.), prayer times keep theirs too, and in a sort a letter greeting or closing (Dear, Your, With) too (REV-GR5B 12-22: 'june', 'mr. Gold', 'with Thanks,' were shown) */
  var lowFirst = function (c) { var w = String(c).split(' ')[0]; return NAMES.test(w) || /^(Dear|Your|With)$/.test(w) ? c : c.charAt(0).toLowerCase() + c.slice(1); };
  /* THE GAP ACT (GR-BUILD 2026-12-22, MISTAKES S1: "a sentence is built from its words"): a GR.pick whose show has a ___ blank and whose
     choices are words (1-3 words, no end mark) is played as putting the word into the sentence: the sentence stands big with its gap,
     the words are tiles under it, the tile he taps flies into the gap (green: it fits; red and struck: it does not, and why). Opt-in per
     unit (C.gap: true, or C.scene set) so older lessons keep their picks until their seat moves them; an item sets noGap: true to stay a pick. */
  var GAP = false;
  var gapOK = function (o) { return GAP && o && o.kind === 'pick' && !o.noGap && /___/.test(o.show || '') && (o.show.match(/___/g) || []).length === 1 && o.opts && o.opts.length >= 2 &&
    (o.opts.every(function (x) { var s = strip(x).trim(); return s && !/<br/i.test(x) && s.split(/\s+/).length <= 3 && !/[.:!?]$/.test(s); }) ||
     o.opts.every(function (x) { return /^[.?!,;:]$/.test(strip(x).trim()); })); };   /* GR-FIX 2026-12-22: or every choice is one mark (. ? !): he puts the end mark on the sentence */
  var gapify = function (o) { if (!gapOK(o)) return o;
    o.act = true; o.drawn = 1; o.gap = 1;
    o.draw = function (sc, head, finish, quiet) {
      if (PV.L && PV.L.shufPicks && !o.keep && !o._sh && o.opts.length > 2) { var po = PV.shuf(o.opts.map(function (x, j) { return [x, j]; })); o.right = po.map(function (x) { return x[1]; }).indexOf(o.right); o.opts = po.map(function (x) { return x[0]; }); o._sh = true; }
      var parts = o.show.split('___'), done = false;
      PV.show(sc, head + STAGE.say(o.say) + parts[0].replace('class="spsent"', 'class="spsent grgap"') + '<span class="gslot' + (/^[.?!,;:]$/.test(strip(o.opts[0]).trim()) ? ' mk' : '') + '" id="gslot" aria-label="the gap"' + (/^[.,?!;:]/.test(parts[1]) ? ' style="margin-right:0"' : '') + '>&#8203;</span>' + parts[1] +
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
      '.gslot.mk{min-width:44px;margin-left:2px}.gslot.in{border-bottom:4px solid #2e8b57;color:#1f6f43;transform:scale(1.08)}.gslot.out{border-bottom-color:#c0392b;color:#c0392b}.grgt{justify-content:center;margin-top:14px}.grgt .wbt{font-size:26px;padding:12px 22px}' +
      '@media (max-width:600px){.spsent.grgap{font-size:24px}.grgt .wbt{font-size:22px;padding:10px 16px}}';
    (document.head || document.documentElement).appendChild(css); }
  var copy = function (it) { var o = JSON.parse(JSON.stringify(it)); delete o.tiles; delete o.want;
    if (o.kind === 'pick' && !o.keep && Array.isArray(o.opts) && o.opts.length >= 3 && typeof o.right === 'number') { var r = o.opts[o.right], sh = PV.shuf(o.opts.slice()); o.right = sh.indexOf(r); o.opts = sh; o._sh = true; }   /* MISTAKES 3c: a 3-choice pick never keeps its right answer in one place */
    return gapify(o); };
  /* draw from a pool without repeats until it runs out */
  var mix = function (o) { if (o.kind === 'findall' && !o.inline && !o.keep && Array.isArray(o.cards)) o.cards = PV.shuf(o.cards); return o; };   /* GR-FIX 2026-12-22: in practice and the check the cards of a 'tap every ...' come in a new order (never the right ones first); a story's own lines keep theirs */
  var bag = function (pool) { var left = []; return function () { if (!left.length) left = PV.shuf(pool.map(function (_, i) { return i; })); return mix(copy(pool[left.pop()])); }; };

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
    var n = (C.short ? 2 : C.per || 4), ca = C.check.filter(isAct).length, cp = C.check.length - ca;
    lv.forEach(function (l) { l.na = Math.min(l.a, Math.max(Math.ceil(n * 2 / 3), n - l.p)); });   /* a level with one act: it is his first try in its slot; after a miss the fresh one may be a choice (gen) */
    var cna = Math.min(ca, Math.max(4, 6 - cp)), want = Math.ceil((3 * n + 6) * 2 / 3), got = function () { return lv.reduce(function (s, l) { return s + l.na; }, cna); };
    lv.forEach(function (l) { while (got() < want && l.na < Math.min(l.a, n)) l.na++; });   /* too few acts in one level: more from another, if it has them */
    while (got() < want && cna < Math.min(ca, 6)) cna++;
    return { n: n, lv: lv, cna: cna };
  };
  var split2 = function (pool) { var A = [], P = []; pool.forEach(function (it) { (isAct(it) ? A : P).push(it); }); return { A: A, P: P }; };
  /* a fresh question after a miss (never the one he just missed): a bag that names the item it drew, and a second try (or the other bag) on a repeat */
  var ibag = function (pool) { var left = []; return function () { if (!left.length) left = PV.shuf(pool.map(function (_, i) { return i; })); var i = left.pop(); return { i: i, it: pool[i] }; }; };
  var gen = function (l, n) { var s = split2(l.pool), bA = s.A.length ? ibag(s.A) : null, bP = s.P.length ? ibag(s.P) : null, at = pickAt(n, n - l.na), last = null;
    var draw = function (b, o) { var d = b(); if (d.it === last) d = b(); if (d.it === last && o) d = o(); last = d.it; return mix(copy(d.it)); };
    return function (k) { if (k === undefined) return draw(bA || bP, bA ? bP : null);   /* the mixed review: today's skill, as an act when there is one */
      return at[k % n] && bP ? draw(bP, bA) : draw(bA || bP, bA ? bP : null); }; };
  window.GRU = function (C) {
    /* TEACH, PRACTICE, DEEPEN 1b (HoS 2026-12-20, binding; MON 2026-12-22: on this maker, GR-A-TAKE): a lesson whose game level is ready
       (games/half.js MAP line, the game hands back) only teaches and checks: the short shape below (C.short). Same test as Word Study's LEAN.
       short: false (or lean: false) keeps the long shape. */
    if (C.short === undefined) C.short = (function () { if (C.lean === false || !window.HALF || !HALF.map) return false;
      var m = location.pathname.match(/([a-z0-9-]+\/[a-z0-9-]+)(?:\.html)?\/?$/), h = m && HALF.map[m[1]]; return !!(h && HALF.games && HALF.games[h.game] && HALF.games[h.game].back !== false); })();
    /* MON 2026-12-23: a lesson whose game half is only in half.js (all of Grade 2) also names it here, so the stage knows a game follows
       (PV.L.game; the rules check read these 33 as "no game, mixed review missing"); the Done hand-off itself already came from half.js */
    if (!C.game && window.HALF && HALF.map) (function () { var m = location.pathname.match(/([a-z0-9-]+\/[a-z0-9-]+)(?:\.html)?\/?$/), h = m && HALF.map[m[1]];
      if (h && HALF.games && HALF.games[h.game]) C.game = { game: h.game, skill: h.skill }; })();
    GAP = C.gap !== false && C.scene !== false;   /* GR-FIX 2026-12-22: on in every lesson now that every lesson has its scene; gap: false keeps the picks */
    /* C.alt = { 'Eli and Shmuli sold plums.': ['Shmuli and Eli sold plums.'] }: other right orders for a built sentence */
    (function walk(o) { if (!o || typeof o !== 'object') return; if (o.kind === 'wbuild' && C.alt && C.alt[o.n]) o.alt = (o.alt || []).concat(C.alt[o.n]); if (o.kind === 'wbuild' && C.alt2 && C.alt2[o.n]) o.alt = (o.alt || []).concat(C.alt2[o.n]);   /* alt2: other right orders found by CHECK2 (docs/v2-all/program/tworight.js) */ for (var k in o) if (k !== 'alt') walk(o[k]); })(C);
    /* THE SCENE (CORE GR-A, 2026-12-22; HoS 2026-12-20 check S1; the Word Study maker ws-unit.js did it first): the lesson's own story picture
       (C.hook.pic, from the art library) stays the middle of every screen; each first-try right answer pins a note on it (the sentences he
       got right, art game-e4-note); and every choice question becomes an act on the scene: the choices are cards, and he puts the right one
       onto the note in the picture (C.scene.at, default the bottom band). A sentence with a gap (___) sits on the note itself, with the gap
       empty, and he puts the word in. C.scene = { pic, alt, at, grows, off } overrides any part; C.scene = false keeps the old screens. */
    var SCN = C.scene === false ? null : Object.assign({}, C.scene || {});
    if (SCN) { SCN.pic = SCN.pic || C.hook.pic; SCN.alt = SCN.alt || C.hook.alt; SCN.at = SCN.at || { x: 50, y: 80, w: 78 };
      SCN.grows = SCN.grows || { pieces: ['/pics/game-e4-note.webp'], size: 5, n: 40, at: NOTES };
      document.documentElement.classList.add('gr-sc'); }
    var onScene = function (it) { if (SCN && it && it.kind === 'sort' && !it.places && it.bins.length <= 3) {   /* the piles are places on the picture: the cards go onto the scene */
        var nb = it.bins.length; it.places = it.bins.map(function (_, j) { return { x: (j + 0.5) * 100 / nb, y: 74, w: 94 / nb - 2, h: 34 }; }); return it; }
      if (!SCN || !it || it.kind !== 'pick') return it;
      var show = String(it.show || ''), r = it.opts[it.right], gm = /_{3,}/.exec(show), o;
      if (gm) {   /* the sentence with its gap goes on the note; the word he chooses goes into the gap */
        var inner = show.replace(/^<p class="spsent">([\s\S]*)<\/p>$/, '$1'), cut = inner.split(/_{3,}/), pre = strip(cut[0]), post = strip(cut.slice(1).join(' '));
        var parts = [], gap = []; if (pre.trim()) parts.push(pre.trim()); gap.push(parts.length); parts.push(strip(r)); if (post.trim()) parts.push(post.trim());
        o = { parts: parts, gap: gap, n: parts.join(''), tiles: PV.shuf(it.opts.map(strip)), show: '' };   /* a word for a gap has no order to keep: always shuffled (g4-9 kept 'is' first) */
        o.hear = strip(it.say) + ' ' + strip(inner).replace(/_{3,}/, 'blank'); }
      else {
        var tiles = it.keep ? it.opts.map(strip) : PV.shuf(it.opts.map(strip)),   /* it.keep: an order that means something (Yes / No, A run-on / A fragment / Written right) */
          st = strip(show).trim(), R = strip(r), to = it.to && it.to !== '*' ? strip(it.to).replace(/^\d+\.\s*/, '') : '',   /* '1. ' numbers a line of the note */
          k = to ? to.indexOf(R) : -1, sent = /[.?!]$/.test(R) && R.split(' ').length >= 3, tail;
        if (to === R && (it.from || st)) o = { parts: [R], fix: { at: 0, put: strip(it.from || st) }, show: '', mode: 'fix' };   /* the big moment: the old line is on the note; he takes it off and puts the right one in */
        else if (to && k >= 0) { var pp = [], gp = []; if (to.slice(0, k).trim()) pp.push(to.slice(0, k).trim()); gp.push(pp.length); pp.push(R); if (to.slice(k + R.length).trim()) pp.push(to.slice(k + R.length).trim());
          o = { parts: pp, gap: gp, show: show };   /* the new line is on the note with its gap; the old line stays in the task ("The note says ...") */ }
        else if (st && st.length <= 140 && sent) o = { parts: [R], fix: { at: 0, put: st }, show: '', mode: 'fix' };   /* a sentence to fix: it is written on the note; he takes it off and puts the right one in */
        else if (st && st.length <= 140) o = { parts: [st, R], gap: [1], show: '' };   /* the sentence is on the note; his answer goes on the note beside it */
        else o = { show: show };
        o.tiles = tiles; o.n = o.parts ? o.parts.join('') : R; tail = o.parts ? ' ' + (o.fix ? o.fix.put : o.parts.map(function (x, j) { return o.gap && o.gap.indexOf(j) >= 0 ? 'blank' : x; }).join(' ')) : (st ? ' ' + st : '');
        o.hear = strip(it.say) + tail; }
      var say = it.say + (o.mode === 'fix' ? ' Tap the old line off the note.' : ' Put it on the note.'); delete o.mode;
      o.hear = strip(say) + ' ' + o.hear.slice(strip(it.say).length).trim();   /* starts with the title: the voice goes on, never starts over */
      return Object.assign({}, it, o, { kind: 'spell', chunk: true, boxes: 1, act: true, at: SCN.at, opts: undefined, right: undefined, say: say }); };
    var cv = function (it) { return onScene(copy(it)); };
    var PIC0 = SCN && SCN.pic, ALT0 = SCN && SCN.alt;   /* PV.L.scene is SCN itself: keep the story picture apart */
    var home = function () { if (SCN) { SCN.pic = PIC0; SCN.alt = ALT0; } };   /* the story picture again after the big moment (also when a screen is reached another way) */
    var S = [], H = function (t) { return '<p style="margin:0 0 4px;font-weight:800;color:' + (t[1] || '#2c6aad') + '">' + t[0] + '</p>'; };
    var seq = function (sc, items, label, color, after, each, keep) { var i = 0, one = function () { if (i >= items.length) { after(); return; }
      PV.ask(sc, keep ? Object.assign({}, items[i]) : cv(items[i]), 'learn', function (ok, it, ans) { if (each) each(items[i], i, ans); i++; one(); }, { head: H([label + ' · ' + (i + 1) + ' of ' + items.length, color]) }); }; one(); };
    S.push({ id: 'hook', sec: 'warm', label: C.hook.label, run: function (sc) {
      /* RULE 14 (HoS 2026-12-16), opt-in, as in the Word Study maker: C.hook.pair = [{text, pic?, alt?}, {text, pic?, alt?}]
         and C.hook.point: the two examples side by side, biggest on the screen, the point in its own box under them.
         The story picture (C.hook.pic) is a short strip above the two cards. Without pair: the old scene. */
      if (C.hook.pair) PV.show(sc, STAGE.say(C.hook.title) + (C.hook.pic ? '<img src="' + C.hook.pic + '" alt="' + C.hook.alt + '" style="display:block;max-width:100%;max-height:150px;margin:4px auto 0;border-radius:14px">' : '') +
        '<div class="hpair">' + C.hook.pair.map(function (p, k) {
          return '<div class="hpc" style="justify-content:center">' + (p.pic ? '<img src="' + p.pic + '" alt="' + p.alt + '">' : '') + '<p><span class="hpn">' + (k + 1) + '</span>' + p.text + '</p></div>'; }).join('<div class="hpvs" aria-hidden="true">⇄</div>') +
        '</div>' + (C.hook.point ? '<div class="hpoint">' + (C.short ? '' : '<span>The point</span>') + C.hook.point + '</div>' : ''));
      else PV.show(sc, STAGE.say(C.hook.title) + '<div class="scene"><img src="' + C.hook.pic + '" alt="' + C.hook.alt + '"><div class="side">' + C.hook.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div>');
      PV.next('Let\'s see');
    } });
    S.push({ id: 'hookb', sec: 'warm', label: C.hook.label, run: function (sc) { PV.ask(sc, cv(C.hookb), 'learn', PV.go); } });
    C.warm.forEach(function (it, i) { S.push({ id: 'review' + (i + 1), sec: 'warm', label: 'Warm-up: ' + C.builds.split(':')[0], run: function (sc) { PV.ask(sc, cv(it), 'learn', PV.go, { head: H(['From the lesson before', '#8a5cc2']) }); } }); });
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
    S.push({ id: 'practice', sec: 'practice', label: C.short ? 'Your turn' : 'Practice', run: function (sc) { PV.ladder(sc, C.levels.map(function (nm, j) { return { name: nm, n: (C.short ? 2 : C.per || 4), gen: L[j] }; }), PV.go); } });   /* C.per (3L4, backward-safe): items per level; Level 6 uses 5, so the ladder is 15 (RULES AIM FOR, Grades 6-8) */
    /* THE BIG MOMENT: a boy's note; each step fixes one line, and the fixed lines are what he made */
    if (!C.short) S.push({ id: 'big', sec: 'build', label: C.big.label, run: function (sc) {
      var note = '<div class="story"><img src="' + C.big.pic + '" alt="' + C.big.alt + '"><div>' + C.big.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div>';
      /* with a scene: the big moment's own picture (the boy and his note) is the scene for these steps, and each fixed line goes onto the note in it */
      if (SCN) { note = '<div class="story"><div><p>' + C.big.lines[0] + '</p></div></div>'; SCN.pic = C.big.pic; SCN.alt = C.big.alt; }   /* the note's words are on the note in the picture, not twice */
      var back = function () { home(); PV.go(); };
      var onNote = function () { var ls = PV.log.product.map(function (o) { return o.to; }); if (!ls.length) return '';   /* before he fixes a line, the note is the task itself (no second copy) */
        return '<div class="pv-onsc grnote" style="left:' + SCN.at.x + '%;top:' + Math.min(SCN.at.y, 72) + '%;width:' + SCN.at.w + '%">' + ls.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div>'; };   /* the lines he fixed so far, on the note in the picture */
      var steps = C.big.steps.map(function (st, i) { st = cv(st); if (SCN && st.kind !== 'spell' && st.kind !== 'sort') st.sceneHtml = onNote; if (!st.show && st.from && !st.fix) st.show = '<p class="spsent">The note says: <b>' + st.from + '</b></p>'; if (!i) st.show = note + (st.show || ''); return st; });
      seq(sc, steps, C.big.label, '#b5651d', back, function (st, i, ans) { if (st.to) PV.log.product.push({ from: st.from, to: st.to === '*' ? (typeof ans === 'string' ? ans : st.n) : st.to }); }, true);   /* to: '*' = his own line, as he built it */
    } });
    if (!C.short) S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
      var o = C.oops, oo = PV.shuf(o.opts.map(function (_, i) { return i; })), oR = oo.indexOf(o.right);   /* MISTAKES 3c: the right reason was always first in every lesson; shuffle the choices each time */
      PV.ask(sc, { kind: 'pick', say: o.say, show: '<div class="story"><img src="' + (CAST[o.who] || CAST.Dovid) + '" alt="' + o.who + '"><div><p>' + o.wrote + '</p></div></div>', opts: oo.map(function (i) { return o.opts[i]; }), right: oR, n: strip(o.opts[o.right]), why: o.why, pay: o.pay }, 'learn', function () {
        var fx = cv(o.fix); if (!fx.show) fx.show = '<p class="spsent">' + o.wrote + '</p>'; PV.ask(sc, fx, 'learn', PV.go); });
    } });
    if (!C.short) S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) { var m = C.mixed; seq(sc, [L[1](), m[0], L[2](), m[1], m[2]], 'Mixed review', '#2c6aad', PV.go); } });   /* today's skill twice, earlier lessons three times (review 1) */
    /* the check: set A (everyone sees it) gets its acts first; set B (after a miss and a reteach) the questions left; a short list fills up from the start */
    var stars = 1, cs = split2(C.check), set = 0, sets;
    var deal = function () { var cA = PV.shuf(cs.A.slice()), cP = PV.shuf(cs.P.slice());   /* a fresh deal for each pair of sets */
      return [PL.cna, Math.min(cA.length - PL.cna, 6)].map(function (na, h) { na = Math.max(0, Math.min(na, cA.length)); if (!cP.length) na = 6;
        var at = pickAt(6, 6 - na), ia = h ? PL.cna : 0, ip = h ? 6 - PL.cna : 0, a = [];
        for (var j = 0; j < 6; j++) a.push(at[j] ? cP[ip++ % cP.length] : cA[ia++ % cA.length]);
        return a; }); };
    var checkSet = function () { if (set % 2 === 0) sets = deal(); var a = sets[set % 2]; set++; return a.map(function (it) { var c = mix(copy(it)); delete c.hint; return c; }); };
    S.push({ id: 'check', sec: 'check', label: 'Check', run: function (sc) {
      home();
      PV.show(sc, STAGE.say('Now the <em>check</em>. No hints.') + '<p style="font-size:22px">6 questions. Get 5 right to pass.</p>');
      PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
    } });
    /* TEACH, PRACTICE, DEEPEN 1b (HoS 2026-12-20: "just simply teaching ... no busy work and empty slides"; CLAUDE.md; Word Study's LEAN):
       a lesson with a scene whose game level is there (games/half.js MAP) only teaches and checks: Today, the warm-ups, Watch me and
       Together, a try of 6 on the scene (two from each practice level), the check. No pair box, no "The point", no big moment, no What went
       wrong, no mixed review: the game practices and deepens. C.lean = false keeps the long shape. */
    var LEAN = (function () { if (!SCN || C.lean === false || !window.HALF || !HALF.map) return false;
      var m = location.pathname.match(/([a-z0-9-]+\/[a-z0-9-]+)\.html$/), h = m && HALF.map[m[1]]; return !!(h && HALF.games && HALF.games[h.game] && HALF.games[h.game].back !== false); })();
    if (LEAN) {
      var byId = function (id) { return S.filter(function (x) { return x.id === id; })[0]; }, N = [], we = S.filter(function (x) { return /^we\d/.test(x.id); }), th = S.filter(function (x) { return /^teach\d/.test(x.id); });
      N.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) { PV.show(sc, STAGE.say(C.today || C.hook.title)); PV.next('Let\'s start'); } });
      N = N.concat(S.filter(function (x) { return /^review/.test(x.id); }).slice(0, 2));
      th.forEach(function (t, i) { N.push(t); if (we[i]) N.push(we[i]); }); N = N.concat(we.slice(th.length));   /* each Watch me, then its Together */
      var TRY = [0, 1, 2].map(function (j) { return { name: 'Try it', n: 2, gen: function () { return onScene(L[j]()); } }; });
      N.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) { PV.ladder(sc, TRY, PV.go); } });
      N.push(byId('check')); S = N;
    }
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      PV.show(sc, STAGE.say(C.done.say) + '<div class="donepic">' + (SC && SC.draw && NOTE.length ? '<div class="pv-scene solo donesc"><img class="pv-scene-bg" src="' + SC.pic + '" alt="' + SC.alt + '"><div class="pv-grow">' + SC.draw(false) + '</div></div>' : '<img src="' + C.done.pic + '" alt="' + C.done.alt + '">') + '<div>' + STAGE.finish(stars) + '</div></div>' +
        (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>' + C.done.made + '</b></p><div class="product">' +
        PV.log.product.map(function (o) { return '<div class="slip">' + (o.from ? '<s>' + o.from + '</s>' : '') + '<b>' + o.to + '</b></div>'; }).join('') + '</div>' : '') +
        '<div class="home">🏠 <b>At home:</b> ' + C.done.home + '</div>');
      window.__pv.done = true;
    } });
    /* THE SCENE (GR-FIX 2026-12-22, check S1, LESSON-STAGE.md section 0), in every lesson: the lesson's story picture stays on every screen, and in it
       the note he is writing (a pinned paper, art/pics/case-note-paper.webp). Every sentence he builds, fixes, fills or picks right is written on
       the note, the newest last: the note filling up with his sentences is what grows (scene.work). A unit's own C.scene = { pic, alt } picks
       another picture; with C.scene.grows its pieces grow instead (GR-BUILD's notes along the top); C.scene = false turns the scene off. */
    var NOTE = [], esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    var lineOf = function (it) { if (!it) return '';
      if (it.kind === 'wbuild') return esc(it.n);
      if (it.kind === 'spell' && it.sent) return esc(it.sent).replace('___', '<b>' + esc(it.n) + '</b>');
      if (it.kind === 'findall' && it.inline && it.cards) { var cap = /capital/i.test(it.say);   /* "Tap the words that need a capital": the note gets them with their capitals */
        return it.cards.map(function (w, i) { var on = it.find.indexOf(w) >= 0, t = esc(on && cap ? w.charAt(0).toUpperCase() + w.slice(1) : w); return (on ? (it.mark === 'fix' && !cap ? '<s>' + t + '</s>' : '<b>' + t + '</b>') : t) + esc(it.tail[i] || ' '); }).join('').trim(); }
      if (it.gap && it.show) { var gs = strip(it.show.split('___').join('\u0001')).trim(); if (gs.split(/\s+/).length >= 3) return esc(gs).replace('\u0001', '<b>' + esc(strip(it.opts[it.right])) + '</b>'); }   /* the word he put in the gap */
      if (it.kind === 'pick' && it.opts) { var r = strip(it.opts[it.right] || '').trim(); if (/[.?!]["\u201d]?$/.test(r) && r.split(/\s+/).length >= 3) return esc(r); }   /* he picked the right sentence: it goes on the note */
      return ''; };
    var own = C.scene && typeof C.scene === 'object' ? C.scene : {};
    var sp = C.big || C.hook, SC = C.scene === false ? null : { pic: own.pic || sp.pic, alt: own.pic ? (own.alt || '') : (sp.alt || ''),   /* a short lesson (C.short) may have no big moment: the hook's picture (GR-BUILD) */
      off: own.off || /^(hook|done)$/ };
    if (SC && own.later) { var pic0 = SC.pic, alt0 = SC.alt;   /* C.scene.later = { at: /^(check|done)$/, pic, alt } (COORD 2026-12-23, r5-1): a second picture on those screens */
      Object.defineProperty(SC, 'pic', { get: function () { return own.later.at.test((window.__pv || {}).id || '') ? own.later.pic : pic0; } });
      Object.defineProperty(SC, 'alt', { get: function () { return own.later.at.test((window.__pv || {}).id || '') ? own.later.alt : alt0; } }); }
    if (SC && own.grows) SC.grows = own.grows;
    else if (SC) { SC.work = true; SC.draw = function (grew) { var l = grew ? lineOf(window.__ai) : ''; if (l && NOTE[NOTE.length - 1] !== l) NOTE.push(l);
        return '<div class="pv-note"><img src="/pics/case-note-paper.webp" alt=""><ol>' + NOTE.slice(-4).map(function (t, i, a) { return '<li' + (grew && l && i === a.length - 1 ? ' class="new"' : '') + '>' + t + '</li>'; }).join('') + '</ol></div>'; }; }
    /* MON-GR 2026-12-22: the words are the task, so on a wide screen the task gets the wider column (the sort bins and Check stay on the
       1366 x 768 screen) and 'tap every' cards are a little smaller; a phone keeps the stage's sizes (the note in the scene stays readable) */
    if (SC && !own.grows) document.head.insertAdjacentHTML('beforeend', '<style>@media (min-width:1000px) and (orientation:landscape){.pv-sc .pv-scwrap{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}}.fagrid{gap:8px;margin:8px auto}.facard{font-size:22px;padding:10px 14px}</style>');
    window.addEventListener('DOMContentLoaded', function () { PV.run({ id: C.id, lean: !!C.short, shufPicks: C.shufPicks !== false, /* MONDAY 2026-12-22: every grammar lesson shuffles its choices (MISTAKES 3c in 40 lessons); a unit sets shufPicks: false to keep an order */ skill: C.skill, builds: C.builds, game: C.game, grower: C.grower || { label: 'Sentence wall', slots: 40 }, photos: C.photos || [], guide: C.guide, screens: S,
      /* the scene (above: every lesson, GR-FIX; GR-BUILD made it first, opt-in, on g5-15); C.look = { why } where a scene does not fit */
      scene: SC || undefined, look: C.look }); });
  };
})();
