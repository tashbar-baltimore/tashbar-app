/* v2/app/reading/t0051.js: Reading Grade 4, Review Room T-0051 (version 5) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0051.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0051.L04', game: { game: 'word-tower', skill: 'RDG.RR0051.L04' } }, {
 "id": "rd-t0051",
 "rr": "T-0051",
 "version": 5,
 "skill": "I can use signal words like then, because and but to tell how a part of a text is built: time order, cause and effect, or compare.",
 "builds": [
  "T-0046 READ.VOC.L05.06 As Brave as a Lion (Grade 4 step of this ladder: how words work in a text)",
  "T-0045 READ.VOC.L04.03 Literal or Not (Grade 3, the review page)",
  "1.0 READ.LIT.L05.06 What Did He Learn? (the lesson before it on the 1.0 path)"
 ],
 "grade": "4",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/thin-crescent-moon-blue-sky.webp",
   "alt": "A thin curved moon in a dark blue evening sky.",
   "title": "The Pull of the Moon",
   "say": "Small words like then, because and but are signal words. They show how a text is built. Read about the moon and find them.",
   "button": "Open the article"
  },
  {
   "type": "tip",
   "say": "How to read signal words",
   "button": "Show me",
   "pic": "/pics/fork-in-road-signpost.webp",
   "alt": "A wooden signpost where a forest road splits in two.",
   "rows": [
    {
     "slot": "when",
     "say": "Then, later, a week after: time order. The text tells what comes first, next and last."
    },
    {
     "slot": "glass",
     "say": "Because, so, that is why, as a result: cause and effect. One thing makes another happen."
    },
    {
     "slot": "what",
     "say": "But, too, unlike, weaker than: compare. Two things are alike or different."
    }
   ]
  },
  {
   "type": "page",
   "title": "Quick review from Grade 3",
   "pic": "/pics/blue-school-backpack.webp",
   "alt": "A blue school backpack full of pencils and supplies.",
   "picAfter": true,
   "text": "Ezra's backpack weighed a ton. He dropped it by the door with a groan and rubbed his sore shoulders.",
   "ask": {
    "q": "Did the backpack really weigh a ton?",
    "choices": [
     "No. It only felt very heavy.",
     "Yes. It was so heavy he groaned.",
     "No. It was light, and he only pretended to groan."
    ],
    "answer": "No. It only felt very heavy.",
    "proof": [
     "He dropped it by the door with a groan and rubbed his sore shoulders."
    ],
    "pickHint": "A ton is as heavy as a car. Could a boy carry that? Read what he did next.",
    "hint": "Look at what Ezra did when he got home.",
    "showWhy": "A ton is a picture word. He groaned and rubbed his shoulders: it felt very heavy.",
    "kind": "review: literal or not (Grade 3, T-0045)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/frozen-outdoor-tap-icicles.webp",
   "alt": "An outdoor water tap and pipe on a brick wall, covered in ice.",
   "text": "On Sunday night, the air got very cold. Because of the cold, the shul pipe froze. As a result, the pipe cracked. Later, the plumber fixed the crack. Unlike the old pipe, the new one is thick.",
   "say": "Watch me find the signal words and what they show.",
   "demo": [
    {
     "say": "Because of is a cause signal. The cold made the pipe freeze.",
     "mark": "Because of the cold,"
    },
    {
     "say": "As a result shows the effect. The freezing made the pipe crack.",
     "mark": "As a result,"
    },
    {
     "say": "Later is a time signal. It tells when the plumber came.",
     "mark": "Later,"
    },
    {
     "say": "Unlike is a compare signal. The new pipe is different from the old one.",
     "mark": "Unlike the old pipe,"
    },
    {
     "say": "Most signals here are cause and effect. So this part tells why the pipe cracked.",
     "mark": "Because of the cold,|As a result,"
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/moon-phases.webp",
   "alt": "Four photos of the moon in a row, from a partly lit moon to a round full moon.",
   "picAfter": true,
   "text": "On Rosh Chodesh, Avrumi Katz looked for the new moon. All he could see in the evening sky was a thin, silver curve, like a fingernail. A week later the moon was half a circle. A week after that, it was a full, round moon. \"Does the moon really change its shape?\" Avrumi asked his Abba.",
   "ask": {
    "q": "What do the signal words in this part show?",
    "choices": [
     "How the moon looked, as time went by.",
     "Why the moon seems to change its shape each night.",
     "How the moon and a fingernail are alike."
    ],
    "answer": "How the moon looked, as time went by.",
    "proof": [
     "A week later the moon was half a circle.",
     "A week after that, it was a full, round moon."
    ],
    "pickHint": "Find the small words that start the sentences about the moon. Do they tell when, why, or how things are alike?",
    "hint": "Tap a sentence that starts with a time signal.",
    "showWhy": "A week later and a week after that are time signals. They show the moon, step by step.",
    "slot": "time",
    "fill": "a week later",
    "kind": "signal: time order (trap: like = compare)",
    "twin": {
     "text": "On Sunday, Shloimy planted a bean seed. Two days later, a tiny root poked out. A week after that, the stem had three leaves.",
     "q": "What do the signal words in this text show?",
     "choices": [
      "How the bean grew, as time went by.",
      "Why a seed grows roots before leaves.",
      "How a bean and a root are alike."
     ],
     "answer": "How the bean grew, as time went by.",
     "proof": [
      "Two days later, a tiny root poked out.",
      "A week after that, the stem had three leaves."
     ],
     "hint": "Tap a sentence that starts with a time signal."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/half-moon.webp",
   "alt": "The moon in a black night sky, partly lit.",
   "text": "The answer is no. The moon is always a round ball of rock. It does not make any light of its own. The moonlight we see is really sunlight bouncing off the moon. The sun always lights up one half of the moon, the half that faces the sun. As the moon travels around the Earth, we see different amounts of that lit half. These changing shapes are called the phases of the moon."
  },
  {
   "type": "page",
   "pic": "/pics/crescent-moon-twilight-trees.webp",
   "alt": "A thin moon and a few stars in the evening sky above dark trees.",
   "text": "When the moon is between the Earth and the sun, its lit half faces away from us, and we see almost nothing. Then a thin sliver appears, and it grows a little bigger each night. When the Earth is between the sun and the moon, we see the whole lit half. That is a full moon. Then the moon shrinks back again.",
   "ask": {
    "q": "First the moon looks almost dark. What do we see next?",
    "choices": [
     "A tiny edge of light that slowly grows.",
     "The whole lit half: a full moon.",
     "The moon shrinking back again."
    ],
    "answer": "A tiny edge of light that slowly grows.",
    "proof": [
     "Then a thin sliver appears, and it grows a little bigger each night."
    ],
    "pickHint": "Find where the dark moon is told. The time signal right after it tells what comes next.",
    "hint": "Tap the sentence with the time signal that comes right after the dark moon.",
    "showWhy": "Then comes right after the dark moon. A thin sliver shows and grows each night.",
    "kind": "signal: time order (trap: the second then)",
    "twin": {
     "text": "First, Abba lit the oven. Then he put the challah inside. When the top was golden, he took it out.",
     "q": "The oven is hot. What happens after that?",
     "choices": [
      "The bread goes in to bake.",
      "The bread comes out, golden.",
      "Abba turns the oven on."
     ],
     "answer": "The bread goes in to bake.",
     "proof": [
      "Then he put the challah inside."
     ],
     "hint": "Tap the sentence with the time signal right after the oven is lit."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/thin-crescent-moon-blue-sky.webp",
   "alt": "A thin curved moon in a dark blue evening sky.",
   "text": "One trip through all the phases takes about 29 and a half days. That is why our Jewish months are 29 or 30 days long. Each month starts with the new moon, and the full moon comes in the middle of the month. That is why Pesach and Sukkos, which start on the fifteenth of the month, always have a bright full moon.",
   "ask": {
    "q": "What sets how long a Jewish month is?",
    "choices": [
     "The time the moon needs to grow and shrink once.",
     "The dates when Pesach and Sukkos begin each year.",
     "The Jewish months were set by the sun."
    ],
    "answer": "The time the moon needs to grow and shrink once.",
    "proof": [
     "One trip through all the phases takes about 29 and a half days.",
     "That is why our Jewish months are 29 or 30 days long."
    ],
    "pickHint": "That is why is a cause signal. The cause is told just before it.",
    "hint": "Find the cause signal. The cause sits in the sentence before it.",
    "showWhy": "The moon takes about 29 and a half days to go through its shapes. That is why months are 29 or 30 days.",
    "slot": "cause",
    "fill": "that is why",
    "kind": "signal: cause and effect (trap: Pesach is an effect)",
    "twin": {
     "text": "Snow fell all night. The roads were icy and slow. That is why the school bus came late.",
     "q": "What made the bus late?",
     "choices": [
      "Bad roads after the storm.",
      "Heavy snow, so there was no school.",
      "The roads were dry and clear."
     ],
     "answer": "Bad roads after the storm.",
     "proof": [
      "The roads were icy and slow.",
      "Snow fell all night."
     ],
     "hint": "Find the cause signal. The cause sits before it."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/full-moon.jpg",
   "alt": "The full moon, gray, with dark patches and round holes.",
   "text": "The moon has no air and no water. Its ground is covered with gray dust and bowl-shaped holes called craters. The craters were made by rocks from space that crashed into the moon long ago. With no wind or rain to wear them away, the craters stay sharp for millions of years."
  },
  {
   "type": "page",
   "pic": "/pics/bootprint-on-the-moon.webp",
   "alt": "A boot print in the gray dust on the moon.",
   "text": "People have walked on the moon. In 1969, astronauts landed there for the first time. The moon's pull, called gravity, is much weaker than the Earth's. On the moon, you would weigh only about one sixth of what you weigh at home, so the astronauts bounced as they walked. Their footprints are still there today, because no wind blows them away.",
   "ask": {
    "q": "Why can people still see the astronauts' tracks?",
    "choices": [
     "Nothing on the moon sweeps them off.",
     "The astronauts bounced, so they pressed hard.",
     "The astronauts walked there in 1969."
    ],
    "answer": "Nothing on the moon sweeps them off.",
    "proof": [
     "Their footprints are still there today, because no wind blows them away."
    ],
    "pickHint": "Look for the cause signal because. The reason comes right after it.",
    "hint": "Find the sentence with the cause signal because.",
    "showWhy": "Because no wind blows them away. Nothing on the moon wipes them off.",
    "kind": "signal: cause and effect (trap: so = a different effect)",
    "twin": {
     "text": "Leib pressed his hand into wet clay. Soon the clay dried hard. So his handprint is still there today.",
     "q": "Why is Leib's handprint still there?",
     "choices": [
      "The clay set and could not change.",
      "The clay stayed wet and soft.",
      "He pressed it so hard that it went very deep."
     ],
     "answer": "The clay set and could not change.",
     "proof": [
      "Soon the clay dried hard."
     ],
     "hint": "Find the cause signal so. The cause is told just before it."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/earth-and-moon-in-space.webp",
   "alt": "The Earth and the small moon far away in black space.",
   "text": "The moon is small, but it pulls on the Earth. Every object pulls on every other object. This pull is called gravity. The moon's gravity pulls on the oceans and makes the water swell into a bulge on the side of the Earth that faces the moon. There is a second bulge on the opposite side of the Earth.",
   "ask": {
    "q": "What does but show in the first sentence?",
    "choices": [
     "Even something little can tug on something huge.",
     "The moon is too small to move anything.",
     "The Earth pulls on the moon."
    ],
    "answer": "Even something little can tug on something huge.",
    "proof": [
     "The moon is small, but it pulls on the Earth."
    ],
    "pickHint": "But turns the idea the other way. Small, but what can it still do?",
    "hint": "Find the sentence with but. What is set against small?",
    "showWhy": "But shows a turn: the moon is small, yet it still pulls on the Earth.",
    "kind": "signal: compare and contrast",
    "twin": {
     "text": "Mendel's little brother is only three, but he can swim across the pool. He learned at camp.",
     "q": "What does but show here?",
     "choices": [
      "Even a tiny boy can do a big thing.",
      "His brother is older than Mendel.",
      "He swims because he learned at camp."
     ],
     "answer": "Even a tiny boy can do a big thing.",
     "proof": [
      "Mendel's little brother is only three, but he can swim across the pool."
     ],
     "hint": "Find the sentence with but. What is set against only three?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/r1-tides-mendel-low-tide.webp",
   "alt": "At noon a boy kneels by a big sandcastle on wet sand; the sea is far away.",
   "text": "The Earth spins through both bulges every day. When a beach passes through a bulge, the water rises up the sand. That is high tide. Between the bulges, the water goes back down. That is low tide. Because there are two bulges, most beaches get two high tides and two low tides each day. A high tide comes about every twelve and a half hours."
  },
  {
   "type": "page",
   "pic": "/pics/r1-tides-mendel-high-tide.webp",
   "alt": "At sunset the sea covers the sand; a boy and his father look up at the evening sky.",
   "text": "The sun pulls on the oceans too, but more weakly. At new moon and full moon, the sun and moon pull in a straight line, and the tides are extra high and extra low. Avrumi smiled. The thin silver moon over his house was pulling on oceans thousands of miles away.",
   "ask": {
    "q": "How is the sun's pull on the sea different from the moon's?",
    "choices": [
     "It is not as strong.",
     "It is much stronger.",
     "It pulls the water the other way."
    ],
    "answer": "It is not as strong.",
    "proof": [
     "The sun pulls on the oceans too, but more weakly."
    ],
    "pickHint": "Too shows what is alike. But shows what is different.",
    "hint": "Find the sentence with too and but.",
    "showWhy": "The sun pulls too, but more weakly. Its pull is not as strong.",
    "slot": "compare",
    "fill": "too, but",
    "kind": "signal: compare (alike and different)",
    "twin": {
     "text": "Dovid and Akiva both ran the race. Dovid ran fast, but Akiva ran faster. Akiva won the ribbon.",
     "q": "How was Dovid's running different from Akiva's?",
     "choices": [
      "It was not as quick.",
      "He won the ribbon.",
      "He ran faster than Akiva."
     ],
     "answer": "It was not as quick.",
     "proof": [
      "Dovid ran fast, but Akiva ran faster."
     ],
     "hint": "Find the sentence with but. What is different?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/earth-and-moon-in-space.webp",
   "alt": "The Earth and the small moon far away in black space.",
   "q": "How is the part about the two bulges built? Say it with proof.",
   "answers": [
    {
     "t": "Cause and effect: the moon's pull makes two bulges and the tides",
     "ok": true
    },
    {
     "t": "Time order: the shapes of the moon, week by week",
     "why": "That is the first part of the article, not the part about the two bulges."
    },
    {
     "t": "Compare: the sun and the moon are alike",
     "why": "That is the sun sentence, not the part about the two bulges. This part tells what makes the tides."
    }
   ],
   "proofs": [
    {
     "t": "Because there are two bulges, most beaches get two high tides and two low tides each day.",
     "ok": true,
     "why": "Because links a cause to what it makes happen."
    },
    {
     "t": "A week later the moon was half a circle.",
     "why": "A time signal from the moon part, not the tides."
    },
    {
     "t": "Avrumi smiled.",
     "why": "No signal word. It does not show why the tides happen."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You read the signals and saw how the article is built!",
   "stamp": "Signals found!",
   "pic": "/pics/core-c45-cast-avrumi.webp",
   "alt": "A boy in a kippah and glasses holding a green notebook."
  },
  {
   "type": "case",
   "title": "New case: The creek after the rain",
   "pic": "/pics/read-lit-flooded-creek.webp",
   "alt": "Two boys with backpacks stop by a fast brown creek in the woods.",
   "unseen": true,
   "text": "For three days, rain poured down on the hills. As a result, the creek behind the shul rose over its banks. After that, the old wooden bridge was under water. Unlike the old bridge, the new stone bridge stood high above the creek. So the boys could still walk to cheder.",
   "asks": [
    {
     "q": "What made the creek spill out of its banks?",
     "choices": [
      "A long, heavy storm.",
      "The old wooden bridge was under water.",
      "The new stone bridge stood high above it."
     ],
     "answer": "A long, heavy storm.",
     "proof": [
      "For three days, rain poured down on the hills."
     ],
     "pickHint": "As a result shows an effect. The cause is told just before it.",
     "hint": "Find As a result. What made that happen? Read the line before.",
     "showWhy": "As a result comes after the rain. Three days of rain made the creek rise.",
     "slot": "rain",
     "icon": "glass",
     "label": "As a result:",
     "kind": "signal: cause and effect",
     "twin": {
      "text": "The wind blew hard all night. As a result, the sukkah walls fell flat. Abba fixed them in the morning.",
      "q": "What knocked the sukkah down?",
      "choices": [
       "A hard gust once it was dark.",
       "Abba in the morning.",
       "The sukkah falling flat."
      ],
      "answer": "A hard gust once it was dark.",
      "proof": [
       "The wind blew hard all night."
      ],
      "hint": "Find As a result. The cause is just before it."
     }
    },
    {
     "q": "How was the new bridge different from the old one?",
     "choices": [
      "It stayed dry.",
      "It was under water.",
      "It was made of wood."
     ],
     "answer": "It stayed dry.",
     "proof": [
      "Unlike the old bridge, the new stone bridge stood high above the creek."
     ],
     "pickHint": "Unlike is a compare signal. It shows how two things are different.",
     "hint": "Find the sentence that starts with the compare signal.",
     "showWhy": "Unlike the old bridge, the new one stood high above the creek. It stayed dry.",
     "slot": "bridge",
     "icon": "what",
     "label": "Unlike:",
     "kind": "signal: compare",
     "twin": {
      "text": "Shaya's old bike was slow and rusty. Unlike the old one, his new bike flies down the hill. He rings its bell at every corner.",
      "q": "How was the new bike different from the old one?",
      "choices": [
       "It goes much faster.",
       "It is slow and rusty.",
       "It has no bell."
      ],
      "answer": "It goes much faster.",
      "proof": [
       "Unlike the old one, his new bike flies down the hill."
      ],
      "hint": "Find the sentence with the compare signal."
     }
    },
    {
     "q": "What happened after the creek rose over its banks?",
     "choices": [
      "The old crossing was covered by the creek.",
      "The rain started to pour on the hills.",
      "The new stone bridge went under water."
     ],
     "answer": "The old crossing was covered by the creek.",
     "proof": [
      "After that, the old wooden bridge was under water."
     ],
     "pickHint": "After that shows what came next. Find it.",
     "hint": "Find the time signal After that. What comes next?",
     "showWhy": "After that shows the order: first the creek rose, then the old bridge was under water.",
     "slot": "order",
     "icon": "when",
     "label": "After that:",
     "kind": "signal: time order",
     "twin": {
      "text": "Shaya mixed the dough. After that, he let it rest under a cloth. Then he braided the challah.",
      "q": "What did Shaya do after he mixed the dough?",
      "choices": [
       "He covered it and waited.",
       "He braided the challah.",
       "He mixed the dough again."
      ],
      "answer": "He covered it and waited.",
      "proof": [
       "After that, he let it rest under a cloth."
      ],
      "hint": "Find the time signal After that. What comes next?"
     }
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last case. You do it alone!",
   "pic": "/pics/ice-cubes-on-table.webp",
   "alt": "Four clear ice cubes on a white table.",
   "picAfter": true,
   "unseen": true,
   "text": "Moshe filled a tray with water. Then he put it in the freezer. Two hours later, the water was hard ice. Unlike water, ice keeps its own shape. So the cubes stood up straight on the plate. But the kitchen was warm, so soon they melted into puddles.",
   "asks": [
    {
     "q": "What made the cubes turn back into water?",
     "choices": [
      "The heat in the room.",
      "The cold in the freezer.",
      "Two hours of waiting."
     ],
     "answer": "The heat in the room.",
     "proof": [
      "But the kitchen was warm, so soon they melted into puddles."
     ],
     "slot": "melt",
     "label": "Melted:",
     "icon": "glass",
     "kind": "signal: cause and effect"
    },
    {
     "q": "How is ice not like water?",
     "choices": [
      "It holds its form.",
      "It spreads out flat.",
      "It melts faster."
     ],
     "answer": "It holds its form.",
     "proof": [
      "Unlike water, ice keeps its own shape."
     ],
     "slot": "ice",
     "label": "Unlike:",
     "icon": "what",
     "kind": "signal: compare"
    },
    {
     "q": "What do the signals Then and Two hours later show?",
     "choices": [
      "The order of Moshe's steps.",
      "Why the ice melted.",
      "How ice and water differ."
     ],
     "answer": "The order of Moshe's steps.",
     "proof": [
      "Then he put it in the freezer.",
      "Two hours later, the water was hard ice."
     ],
     "slot": "order",
     "label": "Then:",
     "icon": "when",
     "kind": "signal: time order"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can use signal words to see how a text is built!",
   "pic": "/pics/read-flu-moon-pulls-tide.webp",
   "alt": "A boy on a beach at night looks up at the full moon as the tide comes in."
  }
 ],
 "next": [
  {
   "text": "At noon, the tide was low, so Mendel built a sandcastle on the wet sand. Later, the sea came back in. Unlike his castle, the big rocks did not wash away.",
   "pic": "/pics/r1-tides-mendel-low-tide.webp",
   "alt": "At noon a boy kneels by a big sandcastle on wet sand; the sea is far away.",
   "asks": [
    {
     "q": "Why could Mendel build on that sand?",
     "choices": [
      "The sea had gone out.",
      "The sea had come in.",
      "It was a very warm day."
     ],
     "answer": "The sea had gone out.",
     "proof": [
      "At noon, the tide was low, so Mendel built a sandcastle on the wet sand."
     ],
     "slot": "why",
     "icon": "glass",
     "label": "So:"
    },
    {
     "q": "What happened to the rocks, next to the castle?",
     "choices": [
      "They stayed in place.",
      "They washed away too.",
      "They moved a little when the sea came back."
     ],
     "answer": "They stayed in place.",
     "proof": [
      "Unlike his castle, the big rocks did not wash away."
     ],
     "slot": "rocks",
     "icon": "what",
     "label": "Unlike:"
    },
    {
     "q": "What happened after Mendel built his sandcastle?",
     "choices": [
      "The water returned to the shore.",
      "The tide stayed low all day.",
      "Mendel's castle stayed standing."
     ],
     "answer": "The water returned to the shore.",
     "proof": [
      "Later, the sea came back in."
     ],
     "slot": "after",
     "icon": "when",
     "label": "Later:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0046",
   "text": "After the long hike, Dovid’s legs were jelly. They could not hold him up. He sat down on a rock by the trail. His brother came back from the stream. His hands were as cold as ice.",
   "pic": "/pics/forest-hiking-path-leaves.webp",
   "alt": "A hiking path covered in fallen leaves, winding through a forest.",
   "ask": {
    "q": "Dovid’s legs were jelly. What does that mean?",
    "choices": [
     "tired and weak",
     "hurt by a fall",
     "strong from the long hike"
    ],
    "answer": "tired and weak",
    "proof": [
     "They could not hold him up."
    ],
    "pickHint": "Can legs turn into jelly? How does jelly hold up? Read the next line.",
    "hint": "Tap what Dovid’s legs could not do.",
    "slot": "jelly",
    "icon": "what",
    "label": "legs were jelly:",
    "twin": {
     "text": "After the long day, Eitan’s bed was a cloud. He sank into it and fell asleep at once.",
     "q": "His bed was a cloud. What does that mean?",
     "choices": [
      "soft and comfy",
      "high in the sky",
      "It was too hot to sleep in."
     ],
     "answer": "soft and comfy",
     "proof": [
      "He sank into it and fell asleep at once."
     ],
     "hint": "How would a cloud feel? Read what Eitan did."
    }
   }
  },
  {
   "from": "T-0039",
   "text": "Account 1: By Binyamin Yusupov, who flew a glider that day.\n\nOn Tuesday, our class held a glider contest in the park. When Mr. Halpern called my name, my hands were shaking. My glider landed near the big oak tree. Then Dovid's glider sailed all the way to the fence. Dovid won!\n\nAccount 2: By Nosson Abergel, for the Glen Avenue News.\n\nI was home sick, so my classmates told me about the contest. Twenty boys flew balsa gliders. Dovid Lerner won. His glider flew 64 feet.",
   "pic": "/pics/paper-airplane-on-gravel.webp",
   "alt": "A folded paper airplane resting on the ground.",
   "ask": {
    "q": "Which account tells that Binyamin's hands were shaking?",
    "choices": [
     "Both accounts",
     "Only the firsthand account",
     "Only the secondhand account"
    ],
    "answer": "Only the firsthand account",
    "proof": [
     "my hands were shaking"
    ],
    "pickHint": "Who could feel Binyamin's hands? Search Account 1, then Account 2.",
    "hint": "Find his hands in Account 1. Are they in Account 2?",
    "slot": "first",
    "label": "Only firsthand",
    "icon": "who",
    "twin": {
     "text": "Account 1, by Meir: Our team won the spelling bee! My knees shook when I spelled the last word.\n\nAccount 2, from the school news: The Grade 4 team won the spelling bee on Thursday. They spelled 25 words in a row.",
     "q": "Which account tells that Meir's knees shook?",
     "choices": [
      "Only the secondhand account",
      "Both accounts",
      "Only the firsthand account"
     ],
     "answer": "Only the firsthand account",
     "proof": [
      "My knees shook when I spelled the last word."
     ],
     "hint": "Who could feel Meir's knees? Look in each account."
    }
   }
  },
  {
   "from": "T-0032",
   "text": "Walk across soft sand, and your feet sink with every step. Each step takes extra work. A camel's foot has two toes and a wide, thick pad underneath. When the camel steps down, the pad spreads out flat, like a snowshoe. The pad is tough and leathery, so hot sand does not burn it. A camel can walk on sand all day and hardly sink at all.",
   "pic": "/pics/camel-head-closeup.webp",
   "alt": "The head of a camel, close up, with long eyelashes.",
   "ask": {
    "q": "How is this paragraph built?",
    "choices": [
     "Problem and solution: soft sand, and the camel's foot",
     "Time order: a camel's walk across the sand from morning to night",
     "Compare: a camel's foot and a snowshoe"
    ],
    "answer": "Problem and solution: soft sand, and the camel's foot",
    "proof": [
     [
      "your feet sink with every step.",
      "Each step takes extra work."
     ],
     [
      "A camel's foot has two toes and a wide, thick pad underneath.",
      "the pad spreads out flat, like a snowshoe.",
      "A camel can walk on sand all day and hardly sink at all."
     ]
    ],
    "pickHint": "Something is hard here. What is it, and what helps?",
    "hint": "First find what is hard about sand. Then find what the camel has for it.",
    "slot": "plan",
    "label": "Plan:",
    "icon": "where",
    "kind": "structure: problem and solution",
    "twin": {
     "text": "Ice on the sidewalk makes people slip and fall. So in winter, Reb Zalman spreads salt on the path to his store. The salt melts the ice.",
     "q": "How is this paragraph built?",
     "choices": [
      "Problem and solution: slippery ice, and what fixes it",
      "Time order: Reb Zalman's day at the store",
      "Compare: salt and ice"
     ],
     "answer": "Problem and solution: slippery ice, and what fixes it",
     "proof": [
      "Ice on the sidewalk makes people slip and fall.",
      [
       "The salt melts the ice.",
       "So in winter, Reb Zalman spreads salt on the path to his store."
      ]
     ],
     "hint": "First find what is hard. Then find what helps.",
     "proofAll": true,
     "partNote": "Yes, that is the problem. Now find the fix."
    },
    "proofAll": true,
    "partNote": "Yes, that is the problem. Now find the fix."
   }
  }
 ]
}));
