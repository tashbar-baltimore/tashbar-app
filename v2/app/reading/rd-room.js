/* v2/app/reading/rd-room.js: the Review Room lessons on the shared stage (seat RD-CORE, 2026-12-22). Decision 1 of 2026-12-15:
   the Review Rooms are the 2.0 reading plan; decision 4: every 2.0 lesson runs on the Math lesson engine (v2/app/stage/). A page
   reading/tNNNN.js calls RDR({...}) with its Review Room lesson (review-room/lessons/T-NNNN.json, made into a page by
   docs/v2-all/program/rr2stage.js; pictures as /pics/<name>.webp). The data stays the reviewed Review Room data; only the player changes.

   HOW HE READS (the Review Rooms' "say it with proof", HoS reading notes 1-8, docs/v2-all/reviews/reading-hos-notes.md):
   - The scene is the storybook: the page's picture beside (phone: above) its words, the question in its own big line.
   - A question with choices is two steps on the page: tap the answer, then "Now show me": tap the sentence of the story that proves
     it (two sentences when the lesson asks for both). A question with no choices: tap the answer right in the story.
   - Every sentence he proves stays marked with a star on its page (what grows: scene.work); Done shows the story with them.
   - Watch me plays by itself ("My turn. Just watch."): each line lights up the words it talks about.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b where it fits): Today, a warm-up (the lesson's quick review), Watch me, the story with its questions
   (Together: a "?" gives the lesson's own hint), the twin questions for any he missed, "Say it with proof" (because), Try it (the new
   case, with hints), the check (the unseen story, no hints; pass with all but one right; a second set from the case's twin stories),
   Done. Left out as busy screens: the tip card, Case solved. */
