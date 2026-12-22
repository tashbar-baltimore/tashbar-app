/* v2/app/g4-math/afr5.js: Grade 4 Math, add and take away fractions with the same bottom, and mixed numbers
   (program.json Level 4 "Add and subtract fractions and mixed numbers", MATH.FRAC.L05.02; 4.NF.B.3a, c, d).
   I can add and take away fractions with the same bottom, and mixed numbers. Builds on g4-math/mix5 (mixed numbers on the rope).
   TEACH, PRACTICE, DEEPEN (seat L-45-G4FRAC, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks;
   The River Run level W4 (add and take away fractions, then steer to the answer) does the practice. One model in both: the rope.
   The boat starts at the first number (a faded boat stays there) and hops one part at a time: forward to add, back to take away.
   He taps the float where it lands. The bottom names the size of each part, so it never changes: 2/5 + 1/5 = 3/5.
   Way 3, a mixed number and a fraction (The River Run W4's kinds): past a post going on (1 3/4 + 2/4 = 2 1/4), back past a post (2 1/4 - 3/4 = 1 2/4).
   The mistake taught head-on (in the check): Eli adds the bottoms too (2/5 + 1/5 = 3/10); he finds the real answer on the rope.
   Teach it again, another way (L.reteach): say the parts as words, "2 fifths and 1 fifth make 3 fifths", like 2 boats and 1 boat.
   Art: game-river-open-3 (the scene, from the River Run), the River Run cargo cut-outs (the grower). The rope is drawn as interface. */
