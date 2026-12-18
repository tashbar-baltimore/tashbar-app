/* v2/app/grammar/g6-29.js: Grammar Level 6, Lesson 29: Adjective clauses (who, which, that) (GRAM.L06.29). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Vayechi: Yaakov in Goshen, Ephraim and Menashe, the sons carry Yaakov; Yosef's
   wagons from Vayigash; a snowy Shabbos). Story: Dov's Vayechi who's who.
   The rules taught, each checked against words that could break it:
   - An adjective clause is a dependent clause that tells about a noun; it comes right after that noun.
   - who is for people; which and that are for things.
   - Commas around it (extra news): which. No commas: that.
   - Breakers: "that" for a person is heard often, so it is never offered in a person blank without commas (a person blank with
     commas offers who/which/that: that after a comma is always wrong); "which" with no commas is heard often, so it is never offered
     in a thing blank without commas; whom and whose are kept out as right answers; every build lists the other order its tiles can
     make (the boy who won smiled / the boy who smiled won) in alt.
   TWO-RIGHT TEST: every blank checked with each choice; every build's swaps in alt. Who's right?: Binyamin right in Together,
   Yehuda in the check.
   Builds on: Level 6, Lesson 28 (independent and dependent clauses). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', PR = 'Which word completes the pair?', WR = 'Which one is written right?';
var CL = 'What is it?', CLO = ['an independent clause', 'a dependent clause', 'a phrase'];
var AC = ['an adjective clause', 'a phrase', 'an independent clause'];
var TD = 'Tap the dependent clause.', TAC = 'Tap the adjective clause.', NN = 'Which noun does it tell about?';
var PERC = ['who', 'which', 'that'], THC = ['which', 'that', 'who'], FIXW = 'Fix the clause word. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-29', code: 'GRAM.L06.29', per: 5, shufPicks: true,
  skill: 'I can use who, which and that.',
  builds: 'Level 6, Lesson 28: independent and dependent clauses',
  game: { game: 'switch-yard', skill: 'GRAM.L06.29' },
  alt: { 'The boy who won smiled.': ['The boy who smiled won.'], 'The cocoa that Ezra made was hot.': ['Ezra made the cocoa that was hot.'],
    'Yaakov, who was old, blessed them.': ['Yaakov, who blessed them, was old.'], 'The sled, which was old, broke.': ['The sled, which broke, was old.'],
    'The boys who shoveled were cold.': ['The boys who were cold shoveled.'], 'The snow that fell is melting.': ['The snow that is melting fell.'],
    'Yaakov, who lived in Goshen, called Yosef.': ['Yaakov, who called Yosef, lived in Goshen.'], 'The grandsons who came got a bracha.': ['The grandsons who got a bracha came.'], 'Menashe, who was older, stood at the right.': ['Menashe, who stood at the right, was older.'],
    'The snow that fell on Shabbos melted.': ['The snow that melted fell on Shabbos.'], 'The rebbe who teaches us is kind.': ['The rebbe who is kind teaches us.'],
    'The bus that came was late.': ['The bus that was late came.'], 'Zeidy, who was cold, drank tea.': ['Zeidy, who drank tea, was cold.'] },
  photos: [['/pics/lang-mech-bubby-letter.webp', 'A boy smiles as he opens a letter at the kitchen table'], ['/pics/lang-mech7-chesed-sale.webp', 'Boys set out blankets and scarves at a winter chesed sale']],
  hook: { label: 'Which wagons?', title: 'Which <em>wagons</em>?',
    pic: '/pics/lang-mech-bubby-letter.webp', alt: 'A boy smiles as he opens a letter at the kitchen table',
    pair: [{ text: 'The wagons were full.' }, { text: 'The wagons <b>that Yosef sent</b> were full.' }],
    point: 'The clause tells which wagons. It works like an adjective.',
    lines: ['The wagons were full.', 'The wagons that Yosef sent were full.'] },
  hookb: P(NN, S('The wagons <b>that Yosef sent</b> were full.'), ['wagons', 'Yosef', 'full'], 0, 'It tells which <b>wagons</b>.', { pay: 'Wagons!' }),
  warm: [
    P(CL, S('<b>because the hall was warm</b>'), CLO, 1, 'Because ... then what? <b>Dependent</b>.'),
    T('We waited until the bus came.', ['until', 'the', 'bus', 'came'], TD, '<b>Until the bus came</b>.')
  ],
  teach: [
    { label: 'tells about a noun', title: 'It tells about a <em>noun</em>', text: 'The wagons that Yosef sent were full.',
      steps: [['<b>That Yosef sent</b> tells which wagons.', [2, 3, 4], 'hA'], ['It comes right after its noun: <b>wagons</b>.', [1], 'hB']],
      end: 'An adjective clause tells about a noun. It comes right after it.' },
    { label: 'who for people', title: '<em>Who</em> is for people', vs: 'Yaakov, which was old, blessed them.', text: 'Yaakov, who was old, blessed them.',
      steps: [['Yaakov is a person, so <b>who</b>.', [0, 2], 'hA'], ['The clause: <b>who was old</b>.', [2, 3, 4], 'hB']],
      end: 'Who is for people. Which and that are for things.' },
    { label: 'which or that', title: '<em>Which</em> or <em>that</em>?', text: 'The snow, which fell all night, was deep.',
      steps: [['Extra news in commas: <b>which</b>.', [2, 3, 7], 'hA'], ['No commas? Use <b>that</b>: the snow that fell.', [3], 'hD']],
      end: 'Commas: which. No commas: that.' }
  ],
  we: [
    P(FIT, S('Yosef, ___ ruled Egypt, forgave his brothers.'), PERC, 0, 'A person, in commas: <b>who</b>.', { hint: 'Person or thing?' }),
    T('The cocoa that Ezra made was hot.', ['that', 'Ezra', 'made'], TAC, '<b>That Ezra made</b> tells which cocoa.', { hint: 'Start at that.' }),
    P(FIT, S('The snow ___ fell last night is melting.'), ['that', 'who', 'where'], 0, 'A thing, no commas: <b>that</b>.', { hint: 'Are there commas?' }),
    W('Who is right?', '<b>The boy ___ won the chidon smiled.</b> Which fits?', ['Avrumi', 'Which. It tells about the boy.'], ['Binyamin', 'Who. A boy is a person.'], 1, 'A person: <b>who</b>.', { c: ['Yehuda', 'Whose. It sounds right to me.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: who, which or that', 'Level 2: find the clause', 'Level 3: fix the clause word'],
  L1: [
    P(FIT, S('Yaakov, ___ lived in Goshen, called Yosef.'), PERC, 0, 'A person, in commas: <b>who</b>.'),
    P(FIT, S('The wagons ___ Yosef sent were full.'), ['that', 'who', 'whose'], 0, 'Things, no commas: <b>that</b>.'),
    P(FIT, S('The sled, ___ was old, broke in the snow.'), THC, 0, 'A thing, in commas: <b>which</b>.'),
    P(FIT, S('The rebbe ___ teaches us lives near shul.'), ['who', 'which', 'what'], 0, 'A person: <b>who</b>.'),
    P(FIT, S('Goshen, ___ was green, was good for sheep.'), THC, 0, 'A place, in commas: <b>which</b>.'),
    P(FIT, S('Menashe, ___ was older, stood at the right.'), PERC, 0, 'A person, in commas: <b>who</b>.'),
    P(FIT, S('The cocoa ___ Ezra made was hot.'), ['that', 'who', 'when'], 0, 'A thing, no commas: <b>that</b>.')
  ],
  L2: [
    T('The boys who shoveled were cold.', ['who', 'shoveled'], TAC, '<b>Who shoveled</b> tells which boys.'),
    P(NN, S('The soup <b>that Abba made</b> was hot.'), ['soup', 'Abba', 'hot'], 0, 'It tells which <b>soup</b>.'),
    T('Yaakov, who was old, blessed Ephraim.', ['who', 'was', 'old'], TAC, '<b>Who was old</b> tells about Yaakov.'),
    P(CL, S('<b>who lived in Goshen</b>'), AC, 0, 'It tells about a noun: an <b>adjective clause</b>.'),
    T('The snow, which fell all night, was deep.', ['which', 'fell', 'all', 'night'], TAC, '<b>Which fell all night</b>.'),
    P(CL, S('<b>in the land of Goshen</b>'), AC, 1, 'No subject and no verb: a <b>phrase</b>.'),
    P(NN, S('The boy <b>who led the minyan</b> is Ezra.'), ['boy', 'minyan', 'Ezra'], 0, 'It tells which <b>boy</b>.')
  ],
  L3: [
    B('The boy who won smiled.', FIXW, 'A person: <b>who</b>.', ['which'], { show: S('The boy which won smiled.') }),
    B('The cocoa that Ezra made was hot.', FIXW, 'A thing, no commas: <b>that</b>.', ['who'], { show: S('The cocoa who Ezra made was hot.') }),
    B('Yaakov, who was old, blessed them.', FIXW, 'A person: <b>who</b>.', ['which'], { show: S('Yaakov, which was old, blessed them.') }),
    B('The sled, which was old, broke.', FIXW, 'A thing in commas: <b>which</b>.', ['who'], { show: S('The sled, who was old, broke.') }),
    B('The boys who shoveled were cold.', FIXW, 'People: <b>who</b>.', ['which'], { show: S('The boys which shoveled were cold.') }),
    B('The snow that fell is melting.', FIXW, 'A thing, no commas: <b>that</b>.', ['who'], { show: S('The snow who fell is melting.') })
  ],
  big: { label: 'Fix Dov\'s who\'s who', pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets and scarves at a winter chesed sale',
    lines: ['<b>Dov\'s Vayechi sheet has four wrong clause words:</b>', 'Yaakov, which lived in Goshen, called Yosef. The grandsons which came got a bracha. Menashe, that was older, stood at the right. The snow who fell on Shabbos melted.'],
    steps: [
      B('Yaakov, who lived in Goshen, called Yosef.', FIXW, 'A person: <b>who</b>.', ['which'], { from: 'Yaakov, which lived in Goshen, called Yosef.', to: 'Yaakov, who lived in Goshen, called Yosef.' }),
      B('The grandsons who came got a bracha.', FIXW, 'People: <b>who</b>.', ['which'], { from: 'The grandsons which came got a bracha.', to: 'The grandsons who came got a bracha.' }),
      B('Menashe, who was older, stood at the right.', FIXW, 'A person: <b>who</b>. Never that after a comma.', ['that'], { from: 'Menashe, that was older, stood at the right.', to: 'Menashe, who was older, stood at the right.' }),
      B('The snow that fell on Shabbos melted.', FIXW, 'A thing, no commas: <b>that</b>.', ['who'], { from: 'The snow who fell on Shabbos melted.', to: 'The snow that fell on Shabbos melted.' }),
      P('Which word is for people?', '', ['who', 'which', 'that'], 0, '<b>Who</b> is for people.')
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>The rebbe which teaches us is kind.</b>',
    opts: ['A rebbe is a person. Use who.', 'Rebbe needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'A person: <b>The rebbe who teaches us is kind.</b>', pay: 'Who!',
    fix: B('The rebbe who teaches us is kind.', 'Fix it. Build it.', 'A person: <b>who</b>.', ['which']) },
  mixed: [
    P(CL, S('<b>until the bus came</b>'), CLO, 1, 'Until ... then what? <b>Dependent</b>.'),
    P(WR, '', ['Oh, the van is here.', 'Oh the van, is here.', 'Oh, The van is here.'], 0, 'A comma after Oh, then keep going small.'),
    P(PR, S('Neither Dov ___ Ezra was cold.'), ['nor', 'or', 'and'], 0, 'Neither goes with <b>nor</b>.'),
    P(FIT, S('Yaakov, ___ was old, called his sons.'), PERC, 0, 'A person, in commas: <b>who</b>.')
  ],
  check: [
    P(FIT, S('The rebbe, ___ was smiling, gave out cocoa.'), PERC, 0, 'A person, in commas: <b>who</b>.'),
    T('The kugel that Abba made was hot.', ['that', 'Abba', 'made'], TAC, '<b>That Abba made</b> tells which kugel.'),
    P(FIT, S('The pond, ___ froze last week, is thick.'), THC, 0, 'A thing, in commas: <b>which</b>.'),
    P(NN, S('The sons <b>who carried Yaakov</b> walked far.'), ['sons', 'Yaakov', 'far'], 0, 'It tells which <b>sons</b>.'),
    B('The bus that came was late.', FIXW, 'A thing, no commas: <b>that</b>.', ['who'], { show: S('The bus who came was late.') }),
    P(CL, S('<b>Yosef ruled Egypt</b>'), AC, 2, 'It stands alone: an <b>independent clause</b>.'),
    W('Who is right?', '<b>The sled ___ Dov built is fast.</b> Which fits?', ['Yehuda', 'That. A thing, no commas.'], ['Binyamin', 'Who. Dov built it.'], 0, 'A thing, no commas: <b>that</b>.', { c: ['Avrumi', 'Whose. It is Dov\'s sled.'] }),
    P(FIT, S('The sons ___ carried Yaakov walked far.'), ['who', 'which', 'why'], 0, 'People: <b>who</b>.'),
    T('Ephraim, who was younger, got the right hand.', ['who', 'was', 'younger'], TAC, '<b>Who was younger</b> tells about Ephraim.'),
    P(CL, S('<b>who led the minyan</b>'), AC, 0, 'It tells about a noun: an <b>adjective clause</b>.'),
    B('Zeidy, who was cold, drank tea.', FIXW, 'A person: <b>who</b>.', ['which'], { show: S('Zeidy, which was cold, drank tea.') }),
    P(FIT, S('The shul, ___ is old, has a warm hall.'), THC, 0, 'A thing, in commas: <b>which</b>.')
  ],
  done: { say: 'I can use who, which and that!', pic: '/pics/lang-mech-bubby-letter.webp', alt: 'A boy smiles as he opens a letter at the kitchen table',
    made: 'Dov\'s who\'s who, fixed', home: 'Tell about a person who helps you. Use who.' }
});
