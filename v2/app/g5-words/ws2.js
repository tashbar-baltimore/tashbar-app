/* v2/app/g5-words/ws2.js: Grade 5 Word Study, Unit 2 (Long vowels). Code WS.G5.U02.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 2: her skill and all 20 words (paste bride shave spice greed plead greet heap paid coach theme type oak growth yolk folks aim prey tow grind); review tenth damp stuff decay.
   New rule: each long vowel has a few spellings. Long a: a_e, ai, ey (prey). Long e: ee, ea, e_e. Long i: i_e, y_e (type), i before nd (grind).
   Long o: oa, ow, o before lk or ld (yolk, folks). Builds on: Unit 1. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws2', skill: 'I can spell long vowels in many ways.', builds: 'Unit 1: short vowels; Level 4 Units 2-5: long vowels', teams: 'ai|ey|ee|ea|oa|ow|ch|th|nd|lk',
scene: { pic: '/pics/ws4-sc-mail-cubbies.webp', alt: 'A yeshiva office: a rebbe with envelopes and a boy by six empty mail cubbies with blank brass plates',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each long-vowel pile goes into its own cubby; he spells each word on the two empty cubbies; a piece is added with each first-try right answer */
 places: [{ x: 50.5, y: 22, w: 17, h: 22 }, { x: 69.5, y: 22, w: 17, h: 22 }, { x: 88, y: 22, w: 17, h: 22 }, { x: 88, y: 50, w: 17, h: 22 }],
 at: { x: 60, y: 50, w: 36 },
 grows: { pieces: ['/pics/ws-w-oak.webp', '/pics/ws-w-yolk.webp'], size: 7, n: 8, path: [[34,92],[58,92],0] } },
say: { rough: 'r · ou · gh (ou says short u, gh says /f/)', eight: 'eigh · t (eigh says long a)', great: 'g · r · ea · t (ea says long a)', prey: 'p · r · ey (ey says long a)', type: 't · y · p + silent e (y says long i)', grind: 'g · r · i · nd (i is long before nd)', yolk: 'y · o · lk (l is silent; o is long)', folks: 'f · o · lk · s (l is silent; o is long)',
 theme: 'th · e · m + silent e', paste: 'p · a · s · t + silent e', growth: 'g · r · ow · th (grow + th)', tenth: 't · e · n · th', decay: 'de · cay' },
groups: [
 { blank: 'ai|ey|a', bin: 'long a', tap: 'a long a sound', words: ['paste', 'shave', 'paid', 'aim', 'prey'] },
 { blank: 'ee|ea|e', bin: 'long e', tap: 'a long e sound', words: ['greed', 'plead', 'greet', 'heap', 'theme'] },
 { blank: 'i|y', bin: 'long i', tap: 'a long i sound', words: ['bride', 'spice', 'type', 'grind'] },
 { blank: 'oa|ow|o', bin: 'long o', tap: 'a long o sound', words: ['coach', 'oak', 'growth', 'yolk', 'folks', 'tow'] }
],
SENT: {
 paste: 'Mix flour and water to make ___.', shave: 'Zeidy does not ___ his beard.', paid: 'Abba ___ for the groceries.', aim: 'Take ___ and throw the ball.', prey: 'The hawk caught its ___.',
 greed: '___ means always wanting more.', plead: 'I will ___ with my brother to share.', greet: 'We ___ guests with a smile.', heap: 'A ___ of leaves sat in the yard.', theme: 'The ___ of the story is kindness.',
 bride: 'The ___ walked to the chuppah.', spice: 'Cinnamon is a sweet ___.', type: 'I can ___ fast on the computer.', grind: 'We ___ the coffee beans.',
 coach: 'Our ___ blew the whistle.', oak: 'An acorn grows into an ___ tree.', growth: 'The plant’s ___ was fast.', yolk: 'The egg ___ is yellow.', folks: 'Our ___ came to the play.', tow: 'The truck will ___ our car.'
},
CLUE: { greed: 'wanting too much', plead: 'to beg', prey: 'an animal hunted for food', yolk: 'the yellow part of an egg', tow: 'to pull with a rope or chain', theme: 'the main idea' },
RHY: [ ['soak', ['oak', 'yolk'], ['sock', 'prey']], ['sweet', ['greet', 'heat'], ['sweat', 'grind']], ['tray', ['prey', 'stay'], ['tree', 'coach']], ['wave', ['shave', 'brave'], ['wove', 'heap']], ['find', ['grind', 'kind'], ['fund', 'paid']] ],
warm: [ ['rough', 'The bark is rough.'], ['guess', 'Guess the number.'] ],
review: [ ['stuff', 'Put your stuff away.'], ['decay', 'Brush so your teeth don’t decay.'] ],
heart: [ ['great', 'What a great day!'], ['ocean', 'The ocean is deep.'], ['sure', 'Are you sure?'] ],
sortSay: 'Sort by the long vowel sound.', sortHint: 'Say it. Which vowel says its name?',
hook: { label: 'Breakfast', title: 'Long vowels, many ways.', pic: '/pics/boiled-egg-cut-in-half-shell.webp', alt: 'Two whole eggs and one boiled egg cut in half',
 pair: [ { text: 'The egg <b>yolk</b> is yellow.', pic: '/pics/ws-w-yolk.webp', alt: 'A fried egg, the yellow yolk clear' },
         { text: 'We rode in a <b>sleigh</b>.', pic: '/pics/ws-w-sleigh.webp', alt: 'A wooden sleigh on snow, no rider' } ],
 point: 'Yolk says long o with just o. Sleigh says long a with eigh. Long vowels have many spellings.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The hawk caught its ___.</p>', opts: ['pray', 'prey'], right: 1, n: 'prey',
 why: 'An animal hunted is <b>prey</b>, with ey. Pray is what we do in shul.', pay: 'The team ey says long a!' },
