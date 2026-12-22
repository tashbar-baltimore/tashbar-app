/* v2/app/k-read/r33.js: Kindergarten reading, rung K-R33 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can name the letters in ABC order. Builds on: K-R32: x and qu. Game half: K ABC Unit 7, abc. Maker: kr-unit.js. */
KRU({
id: 'k-r33', rung: 'K-R33', kind: 'names', scene: 'snow', skill: "I can name the letters in ABC order.", builds: "K-R32: x and qu",
game: { game: 'k-abc', skill: 'WS.GK.R33' },
known: [],
today: "Today: letter <em>names</em>.", todayPic: ["a b c",null],
warm: function () { return __KR.readPic(['cat', 'sun', 'pin', 'pot', 'hen', 'bug', 'map', 'van']); },
done: { say: "I know the letter names!", home: "Sing the ABC song with Abba." }
});
