/* v2/app/k-read/r22.js: Kindergarten reading, rung K-R22 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of rabbit. Builds on: K-R21: the letter for umbrella. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r22', rung: 'K-R22', kind: 'letter', scene: 'hop', skill: "I can find the letter for the start of rabbit.", builds: "K-R21: the letter for umbrella",
game: { game: 'k-abc', skill: 'WS.GK.R22' },
L: 'r', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u"],
today: "Today: a <em>new letter</em>.", todayPic: ['r', 'rabbit'],
warm: function () { return __KR.letterSort('u'); },
done: { say: "I know a new letter!", home: "Find 2 things that start like rabbit." }
});
