/* v2/app/grammar/g2-13.js: Grammar Level 2, Lesson 13: Commas in a list and in a date (MECH.L02.01).
   SOURCE: skill and order from her grammar books (Grade 2 map: mechanics after possessive nouns). Our own sentences (her rule).
   The rule taught: in a list of three or more things, put a comma after each thing but the last, and "and" before the last.
   Two things joined by "and" get no comma. In a date, a comma goes between the day and the year (May 4, 2026).
   The comma before "and" (the serial comma): we teach it and use it, and say that some books skip it. So no item ever marks the
   list without it wrong: builds accept it (alt), and no pick or tap turns on that one comma. Dates always end the sentence.
   Tiles: a comma or a period is its own tile (PV.WTOK), so the decoy is an extra comma tile, never a word with a comma stuck on (MISTAKES 34).
   Builds on: Lesson 9, names of days and months. Engine: gr-unit.js. Story: Zeidy's new bell (g1-ding). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var NC = ['Needs commas', 'No commas'], NUM = ['three', 'four', 'five'];
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Pita, Hop, and Eli ran.":["Pita, Hop and Eli ran.", "Pita, Eli, and Hop ran.", "Pita, Eli and Hop ran.", "Hop, Pita, and Eli ran.", "Hop, Pita and Eli ran.", "Hop, Eli, and Pita ran.", "Hop, Eli and Pita ran.", "Eli, Pita, and Hop ran.", "Eli, Pita and Hop ran.", "Eli, Hop, and Pita ran.", "Eli, Hop and Pita ran."],"Hop, Pita, and Eli ran.":["Hop, Pita and Eli ran.", "Hop, Eli, and Pita ran.", "Hop, Eli and Pita ran.", "Pita, Hop, and Eli ran.", "Pita, Hop and Eli ran.", "Pita, Eli, and Hop ran.", "Pita, Eli and Hop ran.", "Eli, Hop, and Pita ran.", "Eli, Hop and Pita ran.", "Eli, Pita, and Hop ran.", "Eli, Pita and Hop ran."],"Abba, Eli, and I will help.":["Eli, Abba, and I will help.", "Eli, Abba and I will help.", "Abba, Eli and I will help."],"Hop ate carrots, apples, and figs.":["Hop ate carrots, figs, and apples.","Hop ate apples, carrots, and figs.","Hop ate apples, figs, and carrots.","Hop ate figs, carrots, and apples.","Hop ate figs, apples, and carrots."],"We packed cups, plates, and forks.":["We packed cups, forks, and plates.","We packed plates, cups, and forks.","We packed plates, forks, and cups.","We packed forks, cups, and plates.","We packed forks, plates, and cups."],"Hop ate carrots and figs.":["Hop ate figs and carrots."],"Eli ate plums, figs, and nuts.":["Eli ate plums, nuts, and figs.","Eli ate figs, plums, and nuts.","Eli ate figs, nuts, and plums.","Eli ate nuts, plums, and figs.","Eli ate nuts, figs, and plums."]},
  id: 'gr-g2-13', code: 'MECH.L02.01',
  skill: 'I can put commas in a list and in a date.',
  builds: 'Lesson 9: names of days and months',
  alt: {
    'Hop ate carrots, apples, and figs.': ['Hop ate carrots, apples and figs.'],
    'We packed cups, plates, and forks.': ['We packed cups, plates and forks.'],
    'Pita, Hop, and Eli ran.': ['Pita, Hop and Eli ran.'],
    'Eli ate plums, figs, and nuts.': ['Eli ate plums, figs and nuts.'],
    'Hop, Pita, and Eli ran.': ['Hop, Pita and Eli ran.'],
    'Bring rope, nails, and a hammer.': ['Bring rope, nails and a hammer.'],
    'Abba, Eli, and I will help.': ['Abba, Eli and I will help.'],
    'Zeidy will ring it on June 10, 2026.': ['Zeidy will ring it on June 11, 2026.'],
    'Eli and Avi ate figs.': ['Avi and Eli ate figs.']
  },
  photos: [['/pics/g1-ding-p8.webp', 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots'], ['/pics/g1-ding-p1.webp', 'Zeidy hangs a big brass bell on a wooden frame while Shmuli and Eli clap'], ['/pics/g1-ding-p7.webp', 'Eli laughs as Pita the donkey pulls the bell rope with his teeth']],
  hook: { label: 'Keep them apart', title: 'Commas in a list.',
    pic: '/pics/g1-ding-p8.webp', alt: 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots',
    pair: [{ text: 'We had <b>challah, apples, and carrots</b>.' }, { text: 'We had <b>challah and apples</b>.' }], point: 'Three or more things get commas. Two things just get and.',
    lines: ['On the table: <b>challah, apples, and carrots</b>.', 'The little marks keep the things apart.', 'Today: <b>commas</b> in a list and in a date.'] },
  hookb: P('How many things are on the table?', '<b>challah, apples, and carrots</b>', NUM, 0, 'The commas keep them apart: challah, apples, carrots. <b>Three</b> things.', { pay: 'The commas helped you count!' }),
  warm: [
    T('eli rang the bell on sunday in june.', ['eli', 'sunday', 'june'], 'Tap the words that need a capital.', 'A name, a day and a month: <b>Eli, Sunday, June</b>.'),
    P('Which is written right?', '', ['We came in may.', 'We came in May.', 'we came in May.'], 1, 'A month gets a capital: <b>May</b>.')
  ],
  teach: [
    { label: 'a list', title: 'Three or more things make a <em>list</em>.', text: 'Eli ate challah, apples, and carrots.',
      steps: [['Three things: <b>challah</b>, <b>apples</b>, <b>carrots</b>.', [2, 4, 7], 'hB'], ['A <b>comma</b> goes after each one but the last.', [3, 5], 'hD'], ['<b>And</b> comes before the last thing.', [6], 'hA']],
      end: 'Three or more things: a comma after each one but the last.' },
    { label: 'two things', title: 'Only two things? <em>No</em> comma.', text: 'Avi ate apples and carrots.',
      steps: [['Only two things: <b>apples</b> and <b>carrots</b>.', [2, 4], 'hB'], ['<b>And</b> joins them. No comma.', [3], 'hA'], ['Three or more things? Then a comma goes before <b>and</b> too.', []]],
      end: 'Two things: just and. Three or more: commas.' },
    { label: 'a date', title: 'A date has a comma <em>too</em>.', text: 'Zeidy hung the bell on May 4, 2026.',
      steps: [['The month and the day: <b>May 4</b>.', [5, 6], 'hA'], ['A comma goes between the day and the year.', [7], 'hD'], ['The year: <b>2026</b>.', [8], 'hB']],
      end: 'Month, day, comma, year: May 4, 2026.' }
  ],
  we: [
    So('Does it need commas? Sort.', NC, [['apples and plums', 1], ['apples plums and figs', 0], ['Eli and Avi', 1], ['Eli Avi and Dovid', 0]], 'Three things need commas: <b>apples, plums, and figs</b>; <b>Eli, Avi, and Dovid</b>.', { hint: 'Count the things.' }),
    P('Where does the comma go?', 'June 9 2026', ['June, 9 2026', 'June 9, 2026', 'June 9 2026,'], 1, 'Between the day and the year: <b>June 9, 2026</b>.', { hint: 'Find the day and the year.' }),
    P('Which list is written right?', '', ['figs plums, and nuts', 'figs, plums and, nuts', 'figs, plums, and nuts'], 2, 'A comma after each thing but the last: <b>figs, plums, and nuts</b>.', { hint: 'And comes before the last thing.' }),
    W('Who\'s right?', 'Shmuli wants carrots and apples.', ['Eli', 'Put a comma after carrots.'], ['Avi', 'No comma. Only two things.'], 1, 'Two things joined by <b>and</b> need no comma.', { hint: 'Count the things.', pay: 'Avi counted!' })
  ],
  levels: ['Level 1: how many things?', 'Level 2: where the comma goes', 'Level 3: write it with commas'],
  L1: [
    T('Eli fed Pita figs, carrots, and hay.', ['figs', 'carrots', 'hay'], 'Tap the three things Pita ate.', 'The list: <b>figs, carrots, hay</b>.'),
    T('Zeidy grew beans, corn, and peas.', ['beans', 'corn', 'peas'], 'Tap the three things Zeidy grew.', 'The list: <b>beans, corn, peas</b>.'),
    So('Does it need commas? Sort.', NC, [['cups and plates', 1], ['cups plates and forks', 0], ['Hop and Pita', 1], ['Hop Pita and Eli', 0]], 'Three things need commas: <b>cups, plates, and forks</b>; <b>Hop, Pita, and Eli</b>.'),
    So('Does it need commas? Sort.', NC, [['nuts figs and plums', 0], ['nuts and figs', 1], ['Abba Zeidy and Eli', 0], ['Abba and Zeidy', 1]], 'Three things need commas: <b>nuts, figs, and plums</b>; <b>Abba, Zeidy, and Eli</b>.'),
    P('How many things are in the list?', '<b>Bring cups, plates, spoons, and forks.</b>', NUM, 1, 'Cups, plates, spoons, forks: <b>four</b> things.'),
    P('Which one needs commas?', '', ['Eli and Shmuli', 'Eli Avi and Dovid', 'plums and figs'], 1, 'Three names need commas: <b>Eli, Avi, and Dovid</b>. Two things joined by and need <b>no comma</b>.')
  ],
  L2: [
    P('Where does the comma go?', 'March 3 2026', ['March 3, 2026', 'March, 3 2026', 'March 3 2026,'], 0, 'Between the day and the year: <b>March 3, 2026</b>.'),
    P('Where does the comma go?', 'October 12 2025', ['October, 12 2025', 'October 12 2025,', 'October 12, 2025'], 2, 'Between the day and the year: <b>October 12, 2025</b>.'),
    P('Which list is written right?', '', ['beans, corn, and peas', 'beans corn, and peas', 'beans, corn and, peas'], 0, 'A comma after each thing but the last: <b>beans, corn, and peas</b>.'),
    P('Which list is written right?', '', ['Eli Avi, and Dovid', 'Eli, Avi, and Dovid', 'Eli, Avi, and, Dovid'], 1, 'A comma after each name but the last: <b>Eli, Avi, and Dovid</b>.'),
    P('Which date is written right?', '', ['May, 4, 2026', 'May 4, 2026', 'May 4 2026,'], 1, 'One comma, between the day and the year: <b>May 4, 2026</b>.'),
    P('Which is written right?', '', ['We ate plums and figs.', 'We ate plums, and figs.', 'We ate, plums and figs.'], 0, 'Only two things: <b>no comma</b>.')
  ],
  L3: [
    B('Hop ate carrots, apples, and figs.', 'Build it with commas.', 'A comma after each thing but the last: <b>carrots, apples, and figs</b>.', [','], { show: S('Hop ate carrots apples and figs.') }),
    B('Zeidy hung the bell on May 4, 2026.', 'Build the date with a comma.', 'Between the day and the year: <b>May 4, 2026</b>.', [','], { show: S('on May 4 2026') }),
    B('We packed cups, plates, and forks.', 'Build it with commas.', 'A comma after each thing but the last: <b>cups, plates, and forks</b>.', [','], { show: S('We packed cups plates and forks.') }),
    B('Eli was born on June 9, 2019.', 'Build the date with a comma.', 'Between the day and the year: <b>June 9, 2019</b>.', [','], { show: S('on June 9 2019') }),
    B('Eli and Avi ate figs.', 'Join the two names. Comma or not?', 'Two names joined by and: <b>no comma</b>.', [','], { show: S('Eli ___ Avi ate figs.') }),
    B('Pita, Hop, and Eli ran.', 'Build it with commas.', 'Three names: <b>Pita, Hop, and Eli</b>.', [','], { show: S('Pita Hop and Eli ran.') })
  ],
  big: { label: 'Fix Shmuli\'s note', pic: '/pics/g1-ding-p1.webp', alt: 'Zeidy hangs a big brass bell on a wooden frame while Shmuli and Eli clap',
    lines: ['<b>Shmuli\'s note to Zeidy:</b>', 'Come on June 9 2026. Bring rope nails and a hammer. Abba Eli and I will help.'],
    steps: [
      P('What is missing in the note?', '', ['Capitals', 'End marks', 'Commas'], 2, 'The date and the two lists need <b>commas</b>.', { pay: 'Commas it is!' }),
      B('Come on June 9, 2026.', 'Fix the date. Build it.', 'Between the day and the year: <b>June 9, 2026</b>.', [','], { from: 'Come on June 9 2026.', to: 'Come on June 9, 2026.' }),
      B('Bring rope, nails, and a hammer.', 'Fix the list. Build it.', 'Three things: <b>rope, nails, and a hammer</b>.', [','], { from: 'Bring rope nails and a hammer.', to: 'Bring rope, nails, and a hammer.' }),
      B('Abba, Eli, and I will help.', 'Fix the list. Build it.', 'Three helpers: <b>Abba, Eli, and I</b>.', [','], { from: 'Abba Eli and I will help.', to: 'Abba, Eli, and I will help.' }),
      B('Zeidy will ring it on June 10, 2026.', 'Add a line. Pick June 10 or 11.', 'Between the day and the year: a <b>comma</b>.', ['11'], { to: '*', show: S('Zeidy will ring it on June ___ 2026.') })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote this. What went wrong?', wrote: 'Chaim wrote: <b>Hop ate carrots, and figs.</b>',
    opts: ['He needs two commas.', 'Only two things. No comma.', 'Nothing is wrong.'], right: 1,
    why: '<b>Carrots and figs</b>: only two things. No comma.', pay: 'Two things: no comma!',
    fix: B('Hop ate carrots and figs.', 'Fix it. Build it right.', 'Two things: <b>no comma</b>.', [',']) },
  mixed: [
    P('Which word needs a mark?', '<b>Elis bells rang.</b>', ['bells', 'Elis', 'rang'], 1, "The bells belong to Eli: <b>Eli's</b>. <b>bells</b> is just more than one."),
    P('Which word fits?', 'A ___ of birds sat on the bell.', ['herd', 'flock', 'class'], 1, 'Birds in a group: a <b>flock</b>.'),
    P('Which is written right?', '', ['Zeidy came on tuesday.', 'Zeidy came on Tuesday.', 'zeidy came on Tuesday.'], 1, 'A day of the week gets a capital: <b>Tuesday</b>.')
  ],
  check: [
    So('Does it need commas? Sort.', NC, [['pens and books', 1], ['pens books and bags', 0], ['Chaim and Avi', 1], ['Chaim Avi and Dovid', 0]], 'Three things need commas: <b>pens, books, and bags</b>; <b>Chaim, Avi, and Dovid</b>.'),
    P('Where does the comma go?', 'April 2 2026', ['April 2, 2026', 'April, 2 2026', 'April 2 2026,'], 0, 'Between the day and the year: <b>April 2, 2026</b>.'),
    P('Which list is written right?', '', ['hats coats, and boots', 'hats, coats, and boots', 'hats, coats and, boots'], 1, 'A comma after each thing but the last: <b>hats, coats, and boots</b>.'),
    B('Eli ate plums, figs, and nuts.', 'Build it with commas.', 'A comma after each thing but the last: <b>plums, figs, and nuts</b>.', [','], { show: S('Eli ate plums figs and nuts.') }),
    W('Who\'s right?', 'Shmuli and Eli ran.', ['Naftali', 'No comma. Only two names.'], ['Avi', 'Put a comma after Shmuli.'], 0, 'Two names joined by <b>and</b>: no comma.', { c: ['Dovid', 'Put a comma after Eli.'] }),
    B('Zeidy came on July 1, 2026.', 'Build the date with a comma.', 'Between the day and the year: <b>July 1, 2026</b>.', [','], { show: S('on July 1 2026') }),
    P('How many things are in the list?', '<b>We need eggs, flour, and oil.</b>', NUM, 0, 'Eggs, flour, oil: <b>three</b> things.'),
    P('Which is written right?', '', ['Pita ate hay, and carrots.', 'Pita ate hay and carrots.', 'Pita ate, hay and carrots.'], 1, 'Only two things: <b>no comma</b>.'),
    P('Which date is written right?', '', ['May, 5 2026', 'May 5, 2026', 'May 5 2026,'], 1, 'Between the day and the year: <b>May 5, 2026</b>.'),
    T('Avi packed socks, shirts, and hats.', ['socks', 'shirts', 'hats'], 'Tap the three things Avi packed.', 'The list: <b>socks, shirts, hats</b>.'),
    P('Where does the comma go?', 'August 20 2025', ['August, 20 2025', 'August 20, 2025', 'August 20 2025,'], 1, 'Between the day and the year: <b>August 20, 2025</b>.'),
    B('Hop, Pita, and Eli ran.', 'Build it with commas.', 'Three names: <b>Hop, Pita, and Eli</b>.', [','], { show: S('Hop Pita and Eli ran.') })
  ],
  done: { say: 'I can put in the commas!', pic: '/pics/g1-ding-p8.webp', alt: 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots',
    made: 'The note you fixed', home: 'Write three things you need for Shabbos, with commas.' }
});
