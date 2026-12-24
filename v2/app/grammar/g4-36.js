/* v2/app/grammar/g4-36.js: Grammar Level 4, Lesson 36: Commas (MECH.L04.02): after an opening word, when you talk to someone, in a list. Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against cases that could break them):
   - After yes, no or well at the start: a comma (Yes, we can go.).
   - Talking to someone by name: a comma sets the name apart (Avrumi, look up. / Look up, Avrumi.).
   - A list of three or more: commas between the things (a map, a cup and a hat). A comma before "and" is fine too.
   Two-right test: the comma before "and" in a list is right both ways, so it is never asked: every list pick offers only
   commas that are wrong to leave out, every list build has both ways (and every order of the things) in alt, and the big
   tap asks for the words that "must" have a comma. Short openings like "First" and "After lunch" may go without a comma,
   so only yes, no and well are asked. A name that is the doer (Tzvi ran) is never given a comma.
   Builds on: Level 4, Lesson 35: to, too, two.
   Engine: gr-unit.js. Story: Book B2, Lost on Ridge Trail (Avrumi and Tzvi Hirsch in the storm). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var WR = 'Which one is right?';
var NC = 'Which one needs a comma?';
var CB = 'Build it. Put in the commas.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
/* every right way to write a list sentence: each order of the three things, with and without the comma before and */
var LIST = function (pre, a, b, c) { var o = [], p = [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]];
  p.forEach(function (x) { o.push(pre + ' ' + x[0] + ', ' + x[1] + ' and ' + x[2] + '.'); o.push(pre + ' ' + x[0] + ', ' + x[1] + ', and ' + x[2] + '.'); }); return o; };
