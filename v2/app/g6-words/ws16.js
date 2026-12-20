/* v2/app/g6-words/ws16.js: Level 6 Word Study, Unit 16 (double the last letter or not). Code WS.G6.U16.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 15 (drop the silent e or keep it).
   New rule: before ing, ed or en, double the last consonant when the word ends in one short vowel and one consonant
   and the last part is loud (stop: stopped; beGIN: beginning). Just add when the first part is loud (VISit: visited)
   or when the word ends in two consonants or two vowels and a consonant (jump: jumping; rain: rained).
   The sort hides the last consonant and the ending: he hears sto? and picks a pile by the rule. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-bindery.webp', alt: 'The bindery: bundles of papers with blank tags and a cork board',
 places: [ { x: 64, y: 5, w: 12.5, h: 12, top: true }, { x: 77.5, y: 5, w: 12.5, h: 12, top: true }, { x: 91, y: 5, w: 12.5, h: 12, top: true } ],
 at: { x: 53, y: 62, w: 18 },
 grows: { pieces: ['/pics/ws6-cut-paper.webp'], size: 6, n: 12, path: [[4,97],[40,97],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g6-ws16', skill: 'I can double the last letter or not.', builds: 'Unit 15: drop the silent e or keep it', teams: 'ing|ed|en',
say: { hopping: 'hop + p + ing', stopped: 'stop + p + ed', planned: 'plan + n + ed', beginning: 'be + gin + n + ing', admitted: 'ad + mit + t + ed', forgotten: 'for + got + t + en',
 opening: 'o + pen + ing', visited: 'vis + it + ed', happened: 'hap + pen + ed', listening: 'lis + ten + ing', limited: 'lim + it + ed', gardening: 'gar + den + ing',
 jumping: 'jump + ing', helping: 'help + ing', rained: 'rain + ed', cleaned: 'clean + ed', painted: 'paint + ed', looking: 'look + ing',
 equipment: 'e + quip + ment', curiosity: 'cur + i + os + i + ty', careful: 'care + ful', noticeable: 'notice + able' },
groups: [
 { blank: '([^aeiou])\\1(ing|ed|en)$', bin: 'double it', tap: 'double it', tapSay: 'Tap the words that double the letter.', words: ['hopping', 'stopped', 'planned', 'beginning', 'admitted', 'forgotten'] },
 { blank: '[^aeiou](ing|ed)$', bin: 'loud first: add', tap: 'loud first part', tapSay: 'Tap the words loud in the first part.', words: ['opening', 'visited', 'happened', 'listening', 'limited', 'gardening'] },
 { blank: '[^aeiou]+(ing|ed)$', bin: 'like jump, rain: add', tap: 'like jump, rain', tapSay: 'Tap the ones like jump and rain.', words: ['jumping', 'helping', 'rained', 'cleaned', 'painted', 'looking'] }
],
SENT: {
 hopping: 'The bunny is ___ in the yard.', stopped: 'The bus ___ at the corner.', planned: 'We ___ a trip to the zoo.', beginning: 'This is the ___ of the story.', admitted: 'He ___ that he broke the cup.', forgotten: 'Oh no, I have ___ my lunch!',
 opening: 'Abba is ___ the door.', visited: 'We ___ Bubby and Zeidy on Sunday.', happened: 'What ___ at school today?', listening: 'He is ___ to the shiur.', limited: 'There is only a ___ amount of cake.', gardening: 'Zeidy loves ___ in the spring.',
 jumping: 'The boys are ___ rope.', helping: 'Thank you for ___ me.', rained: 'It ___ all day.', cleaned: 'We ___ the house for Shabbos.', painted: 'He ___ the fence white.', looking: 'I am ___ for my shoe.'
},
CLUE: { forgotten: 'not remembered', admitted: 'said that it was true', limited: 'only a small amount', beginning: 'the start', gardening: 'growing plants', visited: 'went to see someone' },
RHY: [ ['shopping', ['hopping', 'stopping'], ['shipping', 'helping']], ['trained', ['rained', 'stained'], ['trend', 'planned']], ['bumping', ['jumping', 'dumping'], ['bumped', 'helping']] ],
warm: [ ['equipment', 'We packed our camping equipment.'], ['curiosity', 'His curiosity made him ask questions.'] ],
review: [ ['careful', 'Be careful with the hot tray.'], ['noticeable', 'The stain was very noticeable.'] ],
heart: [ ['restaurant', 'We ate at a kosher restaurant.'], ['eighth', 'My brother is in eighth grade.'] ],
sortSay: 'Sort by the rule.', sortHint: 'Tap 🔊. One short vowel and one consonant? Which part is loud?',
hook: { label: 'Double it?', title: 'Double the last letter?', pic: '/pics/ws6-sc-bindery.webp', alt: 'The bindery: bundles of papers with blank tags and a cork board',
 pair: [ { text: 'The train <b>stopped</b> at the station.', pic: '/pics/freight-train-cars.webp', alt: 'A long freight train' },
         { text: 'We love <b>gardening</b>: we grow cucumbers.', pic: '/pics/cucumbers-growing-on-soil.webp', alt: 'Green cucumbers growing in a garden' } ],
 point: 'One short vowel, one consonant, loud last part? Double it. Otherwise, just add.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">This is the ___ of the story.</p>', opts: ['begining', 'beginning'], right: 1, n: 'beginning',
 why: 'be-GIN is loud at the end: double the n. <b>beginning</b>.', pay: 'beginning!' },
teach: [
 { label: 'double', title: 'Watch me spell <em>stopped</em>.', parts: ['stop', 'p', 'ed'], notes: ['Stop: one short vowel, one last consonant.', 'Double the <b>p</b>.', 'Then add <b>ed</b>.'], end: 'stop + p + ed: stopped.' },
 { label: 'two letters', title: 'Now <em>jumping</em>.', parts: ['jump', 'ing'], notes: ['Jump ends in two consonants: m, p.', 'Do not double. Add <b>ing</b>.'], end: 'jump + ing: jumping.' },
 { label: 'loud first', title: 'Now <em>visited</em>.', parts: ['visit', 'ed'], notes: ['Say it: VIS-it. The first part is loud.', 'Do not double. Add <b>ed</b>.'], end: 'visit + ed: visited.' }
],
who: { kind: 'who', say: 'How do you spell "forgotten"? Who’s right?', show: '<p class="spsent">I have ___ my lunch at home.</p>',
 opts: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'forgotten' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'forgoten' } ], right: 0, c: 'fergotten',
 why: 'for-GOT-ten: the loud part is got. Double the t. <b>forgotten</b>.', pay: 'Benny doubled the t!', hint: 'Say it: for-GOT-ten.' },
we3: { w: 'admitted', hint: 'It is ad, then mit, then t, then ed.' },
par: { who: 'Levi', pic: '/pics/ws6-sc-bindery.webp', alt: 'The bindery: bundles of papers with blank tags and a cork board',
 text: 'Last week we visitted Zeidy. He was busy gardenning. We were jumpping in the leaves. Then it rainned! We stoped and ran inside. It was a fun begining to the week.',
 fix: [['visitted', 'visited'], ['gardenning', 'gardening'], ['jumpping', 'jumping'], ['rainned', 'rained'], ['stoped', 'stopped'], ['begining', 'beginning']] },
oops: { say: 'Eli spelled opening as openning. Why is it wrong?', pic: '/pics/ws6-cast-eli.webp', alt: 'Eli',
 wrote: 'Abba is <b>openning</b> the door.', opts: ['O-pen is loud first, so do not double.', 'Opening starts with u.', 'Opening ends in ink.'], right: 0, n: 'n',
 why: 'open + ing: <b>opening</b>.', pay: 'No double!', w: 'opening' },
done: { say: 'I can double the last letter or not!', pic: '/pics/ws6-sc-bindery.webp', alt: 'The bindery: bundles of papers with blank tags and a cork board', home: 'Spell two words you did today, like stopped or visited.' }
});
