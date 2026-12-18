/* v2/app/g6-words/ws11.js: Level 6 Word Study, Unit 11 (suffixes ous, ious, eous: full of). Code WS.G6.U11.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 10 (con, com, col and cor).
   New rule: ous means full of. Most words add ous (fame drops its e: famous). Some add ious (vary: y changes to i: various).
   After a soft g, keep the e: courage + ous = courageous.
   The sort hides the ending: he hears fam? and picks ous, ious or eous. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
id: 'g6-ws11', skill: 'I can spell words with ous, ious and eous.', builds: 'Unit 10: con, com, col and cor', teams: 'ous|ious|eous|cious',
say: { famous: 'fam + ous (fame drops its e)', nervous: 'nerv + ous', dangerous: 'dan + ger + ous', enormous: 'e + nor + mous', generous: 'gen + er + ous', joyous: 'joy + ous',
 curious: 'cur + i + ous', furious: 'fur + i + ous', delicious: 'de + li + cious', various: 'var + i + ous', serious: 'ser + i + ous', previous: 'pre + vi + ous',
 gorgeous: 'gor + geous (soft g)', courageous: 'cour + age + ous (keep the e)', outrageous: 'out + rage + ous (keep the e)', hideous: 'hid + e + ous',
 international: 'inter + nation + al', semicolon: 'semi + colon', community: 'com + mun + i + ty', correct: 'cor + rect' },
groups: [
 { blank: 'ous$', bin: 'ous', tap: 'just ous', tapSay: 'Tap the words spelled with just ous.', words: ['famous', 'nervous', 'dangerous', 'enormous', 'generous', 'joyous'] },
 { blank: 'ious$', bin: 'ious', tap: 'ious', tapSay: 'Tap the words spelled with ious.', words: ['curious', 'furious', 'delicious', 'various', 'serious', 'previous'] },
 { blank: 'eous$', bin: 'eous', tap: 'eous', tapSay: 'Tap the words spelled with eous.', words: ['gorgeous', 'courageous', 'outrageous', 'hideous'] }
],
SENT: {
 famous: 'Rashi is a ___ teacher of Torah.', nervous: 'I felt ___ before the big test.', dangerous: 'It is ___ to play near the road.', enormous: 'An elephant is an ___ animal.', generous: 'Our ___ neighbor gave us a whole cake.', joyous: 'Purim is a ___ day.',
 curious: 'The ___ boy asked many questions.', furious: 'The ___ wind tore down the fence.', delicious: 'Bubby’s kugel is ___.', various: 'The store sells ___ kinds of fruit.', serious: 'A broken arm is a ___ injury.', previous: 'We read that on the ___ page.',
 gorgeous: 'The sunset was ___ tonight.', courageous: 'The ___ firefighter ran into the house.', outrageous: 'Ten dollars for one apple is ___!', hideous: 'The old mask was ___ and scary.'
},
CLUE: { enormous: 'very, very big', previous: 'the one that came before', courageous: 'very brave', generous: 'happy to give and share', curious: 'wanting to know more', various: 'many different kinds' },
RHY: [ ['contagious', ['courageous', 'outrageous'], ['gorgeous', 'curious']], ['curious', ['furious', 'luxurious'], ['famous', 'nervous']], ['delicious', ['suspicious', 'nutritious'], ['dangerous', 'generous']] ],
warm: [ ['international', 'We met kids from many lands at an international fair.'], ['semicolon', 'A semicolon joins two sentences.'] ],
review: [ ['community', 'Our community helps every family.'], ['correct', 'Circle the correct answer.'] ],
heart: [ ['rhythm', 'Clap to the rhythm of the song.'], ['separate', 'Keep the eggs separate.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Is it ous, ious or eous?',
hook: { label: 'Full of', title: 'Ous means full of.', pic: '/pics/alaska-snowy-mountain-forest.webp', alt: 'A huge snowy mountain above a green forest and a lake',
 pair: [ { text: 'The mountain is <b>enormous</b>.', pic: '/pics/alaska-snowy-mountain-forest.webp', alt: 'A huge snowy mountain above a green forest and a lake' },
         { text: 'The challah looks <b>gorgeous</b>.', pic: '/pics/challah-on-shabbos-tray.webp', alt: 'A big braided challah on a silver challah tray' } ],
 point: 'Ous means full of. Some words add ious. After a soft g, keep the e: eous.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ firefighter ran into the house.</p>', opts: ['couragous', 'courageous'], right: 1, n: 'courageous',
 why: 'courage + ous: keep the e. <b>courageous</b>.', pay: 'courageous!' },
teach: [
 { label: 'ous', title: 'Watch me spell <em>famous</em>.', parts: ['fam', 'ous'], notes: ['Fame drops its e.', 'Then add <b>ous</b>.'], end: 'fam + ous: famous.' },
 { label: 'ious', title: 'Now <em>various</em>.', parts: ['var', 'i', 'ous'], notes: ['Vary ends in y.', 'Change the y to <b>i</b>.', 'Then add <b>ous</b>.'], end: 'var + i + ous: various.' },
 { label: 'eous', title: 'Now <em>courageous</em>.', parts: ['courage', 'ous'], notes: ['Courage ends in ge: a soft g.', 'Keep the e. Then add <b>ous</b>.'], end: 'courage + ous: courageous.' }
],
who: { kind: 'who', say: 'How do you spell "delicious"? Who’s right?', show: '<p class="spsent">Bubby’s kugel is ___.</p>',
 opts: [ { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'delicous' }, { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'delicious' } ], right: 1, c: 'delishus',
 why: 'de + li + cious: <b>delicious</b> ends in cious.', pay: 'Dovid wrote cious!', hint: 'It ends like suspicious.' },
we3: { w: 'outrageous', hint: 'It is out, then rage, then ous.' },
par: { who: 'Mendy', pic: '/pics/braided-challah-sesame.webp', alt: 'A braided challah with sesame seeds',
 text: 'Bubby baked a delishus challah for Shabbos. It was enormus! My curius brother asked how she did it. She was generus and showed us. It was a joyus Shabbos. Next week we will bake a gorgous cake.',
 fix: [['delishus', 'delicious'], ['enormus', 'enormous'], ['curius', 'curious'], ['generus', 'generous'], ['joyus', 'joyous'], ['gorgous', 'gorgeous']] },
oops: { say: 'Avi spelled various as varyous. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'The store sells <b>varyous</b> kinds of fruit.', opts: ['Vary changes its y to i: various.', 'Various starts with w.', 'Various ends in ess.'], right: 0, n: 'i',
 why: 'var + i + ous: <b>various</b>.', pay: 'The y turns to i!', w: 'various' },
done: { say: 'I can spell ous, ious and eous words!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Find something enormous at home. Spell enormous and delicious.' }
});
