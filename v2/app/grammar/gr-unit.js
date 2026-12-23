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
  var copy = function (it) { var o = JSON.parse(JSON.stringify(it)); delete o.tiles; delete o.want; return o; };
  /* draw from a pool without repeats until it runs out */
  var bag = function (pool) { var left = []; return function () { if (!left.length) left = PV.shuf(pool.map(function (_, i) { return i; })); return copy(pool[left.pop()]); }; };

  /* where the notes he earns are pinned on the scene: two rows along the top, a little turned, like notes on a board */
  var NOTES = []; for (var ni = 0; ni < 40; ni++) NOTES.push([5 + (ni % 20) * 4.7, ni < 20 ? 6 : 15, ((ni * 37) % 13) - 6]);   /* 40, as the Sentence wall counts */
  /* NO VOICE CUT OFF (CORE GR-A): a scene question says its line (the title) and then, a moment later, the whole question with its sentence.
     When the second line starts with the first while the first is still being said, the voice goes on with the rest instead of starting over. */
  if (window.STAGE && !STAGE.__grsay) { STAGE.__grsay = true; var sp1 = STAGE.speak, said = '', saidAt = 0;
    var clean = function (t) { return String(t || '').replace(/<sup>(\d+)<\/sup>/g, ' to the power of $1').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); };
    STAGE.speak = function (t) { var c = clean(t), busy = window.speechSynthesis && speechSynthesis.speaking;
      if (said && busy && Date.now() - saidAt < 3000 && c.length > said.length && c.indexOf(said) === 0 && !STAGE.mute) {
        var rest = c.slice(said.length).trim(); said = c; saidAt = Date.now(); STAGE.lastSpoken = c;
        try { var u = new SpeechSynthesisUtterance(rest); u.rate = 0.92; var vs = speechSynthesis.getVoices(), v = vs.find(function (v) { return /en-US/.test(v.lang) && /Google|Natural|Male/.test(v.name); }) || vs.find(function (v) { return /^en/.test(v.lang); });
          if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {}   /* queued after the line being said: no cancel */
        return; }
      said = c; saidAt = Date.now(); return sp1.apply(STAGE, arguments); }; }
  var css = document.createElement('style'); css.textContent =
    '.gr-sc .pv-onsc{background:url(/pics/game-e4-note.webp) center/100% 100% no-repeat;padding:4.5% 7% 2.5%;box-sizing:border-box;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35))}' +   /* the note (art game-e4-note) he writes on */
    '.gr-sc .pv-scene{container-type:inline-size}.gr-sc .grwords .pv-spot{aspect-ratio:auto;height:auto;border:0;background:transparent;box-shadow:none;border-radius:6px;padding:0}' +
    '.gr-sc .grwords .pv-spot b{font:800 3.1cqw/1.15 inherit;color:#2a1a08;background:transparent;padding:0 1px;white-space:nowrap}.gr-sc .grwords .pv-spot:hover b,.gr-sc .grwords .pv-spot:focus b{background:#ffe7a0}' +
    '.gr-sc .grwords .pv-spot.picked b{background:#ffd23c}.gr-sc .grnotebg{padding:0}' +
    '.gr-sc .grlines .pv-spot b{font-size:2.7cqw;white-space:normal;display:block;text-align:center}' +
    '.gr-sc .pv-onsc .spbox{box-shadow:none}.gr-sc .pv-onsc .spbox.chunk.given{background:transparent;border-color:transparent;color:#2a1a08}' +
    '.gr-sc .grnote p{margin:0 0 2px;font-size:clamp(12px,1.4vw,18px);line-height:1.25;color:#2a1a08;font-weight:700;text-align:left}.gr-sc .grnote{display:block;padding-left:clamp(26px,5vw,56px);padding-right:clamp(22px,4vw,46px)}' +
    '.gr-sc .pv-onsc .spboxes{flex-wrap:wrap;justify-content:center;gap:6px}' +
    '.gr-sc .pv-onsc .spbox.chunk{height:auto;min-height:clamp(40px,5.5vw,62px);max-width:100%;white-space:normal;line-height:1.15;padding:6px 12px;font-size:clamp(16px,2vw,26px);background:#fffaf0;color:#2a1a08;text-align:center}' +
    '.gr-sc .pv-sc .story{padding:8px 14px;margin:4px 0}.gr-sc .pv-sc .story p{font-size:19px;margin:2px 0}' +
    '.gr-sc .pv-onsc .spbox.chunk:not(.given):not(.on){border-style:dashed;min-width:clamp(90px,14vw,180px)}' +
    '.gr-sc .sptile.chunk{height:auto;min-height:46px;max-width:100%;white-space:normal;line-height:1.2;padding:6px 14px;font-size:clamp(17px,1.6vw,22px);box-shadow:0 4px 0 #a8770c}' +
    '.gr-sc .pv-sponsc .sptiles{gap:8px;margin:6px 0}.gr-sc .pv-sponsc .spsent{font-size:20px;margin:4px 0}.gr-sc .pv-sponsc .sphear .trade{font-size:16px;padding:5px 12px}' +   /* Hear it (the whole question with its sentence) stays, small */
    '@media (max-width:600px){.gr-sc .pv-sponsc .sptile.chunk{font-size:17px;min-height:40px;padding:5px 10px}}';
  (document.head || document.documentElement).appendChild(css);
  window.GRU = function (C) {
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
    var wordsOf = function (t) { return (String(t).toLowerCase().match(/[a-z'\u2019]+/g) || []); };
    var same = function (a, b) { var A = wordsOf(a), B = wordsOf(b), n = A.filter(function (w) { return B.indexOf(w) >= 0; }).length; return A.length && n / A.length >= 0.6; };
    var once = function (w, t) { return wordsOf(t).filter(function (x) { return x === w.toLowerCase(); }).length === 1; };
    /* TAP THE WORD ON THE NOTE (review 2): the sentence is written on the note in the picture, word by word; he taps the one that answers.
       The engine's 'scene' kind (a place to tap); the note itself is drawn under the words (keepDraw). */
    var wordTap = function (it, st, R) {
      var ws = st.split(/\s+/), lines = [[]], len = 0, MAX = 30;
      ws.forEach(function (w) { if (len && len + w.length > MAX) { lines.push([]); len = 0; } lines[lines.length - 1].push(w); len += w.length + 1; });
      var at = SCN.at, lh = 9, top = at.y - (lines.length - 1) * lh / 2, spots = [], ans = -1, CW = 1.75;
      lines.forEach(function (ln, li) { var tot = ln.reduce(function (a, w) { return a + w.length * CW + 2.2; }, 0), x = at.x - tot / 2;
        ln.forEach(function (w) { var wd = w.length * CW + 2.2, bare = w.replace(/[^A-Za-z'\u2019-]/g, '');
          if (bare.toLowerCase() === R.toLowerCase()) ans = spots.length;
          spots.push({ x: x + wd / 2, y: top + li * lh, w: wd, label: w }); x += wd; }); });
      var h = lines.length * lh + 12, note = '<div class="pv-onsc grnote grnotebg" style="left:' + at.x + '%;top:' + at.y + '%;width:' + at.w + '%;height:' + h + '%"></div>';
      return Object.assign({}, it, { kind: 'scene', spots: spots, ans: ans, act: true, show: '', opts: undefined, right: undefined, say: it.say + ' Tap it on the note.', n: R,
        keepDraw: function () { var hst = document.getElementById('pvspots'); if (hst && !hst.querySelector('.grnotebg')) hst.insertAdjacentHTML('afterbegin', note); var sc0 = document.getElementById('pvsc'); if (sc0) sc0.classList.add('grwords'); } }); };
    var lineTap = function (it) {
      var ord = it.keep ? it.opts.map(function (_, i) { return i; }) : PV.shuf(it.opts.map(function (_, i) { return i; })), at = SCN.at, lh = 10, top = Math.min(at.y, 88 - (ord.length - 1) * lh) - (ord.length - 1) * lh / 2;
      var spots = ord.map(function (i, k) { return { x: at.x, y: top + k * lh, w: at.w - 16, label: strip(it.opts[i]) }; }), h = ord.length * lh + 12;
      var note = '<div class="pv-onsc grnote grnotebg" style="left:' + at.x + '%;top:' + (top + (ord.length - 1) * lh / 2) + '%;width:' + at.w + '%;height:' + h + '%"></div>';
      return Object.assign({}, it, { kind: 'scene', spots: spots, ans: ord.indexOf(it.right), act: true, opts: undefined, right: undefined, say: it.say + ' Tap it on the note.', n: strip(it.opts[it.right]),
        keepDraw: function () { var hst = document.getElementById('pvspots'); if (hst && !hst.querySelector('.grnotebg')) hst.insertAdjacentHTML('afterbegin', note); var sc0 = document.getElementById('pvsc'); if (sc0) sc0.classList.add('grwords', 'grlines'); } }); };
    var onScene = function (it) { if (SCN && it && it.kind === 'sort' && !it.places && it.bins.length <= 3) {   /* the piles are places on the picture: the cards go onto the scene */
        var nb = it.bins.length; it.places = it.bins.map(function (_, j) { return { x: (j + 0.5) * 100 / nb, y: 74, w: 94 / nb - 2, h: 34 }; }); return it; }
      if (!SCN || !it || it.kind !== 'pick') return it;
      var show = String(it.show || ''), r = it.opts[it.right], gm = /_{3,}/.exec(show), o;
      if (gm) {   /* the sentence with its gap goes on the note; the word he chooses goes into the gap */
        var inner = show.replace(/^<p class="spsent">([\s\S]*)<\/p>$/, '$1'), cut = inner.split(/_{3,}/), pre = strip(cut[0]), post = strip(cut.slice(1).join(' '));
        var clue = []; var noClue = function (t) { return t.replace(/\s*\(([^)]*)\)\s*/g, function (m, c) { clue.push(c); return ' '; }); };   /* a clue in brackets, (one boy), goes in the task, not on the note */
        pre = noClue(pre); post = noClue(post);
        var parts = [], gap = []; if (pre.trim()) parts.push(pre.trim()); gap.push(parts.length); parts.push(strip(r)); if (post.trim()) parts.push(post.trim());
        o = { parts: parts, gap: gap, n: parts.join(''), tiles: PV.shuf(it.opts.map(strip)), show: clue.length ? '<p class="spsent">(' + clue.join(', ') + ')</p>' : '' };   /* a word for a gap has no order to keep: always shuffled (g4-9 kept 'is' first) */
        o.hear = strip(it.say) + ' ' + strip(inner).replace(/_{3,}/, 'blank'); }
      else {
        var tiles = it.keep ? it.opts.map(strip) : PV.shuf(it.opts.map(strip)),   /* it.keep: an order that means something (Yes / No, A run-on / A fragment / Written right) */
          st = strip(show).trim(), R = strip(r), to = it.to && it.to !== '*' ? strip(it.to).replace(/^\d+\.\s*/, '') : '',   /* '1. ' numbers a line of the note */
          k = to ? to.indexOf(R) : -1, sent = /[.?!]$/.test(R) && R.split(' ').length >= 3, tail;
        if (to === R && (it.from || st)) o = { parts: [R], fix: { at: 0, put: strip(it.from || st) }, show: '', mode: 'fix' };   /* the big moment: the old line is on the note; he takes it off and puts the right one in */
        else if (to && k >= 0) { var pp = [], gp = []; if (to.slice(0, k).trim()) pp.push(to.slice(0, k).trim()); gp.push(pp.length); pp.push(R); if (to.slice(k + R.length).trim()) pp.push(to.slice(k + R.length).trim());
          o = { parts: pp, gap: gp, show: show };   /* the new line is on the note with its gap; the old line stays in the task ("The note says ...") */ }
        else if (st && st.length <= 140 && sent && same(R, st)) o = { parts: [R], fix: { at: 0, put: st }, show: '<p class="spsent" style="font-size:17px;color:#7a5a2a">Old line: <s>' + st + '</s></p>', mode: 'fix' };   /* only the same sentence, written right (review 2: never a reason in place of the line) */
        else if (st && st.length <= 140 && /^[A-Za-z'\u2019-]+$/.test(R) && once(R, st)) return wordTap(it, st, R);   /* "Which word is ...?": he taps the word in the sentence on the note */   /* a sentence to fix: it is written on the note; he takes it off and puts the right one in */
        else if (st && st.length <= 140 && R.length <= 40) o = { parts: [st, R], gap: [1], show: '' };   /* the sentence is on the note; his answer goes on the note beside it */
        else if (!st && it.opts.every(function (x) { var t = strip(x); return /[.?!]$/.test(t) && t.length <= 60; })) return lineTap(it);   /* versions of a sentence: all written on the note; he taps the one that is right */
        else return it;   /* nothing to write on the note: a plain choice, off the scene (review 2) */
        o.tiles = tiles; o.n = o.parts ? o.parts.join('') : R; tail = o.parts ? ' ' + (o.fix ? o.fix.put : o.parts.map(function (x, j) { return o.gap && o.gap.indexOf(j) >= 0 ? 'blank' : x; }).join(' ')) : (st ? ' ' + st : '');
        o.hear = strip(it.say) + tail; }
      var say = it.say + (o.mode === 'fix' ? ' Tap the old line off the note. Put the right one in.' : ' Put it on the note.'); delete o.mode;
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
        '</div>' + (C.hook.point ? '<div class="hpoint"><span>The point</span>' + C.hook.point + '</div>' : ''));
      else PV.show(sc, STAGE.say(C.hook.title) + '<div class="scene"><img src="' + C.hook.pic + '" alt="' + C.hook.alt + '"><div class="side">' + C.hook.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div>');
      PV.next('Let\'s see');
    } });
    S.push({ id: 'hookb', sec: 'warm', label: C.hook.label, run: function (sc) { PV.ask(sc, cv(C.hookb), 'learn', PV.go); } });
    C.warm.forEach(function (it, i) { S.push({ id: 'review' + (i + 1), sec: 'warm', label: 'Warm-up: ' + C.builds.split(':')[0], run: function (sc) { PV.ask(sc, cv(it), 'learn', PV.go, { head: H(['From the lesson before', '#8a5cc2']) }); } }); });
    /* WATCH ME: the sentence stays on screen; each "Show me" lights up a part and says the rule for it */
    C.teach.forEach(function (t, i) { S.push({ id: 'teach' + (i + 1), sec: 'learn', label: 'Learn: ' + t.label, run: function (sc) {
      var tk = t.text.match(t.marks ? /[A-Za-z0-9'\u2019]+(?:-[A-Za-z0-9]+)*|[.?!,;:\u201c\u201d\u2014()]/g : /[A-Za-z0-9'\u2019]+|[.?!,;:\u201c\u201d]/g), k = 0;   /* teach cards keep ; : and quote marks (3L4, g6-37, g6-38); t.marks: also twenty-one as one word, dashes and ( ) (g6-39); builds still use PV.WTOK */
      var gs = tk.map(function (w, j) { return '<span class="gw' + (/^[.?!,;:\u201d)\u2014]$/.test(w) ? ' gp' : '') + '" data-gi="' + j + '"' + (/^[\u201c(\u2014]$/.test(w) ? ' style="padding-right:1px;margin-right:-4px"' : '') + '>' + w + '</span>'; }).join(' ').replace(/ (<span class="gw gp" data-gi="\d+"[^>]*>[.?!,;:\u201d)\u2014]<)/g, '$1').replace(/([\u201c(\u2014]<\/span>) /g, '$1');   /* an opening quote mark sits right before its word */   /* a mark sits right after its word (FIX3-B review: no gap) */
      /* rule 14 (FIX3): with t.vs (the sentence it is compared with), the two sit side by side, numbered, the same size; the steps mark the second */
      PV.show(sc, STAGE.say(t.title) + (t.vs ? '<div class="hpair"><div class="hpc"><p class="gsent"><span class="hpn">1</span>' + t.vs + '</p></div><div class="hpvs" aria-hidden="true">⇄</div><div class="hpc"><p class="gsent"><span class="hpn">2</span>' + gs + '</p></div></div>' : '<p class="gsent">' + gs + '</p>') + '<ul class="steps">' + t.steps.map(function (s) { return '<li>' + s[0] + '</li>'; }).join('') + '</ul>');
      var more = function () { var s = t.steps[k]; (s[1] || []).forEach(function (j) { var g = PV.$$('.gw')[j]; if (g) g.classList.add(s[2] || 'hA'); });
        var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); } k++;
        if (k < t.steps.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul && LEAN) { ul.insertAdjacentHTML('beforeend', '<li class="on"><b>' + t.end + '</b></li>'); STAGE.speak(t.end); } else if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint"><span>The point</span>' + t.end + '</div>'); else PV.fb('ok', t.end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the point in its own box */
      PV.next('Show me', more);
    } }); });
    C.we.forEach(function (it, i) { S.push({ id: 'we' + (i + 1), sec: 'together', label: it.kind === 'who' ? 'Together · Who\'s right?' : 'Together', run: function (sc) {
      if (it.hint) PV.nextHint = [it.hint, i > 0]; var c = cv(it); delete c.hint; PV.ask(sc, c, 'learn', PV.go); } }); });
    var L = [C.L1, C.L2, C.L3].map(bag);
    S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, C.levels.map(function (nm, j) { return { name: nm, n: C.per || 4, gen: function () { return onScene(L[j]()); } }; }), PV.go); } });   /* C.per (3L4, backward-safe): items per level; Level 6 uses 5, so the ladder is 15 (RULES AIM FOR, Grades 6-8) */
    /* THE BIG MOMENT: a boy's note; each step fixes one line, and the fixed lines are what he made */
    S.push({ id: 'big', sec: 'build', label: C.big.label, run: function (sc) {
      var note = '<div class="story"><img src="' + C.big.pic + '" alt="' + C.big.alt + '"><div>' + C.big.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div>';
      /* with a scene: the big moment's own picture (the boy and his note) is the scene for these steps, and each fixed line goes onto the note in it */
      if (SCN) { note = '<div class="story"><div><p>' + C.big.lines[0] + '</p></div></div>'; SCN.pic = C.big.pic; SCN.alt = C.big.alt; }   /* the note's words are on the note in the picture, not twice */
      var back = function () { home(); PV.go(); };
      var onNote = function () { var ls = PV.log.product.map(function (o) { return o.to; }); if (!ls.length) return '';   /* before he fixes a line, the note is the task itself (no second copy) */
        return '<div class="pv-onsc grnote" style="left:' + SCN.at.x + '%;top:' + Math.min(SCN.at.y, 72) + '%;width:' + SCN.at.w + '%">' + ls.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div>'; };   /* the lines he fixed so far, on the note in the picture */
      var steps = C.big.steps.map(function (st, i) { st = cv(st); if (SCN && st.kind !== 'spell' && st.kind !== 'sort') st.sceneHtml = onNote; if (!st.show && st.from && !st.fix) st.show = '<p class="spsent">The note says: <b>' + st.from + '</b></p>'; if (!i) st.show = note + (st.show || ''); return st; });
      seq(sc, steps, C.big.label, '#b5651d', back, function (st, i, ans) { if (st.to) PV.log.product.push({ from: st.from, to: st.to === '*' ? (typeof ans === 'string' ? ans : st.n) : st.to }); }, true);   /* to: '*' = his own line, as he built it */
    } });
    S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
      home();
      var o = C.oops, oo = PV.shuf(o.opts.map(function (_, i) { return i; })), oR = oo.indexOf(o.right);   /* MISTAKES 3c: the right reason was always first in every lesson; shuffle the choices each time */
      PV.ask(sc, { kind: 'pick', say: o.say, show: '<div class="story"><img src="' + (CAST[o.who] || CAST.Dovid) + '" alt="' + o.who + '"><div><p>' + o.wrote + '</p></div></div>', opts: oo.map(function (i) { return o.opts[i]; }), right: oR, n: strip(o.opts[o.right]), why: o.why, pay: o.pay }, 'learn', function () {
        var fx = cv(o.fix); if (!fx.show) fx.show = '<p class="spsent">' + o.wrote + '</p>'; PV.ask(sc, fx, 'learn', PV.go); });
    } });
    S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) { home(); var m = C.mixed; seq(sc, [L[1](), m[0], L[2](), m[1], m[2]], 'Mixed review', '#2c6aad', PV.go); } });   /* today's skill twice, earlier lessons three times (review 1) */
    var stars = 1, ck = PV.shuf(C.check.map(function (_, i) { return i; })), set = 0;
    var checkSet = function () { var a = ck.slice((set % 2) * 6, (set % 2) * 6 + 6); set++; return a.map(function (i) { var c = cv(C.check[i]); delete c.hint; return c; }); };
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
      N.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) { PV.show(sc, STAGE.say(C.today || C.skill)); PV.next('Let\'s start'); } });
      N = N.concat(S.filter(function (x) { return /^review/.test(x.id); }).slice(0, 2));
      th.forEach(function (t, i) { N.push(t); if (we[i]) N.push(we[i]); }); N = N.concat(we.slice(th.length));   /* each Watch me, then its Together */
      var TRY = [0, 1, 2].map(function (j) { return { name: 'Try it', n: 2, gen: function () { return onScene(L[j]()); } }; });
      N.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) { PV.ladder(sc, TRY, PV.go); } });
      N.push(byId('check')); S = N;
    }
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      home();
      PV.show(sc, STAGE.say(C.done.say) + '<div class="donepic">' + (SCN ? '<div class="pv-scene solo donesc"><img class="pv-scene-bg" src="' + SCN.pic + '" alt="' + SCN.alt + '"><div class="pv-grow" aria-hidden="true">' + PV.growHtml() + '</div></div>' : '<img src="' + C.done.pic + '" alt="' + C.done.alt + '">') + '<div>' + STAGE.finish(stars) + '</div></div>' +
        (LEAN ? '' : '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>' + C.done.made + '</b></p><div class="product">' +
        PV.log.product.map(function (o) { return '<div class="slip">' + (o.from ? '<s>' + o.from + '</s>' : '') + '<b>' + o.to + '</b></div>'; }).join('') + '</div>' +
        '<div class="home">🏠 <b>At home:</b> ' + C.done.home + '</div>'));
      window.__pv.done = true;
    } });
    window.addEventListener('DOMContentLoaded', function () { PV.run({ id: C.id, lean: LEAN, shufPicks: C.shufPicks !== false, scene: SCN || undefined, skill: C.skill, builds: C.builds, game: C.game, grower: C.grower || { label: 'Sentence wall', slots: 40 }, photos: C.photos || [], guide: C.guide, screens: S }); });
  };
})();
