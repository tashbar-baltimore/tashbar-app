/* v2/app/k-read/r45.js: Kindergarten reading, rung K-R45 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read another little story. Builds on: K-R44: a little story. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r45', rung: 'K-R45', kind: 'story', scene: 'barn', skill: "I can read another little story.", builds: "K-R44: a little story",
game: { game: 'k-abc', skill: 'WS.GK.R45' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["jar","bug","hen","web"],
story: [["Shmuli has a jar.","jar"],["A bug is in it.","bug"],["The hen sat.","hen"],["We see a web.","web"],["We see eggs.","eggs"],["Eli can dig.","digging"]],
today: "Today: another <em>story</em>.", todayPic: ["A bug is in it.","bug"],
warm: function () { return __KR.build(); },
done: { say: "I read two stories!", home: "Tell Abba the story of the jar." }
});
