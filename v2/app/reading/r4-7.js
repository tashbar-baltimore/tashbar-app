/* v2/app/reading/r4-7.js: Reading Level 4, Lesson 7: Read a biography card (born, died, known for) (RDG.L04.07). Seat RD.
   SOURCE: her Reaching Higher shape (canva.md section 4): a true text in short chunks, questions that climb from recall to why,
   one word-study strand (here: proper nouns: a capital for a person, a town, a sefer), what he is remembered for at the end.
   Our own text about the Chofetz Chaim, Rabbi Yisrael Meir Kagan. Engine: ../grammar/gr-unit.js as it is.
   Facts (checked): born 1838 in Zhetel (some books give 1839; no question here hangs on his birth year alone), died 1933 in
   Radin; his wife kept a small grocery store; he made sure every measure was full and closed early once they had enough for the
   day, so other shops could earn; his sefer Chofetz Chaim (on lashon hara) gave him his name; he also wrote Mishnah Berurah
   (halacha) and led the yeshiva in Radin. Kodesh: a rebbe looks after it is live.
   Rules taught: a biography is the true story of a real person; born and died tell when he lived; known for tells why we
   remember him; names of people, towns and sefarim start with a capital.
   Who's right?: Dovid (we), Naftali (L2), Binyamin (check); oops Tzvi Hirsch. Chaim is left out (his name is in the title).
   Builds on: Level 4, Lesson 6 (steps in order). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var ix = function (t, ph) { var w = t.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g), p = ph.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g);
  for (var i = 0; i <= w.length - p.length; i++) { if (p.every(function (x, k) { return w[i + k] === x; })) return p.map(function (_, k) { return i + k; }); }
  throw new Error('ix: ' + ph); };
var RT = 'Who\'s right?', CAP = 'Which one needs a capital?';   /* CORE29-FIX-R47: its choices are all in small letters, so he must know which word is a name (not see the capital) */
var CARD = '<b>Rabbi Yisrael Meir Kagan</b>. <br>Called: the Chofetz Chaim. <br>Born: 1838, in Zhetel. <br>Died: 1933, in Radin. <br>Known for: guarding his tongue.';   /* CORE29-FIX-R47: each line ends with a period, so the lines stay apart when the card is shown as words to tap */
var CH = [
  'Rabbi Yisrael Meir Kagan was born in 1838, in a town called Zhetel. Later he lived in Radin, a small town.',
  'His family had a small grocery store in Radin. His wife ran it, and he helped.',
  'He made sure every measure was full. No one ever got less than he paid for.',
  'When they had enough money for the day, he closed the store. He wanted the other stores to earn too.',
  'He saw that people spoke lashon hara. It hurt people. So he wrote a sefer about guarding your tongue.',
  'The sefer was called Chofetz Chaim. Soon people called him by that name too.',
  'He also wrote the Mishnah Berurah, a sefer of halacha. Men and boys learn it every day.',
  'He led a yeshiva in Radin, and many boys came to learn. He died in 1933.'
];
var t1 = 'He was born in 1838. He died in 1933.',
  t2 = 'He is known for guarding his tongue. He wrote a sefer about it.',
  t3 = 'He lived in Radin. He wrote the Mishnah Berurah.';
/* RD-NEWCHECK2: the check is on a NEW biography, Albert Einstein (library photo albert-einstein, Library of Congress, public domain).
   Facts (checked): born 14 March 1879 in Ulm, Germany; as a boy a compass made him wonder why it points north; played the violin;
   Nobel Prize in physics; moved to America in 1933; worked in Princeton, New Jersey, and died there on 18 April 1955 (age 76).
   Then 2 questions back on the Chofetz Chaim. */
