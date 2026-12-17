/* v2/app/grammar/g6-10.js: Grammar Level 6, Lesson 10: Present, past and future perfect tenses (GRAM.L06.10). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (finishing and mailing the newsletter before the snow).
   The rules taught, each checked against words that could break it:
   - Present perfect: has or have + past participle; done by now, or still true. Past perfect: had + past participle; it
     happened before another past event. Future perfect: will have + past participle; it will be done before a time to come.
   - Breakers: the simple past is often right where a perfect is (MISTAKES 61: tense choices that are also right), so no choice
     ever offers a simple past or present beside a perfect: every 'Which word fits?' offers the three perfects only, and its
     sentence has a clue that allows one: a past event after it (had), a time to come (will have), now / Look! / since ... and
     still (has, have). 'Before the party' alone could be past or future: every 'before' clue has a past verb (began, came,
     went, rang) or a future time (by Friday, by next week).
   - Builds turn a present sentence into one perfect tense; the wrong helper is the decoy tile; a build that can be turned
     round starts with We, so its turned-round order (in alt) can be built (MISTAKES 80).
   TWO-RIGHT TEST: each 'Which tense is it?' has one bold verb with one helper; each 'Which word fits?' clue rules out the
   other two perfects; each build has one right helper. Who's right?: Yehuda right in Together, Avrumi in the check
   (MISTAKES 85). Builds on: Level 6, Lesson 9 (principal parts). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var TQ = 'Which tense is it?';
var TEN = ['present perfect', 'past perfect', 'future perfect'];
var FIT = 'Which words fit?';
var BPR = 'Build it in the present perfect.';
var BPA = 'Build it in the past perfect.';
var BFU = 'Build it in the future perfect.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-10', code: 'GRAM.L06.10', per: 5,
  skill: 'I can use the three perfect tenses.',
  builds: 'Level 6, Lesson 9: principal parts of verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L06.10' },
  alt: {
    'We will have mailed it by Sunday.': ['By Sunday we will have mailed it.'],
    'We will have mailed it by Friday.': ['By Friday we will have mailed it.'],
    'We will have finished by tomorrow.': ['By tomorrow we will have finished.'],
    'Akiva has thanked the staff.': ['Akiva has helped the staff.'] },   /* his own line */
  photos: [['/pics/lang-mech-newsletter-desk.webp', 'A boy marks the newsletter page with a red pen'], ['/pics/lang-use7-red-pen-cut.webp', 'A boy draws red lines on a draft while a friend points']],
  hook: { label: 'Perfect tenses', title: 'What came <em>first</em>?',
    pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy marks the newsletter page with a red pen',
    pair: [{ text: 'We finished the newsletter.' }, { text: 'We <b>had finished</b> the newsletter before the snow began.' }],
    point: 'Number 2 shows what came first: the newsletter, then the snow.',
    lines: ['We finished the newsletter.', 'We had finished the newsletter before the snow began.'] },
  hookb: P(TQ, 'We <b>had finished</b> before the snow began.', TEN, 1, '<b>Had</b> + finished: it came before the snow. The <b>past perfect</b>.', { pay: 'Past perfect!' }),
  warm: [
    P('Which word fits?', '<b>The boys have ___ the posters.</b>', ['drew', 'drawn', 'drawing'], 1, 'With <b>have</b>: <b>drawn</b>.'),
    P('Which part is the bold verb?', 'Menachem has <b>taken</b> pictures.', ['the past', 'the past participle', 'the present participle'], 1, 'With <b>has</b>: the past participle.')
  ],
  teach: [
    { label: 'present perfect', title: 'The present <em>perfect</em>', text: 'We have finished the newsletter.',
      steps: [['<b>Have</b> plus a past participle: <b>finished</b>.', [1, 2], 'hA'], ['It is done now. This is the present perfect.', [], 'hB']],
      end: 'Present perfect: has or have plus the past participle. It is done by now, or still true.' },
    { label: 'past perfect', title: 'The past <em>perfect</em>', text: 'We had finished before the snow began.',
      steps: [['<b>Had finished</b> came first.', [1, 2], 'hA'], ['<b>The snow began</b> came second.', [4, 5, 6], 'hB']],
      end: 'Past perfect: had plus the past participle. It happened before another past event.' },
    { label: 'future perfect', title: 'The future <em>perfect</em>', text: 'By Sunday, we will have mailed it.',
      steps: [['<b>By Sunday</b> is a time to come.', [0, 1], 'hA'], ['<b>Will have mailed</b>: done before then.', [4, 5, 6], 'hB']],
      end: 'Future perfect: will have plus the past participle. It will be done before a time to come.' }
  ],
  we: [
    P(TQ, 'Akiva <b>has edited</b> every page.', TEN, 0, '<b>Has</b> + edited: the <b>present perfect</b>.', { hint: 'Look at the helper: has.' }),
    P(FIT, '<b>By next Friday, we ___ the papers.</b>', ['have delivered', 'had delivered', 'will have delivered'], 2, '<b>By next Friday</b> is still to come: <b>will have delivered</b>.', { hint: 'Next Friday: past or still to come?' }),
    T('We had printed the pages before the bell rang.', ['had', 'printed'], 'Tap the 2 words of the past perfect.', '<b>Had printed</b>: had plus a past participle.', { hint: 'Find had and the word after it.' }),
    W('Who is right?', '<b>Before the party began, the boys ___ the hall.</b> Which fits?', ['Avrumi', 'Will have cleaned. The party is coming.'], ['Yehuda', 'Had cleaned. It came before the party began.'], 1, 'The party <b>began</b>: that is past. The cleaning came first: <b>had cleaned</b>.', { c: ['Binyamin', 'Have cleaned. It is done now.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: name the tense', 'Level 2: pick the tense', 'Level 3: build it'],
  L1: [
    P(TQ, 'Ezra <b>has written</b> two articles.', TEN, 0, '<b>Has</b> + written: the <b>present perfect</b>.'),
    P(TQ, 'Menachem <b>had taken</b> the pictures before the party began.', TEN, 1, '<b>Had</b> + taken: the <b>past perfect</b>.'),
    P(TQ, 'By noon, we <b>will have folded</b> every page.', TEN, 2, '<b>Will have</b> + folded: the <b>future perfect</b>.'),
    P(TQ, 'The boys <b>have hung</b> the posters.', TEN, 0, '<b>Have</b> + hung: the <b>present perfect</b>.'),
    P(TQ, 'The snow <b>had stopped</b> before we left.', TEN, 1, '<b>Had</b> + stopped: the <b>past perfect</b>.'),
    P(TQ, 'By Sunday, Akiva <b>will have mailed</b> the newsletter.', TEN, 2, '<b>Will have</b> + mailed: the <b>future perfect</b>.'),
    T('Ezra has finished the article.', ['has', 'finished'], 'Tap the 2 words of the present perfect.', '<b>Has finished</b>: has plus a past participle.')
  ],
  L2: [
    T('By next week, Akiva will have written ten pages.', ['will', 'have', 'written'], 'Tap the 3 words of the future perfect.', '<b>Will have written</b>: will have plus a past participle.'),
    P(FIT, '<b>The choir ___ before the lights went out.</b>', ['has sung', 'had sung', 'will have sung'], 1, 'The lights <b>went out</b>: past. The singing came first: <b>had sung</b>.'),
    P(FIT, '<b>Look! Menachem ___ the last picture.</b>', ['has taken', 'had taken', 'will have taken'], 0, '<b>Look!</b> It is done now: <b>has taken</b>.'),
    P(FIT, '<b>When we came in, the boys ___ the chairs.</b>', ['have set up', 'had set up', 'will have set up'], 1, 'We <b>came in</b>: past. The chairs came first: <b>had set up</b>.'),
    T('By tonight, we will have packed every box.', ['will', 'have', 'packed'], 'Tap the 3 words of the future perfect.', '<b>Will have packed</b>: will have plus a past participle.'),
    P(FIT, '<b>Ezra ___ the editor since September. He still is.</b>', ['has been', 'had been', 'will have been'], 0, 'He <b>still is</b>: <b>has been</b>.'),
    P(FIT, '<b>Before the snow started, we ___ home.</b>', ['had walked', 'have walked', 'will have walked'], 0, 'The snow <b>started</b>: past. The walk came first: <b>had walked</b>.')
  ],
  L3: [
    B('We have finished the newsletter.', BPR, '<b>Have</b> + finished.', ['had'], { show: S('We finish the newsletter.') }),
    B('The boys had cleaned the hall before the party.', BPA, '<b>Had</b> + cleaned: it came first.', ['have'], { show: S('The boys clean the hall before the party.') }),
    B('We will have mailed it by Sunday.', BFU, '<b>Will have</b> + mailed: done by Sunday.', ['had'], { show: S('We mail it by Sunday.') }),
    B('Menachem has taken the pictures.', BPR, '<b>Has</b> + taken.', ['had', 'took'], { show: S('Menachem takes the pictures.') }),
    B('Akiva had edited the pages before lunch.', BPA, '<b>Had</b> + edited: it came first.', ['has'], { show: S('Akiva edits the pages before lunch.') }),
    B('The choir will have sung every song.', BFU, '<b>Will have</b> + sung.', ['sang'], { show: S('The choir sings every song.') })
  ],
  big: { label: 'Fix the staff note', pic: '/pics/lang-use7-red-pen-cut.webp', alt: 'A boy draws red lines on a draft while a friend points',
    lines: ['<b>Ezra\'s note to the staff:</b>', 'We have finished the newsletter before the snow began. By Friday, we had mailed it. Look! Menachem will have taken the last picture.'],
    steps: [
      B('We had finished the newsletter before the snow began.', 'Fix the tense. It came first.', 'The snow <b>began</b>: past. The newsletter came first: <b>had finished</b>.', ['have'], { from: 'We have finished the newsletter before the snow began.', to: 'We had finished the newsletter before the snow began.' }),
      B('We will have mailed it by Friday.', 'Fix the tense. Friday is still to come.', '<b>By Friday</b> is still to come: <b>will have mailed</b>.', ['had'], { from: 'By Friday, we had mailed it.', to: '*' }),
      B('Look! Menachem has taken the last picture.', 'Fix the tense. It is done now.', '<b>Look!</b> It is done now: <b>has taken</b>.', ['will'], { from: 'Look! Menachem will have taken the last picture.', to: 'Look! Menachem has taken the last picture.' }),
      P('Which tense shows what came first?', '', TEN, 1, 'The <b>past perfect</b> (had + past participle) shows what came before another past event.'),
      B('Akiva has thanked the staff.', 'Add a line. Pick thanked or helped.', '<b>Has</b> + a past participle: the present perfect.', ['helped'], { to: '*', show: S('Akiva has ___ the staff. (Pick thanked or helped.)') })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>By tomorrow, we had finished.</b>',
    opts: ['Tomorrow is still to come: will have finished.', 'It needs have, not had.', 'Nothing is wrong with it.'], right: 0,
    why: '<b>Tomorrow</b> is still to come: <b>We will have finished by tomorrow.</b>', pay: 'Future perfect!',
    fix: B('We will have finished by tomorrow.', 'Fix it. Build it.', '<b>Will have</b> + finished: done by tomorrow.', ['had']) },
  mixed: [
    P('Which part is the bold verb?', 'The boys <b>went</b> home.', ['the past', 'the past participle', 'the present'], 0, 'No helper: <b>went</b> is the past.'),
    P(FIT, '<b>When the bell rang, Ezra ___ the article.</b>', ['has finished', 'had finished', 'will have finished'], 1, 'The bell <b>rang</b>: past. The article came first: <b>had finished</b>.'),
    P('Which word is the linking verb?', '<b>The pages looked neat.</b>', ['pages', 'looked', 'neat'], 1, '<b>Looked</b> links pages to neat.'),
    P('Which sentence has a transitive verb?', '', ['The snow fell.', 'Ezra shoveled the snow.', 'The wind blew hard.'], 1, 'Shoveled what? <b>The snow</b>.')
  ],
  check: [
    P(TQ, 'The boys <b>have finished</b> the posters.', TEN, 0, '<b>Have</b> + finished: the <b>present perfect</b>.'),
    P(TQ, 'By noon, Akiva <b>will have printed</b> the pages.', TEN, 2, '<b>Will have</b> + printed: the <b>future perfect</b>.'),
    P(TQ, 'The bell <b>had rung</b> before we sat down.', TEN, 1, '<b>Had</b> + rung: the <b>past perfect</b>.'),
    P(FIT, '<b>By next Sunday, we ___ the money.</b>', ['have counted', 'had counted', 'will have counted'], 2, '<b>By next Sunday</b> is still to come: <b>will have counted</b>.'),
    P(FIT, '<b>When Rabbi Rosen came in, the choir ___.</b>', ['had started', 'has started', 'will have started'], 0, 'He <b>came in</b>: past. The choir started first: <b>had started</b>.'),
    B('Menachem has fixed the camera.', BPR, '<b>Has</b> + fixed.', ['had'], { show: S('Menachem fixes the camera.') }),
    P(TQ, 'Ezra <b>has edited</b> three pages.', TEN, 0, '<b>Has</b> + edited: the <b>present perfect</b>.'),
    P(FIT, '<b>Look! The snow ___.</b>', ['has stopped', 'had stopped', 'will have stopped'], 0, '<b>Look!</b> It is done now: <b>has stopped</b>.'),
    T('The boys had swept the hall before the party began.', ['had', 'swept'], 'Tap the 2 words of the past perfect.', '<b>Had swept</b>: had plus a past participle.'),
    W('Who is right?', '<b>By next Friday, we ___ the newsletter.</b> Which fits?', ['Avrumi', 'Will have mailed. Friday is still to come.'], ['Yehuda', 'Had mailed. It is done.'], 0, '<b>By next Friday</b> is still to come: <b>will have mailed</b>.', { c: ['Binyamin', 'Have mailed. It is done now.'] }),
    B('The choir had practiced before the concert.', BPA, '<b>Had</b> + practiced: it came first.', ['has'], { show: S('The choir practices before the concert.') }),
    P(TQ, 'By Sunday, we <b>will have sold</b> every coat.', TEN, 2, '<b>Will have</b> + sold: the <b>future perfect</b>.')
  ],
  done: { say: 'I can use the three perfect tenses!', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy marks the newsletter page with a red pen',
    made: 'Ezra\'s staff note, fixed', home: 'Say what you have done today. Use has or have.' }
});
