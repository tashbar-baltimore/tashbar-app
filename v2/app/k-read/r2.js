/* v2/app/k-read/r2.js: Kindergarten reading, rung K-R2 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can hear words that rhyme. Builds on: K-R1: left to right. Game half: K ABC Unit 1, rhyme. Maker: kr-unit.js. */
KRU({
id: 'k-r2', rung: 'K-R2', kind: 'rhyme', scene: 'hop', skill: "I can hear words that rhyme.", builds: "K-R1: left to right",
game: { game: 'k-abc', skill: 'WS.GK.R02' },
known: [],
today: "Today: words that <em>rhyme</em>.", todayPic: null,
warm: function () { return __KR.order(); },
done: { say: "I can hear rhymes!", home: "Say a word that rhymes with cat." }
});
