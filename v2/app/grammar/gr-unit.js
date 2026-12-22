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
  /* SCENE (seat Z-GRAM-S1 2026-12-22, rule S1: LESSON-STAGE.md section 0). The lesson's story picture stays the middle of every screen,
     and a row of cards (books in Reading) grows in it with each first-try right answer. A choice question that has a sentence (it.show) is played ON
     the scene: the sentence sits on a board in the picture, and he moves the right piece into it (into the blank ___, onto the end of
     the sentence, or as a tag under it), or he taps the word in the sentence itself when every choice is a word of it. Same content,
     same answers, same order; only where and how he does it changes. A choice question with no sentence stays a row of choices. */
  var ON = false;
  var esc = function (t) { return String(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  var WCH = "A-Za-z'\u2019";
  var actFor = function (o) {
    if (!ON || o.kind !== 'pick' || o.noAct || !strip(o.show || '').trim() || !Array.isArray(o.opts) || o.opts.some(function (x) { return typeof x !== 'string'; })) return o;
    o.act = true; o.drawn = 1;
    o.draw = function (sc, head, finish, quiet) { drawPick(o, sc, head, finish, quiet); };
    o.auto = function (wrong) { var k = wrong ? (o.right + 1) % o.opts.length : o.right, b = document.querySelector('[data-grp="' + k + '"]'); if (b) b.click(); };
    return o; };
  /* MISTAKES 3c (seat Z-GRAM-S1): the choices of a choice question come in a new order each time it is asked (as L.shufPicks does in math),
     so the right one never stands in one place; it.keep keeps the order */
  var mix = function (o) { if (o.kind !== 'pick' || o.keep || o._sh || !Array.isArray(o.opts) || o.opts.length < 3) return o;
    var po = PV.shuf(o.opts.map(function (x, j) { return j; })); o.right = po.indexOf(o.right); o.opts = po.map(function (j) { return o.opts[j]; }); o._sh = true; return o; };
  var copy = function (it) { var o = JSON.parse(JSON.stringify(it)); delete o.tiles; delete o.want; return actFor(mix(o)); };
  /* the act: a board on the scene with the sentence; the pieces in the tray under the line (or the words of the sentence itself) */
  var drawPick = function (it, sc, head, finish, quiet) {
    var opts = it.opts.map(strip), show = String(it.show).replace(/<p class="spsent">|<\/p>/g, ' ').trim(), txt = strip(show);
    var marks = opts.every(function (x) { return /^[.?!,;:]$/.test(x); });
    var once = function (x) { return (txt.match(new RegExp('(^|[^' + WCH + '])' + esc(x) + '(?![' + WCH + '])', 'g')) || []).length === 1; };
    /* every choice is one word that is in the sentence once: he taps it there */
    var inSent = !marks && !/_{2,}/.test(txt) && opts.every(function (x) { return new RegExp('^[' + WCH + ']+$').test(x) && once(x); });
    var slot = '<span class="grslot' + (marks ? ' mk' : '') + '" id="grslot">&nbsp;</span>', board;
    if (inSent) { board = show; opts.forEach(function (x, i) {   /* wrap the word in the text, never inside a tag */
        board = board.replace(new RegExp('(^|>|[^' + WCH + '<])(' + esc(x) + ')(?![' + WCH + '])(?![^<]*>)'), function (m, a, w) { return a + '<button class="grw" data-grp="' + i + '">' + w + '</button>'; }); }); }
    else if (/_{2,}/.test(show)) board = show.replace(/_{2,}/, slot);
    else if (marks) board = show.replace(/([^\s>]+)\s*(<\/b>)?\s*$/, function (m, w, b) { return '<span style="white-space:nowrap">' + w + slot + '</span>' + (b || ''); });   /* the mark's place sits right after the last word */
    else board = show + '<div class="grtag">' + slot + '</div>';
    var order = PV.shuf(opts.map(function (_, i) { return i; }));   /* the right piece is never always in one place */
    PV.show(sc, head + STAGE.say(it.say) + (inSent ? '' : '<div class="grtray">' + order.map(function (i) {
      return '<button class="grpc' + (marks ? ' mk' : '') + '" data-grp="' + i + '">' + it.opts[i] + '</button>'; }).join('') + '</div>'));
    var html = '<div class="grboard' + (txt.length > 90 ? ' long' : '') + '">' + board + '</div>', host = document.getElementById('pvspots');
    if (host) { host.innerHTML = html; var w = document.getElementById('pvsc'); if (w) w.classList.add('asking'); }
    else { var nav = document.getElementById('nav'); if (nav) nav.insertAdjacentHTML('beforebegin', '<div class="grsolo">' + html + '</div>'); }
    var done = false;
    PV.$$('[data-grp]').forEach(function (b) { b.onclick = function () { if (done) return; done = true; var i = +b.dataset.grp, ok = i === it.right, s = document.getElementById('grslot');
      if (s) { s.innerHTML = it.opts[i]; s.classList.add('full'); b.classList.add('used'); } else b.classList.add('lit');
      if (!quiet) (s || b).classList.add(ok ? 'ok' : 'no');
      finish(ok, i, s || b, it.why); }; });
  };
  var CSS = '.pv-scene{container-type:inline-size}' +
    '.grboard{position:absolute;left:4%;right:4%;bottom:22%;background:rgba(255,251,240,.95);border-radius:16px;padding:10px 14px;box-shadow:0 4px 14px rgba(0,0,0,.25);text-align:center;font-size:clamp(19px,4cqw,32px);line-height:1.45;color:#2a2a2a}' +
    '.grboard.long{font-size:clamp(17px,3.2cqw,26px)}.grsolo .grboard{position:relative;left:0;right:0;top:0;margin:8px auto;max-width:720px;font-size:24px}' +
    '.grslot{display:inline-block;min-width:2.6em;min-height:1.25em;line-height:1.2;margin:0 .15em;border:3px dashed #b5651d;background:#fff;padding:0 .25em;border-radius:8px;font-weight:800;vertical-align:middle}.grslot.mk{min-width:1.2em;font-size:1.3em}' +
    '.grslot.full{border-style:solid;background:#fff3c4;animation:grpop .35s ease-out}.grslot.ok{background:#d6f5d6;border-color:#2e8b3e}.grslot.no{background:#fbd9d3;border-color:#c0392b}' +
    '.grtag{margin-top:.35em}.grtag .grslot{min-width:6em}' +
    '.grw{font:inherit;font-weight:800;color:#1d4f8a;background:#fff;border:3px solid #9cc0e8;border-radius:10px;padding:0 .2em;margin:0 .05em;cursor:pointer;line-height:1.25}.grw.lit{background:#fff3c4}.grw.lit.ok{background:#d6f5d6;border-color:#2e8b3e}.grw.lit.no{background:#fbd9d3;border-color:#c0392b}' +
    '.grtray{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:12px 0}.grpc{font:inherit;font-size:24px;font-weight:800;min-height:56px;min-width:64px;padding:8px 16px;background:#fffaf0;border:3px solid #b5651d;border-bottom-width:6px;border-radius:14px;cursor:pointer;color:#3a2400}' +
    '.grpc.mk{font-size:40px;min-width:76px;line-height:1}.grpc.used{opacity:.3}@keyframes grpop{0%{transform:scale(1.5)}100%{transform:scale(1)}}' +
    '@media (max-width:700px){.grpc{font-size:20px;min-height:50px}.grpc.mk{font-size:34px}}';
  /* draw from a pool without repeats until it runs out */
  var bag = function (pool) { var left = []; return function () { if (!left.length) left = PV.shuf(pool.map(function (_, i) { return i; })); return copy(pool[left.pop()]); }; };

  window.GRU = function (C) {
    /* C.alt = { 'Eli and Shmuli sold plums.': ['Shmuli and Eli sold plums.'] }: other right orders for a built sentence */
    (function walk(o) { if (!o || typeof o !== 'object') return; if (o.kind === 'wbuild' && C.alt && C.alt[o.n]) o.alt = (o.alt || []).concat(C.alt[o.n]); if (o.kind === 'wbuild' && C.alt2 && C.alt2[o.n]) o.alt = (o.alt || []).concat(C.alt2[o.n]);   /* alt2: other right orders found by CHECK2 (docs/v2-all/program/tworight.js) */ for (var k in o) if (k !== 'alt') walk(o[k]); })(C);
    /* SCENE: C.scene = { pic, alt } (a unit's own picture), else the lesson's story picture (C.hook.pic); C.scene === false: none */
    ON = C.scene !== false; var SCN = null;
    if (ON) { var rd = /^rd-/.test(C.id) || /\/reading\//.test(location.pathname), at = [];
      for (var a = 0; a < 24; a++) at.push([5 + (a % 12) * 8.2, 92 - Math.floor(a / 12) * 9]);   /* two rows of 12 along the bottom: a card (a book in Reading) for each first-try right answer */
      SCN = { pic: (C.scene && C.scene.pic) || C.hook.pic, alt: (C.scene && C.scene.alt) || C.hook.alt, off: /^done$/,
        grows: { pieces: [rd ? '/pics/ws1-piece-reads.webp' : '/pics/ws6-cut-card.webp'], size: 7, n: 24, at: at } };
      if (!document.getElementById('grcss')) { var cs = document.createElement('style'); cs.id = 'grcss'; cs.textContent = CSS; (document.head || document.documentElement).appendChild(cs); } }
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
    C.teach.forEach(function (t, i) { S.push({ id: 'teach' + (i + 1), sec: 'learn', label: 'Learn: ' + t.label, run: function (sc) {
      var tk = t.text.match(t.marks ? /[A-Za-z0-9'\u2019]+(?:-[A-Za-z0-9]+)*|[.?!,;:\u201c\u201d\u2014()]/g : /[A-Za-z0-9'\u2019]+|[.?!,;:\u201c\u201d]/g), k = 0;   /* teach cards keep ; : and quote marks (3L4, g6-37, g6-38); t.marks: also twenty-one as one word, dashes and ( ) (g6-39); builds still use PV.WTOK */
      var gs = tk.map(function (w, j) { return '<span class="gw' + (/^[.?!,;:\u201d)\u2014]$/.test(w) ? ' gp' : '') + '" data-gi="' + j + '"' + (/^[\u201c(\u2014]$/.test(w) ? ' style="padding-right:1px;margin-right:-4px"' : '') + '>' + w + '</span>'; }).join(' ').replace(/ (<span class="gw gp" data-gi="\d+"[^>]*>[.?!,;:\u201d)\u2014]<)/g, '$1').replace(/([\u201c(\u2014]<\/span>) /g, '$1');   /* an opening quote mark sits right before its word */   /* a mark sits right after its word (FIX3-B review: no gap) */
      /* rule 14 (FIX3): with t.vs (the sentence it is compared with), the two sit side by side, numbered, the same size; the steps mark the second */
      PV.show(sc, STAGE.say(t.title) + (t.vs ? '<div class="hpair"><div class="hpc"><p class="gsent"><span class="hpn">1</span>' + t.vs + '</p></div><div class="hpvs" aria-hidden="true">⇄</div><div class="hpc"><p class="gsent"><span class="hpn">2</span>' + gs + '</p></div></div>' : '<p class="gsent">' + gs + '</p>') + '<ul class="steps">' + t.steps.map(function (s) { return '<li>' + s[0] + '</li>'; }).join('') + '</ul>');
      var more = function () { var s = t.steps[k]; (s[1] || []).forEach(function (j) { var g = PV.$$('.gw')[j]; if (g) g.classList.add(s[2] || 'hA'); });
        var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); } k++;
        if (k < t.steps.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint"><span>The point</span>' + t.end + '</div>'); else PV.fb('ok', t.end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the point in its own box */
      PV.next('Show me', more);
    } }); });
    C.we.forEach(function (it, i) { S.push({ id: 'we' + (i + 1), sec: 'together', label: it.kind === 'who' ? 'Together · Who\'s right?' : 'Together', run: function (sc) {
      if (it.hint) PV.nextHint = [it.hint, i > 0]; var c = copy(it); delete c.hint; PV.ask(sc, c, 'learn', PV.go); } }); });
    var L = [C.L1, C.L2, C.L3].map(bag);
    S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, C.levels.map(function (nm, j) { return { name: nm, n: C.per || 4, gen: L[j] }; }), PV.go); } });   /* C.per (3L4, backward-safe): items per level; Level 6 uses 5, so the ladder is 15 (RULES AIM FOR, Grades 6-8) */
    /* THE BIG MOMENT: a boy's note; each step fixes one line, and the fixed lines are what he made */
    S.push({ id: 'big', sec: 'build', label: C.big.label, run: function (sc) {
      var note = '<div class="story">' + (ON ? '' : '<img src="' + C.big.pic + '" alt="' + C.big.alt + '">') + '<div>'   /* with the scene on, the note goes on the board (no second picture) */ + C.big.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div>';
      var steps = C.big.steps.map(function (st, i) { st = copy(st); if (!st.show && st.from) st.show = '<p class="spsent">The note says: <b>' + st.from + '</b></p>'; if (!i) st.show = note + (st.show || ''); return st; });
      seq(sc, steps, C.big.label, '#b5651d', PV.go, function (st, i, ans) { if (st.to) PV.log.product.push({ from: st.from, to: st.to === '*' ? (typeof ans === 'string' ? ans : st.n) : st.to }); });   /* to: '*' = his own line, as he built it */
    } });
    S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
      var o = C.oops, oo = PV.shuf(o.opts.map(function (_, i) { return i; })), oR = oo.indexOf(o.right);   /* MISTAKES 3c: the right reason was always first in every lesson; shuffle the choices each time */
      PV.ask(sc, { kind: 'pick', say: o.say, show: '<div class="story"><img src="' + (CAST[o.who] || CAST.Dovid) + '" alt="' + o.who + '"><div><p>' + o.wrote + '</p></div></div>', opts: oo.map(function (i) { return o.opts[i]; }), right: oR, n: strip(o.opts[o.right]), why: o.why, pay: o.pay }, 'learn', function () {
        var fx = copy(o.fix); if (!fx.show) fx.show = '<p class="spsent">' + o.wrote + '</p>'; PV.ask(sc, fx, 'learn', PV.go); });
    } });
    S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) { var m = C.mixed; seq(sc, [L[1](), m[0], L[2](), m[1], m[2]], 'Mixed review', '#2c6aad', PV.go); } });   /* today's skill twice, earlier lessons three times (review 1) */
    var stars = 1, ck = PV.shuf(C.check.map(function (_, i) { return i; })), set = 0;
    var checkSet = function () { var a = ck.slice((set % 2) * 6, (set % 2) * 6 + 6); set++; return a.map(function (i) { var c = copy(C.check[i]); delete c.hint; return c; }); };
    S.push({ id: 'check', sec: 'check', label: 'Check', run: function (sc) {
      PV.show(sc, STAGE.say('Now the <em>check</em>. No hints.') + '<p style="font-size:22px">6 questions. Get 5 right to pass.</p>');
      PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
    } });
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      PV.show(sc, STAGE.say(C.done.say) + '<div class="donepic"><img src="' + C.done.pic + '" alt="' + C.done.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
        '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>' + C.done.made + '</b></p><div class="product">' +
        PV.log.product.map(function (o) { return '<div class="slip">' + (o.from ? '<s>' + o.from + '</s>' : '') + '<b>' + o.to + '</b></div>'; }).join('') + '</div>' +
        '<div class="home">🏠 <b>At home:</b> ' + C.done.home + '</div>');
      window.__pv.done = true;
    } });
    window.addEventListener('DOMContentLoaded', function () { PV.run({ id: C.id, shufPicks: !!C.shufPicks, skill: C.skill, builds: C.builds, game: C.game, grower: C.grower || { label: 'Sentence wall', slots: 40 }, photos: C.photos || [], guide: C.guide, screens: S, scene: SCN || undefined }); });
  };
})();
