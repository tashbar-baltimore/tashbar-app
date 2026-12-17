/* v2/app/grammar/g3-54.js: Grammar Level 3, Lesson 54: Subject pronouns (GRAM.L03.40).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 68, Subject Pronouns). Our own sentences.
   The rules taught: the doer of the action takes a subject pronoun: I, you, he, it, we, they (never me, him, us, them).
   With two doers (Shmuli and I), take away the other name to test it: I filled the tub, not me filled the tub.
   Break-tested: 'it' in 'It is wet' is a doer here (a thing: the tub); a question (Did he look?) is never used, so the doer always
   comes first; you is a doer too but is the same as an object, so it is never a choice; she left out (boys-only cast); an animal is
   never the noun of a he-or-it choice (the turtle swims: only It is offered, never He).
   Two-right test: every blank names its doer in a note ('(Eli)'), and offers ONE subject pronoun with two object pronouns, so only
   one choice is right English. 'Abba and we went' is grammatical, so we is never a decoy next to a name. Builds with two doers
   joined by and list the swap in alt ('I and Eli ...': not polite, but right English).
   Who's right?: Avi (we), Binyamin (L2), Dovid (check).
   Builds on: Level 3, Lesson 53 (singular and plural pronouns) and Level 2, Lesson 23 (I and me). Story: Pickle the turtle (g2-turtle). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var FT = 'Which pronoun fits?', TS = 'Tap every subject pronoun.', UP = 'Use a pronoun. Build it.', FX = 'Fix it. Build it.', RT = 'Which one is right? Who\'s right?';
var BINS = ['subject pronoun', 'other pronoun', 'noun'];
GRU({
  id: 'gr-g3-54', code: 'GRAM.L03.40', game: { game: 'switch-yard', skill: 'GRAM.L03.40' },
  alt: {
    'Eli and I found a turtle.': ['I and Eli found a turtle.'],
    'Shmuli and I searched.': ['I and Shmuli searched.'],
    'Eli and he smiled.': ['He and Eli smiled.'],
    'Abba and I went to the pond.': ['I and Abba went to the pond.'],
    'Shmuli and I waved.': ['I and Shmuli waved.']
  },
  skill: 'I can use a subject pronoun for the doer.',
  builds: 'Level 3, Lesson 53: singular and plural pronouns',
  photos: [['/pics/g2-turtle-c1p3.webp', 'Shmuli and Eli crouch by a puddle as Shmuli points at a little green turtle'], ['/pics/g2-turtle-c2p1.webp', 'Shmuli pours pebbles and Eli plants a plant in a clear tub with a small pool for the turtle'], ['/pics/g2-turtle-c3p3.webp', 'Shmuli kneels at the glass door and points at Pickle, who looks out at a pond']],
  hook: { label: 'Pickle the turtle', title: 'He, or <em>him</em>?',
    pic: '/pics/g2-turtle-c1p2.webp', alt: 'Eli in red rain boots lands in the biggest puddle with a splash and stares at something wiggling',
    pair: [{ text: '<b>Him</b> found a turtle.' }, { text: '<b>He</b> found a turtle.' }], point: 'The doer takes a subject pronoun: he, not him.',
    lines: ['<b>Eli splashed in a puddle.</b>', '<b>He</b> found a turtle!', 'Today: subject pronouns.'] },
  hookb: P(FT, S('___ found a turtle. (Eli)'), ['He', 'Them', 'Him'], 0, 'Eli does the action: <b>He</b> found a turtle.', { pay: 'He did!' }),
  warm: [
    P('Which pronoun is plural?', '', ['him', 'it', 'they'], 2, '<b>They</b> is more than one.'),
    T('Eli saw it. He smiled.', ['it', 'He'], 'Tap every pronoun.', 'The pronouns: <b>it</b> and <b>He</b>.')
  ],
  teach: [
    { label: 'the doer', title: 'The doer: a subject pronoun.', text: 'Eli splashed. He saw a turtle.',
      steps: [['Who saw it? <b>He</b> did.', [3], 'hA'], ['He does the action: a subject pronoun.', [3, 4], 'hD']],
      end: 'Subject pronouns: I, you, he, it, we, they.' },
    { label: 'he, not him', title: 'He, not him.', text: 'They looked. He found a flat rock.',
      steps: [['The doers: <b>They</b> looked.', [0, 1], 'hA'], ['The doer: <b>He</b> found it.', [3, 4], 'hB']],
      end: 'A doer is never me, him, us or them.' },
    { label: 'two doers', title: 'Shmuli and I', text: 'Shmuli and I filled the tub.',
      steps: [['Two doers: <b>Shmuli and I</b>.', [0, 1, 2], 'hA'], ['Take away Shmuli: <b>I filled the tub.</b>', [2, 3, 4, 5], 'hD']],
      end: 'Not sure? Take away the other name. I filled it, not me filled it.' }
  ],
  we: [
    P(FT, S('___ named the turtle Pickle. (Eli)'), ['Him', 'He', 'Us'], 1, 'Eli does the action: <b>He</b> named the turtle Pickle.', { hint: 'Who did the naming?' }),
    W(RT, S('Eli tells what he and Shmuli did.'), ['Chaim', 'Shmuli and me fed it. Me is a pronoun too.'], ['Avi', 'Shmuli and I fed it. Take away Shmuli: I fed it.'], 1, 'Take away Shmuli: <b>I fed it.</b> So: Shmuli and I fed it.', { c: ['Dovid', 'Me and Shmuli fed it. Me goes first.'], hint: 'Take away Shmuli. Read what is left.', pay: 'Avi got it!' }),
    T('They called me. I ran.', ['They', 'I'], TS, 'The doers: <b>They</b> and <b>I</b>. Me is not a doer.', { hint: 'Who called? Who ran?' }),
    B('We filled the tub.', UP, 'Eli and I: <b>We filled the tub.</b>', ['us'], { show: S('<b>Eli and I</b> filled the tub.'), hint: 'Eli and I do it: we.' })
  ],
  levels: ['Level 1: find the doer', 'Level 2: pick the subject pronoun', 'Level 3: build it'],
  L1: [
    T('He saw us. We saw him.', ['He', 'We'], TS, 'The doers: <b>He</b> and <b>We</b>. Us and him are not doers.'),
    So('Sort the words.', BINS, [['he', 0], ['him', 1], ['pond', 2], ['we', 0], ['us', 1], ['Abba', 2]], 'Subject pronouns: <b>he, we</b>. Other pronouns: <b>him, us</b>. Nouns: <b>pond, Abba</b>.'),
    T('You and I can look.', ['You', 'I'], TS, 'The doers: <b>You</b> and <b>I</b>.'),
    P('Which one is a subject pronoun?', '', ['me', 'them', 'they'], 2, '<b>They</b> can do the action.'),
    T('It was empty. They looked under the table.', ['It', 'They'], TS, 'The doers: <b>It</b> and <b>They</b>.'),
    P('Which one is NOT a subject pronoun?', '', ['me', 'they', 'we'], 0, '<b>Me</b> is never the doer. We and they can be.')
  ],
  L2: [
    P(FT, S('___ found a turtle. (Shmuli and Eli)'), ['He', 'They', 'Them'], 1, 'Two boys do it: <b>They</b> found a turtle.'),
    P(FT, S('___ gave it an apple. (Eli)'), ['He', 'Him', 'Them'], 0, 'Eli does it: <b>He</b> gave it an apple.'),
    P(FT, S('Shmuli and ___ made a home for it.'), ['us', 'me', 'I'], 2, 'Take away Shmuli: <b>I</b> made a home for it.'),
    W(RT, S('Eli and Dov looked. Say it with a pronoun for Dov.'), ['Yehuda', 'Eli and him looked. Him is a pronoun.'], ['Binyamin', 'Eli and he looked. Take away Eli: he looked.'], 1, 'Take away Eli: <b>he looked</b>. So: Eli and he looked.', { c: ['Naftali', 'Him and Eli looked. Him goes first.'], pay: 'Binyamin got it!' }),
    P(FT, S('___ was empty. (the tub)'), ['He', 'It', 'Them'], 1, 'The tub does it: <b>It</b> was empty.'),
    P(FT, S('Abba called ___. (Shmuli and me)'), ['I', 'we', 'us'], 2, 'Abba is the doer. Shmuli and me get called: Abba called <b>us</b>.')
  ],
  L3: [
    B('They looked everywhere.', UP, 'The boys: <b>They looked everywhere.</b>', ['them'], { show: S('<b>The boys</b> looked everywhere.') }),
    B('He looked in the boots.', UP, 'Eli: <b>He looked in the boots.</b>', ['him'], { show: S('<b>Eli</b> looked in the boots.') }),
    B('Shmuli and I searched.', FX, 'Take away Shmuli: I searched. <b>Shmuli and I searched.</b>', ['me'], { show: fixit('Shmuli and me searched.') }),
    B('We saw the door.', UP, 'Eli and I: <b>We saw the door.</b>', ['us'], { show: S('<b>Eli and I</b> saw the door.') }),
    B('It was big.', UP, 'The pond: <b>It was big.</b>', ['them'], { show: S('<b>The pond</b> was big.') }),
    B('Eli and he smiled.', FX, 'Take away Eli: he smiled. <b>Eli and he smiled.</b>', ['him'], { show: fixit('Eli and him smiled.') })
  ],
  big: { label: 'The turtle note', pic: '/pics/g2-turtle-c3p3.webp', alt: 'Shmuli kneels at the glass door and points at Pickle, who stands at the door looking out at a pond',
    lines: ['<b>Shmuli wrote about Pickle.</b>', 'Four doers have the wrong pronoun. Fix them.'],
    steps: [
      T('Eli and me found a turtle. Him named it Pickle. Then it was gone! Them looked everywhere. Us found it by the door.', ['me', 'Him', 'Them', 'Us'], 'Tap the 4 wrong pronouns.', 'Wrong doers: <b>me, Him, Them, Us</b>.', { mark: 'fix', pay: 'All four!' }),
      B('Eli and I found a turtle.', 'Fix it.', 'Take away Eli: I found it. <b>Eli and I found a turtle.</b>', ['me'], { from: 'Eli and me found a turtle.', to: 'Eli and I found a turtle.' }),
      B('He named it Pickle.', 'Fix it.', 'The doer: <b>He named it Pickle.</b>', ['him'], { from: 'Him named it Pickle.', to: 'He named it Pickle.' }),
      B('They looked everywhere.', 'Fix it.', 'The doers: <b>They looked everywhere.</b>', ['them'], { from: 'Them looked everywhere.', to: 'They looked everywhere.' }),
      B('We found it by the door.', 'Fix it.', 'The doers: <b>We found it by the door.</b>', ['us'], { from: 'Us found it by the door.', to: 'We found it by the door.' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote about the pond. What went wrong?', wrote: 'Abba and <b>me</b> went to the pond.',
    opts: ['Take away Abba: I went. Use I.', 'Pond needs a capital.', 'Went needs -ed.'], right: 0,
    why: 'Take away Abba: I went. <b>Abba and I went to the pond.</b>', pay: 'I!',
    fix: B('Abba and I went to the pond.', FX, 'Take away Abba: I went. <b>Abba and I went to the pond.</b>', ['me'], { show: fixit('Abba and me went to the pond.') }) },
  mixed: [
    P('Which pronoun is plural?', '', ['us', 'him', 'it'], 0, '<b>Us</b> is more than one.'),
    P('Which pronoun matches?', S('The apple was red. ___ was sweet.'), ['He', 'It', 'They'], 1, 'An apple is a thing: <b>It</b> was sweet.'),
    P('Which is the plural of fox?', '', ['foxes', 'foxies', 'foxs'], 0, 'Fox ends in x: add es. <b>Foxes</b>.'),
    P(FT, S('___ hid in the boots. (Shmuli)'), ['They', 'Him', 'He'], 2, 'Shmuli does it: <b>He</b> hid in the boots.')
  ],
  check: [
    T('We called him. He came.', ['We', 'He'], TS, 'The doers: <b>We</b> and <b>He</b>.'),
    P(FT, S('___ swam in the pond. (the turtle)'), ['Him', 'It', 'Them'], 1, 'The turtle does it: <b>It</b> swam in the pond.'),
    B('They clapped.', UP, 'Abba and Zeidy: <b>They clapped.</b>', ['them'], { show: S('<b>Abba and Zeidy</b> clapped.') }),
    P(FT, S('Dov and ___ ran in.'), ['him', 'me', 'I'], 2, 'Take away Dov: <b>I</b> ran in.'),
    W(RT, S('Shmuli tells what he and Eli did.'), ['Dovid', 'Eli and I watched. Take away Eli: I watched.'], ['Chaim', 'Eli and me watched. Me is a pronoun.'], 0, 'Take away Eli: <b>I watched.</b> So: Eli and I watched.', { c: ['Avi', 'Me and Eli watched. Me goes first.'] }),
    So('Sort the words.', BINS, [['they', 0], ['them', 1], ['tub', 2], ['I', 0], ['me', 1], ['Shmuli', 2]], 'Subject pronouns: <b>they, I</b>. Other pronouns: <b>them, me</b>. Nouns: <b>tub, Shmuli</b>.'),
    P('Which one is a subject pronoun?', '', ['they', 'him', 'us'], 0, '<b>They</b> can do the action.'),
    B('He found the turtle.', UP, 'Shmuli: <b>He found the turtle.</b>', ['him'], { show: S('<b>Shmuli</b> found the turtle.') }),
    P(FT, S('Zeidy hugged ___. (Eli)'), ['he', 'him', 'they'], 1, 'Zeidy is the doer. Eli gets the hug: Zeidy hugged <b>him</b>.'),
    B('Shmuli and I waved.', FX, 'Take away Shmuli: I waved. <b>Shmuli and I waved.</b>', ['me'], { show: fixit('Shmuli and me waved.') }),
    T('It is wet. We are wet.', ['It', 'We'], TS, 'The doers: <b>It</b> and <b>We</b>.'),
    P(FT, S('___ came home. (Eli and I)'), ['We', 'Us', 'They'], 0, 'Eli and I do it: <b>We</b> came home.')
  ],
  done: { say: 'I can use subject pronouns!', pic: '/pics/g2-turtle-c3p4.webp', alt: 'Abba, Shmuli and Eli watch from a rock as Pickle swims happily in a pond',
    made: 'The turtle note', home: 'Tell what you and a friend did. Start with: My friend and I.' }
});
