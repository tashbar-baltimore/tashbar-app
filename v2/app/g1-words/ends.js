/* v2/app/g1-words/ends.js: Grade 1 reading, rung G1-R23 (docs/v2-all/K1-MOVE.md). I can read words that end in s, ing and ed. Builds on: G1-R22: two-part words.
   Maker: ../k-read/kr-unit.js, kind 'ends' (pictures: order WS1-2). Game half: Snowline level G1R23 (games/half.js, made by games/snowline/mk-ws.js from this maker's word lists). */
KRU({
id: 'g1-ends', rung: 'G1-R23', kind: 'ends', scene: 'snack', skill: "I can read words that end in s, ing and ed.", builds: "G1-R22: two-part words",
game: { game: 'snowline', skill: 'WS.G1.R23' },
known: [],
warm: function () { return __KR.joinW(); },   /* the warm-up reviews G1-R22: build a two-part word */
today: "Today: the <em>end</em> of a word.", todayPic: ['jump + ing', 'jumping'],
done: { say: "I can read word endings!", home: "Find two cups at home. Say cup, cups." }
});
