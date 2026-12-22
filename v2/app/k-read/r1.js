/* v2/app/k-read/r1.js: Kindergarten reading, rung K-R1 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read pictures from left to right. Builds on: Listening to a story. Game half: K ABC Unit 1, train. Maker: kr-unit.js. */
KRU({
id: 'k-r1', rung: 'K-R1', kind: 'order', scene: 'snow', skill: "I can read pictures from left to right.", builds: "Listening to a story",
game: { game: 'k-abc', skill: 'WS.GK.R01' },
known: [],
today: "Today: we read from <em>left to right</em>.", todayPic: null,
warm: function () { return __KR.hearPic(); },
done: { say: "I read from left to right!", home: "Point to the words in a book as Abba reads: left to right." }
});
