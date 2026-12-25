/* v2/app/g6-words/ws15.js: Level 6 Word Study, Unit 15 (drop the silent e or keep it). Code WS.G6.U15.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 14 (ment, ity and ship).
   New rule: Ending starts with a vowel: drop the e (hoping). Ending starts with a consonant: keep the e (careful). Soft c or g before able: keep the e (noticeable).
   The sort hides the ending: he hears car? and picks drop, keep or soft c or g. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 places: [ { x: 55, y: 5, w: 16, h: 12, top: true }, { x: 73, y: 5, w: 16, h: 12, top: true }, { x: 90, y: 5, w: 16, h: 12, top: true } ],
 at: { x: 50, y: 85, w: 92 },
 grows: { pieces: ['/pics/ws6-cut-type.webp'], size: 6, n: 12, path: [[30,60],[70,60],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g6-ws15', sortSide: true, skill: 'I can drop the silent e or keep it.', builds: 'Unit 14: ment, ity and ship', teams: 'ing|able|ful|ment|less|ly|ty',
say: { hoping: 'hope, drop the e, + ing', making: 'make, drop the e, + ing', writing: 'write, drop the e, + ing', closing: 'close, drop the e, + ing', sharing: 'share, drop the e, + ing', smiling: 'smile, drop the e, + ing',
 careful: 'care + ful', basement: 'base + ment', useless: 'use + less', lovely: 'love + ly', statement: 'state + ment', safety: 'safe + ty',
 noticeable: 'notice + able (soft c)', manageable: 'manage + able (soft g)', changeable: 'change + able (soft g)', replaceable: 're + place + able (soft c)',
 creative: 'cre + ative', imaginative: 'im + ag + in + ative', agreement: 'a + gree + ment', ability: 'a + bil + i + ty' },
groups: [
 { blank: 'ing$', bin: 'drop the e', tap: 'dropped the e', tapSay: 'Tap the words that dropped the e.', words: ['hoping', 'making', 'writing', 'closing', 'sharing', 'smiling'] },
 { blank: 'e(ful|ment|less|ly|ty)$', bin: 'consonant: keep', tap: 'consonant ending', tapSay: 'Tap the words with a consonant ending.', words: ['careful', 'basement', 'useless', 'lovely', 'statement', 'safety'] },
 { blank: 'eable$', bin: 'soft c or g: keep', tap: 'soft c or g', tapSay: 'Tap the soft c or g words.', words: ['noticeable', 'manageable', 'changeable', 'replaceable'] }
],
SENT: {
 hoping: 'I am ___ for snow tomorrow.', making: 'Bubby is ___ soup in a big pot.', writing: 'He is ___ a letter to Zeidy.', closing: 'The store is ___ early today.', sharing: 'Thank you for ___ your snack.', smiling: 'The baby is ___ at me.',
 careful: 'Be ___ with the hot tray.', basement: 'We keep old toys in the ___.', useless: 'A broken pen is ___.', lovely: 'What a ___ day for a walk!', statement: 'Read the ___ and say if it is true.', safety: 'Wear a helmet for ___.',
 noticeable: 'The stain on his shirt was very ___.', manageable: 'The homework was long but ___.', changeable: 'The weather is ___: sun, then rain, then sun.', replaceable: 'A lost pencil is easy to replace. It is ___.'
},
CLUE: { useless: 'no good for anything', safety: 'being kept safe from harm', noticeable: 'easy to see', changeable: 'it changes a lot', basement: 'the room under a house', careful: 'paying close attention so nothing goes wrong' },
RHY: [ ['taking', ['making', 'baking'], ['take', 'writing']], ['riding', ['hiding', 'sliding'], ['ride', 'closing']], ['hoping', ['coping', 'roping'], ['hope', 'closing']] ],
warm: [ ['agreement', 'The boys came to an agreement.'], ['ability', 'He has the ability to swim far.'] ],
review: [ ['creative', 'He made a creative card for Bubby.'], ['imaginative', 'He told an imaginative story.'] ],
heart: [ ['necessary', 'A coat is necessary in the snow.'], ['library', 'We borrow books from the library.'] ],
sortSay: 'Sort by what the e did.', sortHint: 'Tap 🔊. Does the ending start with a vowel? Is the c or g soft?',
hook: { label: 'Silent e', title: 'Drop the e or keep it?', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 pair: [ { text: 'We are <b>making</b> challah.', pic: '/pics/braided-challah-sesame.webp', alt: 'A braided challah with sesame seeds' },
         { text: 'Be <b>careful</b>: pour it slowly.', pic: '/pics/ws6-sc-lab.webp', alt: 'A boy pours blue liquid into a flask' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The stain on his shirt was very ___.</p>', opts: ['noticable', 'noticeable'], right: 1, n: 'noticeable',
 why: 'notice + able: the soft c keeps its e. <b>noticeable</b>.', pay: 'noticeable!' },
teach: [
 { label: 'drop', title: 'Watch me spell <em>hoping</em>.', parts: ['hop', 'ing'], notes: ['Ing starts with a vowel.', 'Drop the e of hope. Add <b>ing</b>.'], end: 'hope, drop the e, + ing: hoping.', we: { w: 'smiling', hint: 'Ing starts with a vowel. Drop the e.' } },
 { label: 'keep', title: 'Now <em>careful</em>.', parts: ['care', 'ful'], notes: ['Ful starts with a consonant.', 'Keep the e. Add <b>ful</b>.'], end: 'care + ful: careful.', we: { w: 'useless', hint: 'Less starts with a consonant. Keep the e.' } },
 { label: 'soft', title: 'Now <em>changeable</em>.', parts: ['change', 'able'], notes: ['Change has a soft g.', 'Keep the e, so the g stays soft.'], end: 'change + able: changeable.', we: { w: 'noticeable', hint: 'Notice has a soft c. Keep the e.' } }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">A broken pen is ___.</p>',
 opts: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'usless' }, { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'useless' } ], right: 1, c: 'useles',
 why: 'Less starts with a consonant, so keep the e. <b>useless</b>.', pay: 'Gavriel kept the e!', hint: 'Less starts with a consonant.' },
we3: { w: 'manageable', hint: 'It is manage, then able.' },
par: { who: 'Moishy', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 text: 'Zeidy and I were bakeing cupcakes. I was carful with the hot tray. Zeidy was smileing the whole time. The kitchen was a lovly mess. I am hopeing to bake again. The smell was very noticable.',
 fix: [['bakeing', 'baking'], ['carful', 'careful'], ['smileing', 'smiling'], ['lovly', 'lovely'], ['hopeing', 'hoping'], ['noticable', 'noticeable']] },
oops: { say: 'Yoni spelled writing as writeing. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'He is <b>writeing</b> a letter to Zeidy.', opts: ['Ing starts with a vowel, so drop the e.', 'Keep the e before ing.', 'Double the t: writting.'], right: 0, n: 'e',
 why: 'write, drop the e, + ing: <b>writing</b>.', pay: 'The e drops!', w: 'writing' },
done: { say: 'I can drop the e or keep it!', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall', home: 'Find something breakable at home. Spell careful and noticeable.' }
});
