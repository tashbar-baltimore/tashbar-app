/* v2/app/grammar/g2-30.js: Grammar Level 2, Lesson 30: Prepositions in, on, under, by, behind (GRAM.L02.29).
   SOURCE: skill and order from her grammar books (Grade 2 map row 29). Our own sentences (her rule).
   The rule taught: a preposition tells where one thing is: in, on, under, by, behind. It comes before a noun (under the chair).
   Checked against breaking words: to, of, at, for, with, from, into, over, up, down, off are prepositions too, but they are never in a
   tap sentence or on a card, so he is never asked to judge them; in, on, by, behind can stand alone (come in, stay behind): never so here;
   here, inside, upstairs (Lesson 29) tell where by themselves and are taught as not prepositions on one screen only.
   Two-right test: 'The tooth is ___ the jam' takes in, on, by and behind, so every blank has a note that leaves one word
   '(It is below the chair.)': below fits only under, inside fits only in, on top fits only on, next to fits only by, in back of fits only behind.
   The big note is read against a line that says what really happened, so each fix has one right word.
   Builds on: Lesson 29, adverbs that tell where. Engine: gr-unit.js. Story: the lost tooth (g1-tooth). Eli writes the note. */
var T = GR.tap, B = function () { var it = GR.build.apply(null, arguments); it.undo = true; return it; },   /* CORE29-FIX-G230: every build has Undo (Backspace takes the last word back, Enter checks) */
    So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var PN = ['preposition', 'not a preposition'];
var PREP = 'Tap every preposition.';
var FITS = 'Which word fits?';
var SORT = 'Preposition or not? Sort.';
/* CORE29-FIX-G230 (2026-12-24, session_01RanvkmNQFv2F4bBDimMPvS; CORE29-LOOK-G: "he never places anything"): THE PLACE-IT ACT.
   He hears "Put the tooth under the chair." and taps that place on the story picture (g1-tooth-p5: the cup Eli holds, the plate, the
   apple bowl, the chair seat, under the chair where Hop hides). The tooth (art/pics/ws-w-tooth.webp, library art) then stays there and the
   sentence is written under the picture. The places are plain boxes with no words, so only the word (in, on, under, by) tells him where. */
var SPOT = { cup: { x: 81, y: 36, w: 8 }, plate: { x: 57, y: 40, w: 8 }, bowl: { x: 49, y: 28, w: 8 }, uchair: { x: 86, y: 82, w: 10 }, ochair: { x: 84, y: 62, w: 8 }, bycup: { x: 66, y: 44, w: 6 } };
var PUT = function (where, keys, why, o) { var k = { 'in the cup': 'cup', 'on the plate': 'plate', 'in the bowl': 'bowl', 'under the chair': 'uchair', 'on the chair': 'ochair', 'by the cup': 'bycup' }[where];
  return Object.assign({ kind: 'scene', act: true, say: 'Put the tooth ' + where + '.', spots: keys.map(function (q) { return SPOT[q]; }), ans: keys.indexOf(k), n: 'The tooth is ' + where + '.', why: why, short: 'Put the tooth ' + where + '.', put: SPOT[k] }, o || {}); };
/* LOOK2 fix 2 (session_015qUdtmp's look): a wrong place-it tap outside the check shows the tooth on the right place, ringed green */
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.pv-spot'), it = window.__ai; if (!b || !it || it.kind !== 'scene' || !it.put || PV.inCheck || +b.dataset.sp === it.ans) return;
  setTimeout(function () { var g = document.getElementById('pvgrow'), r = document.querySelector('.pv-spot[data-sp="' + it.ans + '"]'); if (r) r.classList.add('g230-right');
    if (g) g.insertAdjacentHTML('beforeend', '<img class="g230-tooth show" src="/pics/ws-w-tooth.webp" alt="" style="left:' + it.put.x + '%;top:' + it.put.y + '%">'); }, 60); }, true);
