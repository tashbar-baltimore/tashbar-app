/* v2/app/reading/rd-unit.js: the Reading lesson maker (seat RD-CORE, 2026-12-22). Loaded after ../grammar/gr-unit.js (its item
   helpers GR.tap/build/pick/who/sort stay as they are; seat GR-A owns that file). A reading page calls RDU({...}) with the same data
   it gave GRU, plus the story itself.

   WHY A READING MAKER (HoS 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b; LESSON-STAGE.md section 0, check S1):
   - Every reading page has a Word Tower level (games/half.js MAP), so the lesson only teaches and checks: Today, Warm-up, Watch me
     then Together for each way, a short try of 6, the check, Done. No big moment, no What went wrong?, no mixed review: the game
     practices and deepens.
   - The scene is the story itself: a storybook spread, the page's picture beside (phone: above) its words. The reading skill is done
     ON the page: he answers by tapping the sentence of the story that tells him (the Review Rooms' "say it with proof", decision 1 of
     2026-12-15). Every sentence he proves stays marked with a star on its page: that is what grows (scene.work), and Done shows the
     story with every sentence he proved.
   - A question whose answer is not written in one sentence (he must think it out: a message, a feeling, a guess with a reason) stays
     a choice; the page keeps those to at most one in three of the try and the check.

   Data, beyond GRU's: C.story = [{ text, pic, alt }] the story's pages in order (default: CH-style C.pages text with C.pics pictures);
   an item may carry proof: false (never a tap-the-sentence; e.g. two sentences both answer it), or also: [sentence index on its page]
   (another sentence that also answers it). C.lean: false keeps GRU's long shape (not used by any page). */
