/* v2/app/grammar/g2-12.js: Grammar Grade 2, Lesson 12: Possessive nouns ('s).
   SOURCE: skill and order from her grammar books (Grade 2 map row 12). Our own sentences (her rule).
   The rule taught: to show that something belongs to someone, add 's to the owner (Shmuli's spoon). The little mark is an apostrophe.
   An s that only means "more than one" gets no mark (cakes). Builds on: Lesson 8, plural nouns. Engine: gr-unit.js. Story: baking a cake for Zeidy. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var OM = ['Belongs to', 'More than one'], YN = ['Yes, an owner', 'No, more than one'];
GRU({
  id: 'gr-g2-12', code: 'GRAM.L02.12',
  skill: 'I can show who owns something with \'s.',
  builds: 'Lesson 8: plural nouns',
  alt: { "Shmuli's spoon.": ["Eli's spoon."] },
  photos: [['/pics/g1-cake-p2.webp', 'Shmuli stirs the batter while Abba slides a cake pan into the oven'], ['/pics/g1-cake-p8.webp', 'Zeidy holds up a piece of the flat cake while he, Shmuli and Abba laugh'], ['/pics/g1-cake-p7.webp', 'Zeidy opens the bakery door with his arms wide and a big smile']],
  hook: { label: 'Whose is it?', title: 'Whose spoon is it?',
    pic: '/pics/g1-cake-p2.webp', alt: 'Shmuli stirs the batter with a wooden spoon while Abba slides a cake pan into the oven',
    lines: ["This is <b>Shmuli's</b> spoon.", "The <b>'s</b> means it belongs to Shmuli.", 'Today: how to show who owns it.'] },
  hookb: P("Which shows the spoon is Shmuli's?", '', ["Shmuli's spoon", 'Shmulis spoon'], 0, "The <b>'s</b> shows the spoon belongs to Shmuli.", { pay: 'You spotted the little mark!' }),
  warm: [
    T('Abba put the cake in the oven.', ['Abba', 'cake', 'oven'], 'Tap the three nouns.', 'Nouns: <b>Abba, cake, oven</b>.'),
    P('Which is spelled right?', '', ['two dishes', 'two dishs'], 0, '<b>dish</b> ends in sh. Add -es: <b>dishes</b>.')
  ],
  teach: [
    { label: 'belongs to', title: "Add <em>'s</em> to show who owns it.", text: "Shmuli's spoon is in the bowl.",
      steps: [["Whose spoon? <b>Shmuli's</b>.", [0], 'hA'], ["The <b>'s</b> says: it belongs to Shmuli.", [0], 'hC'], ['The thing he owns comes next: <b>spoon</b>.', [1], 'hB']],
      end: "Owner + 's, then the thing he owns." },
    { label: 'the mark', title: 'The little mark goes up <em>high</em>.', text: "Abba's oven is very hot.",
      steps: [["<b>Abba</b> + <b>'s</b> = <b>Abba's</b>.", [0], 'hA'], ['The little mark is an <b>apostrophe</b>.', [0], 'hC'], ['Write the mark up high, then the s.', []]],
      end: 'The apostrophe goes up high, before the s.' },
    { label: 'not every s', title: 'Not every <em>s</em> gets a mark.', text: "Zeidy's cakes are on the table.",
      steps: [["<b>Zeidy's</b>: the cakes belong to Zeidy. A mark!", [0], 'hA'], ['<b>cakes</b>: just more than one. No mark!', [1], 'hB'], ["Owner? Add 's. More than one? Just s.", []]],
      end: "Belongs to: 's. More than one: just s." }
  ],
  we: [
    So('Sort: belongs to, or more than one?', OM, [["Eli's", 0], ['eggs', 1], ["Abba's", 0], ['cakes', 1]], "Owners: <b>Eli's, Abba's</b>. More than one: <b>eggs, cakes</b>.", { hint: 'Look for the little mark.' }),
    P('Which is right?', 'The hat belongs to Dovid.', ["Dovid's hat", 'Dovids hat', "Dovid hat's"], 0, "Owner + 's: <b>Dovid's hat</b>.", { hint: 'Who owns the hat?' }),
    T("Eli's cat sat on Zeidy's chair.", ["Eli's", "Zeidy's"], 'Tap the two words that show an owner.', "Owners: <b>Eli's, Zeidy's</b>.", { hint: 'Look for the little mark.' }),
    W('Two of them. Who\'s right?', 'the bowl that belongs to Abba', ['Avi', 'Abbas bowl'], ['Chaim', "Abba's bowl"], 1, "The bowl belongs to Abba: <b>Abba's</b>, with the mark.", { hint: 'Do you see the little mark?', pay: 'Chaim used the mark!' })
  ],
  levels: ['Level 1: owner or more than one?', 'Level 2: find the owner', 'Level 3: write it right'],
  L1: [
    So('Sort: belongs to, or more than one?', OM, [["Hop's", 0], ['spoons', 1], ["Zeidy's", 0], ['pans', 1]], "Owners: <b>Hop's, Zeidy's</b>."),
    So('Sort: belongs to, or more than one?', OM, [["Chaim's", 0], ['bowls', 1], ["Avi's", 0], ['cups', 1]], "Owners: <b>Chaim's, Avi's</b>."),
    P('Does the s show an owner?', "<b>Hop's</b> carrot", YN, 0, "The carrot belongs to Hop: <b>Hop's</b>."),
    P('Does the s show an owner?', 'two <b>carrots</b>', YN, 1, '<b>carrots</b>: just more than one. No mark.'),
    P('Does the s show an owner?', "<b>Shmuli's</b> apron", YN, 0, "The apron belongs to Shmuli: <b>Shmuli's</b>."),
    P('Does the s show an owner?', 'the <b>eggs</b>', YN, 1, '<b>eggs</b>: just more than one. No mark.')
  ],
  L2: [
    T("Shmuli's cake fell on Abba's table.", ["Shmuli's", "Abba's"], 'Tap the two words that show an owner.', "Owners: <b>Shmuli's, Abba's</b>."),
    T("Hop jumped on Zeidy's hat and Eli's bag.", ["Zeidy's", "Eli's"], 'Tap the two words that show an owner.', "Owners: <b>Zeidy's, Eli's</b>."),
    T("Dovid's coat is on Naftali's chair.", ["Dovid's", "Naftali's"], 'Tap the two words that show an owner.', "Owners: <b>Dovid's, Naftali's</b>."),
    P('Which shows who owns it?', '', ["the rebbe's book", 'the rebbes book'], 0, "The book belongs to the rebbe: <b>rebbe's</b>."),
    P('Which is right?', 'The pan belongs to Abba.', ["Abba's pan", 'Abbas pan'], 0, "Owner + 's: <b>Abba's pan</b>."),
    P('Which word needs a mark?', '<b>Elis cake fell.</b>', ['Elis', 'cake', 'fell'], 0, "The cake belongs to Eli: <b>Eli's</b>.")
  ],
  L3: [
    B("This is Shmuli's spoon.", 'Build it. Pick the right tile.', "The spoon belongs to Shmuli: <b>Shmuli's</b>.", ['Shmulis'], { show: S('This is ___ spoon. (It belongs to Shmuli.)') }),
    B("Zeidy's cake is big.", 'Build it. Pick the right tile.', "The cake belongs to Zeidy: <b>Zeidy's</b>.", ['Zeidys'], { show: S('___ cake is big. (It belongs to Zeidy.)') }),
    B("Hop sat on Abba's hat.", 'Build it. Pick the right tile.', "The hat belongs to Abba: <b>Abba's</b>.", ['Abbas'], { show: S('Hop sat on ___ hat. (It belongs to Abba.)') }),
    B("Eli washed Avi's cup.", 'Build it. Pick the right tile.', "The cup belongs to Avi: <b>Avi's</b>.", ['Avis'], { show: S('Eli washed ___ cup. (It belongs to Avi.)') }),
    P('Which is right?', 'The apron belongs to Chaim.', ["Chaim's apron", 'Chaims apron', "Chaim apron's"], 0, "Owner + 's: <b>Chaim's apron</b>."),
    P('Which word needs a mark?', '<b>We ate Zeidys cake.</b>', ['We', 'Zeidys', 'cake'], 1, "The cake belongs to Zeidy: <b>Zeidy's</b>.")
  ],
  big: { label: 'Fix the bakery labels', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a piece of the flat cake while he, Shmuli and Abba laugh',
    lines: ["<b>Shmuli's labels:</b>", 'Abbas pan. Zeidys plate. Hops sack.'],
    steps: [
      T('Abbas pan. Zeidys plate. Hops sack.', ['Abbas', 'Zeidys', 'Hops'], 'Three owners need a mark. Tap them.', "They need 's: <b>Abba's, Zeidy's, Hop's</b>.", { pay: 'You found all three!' }),
      B("Abba's pan.", 'Fix it. Build it right.', "The pan belongs to Abba: <b>Abba's</b>.", ['Abbas'], { from: 'Abbas pan.', to: "Abba's pan." }),
      B("Zeidy's plate.", 'Fix it. Build it right.', "The plate belongs to Zeidy: <b>Zeidy's</b>.", ['Zeidys'], { from: 'Zeidys plate.', to: "Zeidy's plate." }),
      B("Hop's sack.", 'Fix it. Build it right.', "The sack belongs to Hop: <b>Hop's</b>.", ['Hops'], { from: 'Hops sack.', to: "Hop's sack." }),
      B("Shmuli's spoon.", 'Add one more label.', "Pick a boy. Add 's to his name.", ["Eli's", 'Shmulis'], { to: '*', show: S('Label the spoon: Shmuli or Eli owns it.') })
    ] },
  oops: { who: 'Naftali', say: 'Naftali added a mark. What went wrong?', wrote: "Naftali wrote: <b>Abba baked two cake's.</b>",
    opts: ['Two cakes is just more than one. No mark.', 'He needs two marks.', 'He should write two cake.'], right: 0,
    why: '<b>cakes</b> just means more than one. Nobody owns anything here. No mark.', pay: 'More than one: no mark!',
    fix: B('Abba baked two cakes.', 'Fix it. Build it right.', 'More than one: just s. <b>cakes</b>.', ["cake's"]) },
  mixed: [
    T('The class saw a flock of geese.', ['class', 'flock'], 'Tap the two collective nouns.', 'Groups: <b>class, flock</b>.'),
    P('Which is spelled right?', '', ['two benches', 'two benchs'], 0, '<b>bench</b> ends in ch. Add -es: <b>benches</b>.'),
    So('Sort: statement or question?', ['Statement', 'Question'], [['Is the cake done?', 1], ['The oven is hot.', 0], ['Can I help?', 1], ['Hop ate it.', 0]], 'Questions: <b>Is the cake done? Can I help?</b>'),
    P('Which is written right?', '', ['We bake on friday.', 'We bake on Friday.'], 1, 'A day of the week gets a capital: <b>Friday</b>.')
  ],
  check: [
    So('Sort: belongs to, or more than one?', OM, [["Naftali's", 0], ['hats', 1], ["Abba's", 0], ['plates', 1]], "Owners: <b>Naftali's, Abba's</b>."),
    P('Which is right?', 'The bowl belongs to Eli.', ["Eli's bowl", 'Elis bowl', "Eli bowl's"], 0, "Owner + 's: <b>Eli's bowl</b>."),
    P('Which is right?', 'The book belongs to the rebbe.', ['the rebbes book', "the rebbe's book"], 1, "Owner + 's: <b>the rebbe's book</b>."),
    T("Chaim's hat fell on Dovid's bag.", ["Chaim's", "Dovid's"], 'Tap the two words that show an owner.', "Owners: <b>Chaim's, Dovid's</b>."),
    P('Which word needs a mark?', '<b>Avis cup is red.</b>', ['Avis', 'cup', 'red'], 0, "The cup belongs to Avi: <b>Avi's</b>."),
    W('Two of them. Who\'s right?', 'Abba baked two ___.', ['Dovid', "cake's"], ['Eli', 'cakes'], 1, 'More than one, no owner: <b>cakes</b>. No mark.'),
    B("We ate Zeidy's cake.", 'Build it. Pick the right tile.', "The cake belongs to Zeidy: <b>Zeidy's</b>.", ['Zeidys'], { show: S('We ate ___ cake. (It belongs to Zeidy.)') }),
    P('Does the s show an owner?', 'three <b>eggs</b>', YN, 1, '<b>eggs</b>: just more than one. No mark.'),
    P('Does the s show an owner?', "<b>Chaim's</b> coat", YN, 0, "The coat belongs to Chaim: <b>Chaim's</b>."),
    T("Hop sat in Abba's hat and Eli's shoe.", ["Abba's", "Eli's"], 'Tap the two words that show an owner.', "Owners: <b>Abba's, Eli's</b>."),
    B("Shmuli held Abba's pan.", 'Build it. Pick the right tile.', "The pan belongs to Abba: <b>Abba's</b>.", ['Abbas'], { show: S('Shmuli held ___ pan. (It belongs to Abba.)') }),
    P('Which word needs a mark?', '<b>Hop ate Shmulis carrot.</b>', ['Hop', 'Shmulis', 'carrot'], 1, "The carrot belongs to Shmuli: <b>Shmuli's</b>.")
  ],
  done: { say: "I can show who owns it with 's!", pic: '/pics/g1-cake-p7.webp', alt: 'Zeidy opens the bakery door with his arms wide and a big smile',
    made: 'The bakery labels you fixed', home: "find three things at home. Say whose they are: Abba's chair." }
});
