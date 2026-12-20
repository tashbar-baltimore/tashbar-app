/* v2/app/g6-words/ws11.js: Level 6 Word Study, Unit 11 (suffixes ous, ious, eous: full of). Code WS.G6.U11.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 10 (con, com, col and cor).
   New rule: ous means full of. Most words add ous (fame drops its e: famous). Hear ee before us? Write ious (serious, curious; vary changes y to i: various).
   After a soft g, keep the e: courage + ous = courageous.
   The sort hides the ending: he hears fam? and picks ous, ious or eous. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 places: [ { x: 60, y: 5, w: 15, h: 12, top: true }, { x: 76, y: 5, w: 15, h: 12, top: true }, { x: 91, y: 5, w: 15, h: 12, top: true } ],
 at: { x: 47, y: 30, w: 18 },
 grows: { pieces: ['/pics/ws6-cut-paper.webp'], size: 6, n: 12, path: [[8,94],[60,94],0] } },
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g6-ws11', skill: 'I can spell words with ous, ious and eous.', builds: 'Unit 10: con, com, col and cor', teams: 'ous|ious|eous|cious',
say: { famous: 'fam + ous (fame drops its e)', nervous: 'nerv + ous', dangerous: 'dan + ger + ous', enormous: 'e + nor + mous', generous: 'gen + er + ous', joyous: 'joy + ous',
 curious: 'cur + i + ous', furious: 'fur + i + ous', obvious: 'ob + vi + ous', various: 'var + i + ous', serious: 'ser + i + ous', previous: 'pre + vi + ous',
 gorgeous: 'gor + geous (soft g)', courageous: 'cour + age + ous (keep the e)', outrageous: 'out + rage + ous (keep the e)',
 international: 'inter + nation + al', semicolon: 'semi + colon', community: 'com + mun + i + ty', correct: 'cor + rect' },
groups: [
 { blank: 'ous$', bin: 'ous', tap: 'just ous', tapSay: 'Tap the words spelled with just ous.', words: ['famous', 'nervous', 'dangerous', 'enormous', 'generous', 'joyous'] },
 { blank: 'ious$', bin: 'ious', tap: 'ious', tapSay: 'Tap the words spelled with ious.', words: ['curious', 'furious', 'obvious', 'various', 'serious', 'previous'] },
 { blank: 'eous$', bin: 'eous', tap: 'eous', tapSay: 'Tap the words spelled with eous.', words: ['gorgeous', 'courageous', 'outrageous'] }
],
SENT: {
 famous: 'Rashi is a ___ teacher of Torah.', nervous: 'I felt ___ before the big test.', dangerous: 'It is ___ to play near the road.', enormous: 'An elephant is an ___ animal.', generous: 'Our ___ neighbor gave us a whole cake.', joyous: 'Purim is a ___ day.',
 curious: 'The ___ boy asked many questions.', furious: 'The coach was ___ about the late bus.', obvious: 'The answer was easy and ___.', various: 'The store sells ___ kinds of fruit.', serious: 'A broken arm is a ___ injury.', previous: 'We read that on the ___ page.',
 gorgeous: 'The sunset was ___ tonight.', courageous: 'The ___ firefighter ran into the house.', outrageous: 'Ten dollars for one apple is ___!'
},
CLUE: { enormous: 'very, very big', previous: 'the one that came before', courageous: 'very brave', generous: 'happy to give and share', curious: 'wanting to know more', various: 'many different kinds' },
RHY: [ ['outrageous', ['courageous', 'contagious'], ['gorgeous', 'curious']], ['danger', ['stranger', 'ranger'], ['dinner', 'dangerous']], ['joy', ['boy', 'toy'], ['joyous', 'jay']] ],
warm: [ ['international', 'We met kids from many lands at an international fair.'], ['semicolon', 'A semicolon joins two sentences.'] ],
review: [ ['community', 'Our community helps every family.'], ['correct', 'Circle the correct answer.'] ],
heart: [ ['rhythm', 'Clap to the rhythm of the song.'], ['separate', 'Keep the eggs separate.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Is it ous, ious or eous?',
hook: { label: 'Full of', title: 'Ous means full of.', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 pair: [ { text: 'The mountain is <b>enormous</b>.', pic: '/pics/alaska-snowy-mountain-forest.webp', alt: 'A huge snowy mountain above a green forest and a lake' },
         { text: 'The challah looks <b>gorgeous</b>.', pic: '/pics/challah-on-shabbos-tray.webp', alt: 'A big braided challah on a silver challah tray' } ],
 point: 'Ous means full of. Hear ee before us? Write ious. After a soft g, keep the e.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ firefighter ran into the house.</p>', opts: ['couragous', 'courageous'], right: 1, n: 'courageous',
 why: 'courage + ous: keep the e. <b>courageous</b>.', pay: 'courageous!' },
teach: [
 { label: 'ous', title: 'Watch me spell <em>famous</em>.', parts: ['fam', 'ous'], notes: ['Fame drops its e.', 'Then add <b>ous</b>.'], end: 'fam + ous: famous.' },
 { label: 'ious', title: 'Now <em>serious</em>.', parts: ['ser', 'i', 'ous'], notes: ['Say it: seer-ee-us.', 'Hear ee? Write <b>i</b>.', 'Then add <b>ous</b>.'], end: 'ser + i + ous: serious.' },
 { label: 'eous', title: 'Now <em>courageous</em>.', parts: ['courage', 'ous'], notes: ['Courage ends in ge: a soft g.', 'Keep the e. Then add <b>ous</b>.'], end: 'courage + ous: courageous.' }
],
who: { kind: 'who', say: 'How do you spell "curious"? Who’s right?', show: '<p class="spsent">The ___ boy asked many questions.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'curius' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'curious' } ], right: 1, c: 'cureous',
 why: 'cur + i + ous: hear the ee? Write ious. <b>curious</b>.', pay: 'Benny heard the ee!', hint: 'Hear ee before us? Write ious.' },
we3: { w: 'outrageous', hint: 'It is out, then rage, then ous.' },
par: { who: 'Mendy', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques',
 text: 'Bubby baked a challah for Shabbos. It was enormus! My curius brother asked how she did it. She was generus and showed us every step. It was a serius job, but a joyus one. Next week we will bake a gorgous cake.',
 fix: [['enormus', 'enormous'], ['curius', 'curious'], ['generus', 'generous'], ['serius', 'serious'], ['joyus', 'joyous'], ['gorgous', 'gorgeous']] },
oops: { say: 'Akiva spelled various as varyous. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'The store sells <b>varyous</b> kinds of fruit.', opts: ['Vary changes its y to i: various.', 'Various starts with w.', 'Various ends in ess.'], right: 0, n: 'i',
 why: 'var + i + ous: <b>various</b>.', pay: 'The y turns to i!', w: 'various' },
done: { say: 'I can spell ous, ious and eous words!', pic: '/pics/ws6-sc-courthouse.webp', alt: 'The courthouse steps: the five boys and a rabbi by three blank bronze plaques', home: 'Find something enormous at home. Spell enormous and curious.' }
});
