/* v2/app/reading/t0047.js: Reading Grade 5, Review Room T-0047 (version 5) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0047.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0047.L05', game: { game: 'word-tower', skill: 'RDG.RR0047.L05' } }, {
 "id": "rd-t0047",
 "rr": "T-0047",
 "version": 5,
 "skill": "I can explain what a simile, personification or idiom means in a story, and what it adds, with proof from the text.",
 "builds": [
  "T-0046 READ.VOC.L05.06 As Brave as a Lion (Grade 4 step of this ladder: simile and metaphor)",
  "T-0045 Literal or Not (Grade 3: plain meaning and picture meaning)"
 ],
 "grade": "5",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-c45-b5-cover.webp",
   "alt": "A small lighthouse on iron legs stands in a stormy bay at night, its light shining.",
   "title": "Words that paint a storm",
   "say": "Four boys keep Shabbos in a lighthouse with Reb Shimon. A storm comes. What does each picture word mean, and what does it add?",
   "button": "Open the book"
  },
  {
   "type": "tip",
   "say": "How to read picture words",
   "pic": "/pics/notebook-and-pen.webp",
   "alt": "A spiral notebook and a pen on a wooden desk.",
   "rows": [
    {
     "slot": "what",
     "say": "Find words that can't be true. Can a wave really march?"
    },
    {
     "slot": "glass",
     "say": "Name it. Like or as: a simile. A thing that acts like a person: personification."
    },
    {
     "slot": "glass",
     "say": "A saying with a hidden meaning is an idiom."
    },
    {
     "slot": "who",
     "say": "Ask two things. What does it mean? What does it add: a picture, a sound or a feeling? Prove it with the story."
    }
   ],
   "button": "Show me"
  },
  {
   "type": "page",
   "title": "Quick review from Grade 4",
   "pic": "/pics/empty-classroom-desks.webp",
   "alt": "An empty classroom with rows of desks and chairs facing the board.",
   "picAfter": true,
   "text": "By noon, the classroom was an oven. The windows were shut tight. The boys wiped their faces and gulped cold water.",
   "ask": {
    "q": "The classroom was an oven. What does that mean?",
    "choices": [
     "It was very hot in the room.",
     "Someone was baking in the classroom.",
     "The open windows kept the room cool."
    ],
    "answer": "It was very hot in the room.",
    "proof": [
     "The boys wiped their faces and gulped cold water."
    ],
    "pickHint": "Can a room really be an oven? What is it like inside an oven? Read what the boys did.",
    "hint": "Find what the boys did to cool off.",
    "showWhy": "The boys wiped their faces and drank cold water. The room was very hot, like the inside of an oven.",
    "kind": "review: simile or metaphor (Grade 4)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/read-lit-relay-race.webp",
   "alt": "Boys in kippahs cheer as a boy runs to the finish ribbon in a park race.",
   "text": "Color war night at camp. Blue and Green were tied. Counselor Ezra shouted, “It’s neck and neck!” Then the wind began to howl. Before the last race, Nachum would not go to the line. “Don’t get cold feet now!” said Ezra.",
   "say": "Watch me find the picture words, what they mean, and what they add.",
   "demo": [
    {
     "say": "Neck and neck. Do the teams have long necks? No! It is an idiom: a saying with a hidden meaning.",
     "mark": "neck and neck!"
    },
    {
     "say": "The clue: the teams were tied. So it means very close. It adds excitement. Anyone can win!",
     "mark": "Blue and Green were tied."
    },
    {
     "say": "Can wind howl? Dogs howl. People howl. Here the wind acts alive. That is personification. It adds a wild, loud sound.",
     "mark": "the wind began to howl."
    },
    {
     "say": "Cold feet is an idiom too. The clue: he would not go to the line. It means scared to start.",
     "mark": "Nachum would not go to the line."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b5-ch1.webp",
   "alt": "Reb Shimon points from a boat toward a lighthouse on iron legs while four boys look.",
   "text": "They unpacked the box. Two challos. One bottle of grape juice. One pan of roast chicken. One chocolate babka. Two candles. A box of matches. Paper plates and plastic forks.\n\nThen they looked in the lighthouse kitchen. Reb Shimon kept supplies there for long work days: crackers, a jar of peanut butter, cans of tuna, a bag of apples, tea bags and a big jug of drinking water.\n\n“We will not go hungry,” said Binyamin, sounding surprised.\n\n“No,” said Reb Shimon. “Thanks to a wise mother, we will eat like kings.”",
   "ask": {
    "q": "Reb Shimon says they will eat like kings. What does he mean?",
    "choices": [
     "They have plenty of good food.",
     "They will eat crackers, tuna and apples all night.",
     "They will eat from fancy plates like kings."
    ],
    "answer": "They have plenty of good food.",
    "proof": [
     [
      "One pan of roast chicken.",
      "One chocolate babka.",
      "Two challos."
     ],
     [
      "We will not go hungry,"
     ]
    ],
    "pickHint": "How do kings eat? Fine food, and lots of it. Now read what is in the box.",
    "hint": "Tap one fine food in the box, and what Binyamin says.",
    "slot": "kings",
    "fill": "lots of food",
    "twin": {
     "text": "After the long hike, the boys reached the bunk. Chaim fell onto his bed and slept like a log. He did not move until the bugle woke him.",
     "q": "Chaim slept like a log. What does that mean?",
     "choices": [
      "He slept deeply and stayed still.",
      "He slept on a pile of wood.",
      "He woke up many times in the night."
     ],
     "answer": "He slept deeply and stayed still.",
     "proof": [
      "He did not move until the bugle woke him."
     ],
     "hint": "Does a log on the ground ever move? Now read what Chaim did all night.",
     "pic": "/pics/wooden-bunk-beds-dorm-room.webp",
     "alt": "A room with wooden bunk beds, made up neatly"
    },
    "proofAll": true
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-scarecrow-arms-out-field.webp",
   "alt": "A scarecrow with its arms stretched out stands in a field of flowers.",
   "text": "They washed their faces and hands at the little sink and changed into the dry clothes that Reb Shimon kept in a trunk for emergencies. The shirts were much too big. Dovid’s sleeves hung down past his fingers like a scarecrow’s, and the other boys laughed until he rolled them up.",
   "ask": {
    "q": "His sleeves hung down like a scarecrow’s. What does that picture add?",
    "choices": [
     "The shirt looks huge and floppy, and that is funny.",
     "It shows the boys were still cold and wet from the storm.",
     "It shows the shirts were old and torn from the trunk."
    ],
    "answer": "The shirt looks huge and floppy, and that is funny.",
    "proof": [
     "The shirts were much too big.",
     "the other boys laughed"
    ],
    "pickHint": "Look at a scarecrow’s sleeves. How do they hang? Then read what the other boys did.",
    "hint": "Tap why the sleeves hung down, or what the other boys did.",
    "twin": {
     "text": "Yossi borrowed his big brother’s coat for the walk to shul. The coat hung on him like a tent. His little brother giggled at the sight.",
     "q": "The coat hung on him like a tent. What does that picture add?",
     "choices": [
      "We see a coat far too big, and it is funny.",
      "It shows his little brother felt sad.",
      "It shows the coat fit Yossi just right, not too big."
     ],
     "answer": "We see a coat far too big, and it is funny.",
     "proof": [
      "Yossi borrowed his big brother’s coat for the walk to shul.",
      "His little brother giggled at the sight."
     ],
     "hint": "How does a tent hang over its poles? Then read whose coat it was, and how his brother acted."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-dark-sea-black-sky.webp",
   "alt": "Dark, rough water under a heavy black sky.",
   "text": "Before Shabbos, Reb Shimon set up the radio on a shelf where he could hear it, and turned the volume low. It stayed on only in case of danger at sea. The Coast Guard would call at set times through the night.\n\nBy five o’clock, the wind was howling around the cottage, and the whole house hummed with it, like a giant guitar string.",
   "ask": {
    "q": "The house hummed like a giant guitar string. What does that tell you?",
    "choices": [
     "The strong wind made the whole house buzz.",
     "The Coast Guard radio was playing loud music.",
     "The low radio made the house hum softly."
    ],
    "answer": "The strong wind made the whole house buzz.",
    "proof": [
     "the wind was howling around the cottage,"
    ],
    "pickHint": "Pluck a guitar string. What do you hear? Now read: what is shaking the house?",
    "hint": "Tap what the wind was doing.",
    "slot": "guitar",
    "fill": "house buzzed",
    "twin": {
     "text": "All night the wind blew hard off the lake. The old cabin creaked like a rocking chair. Shimmy pulled his blanket up to his chin.",
     "q": "The cabin creaked like a rocking chair. What does that tell you?",
     "choices": [
      "The storm outside made the old walls creak.",
      "Someone was rocking in a chair all night.",
      "The cabin was calm and still all night."
     ],
     "answer": "The storm outside made the old walls creak.",
     "proof": [
      "All night the wind blew hard off the lake."
     ],
     "hint": "A rocking chair creaks when something pushes it. Read what was pushing on the cabin.",
     "pic": "/pics/lake-cabins-and-dock.webp",
     "alt": "Small wooden cabins among the trees beside a lake, with a long dock"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/wave-hitting-stone-wall.webp",
   "alt": "A big wave splashes high against a stone wall at the edge of the sea.",
   "text": "The boys stood at the south window and watched. The bay had turned the color of slate. Big waves marched in long rows toward the lighthouse, and when each one reached the iron legs, it broke into a burst of white spray that flew up almost as high as the gallery.\n\n“The water is higher than this morning,” said Nosson.",
   "ask": {
    "q": "Waves can’t really march. What does marched add to the storm?",
    "choices": [
     "The waves keep coming in lines, strong like an army.",
     "The waves are small and gentle against the iron legs.",
     "The waves line up neatly, like boys in a parade."
    ],
    "answer": "The waves keep coming in lines, strong like an army.",
    "proof": [
     "Big waves marched in long rows toward the lighthouse,",
     "it broke into a burst of white spray that flew up almost as high as the gallery."
    ],
    "pickHint": "Marching is step after step, never stopping. Read how the waves come, and what each one does at the legs.",
    "hint": "Tap how the waves come, or what each wave does at the iron legs.",
    "slot": "march",
    "fill": "strong lines",
    "twin": {
     "text": "Dark clouds marched over the hills toward the bungalow colony. One after another, they filled the sky. Soon the first raindrops hit the porch.",
     "q": "Clouds can’t really march. What does marched add?",
     "choices": [
      "The clouds come on and on, like an army.",
      "The clouds are small and drift away.",
      "The clouds come slowly, then go away."
     ],
     "answer": "The clouds come on and on, like an army.",
     "proof": [
      "One after another, they filled the sky."
     ],
     "hint": "Marching is step after step, never stopping. Read how the clouds come."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b5-ch3.webp",
   "alt": "Reb Shimon lights two Shabbos candles at a table while four boys watch. Rain streaks the windows.",
   "text": "Eighteen minutes before sunset, the four boys stood around the table in their giant borrowed shirts. Outside, the sky was almost dark, and the rain had started again, rattling against the shutters. The lighthouse beacon had already turned itself on, high above them, and every six seconds its white beam swept past the window and lit up the rain like falling silver.\n\nReb Shimon struck a match. He lit one candle, then the other. For a moment the little room was perfectly still, full of warm yellow light.",
   "ask": {
    "q": "The beam lit up the rain like falling silver. What does that add?",
    "choices": [
     "The rain shines in the light, so the storm looks lovely.",
     "The rain is cold and sharp, like metal in the dark sky.",
     "The storm is getting worse and more frightening each time."
    ],
    "answer": "The rain shines in the light, so the storm looks lovely.",
    "proof": [
     "its white beam swept past the window and lit up the rain like falling silver."
    ],
    "pickHint": "Silver shines. What made the rain shine? Read where the light came from.",
    "hint": "Look for the light from the top of the lighthouse. What did it do to the rain?",
    "twin": {
     "text": "The snow fell all night. In the morning the sun came out. The yard sparkled like a box of diamonds, and Eli ran to the window.",
     "q": "The yard sparkled like a box of diamonds. What does that add?",
     "choices": [
      "The sunny snow looks bright and lovely.",
      "The snow fell all night, so it is very deep.",
      "The snow is hard and cold like stones."
     ],
     "answer": "The sunny snow looks bright and lovely.",
     "proof": [
      "In the morning the sun came out.",
      "and Eli ran to the window."
     ],
     "hint": "Diamonds shine. What made the snow shine? Read what came out after the night."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-screwpile-lighthouse-legs.webp",
   "alt": "A small white lighthouse house stands high above the water on iron legs.",
   "text": "Reb Shimon took his hands away from his eyes. “Gut Shabbos, boys,” he said softly.\n\n“Gut Shabbos,” said the boys.\n\nAt that exact moment, something enormous hit the lighthouse from underneath. BOOM. The whole house shook. The candle flames jumped. A wave had slammed into the iron legs below them, bigger than any wave all day, so big that they felt it in their feet.",
   "ask": {
    "q": "The candle flames jumped. What does jumped add?",
    "choices": [
     "A sudden jolt from the shaking house.",
     "A slow, gentle flicker in the still room.",
     "A strong breeze blowing through the room."
    ],
    "answer": "A sudden jolt from the shaking house.",
    "proof": [
     "The whole house shook.",
     "A wave had slammed into the iron legs below them, bigger than any wave all day, so big that they felt it in their feet."
    ],
    "pickHint": "Fire has no legs. Read the line just before. What made the flames move?",
    "hint": "Tap what happened just before the flames jumped.",
    "twin": {
     "text": "Abba slammed the front door against the wind. On the shelf, the cups jumped. Baby Yanky began to cry.",
     "q": "The cups jumped. What does jumped add?",
     "choices": [
      "A sudden jolt from the hard bang.",
      "A slow, gentle shake from the wind.",
      "A bounce, because Baby Yanky was crying."
     ],
     "answer": "A sudden jolt from the hard bang.",
     "proof": [
      "Abba slammed the front door against the wind."
     ],
     "hint": "Cups have no legs. Read the line just before. What made them move?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/wave-hitting-stone-wall.webp",
   "alt": "A big wave splashes high against a stone wall at the edge of the sea.",
   "q": "The writer says big waves marched toward the lighthouse. What does marched add? Say it with proof.",
   "answers": [
    {
     "t": "The storm sends strong wave after strong wave",
     "ok": true
    },
    {
     "t": "The waves were small, and the boys were safe",
     "why": "Each wave burst into spray almost as high as the gallery. That is not small."
    },
    {
     "t": "The waves were few and far apart",
     "why": "The waves marched in long rows. They came one after another, not far apart."
    }
   ],
   "proofs": [
    {
     "t": "when each one reached the iron legs, it broke into a burst of white spray that flew up almost as high as the gallery.",
     "ok": true,
     "why": "Every wave hits hard, one after another."
    },
    {
     "t": "The bay had turned the color of slate.",
     "why": "That tells the color of the water, not how hard the waves hit."
    },
    {
     "t": "The boys stood at the south window and watched.",
     "why": "That tells where the boys stood, not what the waves did."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You found what the storm words mean, and what each one adds!",
   "stamp": "Storm words solved!",
   "pic": "/pics/core-c45-b5-ch4.webp",
   "alt": "Reb Shimon and the four boys sing at a Shabbos table with challah, inside the lighthouse."
  },
  {
   "type": "case",
   "title": "New story: The new boy",
   "pic": "/pics/read-lit-new-boy-seat.webp",
   "alt": "A boy keeps the chair next to him free while a new boy with a backpack stands in the classroom door.",
   "text": "Shmuel was new in the class. On his first morning, he stood at the door and looked at the floor. Yehuda waved him over and told a funny story to break the ice. Soon Shmuel was laughing, and the two boys talked until the bell.",
   "asks": [
    {
     "q": "Yehuda told a story to break the ice. What does that mean?",
     "choices": [
      "He got the new boy to start talking.",
      "He cracked real ice on a lake.",
      "He told the new boy to stay at the door."
     ],
     "answer": "He got the new boy to start talking.",
     "proof": [
      "the two boys talked until the bell."
     ],
     "pickHint": "Was there real ice in the classroom? Read what happened after the story.",
     "hint": "Tap what the two boys did after the funny story.",
     "slot": "ice",
     "icon": "what",
     "label": "break the ice:",
     "twin": {
      "text": "The test was on Thursday. On Wednesday night, Nosson hit the books. He studied every page until bedtime.",
      "q": "Nosson hit the books. What does that mean?",
      "choices": [
       "He worked hard at learning.",
       "He banged his books on the desk.",
       "He put his books away for the night."
      ],
      "answer": "He worked hard at learning.",
      "proof": [
       "He studied every page until bedtime."
      ],
      "hint": "Did he really hit anything? Read what Nosson did that night."
     }
    },
    {
     "q": "Which kind of picture words is break the ice?",
     "choices": [
      "an idiom",
      "a simile",
      "personification"
     ],
     "answer": "an idiom",
     "proof": [
      "to break the ice."
     ],
     "pickHint": "Is there like or as? Does a thing act like a person? Or is it a saying with a hidden meaning?",
     "hint": "Tap the saying.",
     "slot": "kind",
     "icon": "glass",
     "label": "kind:",
     "twin": {
      "text": "The math quiz had five easy questions. Avrumi finished in two minutes. “That was a walk in the park!” he said.",
      "q": "Which kind of picture words is a walk in the park?",
      "choices": [
       "an idiom",
       "a simile",
       "personification"
      ],
      "answer": "an idiom",
      "proof": [
       "That was a walk in the park!"
      ],
      "hint": "Is there like or as? Does a thing act like a person? Or is it a saying with a hidden meaning?"
     }
    }
   ],
   "more": [
    {
     "text": "Moshe was supposed to lead Ashrei for the class. Just before, he got cold feet. He sat down and asked Yitzy to lead instead. The next day, Moshe stood up and led it after all.",
     "pic": "/pics/lang-gram-siddur-shelf.webp",
     "alt": "A classroom shelf of matching siddurim; one boy puts his siddur back while another reads.",
     "asks": [
      {
       "q": "Moshe got cold feet. What does that mean?",
       "choices": [
        "He got too scared to do it.",
        "His feet got cold from the floor.",
        "He forgot to wear his socks."
       ],
       "answer": "He got too scared to do it.",
       "proof": [
        "He sat down and asked Yitzy to lead instead."
       ],
       "pickHint": "Were Moshe's feet really cold? Read what he did next.",
       "hint": "Tap what Moshe did after he got cold feet.",
       "slot": "ice",
       "icon": "what",
       "label": "break the ice:"
      },
      {
       "q": "Which kind of picture words is cold feet?",
       "choices": [
        "an idiom",
        "a simile",
        "personification"
       ],
       "answer": "an idiom",
       "proof": [
        "he got cold feet."
       ],
       "pickHint": "Is there like or as? Does a thing act like a person? Or is it a saying with a hidden meaning?",
       "hint": "Tap the saying.",
       "slot": "kind",
       "icon": "glass",
       "label": "kind:"
      }
     ]
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last story. You do it alone!",
   "unseen": true,
   "pic": "/pics/read-flu-zeidy-chanukah-table.webp",
   "alt": "A grandfather tells a story at a table while his sons and grandsons listen.",
   "picAfter": true,
   "text": "Zeidy was ready to spill the beans about the old shul. He told Dovid the secret of the hidden room. Dovid’s eyes were as wide as saucers. Outside, a soft, steady rain drummed its fingers on the window.",
   "asks": [
    {
     "q": "Zeidy was ready to spill the beans. What does that mean?",
     "choices": [
      "He was ready to tell a secret.",
      "He was ready to keep the secret hidden.",
      "He was ready to cook a pot of beans."
     ],
     "answer": "He was ready to tell a secret.",
     "proof": [
      "He told Dovid the secret of the hidden room."
     ],
     "slot": "beans",
     "icon": "what",
     "label": "spill the beans:"
    },
    {
     "q": "Dovid’s eyes were as wide as saucers. What does that show?",
     "choices": [
      "He was amazed by the secret.",
      "He had very big eyes that always looked surprised.",
      "He was scared of Zeidy and his story."
     ],
     "answer": "He was amazed by the secret.",
     "proof": [
      "He told Dovid the secret of the hidden room.",
      "Dovid’s eyes were as wide as saucers."
     ],
     "slot": "kind2",
     "icon": "glass",
     "label": "eyes:"
    },
    {
     "q": "The rain drummed its fingers on the window. Which kind of picture words is that?",
     "choices": [
      "personification",
      "a simile, with like or as",
      "an idiom, a saying with a hidden meaning"
     ],
     "answer": "personification",
     "proof": [
      "Outside, a soft, steady rain drummed its fingers on the window."
     ],
     "slot": "kind",
     "icon": "glass",
     "label": "kind:"
    },
    {
     "q": "What does drummed its fingers add?",
     "choices": [
      "the sound of rain tapping, again and again",
      "a hard, heavy storm that shakes the glass",
      "a loud thunderclap that makes Dovid jump"
     ],
     "answer": "the sound of rain tapping, again and again",
     "proof": [
      "Outside, a soft, steady rain drummed its fingers on the window."
     ],
     "slot": "adds",
     "icon": "who",
     "label": "adds:"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can name a simile, personification or idiom, and say what it adds!",
   "pic": "/pics/core-c45-b5-ch1.webp",
   "alt": "Reb Shimon points from a boat toward a lighthouse on iron legs while four boys look."
  }
 ],
 "next": [
  {
   "text": "Before the big game, Moshe had butterflies in his stomach. His hands shook as he put on his glove. The first ball flew right at him. He caught it. The whole stand stood up. The old bleachers groaned under their feet. The crowd roared like a lion.",
   "pic": "/pics/baseball-glove-on-grass.webp",
   "alt": "A baseball glove holding a ball, lying on the grass.",
   "asks": [
    {
     "q": "Moshe had butterflies in his stomach. What does it mean?",
     "choices": [
      "He felt nervous.",
      "He felt sick from the food he ate.",
      "He felt hungry."
     ],
     "answer": "He felt nervous.",
     "proof": [
      "His hands shook as he put on his glove."
     ],
     "slot": "butterflies",
     "icon": "what",
     "label": "butterflies:"
    },
    {
     "q": "The crowd roared like a lion. What does that add?",
     "choices": [
      "The cheer was very loud.",
      "Moshe dropped the ball, and the crowd was upset.",
      "The crowd was nervous, and their hands shook."
     ],
     "answer": "The cheer was very loud.",
     "proof": [
      "The whole stand stood up.",
      "The old bleachers groaned under their feet.",
      "The crowd roared like a lion."
     ],
     "slot": "roar",
     "icon": "glass",
     "label": "roared:"
    },
    {
     "q": "The old bleachers groaned under their feet. Which kind of picture words is that?",
     "choices": [
      "personification",
      "a simile, with like or as",
      "an idiom, a saying with a hidden meaning"
     ],
     "answer": "personification",
     "proof": [
      "The old bleachers groaned under their feet."
     ],
     "slot": "groan",
     "icon": "who",
     "label": "groaned:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0040",
   "text": "Account A, a man's memory, written in 1964: I was ten when Baltimore burned. Our family lived above Tatty's bakery. On Monday the fire stopped at the Jones Falls, and our bakery was saved. That Friday, Tatty baked challah for every family on our street.\n\nAccount B, a history book: The fire burned for about thirty hours. Strong winds carried the flames from block to block. On Monday, it was finally stopped at the Jones Falls.",
   "pic": "/pics/bakery-bread-shelves.webp",
   "alt": "Wooden bakery shelves full of fresh loaves and rolls.",
   "ask": {
    "q": "What does the man's memory care about most?",
    "choices": [
     "His own home and street",
     "Why the fire spread so fast",
     "How long the fire burned"
    ],
    "answer": "His own home and street",
    "proof": [
     "Our family lived above Tatty's bakery.",
     "On Monday the fire stopped at the Jones Falls, and our bakery was saved.",
     "That Friday, Tatty baked challah for every family on our street."
    ],
    "pickHint": "Read Account A again, one sentence at a time. What do most of them tell about?",
    "hint": "Find a sentence that is about his family.",
    "showWhy": "He tells about his family's bakery and their street. That is his point of view: a boy who lived there.",
    "slot": "memory",
    "label": "Memory cares about:",
    "icon": "who",
    "kind": "focus from point of view",
    "twin": {
     "text": "Account A, a boy's diary: The flood came up to our porch. Abba carried my baby brother out on his shoulders. We slept at Zeidy's house that night.\n\nAccount B, a town report: The river rose six feet in two hours. About 200 homes were flooded. The water went down by Thursday.",
     "q": "What does the boy's diary care about most?",
     "choices": [
      "How fast the river rose that day",
      "What happened to his own family",
      "How many homes in town got wet"
     ],
     "answer": "What happened to his own family",
     "proof": [
      "Abba carried my baby brother out on his shoulders.",
      "We slept at Zeidy's house that night.",
      "The flood came up to our porch."
     ],
     "hint": "Numbers are in the town report. What does the boy keep telling about?"
    }
   }
  },
  {
   "from": "T-0033",
   "text": "On the beach at Ocean City,\nI wrote my name in sand.\nBy evening it was gone again,\nwashed smooth by sea and land.\n\nThe wind came by and blew it,\nthe water licked it clean,\nand in the morning, not a mark\nwas left where I had been.\n\nBut on the moon, a footprint\nlies pressed in the gray dust,\njust where a boot first stepped on it,\nas still as old, cold crust.",
   "pic": "/pics/footprints-in-sand.webp",
   "alt": "A long line of footprints pressed into smooth sand.",
   "ask": {
    "q": "What does stanza 2 add to stanza 1?",
    "choices": [
     "Which beach it is, and where it is",
     "How the name got wiped away",
     "What the moon looks like up close"
    ],
    "answer": "How the name got wiped away",
    "proof": [
     "The wind came by and blew it,",
     "the water licked it clean,"
    ],
    "pickHint": "Stanza 1 says the name was gone. Does stanza 2 tell you how?",
    "hint": "Find the lines in stanza 2 about the wind and the water.",
    "showWhy": "Stanza 1 says the name was gone by evening. Stanza 2 tells how: wind and water.",
    "slot": "s2",
    "label": "Stanza 2:",
    "icon": "what",
    "kind": "what a stanza adds",
    "twin": {
     "text": "I built a tower out of blocks,\nas tall as I could reach.\n\nMy brother bumped it with his arm,\nand down came every piece.",
     "q": "What does stanza 2 add to stanza 1?",
     "choices": [
      "How the tower fell",
      "How tall the tower was",
      "Who built the tower"
     ],
     "answer": "How the tower fell",
     "proof": [
      "My brother bumped it with his arm,",
      "and down came every piece."
     ],
     "hint": "What happens to the tower in stanza 2?"
    }
   }
  },
  {
   "from": "T-0026",
   "text": "From the lighthouse window, I could see only rain and black water. Then I saw it: a tiny green dot, far out. Nobody had told us there was a boat out there. My heart was pounding so hard I could hear it. I made myself think, one step at a time, like a chess game. Which way was the green dot moving?",
   "pic": "/pics/core-c45-cast-binyamin.webp",
   "alt": "Binyamin Yusupov, a boy in a kippah and a green jacket, holding a small chessboard.",
   "ask": {
    "q": "\"I could see only rain and black water.\" What makes him tell it this way?",
    "choices": [
     "Where he is",
     "What he knows",
     "How he feels"
    ],
    "answer": "Where he is",
    "proof": [
     "From the lighthouse window"
    ],
    "pickHint": "Is it about where he stands, what he was told, or how he feels?",
    "hint": "Find where Binyamin is standing.",
    "slot": "spot",
    "label": "Where he is",
    "icon": "where",
    "kind": "spot",
    "twin": {
     "text": "From the back row of the hall, I could see only the tops of hats. Somewhere up front, the chazzan began to sing. I wished I had come early.",
     "q": "\"I could see only the tops of hats.\" What makes him tell it this way?",
     "choices": [
      "Where he is",
      "What he knows",
      "How he feels"
     ],
     "answer": "Where he is",
     "proof": [
      "From the back row of the hall"
     ],
     "hint": "Read the first words of the story. What can he see from there?"
    }
   }
  }
 ]
}));
