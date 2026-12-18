/* v2/app/grammar/g3-43.js: Grammar Level 3, Lesson 43: Apostrophes (MECH.L03.12).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 54). Our own sentences.
   The rules taught (one point a screen): (1) in a contraction the apostrophe takes the place of letters left out (doesn't);
   (2) one owner, like Shmuli or Abba: add 's (Shmuli's book); (3) a word that only means more than one gets no apostrophe (two books).
   Break-tested: every owner is one person or animal named in the line (Eli, Abba, Hop, the moon), so 's is the only right owner form
   (boy's and boys' never meet); its and it's are left out (its owns with no apostrophe and would break rule 2); a verb never gets
   one (reads); "Why the apostrophe?" always offers the same three reasons and each is right somewhere ("It should not be there."
   for a plural written with one).
   Two-right test: each pick has one right answer; every tap target is in its line once.
   Who's right?: Chaim (we), Eli (L2), Shmuli (check).
   Builds on: Lesson 42 (contractions with not). Engine: gr-unit.js; g3-apos.js shows each apostrophe big. Story: Eli reads (g1-reads pages). Seat 3L2. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var ONE = 'Which one is written right?', SP = 'Which one is spelled right?', FIT = 'Which word fits?', WHY = 'Why the apostrophe?';
var TO = 'Tap the word that shows an owner.', TL = 'Tap the word with letters left out.', TALL = 'Tap every word with an apostrophe.';
var R = ['Letters are left out.', 'It shows an owner.', 'It should not be there.'];
var why = function (show, right, w) { var o = [R[right]].concat(R.filter(function (x, i) { return i !== right; })); return P(WHY, S(show), o, 0, w); };
/* the cards keep their capitals (Eli's, Abba's): a name with 's is still a name, and the capital never sorts a card here */
var JOBS = ['Letters left out', 'An owner'], JOB = 'What job does the apostrophe do?';
var SJ = function (items, w, o) { return So(JOB, JOBS, items, w, Object.assign({ cards: items, short: items.map(function (c) { return c[0]; }).join(' / ') }, o || {})); };
GRU({
  id: 'gr-g3-43', shufPicks: true, code: 'MECH.L03.12', game: { game: 'case', skill: 'MECH.L03.12' },
  alt: {},
  skill: 'I can use an apostrophe two ways.',
  builds: 'Lesson 42: contractions with not',
  photos: [['/pics/g1-reads-p2.webp', 'Shmuli in glasses and pajamas smiling, and Eli, in pajamas and kippah, tugs Shmuli\'s sleeve with a pleading look; Hop\'s ears show under the bed'], ['/pics/g1-reads-p4.webp', 'Shmuli reads aloud in bed while Eli snuggles beside him, smiling; the open book shows a picture of Shmuli hugging Hop in the bakery and gray lines for text; Hop\'s ears show under the blanket'], ['/pics/g1-reads-p6b.webp', 'Eli, in blue striped pajamas, sounds out the little Hop! book with his finger under the line and his tongue out; Shmuli watches, delighted; Hop peeks from the blanket']],
  hook: { label: 'Eli Reads', title: 'One mark, <em>two</em> jobs.',
    pic: '/pics/g1-reads-cover.webp', alt: 'At night in a cozy bedroom Shmuli and Eli in pajamas sit together in bed sharing a small picture book whose cover shows Hop popping out of a black hat',
    pair: [{ text: 'Eli <b>can\'t</b> sleep.' }, { text: 'Eli reads <b>Shmuli\'s</b> book.' }], point: 'In can\'t, letters are left out. In Shmuli\'s, it shows an owner.',
    lines: ['<b>It is bedtime, but Eli is not sleepy.</b>', 'Shmuli has a book.', 'Today: the two jobs of an apostrophe.'] },
  hookb: P('Why is there an apostrophe in Shmuli\'s?', S('Eli reads Shmuli\'s book.'), ['Shmuli owns the book.', 'Letters are left out.', 'There is more than one Shmuli.'], 0, 'The book belongs to Shmuli: <b>Shmuli\'s book</b>.', { pay: 'An owner!' }),
  warm: [
    P(SP, S('did not'), ['didn\'t', 'did\'nt', 'didnt'], 0, 'The apostrophe goes where the o was: <b>didn\'t</b>.'),
    P(ONE, '', ['Eli\'s pillow is soft.', 'Elis pillow is soft.', 'Eli pillow\'s is soft.'], 0, 'One owner: add \'s. <b>Eli\'s pillow is soft.</b>')
  ],
  teach: [
    { label: 'letters left out', title: 'Job 1: letters <em>left out</em>.', vs: 'Eli does not sleep.', text: 'Eli doesn\'t sleep.',
      steps: [['Does not joins into one word.', [1], 'hA'], ['The apostrophe takes the place of the o.', [1], 'hB']],
      end: 'In a contraction, the apostrophe takes the place of letters left out.' },
    { label: 'an owner', title: 'Job 2: an <em>owner</em>.', vs: 'the book of Shmuli', text: 'Shmuli\'s book is old.',
      steps: [['Shmuli owns the book.', [0], 'hA'], ['One owner: add \'s.', [0], 'hB']],
      end: 'One owner, like Shmuli or Abba: add \'s.' },
    { label: 'more than one', title: 'More than one: <em>no</em> apostrophe.', vs: 'Shmuli\'s book', text: 'Shmuli has two books.',
      steps: [['Books means more than one book.', [3], 'hA'], ['It owns nothing, so no apostrophe.', [3], 'hB']],
      end: 'A word that only means more than one gets no apostrophe.' }
  ],
  we: [
    SJ([['Eli\'s bed', 1], ['didn\'t', 0], ['Abba\'s smile', 1], ['can\'t', 0], ['Hop\'s ears', 1], ['isn\'t', 0]], 'Letters left out: didn\'t, can\'t, isn\'t. An owner: Eli\'s, Abba\'s, Hop\'s.', { hint: 'Is it two words joined, or does someone own something?' }),
    W('Is the apostrophe right? Who\'s right?', S('Eli has two pillow\'s.'), ['Avi', 'Yes. Pillow\'s means more than one.'], ['Chaim', 'No. Pillows only means more than one, so no apostrophe.'], 1, '<b>Eli has two pillows.</b>', { c: ['Dovid', 'Yes. Eli owns them.'], hint: 'Does the pillow own something?', pay: 'Chaim is right!' }),
    T('Hop\'s ears stick out.', ['Hop\'s'], TO, 'The ears belong to Hop: <b>Hop\'s</b>.', { hint: 'Who owns something?' }),
    P(ONE, '', ['Abba\'s smile is big.', 'Abbas smile is big.', 'Abba smile\'s is big.'], 0, 'One owner: add \'s. <b>Abba\'s smile is big.</b>', { hint: 'Who owns the smile?' })
  ],
  levels: ['Level 1: which job?', 'Level 2: owner or more than one', 'Level 3: both jobs'],
  L1: [
    why('It isn\'t late.', 0, 'Is not: letters are left out.'),
    why('Eli\'s bed is soft.', 1, 'The bed belongs to Eli.'),
    SJ([['Shmuli\'s glasses', 1], ['wasn\'t', 0], ['Hop\'s nose', 1], ['don\'t', 0], ['Abba\'s chair', 1], ['aren\'t', 0]], 'Letters left out: wasn\'t, don\'t, aren\'t. An owner: Shmuli\'s, Hop\'s, Abba\'s.'),
    T('Shmuli\'s glasses are on.', ['Shmuli\'s'], TO, 'The glasses belong to Shmuli: <b>Shmuli\'s</b>.'),
    why('Eli reads two book\'s.', 2, 'Books only means more than one: <b>Eli reads two books.</b>'),
    T('Eli didn\'t want to sleep.', ['didn\'t'], TL, '<b>Didn\'t</b> is did and not.')
  ],
  L2: [
    P(ONE, '', ['Eli has two books.', 'Eli has two book\'s.', 'Eli has two books\'.'], 0, 'More than one, owns nothing: <b>books</b>.'),
    P(FIT, S('<b>___ ears are long.</b>'), ['Hop\'s', 'Hops', 'Hops\''], 0, 'The ears belong to Hop: <b>Hop\'s ears are long.</b>'),
    W('How do you write the book of Abba? Who\'s right?', S('the book of Abba'), ['Naftali', 'Abbas book. No mark.'], ['Eli', 'Abba\'s book. One owner: add \'s.'], 1, '<b>Abba\'s book</b>', { c: ['Dovid', 'Abba book\'s.'], pay: 'Eli is right!' }),
    why('Shmuli reads two page\'s.', 2, 'Pages only means more than one: <b>Shmuli reads two pages.</b>'),
    P(FIT, S('<b>Shmuli has three ___.</b>'), ['pillows', 'pillow\'s', 'pillows\''], 0, 'More than one, owns nothing: <b>pillows</b>.'),
    P(FIT, S('<b>___ blanket has stars.</b>'), ['Eli\'s', 'Elis', 'Elis\''], 0, 'The blanket belongs to Eli: <b>Eli\'s blanket</b>.')
  ],
  L3: [
    P(ONE, '', ['Eli\'s book isn\'t long.', 'Elis book isnt long.', 'Eli\'s book is\'nt long.'], 0, 'An owner and a contraction: <b>Eli\'s book isn\'t long.</b>'),
    T('Abba\'s voice is soft. It doesn\'t wake Hop.', ['Abba\'s', 'doesn\'t'], TALL, 'An owner: <b>Abba\'s</b>. Letters left out: <b>doesn\'t</b>.'),
    why('Hop\'s nose twitches.', 1, 'The nose belongs to Hop.'),
    P(ONE, '', ['The boys can\'t sleep.', 'The boy\'s can\'t sleep.', 'The boys cant sleep.'], 0, 'Boys owns nothing; can\'t is can and not: <b>The boys can\'t sleep.</b>'),
    why('Eli wasn\'t tired.', 0, 'Was not: letters are left out.'),
    T('Shmuli\'s book wasn\'t new.', ['wasn\'t'], TL, '<b>Wasn\'t</b> is was and not.')
  ],
  big: { label: 'Eli\'s bedtime note', pic: '/pics/g1-reads-p3.webp', alt: 'Shmuli in pajamas, kippah and glasses pulls a small well-loved book off a shelf of plain-spined books; Hop peeks from behind the books',
    lines: ['<b>Eli writes about bedtime.</b>', 'Fix each line.'],
    steps: [
      P(ONE, S('The note says: <b>Shmulis book is about Hop.</b>'), ['Shmuli\'s book is about Hop.', 'Shmulis book is about Hop.', 'Shmuli book\'s is about Hop.'], 0, 'The book belongs to Shmuli: <b>Shmuli\'s</b>.', { to: '1. Shmuli\'s book is about Hop.' }),
      P(ONE, S('The note says: <b>I cant sleep.</b>'), ['I can\'t sleep.', 'I cant sleep.', 'I ca\'nt sleep.'], 0, 'Cannot: <b>can\'t</b>.', { to: '2. I can\'t sleep.' }),
      P(ONE, S('The note says: <b>We read two book\'s.</b>'), ['We read two books.', 'We read two book\'s.', 'We read two books\'.'], 0, 'More than one, owns nothing: <b>books</b>.', { to: '3. We read two books.' }),
      P(ONE, S('The note says: <b>Abbas hug is warm.</b>'), ['Abba\'s hug is warm.', 'Abbas hug is warm.', 'Abba hug\'s is warm.'], 0, 'The hug belongs to Abba: <b>Abba\'s</b>.', { to: '4. Abba\'s hug is warm.' }),
      T('Hop\'s ears don\'t move.', ['Hop\'s', 'don\'t'], TALL, 'An owner: <b>Hop\'s</b>. Letters left out: <b>don\'t</b>.')
    ] },
  oops: { who: 'Avi', say: 'Avi wrote about Eli. What went wrong?', wrote: 'Avi wrote <b>Eli read\'s a book.</b>',
    opts: ['Reads is a verb. It gets no apostrophe.', 'It needs Eli\'s.', 'Book needs a capital.'], right: 0,
    why: 'Reads is a verb, not an owner: <b>Eli reads a book.</b>', pay: 'No apostrophe!',
    fix: P('Fix it. Which one is right?', S('Eli read\'s a book.'), ['Eli reads a book.', 'Eli reads\' a book.', 'Elis reads a book.'], 0, '<b>Eli reads a book.</b>') },
  mixed: [
    P(SP, S('are not'), ['aren\'t', 'are\'nt', 'arent'], 0, 'The apostrophe goes where the o was: <b>aren\'t</b>.'),
    P(ONE, '', ['Can we read one more page?', 'Can we read one more page.', 'can we read one more page?'], 0, 'It asks: <b>Can we read one more page?</b>'),
    P('Which linking verb fits?', S('<b>The boys ___ sleepy.</b>'), ['are', 'is', 'am'], 0, 'More than one: <b>are</b>.'),
    P('Which title is written right?', '', ['Hop and the Hat', 'Hop And The Hat', 'Hop and the hat'], 0, 'And and the stay small: <b>Hop and the Hat</b>.')
  ],
  check: [
    T('Eli\'s bed is next to the window.', ['Eli\'s'], TO, 'The bed belongs to Eli: <b>Eli\'s</b>.'),
    why('Shmuli isn\'t sleepy.', 0, 'Is not: letters are left out.'),
    SJ([['Abba\'s book', 1], ['wasn\'t', 0], ['Hop\'s tail', 1]], 'Letters left out: wasn\'t. An owner: Abba\'s, Hop\'s.'),
    P(FIT, S('<b>Eli has two ___.</b>'), ['blankets', 'blanket\'s', 'blankets\''], 0, 'More than one, owns nothing: <b>blankets</b>.'),
    W('Is the apostrophe right? Who\'s right?', S('The moon\'s light is bright.'), ['Shmuli', 'Yes. The light belongs to the moon.'], ['Naftali', 'No. It means more than one moon.'], 0, 'One owner: <b>the moon\'s light</b>.', { c: ['Avi', 'No. Letters are left out.'] }),
    P(ONE, '', ['Hop\'s ears are soft.', 'Hops ears are soft.', 'Hop ears\' are soft.'], 0, 'The ears belong to Hop: <b>Hop\'s ears</b>.'),
    why('Eli reads three page\'s.', 2, 'Pages only means more than one: <b>Eli reads three pages.</b>'),
    P(SP, S('do not'), ['don\'t', 'do\'nt', 'dont'], 0, 'The apostrophe goes where the o was: <b>don\'t</b>.'),
    T('Abba didn\'t turn off the light.', ['didn\'t'], TL, '<b>Didn\'t</b> is did and not.'),
    P(FIT, S('<b>___ glasses are on the shelf.</b>'), ['Shmuli\'s', 'Shmulis', 'Shmulis\''], 0, 'The glasses belong to Shmuli: <b>Shmuli\'s</b>.'),
    why('Hop\'s tail is fluffy.', 1, 'The tail belongs to Hop.'),
    T('Shmuli\'s book isn\'t long.', ['Shmuli\'s', 'isn\'t'], TALL, 'An owner: <b>Shmuli\'s</b>. Letters left out: <b>isn\'t</b>.')
  ],
  done: { say: 'I can use apostrophes two ways!', pic: '/pics/g1-reads-p7b.webp', alt: 'The two brothers hug and laugh in bed; the little Hop! book lies open on the blanket; Hop peeks out from under the covers',
    made: 'Eli\'s bedtime note', home: 'Find a word with \'s in a book. Who is the owner?' }
});
