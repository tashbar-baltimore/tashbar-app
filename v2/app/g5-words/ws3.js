/* v2/app/g5-words/ws3.js: Grade 5 Word Study, Unit 3 (/ū/ as in you, /ŭ/ as in book, /ü/ as in moon). Code WS.G5.U03.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 3: her skill and all 20 words (tuna duty lose few doom bamboo soothe crooks hoof hooks booth handbook prove mute amuse plume hue view bruise union); review theme coach bride accuse.
   New rule: /yoo/ (you) is u_e, ew, ue, iew or u (mute, few, hue, view, union). /oo/ (moon) is oo, u, u_e, ui, o (doom, tuna, plume, bruise, prove); after t, d, l and r, u usually says /oo/. Which one is learned by look.
   /ŭ/ (book) is oo (hooks). hoof is sorted with book (the way most of our boys say it). Builds on: Grade 4 Unit 18. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws3', skill: 'I can spell the sounds in you, moon and book.', builds: 'Level 4 Unit 18: the oo sounds in moon and book', teams: 'oo|ew|ue|iew|ui|th|ion|ook',
scene: { pic: '/pics/ws1-scene-sukkah.webp', alt: 'A sukkah with a leafy roof, a blank board at the front and three blank hanging cards',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: the three piles hang on the three cards (you, moon, book); he spells each word on the big board; a piece is added with each first-try right answer */
 places: [{ x: 34, y: 43, w: 17, h: 14 }, { x: 52, y: 43, w: 17, h: 14 }, { x: 71, y: 43, w: 17, h: 14 }],
 at: { x: 50, y: 19, w: 50 },
 grows: { pieces: ['/pics/ws-w-bamboo.webp', '/pics/ws-w-hoof.webp', '/pics/ws-w-tuna.webp'], size: 7, n: 8, path: [[22,6],[78,6],0] } },
say: { beautiful: 'beau · ti · ful', shoe: 'sh · oe (oe says /oo/)', two: 't · w · o (w is silent; o says /oo/)', yolk: 'y · o · lk (l is silent)', type: 't · y · p + silent e (y says long i)', few: 'f · ew (says /yoo/)', mute: 'm · u · t + silent e (u says /yoo/)', amuse: 'a · muse (u says /yoo/, s says /z/)', hue: 'h · ue (says /yoo/)', view: 'v · iew (says /yoo/)', union: 'u · nion (u says /yoo/)',
 tuna: 'tu · na (u says /oo/)', duty: 'du · ty (u says /oo/)', lose: 'l · o · s · e (o says /oo/, s says /z/)', prove: 'p · r · o · v · e (o says /oo/)', plume: 'p · l · u · m + silent e (u says /oo/)', bruise: 'b · r · ui · s · e (ui says /oo/, s says /z/)',
 soothe: 's · oo · th · e', bamboo: 'bam · boo', handbook: 'hand + book', crooks: 'c · r · oo · k · s (oo as in book)', hooks: 'h · oo · k · s (oo as in book)', hoof: 'h · oo · f',
 accuse: 'ac · cuse (u says /yoo/)', theme: 'th · e · m + silent e' },
