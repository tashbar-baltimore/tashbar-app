/* v2/app/g7-words/ws12.js: Level 7 Word Study, Unit 12 (endings tion, sion and cian). Code WS.G7.U12.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 11 (advice, advise, breath, breathe).
   New rule: the ending that says "shun" is most often tion (action). When it says "zhun", it is sion (vision).
   When the word is a person who does a job, it is cian (musician). The sion pile has only zh-sound words, so each word has one pile.
   The sort hides the ending: he hears shun or zhun and asks "is it a person?". Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 places: [ { x: 31.5, y: 4, w: 11, h: 12, top: true }, { x: 42.5, y: 4, w: 11, h: 12, top: true }, { x: 54.5, y: 4, w: 13, h: 12, top: true } ],
 at: { x: 47, y: 40, w: 28 },
 grows: { pieces: ['/pics/ws6-cut-score.webp'], size: 6, n: 12, path: [[22,60],[78,60],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws12', skill: 'I can spell words ending in tion, sion and cian.', builds: 'Unit 11: advice, advise, breath, breathe', teams: 'tion|sion|cian',
say: { action: 'ac + tion: shun', vacation: 'va + ca + tion: shun', fraction: 'frac + tion: shun', attention: 'at + ten + tion: shun', invention: 'in + ven + tion: shun', celebration: 'cel + e + bra + tion: shun',
 vision: 'vi + sion: zhun', decision: 'de + ci + sion: zhun', explosion: 'ex + plo + sion: zhun', confusion: 'con + fu + sion: zhun', revision: 're + vi + sion: zhun', division: 'di + vi + sion: zhun',
 musician: 'mu + si + cian: a person, shun', electrician: 'e + lec + tri + cian: a person, shun', physician: 'phy + si + cian: a person, shun', politician: 'pol + i + ti + cian: a person, shun', technician: 'tech + ni + cian: a person, shun',
 advice: 'ad · vice: a thing', breathe: 'breathe: an action', than: 'than: to compare', loosen: 'loosen: make less tight' },
groups: [
 { blank: 'tion$', bin: 'tion: shun', tap: 'tion', tapSay: 'Tap the words that end in tion.', words: ['action', 'vacation', 'fraction', 'attention', 'invention', 'celebration'] },
 { blank: 'sion$', bin: 'sion: zhun', tap: 'sion', tapSay: 'Tap the words that end in sion.', words: ['vision', 'decision', 'explosion', 'confusion', 'revision', 'division'] },
 { blank: 'cian$', bin: 'cian: a person', tap: 'cian', tapSay: 'Tap the words for a person.', words: ['musician', 'electrician', 'physician', 'politician', 'technician'] }
],
SENT: {
 action: 'We need to take ___ now.', vacation: 'We went to the beach on ___.', fraction: 'One half is a ___.', attention: 'Pay ___ to the rebbe.', invention: 'The light bulb was a great ___.', celebration: 'The bar mitzvah was a big ___.',
 vision: 'Glasses help his ___.', decision: 'It was hard to make that ___.', explosion: 'The fireworks made a loud ___.', confusion: 'The new rules caused ___.', revision: 'My second ___ of the essay is better.', division: 'We learned long ___ in math.',
 musician: 'The ___ played the piano.', electrician: 'Call an ___ when the lights go out.', physician: 'A ___ is a doctor.', politician: 'The ___ gave a speech before the vote.', technician: 'A lab ___ tests the samples.'
},
CLUE: { physician: 'another word for a doctor', fraction: 'a part of a whole, like one half', confusion: 'not knowing what is going on', revision: 'a change to make it better', electrician: 'a person who fixes wires and lights', invention: 'a new thing someone made first' },
RHY: [ ['nation', ['vacation', 'station'], ['vision', 'nature']], ['vision', ['division', 'decision'], ['visit', 'action']], ['mission', ['musician', 'physician'], ['music', 'mention']] ],
warm: [ ['advice', 'Zeidy gave me good advice.'], ['breathe', 'Fish breathe through their gills.'] ],
review: [ ['advise', 'I advise you to rest.'], ['breath', 'Take a deep breath.'] ],
heart: [ ['ocean', 'The ocean is deep.'], ['cushion', 'Sit on the soft cushion.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Shun, zhun, or a person?',
hook: { label: 'The shun ending', title: 'Endings that say shun or zhun.', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards',
 pair: [ { text: 'The light bulb is an <b>invention</b>.', pic: '/pics/glowing-light-bulb.webp', alt: 'A glowing light bulb' },
         { text: 'An <b>electrician</b> uses these tools.', pic: '/pics/electrician-pliers-and-bulbs.webp', alt: 'Pliers and screwdrivers lying with two light bulbs on a wooden table' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ played the piano.</p>', opts: ['musition', 'musician'], right: 1, n: 'cian',
 why: 'A person who makes music: <b>musician</b>.', pay: 'musician!' },
teach: [
 { label: 'tion', title: 'Watch me spell <em>attention</em>.', parts: ['at', 'ten', 'tion'], notes: ['First <b>at</b>.', 'Then <b>ten</b>.', 'It ends with shun: most often <b>tion</b>.'], end: 'at + ten + tion: attention.' },
 { label: 'sion', title: 'Now <em>vision</em>.', parts: ['vi', 'sion'], notes: ['First <b>vi</b>.', 'It ends with zhun: <b>sion</b>.'], end: 'vi + sion: vision.', we: { w: 'division', hint: 'Like vision: di, vi, then sion.' } },
 { label: 'cian', title: 'Now <em>musician</em>.', parts: ['musi', 'cian'], notes: ['It comes from <b>music</b>.', 'A person who does it: <b>cian</b>.'], end: 'music, musician: the c stays.', we: { w: 'electrician', hint: 'Electric, then a person: cian.' } }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">The ___ fixed the wires.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'electrition' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'electrician' } ], right: 1, c: 'electrishun',
 why: 'Electric, then a person: <b>electrician</b>.', pay: 'Eli thought of electric!', hint: 'Is it a person?' },
we3: { w: 'explosion', hint: 'Ex, plo, then zhun: sion.' },
par: { who: 'Shimon', pic: '/pics/electrician-pliers-and-bulbs.webp', alt: 'Pliers and screwdrivers lying with two light bulbs on a wooden table',
 text: 'The lights in our house went out. There was a lot of confution. Abba made a quick desision. He called an electrition. The man fixed the wires with great attension. Then the lights came on. We had a little celebrasion. Abba said electricity was a great invension.',
 fix: [['confution', 'confusion'], ['desision', 'decision'], ['electrition', 'electrician'], ['attension', 'attention'], ['celebrasion', 'celebration'], ['invension', 'invention']] },
oops: { say: 'Benny spelled vision as vition. Why is it wrong?', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny',
 wrote: 'Glasses help his <b>vition</b>.', opts: ['It says zhun, so it ends in sion.', 'It ends in tion, like nation.', 'It is a person, so cian: vician.'], right: 0, n: 's',
 why: 'Zhun: sion. <b>vision</b>.', pay: 'vision!', w: 'vision' },
done: { say: 'I can spell tion, sion and cian!', pic: '/pics/ws6-sc-debate.webp', alt: 'The debate stage: two podiums and four blank score cards', home: 'Spell three jobs that end in cian.' }
});
