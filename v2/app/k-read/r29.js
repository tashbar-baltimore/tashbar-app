/* v2/app/k-read/r29.js: Kindergarten reading, rung K-R29 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of web. Builds on: K-R28: the letter for van. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r29', rung: 'K-R29', kind: 'letter', scene: 'sukkah', skill: "I can find the letter for the start of web.", builds: "K-R28: the letter for van",
game: { game: 'k-abc', skill: 'WS.GK.R29' },
L: 'w', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v"],
today: "Today: a <em>new letter</em>.", todayPic: ['w', 'web'],
warm: function () { return __KR.hearSort('v'); },
done: { say: "I know a new letter!", home: "Find a window at home." }
});
