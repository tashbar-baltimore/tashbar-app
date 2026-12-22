/* v2/app/grammar/g6-31.js: Grammar Level 6, Lesson 31: Noun clauses (GRAM.L06.31). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Vayigash: the brothers tell Yaakov that Yosef is alive, he sees the wagons Yosef sent;
   a cold week in Teves). Story: Dov's Vayigash news.
   The rules taught, each checked against words that could break it:
   - A noun clause is a dependent clause that does a noun's job: the subject (What Yosef said surprised them), the object (We know
     that Yaakov blessed them), or after a preposition (They talked about what happened).
   - The test: swap in "it" or "something". If the sentence still works, it is a noun clause.
   - An adjective clause tells which one (the wagons that Yosef sent); an adverb clause tells when, why or if.
   - Breakers: "that" can be left out (We know Yaakov blessed them): every build with "that" lists the sentence without it in alt,
     and no blank offers "that" where it could be left out; whether/if/that are never choices together (Do you know whether ... /
     that ... are both right); "the news that ..." is kept out; every build's swap that still reads true is in alt.
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere or used once. Who's right?: Yehuda right in
   Together, Avrumi in the check.
   Builds on: Level 6, Lesson 30 (adverb clauses). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', CL = 'What is it?', CLO = ['an independent clause', 'a dependent clause', 'a phrase'];
var TELLS = 'What does the bold clause tell?', TO = ['when', 'why', 'a condition'];
var CQ = 'Does it need a comma?', CQO = ['yes: the clause comes first', 'no: the clause comes last', 'no: there is no adverb clause'];
var NK = 'What kind of clause is bold?', NKO = ['a noun clause', 'an adjective clause', 'an adverb clause'];
var JOB = 'What job does the bold clause do?', JOBO = ['the subject', 'the object', 'after a preposition'];
var TNC = 'Tap the noun clause.', ONE = 'Make it one sentence. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-31', code: 'GRAM.L06.31', per: 5, shufPicks: true,
  skill: 'I can find and use noun clauses.',
  builds: 'Level 6, Lesson 30: adverb clauses',
  game: { game: 'switch-yard', skill: 'GRAM.L06.31' },
  alt: { 'Yaakov saw what Yosef sent.': ['Yosef saw what Yaakov sent.'], 'What Yosef said amazed the brothers.': ['What the brothers said amazed Yosef.'],
    'We know that Yosef is alive.': ['We know Yosef is alive.'], 'What Zeidy cooked smelled good.': ['Zeidy cooked what smelled good.'],
    'Whoever wins gets a prize.': ['Whoever gets a prize wins.'], 'The brothers said that Yosef was alive.': ['The brothers said Yosef was alive.'],
    'Whoever was hungry came to Yosef.': ['Whoever came to Yosef was hungry.'], 'What Abba cooked smelled good.': ['Abba cooked what smelled good.'] },
  photos: [['/pics/lang-mech-newsletter-desk.webp', 'A boy with glasses marks a printed sheet with a red pen'], ['/pics/lang-mech-writing-back.webp', 'At night in a shul library a boy with a pen thinks over blank paper']],
  hook: { label: 'Something', title: 'A clause that is a <em>noun</em>',
    pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy with glasses marks a printed sheet with a red pen',
    pair: [{ text: '<b>Something</b> surprised the brothers.' }, { text: '<b>What Yosef said</b> surprised the brothers.' }],
    point: 'A whole clause can do the job of a noun.',
    lines: ['Something surprised the brothers.', 'What Yosef said surprised the brothers.'] },
  hookb: P(JOB, S('<b>What Yosef said</b> surprised the brothers.'), JOBO, 0, 'What surprised them? <b>What Yosef said</b>: the subject.', { pay: 'The subject!' }),
  warm: [
    P(TELLS, S('<b>If it snows</b>, we stay home.'), TO, 2, 'If tells <b>a condition</b>.'),
    P(CQ, S('When the bus came we left.'), CQO, 0, 'The clause comes first: <b>came, we</b>.')
  ],
  teach: [
    { label: 'as the subject', title: 'A clause as the <em>subject</em>', text: 'What Yosef said surprised them.',
      steps: [['<b>What Yosef said</b> is a clause.', [0, 1, 2], 'hA'], ['It is the subject of <b>surprised</b>. Swap: It surprised them.', [3], 'hB']],
      end: 'A noun clause can be the subject, the object, or after a preposition.' },
    { label: 'as the object', title: 'A clause as the <em>object</em>', text: 'We know that Yaakov blessed them.',
      steps: [['We know what? <b>That Yaakov blessed them</b>.', [2, 3, 4, 5], 'hA'], ['It is the object of <b>know</b>. Swap: We know something.', [1], 'hB']],
      end: 'Swap in it or something. If it works, it is a noun clause.' },
    { label: 'noun or adjective', title: 'Noun clause or <em>adjective</em> clause?', text: 'The wagons that Yosef sent were full.',
      steps: [['<b>That Yosef sent</b> tells which wagons.', [2, 3, 4], 'hA'], ['It tells about a noun. An adjective clause.', [1], 'hD']],
      end: 'Tells which one? Adjective clause. Swaps for something? Noun clause.' }
  ],
  we: [
    P(NK, S('We know <b>that Yaakov blessed them</b>.'), NKO, 0, 'We know something: a <b>noun clause</b>.', { hint: 'Swap in something.' }),
    T('What Yosef said surprised them.', ['What', 'Yosef', 'said'], TNC, '<b>What Yosef said</b> is the subject.', { hint: 'What surprised them?' }),
    P(FIT, S('I wonder ___ the bus is late.'), ['why', 'what', 'who'], 0, 'I wonder something: <b>why</b> the bus is late.', { hint: 'Try each word.' }),
    W('Who is right?', 'The wagons <b>that Yosef sent</b> were full. Is it a noun clause?', ['Avrumi', 'Yes. It starts with that.'], ['Yehuda', 'No. It tells which wagons.'], 1, 'It tells which wagons: an <b>adjective clause</b>.', { c: ['Binyamin', 'Yes. It has a verb.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the noun clause', 'Level 2: what job it does', 'Level 3: build with it'],
  L1: [
    T('We know that Yosef is alive.', ['that', 'Yosef', 'is', 'alive'], TNC, 'We know something: <b>that Yosef is alive</b>.'),
    P(NK, S('<b>Whoever finishes first</b> may ring the bell.'), NKO, 0, 'Someone may ring it: a <b>noun clause</b>.'),
    T('The brothers asked what the ruler wanted.', ['what', 'the', 'ruler', 'wanted'], TNC, 'They asked something: <b>what the ruler wanted</b>.'),
    P(NK, S('The bus came <b>when the snow stopped</b>.'), NKO, 2, 'It tells when: an <b>adverb clause</b>.'),
    F('Tap every noun clause.', ['what Zeidy cooked', 'in the snow', 'whoever came late', 'under the table'], ['what Zeidy cooked', 'whoever came late'], 'Clauses that can be a noun: <b>what Zeidy cooked</b>, <b>whoever came late</b>.'),
    P(NK, S('The soup <b>that Abba made</b> was hot.'), NKO, 1, 'It tells which soup: an <b>adjective clause</b>.'),
    T('Tell me how the sled broke.', ['how', 'the', 'sled', 'broke'], TNC, 'Tell me something: <b>how the sled broke</b>.')
  ],
  L2: [
    P(JOB, S('<b>What Yosef said</b> surprised them.'), JOBO, 0, 'It surprised them: <b>the subject</b>.'),
    P(JOB, S('We know <b>that Yaakov blessed them</b>.'), JOBO, 1, 'We know something: <b>the object</b>.'),
    P(JOB, S('They talked about <b>what happened</b>.'), JOBO, 2, 'It comes <b>after the preposition</b> about.'),
    P(JOB, S('<b>Whoever wins</b> gets a prize.'), JOBO, 0, 'Someone gets a prize: <b>the subject</b>.'),
    P(JOB, S('Dov asked <b>why the bus was late</b>.'), JOBO, 1, 'Dov asked something: <b>the object</b>.'),
    P(JOB, S('Give the cocoa to <b>whoever is cold</b>.'), JOBO, 2, 'It comes <b>after the preposition</b> to.'),
    P(JOB, S('I remember <b>how Zeidy laughed</b>.'), JOBO, 1, 'I remember something: <b>the object</b>.')
  ],
  L3: [
    B('We know that Yosef is alive.', ONE, 'The clause is the object: <b>that Yosef is alive</b>.', ['which'], { show: S('We know <b>something</b>. Yosef is alive.') }),
    B('What Zeidy cooked smelled good.', ONE, 'The clause is the subject: <b>what Zeidy cooked</b>.', ['which'], { show: S('<b>Something</b> smelled good. Zeidy cooked it.') }),
    B('Dov asked why the bus was late.', ONE, 'The clause is the object: <b>why the bus was late</b>.', ['what'], { show: S('Dov asked <b>something</b>. Why was the bus late?') }),
    B('Whoever wins gets a prize.', ONE, 'The clause is the subject: <b>whoever wins</b>.', ['which'], { show: S('<b>Someone</b> gets a prize. That boy wins.') }),
    B('They talked about what happened.', ONE, 'After about: <b>what happened</b>.', ['which'], { show: S('They talked about <b>something</b>. It happened.') }),
    B('I remember how Zeidy laughed.', ONE, 'The clause is the object: <b>how Zeidy laughed</b>.', ['which'], { show: S('I remember <b>something</b>: the way Zeidy laughed.') })
  ],
  big: { label: 'Finish Dov\'s Vayigash news', pic: '/pics/lang-mech-writing-back.webp', alt: 'At night in a shul library a boy with a pen thinks over blank paper',
    lines: ['<b>Dov\'s Vayigash news: swap each something.</b>', 'Something amazed the brothers. (Yosef said it.) The brothers said something. (Yosef was alive.) Yaakov saw something. (Yosef sent it.) Someone came to Yosef. (He was hungry.)'],
    steps: [
      B('What Yosef said amazed the brothers.', ONE, 'The subject: <b>what Yosef said</b>.', ['which'], { from: 'Something amazed the brothers. Yosef said it.', to: 'What Yosef said amazed the brothers.' }),
      B('The brothers said that Yosef was alive.', ONE, 'The object: <b>that Yosef was alive</b>.', ['which'], { from: 'The brothers said something. Yosef was alive.', to: 'The brothers said that Yosef was alive.' }),
      B('Yaakov saw what Yosef sent.', ONE, 'The object: <b>what Yosef sent</b>.', ['which'], { from: 'Yaakov saw something. Yosef sent it.', to: 'Yaakov saw what Yosef sent.' }),
      B('Whoever was hungry came to Yosef.', ONE, 'The subject: <b>whoever was hungry</b>.', ['which'], { from: 'Someone came to Yosef. He was hungry.', to: 'Whoever was hungry came to Yosef.' }),
      P(JOB, S('<b>What Yosef said</b> amazed the brothers.'), JOBO, 0, 'It amazed them: <b>the subject</b>.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>I wonder what the bus is late.</b>',
    opts: ['What is the wrong word. Use why.', 'Bus needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'I wonder something: <b>I wonder why the bus is late.</b>', pay: 'Why!',
    fix: B('I wonder why the bus is late.', 'Fix it. Build it.', 'I wonder something: <b>why the bus is late</b>.', ['what']) },
  mixed: [
    P(TELLS, S('We left <b>when the bus came</b>.'), TO, 0, 'When tells <b>when</b>.'),
    P(FIT, S('Yaakov, ___ was old, blessed them.'), ['who', 'which', 'that'], 0, 'A person, in commas: <b>who</b>.'),
    P(CL, S('<b>after the bus came</b>'), CLO, 1, 'After ... then what? <b>Dependent</b>.'),
    P(NK, S('I know <b>what Zeidy cooked</b>.'), NKO, 0, 'I know something: a <b>noun clause</b>.')
  ],
  check: [
    T('I wonder why the snow stopped.', ['why', 'the', 'snow', 'stopped'], TNC, 'I wonder something: <b>why the snow stopped</b>.'),
    P(NK, S('<b>What Dov said</b> made us laugh.'), NKO, 0, 'Something made us laugh: a <b>noun clause</b>.'),
    P(JOB, S('Yaakov believed <b>that Yosef was alive</b>.'), JOBO, 1, 'He believed something: <b>the object</b>.'),
    P(NK, S('The sled <b>that Dov built</b> is fast.'), NKO, 1, 'It tells which sled: an <b>adjective clause</b>.'),
    B('What Abba cooked smelled good.', ONE, 'The subject: <b>what Abba cooked</b>.', ['which'], { show: S('<b>Something</b> smelled good. Abba cooked it.') }),
    P(JOB, S('We talked about <b>where Yaakov lived</b>.'), JOBO, 2, 'It comes <b>after the preposition</b> about.'),
    W('Who is right?', 'We know <b>that the fast ends tonight</b>. What job does it do?', ['Avrumi', 'The object. We know something.'], ['Binyamin', 'The subject. It has a subject in it.'], 0, 'We know something: <b>the object</b>.', { c: ['Yehuda', 'It tells which fast.'] }),
    P(FIT, S('___ Yosef said surprised them.'), ['What', 'Which', 'Who'], 0, 'Something surprised them: <b>What</b> Yosef said.'),
    P(NK, S('We waited <b>until the bus came</b>.'), NKO, 2, 'It tells how long: an <b>adverb clause</b>.'),
    F('Tap every noun clause.', ['whoever is cold', 'near the door', 'what Zeidy said', 'on the bus'], ['whoever is cold', 'what Zeidy said'], 'Clauses that can be a noun: <b>whoever is cold</b>, <b>what Zeidy said</b>.'),
    B('Dov asked why the shul was cold.', ONE, 'The object: <b>why the shul was cold</b>.', ['what'], { show: S('Dov asked <b>something</b>. Why was the shul cold?') }),
    P(JOB, S('<b>Whoever is cold</b> may sit by the heater.'), JOBO, 0, 'Someone may sit there: <b>the subject</b>.')
  ],
  done: { say: 'I can use noun clauses!', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy with glasses marks a printed sheet with a red pen',
    made: 'Dov\'s Vayigash news, finished', home: 'Tell what you know about Yosef. Start with: I know that ...' }
});
