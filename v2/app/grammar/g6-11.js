/* v2/app/grammar/g6-11.js: Grammar Level 6, Lesson 11: Progressive forms (GRAM.L06.11). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the snow day).
   The rules taught, each checked against words that could break it:
   - Present progressive: am, is or are + -ing (going on now). Past progressive: was or were + -ing (going on in the past).
     Future progressive: will be + -ing (going on later).
   - Breakers: 'Tomorrow we are sledding' is right English (a plan), so no blank with a future clue offers am/is/are + -ing
     (MISTAKES 61); the future blanks offer were + -ing, will be + -ing and a plain past. 'He will be packing right now, I think'
     is a guess: every present blank has Look! or Shh! so only is/are fits. Verbs of knowing and owning (know, want, own) are
     never used. One boy: was; more than one, and you: were.
   TWO-RIGHT TEST: each 'Which form is it?' has one bold verb with one helper; each 'Which words fit?' clue (Look!, Shh!, At noon
   yesterday, When X came in, Tomorrow at six) allows one choice; each build has one right helper (the decoy helper names another
   time the ask rules out). Who's right?: Binyamin right in Together, Yehuda in the check (MISTAKES 85).
   Builds on: Level 6, Lesson 10 (perfect tenses). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var TQ = 'Which form is it?';
var TEN = ['present progressive', 'past progressive', 'future progressive'];
var FIT = 'Which words fit?';
var BPR = 'Build it in the present progressive.';
var BPA = 'Build it in the past progressive.';
var BFU = 'Build it in the future progressive.';
var FIXV = 'Fix the verb. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-11', code: 'GRAM.L06.11', per: 5, shufPicks: true,
  alt: {   /* REV-GR6A 2026-12-22: the time part moved to the end is right too (CHECK2 B4) */
    'Last night, the snow was falling hard.': ['The snow was falling hard last night.'], 'This morning, the boys were shoveling the path.': ['The boys were shoveling the path this morning.'],
    'Right now, Abba is making cocoa.': ['Abba is making cocoa right now.'], 'Tomorrow, we will be sledding.': ['We will be sledding tomorrow.'],
    'Last night, Ezra was reading the newsletter.': ['Ezra was reading the newsletter last night.'] },
  skill: 'I can use the three progressive forms.',
  builds: 'Level 6, Lesson 10: the perfect tenses',
  game: { game: 'switch-yard', skill: 'GRAM.L06.11' },
  photos: [['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses while a father shovels'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy marks the newsletter page with a red pen']],
  hook: { label: 'Progressive forms', title: 'Going <em>on</em>',
    pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    pair: [{ text: 'We folded the papers.' }, { text: 'We <b>were folding</b> the papers when the snow began.' }],
    point: 'Number 2 shows the folding was going on when the snow began.',
    lines: ['We folded the papers.', 'We were folding the papers when the snow began.'] },
  hookb: P(TQ, 'We <b>were folding</b> papers when the snow began.', TEN, 1, '<b>Were</b> + folding: it was going on in the past. The <b>past progressive</b>.', { pay: 'Past progressive!' }),
  warm: [
    P('Which words fit?', '<b>When the bell rang, Ezra ___ the article.</b>', ['has finished', 'had finished', 'will have finished'], 1, 'The bell <b>rang</b>: past. The article came first: <b>had finished</b>.'),
    T('We had printed the pages before lunch.', ['had', 'printed'], 'Tap the 2 words of the past perfect.', '<b>Had printed</b>: had plus a past participle.')
  ],
  teach: [
    { label: 'present progressive', title: 'Going on <em>now</em>', text: 'Right now, the boys are folding papers.',
      steps: [['<b>Are</b> plus <b>folding</b>: it is going on now.', [5, 6], 'hA'], ['<b>Right now</b> tells the time.', [0, 1], 'hB']],
      end: 'Present progressive: am, is or are plus a verb with -ing. It is going on now.' },
    { label: 'past progressive', title: 'Going on in the <em>past</em>', text: 'At noon yesterday, we were folding papers.',
      steps: [['<b>Were</b> plus <b>folding</b>: it was going on.', [5, 6], 'hA'], ['<b>At noon yesterday</b> is in the past.', [0, 1, 2], 'hB']],
      end: 'Past progressive: was or were plus -ing. One person: was. More than one, or you: were.' },
    { label: 'future progressive', title: 'Going on <em>later</em>', text: 'Tomorrow at noon, we will be mailing them.',
      steps: [['<b>Will be</b> plus <b>mailing</b>: it will be going on.', [5, 6, 7], 'hA'], ['<b>Tomorrow at noon</b> is still to come.', [0, 1, 2], 'hB']],
      end: 'Future progressive: will be plus -ing. It will be going on later.' }
  ],
  we: [
    P(TQ, 'Akiva <b>is typing</b> the list.', TEN, 0, '<b>Is</b> + typing: the <b>present progressive</b>.', { hint: 'Look at the helper: is.' }),
    P(FIT, '<b>Tomorrow at noon, we ___ the boxes.</b>', ['were packing', 'will be packing', 'packed'], 1, '<b>Tomorrow</b> is still to come: <b>will be packing</b>.', { hint: 'Tomorrow: past or still to come?' }),
    T('The boys were singing when Abba came in.', ['were', 'singing'], 'Tap the 2 words of the past progressive.', '<b>Were singing</b>: were plus -ing.', { hint: 'Find were and the word after it.' }),
    W('Who is right?', '<b>Look! Ezra ___ the snow.</b> Which fits?', ['Avrumi', 'Was shoveling. He started this morning.'], ['Yehuda', 'Will be shoveling. He starts soon.'], 2, '<b>Look!</b> It is going on now: <b>is shoveling</b>.', { c: ['Binyamin', 'Is shoveling. Look! It is going on now.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: name the form', 'Level 2: pick the form', 'Level 3: build it'],
  L1: [
    T('Menachem is taking pictures.', ['is', 'taking'], 'Tap the 2 words of the present progressive.', '<b>Is taking</b>: is plus -ing.'),
    P(TQ, 'The choir <b>was singing</b> when the lights went out.', TEN, 1, '<b>Was</b> + singing: the <b>past progressive</b>.'),
    P(TQ, 'At six tonight, we <b>will be eating</b> latkes.', TEN, 2, '<b>Will be</b> + eating: the <b>future progressive</b>.'),
    P(TQ, 'The boys <b>were stacking</b> chairs all morning.', TEN, 1, '<b>Were</b> + stacking: the <b>past progressive</b>.'),
    P(TQ, 'The snow <b>was falling</b> all night.', TEN, 1, '<b>Was</b> + falling: the <b>past progressive</b>.'),
    P(TQ, 'Tomorrow, Ezra <b>will be printing</b> the pages.', TEN, 2, '<b>Will be</b> + printing: the <b>future progressive</b>.'),
    T('Akiva will be mailing the newsletter.', ['will', 'be', 'mailing'], 'Tap the 3 words of the future progressive.', '<b>Will be mailing</b>: will be plus -ing.')
  ],
  L2: [
    P(FIT, '<b>Look! The boys ___ the posters.</b>', ['are hanging', 'were hanging', 'will be hanging'], 0, '<b>Look!</b> It is going on now: <b>are hanging</b>.'),
    P(FIT, '<b>At noon yesterday, Ezra ___ the article.</b>', ['is writing', 'was writing', 'will be writing'], 1, '<b>Yesterday</b> is past: <b>was writing</b>.'),
    P(FIT, '<b>Tomorrow at six, we ___ the coats.</b>', ['were selling', 'will be selling', 'sold'], 1, '<b>Tomorrow</b> is still to come: <b>will be selling</b>.'),
    P(FIT, '<b>When Abba called, the boys ___ cocoa.</b>', ['are drinking', 'were drinking', 'will be drinking'], 1, 'Abba <b>called</b>: past. <b>Were drinking</b>.'),
    P(FIT, '<b>Shh! Rabbi Rosen ___ to the parents.</b>', ['is speaking', 'was speaking', 'will be speaking'], 0, '<b>Shh!</b> It is going on now: <b>is speaking</b>.'),
    P(FIT, '<b>Yesterday at noon, you ___ the list.</b>', ['was reading', 'were reading', 'will be reading'], 1, 'With <b>you</b>, use <b>were</b>: <b>were reading</b>.'),
    P(FIT, '<b>Last night at eight, Akiva ___ the pages.</b>', ['was checking', 'were checking', 'is checking'], 0, 'One boy, in the past: <b>was checking</b>.')
  ],
  L3: [
    B('The boys are folding the papers.', BPR, '<b>Are</b> + folding.', ['were'], { show: S('The boys fold the papers.') }),
    B('Ezra was writing the article.', BPA, '<b>Was</b> + writing.', ['is'], { show: S('Ezra writes the article.') }),
    B('We will be mailing the newsletter.', BFU, '<b>Will be</b> + mailing.', ['are'], { show: S('We mail the newsletter.') }),
    B('Menachem is taking pictures.', BPR, '<b>Is</b> + taking.', ['was'], { show: S('Menachem takes pictures.') }),
    B('The choir was practicing the songs.', BPA, '<b>Was</b> + practicing. The choir is one group.', ['is'], { show: S('The choir practices the songs.') }),
    B('Akiva will be checking the pages.', BFU, '<b>Will be</b> + checking.', ['is'], { show: S('Akiva checks the pages.') })
  ],
  big: { label: 'Fix the snow day report', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    lines: ['<b>Yisroel\'s snow day report:</b>', 'Last night, the snow is falling hard. This morning, the boys was shoveling the path. Right now, Abba were making cocoa. Tomorrow, we was sledding.'],
    steps: [
      B('Last night, the snow was falling hard.', 'Fix the verb. Last night is past.', '<b>Last night</b> is past: <b>was falling</b>.', ['is'], { from: 'Last night, the snow is falling hard.', to: 'Last night, the snow was falling hard.' }),
      B('This morning, the boys were shoveling the path.', 'Fix the verb. Boys is more than one.', 'More than one boy: <b>were shoveling</b>.', ['was'], { from: 'This morning, the boys was shoveling the path.', to: 'This morning, the boys were shoveling the path.' }),
      B('Right now, Abba is making cocoa.', 'Fix the verb. Abba is one person.', 'One person, right now: <b>is making</b>.', ['were'], { from: 'Right now, Abba were making cocoa.', to: 'Right now, Abba is making cocoa.' }),
      B('Tomorrow, we will be sledding.', 'Fix the verb. Tomorrow is still to come.', '<b>Tomorrow</b> is still to come: <b>will be sledding</b>.', ['was'], { from: 'Tomorrow, we was sledding.', to: 'Tomorrow, we will be sledding.' }),
      P('Which line has the past progressive?', '', ['Abba is making cocoa.', 'The boys were shoveling the path.', 'We will be sledding.'], 1, '<b>Were shoveling</b>: the past progressive.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Last night, Ezra is reading the newsletter.</b>',
    opts: ['Last night is past. Use was reading.', 'It needs a comma after Ezra.', 'Nothing is wrong with it.'], right: 0,
    why: '<b>Last night</b> is past: <b>Last night, Ezra was reading the newsletter.</b>', pay: 'Was reading!',
    fix: B('Last night, Ezra was reading the newsletter.', 'Fix it. Build it.', '<b>Last night</b> is past: <b>was reading</b>.', ['is']) },
  mixed: [
    P('Which tense is it?', 'We <b>had finished</b> before lunch.', ['present perfect', 'past perfect', 'future perfect'], 1, '<b>Had</b> + finished: the past perfect.'),
    P('Which word fits?', '<b>The bell has ___.</b>', ['rang', 'rung', 'ringing'], 1, 'With <b>has</b>: <b>rung</b>.'),
    P('Which word is the linking verb?', '<b>The hall looked empty.</b>', ['hall', 'looked', 'empty'], 1, '<b>Looked</b> links hall to empty.'),
    P(FIT, '<b>Look! The snow ___ again.</b>', ['is falling', 'was falling', 'will be falling'], 0, '<b>Look!</b> It is going on now: <b>is falling</b>.')
  ],
  check: [
    P(TQ, 'The boys <b>are carrying</b> the boxes.', TEN, 0, '<b>Are</b> + carrying: the <b>present progressive</b>.'),
    P(TQ, 'Ezra <b>was typing</b> when the bell rang.', TEN, 1, '<b>Was</b> + typing: the <b>past progressive</b>.'),
    P(TQ, 'Tomorrow at noon, we <b>will be selling</b> coats.', TEN, 2, '<b>Will be</b> + selling: the <b>future progressive</b>.'),
    P(FIT, '<b>When the lights went out, the choir ___.</b>', ['is singing', 'was singing', 'will be singing'], 1, 'The lights <b>went out</b>: past. <b>Was singing</b>.'),
    B('The fathers are setting up chairs.', BPR, '<b>Are</b> + setting.', ['were'], { show: S('The fathers set up chairs.') }),
    T('We were painting the sign when Zeidy came.', ['were', 'painting'], 'Tap the 2 words of the past progressive.', '<b>Were painting</b>: were plus -ing.'),
    P(FIT, '<b>Yesterday at four, you ___ the pages.</b>', ['was folding', 'were folding', 'will be folding'], 1, 'With <b>you</b>, use <b>were</b>: <b>were folding</b>.'),
    P(FIT, '<b>Tomorrow at six, Akiva ___ the article.</b>', ['were reading', 'will be reading', 'read'], 1, '<b>Tomorrow</b> is still to come: <b>will be reading</b>.'),
    W('Who is right?', '<b>The boys ___ cocoa when Abba came in.</b> Which fits?', ['Avrumi', 'Are drinking. They like cocoa.'], ['Yehuda', 'Were drinking. Abba came in the past.'], 1, 'Abba <b>came in</b>: past. <b>Were drinking</b>.', { c: ['Binyamin', 'Will be drinking. Cocoa comes after.'] }),
    B('Ezra will be shoveling the path.', BFU, '<b>Will be</b> + shoveling.', ['was'], { show: S('Ezra shovels the path.') }),
    T('Shh! Akiva is reading the article.', ['is', 'reading'], 'Tap the 2 words of the present progressive.', '<b>Is reading</b>: is plus -ing.'),
    P(TQ, 'At midnight, the snow <b>was falling</b>.', TEN, 1, '<b>Was</b> + falling: the <b>past progressive</b>.')
  ],
  done: { say: 'I can use the three progressive forms!', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    made: 'Yisroel\'s snow day report, fixed', home: 'Say what your family was doing at six last night.' }
});
