/* v2/app/k-read/r4.js: Kindergarten reading, rung K-R4 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can hear the first sound of a word. Builds on: K-R3: claps. Game half: K ABC Unit 1, sort. Maker: kr-unit.js. */
KRU({
id: 'k-r4', rung: 'K-R4', kind: 'first', scene: 'snack', skill: "I can hear the first sound of a word.", builds: "K-R3: claps",
game: { game: 'k-abc', skill: 'WS.GK.R04' },
known: [],
today: "Today: listen to the <em>first sound</em> of a word.", todayPic: null,
warm: function () { return __KR.claps(); },
done: { say: "I can hear the first sound!", home: "Find something at home that starts like sun." }
});
