/* v2/app/k-read/r6.js: Kindergarten reading, rung K-R6 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of apple. Builds on: K-R5: the letter for sun. Game half: K ABC Unit 2, a-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r6', rung: 'K-R6', kind: 'letter', scene: 'cake', skill: "I can find the letter for the start of apple.", builds: "K-R5: the letter for sun",
game: { game: 'k-abc', skill: 'WS.GK.R06' },
L: 'a', known: ["s"],
today: "Today: a <em>new letter</em>.", todayPic: ['a', 'apple'],
warm: function () { return __KR.hearSort('s'); },
done: { say: "I know a new letter!", home: "Find 2 things that start like apple." }
});
