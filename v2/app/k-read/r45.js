/* v2/app/k-read/r45.js: Kindergarten reading, rung K-R45 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read another little story. Builds on: K-R44: a little story. Game half: K ABC Unit 7, story2. Maker: kr-unit.js. */
KRU({
id: 'k-r45', rung: 'K-R45', kind: 'story', scene: 'barn', skill: "I can read another little story.", builds: "K-R44: a little story",
game: { game: 'k-abc', skill: 'WS.GK.R45' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["jar","ant","duck","web"],
story: [["Eli can dig.","digging"],["He sees an ant.","ant"],["The ant is on a web.","web"],["Eli gets a jar.","jar"],["A duck sees the jar.","duck"],["The duck has eggs.","eggs"]],
today: "Today: another <em>story</em>.", todayPic: ["He sees an ant.","ant"],
warm: function () { return __KR.build(); },
done: { say: "I read two stories!", home: "Tell Abba about Eli and the ant." }
});
