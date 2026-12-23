/* v2/app/games/snowline/help.js: what Reb Nosson says and shows for every item kind: the prompt, the WHY after a miss (the sounds under
   the letters) and "How to do it" (the lesson's own steps). Words are 1.0's line-edited and reviewed text (src/GameSnowUI.html), unchanged.
   it = SNOWBANK.item(...) (no key); a = the right gate, given by the judge only AFTER he skied. */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var TEAMS = ['aigh', 'augh', 'ough', 'ould', 'alk', 'eigh', 'tch', 'dge', 'igh', 'air', 'are', 'ear', 'sh', 'ch', 'th', 'wh', 'ck', 'ng', 'ph', 'kn', 'wr', 'mb', 'qu', 'ai', 'ay', 'ee', 'ea', 'oa', 'ow', 'ou', 'oi', 'oy', 'oo', 'ue', 'ew', 'ui', 'ie', 'au', 'aw', 'ar', 'or', 'er', 'ir', 'ur', 'ff', 'll', 'ss', 'zz'];
  function sounds(w) {   /* "ship" -> ['sh','i','p']; a quiet e at the end is marked (e); a doubled consonant is one sound */
    w = String(w).toLowerCase(); var out = [], i = 0;
    var quiet = w.length >= 3 && /[^aeiou]e$/.test(w) && /[aeiouy]/.test(w.slice(0, -2));   /* cake, horse, table: the last e says nothing */
    while (i < w.length) {
      if (quiet && i === w.length - 1) { out.push('(e)'); break; }
      var t = TEAMS.filter(function (x) { return w.substr(i, x.length) === x; })[0] || w.charAt(i);
      if (t === 'ng' && /[eiy]/.test(w.charAt(i + 2))) t = 'n';   /* ginger, danger: n then a soft g */
      if (t.length === 1 && /[bcdfgklmnprstvz]/.test(t) && w.charAt(i + 1) === t) t = t + t;   /* happy: one p sound */
      out.push(t); i += t.length;
    }
    return out;
  }
  /* a sound line is shown only where the splitter is sure: one beat (after the quiet e), and not a tricky-word level */
  function beats(w) { w = String(w).toLowerCase(); if (/[^aeiou]le$/.test(w)) return 2; w = w.replace(/([^aeiou])e$/, '$1'); return (w.replace(/^y/, '').match(/[aeiouy]+/g) || []).length; }
  var ODD = ' one two once ache eye said says does were where there their they what who whom whose put push pull full both sure busy any many some come done gone love move give have live friend school answer island listen often castle '; /* review 10: no sound line for these */
  function oddW(w) { return ODD.indexOf(' ' + String(w).toLowerCase() + ' ') >= 0 || /sc[eiy]|gn|alf|alm|[ao]lk|stle|ften|mb$|^kn|^wr|^gu[aei]|swor/i.test(String(w)); }   /* silent letters: no letter-by-letter line */
  function safe(w, lv) { return ODD.indexOf(' ' + String(w).toLowerCase() + ' ') < 0 && !/sc[eiy]|gn|alf|alm|[ao]lk|stle|ften|^gu[aei]|swor/i.test(String(w)) &&   /* review 11: silent letters (scene, sign, half): no sound line */ /^[a-z]+$/i.test(String(w)) && !/(ere$|oya|iu)/i.test(String(w)) && !/(ere$|oya|iu)/i.test(String(w)) && beats(w) === 1 && !/^(L7|K5|K6)$/.test(lv || '') && !/(ed|es)$/.test(String(w).toLowerCase()) && !/oe$|uy|augh/i.test(String(w)) || false; }
  function soundLine(w) { return '<span class="snd">' + sounds(w).map(function (s, i) { return s === '(e)' ? '<span style="color:#8a94a6">e</span>' : /[aeiou]/.test(s) || (i && s === 'y') ? '<b class="vw">' + esc(s) + '</b>' : '<b>' + esc(s) + '</b>'; }).join(' · ') + '</span>'; }   /* the vowel sound marked (review 2: "w-A-g, the middle sound") */
  /* the rule of each read and spell level, in the lesson's words: How to do it, the WHY and "Remember" all say it */
  var RULE = {
    A2: 'Say each sound. The vowel is short: a as in cat.', B1: 'Two letters, one sound: sh, ch, th, wh, ck.', B2: 'sh says shh. ch says ch, as in chin.',
    B3: 'th: tongue out, as in thin. wh: as in whale.', B4: 'After a short vowel, the k sound at the end is ck.', B5: 'Listen to the first sound: sh, ch, or th.',
    C1: 'In a blend, say both sounds: s, t, op.', C2: 'fl, cl, pl, bl: say both sounds.', C3: 'gr, dr, fr, tr: say both sounds.', C4: 'sk, sn, sw, st: say both sounds.',
    C5: 'Hear both sounds at the end: n, d. s, t.', C6: 'Short vowel, then f, l, s or z at the end? Double it.', C7: 'ng ends ring. nk ends bank.',
    C8: 'A letter for every sound, in order.', D1: 'An e at the end makes the vowel say its name.', D2: 'An e at the end makes the vowel say its name.',
    D4: 'The vowel says its name? Put an e at the end.', E1: 'Two vowels together: the first one says its name.', E2: 'ai in the middle. ay at the end.',
    E3: 'ee and ea both say ee.', E4: 'oa in the middle. ow at the end.', E5: 'Picture the word you know. Which team is in it?',
    F1: 'igh says i, as in night. y at the end can say i.', F2: 'A vowel at the end says its name: go, me.', F3: 'y at the end of a long word says ee.',
    F4: 'ar says ar, as in car.', F5: 'or says or, as in corn.', F6: 'er, ir and ur all say er.', F7: 'er, ir and ur sound the same. Picture the word you know.',
    G1: 'Find the two small words: cup, cake.', G4: '-er means more. -est means the most.', G5: 'Look at the end: -s, -ed or -ing.',
    G7: 'Ends in x, sh, ch or s? Add -es. Else add -s.', H1: 'ou and ow both say ow, as in cow.', H2: 'oi in the middle. oy at the end.',
    H4: 'Before nd or ld, the i often says its name: find.', I1: 'Find the team. It makes one sound.', I2: 'ar, or, er, ir, ur: the r changes the vowel.',
    I3: 'igh, ie and y can say i. ew and ue say oo.', I4: 'aw at the end. au in the middle. al as in ball.', I5: 'ew, ue and ui say oo, as in blue.',
    J4: 'Split the long word. A part ending in e: the e is quiet.', J5: 'Split the long word. Find the team in each part.', K1: 'air, are and ear can say air, as in chair.',
    K2: 'A consonant and le at the end: ta, ble.', K3: 'After a short vowel: tch says ch. dge says j.', K4: 'c before e, i or y says s: city. Else c says k.',
    K5: 'g before e, i or y often says j: gem. Else g says g.', K6: 'kn says n. wr says r. mb says m.', K7: 'ph says f.',
    L1: 'Adding -ing or -ed? Drop the e at the end first.', L2: 'Short vowel, one last consonant? Double it, then add the ending.',
    L3: 'Consonant before y? The y turns to i. Vowel before y? Keep the y.', L4: 'Find the base word. Then read the ending.',
    L5: 'Peel off the front part. Then read the base word.', L6: 'Picture the word you know. Which team spells it?', L7: 'Tricky words break the rules. Picture the word you know.'
  };
  var WSL = {}; (window.SNOW_WS || []).forEach(function (w) { WSL[w.id] = w; });   /* the Word Study levels: rule and example in the lesson's own words */
  function findTail(it) { var d = D(it), FA = WSL[it.lv] && WSL[it.lv].findAsk && WSL[it.lv].findAsk[d[1]]; return FA ? FA.replace(/^Which word /, '').replace(/\?$/, '') : 'has ' + d[1]; }   /* 'ends like duck', 'has s, not sh' */
  function rule(it) { return RULE[it.lv] || (WSL[it.lv] && WSL[it.lv].rule) || 'Say each sound. Find the letters for each sound.'; }
  /* the sounds as a voice says them, never letter names */
  var SAYS = { b: 'buh', c: 'kuh', d: 'duh', f: 'fff', g: 'guh', h: 'huh', j: 'juh', k: 'kuh', l: 'lll', m: 'mmm', n: 'nnn', p: 'puh', r: 'rrr', s: 'sss', t: 'tuh', v: 'vvv', w: 'wuh', x: 'ks', y: 'yuh', z: 'zzz',
    a: 'a, as in apple', e: 'e, as in egg', i: 'i, as in itch', o: 'o, as in octopus', u: 'u, as in up', sh: 'shh', ch: 'ch, as in chin', th: 'th, as in thin', id: 'id' };
  function said(x) { return SAYS[String(x).toLowerCase()] || x; }
  function vowelOf(w) { var m = /[aeiouy]/.exec(String(w).toLowerCase()); return m ? m[0] : ''; }
  /* J4 review 3 MUST 4 (MISTAKES 7c): when every pile is named by letters (dge / ge, sh / ch / tch), the word's part that names a pile is
     blanked (always three blanks, so the length tells nothing); he hears the word and chooses the spelling. Else '' (the word as it is). */
  /* J4 review 4 MUST 1: a blank only where no other pile in the gap makes a real word (weigh: w___ + ay = way, which he hears the same) */
  var SOUNDALIKE = ('way weigh prey pray toe tow bee be oar ore or board bored stare stair fare fair hair hare pair pear pare bear bare night knight see sea meet meat week weak road rode rowed tail tale mail male sail sale pail pale main mane plain plane rain rein reign wait weight blue blew flour flower hour our deer dear here hear sun son made maid peace piece write right rite wood would knew new gnu no know not knot tea tee heel heal steal steel beat beet sow so sew rose rows nose knows groan grown throne thrown loan lone seem seam flee flea real reel peek peak cheap cheep creek creak sight site cite dye die by buy bye high hi sore soar pour pore four for horse hoarse fur fir herd heard berry bury cent scent sent roll role hole whole bowl boll ate eight great grate break brake steak stake waist waste wail whale wear where ware dew due do doe dough foul fowl ring wring rap wrap wren rest wrest nob knob nit knit night nave knave').split(' ');
  var SA = {}; SOUNDALIKE.concat(['turn', 'tern', 'surf', 'serf', 'hay', 'hey', 'sleigh', 'slay']).forEach(function (w) { SA[w] = 1; });
  var POOL = null; function realWord(x) { if (!POOL) { POOL = {}; SOUNDALIKE.forEach(function (w) { POOL[w] = 1; }); Object.keys(WSL).forEach(function (k) { (WSL[k].items || []).forEach(function (q) { q.slice(1).forEach(function (w) { if (/^[a-z]+$/.test(String(w))) POOL[w] = 1; }); }); }); } return !!POOL[x]; }
  /* a pile name as spellings: 'oa', 'er (end)' and '-ar' at the end, 'mis-' at the start, 'u_e' a vowel, consonants and a quiet e (review 4 MUST 5) */
  function toks(g) { var out = []; return String(g).split(/[\/,]/).every(function (x) { x = x.trim().replace(/ (alone|before [a-z]+)$/, '').replace(/^(-[a-z]+) \([^)]*\)$/, '$1'); var t = null, m; if ((m = /^short ([aeiou])(?: or ([aeiou]))?$/.exec(x))) { out.push({ p: m[1], at: 'any' }); if (m[2]) out.push({ p: m[2], at: 'any' }); return true; }   /* short a: hide the vowel, he must hear it */
      /* J4 review 5 MUST 2: 'u alone', 'a before l', '-sion (zh)', 'mb, bt, sw' */
      if ((m = /^([a-z]+) \(end\)$/.exec(x))) t = { p: m[1], at: 'end' }; else if ((m = /^-([a-z]+)$/.exec(x))) t = { p: m[1], at: 'end' };
      else if ((m = /^([a-z]+)-$/.exec(x))) t = { p: m[1], at: 'start' }; else if ((m = /^([aeiou])_e$/.exec(x))) t = { p: m[1], at: 'vce' };
      else if ((m = /^([a-z]+)(?: \([^)]*\))?$/.exec(x))) t = { p: m[1], at: 'any' };
      if (t) out.push(t); return !!t; }) ? out : null; }
  function region(lw, t) { var i, m;   /* [start, end, consonants] of t in the word, or null */
    if (t.at === 'any') { i = lw.indexOf(t.p); return i < 0 ? null : [i, i + t.p.length, '']; }
    if (t.at === 'end') return lw.length > t.p.length && lw.slice(-t.p.length) === t.p ? [lw.length - t.p.length, lw.length, ''] : null;
    if (t.at === 'start') return lw.length > t.p.length && lw.indexOf(t.p) === 0 ? [0, t.p.length, ''] : null;
    m = new RegExp(t.p + '([^aeiouy]+)e$').exec(lw); return m ? [m.index, lw.length, m[1]] : null; }
  function blankOf(w, gates, ss) { w = String(w); var lw = w.toLowerCase(), T = [], END = /\bend(ing)?\b/i.test(ss || ''), START = /prefix|start|begin/i.test(ss || '');
    if (!(gates || []).length || gates.length < 2 || !gates.every(function (g) { var k = toks(g); if (k) T = T.concat(k); return !!k; })) return '';
    if (END || START) T.forEach(function (t) { if (t.at === 'any') t.at = END ? 'end' : 'start'; });   /* 'Sort by its ending': er at the end, not in merrier's middle */
    var best = null; T.forEach(function (t) { var r = region(lw, t); if (r && (!best || r[1] - r[0] > best.r[1] - best.r[0])) best = { t: t, r: r }; });
    if (!best) return ''; var pre = lw.slice(0, best.r[0]), suf = lw.slice(best.r[1]), cons = best.r[2] || (best.t.at === 'any' && best.t.p.length ? '' : '');
    var sound = T.some(function (t) { if (t === best.t || t.p === best.t.p && t.at === best.t.at) return false; var c;
      if (best.t.at === 'vce') c = t.at === 'vce' ? pre + t.p + cons + 'e' : pre + t.p + cons;
      else if (t.at === 'vce') c = pre + t.p + suf + 'e'; else c = pre + t.p + suf;
      return c !== lw && SA[lw] && SA[c]; });   /* review 5: only a real sound-alike pair keeps it whole (chop/shop sound different, so it blanks) */
    if (sound) return '';   /* a sound-alike: keep the word whole */
    return esc(w.slice(0, best.r[0])) + '<span class="sl-blank">___</span>' + esc(w.slice(best.r[1])); }
  /* a level's own hidden part (sortBlank, the lesson's group blanks: WS5 2026-12-21) where the pile names are not letters */
  function ownBlank(w, re) { if (!re) return ''; var m = new RegExp(re).exec(String(w).toLowerCase()); if (!m || !m[0] || m[0].length >= String(w).length) return '';
    return esc(String(w).slice(0, m.index)) + '<span class="sl-blank">___</span>' + esc(String(w).slice(m.index + m[0].length)); }
  function D(it) { return [it.kind, it.word].concat(it.extra || []); }
  var HEAR = 'Listen. Which gate says it?';
  /* the prompt: html for the card, say for the voice, tag = the kind in two words */
  function prompt(it) {
    var d = D(it), k = it.kind;
    if (k === 'read') return { html: HEAR, tag: 'Read it', say: d[1] + '.', heard: true };
    if (k === 'non') return { html: 'A made-up word. Which gate says it?', tag: 'Made-up word', say: d[1] + '. It rhymes with ' + it.rhyme + '.', heard: true };
    if (k === 'spell') return { html: 'Listen. Which gate is spelled right?', tag: 'Spell it', say: d[1] + '.', heard: true };
    if (k === 'swap') { var p = d[2].split('>'); return { html: '<b>' + esc(d[1]) + '</b>: change <mark>' + esc(p[0]) + '</mark> to <mark>' + esc(p[1]) + '</mark>.', tag: 'Swap a sound', say: d[1] + '. Change the sound ' + said(p[0]) + ' to ' + said(p[1]) + '.' }; }
    if (k === 'ls') return { html: '<b>' + esc(d[1]) + '</b>: is the vowel long or short?', tag: 'Long or short', say: d[1] + '. Long or short?' };
    if (k === 'chop') return { html: 'How many sounds in <b>' + esc(d[1]) + '</b>?', tag: 'Chop it', say: 'How many sounds in ' + d[1] + '?' };
    if (k === 'adde') return { html: '<b>' + esc(d[1]) + '</b> + e = ?', tag: 'Add the e', say: d[1] + '. Add an e. What is the new word?' };
    if (k === 'cloze') { var s = d[1].split('_'); return { html: esc(s[0]) + '<span class="sl-blank">?</span>' + esc(s[1] || ''), tag: 'Which ending fits?', say: d[1].replace('_', 'blank') }; }
    if (k === 'ed') return { html: '<b>' + esc(d[1]) + '</b>: what does the -ed say?', tag: 'What does -ed say?', say: d[1] + '. Does the ending say tuh, duh, or id?' };
    if (k === 'oo') return { html: '<b>' + esc(d[1]) + '</b>: oo as in moon, or oo as in book?', tag: 'Which oo?', say: d[1] + '. Like moon, or like book?' };
    if (k === 'loud') return { html: '<b>' + esc(d[1]) + '</b>', tag: 'What does it mean?', say: loudSay(d[1]) + ' What does it mean?' };   /* WS5: the loud part tells the meaning (Level 5 Unit 18) */
    if (k === 'oc') return { html: '<b>' + esc(d[1]) + '</b>: open or closed?', tag: 'Open or closed', say: d[1] + '. Open or closed?' };
    if (k === 'split' && String(d[1]).charAt(0) === '#' && WSL[it.lv] && WSL[it.lv].beats) { var np = d[1].slice(1); return { html: 'Clap it. Which word has <b>' + esc(np) + '</b> ' + (np === '1' ? 'part' : 'parts') + '?', tag: 'Clap the parts', say: 'Clap it. Which word has ' + np + (np === '1' ? ' part?' : ' parts?') }; }   /* G1R22: the lesson's words (parts, clap), fresh review 2026-12-22 */
    if (k === 'split' && String(d[1]).charAt(0) === '#') { var n = d[1].slice(1); return { html: 'Which word has <b>' + esc(n) + '</b> ' + (n === '1' ? 'beat' : 'beats') + '?', tag: 'Count the beats', say: 'Which word has ' + n + (n === '1' ? ' beat?' : ' beats?') }; }
    if (k === 'split') return { html: 'Where does <b>' + esc(d[1]) + '</b> split?', tag: 'Split it', say: 'Where does ' + d[1] + ' split?' };
    if (k === 'find') { var FT = WSL[it.lv] && WSL[it.lv].tapSay, fs2 = FT && FT[d[1]] ? FT[d[1]].replace(/\.$/, '').replace(/^./, function (c) { return c.toLowerCase(); }) : d[1];   /* RULES 12: the two-pile sort turned around */
      var FA = WSL[it.lv] && WSL[it.lv].findAsk && WSL[it.lv].findAsk[d[1]]; if (FA) { var pe = esc(d[1]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return { html: esc(FA).replace(new RegExp('(^| )' + pe + '(?=[ ,?])'), '$1<b>' + esc(d[1]) + '</b>'), tag: 'Find it', say: FA }; }
      return { html: 'Which word has <b>' + esc(d[1]) + '</b>?', tag: 'Find it', say: 'Which word has ' + fs2 + '?' }; }
    if (k === 'sort') { var ss = (WSL[it.lv] && WSL[it.lv].sortSay) || 'Which sound?', bw = /mean/i.test(ss) ? '' : blankOf(d[1], it.gates || [d[2]].concat(d.slice(3)), ss) || ownBlank(d[1], WSL[it.lv] && WSL[it.lv].sortBlank);   /* a meaning sort keeps the word whole */
      return { html: (bw ? '<b>' + bw + '</b>' : '<b>' + esc(d[1]) + '</b>') + ': ' + esc(ss), tag: 'Sort it', say: d[1] + '. ' + ss }; }
    if (k === 'fit') { var fs = d[1].split('_'); return { html: esc(fs[0]) + '<span class="sl-blank">?</span>' + esc(fs[1] || ''), tag: 'Which word fits?', say: d[1].replace('_', 'blank') + ' Which word fits?' }; }
    if (k === 'rhyme') return { html: 'Which word rhymes with <b>' + esc(d[1]) + '</b>?', tag: 'Rhyme it', say: 'Which word rhymes with ' + d[1] + '?' };
    return { html: esc(d[1]), say: String(d[1]) };
  }
  function lsWhy(w, a) { var v = vowelOf(w); return a === 'long' ? 'The <b>' + esc(v) + '</b> says its name, so it is long.' : 'The <b>' + esc(v) + '</b> does not say its name, so it is short.'; }
  function fill(s, a) { return s.replace('_', s.charAt(0) === '_' ? String(a).charAt(0).toUpperCase() + String(a).slice(1) : a); }   /* a gap at the start gets a capital: That’s a great idea! */
  /* J4 review 8 MUST 2a: after a miss on a read item, the letters that differ: 'bees has ee, not ay' */
  /* review 11: two words that share a whole part (darkness / illness): the sounds that differ, up to 3, said by where they are */
  function diffWide(a, c) { a = String(a || '').toLowerCase(); c = String(c || '').toLowerCase(); if (!a || !c || a === c || !/^[a-z]+$/.test(a + c)) return null;
    if (oddW(a) || oddW(c)) return null; var sa = sounds(a), sc = sounds(c); if (!sa || !sc || sa.concat(sc).indexOf('(e)') >= 0) return null;
    var p = 0; while (p < sa.length && p < sc.length && sa[p] === sc[p]) p++; var q = 0; while (q < sa.length - p && q < sc.length - p && sa[sa.length - 1 - q] === sc[sc.length - 1 - q]) q++;
    var A = sa.slice(p, sa.length - q), C = sc.slice(p, sc.length - q), shared = sa.slice(0, p).join('').length + sa.slice(sa.length - q).join('').length;
    if (!A.length || !C.length || A.length > 2 || C.length > 2 || shared < 3 || (p && q)) return null;
    return p ? 'It ends with ' + A.join('') + ', not ' + C.join('') + '.' : 'It starts with ' + A.join('') + ', not ' + C.join('') + '.'; }
  function diffOf(a, c) { a = String(a || '').toLowerCase(); c = String(c || '').toLowerCase(); if (!a || !c || a === c || !/^[a-z]+$/.test(a + c)) return null;
    /* review 9 MUST 1: whole sounds, never half a team: 'when has wh, not t', 'match has tch' */
    if (oddW(a) || oddW(c)) return null; var sa = sounds(a), sc = sounds(c); if (!sa || !sc || !sa.length || !sc.length || sa.concat(sc).indexOf('(e)') >= 0) return null;   /* a silent e changes the vowel too: no letter line */
    var p = 0; while (p < sa.length && p < sc.length && sa[p] === sc[p]) p++; var q = 0; while (q < sa.length - p && q < sc.length - p && sa[sa.length - 1 - q] === sc[sc.length - 1 - q]) q++;
    var A = sa.slice(p, sa.length - q), Cc = sc.slice(p, sc.length - q); if (A.length !== 1 || Cc.length > 1) return null;   /* one sound for one sound: the line is always true */
    var j = function (x) { return x.join('').replace(/[()]/g, ''); }, ra = j(A), rc = j(Cc); if (!ra) return null;
    return { r: ra, c: rc, at: p === 0 ? 'At the start' : q === 0 ? 'At the end' : 'In the middle' }; }
  function why(it, a) {
    if (it.kind === 'sort' && WSL[it.lv] && /mean/i.test(WSL[it.lv].sortSay || '')) return '';   /* review 8: no letter-by-letter line on a meaning sort */
    var d = D(it), k = it.kind;
    var LG = WSL[it.lv] && WSL[it.lv].long, cw = k === 'sort' ? d[1] : a;   /* a contraction: doesn’t = does + not */
    if (LG && LG[cw] && (k === 'read' || k === 'sort')) return '<div><b>' + esc(cw) + '</b> = ' + esc(LG[cw]).replace(' ', ' + ') + '</div>';
    if (k === 'read' || k === 'non' || k === 'spell') { var df = diffOf(a, it.chosen); return (safe(a, it.lv) ? '<div>' + soundLine(a) + '</div>' : '') + '';   /* review 14: the comparison is in Remember only (it was printed twice) */ }   /* review 11: the pile line is in Remember, not twice */   /* his gate and the right gate are shown by game.js (both kinds) */
    if (k === 'swap') return '<div>' + esc(d[1]) + ' → <b>' + esc(a) + '</b></div>' + (safe(a) ? '<div>' + soundLine(a) + '</div>' : '');
    if (k === 'ls') return '<div>' + lsWhy(d[1], a) + '</div>';
    if (k === 'chop') return '<div>' + (sounds(d[1]).filter(function (x) { return x !== '(e)'; }).length === Number(a) ? soundLine(d[1]) + ': ' : '') + '<b>' + esc(a) + ' sounds</b>.</div>';
    if (k === 'adde') return '<div>' + esc(d[1]) + ' + e = <b>' + esc(a) + '</b>. Now the ' + esc(vowelOf(d[1])) + ' says its name.</div>';
    if (k === 'cloze') return '<div>' + esc(d[1].replace('_', a)) + '</div>';
    if (k === 'ed') return '<div><b>' + esc(d[1]) + '</b>: the ending says <b>' + esc(a) + '</b> (' + esc(said(a)) + ').</div>';
    if (k === 'oo') return '<div><b>' + esc(d[1]) + '</b>: oo like <b>' + esc(a) + '</b>.</div>';
    if (k === 'loud') return '<div><b>' + esc(d[1]) + '</b> means <b>' + esc(a) + '</b>. The loud part tells you which.</div>';
    if (k === 'oc') return '<div><b>' + esc(d[1]) + '</b> ' + (a === 'open' ? 'ends with a vowel, so it is open. The vowel says its name.' : 'ends with a consonant, so it is closed. The vowel is short.') + '</div>';
    var BT = (WSL[it.lv] && WSL[it.lv].beats) || {};   /* G1R22 (WS1-CONNEC): the lesson's own parts, sun-set */
    if (k === 'split' && BT[d[1]]) return '<div><b>' + esc(a) + '</b></div><div>' + esc(a.split('-').join(' + ') + ' = ' + d[1] + '. Each part has one vowel.') + '</div>';
    if (k === 'split' && String(d[1]).charAt(0) === '#' && BT[a]) return '<div><b>' + esc(BT[a].split('-').join(' + ')) + '</b>: 2 parts. Clap: ' + esc(BT[a].split('-').join(', ')) + '.</div>';
    if (k === 'split' && String(d[1]).charAt(0) === '#' && WSL[it.lv] && WSL[it.lv].beats) return '<div><b>' + esc(a) + '</b>: 1 part. Clap: ' + esc(a) + '.</div>';
    if (k === 'split' && String(d[1]).charAt(0) === '#') return '<div><b>' + esc(BT[a] || BEATS[a] || a) + '</b>: ' + esc(d[1].slice(1)) + (d[1] === '#1' ? ' beat' : ' beats') + '. Each beat has a vowel.</div>';
    if (k === 'split') return '<div><b>' + esc(a) + '</b></div><div>' + esc(splitWhy(d[1], a)) + '</div>';
    if (k === 'sort') return safe(d[1], it.lv) ? '<div>' + soundLine(d[1]) + '</div>' : '';
    if (k === 'find') return safe(a, it.lv) ? '<div>' + soundLine(a) + '</div>' : '';   /* the miss card's heading already says 'nest has s, not sh.' */
    if (k === 'fit') { var pre = d[1].split('_'), wd = pre[0] ? a : String(a).charAt(0).toUpperCase() + String(a).slice(1); return '<div>' + esc(pre[0]) + '<b>' + esc(wd) + '</b>' + esc(pre[1] || '') + '</div>'; }   /* the right word marked; a capital when it starts the sentence */
    if (k === 'rhyme') { var m = /[aeiou][^aeiouy]+e$/.exec(a) || /[aeiou]+[^aeiouy]*$/.exec(a), r = m && d[1].slice(-m[0].length) === m[0] ? m[0] : ''; return '<div><b>' + esc(d[1]) + '</b> and <b>' + esc(a) + '</b> end the same' + (r ? ': <b>' + esc(r) + '</b>' : '') + '.</div>'; }
    return '';
  }
  function missSay(it, a) {
    var d = D(it), k = it.kind;
    if (k === 'read' || k === 'non' || k === 'spell') { var rm = readMiss(it, a); return a + '.' + (rm ? ' ' + rm : ''); }
    if (k === 'swap') return d[1] + ' becomes ' + a + '.';
    if (k === 'ls') return d[1] + ' is ' + a + '.';
    if (k === 'chop') return d[1] + ' has ' + a + ' sounds.';
    if (k === 'adde') return d[1] + ' plus e is ' + a + '.';
    if (k === 'cloze') return d[1].replace('_', a);
    if (k === 'ed') return 'The ending of ' + d[1] + ' says ' + said(a) + '.';
    if (k === 'oo') return d[1] + ', like ' + a + '.';
    if (k === 'loud') return loudSay(d[1]).replace(/\.$/, ',') + ' means ' + a + '.';
    if (k === 'oc') return d[1] + ' is ' + a + '.';
    if (k === 'split' && String(d[1]).charAt(0) === '#' && WSL[it.lv] && WSL[it.lv].beats) return a + ' has ' + d[1].slice(1) + (d[1] === '#1' ? ' part.' : ' parts.');
    if (k === 'split' && String(d[1]).charAt(0) === '#') return a + ' has ' + d[1].slice(1) + (d[1] === '#1' ? ' beat.' : ' beats.');
    if (k === 'split') return d[1] + ' splits ' + a.replace('-', ', ') + '.';
    if (k === 'sort') { var TS2 = WSL[it.lv] && WSL[it.lv].tapSay; return d[1] + ': ' + (TS2 && TS2[a] ? TS2[a].replace(/\.$/, '').replace(/^./, function (c) { return c.toLowerCase(); }) : String(a).replace(/\//g, ' or ')) + '.'; }   /* a slash is never read aloud */   /* J4: the pile in the lesson's words, never a short label read aloud */
    if (k === 'find') return a + ' ' + findTail(it) + '.';
    if (k === 'fit') return fill(d[1], a);
    if (k === 'rhyme') return d[1] + ', ' + a + '.';
    return a;
  }
  /* "Remember" after a miss: the real rule (review 2: "Ski the gate with that sound" is not a rule) */
  var SHORTEX = { a: 'cat', e: 'pet', i: 'sit', o: 'pot', u: 'cub' };
  /* J4 review 3: a find names its own pile, so its help is about that pile, not the level's rule (G1U2: short a, not 'Short i, like igloo') */
  function pileRule(p) { var m = /^short ([aeiou])$/.exec(String(p)), l = /^long ([aeiou])$/.exec(String(p)), e = /^ends like ([a-z]+)$/.exec(String(p));
    if (m) return m[1] + ' in the middle of a short word sounds like the ' + m[1] + ' in ' + SHORTEX[m[1]] + '.';
    if (l) return 'Long ' + l[1] + ' says its name.';
    if (e) { var t = e[1].replace(/^[^aeiou]*[aeiou]+/, ''); return t ? e[1].charAt(0).toUpperCase() + e[1].slice(1) + ' ends with ' + t + '.' : ''; }
    if (/^[a-z]{2,4}$/.test(String(p))) return 'Find the letters ' + p + ' side by side.';   /* review 4: G1U8 'has sh?' taught ch and tch */
    return ''; }
  /* review 10 MUST 1: his own pile, said plainly: 'dismiss has dis at the start', 'spoonful has ful at the end' */
  function pileSay(w, pl) { var lw = String(w || '').toLowerCase(), T = pl ? toks(pl) : null; if (!T) return '';
    for (var i = 0; i < T.length; i++) { var t = T[i]; if (t.at === 'vce') continue; var r = region(lw, t.at === 'any' && /\(/.test(pl) && lw.indexOf(t.p) === 0 ? { p: t.p, at: 'start' } : t); if (!r) continue;
      return w + ' has ' + t.p + (r[0] === 0 && t.at !== 'any' ? ' at the start' : r[1] === lw.length && t.at !== 'any' ? ' at the end' : '') + '.'; }
    return ''; }
  /* review 10: a read word not in a sort: the unit's own pile it plainly has (2+ letters, or one marked at the start or end) */
  var AFFIX = ['-ness', '-ful', '-less', '-ment', '-able', '-ible', '-tion', '-sion', '-ly', '-ous', '-est', '-ing', 'un-', 're-', 'dis-', 'mis-', 'pre-', 'non-', 'over-', 'under-', 'sub-', 'inter-', 'tele-', 'trans-'];   /* endings first: unkindly is unkind + ly */
  /* review 11: the part his right word has and his pick does not: never 'It has ai' when his pick has ai too */
  /* review 12: ONE line for a read miss, used by the miss card and Remember. Always true: a sound for a sound, or a real word part
     (the rest is a real word: ill + ness, never re + d), or the unit's pile his pick does not have */
  var NOTPART = ' present presence presents pressure pretzel prequel recent regal rebel reptile reptiles remainder reason really ready reach real union unit uniform unicorn unison universe distance substance pigment news relied interest insect inch under dismiss display import insert respect distract mistaken ';   /* review 17: they only look like a part + a word */
  /* WS7: a spell miss in plain words, from the two spellings themselves (never a rule that is not about this word) */
  function spellMiss(la, c) { if (!/^[a-z]+$/.test(la + c)) return '';
    var k = 0; while (k < la.length && k < c.length && la.charAt(k) === c.charAt(k)) k++;
    var m = 0; while (m < la.length - k && m < c.length - k && la.charAt(la.length - 1 - m) === c.charAt(c.length - 1 - m)) m++;
    var r = la.slice(k, la.length - m), x = c.slice(k, c.length - m);
    if (!r && x.length === 1 && (c.charAt(k - 1) === x || c.charAt(k + 1) === x)) return la + ' has one ' + x + '.';
    if (!x && r.length === 1 && (la.charAt(k - 1) === r || la.charAt(k + 1) === r)) return la + ' has ' + r + r + '.';
    if (!r || !x) return '';
    /* WS7 review 4: the taught part the slip is in, whole (ance, not ince; less, not lis; ou, not aw) */
    var TP = ['ance', 'ence', 'less', 'ness', 'eer', 'ear', 'ere', 'ou', 'ow', 'oi', 'oy', 'ai', 'ay', 'ar', 'or'], d0 = la.length - c.length;
    for (var t = 0; t < TP.length; t++) { var p0 = la.lastIndexOf(TP[t]); if (p0 < 0 || p0 > k || p0 + TP[t].length < la.length - m) continue;
      var xs = c.slice(p0, p0 + TP[t].length - d0); if (xs && xs !== TP[t] && la.slice(0, p0) === c.slice(0, p0)) return la + ' has ' + TP[t] + ', not ' + xs + '.'; }
    var sf = /(ance|ence|less|ness|ant|ent|able|ible|tion|sion)$/.exec(la);
    if (sf && la.length - k <= sf[1].length && c.slice(la.length - sf[1].length - (la.length - c.length)).length) { r = la.slice(-sf[1].length); x = c.slice(c.length - r.length); }   /* ance, not ence */
    else { var V = /[aeiouwy]/;
      var e = la.length - m, rc = m > 0 && la.charAt(e) === 'r' && /^[aeiou]$/.test(r) && /^[aeiou]$/.test(x);
      if (rc && !/[aeiou]/.test(la.charAt(k - 1)) || (rc && /[gq]u/.test(la.slice(k - 2, k)))) { r += 'r'; x += 'r'; }   /* ar, not or (guard: ar, never uar) */
      else { while (k > 0 && r.length < 2 && V.test(la.charAt(k - 1)) && !/[gq]/.test(la.charAt(k - 2)) && V.test(r.charAt(0) + x.charAt(0))) { k--; r = la.charAt(k) + r; x = c.charAt(k) + x; }   /* ou, not ow */
        if (m > 0 && la.charAt(e) === 'r' && /[aeiou]$/.test(r)) { r += 'r'; x += 'r'; } } }   /* eer, not ear */
    return la + ' has ' + r + ', not ' + x + '.'; }
  function readMiss(it, a) { var c = String(it.chosen || '').toLowerCase(), la = String(a).toLowerCase(); if (!c || c === la) return '';
    if (it.kind === 'spell') { var sl = spellMiss(la, c); if (sl) return sl; }   /* WS7 review 2 MUST 2: say just what differs (ance, not ence; one s) */
    var VE = /^([a-z]*?)([aeiou])([^aeiouy]{1,2})e$/, va = VE.exec(la), vc = VE.exec(c);
    if (va && vc && !oddW(la) && !oddW(c)) { if (va[1] === vc[1] && va[3] === vc[3] && va[2] !== vc[2]) return 'It has ' + va[2] + '_e, not ' + vc[2] + '_e.';   /* bike / bake */
      var dv = diffOf(la.slice(0, -1), c.slice(0, -1)); if (dv && !/[aeiou]/.test(dv.r + dv.c)) return 'It has ' + dv.r + ' ' + { 'At the start': 'at the start', 'At the end': 'before the e', 'In the middle': 'in the middle' }[dv.at] + (dv.c ? ', not ' + dv.c : '') + '.'; }   /* gate / late */
    var dx = diffOf(c, la); if (dx && !dx.c && !diffOf(la, c) && la.indexOf(dx.r) < 0) return 'It has no ' + dx.r + '.';   /* cash / crash: his pick has one more sound */
    var df = diffOf(la, c); if (df) return 'It has ' + df.r + ' ' + { 'At the start': 'at the start', 'At the end': 'at the end', 'In the middle': 'in the middle' }[df.at] + (df.c ? ', not ' + df.c : '') + '.';   /* review 12: where, so tent/ten is plain */
    for (var i = 0; i < AFFIX.length; i++) { var f = AFFIX[i], pre = /-$/.test(f), x = f.replace(/-/g, ''); if (la.length < x.length + 3 || (pre && la.length < 7)) continue;   /* a prefix only on a long word: never re in refuse or red */
      var on = function (w) { return pre ? w.indexOf(x) === 0 : w.slice(-x.length) === x; }, stem = function (w) { return pre ? w.slice(x.length) : w.slice(0, -x.length); };
      if (!on(la) || !realWord(stem(la)) || NOTPART.indexOf(' ' + la + ' ') >= 0) continue;
      if (on(c) && c.length >= x.length + 3 && realWord(stem(c))) return pre ? 'It is ' + x + ' + ' + stem(la) + ', not ' + x + ' + ' + stem(c) + '.' : 'It is ' + stem(la) + ' + ' + x + ', not ' + stem(c) + ' + ' + x + '.';
      if (!on(c)) return 'It has ' + x + (pre ? ' at the start.' : ' at the end.'); }
    var pl = WSL[it.lv] ? unitPile(it.lv, la) : '', T = pl ? toks(pl) : null;
    var tk = T ? T.filter(function (t) { return t.at !== 'vce' && !(t.at === 'any' && t.p.length < 2) && region(la, t) && !region(c, t) && t.p !== la && t.p.length < la.length - 1; })[0] : null;   /* review 17: never 'open has open' */
    if (tk) { var rg = region(la, tk); return 'It has ' + tk.p + (rg[0] === 0 ? ' at the start.' : rg[1] === la.length ? ' at the end.' : ' in the middle.'); }
    var lc = String(c).toLowerCase(), UP = (unitPile(it.lv, la) || '') + ' ' + (unitPile(it.lv, lc) || '') + ' ' + (RULE[it.lv] || '') + ' ' + ((WSL[it.lv] && WSL[it.lv].rule) || '') + ' ' + ((WSL[it.lv] && WSL[it.lv].sortSay) || ''), PARTS = ['-ance', '-ence', '-ness', '-ful', '-less', '-ment', '-able', '-ible', '-tion', '-sion', '-ies', '-ing', '-est', '-ous', '-ly', '-ed', '-es', 'inter-', 'under-', 'trans-', 'over-', 'tele-', 'dis-', 'mis-', 'pre-', 'non-', 'sub-', 'com-', 'con-', 'un-', 're-', 'in-', 'im-'];   /* review 16: the unit's part, only when it is really a part */
    var hasP = function (w, f) { var p = f.replace('-', ''), end = f.charAt(0) === '-', unitP = new RegExp('(^|[^a-z])' + p + '([^a-z]|$)', 'i').test(UP) || (!end && /prefix|parts added/i.test(UP));   /* a prefix unit teaches every prefix */ if (NOTPART.indexOf(' ' + w + ' ') >= 0) return false; if (w.length - p.length < (end && unitP ? 1 : 3) || (!end && !unitP && w.length < 7) || (end ? w.slice(-p.length) !== p : w.indexOf(p) !== 0)) return false; var st = end ? w.slice(0, -p.length) : w.slice(p.length);
      if (unitP) return end || st.length >= 4 || realWord(st);   /* this unit teaches that part */
      return realWord(st) || (end && (realWord(st + 'e') || (p === 'ies' && realWord(st + 'y')) || (/(ed|ing|est)$/.test(p) && /([^aeiou])\1$/.test(st) && realWord(st.slice(0, -1))))); };
    var yi = /^(.{2,})i(ly|ed|er|est|ness|es)$/.exec(la);   /* review 17: prettily is pretty + ly, y to i */
    if (yi && realWord(yi[1] + 'y') && !new RegExp('i' + yi[2] + '$').test(lc)) return 'It is ' + yi[1] + 'y + ' + yi[2] + ': y to i.';
    var pa = PARTS.filter(function (f) { return hasP(la, f); })[0], pc = PARTS.filter(function (f) { return hasP(lc, f); })[0];
    if (pa && pc && pa !== pc && (pa.charAt(0) === '-') === (pc.charAt(0) === '-')) return pa.charAt(0) === '-' ? 'It ends with ' + pa.slice(1) + ', not ' + pc.slice(1) + '.' : 'It starts with ' + pa.slice(0, -1) + ', not ' + pc.slice(0, -1) + '.';
    if (pa && pa !== pc && !(pa.charAt(0) === '-' ? lc.slice(1 - pa.length) === pa.slice(1) : lc.indexOf(pa.slice(0, -1)) === 0)) return pa.charAt(0) === '-' ? 'It has ' + pa.slice(1) + ' at the end.' : 'It starts with ' + pa.slice(0, -1) + '.';
    var dw = diffWide(la, c); if (dw) return dw;
    var qa = la.replace(/’/g, "'"), qc = String(c).toLowerCase().replace(/’/g, "'");   /* review 15: a shared start (pre-heats, pre-sent; does-n't, do-n't), or one added ending (lose + r) */
    if (/^[a-z']+$/.test(qa + qc) && qa !== qc) { var kk = 0; while (kk < qa.length && qa.charAt(kk) === qc.charAt(kk)) kk++;
      if (kk === qc.length && qa.length - kk <= 3 && NOTPART.indexOf(' ' + qa + ' ') < 0) return 'It has ' + qa.slice(kk) + ' at the end.';
      var cls = function (w) { var o = []; for (var j = 0; j < w.length; j++) { var ch = w.charAt(j), pv = j && o[j - 1]; o.push(/[aeiou]/.test(ch) || (ch === 'y' && j > 0) || (/[wy]/.test(ch) && pv) || (ch === 'g' && w.charAt(j + 1) === 'h' && pv) || (ch === 'h' && w.charAt(j - 1) === 'g' && j > 1 && o[j - 2]) || (ch === 'u' && w.charAt(j - 1) === 'q') ? 1 : 0); } return o; }, ca = cls(qa), cc = cls(qc);   /* review 16: aw, ew, ow, ay, igh, augh count as one vowel sound; never cut inside them */
      var keep = ['inter', 'under', 'trans', 'over', 'tele', 'com', 'con', 'dis', 'mis', 'pre', 'non', 'sub', 'un', 're', 'in', 'im'].filter(function (p) { return kk >= p.length && hasP(qa, p + '-') && hasP(qc, p + '-'); })[0];   /* com-bat, com-mit: the shared part is the prefix */
      var fl = keep ? keep.length : 0; if (kk < qa.length && kk < qc.length) while (kk > fl && (ca[kk - 1] === ca[kk] || cc[kk - 1] === cc[kk])) kk--;
      if (kk >= 1 && kk < qa.length && kk < qc.length) { var run = function (w, o) { var j = kk; while (j < w.length && o[j] === o[kk]) j++; return [0, w.slice(kk, j)]; }, xa = run(qa, ca), xc = run(qc, cc); if (xa && xc && !/'/.test(xa[1] + xc[1])) return 'After ' + qa.slice(0, kk) + ', it has ' + xa[1] + ', not ' + xc[1] + '.'; } }
    var on = function (w) { var m = /^(qu|y?[^aeiouy]*)/.exec(w); return m ? m[1] : ''; }, oa = on(la), oc = on(String(c).toLowerCase());   /* review 14: a different start is a true line about his word */
    if (/^[a-z]+$/.test(la) && /^[a-z]+$/i.test(c) && oa && oc && oa !== oc && (oa.indexOf(oc) === 0 || oc.indexOf(oa) === 0) && !/^(sh|ch|th|wh|ph|gh|kn|wr|ck)/.test((oa.length > oc.length ? oa : oc).slice(Math.min(oa.length, oc.length) - 1))) { var k = Math.min(oa.length, oc.length), ck = /^([aeiouy]+|[^aeiouy]+)/, na = ck.exec(la.slice(k)), nc = ck.exec(oc.slice(k) || la.slice(k)); if (na && oc.length > k) return 'After ' + la.slice(0, k) + ', it has ' + na[1] + ', not ' + oc.charAt(k) + '.'; if (na && oa.length > k) { var nb = ck.exec(String(c).toLowerCase().slice(k)); return 'After ' + la.slice(0, k) + ', it has ' + oa.slice(k) + (nb ? ', not ' + nb[1] : '') + '.'; } }   /* review 15: seed over sled: after s, ee, not l */
    if (/^[a-z]+$/.test(la) && /^[a-z]+$/i.test(c) && oa !== oc && (oa || oc) && !(oa && oc && (oa.indexOf(oc) === 0 || oc.indexOf(oa) === 0))) return oa ? 'It starts with ' + oa + (oc ? ', not ' + oc : ', not a vowel') + '.' : 'It starts with a vowel, ' + la.charAt(0) + '.';
    return ''; }
  function missPile(lv, a, c) { var lc = String(c || '').toLowerCase(), cand = [unitPile(lv, a)].concat(AFFIX);
    for (var i = 0; i < cand.length; i++) { var pl = cand[i]; if (!pl) continue; var T = toks(pl); if (!T) continue;
      var ok = T.some(function (t) { return t.at !== 'vce' && !(t.at === 'any' && t.p.length < 2) && region(String(a).toLowerCase(), t) && !region(lc, t); }); if (ok && pileSay(a, pl)) return pl; }
    return ''; }
  function unitPile(lv, w) { var own = readPile(lv, w); if (own) return own; var best = '', bl = 0, lw = String(w).toLowerCase();
    (WSL[lv] && WSL[lv].items || []).forEach(function (q) { (q[0] === 'sort' ? q.slice(2) : q[0] === 'find' ? [q[1]] : []).forEach(function (pl) { var T = toks(pl); if (!T) return;
      T.forEach(function (t) { if (t.at === 'vce' || (t.at === 'any' && t.p.length < 2)) return; if (region(lw, t) && t.p.length > bl) { bl = t.p.length; best = pl; } }); }); });
    return best; }
  function readPile(lv, w) { var pl = ''; (WSL[lv].items || []).some(function (q) { var hit = (q[0] === 'sort' && q[1] === w) || (q[0] === 'find' && q[2] === w); if (hit) pl = q[0] === 'sort' ? q[2] : q[1]; return hit; }); return pl; }
  function remember(it, a) { return String(remember0(it, a) || '').replace(/\u{1F50A}/gu, 'the speaker'); }   /* review 6 MUST 2c: no emoji on the miss card */
  function remember0(it, a) {
    if (it.kind === 'find' && pileRule(D(it)[1])) return pileRule(D(it)[1]);
    if (it.kind === 'find') { it = Object.assign({}, it, { kind: 'sort' }); a = D(it)[1]; }   /* find: the rule of its pile */
    var k = it.kind, m = /^short ([aeiou])$/.exec(String(a)), l = /^long ([aeiou])$/.exec(String(a));
    if (k === 'sort' && m) return m[1] + ' in the middle of a short word sounds like the ' + m[1] + ' in ' + SHORTEX[m[1]] + '.';
    if (k === 'sort' && l) return 'Long ' + l[1] + ' says its name.';
    var TS = WSL[it.lv] && WSL[it.lv].tapSay; if (k === 'sort' && TS && TS[a]) return TS[a];   /* Level 1 piles in the lesson's words: Sh, like fish. */
    if (k === 'fit') return 'Try each word in the gap. Pick the one that makes sense.';
    if (k === 'rhyme') return 'Rhymes end the same from the vowel on: ' + (/^G[5-8]U|^G4U/.test(String(it.lv)) ? 'station, nation.' : 'bag, wag.');
    var LG = WSL[it.lv] && WSL[it.lv].long;   /* the contractions unit: its rule is only for its contractions, not for review words like peel */
    if (k === 'spell' && it.chosen) { var sm = spellMiss(String(a).toLowerCase(), String(it.chosen).toLowerCase()); if (sm) return sm + (/, not /.test(sm) && (RULE[it.lv] || (WSL[it.lv] && WSL[it.lv].rule)) ? ' ' + (RULE[it.lv] || WSL[it.lv].rule) : ''); }   /* WS7 review 2 MUST 2: the miss itself; the level's rule only when the miss is the lesson's choice */
    if (k === 'read' && it.chosen) { var rmr = readMiss(it, a); if (rmr) return rmr.replace(/^It /, a + ' '); }   /* review 12: How to do it after a miss keeps the miss card's lesson */   /* review 16 SMALL 3: before the generic line */
    if (LG && k === 'read' && !LG[a]) return 'Say each sound. Find the letters for each sound.';
    if (k === 'read' && WSL[it.lv]) { var pl = readPile(it.lv, a), rr = rule(it);   /* J4 review 4 MUST 3: the same as How to do it: his own pile, or no unit rule */
      if (/^[a-z]{1,4}$/.test(pl) && String(a).toLowerCase().indexOf(pl) < 0) pl = '';   /* review 14: a group name (open, both) is not letters */
      var his = it.chosen && pl && (pileSay(it.chosen, pl) || (/^[a-z]{1,4}$/.test(pl) && String(it.chosen).indexOf(pl) >= 0));   /* review 13: never a part his own pick has */
      if (!his && /^([a-z]{1,4}|(short|long) [aeiou])$/.test(pl)) return a + ' has ' + pl + '.';
      if (!his && pileSay(a, pl)) return pileSay(a, pl);
      if (his) return 'Say each sound. Find the letters for each sound.';
      return pl && !/gap|hide|sentence|mean|\?|_/i.test(rr) ? rr : 'Say each sound. Find the letters for each sound.'; }
    return rule(it);
  }
  /* J4 review 4 MUST 2: How to do it opened from the question card (before he skis) never shows the answer: no step and no example names the
     right gate, and a blanked sort never prints its hidden word. Opened from the miss card (no key passed), it shows everything. */
  function howTo(it, key) { var h = howTo0(it); if (!key) return { steps: h.steps.map(function (x) { return String(x).replace(/\u{1F50A}/gu, 'the speaker'); }), example: h.example };   /* review 5 SMALL 10: no emoji printed in the steps */
    var hide = [String(key)]; if (it.kind === 'sort' && /sl-blank/.test(prompt(it).html)) hide.push(String(D(it)[1]));
    var hit = function (w, t) { return new RegExp('(^|[^a-z])' + String(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z])', 'i').test(String(t)); };
    var gs = []; (it.gates || []).forEach(function (g) { if (String(g) !== String(key)) String(g).split(/[\/,]\s*|\s+\(/).forEach(function (p) { p = p.replace(/\)$/, '').replace(/^-|-$/g, '').trim(); if (p && p !== String(key)) gs.push(p); }); });   /* 'ai/ay' names ai and ay */
    /* J4 review 5 MUST 1: a step that names the key AND the other gates lists the choices ('Is it or, ore, oar or ar?'): it stays; one that names only the key gives it away */
    /* J4 review 6 MUST 2: the unit's own rule is the same for every word of the unit, so it teaches and stays ('Look for ai, ay, or the rest.') */
    var ss1 = (WSL[it.lv] && WSL[it.lv].sortSay) || '', blank = hide.length > 1, ur = it.kind === 'sort' && !/mean/i.test(ss1) ? String(rule(it) || '') : null;   /* a sort's pile rule (never a find's example word, never a meaning rule: that is the answer) */
    var bad = function (t) { if (hide.slice(1).some(function (w) { return hit(w, t); })) return true; if (ur && String(t) === ur && gs.some(function (g) { return hit(g, t); })) return false; return hit(key, t) && (it.kind === 'read' || gs.filter(function (g) { return hit(g, t); }).length < 2); };
    var mean = it.kind === 'sort' && /mean/i.test(ss1), fb = mean ? 'Think what it means.' : it.kind === 'sort' ? 'Which gate fits the sound you hear?' : 'Say each word on the gates. Pick the right one.', st = blank ? ['Tap the speaker to hear the word.'] : [];   /* he cannot see a blanked word: hear it first */
    h.steps.forEach(function (x) { if (blank) x = String(x).replace(/^Tap (the speaker|\u{1F50A})( to hear it)?\.\s*/u, '') || x; var pic = function (t) { return blank ? String(t).replace(/^Look for /, 'Think: is it ').replace(/Which one did you see\?/, 'Which one do you picture?').replace(/^(Think: is it .*)\.$/, '$1?') : t; };   /* review 7: the letters are hidden: he pictures the word, he cannot look */
      var y = bad(x) ? (/^Say .+ slowly\.$/.test(x) ? (blank ? 'Say it slowly.' : 'Say the word slowly.') : fb) : String(x).replace(/\u{1F50A}/gu, 'the speaker'); y = pic(y); if (st.indexOf(y) < 0) st.push(y); });   /* the help step stays where the rule was; no step twice */
    return { steps: st, example: bad(h.example || '') || hit(D(it)[1], h.example || '') || hit(D(it)[1], String(h.example || '').replace(/\s*[+·]\s*/g, '')) || hit(key, String(h.example || '').replace(/\s*[+·]\s*/g, '')) ? '' : h.example }; }   /* review 16 SMALL 4: not the answer split up (in + frequent, bliz · zard) */   /* review 7: never the item itself as the example */
  function howTo0(it) {
    var d = D(it), k = it.kind, w = String(d[1]), a = it.gates.indexOf('zat') >= 0 ? 'zat' : '';
    if (k === 'read') { var gs = (it.gates || []).map(function (c) { return String(c).toLowerCase(); }), ex = ['ship', 'frog', 'cake', 'rain', 'stamp', 'moon'].filter(function (e) { return gs.indexOf(e) < 0; })[0];   /* never a word on his gates */
      /* J4 review 3 MUST 3: the level's rule only for a word of the unit's own sound groups, and never a gap or meaning rule ('Un and in mean not' on back) */
      var rr = rule(it), L0 = WSL[it.lv], pl = '', own = !L0 || (L0.items || []).some(function (q) { var hit = (q[0] === 'sort' && q[1] === w) || (q[0] === 'find' && q[2] === w); if (hit) pl = q[0] === 'sort' ? q[2] : q[1]; return hit; });
      if (L0 && (!own || /gap|hide|sentence|mean|\?|_/i.test(rr))) rr = '';
      var hisP = it.chosen && pl && (pileSay(it.chosen, pl) || String(it.chosen).toLowerCase().indexOf(pl) >= 0);   /* review 14: no step naming his own pick's part */
      if (L0 && !hisP && /^[a-z]{1,4}$/.test(pl) && w.toLowerCase().indexOf(pl) >= 0) rr = w + ' has ' + pl + '.'; else if (L0 && !hisP && /^(short|long) [aeiou]$/.test(pl)) rr = w + ' has ' + pl + '.'; else if (L0 && !hisP && pileSay(w, pl)) rr = pileSay(w, pl); else if (L0 && hisP) rr = '';
      if (L0 && (L0.g || 2) >= 4 && L0.example && !gs.some(function (g) { return new RegExp('\\b' + g + '\\b', 'i').test(L0.example); })) ex = '';   /* review 10: Levels 4-5 use the unit's own example */   /* his own pile, always true of the word: 'sound has ou.' */
      return { steps: ['Say the word slowly.', 'Touch each sound as you say it.'].concat(rr ? [rr] : ['Ski the gate with those sounds.']), example: ex ? ex + ': ' + sounds(ex).filter(function (x) { return x !== '(e)'; }).join(', ') + '.' : L0.example }; }
    if (k === 'non') return { steps: ['It is a made-up word. It is not in a book.', 'Say each sound.', 'Find the letters for each sound.'], example: a === 'zat' ? 'mip: m, i, p.' : 'zat: z, a, t.' };
    if (k === 'spell') { var ex = (SPELLEX[it.lv] || ['Say each sound. Check there are letters for every sound.']).filter(function (e) { return e.toLowerCase().indexOf(w.toLowerCase()) < 0; })[0] || 'Say each sound. Check there are letters for every sound.';   /* never the word he is spelling now */
      return { steps: ['Say the word slowly.', 'Look at each gate.', rule(it)], example: ex }; }
    if (k === 'swap') { var p = d[2].split('>'); return { steps: ['Say ' + w + '.', 'Take out the sound ' + p[0] + '.', 'Put in the sound ' + p[1] + '. Say the new word.'], example: 'map, p to t: mat.' }; }
    if (k === 'ls') return { steps: ['Say ' + w + '.', 'Does the vowel say its name? Then it is long.', 'If not, it is short.'], example: 'cake: a says its name. Long.' };
    if (k === 'chop') return { steps: ['Say ' + w + ' slowly.', 'Hold up a finger for each sound.', 'sh, ch, th and ck are one sound.'], example: 'stamp: s, t, a, m, p. 5.' };
    if (k === 'adde') return { steps: ['Add an e at the end of ' + w + '.', 'Now the vowel says its name.', 'Say the new word.'], example: 'cap + e = cape.' };
    if (k === 'cloze' && /^G1R/.test(it.lv)) return { steps: ['Read the sentence.', 'Now? ing. Yesterday? ed. More than one? s. Just one? No ending.', 'Ski the word that fits.'], example: 'Now I am jumping. Yesterday I jumped. I see two cats.' };   /* G1R23: only the endings the lesson taught (fresh review 2026-12-22) */
    if (k === 'cloze') return { steps: ['Read the sentence.', 'Before? -ed. Now? -ing. More than one? -s. Two things side by side? -er. The most of all? -est.', 'Pick the ending that fits.'], example: 'Yesterday: -ed. Jumped. Of the two dogs, Rex is bigger.' };
    if (k === 'ed') return { steps: ['Say ' + w + '.', 'Listen to the very end.', 'Does it end with tuh, duh, or id?'], example: 'jumped ends with tuh: t.' };
    if (k === 'oo') return { steps: ['Say ' + w + '.', 'Does oo sound like moon?', 'Or like book?'], example: 'food: like moon.' };
    if (k === 'loud') return { steps: ['Say it with the loud part in capitals.', 'Which meaning goes with it?', 'First part loud: often a thing. Last part loud: often an action.'], example: 'DES-ert: a sandy place. de-SERT: to leave.' };
    if (k === 'oc') return { steps: ['Look at the end of ' + w + '.', 'Ends with a vowel? It is open. The vowel says its name.', 'Ends with a consonant? It is closed.'], example: 'go: open. got: closed.' };
    if (k === 'split' && WSL[it.lv] && WSL[it.lv].beats && WSL[it.lv].beats[d[1]]) return { steps: ['Say the word slowly.', 'Clap it: two parts.', 'Ski the gate cut where you clap.'], example: 'sunset: sun, set. sun-set.' };   /* G1R22: not the Grade 2 syllable rules */
    if (k === 'split' && String(d[1]).charAt(0) === '#' && WSL[it.lv] && WSL[it.lv].beats) return { steps: ['Say each word slowly.', 'Clap each part.', 'Count the claps.'], example: 'sun-set: 2 claps. cat: 1 clap.' };   /* G1R22: the lesson's clap */
    if (k === 'split') return String(d[1]).charAt(0) === '#' ? { steps: ['Find the vowels.', 'Each beat has one vowel.', 'Clap each word. Count the claps.'], example: 'ba-na-na: 3 claps.' }
      : { steps: ['Find the vowels. Each beat has one vowel.', 'Two consonants between them? Split between the two: rab-bit.', 'Only one? Try after the vowel, so it says its name: ti-ger. Not a word? Split after the consonant: cam-el.'], example: 'rab-bit, ti-ger, cam-el.' };
    var wex = (WSL[it.lv] && WSL[it.lv].example) || '';
    if (k === 'find' && pileRule(D(it)[1])) wex = '';   /* J4 review 3: the level's example is about another pile (G1U2: igloo) */
    if (k === 'sort') { var vg = (it.gates || []).every(function (g) { return /^(short|long) [aeiou]$/.test(g); }), ss0 = (WSL[it.lv] && WSL[it.lv].sortSay) || 'sound';
      if (vg) return { steps: ['Say ' + w + ' slowly.', 'Listen to the vowel in the middle.', 'Ski the gate with that vowel.'], example: it.gates.slice().sort().map(function (g) { var v = g.slice(-1); return /^short/.test(g) ? g + ': ' + SHORTEX[v] : g + ': says its name'; }).join('. ') + '.' };   /* J4 review 2: never one fixed vowel (cat got 'Short o') */
      if (/mean/i.test(ss0)) return { steps: ['Read the word.', rule(it), 'Ski the gate that fits it.'], example: wex };   /* review 8: a meaning sort is not about sounds */
      return { steps: ['Say ' + w + ' slowly.', rule(it), /sound|vowel|hear/i.test(ss0) ? 'Ski the gate with that sound.' : 'Ski the gate that fits it.'], example: wex }; }
    if (k === 'find') { var fr = pileRule(D(it)[1]) || rule(it); return { steps: ['Say each word on the gates.'].concat(/^say each/i.test(fr) ? [] : [fr]).concat(['Ski the word that ' + findTail(it) + '.']), example: wex }; }   /* J4 review 1: 'Say each word' said once */
    if (k === 'fit') return { steps: ['Read the sentence. Say blank for the gap.', 'Try each word in the gap.', 'Pick the one that makes sense.'], example: wex };
    if (k === 'rhyme') return { steps: ['Say ' + w + '.', 'Say each gate.', 'Rhymes end the same from the vowel on: ' + (/^G[5-8]U|^G4U/.test(String(it.lv)) ? 'station, nation.' : 'bag, wag.')], example: '' };   /* review 5 SMALL 6: the level's vowel example is not about rhyme */
    return { steps: [], example: '' };
  }
  var BEATS = { rabbit: 'rab-bit', banana: 'ba-na-na', pencil: 'pen-cil', computer: 'com-pu-ter', sunset: 'sun-set', caterpillar: 'cat-er-pil-lar', basketball: 'bas-ket-ball', basket: 'bas-ket', teacher: 'teach-er', tomato: 'to-ma-to', table: 'ta-ble', watermelon: 'wa-ter-mel-on', water: 'wa-ter', melon: 'mel-on', elephant: 'el-e-phant', elbow: 'el-bow', butterfly: 'but-ter-fly' };
  function splitWhy(w, a) {   /* why THIS split: the lesson's own step for the letters between the vowels */
    var parts = String(a).split('-'), mid = (parts[0].slice(-1) + (parts[1] || '').charAt(0)).toLowerCase();
    if (/[aeiouy]$/.test(parts[0])) return 'The first part ends with a vowel, so the vowel says its name: ' + parts[0] + '.';
    if (/[^aeiouy]{2}/.test(mid)) return 'Two consonants between the vowels: split between them. ' + parts.join(', ') + '.';
    return 'The first part ends with a consonant, so the vowel is short: ' + parts[0] + '.';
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
    L3: ['cry + es: the y turns to i. cries.', 'play + ed: a vowel before y. Keep the y. played.'], L6: ['night: igh says i. Picture the word you know.', 'cloud: ou says ow. Picture the word you know.']
  };
  /* J4 review 3 MUST 5: what the guide says aloud never reads a symbol: the speaker emoji is 'the speaker', a sound in slashes is just the sound */
  function spoken(t) { return String(t || '').replace(/\b([A-Z]{2,})-([a-z]+)\b/g, function (m, a, b) { return (a + b).toLowerCase() + ', first part loud,'; }).replace(/\b([a-z]+)-([A-Z]{2,})\b/g, function (m, a, b) { return (a + b).toLowerCase() + ', last part loud,'; }).replace(/,(\s*[:.?!,])/g, '$1').replace(/\bmynute\b/g, 'minute').replace(/\u{1F50A}/gu, 'the speaker').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?/gu, '').replace(/\/([a-z]+)\//gi, '$1').replace(/\b([aeiouy])_e\b/gi, '$1 with a silent e').replace(/___/g, 'blank').replace(/\s{2,}/g, ' ').trim(); }
  /* THE SEND-BACK (WS7, TEACH-PRACTICE-DEEPEN F4): what kind of mistake this miss was, so the same mistake twice can send him back to the
     teaching. Sort: the pile he took for the right pile. Find: the part he was asked for. Read, spell and the rest: the unit's part (or the
     word part) the right word has and his pick does not; else the word itself (the same gate missed twice). */
  /* WS5 review 7 MUST 1: a voice cannot be trusted with stress: DES-ert is said "desert, first part loud," */
  function loudSay(w) { var m = /^([A-Za-z]+)-([A-Za-z]+)$/.exec(String(w)); if (!m) return String(w).replace('-', '') + '.'; return (m[1] + m[2]).toLowerCase().replace(/^mynute$/, 'minute') + (/^[A-Z]{2,}$/.test(m[1]) ? ', first part loud.' : ', last part loud.'); }
  function mistake(it, a) { var c = String(it.chosen || '').toLowerCase(), la = String(a || '').toLowerCase(), k = it.kind;
    if (k === 'sort') return it.lv + ':sort:' + c + '>' + la;
    if (k === 'find') return it.lv + ':find:' + String(it.word).toLowerCase();
    var p = /^(read|spell|non)$/.test(k) && /^[a-z]+$/.test(la) && /^[a-z]+$/.test(c) ? missPile(it.lv, la, c) : ''; if (p) return it.lv + ':' + k + ':part ' + p;
    /* one sound swapped for another (flat read as flit: i for a; rain spelled ran: a for ai) is the same mistake on any word */
    if (/^(read|spell|non)$/.test(k) && /^[a-z]+$/.test(la) && /^[a-z]+$/.test(c)) { var A = sounds(la), C = sounds(c), dif = [];
      if (A.length === C.length) A.forEach(function (x, j) { if (x !== C[j]) dif.push(j); });
      if (dif.length === 1 && !/[()]/.test(A[dif[0]] + C[dif[0]])) return it.lv + ':' + k + ':sound ' + C[dif[0]] + ' for ' + A[dif[0]]; }
    return it.lv + ':' + k + ':word ' + la; }
  window.SNOWHELP = { spoken: spoken, prompt: prompt, why: why, missSay: missSay, remember: remember, howTo: howTo, mistake: mistake, sounds: sounds, safe: safe, rule: rule, said: said, BEATS: BEATS, esc: esc };
})();
