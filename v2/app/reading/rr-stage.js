/* v2/app/reading/rr-stage.js: the Reading Review Room lessons on the shared stage (seat RD-FIX, CORE-28, 2026-12-22).
   One maker for every Review Room lesson (review-room/lessons/T-xxxx.json): RRS(T) turns the lesson's own story, questions,
   proofs and pictures into stage screens (PV.run), so a change made here changes every moved lesson at once.
   Pages: reading/r<grade>-t<NNNN>.html + .js (written by docs/v2-all/program/rr-port.py from the Review Room file; never edit
   the .js by hand, edit the Review Room file and run the port again).

   The lesson keeps ONE story from first screen to last (HoS reading note 1) and teaches in the proven order:
     hook (the story's cover and its question) -> warm-up (the Review Room's quick review) -> I do: "Watch me" on a short text
     (each step lights the words it talks about), then the guide answers the story's first question on its page (my turn) ->
     we do: the next story pages, the hint open, then behind a "Hint" button -> you do: the rest of the story, then a new short
     story (the Review Room "case"), then "say it with proof" -> the check: the Review Room's last story plus fresh short stories,
     no hints, pass at 5 of 6, a new set on a fail -> done: the case card he filled.
   Every question is two acts on the page (the reading skill itself, HoS note 7 "the boy's work is the skill"): pick the answer,
   then tap the sentence in the story that shows it. A miss shows why (the Review Room's own why line and the sentence that proves
   it), then the same question on a fresh short story (the Review Room "twin"); the same miss twice shows the teaching again.
   The scene (check S1): the picture of the page he is reading, big, beside the task (above it on a phone); it grows: each first-try
   right answer pins that page's picture into the story strip along the bottom of the scene. */
