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
  var NUM = '(?:\\d+ )?\\d+\\/\\d+|\\d*\\.\\d+|\\d+';
  /* every number in a line of text, shown as a number; a sum like 5/6 + 4/6 stays on one line */
  function nums(t) { return esc(t).replace(new RegExp('(' + NUM + ')(?: [+\u2212×÷] (?:' + NUM + '))*', 'g'), function (x) {
    return '<span class="rv-x">' + x.split(/ ([+\u2212×÷]) /).map(function (p, i) { return i % 2 ? ' ' + p + ' ' : /[\/.]/.test(p) ? num(p) : p; }).join('') + '</span>'; }); }
  var STEPS = {
    W1: ['Find 0 and 1 on the rope.', 'Count the parts from 0 to 1. That is the bottom.', 'Multiply the top and the bottom by the same number.', 'Two names, one place: 1/2 = 2/4 = 3/6.', 'Never add the same number to top and bottom.'],
    W2: ['Each whole is a jump from one big board to the next.', '2 1/4 is 2 whole jumps, then 1 more fourth.', 'Every 4 fourths make 1 whole: 9/4 = 2 1/4.', 'A whole is never 1 piece: 2 wholes are 8 fourths.'],
    W3: ['Tenths are the big steps from 0 to 1.', '0.7 is 7 tenths. 0.07 is only 7 hundredths.', '0.45 is 4 tenths and 5 more hundredths.', 'To compare, look at the tenths first. More digits is not bigger.'],
    W4: ['The bottom says the size of the parts.', 'Add or take away the tops only.', 'The bottom stays the same: 2/5 + 1/5 = 3/5.', 'More than the bottom? That is 1 whole and some more.']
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
    spoken: function (t) { return String(t || '').replace(/−/g, ' take away ').replace(/\+/g, ' plus ').replace(/\s+/g, ' ').trim(); }
  };
})();
