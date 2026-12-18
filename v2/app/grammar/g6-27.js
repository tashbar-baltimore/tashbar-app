/* v2/app/grammar/g6-27.js: Grammar Level 6, Lesson 27: Interjections (GRAM.L06.27). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (a snow day in Teves; the boys talk about Vayechi: Yaakov blesses Ephraim and Menashe).
   Story: Akiva's snow day note.
   The rules taught, each checked against words that could break it:
   - An interjection shows feeling: wow, hooray, oops, ouch, oh, hey, well, yes.
   - Strong feeling: ! after it, and the next word starts with a capital (Wow! The snow is deep.).
   - Mild feeling: a comma after it, and the sentence goes on (Oh, I forgot my scarf.).
   - It stands apart: take it out and the sentence still works. The same word can be another part (Dov sang well: an adverb).
   - Breakers: strong or mild is the writer's choice, so every build names the feeling ("Strong feeling. Build it.") and no pick
     offers both a right ! form and a right comma form; a period after an interjection is never offered; "Yes, Yaakov blessed
     Ephraim." can also be built as "Yaakov blessed Ephraim, yes." (in alt); after ! a small letter is always wrong, after a comma a
     capital is wrong (except I and names).
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere (MISTAKES 47). Who's right?: Avrumi right in
   Together, Binyamin in the check.
   Builds on: Level 6, Lesson 26 (conjunctions). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', PR = 'Which word completes the pair?', TPAIR = 'Tap the pair of conjunctions.';
var TI = 'Tap the interjection.', TE = 'Tap every interjection.', WR = 'Which one is written right?';
var KIND = 'What is the bold word?', KO = ['an interjection', 'an adverb', 'a conjunction'];
var AFT = 'What goes after the bold word?', AFTO = ['!', 'a comma', 'nothing'];
var STR = 'Strong feeling. Build it.', MLD = 'Mild feeling. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-27', code: 'GRAM.L06.27', per: 5, shufPicks: true,
  skill: 'I can write interjections with the right mark.',
  builds: 'Level 6, Lesson 26: conjunctions',
  game: { game: 'switch-yard', skill: 'GRAM.L06.27' },
  alt: { 'Yes, Yaakov blessed Ephraim.': ['Yaakov blessed Ephraim, yes.'] },
  photos: [['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses while a father shovels'], ['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the chesed sale rack']],
  hook: { label: 'A feeling word', title: 'A word that <em>feels</em>',
    pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    pair: [{ text: 'The snow is deep.' }, { text: '<b>Wow!</b> The snow is deep.' }],
    point: 'Wow adds a feeling. It is an <b>interjection</b>.',
    lines: ['The snow is deep.', 'Wow! The snow is deep.'] },
  hookb: P(WR, '', ['Wow! The snow is deep.', 'Wow! the snow is deep.', 'Wow the snow is deep.'], 0, 'After <b>!</b> comes a capital: <b>Wow! The</b>.', { pay: 'Wow!' }),
  warm: [
    P(PR, S('Neither Dov ___ Ezra was late.'), ['nor', 'or', 'but'], 0, 'Neither goes with <b>nor</b>.'),
    T('Both Akiva and Menachem came.', ['Both', 'and'], TPAIR, '<b>Both ... and</b>.')
  ],
  teach: [
    { label: 'strong feeling', title: 'Strong feeling: <em>!</em>', text: 'Wow! The snow is so deep.',
      steps: [['<b>Wow</b> shows a strong feeling.', [0], 'hA'], ['After it: <b>!</b> and a capital.', [1, 2], 'hD']],
      end: 'An interjection shows feeling. Strong feeling: use !' },
    { label: 'mild feeling', title: 'Mild feeling: a <em>comma</em>', text: 'Oh, I forgot my scarf.',
      steps: [['<b>Oh</b> shows a mild feeling.', [0], 'hA'], ['After it: a comma. Keep going.', [1], 'hD']],
      end: 'Mild feeling: use a comma, then keep going.' },
    { label: 'it stands apart', title: 'It stands <em>apart</em>', text: 'Well, Dov sang well.',
      steps: [['This <b>Well</b> stands apart. Take it out: Dov sang well.', [0, 1], 'hA'], ['This <b>well</b> tells how he sang: an adverb.', [4], 'hB']],
      end: 'Take out an interjection. The sentence still works.' }
  ],
  we: [
    T('Hooray! School is closed today.', ['Hooray'], TI, '<b>Hooray</b> shows a strong feeling.', { hint: 'Which word shows a feeling?' }),
    P(WR, '', ['Ouch! The sled hit my leg.', 'Ouch! the sled hit my leg.', 'Ouch the sled hit my leg.'], 0, 'After <b>!</b> comes a capital: <b>The</b>.', { hint: 'What comes after the !?' }),
    P(KIND, S('<b>Well</b>, the snow finally stopped.'), KO, 0, 'It stands apart with a comma: an <b>interjection</b>.', { hint: 'Take it out. Does it still work?' }),
    W('Who is right?', '<b>Oh, I left my gloves in shul.</b> Is the comma right?', ['Avrumi', 'Yes. Oh is a mild feeling.'], ['Yehuda', 'No. Every interjection takes !'], 0, 'A mild feeling takes a comma: <b>Oh,</b>.', { c: ['Binyamin', 'No. Oh needs no mark at all.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: find the interjection', 'Level 2: the right mark', 'Level 3: build it'],
  L1: [
    T('Wow! Look at the icicles.', ['Wow'], TI, '<b>Wow</b> shows a strong feeling.'),
    P(KIND, S('Dov reads the parsha <b>well</b>.'), KO, 1, 'It tells how he reads: an <b>adverb</b>.'),
    F(TE, ['Oops', 'sled', 'Hey', 'cold', 'Yes'], ['Oops', 'Hey', 'Yes'], 'Feeling words: <b>Oops, Hey, Yes</b>.'),
    T('Yes, Yaakov blessed Ephraim first.', ['Yes'], TI, '<b>Yes</b> stands apart with a comma.'),
    P(KIND, S('It was icy, <b>but</b> we went out.'), KO, 2, 'It joins two sentences: a <b>conjunction</b>.'),
    T('Oh, the shul is so warm.', ['Oh'], TI, '<b>Oh</b> shows a mild feeling.'),
    P(KIND, S('<b>Hey</b>, wait for me!'), KO, 0, 'It stands apart and shows feeling: an <b>interjection</b>.')
  ],
  L2: [
    P(WR, '', ['Hooray! The snow day is here.', 'Hooray! the snow day is here.', 'Hooray the snow day is here.'], 0, 'After <b>!</b> comes a capital.'),
    P(AFT, S('Strong feeling: <b>Wow</b> ___ Look at the ice.'), AFTO, 0, 'Strong feeling, and a capital next: <b>!</b>'),
    P(WR, '', ['Oh, I forgot my hat.', 'Oh I forgot my hat.', 'Oh, i forgot my hat.'], 0, 'Mild: a comma. I is always a capital.'),
    P(AFT, S('Mild feeling: <b>Oh</b> ___ the cocoa is ready.'), AFTO, 1, 'Mild feeling, and the sentence goes on: <b>a comma</b>.'),
    P(AFT, S('Dov sang <b>well</b> ___ at the kumzitz.'), AFTO, 2, 'Here well is an adverb, not a feeling: <b>nothing</b>.'),
    P(WR, '', ['Well, the bus is late.', 'Well the bus, is late.', 'Well, The bus is late.'], 0, 'Mild: a comma, and no capital after it.'),
    F('Tap every one that is right.', ['Wow! The sun is out.', 'Wow! the sun is out.', 'Oh, it is cold.', 'Oh, It is cold.'], ['Wow! The sun is out.', 'Oh, it is cold.'], 'After ! a capital. After a comma, keep going small.')
  ],
  L3: [
    B('Wow! The snow is deep.', STR, '<b>Wow!</b> Then a capital: <b>The</b>.', [','], { show: S('wow the snow is deep') }),
    B('Oh, I forgot my scarf.', MLD, '<b>Oh,</b> and keep going.', ['!'], { show: S('oh I forgot my scarf') }),
    B('Hey! The bus is stuck.', STR, '<b>Hey!</b> Then a capital: <b>The</b>.', [','], { show: S('hey the bus is stuck') }),
    B('Well, the bus is here.', MLD, '<b>Well,</b> and keep going.', ['!'], { show: S('well the bus is here') }),
    B('Yes, Yaakov blessed Ephraim.', MLD, '<b>Yes,</b> and keep going.', ['!'], { show: S('yes Yaakov blessed Ephraim') }),
    B('Ouch! The ice is hard.', STR, '<b>Ouch!</b> Then a capital: <b>The</b>.', [','], { show: S('ouch the ice is hard') })
  ],
  big: { label: 'Fix Akiva\'s snow day note', pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the chesed sale rack',
    lines: ['<b>Akiva\'s snow day note (no marks yet):</b>', 'hooray school is closed. oh the cocoa is ready. wow the drifts are so tall. well we should shovel first.'],
    steps: [
      B('Hooray! School is closed.', STR, '<b>Hooray!</b> Then a capital.', [','], { from: 'hooray school is closed', to: 'Hooray! School is closed.' }),
      B('Oh, the cocoa is ready.', MLD, '<b>Oh,</b> and keep going.', ['!'], { from: 'oh the cocoa is ready', to: 'Oh, the cocoa is ready.' }),
      B('Wow! The drifts are so tall.', STR, '<b>Wow!</b> Then a capital.', [','], { from: 'wow the drifts are so tall', to: 'Wow! The drifts are so tall.' }),
      B('Well, we should shovel first.', MLD, '<b>Well,</b> and keep going.', ['!'], { from: 'well we should shovel first', to: 'Well, we should shovel first.' }),
      P('Which note word is not an interjection?', '', ['cocoa', 'Hooray', 'Wow'], 0, '<b>Cocoa</b> is a noun. Hooray and Wow show feeling.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Wow! the pond froze.</b>',
    opts: ['After ! the next word needs a capital.', 'Wow is not an interjection.', 'Nothing is wrong with it.'], right: 0,
    why: 'After ! comes a capital: <b>Wow! The pond froze.</b>', pay: 'The!',
    fix: B('Wow! The pond froze.', 'Fix it. Build it.', 'After <b>!</b> comes a capital.', [',']) },
  mixed: [
    P(PR, S('Either Dov ___ Ezra will shovel.'), ['or', 'nor', 'so'], 0, 'Either goes with <b>or</b>.'),
    P(FIT, '<b>Zeidy made cocoa for Dov and ___.</b>', ['me', 'I', 'we'], 0, 'For is a preposition: <b>me</b>.'),
    P(FIT, S('Yosef spoke ___ to his brothers.'), ['kindly', 'kind', 'kinder'], 0, 'It tells how he spoke: <b>kindly</b>.'),
    P(WR, '', ['Oops! The cup fell.', 'Oops! the cup fell.', 'Oops the cup fell.'], 0, 'After <b>!</b> comes a capital.')
  ],
  check: [
    T('Wow! The roof is white.', ['Wow'], TI, '<b>Wow</b> shows a strong feeling.'),
    P(WR, '', ['Ouch! The ice is slippery.', 'Ouch! the ice is slippery.', 'Ouch the ice is slippery.'], 0, 'After <b>!</b> comes a capital.'),
    P(KIND, S('Menachem leads the minyan <b>well</b>.'), KO, 1, 'It tells how he leads: an <b>adverb</b>.'),
    P(AFT, S('Mild feeling: <b>Oh</b> ___ the van is here.'), AFTO, 1, 'Mild, and it goes on: <b>a comma</b>.'),
    B('Hey! The sled is mine.', STR, '<b>Hey!</b> Then a capital.', [','], { show: S('hey the sled is mine') }),
    F(TE, ['Hooray', 'mitten', 'Oops', 'under', 'Ouch'], ['Hooray', 'Oops', 'Ouch'], 'Feeling words: <b>Hooray, Oops, Ouch</b>.'),
    W('Who is right?', '<b>Wow! the snow is deep.</b> What is wrong?', ['Binyamin', 'The. After ! use a capital.'], ['Avrumi', 'Wow. It needs a comma.'], 0, 'After ! comes a capital: <b>Wow! The</b>.', { c: ['Yehuda', 'Nothing. It is right.'] }),
    P(KIND, S('The snow was deep, <b>so</b> we stayed home.'), KO, 2, 'It joins two sentences: a <b>conjunction</b>.'),
    P(AFT, S('Strong feeling: <b>Hooray</b> ___ We won!'), AFTO, 0, 'Strong, and a capital next: <b>!</b>'),
    P(WR, '', ['Yes, Yaakov blessed Menashe.', 'Yes Yaakov, blessed Menashe.', 'Yes, yaakov blessed Menashe.'], 0, 'A comma after Yes. Yaakov is a name: a capital.'),
    B('Oh, the soup is hot.', MLD, '<b>Oh,</b> and keep going.', ['!'], { show: S('oh the soup is hot') }),
    P(AFT, S('Avrumi read <b>well</b> ___ in shul.'), AFTO, 2, 'Here well is an adverb: <b>nothing</b>.')
  ],
  done: { say: 'I can write interjections!', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    made: 'Akiva\'s snow day note, fixed', home: 'Write one strong and one mild feeling.' }
});
