/* v2/app/g5-words/ws21.js: Grade 5 Word Study, Unit 21 (Suffixes). Code WS.G5.U21.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 21: her skill and all 20 words (serious furious eruption usually direction position forgetful comfortable finally destruction apparently completely eventually carefully microscopic allergic scientific safety activity sickness); review distance ambulance substance aquatic mathematics.
   New rule: find the base word, then add the suffix. Before a suffix that starts with a consonant (ly, ful, ty, ness), keep the whole base: complete + ly, safe + ty, usual + ly (two l's), care + ful + ly.
   Sorted by suffix. Builds on: Unit 20. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws21', skill: 'I can add suffixes to a base word.', builds: 'Unit 20: ance and ence', teams: 'ly|ion|ous|ic|ful|able|ty|ness',
today: 'Add an ending. Keep the base word.',
scene: { pic: '/pics/ws5-u21-volcano.webp', alt: 'Dovid and Tzvi build a clay volcano at a science fair; three blank cards stand in front',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 38, y: 78, w: 18, h: 18 }, { x: 62, y: 78, w: 18, h: 18 }, { x: 84, y: 78, w: 18, h: 18 }, { x: 14, y: 50, w: 18, h: 16 }],
 at: { x: 62, y: 80, w: 64 },
 grows: { pieces: ['/pics/ws5-u21-rock.webp'], size: 4, n: 10, path: [[52,58], [68,58], -14] } },
say: { usually: 'usual + ly (so two l’s)', finally: 'final + ly (so two l’s)', apparently: 'apparent + ly', completely: 'complete + ly (keep the e)', eventually: 'eventual + ly (so two l’s)', carefully: 'care + ful + ly (two l’s)',
 serious: 'se · ri · ous (ous says “us”)', furious: 'fu · ri · ous (fury: y to i, + ous)', eruption: 'erupt + ion', direction: 'direct + ion', position: 'po · si · tion', destruction: 'de · struc · tion',
 microscopic: 'microscope: drop e, + ic', allergic: 'allergy: the y goes, + ic', scientific: 'science changes: scientific',
 forgetful: 'forget + ful', comfortable: 'comfort + able', safety: 'safe + ty (keep the e)', activity: 'active: drop e, + ity', sickness: 'sick + ness',
 distance: 'distant → distance', ambulance: 'am · bu · lance', substance: 'sub · stance', aquatic: 'a · quat · ic (qu says “kw”)', mathematics: 'math · e · mat · ics' },
groups: [
 { blank: 'ly$', bin: 'ly', tap: 'ly at the end', tapSay: 'Tap words that end in ly.', words: ['usually', 'finally', 'apparently', 'completely', 'eventually', 'carefully'] },
 { blank: 'ion$|ous$', bin: 'ion or ous', tap: 'ion or ous at the end', tapSay: 'Tap words that end in ion or ous.', words: ['serious', 'furious', 'eruption', 'direction', 'position', 'destruction'] },
 { blank: 'ic$', bin: 'ic', tap: 'ic at the end', tapSay: 'Tap words that end in ic.', words: ['microscopic', 'allergic', 'scientific'] },
 { blank: 'ful$|able$|ty$|ness$', bin: 'ful, able, ty, ness', tap: 'ful, able, ty or ness', tapSay: 'Tap words ending in ful, able, ty, ness.', words: ['forgetful', 'comfortable', 'safety', 'activity', 'sickness'] }
],
SENT: {
 usually: 'I ___ wake up at seven.', finally: 'After a long climb, we ___ reached the top.', apparently: 'The store is ___ closed today.', completely: 'The cup is ___ full.', eventually: 'If he keeps trying, he will ___ learn to ride.', carefully: 'Carry the eggs ___.',
 serious: 'Fire is a ___ danger.', furious: 'The coach was ___ about the cheating.', eruption: 'The volcano had a huge ___.', direction: 'Which ___ is north?', position: 'He plays the goalie ___.', destruction: 'The storm left ___ everywhere.',
 microscopic: 'Germs are so small they are ___.', allergic: 'He is ___ to peanuts.', scientific: 'We did a ___ experiment.',
 forgetful: 'Zeidy is ___ and often loses his glasses.', comfortable: 'This soft chair is very ___.', safety: 'Wear a helmet for ___.', activity: 'Swimming is my favorite ___.', sickness: 'He stayed home because of ___.'
},
CLUE: { microscopic: 'too small to see without a microscope', furious: 'very, very angry', eruption: 'a volcano blowing out lava', apparently: 'it seems so', destruction: 'great damage', allergic: 'getting sick from a food or plant' },
RHY: [ ['direction', ['correction', 'collection'], ['director', 'position']], ['position', ['addition', 'tradition'], ['potion', 'safety']], ['eruption', ['corruption', 'disruption'], ['erasing', 'activity']] ],
warm: [ ['distance', 'The distance is two miles.'], ['ambulance', 'The ambulance raced by.'] ],
review: [ ['substance', 'Glue is a sticky substance.'], ['aquatic', 'Fish are aquatic animals.'] ],
heart: [ ['mathematics', 'Mathematics is my best subject.'], ['truly', 'True drops its e: truly.'] ],
sortSay: 'Sort by the suffix.', sortHint: 'Cover the base word. What is left?',
hook: { label: 'The microscope', title: 'Find the base word.', pic: '/pics/classic-microscope.webp', alt: 'An old-style microscope',
 pair: [ { text: 'Germs are <b>microscopic</b>.' },
         { text: 'Be <b>careful</b> with the glass.' } ],
 point: 'Find the base word first: microscope drops its e in microscopic; care stays in careful. Some base words change, like science in scientific.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Carry the eggs ___.</p>', opts: ['carefuly', 'carefully'], right: 1, n: 'll',
 why: 'care + ful + ly: <b>carefully</b>, two l’s.', pay: 'carefully!' },
teach: [
 { label: 'keep e', title: 'Watch me spell <em>completely</em>.', parts: ['complete', 'ly'], notes: ['Base word: <b>complete</b>.', 'The ending ly starts with a consonant. Keep the e!'], end: 'complete + ly: completely.', we: { w: 'carefully', hint: 'Careful + ly. Keep the whole word.' } },
 { label: 'two l’s', title: 'Now <em>usually</em>.', parts: ['usual', 'ly'], notes: ['Base word: <b>usual</b>. It ends with l.', 'Add <b>ly</b>. Now there are two l’s.'], end: 'usual + ly: usually.', we: { w: 'finally', hint: 'Final + ly.' } },
 { label: 'ion', title: 'Now <em>direction</em>.', parts: ['direct', 'ion'], notes: ['Base word: <b>direct</b>.', 'Add <b>ion</b>. No change!'], end: 'direct + ion: direction.', we: { w: 'eruption', hint: 'Erupt + ion.' } }
],
who: { kind: 'who', say: 'How do you spell "completely"? Who’s right?', show: '<p class="spsent">The cup is ___ full.</p>',
 opts: [ { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'completly' }, { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'completely' } ], right: 1, c: 'compleatly',
 why: 'complete + ly: keep the e. <b>Completely</b>.', pay: 'Chaim kept the e!', hint: 'Spell complete first.' },
we3: { w: 'forgetful', hint: 'Forget, then ful.' },
par: { who: 'Yehuda', pic: '/pics/classic-microscope.webp', alt: 'A microscope',
 text: 'Our class did a sientific test. We looked carefuly at a leaf. Finaly we saw the germs. They were completly tiny. Rebbi talked about safty. Now we usualy wash our hands.',
 fix: [['sientific', 'scientific'], ['carefuly', 'carefully'], ['Finaly', 'Finally'], ['completly', 'completely'], ['safty', 'safety'], ['usualy', 'usually']] },
oops: { say: 'Avi spelled usually as usualy. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'I <b>usualy</b> wake up at seven.', opts: ['Usual ends with l. Add ly: two l’s.', 'Usually has a long a.', 'Usually ends with ley.'], right: 0, n: 'll',
 why: 'usual + ly: <b>usually</b>.', pay: 'Two l’s!', w: 'usually' },
done: { say: 'I can add suffixes!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
