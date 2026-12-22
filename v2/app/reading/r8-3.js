/* v2/app/reading/r8-3.js: Reading Level 8, Lesson 3: History through a real Jewish novel (RDG.L08.03). Seat RD-BUILD-78.
   SOURCE: her Teacher Recommended Literature (canva.md section 4: a leveled list of real Jewish historical novels; 2.0: a
   Gr 6-8 books-to-read shelf, history taught through the novels). No novel's text is copied: "The Road From Toledo" is our
   own short piece of historical fiction, in the way those novels tell history, beside a short history-book box.
   History kept to what is known of 1492: King Ferdinand and Queen Isabella ordered the Jews out of Spain; they could not
   take gold or silver; houses were sold for almost nothing; many sailed to North Africa, Italy and Turkey, where Sultan
   Bayezid welcomed them. Yosef, his Zeidy's Gemara and the bread in the cart are made up. Reviewed by a rebbe once live.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1..r8-2.
   Rules taught: a historical novel mixes real history with made-up people; find the setting (time and place) first; check
   the history in a nonfiction book; the novel lets you feel what the history book only tells. Follows r8-2 (1492).
   The oops: taking a made-up character for a real person in history.
   Two-right test: every "real or made up" card was checked against the history box: real = in the box; made up = only
   about Yosef's family. Who's right?: Yehuda (we), Tzvi Hirsch (L2), Avrumi (check); oops Chaim.
   Builds on: Level 8, Lesson 2 (explain a quote). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', RM = 'Real history, or made up?';
var BINS = ['real history', 'made up'];
var CH = [
  'Toledo, Spain, in the summer of 1492. Yosef was twelve. The king and queen had ordered every Jew to leave Spain.',
  'The family could not take gold or silver with them. Abba sold their house for a donkey and a cart.',
  'That night, Yosef wrapped Zeidy\'s old Gemara in a cloth. He hid it under the bread in the cart.',
  'On the road to the sea, thousands of Jews walked together. Some sang to keep their courage up.',
  'At the port, a ship was going to Turkey. Abba had heard that the Sultan there welcomed Jews.',
  'Yosef looked back at Spain one last time. Then he held the Gemara close and climbed aboard.'
];
var HB = '<p class="spsent"><b>History book:</b> In 1492, Queen Isabella ordered the Jews out of Spain. They could not take gold or silver. Many sailed to Italy and to Turkey, where the Sultan welcomed them.</p>';
var PIC = '/pics/donkey-with-saddle-rocky-path.webp', ALT = 'A donkey with a saddle standing on a rocky path';
GRU({
  id: 'rd-r8-3', code: 'RDG.L08.03', game: { game: 'word-tower', skill: 'RDG.L08.03' }, shufPicks: true, per: 5,
  grower: { label: 'Books shelf', slots: 40 },
  skill: 'I can learn history from a novel, and tell what is real.',
  builds: 'Level 8, Lesson 2: explain a quote',
  photos: [[PIC, ALT], ['/pics/core-gm-world-chumash.webp', 'A closed sefer with a blue velvet cover and gold edges']],
  hook: { label: 'The Road From Toledo', title: 'History through a novel', pic: PIC, alt: ALT,
    lines: ['<b>The Road From Toledo</b>', 'Yosef must leave Spain in 1492.', 'Today: what is real, and what is made up.'] },
  hookb: P('Do you know this year from Don Yitzchak?', CH[0], ['yes, 1492, when Jews left Spain', 'no, it is a new year', 'it is the year Yosef was born in Toledo'], 0, 'The same year: <b>1492</b>. Now a novel tells it.', { pay: 'You remembered!' }),
  warm: [
    P('What do quote marks show?', '', ['a person\u2019s exact words', 'the name of the book', 'where a chapter ends in a book'], 0, 'Quote marks hold <b>exact words</b>.'),
    P('Which can never be taken?', '', ['the tzedakah he gave', 'his gold', 'his big houses and his fields'], 0, 'Tzedakah given is <b>truly his</b>.')
  ],
  teach: [
    { label: 'a historical novel', title: 'Real history, made-up people', text: 'Real history with made-up people is historical fiction.', marks: true,
      steps: [['<b>Real history</b>: it truly happened.', [0, 1], 'hA'], ['<b>Made-up people</b>: the author made them.', [3, 4], 'hB']],
      end: 'A historical novel mixes real history and made-up people.' },
    { label: 'time and place', title: 'Find the time and place', text: 'Toledo, Spain, in the summer of 1492.', marks: true,
      steps: [['Where: <b>Toledo, Spain</b>.', [0, 2], 'hD'], ['When: <b>the summer of 1492</b>.', [5, 6, 7, 8], 'hD']],
      end: 'Find the time and the place first.' },
    { label: 'check it', title: 'Check it in a history book', text: 'History book: Jews could not take gold or silver.', marks: true,
      steps: [['The novel says it. Look in a history book.', [0, 1], 'hB'], ['It is real: <b>no gold or silver</b>.', [7, 8, 9], 'hA']],
      end: 'Check the history in a nonfiction book.' }
  ],
  we: [
    T(CH[0], ['Toledo', '1492'], 'Tap the place and the year.', 'Where: <b>Toledo</b>. When: <b>1492</b>.', { hint: 'Look at the first sentence.' }),
    So(RM, BINS, [['Jews had to leave Spain.', 0], ['Yosef was twelve.', 1], ['Jews could not take gold.', 0], ['Yosef hid a Gemara.', 1]], 'Real: <b>in the history book</b>. Made up: <b>about Yosef</b>.', { hint: 'Is it in the history book?', show: HB }),
    T(CH[2], ['bread'], 'Where did he hide it? Tap the word.', 'He hid it under the <b>bread</b>.', { hint: 'Read what he did at night.' }),
    W(RT, 'Was Yosef a real boy?', ['Yehuda', 'No. The author made him up.'], ['Naftali', 'Yes. He is in the novel.'], 0, 'Yehuda checks the history book: Yosef is not there. <b>He is made up.</b>', { c: ['Chaim', 'Yes. He went to Turkey.'], hint: 'Is he in the history book?', pay: 'Yehuda checked!' })
  ],
  levels: ['Level 1: real or made up', 'Level 2: The Road From Toledo', 'Level 3: check it'],
  L1: [
    P('What is historical fiction?', '', ['real history with made-up people', 'a true diary someone kept', 'a list of dates and kings in order'], 0, 'A novel with <b>real history and made-up people</b>.'),
    So(RM, BINS, [['The Titanic sank in 1912.', 0], ['Moishy wore a blue cap.', 1], ['Ships carried people to America.', 0], ['Moishy lost his ticket.', 1]], 'Real: <b>the Titanic, the ships</b>. Made up: <b>Moishy</b>.'),
    T('New York, in the winter of 1905. Shmuel sold apples from a pushcart.', ['New', 'York', 'winter'], 'Tap the place and the season.', 'Where: <b>New York</b>. When: the <b>winter</b> of 1905.'),
    P('Where do you check the history?', '', ['in a nonfiction book', 'in a comic book', 'in another novel about the same boy'], 0, 'Check it <b>in a nonfiction book</b>.'),
    P('In a novel, what do you find first?', '', ['the time and the place', 'what happens on the very last page', 'the price'], 0, 'First: <b>the time and the place</b>.'),
    T('Boston, in 1773. The colonists threw tea into the sea. Eli watched from a roof.', ['Eli'], 'Tap the made-up person.', '<b>Eli</b> is the author\u2019s. The tea is real history.'),
    P('Why read a historical novel?', '', ['You feel what it was like.', 'It has no history in it.', 'It is shorter than a list.'], 0, 'A novel lets you <b>feel what it was like</b>.')
  ],
  L2: [
    T(CH[0], ['ordered'], 'What had the king and queen done? Tap the word.', 'They had <b>ordered</b> every Jew to leave.'),
    T(CH[1], ['gold', 'silver'], 'What could they not take? Tap 2 words.', 'Not <b>gold</b> or <b>silver</b>.'),
    T(CH[1], ['donkey'], 'What did Abba get for the house? Tap the word.', 'A <b>donkey</b> and a cart.'),
    W(RT, CH[3] + ' Why did some sing?', ['Tzvi Hirsch', 'To keep their courage up.'], ['Chaim', 'It was a happy trip.'], 0, 'Tzvi Hirsch reads it: <b>to keep their courage up</b>.', { c: ['Avrumi', 'They were at a wedding.'], pay: 'Tzvi Hirsch read it right!' }),
    T(CH[4], ['Turkey'], 'Where was the ship going? Tap the word.', 'It was going to <b>Turkey</b>.'),
    T(CH[5], ['close'], 'How did he hold the Gemara? Tap the word.', 'He held it <b>close</b>.'),
    P('Is this real history?', 'The Sultan of Turkey welcomed Jews.', ['yes, the history book says so', 'no, the author made it up', 'the history book does not say'], 0, 'It is in the history book: <b>real</b>.', { show: HB })
  ],
  L3: [
    So(RM, BINS, [['The Sultan welcomed Jews.', 0], ['Yosef looked back at Spain.', 1], ['Many Jews sailed to Italy.', 0], ['Yosef hid bread in the cart.', 1]], 'Real: <b>the Sultan, Italy</b>. Made up: <b>Yosef</b>.', { show: HB }),
    P('Which is made up by the author?', CH[2], ['Yosef hid the Gemara.', 'Jews left Spain in 1492.', 'Jews could not take silver.'], 0, '<b>Yosef</b> is made up, so this is too.'),
    P('Is this real history?', 'Yosef was twelve.', ['no, the author made it up', 'yes, the history book says so', 'the history book does not say'], 0, 'Yosef is not in the history book: <b>made up</b>.', { show: HB }),
    P('Is this real history?', 'Many Jews sailed to Italy.', ['yes, the history book says so', 'no, the author made it up', 'the history book does not say'], 0, 'It is in the history book: <b>real</b>.', { show: HB }),
    P('Is this real history?', 'Some Jews sang on the road.', ['the history book does not say', 'yes, the history book says so', 'no, the author made it up'], 0, 'It is not about Yosef, and the box does not say. <b>Look in another history book.</b>', { show: HB }),
    B('Yosef is made up by the author.', 'Build what is true.', '<b>Yosef is made up</b>. The history around him is real.', ['real']),
    P('What does only the novel give you?', '', ['how it felt to leave', 'the year 1492', 'the names of the king and queen'], 0, 'The history book gives facts. The novel lets you feel <b>how it felt</b>.'),
    P('Why check a history book?', '', ['to know what truly happened', 'to find more made-up people', 'to read a shorter story'], 0, 'To know <b>what truly happened</b>.')
  ],
  big: { label: 'My book shelf card', pic: PIC, alt: ALT,
    lines: ['<b>Make a book card.</b>', 'Time, place, real, made up.'],
    steps: [
      T(CH[0], ['Toledo', 'summer'], 'Tap the city and the season.', 'Where: <b>Toledo</b>. When: the <b>summer</b> of 1492.', { to: 'Setting: Spain, summer 1492.' }),
      So(RM, BINS, [['Jews could not take gold.', 0], ['Yosef wrapped the Gemara.', 1], ['Jews sailed to Turkey.', 0], ['Yosef climbed aboard.', 1]], 'Real: <b>gold, Turkey</b>. Made up: <b>Yosef</b>.', { show: HB, to: 'Real: the history of 1492.' }),
      P('Who is made up?', '', ['Yosef', 'Queen Isabella', 'Sultan Bayezid'], 0, 'The king, queen and Sultan are real. <b>Yosef</b> is made up.', { to: 'Made up: Yosef and his family.' }),
      T(CH[3], ['thousands'], 'How many Jews walked? Tap the word.', '<b>Thousands</b> of Jews walked together.', { to: 'Thousands of Jews walked to the sea.' }),
      P('What did the novel let you feel?', CH[5], ['how hard it was to leave home', 'how much fun a long ship ride is', 'how tall Spain is'], 0, 'He looked back one last time: <b>how hard it was</b>.', { to: 'I felt how hard it was to leave.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote about the book. What went wrong?', wrote: 'Chaim writes: <b>Yosef was a real boy in 1492. The book says so.</b>',
    opts: ['Yosef is made up. Check a history book.', 'The year should be 1592.', 'Yosef should be spelled with an e.'], right: 0,
    why: 'A novel puts <b>made-up people</b> into real history. Yosef is not in the history book.', pay: 'Real history, made-up boy!',
    fix: B('Yosef is made up by the author.', 'Fix it. Build what is true.', 'The history is real. <b>Yosef is made up</b>.', ['real'], { show: fixit('Yosef was a real boy in 1492.') }) },
  mixed: [
    P('What does the quote teach?', '<b>\u201cOnly that is truly mine.\u201d</b>', ['What you give stays yours.', 'Count all your gold each day.', 'Kings are always angry.'], 0, 'The lesson: <b>what you give stays yours</b>.'),
    P('Which is a theme?', '', ['Good can come from bad.', 'a ship', 'the long road to the sea'], 0, 'A lesson: <b>good can come from bad</b>.'),
    P('Which question word fits?', 'Answer: <b>to Turkey</b>', ['Where', 'Who', 'When'], 0, 'A place: <b>Where</b>.'),
    P('What does a summary keep?', '', ['the big points', 'every small detail', 'only the title'], 0, 'A summary keeps <b>the big points</b>.')
  ],
  check: [
    T(CH[0], ['twelve'], 'How old was Yosef? Tap the word.', 'Yosef was <b>twelve</b>.'),
    So(RM, BINS, [['The king ordered Jews out.', 0], ['Yosef held the Gemara close.', 1], ['Jews sailed to Italy.', 0], ['Abba heard about Turkey.', 1]], 'Real: <b>the order, Italy</b>. Made up: <b>Yosef, Abba</b>.', { show: HB }),
    T(CH[2], ['cloth'], 'What did he wrap it in? Tap the word.', 'He wrapped it in a <b>cloth</b>.'),
    W(RT, 'How do you know Jews could not take gold?', ['Avrumi', 'The history book says so too.'], ['Yehuda', 'Yosef said it.'], 0, 'Avrumi checks <b>the history book</b>.', { c: ['Naftali', 'The donkey was small.'], show: HB }),
    P('What is historical fiction?', '', ['real history with made-up people', 'only true facts and dates', 'a story with no time or place in it'], 0, '<b>Real history with made-up people</b>.'),
    T(CH[4], ['port'], 'Where was the ship? Tap the word.', 'At the <b>port</b>.'),
    P('Is this real history?', 'Yosef wrapped the Gemara in a cloth.', ['no, the author made it up', 'yes, the history book says so', 'the history book does not say'], 0, 'Yosef is made up: <b>made up</b>.', { show: HB }),
    P('Which is real history?', '', ['Jews left Spain in 1492.', 'Yosef hid a Gemara.', 'Yosef looked back at Spain.'], 0, 'It is in the history book: <b>Jews left Spain in 1492</b>.'),
    P('Where do you check the history?', '', ['in a nonfiction book', 'in the same novel again', 'in a joke book'], 0, 'In <b>a nonfiction book</b>.'),
    T(CH[3], ['sea'], 'Where did the road go? Tap the word.', 'The road went to the <b>sea</b>.'),
    P('Who is real?', '', ['Queen Isabella', 'Yosef', 'Yosef\u2019s Zeidy in Toledo'], 0, '<b>Queen Isabella</b> is in the history book.'),
    P('Why read a historical novel?', '', ['to feel what it was like', 'to skip all of the history', 'it is always short'], 0, 'To <b>feel what it was like</b>, and learn the history.')
  ],
  done: { say: 'I can learn history from a novel!', pic: '/pics/core-gm-world-chumash.webp', alt: 'A closed sefer with a blue velvet cover and gold edges',
    made: 'My book shelf card', home: 'Find a historical novel, like Light From the West. What is real? What is made up?' }
});
