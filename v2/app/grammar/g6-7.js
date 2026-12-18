/* v2/app/grammar/g6-7.js: Grammar Level 6, Lesson 7: Transitive and intransitive verbs (GRAM.L06.07). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (concert night in the rain).
   The rules taught, each checked against words that could break it:
   - A transitive verb has a direct object; an intransitive verb has none. Breakers: many verbs are both (sang, rang, stopped,
     waved, read): the question is always about the verb IN ITS SENTENCE, never a bare verb; a word that tells how, when or where
     ('loudly', 'all night', 'after school', 'down the windows') is never an object: those are the wrong choices that teach it.
   - No linking verb is asked about (that is Lesson 8): 'The hall grew dark' appears only as a wrong choice for 'transitive'.
   - Verbs that cannot stand without an object ('The boys carried.') are what the big moment fixes; none is offered as a right
     intransitive answer.
   TWO-RIGHT TEST: in every 'Which word is the direct object?' only one choice gets the action, or the sentence has none;
   every 'Which ending makes it transitive?' has one ending that is a direct object (the others tell how, when or where), and
   every 'intransitive' ending pick has one ending that is not; every 'Which sentence has a transitive / intransitive verb?' has
   exactly one line of that kind. Who's right?: Binyamin right in Together, Avrumi in the check (MISTAKES 85).
   Builds on: Level 6, Lesson 6 (direct objects). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var DOQ = 'Which word is the direct object?';
var NONE = 'none';
var HAST = 'Which sentence has a transitive verb?';
var HASI = 'Which sentence has an intransitive verb?';
var MKT = 'Which ending makes it transitive?';
var MKI = 'Which ending makes it intransitive?';
var DO2 = 'Tap the 2 direct objects.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-7', code: 'GRAM.L06.07', per: 5, shufPicks: true,
  skill: 'I can tell transitive and intransitive verbs.',
  builds: 'Level 6, Lesson 6: direct and indirect objects',
  game: { game: 'switch-yard', skill: 'GRAM.L06.07' },
  alt: { 'The fathers cheered the boys.': ['The fathers cheered the choir.'] },   /* his own line */
  photos: [['/pics/lang-use7-rain-hall.webp', 'Boys carry chairs in from the rain at the book sale'], ['/pics/lang-mech7-choir-concert.webp', 'A boys\' choir sings at the Chanukah concert while fathers clap']],
  hook: { label: 'Transitive verbs', title: 'Sang <em>what</em>?',
    pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at the Chanukah concert while fathers clap',
    pair: [{ text: 'The boys sang <b>a song</b>.' }, { text: 'The boys sang.' }],
    point: 'In number 1, <b>sang</b> has a direct object: a song. In number 2, it has none.',
    lines: ['The boys sang a song.', 'The boys sang.'] },
  hookb: P(DOQ, '<b>The boys sang a song.</b>', ['boys', 'song', NONE], 1, 'Sang what? A <b>song</b>: the direct object.', { pay: 'A song!' }),
  warm: [
    P('Which word is the indirect object?', '<b>Akiva handed Ezra a program.</b>', ['Akiva', 'Ezra', 'program'], 1, 'Handed a program to whom? <b>Ezra</b>.'),
    P(DOQ, '<b>Menachem folded the chairs.</b>', ['Menachem', 'folded', 'chairs'], 2, 'Folded what? The <b>chairs</b>.')
  ],
  teach: [
    { label: 'transitive', title: 'A transitive <em>verb</em>', text: 'The choir sang a new song.',
      steps: [['Sang what? A new <b>song</b>.', [5], 'hA'], ['<b>Sang</b> has a direct object, so it is transitive.', [2], 'hB']],
      end: 'A transitive verb has a direct object. Ask: what? or whom?' },
    { label: 'intransitive', title: 'An intransitive <em>verb</em>', vs: 'The choir sang a new song.', text: 'The choir sang loudly.',
      steps: [['Sang what? Nothing. <b>Loudly</b> tells how.', [3], 'hA'], ['No direct object, so <b>sang</b> is intransitive here.', [2], 'hB']],
      end: 'An intransitive verb has no direct object.' },
    { label: 'look at the sentence', title: 'Same verb, two <em>jobs</em>', vs: 'Rabbi Rosen stopped the music.', text: 'The rain stopped.',
      steps: [['In number 1, <b>stopped</b> has a direct object: the music.', [], 'hA'], ['Here, stopped what? Nothing. It is intransitive.', [2], 'hB']],
      end: 'Many verbs can be both. Look at the sentence, not the verb alone.' }
  ],
  we: [
    P(DOQ, '<b>The fathers clapped loudly.</b>', ['fathers', 'loudly', NONE], 2, 'Clapped what? Nothing. <b>Loudly</b> tells how.', { hint: 'Ask: clapped what?' }),
    P(HAST, '', ['The lights dimmed.', 'Ezra dimmed the lights.', 'The hall grew dark.'], 1, 'Dimmed what? <b>The lights</b>: a direct object.', { hint: 'Find a verb that has a what? after it.' }),
    F('Tap every sentence with a transitive verb.', ['Akiva rang the bell.', 'The bell rang.', 'The boys bowed.', 'The boys thanked Rabbi Rosen.'], ['Akiva rang the bell.', 'The boys thanked Rabbi Rosen.'], 'Rang what? <b>The bell</b>. Thanked whom? <b>Rabbi Rosen</b>. The other two have no direct object.', { hint: 'Ask what? or whom? after each verb.' }),
    W('Who is right?', '<b>The rain fell all night.</b> Is fell transitive?', ['Avrumi', 'Yes. Night is its direct object.'], ['Yehuda', 'Yes. All night comes right after fell.'], 2, 'Fell what? Nothing. <b>All night</b> tells when. So <b>fell</b> is intransitive.', { c: ['Binyamin', 'No. Fell what? Nothing. All night tells when.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: find the direct object', 'Level 2: transitive or not?', 'Level 3: change the ending'],
  L1: [
    P(DOQ, '<b>The singers practiced every song.</b>', ['singers', 'song', NONE], 1, 'Practiced what? Every <b>song</b>.'),
    P(DOQ, '<b>Yisroel practiced after school.</b>', ['Yisroel', 'school', NONE], 2, 'Practiced what? Nothing. <b>After school</b> tells when.'),
    P(DOQ, '<b>Rain poured down the windows.</b>', [NONE, 'rain', 'windows'], 0, 'Poured what? Nothing. <b>Down the windows</b> tells where.'),
    P(DOQ, '<b>Ezra closed the windows.</b>', ['Ezra', 'windows', NONE], 1, 'Closed what? The <b>windows</b>.'),
    P(DOQ, '<b>The parents waited quietly.</b>', ['parents', NONE, 'quietly'], 1, 'Waited what? Nothing. <b>Quietly</b> tells how.'),
    P(DOQ, '<b>Zeidy tuned the piano.</b>', ['piano', 'Zeidy', NONE], 0, 'Tuned what? The <b>piano</b>.'),
    T('Akiva lit the candles and the lamps.', ['candles', 'lamps'], DO2, 'Lit what? The <b>candles</b> and the <b>lamps</b>.')
  ],
  L2: [
    P(HAST, '', ['The boys rested.', 'The boys moved the piano.', 'The boys sat down.'], 1, 'Moved what? <b>The piano</b>.'),
    P(HASI, '', ['The choir sang a song.', 'Rabbi Rosen thanked the choir.', 'The choir bowed.'], 2, 'Bowed what? Nothing: <b>bowed</b> is intransitive.'),
    F('Tap every sentence with a transitive verb.', ['Menachem opened the doors.', 'The doors opened.', 'The fathers cheered.', 'The fathers cheered the boys.'], ['Menachem opened the doors.', 'The fathers cheered the boys.'], 'Opened what? <b>The doors</b>. Cheered whom? <b>The boys</b>.'),
    F('Tap every sentence with an intransitive verb.', ['The snow fell.', 'Ezra dropped his notes.', 'The boys laughed.', 'Akiva fixed the lights.'], ['The snow fell.', 'The boys laughed.'], 'Fell what? Laughed what? Nothing: <b>fell</b> and <b>laughed</b> are intransitive.'),
    P(HAST, '', ['Akiva rang the bell.', 'The bell rang twice.', 'The bell rang at six.'], 0, 'Rang what? <b>The bell</b>.'),
    P(HASI, '', ['Ezra waved his hand.', 'Ezra waved.', 'Ezra waved a flag.'], 1, 'Waved what? Nothing: <b>Ezra waved.</b>'),
    T('The boys carried chairs and tables.', ['chairs', 'tables'], DO2, 'Carried what? <b>Chairs</b> and <b>tables</b>.')
  ],
  L3: [
    P(MKT, '<b>The choir sang ___.</b>', ['loudly', 'a song', 'at noon'], 1, 'Sang what? <b>A song</b>: a direct object.'),
    P(MKT, '<b>Akiva rang ___.</b>', ['twice', 'the bell', 'at six'], 1, 'Rang what? <b>The bell</b>: a direct object.'),
    P(MKI, '<b>The fathers cheered ___.</b>', ['the boys', 'the choir', 'loudly'], 2, '<b>Loudly</b> tells how. It is not an object.'),
    P(MKT, '<b>Menachem waved ___.</b>', ['his hat', 'at us', 'from the door'], 0, 'Waved what? <b>His hat</b>: a direct object.'),
    P(MKI, '<b>The boys cleaned ___.</b>', ['the hall', 'all day', 'the stage'], 1, '<b>All day</b> tells when. It is not an object.'),
    T('Ezra closed the windows and the doors.', ['windows', 'doors'], DO2, 'Closed what? The <b>windows</b> and the <b>doors</b>.')
  ],
  big: { label: 'Fix the concert notes', pic: '/pics/lang-use7-rain-hall.webp', alt: 'Boys carry chairs in from the rain at the book sale',
    lines: ['<b>Yisroel\'s concert notes:</b>', 'The rain poured. The boys carried. Rabbi Rosen thanked. The choir sang. The fathers cheered.'],
    steps: [
      P('Which line needs a direct object?', '', ['The rain poured.', 'The boys carried.', 'The choir sang.'], 1, 'Carried what? The line does not say.'),
      B('The boys carried the chairs.', 'Add the direct object. Build it.', 'Carried what? <b>The chairs</b>: things to sit on.', ['tables'], { from: 'The boys carried.', to: 'The boys carried the chairs.', show: S('The boys carried ___. (Carried what? Things to sit on.)') }),
      B('Rabbi Rosen thanked the choir.', 'Add the direct object. Build it.', 'Thanked whom? <b>The choir</b>: the boys who sang.', ['fathers'], { from: 'Rabbi Rosen thanked.', to: 'Rabbi Rosen thanked the choir.', show: S('Rabbi Rosen thanked ___. (Thanked whom? The boys who sang.)') }),
      B('The choir sang a new song.', 'Say what they sang. Build it.', 'Sang what? <b>A new song</b>. Now <b>sang</b> is transitive.', ['old'], { from: 'The choir sang.', to: 'The choir sang a new song.', show: S('The choir sang ___. (Sang what? A song they never sang before.)') }),
      B('The fathers cheered the boys.', 'Make cheered transitive. Pick boys or choir.', 'Cheered whom? A direct object makes it transitive.', ['choir'], { from: 'The fathers cheered.', to: '*', show: S('The fathers cheered the ___.') })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>In "The bell rang," rang is transitive.</b>',
    opts: ['Rang what? Nothing. It is intransitive.', 'Bell is its direct object.', 'Nothing is wrong with it.'], right: 0,
    why: 'Rang what? Nothing. In <b>The bell rang</b>, <b>rang</b> is intransitive.', pay: 'Intransitive!',
    fix: B('Akiva rang the bell.', 'Now make rang transitive. Build it.', 'Rang what? <b>The bell</b>: a direct object.', ['rung']) },
  mixed: [
    P('Which word is the indirect object?', '<b>Ezra gave the boys programs.</b>', ['Ezra', 'boys', 'programs'], 1, 'Gave programs to whom? The <b>boys</b>.'),
    P('Which one is a run-on?', '', ['The rain fell, we stayed inside.', 'The rain fell, so we stayed inside.', 'The rain fell.'], 0, 'Two sentences with only a comma: a <b>run-on</b>.'),
    P(HASI, '', ['Ezra rang the bell.', 'The bell rang.', 'Akiva fixed the bell.'], 1, 'Rang what? Nothing: <b>The bell rang.</b>'),
    P('Which noun is a compound noun?', '<b>The raincoats hung in the hall.</b>', ['raincoats', 'hall', 'hung'], 0, '<b>Rain</b> + <b>coats</b>: a compound noun.')
  ],
  check: [
    P(DOQ, '<b>The choir sang three songs.</b>', ['choir', 'songs', NONE], 1, 'Sang what? Three <b>songs</b>.'),
    P(DOQ, '<b>Ezra sang at the concert.</b>', ['concert', 'Ezra', NONE], 2, 'Sang what? Nothing. <b>At the concert</b> tells where.'),
    P(HAST, '', ['The lights flickered.', 'Ezra fixed the lights.', 'The lights went out.'], 1, 'Fixed what? <b>The lights</b>.'),
    F('Tap every sentence with an intransitive verb.', ['The rain stopped.', 'Akiva stopped the music.', 'The boys smiled.', 'The boys set up the chairs.'], ['The rain stopped.', 'The boys smiled.'], 'Stopped what? Smiled what? Nothing: they are intransitive.'),
    P(MKT, '<b>Menachem played ___.</b>', ['softly', 'the piano', 'after the speech'], 1, 'Played what? <b>The piano</b>: a direct object.'),
    T('Ezra stacked the chairs and the tables.', ['chairs', 'tables'], DO2, 'Stacked what? The <b>chairs</b> and the <b>tables</b>.'),
    P(DOQ, '<b>Abba stood still.</b>', ['Abba', 'still', NONE], 2, 'Stood what? Nothing. <b>Still</b> tells how.'),
    P(HASI, '', ['The boys sang a song.', 'The boys sang.', 'The boys sang every word.'], 1, 'Sang what? Nothing: <b>The boys sang.</b>'),
    P(DOQ, '<b>Rabbi Rosen thanked the parents.</b>', ['thanked', 'parents', NONE], 1, 'Thanked whom? The <b>parents</b>.'),
    W('Who is right?', '<b>Akiva read the newsletter.</b> Is read transitive?', ['Avrumi', 'Yes. Read what? The newsletter.'], ['Yehuda', 'No. Newsletter tells where he read.'], 0, 'Read what? <b>The newsletter</b>: a direct object. So <b>read</b> is transitive here.', { c: ['Binyamin', 'No. It has no direct object.'] }),
    P(MKI, '<b>The choir practiced ___.</b>', ['the songs', 'every night', 'the last part'], 1, '<b>Every night</b> tells when. It is not an object.'),
    P(MKT, '<b>The fathers watched ___.</b>', ['the show', 'closely', 'from the back'], 0, 'Watched what? <b>The show</b>: a direct object.')
  ],
  done: { say: 'I can tell transitive and intransitive verbs!', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at the Chanukah concert while fathers clap',
    made: 'Yisroel\'s concert notes, fixed', home: 'Use one verb two ways: with a direct object and without.' }
});
