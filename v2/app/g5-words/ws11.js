/* v2/app/g5-words/ws11.js: Grade 5 Word Study, Unit 11 (Open syllables). Code WS.G5.U11.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 11: her skill and all 20 words (minus loser humor closet recent student equal profile local comet vacant punish cavern shiver decent linen legal panic smoky tyrant); review valley fifteen culture fatigue fugitive.
   New rule: with one consonant between two vowels, try splitting BEFORE it first: mi · nus. The first part is open and its vowel is long.
   If that is not a real word, split AFTER the consonant: pan · ic. Then the first part is closed and its vowel is short. Builds on: Unit 10 (closed syllables). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws11', skill: 'I can spell words with open syllables.', builds: 'Unit 10: closed syllables', teams: 'or|er|ar|y',
scene: { pic: '/pics/ws4-sc-shop-row.webp', alt: 'Glen Avenue shops with four blank signs; two boys on the sidewalk',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: open and closed piles go on two shop signs; he spells each word on the shop signs; a piece is added with each first-try right answer */
 places: [{ x: 16, y: 24, w: 22, h: 22 }, { x: 41, y: 24, w: 22, h: 22 }],
 at: { x: 54, y: 24, w: 48 },
 grows: { pieces: ['/pics/ws-w-comet.webp', '/pics/ws-w-cavern.webp'], size: 7, n: 8, path: [[40,92],[96,92],0] } },
say: { minus: 'mi · nus (open: long i)', loser: 'lo · ser (open: o says /oo/, like lose; s says /z/)', humor: 'hu · mor (open: long u)', recent: 're · cent (open: long e, c says /s/)', student: 'stu · dent (open: long u)', equal: 'e · qual (open: long e, qu)', profile: 'pro · file (open: long o; file has silent e)', local: 'lo · cal (open: long o)', vacant: 'va · cant (open: long a)', decent: 'de · cent (open: long e, c says /s/)', legal: 'le · gal (open: long e)', smoky: 'smo · ky (open: long o; y says /ee/)', tyrant: 'ty · rant (open: y says long i)',
 closet: 'clos · et (closed: short o, s says /z/)', comet: 'com · et (closed: short o)', punish: 'pun · ish (closed: short u)', cavern: 'cav · ern (closed: short a)', shiver: 'shiv · er (closed: short i)', linen: 'lin · en (closed: short i)', panic: 'pan · ic (closed: short a)',
 valley: 'val · ley', fifteen: 'fif · teen', culture: 'cul · ture', fatigue: 'fa · tigue (gue at the end, like league)', fugitive: 'fu · gi · tive', league: 'league (gue at the end, like fatigue)' },
