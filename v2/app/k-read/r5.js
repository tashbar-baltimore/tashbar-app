/* v2/app/k-read/r5.js: Kindergarten reading, rung K-R5 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of sun. Builds on: K-R4: the first sound. Game half: K ABC Unit 2, s-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r5', rung: 'K-R5', kind: 'letter', scene: 'ship', skill: "I can find the letter for the start of sun.", builds: "K-R4: the first sound",
game: { game: 'k-abc', skill: 'WS.GK.R05' },
L: 's', known: [],
today: "Today: a <em>new letter</em>.", todayPic: ['s', 'sun'],
warm: function () { return __KR.start('s'); },
done: { say: "I know a new letter!", home: "Find 3 things that start like sun." }
});
