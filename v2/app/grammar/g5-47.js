/* v2/app/grammar/g5-47.js: Grammar Level 5, Lesson 47: Independent and dependent clauses (GRAM.L05.38). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 58. Our own sentences (her rule).
   Story: Book B4, The Map in Zeidy's Attic: Zeidy tells the story of the map and Dovid writes it down.
   One step past Lesson 10 (a part with because, when, after, before or if joins a whole sentence): here the parts get their names.
   The rules taught (one point a screen):
   - A clause is a group of words with a subject and a verb.
   - An independent clause can stand alone as a sentence.
   - A dependent clause starts with when, because, after, before or if. It cannot stand alone: it must join an independent clause.
   Break cases kept out: since, while, until, although (not taught); When as a question word; after or before with no verb (after lunch);
   a "which part is independent" pick whose wrong choice is itself a whole clause (the attic was dark): wrong parts are cut mid-clause.
   Two-right test: each "stand alone" pick has one choice with no joining word; joins that say "start with When" still list the other order
   in alt; tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Tzvi Hirsch in the check (plan grammar-3L4-G5C-PLAN.md).
   Builds on: Level 5, Lesson 10: complex sentences. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var ALONE = 'Which one can stand alone?', DEP = 'Which one is a dependent clause?', TW = 'Tap the word that starts the dependent clause.',
  IND = 'Which part is the independent clause?', DPART = 'Which part is the dependent clause?', JOIN = 'Join the parts. Build it.', WHOLE = 'Which one is a complete sentence?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (t) { return '<p class="spsent">Fix it: <b>' + t + '</b></p>'; };
var BINS = ['Independent', 'Dependent'];
GRU({
  id: 'gr-g5-47', code: 'GRAM.L05.38', shufPicks: true,
  skill: 'I can tell a clause that stands alone.',
  builds: 'Level 5, Lesson 10: complex sentences',
  game: { game: 'switch-yard', skill: 'GRAM.L05.38' },
  alt: {
    'When we found the key, Zeidy smiled.': ['Zeidy smiled when we found the key.'],
    'Because the attic was cold, we wore coats.': ['We wore coats because the attic was cold.'],
    'We found a note when we opened the box.': ['When we opened the box, we found a note.'],
    'If the key fits, the box will open.': ['The box will open if the key fits.'],
    'When Zeidy was a boy, he lived by the harbor.': ['He lived by the harbor when Zeidy was a boy.'],
    'He hid the map because it was special.': ['Because it was special, he hid the map.'],
    'After he grew up, he forgot the map.': ['He forgot the map after he grew up.'],
    'We found it when we cleaned the attic.': ['When we cleaned the attic, we found it.'],
    'Because the map was old, it tore.': ['It tore because the map was old.'],
    'After we ate, Zeidy told a story.': ['Zeidy told a story after we ate.']
  },
  photos: [['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night'], ['/pics/core-c45-b4-ch3-microfilm.webp', 'Reading a 1904 newspaper on microfilm']],
  hook: { label: 'Can it stand alone?', title: 'Can it stand alone?',
    pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    pair: [{ text: '<b>When</b> Zeidy opened the box.' }, { text: 'Zeidy opened the box.' }], point: 'When makes the first one a dependent clause. It cannot stand alone.',
    lines: ['When Zeidy opened the box. (What happened?)', 'Zeidy opened the box. (A whole sentence.)'] },
  hookb: P(ALONE, '', ['Zeidy found a key.', 'When Zeidy found a key.', 'Because Zeidy found a key.'], 0, 'No joining word: <b>Zeidy found a key.</b>', { pay: 'It stands!' }),
  warm: [
    P('Which word fits?', S('___ climbing to the attic.'), ['They\'re', 'Their', 'There'], 0, 'They are climbing: <b>They\'re</b>.'),
    P('Which word fits?', S('We waited inside ___ it was raining.'), ['because', 'so', 'or'], 0, 'Why we waited: <b>because</b>.')
  ],
  teach: [
    { label: 'a clause', title: 'A <em>clause</em>', text: 'Zeidy opened the box.',
      steps: [['<b>Zeidy</b> is the subject. <b>opened</b> is the verb.', [0, 1], 'hA']],
      end: 'A group of words with a subject and a verb is a clause.' },
    { label: 'independent', title: 'An <em>independent</em> clause', text: 'We found a map.',
      steps: [['A subject and a verb, and it makes sense alone.', [0, 1], 'hA']],
      end: 'An independent clause can stand alone as a sentence.' },
    { label: 'dependent', title: 'A <em>dependent</em> clause', text: 'When we opened the box, Zeidy smiled.',
      steps: [['<b>When we opened the box</b> cannot stand alone.', [0, 1, 2, 3, 4], 'hA'], ['<b>Zeidy smiled</b> stands alone.', [6, 7], 'hB']],
      end: 'A dependent clause starts with when, because, after, before or if.' }
  ],
  we: [
    So('Can it stand alone?', BINS, [['We found a map.', 0], ['Zeidy smiled.', 0], ['The box was old.', 0], ['because it was old', 1], ['when we found it', 1], ['if the key fits', 1]], 'Independent: it stands alone. Dependent: it starts with <b>because, when, if</b>.', { hint: 'Look at the first word.' }),
    T('After we climbed the stairs, we saw the box.', ['After'], TW, '<b>After</b> starts it: after we climbed the stairs.', { hint: 'Look for when, because, after, before or if.' }),
    P(IND, S('Because the attic was dark, Dovid got a flashlight.'), ['Dovid got a flashlight', 'Because the attic was dark', 'Because the attic was dark, Dovid'], 0, 'It stands alone: <b>Dovid got a flashlight</b>.', { hint: 'Which part makes sense alone?' }),
    W('Who is right?', '<b>When the key turned.</b> Is it a sentence?', ['Avrumi', 'No.<br>When makes it a dependent clause.'], ['Yehuda', 'Yes.<br>It has a subject and a verb.'], 0, 'A subject and a verb, but <b>When</b> makes it dependent.', { c: ['Binyamin', 'Yes.<br>It ends with a period.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: can it stand alone?', 'Level 2: find the parts', 'Level 3: fix it'],
  L1: [
    P(ALONE, '', ['The ship sailed at dawn.', 'Before the ship sailed.', 'If the ship sailed.'], 0, 'No joining word: <b>The ship sailed at dawn.</b>'),
    P(DEP, '', ['because the map was torn', 'the map was torn', 'we fixed the torn old map'], 0, 'It starts with because: <b>because the map was torn</b>.'),
    T('If the key fits, we can open it.', ['If'], TW, '<b>If</b> starts it: if the key fits.'),
    P(ALONE, '', ['Zeidy laughed.', 'When Zeidy laughed.', 'After Zeidy laughed.'], 0, 'No joining word: <b>Zeidy laughed.</b>'),
    So('Can it stand alone?', BINS, [['after we ate', 1], ['We ate.', 0], ['before it got dark', 1], ['It got dark.', 0]], 'After and before make it dependent.'),
    P(DEP, '', ['after Zeidy came home', 'Zeidy came home', 'Zeidy and the boys came home late'], 0, 'It starts with after: <b>after Zeidy came home</b>.'),
    So('Can it stand alone?', BINS, [['the ship came in', 0], ['when the ship came in', 1], ['because the map was old', 1], ['the map was old', 0]], 'Independent: <b>the ship came in</b>, <b>the map was old</b>. Dependent: they start with <b>when</b> and <b>because</b>, so they cannot stand alone.', { hint: 'Look at the first word. When, because, if, after, before?' })
  ],
  L2: [
    P(DPART, S('We hid the key because it was safe there.'), ['because it was safe there', 'We hid the key', 'We hid the key because it'], 0, 'It starts with because: <b>because it was safe there</b>.'),
    P(IND, S('When the snow stopped, the boys went out.'), ['the boys went out', 'When the snow stopped', 'When the snow stopped, the boys'], 0, 'It stands alone: <b>the boys went out</b>.'),
    T('Zeidy told a story after we lit the candles.', ['after'], TW, '<b>after</b> starts it: after we lit the candles.'),
    P('Which word starts the dependent clause?', S('Before we left, Zeidy hid the map.'), ['Before', 'Zeidy', 'hid'], 0, '<b>Before</b> starts it.'),
    B('When we found the key, Zeidy smiled.', 'Join them. Start with When. Build it.', 'When part first, then a comma.', [], { show: S('We found the key. Zeidy smiled.') }),
    P(WHOLE, '', ['Because it rained, we stayed in.', 'Because it rained.', 'Because it rained hard all day and all night.'], 0, 'The dependent clause joins an independent one: <b>we stayed in</b>.'),
    So('Which part is it?', BINS, [['if the key fits', 1], ['we can open the box', 0], ['before Zeidy came up', 1], ['the boys waited', 0]], 'Dependent: <b>if the key fits</b>, <b>before Zeidy came up</b>. Independent: <b>we can open the box</b>, <b>the boys waited</b>.', { hint: 'Can it stand alone as a sentence?' })
  ],
  L3: [
    B('Because the attic was cold, we wore coats.', JOIN, 'Join the dependent clause to a sentence.', [], { show: fixit('Because the attic was cold. We wore coats.') }),
    B('We found a note when we opened the box.', JOIN, 'Join the dependent clause to a sentence.', [], { show: fixit('We found a note. When we opened the box.') }),
    B('If the key fits, the box will open.', JOIN, 'Join the dependent clause to a sentence.', [], { show: fixit('If the key fits. The box will open.') }),
    P('Fix it. Which one is right?', fixit('After the snow stopped.'), ['After the snow stopped, we went out.', 'After the snow stopped.', 'After the snow stopped in the town by the sea.'], 0, 'Join it to an independent clause: <b>we went out</b>.')
  ],
  big: { label: 'Write down Zeidy\'s story', pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'Reading a 1904 newspaper on microfilm',
    lines: ['<b>Zeidy told the story of the map.</b>', 'Dovid wrote it fast. Some parts cannot stand alone. Fix each one.'],
    steps: [
      B('When Zeidy was a boy, he lived by the harbor.', JOIN, 'The when part joins: a comma after it.', [], { from: 'When Zeidy was a boy. He lived by the harbor.', to: 'When Zeidy was a boy, he lived by the harbor.', pay: 'Joined!' }),
      B('He hid the map because it was special.', JOIN, 'The because part joins the sentence.', [], { from: 'He hid the map. Because it was special.', to: 'He hid the map because it was special.' }),
      B('After he grew up, he forgot the map.', JOIN, 'The after part joins: a comma after it.', [], { from: 'After he grew up. He forgot the map.', to: 'After he grew up, he forgot the map.' }),
      B('We found it when we cleaned the attic.', JOIN, 'The when part joins the sentence.', [], { from: 'We found it. When we cleaned the attic.', to: 'We found it when we cleaned the attic.' }),
      W('Who is right?', 'What is a dependent clause?', ['Tzvi Hirsch', 'Any short sentence.<br>It is small.'], ['Yehuda', 'A clause that cannot stand alone.<br>It starts with a word like when.'], 1, 'It has a subject and a verb but <b>cannot stand alone</b>.', { c: ['Avrumi', 'A sentence with no verb.<br>It needs a verb.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Because the map was old.</b>',
    opts: ['It cannot stand alone: join it to a sentence.', 'Map needs a capital.', 'Nothing. It is right.'], right: 0,
    why: 'A dependent clause needs an independent one: <b>Because the map was old, it tore.</b>', pay: 'Joined!',
    fix: B('Because the map was old, it tore.', 'Join it to: It tore. Build it.', 'A comma after the because part.', [], { show: fixit('Because the map was old. It tore.') }) },
  mixed: [
    P('Which word fits?', S('The boys took ___ coats.'), ['their', 'there', 'they\'re'], 0, 'Owned by them: <b>their</b> coats.'),
    P('Which title is written right?', '', ['The Ship at Dawn', 'The ship at dawn', 'the Ship at Dawn'], 0, 'First, last and big words: <b>The Ship at Dawn</b>.'),
    P('Which word fits?', S('Zeidy says ___ time to eat.'), ['it\'s', 'its', 'itts'], 0, 'It is time: <b>it\'s</b>.'),
    P('Which owner word fits?', S('That map is ___.'), ['his', 'him', 'he'], 0, 'No noun after it: <b>his</b>.')
  ],
  check: [
    P(ALONE, '', ['The key was rusty.', 'When the key was rusty.', 'If the key was rusty.'], 0, 'No joining word: <b>The key was rusty.</b>'),
    P(DEP, '', ['before the boys came', 'the boys came', 'the boys came up the attic stairs'], 0, 'It starts with before: <b>before the boys came</b>.'),
    T('When the clock struck nine, we went to bed.', ['When'], TW, '<b>When</b> starts it: when the clock struck nine.'),
    So('Can it stand alone?', BINS, [['The map is old.', 0], ['because it rained', 1], ['Zeidy laughed.', 0], ['if we hurry', 1]], 'Independent: it stands alone. Dependent: <b>because</b>, <b>if</b>.'),
    P(IND, S('If it snows, we will stay home.'), ['we will stay home', 'If it snows', 'If it snows on the hill tonight'], 0, 'It stands alone: <b>we will stay home</b>.'),
    W('Who is right?', '<b>Because the box was heavy.</b> Is it a sentence?', ['Binyamin', 'Yes.<br>It has a subject and a verb.'], ['Tzvi Hirsch', 'No.<br>Because makes it dependent.'], 1, '<b>Because</b> makes it a dependent clause.', { c: ['Yehuda', 'Yes.<br>It starts with a capital.'] }),
    B('After we ate, Zeidy told a story.', 'Join them. Start with After. Build it.', 'After part first, then a comma.', [], { show: S('We ate. Zeidy told a story.') }),
    P('Which word starts the dependent clause?', S('We stayed inside because it was cold.'), ['because', 'stayed', 'inside'], 0, '<b>because</b> starts it.'),
    P('Fix it. Which one is right?', fixit('When the ship came in.'), ['When the ship came in, we cheered.', 'When the ship came in.', 'When the ship came in to the harbor at dawn.'], 0, 'Join it to an independent clause: <b>we cheered</b>.'),
    P(WHOLE, '', ['If the map is right, the ship is near.', 'If the map is right.', 'If the map is right about the ship and the harbor.'], 0, 'The if part joins an independent clause.'),
    So('Can it stand alone?', BINS, [['after the snow stopped', 1], ['the snow stopped', 0], ['we went sledding', 0], ['if it gets cold', 1]], 'Dependent: <b>after the snow stopped</b>, <b>if it gets cold</b>. Independent: <b>the snow stopped</b>, <b>we went sledding</b>.')
  ],
  done: { say: 'I can tell a clause that stands alone!', pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'Reading a 1904 newspaper on microfilm',
    made: 'Zeidy\'s story, written down', home: 'Tell Abba one sentence that starts with when.' }
});
