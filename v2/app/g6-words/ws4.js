/* v2/app/g6-words/ws4.js: Level 6 Word Study, Unit 4 (Latin roots rupt, struct and mot). Code WS.G6.U04.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 3 (Latin roots).
   New rule: rupt = break, struct = build, mot = move; each keeps its spelling. Inter + rupt keeps both r's.
   The sort hides each root and what follows it, so every card is heard. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 places: [ { x: 35, y: 5, w: 18, h: 12, top: true }, { x: 61, y: 5, w: 18, h: 12, top: true }, { x: 84, y: 5, w: 18, h: 12, top: true } ],
 at: { x: 67, y: 84, w: 16 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[4,96],[40,96],0] } },
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g6-ws4', skill: 'I can spell words with the Latin roots rupt, struct and mot.', builds: 'Unit 3: Latin roots dict and scribe', teams: 'rupt|struct|mot|tion|ion|ive',
say: { erupt: 'e + rupt', interrupt: 'inter + rupt (keep both r’s)', disrupt: 'dis + rupt', abrupt: 'ab + rupt', rupture: 'rupt + ure', eruption: 'e + rupt + ion',
 construct: 'con + struct', structure: 'struct + ure', instruct: 'in + struct', instructor: 'in + struct + or', destruction: 'de + struct + ion', obstruct: 'ob + struct',
 motor: 'mot + or', motion: 'mot + ion', promote: 'pro + mote', emotion: 'e + mot + ion', locomotive: 'loco + mot + ive',
 predict: 'pre + dict', description: 'de + script + ion', tractor: 'tract + or', mission: 'miss + ion' },
groups: [
 { blank: 'rupt[a-z]*', bin: 'rupt: break', tap: 'rupt (break)', tapSay: 'Tap the words with rupt: break.', words: ['erupt', 'interrupt', 'disrupt', 'abrupt', 'rupture', 'eruption'] },
 { blank: 'struct[a-z]*', bin: 'struct: build', tap: 'struct (build)', tapSay: 'Tap the words with struct: build.', words: ['construct', 'structure', 'instruct', 'instructor', 'destruction', 'obstruct'] },
 { blank: 'mot[a-z]*', bin: 'mot: move', tap: 'mot (move)', tapSay: 'Tap the words with mot: move.', words: ['motor', 'motion', 'promote', 'emotion', 'locomotive'] }
],
SENT: {
 erupt: 'The volcano may ___ soon.', interrupt: 'Please don’t ___ when Abba is talking.', disrupt: 'Loud noise will ___ the class.', abrupt: 'The bus came to an ___ stop.', rupture: 'A pipe can ___ when the water freezes.', eruption: 'The ___ sent smoke high into the sky.',
 construct: 'The workers will ___ a new school.', structure: 'A bridge is a strong ___.', instruct: 'The coach will ___ us in swimming.', instructor: 'Our swimming ___ is very patient.', destruction: 'The storm caused a lot of ___.', obstruct: 'A fallen tree can ___ the road.',
 motor: 'The boat has a loud ___.', motion: 'The ___ of the waves made me sleepy.', promote: 'Rebbi will ___ him to the top reading group.', emotion: 'Joy is a happy ___.', locomotive: 'The ___ pulled the long train.'
},
CLUE: { abrupt: 'sudden and quick', obstruct: 'to block the way', locomotive: 'the engine that pulls a train', emotion: 'a feeling, like joy or fear', rupture: 'to crack or break open, like a frozen pipe', instructor: 'a teacher of a skill, like swimming' },
RHY: [ ['lotion', ['motion', 'potion'], ['lesson', 'motor']], ['tucked', ['construct', 'plucked'], ['tuck', 'erupt']], ['cupped', ['erupt', 'interrupt'], ['cut', 'motor']] ],
warm: [ ['predict', 'Can you predict who will win?'], ['description', 'Write a description of your room.'] ],
review: [ ['tractor', 'The farmer drove his tractor.'], ['mission', 'Our mission is to help Bubby move.'] ],
heart: [ ['honest', 'Always be honest.'], ['muscle', 'Lifting makes a strong muscle.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Do you hear rupt, struct or mot?',
hook: { label: 'Break, build, move', title: 'Three Latin roots.', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 pair: [ { text: 'A volcano can <b>erupt</b>.', pic: '/pics/model-volcano-pink-foam.webp', alt: 'A model volcano covered in bubbly foam' },
         { text: 'We <b>construct</b> the page, one column at a time.', pic: '/pics/ws6-sc-layout.webp', alt: 'Boys lay out a big page with four columns' } ],
 point: 'Rupt means break. Struct means build. Mot means move. The root keeps its spelling in every word.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ sent smoke high into the sky.</p>', opts: ['erupshun', 'eruption'], right: 1, n: 'eruption',
 why: 'e + rupt + ion: <b>eruption</b>.', pay: 'eruption!' },
teach: [
 { label: 'rupt', title: 'Watch me spell <em>interrupt</em>.', parts: ['inter', 'rupt'], notes: ['First part: <b>inter</b>, between. It ends in r.', 'Root: <b>rupt</b>, break. It starts with r too: keep both r’s.'], end: 'inter + rupt: interrupt. To break in between.' },
 { label: 'struct', title: 'Now <em>construct</em>.', parts: ['con', 'struct'], notes: ['First part: <b>con</b>, together.', 'Root: <b>struct</b>, build. It ends in ct.'], end: 'con + struct: construct. To build it.' },
 { label: 'mot', title: 'Now <em>locomotive</em>.', parts: ['loco', 'mot', 'ive'], notes: ['First part: <b>loco</b>, place.', 'Root: <b>mot</b>, move.', 'Ending: <b>ive</b>, with a silent e.'], end: 'loco + mot + ive: locomotive. It moves from place to place.' }
],
who: { kind: 'who', say: 'How do you spell "destruction"? Who’s right?', show: '<p class="spsent">The storm caused a lot of ___.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'destruction' }, { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'distruction' } ], right: 0, c: 'destrucsion',
 why: 'de + struct + ion. <b>Destruction</b>.', pay: 'Gavriel found the root!', hint: 'Find the root struct.' },
we3: { w: 'abrupt', hint: 'It is ab, then rupt.' },
par: { who: 'Yisroel', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 text: 'We went to see where they will construckt a new train station. A big locomotiv pulled in. The moter was so loud! A man came to instrukt us where to stand. I did not want to interupt him. The train left with a sudden, abrubt jerk.',
 fix: [['construckt', 'construct'], ['locomotiv', 'locomotive'], ['moter', 'motor'], ['instrukt', 'instruct'], ['interupt', 'interrupt'], ['abrubt', 'abrupt']] },
oops: { say: 'Yoni spelled motion as moshun. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'The <b>moshun</b> of the waves made me sleepy.', opts: ['Motion ends in sion.', 'The root is mot: then the ending ion.', 'Motion starts with mo-sh.'], right: 1, n: 't',
 why: 'mot + ion: <b>motion</b>.', pay: 'Keep the root whole!', w: 'motion' },
done: { say: 'I can spell rupt, struct and mot words!', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard', home: 'Spell 5 words from this unit for someone at home.' }
});
