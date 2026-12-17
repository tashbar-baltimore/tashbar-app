/* v2/app/g2-words/ws21.js: Grade 2 Word Study, Unit 21 (ou, ow).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 21: her word list (sound mound cloud shout pound clown brown crown howl growl), review words (chair where) and heart words.
   Changes from the book: her heart word "myself" (my + self) follows the rules, so it is left out (MISTAKES 2). Builds on: Level 1: ou, ow, oi and oy.
   The rule is taught with "often" (crowd, noun, foul break it: MISTAKES 1).
   Engine: ws-unit.js. Code: WS.G2.U21. */
WSU({
"id": "g2-ws21",
"skill": "I can spell /ow/ with ou and ow.",
"builds": "Level 1: ou, ow, oi and oy (out, cow)",
"groups": [
{
"bin": "ou",
"tap": "ou",
"blank": "ou",
"words": [
"sound",
"mound",
"cloud",
"shout",
"pound"
]
},
{
"bin": "ow",
"tap": "ow",
"blank": "ow",
"words": [
"clown",
"brown",
"crown",
"howl",
"growl"
]
}
],
"SENT": {
"sound": "I like the ___ of rain.",
"mound": "The dog dug a ___ of dirt.",
"cloud": "A dark ___ hid the sun.",
"shout": "Do not ___ in shul.",
"pound": "Abba will ___ the nail in.",
"clown": "On Purim, Eli was a ___ with a red nose.",
"brown": "The bear is big and ___.",
"crown": "The king has a gold ___.",
"howl": "The dog will ___ at night.",
"growl": "The dog will ___ if you tug its tail."
},
"CLUE": {
"mound": "a heap of dirt",
"shout": "to yell",
"pound": "to hit hard",
"howl": "a long, sad cry of a dog",
"crown": "a gold ring a king wears"
},
"RHY": [
[
"round",
[
"sound",
"pound"
],
[
"brown",
"cloud"
]
],
[
"loud",
[
"cloud",
"proud"
],
[
"sound",
"crown"
]
],
[
"out",
[
"shout",
"spout"
],
[
"sound",
"howl"
]
],
[
"town",
[
"clown",
"crown"
],
[
"cloud",
"growl"
]
],
[
"owl",
[
"howl",
"growl"
],
[
"shout",
"clown"
]
]
],
"warm": [
[
"bear",
"A big brown bear ate the fish."
],
[
"pair",
"I got a new pair of socks."
]
],
"review": [
[
"chair",
"Sit on the chair."
],
[
"where",
"I do not know where my hat is."
]
],
"heart": [
[
"been",
"I have been sick."
],
[
"pushed",
"He pushed the cart."
]
],
"sortSay": "Tap 🔊 to hear it. Is it ou or ow?",
"sortHint": "Before n or l, it is often ow.",
"hook": {
"label": "A dark cloud",
"title": "Cloud, clown: one sound.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "A dark <b>cloud</b>.",
"pic": "/pics/ws-w-cloud.webp",
"alt": "A cloud"
},
{
"text": "A <b>clown</b> on Purim."
}
],
"point": "<b>Cloud</b> has ou. <b>Clown</b> has ow. Both say /ow/."
},
"hookb": {
"kind": "pick",
"say": "Which word has ow?",
"show": "<p class=\"spsent\">/ow/ with <b>ow</b>, as in cow.</p>",
"opts": [
"growl",
"sound"
],
"right": 0,
"n": "growl",
"why": "gr · <b>ow</b> · l.",
"pay": "Growl has ow!"
},
"teach": [
{
"label": "ou",
"title": "Watch me spell <em>cloud</em>.",
"parts": [
"c",
"l",
"ou",
"d"
],
"notes": [
"/k/. Write <b>c</b>.",
"/l/. Write <b>l</b>.",
"/ow/. In cloud it is <b>ou</b>.",
"/d/. Write <b>d</b>."
],
"end": "Before d or t, /ow/ is often ou: cloud."
},
{
"label": "ow",
"title": "Now <em>crown</em>.",
"parts": [
"c",
"r",
"ow",
"n"
],
"notes": [
"/k/. Write <b>c</b>.",
"/r/. Write <b>r</b>.",
"/ow/. In crown it is <b>ow</b>.",
"/n/. Write <b>n</b>."
],
"end": "Before n or l, /ow/ is often ow: crown."
},
{
"label": "ou",
"title": "Now <em>shout</em>.",
"parts": [
"sh",
"ou",
"t"
],
"notes": [
"/sh/. Write <b>sh</b>.",
"/ow/. In shout it is <b>ou</b>.",
"/t/. Write <b>t</b>."
],
"end": "The ou says /ow/: shout."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"brown\"? Who's right?",
"show": "<p class=\"spsent\">The bear is big and ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "broun"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "brown"
}
],
"c": "bron",
"right": 1,
"why": "Before n, /ow/ is often <b>ow</b>: br · ow · n.",
"pay": "Avi wrote ow!",
"hint": "It ends with n. Think of crown."
},
"we3": {
"w": "pound",
"hint": "Before d, it is often ou."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "We had a fun Purim. I was a cloun with a big red nose. Eli had a gold croun. Then a dark clowd came, and we ran in. We got a scare from a loud sownd. It was the dog! He let out a houl. Abba had to showt, \"Hush!\"",
"fix": [
[
"cloun",
"clown"
],
[
"croun",
"crown"
],
[
"clowd",
"cloud"
],
[
"sownd",
"sound"
],
[
"houl",
"howl"
],
[
"showt",
"shout"
]
]
},
"oops": {
"say": "Dovid wrote groul. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "The dog will <b>groul</b> if you tug its tail.",
"opts": [
"Growl has ow, like owl.",
"He left out the r.",
"Growl has two l's."
],
"right": 0,
"n": "ow",
"why": "<b>Growl</b> has <b>ow</b>, like owl.",
"pay": "Growl has ow!",
"w": "growl"
},
"done": {
"say": "I can spell ou and ow!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "ou|ow"
});
