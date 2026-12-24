/* v2/app/grammar/g2-21.js: Grammar Level 2, Lesson 21: Contractions with not (GRAM.L02.20).
   SOURCE: skill and order from her grammar books (Grade 2 map row 20). Our own sentences (her rule).
   The rule taught: two words can join into one (a contraction). The mark ' takes the place of the letters left out:
   is not, isn't; do not, don't. In a word + not, the o of not goes out, and the mark goes where the o was.
   Checked against breaking words: can't (cannot loses n and o: taught on its own screen, "two letters go");
   won't (will not changes its letters) and ain't are left out on purpose; shan't never used.
   Two-right test: no blank takes both a now and a before word unless a time word or the long form pins it
   (Yesterday / Now / the long form shown above); one boy never takes are/were/don't, so agreement decides the rest.
   Builds on: Lesson 18, is, are, was, were. Engine: gr-unit.js. Story: the snowman's nose (g1-snow). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var RW = ['Right spot', 'Wrong spot'];
GRU({
  id: 'gr-g2-21', code: 'GRAM.L02.20',
  skill: 'I can join two words with not.',
  builds: 'Lesson 18: is, are, was, were',
  photos: [['/pics/g1-snow-p3.webp', 'Shmuli and Eli set a hat on the snowman'], ['/pics/g1-snow-p4.webp', 'Shmuli looks at the snowman with no nose'], ['/pics/g1-snow-p8.webp', 'Hop sits on the snowman\'s face like a nose']],
  hook: { label: 'The snowman', title: 'Is not, or isn\'t?',
    pic: '/pics/g1-snow-p4.webp', alt: 'Shmuli, hand on chin, looks puzzled beside a snowman with eyes but no nose while Eli points at its face',
    pair: [{ text: 'The snowman <b>is not</b> done.' }, { text: 'The snowman <b>isn\'t</b> done.' }], point: 'Isn\'t means is not. The apostrophe \' takes the place of the o.',
    lines: ['<b>The snowman is not done.</b>', '<b>The snowman isn\'t done.</b>', 'Today: join two words into one. That is a <b>contraction</b>.'] },
  hookb: P('Which word means is not?', '', ['wasn\'t', 'isn\'t', 'aren\'t'], 1, '<b>Isn\'t</b> joins <b>is</b> and <b>not</b>.', { pay: 'Isn\'t means is not!' }),
  warm: [
    F('Tap every one that is right.', ['the snowman is', 'the snowman are', 'the boys are', 'the boys is', 'Eli was', 'Eli are'], ['the snowman is', 'the boys are', 'Eli was'], 'One: is, was. More than one: are.'),
    P('Which word fits?', 'Yesterday the boys ___ cold.', ['was', 'were', 'will'], 1, 'More than one, before: <b>were</b>.')
  ],
  teach: [
    { label: 'is not', title: 'Is not: <em>isn\'t</em>.', text: 'The snowman isn\'t done.',
      steps: [['Two words, <b>is</b> and <b>not</b>, join into one.', [2], 'hA'], ['The <b>o</b> in not goes out. The apostrophe goes in: <b>isn\'t</b>.', [2], 'hD']],
      end: 'Isn\'t is a contraction. The apostrophe \' takes the place of the o.' },
    { label: 'do and did', title: 'Do not: <em>don\'t</em>.', text: 'We don\'t see a nose. Eli didn\'t take it.',
      steps: [['Do not: <b>don\'t</b>.', [1], 'hA'], ['Did not: <b>didn\'t</b>.', [7], 'hB']],
      end: 'In each one, the o in not goes out. It works the same for was not, are not, does not and have not.' },
    { label: 'where the apostrophe goes', title: 'The apostrophe goes where the <em>o</em> was.', text: 'Abba hasn\'t seen the plum.',
      steps: [['Has not: <b>hasn\'t</b>.', [1], 'hA'], ['The apostrophe sits just before the t, where the o was.', [1], 'hD']],
      end: 'Never has\'nt. The apostrophe goes where the o was.' },
    { label: 'cannot', title: 'Cannot: <em>can\'t</em>.', text: 'The boys can\'t find the plum.',
      steps: [['Cannot: <b>can\'t</b>.', [2], 'hA'], ['Here two letters go out: <b>n</b> and <b>o</b>.', [2], 'hD']],
      end: 'Can\'t means cannot.' }
  ],
  we: [
    F('Tap every word that is spelled right.', ['isn\'t', 'is\'nt', 'don\'t', 'do\'nt', 'didn\'t', 'did\'nt'], ['isn\'t', 'don\'t', 'didn\'t'], 'The apostrophe goes where the o was: <b>isn\'t, don\'t, didn\'t</b>.', { hint: 'Where was the o?' }),
    P('Which word means does not?', S('The snowman does not have a nose.'), ['doesn\'t', 'don\'t', 'didn\'t'], 0, 'Does not: <b>doesn\'t</b>.', { hint: 'Find does in the word.' }),
    B('The snowman isn\'t done.', 'Build it the short way.', 'Is not: <b>isn\'t</b>.', ['is\'nt'], { show: S('The snowman is not done.'), hint: 'Join is and not.' }),
    W('Who\'s right?', 'Say it short: Eli did not take the plum.', ['Chaim', 'Eli did\'nt take the plum.'], ['Avi', 'Eli didn\'t take the plum.'], 1, 'The apostrophe goes where the o was: <b>didn\'t</b>.', { c: ['Dovid', 'Eli didnt take the plum.'], hint: 'Where does the apostrophe go?', pay: 'Avi got it!' })
  ],
  levels: ['Level 1: which word is it?', 'Level 2: pick the word that fits', 'Level 3: build and spell it'],
  L1: [
    P('Which word means was not?', S('The plum was not on the snowman.'), ['wasn\'t', 'weren\'t', 'isn\'t'], 0, 'Was not: <b>wasn\'t</b>.'),
    F('Tap every word that is spelled right.', ['wasn\'t', 'was\'nt', 'aren\'t', 'are\'nt', 'hasn\'t', 'hasnt'], ['wasn\'t', 'aren\'t', 'hasn\'t'], 'The apostrophe goes where the o was: <b>wasn\'t, aren\'t, hasn\'t</b>.'),
    P('Which word means are not?', S('The boys are not cold.'), ['isn\'t', 'aren\'t', 'don\'t'], 1, 'Are not: <b>aren\'t</b>.'),
    So('Is the apostrophe in the right spot? Sort.', RW, [['didn\'t', 0], ['did\'nt', 1], ['can\'t', 0], ['does\'nt', 1]], 'Right spot: <b>didn\'t, can\'t</b>. The apostrophe goes where the letters went out.'),
    P('Which word means do not?', S('We do not see the nose.'), ['didn\'t', 'doesn\'t', 'don\'t'], 2, 'Do not: <b>don\'t</b>.'),
    F('Tap every word that is spelled right.', ['weren\'t', 'were\'nt', 'can\'t', 'cann\'t', 'doesn\'t', 'doesnt'], ['weren\'t', 'can\'t', 'doesn\'t'], 'The apostrophe goes where the letters went out: <b>weren\'t, can\'t, doesn\'t</b>.')
  ],
  L2: [
    P('Which word fits?', 'The snowman ___ have a nose.', ['don\'t', 'doesn\'t', 'aren\'t'], 1, 'One snowman: <b>doesn\'t</b> (does not).'),
    F('Tap every word that fits.', ['aren\'t', 'weren\'t', 'isn\'t', 'wasn\'t', 'doesn\'t', 'hasn\'t'], ['aren\'t', 'weren\'t'], 'More than one boy: <b>aren\'t, weren\'t</b>.', { show: S('The boys ___ cold.') }),
    W('Who\'s right?', 'Yesterday Shmuli ___ cold.', ['Avi', 'Yesterday Shmuli weren\'t cold.'], ['Chaim', 'Yesterday Shmuli wasn\'t cold.'], 1, 'One boy, before: <b>wasn\'t</b> (was not).', { c: ['Dovid', 'Yesterday Shmuli isn\'t cold.'] }),
    P('Which word fits?', 'Yesterday Eli ___ see the plum.', ['doesn\'t', 'didn\'t', 'don\'t'], 1, 'Yesterday: <b>didn\'t</b> (did not).'),
    F('Tap every word that fits.', ['can\'t', 'didn\'t', 'doesn\'t', 'don\'t', 'isn\'t', 'aren\'t'], ['can\'t', 'didn\'t', 'don\'t'], 'Two boys: <b>can\'t, didn\'t, don\'t</b>. Not doesn\'t: that is for one.', { show: S('Shmuli and Eli ___ find the plum.') }),
    P('Which word fits?', 'The boys ___ seen the plum.', ['haven\'t', 'hasn\'t', 'isn\'t'], 0, 'More than one: have. Have not: <b>haven\'t</b>.')
  ],
  L3: [
    B('The plum wasn\'t on the snowman.', 'Build it the short way.', 'Was not: <b>wasn\'t</b>.', ['was\'nt'], { show: S('The plum was not on the snowman.') }),
    B('We don\'t see a nose.', 'Build it the short way.', 'Do not: <b>don\'t</b>.', ['do\'nt'], { show: S('We do not see a nose.') }),
    B('The boys can\'t find the plum.', 'Build it the short way.', 'Cannot: <b>can\'t</b>.', ['cann\'t'], { show: S('The boys cannot find the plum.') }),
    B('Abba hasn\'t seen the plum.', 'Build it the short way.', 'Has not: <b>hasn\'t</b>.', ['has\'nt'], { show: S('Abba has not seen the plum.') }),
    GR.spell('isn\'t', 'Spell the short way of is not.', 'The snowman ___ done.', 'Is not: <b>isn\'t</b>. The apostrophe goes where the o was.', { tiles: ['n', 'i', '\'', 's', 'o', 't'], boxes: 6 }),
    GR.spell('didn\'t', 'Spell the short way of did not.', 'Eli ___ take the plum.', 'Did not: <b>didn\'t</b>. The apostrophe goes where the o was.', { tiles: ['d', 'o', 'i', '\'', 'n', 'd', 't'], boxes: 7 })
  ],
  big: { label: 'Fix Eli\'s snow note', pic: '/pics/g1-snow-p7.webp', alt: 'Shmuli and Eli in coats stare in shock at the snowman, whose plum nose is gone, with paw prints all around',
    lines: ['<b>Eli\'s snow note:</b>', 'The snowman is\'nt done. We do\'nt see the plum. It was\'nt Shmuli. Hop did\'nt say a word!'],
    steps: [
      T('The snowman is\'nt done. We do\'nt see the plum. It was\'nt Shmuli. Hop did\'nt say a word!', ['is\'nt', 'do\'nt', 'was\'nt', 'did\'nt'], 'Four words are wrong. Tap them.', 'The apostrophe goes where the o was: <b>isn\'t, don\'t, wasn\'t, didn\'t</b>.', { pay: 'You found all four!' }),
      B('The snowman isn\'t done.', 'Fix it. Build it right.', 'Is not: <b>isn\'t</b>.', ['is\'nt'], { from: 'The snowman is\'nt done.', to: 'The snowman isn\'t done.' }),
      B('We don\'t see the plum.', 'Fix it. Build it right.', 'Do not: <b>don\'t</b>.', ['do\'nt'], { from: 'We do\'nt see the plum.', to: 'We don\'t see the plum.' }),
      B('It wasn\'t Shmuli.', 'Fix it. Build it right.', 'Was not: <b>wasn\'t</b>.', ['was\'nt'], { from: 'It was\'nt Shmuli.', to: 'It wasn\'t Shmuli.' }),
      B('Hop didn\'t say a word!', 'Fix it. Build it right.', 'Did not: <b>didn\'t</b>.', ['did\'nt'], { from: 'Hop did\'nt say a word!', to: 'Hop didn\'t say a word!' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>Eli is\'nt cold.</b>',
    opts: ['Nothing is wrong.', 'The apostrophe goes where the o was: isn\'t.', 'One boy needs are, not is: Eli aren\'t cold.'], right: 1,
    why: 'Is not: the o goes out, and the apostrophe takes its place: <b>isn\'t</b>.', pay: 'Isn\'t, right!',
    fix: B('Eli isn\'t cold.', 'Fix it. Build it right.', 'Is not: <b>isn\'t</b>.', ['is\'nt']) },
  mixed: [
    P('Which word fits?', 'Tomorrow Eli ___ make a snowman.', ['was', 'will', 'were'], 1, 'Not yet: <b>will</b> make.'),
    F('Tap every verb that tells the past.', ['ran', 'run', 'saw', 'see', 'made', 'make'], ['ran', 'saw', 'made'], 'They changed: <b>ran, saw, made</b>.'),
    P('Which word fits?', 'Last night Hop ___ by the snowman.', ['were', 'was', 'will'], 1, 'One, before: <b>was</b>.'),
    P('Which word means were not?', S('The boys were not cold.'), ['weren\'t', 'wasn\'t', 'aren\'t'], 0, 'Were not: <b>weren\'t</b>.'),
    F('Tap every one that is right.', ['Abba has', 'Abba have', 'the boys have', 'the boys has', 'I have', 'I has'], ['Abba has', 'the boys have', 'I have'], 'One: has. More than one, and I: have.')
  ],
  check: [
    F('Tap every word that is spelled right.', ['weren\'t', 'were\'nt', 'doesn\'t', 'does\'nt', 'can\'t', 'cann\'t'], ['weren\'t', 'doesn\'t', 'can\'t'], 'The apostrophe goes where the letters went out.'),
    P('Which word means has not?', S('Abba has not seen the plum.'), ['haven\'t', 'hasn\'t', 'isn\'t'], 1, 'Has not: <b>hasn\'t</b>.'),
    B('Eli doesn\'t see the nose.', 'Build it the short way.', 'Does not: <b>doesn\'t</b>.', ['does\'nt'], { show: S('Eli does not see the nose.') }),
    W('Who\'s right?', 'Last night the boys ___ cold.', ['Avi', 'Last night the boys wasn\'t cold.'], ['Dovid', 'Last night the boys weren\'t cold.'], 1, 'More than one, before: <b>weren\'t</b>.', { c: ['Chaim', 'Last night the boys were\'nt cold.'] }),
    P('Which word fits?', 'Yesterday Shmuli ___ see the plum.', ['doesn\'t', 'don\'t', 'didn\'t'], 2, 'Yesterday: <b>didn\'t</b> (did not).'),
    F('Tap every word that fits.', ['aren\'t', 'weren\'t', 'isn\'t', 'wasn\'t', 'hasn\'t', 'don\'t'], ['isn\'t', 'wasn\'t'], 'One snowman: <b>isn\'t, wasn\'t</b>.', { show: S('The snowman ___ done.') }),
    GR.spell('don\'t', 'Spell the short way of do not.', 'We ___ see a nose.', 'Do not: <b>don\'t</b>.', { tiles: ['o', 'd', '\'', 'n', 'o', 't'], boxes: 6 }),
    P('Which word means cannot?', S('The boys cannot find the plum.'), ['don\'t', 'can\'t', 'didn\'t'], 1, 'Cannot: <b>can\'t</b>.'),
    B('We weren\'t cold.', 'Build it the short way.', 'Were not: <b>weren\'t</b>.', ['were\'nt'], { show: S('We were not cold.') }),
    So('Is the apostrophe in the right spot? Sort.', RW, [['hasn\'t', 0], ['has\'nt', 1], ['aren\'t', 0], ['are\'nt', 1]], 'Right spot: <b>hasn\'t, aren\'t</b>.'),
    P('Which word fits?', 'Abba and Zeidy ___ cold.', ['isn\'t', 'aren\'t', 'wasn\'t'], 1, 'More than one: <b>aren\'t</b> (are not).'),
    W('Who\'s right?', 'Say it short: Eli did not see Hop.', ['Naftali', 'Eli did\'nt see Hop.'], ['Avi', 'Eli didn\'t see Hop.'], 1, 'Did not: <b>didn\'t</b>. The apostrophe goes where the o was.', { c: ['Dovid', 'Eli didnt see Hop.'] })
  ],
  done: { say: 'I can join two words with not!', pic: '/pics/g1-snow-p8.webp', alt: 'Hop the bunny perches on the snowman\'s face like a nose while Shmuli and Eli laugh and point',
    made: 'Eli\'s snow note you fixed', home: 'Say it short: do not, don\'t. Is not, isn\'t.' }
});
