/* v2/app/grammar/g6-28.js: Grammar Level 6, Lesson 28: Independent and dependent clauses (GRAM.L06.28). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Vayechi: Yaakov is sick, Yosef comes with his sons, Ephraim is blessed first; a
   snowy week in Teves). Story: Dov's Vayechi notes.
   The rules taught, each checked against words that could break it:
   - A clause has a subject and a verb. A phrase does not (in the snowy yard).
   - An independent clause can stand alone as a sentence.
   - A dependent clause has a subject and a verb but starts with a word like when, because, if, after, until, although, while,
     since; it cannot stand alone.
   - Breakers: "because of the cold" has no verb: a phrase (taught and asked); who/that clauses wait for Lesson 29; commands
     (hidden you) are kept out; every build names its start word or its joining word, and a "Then" in the show fixes the order, so
     the swapped clause order is not a second right build; no tap text has its target word twice.
   Kodesh: "When Yaakov was sick, Yosef came" (48:1); Ephraim blessed first though Menashe was older (48:14); Yosef came when Yaakov
   called (47:29). Never "Yaakov died".
   TWO-RIGHT TEST: every choice checked; every choice right somewhere (MISTAKES 47). Who's right?: Yehuda right in Together,
   Avrumi in the check.
   Builds on: Level 6, Lesson 27 (interjections). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var PR = 'Which word completes the pair?', WR = 'Which one is written right?', TI = 'Tap the interjection.', TPH = 'Tap the prepositional phrase.';
var CL = 'What is it?', CLO = ['an independent clause', 'a dependent clause', 'a phrase'];
var TD = 'Tap the dependent clause.', TIND = 'Tap the independent clause.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
GRU({
  id: 'gr-g6-28', code: 'GRAM.L06.28', per: 5, shufPicks: true,
  skill: 'I can tell independent and dependent clauses apart.',
  builds: 'Level 6, Lesson 27: interjections',
  game: { game: 'switch-yard', skill: 'GRAM.L06.28' },
  notRight: {"Yaakov called when Yosef came.": "Yaakov called first, then Yosef came; this order says the opposite", "We went outside when the snow stopped.": "the ask says to start with When", "We will drive if the roads are clear.": "the ask says to start with If", "We ate after the fast ended.": "the ask says to start with After", "Yosef came when Yaakov was sick.": "the ask says to start with When", "The bus came late because the roads were icy.": "the ask says to start with Because", "We stayed because the hall was warm.": "the ask says to start with Because", "We left when the bus came.": "the ask says to start with When"},   /* CHECK2 2026-12-23: orders tworight.js flags that the ask rules out */
  alt: { 'Yosef came when Yaakov was sick.': ['Yaakov was sick when Yosef came.'], 'Although Menashe was older, Yaakov blessed Ephraim first.': ['Although Yaakov blessed Ephraim first, Menashe was older.'] },
  photos: [['/pics/lang-mech-writing-back.webp', 'At night in a shul library a boy with a pen thinks over blank paper'], ['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses while a father shovels']],
  hook: { label: 'Can it stand alone?', title: 'Can it stand <em>alone</em>?',
    pic: '/pics/lang-mech-writing-back.webp', alt: 'At night in a shul library a boy with a pen thinks over blank paper',
    pair: [{ text: 'When Yaakov was sick.' }, { text: 'When Yaakov was sick, <b>Yosef came</b>.' }],
    point: 'When Yaakov was sick ... what? It needs the rest.',
    lines: ['When Yaakov was sick.', 'When Yaakov was sick, Yosef came.'] },
  hookb: P('Which one can stand alone?', '', ['Yosef came to his father.', 'When Yosef came to his father.', 'Because Yosef came to his father.'], 0, '<b>Yosef came to his father.</b> It says it all.', { pay: 'Alone!' }),
  warm: [
    P(WR, '', ['Wow! The ice is thick.', 'Wow! the ice is thick.', 'Wow the ice is thick.'], 0, 'After <b>!</b> comes a capital.'),
    T('Oh, the soup is ready.', ['Oh'], TI, '<b>Oh</b> shows a mild feeling.')
  ],
  teach: [
    { label: 'a clause', title: 'A <em>clause</em>', text: 'Yaakov blessed his sons.',
      steps: [['Subject: <b>Yaakov</b>. Verb: <b>blessed</b>.', [0, 1], 'hA'], ['It stands alone: an <b>independent clause</b>.', [0, 1, 2, 3], 'hB']],
      end: 'A clause has a subject and a verb. This one stands alone.' },
    { label: 'a dependent clause', title: 'It needs the <em>rest</em>', text: 'When Yaakov was sick, Yosef came.',
      steps: [['<b>When Yaakov was sick</b>: a subject and a verb.', [0, 1, 2, 3], 'hA'], ['But when what? It cannot stand alone.', [0], 'hD'], ['<b>Yosef came</b> stands alone.', [5, 6], 'hB']],
      end: 'A dependent clause starts with a word like when, because or if.' },
    { label: 'clause or phrase', title: 'Clause or <em>phrase</em>?', text: 'We stayed in because it snowed.',
      steps: [['<b>Because it snowed</b>: subject it, verb snowed.', [3, 4, 5], 'hA'], ['<b>Because of the snow</b> has no verb. A phrase.', [3], 'hD']],
      end: 'A clause has a subject and a verb. A phrase does not.' }
  ],
  we: [
    P(CL, S('<b>because the road was icy</b>'), CLO, 1, 'A subject and a verb, but it cannot stand alone: <b>dependent</b>.', { hint: 'Can it stand alone?' }),
    T('When the snow stopped, we went outside.', ['When', 'the', 'snow', 'stopped'], TD, 'The dependent clause: <b>When the snow stopped</b>.', { hint: 'Start at when.' }),
    P(CL, S('<b>in the snowy yard</b>'), CLO, 2, 'No subject and no verb: a <b>phrase</b>.', { hint: 'Is there a verb?' }),
    W('Who is right?', '<b>Yaakov blessed Ephraim.</b> What is it?', ['Avrumi', 'A dependent clause. It is short.'], ['Yehuda', 'An independent clause. It stands alone.'], 1, 'Subject, verb, and it stands alone: <b>independent</b>.', { c: ['Binyamin', 'A phrase. It has no verb.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: independent or dependent?', 'Level 2: find it in a sentence', 'Level 3: join the clauses'],
  L1: [
    P(CL, S('<b>Yosef visited his father</b>'), CLO, 0, 'It stands alone: <b>independent</b>.'),
    P(CL, S('<b>after the fast ended</b>'), CLO, 1, 'After what? It cannot stand alone: <b>dependent</b>.'),
    P(CL, S('<b>if it snows tonight</b>'), CLO, 1, 'If it snows, then what? <b>Dependent</b>.'),
    F('Tap every independent clause.', ['the boys learned late', 'because the hall was warm', 'Ezra brought cocoa', 'until the bus came'], ['the boys learned late', 'Ezra brought cocoa'], 'They stand alone: <b>the boys learned late</b>, <b>Ezra brought cocoa</b>.'),
    P(CL, S('<b>Yaakov called his sons</b>'), CLO, 0, 'It stands alone: <b>independent</b>.'),
    P(CL, S('<b>under the heavy blanket</b>'), CLO, 2, 'No subject and no verb: a <b>phrase</b>.'),
    P(CL, S('<b>although the room was cold</b>'), CLO, 1, 'Although ... then what? <b>Dependent</b>.')
  ],
  L2: [
    T('We stayed in because it snowed.', ['because', 'it', 'snowed'], TD, '<b>Because it snowed</b> cannot stand alone.'),
    T('When Yaakov was sick, Yosef came.', ['When', 'Yaakov', 'was', 'sick'], TD, '<b>When Yaakov was sick</b>.'),
    T('Ezra smiled when the cocoa came.', ['when', 'the', 'cocoa', 'came'], TD, '<b>When the cocoa came</b>.'),
    T('Dov learned until the bus came.', ['Dov', 'learned'], TIND, '<b>Dov learned</b> stands alone.'),
    P(CL, S('<b>because of the cold</b>'), CLO, 2, 'No verb: a <b>phrase</b>.'),
    P(CL, S('<b>because it was cold</b>'), CLO, 1, 'Subject it, verb was, and it needs the rest: <b>dependent</b>.'),
    T('If the roads are clear, we will drive.', ['we', 'will', 'drive'], TIND, '<b>We will drive</b> stands alone.')
  ],
  L3: [
    B('When the snow stopped, we went outside.', 'Start with When. Build it.', 'Dependent clause first, then a comma.', ['because'], { show: S('The snow stopped. Then we went outside.') }),
    B('We stayed in because it snowed.', 'Join them with because. Build it.', '<b>Because it snowed</b> tells why.', ['when'], { show: S('We stayed in. It snowed.') }),
    B('If the roads are clear, we will drive.', 'Start with If. Build it.', 'Dependent clause first, then a comma.', ['because'], { show: S('Maybe the roads are clear. Then we will drive.') }),
    B('Yosef came when Yaakov was sick.', 'Join them with when. Build it.', '<b>When Yaakov was sick</b> tells when.', ['if'], { show: S('Yaakov was sick. Yosef came.') }),
    B('After the fast ended, we ate.', 'Start with After. Build it.', 'Dependent clause first, then a comma.', ['because'], { show: S('The fast ended. Then we ate.') }),
    B('Dov learned until the bus came.', 'Join them with until. Build it.', '<b>Until the bus came</b> tells how long.', ['if'], { show: S('Dov learned. Then the bus came.') })
  ],
  big: { label: 'Fix Dov\'s Vayechi notes', pic: '/pics/lang-mech-writing-back.webp', alt: 'At night in a shul library a boy with a pen thinks over blank paper',
    lines: ['<b>Dov\'s notes: four parts cannot stand alone.</b>', 'When Yaakov was sick. Yosef came. Although Menashe was older. Yaakov blessed Ephraim first. We stayed in shul. Until the snow stopped. Because the roads were icy. The bus came late.'],
    steps: [
      B('When Yaakov was sick, Yosef came.', 'Start with When. Build it.', 'Join it to the rest with a comma.', ['because'], { from: 'When Yaakov was sick. Yosef came.', to: 'When Yaakov was sick, Yosef came.' }),
      B('Although Menashe was older, Yaakov blessed Ephraim first.', 'Start with Although. Build it.', 'Join it to the rest with a comma.', ['because'], { from: 'Although Menashe was older. Yaakov blessed Ephraim first.', to: 'Although Menashe was older, Yaakov blessed Ephraim first.' }),
      B('We stayed in shul until the snow stopped.', 'Join them with until. Build it.', '<b>Until the snow stopped</b> joins the rest.', ['if'], { from: 'We stayed in shul. Until the snow stopped.', to: 'We stayed in shul until the snow stopped.' }),
      B('Because the roads were icy, the bus came late.', 'Start with Because. Build it.', 'Join it to the rest with a comma.', ['when'], { from: 'Because the roads were icy. The bus came late.', to: 'Because the roads were icy, the bus came late.' }),
      P('Which one is a dependent clause?', '', ['until the snow stopped', 'we stayed in shul', 'Yosef came'], 0, '<b>Until the snow stopped</b> cannot stand alone.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Because the hall was warm.</b> He says it is a sentence.',
    opts: ['It cannot stand alone. Because what?', 'Hall needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'A dependent clause needs the rest: <b>Because the hall was warm, we stayed.</b>', pay: 'Joined!',
    fix: B('Because the hall was warm, we stayed.', 'Start with Because. Build it.', 'Join it to the rest with a comma.', ['when'], { show: fixit('Because the hall was warm. We stayed.') }) },
  mixed: [
    P(WR, '', ['Hooray! The bus is here.', 'Hooray! the bus is here.', 'Hooray the bus is here.'], 0, 'After <b>!</b> comes a capital.'),
    P(PR, S('Both Ezra ___ Dov swept.'), ['and', 'or', 'so'], 0, 'Both goes with <b>and</b>.'),
    P(CL, S('<b>since the bus was late</b>'), CLO, 1, 'Since ... then what? <b>Dependent</b>.'),
    T('Yosef went to Yaakov.', ['to', 'Yaakov'], TPH, '<b>To Yaakov</b>.')
  ],
  check: [
    P(CL, S('<b>Yaakov blessed Menashe</b>'), CLO, 0, 'It stands alone: <b>independent</b>.'),
    P(CL, S('<b>while the soup cooked</b>'), CLO, 1, 'While ... then what? <b>Dependent</b>.'),
    T('We sang because the hall was warm.', ['because', 'the', 'hall', 'was', 'warm'], TD, '<b>Because the hall was warm</b>.'),
    P(CL, S('<b>near the frozen pond</b>'), CLO, 2, 'No subject and no verb: a <b>phrase</b>.'),
    B('When the bus came, we left.', 'Start with When. Build it.', 'Dependent clause first, then a comma.', ['if'], { show: S('The bus came. Then we left.') }),
    F('Tap every dependent clause.', ['because the bus was late', 'we waited inside', 'if it snows', 'Ezra shoveled'], ['because the bus was late', 'if it snows'], 'They cannot stand alone: <b>because the bus was late</b>, <b>if it snows</b>.'),
    W('Who is right?', '<b>because of the ice</b> What is it?', ['Avrumi', 'A phrase. It has no verb.'], ['Binyamin', 'A dependent clause. It starts with because.'], 0, 'Because of the ice has no verb: a <b>phrase</b>.', { c: ['Yehuda', 'An independent clause. It is long.'] }),
    T('If the snow stops, we will go.', ['we', 'will', 'go'], TIND, '<b>We will go</b> stands alone.'),
    P(CL, S('<b>Yosef promised his father</b>'), CLO, 0, 'It stands alone: <b>independent</b>.'),
    B('Yosef came when Yaakov called.', 'Join them with when. Build it.', '<b>When Yaakov called</b> tells when.', ['if'], { show: S('Yaakov called. Yosef came.') }),
    P(CL, S('<b>until the fast ended</b>'), CLO, 1, 'Until ... then what? <b>Dependent</b>.'),
    P('Which one can stand alone?', '', ['The boys learned late.', 'When the boys learned.', 'Because the boys learned.'], 0, '<b>The boys learned late.</b> It says it all.')
  ],
  done: { say: 'I can tell the clauses apart!', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    made: 'Dov\'s Vayechi notes, joined', home: 'Say one sentence that starts with when.' }
});
