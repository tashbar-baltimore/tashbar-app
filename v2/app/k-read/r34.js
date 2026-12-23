/* v2/app/k-read/r34.js: Kindergarten reading, rung K-R34 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can match big and small letters. Builds on: K-R33: letter names. Game half: K ABC Unit 7, caps. Maker: kr-unit.js. */
KRU({
id: 'k-r34', rung: 'K-R34', kind: 'caps', scene: 'barn', skill: "I can match big and small letters.", builds: "K-R33: letter names",
game: { game: 'k-abc', skill: 'WS.GK.R34' },
known: [],
today: "Today: <em>big</em> and <em>small</em> letters.", todayPic: ["B b",null],
warm: function () { return __KR.nameHear(); },
done: { say: "I know big and small letters!", home: "Find a big letter on a box at home." }
});
