/* v2/app/grammar/g6-5.js: Grammar Level 6, Lesson 5: Possessive nouns and appositives (GRAM.L06.05). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (Ezra's thank-you column).
   The rules taught, each checked against words that could break it:
   - One owner: add 's (the boy's coat, Ezra's sign). Breaker: names and words ending in s (James's / James'; the class's):
     both ways are in use, so no item has an owner ending in s.
   - Many owners ending in s: add only an apostrophe (the boys' coats, the families' gifts).
   - Many owners not ending in s: add 's (the men's hats, the children's books).
   - An appositive renames the noun before it; when it adds an extra fact, commas set it off (Ezra, our editor, wrote it.).
     Breakers: a needed appositive takes no commas ('my friend Ezra', 'the singer Yisroel'): never shown; every appositive
     here is an extra fact after a name (or a name after 'our ...', in alt only).
   TWO-RIGHT TEST: every possessive blank says how many own it first (MISTAKES 64: 'Six boys left their coats.'), so boy's
   and boys' are never both right; every choice set can be right: boy's / boys' / boys and man's / men's / men (the plain
   plural is right when nobody owns anything), so no third choice is dead (MISTAKES 47); appositive builds accept the
   turned-round order in alt.
   Builds on: Level 4, Lessons 10 and 11 (possessive nouns; when to use the apostrophe). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var PB = ['boy\'s', 'boys\'', 'boys'];
var MB = ['man\'s', 'men\'s', 'men'];
var OWN = 'Tap the 2 nouns that own something.';
var APP = 'Tap the appositive.';
var WR = 'Which one is written right?';
var JA = 'Join them. Use an appositive.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-5', code: 'GRAM.L06.05', per: 5,
  skill: 'I can write possessive nouns and appositives.',
  builds: 'Level 4, Lessons 10 and 11: possessive nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L06.05' },
  alt: {   /* the turned-round appositive (MISTAKES 65) */
    'We thanked Akiva, our photographer.': ['We thanked our photographer, Akiva.'],
    'We cheered for Yisroel, the youngest singer.': ['We cheered for the youngest singer, Yisroel.'],
    'We trust Yehuda, our treasurer.': ['We trust our treasurer, Yehuda.'],
    'Thank you to Rabbi Rosen, our principal.': ['Thank you to our principal, Rabbi Rosen.'] },   /* every join starts with We, so the turned order can be built with its capital (a name first keeps the next tile small) */
  photos: [['/pics/lang-mech7-chesed-sale.webp', 'Boys set out blankets, scarves and rugelach at the chesed sale'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy marks the newsletter page with a red pen'], ['/pics/lang-mech7-red-pen-proof.webp', 'A boy circles a word on the sale notice with a red pen']],
  hook: { label: 'Possessives and appositives', title: 'Whose <em>blankets</em>?',
    pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets, scarves and rugelach at the chesed sale',
    pair: [{ text: 'The <b>boy\'s</b> blankets' }, { text: 'The <b>boys\'</b> blankets' }],
    point: 'In number 1, one boy owns them. In number 2, many boys own them.',
    lines: ['the boy\'s blankets', 'the boys\' blankets'] },
  hookb: P(FIT, '<b>Five boys brought blankets. The ___ blankets are warm.</b>', PB, 1, 'Many boys own them, and boys ends in s: <b>boys\'</b>.', { pay: 'Boys\'!' }),
  warm: [
    P('Which noun is a collective noun?', '<b>The team packed the boxes into the van.</b>', ['boxes', 'team', 'van'], 1, '<b>Team</b> names a group as one thing.'),
    P('Which one is written right?', '', ['Our Class gave coats in December.', 'Our class gave coats in december.', 'Our class gave coats in December.'], 2, 'A capital for <b>December</b>. <b>Class</b> stays small.')
  ],
  teach: [
    { label: 'one owner', title: 'One owner: add <em>\'s</em>', text: 'Ezra\'s sign hung by the door.',
      steps: [['One owner: <b>Ezra</b>.', [0], 'hA'], ['Add an apostrophe and s: <b>Ezra\'s sign</b>.', [0, 1], 'hB']],
      end: 'One owner: add an apostrophe and s. Ezra\'s sign, the boy\'s coat.' },
    { label: 'many owners', title: 'Many owners: add <em>\'</em>', text: 'The boys\' coats hung on the rack.',
      steps: [['Many owners: <b>boys</b>. It already ends in s.', [1], 'hA'], ['So add only an apostrophe: <b>the boys\' coats</b>.', [1, 2], 'hB']],
      end: 'Many owners ending in s: add only an apostrophe. The boys\' coats, the families\' gifts.' },
    { label: 'men and children', title: 'Many, but no <em>s</em>', text: 'The men\'s hats sat on the shelf.',
      steps: [['<b>Men</b> means many, but it does not end in s.', [1], 'hA'], ['So add an apostrophe and s: <b>the men\'s hats</b>.', [1, 2], 'hB']],
      end: 'Many owners not ending in s: add an apostrophe and s. The men\'s hats, the children\'s books.' },
    { label: 'appositives', title: 'A noun that <em>renames</em>', text: 'Ezra, our editor, wrote the report.',
      steps: [['<b>Our editor</b> tells who Ezra is.', [2, 3], 'hA'], ['Commas set it off on both sides.', [1, 4], 'hB']],
      end: 'An appositive renames the noun before it. When it adds an extra fact, commas set it off.' }
  ],
  we: [
    P(FIT, '<b>One boy left his scarf. The ___ scarf is red.</b>', PB, 0, 'One owner: <b>boy\'s</b>.', { hint: 'How many own it?' }),
    T('Ezra, our editor, read every page.', ['our', 'editor'], APP, '<b>Our editor</b> tells who Ezra is.', { hint: 'Which words tell who Ezra is?' }),
    P(WR, '', ['Rabbi Rosen our principal, spoke.', 'Rabbi Rosen, our principal, spoke.', 'Rabbi Rosen, our principal spoke.'], 1, 'Commas on both sides of <b>our principal</b>.', { hint: 'Commas go on both sides.' }),
    W('Who is right?', '<b>Two boys share one desk.</b> How do we write it?', ['Avrumi', 'The boy\'s desk. One owner.'], ['Binyamin', 'The boys\' desk. Many owners, ending in s.'], 1, 'Two boys own it: <b>the boys\' desk</b>.', { c: ['Yehuda', 'The boys desk. No apostrophe.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: who owns it?', 'Level 2: appositives', 'Level 3: build it'],
  L1: [
    P(FIT, '<b>Six ___ carried the tables.</b>', PB, 2, 'Nobody owns anything here. Many boys: <b>boys</b>.'),
    P(FIT, '<b>Six boys left their coats. The ___ coats are wet.</b>', PB, 1, 'Many owners ending in s: <b>boys\'</b>.'),
    P(FIT, '<b>The men left their hats. The ___ hats are black.</b>', MB, 1, 'Many owners, no s: <b>men\'s</b>.'),
    P(FIT, '<b>One boy forgot his hat. The ___ hat is on the bench.</b>', PB, 0, 'One owner: <b>boy\'s</b>.'),
    P(FIT, '<b>One man gave a coat. The ___ coat is warm.</b>', MB, 0, 'One owner: <b>man\'s</b>.'),
    P(FIT, '<b>Two ___ helped at the sale.</b>', MB, 2, 'Nobody owns anything here. Many men: <b>men</b>.'),
    T('Ezra\'s sign and the boys\' coats were by the door.', ['Ezra\'s', 'boys\''], OWN, '<b>Ezra\'s</b> sign. The <b>boys\'</b> coats.')
  ],
  L2: [
    T('Akiva, our photographer, took pictures.', ['our', 'photographer'], APP, '<b>Our photographer</b> tells who Akiva is.'),
    T('We thanked Rabbi Rosen, our principal.', ['our', 'principal'], APP, '<b>Our principal</b> tells who Rabbi Rosen is.'),
    P(WR, '', ['Ezra our editor, wrote the report.', 'Ezra, our editor, wrote the report.', 'Ezra, our editor wrote, the report.'], 1, 'Commas on both sides of <b>our editor</b>.'),
    P(WR, '', ['We thanked Rabbi Rosen, our principal.', 'We thanked Rabbi Rosen our principal.', 'We thanked, Rabbi Rosen our principal.'], 0, 'At the end, one comma sets it off: <b>Rabbi Rosen, our principal.</b>'),
    P('Which words are the appositive?', '<b>Yisroel, the youngest singer, took notes.</b>', ['Yisroel', 'the youngest singer', 'took notes'], 1, '<b>The youngest singer</b> tells who Yisroel is.'),
    T('Menachem, our youngest helper, held up a scarf.', ['our', 'youngest', 'helper'], APP, '<b>Our youngest helper</b> tells who Menachem is.'),
    P(WR, '', ['Menachem, our singer bowed.', 'Menachem, our, singer bowed.', 'Menachem, our singer, bowed.'], 2, 'Commas on both sides of <b>our singer</b>.')
  ],
  L3: [
    B('The boys\' coats hung on the rack.', 'Build it. The coats belong to the boys.', 'Many owners ending in s: <b>boys\'</b>.', ['boy\'s'], { show: S('Many boys own the coats.') }),
    B('The men\'s hats sat on the shelf.', 'Build it. The hats belong to the men.', 'Many owners, no s: <b>men\'s</b>.', ['mens\''], { show: S('Many men own the hats.') }),
    B('Ezra\'s sign hung by the door.', 'Build it. The sign belongs to Ezra.', 'One owner: <b>Ezra\'s</b>.', ['Ezras\''], { show: S('Ezra owns the sign.') }),
    B('We thanked Akiva, our photographer.', JA, '<b>Our photographer</b> renames Akiva. A comma sets it off.', ['is'], { show: S('We thanked Akiva. Akiva is our photographer.') }),
    B('We cheered for Yisroel, the youngest singer.', JA, '<b>The youngest singer</b> renames Yisroel. A comma sets it off.', ['is'], { show: S('We cheered for Yisroel. Yisroel is the youngest singer.') }),
    B('The families\' blankets filled two tables.', 'Build it. Many families gave them.', 'Many owners ending in s: <b>families\'</b>.', ['family\'s'], { show: S('Many families own the blankets.') })
  ],
  big: { label: 'Fix the thank-you column', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy marks the newsletter page with a red pen',
    lines: ['<b>Ezra\'s thank-you column:</b>', 'Thank you to Rabbi Rosen our principal. Many families gave coats. The familys\' coats filled three racks. The mens hats filled a shelf. Akiva our youngest helper carried every box.'],
    steps: [
      T('Thank you to Rabbi Rosen our principal. Many families gave coats. The familys\' coats filled three racks. The mens hats filled a shelf. Akiva our youngest helper carried every box.', ['familys\'', 'mens'], 'Tap every possessive with a mistake.', '<b>Families\'</b>: many owners ending in s. <b>Men\'s</b>: many owners, no s.', { pay: 'Both!' }),
      B('Thank you to Rabbi Rosen, our principal.', 'Add the comma before the appositive.', 'A comma sets off <b>our principal</b>.', [], { from: 'Thank you to Rabbi Rosen our principal.', to: 'Thank you to Rabbi Rosen, our principal.' }),
      B('The families\' coats filled three racks.', 'Fix the possessive. Many families gave coats.', 'Many owners ending in s: <b>families\'</b>.', ['familys\'', 'family\'s'], { from: 'The familys\' coats filled three racks.', to: 'The families\' coats filled three racks.' }),
      B('The men\'s hats filled a shelf.', 'Fix the possessive. Build it.', 'Many owners, no s: <b>men\'s</b>.', ['mens', 'mens\''], { from: 'The mens hats filled a shelf.', to: 'The men\'s hats filled a shelf.' }),
      B('Akiva, our youngest helper, carried every box.', 'Add the commas around the appositive.', 'Commas on both sides of <b>our youngest helper</b>.', [], { from: 'Akiva our youngest helper carried every box.', to: 'Akiva, our youngest helper, carried every box.' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>All six boys ran in. The boy\'s coats were wet.</b>',
    opts: ['Six boys own them. It should be boys\'.', 'It should be boys\'s.', 'Nothing is wrong with it.'], right: 0,
    why: 'Many owners ending in s: <b>The boys\' coats were wet.</b>', pay: 'Boys\'!',
    fix: B('The boys\' coats were wet.', 'Fix it. Build it.', 'Many owners ending in s: <b>boys\'</b>.', ['boy\'s']) },
  mixed: [
    P('What does it have?', '<b>Ezra and Akiva wrote the column.</b>', ['a compound subject', 'a compound predicate', 'a compound sentence'], 0, 'Two subjects share one predicate: a <b>compound subject</b>.'),
    P('Which one is a fragment?', '', ['Because the racks were full.', 'The racks were full.', 'Fill the racks.'], 0, '<b>Because the racks were full</b> needs more.'),
    P('Which noun is a compound noun?', '<b>Menachem found a raincoat on the bench.</b>', ['Menachem', 'raincoat', 'bench'], 1, 'Rain + coat: <b>raincoat</b>.')
  ],
  check: [
    P(FIT, '<b>One boy lost his hat. The ___ hat was found.</b>', PB, 0, 'One owner: <b>boy\'s</b>.'),
    P(FIT, '<b>Four boys made signs. The ___ signs are bright.</b>', PB, 1, 'Many owners ending in s: <b>boys\'</b>.'),
    P(FIT, '<b>The ___ cheered for the choir.</b>', PB, 2, 'Nobody owns anything here: <b>boys</b>.'),
    P(FIT, '<b>The men brought coats. The ___ coats filled the rack.</b>', MB, 1, 'Many owners, no s: <b>men\'s</b>.'),
    P(FIT, '<b>Three ___ carried the racks.</b>', MB, 2, 'Nobody owns anything here: <b>men</b>.'),
    P(FIT, '<b>One man left his scarf. The ___ scarf is gray.</b>', MB, 0, 'One owner: <b>man\'s</b>.'),
    T('Akiva\'s notebook and the boys\' scarves were on the bench.', ['Akiva\'s', 'boys\''], OWN, '<b>Akiva\'s</b> notebook. The <b>boys\'</b> scarves.'),
    T('We visited Mr. Gold, the baker.', ['the', 'baker'], APP, '<b>The baker</b> tells who Mr. Gold is.'),
    P(WR, '', ['Dovid, our baker smiled.', 'Dovid, our baker, smiled.', 'Dovid our baker, smiled.'], 1, 'Commas on both sides of <b>our baker</b>.'),
    B('We trust Yehuda, our treasurer.', JA, '<b>Our treasurer</b> renames Yehuda. A comma sets it off.', ['is'], { show: S('We trust Yehuda. Yehuda is our treasurer.') }),
    W('Who is right?', '<b>Three boys share one locker.</b> How do we write it?', ['Binyamin', 'The boy\'s locker. One owner.'], ['Yehuda', 'The boys locker. No apostrophe.'], 2, 'Three boys own it: <b>the boys\' locker</b>.', { c: ['Avrumi', 'The boys\' locker. Many owners, ending in s.'] }),
    F('Tap every possessive spelled right.', ['the boys\' coats', 'the mens\' hats', 'Ezra\'s sign', 'the childrens\' books', 'the families\' gifts'], ['the boys\' coats', 'Ezra\'s sign', 'the families\' gifts'], 'Right: <b>the boys\' coats, Ezra\'s sign, the families\' gifts</b>. It is <b>men\'s</b> and <b>children\'s</b>.')
  ],
  done: { say: 'I can write possessive nouns and appositives!', pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy circles a word on the sale notice with a red pen',
    made: 'Ezra\'s thank-you column, fixed', home: 'Name three things at home and who owns each.' }
});
