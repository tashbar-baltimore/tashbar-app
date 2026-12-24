/* v2/app/games/trail/help.js: The Trail Riders' words and math pictures: the card for each problem (the same ruler, clock and coins
   as the lessons g2-math/len1, len2, time1, money1, money2, drawn the same way as v2/app/stage/pv.js), what the voice says, and
   "How to do it" for each level (the lesson's own steps, in plain words) and for each mistake (the same mistake twice).
   Coins are the real coin photos the lessons use (art/pics/g2m-coin-*.webp). */
(function () {
  'use strict';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nums(t) { return esc(t).replace(/([+−]?\$?\d+(?:\.\d+)?%|\$\d+(?:\.\d\d)?|\d+:\d\d|\d+¢|\d+(?:\.\d+)?)/g, '<b class="tr-x">$1</b>'); }
  var CV = { q: 25, d: 10, n: 5, p: 1 }, CN = { q: 'quarter', d: 'dime', n: 'nickel', p: 'penny' };

  /* the ruler with the ribbon on it (pv.js PV.ruler, the lesson's model): inches 0-12 or cm 0-15; a second (blue) ribbon for "how much longer" */
  function ruler(o) {
    var cm = o.u === 'cm', N = o.max, SUB = cm ? 1 : 4, Wd = 1000, U = (Wd - 80) / N, x = function (v) { return 40 + v * U; };
    var out = '<svg viewBox="0 0 ' + Wd + ' ' + (o.len2 ? 196 : 150) + '" class="tr-ruler" role="img" aria-label="A ruler in ' + (cm ? 'centimeters' : 'inches') + ' with a ribbon on it">', top = o.len2 ? 60 : 14;
    if (o.len2) out += '<rect x="' + x(0) + '" y="10" width="' + (o.len2 * U) + '" height="40" rx="6" fill="#2c6aad"/>';
    out += '<rect x="' + x(o.start) + '" y="' + top + '" width="' + (o.len * U) + '" height="40" rx="6" fill="#c0392b"/><rect x="' + x(o.start) + '" y="' + top + '" width="' + (o.len * U) + '" height="10" rx="5" fill="rgba(255,255,255,.25)"/>';
    var ry = top + 50;
    out += '<rect x="20" y="' + ry + '" width="960" height="78" rx="10" fill="#f6d27a" stroke="#a67400" stroke-width="3"/>';
    for (var i = 0; i <= N * SUB; i++) { var h = i % SUB ? (i % 2 ? 12 : 20) : 32; out += '<line x1="' + x(i / SUB) + '" y1="' + ry + '" x2="' + x(i / SUB) + '" y2="' + (ry + h) + '" stroke="#3a2400" stroke-width="' + (i % SUB ? 2 : 3) + '"/>'; }
    for (i = 0; i <= N; i++) out += '<text x="' + x(i) + '" y="' + (ry + 64) + '" font-size="' + (N > 14 ? 26 : 30) + '" font-weight="800" text-anchor="middle" fill="#3a2400">' + i + '</text>';
    return out + '</svg>';
  }
  /* the clock face (pv.js PV.clock): the short hand moves with the minutes */
  function clock(h, m) {
    var c = 110, out = '<svg viewBox="0 0 220 220" class="tr-clock" role="img" aria-label="A clock"><circle cx="110" cy="110" r="104" fill="#fffdf5" stroke="#3a2400" stroke-width="6"/>', i, a;
    for (i = 0; i < 60; i++) { a = i * Math.PI / 30; var r1 = i % 5 ? 94 : 88; out += '<line x1="' + (c + r1 * Math.sin(a)) + '" y1="' + (c - r1 * Math.cos(a)) + '" x2="' + (c + 99 * Math.sin(a)) + '" y2="' + (c - 99 * Math.cos(a)) + '" stroke="#3a2400" stroke-width="' + (i % 5 ? 1.5 : 3.5) + '"/>'; }
    for (i = 1; i <= 12; i++) { a = i * Math.PI / 6; out += '<text x="' + (c + 72 * Math.sin(a)) + '" y="' + (c - 72 * Math.cos(a) + 8) + '" font-size="22" font-weight="800" text-anchor="middle" fill="#3a2400">' + i + '</text>'; }
    var ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
    out += '<line x1="110" y1="110" x2="' + (c + 50 * Math.sin(ha)) + '" y2="' + (c - 50 * Math.cos(ha)) + '" stroke="#d9822b" stroke-width="9" stroke-linecap="round"/>';
    out += '<line x1="110" y1="110" x2="' + (c + 84 * Math.sin(ma)) + '" y2="' + (c - 84 * Math.cos(ma)) + '" stroke="#2c6aad" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="110" r="7" fill="#3a2400"/></svg>';
    return out;
  }
  function coins(cs) { return '<div class="tr-coins">' + cs.map(function (c) { return '<span class="tr-coin c-' + c + '" role="img" aria-label="' + CN[c] + ', ' + CV[c] + ' cents"><i>' + CV[c] + '¢</i></span>'; }).join('') + '</div>'; }
  function buy(p) { return '<div class="tr-buy"><span class="tr-tag" aria-label="It costs ' + p + ' cents">' + p + '¢</span><span class="tr-pay">You pay <b>$1</b> = 100¢</span></div>'; }
  function units(u) { return '<div class="tr-units"><span class="tr-u in">1 inch</span><span class="tr-u cm">1 cm</span></div>'; }
  /* chapter 2 pictures: the ratio table (each column the first one times the same number), the map scale, the percent bar cut in equal
     parts (each part shows its percent, never its dollars: pct7 / pct8), and the start and new bars for a percent of change */
  function table(rows) { return '<table class="tr-rt" aria-label="A ratio table">' + rows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th>' + r.slice(1).map(function (c) { return '<td' + (c === '?' ? ' class="q"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  function scale(o) { var W = 600, u = Math.min(46, (W - 40) / o.cm), out = '<svg viewBox="0 0 ' + W + ' 96" class="tr-scale" role="img" aria-label="The trail on the map, ' + o.cm + ' centimeters; 1 centimeter is ' + o.km + ' kilometers">';
    out += '<path d="M20 40 ' + Array.apply(null, Array(o.cm)).map(function (_, i) { return 'L' + (20 + (i + 1) * u) + ' ' + (40 + (i % 2 ? -10 : 10)); }).join(' ') + '" fill="none" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/>';
    for (var i = 0; i <= o.cm; i++) out += '<line x1="' + (20 + i * u) + '" y1="66" x2="' + (20 + i * u) + '" y2="' + (i % 5 ? 74 : 80) + '" stroke="#3a2400" stroke-width="2"/>';
    out += '<line x1="20" y1="66" x2="' + (20 + o.cm * u) + '" y2="66" stroke="#3a2400" stroke-width="2"/><text x="' + (20 + o.cm * u / 2) + '" y="94" font-size="18" font-weight="800" text-anchor="middle" fill="#3a2400">' + o.cm + ' cm on the map</text></svg>' +
      '<div class="tr-key">1 cm = ' + o.km + ' km</div>';
    return out; }
  function bar(o) { var n = o.parts, each = 100 / n, cells = '';
    for (var i = 0; i < n; i++) cells += '<span>' + (each % 1 ? each.toFixed(1) : each) + '%</span>';
    return '<div class="tr-pbar"><div class="tr-pwhole">' + esc(o.whole) + ' = 100%' + (o.tax ? ' · tax: ' + o.pc + '%' : '') + '</div><div class="tr-pcells" style="grid-template-columns:repeat(' + n + ',1fr)">' + cells + '</div></div>'; }
  function cbar(o) { var M = Math.max(o.a, o.b), w = function (v) { return Math.round(v / M * 100); };
    return '<div class="tr-cbar"><div><small>start</small><b><i style="width:' + w(o.a) + '%">' + o.a + '</i></b></div><div><small>new</small><b><i class="n" style="width:' + w(o.b) + '%">' + o.b + '</i></b></div></div>'; }
  function pic(p) {
    if (!p) return '';
    if (p.table) return table(p.table.rows);
    if (p.scale) return scale(p.scale);
    if (p.bar) return bar(p.bar);
    if (p.cbar) return cbar(p.cbar);
    if (p.ruler) return ruler(p.ruler);
    if (p.clock) return clock(p.clock.h, p.clock.m);
    if (p.coins) return coins(p.coins);
    if (p.buy) return buy(p.buy.p);
    if (p.units) return units(p.units);
    return '';
  }
  var TAG = { zero: 'Measure', off: 'Measure', cmp: 'How much longer?', unit: 'Inches and cm', clock: 'Read the clock', coins: 'Count the coins', change: 'Make change', table: 'Ratio table', unit: 'Price of 1', scale: 'Map scale', speed: 'Miles in 1 hour', half: 'Miles in 1 hour', prop: 'Price of more', far: 'How far?', pof: 'Percent of', off: 'Sale price', tax: 'Add the tax', chg: 'Percent of change' };
  /* two kinds share a name across the chapters: on the Lower Trail 'off' is a ruler that does not start at 0 and 'unit' is inches and cm
     (one object key cannot hold both; the High Trail's sale price and price of 1 came out on Grade 2 ribbons) */
  var TAGLOW = { off: 'Measure', unit: 'Inches and cm' };
  function prompt(it) { return { tag: (/^R/.test(it.lv || '') && TAGLOW[it.kind]) || TAG[it.kind] || '', html: '<p class="tr-qline">' + nums(it.t) + '</p><div class="tr-pic">' + pic(it.pic) + '</div>', say: it.say }; }

  var STEPS = {
    R1: ['Find where the ribbon starts.', 'Find where it ends.', 'Count the spaces between, not the lines.', 'Starts at 2, ends at 9: 9 − 2 = 7 inches.', 'How much longer: take the short one away from the long one.'],
    R2: ['Centimeters are small. Count them like inches.', 'Find the start and the end. End minus start.', 'How much longer: long one minus short one.', 'A cm is smaller than an inch, so you need more of them.'],
    R3: ['The short hand tells the hour. It is past the number it just left.', 'The long hand tells the minutes. Count by 5s: 5, 10, 15, 20.', 'Long hand on 4: 4 fives = 20 minutes.', 'Write the hour, then the minutes: 3:20.'],
    R4: ['Start with the biggest coins.', 'Quarter 25¢, dime 10¢, nickel 5¢, penny 1¢.', 'Count on: 25, 35, 45, 50, 51.', 'Count cents, not coins.'],
    H1: ['In a ratio table, both rows change the same way.', 'Find the times: 2 crates to 8 crates is × 4.', 'Do the same to the other row: 6 × 4 = 24.', 'Price of 1: share the price by how many.', 'Map scale: cm × the km in 1 cm.'],
    H2: ['Find the rate for 1 first: divide.', '30 miles in 3 hours: 30 ÷ 3 = 10 miles in 1 hour.', 'From 0.5 hour: ÷ 0.5 doubles it.', 'Then times the new number: 10 × 5 hours = 50 miles.', 'Never add the extra on: more hours means times.'],
    H3: ['A percent is a part of each 100.', 'Change it to a decimal: 25% = 0.25.', 'Times the whole: 0.25 × 60 = 15.', 'A sale: take that part away. Tax: add it on.'],
    H4: ['Find the change: new minus start.', 'Divide the change by the START number.', '10 ÷ 40 = 0.25 = 25%.', 'Up is plus. Down is minus.'],
    R5: ['Start at the price.', 'Count up to the next 5 or 10.', 'Then count by tens to 100.', 'Add up the jumps: that is the change.', 'It costs 85¢: 90, 100. Change: 15¢.']
  };
  /* the same mistake twice: the teaching for THAT mistake, in the lesson's own words (then "This one: <rule>") */
  var TEACH = {
    lines: ['A length is the spaces, not the lines.', 'From 0 to 1 is one space: 1 inch. Count the jumps.'],
    early: ['Look at the very end of the ribbon.', 'The number right under the end is where it stops.'],
    empty: ['Measure the ribbon itself.', 'The part of the ruler with no ribbon does not count.'],
    end: ['A ribbon does not always start at 0.', 'Look at the start. End minus start is the length.'],
    one: ['How much longer asks for the difference.', 'Long minus short: what is left over.'],
    blue: ['How much longer asks for the difference.', 'Take the blue length away from the red length.'],
    add: ['Longer means the part that sticks out.', 'Take away. Never add the two lengths.'],
    unitless: ['A cm is smaller than an inch.', 'Small units: you need more of them.'],
    unitmore: ['An inch is bigger than a cm.', 'Big units: you need fewer of them.'],
    unitsame: ['Inches and cm are different sizes.', 'The same stick gets a different number.'],
    num: ['The numbers on the clock are hours.', 'For the long hand, count by 5s: 4 means 20.'],
    swap: ['Short hand: hour. Long hand: minutes.', 'Find the short hand first.'],
    next: ['The short hand moves slowly between two numbers.', 'Until it reaches the next number, it is the hour it passed.'],
    count: ['Each coin is worth some cents.', 'Count the cents: 25, 35, 40 ... not 1, 2, 3.'],
    dimenickel: ['The dime is small but worth more: 10¢.', 'The nickel is big but worth less: 5¢.'],
    tens: ['Each coin adds its own value.', 'Dime: count on 10. Nickel: 5. Penny: 1.'],
    drop: ['Touch each coin as you count it.', 'Every coin gets counted once.'],
    price: ['The change is what you get back.', 'Count up from the price to 100.'],
    ten: ['Count up slowly, one jump at a time.', 'Then add up the jumps.'],
    stop: ['Do not stop at the next 10.', 'Keep counting up until you reach 100.'],
    radd: ['A ratio table multiplies. It never adds.', 'Find the times on top. Do it to the bottom too.'],
    rtimes: ['That number is how many times bigger.', 'Now multiply the other row by it.'],
    utimes: ['The rate for 1 is smaller: share it out.', 'Divide by how many there are.'],
    uminus: ['For the price of 1, share the price.', 'Divide by how many. Do not take away.'],
    sadd: ['Each cm on the map stands for the same km.', 'So multiply the cm by the km in 1 cm.'],
    sone: ['The map is small. The real trail is long.', 'Each cm is many km: multiply.'],
    half: ['Half an hour goes into 1 hour two times.', 'So divide by 0.5: the miles double.'],
    padd: ['Find the rate for 1 first.', 'Then multiply by the new number. Never add.'],
    punit: ['The price of 1 is only the first step.', 'Now times how many you need.'],
    pdollar: ['A percent is not dollars.', '25% means 25 of each 100: 0.25 × the whole.'],
    pleft: ['Read what is asked: the part, not the rest.', 'Percent × the whole is the part.'],
    ppart: ['That part comes off the price.', 'Whole minus the part is the sale price.'],
    tdollar: ['6% is a part of the price, not $6.', '0.06 × the price is the tax.'],
    tpart: ['The tax is added on top.', 'Price plus the tax is the total.'],
    cnew: ['The percent of change is cut on the START.', 'Change ÷ start number. Never the new one.'],
    cdiff: ['The change is not yet a percent.', 'Divide it by the start, then make it a percent.'],
    csign: ['Did it go up or down?', 'Down is minus. Up is plus.']
  };
  function steps(lv) { return STEPS[lv] || []; }
  function teach(lv, slip) { return TEACH[slip] || null; }
  function spoken(t) { return String(t || '').replace(/<[^>]+>/g, '').replace(/(\d+)¢/g, '$1 cents').replace(/\$1\b(?!\.\d)/g, 'one dollar').replace(/(\d+) cm\b/g, '$1 centimeters').replace(/ − /g, ' minus ').replace(/ \+ /g, ' plus ').replace(/ = /g, ' equals ').replace(/\b(\d+):0(\d)\b/g, '$1 oh $2')
    .replace(/\$(\d+)\.(\d\d)/g, function (m, d, c) { return (+d ? (d === '1' ? 'one dollar' : d + ' dollars') + (+c ? ' and ' + (+c) + ' cents' : '') : (+c) + ' cents'); }).replace(/\$(\d+)/g, '$1 dollars')
    .replace(/([+−-])(\d+)%/g, function (m, g, n) { return (g === '+' ? 'up ' : 'down ') + n + ' percent'; }).replace(/(\d+)%/g, '$1 percent').replace(/(\d+) km\b/g, '$1 kilometers').replace(/ × /g, ' times ').replace(/ ÷ /g, ' divided by '); }
  window.TRAILHELP = { esc: esc, nums: nums, prompt: prompt, steps: steps, teach: teach, spoken: spoken, ruler: ruler, clock: clock, coins: coins };
})();
