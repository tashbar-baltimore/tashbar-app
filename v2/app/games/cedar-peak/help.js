/* v2/app/games/cedar-peak/help.js: what Coach says and shows for every item kind of The Cedar Peak Cup: the prompt, the one-line WHY after
   a miss (named by the judge's mistake key), the picture that shows it (a place chart: hundreds, tens, ones) and "How to do it" in the
   lesson's own steps (g2-math/pv1-pv4). it = PEAKBANK.item(...) (no key); a = the right gate and m = his mistake, given by the judge only AFTER he skied. */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dg(n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; }
  var TAG = { supply: 'Supply run', parts: 'Build the number', unsaid: 'Build the number', mixed: 'Build the number', worth: 'What is it worth?', squeeze: 'Squeeze it', gap: 'Squeeze it', jumble: 'Squeeze it', stretch: 'Stretch it', cmp: 'Which is bigger?', top3: 'Which is biggest?', jump: 'Jump it' };
  var HOW = {
    build: ['Find the hundreds, the tens and the ones.', 'Write one digit for each place: hundreds, tens, ones.', 'A place with nothing gets a 0.'],
    worth: ['Find the digit\u2019s place.', 'In the ones it is worth just itself.', 'In the tens add one 0. In the hundreds add two 0s.'],
    squeeze: ['The hundreds part gives the first digit.', 'The tens part gives the middle digit.', 'The ones part gives the last digit.', 'A part that is missing is a 0.'],
    stretch: ['Look at each digit and its place.', 'Write what each digit is worth.', 'Join them with plus signs. Skip a 0.'],
    cmp: ['Line up the places.', 'Look at the hundreds first. More hundreds is bigger.', 'Same hundreds? Look at the tens, then the ones.', 'The open side of the sign faces the bigger number.'],
    jump: ['10 more or less changes the tens digit by 1.', '100 more or less changes the hundreds digit by 1.', 'The ones stay the same.', 'Tens past 9? The hundreds change too.']
  };
  function family(k) { return { parts: 'build', unsaid: 'build', mixed: 'build', worth: 'worth', squeeze: 'squeeze', gap: 'squeeze', jumble: 'squeeze', stretch: 'stretch', cmp: 'cmp', top3: 'cmp', jump: 'jump' }[k] || 'build'; }
  function prompt(it) {
    var html = it.kind === 'cmp' ? esc(it.x.n1) + ' <span class="cp-o">?</span> ' + esc(it.x.n2) : esc(it.q);
    return { tag: TAG[it.kind] || 'Ski it', html: html, say: it.say };
  }
  function howTo(it) { var f = family(it.kind); return { steps: HOW[f], example: f === 'cmp' ? 'Example: 482 > 428. Same hundreds, and 8 tens beat 2 tens.' : f === 'jump' ? 'Example: 10 more than 395 is 405.' : f === 'stretch' ? 'Example: 734 = 700 + 30 + 4.' : 'Example: 3 hundreds, 0 tens, 8 ones is 308.' }; }
  /* the one line after a miss: at most 10 words, it names what went wrong */
  function missSay(it, a, m) {
    if (it.px) return it.px.say;   /* G-SKI-5: Patrol Pick-up and Trail Markers name their own miss */
    var x = it.x || {};
    switch (m) {
      case 'zero': return it.kind === 'stretch' ? 'The ' + dg(x.n)[0] + ' is in the hundreds. It is worth ' + dg(x.n)[0] * 100 + '.' : 'The empty place still needs a 0.';
      case 'place': return it.kind === 'worth' ? 'The ' + dg(x.n)[x.p] + ' is in the ' + ['hundreds', 'tens', 'ones'][x.p] + '. It is worth ' + a + '.' : it.kind === 'stretch' ? 'The ' + dg(x.n)[2] + ' is in the ones. It is worth ' + dg(x.n)[2] + '.' : it.kind === 'unsaid' ? 'No ones were said, so the ones get the 0.' : it.kind === 'gap' ? 'No tens part, so the tens place gets the 0.' : '0 tens means the 0 goes in the tens.';
      case 'asSaid': return 'Put each part in its own place.';
      case 'swap': return 'The tens and the ones got switched.';
      case 'swapHT': return 'The hundreds and the tens got switched.';
      case 'over': return it.kind === 'supply' ? 'That digit went in the wrong place.' : 'Too much! The load needs exactly ' + a + '.';
      case 'swapHO': return 'The hundreds and the ones got switched.';
      case 'stack': return 'Write one digit in each place.';
      case 'digit': return it.kind === 'worth' ? 'The ' + dg(x.n)[x.p] + ' is in the ' + ['hundreds', 'tens', 'ones'][x.p] + '. It is worth ' + a + '.' : 'The ' + dg(x.n)[1] + ' is in the tens. It is worth ' + dg(x.n)[1] * 10 + '.';
      case 'flip': case 'same': return bigger(x.n1, x.n2);
      case 'ones': return 'Same hundreds, so look at the tens. ' + x.t + ' tens wins.';
      case 'nines': return 'Hundreds first. ' + x.h + ' hundreds beat ' + (x.h - 1) + ' hundreds.';
      case 'notSame': return 'Every digit matches, so they are equal.';
      case 'hundred': return 'That is 100 ' + (x.up ? 'more' : 'less') + ', not 10 ' + (x.up ? 'more.' : 'less.');
      case 'ten': return 'That is 10 ' + (x.up ? 'more' : 'less') + ', not 100 ' + (x.up ? 'more.' : 'less.');
      case 'trade': return x.up ? '10 tens make a new hundred.' : 'No tens to take. Break a hundred.';
      case 'one': return 'That changed the ones. Jump by ' + (x.by === 100 ? 'hundreds.' : 'tens.');
      case 'direction': return x.up ? 'More goes up, not down.' : 'Less goes down, not up.';
      default: return 'The right gate was ' + a + '.';
    }
  }
  /* which number is bigger, and the place that decides it: 843 is bigger. 4 tens beat 3 tens. */
  function bigger(p, q) { var b = Math.max(p, q), s = Math.min(p, q), B = dg(b), S = dg(s), W = ['hundred', 'ten', 'one'];
    if (s < 100) return b + ' has ' + B[0] + ' ' + W[0] + (B[0] === 1 ? '' : 's') + '. ' + s + ' has none.';
    var k = B[0] !== S[0] ? 0 : B[1] !== S[1] ? 1 : 2, nm = function (d) { return d + ' ' + W[k] + (d === 1 ? '' : 's'); };
    return b + ' is bigger. ' + nm(B[k]) + ' beat' + (B[k] === 1 ? 's ' : ' ') + nm(S[k]) + '.'; }
  function remember(it, a, m) { return missSay(it, a, m); }
  /* THE PICTURE (rule: a wrong answer shows why with the picture): a place chart, the place that matters lit */
  function chart(rows, lit) {
    return '<table class="cp-chart" aria-label="place chart"><tr><th>hundreds</th><th>tens</th><th>ones</th></tr>' + rows.map(function (r) {
      var d = String(r.n).padStart(3, ' ').split('');
      return '<tr>' + d.map(function (c, k) { return '<td class="' + (k === lit ? 'lit' : '') + '">' + (c === ' ' ? '' : esc(c)) + '</td>'; }).join('') + (r.lab ? '<td class="cp-lab">' + esc(r.lab) + '</td>' : '') + '</tr>'; }).join('') + '</table>';
  }
  function why(it, a, m) {
    if (it.px) return it.px.html;
    var x = it.x || {};
    if (it.kind === 'supply') return chart([{ n: +a, lab: 'the order' }, { n: x.sum, lab: 'right so far' }], x.p) + '<p class="cp-sum">' + esc(x.say) + '</p>';
    if (it.kind === 'cmp') { var A = dg(x.n1), Bd = dg(x.n2), k = x.n1 < 100 || x.n2 < 100 ? 0 : A[0] !== Bd[0] ? 0 : A[1] !== Bd[1] ? 1 : 2;
      return chart([{ n: x.n1 }, { n: x.n2 }], m === 'notSame' ? -1 : k) + '<p class="cp-sum">' + esc(x.n1 + ' ' + a + ' ' + x.n2) + '</p>'; }
    if (it.kind === 'top3') return chart(x.ns.map(function (n) { return { n: n, lab: String(n) === String(a) ? 'biggest' : '' }; }), m === 'ones' ? 1 : 0) + '<p class="cp-sum">' + esc(a) + ' is the biggest.</p>';
    if (it.kind === 'jump') { var r = +a, ch = x.by === 100 || m === 'trade' ? 0 : 1; return chart([{ n: x.n, lab: 'start' }, { n: r, lab: (x.up ? '+' : '\u2212') + x.by }], ch); }
    if (it.kind === 'worth') return chart([{ n: x.n }], x.p) + '<p class="cp-sum">The ' + esc(dg(x.n)[x.p]) + ' is worth ' + esc(a) + '.</p>';
    if (it.kind === 'stretch') return chart([{ n: x.n }], -1) + '<p class="cp-sum">' + esc(x.n + ' = ' + a) + '</p>';
    return chart([{ n: +a }], m === 'zero' || m === 'place' ? String(a).indexOf('0') : m === 'swap' ? 1 : -1);
  }
  function spoken(s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\s*<\s*/g, ' is less than ').replace(/\s*>\s*/g, ' is greater than ').replace(/\s*=\s*/g, ' equals ').replace(/\+/g, ' plus ').replace(/\u2212/g, ' minus ').replace(/\?/g, '?').replace(/\s+/g, ' ').trim(); }
  window.PEAKHELP = { chart: chart, esc: esc, prompt: prompt, howTo: howTo, missSay: missSay, remember: remember, why: why, spoken: spoken, family: family, HOW: HOW };
})();
