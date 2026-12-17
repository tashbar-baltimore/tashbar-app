/* v2/app/grammar/g4-24.js: Grammar Level 4, Lesson 24: Their, there, they're (GRAM.L04.23). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - they're = they are (the apostrophe stands for the missing a). Test: say "they are"; if it fits, write they're.
   - their = they own it (their boat). It comes before a thing.
   - there = a place (over there, up there), or it starts "there is" / "there are".
   Every item has one right word: the sentence makes it clear (a thing after it, a place, or "they are" fits).
   Left out on purpose: theirs (Lesson 23), its and it's (Lesson 23), your and you're (you is left out of this unit).
   Builds on: Level 4, Lesson 23: possessive pronouns.
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (the trip out; the crew's charts back home). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?';
var T3 = ['their', 'there', 'they\'re'];
var TW = 'Tap every word that is wrong.';
var PB = 'Build it. Pick the right word.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-24', code: 'GRAM.L04.23',
  skill: 'I can choose their, there or they\'re.',
  builds: 'Level 4, Lesson 23: possessive pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L04.23' },
  alt: {},
  photos: [['/pics/core-c45-b5-ch1.webp', 'The workboat Shoshana and the lighthouse on iron legs'], ['/pics/core-c45-b5-ch10.webp', 'The crew charts four accounts in the bakery back room'], ['/pics/core-c45-b5-cover.webp', 'A screwpile lighthouse in a stormy bay at night']],
  hook: { label: 'Three words', title: 'Same sound. <em>Three meanings.</em>',
    pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat Shoshana and the lighthouse on iron legs',
    pair: [{ text: '<b>They\'re</b> in <b>their</b> boat.' }, { text: 'The lighthouse is over <b>there</b>.' }], point: '<b>They\'re</b> = they are. <b>Their</b> = they own it. <b>There</b> = a place.',
    lines: ['<b>They\'re</b> in <b>their</b> boat.', 'The lighthouse is over <b>there</b>.', 'Today: their, there, they\'re.'] },
  hookb: P('Which word fits?', '<b>The lighthouse is over ___.</b>', T3, 1, 'A place: <b>there</b>.', { pay: 'There!' }),
  warm: [
    P('Which word fits?', '<b>The boys rowed ___ boat.</b> (the boys own the boat)', ['his', 'their', 'my'], 1, 'The boys own it: <b>their</b> boat.'),
    T('The sail is our\'s, and the map is their\'s.', ['our\'s', 'their\'s'], TW, 'No apostrophe: <b>ours</b>, <b>theirs</b>.')
  ],
  teach: [
    { label: 'they\'re', title: '<em>They\'re</em> means they are.', text: 'They\'re cold and wet.',
      steps: [['<b>They\'re</b> is short for <b>they are</b>.', [0], 'hA'], ['Say it: they are cold and wet. It fits!', [1], 'hD'], ['If they are fits, write they\'re.', []]],
      end: 'They\'re = they are.' },
    { label: 'their', title: '<em>Their</em> means they own it.', text: 'The boys packed their bags.',
      steps: [['<b>Their bags</b>: the bags are theirs.', [3, 4], 'hA'], ['A thing comes right after <b>their</b>.', [4], 'hB'], ['If they own it, write their.', []]],
      end: 'Their = they own it.' },
    { label: 'there', title: '<em>There</em> is a place.', text: 'Put the lamp over there.',
      steps: [['<b>Over there</b>: a place.', [3, 4], 'hA'], ['<b>There</b> has the word <b>here</b> in it. Here, there: places!', [4], 'hB'], ['It can start a line too: there is a light.', []]],
      end: 'There = a place, or there is.' }
  ],
  we: [
    P(FIT, '<b>___ rowing home now.</b>', ['Their', 'There', 'They\'re'], 2, 'They are rowing: <b>They\'re</b>.', { hint: 'Does they are fit?' }),
    T('They\'re boat is big, and there sitting in it.', ['They\'re', 'there'], TW, '<b>Their</b> boat: they own it. <b>They\'re</b> sitting: they are.', { hint: 'Test each one.' }),
    B('Their lamp is bright.', PB, 'They own the lamp: <b>Their</b>.', ['There', 'They\'re'], { show: S('___ lamp is bright. (their, there, they\'re)'), hint: 'Who owns the lamp?' }),
    W('Who is right?', '<b>Look over ___!</b>', ['Tzvi Hirsch', 'their'], ['Dovid', 'there'], 1, 'A place: <b>there</b>.', { c: ['Avrumi', 'they\'re'], pay: 'Dovid got it!' })
  ],
  levels: ['Level 1: test each one', 'Level 2: two in a line', 'Level 3: build and fix'],
  L1: [
    P(FIT, '<b>The boys ate ___ lunch.</b>', T3, 0, 'They own the lunch: <b>their</b>.'),
    P(FIT, '<b>I hope ___ safe.</b>', T3, 2, 'They are safe: <b>they\'re</b>.'),
    P(FIT, '<b>Put the rope down ___.</b>', T3, 1, 'A place: <b>there</b>.'),
    P(FIT, '<b>___ is a light on the water.</b>', ['Their', 'There', 'They\'re'], 1, '<b>There is</b> starts the line.'),
    P(FIT, '<b>The gulls flapped ___ wings.</b>', T3, 0, 'The gulls own the wings: <b>their</b>.'),
    P(FIT, '<b>Cody and Dovid said ___ tired.</b>', T3, 2, 'They are tired: <b>they\'re</b>.')
  ],
  L2: [
    T('There coats are wet, and their cold.', ['There', 'their'], TW, '<b>Their</b> coats: they own them. <b>They\'re</b> cold: they are.'),
    P(FIT, '<b>The boys left ___ boots by the door.</b>', T3, 0, 'They own the boots: <b>their</b>.'),
    T('Their is a storm, and they\'re boat is small.', ['Their', 'they\'re'], TW, '<b>There is</b> a storm. <b>Their</b> boat: they own it.'),
    P(FIT, '<b>We will meet you ___ at noon.</b>', T3, 1, 'A place: <b>there</b>.'),
    T('They\'re ready, but there map is lost over their.', ['there', 'their'], TW, '<b>Their</b> map: they own it. Over <b>there</b>: a place.'),
    P(FIT, '<b>Look, ___ waving to us!</b>', T3, 2, 'They are waving: <b>they\'re</b>.')
  ],
  L3: [
    B('They\'re on the dock.', PB, 'They are on the dock: <b>They\'re</b>.', ['Their', 'There'], { show: S('___ on the dock. (their, there, they\'re)') }),
    B('The boys lost their oars.', PB, 'They own the oars: <b>their</b>.', ['there', 'they\'re'], { show: S('The boys lost ___ oars. (their, there, they\'re)') }),
    B('Leave the bucket there.', PB, 'A place: <b>there</b>.', ['their', 'they\'re'], { show: S('Leave the bucket ___. (their, there, they\'re)') }),
    B('There are two boats.', PB, '<b>There are</b> starts the line.', ['Their', 'They\'re'], { show: S('___ are two boats. (their, there, they\'re)') }),
    B('I think they\'re late.', PB, 'They are late: <b>they\'re</b>.', ['their', 'there'], { show: S('I think ___ late. (their, there, they\'re)') }),
    B('They fixed their net.', PB, 'They own the net: <b>their</b>.', ['there', 'they\'re'], { show: S('They fixed ___ net. (their, there, they\'re)') })
  ],
  big: { label: 'Fix the crew\'s chart', pic: '/pics/core-c45-b5-ch10.webp', alt: 'The crew charts four accounts in the bakery back room',
    lines: ['<b>The crew\'s chart:</b>', 'The boys sat in the back room. There charts were on the table. Their proud of the work. The old log is over they\'re.'],
    steps: [
      T('The boys sat in the back room. There charts were on the table. Their proud of the work. The old log is over they\'re.', ['There', 'Their', 'they\'re'], 'Tap the 3 words that are wrong.', '<b>Their charts</b>: they own them. <b>They\'re proud</b>: they are. Over <b>there</b>: a place.', { pay: 'All three!' }),
      B('Their charts were on the table.', 'Fix it. They own the charts.', '<b>Their</b> charts.', ['There'], { from: 'There charts were on the table.', to: 'Their charts were on the table.' }),
      B('They\'re proud of the work.', 'Fix it. They are proud.', '<b>They\'re</b> = they are.', ['Their'], { from: 'Their proud of the work.', to: 'They\'re proud of the work.' }),
      B('The old log is over there.', 'Fix it. It is a place.', 'A place: <b>there</b>.', ['they\'re'], { from: 'The old log is over they\'re.', to: 'The old log is over there.' }),
      B('They\'re happy with their work.', 'Add the end. Use two of them.', '<b>They\'re</b> happy: they are. <b>Their</b> work: they own it.', ['There', 'there'], { to: '*', show: S('___ happy with ___ work.') })
    ] },
  oops: { who: 'Tzvi', say: 'Tzvi wrote this. What went wrong?', wrote: 'Tzvi wrote: <b>There going home.</b>',
    opts: ['They are going: it should be they\'re.', 'It should be their going home.', 'Nothing is wrong with it.'], right: 0,
    why: 'Say it: they are going home. It fits! <b>They\'re going home.</b>', pay: 'They\'re!',
    fix: B('They\'re going home.', 'Fix it. Build it.', '<b>They\'re</b> = they are.', ['There', 'Their']) },
  mixed: [
    P('Which word fits?', '<b>The boat lost ___ sail.</b> (the sail on the boat)', ['it\'s', 'its', 'their'], 1, 'The boat owns the sail: <b>its</b>.'),
    P('Which verb fits?', '<b>He ___ the fog bell.</b>', ['ring', 'ringing', 'rings'], 2, '<b>He</b>: add -s. <b>He rings</b>.'),
    P('Which pronoun fits?', '<b>Cody and ___ swam.</b>', ['me', 'I', 'him'], 1, 'Cover <b>Cody and</b>: <b>I swam</b>.')
  ],
  check: [
    P(FIT, '<b>The boys washed ___ hands.</b>', T3, 0, 'They own the hands: <b>their</b>.'),
    T('Their coming now, and there boat is fast.', ['Their', 'there'], TW, '<b>They\'re</b> coming: they are. <b>Their</b> boat: they own it.'),
    B('Wait over there.', PB, 'A place: <b>there</b>.', ['their', 'they\'re'], { show: S('Wait over ___. (their, there, they\'re)') }),
    P(FIT, '<b>I know ___ hungry.</b>', T3, 2, 'They are hungry: <b>they\'re</b>.'),
    W('Who is right?', '<b>___ is a crab on the rock.</b>', ['Yehuda', 'Their'], ['Binyamin', 'They\'re'], 2, '<b>There is</b> starts the line.', { c: ['Avrumi', 'There'] }),
    P(FIT, '<b>We left the bags ___.</b>', T3, 1, 'A place: <b>there</b>.'),
    T('They\'re map is old, and their looking at it.', ['They\'re', 'their'], TW, '<b>Their</b> map: they own it. <b>They\'re</b> looking: they are.'),
    P(FIT, '<b>The men tied ___ boats.</b>', T3, 0, 'They own the boats: <b>their</b>.'),
    B('They\'re sitting by the fire.', PB, 'They are sitting: <b>They\'re</b>.', ['Their', 'There'], { show: S('___ sitting by the fire. (their, there, they\'re)') }),
    P(FIT, '<b>___ boat is the fastest.</b>', ['They\'re', 'There', 'Their'], 2, 'They own the boat: <b>Their</b> boat.'),
    W('Who is right?', '<b>The boys say ___ ready.</b>', ['Tzvi Hirsch', 'they\'re'], ['Avrumi', 'their'], 0, 'They are ready: <b>they\'re</b>.', { c: ['Dovid', 'there'] }),
    P(FIT, '<b>The crew put ___ charts away.</b>', T3, 0, 'They own the charts: <b>their</b>.')
  ],
  done: { say: 'I can choose their, there or they\'re!', pic: '/pics/core-c45-b5-cover.webp', alt: 'A screwpile lighthouse in a stormy bay at night',
    made: 'The crew\'s chart, fixed', home: 'Write one line with their, there and they\'re.' }
});
