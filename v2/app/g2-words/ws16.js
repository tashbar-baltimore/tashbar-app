/* v2/app/g2-words/ws16.js: Grade 2 Word Study, Unit 16 (Silent letters).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 16: her word list (comb crumb scene scent gnat sign knife know wrist writing), review words (cube music) and heart words.
   Changes from the book: boys' names; her heart word "eat" is left out (ea says long e: it follows the rule, MISTAKES 2). Builds on: Unit 9: two letters, one sound.
   The sort hides the silent pair on each card (he taps the speaker to hear it), so he sorts by remembering the spelling, not by looking (MISTAKES 7c).
   Engine: ws-unit.js. Code: WS.G2.U16. */
WSU({
"id": "g2-ws16",
"skill": "I can spell words with a silent letter: kn, wr, gn, mb and sc.",
"builds": "Unit 9: two letters that make one sound (sh, ch, th)",
"scene": {"pic": "/pics/ws-u16-snack.webp", "alt": "Chaim cuts yellow cheese at a kitchen table while friends and Zaidy watch", "places": [{"x": 10, "y": 87, "w": 19, "h": 17}, {"x": 30, "y": 87, "w": 19, "h": 17}, {"x": 50, "y": 87, "w": 19, "h": 17}, {"x": 70, "y": 87, "w": 19, "h": 17}, {"x": 90, "y": 87, "w": 19, "h": 17}], "at": {"x": 40, "y": 92, "w": 34}, "grows": {"pieces": ["/pics/ws2-g-cracker.webp"], "size": 4, "n": 10, "at": [[66, 70, 0], [72, 74, 0], [78, 70, 0], [84, 74, 0], [90, 70, 0], [69, 78, 0], [75, 78, 0], [81, 78, 0], [87, 78, 0], [63, 74, 0]]}},
"today": "Some letters are quiet: kn, wr, mb.",
"reteach": {"way": "cover the quiet letter, then write it", "teach": [{"label": "knife", "title": "Say <em>knife</em>. We do not hear k.", "parts": ["k", "n", "i", "f", "e"], "notes": ["k: quiet. We still write it.", "n.", "i says its name.", "f.", "e."], "end": "<b>knife</b>."}, {"label": "comb", "title": "Say <em>comb</em>. We do not hear b.", "parts": ["c", "o", "m", "b"], "notes": ["c.", "o says its name.", "m.", "b: quiet."], "end": "<b>comb</b>."}]},
"tryActs": ["sort", "gap:0", "gap:2", "sent", "fix:4", "sortBig"],
"groups": [
{
"bin": "kn",
"tap": "kn",
"blank": "^kn",
"words": [
"knife",
"know"
]
},
{
"bin": "wr",
"tap": "wr",
"blank": "^wr",
"words": [
"wrist",
"writing"
]
},
{
"bin": "gn",
"tap": "gn",
"blank": "gn",
"words": [
"gnat",
"sign"
]
},
{
"bin": "mb",
"tap": "mb",
"blank": "mb$",
"words": [
"comb",
"crumb"
]
},
{
"bin": "sc",
"tap": "sc",
"blank": "^sc",
"words": [
"scene",
"scent"
]
}
],
"SENT": {
"comb": "A ___ has lots of teeth.",
"crumb": "A ___ of cake fell on the rug.",
"scene": "The last ___ of the play was fun.",
"scent": "The rose has a sweet ___.",
"gnat": "A ___ is a bug that flies and bites.",
"sign": "Stop at the red ___.",
"knife": "Cut the cheese with a ___.",
"know": "I ___ the way home.",
"wrist": "Avi has a watch on his ___.",
"writing": "Dovid is ___ a note."
},
"CLUE": {
"gnat": "a bug that flies and bites",
"scent": "a smell",
"scene": "one part of a play",
"wrist": "the part of your arm that bends by your hand",
"crumb": "a bit of cake"
},
"RHY": [
[
"home",
[
"comb",
"foam"
],
[
"crumb",
"know"
]
],
[
"drum",
[
"crumb",
"plum"
],
[
"comb",
"scent"
]
],
[
"bent",
[
"scent",
"tent"
],
[
"scene",
"sign"
]
],
[
"line",
[
"sign",
"fine"
],
[
"knife",
"gnat"
]
],
[
"list",
[
"wrist",
"fist"
],
[
"writing",
"sign"
]
],
[
"bat",
[
"gnat",
"cat"
],
[
"knife",
"scene"
]
]
],
"warm": [
[
"cute",
"The lamb is cute."
],
[
"few",
"I have a few dimes."
]
],
"review": [
[
"cube",
"An ice cube is cold."
],
[
"music",
"We like music."
]
],
"heart": [
[
"very",
"It is very cold."
],
[
"don't",
"I don't like rain."
]
],
"sortSay": "Tap 🔊 to hear it. Sort by the silent part.",
"sortHint": "Say the word. Then think: which two letters start or end it?",
"hook": {
"label": "Snack time",
"title": "You see it. You do not say it.",
"pic": "/pics/ws-bg-kitchen.webp",
"alt": "A home kitchen table with apple slices, milk and a notebook",
"pair": [
{
"text": "Cut it with a <b>knife</b>."
},
{
"text": "Pick up the <b>crumb</b>."
}
],
"point": "<b>Knife</b> has a k you do not say. <b>Crumb</b> has a b you do not say."
},
"hookb": {
"kind": "pick",
"say": "Which word starts with kn?",
"show": "<p class=\"spsent\">A k you do not say: <b>kn</b>, as in knife.</p>",
"opts": [
"know",
"gnat"
],
"right": 0,
"n": "know",
"why": "<b>kn</b> · ow. The k is silent.",
"pay": "Know has kn!"
},
"teach": [
{
"label": "kn",
"title": "Watch me spell <em>knife</em>.",
"parts": [
"kn",
"i",
"f",
"e"
],
"notes": [
"You hear n. This time it is <b>kn</b>. We do not say the k.",
"Long i. Write <b>i</b>.",
"Write <b>f</b>.",
"Add a silent <b>e</b>."
],
"end": "The kn says n: knife."
},
{
"label": "mb",
"title": "Now <em>comb</em>.",
"parts": [
"c",
"o",
"mb"
],
"notes": [
"You hear k. Write <b>c</b>.",
"Long o. Write <b>o</b>.",
"m at the end. This time it is <b>mb</b>. We do not say the b."
],
"end": "The mb at the end says m: comb."
},
{
"label": "wr",
"title": "Now <em>wrist</em>.",
"parts": [
"wr",
"i",
"s",
"t"
],
"notes": [
"You hear r. This time it is <b>wr</b>. We do not say the w.",
"Short i. Write <b>i</b>.",
"Write <b>s</b>.",
"Write <b>t</b>."
],
"end": "The wr says r: <b>wrist</b>.", "we": {"w": "sign", "hint": "You hear n at the end. Here it is gn."}
}, {"label": "sc", "title": "Now <em>scene</em>.", "parts": ["sc", "e", "n", "e"], "notes": ["You hear s. This time it is <b>sc</b>. We do not say the c.", "Long e. Write <b>e</b>.", "Write <b>n</b>.", "Add a silent <b>e</b>. It makes e say its name."], "end": "The sc says s: <b>scene</b>.", "we": {"w": "scent", "hint": "Like scene: sc says s."}}
],
"who": {
"kind": "who",
"say": "How do you spell \"knife\"? Who's right?",
"show": "<p class=\"spsent\">Cut the cheese with a ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "nife"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "knife"
}
],
"c": "knif",
"right": 1,
"why": "Knife starts with <b>kn</b>. The k is silent. It ends with a silent <b>e</b>: <b>knife</b>.",
"pay": "Avi wrote the silent k and the silent e!",
"hint": "Its first part has a k you do not say."
},
"we3": {
"w": "comb",
"hint": "A b you do not say, at the end."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws-bg-desk.webp",
"alt": "A wooden desk with an open notebook, a pencil and a lamp",
"text": "We put on a play in class. I am the king. In one seen, I hold a nife to cut a cake. Then I sine a note with my name. A nat lands on my rist, and I jump! I no it will be fun.",
"fix": [
[
"seen",
"scene"
],
[
"nife",
"knife"
],
[
"sine",
"sign"
],
[
"nat",
"gnat"
],
[
"rist",
"wrist"
],
[
"no",
"know"
]
]
},
"oops": {
"say": "Dovid wrote crum. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "A <b>crum</b> of cake fell on the rug.",
"opts": [
"Crumb ends in mb.",
"He left out the r.",
"Crumb needs an e at the end."
],
"right": 0,
"n": "mb",
"why": "<b>Crumb</b> ends in <b>mb</b>. We do not say the b.",
"pay": "Crumb has mb!",
"w": "crumb"
},
"done": {
"say": "I can spell words with silent letters!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "kn|wr|gn|mb|sc|ow"
});
