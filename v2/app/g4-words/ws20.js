/* v2/app/g4-words/ws20.js: Grade 4 Word Study, Unit 20 (Variant vowel /ô/). Code WS.G4.U20.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 20: her skill and words (caught straw halt stalk cough laws awe talking small fought).
   Added (same pattern, until the full list is in): draw, taught. Our own sentences.
   New rule: /ô/ (as in saw) is spelled aw (straw), au or augh (caught), ough (fought), or a before l (small, halt; in talk and stalk the l is silent).
   Builds on: Unit 19. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws20', skill: 'I can spell aw, augh, ough and al.', builds: 'Unit 19: oi, oy, ou and ow', teams: 'augh|ough|aw|al|ll|ng|st|lk',
say: { awe: 'aw + e (a silent e at the end)', caught: 'c · augh (says /aw/) · t', taught: 't · augh (says /aw/) · t', fought: 'f · ough (says /aw/) · t', cough: 'c · ough (says /awf/)',
 stalk: 's · t · al (the l is silent) · k', talking: 't · al (the l is silent) · k · ing', halt: 'h · al · t', small: 's · m · all' },
groups: [
 { blank: 'aw', bin: 'aw', tap: 'aw', words: ['straw', 'laws', 'awe', 'draw'] },
 { blank: 'augh|ough', bin: 'augh, ough', tap: 'augh or ough', words: ['caught', 'taught', 'fought', 'cough'] },
 { blank: 'a(?=l)', bin: 'a before l', tap: 'a before l', words: ['halt', 'stalk', 'talking', 'small'] }
],
SENT: {
 straw: 'Drink your juice with a ___.', laws: 'The Torah has many ___.', awe: 'We looked at the mountains in ___.', draw: 'Can you ___ a map?',
 caught: 'Eli ___ the ball!', taught: 'The rebbi ___ us a new Mishnah.', fought: 'The two kings ___ a long war.', cough: 'Cover your mouth when you ___.',
 halt: 'The bus came to a ___.', stalk: 'A corn ___ grows tall.', talking: 'No ___ during davening.', small: 'A mouse is very ___.'
},
CLUE: { halt: 'a stop', stalk: 'the stem of a plant', awe: 'a feeling of wonder', fought: 'had a fight (past)', laws: 'rules', cough: 'to push air out of your throat' },
RHY: [ ['saw', ['straw', 'draw'], ['say', 'halt']], ['ball', ['small', 'tall'], ['bell', 'cough']], ['taught', ['caught', 'fought'], ['tight', 'small']], ['walk', ['stalk', 'talk'], ['wake', 'draw']], ['salt', ['halt', 'malt'], ['silt', 'awe']] ],
warm: [ ['destroy', 'Don’t destroy the castle.'], ['crowd', 'A big crowd came.'] ],
review: [ ['carried', 'Abba carried the box.'], ['bridge', 'Walk over the bridge.'] ],
heart: [ ['laugh', 'We laugh at the funny story.'], ['could', 'I could see the moon.'], ['water', 'Drink some water.'] ],
/* THE SCENE (WS4): Rabbi Feldman\u2019s classroom (order WS4-1 #20). Each word goes on its part of the chalkboard; he writes each word on the board. */
scene: { pic: '/pics/ws4-sc-classroom-board.webp', alt: 'Rabbi Feldman writes on a big blank chalkboard; the boys at their desks',
 places: [ { x: 45, y: 22, w: 19, h: 22 }, { x: 66, y: 22, w: 19, h: 22 }, { x: 87, y: 22, w: 19, h: 22 } ],
 at: { x: 66, y: 24, w: 56 },
 grows: { pieces: ['/pics/ws4-cut-chalk.webp', '/pics/ws-w-straw.webp'], size: 7, n: 8, path: [[3,94],[30,94],0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word on the board.', sortHint: 'Tap 🔊. Is it aw, augh, ough, or a with l?',
hook: { label: 'The chalkboard', title: 'Four ways to spell /aw/.', pic: '/pics/ws4-sc-classroom-board.webp', alt: 'Rabbi Feldman writes on a big blank chalkboard; the boys at their desks',
 pair: [ { text: 'Dovid <b>caught</b> the ball.', pic: '/pics/baseball-glove-on-grass.webp', alt: 'A baseball glove holding a ball, lying on the grass' },
         { text: 'Abba cut wood with a <b>saw</b>.', pic: '/pics/hand-saw.webp', alt: 'A hand saw with a wooden handle and a long blade with sharp teeth' } ],
 point: 'Caught and saw both say /aw/. It can be spelled aw, augh, ough, or a before l, as in ball.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Drink your juice with a ___.</p>', opts: ['strau', 'straw'], right: 1, n: 'straw',
 why: 'At the end of a word, /aw/ is <b>aw</b>: <b>straw</b>.', pay: 'It is aw at the end!' },
teach: [
 { label: 'aw', title: 'Watch me spell <em>straw</em>.', parts: ['s', 't', 'r', 'aw'], notes: ['/s/. Write <b>s</b>.', '/t/. Write <b>t</b>.', '/r/. Write <b>r</b>.', '/aw/ at the end. Write <b>aw</b>.'], end: 'At the end: aw. Straw.', we: { w: 'draw', hint: 'At the end: aw.' } },
 { label: 'augh', title: 'Now <em>caught</em>.', parts: ['c', 'augh', 't'], notes: ['/k/. Write <b>c</b>.', '/aw/. Here it is <b>augh</b>. The gh is silent.', '/t/. Write <b>t</b>.'], end: 'c · augh · t: caught, like taught.', we: { w: 'taught', hint: 'augh, like caught.' } },
 { label: 'ough', title: 'Now <em>fought</em>.', parts: ['f', 'ough', 't'], notes: ['/f/. Write <b>f</b>.', '/aw/. Here it is <b>ough</b>. The gh is silent.', '/t/. Write <b>t</b>.'], end: 'f · ough · t: fought, like bought. In cough, ough says /awf/: the gh says /f/.', we: { w: 'cough', hint: 'ough, like fought. But here gh says /f/: cough.' } },
 { label: 'al', title: 'Now <em>talking</em>.', parts: ['t', 'al', 'k', 'ing'], notes: ['/t/. Write <b>t</b>.', '/aw/. Write <b>al</b>. The l is silent!', '/k/. Write <b>k</b>.', 'Add <b>ing</b>.'], end: 'talk + ing: talking.', we: { w: 'small', hint: 'a, then ll.' } }
],
who: { kind: 'who', say: 'How do you spell "fought"? Who’s right?', show: '<p class="spsent">The two kings ___ a long war.</p>',
 opts: [ { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'fawt' }, { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'fought' } ], right: 1, c: 'fougt',
 why: '<b>Fought</b> has ough, like bought and thought.', pay: 'Avrumi used ough!', hint: 'Think of bought.' },
we3: { w: 'small', hint: 'Spell it: s, m, then all.' },
par: { who: 'Binyamin', pic: '/pics/baseball-home-plate-chalk-lines.webp', alt: 'Home plate on a ball field',
 text: 'At the game I cawt the ball. Everyone stood in aw. My rebbi tawt us to play fair. We had a smal snack after. Then I had a bad cof. I could not stop tawking about the game.',
 fix: [['cawt', 'caught'], ['aw', 'awe'], ['tawt', 'taught'], ['smal', 'small'], ['cof', 'cough'], ['tawking', 'talking']] },
oops: { say: 'Tzvi Hirsch spelled draw as drau. Why is it wrong?', pic: '/pics/core-c45-cast-tzvi.webp', alt: 'Tzvi Hirsch',
 wrote: 'Can you <b>drau</b> a map?', opts: ['At the end of a word, /aw/ is aw.', 'Draw has augh.', 'Draw ends with silent e.'], right: 0, n: 'aw',
 why: 'Not au: use aw at the end. <b>Draw</b>, like saw.', pay: 'It is aw at the end!', w: 'draw' },
done: { say: 'I can spell aw, augh, ough and al!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