var CARD2 = '<b>Albert Einstein</b>. <br>Born: 1879, in Ulm, Germany. <br>Died: 1955, in Princeton, New Jersey. <br>Known for: big ideas about light, time and space.';   /* CORE29-FIX-R47: each line ends with a period, so the lines stay apart when the card is shown as words to tap */
var NS = { title: 'Albert Einstein', pic: '/pics/albert-einstein.webp', alt: 'Black and white portrait photograph of Albert Einstein',
  text: 'Albert Einstein was born in 1879 in Ulm, a town in Germany. As a boy, he asked many questions. Why does a compass always point north? He loved to play the violin. When he grew up, he had big ideas about light, time and space. He won the Nobel Prize in physics. In 1933 he moved to America. He worked in Princeton, New Jersey, until he died in 1955.' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/chofetz-chaim-1923-photo.webp','/pics/chofetz-chaim-1923-photo.webp','/pics/chofetz-chaim-1923-photo.webp','/pics/chofetz-chaim-1923-photo.webp','/pics/chofetz-chaim-1923-photo.webp','/pics/chofetz-chaim-1923-photo.webp','/pics/chofetz-chaim-1923-photo.webp','/pics/chofetz-chaim-1923-photo.webp'],
  alts: ['The Chofetz Chaim, Rabbi Yisrael Meir Kagan, walking with other men in 1923', 'The Chofetz Chaim, Rabbi Yisrael Meir Kagan, walking with other men in 1923', 'The Chofetz Chaim, Rabbi Yisrael Meir Kagan, walking with other men in 1923', 'The Chofetz Chaim, Rabbi Yisrael Meir Kagan, walking with other men in 1923', 'The Chofetz Chaim, Rabbi Yisrael Meir Kagan, walking with other men in 1923', 'The Chofetz Chaim, Rabbi Yisrael Meir Kagan, walking with other men in 1923', 'The Chofetz Chaim, Rabbi Yisrael Meir Kagan, walking with other men in 1923', 'The Chofetz Chaim, Rabbi Yisrael Meir Kagan, walking with other men in 1923'],
  id: 'rd-r4-7', code: 'RDG.L04.07', game: { game: 'word-tower', skill: 'RDG.L04.07' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can read a biography card: born, died, known for, and names that get a capital.',
  builds: 'Level 4, Lesson 6: steps in order',
  photos: [['/pics/chofetz-chaim-1923-photo.webp', 'The Chofetz Chaim walking with other men in 1923']],
  hook: { label: 'The Chofetz Chaim', title: 'A biography card',
    pic: '/pics/chofetz-chaim-1923-photo.webp', alt: 'The Chofetz Chaim walking with other men in 1923',
    lines: ['<b>A great tzaddik whose family had a little store.</b>', 'Who was he?', 'Today: read a biography card.'] },
  hookb: P('Where was he born?', CH[0], ['in Zhetel', 'in Radin', 'in a big city'], 0, 'He was born <b>in a town called Zhetel</b>.', { pay: 'Zhetel!' }),
  warm: [
    P('What happens first?', 'Last, Eli ate the cake. First, he made a bracha. Then he took a taste.', ['He made a bracha.', 'He ate the cake.', 'He took one small taste.'], 0, 'The step word <b>First</b>: he made a bracha.'),
    P('What is the message?', 'Dov tried and tried. At last he could swim.', ['Do not give up.', 'Swimming is wet.', 'Dov likes the pool in summer.'], 0, 'He kept trying: <b>do not give up</b>.')
  ],
  teach: [
    { label: 'born and died', title: 'When did he live?', text: t1,
      steps: [['<b>Born</b>: when his life began.', ix(t1, 'born in 1838'), 'hA'], ['<b>Died</b>: when his life ended.', ix(t1, 'died in 1933'), 'hD']],
      end: 'A biography is the true story of a real person.' },
    { label: 'known for', title: 'Why do we remember him?', text: t2,
      steps: [['<b>Known for</b>: the big thing he did.', ix(t2, 'known for guarding his tongue'), 'hA'], ['The proof: <b>he wrote a sefer about it</b>.', ix(t2, 'He wrote a sefer about it'), 'hD']],
      end: 'Known for tells why we remember him.' },
    { label: 'capital letters', title: 'Names get a capital', text: t3,
      steps: [['A town: <b>Radin</b>. It starts with a capital.', ix(t3, 'Radin'), 'hA'], ['A sefer: <b>Mishnah Berurah</b>. Capitals too.', ix(t3, 'Mishnah Berurah'), 'hD']],
      end: 'Names of people, towns and sefarim start with a capital.' }
  ],
  we: [
    P('When was he born?', CARD, ['1838', '1933', '1923'], 0, 'Born: <b>1838</b>.', { hint: 'Find the word Born.', note: 'Born: 1838' }),
    T(CH[0], ['Zhetel', 'Radin'], 'Tap the 2 town names.', '<b>Zhetel</b> and <b>Radin</b> are towns. Capitals!', { hint: 'Town names start with a capital.' }),
    P('What did he do in the store?', CH[2], ['made sure every measure was full', 'sold toys', 'gave out free food'], 0, '<b>Every measure was full.</b>', { hint: 'Read the first sentence.' }),
    W(RT, CH[3] + ' Why did he close the store early?', ['Dovid', 'So other stores could earn too.'], ['Naftali', 'He was tired.'], 0, 'Dovid uses the text: <b>He wanted the other stores to earn too.</b>', { c: ['Tzvi Hirsch', 'The store had no food left to sell.'], hint: 'Who uses the words in the text?', pay: 'Dovid used the text!' })
  ],
  levels: ['Level 1: read a biography card', 'Level 2: the Chofetz Chaim', 'Level 3: names get a capital'],
  L1: [
    P('What is a biography?', '', ['the true story of a real person', 'a made-up story', 'a list of words'], 0, 'A biography: <b>the true story of a real person</b>.'),
    P('When did he die?', CARD, ['1933', '1838', '1923'], 0, 'Died: <b>1933</b>.', { note: 'Died: 1933' }),
    P('Where did he die?', CARD, ['Radin', 'Zhetel', 'the yeshiva in a big city'], 0, 'Died: 1933, in <b>Radin</b>.', { note: 'Died in: Radin' }),
    P('What is he known for?', CARD, ['guarding his tongue', 'building a big shul', 'his long trips'], 0, 'Known for: <b>guarding his tongue</b>.', { note: 'Known for: guarding his tongue' }),
    P('Which word tells when his life began?', '', ['born', 'died', 'known'], 0, '<b>Born</b>: when his life began.'),
    P('What does known for tell you?', '', ['why we remember him', 'where he was born', 'how tall he was when he was a boy'], 0, 'Known for: <b>why we remember him</b>.'),
    P('What was he called?', CARD, ['the Chofetz Chaim', 'the Mishnah Berurah', 'Zhetel'], 0, 'Called: <b>the Chofetz Chaim</b>.', { note: 'Called: the Chofetz Chaim' })
  ],
  L2: [
    P('Who ran the store?', CH[1], ['his wife', 'his son', 'a man from Zhetel'], 0, '<b>His wife ran it</b>, and he helped.'),
    P('Why was every measure full?', CH[2], ['so no one got less', 'so it looked nice', 'so the store was busy'], 0, '<b>No one ever got less than he paid for.</b>'),
    W(RT, CH[4] + ' Why did he write the sefer?', ['Naftali', 'Lashon hara hurt people.'], ['Dovid', 'He liked to write.'], 0, 'Naftali uses the text: <b>It hurt people.</b>', { c: ['Binyamin', 'The store needed a book to sell.'], pay: 'Naftali used the text!' }),
    P('How did he get the name Chofetz Chaim?', CH[5], ['from his sefer', 'from his town', 'from his father'], 0, '<b>The sefer was called Chofetz Chaim.</b>'),
    P('What is the Mishnah Berurah?', CH[6], ['a sefer of halacha', 'a town', 'a store'], 0, 'It is <b>a sefer of halacha</b>.'),
    P('What did he lead in Radin?', CH[7], ['a yeshiva', 'a bakery', 'a farm'], 0, 'He led <b>a yeshiva in Radin</b>.')
  ],
  L3: [
    So('Does it need a capital?', ['a name: capital', 'not a name: no capital'], [['Radin', 0], ['Zhetel', 0], ['Mishnah Berurah', 0], ['town', 1], ['store', 1], ['sefer', 1]], 'Names: <b>Radin, Zhetel, Mishnah Berurah</b>. Not names: <b>town, store, sefer</b>.'),
    P(CAP, '', ['radin', 'town', 'store'], 0, '<b>Radin</b> is the name of a town.'),
    P(CAP, '', ['mishnah berurah', 'sefer', 'book'], 0, '<b>Mishnah Berurah</b> is the name of a sefer.'),
    P(CAP, '', ['yehuda', 'boy', 'friend'], 0, '<b>Yehuda</b> is the name of a boy.'),
    P('Which sentence is right?', '', ['He lived in Radin.', 'He lived in radin.', 'He lived In Radin.'], 0, 'A town name gets a capital: <b>Radin</b>.'),
    B('He was born in Zhetel.', 'Fix it. Build it.', 'A town name: <b>Zhetel</b>.', ['zhetel'], { show: fixit('He was born in zhetel.') })
  ],
  big: { label: 'The biography card', pic: '/pics/chofetz-chaim-1923-photo.webp', alt: 'The Chofetz Chaim walking with other men in 1923',
    lines: ['<b>Make a biography card for the Chofetz Chaim.</b>', 'Born, died, known for.'],
    steps: [
      P('Name?', '', ['Rabbi Yisrael Meir Kagan', 'Radin', 'Mishnah Berurah'], 0, '<b>Rabbi Yisrael Meir Kagan.</b>', { to: 'Name: Rabbi Yisrael Meir Kagan' }),
      P('Born?', '', ['1838, in Zhetel', '1933, in Radin', '1923, in a city'], 0, '<b>1838, in Zhetel.</b>', { to: 'Born: 1838, in Zhetel' }),
      P('Died?', '', ['1933, in Radin', '1838, in Zhetel', '1923, in a city'], 0, '<b>1933, in Radin.</b>', { to: 'Died: 1933, in Radin' }),
      P('Known for?', '', ['guarding his tongue', 'running a big farm', 'a store in a city'], 0, '<b>Guarding his tongue.</b>', { to: 'Known for: guarding his tongue' }),
      B('He wrote the Mishnah Berurah.', 'Build his other sefer.', 'He also wrote <b>the Mishnah Berurah</b>.', ['mishnah']),
      So('Sort them.', ['true', 'not true'], [['He was born in Zhetel.', 0], ['He led a yeshiva.', 0], ['He kept every measure full.', 0], ['He was born in Radin.', 1], ['He wrote no sefarim.', 1], ['He closed the store late.', 1]], 'Only <b>true</b> facts go on a biography card.')
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch has an answer. What went wrong?', wrote: 'When did he die? Tzvi Hirsch says: <b>1838.</b>',
    opts: ['That is when he was born.', 'It needs a capital.', 'It is too short.'], right: 0,
    why: 'Born: 1838. Died: <b>1933</b>.', pay: 'Born, then died!',
    fix: B('He died in 1933.', 'Fix it. Build it.', 'Died: <b>1933</b>.', ['1838'], { show: fixit('He died in 1838.') }) },
  mixed: [
    P('What happens right after it sips?', 'A bee sips nectar. It flies back to the hive. It passes the nectar on.', ['It flies back to the hive.', 'It passes the nectar on.', 'It sips some more nectar.'], 0, 'After it sips: <b>it flies back to the hive</b>.'),
    P('How does Eli feel?', 'Eli lost his hat. He looks everywhere. His eyes fill with tears.', ['sad', 'glad', 'sleepy'], 0, 'Tears: <b>sad</b>.'),
    P('What is the message?', 'Avrumi found a wallet. He gave it back to Mr. Levy.', ['Give back what you find.', 'Wallets are brown.', 'Mr. Levy lives on Glen Avenue.'], 0, 'He gave it back: <b>give back what you find</b>.'),
    P('Which word fits?', '<b>The bees are ___ the cells.</b>', ['fanning', 'faning', 'fanneing'], 0, 'Double the n: <b>fanning</b>.')
  ],
  check: [
    P('Where was he born?', NS.text, ['in Ulm, Germany', 'in Princeton', 'in Radin'], 0, 'It says: <b>Albert Einstein was born in 1879 in Ulm, a town in Germany.</b>'),
    P('Which line tells where he died?', CARD2, ['Died: 1955, in Princeton, New Jersey', 'Born: 1879, in Ulm, Germany', 'Known for: big ideas about light, time and space'], 0, '<b>Died: 1955, in Princeton, New Jersey.</b>'),
    P('What is he known for?', CARD2, ['big ideas about light, time and space', 'a big store', 'a long trip'], 0, 'Known for: <b>big ideas about light, time and space</b>.'),
    P('How old was he when he died?', CARD2, ['76', '55', '18'], 0, 'He died a month after his birthday: 1955 \u2212 1879 = <b>76</b>.'),
    P('What did he do as a boy?', NS.text, ['He asked many questions.', 'He ran a store.', 'He lived in America.'], 0, 'It says: <b>As a boy, he asked many questions.</b>'),
    P('Where did he move in 1933?', NS.text, ['to America', 'to Germany', 'to Ulm'], 0, 'It says: <b>In 1933 he moved to America.</b>'),
    P('What did he love to play?', NS.text, ['the violin', 'the drum', 'ball'], 0, 'It says: <b>He loved to play the violin.</b>'),
    W(RT, 'Is the Einstein text a biography? Why?', ['Binyamin', 'Yes. It is the true story of a real man.'], ['Naftali', 'No. It has a compass in it.'], 0, 'A true story of a real person: <b>a biography</b>.', { c: ['Dovid', 'No. A biography is made up.'] }),
    P(CAP, '', ['princeton', 'music', 'prize'], 0, '<b>Princeton</b> is the name of a town.'),
    B('He was born in Ulm.', 'Fix it. Build it.', 'A town name: <b>Ulm</b>.', ['ulm'], { show: fixit('He was born in ulm.') }),
    P('Back to the Chofetz Chaim. What is he known for?', CARD, ['guarding his tongue', 'his big store', 'a long trip'], 0, 'Known for: <b>guarding his tongue</b>.'),
    P('Back to the Chofetz Chaim. Why did he write about lashon hara?', CH[4], ['It hurt people.', 'He had a store.', 'He lived in Radin.'], 0, '<b>It hurt people.</b>')
  ],
  done: { say: 'I can read a biography card!', pic: '/pics/chofetz-chaim-1923-photo.webp', alt: 'The Chofetz Chaim walking with other men in 1923',
    made: 'The biography card', home: 'At home, ask about a Zeidy. When was he born? What is he known for?' }
});
