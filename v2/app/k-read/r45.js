/* v2/app/k-read/r45.js: Kindergarten reading, rung K-R45 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read another little story. Builds on: K-R44: a little story. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r45', rung: 'K-R45', kind: 'story', scene: 'barn', skill: "I can read another little story.", builds: "K-R44: a little story",
game: { game: 'k-abc', skill: 'WS.GK.R45' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["jar","bug","hen","web"],
story: [["Eli can dig.","digging"],["He sees a bug.","bug"],["The bug is on a web.","web"],["Eli gets a jar.","jar"],["A hen sees the jar.","hen"],["The hen has eggs.","eggs"]],
today: "Today: another <em>story</em>.", todayPic: ["He sees a bug.","bug"],
warm: function () { return __KR.build(); },
done: { say: "I read two stories!", home: "Tell Abba about Eli and the bug." }
});
