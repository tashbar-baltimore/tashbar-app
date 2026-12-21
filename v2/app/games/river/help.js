/* v2/app/games/river/help.js: The River Run's words: how a number is shown (3/4 stacked), what the voice says, and "How to do it"
   for each level (the lesson's own steps, in plain words). Every miss line is at most 10 words (GKIT.miss). */
(function () {
  'use strict';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* '3/4' -> a stacked fraction; '2 1/4' -> 2 and a stacked 1/4; anything else as it is */
  function num(s) {
    var m = /^(-?\d+ )?(-?\d+)\/(\d+)$/.exec(String(s));
    if (!m) return '<span class="rv-n">' + esc(s) + '</span>';
    return '<span class="rv-n">' + (m[1] ? '<span class="rv-w">' + esc(m[1].trim()) + '</span>' : '') + '<span class="rv-f"><span>' + esc(m[2]) + '</span><span>' + esc(m[3]) + '</span></span></span>';
  }
  var NUM = '\\(?\u2212?(?:(?:\\d+ )?\\d+\\/\\d+|\\d*\\.\\d+|\\d+)\\)?';   /* a number below zero keeps its minus and brackets: (−3/4) */
  /* every number in a line of text, shown as a number; a sum like 5/6 + 4/6 stays on one line */
  function nums(t) { return esc(t).replace(new RegExp('(' + NUM + ')(?: [+\u2212×÷] (?:' + NUM + '))*', 'g'), function (x) {
    return '<span class="rv-x">' + x.split(/ ([+\u2212×÷]) /).map(function (p, i) { if (i % 2) return ' ' + p + ' '; var m = /^(\(?\u2212?)(.*?)(\)?)$/.exec(p); return /[\/.]/.test(m[2]) ? m[1] + num(m[2]) + m[3] : p; }).join('') + '</span>'; }); }
  var STEPS = {
    W0: ['From 0 to 1 is cut in 10 tenths.', 'Count the tenths from 0.', 'Tenths: one place after the point. 6 tenths = 0.6.', 'Hundredths: two places after the point. 6 hundredths = 0.06.', 'Money: dollars, the point, then 2 places of cents. 5 cents = $0.05.'],
    W1: ['Find 0 and 1 on the rope.', 'Count the parts from 0 to 1. That is the bottom.', 'Multiply the top and the bottom by the same number.', 'Two names, one place: 1/2 = 2/4 = 3/6.', 'Never add the same number to top and bottom.'],
    W2: ['Each whole is a jump from one big board to the next.', 'Example: 2 1/4 is 2 whole jumps, then 1 more fourth.', 'Example: 4 fourths make 1 whole, so 9/4 = 2 1/4.', 'A whole is never 1 piece: 2 wholes are 8 fourths.'],
    W3: ['Tenths are the big steps from 0 to 1.', '0.7 is 7 tenths. 0.07 is only 7 hundredths.', '0.45 is 4 tenths and 5 more hundredths.', 'To compare, look at the tenths first. More digits is not bigger.'],
    W5: ['Count by each bottom. The first number in both lists is the bottom.', 'Change both fractions to that bottom.', 'Then add or take away the tops.', 'Example: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.', 'Never add the bottoms.'],
    W6: ['Tops times tops.', 'Bottoms times bottoms.', 'A whole number is over 1: 3 is 3/1.', 'Times less than 1 makes it less: 1/2 × 8 = 8/2 = 4.'],
    W7: ['Flip the number you divide by.', 'Then multiply.', 'Example: 1/2 ÷ 3 = 1/2 × 1/3 = 1/6.', 'Example: 4 ÷ 1/3 = 4 × 3 = 12.'],
    W8: ['Line up the points.', 'Write a 0 at the end if you need: 2.5 = 2.50.', 'Add or take away like whole numbers. Carry or trade 1.', 'Example: 2.50 + 1.25 = 3.75.', 'A whole number has its point at the end: 5 = 5.0.'],
    W9: ['Times 10: move the point 1 place right.', 'Multiply as if there were no points.', 'Count the places after the point in both numbers.', 'Put that many places in the answer.', 'Example: 1.5 × 0.3: 15 × 3 = 45. 2 places: 0.45.'],
    W10: ['Tenths times tenths are hundredths.', 'Example: 0.3 × 0.2 = 0.06.', 'To divide by a decimal, move both points the same.', 'Example: 1.2 ÷ 0.3 = 12 ÷ 3 = 4.', 'Divide by less than 1: the answer gets bigger.'],
    W11: ['Percent means out of 100.', 'A fraction: make the bottom 100. 3/5 = 60/100 = 60%.', 'A decimal: move the point 2 places right. 0.4 = 40%.', 'A percent: move the point 2 places left. 28% = 0.28.', 'To compare, make each a percent.'],
    W12: ['A fraction is top ÷ bottom.', 'Example: 3/5 = 3 ÷ 5 = 0.6.', 'Some stop: 3/8 = 0.375.', 'Some never stop: 1/3 = 0.333… We write 0.3\u0305.', '0.3 is a little less than 1/3.'],
    W13: ['0 is in the middle. Below zero is to the left.', 'Plus: go right. Plus a negative: go left.', 'Different signs: take the smaller size away. The bigger size gives the sign.', 'Take away a number: add its opposite. 4 − (−2) = 4 + 2.'],
    W14: ['The sign first.', 'Same signs: positive. Different signs: negative.', 'Then times or divide the sizes.', 'Example: −4 × 3 = −12. −4 × (−3) = 12.'],
    W15: ['Same rules with decimals and fractions.', 'Different signs: take the smaller size away. The bigger size gives the sign.', 'Example: −2.5 + 4 = 1.5.', 'Take away a number: add its opposite.'],
    W16: ['The sign first: same signs plus, different signs negative.', 'Then times or divide the sizes.', 'To divide by a fraction, flip it, then multiply.', 'Example: −1/2 × (−4) = 2.'],
    W4: ['The bottom says the size of the parts.', 'Add or take away the tops only.', 'Example: the bottom stays the same: 2/5 + 1/5 = 3/5.', 'More than the bottom? That is 1 whole and some more.']
  };
  /* review 2 (ingredient 11): the same mistake twice: the teaching for THAT mistake, in the lesson's own words, then this rope worked out */
  var TEACH = {
    'W1:top': ['The rope shows the parts. Count those parts.', 'Make the same place with smaller parts: multiply the top and the bottom.'],
    'W1:count': ['Start at 0. Count one mark at a time.', 'Stop when you reach the top number.'],
    'W1:small': ['Small parts need more of them.', 'Multiply the top and the bottom by the same number.'],
    'W1:add': ['Adding 1 to the top and the bottom moves the place.', 'Only multiply. Then the place stays the same.'],
    'W1:bottom': ['Multiply the bottom? Multiply the top too, by the same number.'],
    'W1:topx': ['Multiply the top? Multiply the bottom too, by the same number.'],
    'W1:bigbottom': ['A bigger bottom means smaller parts.', 'Make the bottoms the same. Then the bigger top is more.'],
    'W1:compare': ['Make the bottoms the same.', 'Then the bigger top is more.'],
    'W2:pieces': ['A whole is all its parts: 1 whole is 4 fourths.', 'Fill whole trays. What is left over is the fraction.'],
    'W2:whole': ['Count the wholes from 0: 1, 2, 3.', 'Then go on with the parts.'],
    'W2:end': ['Start at the whole number.', 'Then go right, part by part.'],
    'W2:left': ['Fill whole trays first.', 'The left over is the fraction.'],
    'W3:end': ['0 is on the left. Count to the right.'],
    'W3:count': ['Each mark is one more step.', 'Count the marks from the start.'],
    'W3:place': ['After the point: tenths, then hundredths, then thousandths.', '0.7 is 7 tenths. 0.07 is 7 hundredths.'],
    'W3:longer': ['More digits is not bigger.', 'Put 0s at the end so they line up: 0.4 = 0.400.'],
    'W3:compare': ['Line up the points.', 'Look at the tenths first, then the hundredths.'],
    'W4:bottoms': ['The bottom is the size of the parts.', 'Add or take away the tops. The bottom stays.'],
    'W4:take': ['Look at the sign: + is add.'],
    'W4:plus': ['Look at the sign: − is take away.'],
    'W4:count': ['Add or take away the tops again, slowly.'],
    'W4:regroup': ['When the top is as big as the bottom, that is 1 whole.', 'Add 1 to the wholes. Keep what is left.'],
    'W4:wholes': ['Take away the parts only. Keep the wholes.', 'Not enough pieces? Change it to a fraction first.'],
    'W8:edge': ['Line up the points, not the ends.', 'Write 2.5 as 2.50. Then add: 2.50 + 1.25 = 3.75.'],
    'W8:zero': ['A 0 at the end changes nothing: 2.5 = 2.50.', 'A 0 after the point does: 2.05 is less.'],
    'W8:carry': ['10 tenths make 1 whole.', 'Carry the 1 into the wholes.'],
    'W8:flip': ['Not enough tenths? Trade 1 whole for 10 tenths.', 'Then take away.'],
    'W8:whole': ['5 is 5.0. Take the tenths from the 0.', 'Trade 1 whole for 10 tenths first.'],
    'W9:way': ['Times 10 makes it bigger.', 'The point moves right.'],
    'W9:places': ['Times 10: 1 place. Times 100: 2 places.'],
    'W9:zero': ['A 0 at the end changes nothing.', 'Move the point instead.'],
    'W9:point': ['Multiply as if there were no points.', 'Then count the places after the point.', 'Put that many places in the answer.'],
    'W9:count': ['Count the places in both numbers.', '1.5 × 0.3: 1 + 1 = 2 places. 0.45.'],
    'W9:part': ['Times the whole number AND the part after the point.'],
    'W10:count': ['Tenths times tenths are hundredths.', '0.3 × 0.2: 3 × 2 = 6. 2 places: 0.06.'],
    'W10:add': ['Times is not plus.', 'Multiply as if there were no points.'],
    'W10:point': ['Move both points the same.', '1.2 ÷ 0.3 = 12 ÷ 3 = 4.'],
    'W10:times': ['Divide means how many fit.', '6 ÷ 0.5: twelve 0.5s fit in 6.'],
    'W11:glue': ['3/5 is not 35%.', 'Make it out of 100: 3/5 = 60/100 = 60%.'],
    'W11:one': ['Percent is out of 100: 2 places.', '0.4 = 0.40 = 40%.'],
    'W11:none': ['Move the point 2 places right.', '0.4 = 40%.'],
    'W11:three': ['Move the point 2 places left, not 3.', '28% = 0.28.'],
    'W11:ten': ['Percent means out of 100.', '40% = 40/100 = 2/5.'],
    'W11:most': ['Make each one a percent.', 'Then the biggest percent is the most.'],
    'W12:glue': ['3/5 is not 0.35.', 'Divide the top by the bottom: 3 ÷ 5 = 0.6.'],
    'W12:top': ['3/5 is not 3 tenths.', 'Divide the top by the bottom.'],
    'W12:stop': ['1 ÷ 3 never stops: 0.333… = 0.3\u0305', '0.3 is a little less.'],
    'W12:over': ['Divide the top by the bottom: 1 ÷ 3 = 0.333…', 'It is just past 0.33, less than 0.4.'],
    'W12:count': ['Divide the top by the bottom, slowly.'],
    'W12:most': ['Make each one a decimal.', 'Then compare the tenths, then the hundredths.'],
    'W13:sizes': ['Different signs: take the smaller size away.', '−3 + 5: 5 − 3 = 2.'],
    'W13:sign': ['The bigger size gives the sign.', '−8 + 3: 8 is bigger and below zero. −5.'],
    'W13:opp': ['Take away a number: add its opposite.', '4 − (−2) = 4 + 2 = 6.'],
    'W13:count': ['Start at the first number. Plus goes right. Below zero goes left.'],
    'W13:most': ['Below zero, a bigger size is less.', '−1 is more than −8.'],
    'W14:sign': ['Same signs: positive. Different signs: negative.'],
    'W14:add': ['Times, not plus. The sign first, then times.'],
    'W14:count': ['Count the drops: 3 × (−4) is −4, −8, −12.'],
    'W15:sizes': ['Different signs: take the smaller size away.', '−2.5 + 4: 4 − 2.5 = 1.5.'],
    'W15:sign': ['The bigger size gives the sign.'],
    'W15:opp': ['Take away a number: add its opposite.'],
    'W15:count': ['Start at the first number. Plus goes right. Below zero goes left.'],
    'W16:sign': ['Same signs: plus. Different signs: negative.', '−1/2 × (−4) = 2.'],
    'W16:add': ['Times, not plus. The sign first.'],
    'W16:div': ['Times 4 means 4 of them, not divide by 4.'],
    'W16:flip': ['Flip the second fraction, then multiply.', '−1/2 ÷ 1/4 = −1/2 × 4 = −2.'],
    'W0:end': ['Start at 0. Count the tenths from there.'],
    'W0:hund': ['Tenths: one place after the point.', '6 tenths = 0.6. 6 hundredths = 0.06.'],
    'W0:tenth': ['Hundredths: two places after the point.', '45 hundredths = 0.45.'],
    'W0:whole': ['Tenths and hundredths are less than 1 whole.', 'Write 0, the point, then the digits.'],
    'W0:cents': ['Cents take 2 places after the point.', '5 cents = $0.05.'],
    'W0:dollars': ['Dollars go before the point. Cents go after it.', '45 cents = $0.45.'],
    'W0:count': ['Dollars first, then the point, then the cents.'],
    'W5:bottoms': ['Never add the bottoms.', 'Count by each bottom to find one they share. Change both. Add the tops.'],
    'W5:one': ['Change BOTH fractions to the same bottom.', 'Then add or take away the tops.'],
    'W5:tops': ['First make the bottoms the same.', 'Then add the new tops.'],
    'W5:count': ['Change both. Then add or take away the new tops again, slowly.'],
    'W5:whole': ['Wholes with wholes. Pieces with the same bottom.', 'Add the wholes too.'],
    'W5:start': ['Take the second fraction away.', 'Change it to the same bottom first.'],
    'W6:add': ['Times is not plus.', 'Tops times tops. Bottoms times bottoms.'],
    'W6:bottoms': ['Bottoms times bottoms too.'],
    'W6:bottom': ['A whole number is over 1.', 'The bottom times 1 stays the same.'],
    'W6:count': ['Tops times tops, slowly.'],
    'W6:bigger': ['Times less than 1 makes it less.', '1/2 is less than 1, so 1/2 × 8 is less than 8.', '1/2 × 8 = 8/2 = 4.'],
    'W6:tops': ['Multiply the bottoms too.', '2/3 × 4/5: 2 × 4 = 8, 3 × 5 = 15. 8/15.'],
    'W6:same': ['Times less than 1 makes it less, not the same.'],
    'W7:times': ['Divide means flip the number you divide by.', 'Then multiply.'],
    'W7:flipfrac': ['Flip only the number you divide by.', 'Keep the first number as it is.'],
    'W7:add': ['Flip, then multiply. Do not add.'],
    'W7:start': ['Dividing makes each part smaller.', '1/2 ÷ 4: 1/2 × 1/4 = 1/8.'],
    'W7:one': ['Count the pieces in every whole.', '4 ÷ 1/3: each whole has 3 thirds. 4 × 3 = 12.'],
    'W7:count': ['Flip, then multiply again, slowly.'],
    'W4:flip': ['Not enough pieces? Change it to a fraction first.', '2 1/4 = 9/4.', 'Then take away: 9/4 − 3/4 = 6/4 = 1 2/4.'],
    'W3:swap': ['After the point: tenths, then hundredths, then thousandths.', 'Read each digit in its own place.']
  };
  var TAG = { spot: 'Find the place', pick: 'Pick the right number' };
  window.RIVERHELP = {
    esc: esc, num: num, nums: nums,
    prompt: function (it) { return { html: nums(it.t), say: it.say, tag: TAG[it.kind] || '' }; },
    steps: function (lv) { return STEPS[lv] || []; },
    teach: function (lv, slip) { return TEACH[lv + ':' + slip] || null; },
    /* the voice never reads a symbol: 3/4 is said as the bank says it; − as take away */
    spoken: function (t) { return String(t || '').replace(/(^|[\s(])−(?=\d)/g, '$1negative ').replace(/−/g, ' take away ').replace(/\+/g, ' plus ').replace(/\s+/g, ' ').trim(); }
  };
})();