var LB = function (pre, a, b, c, say, why, o) { var all = LIST(pre, a, b, c); return B(all[0], say, why, [','], Object.assign({ alt: all.slice(1) }, o || {})); };
GRU({
  id: 'gr-g4-36', code: 'MECH.L04.02',
  skill: 'I can use commas: yes, names, lists.',
  builds: 'Level 4, Lesson 35: to, too, two',
  game: { game: 'switch-yard', skill: 'MECH.L04.02' },
  alt: {},
  photos: [['/pics/core-c45-b2-ch1.webp', 'The bunk on Ridge Trail; Avrumi points at a storm cloud'], ['/pics/core-c45-b2-ch4.webp', 'Everything from their packs laid out on a poncho'], ['/pics/core-c45-b2-ch3.webp', 'Two boys crouch on their packs in the rain']],
  hook: { label: 'Commas', title: 'A comma means <em>pause</em>.',
    pic: '/pics/core-c45-b2-ch1.webp', alt: 'The bunk on Ridge Trail; Avrumi points at a storm cloud',
    pair: [{ text: 'Avrumi looked up.' }, { text: 'Avrumi<b>,</b> look up!' }], point: 'In the second line, we talk to Avrumi. The comma sets his name apart.',
    lines: ['Avrumi looked up.', 'Avrumi<b>,</b> look up!', 'Today: three jobs for a comma.'] },
  hookb: P(NC, '', ['Avrumi look up!', 'Avrumi looked up.', 'Avrumi was up.'], 0, 'We talk to Avrumi: <b>Avrumi, look up!</b>', { pay: 'Avrumi, look up!' }),
  warm: [
    P('Which word fits?', '<b>We found ___ caps.</b>', ['to', 'too', 'two'], 2, 'The number 2: <b>two</b>.'),
    P('Which word fits?', '<b>The trail was ___ wet.</b>', ['to', 'too', 'two'], 1, 'More than enough: <b>too</b> wet.')
  ],
  teach: [
    { label: 'yes, no, well', title: 'After <em>yes</em>: a comma.', text: 'Yes, we can go.',
      steps: [['<b>Yes</b> opens the sentence.', [0], 'hA'], ['A comma comes after it.', [1], 'hB']],
      end: 'Yes, no or well at the start? Put a comma after it.' },
    { label: 'a name', title: 'Talking to him? A <em>comma</em>.', text: 'Avrumi, look at the cloud.',
      steps: [['We talk to <b>Avrumi</b>.', [0], 'hA'], ['A comma sets his name apart.', [1], 'hB'], ['At the end too: Look at the cloud, Avrumi.', []]],
      end: 'Talking to someone? A comma sets his name apart.' },
    { label: 'a list', title: 'A list: <em>commas</em> between.', text: 'We packed a map, a cup and a hat.',
      steps: [['Three things: <b>map, cup, hat</b>.', [3, 6, 9], 'hA'], ['A comma between the first two.', [4], 'hB'], ['A comma before <b>and</b> is fine too.', []]],
      end: 'A list of three: commas between the things.' }
  ],
  we: [
    P('Where does the comma go?', '<b>Yes we can go.</b>', ['after Yes', 'after we', 'after can'], 0, 'Yes opens it: <b>Yes, we can go.</b>', { hint: 'Which word opens the sentence?' }),
    P(NC, '', ['Tzvi ran up the hill.', 'Tzvi run up the hill!', 'Tzvi ran up there.'], 1, 'We talk to Tzvi: <b>Tzvi, run up the hill!</b>', { hint: 'In which one do we talk to Tzvi?' }),
    So('Why the comma?', ['yes, no, well', 'talking to him', 'a list'], [['Yes, we can.', 0], ['Avrumi, look!', 1], ['We saw a deer, a hawk and a fox.', 2], ['Well, it is late.', 0], ['Come here, Tzvi.', 1], ['We ate bread, eggs and plums.', 2]], 'After yes or well: <b>Yes, Well</b>. Talking to him: <b>Avrumi, Tzvi</b>. A list: <b>deer, hawk, fox</b>.'),
    W('Who is right?', '<b>Which one is right?</b>', ['Tzvi Hirsch', 'Avrumi, come here.'], ['Dovid', 'Avrumi come, here.'], 0, 'We talk to Avrumi: <b>Avrumi, come here.</b>', { c: ['Binyamin', 'Avrumi, come, here.'], pay: 'Tzvi Hirsch got it!' })
  ],
  levels: ['Level 1: which one needs a comma?', 'Level 2: where does it go?', 'Level 3: build it'],
  L1: [
    P(NC, '', ['No it is not raining.', 'It is not raining.', 'It is raining now.'], 0, 'No opens it: <b>No, it is not raining.</b>'),
    P(NC, '', ['Avrumi has a map.', 'Avrumi get the map.', 'The map is here.'], 1, 'We talk to Avrumi: <b>Avrumi, get the map.</b>'),
    P(WR, '', ['We packed a map, a cup and a rope.', 'We packed a map a cup, and a rope.', 'We packed, a map a cup and a rope.'], 0, 'A list: <b>a map, a cup and a rope</b>.'),
    P(NC, '', ['Well I think so.', 'I think so.', 'I think it is.'], 0, 'Well opens it: <b>Well, I think so.</b>'),
    P(NC, '', ['Tzvi sat down.', 'Tzvi was cold.', 'Sit down Tzvi.'], 2, 'We talk to Tzvi: <b>Sit down, Tzvi.</b>'),
    P(WR, '', ['We saw a fox a deer, and a hawk.', 'We saw a fox, a deer and a hawk.', 'We saw, a fox, a deer and a hawk.'], 1, 'A list: <b>a fox, a deer and a hawk</b>.')
  ],
  L2: [
    P('Where does the comma go?', '<b>No we are not lost.</b>', ['after No', 'after are', 'after not'], 0, 'No opens it: <b>No, we are not lost.</b>'),
    P('Where does the comma go?', '<b>Look at the sky Tzvi.</b>', ['after Look', 'after sky', 'after the'], 1, 'We talk to Tzvi: <b>Look at the sky, Tzvi.</b>'),
    T('Yes Avrumi I see it.', ['Yes', 'Avrumi'], 'Tap each word that needs a comma.', '<b>Yes, Avrumi, I see it.</b>'),
    P('Where does the comma go?', '<b>Well the rain stopped.</b>', ['after Well', 'after rain', 'after stopped'], 0, 'Well opens it: <b>Well, the rain stopped.</b>'),
    P('Where must a comma go?', '<b>We have bread cheese and water.</b>', ['after bread', 'after have', 'after We'], 0, 'A list: <b>bread, cheese and water</b>.'),
    T('No Tzvi the trail is this way.', ['No', 'Tzvi'], 'Tap each word that needs a comma.', '<b>No, Tzvi, the trail is this way.</b>')
  ],
  L3: [
    B('Yes, we can go.', CB, 'Yes opens it: a comma after <b>Yes</b>.', [','], { show: S('Yes we can go.') }),
    B('Avrumi, look at the cloud.', CB, 'We talk to Avrumi: a comma after his name.', [','], { show: S('Avrumi look at the cloud.') }),
    LB('We packed', 'a map', 'a cup', 'a hat', CB, 'A list: commas between the things.', { show: S('We packed a map a cup and a hat.') }),
    B('No, we are not lost.', CB, 'No opens it: a comma after <b>No</b>.', [','], { show: S('No we are not lost.') }),
    B('Come here, Tzvi.', CB, 'We talk to Tzvi: a comma before his name.', [','], { show: S('Come here Tzvi.') }),
    LB('We saw', 'a deer', 'a hawk', 'a fox', CB, 'A list: commas between the things.', { show: S('We saw a deer a hawk and a fox.') })
  ],
  big: { label: 'Fix the trail notes', pic: '/pics/core-c45-b2-ch4.webp', alt: 'Everything from their packs laid out on a poncho',
    lines: ['<b>Tzvi Hirsch\'s trail notes:</b>', 'Yes we are lost. Avrumi look at the cloud. We have a map a poncho and a rope.'],
    steps: [
      T('Yes we are lost. Avrumi look at the cloud. We have a map a poncho and a rope.', ['Yes', 'Avrumi', 'map'], 'Tap each word that needs a comma.', '<b>Yes</b> opens it. We talk to <b>Avrumi</b>. A list: <b>map</b>, then poncho.', { pay: 'All three!' }),
      B('Yes, we are lost.', 'Fix the first line. Build it.', 'Yes opens it: <b>Yes, we are lost.</b>', [','], { from: 'Yes we are lost.', to: '*' }),
      B('Avrumi, look at the cloud.', 'Fix the next line. Build it.', 'We talk to Avrumi: <b>Avrumi, look at the cloud.</b>', [','], { from: 'Avrumi look at the cloud.', to: '*' }),
      LB('We have', 'a map', 'a poncho', 'a rope', 'Fix the list. Build it.', 'A list: commas between the things.', { from: 'We have a map a poncho and a rope.', to: '*' }),
      B('Well, we will wait here.', 'Add a line. Start with Well.', 'Well opens it: a comma after <b>Well</b>.', [','], { to: '*', show: S('Well we will wait here.') })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Tzvi, ran up the hill.</b>',
    opts: ['No one talks to Tzvi here. No comma.', 'Put a comma after ran too.', 'Nothing is wrong with it.'], right: 0,
    why: 'Tzvi is the one who ran: <b>Tzvi ran up the hill.</b>', pay: 'No comma!',
    fix: B('Tzvi ran up the hill.', 'Fix it. Build it.', 'Tzvi did it. We do not talk to him.', [',']) },
  mixed: [
    P('Which word fits?', '<b>Avrumi walked ___ the tent.</b>', ['to', 'too', 'two'], 0, 'Toward the tent: <b>to</b>.'),
    P('Which joins them best?', '<b>Tzvi slid. Tzvi fell.</b>', ['Tzvi slid, Tzvi fell.', 'Tzvi slid and fell.', 'Tzvi and slid fell.'], 1, 'Say Tzvi once: <b>Tzvi slid and fell.</b>'),
    P('Which word is the preposition?', '<b>The cap was under a rock.</b>', ['cap', 'under', 'rock'], 1, '<b>Under</b> shows where.')
  ],
  check: [
    P(NC, '', ['Yes it is cold.', 'It is cold.', 'It is so cold.'], 0, 'Yes opens it: <b>Yes, it is cold.</b>'),
    P(NC, '', ['Avrumi is wet.', 'Avrumi stay here.', 'Avrumi stayed here.'], 1, 'We talk to Avrumi: <b>Avrumi, stay here.</b>'),
    P(WR, '', ['We need rope tape, and a cup.', 'We need, rope, tape and a cup.', 'We need rope, tape and a cup.'], 2, 'A list: <b>rope, tape and a cup</b>.'),
    P('Where does the comma go?', '<b>Well it is dark now.</b>', ['after Well', 'after it', 'after dark'], 0, 'Well opens it: <b>Well, it is dark now.</b>'),
    T('No Avrumi we stay here.', ['No', 'Avrumi'], 'Tap each word that needs a comma.', '<b>No, Avrumi, we stay here.</b>'),
    So('Why the comma?', ['yes, no, well', 'talking to him', 'a list'], [['No, we are not.', 0], ['Tzvi, wake up!', 1], ['We had a cap, a map and a cup.', 2]], '<b>No</b> opens it. We talk to <b>Tzvi</b>. A list.'),
    B('Yes, the drone is here.', CB, 'Yes opens it: a comma after <b>Yes</b>.', [','], { show: S('Yes the drone is here.') }),
    B('Look up, Tzvi.', CB, 'We talk to Tzvi: a comma before his name.', [','], { show: S('Look up Tzvi.') }),
    LB('We saw', 'a drone', 'a dog', 'a ranger', CB, 'A list: commas between the things.', { show: S('We saw a drone a dog and a ranger.') }),
    W('Who is right?', '<b>Which one is right?</b>', ['Dovid', 'Tzvi, ran to the rock.'], ['Binyamin', 'Tzvi ran to the rock.'], 1, 'Tzvi is the one who ran. We do not talk to him: no comma.', { c: ['Yehuda', 'Tzvi ran, to the rock.'] }),
    P('Where does the comma go?', '<b>Come here Avrumi.</b>', ['after Come', 'after here', 'after Avrumi'], 1, 'We talk to Avrumi: <b>Come here, Avrumi.</b>'),
    B('No, the trail is wet.', CB, 'No opens it: a comma after <b>No</b>.', [','], { show: S('No the trail is wet.') })
  ],
  done: { say: 'I can use commas!', pic: '/pics/core-c45-b2-ch3.webp', alt: 'Two boys crouch on their packs in the rain',
    made: 'Tzvi Hirsch\'s trail notes, fixed', home: 'Write a list of three things in your bag.' }
});
