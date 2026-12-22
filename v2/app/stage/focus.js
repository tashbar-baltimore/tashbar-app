/* v2/app/stage/focus.js: THE FOCUS-TRAINING PARTS every 2.0 game shares (row C-FOCUS, HoS 2026-12-20: "let's do this for sure ...
   Put this in as the rules for everyone to see"; rules docs/games/FOCUS-TRAINING.md). Built once here so C-SKI and every later game
   reuse it, never copy it. Nothing here draws or pays: the game draws, the server pays, the game's own judge decides right or wrong.

     FOCUS.lures(fact)             the look-alikes for a fact: the REAL mistakes a student makes on it, each with its one-line reason.
                                   fact = { a, b, op: '×' | '+' | '-' | '÷', right }  ->  [{ v, kind, why, close }]  (close 1 far .. 3 very close)
     FOCUS.pick(lures, n, close)   n look-alikes, as close as the pressure asks (never the right answer, never two the same).
     FOCUS.pressure(o)             the pressure dial: every few answers it turns up or down, aiming at about 8 of 10 right.
                                   It moves ONLY the pressure (speed, how many look-alikes, how close they look, steering).
                                   The skill never moves inside a game (FOCUS-TRAINING rule 2.3).
     FOCUS.session(o)              the short daily session: about 15 minutes of play, it ends by itself (rule 2.4).
     FOCUS.report()                what the game tells the teacher: right answers on the skill, and which look-alikes caught the student.
                                   Reaction time is never a grade (rule 3).

   Words: never say a game treats, helps or is good for any condition (FOCUS-TRAINING "What we may say"). v2/tests/focus.js checks
   this file and every game that loads it. */
