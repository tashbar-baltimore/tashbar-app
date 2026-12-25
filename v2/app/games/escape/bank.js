/* v2/app/games/escape/bank.js: THE ESCAPE LAB, the puzzles (seat ADV-ESCAPE, 2026-12-25; GAMES-2-REBUILD.md adventure #14:
   "The Escape Lab: decode messages, grammar, reading, logic solve physical puzzles and rooms").
   Skill: Grade 4 mechanics, the exact rules of three 2.0 lessons (read from their files, never widened):
     ROOM 1 THE COMMA VAULT (grammar/g4-36, MECH.L04.02): a comma after yes, no or well at the start; a comma sets apart the name of the
       one you talk to (at the start or the end); commas between the things in a list of three. The comma before "and" in a list is right
       both ways, so it is never needed and never wrong. A name that is the doer (Tzvi ran) never gets a comma.
     ROOM 2 THE APOSTROPHE DOORS (grammar/g4-11, MECH.L04.01): one owner 's (Zeidy's map); many owners ending in s just ' (the boys' notes);
       many owners with no s 's (the men's caps); a plural that owns nothing has no apostrophe (two maps). Every blank says in brackets
       who owns it (or that nothing belongs), so he decides by the meaning. No its/it's, no -es plurals, no names ending in s (left out
       by the lesson too).
     ROOM 3 THE TITLE CODE (grammar/g4-38, MECH.L04.04): the first word and every big word get a capital; the small words a, an, the,
       and, but, or, of, in, on, to, for, at stay small inside a title. No title has with, from, under, into, is or are (style books
       differ), and no title has the same word twice.
   Every item is made fresh; v2/tests/escape.js checks each one: exactly the right set of answers is accepted, every likely mistake is
   named in 10 words or fewer, the comma answer never depends on the comma before "and".
   window.ESCBANK = { rooms, room(id), deal(id), judge(it, ans), howTo(it), watch(it), again(it), SMALL } */
