/* v2/app/g4-math/afr5.js: Grade 4 Math, add and take away fractions with the same bottom, and mixed numbers
   (program.json Level 4 "Add and subtract fractions and mixed numbers", MATH.FRAC.L05.02; 4.NF.B.3a, c, d).
   I can add and take away fractions with the same bottom, and mixed numbers. Builds on g4-math/mix5 (mixed numbers on the rope).
   TEACH, PRACTICE, DEEPEN (seat L-45-G4FRAC, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks;
   The River Run level W4 (add and take away fractions, then steer to the answer) does the practice. One model in both: the rope.
   The boat starts at the first number (a faded boat stays there) and hops one part at a time: forward to add, back to take away.
   He taps the float where it lands. The bottom names the size of each part, so it never changes: 2/5 + 1/5 = 3/5.
   Way 3, mixed numbers: the wholes hop from post to post, the parts from float to float (1 1/4 + 1 2/4 = 2 3/4).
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
    /* mixed numbers: wholes with wholes, parts with parts (no trade; the game's W4 has the trade) */
    mix: function (help, m) { var d = m ? m[0] : PV.pick([3, 4]), w1, a1, w2, a2;
      if (m) { w1 = m[1]; a1 = m[2]; w2 = m[3]; a2 = m[4]; } else do { w1 = R(1, 2); a1 = R(1, d - 1); w2 = 1; a2 = R(1, d - 1); } while (a1 + a2 >= d || w1 + w2 > 2);
      var s = w1 * d + a1, n = s + w2 * d + a2;
      return RO.act({ W: 3, d: d, help: help, start: s, ans: n, say: w1 + ' and ' + a1 + '/' + d + ' + ' + w2 + ' and ' + a2 + '/' + d + '. Where does it land?', show: B(mn(w1, a1, d) + ' + ' + mn(w2, a2, d) + ' = ' + red),
        line: 'Hop ' + w2 + ' whole, then ' + a2 + ' ' + (a2 > 1 ? 'parts' : 'part') + '.', qline: 'Tap where the boat lands.', text: function (k) { return sx(k, d); }, short: w1 + ' ' + a1 + '/' + d + ' + ' + w2 + ' ' + a2 + '/' + d, pay: 'Landed!',
        why: 'Wholes: ' + w1 + ' + ' + w2 + ' = ' + (w1 + w2) + '. Parts: ' + a1 + '/' + d + ' + ' + a2 + '/' + d + ' = ' + (a1 + a2) + '/' + d + '. <b>' + (w1 + w2) + ' and ' + (a1 + a2) + '/' + d + '</b>.' }); },
    /* Eli's slip: he adds the bottoms too */
    eli: function () { var d = PV.pick([4, 5, 6]), a = R(1, d - 2), b = R(1, d - 1 - a), n = a + b;
      return RO.act({ W: 1, d: d, start: a, ans: n, say: 'Eli says ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + n + '/' + 2 * d + '. Fix it.', show: B(a + '/' + d + ' + ' + b + '/' + d + ' = ' + red + '/' + d),
        qline: 'Tap the real answer.', short: 'Eli ' + a + '/' + d + ' + ' + b + '/' + d, pay: 'Fixed!',
        why: 'The parts are still ' + NM[d] + '. Do not add the bottoms. <b>' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + n + '/' + d + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Add', n: 2, gen: function (k) { return I.add(k === 0, k === 1); } },
    { name: 'Take away', n: 2, gen: function (k) { return I.sub(k === 0); } },
    { name: 'Mixed numbers', n: 2, gen: function (k) { return I.mix(k === 0); } }
  ];
  var checkSet = function () { return [I.add(), I.sub(), I.eli(), I.mix(), I.add(false, true), I.sub()]; };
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
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: mixed numbers', run: function (sc) {
    RO.watch(sc, 'Watch me: ' + mn(1, 1, 4) + ' + ' + mn(1, 2, 4) + '.', [
      { line: 'The boat starts at 1 and 1/4.', rope: { W: 3, d: 4, labels: true, boat: 5, boatText: sx(5, 4) } },
      { line: 'Add the whole: post to post. 2 and 1/4.', rope: { W: 3, d: 4, labels: true, start: 5, boat: 9, boatText: sx(9, 4) } },
      { line: 'Add 2 fourths: 2 and 3/4.', rope: { W: 3, d: 4, labels: true, start: 9, boat: 11, boatText: sx(11, 4) } },
      { line: 'Wholes with wholes, parts with parts: <b>' + mn(2, 3, 4) + '</b>.', rope: { W: 3, d: 4, labels: true, start: 5, boat: 11, boatText: sx(11, 4) } }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop the whole first. Then the parts.', false]; PV.ask(sc, I.mix(true, [3, 1, 1, 1, 1]), 'learn', PV.go); } });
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
