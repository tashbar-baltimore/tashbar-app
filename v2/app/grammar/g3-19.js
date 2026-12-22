/* v2/app/grammar/g3-19.js: Grammar Level 3, Lesson 19: Plurals with y to ies.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 23, Plurals: y to -ies). Our own sentences.
   The rules taught: when a noun ends in y, look at the letter before the y. A consonant before y (bunny, cherry, city): change y to i and add es
   (bunnies, cherries, cities). A vowel before y (tray, key, toy, monkey): just add s (trays, keys, toys, monkeys). The vowels are a, e, i, o, u.
   Kept out (MISTAKES): no names that end in y (they just add s); no words that end in ie (cookie, pie), so every ies plural comes from a y;
   no money, guy or quay; "Add es" (Lesson 18: box, dish) stays as the third choice and is the answer once in practice and once in the check.
   Builds on: Level 3, Lesson 18 (singular and plural nouns). Engine: gr-unit.js. Story: the missing cupcake (g2-cup pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find, Sp = GR.spell;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var YS = ['Change y to i, add es', 'Just add s'], YD = ['Keep the y, just add s', 'Change y to i, add es', 'Add es'];
var BP = 'Build it. Use the plural.', SPL = 'Spell the word for more than one.', TP = 'Tap every plural noun.', FY = 'Tap every word that changes y to i.';
var PL = function (w) { return 'Which is the plural of ' + w + '?'; }, DO = function (w) { return 'What do you do to make ' + w + ' plural?'; };
GRU({
  id: 'gr-g3-19', shufPicks: true, code: 'GRAM.L03.15', game: { game: 'switch-yard', skill: 'GRAM.L03.15' },
  alt: { 'Put candies on top.': ['Put cherries on top.', 'Put berries on top.'] },
  skill: 'I can spell plurals of nouns that end in y.',
  builds: 'Level 3, Lesson 18: singular and plural nouns',
  photos: [['/pics/g2-cup-p6.webp', 'Hop, the small white bunny with one brown ear, sits on the sofa with pink frosting on his nose while Eli points at him'], ['/pics/g2-cup-p11.webp', 'Earlier that morning Abba whisks pink frosting in a bowl and Hop sits on a chair beside him'], ['/pics/g2-cup-cover.webp', 'Abba, Eli and Shmuli in a sunny kitchen around a plate of pink and green cupcakes']],
  hook: { label: 'The bunny', title: 'One bunny, two <em>bunnies</em>.',
    pic: '/pics/g2-cup-p6.webp', alt: 'Hop, the small white bunny with one brown ear, sits on the sofa cushion with pink frosting on his nose while Eli points at him',
    pair: [{ text: 'Hop is a <b>bunny</b>.' }, { text: 'The farm has three <b>bunnies</b>.' }], point: 'Bunny ends in y. Change the y to i, then add es: bunnies.',
    lines: ['<b>Hop is a bunny. The farm has three bunnies.</b>', 'Where did the y go?', 'Today: plurals of words that end in y.'] },
  hookb: P(PL('bunny'), '', ['bunnys', 'bunnies', 'bunnyes'], 1, 'N comes before the y. Change y to i, add es: <b>bunnies</b>.', { pay: 'Bunnies!' }),
  warm: [
    P(PL('box'), '', ['boxes', 'boxs', 'boxies'], 0, 'Box ends in x. Add es: <b>boxes</b>.'),
    T('eli lives on maple street.', ['eli', 'maple', 'street'], 'Tap every word that needs a capital.', 'A name: <b>Eli</b>. Both words of the street\'s name: <b>Maple Street</b>.', { hint: 'The start, and both words of the name.' })
  ],
  teach: [
    { label: 'y to i', title: 'Change y to <em>i</em>, add es.', text: 'We ate cupcakes with cherries.',
      steps: [['Cherry ends in y. Before the y: r. R is not a vowel.', [4], 'hB'], ['Change y to i. Add es: cherries.', [4], 'hB']],
      end: 'Not a vowel before y? Change y to i, add es.' },
    { label: 'just s', title: 'A vowel before y? Just add <em>s</em>.', text: 'Abba set the cupcakes on two trays.',
      steps: [['Tray ends in y. Before the y: a, a vowel.', [6], 'hB'], ['Keep the y. Just add s: trays.', [6], 'hB']],
      end: 'A vowel before y? Just add s. The vowels are a, e, i, o, u.' },
    { label: 'the test', title: 'Look at the letter <em>before</em> y.', text: 'The bunnies and the monkeys played.',
      steps: [['Bunny: n before y. Bunnies.', [1], 'hB'], ['Monkey: e before y. Monkeys.', [4], 'hB'], ['The letter before y tells you what to do.', []]],
      end: 'Not a vowel before y: ies. A vowel before y: s.' }
  ],
  we: [
    So('Which way makes it plural?', YS, [['bunny', 0], ['tray', 1], ['cherry', 0], ['key', 1]], 'N and r come before y: bunnies, cherries. A and e are vowels: trays, keys.', { hint: 'Look at the letter before y.' }),
    W('How do you make puppy plural? Who\'s right?', sh('Our neighbor has two ___.'), ['Naftali', 'Puppys. Just add s.'], ['Dovid', 'Puppies. P is before y, so change y to i.'], 1, 'P is not a vowel. Change y to i, add es: <b>puppies</b>.', { hint: 'What letter is before the y?', pay: 'Dovid is right!' }),
    Sp('berries', SPL, 'Abba put ___ on the cupcakes.', 'Berry: r before y. Change y to i, add es: <b>berries</b>.', { hint: 'berr, then i, then es.' }),
    P(PL('day'), '', ['daies', 'days', 'dayes'], 1, 'Day: a before y. Just add s: <b>days</b>.', { hint: 'Is the letter before y a vowel?' })
  ],
  levels: ['Level 1: ies or s?', 'Level 2: pick the plural', 'Level 3: spell the plural'],
  L1: [
    So('How do you make each one plural? Sort the words.', YD, [['cherry', 1], ['toy', 0], ['city', 1]], 'R before y is not a vowel. <b>Cherries</b>.' + ' ' + 'O before y is a vowel. Just add s: <b>toys</b>.' + ' ' + 'T before y is not a vowel. <b>Cities</b>.'),
    So('How do you make each one plural? Sort the words.', YD, [['box', 2], ['baby', 1]], 'Box ends in x, not y. Add es: <b>boxes</b>.' + ' ' + 'B before y is not a vowel. <b>Babies</b>.'),
    W('How do you make key plural? Who\'s right?', sh('Abba has three ___.'), ['Naftali', 'Keys. E is before y, so just add s.'], ['Chaim', 'Kies. Change y to i.'], 0, 'E is a vowel. Just add s: <b>keys</b>.', { c: ['Avi', 'Keyes. Add es.'] }),
    F('Tap every word that changes y to i.', ['puppy', 'day', 'pony', 'monkey'], ['puppy', 'pony'], 'P and n are not vowels: <b>puppies, ponies</b>. Day and monkey have a vowel before y: just add s.'),
    B('Abba fed the babies.', BP, 'B before y is not a vowel: <b>babies</b>.', ['babys', 'baby'], { show: sh('Abba fed the ___. (baby)') })
  ],
  L2: [
    B('We saw two cities.', BP, 'T before y: change y to i, add es: <b>cities</b>.', ['citys', 'cityes'], { show: sh('We saw two ___.') }),
    B('Abba bought three donkeys.', BP, 'E before y is a vowel. Just add s: <b>donkeys</b>.', ['donkies', 'donkeyes'], { show: sh('Abba bought three ___.') }),
    F(FY, ['bunny', 'tray', 'penny', 'boy', 'story', 'key'], ['bunny', 'penny', 'story'], 'N, n, r before y: <b>bunnies, pennies, stories</b>. Tray, boy, key just add s.'),
    B('Dov found four stories.', BP, 'R before y: <b>stories</b>.', ['storys', 'storyes'], { show: sh('Dov found four ___.') }),
    B('There are many boys.', BP, 'O before y is a vowel. Just add s: <b>boys</b>.', ['boies', 'boyes'], { show: sh('There are many ___.') }),
    So('Which way makes it plural?', YS, [['family', 0], ['day', 1], ['baby', 0], ['monkey', 1]], 'L and b before y: families, babies. A and e are vowels: days, monkeys.')
  ],
  L3: [
    Sp('bunnies', SPL, 'The farm has three ___.', 'N before y. Change y to i, add es: <b>bunnies</b>.'),
    B('Eli has two pennies.', BP, 'N before y: <b>pennies</b>.', ['pennys', 'penny'], { show: sh('Eli has two ___.') }),
    Sp('trays', SPL, 'Abba washed the ___.', 'A before y is a vowel. Just add s: <b>trays</b>.'),
    T('The babies and the boys ate cherries.', ['babies', 'boys', 'cherries'], TP, 'More than one: <b>babies, boys, cherries</b>.'),
    B('We read two stories.', BP, 'R before y: <b>stories</b>.', ['storys', 'story'], { show: sh('We read two ___.') }),
    F('Tap every word that changes y to i.', ['bunny', 'toy', 'city', 'key', 'berry'], ['bunny', 'city', 'berry'], 'Bunny, city, berry: three. Toy and key just add s.')
  ],
  big: { label: 'Abba\'s shopping list', pic: '/pics/g2-cup-p11.webp', alt: 'Abba whisks pink frosting in a bowl while Hop the bunny sits on a chair beside him',
    lines: ['<b>Abba is making a list for more cupcakes.</b>', 'Fix each plural.'],
    steps: [
      F('Which words change y to i?', ['cherry', 'tray', 'berry', 'key', 'candy', 'boy'], ['cherry', 'berry', 'candy'], 'R, r, d before y: <b>cherries, berries, candies</b>.', { pay: 'All found!' }),
      B('We need cherries.', BP, 'R before y: <b>We need cherries.</b>', ['cherrys'], { from: 'We need cherrys.', to: 'We need cherries.' }),
      B('We need two trays.', BP, 'A before y: just add s. <b>We need two trays.</b>', ['traies'], { from: 'We need two traies.', to: 'We need two trays.' }),
      B('We need berries.', BP, 'R before y: <b>We need berries.</b>', ['berrys'], { from: 'We need berrys.', to: 'We need berries.' }),
      B('Put candies on top.', 'Pick a topping. Build it.', 'Any of them works: <b>Put candies on top.</b>', ['cherries', 'berries'], { to: '*', show: sh('Put ___ on top.') })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote about the zoo. What went wrong?', wrote: 'The boys fed the <b>monkies</b>.',
    opts: ['Monkey has e before y. Just add s: monkeys.', 'It should be monkeyes, with es at the end.', 'Monkeys needs a capital.'], right: 0,
    why: 'E is a vowel, so keep the y: <b>monkeys</b>.', pay: 'Monkeys!',
    fix: B('The boys fed the monkeys.', 'Fix it. Build it.', 'Keep the y: <b>The boys fed the monkeys.</b>', ['monkies'], { show: fixit('The boys fed the monkies.') }) },
  mixed: [
    P('Which noun is singular?', sh('The boys put a bun on the plates.'), ['boys', 'bun', 'plates'], 1, '<b>Bun</b> names one.'),
    P('Which one is written right?', '', ['Hop hid on sunday.', 'Hop hid on Sunday.', 'hop hid on Sunday.'], 1, 'A name and a day: <b>Hop hid on Sunday.</b>'),
    P('Which noun is abstract?', sh('Abba spoke with kindness to Zeidy.'), ['Abba', 'kindness', 'Zeidy'], 1, 'You cannot touch <b>kindness</b>. It is an idea.')
  ],
  check: [
    B('Eli drew five pennies.', BP, 'N before y: <b>pennies</b>.', ['pennys', 'pennyes'], { show: sh('Eli drew five ___.') }),
    So('Which way makes it plural?', YS, [['city', 0], ['toy', 1], ['berry', 0], ['day', 1]], 'T and r before y: cities, berries. O and a are vowels: toys, days.'),
    So('How do you make each one plural? Sort the words.', YD, [['party', 1], ['dish', 2], ['toy', 0]], 'T before y is not a vowel. <b>Parties</b>.' + ' ' + 'Dish ends in sh, not y. Add es: <b>dishes</b>.' + ' ' + 'O before y is a vowel. Just add s: <b>toys</b>.'),
    W('How do you make tray plural? Who\'s right?', sh('Abba stacked the ___.'), ['Dovid', 'Traies. Change y to i.'], ['Avi', 'Trays. A is before y, so just add s.'], 1, 'A is a vowel. Just add s: <b>trays</b>.', { c: ['Chaim', 'Trayes. Add es.'] }),
    Sp('cherries', SPL, 'Eli picked the ___.', 'R before y. Change y to i, add es: <b>cherries</b>.'),
    F(FY, ['family', 'boy', 'party', 'day'], ['family', 'party'], 'L and t before y: <b>families, parties</b>.'),
    B('We saw two turkeys.', BP, 'E before y is a vowel. Just add s: <b>turkeys</b>.', ['turkies', 'turkeyes'], { show: sh('We saw two ___.') }),
    B('Two families came for Shabbos.', BP, 'L before y: <b>families</b>.', ['familys', 'family'], { show: sh('Two ___ came for Shabbos.') }),
    T('The puppies chased the donkeys.', ['puppies', 'donkeys'], TP, 'More than one: <b>puppies, donkeys</b>.'),
    F('Tap every word that changes y to i.', ['day', 'baby', 'key', 'story'], ['baby', 'story'], 'Baby and story: two. Day and key just add s.')
  ],
  done: { say: 'I can spell plurals with y!', pic: '/pics/g2-cup-cover.webp', alt: 'Abba, Eli and Shmuli in a sunny kitchen around a plate of pink and green cupcakes',
    made: 'Abba\'s shopping list', home: 'Spell the plural of baby, toy and party. Look at the letter before y.' }
});
