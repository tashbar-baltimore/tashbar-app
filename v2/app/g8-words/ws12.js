/* v2/app/g8-words/ws12.js: Level 8 Word Study, Unit 12 (the suffix rules, all four together). Code WS.G8.U12.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 11
   and Level 6 Units 15-16. When an ending joins a word: drop the e before a vowel (hope, hoping), keep the e before a consonant
   (hope, hopeful), double the last letter when the last part is loud and ends in one vowel and one consonant (begin, beginning),
   change y to i (happy, happiness). Argument and truly break the rule: heart words. Scene: P2, the print room, the last edition
   (WS6-2); the scene, its places and the page are in. Engine: ../g2-words/ws-unit.js.
   New rule: Ending starts with a vowel: drop the e (hoping). Ending starts with a consonant: keep the e (hopeful). Loud last part: double it (preferred). Consonant before y: y to i (happiness). */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 places: [ { x: 37, y: 5, w: 16, h: 12, top: true }, { x: 55, y: 5, w: 16, h: 12, top: true }, { x: 73, y: 5, w: 16, h: 12, top: true }, { x: 90, y: 5, w: 16, h: 12, top: true } ],
 at: { x: 48, y: 85, w: 36 },
 grows: { pieces: ['/pics/ws6-cut-type.webp'], size: 6, n: 12, path: [[30,60],[70,60],0] } },
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
todayPair: true,
id: 'g8-ws12', skill: 'I can add an ending: drop, keep, double or change y to i.', builds: 'Unit 11: words people often misspell', teams: 'ing|ful|ment|able|ness|ed|ly|al',
say: { hoping: 'hope + ing: drop the e', writing: 'write + ing: drop the e', arrival: 'arrive + al: drop the e', using: 'use + ing: drop the e',
 hopeful: 'hope + ful: keep the e', statement: 'state + ment: keep the e', noticeable: 'notice + able: keep the e', lonely: 'lone + ly: keep the e',
 committed: 'commit + t + ed: double', preferred: 'prefer + r + ed: double', beginning: 'begin + n + ing: double', regretted: 'regret + t + ed: double',
 happiness: 'happy: y to i + ness', carried: 'carry: y to i + ed', easily: 'easy: y to i + ly', studied: 'study: y to i + ed',
 necessary: 'ne + ces + sar + y', receive: 're + ceive', confidence: 'con + fi + dence', laboratory: 'lab + or + a + to + ry' },
