/* v2/app/games/sky-bridges/help.js: THE SKY BRIDGES 2.0, the words and pictures (window.SKYHELP). It never holds a rule for right or wrong:
   the WHY after a miss is drawn from THE JUDGE's answer (SKYBANK.judge), and "How to do it" never says the answer.
   The steps are the lessons' own words: v2/app/g3-math/times1..times4 and div2 (Grade 3), and the Grade 2 fact strategies (doubles,
   near doubles, make 10, add 9 as 10 less 1, think addition to take away). */
(function () {
  var BLUE = '#2a74c8', GOLD = '#f2b433';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var SIGN = { '+': '+', '+?': '+', '-': '−', '×': '×', '÷': '÷' }, WORD = { '+': 'plus', '+?': 'plus', '-': 'take away', '×': 'times', '÷': 'divided by' };
  function show(it) {
    if (it.op === 'ex') return { html: (EXK[it.lv] ? esc(it.t).replace(/ ([=+\u2212\u00d7\u00f7<>:]) /g, '\u00a0$1\u00a0').replace(/(\d) (m|L|min)\b/g, '$1\u00a0$2') : esc(it.t)).replace('{in}', '{in}'), say: it.s, tag: '' };   /* c10: an equation never breaks inside itself (SKY-L8 note) */   /* Level 6: the fact is written out */
    var a = it.a, b = it.b, op = it.op, s = SIGN[op];
    var b1 = function (n, c) { return '<b style="color:' + c + '">' + n + '</b>'; };
    /* the map's word kinds (seat 2G2): the same fact, said the way its lesson says it */
    if (it.kind === 'rows') return { html: '<span class="sk-words">' + b1(a, BLUE) + ' rows of ' + b1(b, GOLD) + ' = {in}</span>', say: a + ' rows of ' + b + ' chairs. How many chairs?', tag: '' };
    if (it.kind === 'groups') return { html: '<span class="sk-words">' + a + ' groups of ' + b + ': {in} in all</span>',   /* G-SKY: in words, as times0 teaches (baskets of 2, 5, 10) */ say: a + (a === 1 ? ' group of ' : ' groups of ') + b, tag: '' };
    if (it.kind === 'share') return { html: '<span class="sk-words">Share ' + a + ' into ' + b1(b, BLUE) + ' groups: {in} each</span>', say: 'Share ' + a + ' into ' + b + ' equal groups. How many in each?', tag: '' };
    if (it.kind === 'many') return { html: '<span class="sk-words">' + b1(a, BLUE) + ' times as many as ' + b1(b, GOLD) + ' = {in}</span>', say: a + ' times as many as ' + b, tag: '' };
    if (it.kind === 'pair') return { html: a + ' = ' + b + ' × {in}', say: a + ' equals ' + b + ' times what?', tag: '' };
    if (op === '+?') return { html: b1(a, BLUE) + ' ' + s + ' {in} = ' + b, say: a + ' plus what makes ' + b + '?', tag: '' };
    if (op === '+') return { html: b1(a, BLUE) + ' ' + s + ' ' + b1(b, GOLD) + ' = {in}', say: a + ' plus ' + b, tag: '' };
    if (op === '-') return { html: a + ' ' + s + ' ' + b1(b, BLUE) + ' = {in}', say: a + ' take away ' + b, tag: '' };   /* the part he knows is blue, as on the beam */
    return { html: a + ' ' + s + ' ' + b + ' = {in}', say: a + ' ' + WORD[op] + ' ' + b, tag: '' };
  }
  /* the lesson's step for this kind of fact (the "Remember:" line); never the answer */
  /* Level 6 (the Cloud Citadel): how to do each kind, and a worked example that is never the card's own fact */
  var EXS = {
    X7: [['Powers first: 4\u00b2 means 4 \u00d7 4.', 'Then times and divide, then plus and minus. Brackets go before all of them.'], ['Example: 2 + 3 \u00d7 5. Times first: 15. Then 2 + 15 = 17.', 'Example: 3\u00b2 + 1. Power first: 9. Then 9 + 1 = 10.']],
    P7: [['Look for numbers that make 10 or 100 together.', 'Or split a number: 6 \u00d7 23 = 6 \u00d7 20 + 6 \u00d7 3.'], ['Example: 25 \u00d7 7 \u00d7 4. 25 \u00d7 4 = 100, so 7 \u00d7 100 = 700.', 'Example: 4 \u00d7 31. 4 \u00d7 30 = 120, 4 \u00d7 1 = 4. 124.']],
    I7: [['Adding a negative is taking away.', 'Taking away a negative is adding. Use a number line.'], ['Example: \u22122 + 8. Start at \u22122, move 8 right: 6.', 'Example: 4 \u2212 (\u22123) = 4 + 3 = 7.']],
    I8: [['Multiply or divide the numbers.', 'Two negatives make a positive.'], ['Example: (\u22123) \u00d7 (\u22124) = 12.', 'Example: (\u221220) \u00f7 (\u22125) = 4.']],
    V7: [['Put the number in place of the letter.', '3n means 3 \u00d7 n. \u221a49 asks: what times itself is 49?'], ['Example: n = 2, so 4n + 1 = 4 \u00d7 2 + 1 = 9.', 'Example: \u221a9 = 3, because 3 \u00d7 3 = 9.']],
    F7: [['Fraction times a whole number: multiply the top, keep the bottom, then divide.', 'A mixed number becomes one fraction first.', 'Dividing by a fraction: flip it, then multiply.'], ['Example: 2/3 \u00d7 6 = 12/3 = 4.', 'Example: 1\u2153 \u00d7 3 = 4/3 \u00d7 3 = 12/3 = 4.', 'Example: 2 \u00f7 1/3 = 2 \u00d7 3/1 = 6.']],
    RA: [['Different signs: take the smaller size from the bigger. Keep the sign of the bigger.', 'Taking away a negative is adding.'], ['Example: \u22121.5 + 4.5. Different signs: 4.5 \u2212 1.5 = 3. The 4.5 is bigger and plus: 3.', 'Example: 3/5 \u2212 (\u22122/5) = 3/5 + 2/5 = 1.']],
    RB: [['Multiply or divide the numbers.', 'Two negatives make a positive. Dividing by 1/2 is times 2.'], ['Example: (\u22120.5) \u00d7 (\u22128) = 4.', 'Example: (\u22123) \u00f7 (\u22121/2) = 3 \u00d7 2 = 6.']],
    S8: [['Times everything in the brackets.', 'Put like terms together: x with x, numbers with numbers.'], ['Example: 2(x + 5) = 2x + 10.', 'Example: 3x + 4x = 7x.']],
    E8: [['Undo the plus or minus first, on both sides.', 'Then undo the times or divide.'], ['Example: 2x + 1 = 9. Take 1: 2x = 8. Divide by 2: x = 4.', 'Example: x \u00f7 2 + 1 = 6. Take 1: x \u00f7 2 = 5. Times 2: x = 10.']],
    NS: [['Below zero is negative. Write each number with its sign.', 'Up or warmer: add. Down or colder: take away. Taking away a negative is adding.'], ['Example: \u22122\u00b0 at night, 6\u00b0 at noon. 6 \u2212 (\u22122) = 6 + 2 = 8.', 'Example: a diver at \u221210 m comes up 3 m: \u221210 + 3 = \u22127.']],
    IQ: [['x on both sides: take the smaller x from both sides first.', 'Then undo the plus or minus, then the times. For > or <, find the edge, then the next whole number past it.'], ['Example: 4x + 1 = 2x + 9. Take 2x: 2x + 1 = 9. Take 1: 2x = 8. x = 4.', 'Example: x + 2 > 5. Take 2: x > 3. The smallest whole x is 4.']],
    PR: [['Find the rate for one: divide.', 'A proportion: find what the first number was times by, and times the other by the same.'], ['Example: 4 pens cost $12. One costs 12 \u00f7 4 = $3.', 'Example: 2 : 3 = 10 : ?. 2 \u00d7 5 = 10, so 3 \u00d7 5 = 15.']],
    SC: [['The scale says what 1 unit on the drawing stands for.', 'Drawing to real: times by the scale. Real to drawing: divide.'], ['Example: 1 cm = 2 km. 6 cm = 6 \u00d7 2 = 12 km.', 'Example: 1 cm = 3 m. A 15 m wall: 15 \u00f7 3 = 5 cm.']],
    PC: [['Percent means out of 100: 30% = 0.30.', 'Percent of change: the change divided by the old price.'], ['Example: 30% of 20 = 0.30 \u00d7 20 = 6.', 'Example: $20 to $22. The change is 2. 2 \u00f7 20 = 0.10 = 10%.']],
    FN: [['Times first, then add.', 'To find x from y: take away the added number, then divide.', 'A pattern: find the step. Term n = term 1 + (n \u2212 1) \u00d7 step.'], ['Example: y = 3x + 1. x = 2: 3 \u00d7 2 = 6, + 1 = 7.', 'Example: 2, 5, 8, ... Term 10 = 2 + 9 \u00d7 3 = 29.']],
    SL: [['Slope is rise over run: up \u00f7 across.', 'Rise: the second y minus the first. Run: the second x minus the first.'], ['Example: (1, 2) and (3, 8). Rise 6, run 2. 6 \u00f7 2 = 3.', 'Example: y goes 1, 5, 9. Each step is 4: the slope is 4.']],
    LN: [['In y = mx + b, m is the number with x: the slope.', 'b is the number added: where the line crosses the y-axis. b = y \u2212 m \u00d7 x.'], ['Example: y = 4x + 9. The slope is 4. It crosses at 9.', 'Example: slope 3, through (1, 8). b = 8 \u2212 3 \u00d7 1 = 5.']],
    MS: [['Share first: times everything in the brackets.', 'Put like terms together. Then undo the plus or minus, then the times.'], ['Example: 2(x + 4) = 14. 2x + 8 = 14. 2x = 6. x = 3.', 'Example: 4x + x + 2 = 17. 5x + 2 = 17. 5x = 15. x = 3.']],
    SY: [['Set them equal: where the lines meet, the two y\'s are the same.', 'Swap in: put what y equals in place of y. Or add them: the y\'s cancel.'], ['Example: y = 2x and y = x + 3. 2x = x + 3, so x = 3.', 'Example: x + y = 10 and x \u2212 y = 2. Add them: 2x = 12, x = 6.']],
    NL: [['Linear: the same step each time. Not linear: the steps change.', 'Find the steps first. Doubling: times 2. Squares: the steps grow by 2 (3, 5, 7, 9).'], ['Example: 9, 18, 36, 72. It doubles: 72 \u00d7 2 = 144.', 'Example: y = x\u00b2 + 6. x = 2: 2 \u00d7 2 = 4, + 6 = 10.']],
    RT: [['\u221a asks: what times itself makes it?', '\u221b asks: what three times makes it?'], ['Example: \u221a289 = 17, because 17 \u00d7 17 = 289.', 'Example: \u221b729 = 9, because 9 \u00d7 9 \u00d7 9 = 729.']],
    RL: [['Rational: it can be a fraction. A decimal that ends or repeats is rational.', 'Irrational: \u221a of a number that is not a perfect square, and \u03c0. They never end and never repeat.'], ['Example: 0.9 = 9/10. \u221a16 = 4: rational.', 'Example: \u221a17 and 3\u03c0 are irrational.']],
    F5: [['Rows that come out even: that number is a factor. Rolls left over: it is not.', 'Prime: only 1 row works. Multiples: count by the row.'], ['Example: 26 rolls in 4 rows. 4 \u00d7 6 = 24. 2 left over.', 'Example: rows of 6. Row 3 ends at 18.']],
    T5: [['Times as many: same-size boxes. Multiply.', 'More than: single ones. Add. Read which it says!'], ['Example: 4 pans, 3 times as many: 3 \u00d7 4 = 12.', 'Example: 4 pans, 3 more: 4 + 3 = 7.']],
    AA: [['Covering is area: rows \u00d7 how many in a row.', 'A side is missing? Divide the area by the side you know.'], ['Example: 13 by 2. Area: 13 \u00d7 2 = 26.', 'Example: area 26, one side 2. 26 \u00f7 2 = 13.']],
    AR: [['Covering is area: length \u00d7 width.', 'Going around is perimeter: add every side.'], ['Example: 13 by 2. Area: 13 \u00d7 2 = 26.', 'Example: 13 by 2. Perimeter: 13 + 2 + 13 + 2 = 30.']],
    UN: [['Big unit to small: multiply by the fact.', 'Two parts: multiply, then add the small part.'], ['Example: 1 ft = 12 in. 10 ft = 10 \u00d7 12 = 120 in.', 'Example: 10 ft 3 in: 10 \u00d7 12 = 120, + 3 = 123 in.']],
    PL: [['Mode: the height with the most.', 'Median: put them in order first, then cross off from both ends.'], ['Example: 1, 2, 2, 7, 14. Mode 2.', 'Example: 1, 2, 4, 7, 14. The 3rd of 5: median 4.']],
    NG: [['Below 0 to above 0: up to 0, then up the rest.', 'Lower is colder: a bigger number below 0 is further down.'], ['Example: \u221213\u00b0 to 5\u00b0: 13 + 5 = 18.', 'Example: \u221220\u00b0 is colder than \u221214\u00b0.']],
    AN: [['Read the row whose 0 the ray sits on.', 'Parts side by side add up. Whole minus a part gives the other part.'], ['Example: a ray on the outside 0, the other at 50 outside: 50\u00b0.', 'Example: 65\u00b0 + 15\u00b0 = 80\u00b0. 180\u00b0 \u2212 65\u00b0 = 115\u00b0.']],
    CI: [['Around = 3.14 \u00d7 d. Given r, double it first.', 'Back: d = around \u00f7 3.14. r is half of d.'], ['Example: d = 300. 3.14 \u00d7 300 = 942.', 'Example: around 34.54. 34.54 \u00f7 3.14 = 11.']],
    GV: [['Volume = the base \u00d7 the height.', 'Triangle base: b \u00d7 height \u00f7 2. Cylinder base: 3.14 \u00d7 r \u00d7 r.'], ['Example: a box 11 by 2, height 10: 22 \u00d7 10 = 220.', 'Example: a triangle, b 2, height 11: 11. \u00d7 10 = 110.']],
    AZ: [['Parallelogram: base \u00d7 height (the straight-up height, never the slant).', 'Triangle: base \u00d7 height \u00f7 2. Trapezoid: average the bases, \u00d7 height.'], ['Example: base 13, height 3: 13 \u00d7 3 = 39.', 'Example: bases 3 and 15, height 2: 9 \u00d7 2 = 18.']],
    PU: [['Percent to a decimal, then multiply: 35% of 20 = 0.35 \u00d7 20.', 'A sale takes the part off: find the percent, then subtract it.'], ['Example: 35% of 20 = 7.', 'Example: $140, 50% off: 70 off, so $70.']],
    RO: [['A ratio table: every column is the first one times the same number.', 'The unit rate is the amount for 1: divide.'], ['Example: 4 cups make 11. For 33: 11 \u00d7 3, so 4 \u00d7 3 = 12.', 'Example: 9 trays cost $63: 63 \u00f7 9 = $7.']],
    SD: [['Mean: add them all, then share by how many.', 'Median: put them in order, take the middle. Range: biggest \u2212 smallest.'], ['Example: 2, 4, 9: 15 \u00f7 3 = 5.', 'Example: 13, 1, 6 in order: 1, 6, 13. Median 6. Range 12.']],
    BX: [['Volume (inside): length \u00d7 width \u00d7 height.', 'Surface area (outside): 2 \u00d7 (l\u00d7w + l\u00d7h + w\u00d7h).'], ['Example: 11 by 2 by 3: 66.', 'Example: 11 by 2 by 3: 2 \u00d7 (22 + 33 + 6) = 122.']],
    ES: [['Find the perfect square on each side (for 19: 16 and 25).', 'So \u221a19 is between 4 and 5, nearer the square that is nearer.'], ['Example: \u221a19: 16 < 19 < 25, so between 4 and 5.', 'Example: 19 is 3 from 16 and 6 from 25: nearer 4.']],
    PY: [['Long side: square the legs, add, take the root.', 'A leg: long side squared \u2212 the other leg squared, then the root.'], ['Example: legs 20 and 21: 400 + 441 = 841. \u221a841 = 29.', 'Example: long 29, leg 20: 841 \u2212 400 = 441. \u221a441 = 21.']],
    EQ: [['The = sign means both sides are the same amount.', 'Add up the full side. Then find what makes the other side the same.'], ['Example: 3 + 4 = 2 + ?: 3 + 4 = 7, and 2 + 5 = 7. So 5.', 'Example: 6 + 1 = 3 + 3 is not true: 7 and 6. Fix it: 3 + 4.']],
    EQ2: [['The = sign means both sides are the same amount.', 'Work out the full side first. Then find what makes the other side the same.'], ['Example: 9 + 2 = 4 + ?: 9 + 2 = 11, and 4 + 7 = 11. So 7.', 'Example: ? \u2212 2 = 3 + 3: 3 + 3 = 6, and 8 \u2212 2 = 6. So 8.']],
    OE: [['Make pairs. One left over: odd. None left over: even.', 'Big numbers: look at the ones. 0, 2, 4, 6, 8 are even.'], ['Example: 7 makes 3 pairs and 1 left over: odd.', 'Example: 94: the ones is 4, so 94 is even.']],
    PT: [['Find how each number gets to the next one: plus, or times?', 'Use the same rule again for the blank.'], ['Example: 11, 22, 33: add 11 each time. Next: 44.', 'Example: rule \u00d7 2: 7, 14, 28. Next: 56.']],
    EL: [['An hour has 60 minutes (not 100).', 'Jump to the next hour first, then add the minutes left.'], ['Example: 6:20 to 7:05: to 7:00 is 40, then 5 more. 45 minutes.', 'Example: 2 hr 5 min: 2 \u00d7 60 = 120, + 5 = 125 minutes.']],
    XP: [['Times adds the powers. Divide takes them away.', 'A power of a power multiplies. A big number: count how many places the point jumps.'], ['Example: 3\u00b2 \u00d7 3\u00b3 = 3\u2075.', 'Example: 4,200 = 4.2 \u00d7 10\u00b3. The point jumps 3 places.']],
    Q7: [['Do the opposite to both sides.', 'Check: put your answer back in.'], ['Example: x + 3 = 10. Take 3 from both sides: x = 7.', 'Example: 2x = 18. Divide both sides by 2: x = 9.']] };
  function steps(it) {
    if (it.op === 'ex') return (EXS[it.lv] || [['Work it out one step at a time.', 'Check your answer.']])[0];
    var a = it.a, b = it.b, op = it.op, lv = it.lv, lo = Math.min(a, b), hi = Math.max(a, b);
    if (it.kind === 'rows') return ['Add the rows: ' + b + ', ' + a + ' times.', 'Or count by ' + b + 's, ' + a + ' times.'];
    if (it.kind === 'groups') return b === 2 ? ['Groups of 2: count by 2s.', 'Count ' + a + ' jumps of 2.'] : ['Groups of ' + b + ': count by ' + b + 's.', 'Count ' + a + (a === 1 ? ' jump of ' : ' jumps of ') + b + '.'];
    if (it.kind === 'share') return ['Deal them out one at a time to ' + b + ' groups.', 'Or ask: ' + b + ' times what is ' + a + '?'];
    if (it.kind === 'many') return ['Draw a bar for ' + b + '.', 'Draw the same bar ' + a + ' times: ' + a + ' × ' + b + '.'];
    if (it.kind === 'pair') return ['A factor pair: two numbers that multiply to ' + a + '.', 'Count by ' + b + 's to ' + a + '. How many jumps?'];
    if (lv === 'C1') return op === '+' ? ['Start at ' + a + '.', 'Count on ' + b + '.'] : ['Taking away ' + b + '? Start at ' + a + '.', 'Count back ' + b + '.'];
    /* CORE-28: AT and AF say the lesson's own way (g1-math/add1 fills the first tray to 10; g2-math/fact1 fills the top bridge to 10),
       never 'add 10, then take 1 away', which neither lesson teaches */
    if (lv === 'AT' && op === '+') {   /* g1-math/add1: count them all (small), fill the first tray to 10 (past 10); no doubles or count on yet */
      if (a + b <= 10) return ['Put ' + a + '. Put ' + b + ' more.', 'Count them all, each one once.'];
      return [a + ' is in the first 10. It needs ' + (10 - a) + ' more.', 'Put ' + b + ' more: ' + (10 - a) + ' fill the 10, ' + (b - 10 + a) + ' go on.', 'Count how many in all.'];
    }
    if (lv === 'AF' && op === '+' && a === b) return ['Both numbers are the same.', a + ' and ' + a + ' make a double you know.'];   /* g2-math/fact1's words */
    if (lv === 'AF' && op === '+' && Math.abs(a - b) === 1) return ['The numbers are next door: ' + lo + ' and ' + hi + '.', 'Do ' + lo + ' + ' + lo + '. Then 1 more.'];
    if (lv === 'AF' && op === '+') {   /* g2-math/fact1: start with the big number */
      if (lo <= 3) return ['Start at ' + hi + '.', 'Put ' + lo + ' more: count on.'];
      return ['Start with the ' + hi + '. It needs ' + (10 - hi) + ' to make 10.', lo + ' is ' + (10 - hi) + ' and ' + (lo - 10 + hi) + '.', 'Then put the ' + (lo - 10 + hi) + ' left.'];
    }
    if (op === '+') {
      if (lv === 'A2' || a === b) return ['A double: the same number twice.', a === 0 ? 'Adding 0 changes nothing.' : a <= 2 ? 'Start at ' + a + '. Count on ' + a + ' more.' : a <= 5 ? 'Count by ' + a + 's two times.' : a === 10 ? '10 is one ten. How much is two tens?' : a > 10 ? 'Add the tens, then add the ones.' : '5 + 5 is 10. Then add ' + (a - 5) + ' + ' + (a - 5) + '.'];   /* a way in, not the question again (REV-G-SKY rev1) */
      if (Math.abs(a - b) === 1) return ['Near doubles: double the smaller number.', 'Double ' + lo + ', then 1 more.'];
      if (lo <= 2) return ['Adding ' + lo + '? Start at ' + hi + '.', 'Count on ' + lo + (lo === 1 ? ' more.' : lo === 0 ? ': nothing more.' : ' more.')];
      if (hi === 10) return ['Adding to 10? Keep the 10.', 'The ' + lo + ' goes in the ones place.'];   /* 10 + 8: a ten and 8 ones (review 2: no 'fill 10 up to 10') */
      if (hi === 9) return ['Adding 9? Add 10, then take 1 away.', hi === a ? b + ' + 10, then 1 less.' : a + ' + 10, then 1 less.'];
      if (hi === 8) return ['Adding 8? Add 10, then take 2 away.', (hi === a ? b : a) + ' + 10, then 2 less.'];
      if (a + b > 10) return ['Make a 10 first.', 'Take from ' + lo + ' to fill ' + hi + ' up to 10.', 'Then add what is left.'];
      return ['Start at the bigger number: ' + hi + '.', 'Count on ' + lo + '.'];
    }
    if (op === '+?') return lv === 'A3' ? ['Make 10: what goes with ' + a + '?', 'Count up from ' + a + ' to 10.'] : ['Count up from ' + a + ' to ' + b + '.', 'How many did you count?'];
    if (op === '-') return ['Think addition: ' + b + ' + ? = ' + a + '.', 'Count up from ' + b + ' to ' + a + '.'];
    if (op === '×') {
      if (it.unit === 10) { var t = a % 10 === 0 && a >= 10 ? a : b, sm = t === a ? b : a;   /* times tens: the small fact, then the tens (g3-math/times5) */
        return ['Small fact first: ' + (t === a ? (a / 10) + ' × ' + b : a + ' × ' + (b / 10)) + '.', 'Then put the 0 on the end.']; }
      if (lv === 'MQ') return a === 1 ? ['A square: 1 row of 1.', 'Times 1: the number stays the same.'] : hi > 5 ? ['A square: ' + a + ' rows of ' + a + '.', 'Break it apart: 5 × ' + a + ', then ' + (a - 5) + ' × ' + a + ' more.'] : ['A square: ' + a + ' rows of ' + a + '.', 'Count by ' + a + 's, ' + a + ' times.'];
      var n = { M1: lo, M2: 2, M3: (a === 10 || b === 10) ? 10 : 5, M4: 4, M5: 3, M6: 6, M7: 7, M8: 8, M9: 9, M11: 11, M12: 12 }[lv];
      if (n == null && (lv === 'MZ') && hi >= 11) n = hi;
      var other = n == null ? null : (a === n ? b : a), g = a + ' × ' + b + ' is ' + a + (a === 1 ? ' group of ' : ' groups of ') + b + '.';
      if (a === 0 || b === 0) return [a === 0 ? 'Zero groups of anything make nothing.' : 'Groups with nothing in them make nothing.', g];
      if (a === 1 || b === 1) return ['Times 1: the number stays the same.', hi > 10 ? 'One group, so nothing more is added.' : g];
      if (n === 2) return ['Times 2 is a double.', 'Double ' + other + '.'];
      if (n === 10) return ['Times 10 puts a 0 on the end.', 'Write ' + other + ', then the 0.'];
      if (n === 5) return ['Count by 5s, ' + other + ' times.', 'Or: times 10, then half.'];
      if (n === 3) return ['Times 3: a double and one more.', 'Double ' + other + ', then one more ' + other + '.'];
      if (n === 4) return ['Times 4: double, then double again.', 'Double ' + other + '. Double that.'];
      if (n === 6) return ['Times 6: times 3, then double.', '3 × ' + other + ', then double it.'];
      if (n === 7) return ['Times 7: 5 rows and 2 more.', '5 × ' + other + ', plus 2 × ' + other + '.'];
      if (n === 8) return ['Times 8: times 4, then double.', '4 × ' + other + ', then double it.'];
      if (n === 11) return ['Times 11: times 10, plus one more group.', '10 × ' + other + ', then add one more ' + other + '.'];
      if (n === 12) return ['Times 12: times 10, plus 2 groups.', '10 × ' + other + ', then add 2 × ' + other + '.'];
      if (n === 9) return ['Times 9: times 10, less one row.', '10 × ' + other + ', take away one ' + other + '.'];
      if (hi > 5) return ['Hard fact? Break it apart.', 'Break ' + hi + ' into 5 and ' + (hi - 5) + ': 5 × ' + lo + ', then ' + (hi - 5) + ' × ' + lo + ' more.', 'Or turn it around: ' + b + ' × ' + a + '.'];
      return ['Turn it around if it helps: ' + b + ' × ' + a + '.', 'Count by ' + hi + 's, ' + lo + ' times.'];
    }
    if (op === '÷') return ['Divide asks a times question.', a + ' ÷ ' + b + ' asks: ' + b + ' times what is ' + a + '?', 'Count up by ' + b + 's to ' + a + '.'];
    return [''];
  }
  /* a worked example of the same kind, never the fact on the card or its turnaround */
  var EX = { '+': [[6, 7, 'Example: 6 + 7. Double 6 is 12, one more: 13.'], [8, 5, 'Example: 8 + 5. 8 + 2 makes 10, 3 more: 13.'], [9, 4, 'Example: 9 + 4. 9 + 1 makes 10, 3 more: 13.']],
    '+?': [[6, 10, 'Example: 6 + ? = 10. Count up: 7, 8, 9, 10. That is 4.'], [8, 15, 'Example: 8 + ? = 15. Count up: 9 to 10 is 2, 10 to 15 is 5. That is 7.'], [3, 9, 'Example: 3 + ? = 9. Count up: 4, 5, 6, 7, 8, 9. That is 6.']],
    '-': [[12, 9, 'Example: 12 − 9. Count up from 9: 10, 11, 12. That is 3.'], [15, 7, 'Example: 15 − 7. Count up from 7: 3 to 10, 5 more to 15. That is 8.'], [17, 8, 'Example: 17 − 8. Count up from 8: 2 to 10, 7 more to 17. That is 9.']],
    '×': [[4, 7, 'Example: 4 × 7. Double 7 is 14. Double 14 is 28.'], [3, 6, 'Example: 3 × 6. Double 6 is 12, one more 6: 18.'], [7, 8, 'Example: 7 × 8. 5 × 8 is 40, 2 × 8 is 16: 56.']],
    '÷': [[24, 6, 'Example: 24 ÷ 6. Count by 6s: 6, 12, 18, 24. That is 4.'], [35, 5, 'Example: 35 ÷ 5. Count by 5s: 5, 10, 15, 20, 25, 30, 35. That is 7.'], [18, 2, 'Example: 18 ÷ 2. Count by 2s to 18: 9 jumps. That is 9.']] };
  var EXT = [[3, 50, 'Example: 3 × 50. 3 × 5 is 15, then the 0: 150.'], [6, 20, 'Example: 6 × 20. 6 × 2 is 12, then the 0: 120.'], [4, 70, 'Example: 4 × 70. 4 × 7 is 28, then the 0: 280.']];
  /* a level's own example, in its own strategy; k is the number every fact of the level shares (it may be on the card too) */
  var EXL = { 'C1+': { k: 0, ex: [[7, 2, 'Example: 7 + 2. Start at 7, count on: 8, 9.'], [8, 3, 'Example: 8 + 3. Start at 8, count on: 9, 10, 11.'], [5, 1, 'Example: 5 + 1. Start at 5, count on: 6.']] },
    'C1-': { k: 0, ex: [[9, 2, 'Example: 9 − 2. Start at 9, count back: 8, 7.'], [11, 3, 'Example: 11 − 3. Start at 11, count back: 10, 9, 8.'], [6, 1, 'Example: 6 − 1. Start at 6, count back: 5.']] },
    AT: { k: 0, ex: [[8, 5, 'Example: 8 + 5. 8 needs 2 to make 10. 5 is 2 and 3. 10 + 3 = 13.'], [6, 7, 'Example: 6 + 7. 6 needs 4 to make 10. 7 is 4 and 3. 10 + 3 = 13.'], [9, 8, 'Example: 9 + 8. 9 needs 1 to make 10. 8 is 1 and 7. 10 + 7 = 17.'], [9, 7, 'Example: 9 + 7. 9 needs 1 to make 10. 7 is 1 and 6. 10 + 6 = 16.'], [7, 6, 'Example: 7 + 6. 7 needs 3 to make 10. 6 is 3 and 3. 10 + 3 = 13.'], [9, 4, 'Example: 9 + 4. 9 needs 1 to make 10. 4 is 1 and 3. 10 + 3 = 13.']] },
    AT0: { k: 0, ex: [[4, 3, 'Example: 4 + 3. Put 4. Put 3 more. Count them all: 7.'], [5, 2, 'Example: 5 + 2. Put 5. Put 2 more. Count them all: 7.'], [6, 3, 'Example: 6 + 3. Put 6. Put 3 more. Count them all: 9.'], [7, 2, 'Example: 7 + 2. Put 7. Put 2 more. Count them all: 9.'], [6, 4, 'Example: 6 + 4. Put 6. Put 4 more. Count them all: 10.'], [6, 2, 'Example: 6 + 2. Put 6. Put 2 more. Count them all: 8.'], [7, 3, 'Example: 7 + 3. Put 7. Put 3 more. Count them all: 10.']] },
    AF: { k: 0, ex: [[8, 5, 'Example: 8 + 5. 8 needs 2 to make 10. 5 is 2 and 3. 10 + 3 = 13.'], [9, 6, 'Example: 9 + 6. 9 needs 1 to make 10. 6 is 1 and 5. 10 + 5 = 15.'], [8, 4, 'Example: 8 + 4. 8 needs 2 to make 10. 4 is 2 and 2. 10 + 2 = 12.'], [8, 6, 'Example: 8 + 6. 8 needs 2 to make 10. 6 is 2 and 4. 10 + 4 = 14.'], [9, 7, 'Example: 9 + 7. 9 needs 1 to make 10. 7 is 1 and 6. 10 + 6 = 16.']] },
    AFD: { k: 0, ex: [[5, 5, 'Example: 5 + 5. 5 and 5 make 10.'], [4, 4, 'Example: 4 + 4. 4 and 4 make 8.']] },
    AFN: { k: 0, ex: [[4, 5, 'Example: 4 + 5. 4 + 4 = 8. 1 more is 9.'], [3, 4, 'Example: 3 + 4. 3 + 3 = 6. 1 more is 7.']] },
    AFO: { k: 0, ex: [[7, 2, 'Example: 7 + 2. Start at 7. Put 2: 8, 9.'], [6, 3, 'Example: 6 + 3. Start at 6. Put 3: 7, 8, 9.']] },
    A2: { k: 0, ex: [[6, 6, 'Example: 6 + 6. Count by 6s two times: 6, 12.'], [8, 8, 'Example: 8 + 8. 5 + 5 is 10, 3 + 3 is 6: 16.'], [4, 4, 'Example: 4 + 4. Count by 4s two times: 4, 8.']] },   /* doubles teach doubles, not near doubles (REV-G-SKY rev1) */
    MQ: { k: 0, ex: [[6, 6, 'Example: 6 × 6. 5 × 6 is 30, one more 6: 36.'], [3, 3, 'Example: 3 × 3. Count by 3s: 3, 6, 9.'], [8, 8, 'Example: 8 × 8. 5 × 8 is 40, 3 × 8 is 24: 64.']] },
    M4: { k: 4, ex: [[4, 7, 'Example: 4 × 7. Double 7 is 14. Double 14 is 28.'], [4, 6, 'Example: 4 × 6. Double 6 is 12. Double 12 is 24.']] },
    M5: { k: 3, ex: [[3, 6, 'Example: 3 × 6. Double 6 is 12, one more 6: 18.'], [3, 7, 'Example: 3 × 7. Double 7 is 14, one more 7: 21.']] },
    M11: { k: 11, ex: [[3, 11, 'Example: 3 × 11. 10 × 3 is 30, one more 3: 33.'], [7, 11, 'Example: 7 × 11. 10 × 7 is 70, one more 7: 77.']] },
    M12: { k: 12, ex: [[3, 12, 'Example: 3 × 12. 10 × 3 is 30, 2 × 3 is 6: 36.'], [5, 12, 'Example: 5 × 12. 10 × 5 is 50, 2 × 5 is 10: 60.']] },
    R1: { k: 0, ex: [[3, 7, 'Example: 3 rows of 7. 7, 14, 21. That is 21 chairs.'], [4, 8, 'Example: 4 rows of 8. 8, 16, 24, 32. That is 32 chairs.'], [6, 7, 'Example: 6 rows of 7. 7, 14, 21, 28, 35, 42. That is 42 chairs.']] },
    E1: { k: 0, ex: [[3, 2, 'Example: 3 × 2. Count by 2s: 2, 4, 6.'], [4, 5, 'Example: 4 × 5. Count by 5s: 5, 10, 15, 20.'], [3, 10, 'Example: 3 × 10. Count by 10s: 10, 20, 30.'], [8, 3, 'Example: 8 × 3. Count by 3s: 3, 6, 9, 12, 15, 18, 21, 24.'], [7, 10, 'Example: 7 × 10. Count by 10s: 10, 20, 30, 40, 50, 60, 70.']] },
    H1: { k: 0, ex: [[8, 2, 'Example: share 8 into 2 groups. 2 × 4 is 8: 4 each.'], [9, 3, 'Example: share 9 into 3 groups. 3 × 3 is 9: 3 each.'], [30, 6, 'Example: share 30 into 6 groups. 6 × 5 is 30: 5 each.']] },
    D0: { k: 0, ex: [[18, 3, 'Example: share 18 into 3 groups. 3 × 6 is 18: 6 each.'], [20, 4, 'Example: share 20 into 4 groups. 4 × 5 is 20: 5 each.'], [28, 7, 'Example: share 28 into 7 groups. 7 × 4 is 28: 4 each.'], [63, 7, 'Example: share 63 into 7 groups. 7 × 9 is 63: 9 each.']] },
    TA: { k: 0, ex: [[3, 7, 'Example: 3 times as many as 7. Three bars of 7: 21.'], [4, 9, 'Example: 4 times as many as 9. Four bars of 9: 36.'], [7, 2, 'Example: 7 times as many as 2. Seven bars of 2: 14.'], [5, 8, 'Example: 5 times as many as 8. Five bars of 8: 40.']] },
    FP: { k: 0, ex: [[36, 4, 'Example: 36 = 4 × ?. Count by 4s to 36: 9 jumps. 4 and 9 are a factor pair.'], [30, 5, 'Example: 30 = 5 × ?. Count by 5s to 30: 6 jumps.'], [100, 20, 'Example: 100 = 20 × ?. Count by 20s to 100: 5 jumps.']] },
    D9: { k: 9, ex: [[36, 9, 'Example: 36 ÷ 9. 9 × 4 is 36. That is 4.'], [63, 9, 'Example: 63 ÷ 9. 9 × 7 is 63. That is 7.']] } };
  /* SKY-L8 review: the c10 cards' example is chosen by the card's own kind, with numbers that are not on any card of that kind */
  var EXK = {
    FN: [[/When x = /, 'Example: y = 7x + 2. x = 3: 7 \u00d7 3 = 21, then + 2: y = 23.'], [/when x = \{in\}/, 'Example: y = 7x + 3. y is 31. Take 3: 7x = 28. Divide by 7: x = 4.'],
      [/^Jar/, 'Example: jar 1 has 2 coins, 7 more each jar. Jar 10: 2 + 9 \u00d7 7 = 65.'], [/, \{in\}$/, 'Example: 6, 9, 12, 15, ... It goes up 3: 15 + 3 = 18.']],
    SL: [[/^\(/, 'Example: (1, 2) and (3, 8). Rise: 8 \u2212 2 = 6. Run: 3 \u2212 1 = 2. 6 \u00f7 2 = 3.'], [/^x: 0/, 'Example: y is 1, 9, 17, 25. Each step: 9 \u2212 1 = 8.'],
      [/tank/, 'Example: 8 L at 1 min, 20 L at 4 min. (20 \u2212 8) \u00f7 (4 \u2212 1) = 12 \u00f7 3 = 4 L a minute.'], [/path/, 'Example: up 80 m over 20 m across. 80 \u00f7 20 = 4.']],
    LN: [[/slope m/, 'Example: y = 9x + 2. The number with x is the slope: 9.'], [/crosses/, 'Example: y = 9x + 2. At x = 0, y = 2. It crosses at 2.'],
      [/^Slope/, 'Example: slope 6, through (1, 8). b = 8 \u2212 6 \u00d7 1 = 2.'], [/ride/i, 'Example: $5 to start, $4 a mile. 3 miles: 4 \u00d7 3 = 12, + $5 = $17.']],
    MS: [[/\) \+ x =/, 'Example: 4(x + 1) + x = 24. 4x + 4 + x = 5x + 4. 5x = 20. x = 4.'], [/\(x \u2212/, 'Example: 5(x \u2212 3) = 10. Share first: 5x \u2212 15 = 10. Add 15: 5x = 25. x = 5.'],
      [/\(x \+/, 'Example: 2(x + 4) = 14. Share first: 2x + 8 = 14. 2x = 6. x = 3.'], [/x \+ \d+x/, 'Example: 4x + x + 2 = 17. 5x + 2 = 17. 5x = 15. x = 3.']],
    SY: [[/They meet/, 'Example: y = 4x \u2212 1 and y = x + 8. 4x \u2212 1 = x + 8. 3x = 9. x = 3.'], [/Where they meet/, 'Example: y = 3x + 1 and y = x + 7. 2x = 6, x = 3. Then y = 3 + 7 = 10.'],
      [/^y = \d+x and/, 'Example: y = 6x and x + y = 14. x + 6x = 7x = 14. x = 2.'], [/^x \+ y/, 'Example: x + y = 10 and x \u2212 y = 2. Add them: 2x = 12. x = 6.']],
    NL: [[/Next step/, 'Example: 9, 18, 36, 72: steps 9, 18, 36 double, so the next step is 72. 11, 13, 15, 17: steps 2, 2, 2, so 2.'], [/^y: \d+, \d+, \d+, \d+/, 'Example: 9, 18, 36, 72 doubles: 72 \u00d7 2 = 144. 11, 14, 19, 26 has steps 3, 5, 7, so next 9: 26 + 9 = 35.'], [/^y = x/, 'Example: y = x\u00b2 + 6. When x = 2: 2 \u00d7 2 = 4, then + 6: y = 10.'],
      [/Tiles/, 'Example: side 5. Tiles: 5 \u00d7 5 = 25.'], [/Fence/, 'Example: side 5. Fence: 4 \u00d7 5 = 20.']],
    RT: [[/^\u221a/, 'Example: \u221a289. 17 \u00d7 17 = 289, so \u221a289 = 17.'], [/^\u221b/, 'Example: \u221b729. 9 \u00d7 9 \u00d7 9 = 729, so \u221b729 = 9.'],
      [/area/, 'Example: area 324. Side \u00d7 side = 324. \u221a324 = 18.'], [/cubes/, 'Example: 729 small cubes. 9 \u00d7 9 \u00d7 9 = 729: 9 on an edge.']],
    RL: [[/= \{in\}\//, 'Example: 0.9 = ?/10. 0.9 \u00d7 10 = 9. So 0.9 = 9/10.'], [/= 1\/\{in\}/, 'Example: 0.04 = 1/?. 1 \u00f7 25 = 0.04. So 1/25.'],
      [/Irrational count/, 'Example: \u221a17, 4, 3\u03c0, 1/2. \u221a17 and 3\u03c0 never end or repeat: 2.'], [/rational one/, 'Example: \u221a17, \u221a16, \u03c0. 16 = 4 \u00d7 4, so \u221a16 = 4: rational. The answer is 16.']],
    F5: [[/Left over/, 'Example: 26 rolls in 4 equal rows. 4 \u00d7 6 = 24. 26 \u2212 24 = 2 left over.'], [/Factor pairs/, 'Example: 10. 1 \u00d7 10, 2 \u00d7 5. That is 2 pairs.'],
      [/prime/, 'Example: 15, 19, 21. 15 = 3 \u00d7 5, 21 = 3 \u00d7 7. Only 19 makes just 1 row: prime.'], [/^Rows of/, 'Example: rows of 6. Row 3 ends at 6, 12, 18: 18.']],
    T5: [[/times as many\. Abba/, 'Example: Tzvi 2 pans, Abba 4 times as many. 4 boxes of 2: 8.'], [/more\. Abba/, 'Example: Tzvi 2 pans, Abba 4 more. 2 + 4 = 6.'],
      [/as many as Tzvi/, 'Example: Abba 10, 2 times as many as Tzvi. 10 \u00f7 2 = 5.'], [/How many times/, 'Example: Abba 10, Tzvi 5. 10 \u00f7 5 = 2 times.']],
    AA: [[/Area = \{in\}/, 'Example: a rug 13 ft by 2 ft. 13 \u00d7 2 = 26 sq ft.'], [/^Area \d/, 'Example: area 26, one side 2. 26 \u00f7 2 = 13.']],
    AR: [[/Area = \{in\}/, 'Example: a rug 13 ft by 2 ft. 13 \u00d7 2 = 26 sq ft.'], [/Perimeter = \{in\}/, 'Example: 13 ft by 2 ft. 13 + 2 + 13 + 2 = 30 ft.'],
      [/^Area \d/, 'Example: area 26, one side 2. 26 \u00f7 2 = 13.'], [/^Perimeter \d/, 'Example: perimeter 30, one side 2. 30 \u2212 4 = 26. Half: 13.']],
    UN: [[/^\d+ \w+ = \{in\}/, 'Example: 10 ft. 1 ft = 12 in. 10 \u00d7 12 = 120 in.'], [/^\d+ \w+ \d+ \w+ =/, 'Example: 10 ft 3 in. 10 \u00d7 12 = 120. + 3 = 123 in.'],
      [/saw off/, 'Example: a 10 ft board, saw off 4 in. 120 \u2212 4 = 116 in.'], [/tie on/, 'Example: a 10 ft rope, tie on 4 in. 120 + 4 = 124 in.']],
    PL: [[/Mode/, 'Example: 1, 2, 2, 7, 14. Two are 2: mode 2.'], [/Median/, 'Example: 7, 1, 14, 2, 4. In order: 1, 2, 4, 7, 14. Cross off the ends: 4.'],
      [/Range/, 'Example: shortest 1, tallest 14. 14 \u2212 1 = 13.'], [/Taller/, 'Example: 1, 2, 4, 7, 14. Taller than 4: 7 and 14. That is 2.']],
    NG: [[/^Morning/, 'Example: \u221213\u00b0 to 5\u00b0. Up to 0 is 13, then 5. 13 + 5 = 18.'], [/^Up from/, 'Example: \u221220\u00b0 up to \u221214\u00b0. Count up: 6.'],
      [/dropped/, 'Example: 14\u00b0, drops 20\u00b0. Down 14 to 0, then 6 more: \u22126\u00b0.'], [/^Colder/, 'Example: \u221220\u00b0 or \u221214\u00b0? \u221220\u00b0 is lower: colder.']],
    AN: [[/^From the/, 'Example: from the outside 0: 130 inside, 50 outside. Read outside: 50\u00b0.'], [/side by side/, 'Example: 65\u00b0 and 15\u00b0 side by side: 80\u00b0.'],
      [/^Whole/, 'Example: whole 140\u00b0, part 65\u00b0. 140 \u2212 65 = 75\u00b0.'], [/^(Square corner|Straight line)/, 'Example: a straight line, 180\u00b0. One part 65\u00b0. 180 \u2212 65 = 115\u00b0.']],
    CI: [[/wheel, d/, 'Example: d = 300. 3.14 \u00d7 300 = 942 cm.'], [/wheel, r/, 'Example: r = 150. d = 300. 3.14 \u00d7 300 = 942 cm.'], [/turns/, 'Example: d = 300. One turn: 942. 2 turns: 1,884 cm.'],
      [/d = \{in\}/, 'Example: around 34.54. 34.54 \u00f7 3.14 = 11.'], [/r = \{in\}/, 'Example: around 69.08. d = 69.08 \u00f7 3.14 = 22. r = 11.']],
    GV: [[/Triangle/, 'Example: b 2, height 11, length 10. 2 \u00d7 11 \u00f7 2 = 11. \u00d7 10 = 110.'], [/^Box/, 'Example: 11 by 2, height 10. 22 \u00d7 10 = 220.'],
      [/h = \{in\}/, 'Example: r = 10, V = 942. Base 314. 942 \u00f7 314 = 3.'], [/V = \{in\}/, 'Example: r = 10, h = 3. 3.14 \u00d7 10 \u00d7 10 = 314. \u00d7 3 = 942.']],
    AZ: [[/^Parallelogram: base/, 'Example: base 13, height 3, slant 4. 13 \u00d7 3 = 39.'], [/^Triangle/, 'Example: base 13, height 4. 13 \u00d7 4 = 52. \u00f7 2 = 26.'], [/^Trapezoid/, 'Example: bases 3 and 15, height 2. (3 + 15) \u00f7 2 = 9. 9 \u00d7 2 = 18.'], [/^Parallelogram: area/, 'Example: area 39, base 13. 39 \u00f7 13 = 3.']],
    PU: [[/off/, 'Example: $140, 50% off. 50% of 140 = 70. 140 \u2212 70 = $70.'], [/maaser/, 'Example: earned $40. Maaser: 40 \u00f7 10 = 4. 40 \u2212 4 = $36.'], [/^(25|50|75)%/, 'Example: 75% of 16. 16 \u00f7 4 = 4. \u00d7 3 = 12.'], [/%/, 'Example: 35% of 20. 0.35 \u00d7 20 = 7.']],
    RO: [[/cups/, 'Example: 4 cups make 11. For 33: 11 \u00d7 3, so 4 \u00d7 3 = 12 cups.'], [/trays/, 'Example: 9 trays cost $63. 63 \u00f7 9 = $7.'], [/Map/, 'Example: 1 cm = 13 km. 2 cm = 26 km.'], [/hamantaschen/, 'Example: 7 : 1. 21 hamantaschen: 7 \u00d7 3, so 1 \u00d7 3 = 3.']],
    SD: [[/^Mean of 4/, 'Example: mean 2 of 4 numbers, three are 1, 1, 1. 2 \u00d7 4 = 8. 8 \u2212 3 = 5.'], [/^Mean/, 'Example: 2, 4, 9. 15 \u00f7 3 = 5.'], [/^Median/, 'Example: 13, 1, 6. In order: 1, 6, 13. Median 6.'], [/^Range/, 'Example: 13, 1, 6. 13 \u2212 1 = 12.']],
    BX: [[/Volume =/, 'Example: 11 by 2 by 3. 11 \u00d7 2 \u00d7 3 = 66.'], [/wrap/, 'Example: 11 by 2 by 3. 2 \u00d7 (22 + 33 + 6) = 122.'], [/Height/, 'Example: volume 66, base 11 by 2. 66 \u00f7 22 = 3.'], [/Surface/, 'Example: cube side 2. 6 \u00d7 4 = 24.']],
    ES: [[/between \{in\}/, 'Example: \u221a19. 16 < 19 < 25. Between 4 and 5.'], [/and \{in\}/, 'Example: \u221a19. 16 < 19 < 25. Between 4 and 5.'], [/nearest/, 'Example: \u221a19. 3 from 16, 6 from 25. Nearest 4.'], [/below/, 'Example: 19. 4 \u00d7 4 = 16, 5 \u00d7 5 = 25. Below: 16.']],
    PY: [[/^Legs/, 'Example: legs 20 and 21. 400 + 441 = 841. \u221a841 = 29.'], [/^Long side/, 'Example: long 29, leg 20. 841 \u2212 400 = 441. \u221a441 = 21.'], [/\u00b2 \+/, 'Example: 1\u00b2 + 2\u00b2 = 1 + 4 = 5.'], [/Distance/, 'Example: (0, 0) to (20, 21). 400 + 441 = 841. \u221a841 = 29.']],
    EQ: [[/^Check/, 'Example: 5 + 1 = 2 + 4. 5 + 1 = 6. 2 + 4 = 6. Each side is 6.'], [/not true/, 'Example: 6 + 1 = 3 + 3 is not true. 6 + 1 = 7. 3 + 4 = 7. So 4.'], [/= \{in\}/, 'Example: 3 + 4 = ? + 2. 3 + 4 = 7. 5 + 2 = 7. So 5.'], [/\+ \{in\}/, 'Example: 3 + 4 = 2 + ?. 3 + 4 = 7. 2 + 5 = 7. So 5.']],
    EQ2: [[/^\{in\}/, 'Example: ? \u2212 2 = 3 + 3. 3 + 3 = 6. 8 \u2212 2 = 6. So 8.'], [/\u2212 \d+ = \d+ \+/, 'Example: 9 \u2212 2 = 3 + ?. 9 \u2212 2 = 7. 3 + 4 = 7. So 4.'], [/\+ \{in\}/, 'Example: 9 + 2 = 4 + ?. 9 + 2 = 11. 4 + 7 = 11. So 7.']],
    OE: [[/odd\?/, 'Example: 8, 7, 4. 7 makes 3 pairs and 1 left over. 7 is odd.'], [/socks/, 'Example: 11 socks. 5 pairs and 1 left over.'], [/even\?/, 'Example: 33, 94, 51. The ones of 94 is 4: even.'], [/Count by 2s/, 'Example: 22, 24, 26. Add 2: 28.']],
    PT: [[/^Rule/, 'Example: rule \u00d7 2: 7, 14, 28. 28 \u00d7 2 = 56.'], [/^\d+, \{in\}/, 'Example: 1, ?, 21, 31. Add 10. 1 + 10 = 11.'], [/^\d+, \d+, \d+, \d+, \{in\}/, 'Example: 1, 4, 7, 10. Add 3. 10 + 3 = 13.'], [/\{in\}/, 'Example: 11, 22, 33. Add 11. 33 + 11 = 44.']],
    EL: [[/^Starts/, 'Example: starts 7:50, lasts 25 min. 10 to 8:00, 15 more. 8:15.'], [/ hr /, 'Example: 2 hr 5 min. 2 \u00d7 60 = 120. + 5 = 125.'], [/:00\. Min/, 'Example: 4:48 to 5:00. 60 \u2212 48 = 12.'], [/ to /, 'Example: 6:20 to 7:05. To 7:00 is 40. 5 more. 45.']],
    XP: [[/^[\d,]+ = [\d.]+ \u00d7/, 'Example: 4,200 = 4.2 \u00d7 10\u00b3. The point jumps 3 places.'], [/^\(/, 'Example: (6\u00b2)\u2075 = 6\u00b9\u2070. 2 \u00d7 5 = 10.'],
      [/\u00f7/, 'Example: 6\u2079 \u00f7 6\u00b2 = 6\u2077. 9 \u2212 2 = 7.'], [/\u00d7/, 'Example: 6\u00b2 \u00d7 6\u00b3 = 6\u2075. 2 + 3 = 5.']] };
  /* M2 (2026-12-20): the Level 6-8 lesson halves (bank.js, the M2 block). Steps are the lessons' own words; examples use numbers no card has. (vol7, est9, pyth9: M6's BX, ES, PY.) */
  Object.assign(EXS, {
    CH: [['Chance = the ones you want \u00f7 all, as a percent.', 'No rain: 100 \u2212 the chance. Shirts and pants: multiply. About how many: tries \u00f7 4 for a 1 in 4 chance.'], ['Example: 3 red, 17 blue. 3 \u00f7 20 = 15%.', 'Example: 6 shirts, 4 pants. 6 \u00d7 4 = 24.']],
    QU: [['Quadrant I (type 1) is top right. Then II, III, IV go counterclockwise.', 'On one line: same side, take away. Across zero, add.'], ['Example: (\u22122, \u22129) is left and down: quadrant 3.', 'Example: (\u22127, 0) to (6, 0). 7 + 6 = 13.']],
    SI: [['Interest = money saved \u00d7 rate \u00d7 years.', 'Total: saved + interest. Rate: one year\'s interest \u00f7 the money saved.'], ['Example: $300 at 2%, 4 years. One year: 6. \u00d7 4 = $24.', 'Example: $300 earns $24 in 4 years. 24 \u00f7 4 = 6. 6 of 300 = 2%.']],
    RD: [['One digit repeats: over 9. Two digits repeat: over 99.', 'Or divide: 1 \u00f7 15 = 0.0666...'], ['Example: 0.999... = 9/9.', 'Example: 0.6363... = 63/99.']],
    MV: [['Slide: add or take away. Flip over the x-axis: y changes sign.', 'Half turn: both change sign. Quarter turn clockwise: (x, y) becomes (y, \u2212x).'], ['Example: (10, 1) right 2: x = 12.', 'Example: (\u221210, 11) quarter turn clockwise: (11, 10).']],
    PA: [['Alternate angles are equal.', 'Same side, inside: 180. A triangle: 180. Outside = the two far inside angles.'], ['Example: one angle 105\u00b0. Same side, inside: 75\u00b0.', 'Example: 20\u00b0 and 130\u00b0. 180 \u2212 150 = 30\u00b0.']],
    CS: [['Cylinder: r \u00d7 r \u00d7 h. Cone: the same, \u00f7 3.', 'Ball: r \u00d7 r \u00d7 r \u00d7 4 \u00f7 3. A diameter? Halve it first.'], ['Example: cone r 7, h 3. 49 \u00d7 3 = 147. \u00f7 3 = 49\u03c0.', 'Example: ball r 1. 1 \u00d7 4 \u00f7 3: 4/3\u03c0.']],
    BP: [['Put the 7 in order. The 4th is the median.', 'Q1: the middle of the lower 3. Q3: of the upper 3. IQR = Q3 \u2212 Q1.'], ['Example: 1, 2, 4, 6, 8, 11, 30. Median 6.', 'Example: Q1 2, Q3 11. IQR = 9.']],
    TW: [['A row adds to its total. A column adds to its total.', 'Percent: the part \u00f7 its total \u00d7 100.'], ['Example: 50 boys, 13 zoo. Museum: 37.', 'Example: 13 of 50. 13 \u00f7 50 \u00d7 100 = 26%.']]
  });
  Object.assign(EXK, {
    CH: [[/[Nn]o rain/, 'Example: rain 81%. 100 \u2212 81 = 19%.'], [/Outfits/, 'Example: 8 shirts, 3 pants. 8 \u00d7 3 = 24.'], [/golds/, 'Example: 200 spins, 1 in 8. 200 \u00f7 8 = 25.'], [/Bag/, 'Example: 3 red, 17 blue. 3 \u00f7 20 = 15%.']],
    QU: [[/^\(\u2212\d+, \u2212\d+\) is in quadrant/, 'Example: (4, \u22127): right and down. Quadrant 4.'], [/quadrant/, 'Example: (\u22122, \u22129): left and down. Quadrant 3.'], [/units/, 'Example: (\u22127, 0) to (6, 0). Across zero: 7 + 6 = 13.'], [/Biggest/, 'Example: x < 20. 20 is not in. Biggest: 19.'], [/Smallest/, 'Example: x \u2265 20. 20 is in. Smallest: 20.']],
    SI: [[/Interest/, 'Example: $300 at 2%, 4 years. One year: 6. \u00d7 4 = $24.'], [/Total/, 'Example: $300 at 2%, 4 years. 24 interest. 300 + 24 = $324.'], [/Rate/, 'Example: $300, 4 years, $24. 24 \u00f7 4 = 6. 6 of 300 = 2%.'], [/Years/, 'Example: $300 at 2% earns $24. One year: 6. 24 \u00f7 6 = 4.']],
    RD: [[/\/9$|\/9 |= \{in\}\/9$/, 'Example: 0.999... One digit: 9/9.'], [/\/99/, 'Example: 0.6363... Two digits: 63/99.'], [/1\/\{in\}/, 'Example: 0.0666... 1 \u00f7 15 = 0.0666... So 1/15.'], [/\/\{in\}/, 'Example: 0.4444... = 4/9.']],
    MV: [[/^Slide/, 'Example: (10, 1) right 2: 10 + 2 = 12.'], [/^Flip.*x-axis/, 'Example: (10, \u221211) over the x-axis: x stays 10, y = 11.'], [/^Flip.*y-axis/, 'Example: (\u221210, 11) over the y-axis: x = 10, y stays 11.'], [/half turn/, 'Example: (\u221210, \u221211): both signs change. (10, 11).'], [/quarter turn/, 'Example: (\u221210, 11) clockwise: (11, 10).']],
    PA: [[/alternate/, 'Example: 100\u00b0. Alternate: 100\u00b0.'], [/Same side/, 'Example: 105\u00b0. 180 \u2212 105 = 75\u00b0.'], [/Third/, 'Example: 20\u00b0 and 130\u00b0. 180 \u2212 150 = 30\u00b0.'], [/Outside/, 'Example: 20\u00b0 and 130\u00b0. Outside: 150\u00b0.']],
    CS: [[/^Cylinder d/, 'Example: d 14, h 1. r = 7. 49 \u00d7 1 = 49\u03c0.'], [/^Cylinder/, 'Example: r 7, h 1. 7 \u00d7 7 \u00d7 1 = 49\u03c0.'], [/^Cone/, 'Example: r 7, h 3. 49 \u00d7 3 = 147. \u00f7 3 = 49\u03c0.'], [/^Ball/, 'Example: r 1. 1 \u00d7 1 \u00d7 1 \u00d7 4 \u00f7 3: 4/3\u03c0.']],
    BP: [[/More spread/, 'Example: A: Q1 1, Q3 9. B: Q1 3, Q3 6. 8 and 3: the wider box is 8.'], [/Box plot.*IQR/, 'Example: 0, 2, 5, 11, 40. Q3 \u2212 Q1: 11 \u2212 2 = 9.'], [/Box plot/, 'Example: 0, 2, 5, 11, 40. Max \u2212 min: 40.'], [/Median/, 'Example: 1, 2, 4, 6, 8, 11, 30. The 4th: 6.'], [/Q1/, 'Example: 1, 2, 4, 6, 8, 11, 30. Lower 3: 1, 2, 4. Q1 = 2.'], [/Q3/, 'Example: 1, 2, 4, 6, 8, 11, 30. Upper 3: 8, 11, 30. Q3 = 11.'], [/IQR/, 'Example: Q1 2, Q3 11. 11 \u2212 2 = 9.'], [/Range/, 'Example: 1 to 30. 30 \u2212 1 = 29.']],
    TW: [[/Museum/, 'Example: 50 boys, 13 zoo. 50 \u2212 13 = 37.'], [/Zoo total/, 'Example: 13 and 37. 13 + 37 = 50.'], [/Row %/, 'Example: 13 of 50. 13 \u00f7 50 \u00d7 100 = 26%.'], [/Column %/, 'Example: 50 zoo boys, 13 in Grade 7. 13 \u00f7 50 \u00d7 100 = 26%.']]
  });
  /* M2 rung 2 (stories, harder numbers, earlier skills mixed in) */
  Object.assign(EXS, {
    CH2: [['Find the part and the whole. Chance = part \u00f7 whole.', 'Two things at once: multiply. About how many: tries \u00f7 4 for a 1 in 4 chance.'], ['Example: 7 of 28 pens are blue. 7 \u00f7 28 = 25%.', 'Example: 5 hats, 3 scarves. 5 \u00d7 3 = 15.']],
    QU2: [['Same side of zero: take away. Across zero: add.', 'Right and up: 1. Left and up: 2. Left and down: 3. Right and down: 4.'], ['Example: \u22128 to 3. Across zero: 8 + 3 = 11.', 'Example: x < 20. The most is 19.']],
    SI2: [['One year: the rate of the money saved.', 'Times the years. Months: divide by 12 first.'], ['Example: $300 at 2%: 6 a year. 4 years: $24.', 'Example: 6 months is half a year.']],
    RD2: [['Divide the top by the bottom, or put the repeat over 9 or 99.', 'Then divide the top and the bottom by the same number.'], ['Example: 0.0666... = 1/15.', 'Example: 63/99 = 7/11.']],
    MV2: [['Do one move at a time.', 'Slides and flips never change size or angles.'], ['Example: (10, \u22121) over the x-axis, then the y-axis: (\u221210, 1).', 'Example: 4 quarter turns = 360\u00b0.']],
    PA2: [['A triangle makes 180. A straight line makes 180.', 'Parallel lines: alternate angles are equal.'], ['Example: 47\u00b0 and 47\u00b0. 180 \u2212 94 = 86\u00b0.', 'Example: x and 3x on a line: 4x = 180, x = 45.']],
    CS2: [['Cylinder: r \u00d7 r \u00d7 h. Cone: \u00f7 3. Ball: r \u00d7 r \u00d7 r \u00d7 4 \u00f7 3.', 'Given the width across, halve it first.'], ['Example: r 2, h 7. 4 \u00d7 7 = 28\u03c0.', 'Example: cone r 2, h 6. 24 \u00f7 3 = 8\u03c0.']],
    BP2: [['Put the data in order first.', 'Median: the middle. Q1, Q3: the middles of each half. IQR = Q3 \u2212 Q1.'], ['Example: 3, 1, 8, 5, 2, 9, 4. In order: 1, 2, 3, 4, 5, 8, 9. Median 4.', 'Example: box from 10 to 31: IQR 21.']],
    TW2: [['A row or a column adds to its total.', 'Percent: the part \u00f7 its total \u00d7 100.'], ['Example: 50 boys, 13 like chess. 13 \u00f7 50 = 26%.', 'Example: 70 in all, one row 23: the other 47.']]
  });
  Object.assign(EXK, {
    CH2: [[/Chance of \w+ = /, 'Example: 6 of 30 are blue. 6 \u00f7 30 = 20%.'], [/Outcomes|Sandwiches/, 'Example: 5 hats, 3 scarves. 5 \u00d7 3 = 15.'], [/about|About/, 'Example: 1 in 8. 200 \u00f7 8 = 25.'], [/No win/, 'Example: 81%. 100 \u2212 81 = 19%.'], [/% of/, 'Example: 10% of 70 = 7.'], [/:/, 'Example: 2 : 5. 8 red: 8 = 2 \u00d7 4, so 5 \u00d7 4 = 20.'], [/\d\/\d/, 'Example: 9/20. 1/20 = 5%. \u00d7 9 = 45%.']],
    QU2: [[/Floor/, 'Example: floor \u22123, up 5: floor 2.'], [/Quadrant/, 'Example: left 7, down 1: quadrant 3.'], [/x [<\u2265]/, 'Example: x < 20: the most is 19. x \u2265 20: the fewest is 20.'], [/x =/, 'Example: 4x = 32. 32 \u00f7 4 = 8.'], [/[+\u2212] \(?\u2212?\d+\)? =/, 'Example: \u22129 + 13 = 4.'], [/./, 'Example: \u22128 to 3. Across zero: 8 + 3 = 11.']],
    SI2: [[/Bank A/, 'Example: $300 for 2 years. 2%: 6 \u00d7 2 = 12. 4%: 12 \u00d7 2 = 24. 12 more.'], [/months/, 'Example: $300 at 2%: 6 a year. 6 months: $3.'], [/Rate|grows/, 'Example: $300 grew to $324 in 4 years. 24 \u00f7 4 = 6. 6 of 300 = 2%.'], [/Years/, 'Example: $300 at 2%: 6 a year. $24 takes 4 years.'], [/Total/, 'Example: $300 at 2%, 4 years: 24. 300 + 24 = $324.'], [/saves|Moshe|Yaakov|Dovid|Bank:/, 'Example: $300 at 2%: 6 a year. 4 years: $24.'], [/./, 'Example: 10% of 70 = 7. 5% = 3.5.']],
    RD2: [[/\u221a/, 'Example: \u221a64 = 8.'], [/= 0\.\{in\}/, 'Example: 1/5 = 1 \u00f7 5 = 0.2.'], [/Pie/, 'Example: 0.333... of 9 pieces: 1/3 of 9 = 3.'], [/0\.(\d\d)\1/, 'Example: 0.6363... = 63/99. Divide by 9: 7/11.'], [/0\.\d(\d)\1\1/, 'Example: 0.1666... \u00d7 100 = 16.66..., \u00d7 10 = 1.66... Take away: 15/90 = 1/6.'], [/^0\.\d = /, 'Example: 0.8 = 8/10 = 4/5.'], [/./, 'Example: 0.0666... = 1/15. 63/99 = 7/11.']],
    MV2: [[/^Slide.*right/, 'Example: (\u22127, 2) right 9: x = 2.'], [/^Slide.*down/, 'Example: (1, 9) down 4: y = 5.'], [/turns =/, 'Example: 4 quarter turns = 360\u00b0.'], [/side|angle/i, 'Example: a slide or a flip keeps the size.'], [/quadrant/, 'Example: (7, \u22122): right and down: 4.'], [/units/, 'Example: \u22125 to 7: 5 + 7 = 12.'], [/Tiles/, 'Example: start 1, +4 each: 1, 5, 9, 13.'], [/quarter turn/, 'Example: (\u22125, 1) quarter turn clockwise: (1, 5).'], [/./, 'Example: (10, \u22121) over both axes: (\u221210, 1).']],
    PA2: [[/Roof|Triangle|triangle/, 'Example: 47\u00b0 and 47\u00b0. 180 \u2212 94 = 86\u00b0.'], [/ramp|line/i, 'Example: a straight line is 180. 180 \u2212 33 = 147\u00b0.'], [/corner/, 'Example: 90 \u2212 21 = 69\u00b0.'], [/x/, 'Example: x and 3x on a line: 4x = 180, x = 45.'], [/Clock/, 'Example: at 6:00 the hands make 180\u00b0.'], [/[Pp]arallel/, 'Example: alternate angles are equal. Same side, inside: 180.'], [/./, 'Example: 47\u00b0 and 47\u00b0. 180 \u2212 94 = 86\u00b0.']],
    CS2: [[/[Cc]one/, 'Example: cone r 2, h 6. 2 \u00d7 2 \u00d7 6 = 24. \u00f7 3 = 8\u03c0.'], [/Dome/, 'Example: ball r 3 = 36\u03c0. Half: 18\u03c0.'], [/[Bb]all/, 'Example: ball r 1. 1 \u00d7 1 \u00d7 1 \u00d7 4 \u00f7 3: 4/3\u03c0.'], [/d = 10|tower/, 'Example: d 4, h 5. r = 2. 2 \u00d7 2 \u00d7 5 = 20\u03c0.'], [/Circle at the bottom/, 'Example: bottom area 20, h 4. 20 \u00d7 4 = 80.'], [/\u221a/, 'Example: \u221a64 = 8.'], [/Box/, 'Example: 3 by 2 by 7 = 42.'], [/times bigger/, 'Example: r 1 to r 3: 3 \u00d7 3 \u00d7 3 = 27 times.'], [/Cones fill|Cone r 3, h 6, beside/, 'Example: a cone is a third of its cylinder.'], [/h = \{in\}/, 'Example: 28\u03c0, r 2. 28 \u00f7 4 = 7.'], [/./, 'Example: r 2, h 7. 2 \u00d7 2 \u00d7 7 = 28\u03c0.']],
    BP2: [[/Mean/, 'Example: 2, 4, 9. 15 \u00f7 3 = 5.'], [/Mode/, 'Example: 1, 4, 4, 6: mode 4.'], [/Range/, 'Example: 3 to 21: 18.'], [/More spread/, 'Example: box 10 to 31 (21) or 15 to 30 (15): 21.'], [/Median|Half/, 'Example: 3, 1, 8, 5, 2, 9, 4. In order: 1, 2, 3, 4, 5, 8, 9. Median: 4.'], [/Q1|quarter/, 'Example: 1, 2, 3, 4, 5, 8, 9. Lower 3: 1, 2, 3. Q1 = 2.'], [/IQR/, 'Example: Q1 2, Q3 8. 8 \u2212 2 = 6.'], [/./, 'Example: 3, 1, 8, 5, 2, 9, 4. In order: 1, 2, 3, 4, 5, 8, 9. Median 4, Q1 2, Q3 8.']],
    TW2: [[/% of/, 'Example: 10% of 70 = 7.'], [/ : /, 'Example: 2 : 3, 25 boys. 5 parts of 5. 2 \u00d7 5 = 10.'], [/%/, 'Example: 13 of 50. 13 \u00f7 50 \u00d7 100 = 26%.'], [/./, 'Example: 70 in all, one row 23: the other 47.']]
  });
  function howTo(it) { if (it.op === 'ex') { var kx = (EXK[it.lv] || []).filter(function (k) { return k[0].test(String(it.t)); })[0]; if (kx) return { steps: steps(it), example: kx[1] };
      var X = (EXS[it.lv] || [[], []])[1], card = String(it.t).split(' = ')[0];
      var kind = function (t) { return (t.indexOf('\u00f7') >= 0 ? 1 : 0) + (/\d[\u00bc-\u00be\u2150-\u215e]/.test(t) ? 2 : 0); },   /* the example of the same kind (divide, mixed number) first */
        ok = X.filter(function (e) { return e.indexOf(card) < 0; }), same = ok.filter(function (e) { return kind(e) === kind(card); });
      return { steps: steps(it), example: same[0] || ok[0] || '' }; }
    var own = EXL[it.lv === 'C1' ? 'C1' + (it.op === '-' ? '-' : '+') : it.lv === 'AT' && it.a + it.b <= 10 ? 'AT0' : it.lv === 'AF' ? (it.a === it.b ? 'AFD' : Math.abs(it.a - it.b) === 1 ? 'AFN' : Math.min(it.a, it.b) <= 3 ? 'AFO' : 'AF') : it.lv];   /* AF: the example of the same kind (fresh review core28-sky20) */   /* CORE-28: a small AT fact gets a small example (count them all), not a fill-the-10 one */
    if (own) { var o = own.ex.filter(function (x) { return [x[0], x[1]].every(function (n) { return n === own.k || (n !== it.a && n !== it.b); }) && !(/^A[TF]/.test(it.lv) && x[0] + x[1] === it.a + it.b); })[0];   /* CORE-28 review 2: an add-to-20 example never ends on the card's own answer */
      if (o) return { steps: steps(it), example: o[2] }; }
    var s = steps(it), L = it.unit === 10 ? EXT : EX[it.op] || [], e = L.filter(function (x) { return [x[0], x[1]].indexOf(it.a) < 0 && [x[0], x[1]].indexOf(it.b) < 0; })[0];   /* shares no number with the card: not the fact, its turnaround or its family */
    return { steps: s, example: e ? e[2] : '' }; }
  /* the fact said whole, from THE JUDGE's answer */
  function fact(it, r) { var a = it.a, b = it.b, op = it.op;
    if (op === 'ex') return String(it.t).replace('{in}', r);
    if (it.kind === 'pair') return a + ' = ' + b + ' × ' + r;
    if (op === '+') return a + ' + ' + b + ' = ' + r; if (op === '+?') return a + ' + ' + r + ' = ' + b; if (op === '-') return a + ' − ' + b + ' = ' + r;
    if (op === '×') return a + ' × ' + b + ' = ' + r; return a + ' ÷ ' + b + ' = ' + r; }
  function missSay(it, r, sent) {
    var a = it.a, b = it.b, op = it.op, v = Number(sent), how = isFinite(v) && sent !== '' ? (v < Number(r) ? 'Your beam was too short. ' : 'Your beam was too long. ') : '';
    if (op === 'ex') return how + it.w;
    if (op === '+') return how + a + ' blue and ' + b + ' gold make ' + r + '.';
    if (op === '+?') return how + a + ' and ' + r + ' make ' + b + '.';
    if (op === '-') return how + b + ' and ' + r + ' make ' + a + '. So ' + a + ' take away ' + b + ' is ' + r + '.';
    if (it.kind === 'rows') return how + a + ' rows of ' + b + ' make ' + r + ' chairs.';
    if (it.kind === 'share') return how + b + ' groups of ' + r + ' make ' + a + '. So ' + a + ' shared into ' + b + ' is ' + r + ' each.';
    if (it.kind === 'many') return how + a + ' bars of ' + b + ' make ' + r + '.';
    if (it.kind === 'pair') return how + b + ' × ' + r + ' = ' + a + '. ' + b + ' and ' + r + ' are a factor pair of ' + a + '.';
    if (op === '×' && it.unit === 10) return how + (a % 10 === 0 && a >= 10 ? (a / 10) + ' tens times ' + b : a + ' times ' + (b / 10) + ' tens') + ' is ' + (Number(r) / 10) + ' tens. ' + fact(it, r) + '.';
    if (op === '×') return how + a + (a === 1 ? ' group of ' : ' groups of ') + b + (a === 1 ? ' makes ' : ' make ') + r + '.';
    return how + b + ' times ' + r + ' is ' + a + '. So ' + a + ' divided by ' + b + ' is ' + r + '.';
  }
  /* the picture: dots in the card's colours (first number blue, second gold); groups for times and divide */
  function dots(rows, R) { var w = 0, h = rows.length * 26 + 8, o = ''; rows.forEach(function (row, j) { var x = 8; row.forEach(function (c, i) { if (i && i % 5 === 0) x += 6; o += '<circle cx="' + (x + 10) + '" cy="' + (j * 26 + 17) + '" r="10" fill="' + c + '" stroke="#3a2a14" stroke-width="1.5"/>'; x += 23; }); w = Math.max(w, x + 6); });
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + Math.min(w, 620) + '" role="img" aria-label="' + esc(R) + '">' + o + '</svg>'; }
  function fill(n, c) { var o = []; for (var i = 0; i < n; i++) o.push(c); return o; }
  function why(it, r) {
    var a = it.a, b = it.b, op = it.op, R = Number(r), rows = [], p;
    if (op === 'ex') return '<div class="tly-line">' + esc(it.w) + '</div><div class="tly-line"><b>' + esc(fact(it, r)) + '</b></div>';
    if (op === '+') { p = fill(a, BLUE).concat(fill(b, GOLD)); for (var i = 0; i < p.length; i += 10) rows.push(p.slice(i, i + 10)); }
    else if (op === '+?') { p = fill(a, BLUE).concat(fill(R, GOLD)); for (var j = 0; j < p.length; j += 10) rows.push(p.slice(j, j + 10)); }
    else if (op === '-') { p = fill(b, BLUE).concat(fill(R, GOLD)); for (var k = 0; k < p.length; k += 10) rows.push(p.slice(k, k + 10)); }
    else if (op === '×' && it.unit === 10) { var ta = a % 10 === 0 && a >= 10, ra = ta ? a / 10 : a, rb = ta ? b : b / 10;   /* times tens: a dot is a ten, the beam's groups */
      for (var u = 0; u < ra; u++) rows.push(fill(rb, u % 2 ? BLUE : GOLD));
      return '<div class="tly-pair">' + dots(rows, fact(it, r)) + '</div><div class="tly-line">Each dot is 10. ' + esc(fact(it, r)) + '</div>'; }
    else if (op === '×') { for (var m = 0; m < Math.min(a, 12); m++) rows.push(fill(b, m % 2 ? BLUE : GOLD)); }
    else { for (var q = 0; q < Math.min(R, 12); q++) rows.push(fill(b, q % 2 ? BLUE : GOLD)); }
    if (!rows.length || !rows[0].length) return '<div class="tly-line">' + esc(fact(it, r)) + '</div>';
    return '<div class="tly-pair">' + dots(rows, fact(it, r)) + '</div><div class="tly-line">' + esc(fact(it, r)) + '</div>';
  }
  /* F1 "It teaches" (HoS 2026-12-20): which kind of card this is, so the game knows the same mistake came twice */
  function kind(it) { if (it.op === 'ex') { var ks = EXK[it.lv] || []; for (var k = 0; k < ks.length; k++) if (ks[k][0].test(String(it.t))) return 'k' + k; return 'k'; } return it.kind || it.op || 'f'; }
  window.SKYHELP = { esc: esc, show: show, howTo: howTo, kind: kind, steps: steps, missSay: missSay, why: why, fact: fact, BLUE: BLUE, GOLD: GOLD };
})();
