/* v2/app/reading/t0021.js: Reading Grade 7, Review Room T-0021 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0021.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0021.L07', game: { game: 'word-tower', skill: 'RDG.RR0021.L07' } }, {
 "id": "rd-t0021",
 "rr": "T-0021",
 "version": 6,
 "skill": "I can explain how a story's setting shapes its characters and its plot, and prove it with the story's words.",
 "builds": [
  "Strand 3 'Characters, setting and plot', Grade 6: T-0020 The Letter in the Archive",
  "Strand 1 'Prove it with the text', Grade 7: T-0005 READ.COMP.L08.14"
 ],
 "grade": "7",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/snowy-street-winter.webp",
   "alt": "A snowy street with houses and a car covered in snow.",
   "title": "A Box, a Boy and a Snowy Friday",
   "say": "It is Friday in December, and the snow keeps falling. Elchonon must carry one box across town before Shabbos. Read how the snow, the ice and the clock decide what happens.",
   "button": "Open the story"
  },
  {
   "type": "tip",
   "say": "How setting shapes a story",
   "rows": [
    {
     "slot": "where",
     "say": "Setting is the time and place: the hour, the weather, the street, what has changed there."
    },
    {
     "slot": "what",
     "say": "Ask what the setting does: what does the weather block or slow? What does the clock force? Who is out, and who stays home?"
    },
    {
     "slot": "who",
     "say": "Then ask how it shapes a choice: what does a character do because of where and when he is?"
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-compass-rope-old-map.webp",
   "alt": "A brass compass and a coil of rope on old paper."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 6",
   "pic": "/pics/t2c-spiral-notepad-pencils.webp",
   "picAfter": true,
   "alt": "A small blank spiral notepad with three pencils beside it.",
   "text": "At first, Yitzchok laughed when his team lost the spelling bee. The next week they lost again, and this time he went quiet. That night he made word cards and studied them every evening. At the next bee, his team came in first.",
   "ask": {
    "q": "In which episode does Yitzchok begin to change?",
    "choices": [
     "When he begins to study for the next bee",
     "The first time his team loses the spelling bee",
     "The day his team comes in first at the next bee"
    ],
    "answer": "When he begins to study for the next bee",
    "proof": [
     "That night he made word cards and studied them every evening."
    ],
    "pickHint": "A change starts when he first does something new. Which part is that?",
    "hint": "Laughing and going quiet are reactions. Find the first new thing he does about it.",
    "showWhy": "Making word cards is the first new thing he does. Winning came after, because of it.",
    "kind": "review: plot episodes and how a character changes (Grade 6)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A quiet snowy street of rowhouses where a father shovels snow.",
   "text": "It was Friday in December, and the snow had started at lunchtime. By a quarter to three, the streets of Baltimore were white and almost empty. The buses had stopped, and most of the stores had closed early.\n\nCandle lighting was at 4:28. In winter, the sun does not wait.\n\nElchonon Katz held a heavy box from the shul's chesed committee: two challos, a pot of soup and a small kugel. It was for Reb Gershon, an old man who lived alone eight blocks away. Reb Gershon had davened at shul that morning. Then he had gone home. Elchonon was grumpy. The snow had spoiled his class's sledding trip.",
   "say": "Watch me read the setting. The writer gives the day, the weather and the clock before anything happens.",
   "demo": [
    {
     "say": "The time: a Friday in December, and candle lighting is early. The time left before Shabbos will matter all through the story.",
     "mark": "Candle lighting was at 4:28."
    },
    {
     "say": "The weather: snow. And look what it does: buses stop, stores close, the streets empty.",
     "mark": "The buses had stopped, and most of the stores had closed early."
    },
    {
     "say": "Now a character. The setting already touches him: the snow spoiled his trip, so Elchonon is grumpy.",
     "mark": "Elchonon was grumpy."
    }
   ],
   "fill": {
    "slot": "where",
    "with": "snowy Friday, short day"
   }
  },
  {
   "type": "page",
   "pic": "/pics/bare-tree-in-snow.webp",
   "alt": "A big bare tree standing in a snowy field.",
   "text": "Elchonon always cut through the park to reach Reb Gershon's street. Today the path had disappeared. The snow lay deep and smooth, and the benches were only white bumps. He took one step in and sank to his knees.\n\n\"No way,\" said Elchonon. He climbed out and went back to the avenue. A plow had made a narrow track there. It was a longer way, but at least he could walk on it.",
   "ask": {
    "q": "Why does Elchonon give up the shortcut through the park?",
    "choices": [
     "The deep snow made the path too hard to walk.",
     "He was afraid to walk alone in the park.",
     "The plow had closed the whole park for the day."
    ],
    "answer": "The deep snow made the path too hard to walk.",
    "proof": [
     "He took one step in and sank to his knees.",
     "The snow lay deep and smooth, and the benches were only white bumps."
    ],
    "pickHint": "Picture walking in snow up to your knees. What would that do to a short walk?",
    "hint": "Tap what happened when Elchonon stepped into the park.",
    "twin": {
     "text": "Dovid always rode his bike to shul. After the ice storm, the road was like glass. His bike slid sideways at the first corner. He got off and walked it home.",
     "q": "Why does Dovid stop riding his bike?",
     "choices": [
      "The icy road made the bike slide.",
      "He fell off and hurt his arm.",
      "He wanted to walk with the other boys."
     ],
     "answer": "The icy road made the bike slide.",
     "proof": [
      "His bike slid sideways at the first corner.",
      "After the ice storm, the road was like glass."
     ],
     "hint": "Find what the ice did to his bike."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-wooden-front-door-steps.webp",
   "alt": "A wooden front door at the top of a few stone steps.",
   "text": "At 3:40, Elchonon turned onto Laurel Street. Reb Gershon lived in the narrow brick house with the green door.\n\nElchonon stopped at the bottom of the steps. The snow on every step was smooth and unbroken. There was no footprint, and no mark from a shovel. The mailbox was stuffed with snow. Elchonon frowned.",
   "ask": {
    "q": "What does the smooth snow on the steps tell Elchonon?",
    "choices": [
     "Reb Gershon has stayed inside since the snow began.",
     "Reb Gershon shoveled the steps and went out.",
     "Reb Gershon walked to shul right after lunch, in the snow."
    ],
    "answer": "Reb Gershon has stayed inside since the snow began.",
    "proof": [
     "The snow on every step was smooth and unbroken.",
     "There was no footprint, and no mark from a shovel."
    ],
    "pickHint": "If a man walks out, the snow keeps his footprints. What does Elchonon find on the steps?",
    "hint": "Tap the sentence that tells what the snow on the steps looks like.",
    "slot": "what",
    "fill": "no one in or out",
    "twin": {
     "text": "Snow fell all night on the shul's back steps. At 6:30, the shammes looked out the window. The snow on the steps was smooth. There was no footprint and no boot mark.",
     "pic": "/pics/mx-shul-dark.webp",
     "alt": "A small plain wooden shul with dark windows and snow on its flat roof, a lamp glowing by the door.",
     "q": "What does the smooth snow tell the shammes?",
     "choices": [
      "No one has used the back door since the snow fell.",
      "Someone swept the steps clean early in the morning.",
      "The back door is locked for the whole week."
     ],
     "answer": "No one has used the back door since the snow fell.",
     "proof": [
      "The snow on the steps was smooth.",
      "There was no footprint and no boot mark."
     ],
     "hint": "Footprints show who walked. What does the shammes see?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/frozen-outdoor-tap-icicles.webp",
   "alt": "An outdoor water tap and pipe on a brick wall, covered in ice.",
   "text": "Elchonon climbed the steps carefully. He knocked on the green door. No answer. He rang the bell and heard it buzz inside. Still no answer.\n\nHe put his ear to the wood. Far away, a thin voice was calling.\n\n\"Is somebody there? I cannot open it! Wet snow at noon turned to ice, and the ice froze the door shut. I have been calling for hours!\"",
   "ask": {
    "q": "Why has Reb Gershon stayed inside since the snow began?",
    "choices": [
     "Ice froze his door shut, so he could not get out.",
     "He did not answer because he wanted no visitors.",
     "The snow was too deep on his steps for him to walk."
    ],
    "answer": "Ice froze his door shut, so he could not get out.",
    "proof": [
     "Wet snow at noon turned to ice, and the ice froze the door shut."
    ],
    "pickHint": "He is calling from behind the door. What does he say is wrong with it?",
    "hint": "Tap the words of the thin voice that tell why he cannot open the door.",
    "picAfter": true,
    "twin": {
     "text": "Eli pushed on the shed door, but it would not move. All week, rain had soaked the old wood. Then a cold night had frozen it solid.",
     "q": "Why will the shed door not open?",
     "choices": [
      "Rain and a cold night froze the wood solid.",
      "Someone nailed the door shut after all the rain.",
      "The old wood fell apart in the rain."
     ],
     "answer": "Rain and a cold night froze the wood solid.",
     "proof": [
      "Then a cold night had frozen it solid."
     ],
     "hint": "Find what the cold night did to the wet wood."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/snow-shovel-cleared-path.webp",
   "alt": "A snow shovel standing in a freshly cleared path between high snowbanks.",
   "text": "Elchonon looked around. A snow shovel leaned on the porch rail, its blade stuck in the drift. He pulled it free. He slid the edge of the blade into the thin crack along the door and tapped, tapped, tapped. Chips of ice fell on the steps.\n\nIt took ten minutes. His fingers ached with cold, and he kept glancing at the gray sky. Then the door gave a crack and swung open. A warm breath of air rushed out.",
   "ask": {
    "q": "What does Elchonon's work at the door show about him?",
    "choices": [
     "He keeps helping when it is cold and time is short.",
     "He wants to finish quickly so he can still go sledding today.",
     "He is angry at Reb Gershon for locking the door."
    ],
    "answer": "He keeps helping when it is cold and time is short.",
    "proof": [
     [
      "It took ten minutes."
     ],
     [
      "His fingers ached with cold, and he kept glancing at the gray sky."
     ]
    ],
    "proofAll": true,
    "partNote": "That shows how long he worked. Now find the sentence about the cold and the sky.",
    "pickHint": "Look at what the cold and the sky are doing to him, and what he does anyway.",
    "hint": "Tap how long he worked, and what the cold and the sky were like.",
    "twin": {
     "text": "Yehuda lay on his stomach on the frozen pond and reached for the little boys' lost ball. It took a long time. His gloves were soaked, and his face was red with cold. At last he slid the ball back to them.",
     "q": "What does Yehuda's work on the ice show about him?",
     "choices": [
      "He keeps helping even when it is cold and hard.",
      "He wants to stay out and skate on the pond all day.",
      "He is angry at the little boys."
     ],
     "answer": "He keeps helping even when it is cold and hard.",
     "proof": [
      "It took a long time.",
      "His gloves were soaked, and his face was red with cold."
     ],
     "hint": "Find how long he worked and how the cold felt to him."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/brown-cardboard-box.webp",
   "alt": "A plain brown cardboard box.",
   "text": "Inside the hall it was warm and quiet. Reb Gershon stood there in a gray sweater, leaning on his cane. \"Elchonon Katz!\" he said. \"Baruch Hashem. Come in.\"\n\n\"I brought your Shabbos,\" said Elchonon.\n\nThe old man shook his head slowly. \"I was going to my son's house in Silver Spring today. But the roads closed, and my son cannot get here either. So now I will light candles and eat my soup alone.\" He smiled a small, tired smile.",
   "ask": {
    "q": "How did the snow change Reb Gershon's plans for Shabbos?",
    "choices": [
     "It kept him from his son's house, so he would be alone.",
     "It made him cancel his Shabbos meals this week.",
     "It brought his son to stay with him for the whole Shabbos."
    ],
    "answer": "It kept him from his son's house, so he would be alone.",
    "proof": [
     "But the roads closed, and my son cannot get here either.",
     "So now I will light candles and eat my soup alone."
    ],
    "pickHint": "He had a plan for today. Read what stopped it.",
    "hint": "Tap what stopped him from going to his son, or what he will do instead.",
    "slot": "what",
    "fill": "snow keeps his son away",
    "twin": {
     "text": "Chaim's class trip was set for Sunday. But the bus company canceled all trips because of the storm. So the boys stayed in their classroom and played board games.",
     "q": "How did the storm change the class's plans?",
     "choices": [
      "It canceled the trip, so they stayed in school.",
      "It sent the class on a longer trip.",
      "It made the teacher cancel the board games in class."
     ],
     "answer": "It canceled the trip, so they stayed in school.",
     "proof": [
      "But the bus company canceled all trips because of the storm.",
      "So the boys stayed in their classroom and played board games."
     ],
     "hint": "Find what the storm stopped, and what the boys did instead."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/round-wall-clock-white.webp",
   "alt": "A round clock with a white face and black hands.",
   "text": "Elchonon glanced at the round clock on the wall. It said 4:00. Candle lighting was in twenty-eight minutes.\n\nHe thought about the long walk home. It was eight blocks in the drifts. The plow track on the avenue was already filling with new snow. It had taken him fifty minutes to get here. Through the window, the sky was turning gray, and every minute the gray got darker.\n\n\"I have to go,\" he said. But he did not move.",
   "ask": {
    "q": "Why can't Elchonon simply walk home now?",
    "choices": [
     "The deep snow and the early sunset leave too little time.",
     "He is too tired from the door to walk all eight blocks home.",
     "He must wait for the plow to clear the avenue."
    ],
    "answer": "The deep snow and the early sunset leave too little time.",
    "proof": [
     "Candle lighting was in twenty-eight minutes.",
     "It had taken him fifty minutes to get here."
    ],
    "proofAll": true,
    "partNote": "That is how little time is left. Now find how long the walk takes.",
    "pickHint": "Compare the time left with the time the walk takes.",
    "hint": "Tap how many minutes are left, and how long the walk took.",
    "twin": {
     "text": "Shmuel's bus would leave at 5:00. It was 4:50. The bus stop was a fifteen-minute walk through the mud.",
     "q": "Why will Shmuel miss his bus?",
     "choices": [
      "The muddy walk takes longer than the time left.",
      "He is too tired to walk to the stop.",
      "The bus stop is closed today because of all the mud."
     ],
     "answer": "The muddy walk takes longer than the time left.",
     "proof": [
      "It was 4:50.",
      "The bus stop was a fifteen-minute walk through the mud."
     ],
     "hint": "Compare the minutes left with the minutes of walking."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-black-rotary-phone.webp",
   "alt": "An old black desk telephone with a round dial.",
   "text": "\"Go home, Elchonon,\" said Reb Gershon. \"I do not want you out in this.\"\n\nElchonon looked at Reb Gershon, standing alone in the quiet hall with his cane. Then he looked at the old black phone on the table.\n\n\"May I call my mother?\" he asked.\n\nHe dialed. \"Ima, it is Elchonon. I am at Reb Gershon's. The snow is too deep, and there is not enough time. Can I stay here with him?\"\n\nThere was a pause. Then Ima said, \"Yes. Give him a Gut Shabbos from all of us.\"",
   "ask": {
    "q": "Why does Elchonon choose to stay with Reb Gershon?",
    "choices": [
     "He cannot get home in time, and he will not leave him alone.",
     "Reb Gershon begs him to stay and eat the Shabbos meal there.",
     "His mother tells him to stay."
    ],
    "answer": "He cannot get home in time, and he will not leave him alone.",
    "proof": [
     "Elchonon looked at Reb Gershon, standing alone in the quiet hall with his cane.",
     "The snow is too deep, and there is not enough time."
    ],
    "proofAll": true,
    "partNote": "That shows why he cares. Now find why he cannot go home.",
    "pickHint": "Who asked first, Reb Gershon or Elchonon? Then look at what Elchonon sees and what he tells his mother.",
    "hint": "Tap what Elchonon sees in the hall, and what he tells his mother.",
    "slot": "who",
    "fill": "stays to keep him company",
    "twin": {
     "text": "Noam sat alone at the end of the lunch table. He did not say a word. Yosef's own table was loud and had an empty seat. Yosef picked up his tray and walked over to Noam.",
     "q": "Why does Yosef choose to sit with Noam?",
     "choices": [
      "He sees Noam alone and wants to keep him company.",
      "Noam asks him to come over.",
      "His own table has no room left."
     ],
     "answer": "He sees Noam alone and wants to keep him company.",
     "proof": [
      "Noam sat alone at the end of the lunch table.",
      "Yosef picked up his tray and walked over to Noam."
     ],
     "hint": "Find where Noam sits, and what Yosef does about it."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-wall-lantern-street-dusk.webp",
   "alt": "A lit lantern on a house wall, and a quiet street of houses at dusk.",
   "text": "At 4:15, Elchonon stepped out onto the front steps to shake the snow off his boots. The snow had stopped. The street was so quiet that he could hear his own breathing. There were no cars and no buses.\n\nThen, from one of the houses, came a faint niggun. Another house joined in, and another. The Shabbos song floated over the white street from window to window.",
   "ask": {
    "q": "How does the snow change what Elchonon hears on the street?",
    "choices": [
     "It stops the traffic, so the neighbors' singing carries.",
     "It covers every sound, so he hears nothing at all.",
     "It makes the neighbors sing louder than they usually would."
    ],
    "answer": "It stops the traffic, so the neighbors' singing carries.",
    "proof": [
     [
      "The street was so quiet that he could hear his own breathing.",
      "There were no cars and no buses."
     ],
     [
      "Then, from one of the houses, came a faint niggun.",
      "Another house joined in, and another.",
      "The Shabbos song floated over the white street from window to window."
     ]
    ],
    "proofAll": true,
    "partNote": "That shows how quiet it is. Now find what he hears in the quiet.",
    "pickHint": "With no cars and buses, what is left to hear?",
    "hint": "Tap how quiet the street is, and what he hears.",
    "twin": {
     "text": "The first snow fell on the camp overnight. In the morning, the lake and the fields were silent. Even a woodpecker tapping far away sounded clear.",
     "q": "How does the snow change what the boys hear at camp?",
     "choices": [
      "It hushes the camp, so small sounds carry.",
      "It covers every sound, so nothing is heard.",
      "It makes the woodpecker tap louder."
     ],
     "answer": "It hushes the camp, so small sounds carry.",
     "proof": [
      "In the morning, the lake and the fields were silent.",
      "Even a woodpecker tapping far away sounded clear."
     ],
     "hint": "Find how quiet the camp is, and what the boys can still hear."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/shabbos-candles-glass.webp",
   "alt": "Shabbos candles burning in glass holders.",
   "text": "At 4:20, Reb Gershon lit his Shabbos candles with a shaking hand. Elchonon stood beside him. When the flames steadied, the old man did not speak for a long moment.\n\n\"Forty years I have lived in this house,\" he said at last. \"In every storm, I stayed alone, and no one came. Today a boy came through the snow with a box and a shovel.\" He shook his head. \"I thought the storm took my Shabbos. It brought me one.\"",
   "ask": {
    "q": "How does Reb Gershon feel at the end, and why?",
    "choices": [
     "Glad: the storm that kept his son away brought Elchonon.",
     "Sad: the storm ruined his plans for Shabbos.",
     "Angry: Elchonon should have gone home to his own family."
    ],
    "answer": "Glad: the storm that kept his son away brought Elchonon.",
    "proof": [
     "I thought the storm took my Shabbos. It brought me one."
    ],
    "pickHint": "Compare what he thought the storm did with what he says it did.",
    "hint": "Tap what he says the storm took, and what it brought.",
    "twin": {
     "text": "Yankel's team lost the final game in pouring rain. The boys walked slowly off the wet field. Then the coach handed out hot cocoa under his big umbrella, and Yankel laughed. \"Best loss ever,\" he said.",
     "q": "How does Yankel feel at the end, and why?",
     "choices": [
      "Cheerful: the cocoa and laughing cheered him up.",
      "Upset: he is still angry that his team lost the game.",
      "Cold: the rain made him want to go home."
     ],
     "answer": "Cheerful: the cocoa and laughing cheered him up.",
     "proof": [
      "Then the coach handed out hot cocoa under his big umbrella, and Yankel laughed.",
      "\"Best loss ever,\" he said."
     ],
     "hint": "Find what the coach did, and what Yankel says at the end."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/challah-on-shabbos-tray.webp",
   "alt": "A big braided challah on a silver challah tray.",
   "text": "Later that night, the two of them sat at the table with the challos Elchonon had carried. Reb Gershon made Kiddush. Elchonon sang every zemer he knew, and Reb Gershon sang along in a rough, happy voice.\n\nElchonon thought about the sledding trip. He did not mind missing it at all.\n\n\"Gut Shabbos, Elchonon,\" said Reb Gershon. Outside, the snow began again, softly.",
   "ask": {
    "q": "How did the snowy Friday change Elchonon?",
    "choices": [
     "He stopped grumbling about the snow and was glad to be there.",
     "He wished he had walked home through the deep snow instead.",
     "He was still upset about the sledding trip."
    ],
    "answer": "He stopped grumbling about the snow and was glad to be there.",
    "proof": [
     "Elchonon thought about the sledding trip.",
     "He did not mind missing it at all."
    ],
    "proofAll": true,
    "partNote": "That is what he thought about. Now find how he felt about it.",
    "pickHint": "At the start, he was grumpy about the snow. Is he still grumpy now?",
    "hint": "Compare how he felt at the start of the story with how he feels now.",
    "twin": {
     "text": "Before camp, Dovid dreaded the long bus ride and the cold lake. By the last day, he had learned to swim and made three friends. On the ride home he asked, \"Can we go back next summer?\"",
     "pic": "/pics/ws-u13-float.webp",
     "alt": "Zaidy helps Dovid float in a lake",
     "q": "How did camp change Dovid?",
     "choices": [
      "He went from dreading camp to wanting to return.",
      "He still wished he had stayed home.",
      "He was afraid of the lake all summer."
     ],
     "answer": "He went from dreading camp to wanting to return.",
     "proof": [
      "Before camp, Dovid dreaded the long bus ride and the cold lake.",
      "On the ride home he asked, \"Can we go back next summer?\""
     ],
     "hint": "Compare how he felt before camp with his question at the end."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-wooden-front-door-steps.webp",
   "alt": "A wooden front door at the top of a few stone steps.",
   "q": "Why did Elchonon spend Shabbos at Reb Gershon's house? Say it with proof.",
   "answers": [
    {
     "t": "The snow and the early sunset left no time to get home",
     "ok": true
    },
    {
     "t": "Reb Gershon asked him to stay",
     "why": "Reb Gershon told him to go home."
    },
    {
     "t": "His mother told him to stay",
     "why": "Elchonon asked first. She only said yes."
    }
   ],
   "proofs": [
    {
     "t": "The snow is too deep, and there is not enough time.",
     "ok": true,
     "why": "Elchonon says it himself: the snow and the clock stop him."
    },
    {
     "t": "Elchonon was grumpy.",
     "why": "That tells his mood at the start, not why he stayed."
    },
    {
     "t": "A snow shovel leaned on the porch rail, its blade stuck in the drift.",
     "why": "That tells how he opened the door, not why he stayed."
    }
   ]
  },
  {
   "type": "solved",
   "say": "The setting decided the story!",
   "stamp": "Proved!",
   "button": "A new story ▶",
   "pic": "/pics/shabbos-candles-glass.webp",
   "alt": "Shabbos candles burning in glass holders."
  },
  {
   "type": "case",
   "title": "New story: The Blackout Shabbos",
   "pic": "/pics/core-math-frac0405-today.webp",
   "alt": "Two boys at a Shabbos table with candles and challah, each holding a piece of kugel.",
   "text": "The summer storm knocked out the power on Friday afternoon, two hours before Shabbos. The fridge went quiet. The oven, with the chicken half cooked, went cold. Out on the avenue the traffic lights were dark, and the cars crept through the rain.\n\nMendy's father looked at the clock, then at the sky, then at the chicken. \"We can't finish it here,\" he said. \"But the Golds have a gas stove.\" So Mendy carried the pan three blocks on foot, with a dish towel over it, while the rain came down.\n\nThat Shabbos, both families ate together by candlelight, because it was easier to keep one lit house than two dark ones. Mendy said it was the best Shabbos of the summer.",
   "asks": [
    {
     "q": "Which part of the setting creates the problem?",
     "choices": [
      "The power goes out before Shabbos.",
      "The Golds' stove is three blocks away.",
      "Mendy's family has no chicken to cook."
     ],
     "answer": "The power goes out before Shabbos.",
     "proof": [
      "The summer storm knocked out the power on Friday afternoon,"
     ],
     "hint": "Find the first thing that goes wrong, and when it happens.",
     "pickHint": "What happened to the house two hours before Shabbos?",
     "slot": "where",
     "label": "Setting?",
     "twin": {
      "text": "The heat wave hit on the first day of camp. By noon, the water fountain by the ball field had run dry. Two hundred thirsty boys lined up at the kitchen door.",
      "pic": "/pics/wpara-hot-yeshiva-yard.webp",
      "alt": "Boys on a sunny, shadeless blacktop fan their faces and line up at a water fountain on a very hot day.",
      "q": "Which part of the setting creates the problem?",
      "choices": [
       "Very hot weather that empties the fountain",
       "Two hundred boys waiting in line at the kitchen door",
       "The ball field far from the kitchen"
      ],
      "answer": "Very hot weather that empties the fountain",
      "proof": [
       "The heat wave hit on the first day of camp.",
       "By noon, the water fountain by the ball field had run dry."
      ],
      "hint": "Find the first thing that goes wrong, and what caused it."
     }
    },
    {
     "q": "What does the setting force Mendy to do?",
     "choices": [
      "Carry the food on foot through the rain.",
      "Drive the pan across town to the Golds in the rain.",
      "Cook the chicken himself."
     ],
     "answer": "Carry the food on foot through the rain.",
     "proof": [
      "carried the pan three blocks on foot,"
     ],
     "hint": "The roads are bad and the oven is cold. Find how the chicken gets to a working stove.",
     "pickHint": "With the lights out and the cars crawling, how would you get it there?",
     "slot": "what",
     "label": "Effect?",
     "twin": {
      "text": "The flood closed the bridge into town on Erev Pesach. The matzah order was stuck on the other side of the river. So Fishel rowed his uncle's small boat across and brought the boxes back.",
      "pic": "/pics/game-flight-bridge.webp",
      "alt": "A flooded river has broken a wooden bridge and a loaded truck cannot cross.",
      "q": "What does the setting force Fishel to do?",
      "choices": [
       "Cross the water by boat to get the matzah",
       "Drive over the bridge into town",
       "Bake the matzah at home himself"
      ],
      "answer": "Cross the water by boat to get the matzah",
      "proof": [
       "So Fishel rowed his uncle's small boat across and brought the boxes back."
      ],
      "hint": "The bridge is closed. Find how the matzah gets home."
     }
    },
    {
     "q": "How does the setting shape the families' choice for Shabbos?",
     "choices": [
      "The dark pushes them to share one lit house.",
      "They each eat alone by candlelight, in their own homes.",
      "They eat the half-cooked chicken cold in the dark."
     ],
     "answer": "The dark pushes them to share one lit house.",
     "proof": [
      "because it was easier to keep one lit house than two dark ones."
     ],
     "hint": "Find the reason the story gives for where they ate.",
     "pickHint": "Two dark houses, or one lit one?",
     "slot": "who",
     "label": "Choice?",
     "twin": {
      "text": "The bungalow colony's shul had no roof yet, and it rained all Shabbos morning. So the men brought their siddurim into Reb Yaakov's big dining room. Thirty men davened there together, shoulder to shoulder.",
      "q": "How does the setting shape where the men daven?",
      "choices": [
       "The rain sends them to daven in a home",
       "They daven in the shul with no roof",
       "They each daven alone in their bungalows"
      ],
      "answer": "The rain sends them to daven in a home",
      "proof": [
       "The bungalow colony's shul had no roof yet, and it rained all Shabbos morning.",
       "So the men brought their siddurim into Reb Yaakov's big dining room."
      ],
      "proofAll": true,
      "partNote": "That is the setting. Now find the choice it leads to.",
      "hint": "Find the weather and the shul. Then find where the men go."
     }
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
   "pic": "/pics/core-c45-b5-ch12.webp",
   "alt": "At sunset on a dock by the water, boys and men pull the rope of a big brass bell.",
   "picAfter": true,
   "text": "The fog came in off the bay so thick that Reuven could not see the end of the dock. His grandfather's small boat was still out there, somewhere, with the engine trouble Zeidy had called about on the radio. The marina lights did nothing; the fog swallowed them.\n\nReuven ran to the shed and found the old brass bell. He began to ring it, slowly, every ten seconds, the way Zeidy had taught him. For half an hour nothing answered. Then, low and close, came the sound of oars. Zeidy's boat slid out of the gray and bumped the dock.\n\n\"I steered by your bell,\" Zeidy said. \"In fog, your ears are better than your eyes.\"",
   "asks": [
    {
     "q": "Why is the fog so dangerous for Zeidy?",
     "choices": [
      "It hides the dock and the guiding lights.",
      "Zeidy's engine has trouble out on the water.",
      "It keeps Reuven from finding the bell."
     ],
     "answer": "It hides the dock and the guiding lights.",
     "proof": [
      "The marina lights did nothing; the fog swallowed them.",
      "The fog came in off the bay so thick that Reuven could not see the end of the dock."
     ],
     "slot": "where",
     "label": "Setting?"
    },
    {
     "q": "How does the setting shape Reuven's plan?",
     "choices": [
      "He guides the boat by sound.",
      "He turns up the marina lights.",
      "He waits inside until morning."
     ],
     "answer": "He guides the boat by sound.",
     "proof": [
      "began to ring it, slowly, every ten seconds,"
     ],
     "slot": "who",
     "label": "Choice?"
    },
    {
     "q": "How does the ending show the plan worked?",
     "choices": [
      "Zeidy found his way in by following the ringing.",
      "The fog lifted all at once, and Zeidy saw the dock.",
      "The radio called for help."
     ],
     "answer": "Zeidy found his way in by following the ringing.",
     "proof": [
      "I steered by your bell,"
     ],
     "slot": "what",
     "label": "Effect?"
    },
    {
     "q": "“In fog, your ears are better than your eyes.” What does Zeidy mean?",
     "choices": [
      "In fog you can hear what you cannot see.",
      "Reuven should stop looking at the water.",
      "Zeidy cannot see well even on a clear day."
     ],
     "answer": "In fog you can hear what you cannot see.",
     "proof": [
      "The marina lights did nothing; the fog swallowed them.",
      "In fog, your ears are better than your eyes."
     ],
     "slot": "who",
     "label": "Choice?"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can show how a setting shapes the characters and the plot!",
   "pic": "/pics/snowy-street-winter.webp",
   "alt": "A snowy street with houses and a car covered in snow."
  }
 ],
 "next": [
  {
   "text": "On the hottest Tuesday of the summer, the camp bus broke down on a long, empty highway. The air shimmered. There was no shade, only a field of dry grass, and the nearest town was ten miles away. Reb Dovid, the driver, told the boys to sit in the thin shadow of the bus. They shared the last jug of water, one small cup each. To pass the time, Binyomin started a song, and soon all thirty boys were singing. Two hours later, a tow truck found them still singing, hoarse and cheerful. \"Best day of camp,\" said Binyomin.",
   "pic": "/pics/t2c-western-desert-mountains.webp",
   "alt": "A wide, dry land with mountains far away.",
   "asks": [
    {
     "q": "What did the setting do to the boys?",
     "choices": [
      "It left them stuck in the heat with little water and no shade.",
      "It made them argue until the tow truck came.",
      "It gave them a field to play ball in."
     ],
     "answer": "It left them stuck in the heat with little water and no shade.",
     "proof": [
      "There was no shade, only a field of dry grass, and the nearest town was ten miles away.",
      "On the hottest Tuesday of the summer, the camp bus broke down on a long, empty highway.",
      "They shared the last jug of water, one small cup each."
     ],
     "slot": "where",
     "label": "Setting?"
    },
    {
     "q": "How did the place shape what they did?",
     "choices": [
      "With nowhere to go, they sang together to pass the time.",
      "They walked ten miles to the nearest town.",
      "They fixed the bus themselves."
     ],
     "answer": "With nowhere to go, they sang together to pass the time.",
     "proof": [
      "To pass the time, Binyomin started a song,"
     ],
     "slot": "who",
     "label": "Choice?"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0014",
   "text": "Akiva wanted to carve his name into a wooden sign for his room, and he wanted it done by supper. Saba handed him a practice board instead. \"First the letters, then the sign,\" he said. Akiva rolled his eyes and carved the alef in three hard strokes. The wood split down the middle. He threw the knife onto the bench. Saba picked up the two pieces, fitted them together, and said nothing. The next day Akiva came back and asked for another board. He carved one letter all afternoon, shaving thin curls of wood, checking the line, then shaving again. It took him two weeks to finish the sign. It still hangs over his bed, and he says the alef is the best letter on it.",
   "pic": "/pics/read-comp-saba-aron-kodesh.webp",
   "alt": "An old man carves leaves into a wooden aron kodesh door while a boy watches.",
   "ask": {
    "q": "What is the test?",
    "choices": [
     "He hurries his first letter and ruins the board",
     "Saba hands him a practice board instead of the sign he wanted",
     "He rolls his eyes at Saba's advice"
    ],
    "answer": "He hurries his first letter and ruins the board",
    "proof": [
     "The wood split down the middle.",
     "carved the alef in three hard strokes"
    ],
    "hint": "Find the moment things go wrong because of how Akiva worked.",
    "pickHint": "The test is where he slips.",
    "slot": "what",
    "twin": {
     "text": "Yitzy wanted to bake challah alone for the first time. He did not wait for the dough to rise. The challah came out flat and hard as a brick. The next week he waited the whole hour.",
     "pic": "/pics/core-math-meas0404-today.webp",
     "alt": "A boy kneads challah dough in a kitchen under a wall clock while his grandfather smiles",
     "q": "What is the test?",
     "choices": [
      "He skips a step, and the bread fails",
      "He bakes challah alone for the first time",
      "He waits the whole hour the next week"
     ],
     "answer": "He skips a step, and the bread fails",
     "proof": [
      "He did not wait for the dough to rise.",
      "The challah came out flat and hard as a brick."
     ],
     "hint": "The test is where he slips. Find the moment things go wrong because of how he worked."
    },
    "proofAll": true
   }
  },
  {
   "from": "T-0005",
   "text": "The wallet lay on the bottom step of the 27 bus, fat and brown. Ari saw it first. His heart jumped. Last month his own bike had been stolen from outside the library, and nobody had ever brought it back. Here, he thought, was his chance to be the one who did.\n\n“Driver!” he called.\n\n“Someone dropped this!”\n\nThe driver glanced at the mirror and kept his hands on the wheel.\n\n“Leave it on the dashboard,” he said.\n\n“I find three of these a week. Nobody ever comes for them.”\n\nBehind Ari, an old man with a cane leaned forward. He said nothing. But his hand went to the pocket of his coat, and then to the other pocket, and his face went white.",
   "pic": "/pics/g7-lit-bus-wallet.webp",
   "alt": "Inside a city bus: a boy with a backpack looks down at a brown wallet on the steps by the driver; an old man with a cane sits behind him.",
   "ask": {
    "q": "Which of these does the story state directly?",
    "choices": [
     "It was found on the bottom step of the bus",
     "It belongs to the old man",
     "Ari wants to keep it for himself, since his bike was stolen"
    ],
    "answer": "It was found on the bottom step of the bus",
    "proof": [
     "lay on the bottom step of the 27 bus"
    ],
    "hint": "Two choices are guesses. Which one could you point to in a single line?",
    "pickHint": "Which choice can you find word for word?",
    "slot": "said",
    "icon": "what",
    "label": "Said outright",
    "kind": "said outright",
    "twin": {
     "text": "A blue umbrella hung on the coat rack in shul. It was there after Maariv. A tall man looked at it and frowned, then walked out into the rain.",
     "q": "Which of these does the story state directly?",
     "choices": [
      "It was still hanging there after Maariv",
      "The umbrella belongs to the tall man who frowned",
      "The tall man forgot it"
     ],
     "answer": "It was still hanging there after Maariv",
     "proof": [
      "It was there after Maariv."
     ],
     "hint": "Two choices are guesses. Which one could you point to in a single line?"
    }
   }
  },
  {
   "from": "T-0048",
   "text": "At six, the alarm clock screamed. Yoni rolled over and groaned. Outside, Abba’s old car coughed twice and died. Rain slapped against the window. “Today is going to be a long day,” Yoni said, and he pulled the blanket over his head.",
   "pic": "/pics/t2c-green-alarm-clock.webp",
   "alt": "The two bells on top of a green wind-up alarm clock.",
   "ask": {
    "q": "Why does the writer say the clock screamed, not rang?",
    "choices": [
     "It was harsh and unwelcome, and Yoni did not want to get up.",
     "It was the loudest sound, louder than the rain outside.",
     "It rang softly, so Yoni could sleep a little more."
    ],
    "answer": "It was harsh and unwelcome, and Yoni did not want to get up.",
    "proof": [
     "Yoni rolled over and groaned."
    ],
    "pickHint": "Who screams? Someone loud and upset. Read what Yoni did next.",
    "hint": "Tap what Yoni did when the clock went off.",
    "slot": "scream",
    "icon": "what",
    "label": "screamed:",
    "twin": {
     "text": "The kettle shrieked on the stove. Bentzy jumped and covered his ears. He ran to turn it off.",
     "q": "Why does the writer say the kettle shrieked, not whistled?",
     "choices": [
      "It was sharp and loud, and it startled Bentzy.",
      "It was a happy sound that made Bentzy smile.",
      "It whistled softly and sweetly."
     ],
     "answer": "It was sharp and loud, and it startled Bentzy.",
     "proof": [
      "Bentzy jumped and covered his ears."
     ],
     "hint": "Who shrieks? Someone loud and upset. Read what Bentzy did.",
     "pic": "/pics/kettle-with-steam.webp",
     "alt": "A copper kettle on the stove with white steam coming out of its spout"
    }
   }
  }
 ]
}));