(function () {
  'use strict';
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var cap = function (w) { return w.charAt(0).toUpperCase() + w.slice(1); };
  var NAMES = ['Avrumi', 'Tzvi', 'Dovid', 'Binyamin', 'Yehuda', 'Nosson', 'Chaim', 'Naftali', 'Shmuli', 'Moishe'];
  var LISTS = [['a map', 'a cup', 'a hat'], ['rope', 'nails', 'a lamp'], ['apples', 'pears', 'plums'], ['a pen', 'a ruler', 'a notebook'],
    ['boots', 'socks', 'gloves'], ['flour', 'eggs', 'sugar'], ['a hammer', 'a saw', 'glue'], ['a key', 'a coin', 'a candle'], ['bread', 'cheese', 'grapes']];
  var LEAD = ['We packed', 'Zeidy bought', 'I need', 'He found', 'Please bring', 'They sold', 'We saw'];
  var OPEN = ['Yes', 'No', 'Well'];
  var CLAUSE = ['we can go', 'the door is locked', 'it is late', 'I found the key', 'the lamp is on', 'the box is heavy', 'we need more light'];
  var ASK = ['look up', 'come here', 'hold the lamp', 'open the box', 'turn the key', 'pass the rope', 'read the note'];
  var DID = ['looked up', 'found the key', 'turned the handle', 'opened the box', 'held the lamp', 'read the note'];

  /* ---------- room 1: commas. words[], need = slots that must have a comma (slot i = after word i), ok = slots that may (the comma before and) ---------- */
  function sentence(words, need, ok, rule, extra) { return Object.assign({ room: 'comma', input: 'slots', words: words, need: need, ok: ok || [], rule: rule }, extra || {}); }
  var COMMA = {
    list: function () { var L = shuffle(pick(LISTS).slice()), lead = pick(LEAD).split(' '), w = lead.concat(L[0].split(' '), L[1].split(' '), ['and'], L[2].split(' '));
      var a = lead.length + L[0].split(' ').length - 1, b = a + L[1].split(' ').length;   /* after the first thing, and (optional) after the second */
      return sentence(w, [a], [b], 'list', { lead: lead.length, things: L }); },
    open: function () { var o = pick(OPEN), c = pick(CLAUSE).split(' '); return sentence([o].concat(c), [0], [], 'open', { opener: o }); },
    nameStart: function () { var n = pick(NAMES), a = pick(ASK).split(' '); return sentence([n].concat(a), [0], [], 'name', { name: n }); },
    nameEnd: function () { var n = pick(NAMES), a = pick(ASK).split(' '); a[0] = cap(a[0]); return sentence(a.concat([n]), [a.length - 1], [], 'name', { name: n }); },
    doer: function () { var n = pick(NAMES), d = pick(DID).split(' '); return sentence([n].concat(d), [], [], 'doer', { name: n }); },
    big: function () { var o = pick(OPEN), n = pick(NAMES), L = shuffle(pick(LISTS).slice()), lead = ['bring'];
      var w = [o, n].concat(lead, L[0].split(' '), L[1].split(' '), ['and'], L[2].split(' ')), a = 2 + L[0].split(' ').length, b = a + L[1].split(' ').length;
      return sentence(w, [0, 1, a], [b], 'big', { opener: o, name: n, things: L }); }
  };
  /* ---------- room 2: apostrophes. base word + one of three keys: 's  s'  s ---------- */
  var ONE = [['Zeidy', 'map'], ['the boy', 'cap'], ['Avrumi', 'lamp'], ['the dog', 'bowl'], ['the captain', 'boat'], ['my brother', 'bike'], ['the baker', 'oven'], ['Tzvi', 'notebook']];
  var MANY = [['the boy', 'notes'], ['the sailor', 'ship'], ['the brother', 'room'], ['the bird', 'nest'], ['the teacher', 'desks'], ['the farmer', 'barn'], ['the player', 'bench']];
  var IRR = [['the men', 'caps'], ['the children', 'books'], ['the people', 'votes'], ['the men', 'tools'], ['the children', 'games']];
  var NUM = ['two', 'three', 'four', 'five', 'six'];
  var PLUR = ['map', 'photo', 'lamp', 'key', 'rope', 'coin', 'candle', 'ladder'];
  var KEYS = ["'s", "s'", 's'];
  var APOS = {
    one: function () { var x = pick(ONE); return { room: 'apos', input: 'keys', kind: 'one', base: x[0], after: x[1], ans: "'s",
      word: x[0] + "'s", hint: '(one owner: the ' + x[1] + ' belongs to ' + x[0] + ')' }; },
    many: function () { var x = pick(MANY), n = x[0].replace(/^the /, ''); return { room: 'apos', input: 'keys', kind: 'many', base: x[0], after: x[1], ans: "s'",
      word: x[0] + "s'", hint: '(many owners: the ' + x[1] + (/s$/.test(x[1]) ? ' belong' : ' belongs') + ' to the ' + n + 's)' }; },
    irr: function () { var x = pick(IRR), n = x[0].replace(/^the /, ''); return { room: 'apos', input: 'keys', kind: 'irr', base: x[0], after: x[1], ans: "'s",
      word: x[0] + "'s", hint: '(many owners: the ' + x[1] + ' belong to the ' + n + ')' }; },
    none: function () { var n = pick(NUM), p = pick(PLUR); return { room: 'apos', input: 'keys', kind: 'none', base: n + ' ' + p, after: '', ans: 's',
      word: n + ' ' + p + 's', hint: '(more than one ' + p + '; nothing belongs to them)' }; }
  };
  /* ---------- room 3: titles. words lower case; he lights the capitals ---------- */
  var SMALL = ['a', 'an', 'the', 'and', 'but', 'or', 'of', 'in', 'on', 'to', 'for', 'at'];
  var ADJ = ['lost', 'red', 'hidden', 'old', 'brave', 'secret', 'golden', 'long', 'quiet', 'broken', 'silver'];
  var NOUN = ['cap', 'map', 'key', 'lamp', 'clock', 'bridge', 'trail', 'storm', 'tower', 'letter', 'lantern', 'ladder', 'compass'];
  var PLACE = ['ledge', 'attic', 'river', 'mountain', 'harbor', 'workshop', 'station', 'island', 'garden', 'valley'];
  var TPL = [
    function () { return ['the', pick(ADJ), pick(NOUN)]; },
    function () { return ['a', pick(NOUN), 'on', 'the', pick(PLACE)]; },
    function () { return ['the', pick(NOUN), 'of', 'the', pick(PLACE)]; },
    function () { return [pick(ADJ), pick(NOUN), 'and', 'the', pick(PLACE)]; },
    function () { return ['a', pick(NOUN), 'for', pick(NAMES).toLowerCase()]; },
    function () { return ['the', pick(NOUN), 'at', 'the', pick(PLACE)]; },
    function () { return [pick(NAMES).toLowerCase(), 'and', 'the', pick(ADJ), pick(NOUN)]; },
    function () { return ['an', 'old', pick(NOUN), 'in', 'the', pick(PLACE)]; },
    function () { return ['to', 'the', pick(PLACE), 'at', 'dawn']; },
    function () { return [pick(ADJ), pick(NOUN), 'for', 'a', pick(ADJ), pick(PLACE)]; }
  ];
  function title(long) { var w, n = 0; do { w = pick(long ? TPL.slice(1) : TPL)(); n++; } while ((new Set(w).size !== w.length || w.indexOf('with') >= 0) && n < 80);
    var capOn = w.map(function (x, i) { return i === 0 || SMALL.indexOf(x) < 0; });
    return { room: 'title', input: 'caps', kind: 'title', words: w, ans: capOn, right: w.map(function (x, i) { return capOn[i] ? cap(x) : x; }).join(' ') }; }

  /* ---------- rooms ---------- */
  var ROOMS = [
    { id: 'comma', name: 'The Comma Vault', lesson: 'grammar/g4-36', skill: 'MECH.L04.02', goal: 'Put the commas in. The wheel turns when they are right.',
      model: 'list', together: 'nameStart', plan: ['open', 'nameEnd', 'list', 'doer', 'big'], make: function (k) { return COMMA[k](); } },
    { id: 'apos', name: 'The Apostrophe Doors', lesson: 'grammar/g4-11', skill: 'MECH.L04.01', goal: 'Pick the key that spells the word right. The door opens.',
      model: 'many', together: 'one', plan: ['one', 'none', 'many', 'irr', 'many'], make: function (k) { return APOS[k](); } },
    { id: 'title', name: 'The Title Code', lesson: 'grammar/g4-38', skill: 'MECH.L04.04', goal: 'Light the capitals in the title. The hatch opens.',
      model: 'title', together: 'title', plan: ['title', 'title', 'title', 'title', 'long'], make: function (k) { return title(k === 'long'); } }
  ];
  function room(id) { return ROOMS.filter(function (r) { return r.id === id; })[0] || ROOMS[0]; }
  function sig(it) { return it.room === 'apos' ? it.kind + it.base + it.after : (it.words || []).join(' ').toLowerCase(); }
  function make(R, k, seen) { var it, n = 0; do { it = R.make(k); n++; } while (seen[sig(it)] && n < 80); seen[sig(it)] = 1; it.k = k; return it; }
  function deal(id) { var R = room(id), seen = {};
    var plan = R.plan.slice(); if (R.id !== 'comma') { var last = plan.pop(); shuffle(plan); plan.push(last); } else { var lb = plan.pop(); shuffle(plan); plan.push(lb); }
    return { model: Object.assign(make(R, R.model, seen), { model: true }), together: Object.assign(make(R, R.together, seen), { coach: true }), items: plan.map(function (k) { return make(R, k, seen); }) }; }
  function again(it) { var R = room(it.room), n = 0, x; do { x = R.make(it.k); x.k = it.k; n++; } while (sig(x) === sig(it) && n < 40); return x; }

  /* ---------- judging (the mistake named, 10 words or fewer) ---------- */
  function judge(it, a) {
    var s = function (slip, why, at) { return { ok: false, slip: slip, why: why, at: at }; };
    if (it.room === 'comma') {
      var on = (a || []).slice().sort(function (x, y) { return x - y; });
      var missing = it.need.filter(function (i) { return on.indexOf(i) < 0; }), extra = on.filter(function (i) { return it.need.indexOf(i) < 0 && it.ok.indexOf(i) < 0; });
      if (!missing.length && !extra.length) return { ok: true };
      if (missing.length) { var m = missing[0];
        if (it.rule === 'open' || (it.rule === 'big' && m === 0)) return s('open', 'After ' + it.opener + ' at the start, put a comma.', m);
        if (it.rule === 'name' || (it.rule === 'big' && m === 1)) return s('name', 'You talk to ' + it.name + '. Set the name apart.', m);
        return s('list', 'A list of three needs a comma between things.', m); }
      var e = extra[0];
      if (it.rule === 'doer' && e === 0) return s('doer', it.name + ' is the doer here. No comma.', e);
      if ((it.rule === 'list' && e === it.lead - 1) || (it.rule === 'big' && e === 2)) return s('before', 'No comma before the list starts.', e);
      return s('extra', 'That comma does not belong. Read it aloud.', e);
    }
    if (it.room === 'apos') {
      if (a === it.ans) return { ok: true };
      if (it.kind === 'one') return a === "s'" ? s('many', 'One owner: add \u2019s, like ' + it.word.replace("'", '\u2019') + '.') : s('noapos', 'It belongs to someone. It needs an apostrophe.');
      if (it.kind === 'many') return a === "'s" ? s('one', 'Many owners end in s. The apostrophe goes after.') : s('noapos', 'It belongs to them. It needs an apostrophe.');
      if (it.kind === 'irr') return a === "s'" ? s('irr', it.base.replace(/^the /, '') + ' already means many. Add \u2019s.') : s('noapos', 'It belongs to them. It needs an apostrophe.');
      return s('owns', 'Nothing belongs to them. No apostrophe, just s.');
    }
    if (it.room === 'title') {
      for (var i = 0; i < it.words.length; i++) if (!!a[i] !== it.ans[i]) {
        if (i === 0) return s('first', 'The first word always gets a capital.', 0);
        if (it.ans[i]) return s('big', '\u201c' + cap(it.words[i]) + '\u201d is a big word. Give it a capital.', i);
        return s('small', '\u201c' + it.words[i] + '\u201d is a small word. Keep it small.', i); }
      return { ok: true };
    }
    return s('off', 'Not yet. Look again.');
  }
  /* the right answer written out */
  function shown(it) {
    if (it.room === 'comma') { var on = it.need; return it.words.map(function (w, i) { return w + (on.indexOf(i) >= 0 ? ',' : ''); }).join(' ') + '.'; }
    if (it.room === 'apos') return (it.word + (it.after ? ' ' + it.after : '')).replace("'", '\u2019');
    return it.right;
  }
  function howTo(it) {
    if (it.room === 'comma') {
      var r = { open: ['Does it start with yes, no or well?', 'Put a comma right after it.'], name: ['Are you talking to someone by name?', 'Set the name apart with a comma.'],
        list: ['Is there a list of three things?', 'Put a comma between the things.', 'The comma before and is up to you.'], doer: ['Is the name the doer?', 'A doer gets no comma.'],
        big: ['First: yes, no or well gets a comma.', 'Next: the name you talk to is set apart.', 'Last: commas between the things in the list.'] }[it.rule];
      return r.concat(['So: ' + shown(it)]); }
    if (it.room === 'apos') {
      var t = { one: ['One owner?', 'Write the owner, then \u2019s.'], many: ['Many owners, and the word ends in s?', 'Put the apostrophe after the s.'],
        irr: ['Many owners, but no s at the end (men, children)?', 'Add \u2019s.'], none: ['Does anything belong to them?', 'No? Then just add s. No apostrophe.'] }[it.kind];
      return t.concat(['So: ' + shown(it)]); }
    return ['The first word always gets a capital.', 'Big words get a capital.', 'Small words stay small: a, an, the, and, but, or, of, in, on, to, for, at.', 'So: ' + it.right];
  }
  function watch(it) { return howTo(it); }
  window.ESCBANK = { rooms: ROOMS, room: room, deal: deal, again: again, judge: judge, howTo: howTo, watch: watch, shown: shown, SMALL: SMALL, KEYS: KEYS, cap: cap };
})();
