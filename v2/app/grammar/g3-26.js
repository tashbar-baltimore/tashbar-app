/* v2/app/grammar/g3-26.js: Grammar Level 3, Lesson 26: Singular possessive nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 31, Singular possessive nouns). Our own sentences.
   The rule taught: one owner: add 's to the owner word (Zeidy's barn, the donkey's mouth). Write the owner, then 's, then the thing.
   A plain s that only means "more than one" gets no apostrophe (cards, boots). New past Level 2, Lesson 12: owners that are common nouns
   (the donkey's, the farmer's), reading what 's tells you, and fixing a note.
   Break-tested (5 words that could break the rule): owners that end in s (Chris's or Chris', the bus's) are written two ways, so no owner
   word ends in s; its (no apostrophe) is a pronoun: never shown; "Hop's" can also mean "Hop is", so the one Hop's ask says what the 's tells
   you about ears (Hop is ears makes no sense) and offers "Hop is soft" as the wrong meaning; boy's / boys' are both right English, so every
   common-noun owner is pinned "(one donkey)", "One boy has ..."; a name is one owner, so "Pitas'" is wrong for Pita.
   Two-right test (every item): each wrong choice put in the sentence is a misspelling for one owner (Zeidys, Zeidys'), or a plain plural
   that cannot own (donkeys pen); every tap line has 2 owners and a plain plural decoy (boots, plums, cows, sheds).
   Builds on: Level 3, Lesson 18 (singular and plural nouns). Engine: gr-unit.js. Story: The Blue Clues (g2-clue pages). Seat 3L2. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var NM = 'Tap every word that needs \'s.', BW = 'Build it. Show the owner.';
GRU({
  id: 'gr-g3-26', code: 'GRAM.L03.20', game: { game: 'switch-yard', skill: 'GRAM.L03.20' },
  alt: {},
  skill: 'I can add \'s to show one owner.',
  builds: 'Level 3, Lesson 18: singular and plural nouns',
  photos: [['/pics/g2-clue-c1p4.webp', 'At the donkey pen, Pita chews a blue card while Eli points and Shmuli gasps'], ['/pics/g2-clue-c2p1.webp', 'Shmuli tugs a soggy blue card from Pita\'s mouth at the pen fence while Eli holds his nose'], ['/pics/g2-clue-c3p4.webp', 'Pita sits in a shiny blue wagon full of fruit while Shmuli and Eli pull the rope and Zeidy laughs']],
  hook: { label: 'The blue clues', title: 'Whose card?',
    pic: '/pics/g2-clue-cover.webp', alt: 'On Zeidy\'s farm, Shmuli and Eli run with blue cards while Pita the donkey holds a blue card in his mouth',
    pair: [{ text: 'Pita has a card.' }, { text: '<b>Pita\'s</b> card is wet.' }], point: 'Pita has the card. Add an apostrophe and s: Pita\'s card.',
    lines: ['<b>Pita has a card.</b>', 'Whose card is it?', 'Today: add \'s to show one owner.'] },
  hookb: P('Which one means the card Pita has?', '', ['Pitas card', 'Pita\'s card', 'Pitas\' card'], 1, 'One owner, Pita: add \'s. <b>Pita\'s card</b>.', { pay: 'Pita\'s card!' }),
  warm: [
    P('Which word means more than one?', sh('Eli found a card by the sheds.'), ['card', 'sheds', 'Eli'], 1, '<b>Sheds</b> ends in s. It means more than one shed.'),
    P('Which is the plural of barn?', '', ['barnes', 'barn\'s', 'barns'], 2, 'Barn just adds s: <b>barns</b>. More than one barn.')
  ],
  teach: [
    { label: 'one owner', title: 'One owner: add <em>\'s</em>.', text: 'The donkey\'s mouth is full.',
      steps: [['What is it? A mouth.', [2], 'hA'], ['Who has it? One donkey. Add \'s: donkey\'s.', [1], 'hB'], ['This small sign \' is an apostrophe.', [1], 'hB']],
      end: 'One owner: add an apostrophe and s.' },
    { label: 'say it short', title: 'Owner, <em>\'s</em>, thing.', vs: 'The wagon that Zeidy owns is new.', text: 'Zeidy\'s wagon is new.',
      steps: [['Zeidy owns the wagon.', [0], 'hA'], ['Write the owner, then \'s, then the thing.', [1], 'hB']],
      end: 'The wagon Zeidy owns is Zeidy\'s wagon.' },
    { label: 'apostrophe or no apostrophe', title: 'Not every <em>s</em> gets an apostrophe.', text: 'Pita\'s cards are wet.',
      steps: [['Pita has them. Pita\'s gets the apostrophe.', [0], 'hA'], ['Cards means more than one card. No apostrophe.', [1], 'hD']],
      end: 'The apostrophe is for an owner. A plain s means more than one.' }
  ],
  we: [
    P('Which one shows the hat Eli has?', '', ['Elis hat', 'Eli\'s hat', 'Elis\' hat'], 1, 'One owner, Eli: add \'s. <b>Eli\'s hat</b>.', { hint: 'Who owns it? Put \'s on him.' }),
    W('How do you write it? Who\'s right?', sh('The rope belongs to Zeidy.'), ['Avi', 'Zeidys rope. The s shows he owns it.'], ['Dovid', 'Zeidy\'s rope. One owner gets \'s.'], 1, 'One owner, Zeidy: <b>Zeidy\'s rope</b>. Avi left out the apostrophe. Chaim put the apostrophe after the s.', { c: ['Chaim', 'Zeidys\' rope. The apostrophe goes last.'], hint: 'How many owners? One.', pay: 'Dovid is right!' }),
    T('Eli put two plums in Zeidys cup by Pitas pen.', ['Zeidys', 'Pitas'], NM, 'Zeidy owns the cup. Pita owns the pen: <b>Zeidy\'s</b>, <b>Pita\'s</b>. Plums is more than one: no apostrophe.', { hint: 'Find the owners. Plums owns nothing.' }),
    B('Eli\'s boots are muddy.', BW, 'Eli owns the boots: <b>Eli\'s boots</b>.', ['Elis'], { show: sh('The boots belong to Eli. They are muddy.'), hint: 'Start with the owner.' })
  ],
  levels: ['Level 1: pick the owner', 'Level 2: find and fix', 'Level 3: build it'],
  L1: [
    P('Which one shows the cup Zeidy has?', '', ['Zeidy\'s cup', 'Zeidys cup', 'Zeidys\' cup'], 0, 'One owner, Zeidy: <b>Zeidy\'s cup</b>.'),
    P('Which word needs \'s?', sh('Shmuli wore Elis boots in the mud.'), ['Shmuli', 'Elis', 'boots'], 1, 'Eli owns the boots: <b>Eli\'s boots</b>. Boots is more than one: no apostrophe.'),
    P('One donkey has a pen. Which is right?', '', ['the donkeys pen', 'the donkey\'s pen', 'the donkeys\' pen'], 1, 'One donkey: add \'s. <b>the donkey\'s pen</b>.'),
    P('Which word needs \'s? (one farmer)', sh('The farmers dog ran past three barns.'), ['farmers', 'dog', 'barns'], 0, 'One farmer owns the dog: <b>farmer\'s</b>. Barns is just more than one.'),
    P('What does the \'s in Hop\'s tell you?', sh('Hop\'s ears are soft.'), ['Hop owns the ears.', 'There are two Hops.', 'Hop is soft.'], 0, 'The \'s shows an owner: Hop has the ears.'),
    P('One boy has a hat. Which is right?', '', ['the boys\' hat', 'the boys hat', 'the boy\'s hat'], 2, 'One boy: add \'s. <b>the boy\'s hat</b>.')
  ],
  L2: [
    T('Abba put Elis plate on Zeidys table.', ['Elis', 'Zeidys'], NM, 'Eli owns the plate. Zeidy owns the table: <b>Eli\'s</b>, <b>Zeidy\'s</b>.'),
    P('Which word fits? (one donkey)', sh('The ___ tail swished.'), ['donkeys', 'donkey\'s', 'donkeys\''], 1, 'One donkey has the tail: <b>donkey\'s</b>.'),
    T('Two cats sat on Shmulis bed by Avis desk.', ['Shmulis', 'Avis'], NM, 'Shmuli owns the bed. Avi owns the desk: <b>Shmuli\'s</b>, <b>Avi\'s</b>. Cats is more than one.'),
    W('How do you write it? Who\'s right?', sh('The ball belongs to Naftali.'), ['Chaim', 'Naftalis ball. The s shows he owns it.'], ['Eli', 'Naftali\'s ball. An owner gets \'s.'], 1, 'One owner: <b>Naftali\'s ball</b>. Chaim left out the apostrophe. Avi put it after the s.', { c: ['Avi', 'Naftalis\' ball. The apostrophe goes last.'] }),
    P('Which word fits? (one tree)', sh('We sat under the ___ branches.'), ['trees', 'tree\'s', 'trees\''], 1, 'One tree has the branches: <b>tree\'s</b>.'),
    P('Which one is right?', '', ['Pita\'s pen is muddy.', 'Pitas pen is muddy.', 'Pitas\' pen is muddy.'], 0, 'One owner, Pita: <b>Pita\'s pen</b>.')
  ],
  L3: [
    B('Zeidy\'s barn is red.', BW, 'Zeidy owns the barn: <b>Zeidy\'s barn</b>.', ['Zeidys'], { show: sh('The barn belongs to Zeidy. It is red.') }),
    B('The bunny\'s nose is pink.', BW, 'One bunny has the nose: <b>the bunny\'s nose</b>.', ['bunnys'], { show: sh('One bunny has a nose. It is pink.') }),
    P('How many words need \'s?', sh('Avis cup, two plums, Zeidys rope, Elis hat, three cards'), ['1 word', '2 words', '3 words'], 2, 'Avi, Zeidy and Eli are owners: <b>Avi\'s</b>, <b>Zeidy\'s</b>, <b>Eli\'s</b>. Plums and cards are more than one.'),
    B('Hop sat in Eli\'s lap.', BW, 'Eli owns the lap: <b>Eli\'s lap</b>.', ['Elis'], { show: sh('The lap belongs to Eli. Hop sat in it.') }),
    P('Which one is right?', '', ['The farmer\'s cows ate.', 'The farmers cow\'s ate.', 'The farmer\'s cow\'s ate.'], 0, 'One farmer owns the cows: <b>farmer\'s</b>. Cows is more than one: no apostrophe.'),
    T('Zeidys cows ate from Pitas pile of hay.', ['Zeidys', 'Pitas'], NM, 'Zeidy owns the cows. Pita owns the pile: <b>Zeidy\'s</b>, <b>Pita\'s</b>. Cows is more than one.')
  ],
  big: { label: 'The clue note', pic: '/pics/g2-clue-c2p3.webp', alt: 'Shmuli and Eli search a shed, an old red truck, a haystack and a pair of big muddy boots',
    lines: ['<b>Eli wrote a note about the blue clues.</b>', 'He left out the apostrophes. Fix them.'],
    steps: [
      T('Pitas mouth held a card. Shmulis hand pulled it out. We ran past Hops hole and the sheds. Zeidys barn was open!', ['Pitas', 'Shmulis', 'Hops', 'Zeidys'], 'Tap the 4 owners with no apostrophe.', '<b>Pita\'s, Shmuli\'s, Hop\'s, Zeidy\'s</b>. Sheds is more than one: no apostrophe.', { pay: 'All four!' }),
      B('Pita\'s mouth held a card.', 'Fix it. Pita has the mouth.', 'One owner: <b>Pita\'s mouth</b>.', ['Pitas'], { from: 'Pitas mouth held a card.', to: 'Pita\'s mouth held a card.' }),
      B('Shmuli\'s hand pulled it out.', 'Fix it. Shmuli has the hand.', 'One owner: <b>Shmuli\'s hand</b>.', ['Shmulis'], { from: 'Shmulis hand pulled it out.', to: 'Shmuli\'s hand pulled it out.' }),
      B('We ran past Hop\'s hole and the sheds.', 'Fix it. Hop has the hole.', 'One owner: <b>Hop\'s hole</b>. Sheds keeps its plain s.', ['Hops', 'shed\'s'], { from: 'We ran past Hops hole and the sheds.', to: 'We ran past Hop\'s hole and the sheds.' }),
      B('Zeidy\'s barn was open!', 'Fix it. Zeidy has the barn.', 'One owner: <b>Zeidy\'s barn</b>.', ['Zeidys'], { from: 'Zeidys barn was open!', to: 'Zeidy\'s barn was open!' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote about Pita. What went wrong?', wrote: '<b>Pitas</b> tail swished.',
    opts: ['Pita has the tail. Add \'s: Pita\'s.', 'Tail needs an apostrophe: tail\'s.', 'It needs es: Pitaes.'], right: 0,
    why: 'Pita is one owner. Add \'s: <b>Pita\'s tail swished.</b>', pay: 'Pita\'s tail!',
    fix: B('Pita\'s tail swished.', 'Fix it. Build it.', 'One owner: <b>Pita\'s tail</b>.', ['Pitas'], { show: fixit('Pitas tail swished.') }) },
  mixed: [
    P('Which is the plural of shelf?', '', ['shelfs', 'shelves', 'shelfes'], 1, 'Shelf ends in f. F turns to v: <b>shelves</b>.'),
    P('Where does the comma go?', sh('Baltimore Maryland'), ['After Baltimore.', 'After Maryland.', 'No comma.'], 0, 'City, comma, state: <b>Baltimore, Maryland</b>.'),
    P('Which word is a group word?', sh('A herd of cows stood by the barn.'), ['herd', 'cows', 'barn'], 0, 'A <b>herd</b> is a group of cows.')
  ],
  check: [
    P('Which one shows the wagon Zeidy has?', '', ['Zeidys wagon', 'Zeidys\' wagon', 'Zeidy\'s wagon'], 2, 'One owner: <b>Zeidy\'s wagon</b>.'),
    T('Avi took Elis cup and Shmulis plate.', ['Elis', 'Shmulis'], NM, 'Eli owns the cup. Shmuli owns the plate: <b>Eli\'s</b>, <b>Shmuli\'s</b>.'),
    P('Which word fits? (one bunny)', sh('The ___ ears are long.'), ['bunny\'s', 'bunnys', 'bunnies'], 0, 'One bunny has the ears: <b>bunny\'s</b>.'),
    B('Chaim\'s kite flew high.', BW, 'Chaim owns the kite: <b>Chaim\'s kite</b>.', ['Chaims'], { show: sh('The kite belongs to Chaim. It flew high.') }),
    W('How do you write it? Who\'s right?', sh('The pen belongs to one goat.'), ['Naftali', 'The goats pen. The s shows the owner.'], ['Shmuli', 'The goat\'s pen. One owner gets \'s.'], 1, 'One goat owns the pen: <b>the goat\'s pen</b>.', { c: ['Dovid', 'The goats\' pen. The apostrophe goes last.'] }),
    P('What does the \'s in Eli\'s tell you?', sh('Eli\'s boots are wet.'), ['There are two Elis.', 'Eli owns the boots.', 'Eli is wet.'], 1, 'The \'s shows an owner: Eli has the boots.'),
    P('Which word needs \'s?', sh('Two boys sat on Zeidys bench.'), ['boys', 'Zeidys', 'bench'], 1, 'Zeidy owns the bench: <b>Zeidy\'s</b>. Boys is more than one.'),
    P('One cat has a bed. Which is right?', '', ['the cats bed', 'the cats\' bed', 'the cat\'s bed'], 2, 'One cat: <b>the cat\'s bed</b>.'),
    B('The tree\'s leaves fell.', BW, 'One tree had the leaves: <b>the tree\'s leaves</b>.', ['trees'], { show: sh('One tree had leaves. They fell.') }),
    P('Which one is right?', '', ['Avi\'s hat is blue.', 'Avis hat is blue.', 'Avis\' hat is blue.'], 0, 'One owner, Avi: <b>Avi\'s hat</b>.'),
    P('How many words need \'s?', sh('Pitas pen, three cards, Elis boots'), ['2 words', '3 words', '4 words'], 0, 'Pita and Eli are owners: <b>Pita\'s</b>, <b>Eli\'s</b>. Cards and boots are more than one.'),
    T('Hops nose sniffed Zeidys plums.', ['Hops', 'Zeidys'], NM, 'Hop owns the nose. Zeidy owns the plums: <b>Hop\'s</b>, <b>Zeidy\'s</b>. Plums is more than one.')
  ],
  done: { say: 'I can show one owner!', pic: '/pics/g2-clue-c3p4.webp', alt: 'Pita sits in a shiny blue wagon full of fruit while Shmuli and Eli pull the rope and Zeidy laughs',
    made: 'The clue note', home: 'Find three things at home. Write whose each one is, like Abba\'s hat.' }
});
