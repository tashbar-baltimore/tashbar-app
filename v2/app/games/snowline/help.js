/* v2/app/games/snowline/help.js: what Reb Nosson says and shows for every item kind: the prompt, the WHY after a miss (the sounds under
   the letters) and "How to do it" (the lesson's own steps). Words are 1.0's line-edited and reviewed text (src/GameSnowUI.html), unchanged.
   it = SNOWBANK.item(...) (no key); a = the right gate, given by the judge only AFTER he skied. */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var TEAMS = ['eigh', 'tch', 'dge', 'igh', 'air', 'are', 'ear', 'sh', 'ch', 'th', 'wh', 'ck', 'ng', 'ph', 'kn', 'wr', 'mb', 'qu', 'ai', 'ay', 'ee', 'ea', 'oa', 'ow', 'ou', 'oi', 'oy', 'oo', 'ue', 'ew', 'ui', 'ie', 'au', 'aw', 'ar', 'or', 'er', 'ir', 'ur', 'ff', 'll', 'ss', 'zz'];
  function sounds(w) {   /* "ship" -> ['sh','i','p']; a quiet e at the end is marked (e) */
    w = String(w).toLowerCase(); var out = [], i = 0, magic = /[aeiou][^aeiou]e$/.test(w) && w.length >= 3 && !/(ee|ie|ue|oe)$/.test(w);
    while (i < w.length) {
      if (magic && i === w.length - 1) { out.push('(e)'); break; }
      var t = TEAMS.filter(function (x) { return w.substr(i, x.length) === x; })[0] || w.charAt(i);
      out.push(t); i += t.length;
    }
    return out;
  }
  function soundLine(w) { return sounds(w).map(function (s) { return s === '(e)' ? '<span style="color:#8a94a6">e</span>' : '<b>' + esc(s) + '</b>'; }).join(' · '); }
  function vowelOf(w) { var m = /[aeiouy]/.exec(String(w).toLowerCase()); return m ? m[0] : ''; }
  function D(it) { return [it.kind, it.word].concat(it.extra || []); }
  var HEAR = 'Listen. Which gate says it?';
  /* the prompt: html for the card, say for the voice, tag = the kind in two words */
  function prompt(it) {
    var d = D(it), k = it.kind;
    if (k === 'read') return { html: HEAR, tag: 'Read it', say: d[1] + '.', heard: true };
    if (k === 'non') return { html: 'A made-up word. Which gate says it?', tag: 'Made-up word', say: d[1] + '. It rhymes with ' + it.rhyme + '.', heard: true };
    if (k === 'spell') return { html: 'Listen. Which gate is spelled right?', tag: 'Spell it', say: d[1] + '.', heard: true };
    if (k === 'swap') { var p = d[2].split('>'); return { html: '<b>' + esc(d[1]) + '</b>: change <mark>' + esc(p[0]) + '</mark> to <mark>' + esc(p[1]) + '</mark>.', tag: 'Swap a sound', say: d[1] + '. Change ' + p[0] + ' to ' + p[1] + '.' }; }
    if (k === 'ls') return { html: '<b>' + esc(d[1]) + '</b>: is the vowel long or short?', tag: 'Long or short', say: d[1] + '. Long or short?' };
    if (k === 'chop') return { html: 'How many sounds in <b>' + esc(d[1]) + '</b>?', tag: 'Chop it', say: 'How many sounds in ' + d[1] + '?' };
    if (k === 'adde') return { html: '<b>' + esc(d[1]) + '</b> + e = ?', tag: 'Add the e', say: d[1] + '. Add an e. What is the new word?' };
    if (k === 'cloze') { var s = d[1].split('_'); return { html: esc(s[0]) + '<span class="sl-blank">?</span>' + esc(s[1] || ''), tag: 'Which ending fits?', say: d[1].replace('_', 'blank') }; }
    if (k === 'ed') return { html: '<b>' + esc(d[1]) + '</b>: what does the -ed say?', tag: 'What does -ed say?', say: d[1] + '. Does the e d say t, d, or id?' };
    if (k === 'oo') return { html: '<b>' + esc(d[1]) + '</b>: oo as in moon, or oo as in book?', tag: 'Which oo?', say: d[1] + '. Like moon, or like book?' };
    if (k === 'oc') return { html: '<b>' + esc(d[1]) + '</b>: open or closed?', tag: 'Open or closed', say: d[1] + '. Open or closed?' };
    if (k === 'split' && String(d[1]).charAt(0) === '#') { var n = d[1].slice(1); return { html: 'Which word has <b>' + esc(n) + '</b> ' + (n === '1' ? 'beat' : 'beats') + '?', tag: 'Count the beats', say: 'Which word has ' + n + (n === '1' ? ' beat?' : ' beats?') }; }
    if (k === 'split') return { html: 'Where does <b>' + esc(d[1]) + '</b> split?', tag: 'Split it', say: 'Where does ' + d[1] + ' split?' };
    return { html: esc(d[1]), say: String(d[1]) };
  }
  function lsWhy(w, a) { var v = vowelOf(w); return a === 'long' ? 'The <b>' + esc(v) + '</b> says its name, so it is long.' : 'The <b>' + esc(v) + '</b> does not say its name, so it is short.'; }
  function why(it, a) {
    var d = D(it), k = it.kind;
    if (k === 'read' || k === 'non' || k === 'spell') return '<div>The gate was <b>' + esc(a) + '</b>.</div><div>' + soundLine(a) + '</div>';
    if (k === 'swap') return '<div>' + esc(d[1]) + ' → <b>' + esc(a) + '</b></div><div>' + soundLine(a) + '</div>';
    if (k === 'ls') return '<div>' + lsWhy(d[1], a) + '</div>';
    if (k === 'chop') return '<div>' + soundLine(d[1]) + ': <b>' + esc(a) + ' sounds</b>.</div>';
    if (k === 'adde') return '<div>' + esc(d[1]) + ' + e = <b>' + esc(a) + '</b>. Now the ' + esc(vowelOf(d[1])) + ' says its name.</div>';
    if (k === 'cloze') return '<div>' + esc(d[1].replace('_', a)) + '</div>';
    if (k === 'ed') return '<div><b>' + esc(d[1]) + '</b> ends with <b>' + esc(a) + '</b>.</div>';
    if (k === 'oo') return '<div><b>' + esc(d[1]) + '</b>: oo like <b>' + esc(a) + '</b>.</div>';
    if (k === 'oc') return '<div><b>' + esc(d[1]) + '</b> ' + (a === 'open' ? 'ends with a vowel, so it is open. The vowel says its name.' : 'ends with a consonant, so it is closed. The vowel is short.') + '</div>';
    if (k === 'split' && String(d[1]).charAt(0) === '#') return '<div><b>' + esc(a) + '</b> has ' + esc(d[1].slice(1)) + (d[1] === '#1' ? ' beat' : ' beats') + '. Each beat has a vowel.</div>';
    if (k === 'split') return '<div><b>' + esc(a) + '</b>: each part has one vowel.</div>';
    return '';
  }
  function missSay(it, a) {
    var d = D(it), k = it.kind;
    if (k === 'read' || k === 'non' || k === 'spell') return a + '.';
    if (k === 'swap') return d[1] + ' becomes ' + a + '.';
    if (k === 'ls') return d[1] + ' is ' + a + '.';
    if (k === 'chop') return d[1] + ' has ' + a + ' sounds.';
    if (k === 'adde') return d[1] + ' plus e is ' + a + '.';
    if (k === 'cloze') return d[1].replace('_', a);
    if (k === 'ed') return d[1] + ' ends with ' + a + '.';
    if (k === 'oo') return d[1] + ', like ' + a + '.';
    if (k === 'oc') return d[1] + ' is ' + a + '.';
    if (k === 'split' && String(d[1]).charAt(0) === '#') return a + ' has ' + d[1].slice(1) + (d[1] === '#1' ? ' beat.' : ' beats.');
    if (k === 'split') return d[1] + ' splits ' + a.replace('-', ', ') + '.';
    return a;
  }
  function howTo(it) {
    var d = D(it), k = it.kind, w = String(d[1]), a = it.gates.indexOf('zat') >= 0 ? 'zat' : '';
    if (k === 'read') { var gs = (it.gates || []).map(function (c) { return String(c).toLowerCase(); }), ex = ['ship', 'frog', 'cake', 'rain', 'stamp', 'moon'].filter(function (e) { return gs.indexOf(e) < 0; })[0];   /* never a word on his gates */
      return { steps: ['Say the word slowly.', 'Touch each sound as you say it.', 'Find the gate with those letters.'], example: ex + ': ' + sounds(ex).join(', ') + '.' }; }
    if (k === 'non') return { steps: ['It is a made-up word. It is not in a book.', 'Say each sound.', 'Find the letters for each sound.'], example: a === 'zat' ? 'mip: m, i, p.' : 'zat: z, a, t.' };
    if (k === 'spell') { var ex = (SPELLEX[it.lv] || ['Say each sound. Check there are letters for every sound.']).filter(function (e) { return e.toLowerCase().indexOf(w.toLowerCase()) < 0; })[0] || 'Say each sound. Check there are letters for every sound.';   /* never the word he is spelling now */
      return { steps: ['Say the word slowly.', 'Think of the rule for this run: ' + ((window.SNOWBANK.level(it.lv) || {}).name || '').toLowerCase() + '.', 'Pick the gate that follows the rule.'], example: ex }; }
    if (k === 'swap') { var p = d[2].split('>'); return { steps: ['Say ' + w + '.', 'Take out the ' + p[0] + '.', 'Put in the ' + p[1] + '. Say the new word.'], example: 'map, p to t: mat.' }; }
    if (k === 'ls') return { steps: ['Say ' + w + '.', 'Does the vowel say its name? Then it is long.', 'If not, it is short.'], example: 'cake: a says its name. Long.' };
    if (k === 'chop') return { steps: ['Say ' + w + ' slowly.', 'Hold up a finger for each sound.', 'sh, ch, th and ck are one sound.'], example: 'stamp: s, t, a, m, p. 5.' };
    if (k === 'adde') return { steps: ['Add an e at the end of ' + w + '.', 'Now the vowel says its name.', 'Say the new word.'], example: 'cap + e = cape.' };
    if (k === 'cloze') return { steps: ['Read the sentence.', 'Before? -ed. Now? -ing. More than one? -s. Two things side by side? -er. The most of all? -est.', 'Pick the ending that fits.'], example: 'Yesterday: -ed. Jumped. Of the two dogs, Rex is bigger.' };
    if (k === 'ed') return { steps: ['Say ' + w + '.', 'Listen to the very end.', 'Do you hear t, d, or id?'], example: 'jumped ends with t.' };
    if (k === 'oo') return { steps: ['Say ' + w + '.', 'Does oo sound like moon?', 'Or like book?'], example: 'food: like moon.' };
    if (k === 'oc') return { steps: ['Look at the end of ' + w + '.', 'Ends with a vowel? It is open. The vowel says its name.', 'Ends with a consonant? It is closed.'], example: 'go: open. got: closed.' };
    if (k === 'split') return String(d[1]).charAt(0) === '#' ? { steps: ['Find the vowels.', 'Each beat has one vowel.', 'Clap each word. Count the claps.'], example: 'ba-na-na: 3 claps.' }
      : { steps: ['Find the vowels. Each beat has one vowel.', 'Two consonants between them? Split between the two: rab-bit.', 'Only one? Try after the vowel, so it says its name: ti-ger. Not a word? Split after the consonant: cam-el.'], example: 'rab-bit, ti-ger, cam-el.' };
    return { steps: [], example: '' };
  }
  var SPELLEX = {
    B4: ['duck: short u, so ck at the end.', 'sock: short o, so ck at the end.'], B5: ['ship: the first sound is sh.', 'chin: the first sound is ch.'],
    C6: ['puff: short u at the end, so ff.', 'bell: short e at the end, so ll.'], C8: ['jump: j, u, m, p. A letter for every sound.', 'nest: n, e, s, t. A letter for every sound.'],
    D4: ['cake: the a says its name, so add an e.', 'bike: the i says its name, so add an e.'], E2: ['rain: ai in the middle. play: ay at the end.', 'tail: ai in the middle. day: ay at the end.'],
    E4: ['boat: oa in the middle. snow: ow at the end.', 'road: oa in the middle. grow: ow at the end.'], E5: ['sheep has ee. leaf has ea. Picture the word you know.', 'rain has ai. boat has oa. Picture the word you know.'],
    F7: ['bird, turn, her: three spellings of one sound. Picture the word you know.', 'girl, nurse, fern: three spellings of one sound. Picture the word you know.'],
    G7: ['box ends in x, so add -es: boxes.', 'dish ends in sh, so add -es: dishes.'], H2: ['coin: oi in the middle. boy: oy at the end.', 'oil: oi in the middle. toy: oy at the end.'],
    I4: ['saw: aw at the end. haul: au in the middle.', 'paw: aw at the end. sauce: au in the middle.'], K3: ['catch: short a, so tch.', 'badge: short a, so dge.'],
    K7: ['phone: ph says f.', 'graph: ph says f.'], L1: ['make + ing: drop the e. making.', 'ride + ing: drop the e. riding.'], L2: ['run + ing: short u, so double the n. running.', 'stop + ed: short o, so double the p. stopped.'],
    L3: ['cry + es: the y turns to i. cries.', 'baby + es: the y turns to i. babies.'], L6: ['night: igh says i. Picture the word you know.', 'cloud: ou says ow. Picture the word you know.']
  };
  window.SNOWHELP = { prompt: prompt, why: why, missSay: missSay, howTo: howTo, sounds: sounds, esc: esc };
})();