(function () {
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var norm = function (s) { return String(s == null ? '' : s).toLowerCase().replace(/[\u201c\u201d"\u2018\u2019'.,!?:;\u2014()*#^-]/g, ' ').replace(/\s+/g, ' ').trim(); };
  var has = function (a, b) { a = ' ' + norm(a) + ' '; b = norm(b); return !!b && a.indexOf(' ' + b + ' ') >= 0; };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* sentences (and clauses ending in ; or :, and lines), as the Review Room player counts them */
  var sents = function (text) { var out = [];
    String(text).split('\n').forEach(function (ln, li) { var cur = [];
      var inQ = false, par = 0, tk = ln.split(/\s+/).filter(Boolean);   /* RD-VERIFY 2026-12-22: a quote's last word or two stay with it ("Sidewalk! Sidewalk!" was cut in two, so t0027's proof could not be tapped); longer quotes still split by sentence */
      tk.forEach(function (t, i) { cur.push(t); (t.match(/["\u201c\u201d]/g) || []).forEach(function (c) { inQ = c === '\u201c' ? true : c === '\u201d' ? false : !inQ; });
        var tail = false; if (inQ) for (var k = i + 1; k <= i + 2 && k < tk.length; k++) if (/["\u201d]/.test(tk[k])) { tail = true; break; }
        if (/\(/.test(t)) par++; if (/\)/.test(t)) par = Math.max(0, par - 1);
        /* RR-G68: no cut at ; or : inside a quote or ( ), after initials (Y.S.), or at a quote's end when "he said" follows */
        var nx = tk[i + 1] || '', said = /["\u201d]$/.test(t) && /^[a-z]/.test(nx), soft = /[;:]["\u201d\u2019'*)]*$/.test(t) && (inQ || par > 0);
        if (!tail && !said && !soft && /[.!?;:]["\u201d\u2019'*)]*$/.test(t) && !/^["\u201c\u2018'(]*(Mr|Mrs|Ms|Dr|St)\.$/i.test(t) && !/^["\u201c\u2018'(]*([A-Z]\.){2,}$/.test(t)) { out.push({ t: cur.join(' '), br: false }); cur = []; } });
      if (cur.length) out.push({ t: cur.join(' '), br: false }); else if (out.length && !tk.length) out[out.length - 1].gap = true;   /* a blank line: a gap, so stanzas and paragraphs show (RR-G45) */
      if (out.length && li < String(text).split('\n').length - 1) out[out.length - 1].br = true; });
    return out; };
  /* RR-PLAYER 2026-12-22 (fresh review RR-G23): the Review Room marks are drawn, never shown raw: a line "# Food for Birds" is a heading,
     "^ A cardinal in snow." a caption under the picture, *feeder* a bold word (t0030 teaches headings, bold words and captions) */
  var mk = function (h) { return h.replace(/(^|\s)\*([^*]+?)\*(?=[\s.,!?;:\u201d"']|$)/g, '$1<b class="rdb">$2</b>').replace(/\*/g, ''); };
  var lineKind = function (t) { return /^#\s/.test(t) ? 'rdh' : /^\^\s/.test(t) ? 'rdcap' : ''; };
  var strip = function (t) { return String(t).replace(/^[#^]\s+/, ''); };
  var wtxt = function (t) { return String(t).split('\n').map(function (l) { var k = lineKind(l); return k ? '<span class="rdline ' + k + '">' + mk(esc(strip(l))) + '</span>' : mk(esc(l)) + '<br>'; }).join('').replace(/(<br>)+$/, ''); };   /* Watch me: headings and captions look the same as on the story pages */
  var groups = function (a) { return a.proofAll ? [].concat(a.proof).map(function (p) { return [].concat(p); }) : [[].concat(a.proof).reduce(function (x, y) { return x.concat(y); }, [])]; };
  var proves = function (s, list) { return list.some(function (p) { return has(s, p) || ((norm(s).split(' ').length >= 3 || /\.["\u201d\u2019']*$/.test(s)) && has(p, s));   /* RR-G45: a short call or question ('Elchanan!', 'Test?') is not proof; a short sentence inside the proof is ('That way. West.') */   /* a card inside a proof counts when it is a real part of a sentence (3+ words, or it ends one: "West." in t0025); a heading like 'Beavers' is not proof (t0038) */ }); };

  var short8 = function (t) { return String(t).replace(/<[^>]+>/g, '').split(/[.!?]/).every(function (x) { return x.trim().split(/\s+/).filter(Boolean).length <= 8; }); };
  var big = function (t, fall) { return short8(t) ? STAGE.say(esc(t)) : STAGE.say(fall) + '<div class="rdq pv-ask" role="heading" aria-level="2">' + esc(t) + '</div>'; };
  window.RDR = function (L) {
    var pic = function (n) { return !n ? '' : n.charAt(0) === '/' ? n : '/pics/' + n + '.webp'; };
    var marks = [];   /* [{ text, pic, alt, got: {sentence: true} }]: the story pages, with the sentences he proved */
    var leafOf = function (sc) { for (var i = 0; i < marks.length; i++) if (marks[i].text === sc.text) return marks[i]; var m = { text: sc.text, pic: pic(sc.pic), alt: sc.alt, got: {} }; marks.push(m); return m; };
    var setPic = function (src, alt) { if (!src) return; if (PV.L && PV.L.scene) { PV.L.scene.pic = src; if (alt) PV.L.scene.alt = alt; } var im = document.querySelector('#pvsc .pv-scene-bg'); if (im && im.getAttribute('src') !== src) { im.src = src; if (alt) im.alt = alt; } };
    /* RR-FIT 2026-12-24 (CORE58-LOOK-R1 / LOOK-RDX5: "nothing grows; a worksheet with a picture beside it"): every sentence he proves
       is pinned on the picture as a note, the newest stamped in, with a count; the scene fills up with his proof (the rd-unit board).
       Never in the check (a note there could show an answer), and not the warm-up (the lesson before's story). */
    var proofs = [], drawnN = 0, onCheck = false, curText = null;   /* REV-RRFIT-A D1: a note stays with its own story; curText = the story on screen */
    var noteOf = function (t) { var w = strip(String(t)).replace(/\*/g, '').split(/\s+/).filter(Boolean); return esc(w.slice(0, 12).join(' ') + (w.length > 12 ? ' \u2026' : '')); };
    var boardHtml = function (grew) {
      if (onCheck || !proofs.length) return '';
      var here = proofs.filter(function (p) { return p.text === curText; }).map(function (p) { return p.n; });
      var fresh = grew && proofs.length > drawnN && proofs[proofs.length - 1].text === curText; drawnN = proofs.length; var last = here.slice(-2);
      return '<div class="rdboard"><b class="rdcount">\u2B50 ' + proofs.length + (proofs.length > 1 ? ' proofs' : ' proof') + ' found</b>' +
        last.map(function (x, i) { return '<div class="rdnote' + (fresh && i === last.length - 1 ? ' new' : '') + (i < last.length - 1 ? ' old' : '') + '">' + x + '</div>'; }).join('') + '</div>'; };
    var missed = [];   /* asks he missed: their twins come back */
    var paid = 0;
    /* the story page as HTML: sentences (tappable when tap = 's'), or words (tap = 'w') */
    var pageHtml = function (text, leaf, tap) {
      var ss = sents(text), wi = 0;
      return '<div class="rdpage" role="group" aria-label="The story">' + ss.map(function (s, k) { var on = leaf && leaf.got[k] ? ' proved' : '', lk = lineKind(s.t), bold = false;
        var inner = tap === 'w' ? s.t.split(' ').map(function (w) { var i = wi++; if (/^[#^]$/.test(w)) return '';
            var b = bold || /^[^\w*]*\*/.test(w); bold = b && !/\*[^\w*]*$/.test(w); return '<button class="rdw' + (b ? ' rdb' : '') + '" data-rw="' + i + '">' + esc(w.replace(/\*/g, '')) + '</button>'; }).join(' ').trim()
          : mk(esc(strip(s.t)));
        var el = (tap === 's' ? '<button class="rds' + on + (lk ? ' ' + lk : '') + '" data-rs="' + k + '">' + inner + '</button>' : '<span class="rds' + on + (lk ? ' ' + lk : '') + '">' + inner + '</span>');
        return lk ? '<span class="rdline ' + lk + '">' + el + '</span>' : el + (s.br ? '<br>' + (s.gap ? '<span class="rdgap"></span>' : '') : ' '); }).join('') + '</div>'; };
    /* a word tap is right only inside the answer's own words in the story (RR-G23: "Shmuli" anywhere counted for "Shmuli read ten books") */
    var spanOf = function (words, ans) { var W = words.map(function (w) { return norm(w); }), ok = {}, any = false;
      ans.forEach(function (x) { var A = norm(x).split(' ').filter(Boolean); if (!A.length) return;
        for (var i = 0; i + A.length <= W.length; i++) { var j = 0, k = i, got = []; while (j < A.length && k < W.length) { if (!W[k]) { k++; continue; } if (W[k] !== A[j]) break; got.push(k); j++; k++; }
          if (j === A.length) { got.forEach(function (g) { ok[g] = true; }); any = true; } } });
      return any ? ok : null; };
    /* ONE QUESTION ON THE PAGE (an act on the scene): it.draw / it.auto as the stage asks (pv.js "A LESSON'S OWN ACT") */
    var askItem = function (text, P, a, o) {
      o = o || {}; var leaf = o.leaf || null, ss = sents(text), G = a.choices ? groups(a) : null;
      var choices = a.choices ? shuf(a.choices) : null, right = choices ? choices.indexOf(a.answer) : -1;
      var proofTxt = G ? ss.filter(function (s) { return G.some(function (g) { return proves(s.t, g); }); }).map(function (s) { return s.t; }).join(' ') : a.answer;
      var why = (a.showWhy ? esc(a.showWhy) : '') || (G ? 'The proof: <b>' + esc(proofTxt) + '</b>' : 'It says: <b>' + esc(a.answer) + '</b>');
      var it = { kind: 'proof', act: true, drawn: 1, say: esc(a.q), n: a.answer, ansText: a.answer + (G ? ' (proof: ' + proofTxt + ')' : ''), short: 'Find it in the story · ' + (o.kind || a.kind || a.slot || (G ? 'proof' : 'answer')), why: why, hint: o.hint === false ? null : (a.pickHint || a.hint),
        draw: function (sc, head, finish, quiet) {
          curText = text; if (P && P.src) setPic(P.src, P.alt);
          var miss = false, stage = choices ? 0 : 1, got = {}, gHit = {}, nextT = null;
          it._toProof = function () { if (stage === 0 && nextT) { clearTimeout(nextT); nextT = null; stage = 1; paint(); } };
          var paint = function () {
            var ask = stage === 0 ? 'Read it. Tap the answer.' : G ? (a.proofAll ? 'Now tap the ' + G.length + ' sentences that show it.' : 'Now show me where it says so.') : 'Tap the answer in the story.';
            if (stage === 1 && !quiet && o.hint !== false && a.pickHint && a.hint) PV._hint = { text: esc(a.hint), open: false };   /* RR-G68: the proof step has its own hint */
            PV.show(sc, head + STAGE.say(ask) + '<div class="rdq pv-ask" role="heading" aria-level="2">' + esc(a.q) + (stage === 1 && choices ? '<span class="rdans">' + esc(a.answer) + ' ✔</span>' : '') + '</div>' +
              pageHtml(text, leaf, stage === 1 ? (G ? 's' : 'w') : '') + (stage === 0 ? '<div class="picks">' + choices.map(function (c, i) { return '<button class="pk" data-c="' + i + '">' + esc(c) + '</button>'; }).join('') + '</div>' : ''));
            PV.$$('[data-rs]').forEach(function (b) { if (got[b.dataset.rs]) b.classList.add('pick'); });
            if (stage === 0) PV.$$('[data-c]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.c; if (PV.$$('.pk.pick,.pk.nope').length) return;
              var ok = i === right; b.classList.add(ok ? 'pick' : 'nope'); if (!ok) { miss = true; if (!quiet) { var r = PV.$$('[data-c]')[right]; if (r) r.classList.add('pick'); } }
              STAGE.tone([[ok || quiet ? 660 : 300, .06, .08, 'sine']]); nextT = setTimeout(function () { nextT = null; stage = 1; paint(); }, quiet ? 250 : (ok ? 450 : 1300)); }; });
            PV.$$('[data-rs]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.rs; if (got[k] || b.closest('.rdpage').classList.contains('done')) return;
              var gi = -1; G.forEach(function (g, j) { if (gi < 0 && !gHit[j] && proves(ss[k].t, g)) gi = j; });
              if (gi < 0) { b.closest('.rdpage').classList.add('done'); b.classList.add('nope'); if (!quiet) PV.$$('[data-rs]').forEach(function (x) { if (G.some(function (g) { return proves(ss[+x.dataset.rs].t, g); })) x.classList.add('show'); }); end(false, ss[k].t, b); return; }
              got[k] = true; gHit[gi] = true; b.classList.add('pick'); STAGE.tone([[700, .05, .08, 'sine']]);
              if (G.every(function (g, j) { return gHit[j]; })) { b.closest('.rdpage').classList.add('done'); end(!miss, ss[k].t, b); } }; });
            var words = text.split(/\s+/).filter(Boolean), ans = [a.answer].concat(a.also || []);
            var key = function (w) { return norm(w); }, STOP = /^(a|an|the|to|on|in|at|of|by|it|he|his)$/, sp = spanOf(words, ans);
            var good = function (i) { var w = key(words[i]); return !!w && !STOP.test(w) && (sp ? !!sp[i] : ans.some(function (x) { return (' ' + norm(x) + ' ').indexOf(' ' + w + ' ') >= 0; })); };
            PV.$$('[data-rw]').forEach(function (b) { b.onclick = function () { if (b.closest('.rdpage').classList.contains('done')) return; b.closest('.rdpage').classList.add('done');
              var ok = good(+b.dataset.rw);
              b.classList.add(ok ? 'pick' : 'nope'); if (!ok && !quiet) PV.$$('[data-rw]').forEach(function (x) { if (good(+x.dataset.rw)) x.classList.add('show'); });
              end(ok, words[+b.dataset.rw], b); }; });
          };
          var end = function (ok, ans, el) { if (ok && leaf && !quiet) { Object.keys(got).forEach(function (k) { leaf.got[k] = true; }); }
            if (ok && !quiet && !onCheck && !o.warm) proofs.push({ n: noteOf(G ? Object.keys(got).map(function (k) { return ss[k].t; }).join(' ') || proofTxt : a.answer), text: text });   /* RR-FIT: pin it on the picture */
            if (!ok && o.twin && a.twin && !seenTw[a.twin.text]) missed.push([a.twin, a.kind]); finish(ok, ans, el, why); };
          paint();
        },
        auto: function (wrong) {   /* the test robot plays it with real taps */
          var click = function (sel) { var b = document.querySelector(sel); if (b) b.click(); return !!b; };
          var step2 = function () { if (G) { if (wrong) { var bad = sents(text).map(function (s, k) { return k; }).filter(function (k) { return !G.some(function (g) { return proves(sents(text)[k].t, g); }); })[0]; if (bad != null) { click('[data-rs="' + bad + '"]'); return; } }
              G.forEach(function (g) { var k = sents(text).map(function (s, k) { return k; }).filter(function (k) { return proves(sents(text)[k].t, g); })[0]; click('[data-rs="' + k + '"]:not(.pick)'); }); }
            else { var ws = text.split(/\s+/).filter(Boolean), sp = spanOf(ws, [a.answer].concat(a.also || [])), j = -1; ws.forEach(function (w, i) { var v = norm(w); if (j < 0 && v && !/^(a|an|the|to|on|in|at|of|by|it|he|his)$/.test(v) && (sp ? (wrong ? !sp[i] && !has(a.answer, v) : sp[i]) : (wrong ? !has(a.answer, v) && !(a.also || []).some(function (x) { return has(x, v); }) : has(a.answer, v)))) j = i; }); click('[data-rw="' + j + '"]'); } };
          if (choices) { click('[data-c="' + (wrong ? (right + 1) % choices.length : right) + '"]'); if (it._toProof) it._toProof(); } step2(); }
      };
      return it;
    };
    /* (seenTw is declared before the screens: Watch me prove it takes one twin) */   /* twin stories he has already met (missed ones, mixed review): the check takes only new ones */
    var TWIN_PIC = { src: '/pics/core-gm-world-reading.webp', alt: 'An open storybook with light rising from its pages: a new short story.' };   /* REV-RDT25: a twin is another boy's story; with no picture of its own it showed the last story's picture (a kite story beside cupcakes) */
    var twinItem = function (t, P, kind) { seenTw[t.text] = 1; return askItem(t.text, P || (t.pic ? { src: pic(t.pic), alt: t.alt } : TWIN_PIC), t, { kind: kind }); };   /* the twin is a whole question: choices and proof when it has them */
    var because = function (s) {   /* Say it with proof: the answer, then the proof, from cards */
      var bT = null, A = shuf(s.answers), Pf = shuf(s.proofs), rA = A.filter(function (x) { return x.ok; })[0], rP = Pf.filter(function (x) { return x.ok; })[0];
      return { kind: 'proof', act: true, drawn: 1, say: esc(s.q), n: rA.t, ansText: rA.t + ' because the text says "' + rP.t + '"', short: s.q, why: esc(rP.why || ('The proof: ' + rP.t)),
        draw: function (sc, head, finish, quiet) { curText = s.text || null; setPic(pic(s.pic), s.alt); var stage = 0, miss = false; this._go = function () { if (bT) { clearTimeout(bT); bT = null; stage = 1; paint(); } };
          var paint = function () { var list = stage === 0 ? A : Pf;
            PV.show(sc, head + STAGE.say(stage === 0 ? 'Tap the answer.' : 'Now tap the proof from the story.') + '<div class="rdq pv-ask" role="heading" aria-level="2">' + esc(s.q.replace(/ Say it with proof\.?$/, '')) + '</div><div class="rdbec"><span>' + (stage ? esc(rA.t) : '…') + '</span> because the text says <span>' + (stage > 1 ? '“' + esc(rP.t) + '”' : '…') + '</span></div>' +
              '<div class="picks">' + list.map(function (x, i) { return '<button class="pk" data-b="' + i + '">' + (stage ? '“' + esc(x.t) + '”' : esc(x.t)) + '</button>'; }).join('') + '</div>');
            PV.$$('[data-b]').forEach(function (b) { b.onclick = function () { if (PV.$$('.pk.pick,.pk.nope').length) return; var x = list[+b.dataset.b];
              b.classList.add(x.ok ? 'pick' : 'nope'); if (!x.ok) { miss = true; if (!quiet && x.why) PV.info(esc(x.why)); }
              if (stage === 0) bT = setTimeout(function () { bT = null; stage = 1; paint(); }, x.ok || quiet ? 450 : 1800);
              else { stage = 2; finish(!miss && x.ok, x.t, b, esc(rP.why || '')); } }; }); };
          paint(); },
        auto: function (wrong) { var c = function (i) { var b = document.querySelector('[data-b="' + i + '"]'); if (b) b.click(); };
          c(wrong ? A.indexOf(A.filter(function (x) { return !x.ok; })[0]) : A.indexOf(rA)); if (this._go) this._go(); c(Pf.indexOf(rP)); } };
    };
    /* RR-PLAYER 2026-12-22: Watch me prove it (I do for the act he does next): the guide answers one question and taps its proof.
       It plays on the twin of the first Together question (same kind, a new short story), so no question he will answer is given away. */
    var prove = function (sc, t) {
      var ss = sents(t.text), G = t.choices ? groups(t) : null, on = ss.map(function (x) { return G ? G.some(function (g) { return proves(x.t, g); }) : has(x.t, t.answer); });
      var line = '', paint = function (st) { PV.show(sc, STAGE.say('My turn. Watch me prove it.') + '<div class="rdq pv-ask" role="heading" aria-level="2">' + esc(t.q) + (st >= 2 ? '<span class="rdans">' + esc(t.answer) + ' ✔</span>' : '') + '</div>' +
        '<div class="rdpage">' + ss.map(function (x, k) { var lk = lineKind(x.t), el = '<span class="rds' + (st >= 3 && on[k] ? ' show' : '') + (lk ? ' ' + lk : '') + '">' + mk(esc(strip(x.t))) + '</span>'; return lk ? '<span class="rdline ' + lk + '">' + el + '</span>' : el + (x.br ? '<br>' + (x.gap ? '<span class="rdgap"></span>' : '') : ' '); }).join('') + '</div>' +
        (t.choices && st < 3 ? '<div class="picks">' + t.choices.map(function (c) { return '<span class="pk' + (st >= 2 && c === t.answer ? ' pick' : '') + '">' + esc(c) + '</span>'; }).join('') + '</div>' : '') + '<ol class="demo rdone" id="dmo">' + (line ? '<li>' + esc(line) + '</li>' : '') + '</ol>'); };
      var lines = [[1, 'First I read the question.'], [2, t.choices ? 'I tap the answer.' : 'I find the answer.'], [3, G ? 'Now I tap where it says so.' : 'It is right here in the story.'], [3, 'The story shows it. That is my proof.']], k = 0;
      var step = function () { if (k >= lines.length) { PV.next('Your turn! I will help', PV.go); return; } var l = lines[k++]; line = l[1]; paint(l[0]); STAGE.tone([[560 + k * 40, .05, .08, 'triangle']]); STAGE.speakThen(l[1], step, { min: 1400 }); };
      paint(0); STAGE.whenQuiet(step, 700);
    };
    var watch = function (sc, s) {   /* My turn. Just watch: each line lights the words it talks about */
      setPic(pic(s.pic), s.alt);
      PV.show(sc, STAGE.say('My turn. Just watch.') + '<div class="rdq pv-ask" role="heading" aria-level="2">' + esc(s.say) + '</div><div class="rdpage" id="rdw">' + wtxt(s.text) + '</div><ol class="demo rdone" id="dmo"></ol>');
      var k = 0, base = wtxt(s.text), step = function () { var ol = document.getElementById('dmo'); if (!ol) return;
        if (k >= s.demo.length) { PV.next('Your turn! I will help', PV.go); return; }
        var d = s.demo[k]; String(d.mark || '').split('|').filter(Boolean).forEach(function (m) { var e = esc(m), at = base.indexOf(e); if (at >= 0 && base.lastIndexOf('<mark', at) <= base.lastIndexOf('</mark>', at)) base = base.slice(0, at) + '<mark class="rdhl' + (d.no ? ' rdno' : '') + '">' + e + '</mark>' + base.slice(at + e.length); });   /* the marks stay lit; a line he says is NOT proof (d.no) stays grey and crossed out (REV-RDT4) */
        document.getElementById('rdw').innerHTML = base; ol.innerHTML = '<li>' + esc(d.say) + '</li>';   /* one short line at a time (HoS reading note 2) */ STAGE.tone([[560 + k * 40, .05, .08, 'triangle']]); k++; STAGE.speakThen(d.say, step, { min: 1500 }); };
      STAGE.whenQuiet(step, 700);
    };

    /* ---------- the screens ---------- */
    var caseMore = [], seenTw = {};   /* twin stories he has already met (the demo, missed ones): the check takes only new ones */
    var S = [], H = function (t, c) { return '<p style="margin:0 0 4px;font-weight:800;color:' + (c || '#2c6aad') + '">' + t + '</p>'; }, sc0 = L.scenes, n = 0, warmDone = false, caseAsks = [], checkS = null;
    sc0.forEach(function (s, idx) {
      var id = function (b) { n++; return b + n; }, P = { src: pic(s.pic), alt: s.alt };
      if (s.type === 'hook') S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) { setPic(P.src, P.alt); PV.show(sc, big(s.title, 'Today we read a story.') + '<div class="rdhook"><p>' + esc(s.say) + '</p></div>'); PV.next(s.button || 'Let\'s read'); } });
      else if (s.type === 'page' && !warmDone && /review/i.test(s.title || '') && s.ask) { warmDone = s;
        S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var it = askItem(s.text, P, s.ask, { leaf: null, warm: true }); PV.nextHint = it.hint ? [esc(it.hint), true] : null; PV.ask(sc, it, 'learn', PV.go, { head: H('From the lesson before', '#8a5cc2') }); } }); }
      else if (s.type === 'watch') { S.push({ id: id('teach'), sec: 'learn', label: 'Watch me', run: function (sc) { watch(sc, s); } });
        var tps = sc0.filter(function (x) { return x.type === 'page' && x.ask && x.ask.twin && x !== warmDone && !/review/i.test(x.title || ''); }), tp = tps.filter(function (x) { return x.ask.twin.pic; })[0] || tps[0];   /* REV-RRFIT-A D2: the first twin with its own picture (no storybook stand-in on Watch me prove it) */
        if (tp) { seenTw[tp.ask.twin.text] = 1; S.push({ id: id('teach'), sec: 'learn', label: 'Watch me prove it', run: function (sc) { var tw = tp.ask.twin; if (tw.pic) setPic(pic(tw.pic), tw.alt); else setPic(TWIN_PIC.src, TWIN_PIC.alt); prove(sc, tw); } }); } }
      else if (s.type === 'page') {
        if (!s.ask) S.push({ id: id('read'), sec: 'together', label: 'Read', run: function (sc) { setPic(P.src, P.alt); leafOf(s); PV.show(sc, (s.title ? big(s.title, 'Read this page.') : '') + pageHtml(s.text, leafOf(s), '')); PV.info('Read this page. Then turn it.'); PV.next('Turn the page'); } });
        else S.push({ id: id('we'), sec: 'together', label: 'Together', run: function (sc) { var it = askItem(s.text, P, s.ask, { leaf: leafOf(s), twin: true }); PV.nextHint = it.hint ? [esc(it.hint), true] : null; PV.ask(sc, it, 'learn', PV.go); } });
      }
      else if (s.type === 'suspects') S.push({ id: id('guess'), sec: 'together', label: 'What do you think?', run: function (sc) {
        PV.show(sc, big(s.title, 'What do you think?') + '<p class="rdtap">' + esc(s.say) + '</p><div class="picks">' + s.choices.map(function (c, i) { return '<button class="pk" data-g="' + i + '">' + (c.pic ? '<img src="' + pic(c.pic) + '" alt="" style="height:70px;vertical-align:middle;margin-right:8px">' : '') + esc(c.say) + '</button>'; }).join('') + '</div><div id="rdg"></div>');
        PV.$$('[data-g]').forEach(function (b) { b.onclick = function () { if (PV.$$('.pk.pick').length) return; b.classList.add('pick'); PV.info(esc(s.choices[+b.dataset.g].reply)); PV.next('Turn the page'); }; });
        window.__ai = { kind: 'guess', drawn: 1, n: s.title, auto: function () { var b = document.querySelector('[data-g="0"]'); if (b) b.click(); } }; } });   /* his guess: no right answer, no pay; the reply says what the clues show */
      else if (s.type === 'twins') S.push({ id: id('twin'), sec: 'together', label: 'One more like it', run: function (sc) {
        var list = missed.splice(0); if (!list.length) { PV.go(); return; } var i = 0, one = function () { if (i >= list.length) { PV.go(); return; } var it = twinItem(list[i][0], null, list[i][1]); PV.nextHint = it.hint ? [esc(it.hint), true] : null; PV.ask(sc, it, 'learn', function () { i++; one(); }, { head: H('One more like it · ' + (i + 1) + ' of ' + list.length) }); }; one(); } });
      else if (s.type === 'because') S.push({ id: S.some(function (x) { return x.id === 'we-proof'; }) ? 'we-proof2' : 'we-proof', sec: 'together', label: 'Say it with proof', run: function (sc) { PV.ask(sc, because(s), 'learn', PV.go); } });
      else if (s.type === 'case') { var first = !caseAsks.length; (s.more || []).forEach(function (m) { (m.asks || []).forEach(function (q) { caseMore.push({ s: m, a: q }); }); }); caseAsks = caseAsks.concat(s.asks.map(function (a) { return { text: s.text, P: P, a: a }; }));   /* RR-G45: a lesson with two Try it stories plays both */
        if (first) S.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) {   /* RR-PLAYER: a try of about 6 (TEACH-PRACTICE-DEEPEN 1b): the case, then a new short story for each of its questions */
          var q = caseAsks.map(function (c) { return function () { return askItem(c.text, c.P, c.a, {}); }; })
            .concat(caseAsks.filter(function (c) { return c.a.twin; }).map(function (c) { return function () { return twinItem(c.a.twin, null, c.a.kind); }; }))
            .concat(caseMore.map(function (m) { return function () { return askItem(m.s.text, { src: pic(m.s.pic), alt: m.s.alt }, m.a, {}); }; }))   /* RR-TRY6: case.more = one more short story with the case's questions, so the try is about 6 */
            .concat(tryMore().map(function (m) { return function () { return askItem(m.s.text, { src: pic(m.s.pic), alt: m.s.alt }, m.a, {}); }; }));
          var i = 0;   /* each call is the next question: a miss shows why, then a new one (no question twice in a row). REV-RDT25: the story's title stays on the label only when every item is from that story (a twin or more story is another boy's story) */
          PV.ladder(sc, [{ name: (sc0.filter(function (x) { return x.type === 'case'; }).length > 1 || Math.min(6, q.length) > caseAsks.length) ? 'Try it' : 'Try it: ' +(s.title || '').replace(/^New [a-z]+: /i, ''), n: Math.min(6, q.length), gen: function () { return q[i++ % q.length](); } }], PV.go); } }); }
      else if (s.type === 'check') checkS = s;
    });
    /* MIXED REVIEW (no game level follows yet): today's skill twice (the case's twin stories), earlier lessons of his grade three times (L.mix, made by rr2stage.js) */
    if (!(L.mix || []).length && warmDone) L.mix = [{ text: warmDone.text, pic: warmDone.pic, alt: warmDone.alt, ask: warmDone.ask }];   /* first lesson of a grade: the warm-up's earlier skill comes back */
    var LEAN = !!(L.game && L.game.skill);   /* its Word Tower floor is there (rr2tower.js wrote it with the MAP line): the lesson only teaches and checks */
    if (!LEAN && (L.mix || []).length) S.splice(S.map(function (x) { return x.id; }).indexOf('practice') + 1, 0, { id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
      var tw = shuf(caseAsks.filter(function (c) { return c.a.twin; })).slice(0, 2).map(function (c) { return twinItem(c.a.twin, null, c.a.kind); }), ol = L.mix.slice(0, 3).map(function (m) { return askItem(m.text, { src: pic(m.pic), alt: m.alt }, m.ask, {}); });
      var list = [ol[0], tw[0], ol[1], tw[1], ol[2]].filter(Boolean), i = 0, one = function () { if (i >= list.length) { PV.go(); return; } var it = list[i]; PV.nextHint = it.hint ? [esc(it.hint), true] : null;
        PV.ask(sc, it, 'learn', function () { i++; one(); }, { head: H('Mixed review · ' + (i + 1) + ' of ' + list.length) }); }; one(); } });
    var stars = 1, set = 0;
    /* the check: set A = the unseen story's questions, topped up to 4 with new twin stories; set B (and C) = 4 more new twin stories */
    var twPool = function () { var o = []; sc0.forEach(function (x) { [x.ask].concat(x.asks || []).forEach(function (a) { if (a && a.twin && !seenTw[a.twin.text] && o.every(function (y) { return y[0].text !== a.twin.text; })) o.push([a.twin, a.kind]); }); }); return shuf(o); };
    /* RR-PLAYER 2026-12-22: the check bank. check.more = more short unseen stories on today's skill ({ text, pic, alt, asks }), then L.next (Tomorrow's story,
       rr2stage.js), for the check of 6 (NEVER BEND: no hints, a new set on a fail). The try takes the last ones it needs; set A, B and C take the rest in order.
       Until a lesson has them, the check tops up with unseen twin stories, as before. */
    var bank = []; (checkS && checkS.more || []).concat(L.next || []).forEach(function (m) { (m.asks || [m]).forEach(function (a) { bank.push({ s: m, a: a }); }); });
    var tryNeed = function () { return Math.max(0, 6 - caseMore.length - 2 * caseAsks.filter(function (c) { return c.a.twin; }).length - caseAsks.filter(function (c) { return !c.a.twin; }).length); };
    var tryMore = function () { var n = Math.min(tryNeed(), Math.max(0, bank.length - 12 + (checkS ? checkS.asks.length : 0))); return n ? bank.splice(bank.length - n, n) : []; };
    var bk = 0, fromBank = function (n) { var out = []; while (out.length < n && bk < bank.length) { var m = bank[bk++]; var it = askItem(m.s.text, { src: pic(m.s.pic), alt: m.s.alt }, m.a, { hint: false }); delete it.hint; out.push(it); } return out; };
    var used = {}, fresh = function (n) { var out = []; twPool().forEach(function (t) { if (out.length < n && !used[t[0].text]) { used[t[0].text] = 1; out.push(t); } }); if (out.length < n) { used = {}; } return out.map(function (t) { var it = twinItem(t[0], null, t[1]); delete it.hint; return it; }); };
    var pend = null, checkSet = function () {   /* RR-PLAYER: PV.check asks again when a question has the same words as the one before (a new story, same question): give the same set in a new order, never use up new stories on a retry (t0012 had a check of 3) */
      if (pend && !pend.used) return shuf(pend.items);
      var out = checkSet0(); pend = { items: out, used: false }; out.forEach(function (it) { var d = it.draw; it.draw = function () { pend.used = true; return d.apply(this, arguments); }; }); return out; };
    var checkSet0 = function () { var w = set++;
      if (w === 0) { var a = shuf(checkS.asks).map(function (a) { var it = askItem(checkS.text, { src: pic(checkS.pic), alt: checkS.alt }, a, { hint: false }); delete it.hint; return it; }); a = a.concat(fromBank(6 - a.length)); return a.concat(fresh(Math.max(0, 6 - a.length))); }
      if (bk >= bank.length && bank.length >= 6) bk = 0;   /* set C, after he learns it again: the bank from the top (set A's new stories, not set B's) */
      var b = fromBank(6); return b.concat(fresh(6 - b.length)); };
    if (checkS) S.push({ id: 'check', sec: 'check', label: 'Check', run: function (sc) { onCheck = true;
      PV.show(sc, STAGE.say('Now the <em>check</em>. No hints.') + '<p style="font-size:22px">New stories. 6 questions. You may miss 1.</p>');
      PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); }); } });
    var done = sc0.filter(function (s) { return s.type === 'done'; })[0] || { say: 'You did it!', pic: sc0[0].pic, alt: sc0[0].alt };
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      var got = marks.filter(function (m) { return Object.keys(m.got).length; });
      PV.show(sc, big(done.say, 'You did it!') + '<div class="donepic"><img src="' + pic(done.pic) + '" alt="' + esc(done.alt) + '"><div>' + STAGE.finish(stars) + '</div></div>' +
        (got.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>The proof you found</b></p><div class="rdbook">' + got.map(function (m) {
          return '<div class="rdleaf"><img src="' + m.pic + '" alt="' + esc(m.alt) + '">' + pageHtml(m.text, m, '') + '</div>'; }).join('') + '</div>' : '') +
        (L.home ? '<div class="home">🏠 <b>At home:</b> ' + esc(L.home) + '</div>' : ''));
      window.__pv.done = true; } });
    window.addEventListener('DOMContentLoaded', function () {
      var css = document.createElement('style'); css.textContent = RR_CSS; document.head.appendChild(css);
      /* RR-FIT 2026-12-24 (COORD 08:02 point 2; LOOK-RDX5 and CORE58-LOOK-R1: 27-39 of ~44 screens ran past 768 px at 1366, so he
         scrolled to reach the choices): on a wide screen the story page goes under the picture in the left column, the picture gives
         up its height to it, and the question and the choices keep the right column, so all of it sits on one Chromebook screen. */
      window.addEventListener('resize', function () { fit(); });
      var hook = sc0[0];
      PV.run({ id: L.id, lean: LEAN, code: L.code, skill: L.skill, builds: L.builds, game: L.game, grower: { label: 'Proof shelf', slots: 40 }, photos: [], scene: { pic: pic(hook.pic), alt: hook.alt, work: true, off: /^done$/, draw: boardHtml }, screens: S });
      var show0 = PV.show; PV.show = function (sc, html) { if (String(html).indexOf('rdpage') < 0) curText = null; show0(sc, html); fit(); }; fit(); var next0 = PV.next; PV.next = function () { var r = next0.apply(this, arguments); fit(); return r; };
      /* REV-RRFIT-A: a line added after a tap (the "not quite" line, Hint, Next, choices that come in late) fits again too */
      var own = function (n) { return n.nodeType === 1 && (n.classList.contains('rdmorecue') || n.classList.contains('rdleft')); };   /* fit's own moves */
      var fq = 0, mo = new MutationObserver(function (ms) { if (fq || ms.every(function (m) { return [].every.call(m.addedNodes, own) && [].every.call(m.removedNodes, own); })) return; fq = 1; try { fit(); } finally { fq = 0; mo.takeRecords(); } });   /* at once, before the screen is painted */
      mo.observe(document.body, { childList: true, subtree: true });   /* Next comes after the answer: fit again */   /* RR-FIT: PV.run makes PV.show, so the wrap comes after it */
    });
  };
  /* REV-RRFIT-A D3: a story box that scrolls says so: a fade and "Scroll down for more" while the end is not in view; a tap on it scrolls */
  var cue = function (page) { if (!page) return; var more = page.scrollHeight - page.scrollTop - page.clientHeight > 6 && getComputedStyle(page).overflowY === 'auto';
    page.classList.toggle('rdmore', more); var m = page.querySelector('.rdmorecue');
    if (more && !m) { m = document.createElement('button'); m.type = 'button'; m.className = 'rdmorecue'; m.textContent = '\u25BC Scroll down for more'; m.setAttribute('aria-label', 'Scroll down for more of the story');
      m.onclick = function (e) { e.stopPropagation(); page.scrollBy({ top: Math.round(page.clientHeight * 0.8), behavior: 'smooth' }); }; page.appendChild(m); }
    if (!more && m) m.remove();
    if (!page._cue) { page._cue = 1; page.addEventListener('scroll', function () { cue(page); }, { passive: true }); } };
  /* REV-RRFIT-A (phones): the question, the choices and Next fit the screen. First the picture gets shorter (never under 160 px),
     then the story's letters a step smaller (never under 17 px), then the choices a step smaller, then the picture down to 120 px,
     then the story scrolls in its own box (with its cue) */
  var phone = function (page, img, task, wrap) {
    var over = function () { var b = 0; task.querySelectorAll('.pk, #next, .hintb, .st-go, .rdpage:not(.rdleaf .rdpage)').forEach(function (e) { var r = e.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); }); return b - (innerHeight - 8); };   /* the choices, Hint and Next */
    if (over() <= 0) return;
    if (img && img.offsetHeight) { img.style.height = Math.max(160, Math.round(img.offsetHeight - over())) + 'px'; img.style.objectFit = 'cover'; }
    for (var f = 19; page && f >= 17 && over() > 0; f--) page.style.fontSize = f + 'px';
    if (over() > 0) wrap.classList.add('rdtight');   /* the choices a step smaller */
    if (img && img.offsetHeight > 120 && over() > 0) img.style.height = Math.max(120, Math.round(img.offsetHeight - over())) + 'px';
    if (page && over() > 0) { page.style.maxHeight = Math.max(120, Math.round(page.offsetHeight - over())) + 'px'; page.style.overflowY = 'auto'; }
      if (img && img.offsetHeight > 90 && over() > 0) img.style.height = Math.max(90, Math.round(img.offsetHeight - over())) + 'px';   /* last: the picture gives up to 30 px more before a choice leaves the screen (t0014: four long answers) */
    if (img && !img._rrfit) { img._rrfit = 1; img.addEventListener('load', function () { fit(); }); }   /* once per picture element: setPic swaps its src, and each new picture fits again */
  };
  var fit = function () {
    var wrap = document.querySelector('.pv-scwrap'), scene = wrap && wrap.querySelector('.pv-scene'), task = wrap && wrap.querySelector('.pv-task');
    if (!scene || !task) return;
    var wide = innerWidth >= 1000 && innerWidth > innerHeight, left = wrap.querySelector('.rdleft'), page = wrap.querySelector('.rdpage:not(.rdleaf .rdpage)');
    var img = scene.querySelector('.pv-scene-bg');
    var tight = function () { wrap.classList.remove('rdtight'); if (task.getBoundingClientRect().bottom > innerHeight - 8) wrap.classList.add('rdtight'); };   /* the task column a step smaller only when it would not fit */
    if (!wide || !page) { if (left && page && left.contains(page)) task.insertBefore(page, task.querySelector('.picks,.st-fb') || null); wrap.classList.remove('rdsplit', 'rdtight'); scene.classList.remove('rdsmall'); if (img) { img.style.maxHeight = ''; img.style.height = ''; } if (page) { page.style.fontSize = ''; page.style.maxHeight = ''; page.style.overflowY = ''; } if (wide) tight(); else phone(page, img, task, wrap); cue(page); return; }
    if (!left) { left = document.createElement('div'); left.className = 'rdleft'; wrap.insertBefore(left, scene); left.appendChild(scene); }
    if (page.parentNode !== left) left.appendChild(page);
    wrap.classList.add('rdsplit');
    var room = function () { return innerHeight - 10 - left.getBoundingClientRect().top; };
    /* the picture's height is set here, not left to its file (it may not be loaded yet): its own shape at the column's width,
       cut down (object-fit: cover) so the story fits under it; never under 150 px (REV-RRFIT-A D4: a 100 px strip cropped faces). Then the story's letters shrink (never under 17 px);
       the longest stories (Grade 6-8 plays) then scroll inside their own box. The page, the question and the choices stay still. */
    var W = scene.clientWidth || left.clientWidth, nat = img && img.naturalWidth ? W * img.naturalHeight / img.naturalWidth : W * 0.62;
    page.style.fontSize = ''; page.style.maxHeight = ''; page.style.overflowY = '';
    var extra = img ? Math.max(0, scene.offsetHeight - img.offsetHeight) : 0;   /* the scene box is taller than its picture (the grower) */
    var picH = function () { return Math.round(Math.max(150, Math.min(nat, room() - page.offsetHeight - 10 - extra))); };
    for (var f = 21; f >= 17 && page.offsetHeight + 110 > room(); f--) page.style.fontSize = f + 'px';
    if (img) { img.style.maxHeight = ''; img.style.height = picH() + 'px'; }
    if (page.offsetHeight > room() - scene.offsetHeight - 10) { page.style.maxHeight = Math.max(160, room() - scene.offsetHeight - 10) + 'px'; page.style.overflowY = 'auto'; }
    scene.classList.toggle('rdsmall', !!img && img.offsetHeight < 190);   /* a small picture keeps only the count (D4: notes covered it) */
    cue(page); tight();
    if (img && !img._rrfit) { img._rrfit = 1; img.addEventListener('load', function () { fit(); }); }   /* once per picture element: setPic swaps its src, and each new picture fits again */
  };
  var RR_CSS = '.rdmorecue{position:sticky;bottom:-14px;display:block;width:calc(100% + 32px);margin:2px -16px -14px;padding:16px 0 9px;border:0;border-radius:0 0 14px 14px;background:linear-gradient(rgba(255,250,240,0),#fffaf0 50%);color:#7a5a12;font-family:inherit;font-size:15px;font-weight:700;line-height:1;cursor:pointer;text-align:center}.rdmorecue:focus-visible{outline:3px solid #2f6fd6}' +
    '.rdpage{background:#fffaf0;border:2px solid #e8d9b5;border-radius:16px;padding:14px 16px;font-size:22px;line-height:1.75;margin:8px 0}' +
    '.rds,.rdw{font:inherit;color:#2b2b2b;background:none;border:0;border-radius:8px;padding:2px 3px;margin:0 -2px;text-align:left;display:inline;line-height:inherit}' +
    'button.rds,button.rdw{cursor:pointer;box-shadow:inset 0 -3px 0 #d8c79c}button.rdw{box-shadow:inset 0 -2px 0 #e3d6b3}button.rds:hover,button.rdw:hover{background:#fff1c9}' +
    '.rds.pick,.rdw.pick{background:#ffe08a}.rds.nope,.rdw.nope{background:#f6d0c8}.rds.show,.rdw.show{background:#d6f2d0;box-shadow:inset 0 -3px 0 #3c9a3c}' +
    '.rds.proved{background:#fff3b0;box-shadow:inset 0 -3px 0 #e6b400}.rds.proved::after{content:" \\2B50";font-size:.8em}' +
    '.rdq{font-size:25px;font-weight:900;line-height:1.25;color:#1b3f7a;background:none;border:0;border-radius:0;padding:2px 0 6px;margin:4px 0 6px;border-bottom:3px solid #1b3f7a22;cursor:default}' +
    /* Meir 2026-12-24 01:07 ET: the question is a heading, never a card like the answers (no box, no border, its own colour); on a phone it stays in view while he scrolls the story */
    '@media (max-width:700px){.rdq{position:sticky;top:0;z-index:3;font-size:21px;background:linear-gradient(#fffdf7 85%,#fffdf700);padding:4px 0 8px}}' +
    '.rdq .rdans{display:block;font-size:20px;color:#2e7d32;margin-top:4px}' +
    '.rdtap{font-size:20px;font-weight:700;color:#2c6aad;margin:2px 0 0}.rdans{font-size:21px;font-weight:800;color:#2e7d32;margin:4px 0 0}.rdhook p,.rdhook{font-size:22px;margin:6px 0}' +
    '.rdone{list-style:none;padding:0;font-size:22px;font-weight:700;color:#2c6aad;min-height:3em}mark.rdhl{background:#ffe08a;border-radius:6px;padding:0 3px}mark.rdno{background:#e8e4dc;color:#7a7266;text-decoration:line-through}.rdbec{font-size:21px;margin:8px 0;line-height:1.6}.rdbec span{display:inline-block;min-width:80px;border-bottom:3px solid #e6b400;font-weight:700}' +
    '.rdbook{display:grid;gap:10px;margin:6px 0 10px}.rdleaf{display:grid;grid-template-columns:120px 1fr;gap:10px;align-items:center}.rdleaf img{width:120px;border-radius:10px}.rdleaf .rdpage{font-size:17px;margin:0}' +
    '.rdgap{display:block;height:.6em}.rdline{display:block;margin:2px 0}.rdline.rdh{font-size:1.12em;font-weight:900;color:#1f4f86}.rdline.rdcap{font-size:.85em;font-style:italic;color:#5b5b5b}b.rdb,.rdw.rdb{font-weight:900}' +
    /* RR-FIT: the split (story under the picture) and choices of one steady size, so the task column fits 1366x768 */
    '.rdsmall .rdnote{display:none}.rdsmall .rdboard{gap:3px}.rdsmall .rdnote{font-size:14px;padding:4px 8px 4px 24px}.rdsmall .rdnote::before{top:6px}' +
    '.pv-scwrap.rdtight .pv-task .pk{font-size:17px;padding:6px 12px;min-height:44px}.pv-scwrap.rdtight .pv-task .rdq{font-size:19px;padding:6px 10px}.pv-scwrap.rdtight .pv-task .picks{gap:6px;margin-top:6px}.pv-scwrap.rdtight .st-cmd h1{font-size:24px}' +
    '.pv-scwrap.rdsplit{align-items:start}.rdleft{display:flex;flex-direction:column;gap:8px;min-width:0}.rdsplit .pv-scene{position:relative;top:0}' +
    '.rdsplit .pv-scene-bg{object-fit:cover;width:100%}.rdsplit .rdleft>.rdpage{margin:0;font-size:21px;line-height:1.55;padding:10px 14px}' +
    '@media (min-width:1000px) and (orientation:landscape){.pv-sc .pv-task .rdq{font-size:21px;padding:8px 12px}.pv-sc .pv-task .picks{gap:8px;margin-top:8px}.pv-sc .pv-task .pk{font-size:19px;line-height:1.25;padding:8px 14px;min-height:48px;border-width:3px}' +
    '.pv-sc .pv-task .hintline,.pv-sc .pv-task .st-fb{font-size:18px}.pv-sc .pv-task .rdbec{font-size:19px;margin:6px 0;line-height:1.45}}' +
    '.rdboard{position:absolute;left:10px;bottom:10px;max-width:70%;display:grid;gap:6px;justify-items:start}' +
    '.rdcount{background:#e6a700;color:#fff;font-size:15px;padding:3px 10px;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,.3)}' +
    '.rdnote{position:relative;background:#fff8d6;color:#3a2d10;font-size:16px;line-height:1.3;padding:7px 10px 7px 28px;border-radius:4px;box-shadow:0 3px 8px rgba(0,0,0,.35);transform:rotate(-1.5deg)}' +
    '.rdnote::before{content:"";position:absolute;left:9px;top:9px;width:11px;height:11px;border-radius:50%;background:#d23b2e;box-shadow:0 1px 2px rgba(0,0,0,.5)}' +
    '.rdnote.old{opacity:.8;transform:rotate(1deg) scale(.94);transform-origin:left}.rdnote.new{animation:rdstamp .55s cubic-bezier(.2,1.6,.4,1)}' +
    '@keyframes rdstamp{0%{transform:scale(1.7) rotate(-8deg);opacity:0}100%{transform:rotate(-1.5deg);opacity:1}}@media (prefers-reduced-motion:reduce){.rdnote.new{animation:none}}' +
    '@media (max-width:700px){.rdnote{font-size:13px}.rdnote.old{display:none}.rdcount{font-size:13px}.rdboard{max-width:85%}}' +
    '@media (max-width:700px){.rdpage{font-size:19px;padding:10px 12px;line-height:1.6}.rdleaf{grid-template-columns:80px 1fr}.rdleaf img{width:80px}}';
})();