(function () {
  'use strict';
  var F = window.FOCUS = {};

  /* ---------- 1. the look-alikes: real mistakes only (rule 2.2) ---------- */
  /* the lesson's own "quick way" slips (v2/app/g3-math/times1-4: 9 = ten rows less one row, 8 = times 4 then double, 7 = 5 rows and 2
     more rows, 6 = times 3 then double, 4 = double and double again, 3 = a double and one more group, 5 = half of times 10) */
  function waySlip(k, c) {
    var r = k * c;
    if (c === 0 && k > 0) return [k, 'Times 0 is always 0.'];   /* 2 × 0 is 0, not 2: name the 0 rule (G-CART review 1) */
    switch (k) {
      case 9: return [10 * c - 10, 'Take away one ' + c + ', not 10.'];
      case 8: return [4 * c + 4, '4 × ' + c + ' is ' + 4 * c + '. Double it.'];
      case 7: return [5 * c + 2, '5 × ' + c + ' is ' + 5 * c + '. Add 2 × ' + c + '.'];
      case 6: return [4 * c, '3 × ' + c + ' is ' + 3 * c + '. Double it.'];
      case 4: return [2 * c + 4, 'Double ' + c + ', then double again.'];
      case 3: return [4 * c, 'Double ' + c + ', then add one ' + c + '.'];
      case 5: return [10 * c, 'That is 10 × ' + c + '. Half is ' + r + '.'];
      case 2: return [c + 2, 'Times 2 is double: ' + c + ' + ' + c + '.'];
      case 10: return [c === 0 ? null : c, 'Put a 0 after ' + c + '.'];
      case 1: return [c + 1, '1 × ' + c + ' is just ' + c + '.'];
      case 0: return [c, 'Times 0 is always 0.'];
    }
    return [null, ''];
  }
  function swap(n) { var s = String(n); return s.length === 2 && s[0] !== s[1] && s[1] !== '0' ? Number(s[1] + s[0]) : null; }
  /* products students mix up most (the board's own example: 54 for 7 × 8) */
  var MIXUP = { 56: [54], 54: [56], 42: [48], 48: [42], 63: [64], 64: [63], 32: [36], 36: [32], 24: [28], 28: [24] };
  function name(n, a, b) {   /* "That is 6 × 9." for a product another fact makes (to 10 × 10), else '' */
    for (var x = 2; x <= 10; x++) if (n % x === 0 && n / x >= 2 && n / x <= 10 && !((x === a && n / x === b) || (x === b && n / x === a))) return 'That is ' + x + ' × ' + n / x + '.';
    return '';
  }
  F.lures = function (f) {
    var a = Number(f.a), b = Number(f.b), op = f.op, r = Number(f.right), out = [], seen = {};
    seen[r] = 1;
    function add(v, kind, why, close, k) { if (v == null || !isFinite(v) || v < 0 || Math.floor(v) !== v || seen[v]) return; seen[v] = 1; var o = { v: v, kind: kind, why: why, close: close }; if (k != null) o.k = k; out.push(o); }
    if (op === '×') {
      var near = function (v) { return Math.abs(v - r) <= 10 ? 3 : 2; };
      /* the next fact in the table: one group too many or too few */
      /* said as rows, so the picture (k rows of the other number) shows the same thing */
      if (a > 0 && b > 0) {   /* a 0 fact has its own look-alike below ('Times 0 is always 0.') */
      if (b > 0) add(a * (b - 1), 'next', 'That is ' + (b - 1) + (b - 1 === 1 ? ' row of ' : ' rows of ') + a + '. One row too few.', near(a * (b - 1)), b);
      if (b < 10) add(a * (b + 1), 'next', 'That is ' + (b + 1) + (b + 1 === 1 ? ' row of ' : ' rows of ') + a + '. One row too many.', near(a * (b + 1)), b);
      if (a > 0 && a !== b) add((a - 1) * b, 'next', 'That is ' + (a - 1) + (a - 1 === 1 ? ' row of ' : ' rows of ') + b + '. One row too few.', near((a - 1) * b), a);
      if (a !== b && a < 10) add((a + 1) * b, 'next', 'That is ' + (a + 1) + (a + 1 === 1 ? ' row of ' : ' rows of ') + b + '. One row too many.', near((a + 1) * b), a);
      }
      (MIXUP[r] || []).forEach(function (v) { add(v, 'mixup', name(v, a, b) || 'That is a different fact.', 3); });
      /* the lesson's quick way, done wrong */
      [[a, b], [b, a]].forEach(function (p) { var s = waySlip(p[0], p[1]); add(s[0], 'way', s[1], Math.abs(s[0] - r) <= 10 ? 3 : 2, p[0]); });
      add(a + b, 'add', 'That is ' + a + ' + ' + b + '. This is times.', a + b === r ? 0 : 1);
      add(swap(r), 'swap', 'The digits are turned around.', 2);
    } else if (op === '+') {
      add(r + 1, 'off', 'Count again. That is 1 too many.', 3); add(r - 1, 'off', 'Count again. That is 1 too few.', 3);
      add(r + 10, 'ten', 'That is 10 too many.', 2); add(r - 10, 'ten', 'That is 10 too few.', 2);
      add(Math.abs(a - b), 'other', 'That is take away. This is add.', 1); add(swap(r), 'swap', 'The digits are turned around.', 2);
      add(r + 2, 'off', 'That is 2 too many.', 2); add(r - 2, 'off', 'That is 2 too few.', 2);
    } else if (op === '-') {
      add(r + 1, 'off', 'Count again. That is 1 too many.', 3); add(r - 1, 'off', 'Count again. That is 1 too few.', 3);
      add(a + b, 'other', 'That is add. This is take away.', 1); add(r + 10, 'ten', 'That is 10 too many.', 2);
      add(swap(r), 'swap', 'The digits are turned around.', 2); add(r + 2, 'off', 'That is 2 too many.', 2);
    } else if (op === '÷') {
      add(r + 1, 'next', b + ' × ' + (r + 1) + ' is ' + b * (r + 1) + '. Too many.', 3);
      if (r > 1) add(r - 1, 'next', b + ' × ' + (r - 1) + ' is ' + b * (r - 1) + '. Too few.', 3);
      add(a - b, 'other', 'That is take away. This is share.', 1); add(b, 'other', 'That is the number you share by.', 2);
      add(r + 2, 'off', b + ' × ' + (r + 2) + ' is ' + b * (r + 2) + '. Too many.', 2);
    }
    /* a fact with few real slips (0 × 5, 1 × 1): counting slips fill up to 3 */
    if (op === '×' && (a === 0 || b === 0)) add(a + b, 'other', 'Times 0 is always 0.', 2);   /* 0 × 5: "5" (times 1 by mistake) */
    if (out.filter(function (x) { return x.close > 0; }).length < 3) [1, 2].forEach(function (d) { add(r + d, 'off', 'That is ' + d + ' too many.', 2); });
    out = out.filter(function (x) { return x.close > 0; });
    return out;
  };
  /* n look-alikes as close as asked (1 far .. 3 very close): the closest kind first at high pressure, a mix lower down */
  F.pick = function (lures, n, close, rnd) {
    rnd = rnd || Math.random; close = close || 1;
    var L = lures.slice().map(function (x) { return { x: x, s: -Math.abs(x.close - close) + rnd() * 0.9 }; });
    L.sort(function (p, q) { return q.s - p.s; });
    return L.slice(0, n).map(function (p) { return p.x; });
  };
  F.shuffle = function (o, rnd) { rnd = rnd || Math.random; for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = o[i]; o[i] = o[j]; o[j] = t; } return o; };

  /* ---------- 2. the pressure dial (rules 2.3 and 3) ----------
     o = { steps: [ {name, ...the game's knobs} ... lowest first ], every: 4, start: 0, warm: { first: 10, need: 8 } }
     answer(ok) after every answer. Returns { step, changed: +1 | -1 | 0, stuck }.
     - Warm-up: no pressure (step 0) until he gets 8 of his first 10 right at the easy pace; if not, the warm-up starts again.
     - Then every `every` answers: all right -> one step up; half or fewer right -> one step down (about 8 of 10 right).
     - stuck: at step 0 he missed 3 of his last 5, so the game stops and shows "How to do it", not more speed. */
  F.pressure = function (o) {
    o = o || {}; var steps = o.steps || [{}], every = o.every || 4, warm = o.warm || { first: 10, need: 8 };
    var P = { step: o.start || 0, warmed: !!o.warmed, log: [], block: [], max: o.start || 0, ups: 0, downs: 0 };
    P.knobs = function () { return steps[P.step]; };
    P.answer = function (ok) {
      P.log.push(!!ok); var res = { step: P.step, changed: 0, stuck: false };
      if (!P.warmed) {
        var w = P.log.slice(-warm.first), rights = w.filter(Boolean).length;
        if (w.length >= warm.first && rights >= warm.need) { P.warmed = true; P.block = []; }
        else if (w.length >= warm.first) P.log = [];   /* start the warm-up again: no pressure on a shaky skill */
        if (P.log.length >= 5 && P.log.slice(-5).filter(function (x) { return !x; }).length >= 3) { res.stuck = true; P.log = []; }
        return res;
      }
      P.block.push(!!ok);
      if (P.step === 0) { var l5 = P.log.slice(-5); if (l5.length >= 5 && l5.filter(function (x) { return !x; }).length >= 3) { res.stuck = true; P.log = []; P.block = []; return res; } }
      if (P.block.length >= every) {
        var r = P.block.filter(Boolean).length;
        if (r === every && P.step < steps.length - 1) { P.step++; res.changed = 1; P.ups++; }
        else if (r <= every / 2 && P.step > 0) { P.step--; res.changed = -1; P.downs++; }
        P.block = [];
      }
      if (P.step > P.max) P.max = P.step;
      res.step = P.step; return res;
    };
    P.rate = function (n) { var w = P.log.slice(-(n || 10)); return w.length ? w.filter(Boolean).length / w.length : 0; };
    return P;
  };

  /* ---------- 3. the short daily session (rule 2.4): about 15 minutes of play a day, it ends by itself ----------
     o = { key, minutes: 15, ms (tests) }. Time counts only while the game runs (pause() / go()). Kept per day on this device. */
  F.session = function (o) {
    o = o || {}; var key = 'focus-' + (o.key || 'game'), MS = o.ms || (o.minutes || 15) * 60000;
    function ymd() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
    function load() { try { var x = JSON.parse(localStorage.getItem(key) || '{}'); return x.day === ymd() ? x : { day: ymd(), ms: 0 }; } catch (e) { return { day: ymd(), ms: 0 }; } }
    var st = load(), t0 = null;
    var S = {
      go: function () { if (t0 == null) t0 = Date.now(); },
      pause: function () { if (t0 != null) { st.ms += Date.now() - t0; t0 = null; S.save(); } },
      used: function () { return st.ms + (t0 != null ? Date.now() - t0 : 0); },
      left: function () { return Math.max(0, MS - S.used()); },
      done: function () { return S.left() <= 0; },
      part: function () { return Math.min(1, S.used() / MS); },
      save: function () { try { localStorage.setItem(key, JSON.stringify({ day: st.day, ms: st.ms })); } catch (e) {} },
      total: MS
    };
    addEventListener('pagehide', function () { S.pause(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) S.pause(); });
    return S;
  };

  /* ---------- 4. what the game reports: right answers, and which look-alikes caught him (rule 3) ---------- */
  var R = { right: 0, wrong: 0, caught: {}, facts: {} };
  F.note = function (fact, ok, lure) {
    var k = fact.a + ' ' + fact.op + ' ' + fact.b; R.facts[k] = R.facts[k] || { right: 0, wrong: 0 };
    if (ok) { R.right++; R.facts[k].right++; } else { R.wrong++; R.facts[k].wrong++; if (lure) R.caught[lure.kind] = (R.caught[lure.kind] || 0) + 1; }
  };
  F.report = function () { return JSON.parse(JSON.stringify(R)); };
  F.reset = function () { R = { right: 0, wrong: 0, caught: {}, facts: {} }; };

  /* ---------- 5. the switches (rule 3: steering and speed can be turned off, by him, his teacher or his parent) ----------
     Read from the address (?steer=0&speed=0, as a teacher or parent link) and kept on this device. */
  F.prefs = function (key) {
    var k = 'focus-prefs-' + (key || 'game'), p = { steer: true, speed: true };
    try { var s = JSON.parse(localStorage.getItem(k) || '{}'); if (s.steer === false) p.steer = false; if (s.speed === false) p.speed = false; } catch (e) {}
    var q = location.search; if (/[?&]steer=0(&|$)/.test(q)) p.steer = false; if (/[?&]speed=0(&|$)/.test(q)) p.speed = false;
    p.save = function () { try { localStorage.setItem(k, JSON.stringify({ steer: p.steer, speed: p.speed })); } catch (e) {} };
    return p;
  };
})();