var PIC5 = '/pics/g1-tooth-p5.webp', ALT5 = 'Shmuli crawls on the floor under the table, Abba lifts the tablecloth and Eli peers into a cup, all searching, while Hop\'s eyes show from under a chair';
var PUTS = [], LINE = '', SCR = '';
var fill = function (it) { if (!it) return ''; if (it.kind === 'scene' || it.kind === 'wbuild') return it.n;
  if (it.kind === 'pick' && /___/.test(it.show || '')) return String(it.show).replace(/<[^>]+>/g, '').split('___').join(String(it.opts[it.right]).replace(/<[^>]+>/g, '')).trim(); return ''; };
GRU({
  id: 'gr-g2-30', code: 'GRAM.L02.29',
  skill: 'I can use five words that tell where.',
  builds: 'Lesson 29: adverbs that tell where',
  alt: { 'Eli sits by Shmuli.': ['Shmuli sits by Eli.'] },
  /* the story picture on every screen; no pinned note over it (it covered the chair and the cup); what grows is the tooth he puts down,
     and the newest sentence in one line under the picture. Both start empty on each new screen, so nothing from before shows an answer. */
  scene: { pic: PIC5, alt: ALT5, clear: /./, pics: [{ at: /./, pic: PIC5, alt: ALT5, note: false }],
    over: function (grew) { var id = (window.__pv || {}).id || ''; if (id !== SCR) { SCR = id; PUTS = []; LINE = ''; }
      var it = window.__ai; if (grew && it) { if (it.put) PUTS.push(it.put); var l = fill(it); if (l) LINE = l; }
      return PUTS.slice(-4).map(function (q, i, a) { return '<img class="g230-tooth' + (grew && i === a.length - 1 ? ' new' : '') + '" src="/pics/ws-w-tooth.webp" alt="" style="left:' + q.x + '%;top:' + q.y + '%">'; }).join('') +
        (LINE ? '<div class="g230-line">' + LINE + '</div>' : ''); } },
  photos: [['/pics/g1-tooth-p2.webp', 'Shmuli chews the toast and his tooth comes out'], ['/pics/g1-tooth-p5.webp', 'Everyone looks for the tooth'], ['/pics/g1-tooth-p8.webp', 'Shmuli holds up the tiny tooth']],
  hook: { label: 'The lost tooth', title: 'Where is the tooth?',
    pic: '/pics/g1-tooth-p7.webp', alt: 'Eli holds up the bitten toast and points at a tiny tooth stuck in the jam while Shmuli and Abba lean in with delight and Hop peeks over the table edge',
    pair: [{ text: 'The tooth is <b>in</b> the jam.' }, { text: 'Hop is <b>under</b> the chair.' }], point: 'In and under tell where.',
    lines: ['<b>The tooth is in the jam.</b>', '<b>Hop is under the chair.</b>', 'Today: in, on, under, by, behind.'] },
  hookb: P(FITS, S('Look at the toast. The tooth is stuck ___ the jam.'), ['on', 'in', 'by'], 1, 'It is stuck inside the jam: <b>in</b> the jam.', { pay: 'In the jam, yes!' }),
  warm: [
    P('Which word tells where?', S('Hop hides here.'), ['Hop', 'hides', 'here'], 2, 'Where does Hop hide? <b>Here</b>.'),
    P('Which word tells where?', S('Abba looks outside.'), ['Abba', 'looks', 'outside'], 2, 'Where does Abba look? <b>Outside</b>.')
  ],
  teach: [
    { label: 'in', title: 'A preposition can tell <em>where</em>.', text: 'The tooth is in the jam.',
      steps: [['Where is the tooth? <b>In the jam</b>.', [3, 4, 5], 'hA'], ['<b>In</b> is the preposition.', [3], 'hB']],
      end: 'These prepositions tell where: in, on, under, by, behind.' },
    { label: 'on, under', title: '<em>On</em> and <em>under</em>.', text: 'The toast is on the plate. Hop is under the chair.',
      steps: [['<b>On</b>: on top of the plate.', [3], 'hA'], ['<b>Under</b>: below the chair.', [9], 'hB']],
      end: 'on the plate, under the chair' },
    { label: 'by, behind', title: '<em>By</em> and <em>behind</em>.', text: 'Eli is by the cup. Hop is behind the jar.',
      steps: [['<b>By</b>: next to the cup.', [2], 'hA'], ['<b>Behind</b>: in back of the jar.', [8], 'hB']],
      end: 'in, on, under, by, behind' },
    { label: 'before a noun', title: 'It comes before a <em>noun</em>.', text: 'Hop hides here. Hop hides under the chair.',
      steps: [['<b>Here</b> tells where by itself.', [2], 'hA'], ['<b>Under</b> needs a noun: under the chair.', [6, 7, 8], 'hB']],
      end: 'A preposition comes before a noun.' }
  ],
  we: [
    T('Hop hid under the chair, and the tooth was in the jam.', ['under', 'in'], PREP, '<b>Under</b> the chair. <b>In</b> the jam.', { hint: 'Which words tell where, before a noun?' }),
    P(FITS, S('Shmuli puts his toast ___ the plate to eat it.'), ['under', 'on', 'behind'], 1, 'Toast goes on top of the plate: <b>on</b> the plate.', { hint: 'Where do you put toast to eat it?' }),
    PUT('under the chair', ['cup', 'uchair', 'ochair', 'bowl'], '<b>Under</b> the chair: below the seat, where Hop is.', { hint: 'Under means below. Find the chair. Go below the seat.' }),
    B('Hop hid under the chair.', 'Build it.', 'Below the chair: <b>under</b>.', ['hiding'], { show: S('Where did Hop hide?'), hint: 'Look at the picture. Hop is below the seat.' }),
    W('Who\'s right?', 'Which word fits? Eli sits ___ Abba, so he can hold Abba\'s hand.', ['Binyamin', 'Behind. He sits in back.'], ['Yehuda', 'By. By means next to.'], 1, 'To hold his hand, Eli sits next to him: <b>by</b>. Behind means in back of. Under means below.', { c: ['Dovid', 'Under. He sits down low.'], hint: 'Where do you sit to hold a hand?', pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the preposition', 'Level 2: pick the right one', 'Level 3: build it'],
  L1: [
    F(PREP, ['in', 'ran', 'under', 'jam', 'on', 'sat'], ['in', 'under', 'on'], '<b>In, under, on</b> tell where.'),
    P(FITS, S('Look at the picture. Hop hides ___ the chair.'), ['on', 'under', 'in'], 1, 'Hop is below the seat: <b>under</b> the chair.'),
    PUT('in the cup', ['cup', 'bycup', 'plate', 'uchair'], '<b>In</b> the cup: inside it, where Eli looks.'),
    T('The cup is by the jar, and Hop is behind the box.', ['by', 'behind'], PREP, '<b>By</b> the jar. <b>Behind</b> the box.'),
    So(SORT, PN, [['under', 0], ['chair', 1], ['behind', 0], ['hid', 1]], 'Prepositions: <b>under, behind</b>.'),
    P(FITS, S('Eli looks ___ the cup to see the bottom.'), ['behind', 'by', 'in'], 2, 'To see the bottom, he looks inside: <b>in</b> the cup.'),
    T('Shmuli is under the table, and the jam is on the plate.', ['under', 'on'], PREP, '<b>Under</b> the table. <b>On</b> the plate.')
  ],
  L2: [
    P(FITS, S('The jar is in front of Hop, so we cannot see him. Hop is ___ the jar.'), ['behind', 'in', 'on'], 0, 'The jar is in front, so Hop is in back: <b>behind</b>.'),
    PUT('on the chair', ['ochair', 'uchair', 'bowl', 'bycup'], '<b>On</b> the chair: on top of the seat.'),
    W('Who\'s right?', 'Which word fits? The tooth sits ___ the toast, so Shmuli can see it and pick it up.', ['Avrumi', 'On. On means on top.'], ['Avi', 'Under. The tooth is little.'], 0, 'He can see it, so it is on top: <b>on</b>. Under means below. Behind means in back of.', { c: ['Naftali', 'Behind. It is hard to see.'] }),
    So(SORT, PN, [['on', 0], ['plate', 1], ['by', 0], ['looked', 1]], 'Prepositions: <b>on, by</b>.'),
    P(FITS, S('Shmuli sits ___ Eli so they can read one book.'), ['by', 'in', 'under'], 0, 'To read one book, he sits next to Eli: <b>by</b>.'),
    PUT('by the cup', ['cup', 'bycup', 'uchair', 'bowl'], '<b>By</b> the cup: next to it, not in it.'),
    P('Which word is a preposition?', S('Hop sat behind the bread box.'), ['sat', 'behind', 'box'], 1, '<b>Behind</b> the bread box: it tells where.'),
    P(FITS, S('Abba bends down low and looks ___ the table.'), ['behind', 'by', 'under'], 2, 'Down low, below the table: <b>under</b>.')
  ],
  L3: [
    B('Hop hid under the chair.', 'Build it.', 'Below: <b>under</b> the chair.', ['hiding'], { show: S('Where did Hop hide?') }),
    B('The tooth was in the jam.', 'Build it.', 'Inside: <b>in</b> the jam.', ['jams'], { show: S('Where was the tooth?') }),
    B('The toast is on the plate.', 'Build it.', 'On top: <b>on</b> the plate.', ['plates'], { show: S('Where is the toast?') }),
    B('Eli sits by Shmuli.', 'Build it.', 'Next to: <b>by</b>.', ['sitting'], { show: S('Where does Eli sit?') }),
    GR.spell('under', 'Spell the preposition.', 'Look at the picture. Hop is ___ the chair.', 'Hop is below the seat: <b>under</b>.', { tiles: ['u', 'n', 'd', 'e', 'r', 'o'], boxes: 6 }),
    GR.spell('behind', 'Spell the preposition.', 'The jar hides Hop. Hop is ___ the jar.', 'The jar is in front, Hop is in back: <b>behind</b>.', { tiles: ['b', 'e', 'h', 'i', 'n', 'd', 'a', 'o'], boxes: 8 })
  ],
  big: { label: 'Fix Eli\'s tooth note', pic: '/pics/g1-tooth-p5.webp', alt: 'Shmuli crawls on the floor under the table, Abba lifts the tablecloth and Eli peers into a cup, all searching, while Hop\'s eyes show from under a chair',
    lines: ['<b>What really happened:</b> Hop hid below the chair. The tooth was inside the jam. The toast was on top of the plate. Hop sat inside Abba\'s pocket.', '<b>Eli\'s tooth note:</b>', 'Hop hid on the chair. The tooth was under the jam. The toast was in the plate. Hop sat behind Abba\'s pocket.'],
    steps: [
      T('Hop hid on the chair. The tooth was under the jam. The toast was in the plate. Hop sat behind Abba\'s pocket.', ['on', 'under', 'in', 'behind'], 'Four words are wrong. Tap them.', 'Read what really happened: <b>under</b> the chair, <b>in</b> the jam, <b>on</b> the plate, <b>in</b> the pocket.', { mark: 'fix', pay: 'You found all four!' }),
      B('Hop hid under the chair.', 'Fix it. Build it right.', 'Below: <b>under</b> the chair.', ['on'], { from: 'Hop hid on the chair.', to: 'Hop hid under the chair.' }),
      B('The tooth was in the jam.', 'Fix it. Build it right.', 'Inside: <b>in</b> the jam.', ['under'], { from: 'The tooth was under the jam.', to: 'The tooth was in the jam.' }),
      B('The toast was on the plate.', 'Fix it. Build it right.', 'On top: <b>on</b> the plate.', ['in'], { from: 'The toast was in the plate.', to: 'The toast was on the plate.' }),
      B('Hop sat in Abba\'s pocket.', 'Fix it. Build it right.', 'Inside: <b>in</b> the pocket.', ['behind'], { from: 'Hop sat behind Abba\'s pocket.', to: 'Hop sat in Abba\'s pocket.' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote this. What went wrong?', wrote: 'Avi wrote: <b>The tooth was under the jam.</b> (It was inside the jam.)',
    opts: ['Nothing is wrong.', 'It was inside the jam, so it is in the jam.', 'Jam needs a capital letter: Jam.'], right: 1,
    why: 'Inside: <b>in</b> the jam.', pay: 'In the jam, right!',
    fix: B('The tooth was in the jam.', 'Fix it. Build it right.', 'Inside: <b>in</b> the jam.', ['under']) },
  mixed: [
    P('Which word tells how?', S('Shmuli smiles happily.'), ['Shmuli', 'smiles', 'happily'], 2, 'How does he smile? <b>Happily</b>.'),
    P(FITS, S('Shmuli\'s tooth is ___ than Abba\'s.'), ['smaller', 'smallest', 'small'], 0, 'Than: two. <b>Smaller</b>.'),
    P(FITS, S('The lid is shut, and we cannot see Hop. Hop is ___ the box.'), ['on', 'in', 'by'], 1, 'The lid is shut on him, so he is inside: <b>in</b>.'),
    P('Which one is right?', '', ['Eli has a apple.', 'Eli has an apple.', 'Eli has an apples.'], 1, 'Apple starts with a: <b>an apple</b>.'),
    P('Which word tells what kind?', S('Eli ate red jam.'), ['ate', 'red', 'jam'], 1, 'What kind of jam? <b>Red</b>.')
  ],
  check: [
    F(PREP, ['by', 'cup', 'behind', 'ate', 'under', 'Hop'], ['by', 'behind', 'under'], '<b>By, behind, under</b> tell where.'),
    P(FITS, S('Eli opens the lid to get the jam. The jam is ___ the jar.'), ['under', 'in', 'by'], 1, 'You open the lid to reach inside: <b>in</b> the jar.'),
    PUT('in the bowl', ['bowl', 'plate', 'ochair', 'bycup'], '<b>In</b> the bowl: inside it, with the apples.'),
    T('Hop is on the cloth, and Eli is by the table.', ['on', 'by'], PREP, '<b>On</b> the cloth. <b>By</b> the table.'),
    B('Hop hid under the chair.', 'Build it.', 'Below: <b>under</b> the chair.', ['hiding'], { show: S('Where did Hop hide?') }),
    P(FITS, S('The bread box is in front of Hop. Hop hides ___ the bread box.'), ['on', 'behind', 'in'], 1, 'The box is in front, so Hop is in back: <b>behind</b>.'),
    W('Who\'s right?', 'Which word fits? The cup and the jar stand on the table, touching. The cup is ___ the jar.', ['Yehuda', 'In. A jar can hold a cup.'], ['Chaim', 'Under. The jar is on top.'], 2, 'They stand side by side on the table: <b>by</b>. In means inside. Under means below.', { c: ['Binyamin', 'By. By means next to.'] }),
    So(SORT, PN, [['in', 0], ['toast', 1], ['under', 0], ['bit', 1]], 'Prepositions: <b>in, under</b>.'),
    P(FITS, S('The tooth fell ___ the plate, and it is easy to see.'), ['in', 'under', 'on'], 2, 'Easy to see, on top of the plate: <b>on</b>.'),
    PUT('under the chair', ['uchair', 'ochair', 'cup', 'plate'], '<b>Under</b> the chair: below the seat.'),
    B('The tooth was in the jam.', 'Build it.', 'Inside: <b>in</b> the jam.', ['jams'], { show: S('Where was the tooth?') }),
    P('Which word is a preposition?', S('Abba looked under the cloth.'), ['looked', 'under', 'cloth'], 1, '<b>Under</b> the cloth: it tells where.'),
    P(FITS, S('Eli stands ___ Abba and holds his hand.'), ['under', 'by', 'in'], 1, 'To hold his hand, he stands next to him: <b>by</b>.'),
    GR.spell('under', 'Spell the preposition.', 'Look at the picture. Shmuli crawls ___ the table.', 'Shmuli is below the table: <b>under</b>.', { tiles: ['u', 'n', 'd', 'e', 'r', 'a'], boxes: 6 })
  ],
  done: { say: 'I can use five words that tell where!', pic: '/pics/g1-tooth-p8.webp', alt: 'Shmuli grins with a gap in his front teeth and holds up the tiny tooth on his fingertip while Eli and Abba laugh and Hop peeks from Abba\'s apron pocket',
    made: 'Eli\'s tooth note you fixed', home: 'Hide a toy. Say where it is: under, behind, in.' }
});
