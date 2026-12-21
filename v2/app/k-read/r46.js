/* v2/app/k-read/r46.js: Kindergarten reading, rung K-R46 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read! Builds on: K-R45: another story. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r46', rung: 'K-R46', kind: 'story', scene: 'reads', skill: "I can read!", builds: "K-R45: another story",
game: { game: 'k-abc', skill: 'WS.GK.R46' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["fish","sun","hat","cat"],
story: [["Eli can read.","reading"],["He sees a fish.","fish"],["He sees a cat.","cat"],["He sees a hat.","hat"],["The sun is up.","sun"],["Eli can sing.","singing"]],
today: "Today: <em>I can read!</em>", todayPic: ["Eli can read.","reading"],
warm: function () { return __KR.build(); },
done: { say: "I can read! Kindergarten reading is done!", home: "Read a book with Abba." }
});
