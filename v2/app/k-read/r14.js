/* v2/app/k-read/r14.js: Kindergarten reading, rung K-R14 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can hear each sound in a word. Builds on: K-R13: the letter for duck. Game half: K ABC Unit 3, boxes. Maker: kr-unit.js. */
KRU({
id: 'k-r14', rung: 'K-R14', kind: 'boxes', scene: 'reads', skill: "I can hear each sound in a word.", builds: "K-R13: the letter for duck",
game: { game: 'k-abc', skill: 'WS.GK.R14' },
known: ["s","a","t","p","i","n","m","d"], words: ["mat","sit","pin","tin","nap","man","map","dip","sad","mad","pad","tip","sip","dad"],
today: "Today: every <em>sound</em> in a word.", todayPic: null,
warm: function () { return __KR.hearSort('d'); },
done: { say: "I can hear every sound!", home: "Say mat slowly. Hold up a finger for each sound." }
});