(function () {
  var strip = function (h) { return String(h == null ? '' : h).replace(/<[^>]+>/g, ''); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var norm = function (s) { return String(s).toLowerCase().replace(/[\u2018\u2019']/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); };
  /* sentences of a text, each with its closing marks and quote marks */
  var sents = function (text) {
    /* a mark with no space after it (D.C., 3.5) does not end the sentence */
    var m = String(text).match(/[^.!?]*(?:[.!?]+(?=[^\s.!?\u201d"\u2019)])[^.!?]*)*[.!?]+[\u201d"\u2019)]*(\s+|$)|[^.!?]+$/g) || [String(text)];
    return m.map(function (s) { return s.trim(); }).filter(Boolean);
  };
  /* the proof groups, as the Review Room reads them: with proofAll each proof is a group (one sentence from every group);
     without it all the proofs are one group (any one of them). A group lists the sentences that hold any of its words. */
  var proofSets = function (S, proof, all) {
    var ns = S.map(norm), list = [].concat(proof || []);
    var groups = all ? list.map(function (p) { return [].concat(p); }) : [list.reduce(function (a, p) { return a.concat(p); }, [])];
    return groups.map(function (g) { var hit = [];
      g.forEach(function (p) { var np = norm(p); ns.forEach(function (s, i) { if (s && np && s.length > 2 && (s.indexOf(np) >= 0 || np.indexOf(s) >= 0) && hit.indexOf(i) < 0) hit.push(i); }); });
      return hit.sort(function (a, b) { return a - b; }); }).filter(function (h) { return h.length; });
  };
  var shufOpts = function (opts, right) { var o = opts.map(function (x, j) { return [x, j]; });
    for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = o[i]; o[i] = o[j]; o[j] = t; }
    return { opts: o.map(function (x) { return x[0]; }), right: o.map(function (x) { return x[1]; }).indexOf(right) }; };
  var words = function (t) { return String(t).split(/\s+/).filter(Boolean).length; };
  /* HoS reading note 6: a short instruction in the guide's bubble (the h1, 8 words or fewer) and the question in its own card;
     the guide reads both, and the speaker button reads both again */
  var qcard = function (q) { return '<div class="rrqcard">' + esc(q) + '</div>'; };
  var say2 = function (instr, q) { var t = strip(instr) + ' ' + strip(q);
    setTimeout(function () { var b = PV.$('.st-say'); if (b) b.setAttribute('data-say', t); STAGE.speak(t); }, 260); };

  /* the CSS for the reading screens (one place for every moved lesson) */
  var CSS = '.rrbox{background:#fffdf6;border:3px solid #f0dcae;border-radius:18px;padding:12px 16px;margin:8px 0 4px}' +
    '.rrtext{font-size:25px;line-height:1.75;margin:0}.rrtext+.rrtext{margin-top:8px}.rrbefore{opacity:.75}' +
    '.rrs{font:inherit;color:inherit;background:none;border:0;padding:0 2px;margin:0;border-radius:8px;text-align:left;display:inline}' +
    'button.rrs{cursor:pointer;background:#fff3cf;box-shadow:inset 0 -3px 0 #f0c060;-webkit-box-decoration-break:clone;box-decoration-break:clone}' +
    'button.rrs.on{background:#d6e8ff;box-shadow:inset 0 -3px 0 #2c6aad}.rrs.ok,.rrw.ok{background:#d9f2dd!important;box-shadow:inset 0 -3px 0 #2e9e4f!important}.rrs.no,.rrw.no{background:#ffd9d0!important}' +
    '.rrs.lit{background:#d9f2dd;box-shadow:inset 0 -3px 0 #2e9e4f}' +
    '.rrw{font:inherit;color:inherit;background:#fff3cf;border:0;border-radius:8px;padding:0 4px;margin:2px 0;cursor:pointer;box-shadow:inset 0 -3px 0 #f0c060}' +
    '.rrqcard{font-size:26px;font-weight:800;color:#1d4f91;background:#eef5ff;border:3px solid #b9d3f3;border-radius:18px;padding:10px 16px;margin:8px 0}.rrqcard b{color:#2e7a3c}' +
    '.rrq{font-size:22px;font-weight:800;color:#2c6aad;margin:10px 0 0}.rrnew{font-size:18px;font-weight:800;color:#8a5cc2;margin:0 0 4px}' +
    '.rrtk{display:inline;padding:0 1px;border-radius:8px;transition:background .3s}.rrtk.hA{background:#d6e8ff;color:#1d4f91}' +
    '.rrbub{display:flex;gap:10px;align-items:flex-start;background:#eef5ff;border:3px solid #b9d3f3;border-radius:18px;padding:10px 14px;font-size:22px;margin:8px 0}' +
    '.rrbub b{color:#1d4f91}.rrbub.me{background:#fff6e0;border-color:#f0c060}' +
    '.rrcard{display:grid;gap:8px;max-width:620px;margin:10px auto}.rrslot{display:flex;gap:10px;align-items:baseline;background:#fff;border:3px solid #e8d3a6;border-radius:14px;padding:8px 14px;font-size:22px}.rrslot b{color:#b5651d;min-width:90px}' +
    '.rrcover{display:block;max-width:100%;max-height:330px;margin:6px auto;border-radius:18px}' +
    '@media (max-width:700px){.rrqcard{font-size:21px;padding:8px 12px}.rrtext{font-size:21px;line-height:1.6}.rrbub{font-size:19px}.rrslot{font-size:19px}.rrcover{max-height:220px}}';
  var addCss = function () { if (document.getElementById('rrcss') || !document.createElement) return; var s = document.createElement('style'); s.id = 'rrcss'; s.textContent = CSS; if (document.head && document.head.appendChild) document.head.appendChild(s); };

  window.RRS = function (T, O) {
    O = O || {};
    var G = +T.meta.grade || 2, SC = T.scenes, find = function (t) { return SC.filter(function (s) { return s.type === t; }); };
    var hook = find('hook')[0], watch = find('watch')[0], because = find('because')[0], check = find('check')[0], done = find('done')[0], solved = find('solved')[0];
    var cases = find('case');
    var cover = { pic: hook.pic, alt: hook.alt };
    /* the story, page by page: a page with no question is read before the next question page (its words come first, a little lighter) */
    var pages = [], before = [];
    SC.forEach(function (s) {
      if (s.type !== 'page') return;
      if (!s.ask) { before.push(s); return; }
      pages.push({ s: s, ask: s.ask, before: before, review: /review/i.test(s.title || '') || /^review/i.test(s.ask.kind || '') }); before = [];
    });
    var review = pages.filter(function (p) { return p.review; }), story = pages.filter(function (p) { return !p.review; });
    var nWe = story.length >= 6 ? 3 : 2;
    var worked = story[0], we = story.slice(1, 1 + nWe), mine = story.slice(1 + nWe);
    var slots = {}; T.caseCard && (T.caseCard.slots || []).forEach(function (s) { slots[s.id] = s.label; });
    var filled = [];   /* the case card: each slot he filled (by a first-try right answer or later) */
    var seen = {};     /* twins he has met (the check takes fresh ones first) */
    var allPics = pages.map(function (p) { return p.s.pic; }).filter(Boolean);

    /* ONE QUESTION: read the page, pick the answer, tap the sentence that shows it.
       ask: the Review Room ask; pg: { text, pic, alt, before[] } the page it is on; o: { twin: true, id } */
    var Q = function (ask, pg, o) {
      o = o || {};
      var text = pg.text, S = sents(text), pre = (pg.before || []).map(function (b) { return b.text; }).filter(Boolean);
      var ch = ask.choices, hasChoices = Array.isArray(ch) && ch.length >= 2;
      var it = { kind: 'rrq', act: true, drawn: 1, say: ask.q, short: strip(ask.q), pic: pg.pic, alt: pg.alt, id: o.id || ask.q, twin: !!o.twin };
      if (hasChoices) {
        var r0 = ch.indexOf(ask.answer); if (r0 < 0) r0 = 0;
        var sh = shufOpts(ch, r0); it.opts = sh.opts; it.right = sh.right; it.n = ch[r0]; it.ansText = ch[r0];
        it.proof = proofSets(S, ask.proof, !!ask.proofAll);
      } else {   /* the answer is words in the page: he taps them (who, what, where, when in Grade 2) */
        it.n = ask.answer; it.ansText = ask.answer; it.word = [ask.answer].concat(ask.also || []).map(norm);
      }
      var pfText = (it.proof || []).map(function (g) { return S[g[0]]; }).join(' ');
      it.why = (ask.showWhy || ('The answer: <b>' + esc(it.n) + '</b>.')) + (pfText ? ' It says: <b>' + esc(pfText) + '</b>' : '');
      it.hint = ask.pickHint || ask.hint || '';
      var multi = it.proof && it.proof.length > 1;
      var proofOk = function (got) { var G = it.proof || [];   /* one sentence from each group, and no other sentence */
        return got.length === G.length && G.every(function (g) { return got.some(function (i) { return g.indexOf(i) >= 0; }); }) && got.every(function (i) { return G.some(function (g) { return g.indexOf(i) >= 0; }); }); };
      var sentHtml = function (tap) { return (pre.length ? pre.map(function (t) { return '<p class="rrtext rrbefore">' + esc(t) + '</p>'; }).join('') : '') +
        '<p class="rrtext">' + S.map(function (s, i) { return tap ? '<button class="rrs" data-rs="' + i + '">' + esc(s) + '</button>' : '<span class="rrs" data-rs="' + i + '">' + esc(s) + '</span>'; }).join(' ') + '</p>'; };
      var wordHtml = function () { var k = 0; return '<p class="rrtext">' + S.map(function (s) { return s.split(/\s+/).map(function (w) { return '<button class="rrw" data-rw="' + (k++) + '">' + esc(w) + '</button>'; }).join(' '); }).join(' ') + '</p>'; };
      it.draw = function (sc, head, finish, quiet) {
        if (PV.L.scene && it.pic) { PV.L.scene.pic = it.pic; PV.L.scene.alt = it.alt || ''; }
        var top = head + (it.twin ? '<p class="rrnew">A new short story</p>' : '');
        if (!hasChoices) {   /* tap the words that answer */
          PV.show(sc, top + STAGE.say(it.twin ? 'Read the short story. Tap the answer.' : 'Read the page. Tap the answer.') + qcard(ask.q) + '<div class="rrbox">' + (pre.length ? pre.map(function (t) { return '<p class="rrtext rrbefore">' + esc(t) + '</p>'; }).join('') : '') + wordHtml() + '</div>');
          say2(PV.$('.st-cmd h1').innerHTML, ask.q); var ws = PV.$$('[data-rw]');
          ws.forEach(function (b) { b.onclick = function () { var w = norm(b.textContent), ok = it.word.some(function (a) { return a.split(' ').indexOf(w) >= 0; });
            if (!quiet) b.classList.add(ok ? 'ok' : 'no'); finish(ok, b.textContent, b, it.why); }; });
          it.auto = function (wrong) { var bs = PV.$$('[data-rw]'), hit = bs.filter(function (b) { var w = norm(b.textContent); return it.word.some(function (a) { return a.split(' ').indexOf(w) >= 0; }); });
            var b = wrong ? bs.filter(function (x) { return hit.indexOf(x) < 0; })[0] : hit[0]; if (b) b.click(); };
          return;
        }
        var pickOk = null, picked = -1;
        var askPick = function () {
          PV.show(sc, top + STAGE.say(it.twin ? 'Read the short story. Then pick.' : 'Read the page. Then pick the answer.') + qcard(ask.q) + '<div class="rrbox">' + sentHtml(false) + '</div>' +
            '<div class="picks">' + it.opts.map(function (c, i) { return '<button class="pk" data-c="' + i + '">' + esc(c) + '</button>'; }).join('') + '</div>');
          say2(PV.$('.st-cmd h1').innerHTML, ask.q);
          PV.$$('[data-c]').forEach(function (b) { b.onclick = function () { picked = +b.dataset.c; pickOk = picked === it.right;
            if (!quiet && !pickOk) { b.classList.add('nope'); finish(false, it.opts[picked], b, it.why); return; }
            if (!it.proof || !it.proof.length) { finish(pickOk, it.opts[picked], b, it.why); return; }
            askProof(); }; });
        };
        var askProof = function () {
          var line = multi ? 'Tap the sentences that show it. Then tap Check.' : 'Tap the sentence that shows it.';
          PV.show(sc, top + STAGE.say((quiet ? '' : 'Yes! ') + line) + '<div class="rrqcard">' + esc(ask.q) + ' <b>' + esc(it.opts[picked]) + '</b></div><div class="rrbox">' + sentHtml(true) + '</div>' +
            (multi ? '<div style="text-align:right"><button class="trade" id="rrck" style="font-size:22px;padding:12px 26px">Check</button></div>' : ''));
          var on = {}, end = function (got, el) { var ok = proofOk(got);
            if (!quiet) { PV.$$('[data-rs]').forEach(function (b) { var i = +b.dataset.rs; if (!ok && it.proof.some(function (g) { return g[0] === i; })) b.classList.add('lit'); if (on[i] || got.indexOf(i) >= 0) b.classList.add(ok ? 'ok' : 'no'); }); }
            finish(pickOk && ok, it.opts[picked] + ' | ' + got.map(function (i) { return S[i]; }).join(' '), el, it.why); };
          PV.$$('[data-rs]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.rs;
            if (!multi) { end([i], b); return; }
            on[i] = !on[i]; b.classList.toggle('on', !!on[i]); STAGE.tone([[on[i] ? 640 : 420, .04, .06, 'sine']]); }; });
          var ck = PV.$('#rrck'); if (ck) ck.onclick = function () { var got = Object.keys(on).filter(function (k) { return on[k]; }).map(Number); if (!got.length) { PV.info('Tap a sentence first.'); return; } end(got, ck); };
        };
        it.auto = function (wrong) {
          var right = it.right, wr = (right + 1) % it.opts.length;
          var b = PV.$('[data-c="' + (wrong ? wr : right) + '"]'); if (b) b.click();
          if (!PV.$('[data-rs]') || !PV.$('button.rrs')) return;
          var tgt = it.proof.map(function (g) { return g[0]; });
          tgt.forEach(function (i) { var x = PV.$('button.rrs[data-rs="' + i + '"]'); if (x) x.click(); });
          var ck = PV.$('#rrck'); if (ck && PV.$('button.rrs')) ck.click();
        };
        askPick();
      };
      return it;
    };
    var pageOf = function (p) { return { text: p.s.text, pic: p.s.pic, alt: p.s.alt, before: p.before }; };
    var twinOf = function (ask, pg, id) { var t = ask.twin; if (!t) return null;
      return Q({ q: t.q, choices: t.choices, answer: t.answer, proof: t.proof, proofAll: t.proofAll, pickHint: t.pickHint, hint: t.hint, showWhy: t.showWhy, also: t.also }, { text: t.text, pic: pg.pic, alt: pg.alt }, { twin: true, id: id }); };
    var fill = function (ask) { if (ask.slot && (ask.fill || ask.answer)) { var lab = ask.label || slots[ask.slot] || ''; if (!filled.some(function (f) { return f.slot === ask.slot; })) filled.push({ slot: ask.slot, label: lab, to: ask.fill || ask.answer }); } };
    var H = function (t, c) { return '<p style="margin:0 0 4px;font-weight:800;color:' + (c || '#2c6aad') + '">' + t + '</p>'; };
    /* ask one story question; a miss: its why, then its twin (a fresh short story); a second miss: the teaching again, then on */
    var keyOf = function (p) { return 'p' + pages.indexOf(p); };
    var askWithTwin = function (sc, p, label, hintMode, after) {
      var ask = p.ask, pg = pageOf(p), i = keyOf(p), it = Q(ask, pg, { id: i });
      if (hintMode) { PV.nextHint = [it.hint, hintMode === 'btn']; }
      PV.ask(sc, it, 'learn', function (ok) {
        if (ok) { fill(ask); after(); return; }
        var tw = twinOf(ask, pg, 't' + i); if (!tw) { fill(ask); after(); return; }
        seen[i] = 1;
        PV.ask(sc, tw, 'learn', function (ok2) { fill(ask); if (ok2) { after(); return; } PV.reteach(sc, after); }, { head: H(label + ' · one more like it', '#8a5cc2') });
      }, { head: H(label) });
    };

    var screens = [];
    /* HOOK: the story's cover and the question the lesson answers */
    screens.push({ id: 'hook', sec: 'warm', label: hook.title || T.book.title, run: function (sc) {
      PV.L.scene.pic = hook.pic; PV.L.scene.alt = hook.alt;
      PV.show(sc, STAGE.say(esc(hook.title || T.book.title)) + '<div class="rrbub me"><span>' + esc(hook.say) + '</span></div>');
      PV.next(hook.button || 'Let\'s read');
    } });
    /* a guess before the clues (T-0024) or the suspects (T-0001): he chooses, the guide answers; nothing is marked right or wrong */
    SC.filter(function (s) { return s.type === 'guess' || s.type === 'suspects'; }).forEach(function (s, k) {
      screens.push({ id: 'guess' + (k + 1), sec: 'warm', label: 'Your guess', run: function (sc) {
        PV.L.scene.pic = s.pic || hook.pic; PV.L.scene.alt = s.alt || hook.alt;
        PV.show(sc, STAGE.say('Take a guess.') + qcard(s.title || s.q) + (s.text ? '<div class="rrbox"><p class="rrtext">' + esc(s.text) + '</p></div>' : '') + (s.say && s.title ? '<p class="rrq">' + esc(s.say) + '</p>' : '') +
          '<div class="picks">' + s.choices.map(function (c, i) { return '<button class="pk" data-g="' + i + '">' + esc(c.say) + '</button>'; }).join('') + '</div>');
        window.__ai = { kind: 'guess', id: 'guess' + k, drawn: 1, auto: function () { var x = PV.$('[data-g]'); if (x) x.click(); } };   /* the play robot's tap (a guess pays nothing: no PV.ask) */
        PV.$$('[data-g]').forEach(function (b) { b.onclick = function () { var c = s.choices[+b.dataset.g]; PV.$$('[data-g]').forEach(function (x) { x.disabled = true; }); b.classList.add('pick');
          PV.info(esc(c.reply || 'Good guess. Now read and find out!')); PV.next(); }; });
      } });
    });
    /* WARM-UP: the Review Room's quick review (the skill from the year before) */
    review.slice(0, 1).forEach(function (p, k) {
      screens.push({ id: 'review' + (k + 1), sec: 'warm', label: 'Warm-up', run: function (sc) {
        var it = Q(p.ask, pageOf(p), { id: 'r' + k }); it.hint = ''; PV.ask(sc, it, 'learn', function (ok) {
          var tw = !ok && twinOf(p.ask, pageOf(p), 'rt' + k); if (tw) PV.ask(sc, tw, 'learn', PV.go, { head: H('Warm-up · one more like it', '#8a5cc2') }); else PV.go(); }, { head: H('Warm-up', '#8a5cc2') });
      } });
    });
    /* I DO 1: Watch me on a short text (each step lights the words it talks about) */
    if (watch) screens.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
      PV.L.scene.pic = watch.pic || hook.pic; PV.L.scene.alt = watch.alt || hook.alt;
      var tk = String(watch.text).split(/\s+/), k = 0;
      PV.show(sc, STAGE.say('My turn. Just watch me!') + '<div class="rrbox"><p class="rrtext">' + tk.map(function (w, i) { return '<span class="rrtk" data-tk="' + i + '">' + esc(w) + '</span>'; }).join(' ') + '</p></div><div id="rrdemo"></div>');
      var light = function (mark) { PV.$$('.rrtk').forEach(function (x) { x.classList.remove('hA'); });
        String(mark || '').split('|').forEach(function (ph) { var pw = ph.split(/\s+/).map(norm).filter(Boolean); if (!pw.length) return;
          for (var i = 0; i + pw.length <= tk.length; i++) { var okk = true; for (var j = 0; j < pw.length; j++) if (norm(tk[i + j]) !== pw[j]) { okk = false; break; }
            if (okk) { for (j = 0; j < pw.length; j++) { var x = PV.$('[data-tk="' + (i + j) + '"]'); if (x) x.classList.add('hA'); } break; } } }); };
      var step = function () { var d = watch.demo[k]; light(d.mark); PV.$('#rrdemo').innerHTML = '<div class="rrbub me"><span>' + esc(d.say) + '</span></div>'; STAGE.speak(d.say); k++;
        if (k < watch.demo.length) PV.next('Show me', step); else PV.next('Now you try'); };
      PV.$('#rrdemo').innerHTML = '<div class="rrbub me"><span>' + esc(watch.say) + '</span></div>';
      PV.next('Show me', step);
    } });
    /* I DO 2: the guide answers the story's first question, on its page (my turn) */
    if (worked) screens.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
      var it = Q(worked.ask, pageOf(worked), { id: 'w' }), pg = pageOf(worked), S = sents(pg.text);
      PV.L.scene.pic = pg.pic; PV.L.scene.alt = pg.alt;
      var pre = (pg.before || []).map(function (b) { return '<p class="rrtext rrbefore">' + esc(b.text) + '</p>'; }).join('');
      PV.show(sc, STAGE.say('My turn. Just watch me.') + qcard(worked.ask.q) + '<div class="rrbox">' + pre + '<p class="rrtext">' + S.map(function (s, i) { return '<span class="rrs" data-rs="' + i + '">' + esc(s) + '</span>'; }).join(' ') + '</p></div><div id="rrdemo"><div class="rrbub me"><span>This one is my turn. Then it is your turn.</span></div></div>');
      say2('My turn. Just watch me.', worked.ask.q);
      var pf = (it.proof || []).map(function (g) { return g[0]; });
      var steps = [];
      if (pf.length) steps.push(['I read the page. I look for the words that tell it.', function () { pf.forEach(function (i) { var x = PV.$('[data-rs="' + i + '"]'); if (x) x.classList.add('lit'); }); }]);
      steps.push(['So the answer is: <b>' + esc(it.n) + '</b>', null]);
      if (worked.ask.showWhy) steps.push([esc(worked.ask.showWhy), null]);
      var k = 0, step = function () { var s = steps[k]; if (s[1]) s[1](); PV.$('#rrdemo').innerHTML = '<div class="rrbub me"><span>' + s[0] + '</span></div>'; STAGE.speak(s[0]); k++;
        if (k < steps.length) PV.next('Show me', step); else { fill(worked.ask); PV.next('Your turn'); } };
      PV.next('Show me', step);
    } });
    /* WE DO: the next pages of the story, the hint open on the first, then behind a Hint button */
    we.forEach(function (p, k) {
      screens.push({ id: 'we' + (k + 1), sec: 'together', label: 'Together', run: function (sc) { askWithTwin(sc, p, 'Together', k ? 'btn' : 'open', PV.go); } });
    });
    /* YOU DO (the practice ladder): the rest of the story, a new short story, then say it with proof */
    var tries = {};
    var level = function (items) { return function (k) { var x = items[k % items.length], c = tries[x.key] = (tries[x.key] || 0) + 1; var it = c > 1 && x.twin ? x.twin() : x.main(); it.hintBtn = true; return it; }; };   /* on his own: the hint waits behind a Hint button */
    var L1 = mine.map(function (p) { var pg = pageOf(p), i = keyOf(p); return { key: i, main: function () { fill(p.ask); return Q(p.ask, pg, { id: i }); }, twin: p.ask.twin && function () { seen[i] = 1; return twinOf(p.ask, pg, 't' + i); } }; });
    var L2 = []; cases.forEach(function (c, ci) { (c.asks || []).forEach(function (a, i) { var pg = { text: c.text, pic: c.pic, alt: c.alt };
      var key = 'c' + ci + '-' + i; L2.push({ key: key, main: function () { fill(a); return Q(a, pg, { id: key }); }, twin: a.twin && function () { seen[key] = 1; return twinOf(a, pg, 't' + key); } }); }); });
    var BEC = because && { key: 'b', main: function () { return B(); } };
    /* SAY IT WITH PROOF: pick the answer, then pick the proof from the story */
    var B = function () {
      var b = because, ra = b.answers.map(function (a) { return a.t; }), r0 = b.answers.findIndex(function (a) { return a.ok; });
      var pa = b.proofs.map(function (a) { return a.t; }), p0 = b.proofs.findIndex(function (a) { return a.ok; });
      var s1 = shufOpts(ra, r0), s2 = shufOpts(pa, p0);
      var it = { kind: 'rrq', act: true, drawn: 1, say: b.q, short: strip(b.q), opts: s1.opts, right: s1.right, n: ra[r0], ansText: ra[r0] + ' | ' + pa[p0], pic: b.pic, alt: b.alt, id: 'because',
        why: 'The answer: <b>' + esc(ra[r0]) + '</b>. The proof: <b>' + esc(pa[p0]) + '</b>', hint: (b.answers.filter(function (a) { return !a.ok; })[0] || {}).why || '' };
      it.draw = function (sc, head, finish, quiet) {
        if (PV.L.scene && b.pic) { PV.L.scene.pic = b.pic; PV.L.scene.alt = b.alt || ''; }
        var pickOk = false, picked = -1;
        PV.show(sc, head + STAGE.say('Pick the answer.') + qcard(b.q) + '<div class="picks">' + s1.opts.map(function (c, i) { return '<button class="pk" data-c="' + i + '">' + esc(c) + '</button>'; }).join('') + '</div>');
        say2('Pick the answer.', b.q);
        PV.$$('[data-c]').forEach(function (x) { x.onclick = function () { picked = +x.dataset.c; pickOk = picked === s1.right;
          if (!quiet && !pickOk) { x.classList.add('nope'); var w = b.answers[ra.indexOf(s1.opts[picked])]; finish(false, s1.opts[picked], x, (w && w.why ? esc(w.why) + ' ' : '') + it.why); return; }
          PV.show(sc, head + STAGE.say((quiet ? '' : 'Yes! ') + 'Now pick the proof from the story.') + '<div class="rrqcard">' + esc(b.q) + ' <b>' + esc(s1.opts[picked]) + '</b></div><div class="picks">' + s2.opts.map(function (c, i) { return '<button class="pk" data-p="' + i + '">' + esc(c) + '</button>'; }).join('') + '</div>');
          PV.$$('[data-p]').forEach(function (y) { y.onclick = function () { var pi = +y.dataset.p, ok = pi === s2.right; var w = b.proofs[pa.indexOf(s2.opts[pi])];
            if (!quiet) y.classList.add(ok ? 'pick' : 'nope'); finish(pickOk && ok, s1.opts[picked] + ' | ' + s2.opts[pi], y, ok ? it.why : ((w && w.why ? esc(w.why) + ' ' : '') + it.why)); }; }); }; });
        it.auto = function (wrong) { var x = PV.$('[data-c="' + (wrong ? (s1.right + 1) % s1.opts.length : s1.right) + '"]'); if (x) x.click(); var y = PV.$('[data-p="' + s2.right + '"]'); if (y) y.click(); };
      };
      return it;
    };
    var levels = [{ name: 'The story', items: L1 }, { name: 'A new story', items: L2 }, { name: 'Say it with proof', items: BEC ? [BEC] : [] }].filter(function (l) { return l.items.length; });
    screens.push({ id: 'practice', sec: 'practice', label: 'On your own', run: function (sc) {
      PV.ladder(sc, levels.map(function (l) { return { name: l.name, n: l.items.length, gen: level(l.items) }; }), PV.go);
    } });
    /* CHECK: the last story (never seen) and fresh short stories, no hints; pass at 5 of 6; a fail gives a new set */
    var pool = [];
    story.forEach(function (p) { var i = keyOf(p); if (p.ask.twin) pool.push({ key: i, make: function () { return twinOf(p.ask, pageOf(p), 'k' + i); } }); });
    cases.forEach(function (c, ci) { (c.asks || []).forEach(function (a, i) { var key = 'c' + ci + '-' + i; if (a.twin) pool.push({ key: key, make: function () { return twinOf(a, { pic: c.pic, alt: c.alt }, 'k' + key); } }); }); });
    var lastStory = check ? (check.asks || []).map(function (a, i) { return { id: 'ck' + i, make: function () { return Q(a, { text: check.text, pic: check.pic, alt: check.alt }, { id: 'ck' + i }); } }; }) : [];
    var round = 0, order = null;
    var makeSet = function () {
      /* one order per check: fresh twins first, then ones he met after a miss; set A = the last story + the first of them,
         set B = the next six (never a question of set A), set C (after the teaching again) = the rest, then set A's */
      if (round === 0 || !order) order = PV.shuf(pool.filter(function (x) { return !seen[x.key]; })).concat(PV.shuf(pool.filter(function (x) { return seen[x.key]; })));
      var set, off = Math.max(0, 6 - lastStory.length), r = round++;
      if (r === 0) set = lastStory.concat(order.slice(0, off));
      else { set = order.slice(off + (r - 1) * 6, off + r * 6); if (set.length < 6) set = set.concat(order.slice(0, off), lastStory).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 6); }
      return set.map(function (x) { var it = x.make(); delete it.hint; return it; });
    };
    screens.push({ id: 'check', sec: 'check', label: 'Check', run: function (sc) {
      PV.L.scene.pic = (check && check.pic) || hook.pic; PV.L.scene.alt = (check && check.alt) || hook.alt;
      PV.show(sc, STAGE.say('Now the <em>check</em>. No hints.') + '<p style="font-size:22px">' + (check && check.text ? 'A new story, then short stories.' : 'Short stories.') + ' Get all but one right to pass.</p>');
      PV.next('Start', function () { round = 0; PV.check(sc, makeSet, function (st) { stars = st; PV.go(); }); });
    } });
    var stars = 1;
    screens.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      PV.L.scene.pic = (done && done.pic) || hook.pic; PV.L.scene.alt = (done && done.alt) || hook.alt;
      var card = T.caseCard ? '<div class="rrcard"><p style="font-size:22px;text-align:center;margin:0"><b>' + esc(T.caseCard.title) + '</b></p>' +
        filled.map(function (f) { return '<div class="rrslot"><b>' + esc(f.label) + '</b><span>' + esc(f.to) + '</span></div>'; }).join('') + '</div>' : '';
      PV.log.product = filled.map(function (f) { return { from: '', to: f.label + ' ' + f.to }; });
      PV.show(sc, STAGE.say('You did it!') + '<div class="rrbub me"><span>' + esc((done && done.say) || (solved && solved.say) || '') + '</span></div><div>' + STAGE.finish(stars) + '</div>' + card +
        '<div class="home">🏠 <b>At home:</b> ' + esc(O.home || ('Tell someone at home the story ' + (T.book.title || '') + '.')) + '</div>');
      window.__pv.done = true;
    } });
    addCss();
    var grows = { pieces: allPics.length ? allPics : [hook.pic], size: 13, n: 12, path: [[8, 90], [92, 90], 0] };
    window.addEventListener('DOMContentLoaded', function () {
      addCss();
      PV.run({ id: 'rr-' + T.meta.jobId, skill: T.skill.iCan, builds: O.builds || '', game: O.game === undefined ? { game: 'word-tower', skill: (T.meta.from1 || {}).lessonId || '' } : O.game,
        grower: { label: 'Story pages', slots: 12 }, photos: [], scene: { pic: hook.pic, alt: hook.alt, grows: grows }, screens: screens });
    });
  };
})();
