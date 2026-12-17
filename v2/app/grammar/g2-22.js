/* v2/app/grammar/g2-22.js: Grammar Level 2, Lesson 22: Pronouns I, you, he, it, we, they (GRAM.L02.21).
   SOURCE: skill and order from her grammar books (Grade 2 map row 21). Our own sentences (her rule).
   The rule taught: a pronoun takes the place of a noun. One boy or man: he. One thing: it. More than one: they.
   About yourself: I; yourself and others: we. The one you talk to: you.
   Checked against breaking words: you is one or more (only used for one boy, and named); I and we only in what a boy says;
   she is left out (the map row has none); a single animal never gets a pronoun in a counted item (it or he are both said),
   Pita and Hop never get one; plural animals (the goats) take they.
   Two-right test: most asks show the noun in bold and ask what takes its place, so the noun pins the answer;
   blanks with no bold noun are pinned by the verb (They looks, It are: only one pronoun agrees) or by who is talking.
   Builds on: Lesson 7, nouns. Engine: gr-unit.js. Story: the baby goats in Zeidy's barn (g1-barn). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var HIT = ['he', 'it', 'they'];
var BOLD = 'What can take the place of the bold?';
GRU({
  id: 'gr-g2-22', code: 'GRAM.L02.21',
  skill: 'I can use a pronoun for a noun.',
  builds: 'Lesson 7: nouns',
  photos: [['/pics/g1-barn-p2.webp', 'Abba, Shmuli and Eli run down the path to the farm'], ['/pics/g1-barn-p5.webp', 'Zeidy lifts a lantern in the dark barn'], ['/pics/g1-barn-p7.webp', 'Shmuli pets a baby goat while Eli claps']],
  hook: { label: 'In the barn', title: 'Zeidy, or he?',
    pic: '/pics/g1-barn-p5.webp', alt: 'Eli holds on to Shmuli\'s arm in the dark barn as Zeidy lifts a lantern',
    pair: [{ text: '<b>Zeidy</b> lifts the lantern.' }, { text: '<b>He</b> lifts the lantern.' }], point: 'A pronoun takes the place of a noun. He is a pronoun.',
    lines: ['<b>Zeidy lifts the lantern.</b>', '<b>He lifts the lantern.</b>', 'Today: pronouns.'] },
  hookb: P('Which word can take the place of Zeidy?', S('<b>Zeidy</b> lifts the lantern.'), ['It', 'He', 'They'], 1, 'Zeidy is one man: <b>he</b>.', { pay: 'He is Zeidy!' }),
  warm: [
    F('Tap every noun.', ['barn', 'ran', 'lantern', 'soft', 'goat', 'see'], ['barn', 'lantern', 'goat'], 'A noun names a person, place or thing: <b>barn, lantern, goat</b>.'),
    P('Which word means is not?', S('The barn is not dark.'), ['aren\'t', 'isn\'t', 'wasn\'t'], 1, 'Is not: <b>isn\'t</b>.')
  ],
  teach: [
    { label: 'he', title: 'Zeidy: <em>he</em>.', text: 'Zeidy has a lantern. He lifts it.',
      steps: [['The noun: <b>Zeidy</b>, one man.', [0], 'hA'], ['<b>He</b> takes his place.', [5], 'hD']],
      end: 'A pronoun takes the place of a noun. One boy or man: he.' },
    { label: 'it', title: 'A thing: <em>it</em>.', text: 'The lantern glows. It is bright.',
      steps: [['The noun: <b>the lantern</b>, one thing.', [1], 'hA'], ['<b>It</b> takes its place.', [4], 'hD']],
      end: 'One thing: it.' },
    { label: 'they', title: 'More than one: <em>they</em>.', text: 'The boys look. They smile.',
      steps: [['The noun: <b>the boys</b>, more than one.', [1], 'hA'], ['<b>They</b> takes their place.', [4], 'hD']],
      end: 'More than one: they.' },
    { label: 'I and we', title: 'Me: <em>I</em>. Me and others: <em>we</em>.', text: 'Eli said, "I see a goat." The boys said, "We see it too!"',
      steps: [['Eli talks about Eli: <b>I</b>.', [0, 3], 'hA'], ['The boys talk about all of them: <b>we</b>.', [9, 12], 'hB']],
      end: 'Talk about yourself: I. You and others: we.' },
    { label: 'you', title: 'The one you talk to: <em>you</em>.', text: 'Zeidy said to Eli, "You can pet the goat."',
      steps: [['Zeidy talks to <b>Eli</b>.', [3], 'hA'], ['So he says <b>you</b>.', [5], 'hD']],
      end: 'Say you to the one you talk to.' }
  ],
  we: [
    P(BOLD, S('<b>Shmuli and Eli</b> run to the barn.'), ['He', 'They', 'It'], 1, 'Two boys: <b>they</b>.', { hint: 'One, or more than one?' }),
    So('He, it or they? Sort.', HIT, [['Zeidy', 0], ['the lantern', 1], ['the boys', 2], ['the hay', 1], ['Abba', 0], ['the goats', 2]], 'One man: <b>he</b>. One thing: <b>it</b>. More than one: <b>they</b>.', { hint: 'One man, one thing, or more?' }),
    B('He lifts the lantern.', 'Build it. Use a pronoun for Zeidy.', 'Zeidy is one man: <b>He</b>.', ['They', 'It'], { show: S('<b>Zeidy</b> lifts the lantern.'), hint: 'One man: which word?' }),
    W('Who\'s right?', 'Eli talks only about Eli: "___ see a goat."', ['Avi', 'He see a goat.'], ['Chaim', 'I see a goat.'], 1, 'Talk about yourself: <b>I</b>.', { c: ['Dovid', 'We see a goat.'], hint: 'Who is talking?', pay: 'Chaim got it!' })
  ],
  levels: ['Level 1: find the pronoun', 'Level 2: pick the pronoun', 'Level 3: build it with a pronoun'],
  L1: [
    P(BOLD, S('<b>The lantern</b> is bright.'), ['He', 'They', 'It'], 2, 'One thing: <b>it</b>.'),
    F('Tap every pronoun.', ['he', 'barn', 'it', 'they', 'goat', 'Zeidy'], ['he', 'it', 'they'], 'Pronouns: <b>he, it, they</b>. Barn, goat and Zeidy are nouns.'),
    P(BOLD, S('<b>The goats</b> sleep in the hay.'), ['They', 'It', 'He'], 0, 'More than one: <b>they</b>.'),
    So('Pronoun or noun? Sort.', ['Pronoun', 'Noun'], [['we', 0], ['Abba', 1], ['you', 0], ['the barn', 1]], 'Pronouns: <b>we, you</b>. Nouns: <b>Abba, the barn</b>.'),
    P(BOLD, S('<b>Abba</b> stands at the door.'), ['It', 'He', 'We'], 1, 'One man: <b>he</b>.'),
    T('Zeidy lifts the lantern. He holds it up high.', ['He', 'it'], 'Tap every pronoun.', '<b>He</b> is Zeidy. <b>It</b> is the lantern.')
  ],
  L2: [
    P('Which word fits?', 'Shmuli and Eli see a goat. ___ smile.', ['He', 'They', 'It'], 1, 'Two boys: <b>they</b> smile.'),
    P('Which word fits?', 'The hay is soft. ___ is warm too.', ['It', 'They', 'We'], 0, 'The hay is one thing: <b>it</b>.'),
    W('Who\'s right?', 'Zeidy says to Shmuli, "<b>Shmuli</b> can hold it." Say it with a pronoun.', ['Avi', 'He can hold it.'], ['Dovid', 'You can hold it.'], 1, 'Zeidy talks to Shmuli: <b>you</b>.', { c: ['Naftali', 'They can hold it.'] }),
    P(BOLD, S('<b>Eli and I</b> pet the goat.'), ['We', 'They', 'He'], 0, 'You and others: <b>we</b>.'),
    F('Tap every pronoun for one person.', ['he', 'I', 'they', 'we', 'it', 'barn'], ['he', 'I'], 'One person: <b>he, I</b>. They and we are more. It is a thing.'),
    P('Which word goes in place of Zeidy?', S('Zeidy talks about Zeidy: "<b>Zeidy</b> will light it."'), ['He', 'I', 'You'], 1, 'Zeidy talks about himself: <b>I</b>.')
  ],
  L3: [
    B('They sleep in the hay.', 'Build it. Use a pronoun for the goats.', 'More than one: <b>They</b>.', ['It', 'He'], { show: S('<b>The goats</b> sleep in the hay.') }),
    B('It is bright.', 'Build it. Use a pronoun for the lantern.', 'One thing: <b>It</b>.', ['He', 'They'], { show: S('<b>The lantern</b> is bright.') }),
    B('We see the goat.', 'Build it. One word for Eli and I.', 'You and others: <b>We</b>.', ['They', 'He'], { show: S('<b>Eli and I</b> see the goat.') }),
    B('He pets the goat.', 'Build it. Use a pronoun for Shmuli.', 'One boy: <b>He</b>.', ['It', 'They'], { show: S('<b>Shmuli</b> pets the goat.') }),
    B('They eat corn.', 'Build it. Use a pronoun for the boys.', 'More than one: <b>They</b>.', ['He', 'It'], { show: S('<b>The boys</b> eat corn.') }),
    B('You can pet it.', 'Build what Zeidy says. Use a pronoun.', 'Zeidy talks to Eli: <b>You</b>.', ['He', 'They'], { show: S('Zeidy says to Eli, "<b>Eli</b> can pet it."') })
  ],
  big: { label: 'Fix Shmuli\'s barn note', pic: '/pics/g1-barn-p6.webp', alt: 'Shmuli and Eli kneel in the hay with wide eyes as Zeidy holds up a lantern beside a mother goat and her new baby goat',
    lines: ['<b>Shmuli\'s barn note:</b>', 'Zeidy lifts the lantern. They looks in the hay. The hay is soft. We is warm. It are goats! Eli and I look. He see a baby goat!'],
    steps: [
      T('Zeidy lifts the lantern. They looks in the hay. The hay is soft. We is warm. It are goats! Eli and I look. He see a baby goat!', ['They', 'We', 'It', 'He'], 'Four pronouns are wrong. Tap them.', 'Fix: <b>He</b> looks (Zeidy), <b>It</b> is warm (the hay), <b>They</b> are goats, <b>We</b> see (Eli and I).', { pay: 'You found all four!' }),
      B('He looks in the hay.', 'Fix it. Build it right.', 'Zeidy is one man: <b>He</b>.', ['They'], { from: 'They looks in the hay.', to: 'He looks in the hay.' }),
      B('It is warm.', 'Fix it. Build it right.', 'The hay is one thing: <b>It</b>.', ['We'], { from: 'We is warm.', to: 'It is warm.' }),
      B('They are goats!', 'Fix it. Build it right.', 'More than one goat: <b>They</b>.', ['It'], { from: 'It are goats!', to: 'They are goats!' }),
      B('We see a baby goat!', 'Fix it. Build it right.', 'Eli and I: <b>We</b>.', ['He'], { from: 'He see a baby goat!', to: 'We see a baby goat!' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>The goats are soft. It are warm.</b>',
    opts: ['Nothing is wrong.', 'More than one goat: They are warm.', 'One man needs he: He are warm.'], right: 1,
    why: 'The goats are more than one: <b>they</b>.', pay: 'They are warm!',
    fix: B('They are warm.', 'Fix it. Build it right.', 'More than one: <b>They</b>.', ['It']) },
  mixed: [
    P('Which word means do not?', S('We do not see Hop.'), ['didn\'t', 'don\'t', 'doesn\'t'], 1, 'Do not: <b>don\'t</b>.'),
    P('Which verb fits?', 'Yesterday Zeidy ___ to the barn.', ['goed', 'went', 'goes'], 1, 'Go changes to <b>went</b>.'),
    So('He, it or they? Sort.', HIT, [['Eli', 0], ['the corn', 1], ['Abba and Zeidy', 2], ['the lantern', 1]], 'One boy: <b>he</b>. One thing: <b>it</b>. More than one: <b>they</b>.'),
    F('Tap every verb that tells the past.', ['looked', 'looks', 'pulled', 'pulls', 'laughed', 'laughs'], ['looked', 'pulled', 'laughed'], 'They end in -ed: <b>looked, pulled, laughed</b>.')
  ],
  check: [
    P(BOLD, S('<b>The corn</b> is sweet.'), ['They', 'It', 'He'], 1, 'One thing: <b>it</b>.'),
    F('Tap every pronoun.', ['we', 'hay', 'you', 'barn', 'they', 'Abba'], ['we', 'you', 'they'], 'Pronouns: <b>we, you, they</b>.'),
    B('They pet the goat.', 'Build it. Use a pronoun for the boys.', 'More than one: <b>They</b>.', ['He', 'It'], { show: S('<b>The boys</b> pet the goat.') }),
    W('Who\'s right?', 'Eli talks about Eli and Shmuli: "___ like the barn."', ['Avi', 'They like the barn.'], ['Dovid', 'We like the barn.'], 1, 'You and others: <b>we</b>.', { c: ['Chaim', 'He like the barn.'] }),
    So('He, it or they? Sort.', HIT, [['Shmuli', 0], ['the barn', 1], ['the goats', 2], ['the lantern', 1], ['Zeidy', 0], ['Eli and Abba', 2]], 'One: <b>he</b> or <b>it</b>. More than one: <b>they</b>.'),
    P(BOLD, S('<b>Eli</b> claps.'), ['It', 'He', 'They'], 1, 'One boy: <b>he</b>.'),
    T('Shmuli and Eli see a goat. They pet it.', ['They', 'it'], 'Tap every pronoun.', '<b>They</b> is Shmuli and Eli. <b>It</b> is the goat.'),
    P('Which word goes in place of Eli?', S('Zeidy says to Eli, "<b>Eli</b> can hold it."'), ['He', 'You', 'I'], 1, 'Zeidy talks to Eli: <b>you</b>.'),
    B('It is soft.', 'Build it. Use a pronoun for the hay.', 'One thing: <b>It</b>.', ['He', 'They'], { show: S('<b>The hay</b> is soft.') }),
    P(BOLD, S('Eli says, "<b>Eli and Shmuli</b> love the goats."'), ['They', 'We', 'He'], 1, 'Eli talks about Eli and others: <b>we</b>.'),
    F('Tap every pronoun for one person.', ['I', 'they', 'he', 'we', 'barn', 'goats'], ['I', 'he'], 'One person: <b>I, he</b>.'),
    P(BOLD, S('<b>Abba and Zeidy</b> laugh.'), ['He', 'We', 'They'], 2, 'More than one: <b>they</b>.')
  ],
  done: { say: 'I can use pronouns!', pic: '/pics/g1-barn-p8.webp', alt: 'Shmuli, Eli and Zeidy laugh together in the barn beside the mother goat and her little ones',
    made: 'Shmuli\'s barn note you fixed', home: 'Tell about your family. Use he, we and they.' }
});
