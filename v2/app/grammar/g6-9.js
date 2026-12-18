/* v2/app/grammar/g6-9.js: Grammar Level 6, Lesson 9: Principal parts of verbs (GRAM.L06.09). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the Chanukah party report).
   The rules taught, each checked against words that could break it:
   - Four principal parts: present (sing), present participle (singing, with am, is, are, was, were), past (sang), past
     participle (sung, with has, have, had). Regular verbs add -ed for both past forms; irregular verbs change.
   - Breakers left out on purpose: verbs with two accepted pasts or participles (hang hanged/hung for objects is fine but kept
     out, light lit/lighted, dive dove/dived, shine shone/shined, get got/gotten, show showed/shown, prove proved/proven, dream,
     learn, burn, knit, wake); decoys that are real words in another sense ('ringed', 'singed') are never offered.
   - A regular verb's past and past participle look the same; only the helper tells them apart, and every 'Which part?' item with a
     regular verb has its helper (or no helper) in the sentence.
   TWO-RIGHT TEST: every 'Which word fits?' has a helper or a time word that allows one form only (has/have/had + participle;
   are/is + -ing; yesterday or last + past); every 'Fix the verb' build accepts both right fixes, the participle with the helper
   and the past without it (alt), and no build starts with a name and has a turned-round right order (MISTAKES 80). Who's
   right?: Avrumi right in Together, Binyamin in the check (MISTAKES 85). Builds on: Level 6, Lesson 7 (action verbs).
   Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var PARTQ = 'Which part is the bold verb?';
var PARTS = ['the past', 'the past participle', 'the present participle'];
var FIT = 'Which word fits?';
var FIXV = 'Fix the verb. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-9', code: 'GRAM.L06.09', per: 5,
  skill: 'I can name a verb\'s principal parts.',
  builds: 'Level 6, Lesson 8: linking verbs and predicate words',
  game: { game: 'switch-yard', skill: 'GRAM.L06.09' },
  alt: {   /* drop the helper and use the past: also right */
    'The choir has sung every song.': ['The choir sang every song.'],
    'We have seen the snow.': ['We saw the snow.'],
    'Akiva has written the article.': ['Akiva wrote the article.'],
    'The pond has frozen.': ['The pond froze.'],
    'We have eaten the latkes.': ['We ate the latkes.'],
    'The boys had gone to the hall.': ['The boys went to the hall.'],
    'Menachem has taken many pictures.': ['Menachem took many pictures.'],
    'We have eaten every latke.': ['We ate every latke.'],
    'The bell has rung.': ['The bell rang.'],
    'Rabbi Rosen has spoken.': ['Rabbi Rosen spoke.'],
    'We have taken the pictures.': ['We took the pictures.'] },
  photos: [['/pics/lang-mech7-red-pen-proof.webp', 'A boy circles a word on the sale notice with a red pen'], ['/pics/lang-mech7-choir-concert.webp', 'A boys\' choir sings at the Chanukah concert while fathers clap']],
  hook: { label: 'Principal parts', title: 'Rang or <em>rung</em>?',
    pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at the Chanukah concert while fathers clap',
    pair: [{ text: 'The bell <b>rang</b>.' }, { text: 'The bell has <b>rung</b>.' }],
    point: 'With <b>has</b>, rang changes to <b>rung</b>. Rung is a past participle.',
    lines: ['The bell rang.', 'The bell has rung.'] },
  hookb: P(FIT, '<b>The bell has ___.</b>', ['rang', 'rung', 'ringing'], 1, 'With <b>has</b>, use the past participle: <b>rung</b>.', { pay: 'Rung!' }),
  warm: [
    P('Which word is the linking verb?', '<b>The stage looked bright.</b>', ['stage', 'looked', 'bright'], 1, '<b>Looked</b> links stage to bright.'),
    P('What is the bold word?', 'Ezra is the <b>leader</b>.', ['a predicate noun', 'a predicate adjective', 'a direct object'], 0, '<b>Leader</b> renames Ezra: a predicate noun.')
  ],
  teach: [
    { label: 'present', title: 'Sing and <em>singing</em>', text: 'We sing. We are singing.',
      steps: [['<b>Sing</b> is the present.', [1], 'hA'], ['<b>Singing</b> is the present participle. It needs a helper: <b>are</b>.', [4, 5], 'hB']],
      end: 'Present: sing. Present participle: singing, with a helper like is or are.' },
    { label: 'past', title: 'Sang and <em>sung</em>', text: 'We sang. We have sung.',
      steps: [['<b>Sang</b> is the past. It needs no helper.', [1], 'hA'], ['<b>Sung</b> is the past participle. It needs <b>has</b>, <b>have</b> or <b>had</b>.', [4, 5], 'hB']],
      end: 'Past: sang. Past participle: sung, with has, have or had.' },
    { label: 'regular verbs', title: 'Regular <em>verbs</em>', text: 'We painted. We have painted.',
      steps: [['A regular verb ends in <b>-ed</b> in the past.', [1], 'hA'], ['Its past participle looks the same. The helper tells you which.', [4, 5], 'hB']],
      end: 'Regular verbs end in -ed in the past. Irregular verbs change: write, wrote, written.' }
  ],
  we: [
    P(FIT, '<b>Akiva has ___ the article.</b>', ['wrote', 'written', 'writing'], 1, 'With <b>has</b>, use the past participle: <b>written</b>.', { hint: 'Has needs the past participle.' }),
    P(PARTQ, 'The boys are <b>folding</b> programs.', PARTS, 2, '<b>Folding</b> with <b>are</b>: the present participle.', { hint: 'Look at the helper: are.' }),
    F('Tap every past participle.', ['written', 'wrote', 'taken', 'took'], ['written', 'taken'], 'Has written, has taken: <b>written</b> and <b>taken</b> go with has.', { hint: 'Which ones go with has?' }),
    W('Who is right?', '<b>We have ___ the snow.</b> Which word fits?', ['Avrumi', 'Seen. Have needs the past participle.'], ['Yehuda', 'Saw. It happened in the past.'], 0, 'With <b>have</b>, use the past participle: <b>seen</b>.', { c: ['Binyamin', 'Seeing. It is happening now.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: name the part', 'Level 2: pick the right part', 'Level 3: fix the verb'],
  L1: [
    P(PARTQ, 'Ezra <b>wrote</b> the article.', PARTS, 0, 'No helper: <b>wrote</b> is the past.'),
    P(PARTQ, 'Ezra has <b>written</b> the article.', PARTS, 1, 'With <b>has</b>: <b>written</b> is the past participle.'),
    P(PARTQ, 'Ezra is <b>writing</b> the article.', PARTS, 2, 'With <b>is</b>: <b>writing</b> is the present participle.'),
    P(PARTQ, 'The choir <b>sang</b> three songs.', PARTS, 0, 'No helper: <b>sang</b> is the past.'),
    P(PARTQ, 'The choir had <b>sung</b> the last song.', PARTS, 1, 'With <b>had</b>: <b>sung</b> is the past participle.'),
    P(PARTQ, 'We were <b>painting</b> the sign.', PARTS, 2, 'With <b>were</b>: <b>painting</b> is the present participle.'),
    P(PARTQ, 'We have <b>painted</b> the sign.', PARTS, 1, 'With <b>have</b>: <b>painted</b> is the past participle.')
  ],
  L2: [
    P(FIT, '<b>The pond has ___.</b>', ['froze', 'frozen', 'freezing'], 1, 'With <b>has</b>: <b>frozen</b>.'),
    P(FIT, '<b>Yesterday, Menachem ___ the pictures.</b>', ['took', 'taken', 'taking'], 0, 'No helper, in the past: <b>took</b>.'),
    P(FIT, '<b>The boys are ___ latkes.</b>', ['ate', 'eaten', 'eating'], 2, 'With <b>are</b>: <b>eating</b>.'),
    P(FIT, '<b>Rabbi Rosen has ___ to the parents.</b>', ['spoke', 'spoken', 'speaking'], 1, 'With <b>has</b>: <b>spoken</b>.'),
    P(FIT, '<b>Last night, we ___ to the concert.</b>', ['went', 'gone', 'going'], 0, 'No helper, in the past: <b>went</b>.'),
    P(FIT, '<b>Akiva had ___ the theme.</b>', ['chose', 'chosen', 'choosing'], 1, 'With <b>had</b>: <b>chosen</b>.'),
    P(FIT, '<b>Yesterday, Ezra ___ us the list.</b>', ['gave', 'given', 'giving'], 0, 'No helper, in the past: <b>gave</b>.')
  ],
  L3: [
    B('The choir has sung every song.', FIXV, 'With <b>has</b>: <b>sung</b>.', ['sang'], { show: S('The choir has sang every song.') }),
    B('We have seen the snow.', FIXV, 'With <b>have</b>: <b>seen</b>.', ['saw'], { show: S('We have saw the snow.') }),
    B('Akiva has written the article.', FIXV, 'With <b>has</b>: <b>written</b>.', ['wrote'], { show: S('Akiva has wrote the article.') }),
    B('The pond has frozen.', FIXV, 'With <b>has</b>: <b>frozen</b>.', ['froze'], { show: S('The pond has froze.') }),
    B('Menachem took the pictures.', FIXV, 'No helper: the past, <b>took</b>.', ['taken'], { show: S('Menachem taken the pictures.') }),
    B('We have eaten the latkes.', FIXV, 'With <b>have</b>: <b>eaten</b>.', ['ate'], { show: S('We have ate the latkes.') })
  ],
  big: { label: 'Fix the party report', pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy circles a word on the sale notice with a red pen',
    lines: ['<b>Ezra\'s party report:</b>', 'The boys had went to the hall. Menachem has took many pictures. The choir sung three songs. We have ate every latke.'],
    steps: [
      B('The boys had gone to the hall.', FIXV, 'With <b>had</b>: <b>gone</b>.', ['went'], { from: 'The boys had went to the hall.', to: '*' }),
      B('Menachem has taken many pictures.', FIXV, 'With <b>has</b>: <b>taken</b>.', ['took'], { from: 'Menachem has took many pictures.', to: '*' }),
      B('The choir sang three songs.', FIXV, 'No helper: the past, <b>sang</b>.', ['sung'], { from: 'The choir sung three songs.', to: 'The choir sang three songs.' }),
      B('We have eaten every latke.', FIXV, 'With <b>have</b>: <b>eaten</b>.', ['ate'], { from: 'We have ate every latke.', to: '*' }),
      P(PARTQ, 'The boys had <b>gone</b> to the hall.', PARTS, 1, 'With <b>had</b>: <b>gone</b> is the past participle.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The bell has rang.</b>',
    opts: ['Has needs the past participle: rung.', 'It needs a comma after bell.', 'Nothing is wrong with it.'], right: 0,
    why: 'With <b>has</b>, use the past participle: <b>The bell has rung.</b>', pay: 'Rung!',
    fix: B('The bell has rung.', 'Fix it. Build it.', 'With <b>has</b>: <b>rung</b>.', ['rang']) },
  mixed: [
    P('What is the bold word?', 'Ezra painted the <b>sign</b>.', ['a predicate noun', 'a direct object', 'an indirect object'], 1, 'Painted what? The <b>sign</b>: a direct object.'),
    P('Which word is the direct object?', '<b>The choir bowed.</b>', ['choir', 'bowed', 'none'], 2, 'Bowed what? Nothing: no direct object.'),
    P(FIT, '<b>Yesterday, the bell ___ twice.</b>', ['rang', 'rung', 'rings'], 0, 'No helper, in the past: <b>rang</b>.'),
    P('Which word is the indirect object?', '<b>Akiva sent Zeidy a newsletter.</b>', ['Akiva', 'Zeidy', 'newsletter'], 1, 'Sent a newsletter to whom? <b>Zeidy</b>.')
  ],
  check: [
    P(PARTQ, 'Akiva <b>chose</b> the pictures.', PARTS, 0, 'No helper: <b>chose</b> is the past.'),
    P(PARTQ, 'Akiva has <b>chosen</b> the pictures.', PARTS, 1, 'With <b>has</b>: <b>chosen</b> is the past participle.'),
    P(FIT, '<b>The boys have ___ the hall.</b>', ['cleaned', 'cleaning', 'cleans'], 0, 'With <b>have</b>: <b>cleaned</b>.'),
    P(FIT, '<b>Last week, Ezra ___ the article.</b>', ['wrote', 'written', 'writes'], 0, 'No helper, in the past: <b>wrote</b>.'),
    B('Rabbi Rosen has spoken.', FIXV, 'With <b>has</b>: <b>spoken</b>.', ['spoke'], { show: S('Rabbi Rosen has spoke.') }),
    F('Tap every past participle.', ['eaten', 'ate', 'gone', 'went'], ['eaten', 'gone'], 'Has eaten, has gone: <b>eaten</b> and <b>gone</b>.'),
    P(PARTQ, 'The choir is <b>singing</b> now.', PARTS, 2, 'With <b>is</b>: <b>singing</b> is the present participle.'),
    P(FIT, '<b>The choir has ___ twice.</b>', ['sang', 'sung', 'singing'], 1, 'With <b>has</b>: <b>sung</b>.'),
    P(FIT, '<b>We are ___ the snow.</b>', ['watched', 'watching', 'watch'], 1, 'With <b>are</b>: <b>watching</b>.'),
    W('Who is right?', '<b>The pond had ___.</b> Which word fits?', ['Avrumi', 'Froze. It is in the past.'], ['Yehuda', 'Freezing. It is still cold.'], 2, 'With <b>had</b>, use the past participle: <b>frozen</b>.', { c: ['Binyamin', 'Frozen. Had needs the past participle.'] }),
    B('We have taken the pictures.', FIXV, 'With <b>have</b>: <b>taken</b>.', ['took'], { show: S('We have took the pictures.') }),
    P(PARTQ, 'We <b>went</b> home early.', PARTS, 0, 'No helper: <b>went</b> is the past.')
  ],
  done: { say: 'I can name a verb\'s principal parts!', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy marks the newsletter page with a red pen',
    made: 'Ezra\'s party report, fixed', home: 'Say sing, sang and sung in three sentences.' }
});
