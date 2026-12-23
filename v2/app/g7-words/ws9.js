/* v2/app/g7-words/ws9.js: Level 7 Word Study, Unit 9 (often mixed up: affect, effect, accept, except). Code WS.G7.U09.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 8 (the quiet vowel) and
   Level 5 Unit 22 (homophones: the sentence tells the spelling).
   New rule: affect is an action (to change something); effect is a thing (the result). Accept is an action (to take);
   except means "but not". The sort is by meaning (action / thing / describing word), like Level 5 Unit 22; the real work is
   choosing the word for the sentence. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 places: [ { x: 28.6, y: 5, w: 13, h: 12, top: true }, { x: 55.3, y: 5, w: 13, h: 12, top: true }, { x: 82.5, y: 5, w: 13, h: 12, top: true } ],
 at: { x: 55.3, y: 23, w: 14 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[24,94],[76,94],0] } },
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws9', skill: 'I can choose affect or effect, accept or except.', builds: 'Unit 8: the quiet vowel', teams: 'ff|cc|ct|pt',
say: { affect: 'affect: an action, to change', affects: 'affects: changes', accept: 'accept: an action, to take', accepted: 'accepted: took',
 effect: 'effect: a thing, the result', effects: 'effects: results', acceptance: 'acceptance: taking it', exception: 'exception: one that is left out',
 effective: 'effective: it works well', acceptable: 'acceptable: good enough', exceptional: 'exceptional: very special', unaffected: 'unaffected: not changed',
 except: 'except: but not', athletic: 'athletic: athlete', criminal: 'criminal: crime', memory: 'memory: memorial', popular: 'popular: popularity' },
groups: [
 { bin: 'actions', tap: 'an action', tapSay: 'Tap the action words.', words: ['affect', 'affects', 'accept', 'accepted'] },
 { bin: 'things', tap: 'a thing', tapSay: 'Tap the words for things.', words: ['effect', 'effects', 'acceptance', 'exception'] },
 { bin: 'describing', tap: 'a describing word', tapSay: 'Tap the describing words.', words: ['effective', 'acceptable', 'exceptional', 'unaffected'] }
],
SENT: {
 affect: 'Rain will ___ our trip.', affects: 'The cold ___ his voice.', accept: 'Please ___ this gift.', accepted: 'He ___ the job and started Monday.',
 effect: 'The medicine had a good ___.', effects: 'The storm had many bad ___.', acceptance: 'He got a letter of ___.', exception: 'Everyone came, with one ___.',
 effective: 'Soap is ___ on dirt.', acceptable: 'Is it ___ to come late? No.', exceptional: 'His reading is the best in the class. It is ___.', unaffected: 'Our street stayed dry and ___.',
 except: 'Everyone came ___ Moshe.'
},
CLUE: { effect: 'the result of something', accept: 'to take what is given', exception: 'one that is left out', effective: 'it works well', exceptional: 'very special', unaffected: 'not changed at all' },
RHY: [ ['accept', ['except', 'intercept'], ['affect', 'effect']], ['effect', ['affect', 'collect'], ['accept', 'except']], ['except', ['accept', 'intercept'], ['expect', 'effect']] ],
warm: [ ['memory', 'I have a good memory of that trip.'], ['popular', 'Soccer is a popular game.'] ],
review: [ ['athletic', 'Moshe is fast and athletic.'], ['criminal', 'The police caught the criminal.'] ],
heart: [ ['except', 'Everyone came except Moshe.'] ],
cue: { affect: 'to change something', effect: 'the result', accept: 'to take it', except: 'but not', acceptable: 'good enough', unaffected: 'not changed' },
sortSay: 'Action, thing or describing word?', sortHint: 'Affect is an action. Effect is a thing.',
hook: { label: 'After the rain', title: 'Affect or effect?', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 pair: [ { text: 'A storm can <b>affect</b> our day.', pic: '/pics/lightning.webp', alt: 'Lightning flashes from a dark cloud' },
         { text: 'A rainbow is an <b>effect</b> of rain.', pic: '/pics/rainbow-over-field.webp', alt: 'A rainbow over a green field' } ] },
hookb: { kind: 'pick', say: 'Which word fits?', show: '<p class="spsent">The medicine had a good ___.</p>', opts: ['affect', 'effect'], right: 1, n: 'e',
 why: 'A good thing, a result: <b>effect</b>.', pay: 'effect!' },
teach: [
 { label: 'affect', title: 'Watch me use <em>affect</em>.', parts: ['a', 'ffect'], notes: ['<b>A</b> for action.', 'Affect means to change.'], end: 'Rain will affect our trip.' },
 { label: 'effect', title: 'Now <em>effect</em>.', parts: ['e', 'ffect'], notes: ['<b>E</b> for end result.', 'An effect is a thing.'], end: 'The rain had an effect.' },
 { label: 'accept', title: 'Now <em>accept</em> and <em>except</em>.', parts: ['acc', 'ept'], notes: ['Accept means to take.', 'Except means but not.'], end: 'I accept all the gifts, except one.', we: { w: 'except', hint: 'But not: except.' } }
],
who: { kind: 'who', say: 'Which word fits? Who’s right?', show: '<p class="spsent">Everyone came ___ Moshe.</p>',
 opts: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'accept' }, { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'except' } ], right: 1, c: 'exsept',
 why: 'All but Moshe came: <b>except</b>.', pay: 'Gavriel read the sentence!', hint: 'Does it mean "take" or "but not"?' },
we3: { w: 'effective', hint: 'Effect, then ive. It works well.' },
par: { who: 'Ari', tap: 'Tap each word he used wrong.', pic: '/pics/lightning.webp', alt: 'Bright lightning bolts flashing from a dark cloud at night',
 text: 'The storm did not effect our street. The only affect was a few wet leaves. Everyone was fine accept the dog. He was scared. We had to except a few puddles. Our coats were very affective. The day was exceptionel.',
 fix: [['effect', 'affect'], ['affect', 'effect'], ['accept', 'except'], ['except', 'accept'], ['affective', 'effective'], ['exceptionel', 'exceptional']] },
oops: { say: 'Akiva wrote except for take. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'Please <b>except</b> this gift.', opts: ['Except means but not. To take is accept.', 'Except means to take.', 'Accept means but not.'], right: 0, n: 'acc',
 why: 'To take: <b>accept</b>.', pay: 'accept!', w: 'accept' },
done: { say: 'I can choose affect or effect!', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box', home: 'Say a sentence with affect. Then one with effect.' }
});
