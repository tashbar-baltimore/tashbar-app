/* v2/app/g2-words/ws22.js: Grade 2 Word Study, Unit 22 (oi, oy).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 22: her word list (soil broil moist point toil oil toy joy coin noise), review words (crown mound) and heart words.
   Changes from the book: "boy" (Level 1) is added to the oy pile so it has 3 words; her heart word "maybe" (may + be) follows the rules and is left out (MISTAKES 2).
   Builds on: Unit 21: ou and ow. "noise" has its own say line (the silent-e rule would say "it makes i say its name").
   Engine: ws-unit.js. Code: WS.G2.U22. */
WSU({
"id": "g2-ws22",
"skill": "I can spell the sound in boy with oi and oy.",
"builds": "Unit 21: ou and ow (cloud, crown)",
"scene": {"pic": "/pics/ws-u22-soil.webp", "alt": "Avi kneels in garden soil with a trowel and holds up a shiny old coin", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 22, "y": 45, "w": 34}, "grows": {"pieces": ["/pics/ws-w-coin.webp"], "size": 3, "n": 10, "at": [[60, 88, 0], [64, 92, 0], [68, 88, 0], [72, 92, 0], [76, 88, 0], [80, 92, 0], [62, 96, 0], [70, 96, 0], [78, 96, 0], [66, 84, 0]]}},
"today": "Listen for the sound in boy. oi inside, oy at the end.",
"reteach": {"way": "where the sound is", "teach": [{"label": "coin", "title": "Say <em>coin</em>. Inside.", "parts": ["c", "oi", "n"], "notes": ["c.", "oi inside.", "n."], "end": "<b>coin</b>."}, {"label": "toy", "title": "Say <em>toy</em>. At the end.", "parts": ["t", "oy"], "notes": ["t.", "oy at the end."], "end": "<b>toy</b>."}]},
"say": {
"noise": "n · oi · s · e (the s says z, the e is silent)"
},
"tryActs": ["sent", "gap:1", "sort", "gap:0", "fix:1", "hear"],
"groups": [
{
"bin": "oi",
"tap": "oi",
"blank": "oi",
"words": [
"soil",
"broil",
"moist",
"point",
"toil",
"oil",
"coin",
"noise"
]
},
{
"bin": "oy",
"tap": "oy",
"blank": "oy",
"words": [
"toy",
"joy",
"boy"
]
}
],
"SENT": {
"soil": "Plant the seeds in the ___.",
"broil": "Ima will ___ the fish.",
"moist": "The cake is soft and ___.",
"point": "Do not ___ at people.",
"toil": "The men ___ in the hot sun all day.",
"oil": "Fry the eggs in ___.",
"toy": "Dovid got a new ___ truck.",
"joy": "We sang with ___.",
"boy": "The ___ ran to class.",
"coin": "I put a ___ in the tzedakah box.",
"noise": "The drum made a lot of ___."
},
"CLUE": {
"toil": "to work hard",
"moist": "a bit wet",
"broil": "to heat it with a big flame",
"coin": "a dime or a cent",
"noise": "a loud sound"
},
"RHY": [
[
"boil",
[
"soil",
"oil"
],
[
"coin",
"toy"
]
],
[
"spoil",
[
"toil",
"broil"
],
[
"joy",
"point"
]
],
[
"joint",
[
"point"
],
[
"coin",
"moist",
"noise"
]
],
[
"boy",
[
"toy",
"joy"
],
[
"oil",
"coin"
]
],
[
"join",
[
"coin"
],
[
"soil",
"noise",
"toy"
]
]
],
"warm": [
[
"cloud",
"A dark cloud hid the sun."
],
[
"shout",
"Do not shout in shul."
]
],
"review": [
[
"crown",
"The king has a gold crown."
],
[
"mound",
"The mole dug a mound of dirt."
]
],
"heart": [
[
"laugh",
"We laugh at the joke."
],
[
"I'll",
"I'll help you."
]
],
"sortSay": "Tap 🔊 to hear it. Is it oi or oy?",
"sortHint": "At the end, it is oy.",
"hook": {
"label": "Dig it up",
"title": "Coin, toy: one sound.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "I found a <b>coin</b>."
},
{
"text": "A new <b>toy</b> truck."
}
],
"point": "<b>Coin</b> has oi inside. <b>Toy</b> has oy at the end."
},
"hookb": {
"kind": "pick",
"say": "Which word has oi?",
"show": "<p class=\"spsent\">The sound in boy, spelled <b>oi</b>.</p>",
"opts": [
"soil",
"joy"
],
"right": 0,
"n": "soil",
"why": "s · <b>oi</b> · l.",
"pay": "Soil has oi!"
},
"teach": [
{
"label": "oi",
"title": "Watch me spell <em>coin</em>.",
"parts": [
"c",
"oi",
"n"
],
"notes": [
"You hear k. Write <b>c</b>.",
"You hear oi in the middle. Write <b>oi</b>.",
"Write <b>n</b>."
],
"end": "The oi sound in the middle: write oi. <b>coin</b>."
},
{
"label": "oy",
"title": "Now <em>toy</em>.",
"parts": [
"t",
"oy"
],
"notes": [
"Write <b>t</b>.",
"You hear oi at the end. Write <b>oy</b>."
],
"end": "The oi sound at the end: write oy. <b>toy</b>."
},
{
"label": "oi",
"title": "Now <em>moist</em>.",
"parts": [
"m",
"oi",
"s",
"t"
],
"notes": [
"Write <b>m</b>.",
"You hear oi. In moist it is <b>oi</b>.",
"Write <b>s</b>.",
"Write <b>t</b>."
],
"end": "Moist has oi in the middle too."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"joy\"? Who's right?",
"show": "<p class=\"spsent\">We sang with ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "joy"
},
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "joi"
}
],
"c": "jooy",
"right": 0,
"why": "At the end, oi is <b>oy</b>: j · oy.",
"pay": "Avi wrote oy!",
"hint": "The sound is at the end."
},
"we3": {
"w": "oil",
"hint": "The oi sound at the start: oi."
},
"par": {
"who": "Avi",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "Zeidy and I dug in the soyl. I found an old coyn! Zeidy said, \"What joi!\" Then he let me hold the rake. My hands got moyst and black. A bug made a big noyse, and I let out a shout. At the end, Zeidy gave me a toi rake to keep.",
"fix": [
[
"soyl",
"soil"
],
[
"coyn",
"coin"
],
[
"joi",
"joy"
],
[
"moyst",
"moist"
],
[
"noyse",
"noise"
],
[
"toi",
"toy"
]
]
},
"oops": {
"say": "Dovid wrote poynt. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Do not <b>poynt</b> at people.",
"opts": [
"Inside a word, oi is often oi.",
"He left out the t.",
"Point has two n's."
],
"right": 0,
"n": "oi",
"why": "<b>Point</b> has <b>oi</b> inside.",
"pay": "Point has oi!",
"w": "point"
},
"done": {
"say": "I can spell oi and oy!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "oi|oy"
});
