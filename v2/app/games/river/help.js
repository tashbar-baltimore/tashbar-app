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
    W1: ['Find 0 and 1 on the rope.', 'Count the parts from 0 to 1. That is the bottom.', 'Times the top and the bottom by the same number.', 'Two names, one place: 1/2 = 2/4 = 3/6.', 'Never add the same number to top and bottom.'],
    W2: ['Each whole is a jump from one big board to the next.', '2 1/4 is 2 whole jumps, then 1 more fourth.', 'Every 4 fourths make 1 whole: 9/4 = 2 1/4.', 'A whole is never 1 piece: 2 wholes are 8 fourths.'],
    W3: ['Tenths are the big steps from 0 to 1.', '0.7 is 7 tenths. 0.07 is only 7 hundredths.', '0.45 is 4 tenths and 5 more hundredths.', 'To compare, look at the tenths first. Longer is not bigger.'],
    W4: ['The bottom says the size of the parts.', 'Add or take away the tops only.', 'The bottom stays the same: 2/5 + 1/5 = 3/5.', 'More than the bottom? That is 1 whole and some more.']
  };
  var TAG = { spot: 'Find the place', pick: 'Which channel?' };
  window.RIVERHELP = {
    esc: esc, num: num, nums: nums,
    prompt: function (it) { return { html: nums(it.t), say: it.say, tag: TAG[it.kind] || '' }; },
    steps: function (lv) { return STEPS[lv] || []; },
    /* the voice never reads a symbol: 3/4 is said as the bank says it; − as take away */
    spoken: function (t) { return String(t || '').replace(/−/g, ' take away ').replace(/\+/g, ' plus ').replace(/\s+/g, ' ').trim(); }
  };
})();
