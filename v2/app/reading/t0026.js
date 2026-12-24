/* v2/app/reading/t0026.js: Reading Grade 5, Review Room T-0026 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0026.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0026.L05', game: { game: 'word-tower', skill: 'RDG.RR0026.L05' } }, {
 "id": "rd-t0026",
 "rr": "T-0026",
 "version": 6,
 "skill": "I can explain how where a teller is, what he knows and how he feels change the way he tells what happened, and prove it with his words.",
 "builds": [
  "T-0025 (Grade 4, from READ.LIT.L05.02 Who's Telling?): first and third person, and what each can know",
  "READ.LIT.L06.12 The Narrator's View (1.0): his spot, his news, his heart"
 ],
 "grade": "5",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-c45-b5-ch6.webp",
   "alt": "Boys at a lighthouse window in the storm point at a tiny green boat light far out on the dark water.",
   "title": "Shabbos at the Lighthouse: the captain's story",
   "say": "The boys saw a green light that stormy night. Now the captain tells it. Where he was, what he knew and how he felt change how he tells it.",
   "button": "Open the case"
  },
  {
   "type": "tip",
   "say": "Three things change how a teller tells it",
   "rows": [
    {
     "slot": "where",
     "say": "Where he is: what can he see from there, and what can't he?"
    },
    {
     "slot": "what",
     "say": "What he knows: what has he been told, and what has nobody told him yet?"
    },
    {
     "slot": "who",
     "say": "How he feels: find his feeling words. They change how he tells the plain facts."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/brass-telescope-on-stand.webp",
   "alt": "An old brass telescope on a three-legged stand."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 4",
   "pic": "/pics/empty-armchair-by-window.webp",
   "alt": "An empty armchair next to a window.",
   "picAfter": true,
   "text": "I sat in the chair by the window and waited for Zeidy's car. From there, I could not see the corner. Was he stuck in traffic? I had no way to know.",
   "ask": {
    "q": "Who is telling this, and how can you tell?",
    "choices": [
     "The boy who is waiting: first person",
     "An outside teller who sees the road: third person",
     "Zeidy, driving home in traffic: first person"
    ],
    "answer": "The boy who is waiting: first person",
    "proof": [
     "I sat in the chair by the window and waited for Zeidy's car.",
     "I had no way to know."
    ],
    "pickHint": "Look at the words the teller uses for himself.",
    "hint": "Find a line where the teller talks about himself. Is he inside the story?",
    "showWhy": "He says I, and he can't see the corner. He is a boy in the story: first person.",
    "kind": "review: first person or third person, and what the teller can know (Grade 4)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-b5-ch9.webp",
   "alt": "In the lighthouse room, a big man in a yellow jacket shakes hands with the boys; a thin boy with a bandaged hand stands beside him and an old man with a white beard looks on.",
   "text": "The man in the yellow jacket waited on the deck of the Coast Guard boat until three stars came out and Reb Shimon made Havdalah.\n\n\"I'm Ray Turner,\" the man said, taking off his cap. \"Captain of the Miss Ellie, for what's left of her. This is my son, Cody.\"\n\n\"Sit, please, sit,\" said Reb Shimon. \"Tell us what happened. We saw only a green light. We want to know the rest.\"\n\nSo Captain Turner sat down at the little table, with Cody beside him, and told it his way.\n\n\"We were out late,\" he said. \"That's my fault. I did not know the storm would come so soon.\"",
   "say": "Watch me find whose view it is.",
   "demo": [
    {
     "say": "The chapter's teller is outside: the man, he, Captain Turner. Third person.",
     "mark": "The man in the yellow jacket waited"
    },
    {
     "say": "But Reb Shimon was in the lighthouse. From there the boys saw only one thing.",
     "mark": "We saw only a green light"
    },
    {
     "say": "Now the captain will speak, in his own words, with I. He becomes the teller.",
     "mark": "told it his way"
    },
    {
     "say": "Where he is: out on his boat. What he knows: not that the storm would come so soon. How he feels: he says my fault, so he blames himself.",
     "mark": "We were out late|That's my fault|I did not know the storm would come so soon"
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/rain-shafts-dark-cloud.webp",
   "alt": "Rain falls in gray streaks from dark storm clouds above distant hills.",
   "text": "\"We were out late,\" he said. \"Too late. That's my fault. The forecast said the storm wasn't coming till Saturday night, and the fishing was good, and I got greedy. When the wind came up so fast in the afternoon, we headed for home. And about eight thirty, the engine coughed, and coughed again, and quit. Just quit.\"",
   "ask": {
    "q": "How does the captain tell about his choice to stay out late?",
    "choices": [
     "He blames himself",
     "He blames the weather forecast",
     "He says it was only bad luck"
    ],
    "answer": "He blames himself",
    "proof": [
     "That's my fault",
     "I got greedy"
    ],
    "pickHint": "He does mention the forecast. But whose fault does he SAY it was?",
    "hint": "Find the words where he names whose fault it was.",
    "kind": "heart: how he sees himself (trap: the forecast)",
    "twin": {
     "text": "“We missed the bus,” Shaya said. “The hall clock was slow, but that's no excuse. I kept asking for one more minute. It's my own fault.”",
     "q": "How does Shaya tell about missing the bus?",
     "choices": [
      "He takes the blame himself",
      "He blames the slow hall clock",
      "He says it was only bad luck"
     ],
     "answer": "He takes the blame himself",
     "proof": [
      "I kept asking for one more minute",
      "It's my own fault"
     ],
     "hint": "He does mention the clock. But whose fault does he say it was? Find his own words about that."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b5-cover.webp",
   "alt": "A small white lighthouse on iron legs stands in a stormy bay at night.",
   "text": "\"Then I came up on deck and looked for the light. I've been looking at that light my whole life. Every night I've been out on this bay, there it's been: one white flash, six seconds dark. I look for it the way you look for your own front door.\n\n\"And it wasn't there.\"",
   "ask": {
    "q": "Where was the captain when he looked for the light?",
    "choices": [
     "On his boat, out on the bay",
     "In the lighthouse, watching the lamp go out",
     "On the shore, where he always looks for the light"
    ],
    "answer": "On his boat, out on the bay",
    "proof": [
     "Then I came up on deck and looked for the light"
    ],
    "pickHint": "Where do you come up on deck? What did he find when he looked?",
    "hint": "Find the place he stood when he searched the night for the flash.",
    "slot": "spot",
    "fill": "On his boat, in the dark",
    "kind": "spot",
    "twin": {
     "text": "“I was up in the bleachers when the scoreboard went blank,” said Zalman. “I turned to check the score. There was nothing but a dark gray square.”",
     "q": "Where was Zalman when the scoreboard went out?",
     "choices": [
      "In the stands, up in the bleachers",
      "Behind the scoreboard, watching it shut off",
      "On the field, near the scoreboard"
     ],
     "answer": "In the stands, up in the bleachers",
     "proof": [
      "I was up in the bleachers when the scoreboard went blank,"
     ],
     "hint": "Find the place he names first."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-dark-sea-black-sky.webp",
   "alt": "A dark sea under a black, cloudy sky.",
   "text": "\"I can't tell you what that felt like. I've been fishing this bay for thirty years, and all of a sudden I didn't know where I was. Everything was black. Black sky, black water, rain in my face. Cody was holding on to the rail, and I could see in his face that he was scared, and I was trying very hard not to let him see that I was scared too.\"",
   "ask": {
    "q": "How did the captain feel in the dark?",
    "choices": [
     "Scared and lost, but hiding it from Cody",
     "Calm, because he knew the bay for thirty years",
     "Scared, and telling Cody so"
    ],
    "answer": "Scared and lost, but hiding it from Cody",
    "proof": [
     "trying very hard not to let him see that I was scared too",
     "all of a sudden I didn't know where I was"
    ],
    "pickHint": "Thirty years sounds calm. But read on: what changed for him out there in the dark?",
    "hint": "Find the words where he says he was scared, or lost.",
    "slot": "heart",
    "fill": "Scared, hid it",
    "kind": "heart (trap: thirty years)",
    "twin": {
     "text": "“I've given a hundred speeches,” said Mr. Gold. “But when I stood up at my son's bar mitzvah, my hands shook. I could hardly read my own notes. I just hoped nobody noticed.”",
     "q": "How did Mr. Gold feel when he stood up?",
     "choices": [
      "Nervous, and hoping it didn't show",
      "Calm, after a hundred speeches",
      "Nervous, and telling everyone about it"
     ],
     "answer": "Nervous, and hoping it didn't show",
     "proof": [
      "my hands shook",
      "I could hardly read my own notes",
      "I just hoped nobody noticed"
     ],
     "hint": "A hundred speeches sounds calm. Read what his body did this time."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b5-ch9.webp",
   "alt": "In the lighthouse room, a big man in a yellow jacket shakes hands with the boys; a thin boy with a bandaged hand stands beside him and an old man with a white beard looks on.",
   "text": "Cody spoke for the first time. His voice was quiet. \"Dad made me put on my life jacket. And then he called the Coast Guard. I heard him say he couldn't see the light. He said it three times.\"\n\nCaptain Turner nodded. \"I said it three times,\" he admitted. \"And then I waited. I didn't know if anyone could do anything. I figured the light was out for the night, and we'd just have to hope.\"",
   "ask": {
    "q": "What did the captain think while he waited?",
    "choices": [
     "That nothing could be done until morning",
     "That his engine would start again soon",
     "That the Coast Guard would reach them soon"
    ],
    "answer": "That nothing could be done until morning",
    "proof": [
     "I figured the light was out for the night",
     "I didn't know if anyone could do anything."
    ],
    "pickHint": "From the boat, what did he think would happen to the light?",
    "hint": "Find what he figured about the light.",
    "slot": "news",
    "fill": "Thought: dark all night",
    "kind": "news",
    "twin": {
     "text": "“I sat on the bench after the game and waited,” said Moishe. “I figured everyone had gone home without me. I had no idea my father was out in the lot, fixing a flat tire.”",
     "q": "What did Moishe think while he waited?",
     "choices": [
      "That he had been left behind",
      "That his father was fixing the car",
      "That the game would start again"
     ],
     "answer": "That he had been left behind",
     "proof": [
      "I figured everyone had gone home without me"
     ],
     "hint": "Find what he figured while he sat on the bench."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b5-ch5.webp",
   "alt": "In a lighthouse room, an old man climbs a spiral stair with a flashlight while four boys watch from below.",
   "text": "\"And then, I don't know how long it was, maybe twenty minutes, maybe half an hour, I looked up, and there it was. One white flash. I counted. Six seconds. Another flash. I can't describe it. It was like somebody turned on a light in a dark house and suddenly you can see the furniture again.\"",
   "ask": {
    "q": "How does the captain make the light coming back sound?",
    "choices": [
     "Like a huge relief after the dark",
     "Like a small thing that hardly mattered",
     "Like a scary flash that made it worse"
    ],
    "answer": "Like a huge relief after the dark",
    "proof": [
     "like somebody turned on a light in a dark house",
     "suddenly you can see the furniture again"
    ],
    "pickHint": "A plain fact would be \"The light came on.\" What does he compare it to?",
    "hint": "Find the picture he paints: the dark house.",
    "kind": "heart: a colored line, not a plain fact",
    "twin": {
     "text": "“I looked everywhere for my tefillin,” said Shmuel. “Then I saw the blue bag on the shelf. It was like a rock rolled off my chest, and I could breathe again.”",
     "q": "How does Shmuel make finding his tefillin sound?",
     "choices": [
      "Like a great weight was lifted off him",
      "Like a small thing that hardly mattered",
      "Like he was in trouble"
     ],
     "answer": "Like a great weight was lifted off him",
     "proof": [
      "It was like a rock rolled off my chest, and I could breathe again."
     ],
     "hint": "A plain fact would be “I found it.” What does he compare it to?",
     "pic": "/pics/lang-gram-siddur-shelf.webp",
     "alt": "A boy puts his siddur back in its cubby on a neat classroom shelf while another boy reads a small guide booklet"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b5-ch9.webp",
   "alt": "In the lighthouse room, a big man in a yellow jacket shakes hands with the boys; a thin boy with a bandaged hand stands beside him and an old man with a white beard looks on.",
   "text": "\"If your light hadn't come back on at 9:30, we'd have been on that shoal before I ever got the anchor down. 9:30. I looked at my watch the second I saw it. I'll never forget that time as long as I live.\"\n\nTzvi Hirsch read over Reb Shimon's shoulder and ran his finger down the logbook page.\n\n9:15 p.m. Backup lamp lit.\n\n\"Uncle Shimon,\" he said slowly. \"The captain said the light came back on at 9:30. But your log says 9:15.\"",
   "ask": {
    "q": "How can the captain's 9:30 and the log's 9:15 both be honest?",
    "choices": [
     "The captain tells when HE first saw the light, not when it was lit",
     "The captain was only guessing the time",
     "Reb Shimon wrote the wrong time in the log"
    ],
    "answer": "The captain tells when HE first saw the light, not when it was lit",
    "proof": [
     "I looked at my watch the second I saw it"
    ],
    "pickHint": "Think about where he was. Did he watch the lamp being lit, or see it from a mile away?",
    "hint": "Find when he looked at his watch.",
    "kind": "spot colors a fact (the time)",
    "twin": {
     "text": "Rebbi wrote in his notebook that the rain began at 2:00. Ari said it began at 2:20. Ari had been inside the gym all afternoon. He saw the rain when he walked out at 2:20.",
     "q": "How can Rebbi's 2:00 and Ari's 2:20 both be honest?",
     "choices": [
      "Ari tells when HE first saw it, after he came out",
      "Ari was only guessing the time",
      "Rebbi wrote the time wrong in his notebook"
     ],
     "answer": "Ari tells when HE first saw it, after he came out",
     "proof": [
      "Ari had been inside the gym all afternoon.",
      "He saw the rain when he walked out at 2:20."
     ],
     "hint": "Think about where Ari was when the rain began."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/core-c45-b5-ch5.webp",
   "alt": "In a lighthouse room, an old man climbs a spiral stair with a flashlight while four boys watch from below.",
   "q": "The log says 9:15. Why does the captain say 9:30? Say it with proof.",
   "answers": [
    {
     "t": "He told when HE first saw it",
     "ok": true
    },
    {
     "t": "He was only guessing the time",
     "why": "He says he looked at his watch the second he saw it."
    },
    {
     "t": "The lamp was really lit at 9:30",
     "why": "The log says the backup lamp was lit at 9:15."
    }
   ],
   "proofs": [
    {
     "t": "I looked at my watch the second I saw it.",
     "ok": true,
     "why": "He timed the moment he saw it. The log tells when the lamp was lit."
    },
    {
     "t": "I'll never forget that time as long as I live.",
     "why": "That shows how much it mattered, not why the time is different."
    },
    {
     "t": "9:15 p.m. Backup lamp lit.",
     "why": "That is the log's time. It does not explain the captain's."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You read the captain's side: where he was, what he knew and how he felt.",
   "stamp": "Solved!",
   "button": "A new case ▶",
   "pic": "/pics/core-c45-b5-ch12.webp",
   "alt": "At sunset on the lighthouse deck, a boy pulls the rope of a big green bell while the other boys and two men watch."
  },
  {
   "type": "case",
   "title": "New case: Binyamin at the window",
   "pic": "/pics/core-c45-cast-binyamin.webp",
   "alt": "Binyamin Yusupov, a boy in a kippah and a green jacket, holding a small chessboard.",
   "text": "From the lighthouse window, I could see only rain and black water. Then I saw it: a tiny green dot, far out. Nobody had told us there was a boat out there. My heart was pounding so hard I could hear it. I made myself think, one step at a time, like a chess game. Which way was the green dot moving?",
   "asks": [
    {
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
    },
    {
     "q": "How does Binyamin feel?",
     "choices": [
      "Scared, but making himself think",
      "Calm, because he is sure the boat is safe",
      "Only surprised that nobody told him about the boat"
     ],
     "answer": "Scared, but making himself think",
     "proof": [
      "My heart was pounding so hard I could hear it",
      "I made myself think, one step at a time, like a chess game."
     ],
     "pickHint": "What is his body doing? What does he make himself do?",
     "hint": "Find what his heart was doing.",
     "slot": "heart",
     "label": "How he feels",
     "icon": "who",
     "kind": "heart",
     "twin": {
      "text": "The lights went out in the cave. My knees were shaking. But I told myself to stay still and count to ten, the way my counselor taught us.",
      "q": "How does the teller feel?",
      "choices": [
       "Afraid, but making himself stay calm",
       "Calm, because the lights will come back soon",
       "Only puzzled about why the lights went out"
      ],
      "answer": "Afraid, but making himself stay calm",
      "proof": [
       "My knees were shaking.",
       "But I told myself to stay still and count to ten, the way my counselor taught us."
      ],
      "hint": "What is his body doing? Then, what does he make himself do?"
     }
    }
   ],
   "more": [
    {
     "text": "From the high branch of the oak tree, I could see only leaves and the roof of our house. Then the branch under me began to creak. My legs were shaking so much that the leaves rattled. I made myself hold on with both hands. I thought, one step at a time, about how I had climbed up. Which branch had I stepped on last?",
     "pic": "/pics/ws-w-oak.webp",
     "alt": "An oak tree.",
     "asks": [
      {
       "q": "\"I could see only leaves and the roof of our house.\" What makes him tell it this way?",
       "choices": [
        "Where he is",
        "What he knows",
        "How he feels"
       ],
       "answer": "Where he is",
       "proof": [
        "From the high branch of the oak tree"
       ],
       "pickHint": "Read the first words of the story. What can he see from there?",
       "hint": "Find where the teller is.",
       "slot": "spot",
       "icon": "where",
       "label": "Where he is",
       "kind": "spot"
      },
      {
       "q": "How does the teller feel?",
       "choices": [
        "Scared, but making himself think",
        "Calm, because he is sure the branch is strong",
        "Only surprised that the branch made a sound"
       ],
       "answer": "Scared, but making himself think",
       "proof": [
        "My legs were shaking so much that the leaves rattled.",
        "I made myself hold on with both hands.",
        "I thought, one step at a time, about how I had climbed up.",
        "Which branch had I stepped on last?"
       ],
       "pickHint": "What is his body doing? What does he make himself do?",
       "hint": "Find what his legs were doing.",
       "slot": "heart",
       "icon": "who",
       "label": "How he feels",
       "kind": "heart"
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
   "title": "Last case. You do it alone!",
   "pic": "/pics/core-c45-b5-ch6.webp",
   "alt": "Boys at a lighthouse window in the storm point at a tiny green boat light far out on the dark water.",
   "picAfter": true,
   "unseen": true,
   "text": "From the gallery, far above the bay, I watched the searchlight find the little boat. Then a wave as tall as a house rose up out of the dark, and the green light went out. Nobody knew yet if the men were safe. I was sure they were gone. I could not breathe. Reb Shimon put his hand on my shoulder and did not say a word.",
   "asks": [
    {
     "q": "Where is the teller, so what can he NOT see?",
     "choices": [
      "Far away on the gallery, so he cannot see the men up close",
      "On the boat, so he sees the men up close",
      "Close by on the shore, so he sees the wave up close"
     ],
     "answer": "Far away on the gallery, so he cannot see the men up close",
     "proof": [
      "From the gallery, far above the bay, I watched the searchlight find the little boat."
     ],
     "slot": "spot",
     "label": "Where he is",
     "icon": "where",
     "kind": "spot"
    },
    {
     "q": "What doesn't the teller know yet?",
     "choices": [
      "Whether the men are safe",
      "Whether the searchlight found the boat",
      "Whether the boat was out in the bay"
     ],
     "answer": "Whether the men are safe",
     "proof": [
      "Nobody knew yet if the men were safe."
     ],
     "slot": "news",
     "label": "What he knows",
     "icon": "what",
     "kind": "news"
    },
    {
     "q": "\"I was sure they were gone.\" Why does the teller tell it this way?",
     "choices": [
      "His fear makes him say it",
      "A plain fact he checked",
      "He saw the men fall in"
     ],
     "answer": "His fear makes him say it",
     "proof": [
      "I could not breathe",
      "I was sure they were gone"
     ],
     "slot": "heart",
     "label": "How he feels",
     "icon": "who",
     "kind": "heart colors a line"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can tell how where a teller is, what he knows and how he feels change his story!",
   "pic": "/pics/core-c45-b5-ch10.webp",
   "alt": "The boys of the crew lean over a big chart on a table in a bakery back room."
  }
 ],
 "next": [
  {
   "text": "Cody told it to his class on Monday. \"I held the rail with both hands. The waves were as big as mountains. Dad was down by the engine a long time. When he came up, he smiled at me. So I thought he had a plan. I didn't find out until the lighthouse that he was scared too.\"",
   "pic": "/pics/core-c45-b5-ch9.webp",
   "alt": "In the lighthouse room, a big man in a yellow jacket shakes hands with the boys; a thin boy with a bandaged hand stands beside him.",
   "asks": [
    {
     "q": "Why did Cody think his father had a plan?",
     "choices": [
      "His father smiled at him",
      "The engine started again",
      "His father told him so"
     ],
     "answer": "His father smiled at him",
     "proof": [
      "When he came up, he smiled at me"
     ],
     "slot": "news",
     "label": "What he knows",
     "icon": "what"
    },
    {
     "q": "\"The waves were as big as mountains.\" Why does Cody say it this way?",
     "choices": [
      "His fear makes him say it",
      "A plain fact anyone measured",
      "His father told him to say it"
     ],
     "answer": "His fear makes him say it",
     "proof": [
      "as big as mountains",
      "I held the rail with both hands"
     ],
     "slot": "heart",
     "label": "How he feels",
     "icon": "who"
    },
    {
     "q": "Where is Cody when he sees the waves, and what can he not see?",
     "choices": [
      "Up on deck, so he cannot see below where his father works",
      "Down by the engine, so he sees what his father does",
      "In the lighthouse, so he sees the boat from far away"
     ],
     "answer": "Up on deck, so he cannot see below where his father works",
     "proof": [
      "I held the rail with both hands.",
      "Dad was down by the engine a long time."
     ],
     "proofAll": true,
     "slot": "spot",
     "label": "Where he is",
     "icon": "where"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0019",
   "text": "Ari was the quietest boy in the class. He knew the answers, but he never said them out loud.\n\nLevi was the opposite. He talked all the time, but when a Mishnah got hard, he closed his book and gave up.\n\nThe rebbe made them chavrusos. Every day Ari sat with Levi and went over the hard part again, slowly. And every day Levi said, \"Ari, you're right! Say it to the rebbe!\"\n\nBy Chanukah, Levi finished the whole perek without giving up once. And Ari raised his hand and said the answer for the whole class.",
   "pic": "/pics/berachos-first-mishnah.webp",
   "alt": "The first Mishnah of Maseches Berachos in a printed Gemara, with a big word at the top.",
   "ask": {
    "q": "How were the two boys different at the start?",
    "choices": [
     "Levi was quiet; Ari talked all the time",
     "Ari was quiet; Levi talked, then quit",
     "Both boys gave up fast"
    ],
    "answer": "Ari was quiet; Levi talked, then quit",
    "proof": [
     [
      "Ari was the quietest boy in the class.",
      "he never said them out loud"
     ],
     [
      "he closed his book and gave up"
     ]
    ],
    "pickHint": "Read the first two paragraphs. One for each boy.",
    "hint": "Find what Ari never did, and what Levi did when it got hard.",
    "proofAll": true,
    "partNote": "Now find the other boy.",
    "slot": "diff",
    "label": "Before",
    "icon": "who",
    "twin": {
     "text": "Yisroel always finished his work early and then sat bored. Nosson worked hard but never finished on time. The teacher sat them together for the science unit.",
     "q": "How were Yisroel and Nosson different at the start?",
     "choices": [
      "Yisroel was fast but had nothing to do; Nosson tried but ran out of time",
      "Nosson was fast but had nothing to do; Yisroel ran out of time",
      "Both boys finished early and then sat bored"
     ],
     "answer": "Yisroel was fast but had nothing to do; Nosson tried but ran out of time",
     "proof": [
      "Yisroel always finished his work early and then sat bored.",
      "Nosson worked hard but never finished on time."
     ],
     "proofAll": true,
     "partNote": "Now find the other boy.",
     "hint": "Read one sentence about each boy. What was each one like?"
    }
   }
  },
  {
   "from": "T-0012",
   "text": "It was almost Shabbos, and the door of Gold's Bakery would not lock. “Where is the key?” shouted Tzvi Hirsch, pulling open every drawer.\n\n“Shh,” whispered Binyamin, pointing at the stroller. “The twins just fell asleep.”\n\nTzvi Hirsch dropped his voice. “Abba gave it to me this morning. He said, ‘Don't lose it.’”\n\n“Think,” said Binyamin calmly. “Where were you when he gave it to you?” Only forty minutes were left until candle-lighting. “What about your apron?”\n\nTzvi Hirsch reached into his flour-covered apron and pulled out a shiny silver key. “I had it the whole time,” he groaned.",
   "pic": "/pics/core-c45-p-bakery.webp",
   "alt": "Friday morning in a busy kosher bakery. A father in an apron braids dough while boys help at the counter.",
   "ask": {
    "q": "Which is the best summary of this story?",
    "choices": [
     "Tzvi Hirsch had to lock up before Shabbos, but he panicked over a lost key until a calm friend made him think, and it was in his apron.",
     "Tzvi Hirsch needed to lock the bakery before Shabbos, but he panicked over a lost key and pulled open every drawer while the twins slept nearby in the stroller by the door.",
     "Binyamin stayed calm while the twins slept, and he asked Tzvi Hirsch where he was when his Abba gave him a key to the bakery door.",
     "Tzvi Hirsch needed to lock the bakery before Shabbos, but he lost his key, and in the end the bakery stayed open all night long."
    ],
    "answer": "Tzvi Hirsch had to lock up before Shabbos, but he panicked over a lost key until a calm friend made him think, and it was in his apron.",
    "proof": [
     [
      "the door of Gold's Bakery would not lock",
      "pulling open every drawer"
     ],
     [
      "said Binyamin calmly",
      "What about your apron",
      "Where were you when he gave it to you?"
     ],
     [
      "pulled out a shiny silver key",
      "I had it the whole time"
     ]
    ],
    "pickHint": "All four tell the story, but only one has the want, the problem, the help and the end.",
    "hint": "You need one proof for each part: the problem, what changes it, and how it ends. Tap one for each.",
    "slot": "sum",
    "label": "Summary",
    "icon": "what",
    "twin": {
     "text": "Moshe's library book was due, and he could not find it. He searched his room twice. His little brother asked, “Did you read it in the car?” The book was under the back seat.",
     "q": "Which is the best summary of this story?",
     "choices": [
      "Moshe had to return his library book, but he could not find it until his little brother asked about the car, and it was under the back seat.",
      "Moshe had to return his library book, but he could not find it, so he searched his room twice and then searched it all over again and still found nothing.",
      "Moshe's little brother asked if he read the book in the car, and then Moshe went to look at the back seat of the car for something.",
      "Moshe had to return his library book, but he lost it, and in the end he paid the library for it and went home sad."
     ],
     "answer": "Moshe had to return his library book, but he could not find it until his little brother asked about the car, and it was under the back seat.",
     "proof": [
      [
       "Moshe's library book was due, and he could not find it"
      ],
      [
       "His little brother asked"
      ],
      [
       "The book was under the back seat"
      ]
     ],
     "hint": "You need one proof for each part: the problem, what changes it, and how it ends. Tap one for each.",
     "proofAll": true,
     "partNote": "Good. Now find the next part of the answer."
    },
    "proofAll": true,
    "partNote": "Good. Now find the next part of the answer."
   }
  },
  {
   "from": "T-0004",
   "text": "Yehuda was eleven now, and he had learned that choosing a box was serious business. You only got one. Then the flashlight landed on something he had never noticed before. It was pushed far back under the slanted roof, behind the trunk. It was a flat wooden box. The lock on the front was orange with rust. On the bottom was a small iron key, held on by a strip of old tape that had turned yellow and stiff.",
   "pic": "/pics/core-c45-b4-cover.webp",
   "alt": "A boy and his grandfather kneel in a dusty attic over an old wooden box.",
   "ask": {
    "q": "When was this box last opened?",
    "choices": [
     "Many years ago",
     "A few days ago",
     "Earlier this morning"
    ],
    "answer": "Many years ago",
    "proof": [
     "orange with rust",
     "turned yellow and stiff"
    ],
    "pickHint": "Look at the lock and the tape. What happens to metal and tape over a long time?",
    "hint": "Find the color of the lock, or what happened to the tape.",
    "slot": "old",
    "label": "Last opened?",
    "icon": "when",
    "kind": "inference from two clues",
    "twin": {
     "text": "The jar of buttons sat on the high shelf. A thick gray coat of dust covered its lid. A spider had spun a web from the jar to the wall.",
     "q": "When was this jar last used?",
     "choices": [
      "A long time ago",
      "A few days ago",
      "Earlier this morning"
     ],
     "answer": "A long time ago",
     "proof": [
      [
       "A thick gray coat of dust covered its lid."
      ],
      [
       "A spider had spun a web from the jar to the wall."
      ]
     ],
     "hint": "Look at the lid and the web. What builds up when nobody touches a thing?",
     "proofAll": true
    }
   }
  }
 ]
}));
