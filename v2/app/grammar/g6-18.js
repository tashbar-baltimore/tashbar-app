/* v2/app/grammar/g6-18.js: Grammar Level 6, Lesson 18: Interrogative and demonstrative pronouns (GRAM.L06.18). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the Chanukah concert).
   The rules taught, each checked against words that could break it:
   - Interrogative pronouns ask: who, whom, whose, which, what. Who asks for the doer (answer with he); whom comes after to, for,
     with (answer with him); whose asks for the owner; which asks you to choose.
   - Demonstrative pronouns point: this (one, near), these (more, near), that (one, far), those (more, far). Them never points.
   - Breakers: 'Whom did you see?' (many say who: two right): whom is asked only after to, for or with; which or what before a noun
     (which song / what song: both right): never both offered; near or far with no word to show it: every blank says here or far
     (here in my bag, way over there); them as a pointing word: only in a line to fix; an echo question (Did you give it to whom?):
     in alt for every build whose tiles make it, and 'My boots are those.' too.
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere, same capital (MISTAKES 47).
   Who's right?: Avrumi right in Together, Binyamin in the check.
   Builds on: Level 6, Lesson 17 (reflexive and intensive pronouns). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var FIXP = 'Fix the pronoun. Build it.';
var TQ = 'Tap the interrogative pronoun.', TD = 'Tap the demonstrative pronoun.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-18', code: 'GRAM.L06.18', per: 5, shufPicks: true,
  skill: 'I can use interrogative and demonstrative pronouns.',
  builds: 'Level 6, Lesson 17: reflexive and intensive pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L06.18' },
  alt: { 'To whom did you give it?': ['Did you give it to whom?'], 'Those are my boots.': ['My boots are those.'],
    'For whom is the gift?': ['The gift is for whom?'], 'Those are the singers.': ['The singers are those.'],
    'With whom did Ezra sing?': ['Did Ezra sing with whom?'], 'Those are the new robes.': ['The new robes are those.'],
    'To whom will you give the flowers?': ['Will you give the flowers to whom?'], 'For whom did the choir sing?': ['Did the choir sing for whom?'],
    'Those are our seats.': ['Our seats are those.'] },
  photos: [['/pics/lang-mech7-choir-concert.webp', 'A boys\' choir sings at a school Chanukah concert by a lit menorah'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy writes at the newsletter desk']],
  hook: { label: 'Who or whom', title: 'Who or <em>whom</em>?',
    pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at a school Chanukah concert by a lit menorah',
    pair: [{ text: 'To <b>who</b> did you give the music?' }, { text: 'To <b>whom</b> did you give the music?' }],
    point: 'Answer it: I gave it to <b>him</b>. Him goes with <b>whom</b>.',
    lines: ['To who did you give the music?', 'To whom did you give the music?'] },
  hookb: P(FIT, '<b>___ sang the solo?</b>', ['Who', 'Whose', 'What'], 0, 'Answer it: <b>he</b> sang. He goes with <b>Who</b>.', { pay: 'Who!' }),
  warm: [
    T('Ezra hurt himself.', ['himself'], 'Tap the reflexive pronoun.', 'Ezra did it to Ezra: <b>himself</b>.'),
    F('Tap every sentence with an intensive pronoun.', ['I myself sang.', 'Ezra hurt himself.', 'We ourselves cleaned up.', 'They warmed themselves.'], ['I myself sang.', 'We ourselves cleaned up.'], 'Take out <b>myself</b> and <b>ourselves</b>: the sentences still work.')
  ],
  teach: [
    { label: 'who and whom', title: 'Who or <em>whom</em>?', text: 'Who sang? To whom did he sing?',
      steps: [['<b>Who</b> asks for the doer. He sang.', [0, 1], 'hA'], ['<b>Whom</b> comes after to, for or with.', [3, 4], 'hB']],
      end: 'Answer with he: who. Answer with him: whom.' },
    { label: 'whose and which', title: 'Whose or <em>which</em>?', text: 'Whose is this? Which is yours?',
      steps: [['<b>Whose</b> asks for the owner.', [0], 'hA'], ['<b>Which</b> asks you to choose.', [4], 'hB']],
      end: 'Interrogative pronouns ask: who, whom, whose, which, what.' },
    { label: 'near or far', title: 'Near or <em>far</em>', vs: 'Them are my boots.', text: 'Those are my boots.',
      steps: [['<b>Those</b> points: more than one, far.', [0], 'hA'], ['Them never points. So: <b>Those</b>.', [0], 'hB']],
      end: 'Demonstrative pronouns point. Near: this (one), these (more). Far: that (one), those (more).' }   /* REV-GR6A 2026-12-22: the word demonstrative was asked and never taught */
  ],
  we: [
    P(FIT, '<b>For ___ is this music?</b>', ['whom', 'who', 'whose'], 0, 'After for: <b>whom</b>. It is for him.', { hint: 'Answer it: for him, or for he?' }),
    P(FIT, '<b>___ is my seat, right here.</b>', ['This', 'That', 'Those'], 0, 'One, and near: <b>This</b>.', { hint: 'One or more? Near or far?' }),
    F('Tap every interrogative pronoun.', ['who', 'this', 'which', 'those'], ['who', 'which'], '<b>Who</b> and <b>which</b> ask. This and those point.', { hint: 'Which words ask?' }),
    W('Who is right?', '<b>With ___ did you sing?</b> Which fits?', ['Avrumi', 'Whom. It comes after with.'], ['Yehuda', 'Who. Who sang with you?'], 0, 'After with: <b>whom</b>. I sang with him.', { c: ['Binyamin', 'Whose. It asks about a person.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: who, whom, whose, which, what', 'Level 2: this, that, these, those', 'Level 3: fix the pronoun'],
  L1: [
    P(FIT, '<b>___ led the choir tonight?</b>', ['Who', 'Whose', 'What'], 0, 'Answer it: <b>he</b> led. So: <b>Who</b>.'),
    P(FIT, '<b>To ___ did you give the tickets?</b>', ['whom', 'who', 'whose'], 0, 'After to: <b>whom</b>. To him.'),
    P(FIT, '<b>___ is this hat? Is it yours?</b>', ['Whose', 'Who', 'These'], 0, 'It asks for the owner: <b>Whose</b>.'),
    P(FIT, '<b>___ of the two songs is longer?</b>', ['Which', 'What', 'Who'], 0, 'Choose one of two: <b>Which</b>.'),
    P(FIT, '<b>___ did the rebbe say?</b>', ['What', 'Who', 'Whose'], 0, 'It asks for the thing he said: <b>What</b>.'),
    T('Who set up the menorah?', ['Who'], TQ, '<b>Who</b> asks for the doer.'),
    P(FIT, '<b>Ezra asked ___ sang first.</b>', ['who', 'whom', 'whose'], 0, 'Answer it: <b>he</b> sang first. So: <b>who</b>.')
  ],
  L2: [
    P(FIT, '<b>See the boys way over there? ___ are the singers.</b>', ['Those', 'These', 'This'], 0, 'More than one, and far: <b>Those</b>.'),
    P(FIT, '<b>Here in my bag! ___ are the songs.</b>', ['These', 'Those', 'That'], 0, 'More than one, and near: <b>These</b>.'),
    P(FIT, '<b>See the hall across the street? ___ is ours.</b>', ['That', 'This', 'These'], 0, 'One, and far: <b>That</b>.'),
    F('Tap every demonstrative pronoun.', ['these', 'whom', 'that', 'which'], ['these', 'that'], '<b>These</b> and <b>that</b> point. Whom and which ask.'),
    P(FIT, '<b>___ are my boots by the far door.</b>', ['Those', 'These', 'That'], 0, 'More than one, and far: <b>Those</b>.'),
    T('This is the best song.', ['This'], TD, '<b>This</b> points at one song, near.'),
    P(FIT, '<b>Here is a lost scarf. Ask Ezra ___ it is.</b>', ['whose', 'who', 'whom'], 0, 'It asks for the owner: <b>whose</b>.')
  ],
  L3: [
    B('To whom did you give it?', FIXP, 'After to: <b>whom</b>.', ['who'], { show: S('To who did you give it?') }),
    B('Those are my boots.', FIXP, 'Them never points: <b>Those</b>.', ['them'], { show: S('Them are my boots.') }),
    B('Who sang the solo?', FIXP, 'He sang: <b>Who</b>.', ['whom'], { show: S('Whom sang the solo?') }),
    B('For whom is the gift?', FIXP, 'After for: <b>whom</b>.', ['who'], { show: S('For who is the gift?') }),
    B('Those are the singers.', FIXP, 'Them never points: <b>Those</b>.', ['them'], { show: S('Them are the singers.') }),
    B('With whom did Ezra sing?', FIXP, 'After with: <b>whom</b>.', ['who'], { show: S('With who did Ezra sing?') })
  ],
  big: { label: 'Fix the concert questions', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at a school Chanukah concert by a lit menorah',
    lines: ['<b>Menachem\'s questions for the choir:</b>', 'Them are the new robes. To who will you give the flowers? Whom led the songs? For who did the choir sing?'],
    steps: [
      B('Those are the new robes.', FIXP, 'Them never points: <b>Those</b>.', ['them'], { from: 'Them are the new robes.', to: 'Those are the new robes.' }),
      B('To whom will you give the flowers?', FIXP, 'After to: <b>whom</b>.', ['who'], { from: 'To who will you give the flowers?', to: 'To whom will you give the flowers?' }),
      B('Who led the songs?', FIXP, 'He led: <b>Who</b>.', ['whom'], { from: 'Whom led the songs?', to: 'Who led the songs?' }),
      B('For whom did the choir sing?', FIXP, 'After for: <b>whom</b>.', ['who'], { from: 'For who did the choir sing?', to: 'For whom did the choir sing?' }),
      P('Which word in the questions points?', '', ['Those', 'whom', 'Who'], 0, '<b>Those</b> points at the robes.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Whom is singing the solo?</b>',
    opts: ['He is singing. Use Who.', 'Solo needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Answer it: he is singing. <b>Who is singing the solo?</b>', pay: 'Who!',
    fix: B('Who is singing the solo?', 'Fix it. Build it.', 'He is singing: <b>Who</b>.', ['whom']) },
  mixed: [
    T('Ezra himself hung the lights.', ['himself'], 'Tap the intensive pronoun.', 'Take it out: Ezra hung the lights. Still works.'),
    T('Both of the boys sang.', ['Both'], 'Tap the indefinite pronoun.', '<b>Both</b> is the subject. It means two.'),
    P(FIT, '<b>___ played the violin?</b>', ['Who', 'Whose', 'What'], 0, 'Answer it: <b>he</b> played. So: <b>Who</b>.'),
    T('Akiva sang, and the boys clapped for him.', ['Akiva', 'him'], 'Tap the pronoun and its antecedent.', '<b>Him</b> stands for <b>Akiva</b>.')
  ],
  check: [
    P(FIT, '<b>___ brought the music stand?</b>', ['Who', 'Whose', 'What'], 0, 'Answer it: <b>he</b> brought it. So: <b>Who</b>.'),
    P(FIT, '<b>To ___ should we send the photos?</b>', ['whom', 'who', 'whose'], 0, 'After to: <b>whom</b>.'),
    P(FIT, '<b>Here in my hand! ___ are the tickets.</b>', ['These', 'Those', 'That'], 0, 'More than one, and near: <b>These</b>.'),
    F('Tap every interrogative pronoun.', ['whose', 'these', 'what', 'that'], ['whose', 'what'], '<b>Whose</b> and <b>what</b> ask.'),
    B('Those are our seats.', FIXP, 'Them never points: <b>Those</b>.', ['them'], { show: S('Them are our seats.') }),
    P(FIT, '<b>See the bus way down the block? ___ is ours.</b>', ['That', 'This', 'These'], 0, 'One, and far: <b>That</b>.'),
    P(FIT, '<b>Yisroel asked ___ won the prize.</b>', ['who', 'whom', 'whose'], 0, 'Answer it: <b>he</b> won. So: <b>who</b>.'),
    W('Who is right?', '<b>Here on my plate! ___ are the latkes.</b> Which fits?', ['Avrumi', 'Those. There are many latkes.'], ['Binyamin', 'These. More than one, and near.'], 1, 'More than one, and near: <b>These</b>.', { c: ['Yehuda', 'This. It is my plate.'] }),
    P(FIT, '<b>Two gloves are left. Ask Dov ___ they are.</b>', ['whose', 'who', 'whom'], 0, 'It asks for the owner: <b>whose</b>.'),
    B('For whom is the gift?', FIXP, 'After for: <b>whom</b>.', ['who'], { show: S('For who is the gift?') }),
    P(FIT, '<b>___ of the songs do you like best?</b>', ['Which', 'Who', 'Those'], 0, 'Choose one: <b>Which</b>.'),
    T('That is the stage.', ['That'], TD, '<b>That</b> points at one thing.')
  ],
  done: { say: 'I can use interrogative and demonstrative pronouns!', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at a school Chanukah concert by a lit menorah',
    made: 'Menachem\'s concert questions, fixed', home: 'Write two questions: one with who, one with whom.' }
});
