/* v2/app/grammar/g6-13.js: Grammar Level 6, Lesson 13: Personal pronouns, subject and object case (GRAM.L06.13). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the thank-you note).
   The rules taught, each checked against words that could break it:
   - Subject pronouns (I, he, we, they) do the action. Object pronouns (me, him, us, them) get the action or come after a word
     like to, for, with or between.
   - Breakers left out: 'than I / than me' and 'It is I / It is me' (both said); she and her (a boys' world); you and it (the same
     for subject and object, so never a choice that the job decides); 'us boys / we boys'; who and whom (Lesson 18); myself
     (Lesson 17, used once as a wrong reason).
   - With two people, cover the other name. 'I and Ezra' is right English but not polite: every build that can be turned round
     lists the turned order in alt when the tiles can make it.
   TWO-RIGHT TEST: every 'Which word fits?' offers the subject and object form of one pronoun and one more pronoun in the wrong
   form for that spot ('Akiva and us', 'drove they'); no blank starts a sentence; every right answer was read in place.
   Who's right?: Yehuda right in Together, Avrumi in the check (MISTAKES 85). Builds on: Level 6, Lesson 12 (verbs that need an
   object) and Lesson 6 (direct objects). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var SUBQ = 'Which word is the subject?';
var OBJQ = 'Which word is an object pronoun?';
var FIXP = 'Fix the pronoun. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-13', code: 'GRAM.L06.13', per: 5,
  skill: 'I can use subject and object pronouns.',
  builds: 'Level 6, Lesson 12: verbs that need an object',
  game: { game: 'switch-yard', skill: 'GRAM.L06.13' },
  alt: {
    'Ezra and I fixed the sign.': ['I and Ezra fixed the sign.'],
    'Abba drove him and me home.': ['Abba drove me and him home.'],
    'Zeidy sat between Ezra and me.': ['Zeidy sat between me and Ezra.'],
    'Zeidy drove Menachem and me to the hall.': ['Zeidy drove me and Menachem to the hall.'],
    'Rabbi Rosen gave Ezra and me a prize.': ['Rabbi Rosen gave me and Ezra a prize.'],
    'The rebbe called Ezra and me.': ['The rebbe called me and Ezra.'],
    'Ezra and I wrote this note.': ['I and Ezra wrote this note.'] },
  photos: [['/pics/lang-mech7-red-pen-proof.webp', 'A boy circles a word on the sale notice with a red pen'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy marks the newsletter page with a red pen']],
  hook: { label: 'Subject and object pronouns', title: 'Me or <em>I</em>?',
    pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy circles a word on the sale notice with a red pen',
    pair: [{ text: 'Ezra and <b>me</b> fixed the sign.' }, { text: 'Ezra and <b>I</b> fixed the sign.' }],
    point: 'Number 2 is right. Cover Ezra: <b>I fixed the sign</b>.',
    lines: ['Ezra and me fixed the sign.', 'Ezra and I fixed the sign.'] },
  hookb: P(FIT, '<b>Akiva and ___ wrote the article.</b>', ['me', 'I', 'us'], 1, 'Cover Akiva: <b>I</b> wrote the article.', { pay: 'I!' }),
  warm: [
    P('Which word fits?', '<b>Ezra ___ the plates on the table.</b>', ['lies', 'lays', 'sits'], 1, 'Lays what? <b>The plates</b>.'),
    P('Which word fits?', '<b>Steam ___ from the soup.</b>', ['rises', 'raises', 'sets'], 0, 'It goes up by itself: <b>rises</b>.')
  ],
  teach: [
    { label: 'subject pronouns', title: 'Subject <em>pronouns</em>', text: 'We carried the boxes.',
      steps: [['<b>We</b> did the carrying: the subject.', [0], 'hA'], ['Subject pronouns: I, he, we, they.', [], 'hB']],
      end: 'A subject pronoun does the action: I, he, we, they.' },
    { label: 'object pronouns', title: 'Object <em>pronouns</em>', text: 'Rabbi Rosen thanked us.',
      steps: [['Thanked whom? <b>Us</b>: the direct object.', [3], 'hA'], ['Object pronouns: me, him, us, them.', [], 'hB']],
      end: 'An object pronoun gets the action, or comes after a word like to, for or with.' },
    { label: 'the cover test', title: 'Cover the other <em>name</em>', vs: 'Ezra and me fixed the sign.', text: 'Ezra and I fixed the sign.',
      steps: [['Cover <b>Ezra and</b>.', [0, 1], 'hA'], ['<b>I fixed the sign</b> sounds right. Me fixed does not.', [2, 3], 'hB']],
      end: 'With two people, cover the other name. Then pick the pronoun.' }
  ],
  we: [
    P(FIT, '<b>Rabbi Rosen thanked ___.</b>', ['we', 'us', 'they'], 1, 'Thanked whom? <b>Us</b>: an object pronoun.', { hint: 'Does it do the action, or get it?' }),
    P(FIT, '<b>Menachem and ___ took the pictures.</b>', ['he', 'him', 'them'], 0, 'Cover Menachem: <b>he</b> took the pictures.', { hint: 'Cover Menachem and.' }),
    T('Zeidy gave him and me a ride home.', ['him', 'me'], 'Tap the 2 object pronouns.', 'Gave a ride to whom? <b>Him</b> and <b>me</b>.', { hint: 'Which ones get the ride?' }),
    W('Who is right?', '<b>The rebbe sat between Ezra and ___.</b> Which fits?', ['Avrumi', 'I. It sounds more polite.'], ['Yehuda', 'Me. It comes after between.'], 1, 'After <b>between</b>, use an object pronoun: <b>me</b>.', { c: ['Binyamin', 'He. Ezra and he go together.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the pronoun', 'Level 2: pick the pronoun', 'Level 3: fix it'],
  L1: [
    P(SUBQ, '<b>They thanked us for the cocoa.</b>', ['They', 'us', 'cocoa'], 0, 'Who thanked? <b>They</b>: a subject pronoun.'),
    P(OBJQ, '<b>He handed me the list.</b>', ['He', 'list', 'me'], 2, 'Handed the list to whom? <b>Me</b>.'),
    T('Abba drove him and us to the hall.', ['him', 'us'], 'Tap the 2 object pronouns.', 'Drove whom? <b>Him</b> and <b>us</b>.'),
    P(SUBQ, '<b>We sat with them at the concert.</b>', ['them', 'We', 'concert'], 1, 'Who sat? <b>We</b>: a subject pronoun.'),
    T('He and I wrote the newsletter.', ['He', 'I'], 'Tap the 2 subject pronouns.', 'Who wrote it? <b>He</b> and <b>I</b>.'),
    P(SUBQ, '<b>After the snow, they shoveled the path for us.</b>', ['snow', 'they', 'us'], 1, 'Who shoveled? <b>They</b>.'),
    P(OBJQ, '<b>They called him to the front.</b>', ['They', 'front', 'him'], 2, 'Called whom? <b>Him</b>.')
  ],
  L2: [
    P(FIT, '<b>Abba drove ___ to the hall.</b>', ['us', 'we', 'they'], 0, 'Drove whom? <b>Us</b>.'),
    P(FIT, '<b>Yisroel and ___ set up the chairs.</b>', ['me', 'them', 'I'], 2, 'Cover Yisroel: <b>I</b> set up the chairs.'),
    P(FIT, '<b>The rebbe gave the prize to ___.</b>', ['they', 'them', 'we'], 1, 'After <b>to</b>: <b>them</b>.'),
    P(FIT, '<b>Ezra and ___ shoveled the path.</b>', ['he', 'him', 'us'], 0, 'Cover Ezra: <b>he</b> shoveled the path.'),
    P(FIT, '<b>Zeidy made latkes for Akiva and ___.</b>', ['I', 'we', 'me'], 2, 'After <b>for</b>: <b>me</b>. Cover Akiva: for me.'),
    P(FIT, '<b>Akiva and ___ wrote the article together.</b>', ['them', 'they', 'us'], 1, 'Cover Akiva: <b>they</b> wrote it.'),
    P(FIT, '<b>Please sit with ___ at the concert.</b>', ['we', 'I', 'us'], 2, 'After <b>with</b>: <b>us</b>.')
  ],
  L3: [
    B('Ezra and I fixed the sign.', FIXP, 'Cover Ezra: <b>I</b> fixed the sign.', ['me'], { show: S('Ezra and me fixed the sign.') }),
    B('Abba drove him and me home.', FIXP, 'Drove whom? <b>Me</b>: an object pronoun.', ['I'], { show: S('Abba drove him and I home.') }),
    B('The rebbe thanked us.', FIXP, 'Thanked whom? <b>Us</b>.', ['we'], { show: S('The rebbe thanked we.') }),
    B('Akiva and he carried the boxes.', FIXP, 'Cover Akiva: <b>he</b> carried the boxes.', ['him'], { show: S('Akiva and him carried the boxes.') }),
    B('Zeidy sat between Ezra and me.', FIXP, 'After <b>between</b>: <b>me</b>.', ['I'], { show: S('Zeidy sat between Ezra and I.') }),
    B('Rabbi Rosen called them to the front.', FIXP, 'Called whom? <b>Them</b>.', ['they'], { show: S('Rabbi Rosen called they to the front.') })
  ],
  big: { label: 'Fix the thank-you note', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy marks the newsletter page with a red pen',
    lines: ['<b>Akiva\'s thank-you note:</b>', 'Ezra and me wrote this note. Zeidy drove Menachem and I to the hall. Him and Yisroel set up the chairs. Thank you for helping we.'],
    steps: [
      B('Ezra and I wrote this note.', FIXP, 'Cover Ezra: <b>I</b> wrote this note.', ['me'], { from: 'Ezra and me wrote this note.', to: '*' }),
      B('Zeidy drove Menachem and me to the hall.', FIXP, 'Drove whom? <b>Me</b>.', ['I'], { from: 'Zeidy drove Menachem and I to the hall.', to: '*' }),
      B('He and Yisroel set up the chairs.', FIXP, 'Cover Yisroel: <b>he</b> set up the chairs.', ['him'], { from: 'Him and Yisroel set up the chairs.', to: '*', alt: ['Yisroel and he set up the chairs.'] }),   /* REV-GR6A 2026-12-22: the note's own order, He and Yisroel, was refused (the he tile could not take a capital) */
      B('Thank you for helping us.', FIXP, 'Helping whom? <b>Us</b>.', ['we'], { from: 'Thank you for helping we.', to: 'Thank you for helping us.' }),
      P('Which pronoun in the note is a subject?', '', ['me', 'he', 'us'], 1, '<b>He</b> set up the chairs: a subject pronoun.')
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Rabbi Rosen gave Ezra and I a prize.</b>',
    opts: ['Cover Ezra: gave me a prize. Use me.', 'It needs a comma after Ezra.', 'Nothing is wrong with it.'], right: 0,
    why: 'Cover <b>Ezra and</b>: <b>gave me a prize</b>. So: <b>Rabbi Rosen gave Ezra and me a prize.</b>', pay: 'Me!',
    fix: B('Rabbi Rosen gave Ezra and me a prize.', 'Fix it. Build it.', 'Gave a prize to whom? <b>Me</b>.', ['I']) },
  mixed: [
    P('Which word fits?', '<b>Please ___ the box on the shelf.</b>', ['sit', 'set', 'lie'], 1, 'Set what? <b>The box</b>.'),
    P('Which words fit?', '<b>Look! The boys ___ the snow.</b>', ['are shoveling', 'were shoveling', 'will be shoveling'], 0, '<b>Look!</b> It is going on now.'),
    P('Which word is the direct object?', '<b>Ezra raised the flag.</b>', ['Ezra', 'raised', 'flag'], 2, 'Raised what? The <b>flag</b>.'),
    P(FIT, '<b>The rebbe smiled at ___.</b>', ['we', 'us', 'they'], 1, 'After <b>at</b>: <b>us</b>.')
  ],
  check: [
    P(FIT, '<b>Zeidy drove ___ home.</b>', ['them', 'they', 'we'], 0, 'Drove whom? <b>Them</b>.'),
    P(FIT, '<b>Akiva and ___ painted the sign.</b>', ['me', 'us', 'I'], 2, 'Cover Akiva: <b>I</b> painted the sign.'),
    P(OBJQ, '<b>They gave him a pen.</b>', ['They', 'him', 'pen'], 1, 'Gave a pen to whom? <b>Him</b>.'),
    T('We waited for them and him.', ['them', 'him'], 'Tap the 2 object pronouns.', 'For whom? <b>Them</b> and <b>him</b>.'),
    B('The rebbe called Ezra and me.', FIXP, 'Called whom? <b>Me</b>.', ['I'], { show: S('The rebbe called Ezra and I.') }),
    P(SUBQ, '<b>After lunch, we packed them.</b>', ['lunch', 'we', 'them'], 1, 'Who packed? <b>We</b>.'),
    P(FIT, '<b>The prize went to Menachem and ___.</b>', ['he', 'they', 'him'], 2, 'After <b>to</b>: <b>him</b>.'),
    W('Who is right?', '<b>Yisroel and ___ swept the hall.</b> Which fits?', ['Avrumi', 'I. Cover Yisroel: I swept the hall.'], ['Yehuda', 'Me. It comes after and.'], 0, 'Cover <b>Yisroel and</b>: <b>I swept the hall</b>.', { c: ['Binyamin', 'Myself. It sounds polite.'] }),
    B('Rabbi Rosen thanked them.', FIXP, 'Thanked whom? <b>Them</b>.', ['they'], { show: S('Rabbi Rosen thanked they.') }),
    P(FIT, '<b>Ezra and ___ carried the chairs.</b>', ['him', 'he', 'us'], 1, 'Cover Ezra: <b>he</b> carried the chairs.'),
    P(OBJQ, '<b>We sat between them.</b>', ['We', 'sat', 'them'], 2, 'After <b>between</b>: <b>them</b>.'),
    T('He and I set up the stage.', ['He', 'I'], 'Tap the 2 subject pronouns.', 'Who set it up? <b>He</b> and <b>I</b>.')
  ],
  done: { say: 'I can use subject and object pronouns!', pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy circles a word on the sale notice with a red pen',
    made: 'Akiva\'s thank-you note, fixed', home: 'Say a sentence with Abba and me, and one with Abba and I.' }
});
