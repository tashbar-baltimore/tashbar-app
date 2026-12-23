/* v2/app/reading/t0049.js: Reading Grade 7, Review Room T-0049 (version 7) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0049.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0049.L07', game: { game: 'word-tower', skill: 'RDG.RR0049.L07' } }, {
 "id": "rd-t0049",
 "rr": "T-0049",
 "version": 7,
 "skill": "I can show how a writer's word choices and repeated sounds shape the meaning and tone of an article or a poem, with proof.",
 "builds": [
  "T-0048 READ.VOC.L07.06 The Wind Whispered (Grade 6 step of this ladder: a word's feeling and tone)",
  "T-0047 What the Saying Means (Grade 5: figurative language and what it adds)"
 ],
 "grade": "7",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/read-lit-flooded-creek.webp",
   "alt": "Two boys in kippahs stop at a wide, rushing brown creek in a forest.",
   "title": "Every word, and every sound, on purpose",
   "say": "A writer picks each word, and even each sound, on purpose. Read a news article about a great flood. Then read a poem about the morning after. See how the words and sounds shape what you feel.",
   "button": "Open the article"
  },
  {
   "type": "tip",
   "say": "How to read a word choice",
   "pic": "/pics/yellow-pencil-on-notebook.webp",
   "alt": "A yellow pencil lying on an open notebook.",
   "rows": [
    {
     "slot": "what",
     "say": "Find what stands out: a strong word, a huge stretch, or a word or sound said again and again."
    },
    {
     "slot": "glass",
     "say": "A huge stretch that can’t be true is hyperbole. Repeated words and first sounds build a beat."
    },
    {
     "slot": "who",
     "say": "Ask why the writer chose it. What does it make you see, hear or feel? That is its effect on meaning and tone. Prove it."
    }
   ],
   "button": "Show me"
  },
  {
   "type": "page",
   "title": "Quick review from Grade 6",
   "pic": "/pics/empty-classroom-desks.webp",
   "alt": "An empty classroom with rows of desks and chairs facing the board.",
   "picAfter": true,
   "text": "Shimmy did not just walk into class. He strutted, swinging his arms and grinning at everyone. That morning he had won the spelling bee.",
   "ask": {
    "q": "Shimmy strutted into class. What feeling does strutted give?",
    "choices": [
     "Proud, almost showing off.",
     "Nervous about the spelling bee.",
     "Tired after a long morning."
    ],
    "answer": "Proud, almost showing off.",
    "proof": [
     "He strutted, swinging his arms and grinning at everyone.",
     "That morning he had won the spelling bee."
    ],
    "pickHint": "Walked is plain. Strutted has a feeling. Read how he moved, and what happened that morning.",
    "hint": "Look at his arms and his face. Then find what he did that morning.",
    "showWhy": "He swung his arms, grinned, and had just won. Strutted is a proud walk.",
    "kind": "review: connotation, a word's feeling (Grade 6)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/tents-in-meadow-campsite.webp",
   "alt": "Orange tents set up in a green meadow at a campsite by a forest.",
   "text": "Moshe wrote about his first night at camp. “I hiked a thousand miles to get here. The lake was a mirror. All night, the wind tugged and tugged at our tent: tap, tap, tap.”",
   "say": "Watch me ask why each word and sound was chosen.",
   "demo": [
    {
     "say": "A thousand miles? Can it be true? No. A huge stretch is hyperbole. It says: the hike felt very long.",
     "mark": "I hiked a thousand miles"
    },
    {
     "say": "Mirror is a metaphor. It makes me see still, shining water. The tone is calm.",
     "mark": "The lake was a mirror."
    },
    {
     "say": "Tugged is what a person does when he pulls. Tugged and tugged: said twice, the pulling goes on and on.",
     "mark": "the wind tugged and tugged at our tent:"
    },
    {
     "say": "Tap, tap, tap. I can hear the night. Now the calm tone turns restless. Every word and sound did a job.",
     "mark": "tap, tap, tap."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/brown-rushing-river.webp",
   "alt": "Fast brown water rushing and splashing.",
   "text": "On the afternoon of May 31, 1889, a wall of water as tall as a three-story building rushed down a narrow valley in western Pennsylvania. Within an hour, it had destroyed most of the city of Johnstown. More than 2,200 people lost their lives. It remains one of the deadliest disasters in American history, and one of the most important lessons in why the work of engineers matters.",
   "ask": {
    "q": "Why does the writer call it a wall of water, and not a lot of water?",
    "choices": [
     "It was so huge that nothing could stop it.",
     "The water stood still in the narrow valley, like a wall.",
     "The water was only as high as one floor of a house."
    ],
    "answer": "It was so huge that nothing could stop it.",
    "proof": [
     "On the afternoon of May 31, 1889, a wall of water as tall as a three-story building rushed down a narrow valley in western Pennsylvania.",
     "it had destroyed most of the city of Johnstown."
    ],
    "pickHint": "Picture a wall coming at you. Then read what it did within an hour.",
    "hint": "Tap what the water did within an hour.",
    "slot": "wall",
    "fill": "solid, unstoppable",
    "twin": {
     "text": "The snow came down in a white wall. Drivers could not see the car ahead. Every road out of town closed by noon.",
     "q": "Why does the writer say a white wall, and not a lot of snow?",
     "choices": [
      "It fell so thick that no one could see through it.",
      "The snow piled up by the road into a real wall of ice.",
      "Only a few light flakes fell on the town that day."
     ],
     "answer": "It fell so thick that no one could see through it.",
     "proof": [
      "Drivers could not see the car ahead."
     ],
     "hint": "A wall blocks the way. Read what the drivers could do, and what happened to the roads."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/river-dam-water-rushing.webp",
   "alt": "A big dam with water pouring through its gates.",
   "text": "The lake was held back by the South Fork Dam, a long wall of earth and rock built years earlier to store water for a canal. When the canal closed, the dam was sold. In time, it was bought by a club of wealthy businessmen from Pittsburgh, who turned the lake into a private summer resort. They lowered the top of the dam so that a road for carriages could run across it. They put screens over the spillway, the channel that lets extra water flow out safely, to keep their fish from escaping. Their repairs were done cheaply, with mud, rocks and straw instead of careful engineering. People in the valley worried about the dam for years. Some joked that one day it would break. Few believed it really would.",
   "ask": {
    "q": "Their repairs were done with mud, rocks and straw. What do those words make you think of the dam?",
    "choices": [
     "Weak and careless: a danger waiting to happen.",
     "Safe enough: few people believed it would really break.",
     "Old but fine: it held the lake for years."
    ],
    "answer": "Weak and careless: a danger waiting to happen.",
    "proof": [
     "Their repairs were done cheaply, with mud, rocks and straw instead of careful engineering."
    ],
    "pickHint": "Would you build a dam with straw? Read how the repairs were done.",
    "hint": "Find the sentence that tells how the repairs were done.",
    "twin": {
     "text": "The landlord fixed the leaking roof with tape and an old plastic bag. Every time it rained, the Katz boys put pots on the floor.",
     "q": "The roof was fixed with tape and a plastic bag. What do those words make you think?",
     "choices": [
      "The fix was cheap and would not hold.",
      "The roof was fixed, so the rain was no problem now.",
      "The landlord did his best, so it was fine."
     ],
     "answer": "The fix was cheap and would not hold.",
     "proof": [
      "The landlord fixed the leaking roof with tape and an old plastic bag.",
      "Every time it rained, the Katz boys put pots on the floor."
     ],
     "hint": "Would tape keep out a storm? Read what the family did in the rain."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/rain-shafts-dark-cloud.webp",
   "alt": "A big dark cloud with gray streaks of rain falling from it.",
   "text": "At the end of May 1889, a huge storm dropped six to ten inches of rain on the region in one day. The lake rose fast. Workers at the dam dug frantically to cut a new spillway and pull out the fish screens, but the screens were clogged with branches. By the early afternoon, water was pouring over the top of the dam.",
   "ask": {
    "q": "Workers dug frantically. What does frantically add?",
    "choices": [
     "Fast and in a panic: time was running out.",
     "Slowly and calmly: the rain had stopped by then.",
     "Carefully: they did not want to hurt the fish."
    ],
    "answer": "Fast and in a panic: time was running out.",
    "proof": [
     "By the early afternoon, water was pouring over the top of the dam.",
     "The lake rose fast.",
     "but the screens were clogged with branches."
    ],
    "pickHint": "Frantic people are scared and rushing. Read what was happening to the water.",
    "hint": "Find what the water was doing a few hours later.",
    "twin": {
     "text": "The bus pulled away from the stop. Aryeh ran frantically after it, waving his arms. He had to reach the airport by six.",
     "q": "Aryeh ran frantically. What does frantically add?",
     "choices": [
      "He ran in a panic so he would not miss it.",
      "He ran slowly, as if he had all day to get there.",
      "He ran just for fun, as a game with the driver."
     ],
     "answer": "He ran in a panic so he would not miss it.",
     "proof": [
      "He had to reach the airport by six."
     ],
     "hint": "Frantic people are scared and rushing. Read why Aryeh needed that bus."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/storm-fallen-tree-house.webp",
   "alt": "A big tree pulled up by its roots, lying beside a house.",
   "text": "That day, messages were sent down the telegraph line to warn Johnstown that the dam might fail. But warnings about the dam had come before, almost every spring, and nothing had happened. Many people did not take this one seriously. Some were already on the upper floors of their homes because of the ordinary flood in the streets, and they thought they were safe. At about three o'clock, the dam gave way.\n\nTwenty million tons of water rushed down the valley. It swept up trees, houses, railroad cars and barbed wire from a wire factory, and it grew into a moving wall of wreckage. People in its path heard a roar like thunder. Some climbed onto rooftops and floating pieces of houses. At a stone railroad bridge below the city, the wreckage piled up into a huge jam, and many people were trapped there.",
   "ask": {
    "q": "Why does the writer pile up a long list of what the water carried?",
    "choices": [
     "The list piles up, the way the wreckage piled up.",
     "It shows the water was gentle, carrying only light things.",
     "It shows the writer cares most about the wire factory."
    ],
    "answer": "The list piles up, the way the wreckage piled up.",
    "proof": [
     "and it grew into a moving wall of wreckage."
    ],
    "pickHint": "Read the list slowly: trees, houses, railroad cars, wire. What did all of it become?",
    "hint": "Tap what the water grew into.",
    "twin": {
     "text": "Into the coat drive box went coats, boots, scarves, hats, gloves and blankets. By Friday, the box was overflowing onto the floor.",
     "q": "Why does the writer list so many things?",
     "choices": [
      "The long list fills up, the way the box did.",
      "Only a few things went into the box.",
      "It shows the box was still half empty."
     ],
     "answer": "The long list fills up, the way the box did.",
     "proof": [
      "By Friday, the box was overflowing onto the floor."
     ],
     "hint": "Read the list slowly. Then read what happened to the box by the end of the week."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/old-carpentry-workshop.webp",
   "alt": "An old workshop with workbenches, wood and tools.",
   "text": "Rebuilding took years. The steel mills reopened within weeks, because the city needed work and wages to survive. New houses, schools and shops went up. Many families who had lost everything chose to stay, saying that Johnstown was their home and they would build it again. Neighbors who had survived took in families who had not. Children went back to school in tents and borrowed buildings.\n\nToday, a national memorial stands on the hillside where the dam once was. Visitors can stand where the water broke through and look down the valley toward Johnstown. The lesson of that day is not only that nature is powerful. It is that people who build something that others depend on have a responsibility to build it well, to check it carefully, and to listen when others warn that something is wrong.",
   "ask": {
    "q": "Families who had lost everything chose to stay. Why chose, and not had to?",
    "choices": [
     "They loved their town too much to leave it.",
     "They stayed only so they could work in the steel mills.",
     "They waited there for the steel mills to pay them."
    ],
    "answer": "They loved their town too much to leave it.",
    "proof": [
     "saying that Johnstown was their home and they would build it again."
    ],
    "pickHint": "Chose means they could have left. Read why they stayed.",
    "hint": "Tap what the families said.",
    "twin": {
     "text": "Pinchas could have stayed home with his cold. He chose to come to the siyum anyway. “I would not miss Zeidy’s siyum for anything,” he said.",
     "q": "Why chose to come, and not had to come?",
     "choices": [
      "It shows he cared and wanted to be there.",
      "It shows his parents made him go.",
      "It shows he did not really have a cold."
     ],
     "answer": "It shows he cared and wanted to be there.",
     "proof": [
      "I would not miss Zeidy’s siyum for anything,"
     ],
     "hint": "Chose means he could have stayed home. Read what Pinchas says."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/brown-rushing-river.webp",
   "alt": "Fast brown water rushing and splashing.",
   "text": "After the Water\n\nThe river took the bridge at night,\nthe bakery, the school,\nthe bench where Zeidy sat each day\nbeside the shady pool.\n\nIt took the photographs, the chairs,\nthe seforim on the shelf.\nIt left the mud, and left the town\nto find its way itself.",
   "ask": {
    "q": "Why does the poet say the river took the bridge, and not flooded it?",
    "choices": [
     "Like a thief, the river stole what they loved.",
     "The river borrowed the bridge and gave it back.",
     "The river only covered the bridge with mud for a day."
    ],
    "answer": "Like a thief, the river stole what they loved.",
    "proof": [
     "It took the photographs, the chairs,\nthe seforim on the shelf.",
     "The river took the bridge at night,",
     "the bakery, the school,",
     "the bench where Zeidy sat each day",
     "beside the shady pool."
    ],
    "pickHint": "Who takes things? Read what else the river took. Were they things people loved?",
    "hint": "Tap the line that tells what else the river took.",
    "slot": "took",
    "fill": "like a thief",
    "twin": {
     "text": "The wind took Moshe’s hat off his head. It took the papers from his hands, too. Then it ran off down the street with all of them.",
     "q": "Why does the writer say the wind took the hat?",
     "choices": [
      "Like a thief, the wind snatched his things away.",
      "The wind gently lifted the hat and gave it back.",
      "Moshe threw his own hat into the wind."
     ],
     "answer": "Like a thief, the wind snatched his things away.",
     "proof": [
      "It took the papers from his hands, too.",
      "Then it ran off down the street with all of them."
     ],
     "hint": "Who takes things and runs? Read what else the wind did."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/broom-sweeping-leaves.webp",
   "alt": "A broom sweeping a pile of dry leaves.",
   "text": "At dawn the neighbors came with brooms,\nwith buckets, bread and tea.\nA boy I'd never spoken to\nbegan to work with me.\n\nWe scraped the floors. We hauled the wood.\nWe sorted what was found.\nWe sang the way my father sings\nwhen hope is hard to sound.",
   "ask": {
    "q": "We scraped. We hauled. We sorted. What does starting with We, again and again, add?",
    "choices": [
     "A steady beat of hard work, done together.",
     "Only the poet worked; the neighbors just watched.",
     "It makes the work sound quick and easy."
    ],
    "answer": "A steady beat of hard work, done together.",
    "proof": [
     [
      "We scraped the floors.",
      "We hauled the wood.",
      "We sorted what was found."
     ],
     [
      "A boy I'd never spoken to",
      "At dawn the neighbors came with brooms,",
      "with buckets, bread and tea.",
      "began to work with me."
     ]
    ],
    "pickHint": "Tap one line that starts with We. Then tap who joined the poet.",
    "hint": "Find one of the We lines. Then find the lines about a boy he did not know.",
    "slot": "we",
    "fill": "work, together",
    "twin": {
     "text": "The whole class came to help. We packed the boxes. We loaded the truck. We carried every chair up the stairs.",
     "q": "What does starting with We, again and again, add?",
     "choices": [
      "A steady beat of hard work, done as a team.",
      "It shows only one boy did the work.",
      "It makes the work sound quick and easy."
     ],
     "answer": "A steady beat of hard work, done as a team.",
     "proof": [
      [
       "We packed the boxes.",
       "We loaded the truck.",
       "We carried every chair up the stairs."
      ],
      [
       "The whole class came to help."
      ]
     ],
     "hint": "Find one of the We lines. Then read who came.",
     "proofAll": true,
     "partNote": "Good. Now find who came to help."
    },
    "proofAll": true,
    "partNote": "Good. Now find who joined the poet."
   }
  },
  {
   "type": "page",
   "pic": "/pics/muddy-leather-work-boots.webp",
   "alt": "A pair of old work boots covered in mud.",
   "text": "They say the water rose ten feet.\nThey say it rose in an hour.\nThey say a town is only stone,\nand stone gives way to power.\n\nBut I have seen what rivers miss,\nwhat flood can never take:\nthe hands that reach, the hands that hold,\nthe hands that help remake.",
   "ask": {
    "q": "The hands that reach, the hands that hold, the hands that help. What do the repeated words and h sounds do?",
    "choices": [
     "They make a strong beat, as strong as the helpers.",
     "The h sounds copy the roar of the river rising ten feet.",
     "They show that the hands were tired after the long work."
    ],
    "answer": "They make a strong beat, as strong as the helpers.",
    "proof": [
     "the hands that reach, the hands that hold,\nthe hands that help remake."
    ],
    "pickHint": "Read the lines aloud. Hear the h, h, h. Now read what flood can never take.",
    "hint": "Tap the lines with the hands.",
    "twin": {
     "text": "At the Lag BaOmer parade, the drums go boom, boom, boom. Feet stamp, stamp, stamp. The whole street seems to shake.",
     "q": "Boom, boom, boom and stamp, stamp, stamp. What do the repeated words do?",
     "choices": [
      "They build a loud, strong beat, like marching.",
      "They make the whole parade sound quiet and soft.",
      "They show the drummers were tired."
     ],
     "answer": "They build a loud, strong beat, like marching.",
     "proof": [
      "The whole street seems to shake."
     ],
     "hint": "Read it aloud and hear the beat. Then read what happens to the street."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/truss-bridge.webp",
   "alt": "An old iron bridge crossing a river.",
   "text": "So when they build the bridge again,\nand paint the school bright blue,\nI'll know that what was strongest here\nwas never stone. It's you.",
   "ask": {
    "q": "The poem ends: It's you. What tone does this short ending set?",
    "choices": [
     "Warm and thankful: the people mattered most.",
     "Angry at the river for taking the school.",
     "Sad and hopeless: the stone is gone for good."
    ],
    "answer": "Warm and thankful: the people mattered most.",
    "proof": [
     "I'll know that what was strongest here\nwas never stone.",
     "It's you."
    ],
    "pickHint": "What did the town think was strong? What does the poet say was strongest?",
    "hint": "Tap what the poet says was strongest.",
    "twin": {
     "text": "A fire took the old shul. For a year, the men davened in a tent. Last week they hung the new curtain for the Aron. Zeidy smiled at the crowd and said one word: “Home.”",
     "q": "The story ends with one word: Home. What tone does it set?",
     "choices": [
      "Warm and thankful: they belong here again.",
      "Angry about the fire that took the old shul away.",
      "Sad and hopeless: the old shul is gone."
     ],
     "answer": "Warm and thankful: they belong here again.",
     "proof": [
      "Last week they hung the new curtain for the Aron.",
      "Zeidy smiled at the crowd and said one word:",
      "Home."
     ],
     "hint": "Read what had just happened, and how Zeidy looked when he said it."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/river-dam-water-rushing.webp",
   "alt": "A big dam with water pouring through its gates.",
   "q": "How does the writer want you to see the club’s repairs to the dam? Say it with proof.",
   "answers": [
    {
     "t": "As cheap and careless, a real danger",
     "ok": true
    },
    {
     "t": "As careful work that nobody could blame",
     "why": "The article says the repairs were not careful engineering."
    },
    {
     "t": "As work done only to save the fish",
     "why": "The screens kept fish in, but the repairs were cheap work on the whole dam."
    }
   ],
   "proofs": [
    {
     "t": "Their repairs were done cheaply, with mud, rocks and straw instead of careful engineering.",
     "ok": true,
     "why": "Cheaply, mud and straw all show weak, careless work."
    },
    {
     "t": "When the canal closed, the dam was sold.",
     "why": "That tells who owned the dam, not how it was fixed."
    },
    {
     "t": "Some joked that one day it would break.",
     "why": "That shows what people said, not how the repairs were done."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You showed how each word and sound did its job!",
   "stamp": "Words and sounds solved!",
   "pic": "/pics/g4-bridge-cover.webp",
   "alt": "In a school gym, boys and grown-ups lean around a long bridge built of craft sticks."
  },
  {
   "type": "case",
   "title": "New story: The long climb",
   "pic": "/pics/blue-school-backpack.webp",
   "alt": "A blue school backpack full of pencils and supplies.",
   "text": "Dovid's backpack weighed a ton. Up the hill he huffed and puffed: step, step, stop. Step, step, stop. At the top, he dropped it with a thud and flopped onto the grass.",
   "asks": [
    {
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
    },
    {
     "q": "Step, step, stop. Why say those sounds again?",
     "choices": [
      "You hear how slow and tired his climb was.",
      "It shows he ran up the hill fast and easily.",
      "It is the thud of the bag hitting the grass."
     ],
     "answer": "You hear how slow and tired his climb was.",
     "proof": [
      "he huffed and puffed:"
     ],
     "pickHint": "Say it aloud: step, step, stop. Is it fast or slow? Read how he was breathing.",
     "hint": "Tap how Dovid was breathing.",
     "slot": "sound",
     "icon": "glass",
     "label": "step, step, stop:",
     "twin": {
      "text": "The old clock went tick, tock, tick, tock. Nachum sat alone in the waiting room. He looked at the door again. Tick, tock.",
      "q": "Tick, tock, tick, tock. Why say those sounds again?",
      "choices": [
       "You feel how slowly the time went by.",
       "It shows the clock was broken.",
       "It shows the waiting room was loud and busy."
      ],
      "answer": "You feel how slowly the time went by.",
      "proof": [
       "He looked at the door again."
      ],
      "hint": "Say it aloud: tick, tock. Is time fast or slow? Read what Nachum kept doing."
     }
    }
   ],
   "more": [
    {
     "text": "Yosef's homework list was a mile long. His pencil went scratch, scratch, scratch. Scratch, scratch, scratch. He yawned and rubbed his eyes. At bedtime, he finally closed his notebook on the last page.",
     "pic": "/pics/core-t-cover-m68.webp",
     "alt": "A study desk with an open book, a notebook and pen, a lamp and a stack of books.",
     "asks": [
      {
       "q": "His list was a mile long. What does that stretch tell you?",
       "choices": [
        "It felt very, very long to him.",
        "He wrote it on a mile of paper.",
        "He had almost no homework that night."
       ],
       "answer": "It felt very, very long to him.",
       "proof": [
        "At bedtime, he finally closed his notebook on the last page."
       ],
       "pickHint": "Could a list really be a mile long? Read when he finished.",
       "hint": "Tap when Yosef finished.",
       "slot": "ton",
       "icon": "what",
       "label": "weighed a ton:"
      },
      {
       "q": "Scratch, scratch, scratch. Why say those sounds again?",
       "choices": [
        "You hear how slow and tiring the work was.",
        "It shows he finished his work fast and easily.",
        "It is the sound of the door opening."
       ],
       "answer": "You hear how slow and tiring the work was.",
       "proof": [
        "He yawned and rubbed his eyes.",
        "At bedtime, he finally closed his notebook on the last page."
       ],
       "pickHint": "Say it aloud: scratch, scratch, scratch. Does it end soon? Read how he felt.",
       "hint": "Tap what Yosef did with his eyes.",
       "slot": "sound",
       "icon": "glass",
       "label": "step, step, stop:"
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
   "pic": "/pics/read-lit-siyum-balcony.webp",
   "alt": "Two boys watch a siyum from a high balcony while men dance below.",
   "picAfter": true,
   "text": "At the siyum, the hall was a sea of smiles. Rebbi read the last line slowly, word by word by word. Then the room burst into song, louder and louder, until the windows shook.",
   "asks": [
    {
     "q": "A sea of smiles. What does that picture show?",
     "choices": [
      "So many happy faces that they filled the hall.",
      "A few boys smiled while the others waited.",
      "The boys were calm and quiet, like still water."
     ],
     "answer": "So many happy faces that they filled the hall.",
     "proof": [
      "At the siyum, the hall was a sea of smiles.",
      "Then the room burst into song, louder and louder"
     ],
     "slot": "sea",
     "icon": "what",
     "label": "sea of smiles:"
    },
    {
     "q": "Word by word by word. Why repeat the word?",
     "choices": [
      "You slow down, the way Rebbi read it.",
      "You hear that Rebbi was rushing to finish.",
      "You see that Rebbi lost his place in the line."
     ],
     "answer": "You slow down, the way Rebbi read it.",
     "proof": [
      "Rebbi read the last line slowly, word by word by word."
     ],
     "slot": "word",
     "icon": "glass",
     "label": "word by word:"
    },
    {
     "q": "Until the windows shook. What does the writer want you to feel?",
     "choices": [
      "How big and joyful the singing was.",
      "That the hall was old and needed new windows.",
      "That the boys were afraid of the noise."
     ],
     "answer": "How big and joyful the singing was.",
     "proof": [
      "Then the room burst into song, louder and louder, until the windows shook."
     ],
     "slot": "shook",
     "icon": "who",
     "label": "windows shook:"
    },
    {
     "q": "Slowly, then a burst of song. How does the mood change?",
     "choices": [
      "From hushed and careful to loud and joyful.",
      "From loud and happy to quiet and sad.",
      "It stays calm and quiet the whole time."
     ],
     "answer": "From hushed and careful to loud and joyful.",
     "proof": [
      "Rebbi read the last line slowly, word by word by word.",
      "Then the room burst into song, louder and louder, until the windows shook."
     ],
     "slot": "tone",
     "icon": "what",
     "label": "mood:"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can show how a writer’s words and sounds shape what you feel!",
   "pic": "/pics/read-flu-counting-thunder.webp",
   "alt": "A father and two boys watch a summer storm from the window on Friday night."
  }
 ],
 "next": [
  {
   "text": "The old bus crawled up the hill. Inside, forty boys waited, and waited, and waited. “We’ll get there next year,” Shmuel sighed.",
   "pic": "/pics/row-of-yellow-buses.webp",
   "alt": "A long row of yellow buses parked under trees.",
   "asks": [
    {
     "q": "Why does the writer say the bus crawled?",
     "choices": [
      "It was very slow.",
      "It had broken down at the bottom of the hill.",
      "It went very fast."
     ],
     "answer": "It was very slow.",
     "proof": [
      "forty boys waited, and waited, and waited.",
      "“We’ll get there next year,” Shmuel sighed."
     ],
     "slot": "crawl",
     "icon": "what",
     "label": "crawled:"
    },
    {
     "q": "We’ll get there next year. What is it, and why say it?",
     "choices": [
      "A stretch, to show the ride felt endless.",
      "A true plan for next year.",
      "A sigh of relief that they were nearly there."
     ],
     "answer": "A stretch, to show the ride felt endless.",
     "proof": [
      [
       "waited, and waited, and waited."
      ],
      [
       "“We’ll get there next year,”"
      ]
     ],
     "slot": "year",
     "icon": "glass",
     "label": "next year:",
     "proofAll": true
    }
   ]
  }
 ],
 "mix": [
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
  },
  {
   "from": "T-0035",
   "text": "More than two thousand years ago, the Roman general Julius Caesar had a problem every leader has faced. He needed to send orders to his officers far away. A messenger could be captured. If an enemy read Caesar's plans, a whole army could be lost.\n\nCaesar's answer was simple. He wrote his secret letters with every letter of the alphabet moved three places down. A became D. B became E. A secret way of writing like this is called a cipher.\n\nBut a cipher that shifts every letter by the same amount has a serious weakness. There are only twenty-five possible shifts. An enemy with patience could simply try them all: shift by one, shift by two, shift by three, until a real word appeared.",
   "pic": "/pics/s-u08-roman-stone-road.webp",
   "alt": "An old stone road crosses green hills, with a stone arch bridge over a stream.",
   "ask": {
    "q": "Paragraph 1 tells Caesar's problem. What job does paragraph 2 do?",
    "choices": [
     "It tells how the messenger was captured.",
     "It shows how he solved it.",
     "It shows the weak spot in his plan."
    ],
    "answer": "It shows how he solved it.",
    "proof": [
     "Caesar's answer was simple.",
     "He wrote his secret letters with every letter of the alphabet moved three places down."
    ],
    "pickHint": "Paragraph 1 ends in danger. Does paragraph 2 add more danger, or deal with it?",
    "hint": "Find the sentence that turns from the problem to what Caesar did.",
    "showWhy": "Paragraph 1 gives the danger: stolen plans. Paragraph 2 gives Caesar's fix: move every letter three places.",
    "slot": "p2",
    "label": "Paragraph 2:",
    "icon": "what",
    "kind": "job of a section: the solution (trap: the next paragraph's job)",
    "twin": {
     "text": "Every morning, the boys' bikes blocked the yeshiva door. So the menahel built a bike rack by the fence.",
     "q": "What job does the second sentence do?",
     "choices": [
      "It shows how the trouble was solved.",
      "It shows the bikes still block the door.",
      "It says the bikes were left by the door."
     ],
     "answer": "It shows how the trouble was solved.",
     "proof": [
      "So the menahel built a bike rack by the fence."
     ],
     "hint": "What was the trouble? What did the menahel do about it?"
    }
   }
  },
  {
   "from": "T-0028",
   "text": "The bus to the Chesed Day was forty minutes late. Yehuda sat on the curb and checked his watch every thirty seconds. They would miss the opening. They would miss the breakfast. Probably the buses were always late on purpose.\n\nNext to him, Pinchas pulled his small Gemara out of his coat and opened it on his knees. \"Forty extra minutes,\" he said happily. \"Do you know how much you can learn in forty minutes?\"\n\nYehuda did not want to know. He wanted the bus. When it finally came around the corner, Pinchas looked almost disappointed. He closed his Gemara at the end of the sugya, not one line sooner.",
   "pic": "/pics/row-of-yellow-buses.webp",
   "alt": "A row of yellow buses parked in a lot.",
   "ask": {
    "q": "How does Yehuda see the wait?",
    "choices": [
     "As wasted time that will make them miss things.",
     "As a chance to learn some Gemara, the same as Pinchas.",
     "As a fun break, the same as Pinchas"
    ],
    "answer": "As wasted time that will make them miss things.",
    "proof": [
     "They would miss the opening.",
     "They would miss the breakfast.",
     "Yehuda sat on the curb and checked his watch every thirty seconds."
    ],
    "hint": "We are with Yehuda first. What does he keep thinking about?",
    "pickHint": "How often does he look at the time? Happy or upset?",
    "slot": "v1",
    "twin": {
     "text": "The rain started just as the boys reached the park. Shimon stamped his foot. \"Now the whole game is ruined!\" His brother Akiva pulled on his boots and ran for the biggest puddle.",
     "q": "How does Shimon see the rain?",
     "choices": [
      "As something that spoils their plans",
      "As a chance to splash in puddles",
      "As good weather for playing a ball game"
     ],
     "answer": "As something that spoils their plans",
     "proof": [
      "Shimon stamped his foot.",
      "Now the whole game is ruined!"
     ],
     "hint": "Look at what Shimon does and says when the rain starts."
    }
   }
  }
 ]
}));
