/* v2/app/k-read/r37.js: Kindergarten reading, rung K-R37 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can hear every sound in a longer word. Builds on: K-R36: read a short word. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r37', rung: 'K-R37', kind: 'boxes', scene: 'reads', skill: "I can hear every sound in a longer word.", builds: "K-R36: read a short word",
game: { game: 'k-abc', skill: 'WS.GK.R37' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["nest","tent","milk","jump","sand","flag","frog","stop","hand","pond"], small: ["cat","sun","pin","hot","bed"],
today: "Today: every <em>sound</em>, in longer words.", todayPic: ["n e s t","nest"],
warm: function () { return __KR.build(); },
done: { say: "I can hear every sound!", home: "Say nest slowly. Hold up a finger for each sound." }
});
