/* v2/app/grammar/g6-4.js: Grammar Level 6, Lesson 4: Common, proper, collective and compound nouns (GRAM.L06.04). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the coat drive).
   The rules taught, each checked against words that could break it:
   - A proper noun names one special person, place or thing and starts with a capital; a common noun does not. Breakers:
     seasons (winter: taught as a trap), titles (Rabbi Rosen, but the principal), 'the rebbe' (kept out of capital tasks,
     since some write it with a capital).
   - A collective noun names a group as one thing (choir, crowd, class, family, team, flock, audience). Breakers: plurals
     (fathers, geese, boxes) name many things: the ask always says 'collective noun', and plurals are decoys on purpose;
     'class' as a lesson ('math class') is not a group: 'class' always means the boys in it.
   - A compound noun is two or more words used as one noun (raincoat, doorway, post office, son-in-law). Breakers: a noun
     before a noun (book sale, coat drive) is called a compound by some books and not by others: never asked, never a
     decoy; 'window', 'Sunday' (old compounds) are never asked either way.
   - basement, apartment (a word + -ment) are not compounds: never used.
   TWO-RIGHT TEST: a collective or compound noun is also a common noun, so 'common' is never offered next to them; no
     sentence holds two nouns of the asked kind unless the ask says 'Tap the 2'; proper nouns are asked with small letters
     (a capital would answer it by looks), and every 'Which one is written right?' has one right line.
   Builds on: Level 4, Lessons 7 and 9 (common and proper nouns; collective nouns). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var COLL = 'Which noun is a collective noun?';
var COMP = 'Which noun is a compound noun?';
var COMMON = 'Which noun is a common noun?';
var CAP = 'Tap every word that needs a capital.';
var WR = 'Which one is written right?';
var BINS = ['Collective', 'Compound', 'Neither'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-4', code: 'GRAM.L06.04', per: 5,
  skill: 'I can sort nouns: common, proper, collective, compound.',
  builds: 'Level 4, Lessons 7 and 9: common, proper and collective nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L06.04' },
  alt: {   /* other right orders (MISTAKES 65) */
    'Bring a warm raincoat or a sweatshirt.': ['Bring a warm sweatshirt or a raincoat.', 'Bring a raincoat or a warm sweatshirt.', 'Bring a sweatshirt or a warm raincoat.'],
    'Our class will hold a coat drive in December.': ['In December our class will hold a coat drive.', 'In December, our class will hold a coat drive.'],
    'Every winter we visit Baltimore.': ['We visit Baltimore every winter.'],
    'Our choir will sing at the sale.': ['Our class will sing at the sale.'] },
  photos: [['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the rack'], ['/pics/lang-use7-rain-hall.webp', 'Boys carry chairs in from the rain at the book sale']],
  hook: { label: 'Kinds of nouns', title: 'Which word gets a <em>capital</em>?',
    pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the rack',
    pair: [{ text: 'We sent coats to <b>Baltimore</b>.' }, { text: 'We sent coats in <b>winter</b>.' }],
    point: 'Baltimore names one special city, so it has a capital. Winter is a season, so it does not.',
    lines: ['We sent coats to Baltimore.', 'We sent coats in winter.'] },
  hookb: P('Which word needs a capital?', '<b>The boys sent coats to baltimore in winter.</b>', ['boys', 'baltimore', 'winter'], 1, '<b>Baltimore</b> names one special city.', { pay: 'Baltimore!' }),
  warm: [
    P('What does it have?', '<b>Ezra and Akiva folded the coats.</b>', ['a compound subject', 'a compound predicate', 'a compound sentence'], 0, 'Two subjects share one predicate: a <b>compound subject</b>.'),
    P('Which one is right?', '', ['The boys sorted, and folded the coats.', 'The boys sorted and folded the coats.', 'The boys, sorted and folded the coats.'], 1, 'One subject, two predicates: <b>no comma</b>.')
  ],
  teach: [
    { label: 'proper nouns', title: 'Proper nouns get <em>capitals</em>', text: 'Our class sang in Baltimore on Chanukah.',
      steps: [['<b>Baltimore</b> names one special city.', [4], 'hA'], ['<b>Chanukah</b> names one special yom tov.', [6], 'hB'], ['Each one starts with a capital.', []]],
      end: 'A proper noun names one special person, place or thing. It starts with a capital. A common noun does not.' },
    { label: 'seasons', title: 'Seasons stay <em>small</em>', text: 'Every winter we sing on Chanukah.',
      steps: [['<b>Chanukah</b> is one special yom tov. It has a capital.', [5], 'hA'], ['<b>Winter</b> is a season. It comes every year.', [1], 'hB']],
      end: 'Seasons are common nouns: winter, spring, summer, fall. They start with a small letter.' },
    { label: 'collective nouns', title: 'One word for a <em>group</em>', text: 'The choir sang for the crowd.',
      steps: [['<b>Choir</b> names a group of boys as one thing.', [1], 'hA'], ['<b>Crowd</b> names a group of people as one thing.', [5], 'hB']],
      end: 'A collective noun names a group as one thing: choir, crowd, class, family, team.' },
    { label: 'compound nouns', title: 'Two words, <em>one</em> noun', text: 'Ezra left his raincoat in the doorway.',
      steps: [['<b>Raincoat</b> is rain + coat.', [3], 'hA'], ['<b>Doorway</b> is door + way.', [6], 'hB']],
      end: 'A compound noun is two or more words used as one noun: raincoat, doorway, post office, son-in-law.' }
  ],
  we: [
    P(COLL, '<b>The choir sang for the fathers that night.</b>', ['fathers', 'choir', 'night'], 1, '<b>Choir</b> names a group as one thing. <b>Fathers</b> names many people.', { hint: 'Which word names a group as one thing?' }),
    T('Yisroel left his notebook in the hallway.', ['notebook', 'hallway'], 'Tap the 2 compound nouns.', 'Note + book: <b>notebook</b>. Hall + way: <b>hallway</b>.', { hint: 'Look for two words in one.' }),
    T('Last winter we flew to florida in december.', ['florida', 'december'], CAP, '<b>Florida</b> and <b>December</b> are special names. <b>Winter</b> stays small.', { hint: 'Seasons stay small.' }),
    W('Who is right?', '<b>We collect coats every winter.</b> Does winter need a capital?', ['Yehuda', 'Yes. It is a special time.'], ['Avrumi', 'No. Seasons are common nouns.'], 1, 'Seasons are common nouns: <b>winter</b> stays small.', { c: ['Binyamin', 'Yes. Every noun needs a capital.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: collective and compound', 'Level 2: capitals', 'Level 3: find them all'],
  L1: [
    P(COLL, '<b>The crowd cheered for the singers in the hall.</b>', ['crowd', 'singers', 'hall'], 0, '<b>Crowd</b> names a group as one thing. <b>Singers</b> names many people.'),
    P(COLL, '<b>Our family sat in the seats near the stage.</b>', ['seats', 'family', 'stage'], 1, '<b>Family</b> names a group as one thing. <b>Seats</b> names many things.'),
    P(COLL, '<b>The team carried boxes to the van.</b>', ['boxes', 'van', 'team'], 2, '<b>Team</b> names a group as one thing.'),
    P(COMP, '<b>Yisroel opened his notebook at the table.</b>', ['Yisroel', 'notebook', 'table'], 1, 'Note + book: <b>notebook</b>.'),
    P(COMP, '<b>A snowflake landed on the coat by the door.</b>', ['coat', 'door', 'snowflake'], 2, 'Snow + flake: <b>snowflake</b>.'),
    P(COMMON, '<b>Winter came early to Baltimore before Chanukah.</b>', ['Winter', 'Baltimore', 'Chanukah'], 0, '<b>Winter</b> is a season. It has a capital here only because it starts the sentence.'),
    T('Ezra left his raincoat in the doorway.', ['raincoat', 'doorway'], 'Tap the 2 compound nouns.', 'Rain + coat: <b>raincoat</b>. Door + way: <b>doorway</b>.')
  ],
  L2: [
    T('The boys left baltimore on sunday.', ['baltimore', 'sunday'], CAP, '<b>Baltimore</b> and <b>Sunday</b> are special names.'),
    T('Each winter the choir sings in baltimore on chanukah.', ['baltimore', 'chanukah'], CAP, '<b>Baltimore</b> and <b>Chanukah</b> are special names. <b>Winter</b> stays small.'),
    T('We thanked the principal and rabbi rosen.', ['rabbi', 'rosen'], CAP, '<b>Rabbi Rosen</b> is a special name. <b>The principal</b> is not.'),
    P(WR, '', ['We sang in Baltimore in Winter.', 'We sang in Baltimore in winter.', 'We sang in baltimore in winter.'], 1, 'A capital for <b>Baltimore</b>. <b>Winter</b> stays small.'),
    P(WR, '', ['Rabbi Rosen thanked the choir.', 'rabbi Rosen thanked the choir.', 'Rabbi Rosen thanked the Choir.'], 0, 'A capital for <b>Rabbi Rosen</b>. <b>Choir</b> stays small.'),
    P(COMMON, '<b>Summer is long in Florida after Shavuos.</b>', ['Florida', 'Summer', 'Shavuos'], 1, '<b>Summer</b> is a season. It has a capital here only because it starts the sentence.'),
    F(CAP, ['chanukah', 'winter', 'december', 'shul', 'baltimore', 'teacher'], ['chanukah', 'december', 'baltimore'], 'Special names: <b>Chanukah, December, Baltimore</b>.')
  ],
  L3: [
    T('The audience clapped when the choir bowed.', ['audience', 'choir'], 'Tap the 2 collective nouns.', '<b>Audience</b> and <b>choir</b> each name a group as one thing.'),
    T('Akiva found a flashlight and a raincoat in the bedroom.', ['flashlight', 'raincoat', 'bedroom'], 'Tap the 3 compound nouns.', 'Flash + light, rain + coat, bed + room.'),
    So('Sort the nouns.', BINS, [['choir', 0], ['family', 0], ['raincoat', 1], ['notebook', 1], ['table', 2], ['stage', 2]], 'Collective: <b>choir, family</b>. Compound: <b>raincoat, notebook</b>. Neither: <b>table, stage</b>.'),
    W('Who is right?', '<b>Our class won the coat drive.</b> Is class a collective noun?', ['Yehuda', 'Yes. It names a group of boys as one.'], ['Avrumi', 'No. It names one boy.'], 0, '<b>Class</b> names a group of boys as one thing.', { c: ['Binyamin', 'No. It is two words in one.'] }),
    T('My grandfather built a bookshelf for the hallway.', ['grandfather', 'bookshelf', 'hallway'], 'Tap the 3 compound nouns.', 'Grand + father, book + shelf, hall + way.'),
    P(WR, '', ['Our Choir sang on Chanukah.', 'Our choir sang on chanukah.', 'Our choir sang on Chanukah.'], 2, 'A capital for <b>Chanukah</b>. <b>Choir</b> stays small.')
  ],
  big: { label: 'Fix the coat drive notice', pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the rack',
    lines: ['<b>Menachem\'s notice:</b>', 'Our Class will hold a coat drive in december. Bring a warm Raincoat or a Sweatshirt. We will send the coats to baltimore.'],
    steps: [
      T('Our Class will hold a coat drive in december. Bring a warm Raincoat or a Sweatshirt. We will send the coats to baltimore.', ['Class', 'december', 'Raincoat', 'Sweatshirt', 'baltimore'], 'Tap every word with a capital mistake.', '<b>Class, Raincoat, Sweatshirt</b> are common: small letters. <b>December</b> and <b>Baltimore</b> are special names.', { pay: 'All five!' }),
      B('Our class will hold a coat drive in December.', 'Fix the capitals. Build it.', '<b>Class</b> stays small. <b>December</b> gets a capital.', ['Class', 'december'], { from: 'Our Class will hold a coat drive in december.', to: 'Our class will hold a coat drive in December.' }),
      B('Bring a warm raincoat or a sweatshirt.', 'Fix the capitals. Build it.', 'Common nouns stay small.', ['Raincoat', 'Sweatshirt'], { from: 'Bring a warm Raincoat or a Sweatshirt.', to: 'Bring a warm raincoat or a sweatshirt.' }),
      B('We will send the coats to Baltimore.', 'Fix the capital. Build it.', '<b>Baltimore</b> names one special city.', ['baltimore'], { from: 'We will send the coats to baltimore.', to: 'We will send the coats to Baltimore.' }),
      B('Our choir will sing at the sale.', 'Add a line. Use a collective noun.', '<b>Choir</b> and <b>class</b> each name a group as one thing.', ['class'], { to: '*', show: S('Our ___ will sing at the sale. (Pick choir or class.)') })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Every Winter we visit Baltimore.</b>',
    opts: ['Winter is a season. It needs no capital.', 'Baltimore needs no capital.', 'Nothing is wrong with it.'], right: 0,
    why: 'Seasons stay small: <b>Every winter we visit Baltimore.</b>', pay: 'Small w!',
    fix: B('Every winter we visit Baltimore.', 'Fix it. Build it.', 'Seasons stay small. <b>Baltimore</b> keeps its capital.', ['Winter']) },
  mixed: [
    P('What is it?', '<b>Folded the coats in the hall.</b>', ['a sentence', 'a fragment', 'a run-on'], 1, 'Who folded them? It never says: a <b>fragment</b>.'),
    P('Which fix is right?', '<b>The rack was full we used a box.</b>', ['The rack was full, we used a box.', 'The rack was full, so we used a box.', 'The rack was full so, we used a box.'], 1, 'A comma and <b>so</b>: <b>The rack was full, so we used a box.</b>'),
    P('Which word is the simple subject?', '<b>A pile of warm coats sat on the bench.</b>', ['pile', 'coats', 'bench'], 0, 'What sat there? The <b>pile</b>.')
  ],
  check: [
    P(COLL, '<b>The audience at the concert liked the last song.</b>', ['audience', 'concert', 'song'], 0, '<b>Audience</b> names a group as one thing.'),
    P(COMP, '<b>Akiva packed a flashlight in his bag.</b>', ['Akiva', 'bag', 'flashlight'], 2, 'Flash + light: <b>flashlight</b>.'),
    P(COMMON, '<b>Menachem visited Lakewood in summer.</b>', ['Menachem', 'Lakewood', 'summer'], 2, '<b>Summer</b> is a season: a common noun.'),
    T('The boys sang in baltimore on chanukah.', ['baltimore', 'chanukah'], CAP, '<b>Baltimore</b> and <b>Chanukah</b> are special names.'),
    T('The choir and the crowd sang together.', ['choir', 'crowd'], 'Tap the 2 collective nouns.', '<b>Choir</b> and <b>crowd</b> each name a group as one thing.'),
    T('Ezra put his raincoat on the bookshelf.', ['raincoat', 'bookshelf'], 'Tap the 2 compound nouns.', 'Rain + coat, book + shelf.'),
    W('Who is right?', '<b>The coat drive ends in spring.</b> Does spring need a capital?', ['Avrumi', 'Yes. It is a special time.'], ['Yehuda', 'Yes. Every noun needs a capital.'], 2, 'Seasons are common nouns: <b>spring</b> stays small.', { c: ['Binyamin', 'No. Seasons are common nouns.'] }),
    P(WR, '', ['Our Family drove to Baltimore.', 'Our family drove to Baltimore.', 'Our family drove to baltimore.'], 1, 'A capital for <b>Baltimore</b>. <b>Family</b> stays small.'),
    So('Sort the nouns.', BINS, [['crowd', 0], ['team', 0], ['snowflake', 1], ['doorway', 1], ['table', 2], ['coat', 2]], 'Collective: <b>crowd, team</b>. Compound: <b>snowflake, doorway</b>. Neither: <b>table, coat</b>.'),
    F(CAP, ['december', 'summer', 'baltimore', 'shul', 'chanukah', 'choir'], ['december', 'baltimore', 'chanukah'], 'Special names: <b>December, Baltimore, Chanukah</b>.'),
    P(WR, '', ['We thanked the principal and Rabbi Rosen.', 'We thanked the Principal and Rabbi Rosen.', 'We thanked the principal and rabbi Rosen.'], 0, 'A capital for <b>Rabbi Rosen</b>. <b>Principal</b> stays small.'),
    P(COLL, '<b>A flock of geese flew over the shul.</b>', ['geese', 'flock', 'shul'], 1, '<b>Flock</b> names a group as one thing. <b>Geese</b> names many birds.')
  ],
  done: { say: 'I can sort nouns: common, proper, collective, compound!', pic: '/pics/lang-use7-rain-hall.webp', alt: 'Boys carry chairs in from the rain at the book sale',
    made: 'Menachem\'s notice, fixed', home: 'Name one collective noun in your home.' }
});
