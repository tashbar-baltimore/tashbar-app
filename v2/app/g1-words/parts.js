/* v2/app/g1-words/parts.js: Grade 1 reading, rung G1-R22 (docs/v2-all/K1-MOVE.md). I can read a long word in two parts. Builds on: G1-R21: oo (moon, book).
   Maker: ../k-read/kr-unit.js, kind 'parts' (pictures: order WS1-2). Game half: Snowline level G1R22 (games/half.js, made by games/snowline/mk-ws.js from this maker's word lists). */
KRU({
id: 'g1-parts', rung: 'G1-R22', kind: 'parts', scene: 'ship', skill: "I can read a long word in two parts.", builds: "G1-R21: oo (moon, book)",
game: { game: 'snowline', skill: 'WS.G1.R22' },
known: [],
warm: function () { return __KR.claps(); },   /* the warm-up: clap the parts of a word (K-R3), the step before reading them */
today: "Today: long words have <em>parts</em>.", todayPic: ['sun + set', 'sunset'],
done: { say: "I can read long words!", home: "Read napkin and sunset to Abba." }
});
