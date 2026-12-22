/* v2/app/g2-math/add20p.js: PROOF (COORD, 2026-12-22, private branch; not in the program, not live). Add to 20 by making a ten,
   on the same Sky Bridges scene, planks and cart as g2-math/fact1 (no new art). Meir 2026-12-22: "one playable Add to 20 that shows
   moving 2 out of 5 to make 10 in 8+5, gives one guided choice, and tests a fresh problem unaided, with no pointless taps, plain
   narration, and useful feedback". Three screens:
     1. Watch me, 8 + 5: the 5 waiting planks split into 2 and 3 in the picture; the 2 go up and fill the top bridge (10); the 3 go on
        the bottom bridge; 13. Each line stays on screen and the next step waits until the line is said (fact1's sceneDemo runs on
        timers and its next line cuts the last one off).
     2. One guided choice, 9 + 6: "How many of the 6 go up to fill the top bridge?" (1, 5 or all 6). A miss shows in the picture why
        (all 6 do not fit: the bridge holds 10); then the planks move and he hears 10 and 5 make 15.
     3. A fresh problem he has not seen, no help: he puts the planks from the cart himself, then says how many in all. A miss: the
        why, then Watch me again with new numbers, then another fresh problem. */
(function () {
  var R = PV.rnd;
  var A = [], B = []; for (var c = 0; c < 10; c++) { A.push([16.8 + c * 5.6, 31]); B.push([16.8 + c * 5.6, 53]); }   /* the two bridges of g2-math/fact1 */
  var BLUE = '/pics/g2-sky-plank-blue.webp', GOLD = '/pics/g2-sky-plank-gold.webp', W = 5.8;
  var CART = { src: '/pics/game-sky-cart.webp', half: 'left', x: 87, y: 85, w: 17, label: 'the plank cart: take one plank', cue: 'Tap the cart to put a plank.' };
  var WAIT = function (i, gap) { return [24 + i * 6.4 + (gap || 0), 76]; };   /* the waiting planks, on the near side under the bridges */
  var esc = function (s) { return String(s).replace(/<[^>]+>/g, ''); };
  /* say a line, keep it on screen, and go on only when it has been said (at most 14 s; muted or no voice: a reading pause by its length) */
  var say = function (line, done) {
    $('#dmo') && $('#dmo').insertAdjacentHTML('beforeend', '<li>' + line + '</li>'); STAGE.speak(line);
    var t0 = Date.now(), min = Math.max(1400, esc(line).split(/\s+/).length * 330);
    var iv = setInterval(function () { var talk = !!window.speechSynthesis && speechSynthesis.speaking, dt = Date.now() - t0;
      if ((dt >= min && !talk) || dt >= 14000) { clearInterval(iv); done(); } }, 120);
  };
  var $ = function (s) { return document.querySelector(s); };
  /* the model in the scene: a planks on the top bridge (blue), b planks waiting (gold); each plank is placed and moves with a slide */
  var Model = function (a, b) {
    var host = $('#pvspots'); if (!host) { PV.scenePieces({ slots: [], a: 0 }, { n: 0, gone: {}, tap: '' }); host = $('#pvspots'); }
    var h = ''; for (var e = 0; e < 20; e++) { var s = e < 10 ? A[e] : B[e - 10]; h += '<span class="pv-slot" data-fr="' + e + '" style="left:' + s[0] + '%;top:' + s[1] + '%;width:' + W + '%"></span>'; }
    for (var i = 0; i < a; i++) h += '<span class="pv-pc" style="left:' + A[i][0] + '%;top:' + A[i][1] + '%;width:' + W + '%"><img src="' + BLUE + '" alt=""></span>';
    for (var j = 0; j < b; j++) { var w = WAIT(j); h += '<span class="pv-pc ad-mv" data-mv="' + j + '" style="left:' + w[0] + '%;top:' + w[1] + '%;width:' + W + '%;transition:left .7s ease,top .7s ease"><img src="' + GOLD + '" alt=""></span>'; }
    h += '<span class="ad-tag" id="adt1" hidden></span><span class="ad-tag" id="adt2" hidden></span>';
    host.innerHTML = h;
    var mv = function (k, p) { var el = host.querySelector('[data-mv="' + k + '"]'); if (el) { el.style.left = p[0] + '%'; el.style.top = p[1] + '%'; } };
    var tag = function (id, n, p) { var t = $('#' + id); t.hidden = false; t.textContent = n; t.style.left = p[0] + '%'; t.style.top = p[1] + '%'; };
    return {
      gap: function (g) { for (var k = g; k < b; k++) mv(k, WAIT(k, 4)); tag('adt1', g, [WAIT(0)[0] + (g * 6.4) / 2 - 1, 68]); tag('adt2', b - g, [WAIT(g, 4)[0] + ((b - g) * 6.4) / 2 - 1, 68]); },
      up: function (g) { for (var k = 0; k < g; k++) mv(k, A[a + k]); $('#adt1').hidden = true; },
      down: function (g) { for (var k = g; k < b; k++) mv(k, B[k - g]); $('#adt2').hidden = true; },
      ring: function (on) { for (var k = a; k < 10; k++) { var f = host.querySelector('[data-fr="' + k + '"]'); if (f) f.style.outline = on ? '3px solid #f2b705' : ''; } },
      html: function () { return host.innerHTML; }
    };
  };
  var run = function (steps, done) { var k = 0; (function nx() { if (k >= steps.length) return done(); var s = steps[k++]; if (s.act) s.act(); setTimeout(function () { say(s.line, nx); }, s.act ? 750 : 0); })(); };
  /* Watch me: a + b, the ten made from the second number */
  var watch = function (sc, a, b, done) {
    var g = 10 - a;
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say('Watch me do <em>' + a + '\u00a0+\u00a0' + b + '</em>.') + '<ol class="demo" id="dmo"></ol>');
    $('#nav').innerHTML = ''; var M = Model(a, b);
    run([
      { line: a + ' planks are on the top bridge. ' + b + ' more are waiting.' },
      { act: function () { M.ring(true); }, line: 'The top bridge holds 10. It needs ' + g + ' more.' },
      { act: function () { M.ring(false); M.gap(g); }, line: 'I split the ' + b + ' into ' + g + ' and ' + (b - g) + '.' },
      { act: function () { M.up(g); }, line: 'The ' + g + ' go up. Now the top bridge has 10.' },
      { act: function () { M.down(g); }, line: 'The ' + (b - g) + ' go on the bottom bridge.' },
      { line: '10 and ' + (b - g) + ' make <b>' + (a + b) + '</b>. So ' + a + ' + ' + b + ' = ' + (a + b) + '.' }
    ], function () { PV.next('Your turn', done); });
  };
  /* one guided choice: how many of the second number go up */
  var guided = function (sc, a, b, done) {
    var g = 10 - a, M;
    var it = { kind: 'pick', say: a + ' + ' + b + '. How many of the ' + b + ' go up to fill the top bridge?', short: 'up ' + a + ' + ' + b,
      opts: [String(g), String(b - g), 'All ' + b], right: 0, n: g,
      sceneHtml: function () { M = Model(a, b); M.ring(true); return M.html(); },
      why: a + ' needs ' + g + ' to make 10. All ' + b + ' do not fit: the top bridge holds 10. ' + b + ' is ' + g + ' and ' + (b - g) + '.' };
    PV.nextHint = ['Count the empty places on the top bridge.', false];
    PV.ask(sc, it, 'learn', function () {
      PV.show(sc, STAGE.say(a + '\u00a0+\u00a0' + b) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; M = Model(a, b); M.gap(g);
      run([{ act: function () { M.up(g); }, line: (g === 1 ? '1 goes up.' : g + ' go up.') + ' Now the top bridge has 10.' },
        { act: function () { M.down(g); }, line: (b - g) + ' go on the bottom bridge.' },
        { line: '10 and ' + (b - g) + ' make <b>' + (a + b) + '</b>.' }], function () { PV.next('Next', done); });
    });
  };
  /* a fresh problem, never one he was shown */
  var SEEN = {}; var fresh = function () { var a, b, t = 0; do { a = R(7, 9); b = R(4, 7); } while ((SEEN[a + '+' + b] || a + b <= 10) && ++t < 40); SEEN[a + '+' + b] = 1; return [a, b]; };
  /* the fresh problem: the picture before any plank moves (a on the top bridge, b waiting), and he writes how many in all, with no help;
     the why names the usual slip, 10 + all of b */
  var solo = function (sc, again) {
    var f = fresh(), a = f[0], b = f[1], g = 10 - a;
    var it = { kind: 'pad', n: a + b, max: 2, say: a + ' + ' + b + ' = ?', show: '<div class="num" style="text-align:center">' + a + '\u00a0+\u00a0' + b + '\u00a0=\u00a0?</div>', short: a + ' + ' + b,
      sceneHtml: function () { return Model(a, b).html(); },
      why: g + ' of the ' + b + ' go up to make 10. Only ' + (b - g) + ' are left, not ' + b + '. 10 + ' + (b - g) + ' = <b>' + (a + b) + '</b>.' };
    PV.ask(sc, it, 'check', function (ok) {
      if (ok) { box.stars = again ? 2 : 3; PV.go(); return; }
      PV.show(sc, STAGE.say('Look again.') + '<p class="hline">' + it.why + '</p>');
      PV.next('Watch me again', function () { var m = fresh(); watch(sc, m[0], m[1], function () { solo(sc, true); }); });
    });
  };
  var S = [], box = { stars: 1 };
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) { SEEN['8+5'] = 1; watch(sc, 8, 5, PV.go); } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { SEEN['9+6'] = 1; guided(sc, 9, 6, PV.go); } });
  S.push({ id: 'check1', sec: 'check', label: 'On your own', run: function (sc) { solo(sc, false); } });
  G4.done(S, { say: 'I can add to <em>20</em>!', pic: '/pics/game-sky-pay-c1.webp', alt: 'Young boys with backpacks run across a rope bridge to a wooden cheder while the rebbe waves from the door', title: 'The bridge is fixed', home: 'Put 8 spoons and 5 spoons. How many in all?' }, box);
  var SCENE = { pic: '/pics/g2-sky-two-bridges-wide.webp', alt: 'Two broken rope bridges across a gap in the clouds; three men and a boy wave from the far cliff.', work: true };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, grower: { label: 'Planks', slots: 20 }, id: 'g2-add20p', skill: 'I can add to 20 by making a 10.', builds: 'Level 1: make a ten', screens: S }); });
})();
