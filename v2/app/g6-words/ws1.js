/* v2/app/g6-words/ws1.js: Level 6 Word Study, Unit 1 (Greek roots tele, phon, graph, scope). Code WS.G6.U01.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Level 5 Unit 26 (Latin roots).
   New rule: a Greek root holds the meaning and keeps its spelling: tele = far, phon = sound, graph = write, scope = look at. In these roots ph says /f/.
   The sort hides the root: he hears the word and finds the root by its sound and meaning. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-rooftop.webp', alt: 'The rooftop at night: a telescope, the moon, and a chalkboard with four empty circles',
 places: [ { x: 28, y: 5, w: 18, h: 12, top: true }, { x: 64, y: 5, w: 18, h: 12, top: true }, { x: 86, y: 5, w: 18, h: 12, top: true } ],
 at: { x: 87, y: 55, w: 20 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[6,93],[70,93],0] } },
cast: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g6-ws1', skill: 'I can spell words with the Greek roots tele, phon, graph and scope.', builds: 'Level 5, Unit 26: Latin roots', teams: 'tele|phon|graph|scope|ph',
say: { telephone: 'tele + phon + e (ph says /f/)', microphone: 'micro + phon + e', saxophone: 'saxo + phon + e', symphony: 'sym + phon + y', headphones: 'head + phon + es', phonics: 'phon + ics',
 telegraph: 'tele + graph', autograph: 'auto + graph', paragraph: 'para + graph', graphite: 'graph + ite', biography: 'bio + graph + y',
 telescope: 'tele + scope', microscope: 'micro + scope', periscope: 'peri + scope', stethoscope: 'stetho + scope', kaleidoscope: 'kaleido + scope',
 comfortable: 'comfort + able', invisible: 'in + vis + ible', transport: 'trans + port', inspect: 'in + spect' },
groups: [
 { blank: 'phon', bin: 'phon: sound', tap: 'phon (sound)', tapSay: 'Tap the words with phon. Phon means sound.', words: ['telephone', 'microphone', 'saxophone', 'symphony', 'headphones', 'phonics'] },
 { blank: 'graph', bin: 'graph: write', tap: 'graph (write)', tapSay: 'Tap the words with graph. Graph means write.', words: ['telegraph', 'autograph', 'paragraph', 'graphite', 'biography'] },
 { blank: 'scope', bin: 'scope: look at', tap: 'scope (look at)', tapSay: 'Tap the words with scope. Scope means look at.', words: ['telescope', 'microscope', 'periscope', 'stethoscope', 'kaleidoscope'] }
],
pics: { telescope: '/pics/brass-telescope-on-stand.webp', microscope: '/pics/classic-microscope.webp' },
SENT: {
 telephone: 'Bubby called us on the ___.', microphone: 'The speaker at the dinner used a ___.', saxophone: 'Uncle Moshe blew into his ___ at the wedding.', symphony: 'The orchestra played a long ___.', headphones: 'Yossi put on his ___ to hear the shiur.', phonics: 'Little Avi learns ___: the sounds of the letters.',
 telegraph: 'Long ago, the ___ sent news in dots and dashes.', autograph: 'The author signed his ___ in my book.', paragraph: 'Read the first ___ of the story.', graphite: 'The ___ in a pencil makes the gray line.', biography: 'I read a ___ of the Chofetz Chaim: the story of his life.',
 telescope: 'We saw the moon through a ___.', microscope: 'A ___ makes tiny things look big.', periscope: 'From inside the submarine, the sailor looked out with a ___.', stethoscope: 'The doctor listened to my heart with a ___.', kaleidoscope: 'Turn the ___ to see the colors change.'
},
CLUE: { periscope: 'a tube to look out from under the water', kaleidoscope: 'a tube of colors that change when you turn it', biography: 'the story of a person’s life', symphony: 'a long piece of music for a big orchestra', graphite: 'the soft gray part inside a pencil', stethoscope: 'what a doctor uses to hear your heart' },
RHY: [ ['laugh', ['graph', 'half'], ['grape', 'scope']], ['rope', ['scope', 'hope'], ['shop', 'phone']], ['bone', ['phone', 'stone'], ['bun', 'graph']] ],
warm: [ ['portable', 'This radio is portable.'], ['spectator', 'The spectator cheered for the team.'] ],
review: [ ['transport', 'Trucks transport food to the store.'], ['inspect', 'Abba will inspect the sukkah.'] ],
heart: [ ['island', 'We sailed to a small island.'], ['busy', 'The kitchen is busy before Shabbos.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Which root do you hear?',
hook: { label: 'Look far, look close', title: 'Each root has a meaning.', pic: '/pics/ws6-sc-rooftop.webp', alt: 'The rooftop at night: a telescope, the moon, and a chalkboard with four empty circles',
 pair: [ { text: 'A <b>telescope</b> looks far.', pic: '/pics/brass-telescope-on-stand.webp', alt: 'An old brass telescope on a stand' },
         { text: 'A <b>microscope</b> looks close.', pic: '/pics/classic-microscope.webp', alt: 'A microscope on a table' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We saw the moon through a ___.</p>', opts: ['teleskope', 'telescope'], right: 1, n: 'telescope',
 why: 'tele + scope: <b>telescope</b>.', pay: 'telescope!' },
teach: [
 { label: 'phon', title: 'Watch me spell <em>telephone</em>.', parts: ['tele', 'phon', 'e'], notes: ['First part: <b>tele</b>, far.', 'Root: <b>phon</b>, sound. Here ph says /f/.', 'Then a silent <b>e</b>.'], end: 'tele + phon + e: telephone. A sound from far away.' },
 { label: 'graph', title: 'Now <em>autograph</em>.', parts: ['auto', 'graph'], notes: ['First part: <b>auto</b>, self.', 'Root: <b>graph</b>, write. Spell it with ph.'], end: 'auto + graph: autograph. Your name, written by you.' },
 { label: 'scope', title: 'Now <em>microscope</em>.', parts: ['micro', 'scope'], notes: ['First part: <b>micro</b>, small.', 'Root: <b>scope</b>, look at. Spell it with a c.'], end: 'micro + scope: microscope. It looks at small things.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">Read the first ___ of the story.</p>',
 opts: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'paragraph' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'paragraf' } ], right: 0, c: 'parragraph',
 why: 'The root is graph: it ends in ph, and para has one r. <b>Paragraph</b>.', pay: 'Yoni kept the root!', hint: 'Spell the root graph with ph.' },
we3: { w: 'periscope', hint: 'It is peri, then scope.' },
par: { who: 'Yehuda', pic: '/pics/brass-telescope-on-stand.webp', alt: 'An old brass telescope on a three-legged stand',
 text: 'Last night Zeidy set up his telescoap in the yard. We saw the moon up close. I called my friend on the telefone. He came over with his microscop. He showed me a biografy of a great rav. Then I wrote a paragraf about the night. Zeidy signed it with his autograf.',
 fix: [['telescoap', 'telescope'], ['telefone', 'telephone'], ['microscop', 'microscope'], ['biografy', 'biography'], ['paragraf', 'paragraph'], ['autograf', 'autograph']] },
oops: { say: 'Akiva spelled microscope as microskope. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'A <b>microskope</b> makes tiny things look big.', opts: ['The root is scope: spell it with a c.', 'The root is scope: spell it with a k.', 'It sounds like k, so write k.'], right: 0, n: 'c',
 why: 'micro + scope: <b>microscope</b>.', pay: 'Keep the root whole!', w: 'microscope' },
done: { say: 'I can spell words with Greek roots!', pic: '/pics/ws6-sc-rooftop.webp', alt: 'The rooftop at night: a telescope, the moon, and a chalkboard with four empty circles', home: 'Find 3 things at home with a Greek root. Spell each one.' }
});
