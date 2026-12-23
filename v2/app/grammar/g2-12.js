/* v2/app/grammar/g2-12.js: Grammar Level 2, Lesson 12: Possessive nouns ('s).
   SOURCE: skill and order from her grammar books (Grade 2 map row 12). Our own sentences (her rule).
   The rule taught: to show that something belongs to someone, add 's to the owner (Shmuli's spoon). The little mark is an apostrophe.
   An s that only means "more than one" gets no mark (cakes). Builds on: Lesson 8, plural nouns. Engine: gr-unit.js. Story: baking a cake for Zeidy.
   Owners are names AND small words (the baker, the cat, the cook), and names also stand before plain plurals (Avi sees two cups), so neither a capital nor a name gives the answer (GRAM-G2-B-FIX review).
   Most items show the words WITHOUT the mark and ask which need it, so he decides by meaning (an owner, or more than one), never by spotting the mark. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var OM = ['Needs an apostrophe (an owner)', 'No apostrophe (more than one)'];   /* rule 12: no 2-choice 'Does the s need an apostrophe?': he taps every owner word in a line that also has plain plurals */
GRU({
  id: 'gr-g2-12', code: 'GRAM.L02.12',
  skill: 'I can show who owns something with \'s.',
  builds: 'Lesson 8: plural nouns',
  alt: { "Shmuli's spoon.": ["Eli's spoon."] },
  photos: [['/pics/g1-cake-p2.webp', 'Shmuli stirs the batter while Abba slides a cake pan into the oven'], ['/pics/g1-cake-p8.webp', 'Zeidy holds up a piece of the flat cake while he, Shmuli and Abba laugh'], ['/pics/g1-cake-p7.webp', 'Zeidy opens the bakery door with his arms wide and a big smile']],
  hook: { label: 'Whose is it?', title: 'Whose is it?',
    pic: '/pics/g1-cake-p2.webp', alt: 'Shmuli stirs the batter with a wooden spoon while Abba slides a cake pan into the oven',
    pair: [{ text: 'This is <b>Shmuli\'s</b> spoon.' }, { text: 'Here are two <b>spoons</b>.' }], point: 'The \'s shows who owns it. Just more than one: only s.',
    lines: ["This is <b>Shmuli's</b> spoon.", "The <b>'s</b> means it belongs to Shmuli.", 'Today: how to show who owns it.'] },
  hookb: P('Whose spoon is it?', "<b>Shmuli's spoon</b>", ['It belongs to Shmuli.', 'There are many Shmulis.', 'Shmuli wants a spoon.'], 0, "The <b>'s</b> shows the spoon belongs to Shmuli.", { pay: "You read the 's!" }),
  warm: [
    T('Abba put the cake in the oven.', ['Abba', 'cake', 'oven'], 'Tap the three nouns.', 'Nouns: <b>Abba, cake, oven</b>.'),
    GR.spell('dishes', 'Spell the word for more than one.', 'Eli dried the ___.', '<b>Dish</b> ends in sh. Add -es: <b>dishes</b>.')
  ],
  teach: [
    { label: 'belongs to', title: "Add <em>'s</em> to show who owns it.", text: "Shmuli's spoon is in the bowl.",
      steps: [["Whose spoon? <b>Shmuli's</b>.", [0], 'hA'], ["This little sign <b>'</b> is an <b>apostrophe</b>. After it comes <b>s</b>.", [0], 'hD'], ["The <b>'s</b> says: it belongs to Shmuli.", [0], 'hD'], ['The thing he owns comes next: <b>spoon</b>.', [1], 'hB']],
      end: "One owner: add 's, then the thing he owns." },
    { label: 'the apostrophe', title: 'The apostrophe goes up <em>high</em>.', text: "Abba's oven is very hot.",
      steps: [["<b>Abba</b> + <b>'s</b> = <b>Abba's</b>.", [0], 'hA'], ['It sits up high, at the top of the letters.', [0], 'hB'], ['Write the apostrophe up high, then the s.', []]],
      end: 'The apostrophe goes up high, before the s.' },
    { label: 'not every s', title: 'Not every <em>s</em> gets an apostrophe.', text: "Zeidy's cakes are on the table.",
      steps: [["<b>Zeidy's</b>: the cakes belong to Zeidy. An apostrophe!", [0], 'hA'], ['<b>Cakes</b>: just more than one. No apostrophe!', [1], 'hB'], ["Owner? Add 's. More than one? Just s.", []]],
      end: "Belongs to: 's. More than one: just s." }
  ],
  we: [
    So('Which need an apostrophe? Sort.', OM, [['Elis hat', 0], ['the eggs', 1], ['the dogs bone', 0], ['three cakes', 1]], "Owners: <b>Eli's hat, the dog's bone</b>. More than one: <b>eggs, cakes</b>.", { hint: 'Does someone own the next thing?' }),
    P('Which is right?', 'The hat belongs to Dovid.', ['Dovids hat', "Dovid's hat", "Dovid hat's"], 1, "Owner + 's: <b>Dovid's hat</b>.", { hint: 'Who owns the hat?' }),
    T('The bakers cat sat on Zeidys two chairs.', ['bakers', 'Zeidys'], 'Tap the two words that need an apostrophe.', "Owners: <b>the baker's</b> cat, <b>Zeidy's</b> chairs. <b>chairs</b> is just more than one.", { hint: 'Who owns something?' }),
    W('Two of them. Who\'s right?', 'the bowl that belongs to Abba', ['Avi', 'Abbas bowl'], ['Chaim', "Abba's bowl"], 1, "The bowl belongs to Abba: <b>Abba's</b>, with the apostrophe.", { hint: 'Do you see the apostrophe?', pay: 'Chaim used the apostrophe!' })
  ],
  levels: ['Level 1: owner or more than one?', 'Level 2: find the owner', 'Level 3: write it right'],
  L1: [
    So('Which need an apostrophe? Sort.', OM, [['the bakers apron', 0], ['Avi sees two cups', 1], ['Avis cup', 0], ['the pans', 1]], "Owners: <b>the baker's apron, Avi's cup</b>. More than one: <b>cups, pans</b>."),
    So('Which need an apostrophe? Sort.', OM, [['a boys coat', 0], ['the bowls', 1], ['the cats bowl', 0], ['Chaim sees six cups', 1]], "Owners: <b>a boy's coat, the cat's bowl</b>. More than one: <b>bowls, cups</b>."),
    T('Hops carrots are in the cats bowl.', ['Hops', 'cats'], "Tap every owner. Each needs 's.", "The carrots belong to Hop. The bowl belongs to the cat: <b>Hop's</b>, <b>cat's</b>. <b>carrots</b> is just more than one."),
    T('The bakers eggs and Avis plums are on the table.', ['bakers', 'Avis'], "Tap every owner. Each needs 's.", "The eggs belong to the baker, the plums to Avi: <b>baker's</b>, <b>Avi's</b>. <b>eggs</b> and <b>plums</b> are just more than one."),
    T('The boys ate the cooks cakes and Elis buns.', ['cooks', 'Elis'], "Tap every owner. Each needs 's.", "The cakes belong to the cook, the buns to Eli: <b>cook's</b>, <b>Eli's</b>. <b>boys</b>, <b>cakes</b> and <b>buns</b> are just more than one."),
    T('The boys ate Abbas peaches and the cooks pears.', ['Abbas', 'cooks'], "Tap every owner. Each needs 's.", "The peaches belong to Abba, the pears to the cook: <b>Abba's</b>, <b>cook's</b>. <b>boys</b>, <b>peaches</b> and <b>pears</b> are just more than one.")
  ],
  L2: [
    T('The cats tail is on Abbas plates.', ['cats', 'Abbas'], 'Tap the two words that need an apostrophe.', "Owners: <b>the cat's</b> tail, <b>Abba's</b> plates. <b>plates</b> is just more than one."),
    T('Hop sat on the bakers bags by Zeidys chair.', ['bakers', 'Zeidys'], "Tap every owner. Each needs 's.", "The bags belong to the baker, the chair to Zeidy: <b>baker's</b>, <b>Zeidy's</b>. <b>bags</b> is just more than one."),
    T('Dovids coats are on the rebbes chair.', ['Dovids', 'rebbes'], 'Tap the two words that need an apostrophe.', "Owners: <b>Dovid's</b> coats, <b>the rebbe's</b> chair. <b>coats</b> is just more than one."),
    P('Which shows who owns it?', '', ['the bakers hat', "the baker hat's", "the baker's hat"], 2, "The hat belongs to the baker: <b>baker's</b>."),
    P('Which is right?', 'The pans belong to Abba.', ["Abba's pans", "Abbas pan's", 'Abbas pans'], 0, "The owner gets 's. The pans are just more than one: <b>Abba's pans</b>."),
    P('Which word needs an apostrophe?', '<b>The cats bowls fell.</b>', ['bowls', 'cats', 'fell'], 1, "The bowls belong to the cat: <b>cat's</b>. <b>bowls</b> is just more than one.")
  ],
  L3: [
    B("This is Shmuli's spoon.", 'Build it. Pick the right tile.', "The spoon belongs to Shmuli: <b>Shmuli's</b>.", ['Shmulis'], { show: S('This is ___ spoon. (It belongs to Shmuli.)') }),
    B("Zeidy's cakes are big.", 'Build it. Pick the right tiles.', "The cakes belong to Zeidy: <b>Zeidy's cakes</b>.", ['Zeidys', "cake's"], { show: S('___ ___ are big. (Zeidy owns two cakes.)') }),
    B("Hop sat on Abba's hat.", 'Build it. Pick the right tile.', "The hat belongs to Abba: <b>Abba's</b>.", ['Abbas'], { show: S('Hop sat on ___ hat. (It belongs to Abba.)') }),
    B("Eli washed Avi's cups.", 'Build it. Pick the right tiles.', "The cups belong to Avi: <b>Avi's cups</b>.", ['Avis', "cup's"], { show: S('Eli washed ___ ___. (Avi owns the cups.)') }),
    P('Which is right?', 'The apron belongs to Chaim.', ['Chaims apron', "Chaim apron's", "Chaim's apron"], 2, "Owner + 's: <b>Chaim's apron</b>."),
    P('Which word needs an apostrophe?', '<b>We ate Zeidys cakes.</b>', ['We', 'Zeidys', 'cakes'], 1, "The cakes belong to Zeidy: <b>Zeidy's</b>.")
  ],
  big: { label: 'Fix the bakery labels', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a piece of the flat cake while he, Shmuli and Abba laugh',
    lines: ["<b>Shmuli's labels:</b>", 'Abbas pans. Zeidys plates. Hops sack.'],
    steps: [
      T('Abbas pans. Zeidys plates. Hops sack.', ['Abbas', 'Zeidys', 'Hops'], 'Three owners need an apostrophe. Tap them.', "They need 's: <b>Abba's, Zeidy's, Hop's</b>. <b>pans</b> and <b>plates</b> are just more than one.", { pay: 'You found all three!' }),
      B("Abba's pans.", 'Fix it. Build it right.', "The pans belong to Abba: <b>Abba's pans</b>.", ['Abbas', "pan's"], { from: 'Abbas pans.', to: "Abba's pans." }),
      B("Zeidy's plates.", 'Fix it. Build it right.', "The plates belong to Zeidy: <b>Zeidy's plates</b>.", ['Zeidys', "plate's"], { from: 'Zeidys plates.', to: "Zeidy's plates." }),
      B("Hop's sack.", 'Fix it. Build it right.', "The sack belongs to Hop: <b>Hop's</b>.", ['Hops'], { from: 'Hops sack.', to: "Hop's sack." }),
      B("Shmuli's spoon.", 'Add one more label.', "Pick a boy. Add 's to his name.", ["Eli's", 'Shmulis'], { to: '*', show: S('Label the spoon: Shmuli or Eli owns it.') })
    ] },
  oops: { who: 'Naftali', say: 'Naftali added an apostrophe. What went wrong?', wrote: "Naftali wrote: <b>Abba baked two cake's.</b>",
    opts: ['He needs two apostrophes.', 'Two cakes is just more than one. No apostrophe.', 'He should write two cake.'], right: 1,
    why: '<b>Cakes</b> just means more than one. Nobody owns anything here. No apostrophe.', pay: 'More than one: no apostrophe!',
    fix: B('Abba baked two cakes.', 'Fix it. Build it right.', 'More than one: just s. <b>cakes</b>.', ["cake's"]) },
  mixed: [
    T('The class saw a flock of geese.', ['class', 'flock'], 'Tap the two collective nouns.', 'Groups: <b>class, flock</b>.'),
    GR.spell('benches', 'Spell the word for more than one.', 'The boys sat on the ___.', '<b>Bench</b> ends in ch. Add -es: <b>benches</b>.'),
    So('Sort: telling or asking?', ['Statement', 'Question'], [['is the cake done', 1], ['the oven is hot', 0], ['can I help', 1], ['Hop ate it', 0]], 'Questions ask: <b>Is the cake done? Can I help?</b>')
  ],
  check: [
    So('Which need an apostrophe? Sort.', OM, [['the dogs tail', 0], ['Naftali sees five plates', 1], ['Naftalis plate', 0], ['the hats', 1]], "Owners: <b>the dog's tail, Naftali's plate</b>. More than one: <b>plates, hats</b>."),
    P('Which is right?', 'The bowl belongs to Eli.', ['Elis bowl', "Eli's bowl", "Eli bowl's"], 1, "Owner + 's: <b>Eli's bowl</b>."),
    P('Which is right?', 'The book belongs to the rebbe.', ['the rebbes book', "the rebbe's book", "the rebbe book's"], 1, "Owner + 's: <b>the rebbe's book</b>."),
    T('The bakers hat fell on Chaims bags.', ['bakers', 'Chaims'], 'Tap the two words that need an apostrophe.', "Owners: <b>the baker's</b> hat, <b>Chaim's</b> bags. <b>bags</b> is just more than one."),
    P('Which word needs an apostrophe?', '<b>The cooks cups are red.</b>', ['cooks', 'cups', 'red'], 0, "The cups belong to the cook: <b>cook's</b>. <b>cups</b> is just more than one."),
    W('Two of them. Who\'s right?', 'Abba baked two ___.', ['Dovid', "cake's"], ['Eli', 'cakes'], 1, 'More than one, no owner: <b>cakes</b>. No apostrophe.', { c: ['Avi', 'cake'] }),
    B("We ate Zeidy's cake.", 'Build it. Pick the right tile.', "The cake belongs to Zeidy: <b>Zeidy's</b>.", ['Zeidys'], { show: S('We ate ___ cake. (It belongs to Zeidy.)') }),
    T('Avi ate the cooks eggs and Chaims nuts.', ['cooks', 'Chaims'], "Tap every owner. Each needs 's.", "The eggs belong to the cook, the nuts to Chaim: <b>cook's</b>, <b>Chaim's</b>. <b>eggs</b> and <b>nuts</b> are just more than one."),
    T('Avis hat is on Zeidys chair.', ['Avis', 'Zeidys'], "Tap every owner. Each needs 's.", "The hat belongs to Avi, the chair to Zeidy: <b>Avi's</b>, <b>Zeidy's</b>."),
    T('Hop sat in the dogs hat and Elis shoes.', ['dogs', 'Elis'], 'Tap the two words that need an apostrophe.', "Owners: <b>the dog's</b> hat, <b>Eli's</b> shoes. <b>shoes</b> is just more than one."),
    B("Shmuli held Abba's pans.", 'Build it. Pick the right tiles.', "The pans belong to Abba: <b>Abba's pans</b>.", ['Abbas', "pan's"], { show: S('Shmuli held ___ ___. (Abba owns the pans.)') }),
    P('Which word needs an apostrophe?', '<b>Hop ate Shmulis carrots.</b>', ['Hop', 'carrots', 'Shmulis'], 2, "The carrots belong to Shmuli: <b>Shmuli's</b>.")
  ],
  done: { say: "I can show who owns it with 's!", pic: '/pics/g1-cake-p7.webp', alt: 'Zeidy opens the bakery door with his arms wide and a big smile',
    made: 'The bakery labels you fixed', home: "Find three things at home. Say whose they are: Abba's chair." }
});
