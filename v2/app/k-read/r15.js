/* v2/app/k-read/r15.js: Kindergarten reading, rung K-R15 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read and build words with 8 letters. Builds on: K-R14: every sound in a word. Game half: K ABC Review A, opener. Maker: kr-unit.js. */
KRU({
id: 'k-r15', rung: 'K-R15', kind: 'review', scene: 'barn', skill: "I can read and build words with 8 letters.", builds: "K-R14: every sound in a word",
game: { game: 'k-abc', skill: 'WS.GK.R15' },
known: ["s","a","t","p","i","n","m","d"], words: ["sat","pin","tap","man","dip","sad","map","tin"],
today: "Today: all our <em>letters</em>.", todayPic: null,
warm: function () { return __KR.build(); },
done: { say: "I know 8 letters!", home: "Build a word with your letters and read it to Abba." }
});
