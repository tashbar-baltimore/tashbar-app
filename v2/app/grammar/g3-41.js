/* v2/app/grammar/g3-41.js: Grammar Level 3, Lesson 41: End marks and complete sentences (MECH.L03.11).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 51). Our own sentences.
   The rules taught (one point a screen): (1) a telling or asking sentence has a doer and a verb: then it is a whole thought;
   (2) a telling sentence ends with a period, an asking sentence with a question mark; (3) a strong feeling (Wow, Hooray, Help,
   Oh no) ends with an exclamation mark.
   Break-tested: a telling line is never asked as . against ! (both can be right): a single-mark pick is only for a question; a
   telling or feeling line is a whole-line pick whose wrong lines have no mark, a small first letter or a question mark on a line
   that cannot ask; ! only with a clear feeling word; commands with no doer (Sit down.) and one-word answers (Yes.) are left out;
   a part that is missing is the doer or the verb, never just "short"; "What is missing?" never shows a line missing two things.
   Two-right test: each pick has one right answer; every tap target is in its line once.
   Who's right?: Dovid (we), Chaim (L2), Avi (check).
   Builds on: Lesson 3 (capitals and end marks). Engine: gr-unit.js. Story: the rainy sukkah (g1-sukkah pages). Seat 3L2. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var ONE = 'Which one is written right?', TDV = 'Tap the doer and the verb.', MISS = 'What is missing?';
var WHOLE = 'Which one is a whole sentence?';
var BINS = ['Whole sentence', 'A part is missing'], MARKS = ['Telling .', 'Asking ?', 'Strong feeling !'];
var NEED = 'Which end mark does it need?';
/* a sentence waiting for its end mark keeps its capital: every card here is a whole sentence, so a capital never sorts it */
var SM = function (items, why, o) { return So(NEED, MARKS, items, why, Object.assign({ cards: items, short: items.map(function (c) { return c[0]; }).join(' / ') }, o || {})); };
GRU({
  id: 'gr-g3-41', shufPicks: true, code: 'MECH.L03.11', game: { game: 'case', skill: 'MECH.L03.11' },
  alt: {},
  skill: 'I can write a whole sentence with the right end mark.',
  builds: 'Lesson 3: capitals and end marks',
  photos: [['/pics/g1-sukkah-p2.webp', 'Shmuli stands on a step stool and hangs the paper chain across the sukkah while Eli holds the other end and Hop peeks out of a basket of decorations'], ['/pics/g1-sukkah-p3.webp', 'Shmuli, Eli and Abba run through the pouring rain with a box of decorations held over their heads, laughing, while Hop peeks out of the box'], ['/pics/g1-sukkah-p6.webp', 'Shmuli and Eli run out of the house and point up at a rainbow over the sukkah, while Hop hides under a wooden chair']],
  hook: { label: 'The Rainy Sukkah', title: 'End marks tell <em>how</em> to read.',
    pic: '/pics/g1-sukkah-cover.webp', alt: 'Shmuli and Eli share an umbrella in the rain outside a decorated sukkah with a paper chain and fruit, while Hop hides under the table inside',
    pair: [{ text: 'The rain stopped.' }, { text: 'Hooray, the rain <b>stopped!</b>' }], point: 'A period just tells. The exclamation mark shows a strong feeling.',
    lines: ['<b>Shmuli and Eli are building a sukkah.</b>', 'Then the rain comes!', 'Today: whole sentences and end marks.'] },
  hookb: P(ONE, '', ['Where is the paper chain?', 'Where is the paper chain.', 'Where is the paper chain'], 0, 'It asks: <b>Where is the paper chain?</b>', { pay: 'A question mark!' }),
  warm: [
    P(ONE, '', ['The sukkah is in the yard.', 'the sukkah is in the yard.', 'The sukkah is in the yard'], 0, 'A capital at the start, a period at the end: <b>The sukkah is in the yard.</b>'),
    P('Which linking verb fits?', S('<b>The boys ___ wet.</b>'), ['are', 'is', 'am'], 0, 'More than one: <b>are</b>.')
  ],
  teach: [
    { label: 'a whole thought', title: 'A sentence is a <em>whole thought</em>.', vs: 'Hung the chain.', text: 'Eli hung the chain.',
      steps: [['Eli is the doer.', [0], 'hA'], ['Hung is the verb.', [1], 'hB']],
      end: 'A telling or asking sentence has a doer and a verb.' },
    { label: 'telling and asking', title: 'Telling <em>.</em> Asking <em>?</em>', vs: 'The sukkah is wet.', text: 'Is the sukkah wet?',
      steps: [['This one asks.', [0], 'hA'], ['So it ends with a question mark.', [4], 'hB']],
      end: 'Telling ends with a period. Asking ends with a question mark.' },
    { label: 'a strong feeling', title: 'A strong feeling: <em>!</em>', vs: 'The rain stopped.', text: 'Hooray, the rain stopped!',
      steps: [['Hooray shows a strong feeling.', [0], 'hA'], ['So it ends with an exclamation mark.', [5], 'hB']],
      end: 'A strong feeling, like Wow or Hooray, ends with an exclamation mark.' }
  ],
  we: [
    P(ONE, '', ['Can I hold the chain?', 'Can I hold the chain!', 'can I hold the chain?'], 0, 'It asks: <b>Can I hold the chain?</b>', { hint: 'Is it asking or telling?' }),
    W('Is it a whole sentence? Who\'s right?', S('Hung the chain in the sukkah.'), ['Dovid', 'No. Who hung it? It needs a doer.'], ['Avi', 'Yes. It has a verb.'], 0, 'No doer: <b>Shmuli hung the chain in the sukkah.</b>', { c: ['Naftali', 'Yes. It ends with a period.'], hint: 'Is there a doer and a verb?', pay: 'Dovid is right!' }),
    T('Abba carried the box.', ['Abba', 'carried'], TDV, '<b>Abba</b> is the doer. <b>Carried</b> is the verb.', { hint: 'Who did it? What did he do?' }),
    SM([['Eli cut the paper', 0], ['Where is the tape', 1], ['Wow, what a long chain', 2], ['Hop hid in the box', 0], ['Who has the scissors', 1], ['Hooray, it is done', 2]], 'Telling: a period. Asking: a question mark. Wow and Hooray: an exclamation mark.', { hint: 'Does it tell, ask, or show a strong feeling?' })
  ],
  levels: ['Level 1: a whole sentence', 'Level 2: the end mark', 'Level 3: both together'],
  L1: [
    T('Eli held the other end.', ['Eli', 'held'], TDV, '<b>Eli</b> is the doer. <b>Held</b> is the verb.'),
    P(MISS, S('Ran into the house.'), ['a doer', 'a verb', 'an end mark'], 0, 'Who ran? <b>The boys ran into the house.</b>'),
    P(MISS, S('The big paper chain.'), ['a verb', 'a doer', 'an end mark'], 0, 'What did the chain do? <b>The big paper chain swung.</b>'),
    So('Whole sentence, or is a part missing?', BINS, [['Shmuli climbed the stool.', 0], ['Zeidy came to eat.', 0], ['Hop hid under the table.', 0], ['Eli and Abba.', 1], ['Laughed in the rain.', 1], ['A box of fruit.', 1]], 'Whole: a doer and a verb. Missing: Eli and Abba (no verb), Laughed in the rain (no doer), A box of fruit (no verb).'),
    P(MISS, S('The rain fell'), ['an end mark', 'a doer', 'a verb'], 0, 'It has a doer and a verb. It needs a period: <b>The rain fell.</b>'),
    T('Zeidy ate the soup.', ['Zeidy', 'ate'], TDV, '<b>Zeidy</b> is the doer. <b>Ate</b> is the verb.')
  ],
  L2: [
    P(ONE, '', ['Is the sukkah wet?', 'Is the sukkah wet', 'Is the sukkah wet.'], 0, 'It asks: <b>Is the sukkah wet?</b>'),
    P(ONE, '', ['Abba brought the soup.', 'Abba brought the soup', 'abba brought the soup.'], 0, 'A capital and a period: <b>Abba brought the soup.</b>'),
    W('Which end mark? Who\'s right?', S('Help, the chain is falling'), ['Naftali', 'A period. It tells.'], ['Chaim', 'An exclamation mark. Help shows a strong feeling.'], 1, '<b>Help, the chain is falling!</b>', { c: ['Dovid', 'A question mark. It is about the chain.'], pay: 'Chaim is right!' }),
    SM([['Abba held the box', 0], ['Is it raining', 1], ['Oh no, the box is wet', 2], ['Zeidy came in', 0], ['Why is Eli sad', 1], ['Wow, a rainbow', 2]], 'Telling: a period. Asking: a question mark. Oh no and Wow: an exclamation mark.'),
    P(ONE, '', ['Wow, look at the rainbow!', 'Wow, look at the rainbow?', 'wow, look at the rainbow!'], 0, 'Wow shows a strong feeling: <b>Wow, look at the rainbow!</b>'),
    P(ONE, '', ['Who made the paper chain?', 'Who made the paper chain.', 'who made the paper chain?'], 0, 'It asks: <b>Who made the paper chain?</b>'),
    T('The wind shook the sukkah.', ['wind', 'shook'], TDV, '<b>Wind</b> is the doer. <b>Shook</b> is the verb.', { hint: 'What did it? What did it do?' }),
    So('Whole sentence, or is a part missing?', BINS, [['Eli taped the chain.', 0], ['Under the table.', 1], ['Abba smiled at us.', 0], ['Ran to the sukkah.', 1]], 'Whole: a doer and a verb. <b>Under the table.</b> has no doer and no verb. <b>Ran to the sukkah.</b> has no doer.', { hint: 'Is there a doer? Is there a verb?' })
  ],
  L3: [
    P(ONE, '', ['The boys ran in the rain.', 'Ran in the rain.', 'The boys ran in the rain'], 0, 'A doer, a verb and a period: <b>The boys ran in the rain.</b>'),
    P(WHOLE, '', ['Hop hid in a boot.', 'Hid in a boot.', 'Hop in a boot.'], 0, 'A doer and a verb: <b>Hop hid in a boot.</b>'),
    P(ONE, '', ['Can we eat in the sukkah?', 'Can we eat in the sukkah.', 'Can we eat in the sukkah'], 0, 'It asks: <b>Can we eat in the sukkah?</b>'),
    P(ONE, '', ['Oh no, the box is wet!', 'Oh no, the box is wet?', 'oh no, the box is wet!'], 0, 'Oh no shows a strong feeling: <b>Oh no, the box is wet!</b>'),
    P(MISS, S('Splashed on his kippah.'), ['a doer', 'a verb', 'an end mark'], 0, 'What splashed? <b>A drop splashed on his kippah.</b>'),
    T('The boys looked at the rain.', ['boys', 'looked'], TDV, '<b>Boys</b> is the doer. <b>Looked</b> is the verb.'),
    T('Zeidy hung the paper chain.', ['Zeidy', 'hung'], TDV, '<b>Zeidy</b> is the doer. <b>Hung</b> is the verb.', { hint: 'Who did it? What did he do?' }),
    SM([['Hop sat in the box', 0], ['Where did the tape go', 1], ['Hooray, the sun is out', 2], ['Can we eat now', 1]], 'Telling: a period. Asking: a question mark. Hooray: an exclamation mark.', { hint: 'Does it tell, ask, or show a strong feeling?' })
  ],
  big: { label: 'Eli\'s sukkah note', pic: '/pics/g1-sukkah-p7.webp', alt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah with challah, chicken and salads on the table, while Hop peeks from under the tablecloth',
    lines: ['<b>Eli wrote a note about the sukkah.</b>', 'Fix each line.'],
    steps: [
      P(WHOLE, S('The note says: <b>Built a sukkah.</b>'), ['We built a sukkah.', 'Built a sukkah.', 'A sukkah.'], 0, '<b>We</b> is the doer. <b>Built</b> is the verb.', { to: '1. We built a sukkah.' }),
      P(ONE, S('The note says: <b>Will it rain</b>'), ['Will it rain?', 'Will it rain.', 'Will it rain'], 0, 'It asks: <b>Will it rain?</b>', { to: '2. Will it rain?' }),
      P(ONE, S('The note says: <b>hooray, the sun came out</b>'), ['Hooray, the sun came out!', 'hooray, the sun came out!', 'Hooray, the sun came out?'], 0, 'A capital, and Hooray needs !: <b>Hooray, the sun came out!</b>', { to: '3. Hooray, the sun came out!' }),
      P(MISS, S('The note says: <b>Zeidy came</b>'), ['an end mark', 'a doer', 'a verb'], 0, 'It tells: <b>Zeidy came.</b>', { to: '4. Zeidy came.' }),
      T('We ate soup in the sukkah.', ['We', 'ate'], TDV, '<b>We</b> is the doer. <b>Ate</b> is the verb.')
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote about the rain. What went wrong?', wrote: 'Naftali wrote <b>Is the rain cold.</b>',
    opts: ['It asks, so it needs a question mark.', 'It needs a doer.', 'Rain needs a capital.'], right: 0,
    why: 'It asks: <b>Is the rain cold?</b>', pay: 'A question mark!',
    fix: P('Fix it. Which one is right?', S('Is the rain cold.'), ['Is the rain cold?', 'Is the rain cold', 'is the rain cold?'], 0, 'It asks: <b>Is the rain cold?</b>') },
  mixed: [
    P('Which linking verb fits?', S('<b>Yesterday the boys ___ wet.</b>'), ['were', 'was', 'are'], 0, 'More than one, before: <b>were</b>.'),
    P('Which title is written right?', '', ['A Chain for the Sukkah', 'A Chain For The Sukkah', 'A chain for the sukkah'], 0, 'For and the stay small: <b>A Chain for the Sukkah</b>.'),
    P('Which sentence joins them right?', S('Shmuli ran. Shmuli jumped. Shmuli laughed.'), ['Shmuli ran, jumped, and laughed.', 'Shmuli ran jumped and laughed.', 'Shmuli ran, jumped, and laughs.'], 0, '<b>Shmuli ran, jumped, and laughed.</b>'),
    P('Which verb fits?', S('<b>Tomorrow Zeidy ___ to the sukkah.</b>'), ['will come', 'came', 'will comes'], 0, 'Tomorrow: <b>will come</b>.')
  ],
  check: [
    T('Shmuli held the stool.', ['Shmuli', 'held'], TDV, '<b>Shmuli</b> is the doer. <b>Held</b> is the verb.'),
    P(ONE, '', ['Where is Hop?', 'Where is Hop!', 'where is Hop?'], 0, 'It asks: <b>Where is Hop?</b>'),
    SM([['Abba made soup', 0], ['Is it cold', 1], ['Hooray, a rainbow', 2]], 'Telling: a period. Asking: a question mark. Hooray: an exclamation mark.'),
    P(MISS, S('Ran to the sukkah.'), ['a doer', 'a verb', 'an end mark'], 0, 'Who ran? <b>Eli ran to the sukkah.</b>'),
    W('Is it a whole sentence? Who\'s right?', S('The wet paper chain.'), ['Eli', 'No. It needs a question mark.'], ['Avi', 'No. It needs a verb.'], 1, 'No verb: <b>The wet paper chain fell.</b>', { c: ['Shmuli', 'Yes. It has a period.'] }),
    P(ONE, '', ['Eli folded his arms.', 'Folded his arms.', 'Eli folded his arms'], 0, 'A doer, a verb and a period: <b>Eli folded his arms.</b>'),
    P(MISS, S('The soup was hot'), ['an end mark', 'a doer', 'a verb'], 0, 'It tells: <b>The soup was hot.</b>'),
    P(ONE, '', ['Wow, the chain is long!', 'Wow, the chain is long?', 'wow, the chain is long!'], 0, 'Wow shows a strong feeling: <b>Wow, the chain is long!</b>'),
    P(ONE, '', ['Who is at the door?', 'Who is at the door', 'Who is at the door.'], 0, 'It asks: <b>Who is at the door?</b>'),
    T('The rain splashed his kippah.', ['rain', 'splashed'], TDV, '<b>Rain</b> is the doer. <b>Splashed</b> is the verb.'),
    P(WHOLE, '', ['Zeidy ate challah.', 'Ate challah.', 'Zeidy and challah.'], 0, 'A doer and a verb: <b>Zeidy ate challah.</b>'),
    P(ONE, '', ['Can Hop come in?', 'Can Hop come in.', 'can Hop come in?'], 0, 'It asks: <b>Can Hop come in?</b>'),
    T('The boys hung the chain.', ['boys', 'hung'], TDV, '<b>Boys</b> is the doer. <b>Hung</b> is the verb.')
  ],
  done: { say: 'I can use end marks!', pic: '/pics/g1-sukkah-p8.webp', alt: 'Eli laughs with his hands out as a drop of rain splashes on his kippah in the sukkah, while Abba, Shmuli and Zeidy laugh and Hop peeks from under the table',
    made: 'Eli\'s sukkah note', home: 'Say a telling, an asking and a Wow sentence.' }
});
