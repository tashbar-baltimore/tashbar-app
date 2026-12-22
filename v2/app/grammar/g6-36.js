/* v2/app/grammar/g6-36.js: Grammar Level 6, Lesson 36: Commas (MECH.L06.02).
   Seat 3L4. SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); season: Shemos and
   Va'eira, Teves into Shvat (snow, the chesed sale, the newsletter). Story: The Winter Newsletter goes on: the boys fix the commas in
   the chesed sale notice.
   The rules taught, each checked against words that could break it:
   - A list of three or more: a comma after each item but the last. The comma before the last "and" is optional in some books, so it
     is never what decides an item: every right line has it, every wrong line is wrong somewhere else (a comma after the verb, or
     none between the first two items), and no item asks about the last comma. "Where does the first comma go?" only.
   - An opening word (Yes, No, Well) takes a comma.
   - A long opening part (After the snow stopped, Because it was cold, When the bell rang) takes a comma. Short opening phrases
     ("In Teves we ...", comma optional) are kept out.
   - Two full sentences joined by and, but or or: a comma before the joining word. One subject with two verbs: no comma (Lesson 32).
   - Talking to someone by name: commas set the name off, first or last (Dov, come here. / Come here, Dov.). "Stop Dov!" (stop
     him) and "Stop, Dov!" (you stop) is the hook: the comma changes the meaning.
   TWO-RIGHT TEST: every "Where does the comma go?" choice put in; every "Which one needs a comma?" set has one line that needs one
   and two that need none; every build's other true orders in alt (Please close the door, Dov.); tworight.js run.
   Who's right?: Avrumi right in Together, Binyamin in the check.
   Builds on: Level 6, Lesson 35 (capitalization). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var PUT = 'Put in the comma. Build it.', WHERE = 'Where does the comma go?', NEEDS = 'Which one needs a comma?',
  RIGHTW = 'Which one is written right?', TAPW = 'Tap the words a comma goes after.', NEED = 'Which word needs a capital?',
  TAP1 = 'Tap the word the comma goes after.', PUTS = 'Put in the commas. Build it.';
var K = 'What kind of sentence is it?', KO = ['simple', 'compound', 'complex'], FIT = 'Which verb fits?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-36', code: 'MECH.L06.02', per: 5, shufPicks: true,
  skill: 'I can use commas the right way.',
  builds: 'Level 6, Lesson 35: capitalization',
  game: { game: 'case', skill: 'MECH.L06.02' },
  notRight: { 'We ran out when the bell rang.': 'the ask says: Keep When first', 'We will clean up after the sale ends.': 'the ask is to put the comma in; this order has none', 'We played ball after the snow melted.': 'the ask is to put the comma in; this order has none' },
  alt: { 'Thank you, Rabbi Gold.': ['Rabbi Gold, thank you.'], 'Thank you for the soup, Zeidy.': ['Zeidy, thank you for the soup.'], 'Dov, please close the door.': ['Please close the door, Dov.'], 'Come and see the snow, Ezra.': ['Ezra, come and see the snow.'],
    'Yehuda, please pass the salt.': ['Please pass the salt, Yehuda.'], 'Ezra, please bring a broom.': ['Please bring a broom, Ezra.'],
    'Dov swept, and Ezra mopped the floor.': ['Ezra mopped the floor, and Dov swept.', 'Ezra swept, and Dov mopped the floor.', 'Dov mopped the floor, and Ezra swept.'],
    'The cakes sold out, and the cookies did too.': ['The cookies sold out, and the cakes did too.'] },
  photos: [['/pics/lang-mech7-chesed-sale.webp', 'Boys set out knitted blankets and baked goods at a winter chesed sale in a yeshiva lobby'], ['/pics/lang-mech7-red-pen-proof.webp', 'A boy with glasses circles a word on a sale flyer with a red pen while a friend points']],
  hook: { label: 'Stop, Dov!', title: '<em>Stop Dov!</em> or <em>Stop, Dov!</em>?',
    pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy with glasses circles a word on a sale flyer with a red pen while a friend points',
    pair: [{ text: '<b>Stop Dov!</b> Someone, stop him.' }, { text: '<b>Stop, Dov!</b> Dov, you stop.' }],
    point: 'One comma can change what a sentence means.',
    lines: ['Stop Dov! Someone, stop him.', 'Stop, Dov! Dov, you stop.'] },
  hookb: P(RIGHTW, '', ['We packed mittens, scarves, and hats.', 'We packed, mittens scarves and hats.', 'We packed mittens scarves, and hats.'], 0, 'A list: a comma after each thing but the last.', { pay: 'Commas!' }),
  warm: [
    P(NEED, S('We sledded on sunday.'), ['sunday', 'sledded', 'on'], 0, 'A day: <b>Sunday</b>.'),
    P(RIGHTW, '', ['Rabbi Gold came on Chanukah.', 'rabbi Gold came on Chanukah.', 'Rabbi Gold came on chanukah.'], 0, 'A title and name, a holiday: <b>Rabbi Gold</b>, <b>Chanukah</b>.')
  ],
  teach: [
    { label: 'lists', title: 'A list of three or more', text: 'We packed mittens, scarves, and hats.',
      steps: [['A comma after each thing in the list: <b>mittens,</b> <b>scarves,</b>', [3, 5], 'hA'], ['The last one comes after <b>and</b> or <b>or</b>.', [6, 7], 'hB']],
      end: 'mittens, scarves, and hats' },
    { label: 'openers', title: 'Opening words and parts', text: 'Well, after the snow stopped, we went out.',
      steps: [['An opening word like <b>Yes</b>, <b>No</b> or <b>Well</b> gets a comma.', [0, 1], 'hA'], ['A long opening part gets one too.', [2, 3, 4, 5, 6], 'hB']],
      end: 'The comma comes before the main sentence starts.' },
    { label: 'names and joins', title: 'Names, and two sentences joined', text: 'Dov, the bus is here, and it is full.',
      steps: [['Talking to someone? A comma after his name: <b>Dov,</b>', [0, 1], 'hA'], ['Two full sentences joined by <b>and</b>: a comma before it.', [6, 7], 'hB']],
      end: 'The name can come last too: Come here, Dov.' }
  ],
  we: [
    T('Well Ezra we sold every cookie.', ['Well', 'Ezra'], TAPW, 'An opening word, then a name: <b>Well, Ezra,</b> we sold every cookie.', { hint: 'Look for an opening word and the boy we talk to.' }),
    P(RIGHTW, '', ['After the fast ended, we ate soup.', 'After the fast, ended we ate soup.', 'After, the fast ended we ate soup.'], 0, 'A long opening part: a comma after it.', { hint: 'Where does the opening part end?' }),
    P(WHERE, S('Ezra shoveled the walk and Dov salted the steps.'), ['after walk', 'after shoveled', 'after Dov'], 0, 'Two full sentences joined by and: a comma before <b>and</b>.', { hint: 'Find the two full sentences.' }),
    W('Who is right?', '<b>Come here Dov.</b> Where does the comma go?', ['Avrumi', 'After here. We talk to Dov.'], ['Yehuda', 'After come. It is a command.'], 0, 'We talk to Dov: <b>Come here, Dov.</b>', { c: ['Binyamin', 'No comma. It is short.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: lists and opening words', 'Level 2: opening parts and joined sentences', 'Level 3: names, and fix it'],
  L1: [
    B('We need eggs, milk, and flour.', PUTS, 'A list of three: a comma after each but the last.', [], { alt: ['We need eggs, flour, and milk.', 'We need milk, eggs, and flour.', 'We need milk, flour, and eggs.', 'We need flour, eggs, and milk.', 'We need flour, milk, and eggs.'], show: S('We need eggs milk and flour.') }),
    T('Yes I packed my mittens.', ['Yes'], TAP1, 'An opening word: <b>Yes,</b> I packed my mittens.'),
    B('Well, the snow is deep.', PUT, 'An opening word: <b>Well,</b>', [], { show: S('Well the snow is deep.') }),
    T('No Dov the bus is not here.', ['No', 'Dov'], TAPW, 'An opening word, then a name: <b>No, Dov,</b> the bus is not here.'),
    B('We sold cookies, cakes, and pies.', PUTS, 'A list: a comma after each thing but the last.', [], { alt: ['We sold cookies, pies, and cakes.', 'We sold cakes, cookies, and pies.', 'We sold cakes, pies, and cookies.', 'We sold pies, cookies, and cakes.', 'We sold pies, cakes, and cookies.'], show: S('We sold cookies cakes and pies.') }),
    P(NEEDS, '', ['Yes we can help.', 'We can help.', 'We can help you.'], 0, 'An opening word needs a comma: <b>Yes, we can help.</b>'),
    T('We packed hats mittens and scarves.', ['hats', 'mittens'], TAPW, 'A list: a comma after <b>hats</b> and after <b>mittens</b>.')
  ],
  L2: [
    T('After the snow stopped we went sledding.', ['stopped'], TAP1, 'A long opening part: <b>After the snow stopped,</b>'),
    T('Dov baked the challah and Ezra cut it.', ['challah'], TAP1, 'Two full sentences joined by and: a comma before <b>and</b>.'),
    B('Dov swept, and Ezra mopped the floor.', 'Join them with and. Build it.', 'Two full sentences: <b>, and</b>.', ['when'], { show: S('Dov swept. Ezra mopped the floor.') }),
    B('When the bell rang, we ran out.', 'Keep When first. Put in the comma.', 'A long opening part: a comma after it.', [], { show: S('When the bell rang we ran out.') }),
    P(NEEDS, '', ['The snow fell and we stayed home.', 'The snow fell all through the long night.', 'We stayed home all day.'], 0, 'Two full sentences joined by and: <b>The snow fell, and we stayed home.</b>'),
    T('Because it was cold we wore scarves.', ['cold'], TAP1, 'A long opening part: <b>Because it was cold,</b>')
  ],
  L3: [
    B('Dov, please close the door.', PUT, 'We talk to Dov: <b>Dov,</b>', [], { show: S('Dov please close the door.') }),
    T('Ezra are you coming to shul?', ['Ezra'], TAP1, 'We talk to Ezra: <b>Ezra,</b> are you coming?'),
    B('Thank you, Rabbi Gold.', PUT, 'We talk to Rabbi Gold: a comma before his name.', [], { show: S('Thank you Rabbi Gold.') }),
    B('Come and see the snow, Ezra.', PUT, 'We talk to Ezra: <b>, Ezra</b>', [], { show: S('Come and see the snow Ezra.') }),
    T('Yes Dov the snow is deep.', ['Yes', 'Dov'], TAPW, 'An opening word, then a name: <b>Yes, Dov,</b> the snow is deep.'),
    B('Abba, can we go out?', PUT, 'We talk to Abba: <b>Abba,</b> can we go out?', [], { show: S('Abba can we go out?') })
  ],
  big: { label: 'Fix the sale notice', pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out knitted blankets and baked goods at a winter chesed sale in a yeshiva lobby',
    lines: ['<b>The newsletter notice is missing four commas:</b>', 'Yes the chesed sale is on Sunday. After the sale ends we will clean up. Ezra please bring a broom. The cakes sold out and the cookies did too.'],
    steps: [
      B('Yes, the chesed sale is on Sunday.', PUT, 'An opening word: <b>Yes,</b>', [], { from: 'Yes the chesed sale is on Sunday.', to: 'Yes, the chesed sale is on Sunday.' }),
      B('After the sale ends, we will clean up.', PUT, 'A long opening part: <b>After the sale ends,</b>', [], { from: 'After the sale ends we will clean up.', to: 'After the sale ends, we will clean up.' }),
      B('Ezra, please bring a broom.', PUT, 'We talk to Ezra: <b>Ezra,</b>', [], { from: 'Ezra please bring a broom.', to: 'Ezra, please bring a broom.' }),
      B('The cakes sold out, and the cookies did too.', PUT, 'Two full sentences joined by and: <b>, and</b>', [], { from: 'The cakes sold out and the cookies did too.', to: 'The cakes sold out, and the cookies did too.' }),
      P('Which one needs no comma?', '', ['We sold every cake.', 'Yes we sold every cake.', 'Ezra we sold every cake.'], 0, 'No opening word, no name we talk to: no comma.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Dov ran, and jumped in the snow.</b>',
    opts: ['One subject, two verbs: no comma before and.', 'Snow needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Dov ran and jumped: one subject. <b>Dov ran and jumped in the snow.</b>', pay: 'No comma!',
    fix: B('Dov ran and jumped in the snow.', 'Fix it. Build it.', 'One subject, two verbs: no comma.', [',']) },
  mixed: [
    P(NEED, S('We visited lakewood in Shvat.'), ['lakewood', 'visited', 'in'], 0, 'A place: <b>Lakewood</b>.'),
    P(K, S('When the snow stopped, we went out.'), KO, 2, 'A when part and a full sentence: <b>complex</b>.'),
    P(FIT, S('Neither the boys nor Dov ___ cold.'), ['is', 'are', 'be'], 0, 'Dov is nearer: <b>is</b>.'),
    P(WHERE, S('Yes the soup is hot.'), ['after Yes', 'after soup', 'after is'], 0, 'An opening word: <b>Yes,</b> the soup is hot.')
  ],
  check: [
    B('We bought apples, pears, and plums.', PUTS, 'A list: a comma after each thing but the last.', [], { alt: ['We bought apples, plums, and pears.', 'We bought pears, apples, and plums.', 'We bought pears, plums, and apples.', 'We bought plums, apples, and pears.', 'We bought plums, pears, and apples.'], show: S('We bought apples pears and plums.') }),
    T('No we cannot go out yet.', ['No'], TAP1, 'An opening word: <b>No,</b> we cannot go out yet.'),
    T('Before the fast began we ate a meal.', ['began'], TAP1, 'A long opening part: <b>Before the fast began,</b>'),
    B('Yehuda, please pass the salt.', PUT, 'We talk to Yehuda: <b>Yehuda,</b>', [], { show: S('Yehuda please pass the salt.') }),
    W('Who is right?', '<b>Ezra cooked dinner and Dov set the table.</b> Where does the comma go?', ['Yehuda', 'After cooked. It comes before the food.'], ['Binyamin', 'After dinner. Two full sentences are joined.'], 1, 'Two full sentences joined by and: <b>Ezra cooked dinner, and Dov set the table.</b>', { c: ['Avrumi', 'After Ezra. We talk to Ezra.'] }),
    P(NEEDS, '', ['Well I think it will snow.', 'I think it will snow tomorrow night.', 'It will snow today.'], 0, 'An opening word needs a comma: <b>Well, I think it will snow.</b>'),
    T('Dov we sold every cake.', ['Dov'], TAPW, 'We talk to Dov: <b>Dov,</b> we sold every cake.'),
    T('The bus came but Ezra was not on it.', ['came'], TAP1, 'Two full sentences joined by but: a comma before <b>but</b>.'),
    B('After the snow melted, we played ball.', PUT, 'A long opening part: <b>After the snow melted,</b>', [], { show: S('After the snow melted we played ball.') }),
    B('Thank you for the soup, Zeidy.', PUT, 'We talk to Zeidy: a comma before his name.', [], { show: S('Thank you for the soup Zeidy.') }),
    P('Which one needs no comma?', '', ['Dov ran and jumped.', 'Yes Dov ran.', 'Dov ran and Ezra jumped.'], 0, 'One subject, two verbs: no comma.'),
    T('We bought rolls cheese and jam.', ['rolls', 'cheese'], TAPW, 'A list: a comma after <b>rolls</b> and after <b>cheese</b>.')
  ],
  done: { say: 'I can use commas the right way!', pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out knitted blankets and baked goods at a winter chesed sale in a yeshiva lobby',
    made: 'The sale notice, fixed', home: 'Write a list of three things you did today. Use commas.' }
});
