/* v2/app/k-read/r23.js: Kindergarten reading, rung K-R23 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of horse. Builds on: K-R22: the letter for rabbit. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r23', rung: 'K-R23', kind: 'letter', scene: 'snack', skill: "I can find the letter for the start of horse.", builds: "K-R22: the letter for rabbit",
game: { game: 'k-abc', skill: 'WS.GK.R23' },
L: 'h', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r"],
today: "Today: a <em>new letter</em>.", todayPic: ['h', 'horse'],
warm: function () { return __KR.hearSort('r'); },
done: { say: "I know a new letter!", home: "Find 2 things that start like horse." }
});
