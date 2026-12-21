/* v2/app/g6-words/ws5.js: Level 6 Word Study, Unit 5 (Latin roots vis, vid and aud). Code WS.G6.U05.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 4 (Latin roots).
   New rule: vis and vid = see, aud = hear; each keeps its spelling. Au says /aw/.
   The sort hides each root and what follows it, so every card is heard. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-photowall.webp', alt: 'The photo wall: six school photos with blank caption plates',
 places: [ { x: 43, y: 5, w: 16, h: 12, top: true }, { x: 62, y: 5, w: 16, h: 12, top: true }, { x: 81.5, y: 5, w: 16, h: 12, top: true } ],
 at: { x: 62, y: 57, w: 16 },
 grows: { pieces: ['/pics/ws6-cut-photo.webp'], size: 6, n: 12, path: [[40,93],[90,93],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g6-ws5', skill: 'I can spell words with the Latin roots vis, vid and aud.', builds: 'Unit 4: Latin roots rupt, struct and mot', teams: 'vis|vid|aud|ible|ence|ion',
say: { visible: 'vis + ible', vision: 'vis + ion', visitor: 'vis + it + or', revise: 're + vis + e', supervise: 'super + vis + e', visual: 'vis + u + al',
 video: 'vid + e + o', evident: 'e + vid + ent', evidence: 'e + vid + ence', provide: 'pro + vid + e',
 audience: 'aud + i + ence', audio: 'aud + i + o', audible: 'aud + ible', auditorium: 'aud + i + tor + i + um', audition: 'aud + i + tion',
 interrupt: 'inter + rupt', locomotive: 'loco + mot + ive', dictionary: 'dict + ion + ary', microscope: 'micro + scope' },
groups: [
 { blank: 'vis', bin: 'vis: see', tap: 'vis (see)', tapSay: 'Tap the words spelled with vis.', words: ['visible', 'vision', 'visitor', 'revise', 'supervise', 'visual'] },
 { blank: 'vid', bin: 'vid: see', tap: 'vid (see)', tapSay: 'Tap the words spelled with vid.', words: ['video', 'evident', 'evidence', 'provide'] },
 { blank: 'aud', bin: 'aud: hear', tap: 'aud (hear)', tapSay: 'Tap the words with aud. Aud means hear.', words: ['audience', 'audio', 'audible', 'auditorium', 'audition'] }
],
SENT: {
 visible: 'The stars are ___ on a clear night.', vision: 'The eye doctor checked my ___.', visitor: 'We had a ___ for Shabbos.', revise: 'Read your story again and ___ it.', supervise: 'A lifeguard will ___ the swimmers.', visual: 'A map is a ___ way to show a place.',
 video: 'We watched a short ___ about bees.', evident: 'It was ___ that he worked hard.', evidence: 'His muddy shoes were ___ that he went outside.', provide: 'Our shul will ___ food for the poor.',
 audience: 'The ___ clapped at the end of the play.', audio: 'Turn up the ___ so we can hear.', audible: 'His voice was barely ___ in the noisy room.', auditorium: 'The play was in the school ___.', audition: 'He sang at his ___ and got into the choir.'
},
CLUE: { audible: 'loud enough to hear', evidence: 'facts that show something is true', supervise: 'to watch over others', auditorium: 'a big room where people watch a show', visible: 'able to be seen', audition: 'a short try-out to sing or act' },
RHY: [ ['size', ['revise', 'supervise'], ['sees', 'visit']], ['hide', ['provide', 'wide'], ['hid', 'video']], ['decision', ['vision', 'division'], ['visit', 'motion']] ],
warm: [ ['interrupt', 'Please do not interrupt.'], ['locomotive', 'The locomotive pulled the train.'] ],
review: [ ['dictionary', 'Look up the word in the dictionary.'], ['microscope', 'A microscope makes tiny things look big.'] ],
heart: [ ['whistle', 'The coach blew his whistle.'], ['sugar', 'Put sugar in the cake.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Do you hear vis, vid or aud?',
hook: { label: 'See and hear', title: 'Roots for eyes and ears.', pic: '/pics/ws6-sc-photowall.webp', alt: 'The photo wall: six school photos with blank caption plates',
 pair: [ { text: 'Glasses help my <b>vision</b>.', pic: '/pics/eyeglasses-wooden-frame.webp', alt: 'A pair of eyeglasses on a wooden table' },
         { text: 'You hear <b>audio</b> through headphones.', pic: '/pics/px-music-headphones.webp', alt: 'A pair of headphones' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ clapped at the end of the play.</p>', opts: ['awdience', 'audience'], right: 1, n: 'audience',
 why: 'aud + i + ence: <b>audience</b>.', pay: 'audience!' },
teach: [
 { label: 'vis', title: 'Watch me spell <em>visible</em>.', parts: ['vis', 'ible'], notes: ['Root: <b>vis</b>, see.', 'Ending: <b>ible</b>, able to be. You know it from Level 5.', 'Vis can sound like vize: revise.'], end: 'vis + ible: visible. Able to be seen.' },
 { label: 'vid', title: 'Now <em>evidence</em>.', parts: ['e', 'vid', 'ence'], notes: ['First part: <b>e</b>, out.', 'Root: <b>vid</b>, see.', 'Ending: <b>ence</b>.', 'Vid can sound like vide: provide.'], end: 'e + vid + ence: evidence. It lets you see what is true.' },
 { label: 'aud', title: 'Now <em>auditorium</em>.', parts: ['aud', 'itorium'], notes: ['Root: <b>aud</b>, hear. Au says /aw/.', 'Ending: <b>itorium</b>, a place.'], end: 'aud + itorium: auditorium. A place to hear a show.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">We had a ___ for Shabbos.</p>',
 opts: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'visiter' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'visitor' } ], right: 1, c: 'vizitor',
 why: 'The root is vis, and visitor ends in or. <b>Visitor</b>.', pay: 'Eli kept the root!', hint: 'Spell the root vis.' },
we3: { w: 'provide', hint: 'It is pro, then vide.' },
par: { who: 'Ari', pic: '/pics/ws6-sc-photowall.webp', alt: 'The photo wall: six school photos with blank caption plates',
 text: 'Last night we went to a big siyum. The audiance was huge. We sat in the back of the awditorium. The speech was barely audable. A man came to supervize the crowd. They will provid a vidio of it soon.',
 fix: [['audiance', 'audience'], ['awditorium', 'auditorium'], ['audable', 'audible'], ['supervize', 'supervise'], ['provid', 'provide'], ['vidio', 'video']] },
oops: { say: 'Gavriel spelled vision as vizion. Why is it wrong?', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel',
 wrote: 'The eye doctor checked my <b>vizion</b>.', opts: ['The root is vis: spell it with an s.', 'The root is viz: vizion.', 'The root is vid: vidion.'], right: 0, n: 's',
 why: 'vis + ion: <b>vision</b>.', pay: 'Keep the root whole!', w: 'vision' },
done: { say: 'I can spell vis, vid and aud words!', pic: '/pics/ws6-sc-photowall.webp', alt: 'The photo wall: six school photos with blank caption plates', home: 'Name 3 things you see and 3 you hear. Spell a root word for each.' }
});
