/* v2/app/g4-words/ws1.js: Grade 4 Word Study, Unit 1 (Short vowels). Code WS.G4.U01.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 1: her skill and word list (flat left mill blot bluff cash shelf hint odd crunch band
   wealth plot sum build bell grim dock plum gym). Added (same pattern): none. Our own sentences (PLAN.md section 4).
   New rule for Grade 4: a short vowel sound is not always one letter: y says short i (gym), ui says short i (build), ea says short e (wealth).
   Builds on: Grade 2 Units 1-2 (short vowels). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws1', skill: 'I can spell short vowels, even tricky ones.', builds: 'Level 2 Units 1-2: short vowels', teams: 'ea|ui',
groups: [
 { blank: 'ea|[ae]', bin: 'short a, e', tap: 'short a or e', words: ['flat', 'cash', 'band', 'shelf', 'left', 'bell', 'wealth', 'bread'] },
 { blank: 'ui|[iy]', bin: 'short i', tap: 'short i', words: ['mill', 'hint', 'grim', 'gym', 'build'] },
 { blank: '[ou]', bin: 'short o, u', tap: 'short o or u', words: ['blot', 'odd', 'dock', 'plot', 'bluff', 'crunch', 'plum', 'sum'] }
],
SENT: {
 flat: 'The tire is ___, so we need air.', cash: 'Abba paid in ___ at the store.', band: 'A rubber ___ holds the cards.', shelf: 'Put the sefer back on the ___.',
 left: 'Turn ___ at the shul.', bell: 'The ___ rang for recess.', wealth: 'Torah is worth more than all the ___ in the world.', bread: 'Ima baked ___ for Shabbos.',
 mill: 'The old ___ ground the wheat into flour.', hint: 'Give me a ___, not the answer.', grim: 'Our team looked ___ after we lost.',
 gym: 'We play ball in the ___.', build: 'Let’s ___ a sukkah in the yard.',
 blot: 'Ink made a ___ on my page.', odd: 'Seven is an ___ number.', dock: 'The boat is tied to the ___.', plot: 'The ___ of the story was exciting.',
 bluff: 'We stood on a high ___ over the sea.', crunch: 'I like the ___ of a fresh apple.', plum: 'Shmuli ate a sweet purple ___.', sum: 'The ___ of 4 and 5 is 9.'
},
CLUE: { wealth: 'a lot of money or riches', grim: 'very serious and sad', odd: 'strange, or a number like 3, 5, 7', dock: 'a place where boats tie up',
 bluff: 'a high, steep bank or cliff', sum: 'the answer when you add', hint: 'a small clue', mill: 'a building where grain is ground' },
RHY: [ ['spell', ['bell', 'shell'], ['bill', 'band']], ['hand', ['band', 'sand'], ['bend', 'blot']], ['lock', ['dock', 'sock'], ['duck', 'left']],
 ['drum', ['plum', 'sum'], ['plot', 'gym']], ['dash', ['cash', 'crash'], ['dish', 'hint']] ],
warm: [ ['spring', 'Flowers grow in the spring.'], ['catch', 'Catch the ball.'] ],
review: [ ['black', 'The night was black.'], ['stuck', 'The door is stuck.'] ],
heart: [ ['friend', 'Chaim is my friend.'], ['said', 'Rebbi said to sit.'], ['again', 'Read it again.'] ],
/* THE SCENE (WS4, order WS4-1 #1, arrived 2026-12-21): the shul library in Elul. He puts each word on the shelf of its vowel sound and writes each word on the cabinet under the shelves. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-shul-library.webp', alt: 'A shul library: a boy on a step stool looks up at a tall bookcase with three empty shelves',
 places: [ { x: 52, y: 17, w: 44, h: 15 }, { x: 52, y: 36, w: 44, h: 13 }, { x: 52, y: 55, w: 44, h: 13 } ],
 at: { x: 52, y: 70, w: 34 },
 grows: { pieces: ['/pics/ws-w-shelf.webp', '/pics/ws-w-bell.webp', '/pics/ws-w-mill.webp', '/pics/ws-w-dock.webp', '/pics/ws-w-plum.webp'], size: 7, n: 10, path: [[34, 95], [62, 95], 0] } },
today: 'Hear the short vowel. Spell it.',
guide: '/pics/core-c45-avrumi-guide.webp',
sortSay: 'Put each word on its shelf.', sortHint: 'Say the word. Listen to the vowel sound.',
hook: { label: 'The shul library', title: 'Short i, a new way.', pic: '/pics/ws4-sc-shul-library.webp', alt: 'A shul library with a tall bookcase and three empty shelves',
 pair: [ { text: 'We play ball in the <b>gym</b>.' },
         { text: 'Let’s <b>build</b> a sukkah.' } ],
 point: 'Gym and build both say short i, like pin. Short i can be spelled y or ui.' },
hookb: { kind: 'pick', say: 'Which word has a short i sound?', show: '<p class="spsent">Listen for the i in <b>pin</b>.</p>', opts: ['gym', 'game'], right: 0, n: 'gym',
 why: '<b>Gym</b>: g · y · m. The y says short i, like pin.', pay: 'The letter y can say short i!' },
teach: [
 { label: 'short a', we: { w: 'cash', hint: 'Short a, like flat.' }, title: 'Watch me spell <em>flat</em>.', parts: ['f', 'l', 'a', 't'], notes: ['/f/. Write <b>f</b>.', '/l/. Write <b>l</b>.', 'Short a, like apple. Write <b>a</b>.', '/t/. Write <b>t</b>.'], end: 'One vowel with a letter on each side is often short: flat.' },
 { label: 'y = short i', we: { w: 'build', hint: 'Short i here is two letters: ui.' }, title: 'Now <em>gym</em>.', parts: ['g', 'y', 'm'], notes: ['/j/. Here g says /j/. Write <b>g</b>.', 'Short i. In this word it is spelled <b>y</b>.', '/m/. Write <b>m</b>.'], end: 'The letter y can say short i: gym.' },
 { label: 'ea = short e', we: { w: 'bread', hint: 'Short e here is ea, like wealth.' }, title: 'Now <em>wealth</em>.', parts: ['w', 'ea', 'l', 'th'], notes: ['/w/. Write <b>w</b>.', 'Short e. In this word it is spelled <b>ea</b>.', '/l/. Write <b>l</b>.', '/th/. Two letters, one sound. Write <b>th</b>.'], end: 'The team ea can say short e: wealth, like head and bread.' }
],
who: { kind: 'who', say: 'How do you spell "build"? Who’s right?', show: '<p class="spsent">Let’s ___ a sukkah in the yard.</p>',
 opts: [ { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'bild' }, { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'build' } ], right: 1, c: 'biuld',
 why: 'Build has a tricky short i: <b>ui</b>. Spell it b · ui · l · d: <b>build</b>.', pay: 'Avrumi knew the ui!', hint: 'This short i hides in two letters.' },
we3: { w: 'shelf', hint: 'Spell it: sh, then short e, then l and f.' },
par: { who: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', alt: 'Tzvi Hirsch',
 text: 'Our class wants to bild a new shelf for the seforim. Rebbi gave us a hent. Measure first! Moshe left a big blott of ink on the plan. We counted the summ of all the boards. Then the bel rang, and we went to the jim.',
 fix: [['bild', 'build'], ['hent', 'hint'], ['blott', 'blot'], ['summ', 'sum'], ['bel', 'bell'], ['jim', 'gym']] },
oops: { say: 'Binyamin spelled wealth as welth. Why is it wrong?', pic: '/pics/core-c45-cast-binyamin.webp', alt: 'Binyamin',
 wrote: 'Torah is worth more than all the <b>welth</b> in the world.', opts: ['In wealth, short e is spelled ea.', 'He needs a silent e at the end.', 'wealth has two l’s.'], right: 0, n: 'ea',
 why: 'Short e in this word is <b>ea</b>, like head: <b>wealth</b>.', pay: 'The team ea can say short e!', w: 'wealth' },
done: { say: 'I can spell tricky short vowels!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one. Which ones have a tricky short sound?' }
});
