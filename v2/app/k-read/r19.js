/* v2/app/k-read/r19.js: Kindergarten reading, rung K-R19 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of kite, and hear it at the end of duck. Builds on: K-R18: the letter for cat. Game half: K ABC Unit 4, k-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r19', rung: 'K-R19', kind: 'letter', scene: 'snow', skill: "I can find the letter for the start of kite, and hear it at the end of duck.", builds: "K-R18: the letter for cat",
game: { game: 'k-abc', skill: 'WS.GK.R19' },
L: 'k', ck: true, known: ["s","a","t","p","i","n","m","d","g","o","c"],
today: "Today: a <em>new letter</em>.", todayPic: ['k', 'kite'],
warm: function () { return __KR.letter('c'); },
done: { say: "I know a new letter!", home: "Say sock and duck. Hear the sound at the end?" }
});
