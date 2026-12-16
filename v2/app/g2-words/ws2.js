/* v2/app/g2-words/ws2.js: Grade 2 Word Study, Unit 2 (Short e, o and u).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 2: her word list, review and heart words, word sort, rhymes, meanings, sentences, proofread paragraph and spelling test.
   Changes from the book: boys' names in sentences. Builds on: Unit 1: short a and short i. Engine: ws-unit.js. */
WSU({
"id": "g2-ws2",
"skill": "I can spell words with short e, short o and short u.",
"builds": "Unit 1: short a and short i",
"groups": [
{
"bin": "short e (as in red)",
"tap": "short e",
"words": [
"went",
"tell",
"pet"
]
},
{
"bin": "short o (as in mop)",
"tap": "short o",
"words": [
"job",
"fog",
"not"
]
},
{
"bin": "short u (as in nut)",
"tap": "short u",
"words": [
"tug",
"hut",
"tub",
"bun"
]
}
],
"SENT": {
"pet": "Chaim has a ___ fish.",
"tell": "I will ___ Yossi how to get to my house.",
"went": "Gavi and Sam ___ to the park.",
"not": "It is ___ fun to be sick.",
"tub": "Eli had a bath in the ___.",
"hut": "Abba and I slept in a ___ on the hill.",
"job": "It is my ___ to feed the sheep.",
"bun": "I ate a ___ with jam.",
"tug": "The dog will ___ at the rope.",
"fog": "I could not see the bus in the thick ___."
},
"CLUE": {
"job": "work you must do",
"fog": "a thick mist on the ground",
"hut": "a home that is not big",
"tub": "you take a bath in it",
"bun": "you eat it; it is round and soft"
},
"RHY": [
[
"net",
[
"pet",
"wet"
],
[
"tub",
"job"
]
],
[
"hot",
[
"not",
"pot"
],
[
"fog",
"hut"
]
],
[
"rub",
[
"tub",
"cub"
],
[
"bun",
"tell"
]
],
[
"bell",
[
"tell",
"sell"
],
[
"pet",
"tug"
]
],
[
"sun",
[
"bun",
"fun"
],
[
"not",
"went"
]
]
],
"warm": [
[
"had",
"Max had a nap."
],
[
"will",
"I will help."
]
],
"review": [
[
"fix",
"Can you fix it?"
],
[
"has",
"Dan has a red pen."
]
],
"heart": [
[
"one",
"I have one hat."
],
[
"or",
"Is it a cat or a dog?"
],
[
"see",
"I see a bird."
]
],
"sortSay": "Sort by the vowel sound.",
"sortHint": "Say each word. What vowel do you hear?",
"hook": {
"label": "The pet sheep",
"title": "Short e and short u.",
"pic": "/pics/ws-u02-lamb.webp",
"alt": "Chaim washes a happy lamb in a tub",
"pair": [
{"text": "Chaim has a <b>pet</b>.", "pic": "/pics/ws-w-lamb.webp", "alt": "A white lamb"},
{"text": "He gets a bath in a <b>tub</b>.", "pic": "/pics/ws-w-tub.webp", "alt": "A round metal washtub"}
],
"point": "<b>Pet</b> has short e. <b>Tub</b> has short u."
},
"hookb": {
"kind": "pick",
"say": "Which word has the sound in egg?",
"show": "<p class=\"spsent\">/e/ as in <b>egg</b></p>",
"opts": [
"pet",
"job"
],
"right": 0,
"n": "pet",
"why": "p · <b>e</b> · t. The middle sound is /e/, like egg. <b>pet</b>.",
"pay": "Pet has short e!"
},
"teach": [
{
"label": "short e",
"title": "Watch me spell <em>pet</em>.",
"parts": [
"p",
"e",
"t"
],
"notes": [
"First sound: /p/. Write <b>p</b>.",
"Middle sound: /e/, like egg. Write <b>e</b>.",
"Last sound: /t/. Write <b>t</b>."
],
"end": "Short e: pet."
},
{
"label": "short o",
"title": "Now <em>job</em>.",
"parts": [
"j",
"o",
"b"
],
"notes": [
"First sound: /j/. Write <b>j</b>.",
"Middle sound: /o/, like mop. Write <b>o</b>.",
"Last sound: /b/. Write <b>b</b>."
],
"end": "Short o: job."
},
{
"label": "short u",
"title": "Now <em>tug</em>.",
"parts": [
"t",
"u",
"g"
],
"notes": [
"First sound: /t/. Write <b>t</b>.",
"Middle sound: /u/, like nut. Write <b>u</b>.",
"Last sound: /g/. Write <b>g</b>."
],
"end": "Short u: tug."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"tell\"? Who's right?",
"show": "<p class=\"spsent\">I will ___ Yossi a joke.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "tell"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "tel"
}
],
"right": 0,
"why": "Short e, then l at the end: write <b>ll</b>. <b>tell</b>.",
"pay": "Dovid used the ll rule!",
"hint": "Short vowel, then l at the end."
},
"we3": {
"w": "tell",
"hint": "Short vowel, then l at the end: ll."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws-bg-workshop.webp",
"alt": "A worktable with a blank sheet under a lamp",
"text": "Let me tel you of Ben. He is my peet sheep. He is nott big yet. I weint to the shop to get grass for him. I give him a bath in the tubb. It is my jobb to feed him.",
"fix": [
[
"tel",
"tell"
],
[
"peet",
"pet"
],
[
"nott",
"not"
],
[
"weint",
"went"
],
[
"tubb",
"tub"
],
[
"jobb",
"job"
]
]
},
"oops": {
"say": "Avi spelled job as jub. Why?",
"pic": "/pics/ws-pose-avi-worried.webp",
"alt": "Avi",
"wrote": "It is my <b>jub</b> to feed the sheep.",
"opts": [
"He put u. Job has short o.",
"He left out the j.",
"Job needs two b's."
],
"right": 0,
"n": "short o",
"why": "Job says /o/, like mop. Not /u/.",
"pay": "Job has short o!",
"w": "job"
},
"done": {
"say": "I can spell short e, o and u!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask someone to read you the 10 words. Spell each one."
}
});