teach: [
 { label: 'ai', title: 'Watch me spell <em>paid</em>.', we: { w: 'aim', hint: 'ai, like paid.' }, parts: ['p', 'ai', 'd'], notes: ['/p/. Write <b>p</b>.', 'Long a in the middle. Here it is <b>ai</b>.', '/d/. Write <b>d</b>.'], end: 'Spell it p, ai, d: paid. Not payed! (Paste and great are other ways.)' },
 { label: 'y_e', title: 'Now <em>type</em>.', parts: ['t', 'y', 'p', 'e'], notes: ['/t/. Write <b>t</b>.', 'Long i. Here it is <b>y</b>.', '/p/. Write <b>p</b>.', 'Silent <b>e</b> makes y say long i.'], end: 'Type: y acts like i.', we: { w: 'style', hint: 'Long i is y, then a silent e, like type.' } },
 { label: 'olk', title: 'Now <em>folks</em>.', we: { w: 'yolk', hint: 'Silent l, like folks.' }, parts: ['f', 'o', 'l', 'k', 's'], notes: ['/f/. Write <b>f</b>.', 'Long o. Just <b>o</b>.', 'A silent <b>l</b>!', '/k/. Write <b>k</b>.', 'Write <b>s</b>.'], end: 'Folks, like yolk: silent l.' }
],
who: { kind: 'who', say: 'How do you spell "growth"? Who’s right?', show: '<p class="spsent">The plant’s ___ was fast.</p>',
 opts: [ { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'growth' }, { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'groath' } ], right: 0, c: 'grouth',
 why: 'Growth comes from grow: grow + th.', pay: 'Avi kept grow!', hint: 'What word is inside it?' },
we3: { w: 'greet', hint: 'Spell it: g, r, ee, t.' },
par: { who: 'Eli', pic: '/pics/boiled-egg-cut-in-half-shell.webp', alt: 'A boiled egg cut in half',
 text: 'At breakfast I ate an egg. The yoke was bright. I added some spise. My coche says eggs help growth. I payed for my own juice. Then I went to greit my friends. My folkes waved goodbye.',
 fix: [['yoke', 'yolk'], ['spise', 'spice'], ['coche', 'coach'], ['payed', 'paid'], ['greit', 'greet'], ['folkes', 'folks']] },
oops: { say: 'Shmuli spelled grind as grynd. Why is it wrong?', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli',
 wrote: 'We <b>grynd</b> the coffee beans.', opts: ['Before nd, long i is just i.', 'Grind has a silent e.', 'Grind has igh.'], right: 0, n: 'ind',
 why: 'Like kind and find: <b>grind</b>.', pay: 'It is i before nd!', w: 'grind' },
done: { say: 'I can spell long vowels!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
