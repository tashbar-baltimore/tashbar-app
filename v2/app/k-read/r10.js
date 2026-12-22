/* v2/app/k-read/r10.js: Kindergarten reading, rung K-R10 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of igloo. Builds on: K-R9: putting sounds together. Game half: K ABC Unit 3, i-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r10', rung: 'K-R10', kind: 'letter', scene: 'tooth', skill: "I can find the letter for the start of igloo.", builds: "K-R9: putting sounds together",
game: { game: 'k-abc', skill: 'WS.GK.R10' },
L: 'i', known: ["s","a","t","p"], words: ["sit","tip","pit","sat","tap","sip"],
today: "Today: a <em>new letter</em>.", todayPic: ['i', 'igloo'],
warm: function () { return __KR.build(); },
done: { say: "I know a new letter!", home: "Find something that starts like igloo." }
});
