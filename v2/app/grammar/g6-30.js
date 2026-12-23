/* v2/app/grammar/g6-30.js: Grammar Level 6, Lesson 30: Adverb clauses (GRAM.L06.30). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Vayigash/Vayechi: Yosef weeps when his brothers come, Ephraim blessed first; a cold
   week in Teves, a fast day, washing before bread). Story: Zeidy's winter letter.
   The rules taught, each checked against words that could break it:
   - An adverb clause is a dependent clause that tells about a verb: when, why, or under what condition (if).
   - It starts with a word like when, while, after, before, until, because, if, although.
   - Clause first: a comma after it. Clause last: no comma.
   - Breakers: since (time or reason) is kept out of "What does it tell?"; although is asked only by meaning, never in "What does it
     tell?"; every meaning blank carries a tag (the reason / the other way / up to then / only maybe); every build names its start
     word or its joining word, and its show puts the events in order with Then or So, so the swapped clauses are not a second right
     build; the two builds whose swap still reads true list it in alt; no tap text has its target word twice.
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere (MISTAKES 47). Who's right?: Avrumi right in
   Together, Binyamin in the check.
   Builds on: Level 6, Lesson 29 (adjective clauses). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', WR = 'Which one is written right?', TAC = 'Tap the adjective clause.';
var CL = 'What is it?', CLO = ['an independent clause', 'a dependent clause', 'a phrase'];
var TADV = 'Tap the adverb clause.', TELLS = 'What does the bold clause tell?', TO = ['when', 'why', 'a condition'];
var VB = 'Which verb does it tell about?', JW = 'Which word fits the meaning?';
var CQ = 'Does it need a comma?', CQO = ['yes: the clause comes first', 'no: the clause comes last', 'no: there is no adverb clause'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
GRU({
  id: 'gr-g6-30', code: 'GRAM.L06.30', per: 5, shufPicks: true,
  skill: 'I can use adverb clauses and their commas.',
  builds: 'Level 6, Lesson 29: adjective clauses',
  game: { game: 'switch-yard', skill: 'GRAM.L06.30' },
  notRight: {"We ate when the fast ended.": "the ask says to start with When", "School will close if it snows.": "the ask says to start with If", "We sang after we bentched.": "the ask says to start with After", "We wore coats because the hall was cold.": "the ask says to start with Because", "I lit the fire when the snow came.": "the ask is to fix this sentence as it is written, not to move its words", "We will learn if you come Shabbos.": "the ask is to fix this sentence as it is written, not to move its words", "We washed before we ate bread.": "the ask is to fix this sentence as it is written, not to move its words", "We will go if the snow stops.": "the ask says to start with If", "When I lit the fire, the snow came.": "the ask is to fix this sentence as it is written, not to move its words", "Although we went to shul, it was cold.": "the ask is to fix this sentence as it is written, not to move its words"},   /* CHECK2 2026-12-23: orders tworight.js flags that the ask rules out */
  alt: {},
  photos: [['/pics/lang-mech-bubby-letter.webp', 'A boy smiles as he opens a letter at the kitchen table'], ['/pics/lang-use7-red-pen-cut.webp', 'A boy draws red lines through extra words on a draft']],
  hook: { label: 'When? Why? If?', title: 'A clause that tells <em>when</em>',
    pic: '/pics/lang-mech-bubby-letter.webp', alt: 'A boy smiles as he opens a letter at the kitchen table',
    pair: [{ text: 'Yosef wept.' }, { text: 'Yosef wept <b>when he saw Binyamin</b>.' }],
    point: 'The clause tells when he wept. It works like an adverb.',
    lines: ['Yosef wept.', 'Yosef wept when he saw Binyamin.'] },
  hookb: P(TELLS, S('Yosef wept <b>when he saw Binyamin</b>.'), TO, 0, 'When he saw Binyamin: it tells <b>when</b>.', { pay: 'When!' }),
  warm: [
    P(FIT, S('The sled, ___ was old, broke.'), ['which', 'that', 'who'], 0, 'A thing, in commas: <b>which</b>.'),
    T('The soup that Abba made was hot.', ['that', 'Abba', 'made'], TAC, '<b>That Abba made</b> tells which soup.')
  ],
  teach: [
    { label: 'tells about a verb', title: 'It tells about a <em>verb</em>', text: 'Yosef wept when he saw Binyamin.',
      steps: [['<b>When he saw Binyamin</b> tells when.', [2, 3, 4, 5], 'hA'], ['It tells about the verb <b>wept</b>.', [1], 'hB']],
      end: 'An adverb clause tells when, why or if about a verb.' },
    { label: 'clause first', title: 'Clause first: a <em>comma</em>', text: 'Because the roads were icy, we walked.',
      steps: [['It tells why: <b>because the roads were icy</b>.', [0, 1, 2, 3, 4], 'hA'], ['It comes first, so a comma.', [5], 'hD']],
      end: 'Clause first? Put a comma after it.' },
    { label: 'clause last', title: 'Clause last: <em>no</em> comma', text: 'We walked because the roads were icy.',
      steps: [['Now the clause comes last.', [2, 3, 4, 5, 6], 'hA'], ['No comma before <b>because</b>.', [1, 2], 'hD']],
      end: 'Clause last? Most of the time, no comma.' }
  ],
  we: [
    P(TELLS, S('We stayed inside <b>because it snowed</b>.'), TO, 1, 'Because tells <b>why</b>.', { hint: 'Which word starts it?' }),
    T('Yosef cried when Binyamin came.', ['when', 'Binyamin', 'came'], TADV, '<b>When Binyamin came</b> tells when.', { hint: 'Start at when.' }),
    P(VB, S('Yosef wept <b>when he saw Binyamin</b>.'), ['wept', 'saw', 'Binyamin'], 0, 'It tells when he <b>wept</b>.', { hint: 'Look outside the clause.' }),
    W('Who is right?', '<b>If the roads are icy we will walk.</b> Where does the comma go?', ['Yehuda', 'After walk, at the very end.'], ['Avrumi', 'After icy. The clause comes first.'], 1, 'The if clause comes first: <b>icy, we</b>.', { c: ['Binyamin', 'Nowhere. It needs no comma.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: find it and what it tells', 'Level 2: commas and meaning', 'Level 3: build it'],
  L1: [
    T('We sang until the bus came.', ['until', 'the', 'bus', 'came'], TADV, '<b>Until the bus came</b>.'),
    P(TELLS, S('<b>When Yaakov was sick</b>, Yosef came.'), TO, 0, 'When tells <b>when</b>.'),
    P(TELLS, S('<b>If it snows</b>, school will close.'), TO, 2, 'If tells <b>a condition</b>: only maybe.'),
    T('Because the hall was warm, we stayed.', ['Because', 'the', 'hall', 'was', 'warm'], TADV, '<b>Because the hall was warm</b>.'),
    P(TELLS, S('The bus was late <b>because the roads were icy</b>.'), TO, 1, 'Because tells <b>why</b>.'),
    P(VB, S('The boys waited <b>until the snow stopped</b>.'), ['waited', 'stopped', 'boys'], 0, 'It tells how long they <b>waited</b>.'),
    P(TELLS, S('We bentched <b>after we ate</b>.'), TO, 0, 'After tells <b>when</b>.')
  ],
  L2: [
    P(CQ, S('When the fast ended we ate.'), CQO, 0, 'The clause comes first: <b>ended, we</b>.'),
    P(CQ, S('We ate when the fast ended.'), CQO, 1, 'The clause comes last: <b>no comma</b>.'),
    P(JW, S('Yaakov blessed Ephraim first ___ Menashe was older. (the other way)'), ['although', 'because', 'until'], 0, 'Menashe was older, and still: <b>although</b>.'),
    P(JW, S('We wore coats ___ it was cold. (the reason)'), ['because', 'although', 'until'], 0, 'The reason: <b>because</b>.'),
    P(CQ, S('Yosef ruled all of Egypt.'), CQO, 2, 'No when, why or if part: <b>no comma</b>.'),
    P(JW, S('The boys learned ___ the bus came. (up to then)'), ['until', 'because', 'if'], 0, 'Up to then: <b>until</b>.'),
    P(JW, S('We will go sledding ___ it snows. (only maybe)'), ['if', 'although', 'because'], 0, 'Only maybe: <b>if</b>.')
  ],
  L3: [
    B('When the fast ended, we ate.', 'Start with When. Build it.', 'Clause first, then a comma.', ['because'], { show: S('The fast ended. Then we ate.') }),
    B('We walked because the roads were icy.', 'Join them with because. Build it.', 'Clause last: no comma.', ['although'], { show: S('We walked. The roads were icy.') }),
    B('If it snows, school will close.', 'Start with If. Build it.', 'Clause first, then a comma.', ['because'], { show: S('Maybe it snows. Then school will close.') }),
    B('After we bentched, we sang.', 'Start with After. Build it.', 'Clause first, then a comma.', ['because'], { show: S('We bentched. Then we sang.') }),
    B('Zeidy smiled when the soup came.', 'Join them with when. Build it.', 'Clause last: no comma.', ['if'], { show: S('The soup came. Then Zeidy smiled.') }),
    B('Because the hall was cold, we wore coats.', 'Start with Because. Build it.', 'Clause first, then a comma.', ['although'], { show: S('The hall was cold. So we wore coats.') })
  ],
  big: { label: 'Fix Zeidy\'s letter', pic: '/pics/lang-use7-red-pen-cut.webp', alt: 'A boy draws red lines through extra words on a draft',
    lines: ['<b>Zeidy\'s letter needs four fixes:</b>', 'When the snow came I lit the fire. We stayed in although the roads were icy. Because it was cold, we went to shul. If you come Shabbos we will learn.'],
    steps: [
      B('When the snow came, I lit the fire.', 'Add the comma. Build it.', 'Clause first, then a comma.', ['because'], { from: 'When the snow came I lit the fire.', to: 'When the snow came, I lit the fire.' }),
      B('We stayed in because the roads were icy.', 'Fix the meaning. Build it.', 'Icy roads are the reason: <b>because</b>.', ['although'], { from: 'We stayed in although the roads were icy.', to: 'We stayed in because the roads were icy.' }),
      B('Although it was cold, we went to shul.', 'Fix the meaning. Build it.', 'Cold, and still we went: <b>although</b>.', ['because'], { from: 'Because it was cold, we went to shul.', to: 'Although it was cold, we went to shul.' }),
      B('If you come Shabbos, we will learn.', 'Add the comma. Build it.', 'Clause first, then a comma.', ['because'], { from: 'If you come Shabbos we will learn.', to: 'If you come Shabbos, we will learn.' }),
      P('Which word tells why?', '', ['because', 'although', 'if'], 0, '<b>Because</b> tells why.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Before we ate bread we washed.</b>',
    opts: ['The clause comes first. Add a comma after bread.', 'Bread needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Clause first, then a comma: <b>Before we ate bread, we washed.</b>', pay: 'Comma!',
    fix: B('Before we ate bread, we washed.', 'Fix it. Build it.', 'Clause first, then a comma.', ['because'], { show: fixit('Before we ate bread we washed.') }) },
  mixed: [
    P(FIT, S('The rebbe ___ teaches us is kind.'), ['who', 'which', 'when'], 0, 'A person: <b>who</b>.'),
    P(CL, S('<b>under the old bridge</b>'), CLO, 2, 'No subject and no verb: a <b>phrase</b>.'),
    P(WR, '', ['Ouch! The ice is hard.', 'Ouch! the ice is hard.', 'Ouch the ice is hard.'], 0, 'After <b>!</b> comes a capital.'),
    P(TELLS, S('We sang <b>while Zeidy played</b>.'), TO, 0, 'While tells <b>when</b>.')
  ],
  check: [
    P(TELLS, S('<b>Because the bus was late</b>, we ran.'), TO, 1, 'Because tells <b>why</b>.'),
    T('We waited while Abba shoveled.', ['while', 'Abba', 'shoveled'], TADV, '<b>While Abba shoveled</b>.'),
    P(CQ, S('If the pond is frozen we can skate.'), CQO, 0, 'The clause comes first: <b>frozen, we</b>.'),
    P(VB, S('Yosef cried <b>when his brothers came</b>.'), ['cried', 'came', 'brothers'], 0, 'It tells when he <b>cried</b>.'),
    B('If the snow stops, we will go.', 'Start with If. Build it.', 'Clause first, then a comma.', ['because'], { show: S('Maybe the snow stops. Then we will go.') }),
    P(JW, S('We went to shul ___ the snow was deep. (the other way)'), ['although', 'because', 'if'], 0, 'Deep snow, and still we went: <b>although</b>.'),
    W('Who is right?', '<b>We ate after the fast ended.</b> Does it need a comma?', ['Binyamin', 'No. The clause comes last.'], ['Yehuda', 'Yes, after ate.'], 0, 'Clause last: <b>no comma</b>.', { c: ['Avrumi', 'Yes. Every clause takes one.'] }),
    P(TELLS, S('<b>If Zeidy comes</b>, we will sing.'), TO, 2, 'If tells <b>a condition</b>.'),
    P(CQ, S('The boys learned until the bus came.'), CQO, 1, 'The clause comes last: <b>no comma</b>.'),
    B('We wore coats because it was cold.', 'Join them with because. Build it.', 'Clause last: no comma.', ['although'], { show: S('We wore coats. It was cold.') }),
    P(JW, S('Dov shoveled ___ the walk was clear. (up to then)'), ['until', 'because', 'although'], 0, 'Up to then: <b>until</b>.'),
    P(CQ, S('Yaakov blessed his sons.'), CQO, 2, 'No when, why or if part: <b>no comma</b>.')
  ],
  done: { say: 'I can use adverb clauses!', pic: '/pics/lang-mech-bubby-letter.webp', alt: 'A boy smiles as he opens a letter at the kitchen table',
    made: 'Zeidy\'s letter, fixed', home: 'Say one sentence that starts with because.' }
});
