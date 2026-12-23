/* v2/app/grammar/g3-58.js: Grammar Level 3, Lesson 58: Stand-alone and reflexive pronouns (GRAM.L03.44).
   SOURCE: skill and order from her Grade 3 grammar book (lessons 75-76). Our own sentences.
   The rules taught: mine, yours, his, ours, theirs tell whose with no noun after them (The ball is mine.).
   A -self word points back to the doer (Dov hurt himself.). One: myself, himself. More than one: ourselves, themselves.
   Break-tested: hisself, theirselves, ourself are not words (the oops and the 'real word' picks); his is both kinds, so it is
   never a sort card; yourself/yourselves (one or more) is left out; her/hers/herself are left out (boys-only cast).
   Two-right test: a -self blank where 'him' or 'them' (someone else) also makes sense carries a note that pins the doer
   ('(Dov got hurt.)', '(Each boy dried his own self.)'); a stand-alone blank names the speaker or the owner. Builds whose -self
   word can move ('Shaul himself drew the hawk.') list it in alt. Decoys are non-words (hisself) or need a noun after them (my).
   Who's right?: Avi (we), Yehuda (L2), Avrumi (check).
   Builds on: Level 3, Lesson 57 (possessive pronouns). Story: Shaul Can Draw (g2-draw). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WW = 'Which word fits?', TS = 'Tap each word like mine. No noun comes after it.', SF = 'Use a -self word. Build it.', UP = 'Use a pronoun. Build it.', RT = 'Which one is right? Who\'s right?', RW = 'Which one is a real word?';
var BINS = ['like mine: no noun after', '-self word', 'like my: noun after'];
GRU({
  id: 'gr-g3-58', code: 'GRAM.L03.44', game: { game: 'switch-yard', skill: 'GRAM.L03.44' },
  alt: { 'Shaul drew the hawk himself.': ['Shaul himself drew the hawk.'], 'I swept it myself.': ['I myself swept it.'] },
  skill: 'I can use mine and myself.',
  builds: 'Level 3, Lesson 57: possessive pronouns',
  photos: [['/pics/g2-draw-c1p2.webp', 'The ball sails over the tall brick wall as Shmuli holds his head and Dov looks sheepish'], ['/pics/g2-draw-c2p2.webp', 'Shaul kneels on the stone path finishing a big chalk hawk while Hop stares at it'], ['/pics/g2-draw-c3p3.webp', 'Shaul gives the soccer ball a huge kick over the tall brick wall as Shmuli and Dov watch']],
  hook: { label: 'Over the wall', title: '<em>My</em> ball, or <em>mine</em>?',
    pic: '/pics/g2-draw-c1p2.webp', alt: 'The ball sails over the tall brick wall as Shmuli holds his head and Dov looks sheepish',
    pair: [{ text: 'It is <b>my</b> ball.' }, { text: 'The ball is <b>mine</b>.' }], point: 'Mine tells whose. No noun comes after it.',
    lines: ['<b>Shmuli\'s ball flew over the wall.</b>', 'He said, "It is mine!"', 'Today: mine and myself.'] },
  hookb: P(WW, S('Shmuli says: The ball is ___.'), ['my', 'mine', 'myself'], 1, 'No noun after it: <b>mine</b>.', { pay: 'Mine!' }),
  warm: [
    P(WW, S('Dov kicked ___ ball. (It is Shmuli\'s.)'), ['his', 'him', 'himself'], 0, 'It is Shmuli\'s: <b>his</b> ball.'),
    P('Which one is right?', '', ['They kicks.', 'He kick.', 'They kick.'], 2, 'They: no -s. <b>They kick.</b>')
  ],
  teach: [
    { label: 'mine', title: 'Whose? <em>Mine</em>.', text: 'I have a ball. The ball is mine.',
      steps: [['The owner: <b>I</b>.', [0], 'hA'], ['<b>Mine</b>: no noun after it.', [8], 'hD']],
      end: 'Mine, yours, his, ours, theirs: no noun after.' },
    { label: 'himself', title: 'He did it to <em>himself</em>.', text: 'Dov fell. He hurt himself.',
      steps: [['The doer: <b>Dov</b>.', [0], 'hA'], ['<b>Himself</b> points back to Dov.', [5], 'hD']],
      end: 'A -self word points back to the doer.' },
    { label: 'themselves', title: 'Two doers: <em>themselves</em>.', text: 'Shmuli and Dov hid. They hid themselves well.',
      steps: [['The doers: <b>Shmuli and Dov</b>.', [0, 1, 2], 'hA'], ['<b>Themselves</b>. Theirselves is not a word.', [7], 'hD']],
      end: 'One: myself, himself. More: ourselves, themselves.' }
  ],
  we: [
    P(WW, S('Dov says: That red kippah is ___.'), ['myself', 'mine', 'my'], 1, 'Dov is talking. No noun after it: <b>mine</b>.', { hint: 'No noun comes after the blank.' }),
    W(RT, S('Shaul tripped on the path. He hurt ___.'), ['Chaim', 'He hurt hisself. It is his own self.'], ['Naftali', 'He hurt him. Him is one boy.'], 2, 'Shaul is the doer: <b>He hurt himself.</b> Hisself is not a word.', { c: ['Avi', 'He hurt himself. Shaul is the doer.'], hint: 'Who got hurt? The doer.', pay: 'Avi got it!' }),
    T('The ball is ours. The chalk is his.', ['ours', 'his'], TS, 'No noun after them: <b>ours</b>, <b>his</b>.', { hint: 'Find the whose words at the end.' }),
    B('Shaul drew the hawk himself.', SF, 'No one helped: <b>Shaul drew the hawk himself.</b>', ['hisself'], { show: S('Shaul drew the hawk. No one helped <b>Shaul</b>.'), hint: 'One doer, Shaul: himself.' })
  ],
  levels: ['Level 1: find the word', 'Level 2: pick the word', 'Level 3: build it'],
  L1: [
    T('Is this ball yours? No, it is theirs.', ['yours', 'theirs'], TS, 'No noun after them: <b>yours</b>, <b>theirs</b>.'),
    So('Sort the words.', BINS, [['mine', 0], ['myself', 1], ['my', 2], ['theirs', 0], ['themselves', 1], ['their', 2]], 'No noun after: <b>mine, theirs</b>. -self words: <b>myself, themselves</b>. Noun after: <b>my, their</b>.'),
    P(RW, '', ['himselfs', 'himself', 'hisselfs'], 1, '<b>Himself</b> is the word.'),
    T('I kicked it myself. The ball is mine.', ['mine'], TS, 'No noun after it: <b>mine</b>. Myself points back.'),
    P(RW, '', ['ourselves', 'ourselfs', 'usselves'], 0, '<b>Ourselves</b> is the word.'),
    T('The chalk is his. Shaul saw himself in the window.', ['himself'], 'Tap the word that points back.', 'It points back to Shaul: <b>himself</b>.')
  ],
  L2: [
    P(WW, S('Shaul looked at ___ in the window. (He saw his own face.)'), ['him', 'himself', 'himselves'], 1, 'His own face: <b>himself</b>.'),
    P(WW, S('Dov says: That chalk is not ___. It is Shaul\'s.'), ['mine', 'my', 'myself'], 0, 'No noun after it: <b>mine</b>.'),
    P(WW, S('Shmuli and Dov dried ___ off. (Each boy dried his own self.)'), ['themselves', 'their', 'theirselves'], 0, 'Two doers: <b>themselves</b>.'),
    W(RT, S('Shmuli says it. The ball is for Shmuli and Dov.'), ['Yehuda', 'The ball is ours. Shmuli is one of the owners.'], ['Chaim', 'The ball is mine. Shmuli is talking.'], 0, 'Shmuli is talking, and two boys own it: <b>ours</b>.', { c: ['Binyamin', 'The ball is theirs. Two boys own it.'], pay: 'Yehuda got it!' }),
    P(WW, S('Shmuli says: I kicked it ___. (No one helped me.)'), ['me', 'myself', 'myselves'], 1, 'I am the doer: <b>myself</b>.'),
    P(WW, S('Shaul says: The hawk is ___. (Shaul drew it.)'), ['mine', 'my', 'myself'], 0, 'Shaul is talking: <b>mine</b>.')
  ],
  L3: [
    B('The ball is his.', 'Use a pronoun for Dov\'s. Build it.', 'One owner, no noun after: <b>The ball is his.</b>', ['he'], { show: S('The ball is <b>Dov\'s</b>.') }),
    B('Dov hurt himself.', SF, 'Dov is the doer: <b>Dov hurt himself.</b>', ['hisself'], { show: S('Dov fell. He hurt <b>Dov</b>.') }),
    B('The ball is theirs.', UP, 'Two owners: <b>The ball is theirs.</b>', ['them'], { show: S('The ball is <b>Shmuli and Dov\'s</b>.') }),
    B('The hawk is mine.', 'Shaul says it. Build it.', 'Shaul is talking: <b>The hawk is mine.</b>', ['my'], { show: S('The hawk is <b>Shaul\'s</b>.') }),
    B('We hid ourselves.', SF, 'We are the doers: <b>We hid ourselves.</b>', ['ourself'], { show: S('Shmuli says: <b>We</b> hid. Nobody saw us.') }),
    B('The chalk is ours.', 'Dov says it. Build it.', 'Dov is one owner: <b>The chalk is ours.</b>', ['us'], { show: S('The chalk is for <b>Dov and Shaul</b>.') })
  ],
  big: { label: 'The wall note', pic: '/pics/g2-draw-c3p3.webp', alt: 'Shaul gives the soccer ball a huge kick over the tall brick wall as Shmuli and Dov watch',
    lines: ['<b>Dov wrote about the wall.</b>', 'He names people again and again. Use pronouns.'],
    steps: [
      B('The ball is ours.', 'Dov wrote it. Use a pronoun.', 'Dov is one owner: <b>The ball is ours.</b>', ['us'], { from: 'The ball is Shmuli and Dov\'s.', to: 'The ball is ours.' }),
      B('Shaul drew a hawk by himself.', 'Use a -self word for Shaul.', 'Shaul is the doer: <b>Shaul drew a hawk by himself.</b>', ['hisself'], { from: 'Shaul drew a hawk by Shaul.', to: 'Shaul drew a hawk by himself.' }),
      B('The chalk is his.', 'Use a pronoun for Shaul\'s.', 'One owner: <b>The chalk is his.</b>', ['he'], { from: 'The chalk is Shaul\'s.', to: 'The chalk is his.' }),
      B('We laughed at ourselves.', 'Dov wrote it. Use a -self word.', 'We are the doers: <b>We laughed at ourselves.</b>', ['ourself'], { from: 'We laughed at Shmuli and me.', to: 'We laughed at ourselves.' }),
      B('Shaul was proud of himself.', 'Use a -self word for Shaul.', 'Shaul is the doer: <b>Shaul was proud of himself.</b>', ['hisself'], { from: 'Shaul was proud of Shaul.', to: 'Shaul was proud of himself.' })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote about the hawk. What went wrong?', wrote: 'Shaul drew the hawk <b>hisself</b>.',
    opts: ['Hisself is not a word: himself.', 'Hawk needs a capital.', 'Drew needs an s.'], right: 0,
    why: 'The word is himself: <b>Shaul drew the hawk himself.</b>', pay: 'Himself!',
    fix: B('Shaul drew the hawk himself.', 'Fix it. Build it.', 'The word is himself: <b>Shaul drew the hawk himself.</b>', ['hisself'], { show: fixit('Shaul drew the hawk hisself.') }) },
  mixed: [
    P(WW, S('Shmuli says: I lost ___ ball.'), ['mine', 'my', 'me'], 1, 'A noun comes after it: <b>my</b> ball.'),
    P('Which pronoun fits?', S('Shmuli says: Shaul waved at ___.'), ['me', 'my', 'myself'], 0, 'Shmuli is the one talking. After at: <b>me</b>.'),
    P('Which pronoun fits?', S('Shaul kicked the ball to ___. (Dov)'), ['he', 'his', 'him'], 2, 'After to: <b>him</b>.'),
    P(WW, S('Shmuli and Dov lost ___ ball.'), ['they', 'their', 'them'], 1, 'A noun comes after it: <b>their</b> ball.')
  ],
  check: [
    T('This chalk is mine. That ball is yours.', ['mine', 'yours'], TS, 'No noun after them: <b>mine</b>, <b>yours</b>.'),
    P(WW, S('Dov fell and hurt ___. (Dov got hurt.)'), ['himself', 'him', 'hisself'], 0, 'Dov is the doer: <b>himself</b>.'),
    B('The ball is theirs.', UP, 'Two owners: <b>The ball is theirs.</b>', ['them'], { show: S('The ball is <b>Shmuli and Dov\'s</b>.') }),
    P(RW, '', ['theirselfs', 'themselves', 'themselfs'], 1, '<b>Themselves</b> is the word.'),
    W(RT, S('Shaul says it. He drew the hawk.'), ['Chaim', 'The hawk is mine. Shaul is talking.'], ['Avrumi', 'The hawk is his. It is Shaul\'s.'], 0, 'Shaul is talking about his own hawk: <b>mine</b>.', { c: ['Naftali', 'The hawk is ours. The boys share it.'] }),
    So('Sort the words.', BINS, [['ours', 0], ['ourselves', 1], ['our', 2], ['yours', 0], ['myself', 1], ['my', 2]], 'No noun after: <b>ours, yours</b>. -self words: <b>ourselves, myself</b>. Noun after: <b>our, my</b>.'),
    P(WW, S('Shmuli says: I saw ___ in the window. (It was my own face.)'), ['me', 'meself', 'myself'], 2, 'My own face: <b>myself</b>.'),
    B('I swept it myself.', 'Shmuli says it. Use a -self word.', 'I am the doer: <b>I swept it myself.</b>', ['meself'], { show: S('<b>I</b> swept it. No one helped me.') }),
    P(WW, S('Shmuli and Dov say: The ball is ___.'), ['ours', 'theirs', 'our'], 0, 'They are talking about their own ball: <b>ours</b>.'),
    T('The ball is his. Dov hurt himself.', ['himself'], 'Tap the word that points back.', 'It points back to Dov: <b>himself</b>.'),
    P(WW, S('The boys dried ___ off. (Each boy dried his own self.)'), ['their', 'themselves', 'theirself'], 1, 'Two doers: <b>themselves</b>.'),
    B('The hawk is his.', 'Use a pronoun for Shaul\'s. Build it.', 'One owner, no noun after: <b>The hawk is his.</b>', ['he'], { show: S('The hawk is <b>Shaul\'s</b>.') })
  ],
  done: { say: 'I can use mine and myself!', pic: '/pics/g2-draw-c3p4.webp', alt: 'Shmuli and Dov lie laughing on the lawn while Shaul grins and points over the wall to his own house',
    made: 'The wall note', home: 'Name two things that are yours. Use mine and myself.' }
});