(function () {
  var R = PV.rnd, B = RO.big, mn = RO.mn;
  var END = { pic: '/pics/game-river-map.webp', alt: 'A painted map of the river winding past a pine forest and rapids down to a harbour town' };
  var red = '<span style="color:#e0452b">?</span>';
  var NM = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 8: 'eighths' };
  var sx = function (k, d) { return RO.smix(k, d); };
  var I = {
    /* add: the boat at a/d hops b parts on; past: the sum goes past 1 (the rope runs to 2) */
    add: function (help, past) { var d = PV.pick([4, 5, 6, 8]), a, b; do { a = R(1, d - 1); b = R(1, d - 1); } while (past ? a + b <= d : a + b >= d);
      var W = past ? 2 : 1, n = a + b;
      return RO.act({ W: W, d: d, help: help, start: a, ans: n, say: a + '/' + d + ' + ' + b + '/' + d + '. Where does it land?', show: B(a + '/' + d + ' + ' + b + '/' + d + ' = ' + red + '/' + d),
        line: 'Hop ' + b + ' ' + (b > 1 ? NM[d] : NM[d].slice(0, -1)) + ' on. Tap where it lands.', qline: 'Tap where the boat lands.', short: a + '/' + d + ' + ' + b + '/' + d, pay: n + '/' + d + '!',
        why: a + ' ' + NM[d] + ' and ' + b + ' more make ' + n + ' ' + NM[d] + '. The bottom stays ' + d + ': <b>' + n + '/' + d + '</b>.' }); },
    /* take away: the boat at a/d hops b parts back */
    sub: function (help) { var d = PV.pick([4, 5, 6, 8]), a = R(2, d), b = R(1, a - 1), n = a - b;
      return RO.act({ W: 1, d: d, help: help, start: a, ans: n, say: a + '/' + d + ' − ' + b + '/' + d + '. Where does it land?', show: B(a + '/' + d + ' − ' + b + '/' + d + ' = ' + red + '/' + d),
        line: 'Hop ' + b + ' back. Tap where it lands.', qline: 'Tap where the boat lands.', short: a + '/' + d + ' − ' + b + '/' + d, pay: n + '/' + d + '!',
        why: a + ' ' + NM[d] + ' take away ' + b + ' leaves ' + n + '. The bottom stays ' + d + ': <b>' + n + '/' + d + '</b>.' }); },
    /* a mixed number and a fraction, as The River Run W4 asks: kind 'cross' (plus, past the next post), 'keep' (take away, the wholes stay),
       'borrow' (take away more parts than there are: back past the post). The boat hops part by part; posts show the wholes. */
    mix: function (help, kind, fix) { kind = kind || PV.pick(['cross', 'keep', 'borrow']);
      var v = fix || RO.fresh(function () { var d = PV.pick(kind === 'cross' ? [2, 3, 4, 5] : [3, 4, 5]), w, a, b;
          do { w = kind === 'cross' ? 1 : R(1, 2); a = R(1, d - 1); b = R(1, d - 1); } while ((kind === 'cross' ? a + b < d : kind === 'keep' ? a <= b : a >= b) || [[3, 1, 2, 2], [3, 2, 1, 2], [4, 1, 3, 2], [4, 2, 1, 3]].some(function (t) { return t[0] === d && t[1] === w && t[2] === a && t[3] === b; }));   /* never a problem from Watch me or Together */
          return [d, w, a, b]; }), d = v[0], w = v[1], a = v[2], b = v[3], plus = kind === 'cross', s0 = w * d + a, n = plus ? s0 + b : s0 - b, op = plus ? ' + ' : ' − ';
      var why = plus ? w + ' and ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + w + ' and ' + (a + b) + '/' + d + '. ' + d + '/' + d + ' make a whole: <b>' + RO.mixSay(n, d) + '</b>.'
        : kind === 'keep' ? 'Take ' + b + '/' + d + ' from ' + a + '/' + d + '. Keep the ' + w + (w > 1 ? ' wholes' : ' whole') + ': <b>' + RO.mixSay(n, d) + '</b>.'
        : 'Only ' + a + ' ' + (a > 1 ? 'parts' : 'part') + ', so hop back past post ' + w + '. ' + s0 + '/' + d + ' − ' + b + '/' + d + ' = ' + n + '/' + d + ': <b>' + RO.mixSay(n, d) + '</b>.';
      return RO.act({ W: 3, d: d, help: help, lab: function (k) { return RO.smix(k, d); }, start: s0, ans: n, say: w + ' and ' + a + '/' + d + (plus ? ' + ' : ' take away ') + b + '/' + d + '. Where does it land?',
        show: B(mn(w, a, d) + op + b + '/' + d + ' = ' + red), line: 'Hop ' + b + (plus ? ' on' : ' back') + ', one part at a time.', qline: 'Tap where the boat lands.', text: function (k) { return sx(k, d); },
        short: w + ' ' + a + '/' + d + op + b + '/' + d, pay: RO.mixSay(n, d) + '!', why: why }); },
    /* Eli's slip: he adds the bottoms too */
    eli: function () { var d = PV.pick([4, 5, 6]), a = R(1, d - 2), b = R(1, d - 1 - a), n = a + b;
      return RO.act({ W: 1, d: d, start: a, ans: n, say: 'Eli says ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + n + '/' + 2 * d + '. Fix it.', show: B(a + '/' + d + ' + ' + b + '/' + d + ' = ' + red + '/' + d),
        qline: 'Tap the real answer.', short: 'Eli ' + a + '/' + d + ' + ' + b + '/' + d, pay: 'Fixed!',
        why: 'The parts are still ' + NM[d] + '. Do not add the bottoms. <b>' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + n + '/' + d + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Add', n: 2, gen: function (k) { return I.add(k === 0, k === 1); } },
    { name: 'Take away', n: 2, gen: function (k) { return I.sub(k === 0); } },
    { name: 'Mixed numbers', n: 2, gen: function (k) { return I.mix(false, k ? PV.pick(['keep', 'borrow']) : 'cross'); } }
  ];
  var checkSet = function () { return [I.add(), I.sub(), I.eli(), I.mix(false, 'cross'), I.add(false, true), I.mix(false, PV.pick(['keep', 'borrow']))]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>add</em> and <em>take away</em> parts.') + '<p class="hline">The boat hops from float to float.</p>');
    RO.put({ W: 1, d: 5, labels: true, start: 2, boat: 3, boatText: '3/5' }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var d = PV.pick([3, 4]), a = R(1, d - 1);
    PV.ask(sc, RO.act({ W: 2, d: d, ans: d + a, say: 'Warm-up. Tap 1 and ' + a + '/' + d + '.', show: B(mn(1, a, d)), line: 'Go to post 1. Then count on.', text: function (k) { return sx(k, d); }, short: 'tap 1 ' + a + '/' + d, why: 'Post 1, then ' + a + ' more: <b>1 and ' + a + '/' + d + '</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: add', run: function (sc) {
    RO.watch(sc, 'Watch me: <em>2/5 + 1/5</em>.', [
      { line: 'The boat starts at 2/5.', rope: { W: 1, d: 5, labels: true, boat: 2, boatText: '2/5' } },
      { line: 'It hops 1 fifth on. It lands on 3/5.', rope: { W: 1, d: 5, labels: true, start: 2, boat: 3, boatText: '3/5' } },
      { line: 'The parts are still fifths. The bottom stays 5.', rope: { W: 1, d: 5, labels: true, start: 2, boat: 3, boatText: '3/5' } },
      { line: '<b>2/5 + 1/5 = 3/5</b>.', rope: { W: 1, d: 5, labels: true, boat: 3, boatText: '2/5 + 1/5 = 3/5' } }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the hops on. The bottom stays.', false]; PV.ask(sc, I.add(true), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: take away', run: function (sc) {
    RO.watch(sc, 'Watch me: <em>7/8 − 3/8</em>.', [
      { line: 'The boat starts at 7/8.', rope: { W: 1, d: 8, labels: true, boat: 7, boatText: '7/8' } },
      { line: 'It hops 3 eighths back.', rope: { W: 1, d: 8, labels: true, start: 7, boat: 4, boatText: '4/8' } },
      { line: '<b>7/8 − 3/8 = 4/8</b>. The bottom stays 8.', rope: { W: 1, d: 8, labels: true, boat: 4, boatText: '7/8 − 3/8 = 4/8' } }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop back. Count each hop.', false]; PV.ask(sc, I.sub(true), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: past a post', run: function (sc) {
    RO.watch(sc, 'Watch me: ' + mn(1, 3, 4) + ' + 2/4.', [
      { line: 'The boat starts at 1 and 3/4.', rope: { W: 3, d: 4, labels: true, lab: function (k) { return sx(k, 4); }, boat: 7, boatText: sx(7, 4) } },
      { line: 'It hops 2 fourths on. It passes post 2.', rope: { W: 3, d: 4, labels: true, lab: function (k) { return sx(k, 4); }, start: 7, boat: 9, boatText: sx(9, 4) } },
      { line: '4 fourths make a whole. So it is <b>' + mn(2, 1, 4) + '</b>.', rope: { W: 3, d: 4, labels: true, lab: function (k) { return sx(k, 4); }, start: 7, boat: 9, boatText: sx(9, 4) } }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop one part at a time. Watch the post.', false]; PV.ask(sc, I.mix(true, 'cross', [3, 1, 2, 2]), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: back past a post', run: function (sc) {
    RO.watch(sc, 'Watch me: ' + mn(2, 1, 4) + ' − 3/4.', [
      { line: 'The boat starts at 2 and 1/4.', rope: { W: 3, d: 4, labels: true, lab: function (k) { return sx(k, 4); }, boat: 9, boatText: sx(9, 4) } },
      { line: 'Only 1 fourth before post 2. Hop back 3.', rope: { W: 3, d: 4, labels: true, lab: function (k) { return sx(k, 4); }, start: 9, boat: 6, boatText: sx(6, 4) } },
      { line: 'It passes post 2. It lands on <b>' + mn(1, 2, 4) + '</b>.', rope: { W: 3, d: 4, labels: true, lab: function (k) { return sx(k, 4); }, start: 9, boat: 6, boatText: sx(6, 4) } }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop back one part at a time.', false]; PV.ask(sc, I.mix(true, 'borrow', [3, 2, 1, 2]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'The bottom <em>stays</em>!', pic: END.pic, alt: END.alt, title: 'Down the river', home: 'Pour 1/4 cup of water, then 2/4 more. How much?' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: say the parts as words. 2 fifths and 1 fifth make 3 fifths, like 2 boats and 1 boat make 3 boats. */
  var reteach = function (sc, back) {
    RO.watch(sc, 'Let\'s see it <em>another way</em>.', [
      { line: 'Say it in words: 2 fifths + 1 fifth.', rope: { W: 1, d: 5, labels: true, boat: 2, boatText: '2 fifths' } },
      { line: '2 boats and 1 boat make 3 boats.', rope: { W: 1, d: 5, labels: true, start: 2, boat: 3, boatText: '3 fifths' } },
      { line: '2 fifths and 1 fifth make 3 fifths.', rope: { W: 1, d: 5, labels: true, start: 2, boat: 3, boatText: '3/5' } },
      { line: 'Fifths stay fifths. <b>3/5</b>, not 3/10.', rope: { W: 1, d: 5, labels: true, boat: 3, boatText: '3/5' } }], 'Try again',
      function () { PV.ask(sc, I.add(true), 'learn', function () { back(); }); }, true);
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: RO.SCENE, reteach: reteach, id: 'g4-afr5', skill: 'I can add and take away fractions with the same bottom, and mixed numbers.', builds: 'Mixed numbers and fractions on the rope (Level 4)', game: { game: 'river', skill: 'MATH.FRAC.L05.02', lv: 'W4' }, grower: { label: 'Cargo', slots: 16 }, screens: S }); });
})();
