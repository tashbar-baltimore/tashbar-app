/* v2/app/k-read/r44.js: Kindergarten reading, rung K-R44 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can listen to a little story, then read it. Builds on: K-R43: sh, ch, th. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r44', rung: 'K-R44', kind: 'story', scene: 'snow', skill: "I can listen to a little story, then read it.", builds: "K-R43: sh, ch, th",
game: { game: 'k-abc', skill: 'WS.GK.R44' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["hat","cat","sun","van"],
story: [["Eli has a hat.","hat"],["A cat naps.","cat"],["The sun is hot.","sun"],["Abba has a van.","van"],["Eli can kick.","kicking"],["I see cups.","cups"]],
today: "Today: a little <em>story</em>.", todayPic: ["Eli has a hat.","hat"],
done: { say: "I can read a story!", home: "Read the story to Abba." }
});
