/* v2/app/k-read/r3.js: Kindergarten reading, rung K-R3 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can clap the parts of a word. Builds on: K-R2: rhymes. Game half: K ABC Unit 1, clap. Maker: kr-unit.js. */
KRU({
id: 'k-r3', rung: 'K-R3', kind: 'claps', scene: 'barn', skill: "I can clap the parts of a word.", builds: "K-R2: rhymes",
game: { game: 'k-abc', skill: 'WS.GK.R03' },
known: [],
today: "Today: <em>clap</em> the parts of a word.", todayPic: null,
warm: function () { return __KR.rhymeSort(); },
done: { say: "I can clap the parts!", home: "Clap your name. How many claps?" }
});
