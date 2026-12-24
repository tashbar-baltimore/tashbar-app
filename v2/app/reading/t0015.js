/* v2/app/reading/t0015.js: Reading Grade 8, Review Room T-0015 (version 9) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0015.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0015.L08', game: { game: 'word-tower', skill: 'RDG.RR0015.L08' } }, {
 "id": "rd-t0015",
 "rr": "T-0015",
 "version": 9,
 "skill": "I can say what a whole story means, show how its setting, plot and characters build that theme, test a reading against the text, and sum the story up fairly.",
 "builds": [
  "Strand 2 'The lesson of the story', Grade 7: T-0014 READ.LIT.L08.01 Theme Tracker",
  "Strand 1 'Prove it with the text', Grade 8: T-0008 READ.COMP.L09.15 Evidence That Does Not Belong"
 ],
 "grade": "8",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/t2c-long-road-gray-sky.webp",
   "alt": "A long, empty road runs through wide fields under a gray, cloudy sky.",
   "title": "Five Hundred Miles to the Chuppah",
   "say": "Benny has never traveled alone. Now he must get to his brother's chasuna in Cleveland, five hundred miles away. When a story ends, ask: what does it mean? Find the theme the whole story proves.",
   "button": "Open the story"
  },
  {
   "type": "tip",
   "say": "From a story to what it means",
   "rows": [
    {
     "slot": "who",
     "say": "Notice how the setting and the plot push the main character. What can he not do at the start?"
    },
    {
     "slot": "what",
     "say": "Find the turning point: the choice that changes how the plot goes."
    },
    {
     "slot": "glass",
     "say": "Say the theme as one sentence about life. Test it on every part of the story. If the story does not back a reading, like 'he was just lucky', drop it."
    },
    {
     "slot": "pen",
     "say": "A fair summary tells the big events in order, with no opinions."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-brass-compass-old-map.webp",
   "alt": "A brass compass and a rope lying on an old map."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 7",
   "pic": "/pics/t2c-fountain-pen-blank-page.webp",
   "alt": "A fountain pen lies on a blank page.",
   "picAfter": true,
   "text": "Eli wanted to write his dvar Torah in one night. Rebbi told him to write one part each day for a week. Eli rushed anyway, and he left out the main point. For his next dvar Torah, he wrote one part a day, and it was the best in the class.",
   "ask": {
    "q": "Which part shows the lesson at the end?",
    "choices": [
     "Eli goes slowly later, and it pays off",
     "Eli wants it all written in one night",
     "Eli rushes anyway and leaves out the main point of his dvar Torah"
    ],
    "answer": "Eli goes slowly later, and it pays off",
    "proof": [
     "For his next dvar Torah, he wrote one part a day, and it was the best in the class."
    ],
    "pickHint": "The start, the test and the end are all here. Which choice comes at the end?",
    "hint": "Find the start, then the slip, then how Eli works at the end.",
    "showWhy": "At the end Eli writes one part a day, and it works. Rushing was the test; one night was the start.",
    "kind": "review: track a theme from seed to end (Grade 7)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/core-math-frac0401-today.webp",
   "alt": "Two boys at a bus stop point down a long road; a bus waits far away.",
   "text": "Benny Okafor-Levine had never traveled alone before. That was the first problem.\n\nThe second problem was that his brother Ezra's chasuna was in Cleveland, five hundred miles away, on a Tuesday night, and Benny had a state math exam on Tuesday morning that could not be moved. His parents had flown out on Sunday to help with the preparations. The plan was simple. After the test, Benny would take a bus from the city, change buses once, and arrive two hours before the chuppah. His mother had printed the tickets, written the schedule on an index card, and made him promise three times to call at every stop.\n\n\"It is just a bus,\" Benny told Eli at lunch on Monday. \"How hard can it be?\"\n\nEli looked at him over his sandwich. \"Famous last words,\" he said.",
   "say": "Watch me read the start for what it sets up. The writer gives Benny a problem before the trip even begins.",
   "demo": [
    {
     "say": "Problem one: Benny has never done this alone.",
     "mark": "had never traveled alone before."
    },
    {
     "say": "Everyone else did the planning: his mother wrote it all down and made him promise to call.",
     "mark": "written the schedule on an index card,|made him promise three times to call at every stop."
    },
    {
     "say": "And Benny thinks it will be easy. When a character says 'how hard can it be?', the plot is about to show him. So at the start, Benny has never had to manage on his own.",
     "mark": "How hard can it be?"
    },
    {
     "say": "Now I know what Benny cannot do yet. As I read on, I will look for the turning point: the choice that changes how his trip goes."
    }
   ],
   "fill": {
    "slot": "who",
    "with": "never on his own; 'just a bus'"
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-bus-seats-rainy-window.webp",
   "alt": "Red seats inside a bus beside a rainy window, with green fields outside.",
   "text": "The math exam went well. The first bus left on time. Benny sat by the window with his tefillin bag on his lap, a bag of pretzels and two apples from home, and the index card in his shirt pocket. He watched the city turn into fields, and he felt, for the first time, almost grown up.\n\nThe bus broke down two hours later, on the side of a highway, in the rain.\n\nThe driver walked down the aisle and announced that a new bus would come \"within a few hours.\" People groaned. A woman began to call her office. Benny looked at the index card. His connecting bus would leave without him. He called his mother, and his voice came out smaller than he wanted it to.\n\n\"Stay calm,\" she said. \"Let me see what I can find. Call me back in twenty minutes.\"",
   "ask": {
    "q": "How do the setting and the plot break Benny's plan?",
    "choices": [
     "He loses the index card with his schedule on it",
     "The new bus will come within a few hours, so he only has to wait",
     "A breakdown far from town makes him miss his connection"
    ],
    "answer": "A breakdown far from town makes him miss his connection",
    "proof": [
     "on the side of a highway, in the rain.",
     "His connecting bus would leave without him."
    ],
    "hint": "Find where and when the bus stops. Then ask what that does to the next step on his card.",
    "pickHint": "What happens two hours after the bus leaves?",
    "proofAll": true,
    "partNote": "That is the setting. Now find what it does to his plan.",
    "twin": {
     "text": "Yossi's flight to his cousin's bar mitzvah was set for Sunday. On Sunday morning, a snowstorm closed the airport. The next open seat was on Wednesday, the day after the bar mitzvah.",
     "q": "How do the setting and the plot break Yossi's plan?",
     "choices": [
      "He finds an open seat on the same day",
      "Bad weather pushes his trip past the simcha",
      "The bar mitzvah is moved from Sunday to Wednesday"
     ],
     "answer": "Bad weather pushes his trip past the simcha",
     "proof": [
      "On Sunday morning, a snowstorm closed the airport.",
      "The next open seat was on Wednesday, the day after the bar mitzvah."
     ],
     "hint": "Find what the weather does. Then ask what that means for the day of the simcha."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-spiral-notepad-pencils.webp",
   "alt": "A small spiral notepad and three short pencils on a white table.",
   "text": "Across the aisle sat an old man in a gray coat with a small sefer open on his knee. He had been learning quietly the whole ride. He looked up at Benny and smiled.\n\n\"Your first time traveling alone?\" he asked.\n\nBenny nodded.\n\n\"Mine was in 1961,\" the man said. \"A train, not a bus. I was going to my sister's wedding, too. I missed it by a whole day.\" He closed his sefer. \"I am Mr. Ashkenazi. Where are you going?\"\n\nBenny told him. Mr. Ashkenazi took out a little notebook and a pencil, and together they looked at the map on Benny's phone. There was a small town six miles ahead with a train station. A train left from there at four o'clock and reached Cleveland at nine. The chuppah was at nine thirty.\n\n\"Six miles,\" Benny said. \"In the rain.\"\n\n\"You will not walk it,\" said Mr. Ashkenazi. \"You will ask.\"",
   "ask": {
    "q": "What does Mr. Ashkenazi push Benny to do, instead of sitting still?",
    "choices": [
     "Take charge and go get help himself",
     "Open his sefer and learn quietly beside him",
     "Look at the map and walk the six miles to the train in the rain"
    ],
    "answer": "Take charge and go get help himself",
    "proof": [
     "You will ask."
    ],
    "hint": "Mr. Ashkenazi rules out one way to get to town. What way does he give Benny instead?",
    "pickHint": "He says Benny will not walk. What will Benny do?",
    "twin": {
     "text": "Avrumi's bike chain broke two miles from home, and he sat on the curb to wait. A boy from his class rode by and stopped. \"Don't just sit there,\" he said. \"Knock on a door and ask to use the phone.\"",
     "q": "What does the boy push Avrumi to do, instead of sitting still?",
     "choices": [
      "Wait on the curb until someone stops",
      "Ride the broken bike the two miles home",
      "Take a step and get help himself"
     ],
     "answer": "Take a step and get help himself",
     "proof": [
      "Knock on a door and ask to use the phone."
     ],
     "hint": "The boy tells Avrumi not to do one thing. What does he tell him to do instead?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/old-leather-suitcase-open.webp",
   "alt": "An old brown leather suitcase.",
   "text": "Asking was the hardest part. Benny had always let his parents ask. Now he walked up to the front of the bus and asked the driver if anyone was going toward the town. The driver shrugged. Benny asked a man in a work jacket, who said no. He asked a young couple, who said no. He wanted to sit down and wait for the new bus with everyone else.\n\nThen he saw a woman struggling to lift a heavy suitcase down from the rack while holding a baby. Without thinking, Benny reached up and lifted it down for her. She thanked him. Her husband, who had been on the phone outside in the rain, came back in, saw the suitcase on the floor, and asked who had helped.\n\n\"He did,\" his wife said.",
   "ask": {
    "q": "Which event is the turning point of the plot?",
    "choices": [
     "Benny wants to sit down and wait for the new bus.",
     "Benny helps a stranger, and her husband notices.",
     "Benny asks the driver if anyone is going toward the town."
    ],
    "answer": "Benny helps a stranger, and her husband notices.",
    "proof": [
     "Without thinking, Benny reached up and lifted it down for her.",
     "Her husband, who had been on the phone outside in the rain, came back in, saw the suitcase on the floor, and asked who had helped."
    ],
    "hint": "Asking keeps failing. What does Benny do that is not asking?",
    "pickHint": "A turning point changes where the plot goes. What changes it here?",
    "slot": "what",
    "fill": "he helps, and help comes",
    "twin": {
     "text": "Dovi needed a ride to the siyum, but every car was full. While he waited, he helped Mrs. Gold carry her groceries up the steps. Her son grabbed his keys. \"Where do you need to go?\" he asked.",
     "q": "Which event is the turning point of the plot?",
     "choices": [
      "Dovi's kindness to a neighbor brings him a ride",
      "Every car going to the siyum is already full",
      "Mrs. Gold's son asks Dovi where he needs to go"
     ],
     "answer": "Dovi's kindness to a neighbor brings him a ride",
     "proof": [
      "While he waited, he helped Mrs. Gold carry her groceries up the steps."
     ],
     "hint": "Asking did not work. What does Dovi do that changes what happens next?"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/ss-hist-license-plates-highway.webp",
   "alt": "Inside a car on a highway, a boy looks ahead at the road.",
   "text": "The husband's brother was coming in a van to pick them up. They were going through the town with the train station. \"Come with us,\" the man said. \"There is room.\"\n\nBenny turned back to Mr. Ashkenazi. \"Will you come too?\"\n\nThe old man shook his head. \"My bus is the next bus,\" he said. \"But you go.\" He tore a page from his notebook and wrote down his phone number. \"Call me when you get there. I want to know how the story ends.\"\n\nIn the van, the baby fell asleep on Benny's shoulder. He did not move for forty minutes.",
   "ask": {
    "q": "How does the moment with the baby connect to the theme?",
    "choices": [
     "Benny is too tired from the long, rainy day to move at all.",
     "Benny is afraid of waking the baby, so he is just being careful.",
     "Benny, who needed help, is now quietly giving it."
    ],
    "answer": "Benny, who needed help, is now quietly giving it.",
    "proof": [
     "He did not move for forty minutes.",
     "In the van, the baby fell asleep on Benny's shoulder."
    ],
    "hint": "Why would Benny sit so still for so long?",
    "pickHint": "Think about who was helping whom on this page.",
    "twin": {
     "text": "Last winter, the older boys shoveled Shmuel's walk after he broke his arm. This winter, his arm is fine. On the first snowy morning, he shovels the walk of the old man next door before anyone asks.",
     "q": "How does Shmuel's snowy morning connect to the theme?",
     "choices": [
      "The older boys ask him to help the old man",
      "He was helped once, and now he helps others",
      "His arm is fine, so he can shovel his own walk"
     ],
     "answer": "He was helped once, and now he helps others",
     "proof": [
      "On the first snowy morning, he shovels the walk of the old man next door before anyone asks."
     ],
     "hint": "Compare who helped whom last winter with who helps whom now."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-small-train-green-fields.webp",
   "alt": "A small red train rolls through green fields past two big trees.",
   "text": "The train was crowded and slow. Benny davened Minchah standing between two cars, with the fields going by in the dusk. At nine o'clock exactly, the train pulled into Cleveland. His father was waiting on the platform in his suit, holding Benny's suit on a hanger.\n\n\"Change in the car,\" his father said. \"We have twenty-five minutes.\"\n\nBenny walked into the hall just as the music began. He stood next to his brother under the chuppah, in a suit that he had put on in the back seat of a car, with his hair still damp from the rain. Ezra looked over at him and grinned. Benny grinned back.",
   "ask": {
    "q": "Pick the fair summary of this page, with no opinions.",
    "choices": [
     "Benny davens Minchah between two cars, and his hair is still damp from the rain.",
     "Benny is amazing, and the train company should be proud of him.",
     "Benny's father is upset that Benny arrives so late.",
     "Benny's train reaches Cleveland, he changes in a car, and he stands at the chuppah just in time."
    ],
    "answer": "Benny's train reaches Cleveland, he changes in a car, and he stands at the chuppah just in time.",
    "proof": [
     "At nine o'clock exactly, the train pulled into Cleveland.",
     [
      "Change in the car",
      "His father was waiting on the platform in his suit, holding Benny's suit on a hanger."
     ],
     [
      "Benny walked into the hall just as the music began.",
      "He stood next to his brother under the chuppah, in a suit that he had put on in the back seat of a car, with his hair still damp from the rain."
     ]
    ],
    "hint": "A summary keeps the big events, leaves out small ones, and adds no opinions.",
    "pickHint": "One choice adds an opinion, one tells something the story never says, and one keeps only small details.",
    "twin": {
     "text": "Ari forgot his lunch on the day of the class trip. He told his rebbe at the bus. His rebbe called Ari's father, who brought the lunch to the zoo by noon. Ari ate it on a bench by the seals.",
     "q": "Pick the fair summary, with no opinions.",
     "choices": [
      "Ari's rebbe is upset that Ari forgot his lunch.",
      "Ari forgets lunch, tells his rebbe, his rebbe calls, his father brings it, and Ari eats by the seals.",
      "Ari leaves his food at home, and his dad brings it to the trip.",
      "Ari is careless, and his father is very kind."
     ],
     "answer": "Ari leaves his food at home, and his dad brings it to the trip.",
     "proof": [
      "Ari forgot his lunch on the day of the class trip.",
      "His rebbe called Ari's father, who brought the lunch to the zoo by noon."
     ],
     "hint": "A summary keeps the big events, leaves out small ones, and adds no opinions.",
     "proofAll": true,
     "partNote": "That is the start. Now find how it ended."
    },
    "proofAll": true,
    "partNote": "Good. A summary needs the start, the middle and the end of the page. Keep tapping."
   }
  },
  {
   "type": "page",
   "pic": "/pics/crescent-moon-twilight-trees.webp",
   "alt": "A thin moon over dark trees at night.",
   "text": "Later that night, during the dancing, Benny stepped outside and called the number on the page from the notebook.\n\n\"I made it,\" he said.\n\n\"I knew you would,\" said Mr. Ashkenazi. \"Now tell me. What did you learn?\"\n\nBenny thought about it. About the broken bus, and the rain, and the suitcase, and the baby asleep on his shoulder.\n\n\"That it is not just a bus,\" Benny said. \"And that you cannot get anywhere without asking, and without helping.\"",
   "ask": {
    "q": "A reader says, 'This story is about luck.' What does the story show?",
    "choices": [
     "The bus broke down, and after that everything just fell into place.",
     "Benny names what he did, not luck, as the reason.",
     "Everything just happened to work out by luck."
    ],
    "answer": "Benny names what he did, not luck, as the reason.",
    "proof": [
     "you cannot get anywhere without asking, and without helping."
    ],
    "hint": "Read Benny's answer to Mr. Ashkenazi. Does he call it luck?",
    "pickHint": "Check the text: does anything Benny learned point to luck?",
    "twin": {
     "text": "Chaim won the spelling bee. His friend said, \"You were lucky with the words.\" But for six weeks, Chaim had studied his word list every night after supper.",
     "q": "A reader says, 'Chaim won by luck.' What does the story show?",
     "choices": [
      "Chaim's hard work made the win.",
      "His friend is right that he was lucky with the words.",
      "He got easy words at the bee, so it was luck."
     ],
     "answer": "Chaim's hard work made the win.",
     "proof": [
      "But for six weeks, Chaim had studied his word list every night after supper."
     ],
     "hint": "Do not stop at what one person says. Check what the text shows Chaim did."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/apple-cut-in-half.webp",
   "alt": "An apple cut in half.",
   "text": "On the way home on Wednesday, Benny took the same bus. This time he sat next to a younger boy who was traveling alone for the first time, and who looked, Benny thought, exactly the way he must have looked on Tuesday. Benny took out his last apple and cut it in half.\n\n\"Your first time traveling alone?\" he asked.",
   "ask": {
    "q": "The ending goes back to the start. Which theme does the whole story prove?",
    "choices": [
     "Good planning is what gets a boy anywhere.",
     "Benny takes the same bus home on Wednesday and sits next to a younger boy.",
     "A boy should never ask strangers for help.",
     "Growing up means asking for help, then giving it."
    ],
    "answer": "Growing up means asking for help, then giving it.",
    "proof": [
     "Benny took out his last apple and cut it in half.",
     "Your first time traveling alone?"
    ],
    "hint": "Who does Benny sit next to now, and what does he do and say? Whose words are those first?",
    "pickHint": "Compare the last line with the old man's first words on the bus.",
    "slot": "glass",
    "fill": "grow up: ask, then give help",
    "proofAll": true,
    "partNote": "That is what he gives. Now find the question he asks, the same words Mr. Ashkenazi once asked him.",
    "twin": {
     "text": "When Meir was new in yeshiva, an older boy showed him where everything was. Two years later, Meir saw a new boy lost in the hall. He walked over and showed him around, just as he had been shown.",
     "q": "The ending goes back to the start. Which theme does the whole story prove?",
     "choices": [
      "New boys get lost in big buildings.",
      "New boys should find their own way without help.",
      "Kindness you receive is meant to be passed on.",
      "Meir walks a new boy around the yeshiva."
     ],
     "answer": "Kindness you receive is meant to be passed on.",
     "proof": [
      "He walked over and showed him around, just as he had been shown."
     ],
     "hint": "Compare how the story starts with how it ends. Who helps whom each time?"
    }
   },
   "picAfter": true
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-long-road-gray-sky.webp",
   "alt": "A long, empty road runs through wide fields under a gray, cloudy sky.",
   "q": "What does Benny's trip mean? Say it with the best proof.",
   "answers": [
    {
     "t": "Growing up means asking for help, and giving it",
     "ok": true
    },
    {
     "t": "Benny got there because he was lucky",
     "why": "Benny himself says he got there by asking and helping."
    },
    {
     "t": "Traveling alone is too hard for a boy",
     "why": "Benny makes it, and then he helps a younger boy on the way home."
    }
   ],
   "proofs": [
    {
     "t": "And that you cannot get anywhere without asking, and without helping.",
     "ok": true,
     "why": "Benny says what he learned."
    },
    {
     "t": "At nine o'clock exactly, the train pulled into Cleveland.",
     "why": "That is when he got there, not what it means."
    },
    {
     "t": "The bus broke down two hours later, on the side of a highway, in the rain.",
     "why": "That is the problem, not the lesson."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Theme proved, start to end!",
   "stamp": "Proved!",
   "pic": "/pics/old-leather-suitcase-open.webp",
   "alt": "An old leather suitcase, open."
  },
  {
   "type": "case",
   "title": "New story: The Van List",
   "pic": "/pics/core-math-ops0505-today.webp",
   "alt": "A rebbe with a clipboard watches boys climb into vans; two boys wave from the last van.",
   "text": "Rabbi Stern gave Moshe the clipboard for the class trip. \"You are in charge of the van list,\" he said. Moshe felt very important. He checked off names fast, laughing with his friends, and told the drivers to go. Halfway to the park, Rabbi Stern's phone rang. Shloimy had been in the office getting his inhaler, and the vans had left without him. Moshe's face went hot. At the park he did not run to the ball field. He stood by the gate until the last van came with Shloimy, and he walked him over himself. On the way home, Moshe counted every boy twice before he let the vans move, even when his friends groaned.",
   "asks": [
    {
     "q": "A reader says, 'Moshe just had bad luck.' What does the story show?",
     "choices": [
      "He rushed the list, and he changes how he does it.",
      "It was only bad luck that the phone rang at a bad time.",
      "Shloimy just happened to be getting his inhaler when the vans left."
     ],
     "answer": "He rushed the list, and he changes how he does it.",
     "proof": [
      "He checked off names fast, laughing with his friends,",
      "On the way home, Moshe counted every boy twice before he let the vans move, even when his friends groaned."
     ],
     "hint": "Find how Moshe did the job the first time.",
     "pickHint": "Was it luck, or something Moshe did?",
     "slot": "what",
     "twin": {
      "text": "Yanky was in charge of the shul's candle sale. He wrote the orders on scraps of paper and lost three of them. The next year he kept every order in one notebook and checked it twice.",
      "q": "A reader says, 'Yanky just had bad luck.' What does the story show?",
      "choices": [
       "Three of the orders simply got lost, by bad luck.",
       "Being in charge of a whole sale is just too hard for a boy.",
       "His careless way caused it, and he fixed it."
      ],
      "answer": "His careless way caused it, and he fixed it.",
      "proof": [
       "He wrote the orders on scraps of paper and lost three of them."
      ],
      "hint": "Was it something that happened to Yanky, or something he did? Find how he kept the orders."
     }
    },
    {
     "q": "Which theme does the story develop?",
     "choices": [
      "Big jobs should go only to grown-ups.",
      "Moshe counts every boy twice on the way home, even when his friends groan.",
      "Having fun with friends matters more than finishing a job.",
      "Being in charge means caring for every person."
     ],
     "answer": "Being in charge means caring for every person.",
     "proof": [
      "Moshe counted every boy twice before he let the vans move,",
      "He stood by the gate until the last van came with Shloimy, and he walked him over himself."
     ],
     "hint": "Compare Moshe at the start and at the end.",
     "pickHint": "A theme is a sentence about life that fits the whole story.",
     "slot": "glass",
     "twin": {
      "text": "Dov got to lead bentching at the Shabbos table for the first time. He went fast, and his little brother Yehuda could not keep up. The next week, Dov went slowly and pointed to each line for Yehuda.",
      "q": "Which theme does the story develop?",
      "choices": [
       "Bentching takes a long time.",
       "Leading means going fast so the family finishes sooner.",
       "Leading well means making sure everyone keeps up.",
       "Dov leads bentching for the first time."
      ],
      "answer": "Leading well means making sure everyone keeps up.",
      "proof": [
       "The next week, Dov went slowly and pointed to each line for Yehuda."
      ],
      "hint": "Compare Dov the first week and the next week. A theme is a sentence about life."
     }
    }
   ],
   "more": [
    {
     "text": "Rabbi Gold put Ezra in charge of the food for the shul's Chanukah party. Ezra felt very proud. He ordered the donuts quickly, between games of ball, and never counted how many boys had signed up. At the party, the trays were empty before the younger boys reached the front. Little Avi stood holding an empty plate. Ezra's face went hot. He ran to the bakery on the corner with his own money and came back with a box for the boys still waiting. The next year, Ezra counted the sign-up list three times before he ordered, even when his friends called him to come play.",
     "pic": "/pics/kabc-pic-donut.webp",
     "alt": "A pink-iced donut with colorful sprinkles.",
     "asks": [
      {
       "q": "A reader says, 'Ezra just had bad luck.' What does the story show?",
       "choices": [
        "He rushed the order, and he changes how he does it.",
        "It was only bad luck that more boys came than he planned.",
        "The younger boys just happened to reach the front too late."
       ],
       "answer": "He rushed the order, and he changes how he does it.",
       "proof": [
        "He ordered the donuts quickly, between games of ball, and never counted how many boys had signed up.",
        "The next year, Ezra counted the sign-up list three times before he ordered, even when his friends called him to come play."
       ],
       "pickHint": "Was it luck, or something Ezra did?",
       "hint": "Find how Ezra did the job the first time.",
       "slot": "what"
      },
      {
       "q": "Which theme does the story develop?",
       "choices": [
        "Big jobs should go only to grown-ups.",
        "Ezra counts the list three times the next year, even when his friends call him.",
        "Having fun with friends matters more than finishing a job.",
        "Being in charge means thinking of every person you serve."
       ],
       "answer": "Being in charge means thinking of every person you serve.",
       "proof": [
        "He ran to the bakery on the corner with his own money and came back with a box for the boys still waiting.",
        "The next year, Ezra counted the sign-up list three times before he ordered, even when his friends called him to come play."
       ],
       "pickHint": "A theme is a sentence about life that fits the whole story.",
       "hint": "Compare Ezra at the start and at the end.",
       "slot": "glass"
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
   "pic": "/pics/g7-lit-bus-wallet.webp",
   "alt": "Inside a city bus, a boy with a backpack looks down at a brown wallet on the steps by the driver.",
   "picAfter": true,
   "text": "Gedalya was the last one off the city bus when he saw it: a brown wallet on the bottom step, thick with bills. The driver was looking at his mirror. Nobody else was near. Gedalya thought about the new bike in the store window on Park Heights. Then he thought about how he would feel if it were his own wallet. He picked it up and handed it to the driver. \"Somebody dropped this,\" he said. The driver opened it, found a card, and made a call. The next morning, the wallet's owner, an old man, was waiting at the bus stop. He did not offer Gedalya money. He shook his hand for a long time and said, \"Your parents should be proud.\" Gedalya walked to yeshiva taller than he had ever felt.",
   "asks": [
    {
     "q": "Pick the fair summary, with no opinions.",
     "choices": [
      "Gedalya sees a wallet, thinks about a bike, thinks about feelings, picks it up, talks to the driver, and walks to yeshiva.",
      "Gedalya finds a full wallet on a bus, gives it to the driver, and its owner thanks him the next day.",
      "Gedalya is the most honest boy in Baltimore.",
      "A boy rides a bus."
     ],
     "answer": "Gedalya finds a full wallet on a bus, gives it to the driver, and its owner thanks him the next day.",
     "proof": [
      "He picked it up and handed it to the driver.",
      "Gedalya was the last one off the city bus when he saw it:",
      "a brown wallet on the bottom step, thick with bills.",
      "The next morning, the wallet's owner, an old man, was waiting at the bus stop.",
      "He shook his hand for a long time and said, \"Your parents should be proud.\""
     ],
     "slot": "what",
     "label": "Summary?"
    },
    {
     "q": "Which theme does the text support?",
     "choices": [
      "Doing right when no one is watching helps a person grow inside.",
      "Wanting something badly makes it hard to do right.",
      "Gedalya gives back the wallet so he can get a reward from its owner.",
      "Honesty pays you money."
     ],
     "answer": "Doing right when no one is watching helps a person grow inside.",
     "proof": [
      "walked to yeshiva taller than he had ever felt.",
      "Nobody else was near."
     ],
     "slot": "glass",
     "label": "Theme?"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can say what a story means, and prove it!",
   "pic": "/pics/read-comp-new-torah.webp",
   "alt": "At night, men and boys dance and sing together under strings of lights."
  }
 ],
 "next": [
  {
   "text": "Yitzy's van left right after Mincha, and the driver never waited. So every day, Yitzy davened as fast as he could and ran out before Aleinu. One day an old man at the back of the beis medrash called him over. He was a guest, and he could not see the page numbers. \"Please,\" he said, \"just help me find Aleinu.\" Yitzy looked at the door. Then he sat down, found the page, and said Aleinu slowly beside him, word by word. When he ran outside, the van was gone. He walked home in the cold, and he was not sorry. The next day he asked the driver for a later van, and he never ran out before Aleinu again.",
   "pic": "/pics/writ-para-vans-before-mincha.webp",
   "alt": "At sunset, a boy with a backpack hurries down the yeshiva steps toward waiting vans.",
   "asks": [
    {
     "q": "A reader says, 'Yitzy was unlucky to miss his van.' What does the story show?",
     "choices": [
      "He chose to stay, and he was glad he did.",
      "The driver just left early that day, by bad luck.",
      "The van just left without him, and he had to walk home in the cold."
     ],
     "answer": "He chose to stay, and he was glad he did.",
     "proof": [
      "Then he sat down, found the page",
      "and he was not sorry."
     ],
     "slot": "what",
     "label": "Supported?",
     "proofAll": true
    },
    {
     "q": "Which theme does the story develop?",
     "choices": [
      "Yitzy helps an old man find Aleinu, then walks home in the cold.",
      "Catching your ride is more important than staying to help someone.",
      "Slowing down for someone else can change what we care about.",
      "Missing a ride always means a long, cold walk home."
     ],
     "answer": "Slowing down for someone else can change what we care about.",
     "proof": [
      "he never ran out before Aleinu again."
     ],
     "slot": "glass",
     "label": "Theme?"
    },
    {
     "q": "Pick the fair summary, with no opinions.",
     "choices": [
      "Yitzy is kind, and all boys should miss their vans to help old men.",
      "Yitzy stays to help an old man find Aleinu, misses his van, and later asks for a later one.",
      "Yitzy leaves right after Mincha, davens fast, runs out, and the van drives away."
     ],
     "answer": "Yitzy stays to help an old man find Aleinu, misses his van, and later asks for a later one.",
     "proof": [
      "Yitzy's van left right after Mincha",
      "Then he sat down, found the page",
      "The next day he asked the driver for a later van"
     ],
     "proofAll": true,
     "partNote": "Good. A summary needs the start, the middle and the end. Keep tapping.",
     "slot": "what",
     "label": "Summary?"
    },
    {
     "q": "Which event is the turning point of the plot?",
     "choices": [
      "He runs out every day before Aleinu.",
      "He looks at the door, then sits down to help the old man.",
      "The next day he asks the driver for a later van."
     ],
     "answer": "He looks at the door, then sits down to help the old man.",
     "proof": [
      "Then he sat down, found the page, and said Aleinu slowly beside him"
     ],
     "slot": "glass",
     "label": "Turning point?"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0008",
   "text": "Credit cards also have an interesting history. Cards are very popular. Millions of people carry one in their wallets. I will admit one thing. A card that is not paid in full costs a lot of interest. But the answer is simple: pay the whole bill every month, and the interest is zero. My brother has done this for four years and has never paid a cent of interest. A rule that simple can be taught in one afternoon.",
   "pic": "/pics/credit-card-chip.webp",
   "alt": "A blue plastic bank card with a gold chip, close up.",
   "ask": {
    "q": "Eli's claim: a credit card is a useful tool for a young man today. Which of his facts is true but proves nothing about that?",
    "choices": [
     "How many people carry a card",
     "Paying the whole bill means no interest",
     "His brother has never paid interest"
    ],
    "answer": "How many people carry a card",
    "proof": [
     "Millions of people carry one in their wallets.",
     "Cards are very popular."
    ],
    "hint": "Take each fact away, one at a time. Which one can go without making Eli's claim weaker?",
    "pickHint": "All three are true. Which one does not help a young man decide about a card today?",
    "slot": "hist",
    "label": "Does not belong",
    "icon": "what",
    "kind": "off topic",
    "twin": {
     "text": "Chaim writes that a bike is the best ride to yeshiva. Many boys in his class own a bike. A bike costs nothing to run, and the ride takes him only ten minutes.",
     "q": "Chaim's claim: a bike is the best ride to yeshiva. Which fact proves nothing about that?",
     "choices": [
      "How many boys own a bike",
      "A bike costs nothing to run",
      "His ride takes only ten minutes"
     ],
     "answer": "How many boys own a bike",
     "proof": [
      "Many boys in his class own a bike."
     ],
     "hint": "Take each fact away, one at a time. Which one can go without making Chaim's claim weaker?"
    }
   }
  },
  {
   "from": "T-0049",
   "text": "Dovid's backpack weighed a ton. Up the hill he huffed and puffed: step, step, stop. Step, step, stop. At the top, he dropped it with a thud and flopped onto the grass.",
   "pic": "/pics/blue-school-backpack.webp",
   "alt": "A blue school backpack full of pencils and supplies.",
   "ask": {
    "q": "His backpack weighed a ton. What does that stretch tell you?",
    "choices": [
     "It felt very, very heavy to him.",
     "He packed every book he owned that day.",
     "He was carrying it for a friend."
    ],
    "answer": "It felt very, very heavy to him.",
    "proof": [
     "he dropped it with a thud and flopped onto the grass."
    ],
    "pickHint": "Could a boy carry a real ton? Read what he did at the top.",
    "hint": "Tap what Dovid did at the top.",
    "slot": "ton",
    "icon": "what",
    "label": "weighed a ton:",
    "twin": {
     "text": "Ari had waited forever for the bus. He tapped his foot and checked his watch again and again. It was ten minutes late.",
     "q": "Ari waited forever. What does that stretch tell you?",
     "choices": [
      "The wait felt very long to him.",
      "He really waited for years and years.",
      "The bus came right on time."
     ],
     "answer": "The wait felt very long to him.",
     "proof": [
      "He tapped his foot and checked his watch again and again."
     ],
     "hint": "Could anyone wait forever? Read what Ari did while he stood there."
    }
   }
  },
  {
   "from": "T-0042",
   "text": "Text A, from “Oyster Reefs: The Bay's Water Filter”: An oyster does not look like much. It is a lumpy gray shell that sits on the bottom of the bay and never moves. Yet this quiet creature does one of the most important jobs in the Chesapeake. It cleans the water. A single adult oyster can filter up to about 50 gallons of water a day. That is more than a bathtub full.\n\nText B, from “A Waterman's Year”: When the water turns cold, the crabs bury themselves in the mud, and oyster season begins. Standing at the edge of a rocking boat, the waterman opens the tongs, closes them on the bottom and pulls up a load of oysters and shell. Then he sorts them by hand, throwing back any that are too small.",
   "pic": "/pics/boat-on-tidal-flat.webp",
   "alt": "A wooden boat resting on the wet sand at the edge of the sea.",
   "ask": {
    "q": "What does each author put in front?",
    "choices": [
     "Text A: what the oyster does; Text B: the man's work",
     "Text A: the oyster's gray shell; Text B: the start of oyster season",
     "Text A: a bathtub of water; Text B: crabs in the mud"
    ],
    "answer": "Text A: what the oyster does; Text B: the man's work",
    "proof": [
     [
      "It cleans the water.",
      "Yet this quiet creature does one of the most important jobs in the Chesapeake.",
      "A single adult oyster can filter up to about 50 gallons of water a day."
     ],
     [
      "Standing at the edge of a rocking boat, the waterman opens the tongs, closes them on the bottom and pulls up a load of oysters and shell.",
      "Then he sorts them by hand, throwing back any that are too small."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is one author. Now find the other one's focus.",
    "pickHint": "Who or what is doing things in Text A? Who is doing things in Text B?",
    "hint": "Find one sentence about the oyster's work, and one about the man's.",
    "showWhy": "Text A follows the oyster and its job, cleaning water. Text B follows the man at work. Same animal, two focuses.",
    "slot": "focus",
    "label": "Focus:",
    "icon": "what",
    "kind": "focus of each author (proofAll)",
    "twin": {
     "text": "Text A, from a science page: A honeybee visits up to 100 flowers on one trip. It carries nectar home in a special stomach. Back in the hive, other bees fan the nectar with their wings until it turns into honey.\n\nText B, from a farmer's diary: Before sunrise I pull on my veil and gloves. I lift each frame from the hive slowly, so the bees stay calm. By noon my arms ache, but the jars on my shelf are full.",
     "q": "What does each author put in front?",
     "choices": [
      "Text A: the farmer's work; Text B: what bees do",
      "Text A: the bees' wings; Text B: the full jars",
      "Text A: what bees do; Text B: the farmer's work"
     ],
     "answer": "Text A: what bees do; Text B: the farmer's work",
     "proof": [
      [
       "Back in the hive, other bees fan the nectar with their wings until it turns into honey.",
       "A honeybee visits up to 100 flowers on one trip.",
       "It carries nectar home in a special stomach."
      ],
      [
       "I lift each frame from the hive slowly, so the bees stay calm.",
       "Before sunrise I pull on my veil and gloves.",
       "By noon my arms ache, but the jars on my shelf are full."
      ]
     ],
     "proofAll": true,
     "partNote": "Yes, that is one text. Now find the other one's focus.",
     "hint": "Text A comes first. Who is doing things in Text A, and who in Text B?"
    }
   }
  }
 ]
}));
