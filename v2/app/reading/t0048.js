/* v2/app/reading/t0048.js: Reading Grade 6, Review Room T-0048 (version 8) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0048.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0048.L06', game: { game: 'word-tower', skill: 'RDG.RR0048.L06' } }, {
 "id": "rd-t0048",
 "rr": "T-0048",
 "version": 8,
 "skill": "I can explain the feeling a strong word carries, and how those words set the tone of a text and where it turns, with proof.",
 "builds": [
  "T-0047 READ.VOC.L06.06 What the Saying Means (Grade 5 step of this ladder: personification and what it adds)",
  "T-0046 As Brave as a Lion (Grade 4: simile and metaphor)"
 ],
 "grade": "6",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/volcano-lava-fountain.webp",
   "alt": "A volcano shoots fiery orange rock into the air while a white cloud rises.",
   "title": "One word, a whole feeling",
   "say": "Two words can mean almost the same thing and feel very different. Read The Beacon’s volcano article. Find how its strong words set the tone.",
   "button": "Open the article"
  },
  {
   "type": "tip",
   "say": "How to hear a word’s feeling",
   "pic": "/pics/kettle-with-steam.webp",
   "alt": "Steam rises from the spout of a shiny kettle.",
   "rows": [
    {
     "slot": "what",
     "say": "Find a strong word, often a verb: ooze, raced, buried."
    },
    {
     "slot": "glass",
     "say": "Ask what feeling it carries. Soft or harsh? Slow or fast? Safe or scary? That feeling is its connotation."
    },
    {
     "slot": "who",
     "say": "Add up the feelings: that is the tone. Watch for the word where the tone turns. Prove it with the text."
    }
   ],
   "button": "Show me"
  },
  {
   "type": "page",
   "title": "Quick review from Grade 5",
   "pic": "/pics/row-of-yellow-buses.webp",
   "alt": "A long row of yellow buses parked under trees.",
   "picAfter": true,
   "text": "The old bus coughed up the steep hill. Its engine rattled and puffed black smoke. It stopped twice before the top.",
   "ask": {
    "q": "The old bus coughed up the hill. What does coughed add?",
    "choices": [
     "The bus struggled and made rough noises.",
     "A boy on the bus had a bad cough that day.",
     "The bus raced smoothly up to the top."
    ],
    "answer": "The bus struggled and made rough noises.",
    "proof": [
     "Its engine rattled and puffed black smoke.",
     "It stopped twice before the top."
    ],
    "pickHint": "Can a bus really cough? The bus acts like a sick person. Read what the engine did.",
    "hint": "Find the sounds the engine made, or how often the bus stopped.",
    "showWhy": "The engine rattled and puffed smoke, and the bus stopped twice. Coughed shows a bus that struggled, like a sick person.",
    "kind": "review: personification, what a picture word adds (Grade 5)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/writ-para7-sukkah-storm.webp",
   "alt": "A grandfather and a boy look out a door at a sukkah in a rainy windstorm at night.",
   "text": "On a calm night, the breeze whispered through the sukkah. Then the storm came. The wind howled and shook the walls. The old stairs groaned under Zeidy’s feet as he came out to look.",
   "say": "Watch me hear what each word feels like, and how it sets the tone.",
   "demo": [
    {
     "say": "Whispered is a soft, gentle word. The breeze acts like someone speaking quietly. The tone is calm.",
     "mark": "the breeze whispered through the sukkah."
    },
    {
     "say": "Same wind, new word. Howled is loud and wild. One word, and now the tone is scary.",
     "mark": "The wind howled and shook the walls."
    },
    {
     "say": "Groaned sounds like a tired old man. It makes the stairs feel old and heavy.",
     "mark": "The old stairs groaned"
    },
    {
     "say": "So I ask: what feeling does this word carry? Whispered or howled: the word sets the tone.",
     "mark": "whispered|howled"
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/model-volcano-pink-foam.webp",
   "alt": "A model volcano covered in bubbly pink foam.",
   "text": "When Mountains Breathe Fire\n\nEli Mizrahi held up a bottle of seltzer for the Beacon team. “Watch,” he said. He shook it hard and twisted the cap. Fizz exploded out of the bottle and all over his sleeve. “That,” Eli said, wiping his arm, “is how a volcano works.”\n\nHe was almost right. A volcano is an opening in the earth’s crust where melted rock, gas and ash escape from deep inside. It starts far underground. In some places, rock in the upper mantle and lower crust gets so hot that it melts. Melted rock that is still underground is called magma.",
   "ask": {
    "q": "Fizz exploded out of the bottle. Why exploded, and not came?",
    "choices": [
     "It burst out fast and wild, all at once.",
     "It dripped out slowly, a little at a time.",
     "It spread out gently, like water poured from a cup."
    ],
    "answer": "It burst out fast and wild, all at once.",
    "proof": [
     "He shook it hard and twisted the cap.",
     "all over his sleeve."
    ],
    "pickHint": "Picture a shaken bottle when the cap comes off. Read what Eli did first, and where the fizz landed.",
    "hint": "Tap what Eli did to the bottle, or where the fizz went.",
    "twin": {
     "text": "Chezky dropped a full bag of flour. Flour exploded across the kitchen floor and up the cabinets. Even Abba’s shoes turned white.",
     "q": "Flour exploded across the floor. Why exploded, and not spilled?",
     "choices": [
      "It flew out fast and landed everywhere at once.",
      "It leaked out slowly, a little at a time.",
      "It slid out gently and settled in a small pile."
     ],
     "answer": "It flew out fast and landed everywhere at once.",
     "proof": [
      "and up the cabinets.",
      "Even Abba’s shoes turned white."
     ],
     "hint": "A spill stays small. Read how far the flour went.",
     "pic": "/pics/g2-flour-bag-torn.webp",
     "alt": "Flour spills from a torn bag. One boy stamps his foot; another runs for a broom."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/lava-flow-glowing.webp",
   "alt": "Glowing orange melted rock on dark rocky ground.",
   "text": "Magma is lighter than the solid rock around it, so it slowly rises, the way a cork rises in water. It collects in a huge underground pocket called a magma chamber. There it waits, sometimes for hundreds of years. Gas dissolved in the magma, like the gas in Eli’s seltzer, pushes harder and harder. When the pressure is too great, the magma bursts upward through a tube called the vent and out of an opening at the top called the crater. Once magma reaches the surface, it has a new name: lava.",
   "ask": {
    "q": "There it waits, sometimes for hundreds of years. What feeling does waits give?",
    "choices": [
     "It feels like a quiet danger about to burst.",
     "It feels dull, as if nothing will ever happen.",
     "It rests safely, and the pressure goes away."
    ],
    "answer": "It feels like a quiet danger about to burst.",
    "proof": [
     "pushes harder and harder.",
     "the magma bursts upward"
    ],
    "pickHint": "Someone who waits is getting ready for something. Read what the gas does while the magma waits.",
    "hint": "Tap what the gas does, or what the magma does in the end.",
    "slot": "waits",
    "fill": "quiet danger",
    "twin": {
     "text": "In the tall grass, the cat crouched. It did not move a whisker. Its eyes stayed on the little bird by the fence.",
     "q": "The cat crouched. What feeling does crouched give?",
     "choices": [
      "It feels like a quiet danger about to jump.",
      "It feels tired and wants to nap in the grass.",
      "It feels cold and wants to curl up in the grass."
     ],
     "answer": "It feels like a quiet danger about to jump.",
     "proof": [
      "Its eyes stayed on the little bird by the fence."
     ],
     "hint": "A crouch is a low, ready body. Read how still the cat is, and where it looks."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/sci-land-runny-lava-river.webp",
   "alt": "A glowing river of runny orange lava flows down a gentle dark mountainside at dusk.",
   "text": "Not every volcano explodes. The kind of eruption depends on the lava.\n\nSome lava is runny, almost like hot syrup. Gas bubbles slip out of it easily, so the pressure never builds very high. These volcanoes ooze rivers of glowing lava that flow down their sides for miles. The volcanoes of Hawaii are like this. Their runny lava builds wide, gently sloping mountains, and over a very long time it built the Hawaiian Islands themselves, rising from the bottom of the Pacific.",
   "ask": {
    "q": "These volcanoes ooze lava. How does ooze feel different from explode?",
    "choices": [
     "Ooze feels slow and gentle.",
     "Ooze feels sudden and loud.",
     "Ooze feels slow, but it is just as scary."
    ],
    "answer": "Ooze feels slow and gentle.",
    "proof": [
     "Gas bubbles slip out of it easily, so the pressure never builds very high.",
     "gently sloping mountains,"
    ],
    "pickHint": "Think of syrup coming out of a bottle. Then read what the gas bubbles do.",
    "hint": "Tap why the pressure stays low, or what shape the mountains are.",
    "slot": "ooze",
    "fill": "slow, gentle",
    "twin": {
     "text": "The honey trickled off Pinny’s spoon. It took its time and made a soft golden pile on his challah. Pinny waited and smiled.",
     "q": "Honey trickled off the spoon. How does trickled feel different from splashed?",
     "choices": [
      "Trickled feels slow and gentle.",
      "Trickled feels sudden and messy.",
      "Trickled feels slow, but it is just as messy."
     ],
     "answer": "Trickled feels slow and gentle.",
     "proof": [
      "It took its time and made a soft golden pile on his challah."
     ],
     "hint": "Think of a splash. Now read how fast the honey moved, and how it landed.",
     "pic": "/pics/honey-jars-and-honeycomb.webp",
     "alt": "Jars of golden honey, a wooden honey dipper and a piece of honeycomb on a wooden board"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/t2c-st-helens-eruption-1980.webp",
   "alt": "An old black and white photo of a mountain with a huge column of ash rising from its top.",
   "text": "Other lava is thick and sticky, like cold honey. Gas cannot escape from it, so the pressure builds and builds, the way it did inside Eli’s shaken bottle. When the volcano finally erupts, it explodes. In 1980, Mount St. Helens in Washington State blew off the whole top of the mountain. The blast flattened forests for miles, and a cloud of ash rose more than 20 kilometers into the sky.",
   "ask": {
    "q": "The blast flattened forests for miles. Why flattened, and not hurt?",
    "choices": [
     "Whole forests were knocked flat. It shows huge power.",
     "A few trees were bent, but most of the forest was fine.",
     "The cloud of ash hid the trees, so they looked flat."
    ],
    "answer": "Whole forests were knocked flat. It shows huge power.",
    "proof": [
     "blew off the whole top of the mountain.",
     "The blast flattened forests for miles,"
    ],
    "pickHint": "Flat means nothing is left standing. Read what the blast did to the mountain itself.",
    "hint": "Think of grass after a heavy roller.",
    "twin": {
     "text": "The flood smashed the wooden bridge into sticks. By morning, only two posts stood in the river. Trucks had to drive the long way around.",
     "q": "The flood smashed the bridge. Why smashed, and not damaged?",
     "choices": [
      "The bridge was wrecked. It shows huge force.",
      "The bridge lost a few loose boards.",
      "The bridge was fixed by morning."
     ],
     "answer": "The bridge was wrecked. It shows huge force.",
     "proof": [
      "By morning, only two posts stood in the river."
     ],
     "hint": "Read what was left of the bridge the next day.",
     "pic": "/pics/game-flight-bridge.webp",
     "alt": "A flooded river has broken a wooden bridge and a loaded truck cannot cross."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/volcano-ash-plume-above-clouds.webp",
   "alt": "A volcano peak above the clouds with a dark cloud of ash rising from the top.",
   "text": "A volcano can send out more than lava. It can throw out chunks of rock called volcanic bombs, pour out poisonous gases, and spread clouds of ash that block the sun and fall like gray snow on towns far away. Pilots must steer their planes around ash clouds, because ash can stop a jet engine.",
   "ask": {
    "q": "Ash falls like gray snow on towns. What mood does gray snow give?",
    "choices": [
     "It feels gloomy, as the ash blocks the sun.",
     "It feels cold and fresh, like a clean winter morning.",
     "It feels loud and fast, like the bombs it throws out."
    ],
    "answer": "It feels gloomy, as the ash blocks the sun.",
    "proof": [
     "It can throw out chunks of rock called volcanic bombs, pour out poisonous gases, and spread clouds of ash that block the sun and fall like gray snow on towns far away."
    ],
    "pickHint": "Think of the color gray. Then read what the ash does to the sun.",
    "hint": "Tap the line that tells what the ash does to the sun and the towns.",
    "twin": {
     "text": "Smoke from the fire drifted over the town. It hung like a dirty blanket over the roofs. No one could see the stars that night.",
     "q": "Smoke hung like a dirty blanket. What mood does that give?",
     "choices": [
      "It feels heavy and dark, and it covers all.",
      "It feels warm and cozy, like a bed at night.",
      "It feels bright and fresh, like a clean sky."
     ],
     "answer": "It feels heavy and dark, and it covers all.",
     "proof": [
      "No one could see the stars that night."
     ],
     "hint": "A blanket covers things. This one is dirty. Read what people could not see."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-pompeii-street-vesuvius.webp",
   "alt": "An old stone street lined with ruined walls, with a tall mountain in the distance.",
   "text": "Volcanoes have changed history. Almost two thousand years ago, Mount Vesuvius in Italy erupted. Hot ash and gas raced down its sides and buried the Roman town of Pompeii in a single day. The ash covered the town so completely that it stayed hidden for more than 1,500 years. When diggers finally uncovered it, they found streets, bakeries and even loaves of bread burned black, just as they were on the day of the eruption.",
   "ask": {
    "q": "Hot ash and gas raced down and buried the town. What tone do raced and buried set?",
    "choices": [
     "Fast and frightening: a whole town gone in a day.",
     "Slow and peaceful: it took years to cover.",
     "Proud and happy: the diggers found the old bakeries."
    ],
    "answer": "Fast and frightening: a whole town gone in a day.",
    "proof": [
     "Hot ash and gas raced down its sides and buried the Roman town of Pompeii in a single day.",
     "When diggers finally uncovered it, they found streets, bakeries and even loaves of bread burned black, just as they were on the day of the eruption."
    ],
    "pickHint": "Raced is fast. Buried is dark. Read what the diggers found, just as it was that day.",
    "hint": "Tap the line that tells how fast the ash came and what it did to the town.",
    "twin": {
     "text": "The fire raced through the dry hills. In one night it swallowed three barns. By sunrise, only black ground was left.",
     "q": "What tone do raced and swallowed set?",
     "choices": [
      "Fast and scary, as much was lost at once.",
      "Slow and peaceful, like a long and quiet night.",
      "Proud and happy, like a bright new sunrise."
     ],
     "answer": "Fast and scary, as much was lost at once.",
     "proof": [
      "In one night it swallowed three barns.",
      "By sunrise, only black ground was left."
     ],
     "hint": "Raced is fast. Swallowed takes everything. Read how long it took, and what was left."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-comp-olive-harvest.webp",
   "alt": "A father and two boys in kippahs pick olives on a sunny hillside.",
   "text": "Yet volcanoes also give. Volcanic ash breaks down into some of the richest soil on earth, so farmers grow grapes, olives and vegetables on the slopes of old volcanoes. In Iceland, heat from deep underground warms the water that heats people’s homes, and steam spins machines that make electricity. The same fire that can destroy a town can also warm a house and feed a family.",
   "ask": {
    "q": "Yet volcanoes also give. How does the tone change here?",
    "choices": [
     "From danger to hope: the fire helps people too.",
     "From calm to scary: the fire can destroy a town.",
     "It stays sad: farmers lose their grapes and olives."
    ],
    "answer": "From danger to hope: the fire helps people too.",
    "proof": [
     "The same fire that can destroy a town can also warm a house and feed a family."
    ],
    "pickHint": "Yet means a turn is coming. Before this, the fire destroys. Read what it does now.",
    "hint": "Tap the line that shows both sides of the fire.",
    "slot": "give",
    "fill": "danger to hope",
    "twin": {
     "text": "The flood ruined the shul’s basement. Books and chairs were soaked. Yet the next day, fifty men came with mops and buckets. By night, the basement was dry again.",
     "q": "The word Yet starts a turn. How does the tone change?",
     "choices": [
      "From loss to hope: people came to help.",
      "From calm to scary: the water rose.",
      "It stays sad: the books are lost for good."
     ],
     "answer": "From loss to hope: people came to help.",
     "proof": [
      "Yet the next day, fifty men came with mops and buckets.",
      "By night, the basement was dry again."
     ],
     "hint": "Before Yet, things are ruined. Read what happens after it."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/volcano-inside-drawing.webp",
   "alt": "A drawing of a volcano cut open, with red melted rock rising from a pocket deep below to the top.",
   "text": "From deepest to highest, a volcano has the magma chamber far below, then the vent, then the crater at the top, and above it all, the ash cloud of an eruption.\n\nScientists who study volcanoes are called volcanologists. They measure small earthquakes, gases and even tiny bulges in the ground to warn people before an eruption. Many lives have been saved by their warnings. A volcano works like a valve, and an eruption lets the pressure out.\n\nBenny Okafor-Levine wrote the headline for Eli’s article: “The Earth Has a Pressure Valve.” Akiva liked it. “And next time,” he told Eli, “do the seltzer experiment outside.”",
   "ask": {
    "q": "Mountains Breathe Fire, or The Earth Has a Pressure Valve. How does Benny’s headline feel different?",
    "choices": [
     "Calmer: a valve lets pressure out safely.",
     "Scarier: the earth sounds ready to blow at any time.",
     "Just as scary: pressure builds until it bursts."
    ],
    "answer": "Calmer: a valve lets pressure out safely.",
    "proof": [
     [
      "A volcano works like a valve, and an eruption lets the pressure out."
     ],
     [
      "Many lives have been saved by their warnings.",
      "They measure small earthquakes, gases and even tiny bulges in the ground to warn people before an eruption."
     ]
    ],
    "pickHint": "Breathe fire sounds like a dragon. A valve is a safe part of a machine. Read what a valve does here, and how people stay safe.",
    "hint": "Tap what the valve does, and the line about people staying safe.",
    "twin": {
     "text": "Two boys wrote a headline about the school fire drill. Ari wrote: “Panic in the Halls!” Gavriel wrote: “Fire Drill Goes Smoothly.” Every boy was outside in three minutes.",
     "q": "How does Gavriel’s headline feel different from Ari’s?",
     "choices": [
      "Calmer: it says all went well.",
      "Scarier: it sounds like real danger.",
      "No different: both say the boys panicked."
     ],
     "answer": "Calmer: it says all went well.",
     "proof": [
      "Every boy was outside in three minutes."
     ],
     "hint": "Panic is a scary word. Read how the drill really went."
    },
    "proofAll": true
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/read-comp-olive-harvest.webp",
   "alt": "A father and two boys in kippahs pick olives on a sunny hillside.",
   "q": "How does the tone of the volcano article change? Say it with proof.",
   "answers": [
    {
     "t": "It turns from danger to hope: volcanoes also help",
     "ok": true
    },
    {
     "t": "It stays scary from start to end",
     "why": "Near the end, the fire warms houses and feeds families. That is not scary."
    },
    {
     "t": "It turns from calm to scary at the end",
     "why": "The end tells how warnings save lives. That is calm, not scary."
    }
   ],
   "proofs": [
    {
     "t": "The same fire that can destroy a town can also warm a house and feed a family.",
     "ok": true,
     "why": "It names the danger and then the help, in one line."
    },
    {
     "t": "Hot ash and gas raced down its sides and buried the Roman town of Pompeii in a single day.",
     "why": "That is the danger part, before the turn."
    },
    {
     "t": "They measure small earthquakes, gases and even tiny bulges in the ground to warn people before an eruption.",
     "why": "That tells how scientists watch a volcano. It does not show a turn."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You heard what each strong word feels like, and how the tone turned!",
   "stamp": "Tone found!",
   "pic": "/pics/sci-land-runny-lava-river.webp",
   "alt": "A glowing river of orange lava flows down a dark mountainside at dusk."
  },
  {
   "type": "case",
   "title": "New story: A long morning",
   "pic": "/pics/t2c-green-alarm-clock.webp",
   "alt": "The two bells on top of a green wind-up alarm clock.",
   "text": "At six, the alarm clock screamed. Yoni rolled over and groaned. Outside, Abba’s old car coughed twice and died. Rain slapped against the window. “Today is going to be a long day,” Yoni said, and he pulled the blanket over his head.",
   "asks": [
    {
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
    },
    {
     "q": "What tone do screamed, groaned and coughed set?",
     "choices": [
      "Grumpy and gloomy: the day starts badly.",
      "Gloomy but peaceful: Yoni is snug in his bed.",
      "Angry and wild: a storm is wrecking the house."
     ],
     "answer": "Grumpy and gloomy: the day starts badly.",
     "proof": [
      "Today is going to be a long day,"
     ],
     "pickHint": "Add up the three feelings. Then read what Yoni says about his day.",
     "hint": "Tap what Yoni says.",
     "slot": "tone",
     "icon": "glass",
     "label": "tone:",
     "twin": {
      "text": "The sun peeked over the hills. Birds chirped in the trees. Moshe stretched, smiled and said, “What a perfect day for the trip!”",
      "q": "What tone do peeked and chirped set?",
      "choices": [
       "Bright and cheerful: the day starts well.",
       "Gloomy and grumpy: the day starts badly.",
       "Scary and tense: something bad is near."
      ],
      "answer": "Bright and cheerful: the day starts well.",
      "proof": [
       "What a perfect day for the trip!"
      ],
      "hint": "Add up the feelings of the words. Then read what Moshe says about the day."
     }
    }
   ],
   "more": [
    {
     "text": "Wind howled around the house. Pinchas pulled his blanket up to his chin. Thunder crashed, and the windows rattled. “I want this storm to be over,” he whispered.",
     "pic": "/pics/lightning.webp",
     "alt": "Bright lightning bolts flashing from a dark cloud at night.",
     "asks": [
      {
       "q": "Why does the writer say the wind howled, not blew?",
       "choices": [
        "It was wild and scary, and Pinchas was afraid.",
        "It was the loudest sound, louder than the thunder.",
        "It blew softly, so Pinchas could sleep."
       ],
       "answer": "It was wild and scary, and Pinchas was afraid.",
       "proof": [
        "Pinchas pulled his blanket up to his chin.",
        "I want this storm to be over,"
       ],
       "pickHint": "What howls? Something wild. Read what Pinchas did next.",
       "hint": "Tap what Pinchas did when the wind howled.",
       "slot": "scream",
       "icon": "what",
       "label": "howled:"
      },
      {
       "q": "What tone do howled, crashed and rattled set?",
       "choices": [
        "Scary and tense: the storm frightens him.",
        "Gloomy but peaceful: Pinchas is snug in bed.",
        "Happy and loud: a party fills the house."
       ],
       "answer": "Scary and tense: the storm frightens him.",
       "proof": [
        "I want this storm to be over,"
       ],
       "pickHint": "Add up the three feelings. Then read what Pinchas says.",
       "hint": "Tap what Pinchas says.",
       "slot": "tone",
       "icon": "glass",
       "label": "tone:"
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
   "pic": "/pics/tomato-plant-red-and-orange.webp",
   "alt": "Red and orange tomatoes growing on a green plant.",
   "picAfter": true,
   "text": "After the long, hot week, the clouds finally opened. Zeidy’s thirsty garden drank the rain. In the morning, the sun smiled on the wet tomatoes. The plants stood tall again. Zeidy came out with his cup of tea and laughed. But then he saw his old fence. The storm had knocked it flat. He sighed and went to find a hammer.",
   "asks": [
    {
     "q": "Why does the writer say the garden drank the rain?",
     "choices": [
      "The dry garden took in the water.",
      "The rain was so heavy it hurt the garden.",
      "The rain fell lightly and soon dried up."
     ],
     "answer": "The dry garden took in the water.",
     "proof": [
      "Zeidy’s thirsty garden drank the rain."
     ],
     "slot": "drank",
     "icon": "what",
     "label": "drank:"
    },
    {
     "q": "What tone do drank and smiled set?",
     "choices": [
      "Happy relief: the dry days are over.",
      "Angry and wild: the clouds burst open.",
      "Sad and gloomy: the garden is ruined."
     ],
     "answer": "Happy relief: the dry days are over.",
     "proof": [
      "The plants stood tall again.",
      "In the morning, the sun smiled on the wet tomatoes.",
      "Zeidy came out with his cup of tea and laughed."
     ],
     "slot": "tone",
     "icon": "glass",
     "label": "tone:"
    },
    {
     "q": "The garden was very thirsty. Which word could take the place of drank?",
     "choices": [
      "sipped a little of",
      "gulped",
      "stayed dry in"
     ],
     "answer": "gulped",
     "proof": [
      "After the long, hot week, the clouds finally opened.",
      "Zeidy’s thirsty garden drank the rain."
     ],
     "slot": "swap",
     "icon": "who",
     "label": "in place of drank:"
    },
    {
     "q": "Where does the tone turn?",
     "choices": [
      "At the fence: happy turns to worry.",
      "At the sun: worry turns to joy.",
      "At the clouds: calm turns to fear."
     ],
     "answer": "At the fence: happy turns to worry.",
     "proof": [
      "But then he saw his old fence.",
      "The storm had knocked it flat."
     ],
     "slot": "turn",
     "icon": "what",
     "label": "the turn:"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can hear a word’s feeling, and show how it sets the tone!",
   "pic": "/pics/read-comp-olive-harvest.webp",
   "alt": "A father and two boys in kippahs pick olives on a sunny hillside."
  }
 ],
 "next": [
  {
   "text": "The old stairs creaked as Shimon crept up to the attic with his flashlight. The house was asleep. Outside, the wind whispered at the door. Shimon froze. Something moved in the dark attic.",
   "pic": "/pics/g7-lit-attic-stairs.webp",
   "alt": "A boy with a flashlight climbs old wooden stairs into a dusty attic.",
   "asks": [
    {
     "q": "Why crept, and not walked?",
     "choices": [
      "He moved slowly and quietly.",
      "He moved fast, in a hurry to get there.",
      "He moved heavily and made the stairs creak."
     ],
     "answer": "He moved slowly and quietly.",
     "proof": [
      "The house was asleep."
     ],
     "slot": "crept",
     "icon": "what",
     "label": "crept:"
    },
    {
     "q": "What tone does the whole story set?",
     "choices": [
      "quiet and creepy: Shimon is not alone",
      "quiet and peaceful: the house is asleep",
      "loud and busy: the wind is at the door"
     ],
     "answer": "quiet and creepy: Shimon is not alone",
     "proof": [
      "Something moved in the dark attic.",
      "Shimon froze."
     ],
     "slot": "tone",
     "icon": "glass",
     "label": "tone:"
    },
    {
     "q": "Where does the tone turn from quiet to scary?",
     "choices": [
      "Right where he stops still: quiet turns to fear.",
      "At the creaking stairs: calm turns to anger.",
      "At the wind: scary turns to calm."
     ],
     "answer": "Right where he stops still: quiet turns to fear.",
     "proof": [
      "Shimon froze.",
      "Something moved in the dark attic."
     ],
     "slot": "turn",
     "icon": "what",
     "label": "the turn:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0041",
   "text": "Eli answers: a reply by Eli Mizrahi, sports editor.\n\nHe says faster is not better, because quick posting means careless checking. Here I disagree. Speed and care are not enemies. A score is a score. The game ended, the numbers are known, and there is nothing to check twice.\n\nHe says a website costs about six hundred dollars a year. That number surprised me, so I asked my cousin, who builds websites. He said a simple page like ours could cost much less, perhaps one hundred dollars a year. I have asked Mr. Gross to get a second price before we decide.",
   "pic": "/pics/desktop-computer-desk.webp",
   "alt": "A computer desk with a screen, a keyboard, a mouse and speakers.",
   "ask": {
    "q": "Why does Eli say scores can go online fast?",
    "choices": [
     "A final score needs no second check.",
     "Quick posting means careless checking.",
     "His cousin can post the scores for free."
    ],
    "answer": "A final score needs no second check.",
    "proof": [
     "The game ended, the numbers are known, and there is nothing to check twice."
    ],
    "pickHint": "Eli is not talking about long stories. What is different about a score?",
    "hint": "Find the sentence about a game that has ended.",
    "showWhy": "Eli backs his point with a reason: once the game ends, the score is known. Akiva's 'fast means careless' had no example, and Eli answers it.",
    "slot": "speed",
    "label": "Eli on speed:",
    "icon": "what",
    "kind": "reason behind a counterclaim",
    "twin": {
     "text": "Some say the shul's new clock should not ring on the hour, because a bell will bother people who are learning. I disagree. The bell rings only once, softly, at the start of each hour. Most learners stop then anyway to check the time, so it breaks nothing.",
     "q": "Why does the writer say the bell will not bother learners?",
     "choices": [
      "It rings softly, so no one can hear it.",
      "He says the clock will not ring at all.",
      "It rings just when they take a break."
     ],
     "answer": "It rings just when they take a break.",
     "proof": [
      "Most learners stop then anyway to check the time, so it breaks nothing."
     ],
     "hint": "Soft is not silent. What do learners already do when the hour begins?"
    }
   }
  },
  {
   "from": "T-0034",
   "text": "Earthquakes do not kill people. Buildings do. That saying, common among engineers, sounds harsh, but it points to an important truth. When the ground shakes, a person standing in an open field may fall down, but he is rarely badly hurt. The danger comes when walls crack, floors fall and roofs come down. So for more than a hundred years, engineers have worked on one question: how can a building survive the shaking?",
   "pic": "/pics/t2c-red-suspension-bridge-bay.webp",
   "alt": "A tall red suspension bridge across a bay, with cables hanging between its towers.",
   "ask": {
    "q": "What job do the first two sentences do?",
    "choices": [
     "They surprise you, then the paragraph explains.",
     "They show that people in open fields are always safe.",
     "They tell what engineers have worked on for a hundred years."
    ],
    "answer": "They surprise you, then the paragraph explains.",
    "proof": [
     "Earthquakes do not kill people.",
     "Buildings do.",
     "That saying, common among engineers, sounds harsh, but it points to an important truth.",
     "When the ground shakes, a person standing in an open field may fall down, but he is rarely badly hurt.",
     "The danger comes when walls crack, floors fall and roofs come down."
    ],
    "pickHint": "Do these short sentences sound strange at first? Does the author admit that, and then explain?",
    "hint": "Find the two shortest sentences. Then find where the author says they sound harsh.",
    "showWhy": "The two short sentences surprise you. Then the paragraph explains: the danger is falling walls and roofs.",
    "slot": "open",
    "label": "Opening:",
    "icon": "where",
    "kind": "job of a sentence: hook",
    "twin": {
     "text": "Homework does not make you smart. Checking it does. Most mistakes are found only when you look back.",
     "q": "What job do the first two sentences do?",
     "choices": [
      "They surprise you with a claim the text then explains.",
      "They tell you to stop doing homework.",
      "They say that looking back finds mistakes."
     ],
     "answer": "They surprise you with a claim the text then explains.",
     "proof": [
      "Homework does not make you smart.",
      "Checking it does."
     ],
     "hint": "Find the two short sentences. Does the next sentence explain them?"
    }
   }
  },
  {
   "from": "T-0027",
   "text": "Everyone knows Dov Weiss cannot referee. Last Sunday he called me out at second base, when my foot was on the bag first. I was there. I know. Then he gave Yanky's team an extra turn, just because Yanky asked nicely. Afterward I told the whole bench that Dov needs glasses.\n\nMy little brother Shimmy was keeping score on the fence. He said Dov had called his own cousin out twice that day too. I told Shimmy that cousins don't count.\n\nShimmy said, \"You were sliding with your eyes closed. You always do.\" I did not answer him. I was busy looking for my glove.",
   "pic": "/pics/baseball-glove-on-grass.webp",
   "alt": "A baseball glove holding a ball, lying on the grass.",
   "ask": {
    "q": "What is the narrator's view of Dov?",
    "choices": [
     "Dov is a bad referee.",
     "Dov is fair to his own cousin.",
     "Dov is a fair referee who makes small mistakes"
    ],
    "answer": "Dov is a bad referee.",
    "proof": [
     "Everyone knows Dov Weiss cannot referee.",
     "Afterward I told the whole bench that Dov needs glasses."
    ],
    "hint": "Read the first sentence. How does the narrator judge Dov?",
    "pickHint": "Does the narrator like the way Dov runs the game?",
    "slot": "teller",
    "twin": {
     "text": "Everybody knows our bus driver, Mr. Fine, is the grumpiest man in Baltimore. He never smiles, and he makes us sit down the second we get on.",
     "q": "What is the narrator's view of Mr. Fine?",
     "choices": [
      "Mr. Fine is a sour, unfriendly man",
      "Mr. Fine is the narrator's favorite driver",
      "Mr. Fine is a careful driver who keeps them safe"
     ],
     "answer": "Mr. Fine is a sour, unfriendly man",
     "proof": [
      "Everybody knows our bus driver, Mr. Fine, is the grumpiest man in Baltimore."
     ],
     "hint": "Split facts from judging words. Find how the narrator judges Mr. Fine.",
     "pic": "/pics/row-of-yellow-buses.webp",
     "alt": "A long row of yellow buses parked under trees"
    }
   }
  }
 ]
}));