groups: [
 { blank: 'ing$|al$', bin: 'drop the e', tap: 'drop the e', tapSay: 'Tap the words that dropped the e.', words: ['hoping', 'writing', 'arrival', 'using'] },
 { blank: 'e(?=ful$|ment$|able$|ly$)', bin: 'keep the e', tap: 'keep the e', tapSay: 'Tap the words that kept the e.', words: ['hopeful', 'statement', 'noticeable', 'lonely'] },
 { blank: '(.)\\1(?=ed$|ing$)', bin: 'double it', tap: 'double', tapSay: 'Tap the words that doubled the last letter.', words: ['committed', 'preferred', 'beginning', 'regretted'] },
 { blank: 'i(?=ness$|ed$|ly$)', bin: 'y to i', tap: 'y to i', tapSay: 'Tap the words where y changed to i.', words: ['happiness', 'carried', 'easily', 'studied'] }
],
SENT: {
 hoping: 'I am ___ for snow tomorrow.', writing: 'He is ___ a letter to Zeidy.', arrival: 'We waited for the ___ of the train.', using: 'He is ___ a red pen to fix his work.',
 hopeful: 'He felt ___ that the test would go well.', statement: 'Read the ___ and say if it is true.', noticeable: 'The stain on his shirt was very ___.', lonely: 'He sat all by himself and felt ___.',
 committed: 'He ___ to learning every day, and he kept his word.', preferred: 'He ___ apples to pears.', beginning: 'This is the ___ of the story.', regretted: 'He ___ saying the unkind words.',
 happiness: 'Shabbos fills our home with ___.', carried: 'He ___ the heavy box up the stairs.', easily: 'He finished the puzzle ___.', studied: 'We ___ hard for the test.'
},
CLUE: { arrival: 'the coming of someone or something', statement: 'a sentence that tells something', noticeable: 'easy to see', committed: 'promised to do something', preferred: 'liked better', regretted: 'felt sorry about' },
RHY: [ ['roping', ['hoping', 'coping'], ['hopping', 'rope']], ['spinning', ['beginning', 'winning'], ['begin', 'spine']] ],
warm: [ ['necessary', 'A warm coat is necessary in the snow.'], ['receive', 'Did you receive my letter?'] ],
review: [ ['confidence', 'He spoke with confidence.'], ['laboratory', 'The scientist works in a laboratory.'] ],
heart: [ ['argument', 'Argue drops the e: argument.'], ['truly', 'True drops the e: truly.'] ],
sortSay: 'Sort by the rule.', sortHint: 'Tap 🔊. Drop the e, keep the e, double, or y to i?',
hook: { label: 'The ending rules', title: 'Four rules for adding an ending.', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 pair: [ { text: 'Yoni is <b>using</b> his notepad: use drops the e.', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni holds his notepad' },
         { text: 'Gavriel <b>carried</b> his clipboard: carry changes y to i.', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel holds his clipboard' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">This is the ___ of the story.</p>', opts: ['begining', 'beginning'], right: 1, n: 'nn',
 why: 'Be-GIN: the end is loud and short, so double the n. <b>beginning</b>.', pay: 'beginning!' },
teach: [
 { label: 'drop e', title: 'Watch me spell <em>hoping</em>.', we: { w: 'writing', hint: 'Drop the e, like hoping.' }, parts: ['hop', 'ing'], notes: ['Hope + ing.', 'Ing starts with a vowel: <b>drop the e</b>.'], end: 'hope + ing: hoping.' },
 { label: 'keep e', title: 'Now <em>hopeful</em>.', parts: ['hope', 'ful'], notes: ['Hope + ful.', 'Ful starts with a consonant: <b>keep the e</b>.', 'Notice + able: keep the e, so the c says s.'], end: 'hope + ful: hopeful.', we: { w: 'statement', hint: 'Ment starts with a consonant. Keep the e.' } },
 { label: 'double', title: 'Now <em>preferred</em>.', parts: ['pre', 'ferr', 'ed'], notes: ['Pre-FER: the end is loud.', 'One vowel, one consonant: <b>double</b> the r.'], end: 'prefer + r + ed: preferred.', we: { w: 'regretted', hint: 'Re-GRET: the end is loud. Double the t.' } },
 { label: 'y to i', title: 'Now <em>happiness</em>.', parts: ['hap', 'pi', 'ness'], notes: ['Happy + ness.', 'A consonant before y: <b>change y to i</b>.'], end: 'happy + ness: happiness.' }
],
reteach: { way: 'The four rule cards', teach: [
 { title: 'Drop it or keep it?', parts: ['use', 'ing'], notes: ['Ending starts with a vowel: drop the e. <b>using</b>.', 'Ending starts with a consonant: keep the e. <b>useful</b>.'], end: 'Vowel: drop. Consonant: keep.' },
 { title: 'Double it or change y?', parts: ['regret', 'ed'], notes: ['Re-GRET: loud, short end. Double the t: <b>regretted</b>.', 'Carry: a consonant before y. Change y to i: <b>carried</b>.'], end: 'Loud short end: double. Consonant + y: change to i.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">The stain on his shirt was very ___.</p>',
 opts: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'noticable' }, { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'noticeable' } ], right: 1, c: 'noticeble',
 why: 'Keep the e so the c says s. <b>noticeable</b>.', pay: 'Akiva kept the e!', hint: 'The c must say s.' },
we3: { w: 'regretted', hint: 'Re, gret: loud and short. Double the t.' },
par: { who: 'Benny', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 text: 'This is the last edition of the year. We are hopeing it is our best. Everyone studyed hard for it. Akiva prefered the big headline. Yoni carryed the pages to the print room. The begining of the paper has a happy story. One mistake was very noticable, so we fixed it.',
 fix: [['hopeing', 'hoping'], ['studyed', 'studied'], ['prefered', 'preferred'], ['carryed', 'carried'], ['begining', 'beginning'], ['noticable', 'noticeable']] },
oops: { say: 'Yoni spelled arrival as arriveal. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'We waited for the <b>arriveal</b> of the train.', opts: ['Al starts with a vowel: drop the e.', 'Al starts with a vowel: keep the e.', 'Double the v: arrivval.'], right: 0, n: 'al',
 why: 'arrive + al: <b>arrival</b>.', pay: 'Drop the e!', w: 'arrival' },
done: { say: 'I can add an ending by the rules!', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall', home: 'Add ing to hope, hop and carry. Spell each one.' }
});
