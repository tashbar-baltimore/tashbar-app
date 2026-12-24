/* v2/app/reading/t0052.js: Reading Grade 4, Review Room T-0052 (version 5) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0052.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0052.L04', game: { game: 'word-tower', skill: 'RDG.RR0052.L04' } }, {
 "id": "rd-t0052",
 "rr": "T-0052",
 "version": 5,
 "skill": "I can fix a confusing part while I read: reread the part before, read on for a clue, or break a long word into parts.",
 "builds": [
  "T-0046 READ.VOC.L05.06 As Brave as a Lion (Grade 4 step of this ladder)",
  "T-0044 Clue Spotter (Grade 2: clues around a word)",
  "T-0045 READ.VOC.L04.03 Literal or Not (Grade 3, the review page)"
 ],
 "grade": "4",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/read-flu-letter-top-bunk.webp",
   "alt": "A camp boy lies on his top bunk and writes a letter by flashlight.",
   "title": "Dear Zeidy, from Camp",
   "say": "Every reader gets stuck. Good readers know how to get unstuck. Read Avrumi's letter from camp and fix each confusing part.",
   "button": "Open the letter"
  },
  {
   "type": "tip",
   "say": "How to get unstuck",
   "button": "Show me",
   "pic": "/pics/magnifying-glass-wooden-handle.webp",
   "alt": "A magnifying glass with a wooden handle.",
   "rows": [
    {
     "slot": "who",
     "say": "Who is he? What is it? Reread the part before. The name is there."
    },
    {
     "slot": "what",
     "say": "A new word or a puzzling line? Read on. The clue often comes right after it."
    },
    {
     "slot": "glass",
     "say": "A long word? Break it into parts you know: un + safe means not safe."
    }
   ]
  },
  {
   "type": "page",
   "title": "Quick review from Grade 3",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A boy watches from a window while a man shovels snow off the front steps.",
   "picAfter": true,
   "text": "Shmuel was glued to the window all morning. He did not want to miss one snowflake. Outside, Abba shoveled the front steps.",
   "ask": {
    "q": "Was Shmuel really glued?",
    "choices": [
     "No. He kept watching.",
     "Yes. Someone put glue on the glass.",
     "No. He was asleep in his bed."
    ],
    "answer": "No. He kept watching.",
    "proof": [
     "He did not want to miss one snowflake."
    ],
    "pickHint": "Glued is a picture word here. Read what he wanted. Why would he stay so close?",
    "hint": "Find the reason he stayed at the window.",
    "showWhy": "He did not want to miss any snow, so he stayed at the window. Glued means he would not move away.",
    "kind": "review: literal or not (Grade 3, T-0045)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-b5-cover.webp",
   "alt": "A small lighthouse on iron legs in a stormy bay at night, its lamp shining.",
   "text": "Reb Shalom kept the lighthouse. Each night, he climbed the spiral stairs. He lit the beacon, a huge lamp with glass all around it. Ships used the light on unsafe, stormy nights.",
   "say": "Watch me get unstuck three ways.",
   "demo": [
    {
     "say": "Stuck: who is he? I reread the part before. Reb Shalom is named. He is Reb Shalom.",
     "mark": "Reb Shalom kept the lighthouse."
    },
    {
     "say": "Stuck: what is a beacon? I read on. Right after it: a huge lamp with glass around it.",
     "mark": "a huge lamp with glass all around it."
    },
    {
     "say": "Stuck: unsafe? I look at the parts: un + safe. Un means not. Unsafe means not safe.",
     "mark": "unsafe,"
    },
    {
     "say": "Each fix-up fixed one stuck spot. Now I know what the page says.",
     "mark": "Ships used the light on unsafe, stormy nights."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/wooden-bunk-beds-dorm-room.webp",
   "alt": "A room with wooden bunk beds, made up neatly.",
   "text": "Dear Zeidy,\n\nGreetings from Camp Pine Lake! I am writing this on my top bunk with a flashlight, because it is rest hour and my counselor says rest hour is for resting. Writing is resting, I told him. He laughed and said fine.",
   "ask": {
    "q": "Who laughed and said fine?",
    "choices": [
     "The man who looks after the boys.",
     "Zeidy, who will read the letter.",
     "Avrumi, writing up on his top bunk."
    ],
    "answer": "The man who looks after the boys.",
    "proof": [
     "I am writing this on my top bunk with a flashlight, because it is rest hour and my counselor says rest hour is for resting."
    ],
    "pickHint": "He is a stand-in word. Reread the part before. Which man is named there?",
    "hint": "Reread. Tap the sentence before it that names a man.",
    "showWhy": "Reread: my counselor says rest hour is for resting. He is the counselor.",
    "slot": "reread",
    "fill": "counselor",
    "kind": "fix-up: reread (who is he?)",
    "twin": {
     "text": "Moshe made a card for Bubby while Abba watched. He drew a big red heart on it. She hung it on her fridge.",
     "q": "Who hung up the card?",
     "choices": [
      "His grandmother.",
      "Moshe himself.",
      "Abba, who watched."
     ],
     "answer": "His grandmother.",
     "proof": [
      "Moshe made a card for Bubby while Abba watched."
     ],
     "hint": "Reread. Who is named before she?",
     "pic": "/pics/kitchen-white-fridge.webp",
     "alt": "A small kitchen with a sink, a stove and a tall white fridge"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g1-mirror-lake-bg.webp",
   "alt": "A still lake with a small wooden dock, green hills and white clouds.",
   "text": "First, the good news. I passed my swimming test on the first try! I had to swim two lengths of the lake dock and float on my back for one whole minute. The water was freezing, but I did not complain, because you told me that a strong person does not complain about cold water. Well, I complained a little, but only inside my head.",
   "ask": {
    "q": "At first Avrumi says he did not complain. Was that the whole truth?",
    "choices": [
     "Not quite: he grumbled inside.",
     "Yes: he never minded the cold at all.",
     "No: he complained out loud about the cold."
    ],
    "answer": "Not quite: he grumbled inside.",
    "proof": [
     "Well, I complained a little, but only inside my head."
    ],
    "pickHint": "Read on. Does the next sentence change what he said?",
    "hint": "Read on past the stuck spot. Tap the sentence that changes it.",
    "showWhy": "Read on: he complained a little, but only inside his head. He thought it, but did not say it.",
    "kind": "fix-up: read on (a puzzling line)",
    "twin": {
     "text": "Yanky did not eat the cake. Well, he ate one small piece, but only to taste it.",
     "q": "Did Yanky eat the cake?",
     "choices": [
      "Just a tiny taste.",
      "Yes, he ate the whole cake.",
      "No, he did not eat the cake."
     ],
     "answer": "Just a tiny taste.",
     "proof": [
      "Well, he ate one small piece, but only to taste it."
     ],
     "hint": "Read on. The next sentence changes the first."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch1.webp",
   "alt": "A counselor and a line of camp boys with backpacks on a trail by a creek.",
   "text": "Second, the exciting news. Tomorrow morning we go on our first real hike, all the way up Ridge Trail! Reb Akiva, our counselor, made us learn the four rules of the trail by heart. Stay together. Stay on the trail. Drink water before you are thirsty. And if you are lost, stop, sit by a big tree and blow your whistle three times. I said them to myself four times before Mincha, with my eyes closed, and I did not miss a word.",
   "ask": {
    "q": "Reb Akiva made them learn the rules by heart. What does that mean?",
    "choices": [
     "Know them so well you can say them alone.",
     "Love the rules and feel them deep in your heart.",
     "Copy the rules onto a card."
    ],
    "answer": "Know them so well you can say them alone.",
    "proof": [
     "I said them to myself four times before Mincha, with my eyes closed, and I did not miss a word."
    ],
    "pickHint": "Read on. What did Avrumi do with the rules after he learned them?",
    "hint": "Read on to the sentence after the rules. What did he do with them?",
    "showWhy": "He said them with his eyes closed and missed no word. By heart means from memory.",
    "slot": "readon",
    "fill": "say alone",
    "kind": "fix-up: read on (a puzzling phrase)",
    "twin": {
     "text": "Shmuel learned the song by heart. At the siyum, he sang every word with his eyes closed.",
     "q": "What does by heart mean here?",
     "choices": [
      "He knew it without reading.",
      "He loved the song.",
      "He sang it very loudly at the siyum."
     ],
     "answer": "He knew it without reading.",
     "proof": [
      "At the siyum, he sang every word with his eyes closed."
     ],
     "hint": "Read on. How did he sing it?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/challah-on-shabbos-tray.webp",
   "alt": "A big braided challah on a silver tray.",
   "text": "Tzvi Hirsch, my bunkmate, already laced his sneakers twice tonight. He is so excited for the hike. He says we will set a camp record. I said a camp record for what? He said he will decide tomorrow.\n\nThird, the bad news. The food is not like Bubby's. On Shabbos we had chicken, and it was fine, but it was not Bubby's chicken. Please tell her I said so. She will like that.",
   "ask": {
    "q": "Avrumi says she will like that. Who will?",
    "choices": [
     "His grandmother.",
     "Zeidy, reading the letter.",
     "The camp cook, who made the chicken."
    ],
    "answer": "His grandmother.",
    "proof": [
     "The food is not like Bubby's.",
     "On Shabbos we had chicken, and it was fine, but it was not Bubby's chicken."
    ],
    "pickHint": "She is a stand-in word. Reread the part before. Which woman is named?",
    "hint": "Reread. Tap a sentence before it that names her.",
    "showWhy": "Bubby is named just before. She is Bubby. She will like that her chicken is the best.",
    "kind": "fix-up: reread (who is she?)",
    "twin": {
     "text": "Moshe sent a drawing to Zeidy and Bubby. Bubby put it on her fridge. She said it was the best present.",
     "q": "Who said it was the best present?",
     "choices": [
      "His grandmother.",
      "Moshe.",
      "Zeidy."
     ],
     "answer": "His grandmother.",
     "proof": [
      "Bubby put it on her fridge."
     ],
     "hint": "Reread. Who is named just before she?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/wpara-avos-ubanim.webp",
   "alt": "Fathers and sons learn together in pairs in a beis medrash; a father and son smile over an open sefer.",
   "text": "I miss you. I miss learning with you on Sunday mornings. I am trying to learn a little every night with my chavrusa, Binyamin. We are learning the same mishna you taught me, and I am the one who explains it! It is harder to explain than to listen.\n\nWrite back soon. And please send more of Bubby's mandelbroit. A lot more.\n\nYour grandson,\nAvrumi"
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b2-ch1.webp",
   "alt": "A counselor and a line of camp boys with backpacks on a trail by a creek.",
   "text": "The next morning, the hike began. The trail was uneven. Avrumi stepped slowly over roots and rocks. \"Watch your feet,\" said Reb Akiva. \"Every step is different.\"",
   "ask": {
    "q": "What does uneven mean here?",
    "choices": [
     "Not flat or smooth.",
     "Flat, with nothing in the way.",
     "Very long and straight."
    ],
    "answer": "Not flat or smooth.",
    "proof": [
     "Avrumi stepped slowly over roots and rocks."
    ],
    "pickHint": "Break the word into parts: un + even. What does un mean? Then see what the trail is like.",
    "hint": "Un means not. Even means flat. Then tap what shows the trail is not flat.",
    "showWhy": "Un means not, and even means flat. Roots and rocks make the trail not flat.",
    "slot": "parts",
    "fill": "un + even = not flat",
    "kind": "fix-up: word parts",
    "twin": {
     "text": "Dov's shoes were untied. He stopped on the path and tied them.",
     "q": "What does untied mean?",
     "choices": [
      "Not tied.",
      "Tied very tight.",
      "Brand new."
     ],
     "answer": "Not tied.",
     "proof": [
      "He stopped on the path and tied them."
     ],
     "hint": "Break the word into parts: un + tied. Un means not."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g1-mirror-lake-bg.webp",
   "alt": "A still lake with a small wooden dock, green hills and white clouds.",
   "text": "The boys reached the summit, the very top of the hill. From there, they could see the whole camp, small as toy houses. The lake shone like a silver coin.",
   "ask": {
    "q": "What is a summit?",
    "choices": [
     "The top of a hill.",
     "A small house at camp.",
     "A lake that shines."
    ],
    "answer": "The top of a hill.",
    "proof": [
     "The boys reached the summit, the very top of the hill."
    ],
    "pickHint": "A new word? Read on. Look at the words right after it.",
    "hint": "Read on. Tap the words right after summit that tell you.",
    "showWhy": "Right after summit: the very top of the hill. A summit is the top.",
    "slot": "readon",
    "fill": "summit = top",
    "kind": "fix-up: read on (new word)",
    "twin": {
     "text": "Mendel stood on the ledge, a flat shelf of rock on the cliff. He looked down at the river.",
     "q": "What is a ledge?",
     "choices": [
      "A narrow place to stand on a cliff.",
      "A deep, fast river.",
      "A tall tree."
     ],
     "answer": "A narrow place to stand on a cliff.",
     "proof": [
      "Mendel stood on the ledge, a flat shelf of rock on the cliff."
     ],
     "hint": "Read on. Look at the words right after the new word.",
     "pic": "/pics/rock-layers-cliff.webp",
     "alt": "A cliff of rock in flat stripes, with trees growing on top"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/core-c45-b2-ch1.webp",
   "alt": "A counselor and a line of camp boys with backpacks on a trail by a creek.",
   "q": "Stuck on by heart: which fix-up works? Say it with proof.",
   "answers": [
    {
     "t": "Read on: the next lines show what he did with the rules",
     "ok": true
    },
    {
     "t": "Word parts: heart means love, so he loves the rules",
     "why": "The letter never says he loves them. It says he said them."
    },
    {
     "t": "Reread: the part before tells what by heart means",
     "why": "The part before is about the hike, not about learning."
    }
   ],
   "proofs": [
    {
     "t": "I said them to myself four times before Mincha, with my eyes closed, and I did not miss a word.",
     "ok": true,
     "why": "He said the rules to himself: he knows them without looking."
    },
    {
     "t": "Tomorrow morning we go on our first real hike, all the way up Ridge Trail!",
     "why": "It tells when the hike is, not what by heart means."
    },
    {
     "t": "Stay on the trail.",
     "why": "That is a trail rule, not what by heart means."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You got unstuck every time!",
   "stamp": "Letter clear!",
   "pic": "/pics/core-c45-cast-avrumi.webp",
   "alt": "A boy in a kippah and glasses holding a green notebook."
  },
  {
   "type": "case",
   "title": "New case: Zeidy's bees",
   "pic": "/pics/honey-bee-pollen-flower.webp",
   "alt": "A honey bee on a purple flower with a yellow center.",
   "unseen": true,
   "text": "Zeidy keeps bees in the garden behind the shul. He wears a veil, a net over his face. Avi visited the hive. Zeidy handed Avi a jar. The honey was unbelievably sweet. Avi took one careful taste from a spoon. He licked his lips and smiled. \"Can I have some more?\" he asked. Zeidy laughed and filled the spoon again.",
   "asks": [
    {
     "q": "What is a veil?",
     "choices": [
      "A cover for the face.",
      "A box where the bees make honey.",
      "A jar of honey."
     ],
     "answer": "A cover for the face.",
     "proof": [
      "He wears a veil, a net over his face."
     ],
     "pickHint": "A new word? Read on. Look at the words right after it.",
     "hint": "Read on. Tap the sentence where a clue follows the new word.",
     "showWhy": "Right after veil: a net over his face. A veil covers his head and face.",
     "slot": "veil",
     "icon": "what",
     "label": "veil:",
     "kind": "fix-up: read on (new word)",
     "twin": {
      "text": "Shloimy sat in the kayak, a small, narrow boat. He paddled it across the lake.",
      "q": "What is a kayak?",
      "choices": [
       "A slim boat you paddle.",
       "A big ship with tall sails.",
       "A lake in the woods."
      ],
      "answer": "A slim boat you paddle.",
      "proof": [
       "Shloimy sat in the kayak, a small, narrow boat."
      ],
      "hint": "Read on. Look at the words right after the new word."
     }
    },
    {
     "q": "How sweet was the honey?",
     "choices": [
      "More than he could imagine.",
      "Sweet enough that he did not want any more.",
      "Not true: the honey was not really sweet."
     ],
     "answer": "More than he could imagine.",
     "proof": [
      "The honey was unbelievably sweet."
     ],
     "pickHint": "Break the long word: un + believe + able + ly. Not able to be believed!",
     "hint": "Tap the sentence with the long word you broke apart.",
     "showWhy": "Unbelievably: so sweet you can hardly believe it. That is very, very sweet.",
     "slot": "parts",
     "icon": "glass",
     "label": "Word parts:",
     "kind": "fix-up: word parts",
     "twin": {
      "text": "Dov's new kite was unbreakable. It fell on the rocks and did not crack.",
      "q": "What does unbreakable mean?",
      "choices": [
       "It cannot be broken.",
       "It breaks very easily.",
       "It is too heavy to fly."
      ],
      "answer": "It cannot be broken.",
      "proof": [
       "It fell on the rocks and did not crack."
      ],
      "hint": "Break the long word into parts: un, break, able.",
      "pic": "/pics/diamond-kite-in-sky.webp",
      "alt": "A striped kite with a long tail high in the sky"
     }
    }
   ],
   "more": [
    {
     "text": "Uncle Ezra keeps cows on his farm. He fed the calf from a pail, a bucket with a handle. Dovi helped all morning in his new boots. The boots were uncomfortable. He limped back to the house and pulled them off. \"Can I wear my old sneakers?\" he asked. Uncle Ezra laughed and found them by the door.",
     "pic": "/pics/cow-with-calf.webp",
     "alt": "A brown cow standing with a black calf in a field.",
     "asks": [
      {
       "q": "What is a pail?",
       "choices": [
        "Something you carry milk or water in.",
        "A small calf on the farm.",
        "A pair of new boots."
       ],
       "answer": "Something you carry milk or water in.",
       "proof": [
        "He fed the calf from a pail, a bucket with a handle."
       ],
       "pickHint": "A new word? Read on. Look at the words right after it.",
       "hint": "Read on. Tap the sentence where a clue follows the new word.",
       "slot": "veil",
       "icon": "what",
       "label": "veil:",
       "kind": "fix-up: read on (new word)"
      },
      {
       "q": "How did the new boots feel?",
       "choices": [
        "Not comfortable at all.",
        "Soft and comfy all day.",
        "Not true: the boots felt fine."
       ],
       "answer": "Not comfortable at all.",
       "proof": [
        "The boots were uncomfortable.",
        "He limped back to the house and pulled them off."
       ],
       "pickHint": "Break the long word: un + comfort + able. Not able to give comfort!",
       "hint": "Tap the sentence with the long word you broke apart.",
       "slot": "parts",
       "icon": "glass",
       "label": "Word parts:",
       "kind": "fix-up: word parts"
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
   "pic": "/pics/g1-harbor-bg.webp",
   "alt": "A painted harbor with a wooden dock, small sailboats and a lighthouse far off.",
   "picAfter": true,
   "unseen": true,
   "text": "Shimon's family went to the harbor. A tugboat, a small strong boat, pushed a huge ship to the dock. Shimon waved to the captain. He waved back from the deck. The ship was unloading its crates of oranges. Workers carried the crates off the ship and onto the dock. Then the tugboat gave two loud toots and chugged away to help the next ship.",
   "asks": [
    {
     "q": "What is a tugboat?",
     "choices": [
      "A little boat that helps big ones.",
      "A huge ship full of oranges.",
      "The dock where ships stop."
     ],
     "answer": "A little boat that helps big ones.",
     "proof": [
      "A tugboat, a small strong boat, pushed a huge ship to the dock."
     ],
     "slot": "tug",
     "label": "tugboat:",
     "icon": "what",
     "kind": "fix-up: read on"
    },
    {
     "q": "Who waved back from the deck?",
     "choices": [
      "The man who runs the ship.",
      "Shimon, who stood at the dock.",
      "Shimon's family, who were there."
     ],
     "answer": "The man who runs the ship.",
     "proof": [
      "Shimon waved to the captain."
     ],
     "slot": "he",
     "label": "He:",
     "icon": "who",
     "kind": "fix-up: reread"
    },
    {
     "q": "What does unloading mean here?",
     "choices": [
      "Taking the crates off.",
      "Putting more crates on.",
      "Counting the crates."
     ],
     "answer": "Taking the crates off.",
     "proof": [
      "Workers carried the crates off the ship and onto the dock."
     ],
     "slot": "unload",
     "label": "unloading:",
     "icon": "glass",
     "kind": "fix-up: word parts"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can get unstuck: reread, read on, or look at the word parts!",
   "pic": "/pics/core-c45-b2-ch10.webp",
   "alt": "Camp boys sit around a campfire at night by a cabin, listening and smiling."
  }
 ],
 "next": [
  {
   "text": "Ezra and Abba drove to the park. After the storm, the trail was impassable. Fallen trees lay across the path, so no one could get through. Abba sighed. He turned the car around. At home, Abba said, “Ezra, please unbuckle your seat belt.” Ezra pressed the button, and the belt came loose.",
   "pic": "/pics/forest-hiking-path-leaves.webp",
   "alt": "A hiking path covered in fallen leaves, winding through a forest.",
   "asks": [
    {
     "q": "What does impassable mean?",
     "choices": [
      "Nobody can get by.",
      "Easy to get by on the path.",
      "Wet from the storm."
     ],
     "answer": "Nobody can get by.",
     "proof": [
      "Fallen trees lay across the path, so no one could get through."
     ],
     "slot": "imp",
     "icon": "glass",
     "label": "impassable:"
    },
    {
     "q": "Who turned the car around?",
     "choices": [
      "Ezra's father.",
      "Ezra.",
      "Ezra and his father, together."
     ],
     "answer": "Ezra's father.",
     "proof": [
      "Abba sighed."
     ],
     "slot": "he",
     "icon": "who",
     "label": "He:"
    },
    {
     "q": "What does unbuckle mean?",
     "choices": [
      "Open it so it is not fastened.",
      "Fasten the seat belt tight.",
      "Pull it out longer."
     ],
     "answer": "Open it so it is not fastened.",
     "proof": [
      "Ezra pressed the button, and the belt came loose."
     ],
     "slot": "unb",
     "icon": "glass",
     "label": "unbuckle:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0051",
   "text": "For three days, rain poured down on the hills. As a result, the creek behind the shul rose over its banks. After that, the old wooden bridge was under water. Unlike the old bridge, the new stone bridge stood high above the creek. So the boys could still walk to cheder.",
   "pic": "/pics/read-lit-flooded-creek.webp",
   "alt": "Two boys with backpacks stop by a fast brown creek in the woods.",
   "ask": {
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
   }
  },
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
  }
 ]
}));
