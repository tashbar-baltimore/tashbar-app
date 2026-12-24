/* v2/app/grammar/g6-32.js: Grammar Level 6, Lesson 32: Simple, compound and complex sentences (GRAM.L06.32). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Vayigash/Vayechi: Ephraim and Menashe come, the wagons, Yaakov goes to Goshen; a snowy
   week in Teves). Story: Dov's three kinds.
   The rules taught, each checked against words that could break it:
   - Simple: one independent clause. Two subjects or two verbs are still one clause (Ephraim and Menashe came).
   - Compound: two independent clauses joined by a comma and and, but, or, so.
   - Complex: one independent clause and a dependent clause (when, because, until, who ...).
   - Breakers: compound-complex and semicolons are kept out (semicolons come in the mechanics lessons); and between two verbs is
     never called compound; every build names the kind and its joining word; every build whose swap still reads true has it in alt;
     the show puts events in order with Then where a swap would change it.
   TWO-RIGHT TEST: every blank checked with each choice; every choice right 3+ times. Who's right?: Binyamin right in Together,
   Yehuda in the check.
   Builds on: Level 6, Lesson 31 (noun clauses). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', TELLS = 'What does the bold clause tell?', TO = ['when', 'why', 'a condition'];
var NK = 'What kind of clause is bold?', NKO = ['a noun clause', 'an adjective clause', 'an adverb clause'];
var JOB = 'What job does the bold clause do?', JOBO = ['the subject', 'the object', 'after a preposition'];
var TNC = 'Tap the noun clause.', TD = 'Tap the dependent clause.';
var K = 'What kind of sentence is it?', KO = ['simple', 'compound', 'complex'];
var So = GR.sort, SK = 'Sort each sentence: simple or compound?', SC = ['Simple', 'Compound'], SK3 = 'Sort each sentence: simple, compound or complex?', SC3 = ['Simple', 'Compound', 'Complex'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-32', code: 'GRAM.L06.32', per: 5, shufPicks: true,
  skill: 'I can name simple, compound and complex sentences.',
  builds: 'Level 6, Lesson 31: noun clauses',
  game: { game: 'switch-yard', skill: 'GRAM.L06.32' },
  notRight: { 'Yosef came when Yaakov called.': 'the ask says: Start with When', 'Yaakov came when Yosef called.': 'the ask says: Start with When' },
  alt: { 'Ephraim and Menashe came.': ['Menashe and Ephraim came.'], 'Dov shoveled, and Ezra salted the steps.': ['Ezra salted the steps, and Dov shoveled.', 'Ezra shoveled, and Dov salted the steps.', 'Dov salted the steps, and Ezra shoveled.'],
    'When Yaakov called, Yosef came.': ['When Yosef called, Yaakov came.'],
    'Ezra swept and locked the hall.': ['Ezra locked and swept the hall.'], 'Yosef sent wagons, and Yaakov came down.': ['Yaakov came down, and Yosef sent wagons.'],
    'Yosef hugged Yaakov and wept.': ['Yosef wept and hugged Yaakov.'], 'Goshen was far, but Yaakov went.': ['Yaakov went, but Goshen was far.'],
    'Dov shoveled and salted the steps.': ['Dov salted the steps and shoveled.'] },
  photos: [['/pics/lang-mech-newsletter-desk.webp', 'A boy with glasses marks a printed sheet with a red pen'], ['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses while a father shovels']],
  hook: { label: 'Three kinds', title: 'Simple, compound, <em>complex</em>',
    pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    pair: [{ text: 'It snowed, <b>and</b> school closed.' }, { text: '<b>Because</b> it snowed, school closed.' }],
    point: 'Two clauses each. The first is compound; the second is complex.',
    lines: ['It snowed, and school closed.', 'Because it snowed, school closed.'] },
  hookb: P('Which one can stand alone?', '', ['School closed.', 'Because it snowed.', 'When it snowed.'], 0, '<b>School closed.</b> An independent clause.', { pay: 'Alone!' }),
  warm: [
    P(JOB, S('We know <b>that Yosef is alive</b>.'), JOBO, 1, 'We know something: <b>the object</b>.'),
    T('What Zeidy said made us laugh.', ['What', 'Zeidy', 'said'], TNC, '<b>What Zeidy said</b> is the subject.')
  ],
  teach: [
    { label: 'simple', title: '<em>Simple</em>: one clause', text: 'Ephraim and Menashe came.',
      steps: [['Two subjects, one verb: <b>came</b>.', [0, 2, 3], 'hA'], ['Still one clause: a <b>simple</b> sentence.', [3], 'hB']],
      end: 'Simple: one independent clause.' },
    { label: 'compound', title: '<em>Compound</em>: two that stand alone', text: 'Yosef spoke, and his brothers listened.',
      steps: [['Two clauses. Each can stand alone.', [0, 1, 4, 5, 6], 'hA'], ['A comma and <b>and</b> join them: <b>compound</b>.', [2, 3], 'hD']],
      end: 'Compound: two independent clauses joined.' },
    { label: 'complex', title: '<em>Complex</em>: one needs the other', text: 'When Yaakov was sick, Yosef came.',
      steps: [['<b>When Yaakov was sick</b> cannot stand alone.', [0, 1, 2, 3], 'hA'], ['<b>Yosef came</b> can. Together: <b>complex</b>.', [5, 6], 'hB']],
      end: 'Complex: an independent clause and a dependent clause.' }
  ],
  we: [
    P(K, S('Yaakov blessed Ephraim and Menashe.'), KO, 0, 'One clause: <b>simple</b>.', { hint: 'How many clauses?' }),
    So(SK, SC, [['It snowed, so school closed early.', 1], ['Dov and Ezra went sledding.', 0], ['The hill was steep, but we climbed it.', 1]], 'Each part of <b>It snowed, so school closed early</b> can stand alone: <b>compound</b>. Dov and Ezra share one verb: <b>simple</b>.', { hint: 'Can each part stand alone?' }),
    T('We stayed in because the roads were icy.', ['because', 'the', 'roads', 'were', 'icy'], TD, '<b>Because the roads were icy</b>: so it is complex.', { hint: 'Start at because.' }),
    W('Who is right?', '<b>Dov shoveled the walk and salted the steps.</b> What kind is it?', ['Avrumi', 'Compound. It has and.'], ['Binyamin', 'Simple. One subject, two verbs.'], 1, 'One subject, two verbs, one clause: <b>simple</b>.', { c: ['Yehuda', 'Complex. It is long.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: simple or compound', 'Level 2: add complex', 'Level 3: build each kind'],
  L1: [
    So(SK, SC, [['The brothers bowed to Yosef.', 0], ['Yaakov blessed Ephraim, and Yosef watched.', 1], ['Ezra and Dov swept the hall.', 0]], 'Two subjects or two verbs in one clause: <b>simple</b>. Two clauses that stand alone, joined by a comma and and, but, or, so: <b>compound</b>.'),
    So(SK, SC, [['The roads were icy, but the bus came.', 1], ['Ephraim and Menashe stood still.', 0], ['The boys sang and clapped.', 0]], 'Two subjects or two verbs in one clause: <b>simple</b>. Two clauses that stand alone, joined by a comma and and, but, or, so: <b>compound</b>.'),
    So(SK, SC, [['The snow fell, so school closed early.', 1], ['Dov and Ezra built a snowman.', 0], ['Abba shoveled and salted the steps.', 0]], 'Two subjects or two verbs in one clause: <b>simple</b>. Two clauses that stand alone, joined by a comma and and, but, or, so: <b>compound</b>.'),
    So(SK, SC, [['Ezra slipped, but he got up.', 1], ['The wagons came to Goshen.', 0], ['Yosef cried, and his brothers cried too.', 1]], 'Two subjects or two verbs in one clause: <b>simple</b>. Two clauses that stand alone, joined by a comma and and, but, or, so: <b>compound</b>.'),
    F('Tap every compound sentence.', ['We sang, and Zeidy smiled.', 'We sang and smiled.', 'It was cold, but we went.', 'Dov and Ezra went.'], ['We sang, and Zeidy smiled.', 'It was cold, but we went.'], 'Two clauses that stand alone in each: <b>compound</b>.'),
    P(K, S('Yaakov called his sons and blessed them.'), KO, 0, 'One subject, two verbs: <b>simple</b>.'),
    P(K, S('You can sled or skate.'), KO, 0, 'One subject, two verbs: <b>simple</b>.')
  ],
  L2: [
    So(SK3, SC3, [['When the snow stopped, we went out.', 2], ['The bus came, and we got on.', 1], ['Abba made cocoa.', 0]], 'One clause: <b>simple</b>. Two that stand alone with a comma and a joining word: <b>compound</b>. A when, because, until or who clause with one that stands alone: <b>complex</b>.'),
    So(SK3, SC3, [['We waited until the bus came.', 2], ['Yosef forgave his brothers, but they were afraid.', 1], ['Yaakov went down to Goshen.', 0]], 'One clause: <b>simple</b>. Two that stand alone with a comma and a joining word: <b>compound</b>. A when, because, until or who clause with one that stands alone: <b>complex</b>.'),
    So(SK3, SC3, [['It snowed, so we stayed in.', 1], ['Ezra and Dov skated.', 0], ['The boy who shoveled was cold.', 2]], 'One clause: <b>simple</b>. Two that stand alone with a comma and a joining word: <b>compound</b>. A when, because, until or who clause with one that stands alone: <b>complex</b>.'),
    T('When the snow stopped, we went out.', ['When', 'the', 'snow', 'stopped'], TD, '<b>When the snow stopped</b> cannot stand alone.'),
    P(K, S('Yosef wept when he saw Yaakov.'), KO, 2, 'A when clause: <b>complex</b>.')
  ],
  L3: [
    B('The road was icy, so we walked.', 'Make it compound with so. Build it.', 'Two that stand alone: <b>, so</b>.', ['because'], { show: S('The road was icy. We walked.') }),
    B('We walked because the road was icy.', 'Make it complex with because. Build it.', 'A because clause: <b>complex</b>.', ['so'], { show: S('The road was icy. We walked.') }),
    B('Ephraim and Menashe came.', 'Make it simple. Build it.', 'Join the subjects: one clause.', ['but'], { show: S('Ephraim came. Menashe came.') }),
    B('When Yaakov called, Yosef came.', 'Make it complex. Start with When.', 'A when clause first, then a comma.', ['and'], { show: S('Yaakov called. Then Yosef came.') }),
    B('Dov shoveled, and Ezra salted the steps.', 'Make it compound with and. Build it.', 'Two that stand alone: <b>, and</b>.', ['because'], { show: S('Dov shoveled. Ezra salted the steps.') }),
    B('Ezra swept and locked the hall.', 'Make it simple. Build it.', 'One subject, two verbs: no comma.', [','], { show: S('Ezra swept the hall. Ezra locked the hall.') })
  ],
  big: { label: 'Dov\'s three kinds', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy with glasses marks a printed sheet with a red pen',
    lines: ['<b>Dov\'s Vayigash notes: make each kind.</b>', 'Yosef sent wagons. Yaakov came down. Yaakov saw the wagons. Then he believed. Yosef hugged Yaakov. Yosef wept. Goshen was far. Yaakov went.'],
    steps: [
      B('Yosef sent wagons, and Yaakov came down.', 'Make it compound with and. Build it.', 'Two that stand alone: <b>, and</b>.', ['because'], { from: 'Yosef sent wagons. Yaakov came down.', to: 'Yosef sent wagons, and Yaakov came down.' }),
      B('Yaakov believed when he saw the wagons.', 'Make it complex with when. Build it.', 'A when clause: <b>complex</b>.', ['and'], { from: 'Yaakov saw the wagons. Then he believed.', to: 'Yaakov believed when he saw the wagons.' }),
      B('Yosef hugged Yaakov and wept.', 'Make it simple. Build it.', 'One subject, two verbs: no comma.', [','], { from: 'Yosef hugged Yaakov. Yosef wept.', to: 'Yosef hugged Yaakov and wept.' }),
      B('Goshen was far, but Yaakov went.', 'Make it compound with but. Build it.', 'Two that stand alone: <b>, but</b>.', ['because'], { from: 'Goshen was far. Yaakov went.', to: 'Goshen was far, but Yaakov went.' }),
      P(K, S('Yaakov believed when he saw the wagons.'), KO, 2, 'A when clause: <b>complex</b>.')
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Dov shoveled, and salted the steps.</b>',
    opts: ['It needs no comma.', 'Salted needs a capital letter.', 'Nothing is wrong with it at all.'], right: 0,
    why: 'One clause, so no comma: <b>Dov shoveled and salted the steps.</b>', pay: 'Simple!',
    fix: B('Dov shoveled and salted the steps.', 'Fix it. Build it.', 'One subject, two verbs: no comma.', [',']) },
  mixed: [
    P(NK, S('I wonder <b>why the bus is late</b>.'), NKO, 0, 'I wonder something: a <b>noun clause</b>.'),
    P(TELLS, S('<b>Because it snowed</b>, we stayed in.'), TO, 1, 'Because tells <b>why</b>.'),
    P(FIT, S('The sled, ___ was old, broke.'), ['which', 'that', 'who'], 0, 'A thing, in commas: <b>which</b>.'),
    P(K, S('If it snows, we will stay home.'), KO, 2, 'An if clause: <b>complex</b>.')
  ],
  check: [
    So(SK3, SC3, [['Menashe and Ephraim stood before Yaakov.', 0], ['The fast ended, and we ate.', 1], ['After the fast ended, we ate.', 2]], 'One clause: <b>simple</b>. Two that stand alone with a comma and a joining word: <b>compound</b>. A when, because, until or who clause with one that stands alone: <b>complex</b>.'),
    B('It was late, so we left.', 'Make it compound with so. Build it.', 'Two that stand alone: <b>, so</b>.', ['because'], { show: S('It was late. We left.') }),
    So(SK3, SC3, [['Zeidy, who was cold, drank tea.', 2], ['Abba and Zeidy learned late.', 0], ['You can wait, or you can walk.', 1]], 'One clause: <b>simple</b>. Two that stand alone with a comma and a joining word: <b>compound</b>. A when, because, until or who clause with one that stands alone: <b>complex</b>.'),
    T('Yosef wept when he saw Yaakov.', ['when', 'he', 'saw', 'Yaakov'], TD, '<b>When he saw Yaakov</b>.'),
    W('Who is right?', '<b>The bus was late, but we waited.</b> What kind is it?', ['Yehuda', 'Compound. Both parts stand alone.'], ['Binyamin', 'Complex. But starts a dependent clause.'], 0, 'Two that stand alone, joined by <b>, but</b>: <b>compound</b>.', { c: ['Avrumi', 'Simple. It is one sentence.'] }),
    B('We stayed in because it snowed.', 'Make it complex with because. Build it.', 'A because clause: <b>complex</b>.', ['so'], { show: S('It snowed. We stayed in.') }),
    F('Tap every complex sentence.', ['When it snowed, we sang.', 'We sang.', 'We sang because it snowed.', 'It snowed, and we sang.'], ['When it snowed, we sang.', 'We sang because it snowed.'], 'A when clause and a because clause: <b>complex</b>.'),
    P(K, S('Yaakov blessed Ephraim, and then he blessed Menashe.'), KO, 1, 'Two that stand alone: <b>compound</b>.'),
    P(K, S('Yaakov sat up and blessed his sons.'), KO, 0, 'One subject, two verbs: <b>simple</b>.')
  ],
  done: { say: 'I can tell the three kinds apart!', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    made: 'Dov\'s three kinds', home: 'Say one simple, one compound and one complex sentence.' }
});
