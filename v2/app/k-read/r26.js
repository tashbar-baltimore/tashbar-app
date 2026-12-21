/* v2/app/k-read/r26.js: Kindergarten reading, rung K-R26 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of lock. Builds on: K-R25: the letter for fish. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r26', rung: 'K-R26', kind: 'letter', scene: 'snow', skill: "I can find the letter for the start of lock.", builds: "K-R25: the letter for fish",
game: { game: 'k-abc', skill: 'WS.GK.R26' },
L: 'l', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f"], words: ["lip","lid","lap","log","lot","leg","lug","let"],
today: "Today: a <em>new letter</em>.", todayPic: ['l', 'lock'],
warm: function () { return __KR.hearSort('f'); },
done: { say: "I know a new letter!", home: "Find a lock at home." }
});