groups: [
 { blank: 'iew|ew|ue|u', bin: '/yoo/ as in you', tap: '/yoo/, as in you', words: ['few', 'mute', 'amuse', 'hue', 'view', 'union'] },
 { blank: 'oo|ui|u|o', bin: '/oo/ as in moon', tap: '/oo/, as in moon', words: ['tuna', 'duty', 'lose', 'doom', 'bamboo', 'soothe', 'booth', 'prove', 'plume', 'bruise'] },
 { blank: 'oo', bin: 'oo as in book', tap: 'oo as in book', tapSay: 'Tap words with oo as in book.', words: ['crooks', 'hooks', 'handbook'] }
],
SENT: {
 few: 'Only a ___ boys were late.', mute: 'Press ___ to turn off the sound.', amuse: 'The clown tried to ___ the children.', hue: 'The sky had a pink ___.', view: 'We had a great ___ from the hill.', union: 'The fifty states form a ___.',
 tuna: 'I had a ___ sandwich for lunch.', duty: 'It is our ___ to help others.', lose: 'Don’t ___ your gloves.', doom: 'The old ship sailed to its ___.', bamboo: 'A panda eats ___.', soothe: 'Ima sang to ___ the baby.', booth: 'We bought tickets at the ___.', prove: 'Can you ___ your answer?', plume: 'A ___ of smoke rose from the chimney.', bruise: 'I got a ___ on my knee.',
 crooks: 'The police caught the ___.', hooks: 'Hang your coats on the ___.', handbook: 'Read the school ___ for the rules.', hoof: 'The horse hurt its ___.'
},
CLUE: { mute: 'with no sound', hue: 'a color or shade', union: 'a joining together', doom: 'a terrible end', plume: 'a tall cloud of smoke, or a feather', crooks: 'people who steal', booth: 'a small stand or room' },
RHY: [ ['new', ['few', 'view'], ['now', 'hooks']], ['room', ['doom', 'plume'], ['roam', 'booth']], ['cooks', ['hooks', 'crooks'], ['cakes', 'duty']], ['move', ['prove', 'groove'], ['mauve', 'few']], ['choose', ['lose', 'bruise'], ['chose', 'mute']] ],
warm: [ ['type', 'I can type fast.'], ['yolk', 'The yolk is yellow.'] ],
review: [ ['coach', 'Our coach blew the whistle.'], ['accuse', 'Don’t accuse him without proof.'] ],
heart: [ ['beautiful', 'What a beautiful view!'], ['shoe', 'Tie your shoe.'], ['two', 'I have two hands.'] ],
sortSay: 'Sort by the vowel sound.', sortHint: 'Say it. You, moon or book?',
hook: { label: 'The moon', title: 'Close, but not the same.', pic: '/pics/astronaut-on-the-moon.webp', alt: 'An astronaut in a white space suit standing on the gray surface of the Moon, 1969',
 pair: [ { text: 'Look at this <b>cube</b>.', pic: '/pics/ws-w-cube.webp', alt: 'A single wooden block cube with plain faces' },
         { text: 'The <b>moon</b> is full.', pic: '/pics/full-moon.jpg', alt: 'The full moon' } ],
 point: 'Cube says /yoo/, as in you. Moon says /oo/. Listen: they are not the same sound.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">I got a ___ on my knee.</p>', opts: ['bruise', 'broose'], right: 0, n: 'bruise',
 why: '/oo/ here is <b>ui</b>, like fruit: <b>bruise</b>.', pay: 'It is ui, like fruit!' },
teach: [
 { label: '/yoo/', title: 'Watch me spell <em>view</em>.', parts: ['v', 'iew'], notes: ['/v/. Write <b>v</b>.', '/yoo/. Here it is <b>iew</b>. Rare, but learn it!'], end: 'It is v, then iew: view, like review.', we: { w: 'review', hint: 'iew, like view.' } },
 { label: '/oo/', title: 'Now <em>prove</em>.', we: { w: 'lose', hint: 'Just o, like prove.' }, parts: ['p', 'r', 'o', 'v', 'e'], notes: ['/p/. Write <b>p</b>.', '/r/. Write <b>r</b>.', '/oo/. Here it is just <b>o</b>, like move.', '/v/. Write <b>v</b>.', 'No English word ends in v. Add <b>e</b>.'], end: 'Prove, like move.' },
 { label: 'book', title: 'Now <em>handbook</em>.', parts: ['hand', 'book'], notes: ['First word: <b>hand</b>.', 'Second word: <b>book</b>. It is oo, as in book.'], end: 'hand + book: handbook.' }
],
who: { kind: 'who', say: 'How do you spell "duty"? Who’s right?', show: '<p class="spsent">It is our ___ to help others.</p>',
 opts: [ { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'dooty' }, { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'duty' } ], right: 1, c: 'doty',
 why: 'du · ty: an open syllable. After d, u says /oo/: <b>duty</b>.', pay: 'Dovid kept it open!', hint: 'Clap it: du-ty.' },
we3: { w: 'booth', hint: 'Spell it: b, oo, th.' },
par: { who: 'Avi', pic: '/pics/astronaut-on-the-moon.webp', alt: 'An astronaut on the moon',
 text: 'We read about the first trip to the moon. Only a fue men went. The vue of Earth was amazing. Their duety was to collect rocks. They did not loose their tools. They had to proove they were there. The Earth had a blue hew.',
 fix: [['fue', 'few'], ['vue', 'view'], ['duety', 'duty'], ['loose', 'lose'], ['proove', 'prove'], ['hew', 'hue']] },
oops: { say: 'Naftali spelled lose as loose. Why is it wrong?', pic: '/pics/core-f-cast-naftali.webp', alt: 'Naftali',
 wrote: 'Don’t <b>loose</b> your gloves.', opts: ['To miss something is lose, with one o.', 'Lose has a long o.', 'Lose ends with z.'], right: 0, n: 'lose',
 why: 'Loose means not tight. To miss something: <b>lose</b>.', pay: 'One o!', w: 'lose' },
done: { say: 'I can spell you, moon and book sounds!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
