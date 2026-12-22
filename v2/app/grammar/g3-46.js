/* v2/app/grammar/g3-46.js: Grammar Level 3, Lesson 46: Complex sentences (GRAM.L03.33).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 58). Our own sentences.
   The rules taught (one point a screen): (1) a complex sentence has two parts: one can stand alone, one cannot; (2) the part that
   cannot stand alone starts with a starting word: because, when, if, after, before; it can come first or last; (3) and, but, or join
   two parts that can each stand alone (compound, Lesson 13); because, when, if join a part that cannot (complex).
   Break-tested: so and since left out (both ways); no when question (When can we go?); every line is written right (the comma
   after a first part shows, but no item asks about it: that is Lesson 48); a "which part can stand alone" pick never offers the
   leaning part without its starting word (the stairs creaked stands alone too); builds join with because only, where the reason
   goes one way (notRight says why the swap is wrong); no I, you, he or him (pronouns are Lesson 51).
   Two-right test: each pick has one right answer; every tap target is in its line once.
   Who's right?: Naftali (we), Avi (L2), Chaim (check).
   Builds on: Level 3, Lesson 13: compound sentences. Engine: gr-unit.js. Story: Bear on the Stairs (g2-bear pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var TS = 'Tap the starting word.', TA = 'Tap the part that can stand alone.', STAND = 'Which part can stand alone?',
  SQ = 'What kind of sentence is it?', SQ3 = ['compound', 'complex', 'fragment'], CC = ['Compound', 'Complex'], JB = 'Join them with because. Build it.',
  ONEC = 'Which one is a complex sentence?', FW = 'Which starting word fits best?';
GRU({
  id: 'gr-g3-46', shufPicks: true, code: 'GRAM.L03.33', game: { game: 'switch-yard', skill: 'GRAM.L03.33' },
  alt: {},
  notRight: { 'The stairs creaked because Eli woke up.': 'Eli woke up because of the stairs, not the other way', 'The moon was bright because Eli could not sleep.': 'the moon kept Eli up, not the other way',
    'Hop sat on the bear because everyone laughed.': 'everyone laughed because of Hop, not the other way', 'The bear looked hungry because Shmuli held out the pear.': 'Shmuli held out the pear because of the bear, not the other way' },
  skill: 'I can find the two parts of a complex sentence.',
  builds: 'Level 3, Lesson 13: compound sentences',
  photos: [['/pics/g2-bear-c1p2.webp', 'Eli sits up in bed, eyes wide, staring at the open door'], ['/pics/g2-bear-c2p3.webp', 'Shmuli holds out a pear toward the dark stairs. Eli peeks from behind'], ['/pics/g2-bear-c3p1.webp', 'Abba in his robe holds a giant teddy bear. The boys stare']],
  hook: { label: 'Bear on the Stairs', title: 'One part <em>leans</em> on the other.',
    pic: '/pics/g2-bear-cover.webp', alt: 'At night Shmuli and Eli peek around their door while a big furry shape comes up the stairs',
    pair: [{ text: 'When the stairs creaked.' }, { text: '<b>When</b> the stairs creaked, Eli sat up.' }], point: 'When the stairs creaked cannot stand alone. It needs Eli sat up.',
    lines: ['<b>Something is coming up the stairs!</b>', 'Eli and Shmuli peek out.', 'Today: complex sentences.'] },
  hookb: P(STAND, S('When the stairs creaked, Eli sat up.'), ['Eli sat up', 'When the stairs creaked', 'When the stairs'], 0, '<b>Eli sat up</b> can stand alone.', { pay: 'It stands alone!' }),
  warm: [
    P('Which joining word fits best?', S('<b>Eli was awake, ___ Shmuli was asleep.</b>'), ['but', 'because', 'if'], 0, 'Something different: <b>but</b>.'),
    P('Which one is a whole sentence?', '', ['Eli held the pear.', 'Held the pear.', 'The pear on the table.'], 0, 'A doer and a verb: <b>Eli held the pear.</b>')
  ],
  teach: [
    { label: 'two parts', title: 'A complex sentence has <em>two parts</em>.', vs: 'Eli sat up.', text: 'Eli sat up because the stairs creaked.',
      steps: [['Eli sat up can stand alone.', [0, 1, 2], 'hA'], ['Because the stairs creaked cannot. It leans on Eli sat up.', [3, 4, 5, 6], 'hB']],
      end: 'One part stands alone. One part leans on it.' },
    { label: 'starting words', title: 'Look for the <em>starting word</em>.', text: 'When Abba came up, the boys hid.',
      steps: [['When starts the part that cannot stand alone.', [0], 'hB'], ['The boys hid can stand alone.', [5, 6, 7], 'hA']],
      end: 'Starting words: because, when, if, after, before.' },
    { label: 'complex or compound', title: 'Complex or <em>compound</em>?', vs: 'Eli hid, and Hop jumped.', text: 'Eli hid because Hop jumped.',
      steps: [['In sentence 1, and joins two parts that stand alone. It is compound.', [], 'hA'], ['Here, because starts a part that cannot. It is complex.', [2, 3, 4], 'hB']],
      end: 'And, but, or: compound. Because, when, if: complex.' }
  ],
  we: [
    T('Shmuli woke up when Eli called.', ['when'], TS, '<b>When</b> starts the part that cannot stand alone.', { hint: 'Look for because, when, if, after or before.' }),
    P(STAND, S('If the bear comes up, Shmuli will hold out the pear.'), ['Shmuli will hold out the pear', 'If the bear comes up', 'If the bear'], 0, '<b>Shmuli will hold out the pear</b> can stand alone.', { hint: 'Which part has no starting word?' }),
    W('What kind of sentence is it? Who\'s right?', S('Eli shook Shmuli because the stairs creaked.'), ['Naftali', 'Complex. Because starts a part that cannot stand alone.'], ['Chaim', 'Compound. It joins two sentences with and.'], 0, '<b>Because</b> starts a leaning part: complex.', { c: ['Avi', 'A fragment. It has no verb.'], hint: 'Is there and, but or or? Or because?', pay: 'Naftali is right!' }),
    So(SQ, CC, [['Eli hid, and Shmuli waited.', 0], ['Eli hid because Hop jumped.', 1], ['The light was off, but Abba came up.', 0], ['When Abba came up, the boys hid.', 1]], 'And, but: compound. Because, when: complex.', { hint: 'Find the joining word.' })
  ],
  levels: ['Level 1: find the two parts', 'Level 2: complex or not', 'Level 3: build them'],
  L1: [
    T('Eli could not sleep because the moon was bright.', ['because'], TS, '<b>Because</b> starts the part that cannot stand alone.'),
    T('Before Shmuli woke up, Eli shook the bed.', ['Before'], TS, '<b>Before</b> starts the part that cannot stand alone.'),
    T('Eli sat up when the door creaked.', ['Eli', 'sat', 'up'], TA, '<b>Eli sat up</b> can stand alone.'),
    P(STAND, S('After the light went on, the boys saw Abba.'), ['the boys saw Abba', 'After the light went on', 'After the light'], 0, '<b>The boys saw Abba</b> can stand alone.'),
    P('Which word starts the leaning part?', S('Shmuli held out the pear because the shape came closer.'), ['because', 'held', 'the'], 0, '<b>Because</b> starts it.'),
    T('If Hop hops down, the boys will laugh.', ['If'], TS, '<b>If</b> starts the part that cannot stand alone.')
  ],
  L2: [
    So(SQ, CC, [['Eli ran, but Shmuli stood still.', 0], ['Shmuli stood still when the shape came up.', 1], ['Abba smiled, and the boys laughed.', 0], ['After Abba smiled, the boys laughed.', 1]], 'And, but: compound. When, after: complex.'),
    P(SQ, S('Shmuli stood still, but Eli ran.'), SQ3, 0, 'But joins two parts that stand alone: <b>compound</b>.'),
    P(SQ, S('When the shape came up the stairs.'), SQ3, 2, 'Only a leaning part: <b>a fragment</b>.'),
    W('Which one is a complex sentence? Who\'s right?', '', ['Avi', 'Eli hid because the shape was big.'], ['Shmuli', 'Eli hid, and Hop hid.'], 0, '<b>Because</b> starts a leaning part: complex.', { c: ['Eli', 'Eli hid behind a chair.'], pay: 'Avi is right!' }),
    P('Which one is a fragment?', '', ['Because the stairs creaked.', 'The stairs creaked.', 'Eli woke because the stairs creaked.'], 0, '<b>Because the stairs creaked</b> cannot stand alone.'),
    P(SQ, S('Before Abba turned on the light, the boys hid.'), SQ3, 1, '<b>Before</b> starts a leaning part: complex.')
  ],
  L3: [
    B('Eli woke up because the stairs creaked.', JB, 'Because tells why Eli woke up.', [], { show: S('Eli woke up. The stairs creaked.') }),
    P(FW, S('<b>Eli hid ___ the shape was scary.</b>'), ['because', 'or', 'if'], 0, 'It tells why: <b>because</b>.'),
    B('Shmuli held out the pear because the bear looked hungry.', JB, 'Because tells why Shmuli held out the pear.', [], { show: S('Shmuli held out the pear. The bear looked hungry.') }),
    P(SQ, S('After Abba turned on the light, the boys laughed.'), SQ3, 1, '<b>After</b> starts a leaning part: complex.'),
    T('The boys laughed when Hop sat on the bear.', ['The', 'boys', 'laughed'], TA, '<b>The boys laughed</b> can stand alone.'),
    P(ONEC, '', ['Abba smiled because the boys laughed.', 'Abba smiled, and then the boys laughed.', 'Abba and the boys smiled.'], 0, '<b>Because</b> starts a leaning part: complex.')
  ],
  big: { label: 'Eli\'s night', pic: '/pics/g2-bear-c3p3.webp', alt: 'A rabbit sits on top of a giant teddy bear\'s head. Two boys and Abba laugh',
    lines: ['<b>Help Eli write about the night.</b>', 'Make each line a complex sentence.'],
    steps: [
      B('Eli could not sleep because the moon was bright.', JB, 'Because tells why.', [], { from: 'Eli could not sleep. The moon was bright.', to: 'Eli could not sleep because the moon was bright.' }),
      P(FW, S('<b>___ the stairs creaked, Eli shook Shmuli.</b>'), ['When', 'And', 'But'], 0, '<b>When</b> the stairs creaked, Eli shook Shmuli.', { to: 'When the stairs creaked, Eli shook Shmuli.' }),
      P(STAND, S('Shmuli held out the pear because the shape came closer.'), ['Shmuli held out the pear', 'because the shape came closer', 'because the shape'], 0, '<b>Shmuli held out the pear</b> stands alone.'),
      P(SQ, S('After the light went on, the boys saw Abba.'), SQ3, 1, '<b>After</b> starts a leaning part: complex.', { to: 'After the light went on, the boys saw Abba.' }),
      B('Everyone laughed because Hop sat on the bear.', JB, 'Because tells why everyone laughed.', [], { from: 'Everyone laughed. Hop sat on the bear.', to: 'Everyone laughed because Hop sat on the bear.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim says this is a whole sentence. What went wrong?', wrote: 'Chaim wrote <b>Because the stairs creaked.</b>',
    opts: ['It cannot stand alone. Add a part: Eli woke up.', 'Stairs needs a capital letter, like a name does.', 'It asks something, so it needs a question mark.'], right: 0,
    why: 'It is only a leaning part: <b>Eli woke up because the stairs creaked.</b>', pay: 'It leans!',
    fix: P('Fix it. Which one is a whole sentence?', '', ['Eli woke up because the stairs creaked.', 'Because the stairs creaked.', 'Because the stairs creaked, Eli and Shmuli.'], 0, '<b>Eli woke up because the stairs creaked.</b>') },
  mixed: [
    P('Which word is the helping verb?', S('Eli was hiding behind a chair.'), ['was', 'hiding', 'chair'], 0, '<b>Was</b> helps the main verb, hiding.'),
    P('Which one is written right?', '', ['“It is a bear!” shouted Eli.', '“It is a bear!,” shouted Eli.', '“It is a bear!” Shouted Eli.'], 0, 'A strong feeling keeps its !: <b>“It is a bear!” shouted Eli.</b>'),
    P('Which one is spelled right?', S('did not'), ['didn\'t', 'did\'nt', 'didnt'], 0, 'The apostrophe goes where the o was: <b>didn\'t</b>.'),
    P('Which one is written right?', '', ['Abba\'s robe is blue.', 'Abbas robe is blue.', 'Abbas\' robe is blue.'], 0, 'The robe belongs to Abba: <b>Abba\'s robe</b>.')
  ],
  check: [
    T('Eli shook Shmuli because the stairs creaked.', ['because'], TS, '<b>Because</b> starts the leaning part.'),
    P(STAND, S('When the light went on, Eli saw the bear.'), ['Eli saw the bear', 'When the light went on', 'When the light'], 0, '<b>Eli saw the bear</b> can stand alone.'),
    P(SQ, S('Eli hid, and Shmuli stood still.'), SQ3, 0, 'And joins two parts that stand alone: <b>compound</b>.'),
    B('The boys hid because the shape was big.', JB, 'Because tells why the boys hid.', [], { show: S('The boys hid. The shape was big.') }),
    W('What kind of sentence is it? Who\'s right?', S('If Abba comes up, the boys will hide.'), ['Dovid', 'Compound. It has two parts.'], ['Chaim', 'Complex. If starts a part that cannot stand alone.'], 1, '<b>If</b> starts a leaning part: complex.', { c: ['Naftali', 'A fragment. It has no doer.'] }),
    T('After Abba came in, Hop jumped on the bear.', ['Hop', 'jumped', 'on', 'the', 'bear'], TA, '<b>Hop jumped on the bear</b> can stand alone.'),
    P('Which one is a fragment?', '', ['When Abba turned on the light.', 'Abba turned on the light.', 'The boys laughed when Abba turned on the light.'], 0, '<b>When Abba turned on the light</b> cannot stand alone.'),
    So(SQ, CC, [['The bear was soft, and the boys smiled.', 0], ['The boys smiled because the bear was soft.', 1], ['Eli smiled when Abba winked.', 1]], 'And: compound. Because, when: complex.'),
    P(FW, S('<b>Shmuli was scared ___ the shape was so big.</b>'), ['because', 'but', 'if'], 0, 'It tells why: <b>because</b>.'),
    P(ONEC, '', ['Abba laughed when Hop sat on the bear.', 'Abba laughed, and Hop sat on the bear.', 'Abba and Hop sat on the bear.'], 0, '<b>When</b> starts a leaning part: complex.'),
    T('Before the boys went to bed, Eli hugged the bear.', ['Before'], TS, '<b>Before</b> starts the leaning part.'),
    P(SQ, S('After the boys hugged the bear.'), SQ3, 2, 'Only a leaning part: <b>a fragment</b>.')
  ],
  done: { say: 'I can build complex sentences!', pic: '/pics/g2-bear-c3p4.webp', alt: 'Shmuli puts the pear in the giant teddy bear\'s paws. Eli hugs the bear. Abba smiles',
    made: 'Eli\'s night', home: 'Say a sentence with because. Which part stands alone?' }
});
