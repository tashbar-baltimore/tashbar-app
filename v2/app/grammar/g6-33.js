/* v2/app/grammar/g6-33.js: Grammar Level 6, Lesson 33: Subject-verb agreement with compound subjects (GRAM.L06.33). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Ephraim and Menashe, Ephraim and Menashe before Yaakov, Yaakov and his sons in Goshen;
   the winter chesed sale). Story: the chesed sale list.
   The rules taught, each checked against words that could break it:
   - Two subjects joined by and are more than one: are, were, have, a verb with no s.
   - Joined by or or nor (either/or, neither/nor): the verb agrees with the subject nearer to it.
   - Breakers: pairs that are one thing (macaroni and cheese) and each/every before and-subjects are kept out, and the rule line
     says "two subjects", never "every and"; a phrase between the subject and the verb is kept out; tense is fixed by a time word
     (now, today, last night) so a past form is never a second right answer; "Neither Dov nor I am" is the one I case (nearer I:
     am); every or/nor build lists its flipped order (with the flipped verb) in alt, every and-build its swapped subjects.
   TWO-RIGHT TEST: every blank checked with each choice; every repeated choice right somewhere. Who's right?: Avrumi right in
   Together, Binyamin in the check.
   Builds on: Level 6, Lesson 32 (simple, compound, complex). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which verb fits?', TELLS = 'What does the bold clause tell?', TO = ['when', 'why', 'a condition'];
var NK = 'What kind of clause is bold?', NKO = ['a noun clause', 'an adjective clause', 'an adverb clause'];
var K = 'What kind of sentence is it?', KO = ['simple', 'compound', 'complex'];
var NEAR = 'Tap the subject nearer the verb.', FIXV = 'Fix the verb. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-33', code: 'GRAM.L06.33', per: 5, shufPicks: true,
  skill: 'I can match the verb to two subjects.',
  builds: 'Level 6, Lesson 32: simple, compound, complex',
  game: { game: 'switch-yard', skill: 'GRAM.L06.33' },
  alt: { 'Ephraim and Menashe are brothers.': ['Menashe and Ephraim are brothers.'], 'Neither the boys nor Dov was late.': ['Neither Dov nor the boys were late.'],
    'Ezra and Dov have a sled.': ['Dov and Ezra have a sled.'], 'Either Abba or the boys are coming.': ['Either the boys or Abba is coming.'],
    'The snow and the ice are melting.': ['The ice and the snow are melting.'], 'Neither Reuven nor Shimon was the ruler.': ['Neither Shimon nor Reuven was the ruler.'],
    'Dov and Ezra are bringing blankets.': ['Ezra and Dov are bringing blankets.'], 'Either the twins or Akiva is bringing soup.': ['Either Akiva or the twins are bringing soup.'],
    'Neither the coats nor the hat was clean.': ['Neither the hat nor the coats were clean.'], 'The scarves and the gloves are ready.': ['The gloves and the scarves are ready.'],
    'Either Zeidy or the boys are singing.': ['Either the boys or Zeidy is singing.'], 'The cocoa and the cake are ready.': ['The cake and the cocoa are ready.'],
    'Either the twins or Ezra is coming.': ['Either Ezra or the twins are coming.'] },
  photos: [['/pics/lang-mech7-chesed-sale.webp', 'Boys set out blankets and scarves at a winter chesed sale'], ['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the chesed sale rack']],
  hook: { label: 'Is or are', title: 'Is or <em>are</em>?',
    pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets and scarves at a winter chesed sale',
    pair: [{ text: 'Dov and Ezra <b>is</b> bringing blankets.' }, { text: 'Dov and Ezra <b>are</b> bringing blankets.' }],
    point: 'Dov and Ezra are two boys: <b>are</b>.',
    lines: ['Dov and Ezra is bringing blankets.', 'Dov and Ezra are bringing blankets.'] },
  hookb: P(FIT, S('Ephraim and Menashe ___ brothers.'), ['are', 'is', 'am'], 0, 'Two of them: <b>are</b>.', { pay: 'Are!' }),
  warm: [
    P(K, S('Ephraim and Menashe wept.'), KO, 0, 'Two subjects, one clause: <b>simple</b>.'),
    P(K, S('When the snow stopped, we went out.'), KO, 2, 'A when clause: <b>complex</b>.')
  ],
  teach: [
    { label: 'joined by and', title: 'Joined by <em>and</em>', text: 'Ephraim and Menashe are brothers.',
      steps: [['<b>And</b> joins two subjects.', [0, 1, 2], 'hA'], ['Two of them: <b>are</b>.', [3], 'hB']],
      end: 'Two subjects joined by and: are, were, have.' },
    { label: 'or and nor', title: '<em>Or</em> and <em>nor</em>: look near', text: 'Neither the boys nor Dov was late.',
      steps: [['Nor does not add. Look at the subject nearer the verb.', [3, 4], 'hA'], ['<b>Dov</b> is one: <b>was</b>.', [4, 5], 'hB']],
      end: 'Or, nor: the verb agrees with the nearer subject.' },
    { label: 'flip it', title: 'Flip it, and the verb <em>flips</em>', text: 'Neither Dov nor the boys were late.',
      steps: [['Now the nearer subject is <b>the boys</b>.', [3, 4], 'hA'], ['More than one: <b>were</b>.', [5], 'hB']],
      end: 'The nearer subject decides.' }
  ],
  we: [
    P(FIT, S('Today Ezra and Dov ___ in shul.'), ['are', 'is', 'was'], 0, 'Two boys, today: <b>are</b>.', { hint: 'How many subjects? What time?' }),
    T('Neither the boys nor Dov was late.', ['Dov'], NEAR, '<b>Dov</b> is nearer: was.', { hint: 'Which one touches the verb?' }),
    P(FIT, S('Every Friday, either the boys or Zeidy ___ the soup.'), ['makes', 'make', 'making'], 0, 'Zeidy is nearer, and it is every Friday: <b>makes</b>.', { hint: 'Who is nearer the verb?' }),
    W('Who is right?', '<b>Neither Dov nor his brothers ___ cold today.</b> Which fits?', ['Binyamin', 'Is. Dov is one boy.'], ['Avrumi', 'Are. Brothers is nearer.'], 1, 'Brothers is nearer: <b>are</b>.', { c: ['Yehuda', 'Am. It sounds right.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: joined by and', 'Level 2: or and nor', 'Level 3: fix the verb'],
  L1: [
    P(FIT, S('Ephraim and Menashe ___ brothers.'), ['are', 'is', 'am'], 0, 'Two of them: <b>are</b>.'),
    P(FIT, S('Last night, Abba and Zeidy ___ at the shiur.'), ['were', 'was', 'are'], 0, 'Two of them, last night: <b>were</b>.'),
    P(FIT, S('Now Ephraim and Menashe ___ before Yaakov.'), ['stand', 'stands', 'standing'], 0, 'Two of them: <b>stand</b>.'),
    T('The wagons and the food are ready.', ['wagons', 'food'], 'Tap the two subjects.', '<b>Wagons</b> and <b>food</b>: so are.'),
    P(FIT, S('Ezra and his brother ___ a new sled.'), ['have', 'has', 'is'], 0, 'Two of them: <b>have</b>.'),
    P(FIT, S('The snow and the ice ___ on the steps today.'), ['are', 'is', 'was'], 0, 'Two things, today: <b>are</b>.'),
    P(FIT, S('Dov and I ___ ready now.'), ['are', 'am', 'is'], 0, 'Dov and I are two: <b>are</b>.')
  ],
  L2: [
    P(FIT, S('Neither the boys nor Dov ___ cold today.'), ['is', 'are', 'were'], 0, 'Dov is nearer: <b>is</b>.'),
    P(FIT, S('Neither Dov nor the boys ___ cold today.'), ['are', 'is', 'was'], 0, 'The boys are nearer: <b>are</b>.'),
    P(FIT, S('Either Abba or Zeidy ___ reading the parsha now.'), ['is', 'are', 'were'], 0, 'Zeidy is nearer, and one: <b>is</b>.'),
    P(FIT, S('Either the twins or Ezra ___ the bell now.'), ['rings', 'ring', 'rung'], 0, 'Ezra is nearer: <b>rings</b>.'),
    T('Either the boys or Abba is coming.', ['Abba'], NEAR, '<b>Abba</b> is nearer: is.'),
    P(FIT, S('Neither Ezra nor his friends ___ hungry now.'), ['are', 'is', 'was'], 0, 'His friends are nearer: <b>are</b>.'),
    P(FIT, S('Neither Reuven nor Shimon ___ the ruler.'), ['was', 'were', 'are'], 0, 'Shimon is nearer, and one: <b>was</b>.')
  ],
  L3: [
    B('Ephraim and Menashe are brothers.', FIXV, 'Two of them: <b>are</b>.', ['is'], { show: S('Ephraim and Menashe is brothers.') }),
    B('Neither the boys nor Dov was late.', FIXV, 'Dov is nearer: <b>was</b>.', ['were'], { show: S('Neither the boys nor Dov were late.') }),
    B('Ezra and Dov have a sled.', FIXV, 'Two of them: <b>have</b>.', ['has'], { show: S('Ezra and Dov has a sled.') }),
    B('Either Abba or the boys are coming.', FIXV, 'The boys are nearer: <b>are</b>.', ['is'], { show: S('Either Abba or the boys is coming.') }),
    B('The snow and the ice are melting.', FIXV, 'Two things: <b>are</b>.', ['is'], { show: S('The snow and the ice is melting.') }),
    B('Neither Reuven nor Shimon was the ruler.', FIXV, 'Shimon is nearer, and one: <b>was</b>.', ['were'], { show: S('Neither Reuven nor Shimon were the ruler.') })
  ],
  big: { label: 'Fix the chesed sale list', pic: '/pics/lang-mech7-chesed-sale.webp', alt: 'Boys set out blankets and scarves at a winter chesed sale',
    lines: ['<b>The chesed sale list has four wrong verbs:</b>', 'Dov and Ezra is bringing blankets. Either the twins or Akiva are bringing soup. Neither the coats nor the hat were clean. The scarves and the gloves is ready.'],
    steps: [
      B('Dov and Ezra are bringing blankets.', FIXV, 'Two of them: <b>are</b>.', ['is'], { from: 'Dov and Ezra is bringing blankets.', to: 'Dov and Ezra are bringing blankets.' }),
      B('Either the twins or Akiva is bringing soup.', FIXV, 'Akiva is nearer: <b>is</b>.', ['are'], { from: 'Either the twins or Akiva are bringing soup.', to: 'Either the twins or Akiva is bringing soup.' }),
      B('Neither the coats nor the hat was clean.', FIXV, 'The hat is nearer: <b>was</b>.', ['were'], { from: 'Neither the coats nor the hat were clean.', to: 'Neither the coats nor the hat was clean.' }),
      B('The scarves and the gloves are ready.', FIXV, 'Two things: <b>are</b>.', ['is'], { from: 'The scarves and the gloves is ready.', to: 'The scarves and the gloves are ready.' }),
      P('Which joining word always takes a plural verb?', '', ['and', 'or', 'nor'], 0, '<b>And</b> adds, so the verb is plural.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Either Zeidy or the boys is singing.</b>',
    opts: ['The boys are nearer. Use are.', 'Singing needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'The nearer subject decides: <b>Either Zeidy or the boys are singing.</b>', pay: 'Are!',
    fix: B('Either Zeidy or the boys are singing.', 'Fix it. Build it.', 'The boys are nearer: <b>are</b>.', ['is']) },
  mixed: [
    P(K, S('Abba made cocoa, and we drank it.'), KO, 1, 'Two that stand alone: <b>compound</b>.'),
    P(NK, S('<b>Whoever is cold</b> may sit here.'), NKO, 0, 'Someone may sit here: a <b>noun clause</b>.'),
    P(TELLS, S('We left <b>after the fast ended</b>.'), TO, 0, 'After tells <b>when</b>.'),
    P(FIT, S('Either Dov or the twins ___ coming now.'), ['are', 'is', 'was'], 0, 'The twins are nearer: <b>are</b>.')
  ],
  check: [
    P(FIT, S('Dov and Akiva ___ ready now.'), ['are', 'is', 'was'], 0, 'Two of them: <b>are</b>.'),
    P(FIT, S('Neither the twins nor Ezra ___ here today.'), ['is', 'are', 'were'], 0, 'Ezra is nearer: <b>is</b>.'),
    T('Neither Dov nor the boys were cold.', ['boys'], NEAR, '<b>The boys</b> are nearer: were.'),
    P(FIT, S('Yaakov and his sons ___ in Goshen.'), ['were', 'was', 'is'], 0, 'More than one: <b>were</b>.'),
    B('The cocoa and the cake are ready.', FIXV, 'Two things: <b>are</b>.', ['is'], { show: S('The cocoa and the cake is ready.') }),
    P(FIT, S('Either the boys or Abba ___ salting the steps.'), ['is', 'are', 'were'], 0, 'Abba is nearer: <b>is</b>.'),
    W('Who is right?', '<b>Either Abba or the boys ___ shoveling.</b> Which fits?', ['Binyamin', 'Are. The boys are nearer.'], ['Yehuda', 'Is. Abba is one.'], 0, 'The boys are nearer: <b>are</b>.', { c: ['Avrumi', 'Am. It sounds right.'] }),
    P(FIT, S('Either the boys or Ezra ___ the key.'), ['has', 'have', 'having'], 0, 'Ezra is nearer: <b>has</b>.'),
    B('Either the twins or Ezra is coming.', FIXV, 'Ezra is nearer: <b>is</b>.', ['are'], { show: S('Either the twins or Ezra are coming.') }),
    P(FIT, S('Neither Dov nor I ___ late today.'), ['am', 'is', 'are'], 0, 'I is the nearer subject, so we use <b>am</b>.'),
    F('Tap every one that is right.', ['Dov and Ezra are here.', 'Dov and Ezra is here.', 'Neither the boys nor Dov is here.', 'Neither the boys nor Dov are here.'], ['Dov and Ezra are here.', 'Neither the boys nor Dov is here.'], 'And: <b>are</b>. Nor with Dov nearer: <b>is</b>.'),
    P(FIT, S('Neither Dov nor his friends ___ late now.'), ['are', 'is', 'was'], 0, 'His friends are nearer: <b>are</b>.')
  ],
  done: { say: 'I can match the verb to two subjects!', pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the chesed sale rack',
    made: 'The chesed sale list, fixed', home: 'Say who is coming to your Shabbos table. Use and.' }
});