(function () {
  var strip = function (h) { return String(h == null ? '' : h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); };
  var norm = function (s) { return strip(s).toLowerCase().replace(/[\u201c\u201d"\u2018\u2019'.,!?:;\u2014()-]/g, ' ').replace(/\s+/g, ' ').trim(); };
  var sents = function (t) { t = strip(t); var m = t.match(/[^.!?]+[.!?]+[\u201d"]?(?=\s|$)/g) || [t]; var out = m.map(function (s) { return s.trim(); }).filter(Boolean);
    var rest = t.slice(m.join(' ').length).trim(); if (rest && norm(out.join(' ')) !== norm(t)) out.push(rest);
    return out.reduce(function (a, s) { if (a.length && /\b(Mr|Mrs|Dr)\.$/.test(a[a.length - 1])) a[a.length - 1] += ' ' + s; else a.push(s); return a; }, []); };   /* RD-NEWCHECK: 'Mr. Levy' stays one sentence */
  var copy = function (it) { return JSON.parse(JSON.stringify(it)); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  /* Which page and which sentence answer a choice question? null when the question is not a tap-the-sentence one. */
  var WORDQ = /\b(word|words|letter|mean|means|spell|fits|rhymes?|sound|capital|which kind)\b/i;
  function proofOf(it, story) {
    if (!it || it.kind !== 'pick' || it.proof === false || WORDQ.test(strip(it.say))) return null;
    var T = strip(it.show).replace(/^(Fix it|The note says):.*/, ''), A = strip(it.opts[it.right]), at = -1, text = '';
    if (T) { for (var p = 0; p < story.length; p++) if (norm(story[p].text).indexOf(norm(T)) >= 0) { at = p; break; }
      if (at < 0) { if (sents(T).length < 3) return null; text = T; } }
    else { for (p = 0; p < story.length; p++) if (sents(story[p].text).some(function (s) { return norm(s) === norm(A); })) { at = p; break; } if (at < 0) return null; }
    if (at >= 0) text = story[at].text;
    var ss = sents(text); if (ss.length < 3) return null;
    var bold = (String(it.why || '').match(/<b>([\s\S]*?)<\/b>/) || [])[1], E = norm(T ? (bold || A) : A);
    if (!E) return null;
    var has = function (s) { return (' ' + norm(s) + ' ').indexOf(' ' + E + ' ') >= 0; };   /* whole words: a one-word answer (black, Shmuli) counts only where it stands as a word */
    var hit = []; ss.forEach(function (s, i) { if (has(s) || (E.split(' ').length >= 4 && E.indexOf(norm(s)) >= 0)) hit.push(i); });
    if (hit.length !== 1) return null;
    return { page: at, text: text, ss: ss, right: hit[0], also: it.also || [] };
  }

  window.RDU_proofOf = proofOf; window.RDU_sents = sents; window.RDU_norm = norm; window.RDU_WORDQ = WORDQ;
  window.RDU = function (C) {
    var story = C.story || (C.pages || []).map(function (t, i) { return { text: t, pic: (C.pics || [])[i] || C.hook.pic, alt: (C.alts || [])[i] || C.hook.alt }; });
    var marks = {};   /* page index -> { sentence index: true }: the sentences he proved; they stay starred (what grows) */
    var curPic = C.hook.pic;
    var setPic = function (src, alt) { if (!src) return; curPic = src; if (PV.L && PV.L.scene) { PV.L.scene.pic = src; if (alt) PV.L.scene.alt = alt; } var im = document.querySelector('#pvsc .pv-scene-bg'); if (im && im.getAttribute('src') !== src) { im.src = src; if (alt) im.alt = alt; } };
    var pageHtml = function (P, tap) {
      return '<div class="rdpage" role="group" aria-label="The story">' + P.ss.map(function (s, i) { var on = P.page >= 0 && marks[P.page] && marks[P.page][i];
        return (tap ? '<button class="rds' + (on ? ' proved' : '') + '" data-rs="' + i + '">' : '<span class="rds' + (on ? ' proved' : '') + '">') + s + (tap ? '</button>' : '</span>'); }).join(' ') + '</div>';
    };
    /* the proof item, made fresh at ask time (functions do not survive a copy) */
    var proofItem = function (src, P, extra) {
      var why = src.why || ('It says: <b>' + P.ss[P.right] + '</b>');
      return Object.assign({ kind: 'proof', act: true, drawn: 1, say: src.say, n: P.ss[P.right], ansText: P.ss[P.right], why: why, short: strip(src.say) + ' / ' + strip(P.ss[P.right]), pay: src.pay, page: P.page,
        draw: function (sc, head, finish, quiet) {
          if (P.page >= 0) setPic(story[P.page].pic, story[P.page].alt); else if (C.checkStory && norm(P.text) === norm(C.checkStory.text)) setPic(C.checkStory.pic, C.checkStory.alt);   /* RD3-FIX: the check's new story shows its own picture */
          PV.show(sc, head + STAGE.say(src.say) + '<p class="rdtap">👆 Tap the sentence that tells you.</p>' + pageHtml(P, true));
          PV.$$('[data-rs]').forEach(function (b) { b.onclick = function () { if (b.closest('.rdpage').classList.contains('done')) return; b.closest('.rdpage').classList.add('done'); var i = +b.dataset.rs, ok = i === P.right || P.also.indexOf(i) >= 0;
            b.classList.add('pick'); if (ok && !quiet && P.page >= 0) { (marks[P.page] = marks[P.page] || {})[i] = true; b.classList.add('proved'); }
            if (!ok && !quiet) { var r = PV.$$('[data-rs]')[P.right]; if (r) r.classList.add('show'); }
            finish(ok, P.ss[i], b, why); }; });
        },
        auto: function (wrong) { var k = P.right; if (wrong) k = [0, 1, 2, 3, 4].filter(function (x) { return x !== P.right && P.also.indexOf(x) < 0 && x < P.ss.length; })[0]; var b = document.querySelector('[data-rs="' + k + '"]'); if (b) b.click(); }
      }, extra || {});
    };
    /* TAP THE ANSWER IN THE STORY: a who / where / when question whose answer stands in the text he is shown (Hop, in the yard,
       after lunch): he taps the answer word right where it stands. Words like the, in, on are never the answer. */
    var STOPW = /^(a|an|the|to|on|in|at|of|by|it|he|his|is|and|was|for|with|from|up|out)$/;
    var wordOf = function (it) {
      if (!it || it.kind !== 'pick' || it.proof === false || WORDQ.test(strip(it.say))) return null;
      var T = strip(it.show); if (!T || /^(Fix it|The note says):/.test(T)) return null;
      var key = norm(it.opts[it.right]).split(' ').filter(function (w) { return w && !STOPW.test(w); }), toks = T.split(/\s+/);
      if (!key.length || key.length > 3) return null;
      var has = function (w) { return toks.some(function (t) { return norm(t) === w; }); };
      if (!key.every(has)) return null;
      if (it.opts.some(function (o, i) { return i !== it.right && norm(o).split(' ').filter(function (w) { return w && !STOPW.test(w); }).every(has); })) return null;   /* a wrong choice also stands in the text whole: keep the choice */
      return { T: T, toks: toks, key: key };
    };
    var wordItem = function (src, W) {
      var why = src.why || ('It says: <b>' + strip(src.opts[src.right]) + '</b>');
      return { kind: 'proof', act: true, drawn: 1, say: src.say, n: strip(src.opts[src.right]), ansText: strip(src.opts[src.right]), why: why, short: strip(src.say) + ' / tap', pay: src.pay,
        draw: function (sc, head, finish, quiet) {
          if (freshQ(src)) setPic(C.checkStory.pic, C.checkStory.alt);   /* RD3-FIX: a word tap on the new story shows its picture too */
          PV.show(sc, head + STAGE.say(src.say) + '<p class="rdtap">👆 Tap the answer in the story.</p><div class="rdpage">' + W.toks.map(function (t, i) { return '<button class="rds rdw" data-rw="' + i + '">' + t + '</button>'; }).join(' ') + '</div>');
          PV.$$('[data-rw]').forEach(function (b) { b.onclick = function () { var pg = b.closest('.rdpage'); if (pg.classList.contains('done')) return; pg.classList.add('done');
            var ok = W.key.indexOf(norm(W.toks[+b.dataset.rw])) >= 0; b.classList.add('pick');
            if (!ok && !quiet) PV.$$('[data-rw]').forEach(function (x) { if (W.key.indexOf(norm(W.toks[+x.dataset.rw])) >= 0) x.classList.add('show'); });
            finish(ok, W.toks[+b.dataset.rw], b, why); }; });
        },
        auto: function (wrong) { var j = -1; W.toks.forEach(function (t, i) { var v = norm(t); if (j < 0 && v && (wrong ? W.key.indexOf(v) < 0 && !STOPW.test(v) : W.key.indexOf(v) >= 0)) j = i; }); var b = document.querySelector('[data-rw="' + j + '"]'); if (b) b.click(); } };
    };
    var make = function (it) { var P = proofOf(it, story); if (P) return proofItem(it, P); var W = wordOf(it); if (W) return wordItem(it, W); var c = copy(it); if (freshQ(it)) c.keepDraw = function () { setPic(C.checkStory.pic, C.checkStory.alt); }; return c; };   /* RD-NEWCHECK: a plain choice on the new story shows its picture */
    var isAct = function (it) { return !!proofOf(it, story) || !!wordOf(it) || /^(findall|sort|wbuild|build)$/.test(it.kind); };
    window.RDU_isAct = isAct;   /* for the count in the HANDOFF tools */

    var LEAN = C.lean !== false;
    if (!LEAN) { GRU(C); return; }
    var S = [], H = function (t, c) { return '<p style="margin:0 0 4px;font-weight:800;color:' + (c || '#2c6aad') + '">' + t + '</p>'; };
    /* Today: the story opens; the scene is its first page */
    S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
      setPic(C.hook.pic, C.hook.alt);
      PV.show(sc, STAGE.say(C.hook.title) + '<div class="rdhook">' + C.hook.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div>');
      PV.next('Let\'s read'); } });
    (C.warm || []).slice(0, 2).forEach(function (it, i) { S.push({ id: 'review' + (i + 1), sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, make(it), 'learn', PV.go, { head: H('From the lesson before', '#8a5cc2') }); } }); });
    /* Watch me (my turn: it plays by itself, one line at a time, the words light up), then Together right after it */
    var watch = function (sc, t) {
      var tk = t.text.match(/[A-Za-z0-9'\u2019]+|[.?!,;:\u201c\u201d]/g);
      var gs = tk.map(function (w, j) { return '<span class="gw' + (/^[.?!,;:\u201d]$/.test(w) ? ' gp' : '') + '" data-gi="' + j + '">' + w + '</span>'; }).join(' ').replace(/ (<span class="gw gp" data-gi="\d+">[.?!,;:\u201d]<)/g, '$1');
      PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(t.title) + '<p class="gsent">' + gs + '</p><ol class="demo" id="dmo"></ol>');
      var k = 0, step = function () { var ol = document.getElementById('dmo'); if (!ol) return;
        if (k >= t.steps.length) { ol.insertAdjacentHTML('beforeend', '<li><b>' + t.end + '</b></li>'); STAGE.speak(strip(t.end)); PV.next('Your turn! I will help', PV.go); return; }
        var s = t.steps[k]; (s[1] || []).forEach(function (j) { var g = PV.$$('.gw')[j]; if (g) g.classList.add(s[2] || 'hA'); });
        ol.insertAdjacentHTML('beforeend', '<li>' + s[0] + '</li>'); STAGE.speak(strip(s[0])); STAGE.tone([[560 + k * 40, .05, .08, 'triangle']]); k++; setTimeout(step, 2200); };
      setTimeout(step, 700);
    };
    var we = (C.we || []).slice();
    C.teach.forEach(function (t, i) {
      S.push({ id: 'teach' + (i + 1), sec: 'learn', label: 'Watch me', run: function (sc) { watch(sc, t); } });
      var mine = i === C.teach.length - 1 ? we.slice(i) : we.slice(i, i + 1);
      mine.forEach(function (it, j) { S.push({ id: 'we' + (i + 1) + (j ? String.fromCharCode(97 + j) : ''), sec: 'together', label: it.kind === 'who' ? 'Together · Who\'s right?' : 'Together', run: function (sc) {
        PV.nextHint = [it.hint || 'Read the story again. Find the words that answer it.', true]; var c = make(it); delete c.hint; PV.ask(sc, c, 'learn', PV.go); } }); });
    });
    /* Try it: 6, done on the story; the acts first, a choice at most one in three */
    var pool = [].concat(C.L1 || [], C.L2 || [], C.L3 || []), acts = pool.filter(isAct), rest = pool.filter(function (x) { return !isAct(x); });
    var seenTry = [], tbag = [], tryGen = function (k) { if (!tbag.length) { var a = shuf(acts), r = shuf(rest); tbag = []; for (var q = 0; q < 6; q++) tbag.push((q % 3 === 2 && r.length) ? r.pop() : (a.pop() || r.pop())); tbag.reverse(); } var x = tbag.pop(); seenTry.push(x); return make(x); };
    S.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) { PV.ladder(sc, [{ name: 'Try it', n: C.tryN || 6, gen: tryGen }], PV.go); } });
    /* the check: 6, pass at 5, a second set of 6 on a fail; each set at most 2 choices */
    var CA = C.check.filter(isAct), CR = C.check.filter(function (x) { return !isAct(x); }), set = 0, sets = null;
    /* the check's taps: its own, then the lesson's story questions he did not meet in his Try (fresh to him, no hints) */
    /* RD3-FIX 2026-12-22 (teaching gate, Meir's r7-2 review: "a check on a new story"): a page may give C.checkStory = { title, text, pic, alt }.
       Then each check set of 6 is mostly questions on that new story (C.check items whose show is its text), 1 review question on the
       lesson's own story (the other C.check items) at place 4, and any non-tap check items at places 2 and 5, and the Try's leftover questions are not used. Pages without it are unchanged. */
    var freshQ = function (x) { return !!C.checkStory && norm(x.show) === norm(C.checkStory.text); };
    if (C.checkStory) var mkSets = function () { var fr = shuf(CA.filter(freshQ)), od = shuf(CA.filter(function (x) { return !freshQ(x); })), r = shuf(CR), out = [[], []];
      [0, 1].forEach(function (s) { for (var q = 0; q < 6; q++) { var useR = (q === 2 || q === 5) && r.length; out[s].push(useR ? r.pop() : (q === 4 && od.length) ? od.pop() : (fr.pop() || od.pop() || r.pop() || C.check[q])); } out[s] = shuf(out[s]); }); return out; };
    else var mkSets = function () { var a = shuf(acts.filter(function (x) { return seenTry.indexOf(x) < 0; })).concat(shuf(CA)), r = shuf(CR), out = [[], []];
      [0, 1].forEach(function (s) { for (var q = 0; q < 6; q++) { var useR = (q === 2 || q === 5) && r.length; out[s].push(useR ? r.pop() : (a.pop() || r.pop() || C.check[q])); } out[s] = shuf(out[s]); }); return out; };
    var checkSet = function () { if (!sets || set % 2 === 0) sets = mkSets(); var s = sets[set % 2]; set++; return s.map(function (it) { var c = make(it); delete c.hint; return c; }); };
    var stars = 1;
    S.push({ id: 'check', sec: 'check', label: 'Check', run: function (sc) {
      if (C.checkStory) setPic(C.checkStory.pic, C.checkStory.alt);
      PV.show(sc, STAGE.say('Now the <em>check</em>. No hints.') + (C.checkStory ? '<p style="font-size:22px">A new story: <b>' + C.checkStory.title + '</b>.</p>' : '') + '<p style="font-size:22px">6 questions. Get 5 right to pass.</p>');
      PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); }); } });
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      var got = Object.keys(marks).map(Number).sort(function (a, b) { return a - b; });
      PV.show(sc, STAGE.say(C.done.say) + '<div class="donepic"><img src="' + C.done.pic + '" alt="' + C.done.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
        (got.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>The sentences you found</b></p><div class="rdbook">' + got.map(function (p) {
          return '<div class="rdleaf"><img src="' + story[p].pic + '" alt="' + (story[p].alt || '') + '">' + pageHtml({ page: p, ss: sents(story[p].text) }, false) + '</div>'; }).join('') + '</div>' : '') +
        '<div class="home">🏠 <b>At home:</b> ' + C.done.home + '</div>');
      window.__pv.done = true; } });
    window.addEventListener('DOMContentLoaded', function () {
      var css = document.createElement('style'); css.textContent = RD_CSS; document.head.appendChild(css);
      PV.run({ id: C.id, shufPicks: !!C.shufPicks, skill: C.skill, builds: C.builds, game: C.game, grower: C.grower || { label: 'Story shelf', slots: 40 }, photos: C.photos || [], guide: C.guide,
        lean: true, scene: { pic: C.hook.pic, alt: C.hook.alt, work: true, off: /^done$/ }, screens: S });
    });
  };
  /* the story page: big, friendly sentences he taps right where they stand; a proved sentence keeps its star */
  var RD_CSS = '.rdpage{background:#fffaf0;border:2px solid #e8d9b5;border-radius:16px;padding:14px 16px;font-size:23px;line-height:1.75;margin:8px 0}' +
    '.rds{font:inherit;color:#2b2b2b;background:none;border:0;border-radius:8px;padding:2px 4px;margin:0 -2px;text-align:left;cursor:pointer;display:inline;line-height:inherit}' +
    'button.rds{box-shadow:inset 0 -3px 0 #d8c79c}button.rds:hover{background:#fff1c9}' +
    '.rds.pick{background:#ffe08a}.rds.show{background:#d6f2d0;box-shadow:inset 0 -3px 0 #3c9a3c}' +
    '.rds.proved{background:#fff3b0;box-shadow:inset 0 -3px 0 #e6b400}.rds.proved::after{content:" \\2B50";font-size:.8em}' +
    '.rdtap{font-size:20px;font-weight:700;color:#2c6aad;margin:2px 0 0}.rdhook p{font-size:22px;margin:6px 0}' +
    '.rdbook{display:grid;gap:10px;margin:6px 0 10px}.rdleaf{display:grid;grid-template-columns:120px 1fr;gap:10px;align-items:center}.rdleaf img{width:120px;border-radius:10px}.rdleaf .rdpage{font-size:18px;margin:0}' +
    '@media (max-width:700px){.rdpage{font-size:20px;padding:10px 12px;line-height:1.6}.rdleaf{grid-template-columns:80px 1fr}.rdleaf img{width:80px}}';
})();
