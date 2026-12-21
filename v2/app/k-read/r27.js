/* v2/app/k-read/r27.js: Kindergarten reading, rung K-R27 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of jar. Builds on: K-R26: the letter for lock. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r27', rung: 'K-R27', kind: 'letter', scene: 'ship', skill: "I can find the letter for the start of jar.", builds: "K-R26: the letter for lock",
game: { game: 'k-abc', skill: 'WS.GK.R27' },
L: 'j', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"], words: ["jam","jet","jog","jug","jab"],
today: "Today: a <em>new letter</em>.", todayPic: ['j', 'jar'],
warm: function () { return __KR.letterSort('l'); },
done: { say: "I know a new letter!", home: "Find a jar at home." }
});
