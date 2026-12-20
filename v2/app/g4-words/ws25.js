/* v2/app/g4-words/ws25.js: Grade 4 Word Study, Unit 25 (Consonant + le syllables). Code WS.G4.U25.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 25: her skill and words (pebble trouble cuddle marble freckle).
   Added (same pattern, until the full list is in): bubble, puddle, apple, candle, tickle, table. Our own sentences.
   New rule: a final -ble, -dle, -ple, -kle syllable takes the consonant before it: peb · ble, ta · ble. After one short vowel, double
   the consonant (pebble, puddle) or use ck (freckle). After a long vowel, a team or two consonants, don’t (table, trouble, marble, candle).
   Builds on: Unit 21 (closed syllables). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws25', skill: 'I can spell words that end in le.', builds: 'Unit 21: closed syllables', teams: 'ble|dle|ple|kle|ck|ou|ar',
say: { pickle: 'pick · le', doctor: 'doc · tor', dollar: 'dol · lar', trainer: 'train · er', visit: 'vis · it', little: 'lit · tle', purple: 'pur · ple', people: 'peo · ple (a heart word)', pebble: 'peb · ble', cuddle: 'cud · dle', bubble: 'bub · ble', puddle: 'pud · dle', apple: 'ap · ple',
 trouble: 'trou · ble (ou says short u: learn by look)', marble: 'mar · ble', candle: 'can · dle', freckle: 'freck · le', tickle: 'tick · le', table: 'ta · ble (a says its name)' },
groups: [
 { blank: '([a-z])\\1(?=le$)', bin: 'double letter + le', tap: 'a double letter', words: ['pebble', 'cuddle', 'bubble', 'puddle', 'apple'] },
 { blank: 'ck(?=le$)', bin: 'ck + le', tap: 'ck before le', words: ['freckle', 'tickle', 'pickle'] },
 { blank: '[^aeiou]{1,2}(?=le$)', bin: 'no double, no ck', tap: 'no double and no ck', tapSay: 'Tap words with no double and no ck.', words: ['trouble', 'marble', 'candle', 'table'] }
],
SENT: {
 pickle: 'I want a ___ with my sandwich.',
 pebble: 'I found a smooth ___ by the lake.', cuddle: 'The puppies ___ to stay warm.', bubble: 'Blow a big ___!', puddle: 'Don’t step in the ___.', apple: 'I made a bracha on the ___.',
 trouble: 'We had ___ finding the shul.', marble: 'He rolled a blue ___.', candle: 'Light the Chanukah ___.', freckle: 'He has a ___ on his nose.', tickle: 'Don’t ___ me!', table: 'Set the ___ for Shabbos.'
},
CLUE: { pebble: 'a small, smooth stone', cuddle: 'to hug close', freckle: 'a small brown spot on skin', trouble: 'a problem', marble: 'a small glass ball for a game', puddle: 'a little pool of water' },
RHY: [ ['double', ['bubble', 'trouble'], ['dabble', 'candle']], ['middle', ['fiddle', 'riddle'], ['muddle', 'apple']], ['huddle', ['cuddle', 'puddle'], ['hurdle', 'pebble']], ['handle', ['candle', 'sandal'], ['handy', 'table']], ['pickle', ['tickle', 'nickel'], ['packed', 'marble']] ],
warm: [ ['doctor', 'The doctor checked me.'], ['dollar', 'I gave a dollar.'] ],
review: [ ['trainer', 'The trainer helped me.'], ['visit', 'We visit Bubby.'] ],
heart: [ ['shoe', 'Tie your shoe.'], ['people', 'Many people came.'], ['eye', 'I got dust in my eye.'] ],
/* THE SCENE (WS4): the park after the rain (order WS4-1 #25). Each word lands in the puddle of what comes before le; he writes each word in the sky. */
scene: { pic: '/pics/ws4-sc-rainy-park.webp', alt: 'Two boys in rain boots jump over puddles in the park after the rain',
 places: [ { x: 16, y: 84, w: 22, h: 22 }, { x: 41, y: 84, w: 22, h: 22 }, { x: 66, y: 84, w: 22, h: 22 } ],
 at: { x: 50, y: 40, w: 48 },
 grows: { pieces: ['/pics/ws-w-bubble.webp', '/pics/ws-w-apple.webp', '/pics/ws-w-pickle.webp', '/pics/ws-w-marble.webp'], size: 7, n: 8, path: [[5,62],[30,62],0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word in its puddle.', sortHint: 'Short vowel, one sound before le? Most words double it or use ck.',
hook: { label: 'After the rain', title: 'Words that end in le.', pic: '/pics/ws4-sc-rainy-park.webp', alt: 'Two boys in rain boots jump over puddles in the park after the rain',
 pair: [ { text: 'Moshe rolled a <b>marble</b>.', pic: '/pics/ws-w-marble.webp', alt: 'A few glass marbles' },
         { text: 'He blew a big <b>bubble</b>.', pic: '/pics/ws-w-bubble.webp', alt: 'A few shiny soap bubbles' } ],
 point: 'Mar · ble: the r closes the first part. Bub · ble: the short u needs a second b.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Don’t step in the ___.</p>', opts: ['pudle', 'puddle'], right: 1, n: 'puddle',
 why: 'Short u, then one /d/ sound: double it. <b>Puddle</b>.', pay: 'Short u: double the d!' },
teach: [
 { label: 'double', title: 'Watch me spell <em>pebble</em>.', parts: ['peb', 'ble'], notes: ['First part: <b>peb</b>. Short e, closed by b.', 'Last part: <b>ble</b>. It takes its own b.'], end: 'peb · ble: two b’s.', we: { w: 'bubble', hint: 'bub, then ble. Two b’s.' } },
 { label: 'ckle', title: 'Now <em>freckle</em>.', parts: ['freck', 'le'], notes: ['First part: <b>freck</b>. Short e, then /k/ is <b>ck</b>.', 'Then <b>le</b>.'], end: 'freck · le: freckle.', we: { w: 'tickle', hint: 'tick, then le.' } },
 { label: 'no double', title: 'Now <em>table</em>.', parts: ['ta', 'ble'], notes: ['First part: <b>ta</b>. It ends with a, so a says its name.', 'Last part: <b>ble</b>. No double!'], end: 'ta · ble: one b.', we: { w: 'candle', hint: 'can, then dle. No double.' } },
 { label: 'two vowels', title: 'Now <em>trouble</em>.', parts: ['trou', 'ble'], notes: ['First part: <b>trou</b>. Two vowels, o and u, make the sound.', 'Two vowels before? No double: <b>ble</b>.'], end: 'trou · ble: one b.', we: { w: 'marble', hint: 'mar, then ble. No double.' } }
],
who: { kind: 'who', say: 'How do you spell "candle"? Who’s right?', show: '<p class="spsent">Light the Chanukah ___.</p>',
 opts: [ { name: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', say: 'canddle' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp', say: 'candle' } ], right: 1, c: 'candel',
 why: 'can · dle: n and d are two sounds. No double: <b>candle</b>.', pay: 'Binyamin didn’t double!', hint: 'How many sounds before le?' },
we3: { w: 'bubble', hint: 'Spell it: bub, then ble.' },
par: { who: 'Yehuda', pic: '/pics/ws4-sc-rainy-park.webp', alt: 'Puddles in the park',
 text: 'We played with a marbel at recess. It rolled into a pudle. Then it hit a peble. My friend has a frekle on his nose. We had no truble at all. Later we sat at the tabel for lunch.',
 fix: [['marbel', 'marble'], ['pudle', 'puddle'], ['peble', 'pebble'], ['frekle', 'freckle'], ['truble', 'trouble'], ['tabel', 'table']] },
oops: { say: 'Yehuda spelled cuddle as cudle. Why is it wrong?', pic: '/pics/core-c45-cast-yehuda.webp', alt: 'Yehuda',
 wrote: 'The puppies <b>cudle</b> to stay warm.', opts: ['Short u and one /d/ sound: double the d.', 'Cuddle ends with el.', 'Cuddle has a long u.'], right: 0, n: 'dd',
 why: 'cud · dle: two d’s. <b>Cuddle</b>.', pay: 'Double the d!', w: 'cuddle' },
done: { say: 'I can spell words that end in le!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