groups: [
 { bin: 'open: first part ends in a vowel', tap: 'an open first part', tapSay: 'Tap words with an open first part.', words: ['minus', 'loser', 'humor', 'recent', 'student', 'equal', 'profile', 'local', 'vacant', 'decent', 'legal', 'smoky', 'tyrant'] },
 { bin: 'closed: first part ends in a consonant', tap: 'a closed first part', tapSay: 'Tap words with a closed first part.', words: ['closet', 'comet', 'punish', 'cavern', 'shiver', 'linen', 'panic'] }
],
SENT: {
 minus: 'Nine ___ four is five.', loser: 'A good sport is never a sore ___.', humor: 'Zeidy tells stories with a lot of ___.', recent: 'This is my most ___ test.', student: 'Every ___ needs a pencil.', equal: 'Cut the cake into ___ parts.', profile: 'This photo shows his face in ___, from the side.', local: 'We shop at the ___ grocery.', vacant: 'Nobody lives in the ___ house.', decent: 'He got a ___ mark, not a great one.', legal: 'It is not ___ to park there.', smoky: 'The room got ___ from the grill.', tyrant: 'Pharaoh was a cruel ___.',
 closet: 'Hang your coat in the ___.', comet: 'A ___ has a long, bright tail.', punish: 'Rebbi does not like to ___ anyone.', cavern: 'Bats live in the dark ___.', shiver: 'The cold made me ___.', linen: 'Mommy set out the white ___ tablecloth.', panic: 'Stay calm and don’t ___.'
},
CLUE: { vacant: 'empty, with no one in it', tyrant: 'a cruel ruler', cavern: 'a big cave', humor: 'what makes something funny', equal: 'the same amount', comet: 'an icy ball with a tail in space', fatigue: 'being very tired' },
RHY: [ ['panic', ['manic', 'Titanic'], ['picnic', 'comet']], ['shiver', ['river', 'giver'], ['silver', 'minus']], ['local', ['vocal', 'focal'], ['legal', 'linen']], ['legal', ['regal', 'eagle'], ['label', 'punish']], ['equal', ['sequel', 'prequel'], ['equip', 'closet']] ],
warm: [ ['valley', 'We hiked down into the valley.'], ['fifteen', 'He is fifteen years old.'] ],
review: [ ['culture', 'Every land has its own culture.'], ['fugitive', 'The fugitive ran from the police.'] ],
heart: [ ['fatigue', 'After the long hike I felt fatigue.'], ['league', 'Our team won the league.'] ],
sortSay: 'Does the first part end in a vowel? Sort it.', sortHint: 'Try mi · nus first. Long? Open!',
hook: { label: 'The night sky', title: 'Open or closed?', pic: '/pics/big-dipper-and-north-star.webp', alt: 'A night sky full of bright stars above rocky mountains',
 pair: [ { text: 'The <b>robot</b> can walk.', pic: '/pics/ws-w-robot.webp', alt: 'A friendly toy robot' },
         { text: 'We saw a <b>comet</b>.', pic: '/pics/ws-w-comet.webp', alt: 'A comet with a long bright tail in the night sky' } ],
 point: 'Ro · bot: the first part ends with o. It is open, so o says its name. Com · et: it ends with m. It is closed.' },
hookb: { kind: 'pick', say: 'Which way do you clap it?', show: '<p class="spsent">Every ___ needs a pencil.</p>', opts: ['stu · dent', 'stud · ent'], right: 0, n: 'stu',
 why: '<b>Stu · dent</b>: u says its name, so the first part is open.', pay: 'stu · dent!' },
teach: [
 { label: 'open', title: 'Watch me spell <em>recent</em>.', parts: ['re', 'cent'], notes: ['First part: <b>re</b>. It ends with e. Open, so e says its name.', 'Next part: <b>cent</b>. The c says /s/ before e.'], end: 're · cent: recent.' },
 { label: 'closed', title: 'Now <em>panic</em>.', parts: ['pan', 'ic'], notes: ['Try pa · nic first: “pay-nic” is not a word.', 'So split after n: <b>pan</b>, short a. Then <b>ic</b>.'], end: 'pan · ic: panic.' },
 { label: 'y', title: 'Now <em>tyrant</em>.', parts: ['ty', 'rant'], notes: ['First part: <b>ty</b>. Open, and y says long i.', 'Next part: <b>rant</b>.'], end: 'ty · rant: tyrant.' }
],
who: { kind: 'who', say: 'How do you spell "minus"? Who’s right?', show: '<p class="spsent">Nine ___ four is five.</p>',
 opts: [ { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'minus' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'minnus' } ], right: 0, c: 'minis',
 why: 'mi · nus: long i, so the first part is open. One n: <b>minus</b>.', pay: 'Avi kept it open!', hint: 'Is the i long or short?' },
we3: { w: 'profile', hint: 'Spell it: pro, then file.' },
par: { who: 'Yehuda', pic: '/pics/big-dipper-and-north-star.webp', alt: 'A night sky full of stars',
 text: 'Our class went into a dark cavrn. One studint felt a shivver of cold. The air was smokey near the lamp. Nobody began to pannic. A lokal man led us out.',
 fix: [['cavrn', 'cavern'], ['studint', 'student'], ['shivver', 'shiver'], ['smokey', 'smoky'], ['pannic', 'panic'], ['lokal', 'local']] },
oops: { say: 'Avi spelled shiver as shivver. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'The cold made me <b>shivver</b>.', opts: ['English words almost never double v.', 'Shiver has a long i.', 'Shiver ends with ur.'], right: 0, n: 'v',
 why: 'shiv · er: one v. <b>Shiver</b>.', pay: 'One v!', w: 'shiver' },
done: { say: 'I can spell open syllables!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
