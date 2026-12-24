/* v2/app/reading/t0032.js: Reading Grade 4, Review Room T-0032 (version 3) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0032.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0032.L04', game: { game: 'word-tower', skill: 'RDG.RR0032.L04' } }, {
 "id": "rd-t0032",
 "rr": "T-0032",
 "version": 3,
 "skill": "I can tell how a part of an article is built (time order, cause and effect, compare, or problem and solution) and prove it with the words that show it.",
 "builds": [
  "Grade 2: READ.COMP.L03.02 Text Tools (T-0030)",
  "Grade 3: How the parts link (T-0031)",
  "READ.COMP.L05.03 Text Structures"
 ],
 "grade": "4",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/camel-caravan-desert.webp",
   "alt": "A long line of camels with riders and loads walking across the desert sand.",
   "title": "Desert Blueprints",
   "say": "Every building has a plan, called a blueprint. Every article has a plan too. Find the plan of each desert article, and prove it with the words that show it.",
   "button": "Open the blueprints"
  },
  {
   "type": "tip",
   "say": "Four plans",
   "rows": [
    {
     "slot": "when",
     "say": "Time order: one thing after another. Clues: first, then, years later, today."
    },
    {
     "slot": "what",
     "say": "Cause and effect: one thing makes the next happen. Clues: because, so, when, that is why."
    },
    {
     "slot": "glass",
     "say": "Compare: alike and different. Clues: both, but, different, instead. Problem and solution: something is hard, then a fix. Clues: problem, help, thanks to."
    },
    {
     "slot": "where",
     "say": "A clue word is a hint, not the answer. Always ask: what does the WHOLE part do?"
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-house-frame-and-tools.webp",
   "alt": "A small wooden frame shaped like a house, next to a hammer, pliers and work gloves on wooden boards."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 3",
   "pic": "/pics/bean-sprout-pushing-up-from-soil.webp",
   "picAfter": true,
   "alt": "A young bean sprout pushing up out of dark soil.",
   "text": "First, Gavriel pushed a bean into a pot of soil. Then he watered it every morning. Because the bean got water, it split open. A week later, a green sprout poked up out of the soil.",
   "ask": {
    "q": "How does the third sentence link to the one before it?",
    "choices": [
     "It tells what the water caused",
     "It compares the bean to the pot it grows in",
     "It tells what Gavriel did first"
    ],
    "answer": "It tells what the water caused",
    "proof": [
     "Because the bean got water, it split open."
    ],
    "pickHint": "Look for a link word at the start of the third sentence. What kind of link is it?",
    "hint": "The second sentence tells what Gavriel did. What happened to the bean after that, and why?",
    "showWhy": "Because is a cause word. The water made the bean split open.",
    "kind": "review: how sentences link, cause, order or compare (Grade 3)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/t2c-cracked-dry-desert-ground.webp",
   "alt": "Dry, cracked ground stretches across a desert toward low hills.",
   "text": "Desert ground does not soak up water well. Months of hot sun bake the dirt until it is hard, like a clay pot. When rain falls on it, the water cannot sink in. It runs off the top instead, the way water runs off a driveway. In most deserts, there are also few plants with roots to slow the water down.",
   "say": "Watch me find the plan of this part of When the Desert Floods.",
   "demo": [
    {
     "say": "First sentence: desert ground does not soak up water well. That sounds like a reason. Let me see what it leads to.",
     "mark": "Desert ground does not soak up water well."
    },
    {
     "say": "Hot sun bakes the dirt hard. So when rain falls, the water cannot sink in. One thing leads to the next.",
     "mark": "When rain falls on it, the water cannot sink in."
    },
    {
     "say": "And that leads to the next thing: the water runs off the top. It is a chain: cause, effect, effect.",
     "mark": "It runs off the top instead,"
    },
    {
     "say": "So this part is built as cause and effect. The proof is the chain: hard ground, water cannot sink in, water runs off.",
     "mark": "Desert ground does not soak up water well.|the water cannot sink in.|It runs off the top instead,"
    }
   ],
   "fill": {
    "slot": "flood",
    "with": "cause → effect"
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-dry-wadi-desert.webp",
   "alt": "A dry, sandy riverbed winds between bare desert hills.",
   "text": "All that water rushes into low, dry riverbeds. In America, these riverbeds are called washes. In Israel and other lands of the Middle East, they are called wadis."
  },
  {
   "type": "page",
   "pic": "/pics/t2c-dry-wadi-desert.webp",
   "alt": "A dry, sandy riverbed winds between bare desert hills.",
   "text": "Most of the year, a wash or a wadi is just a dry path of sand and rocks. People hike along it, and animals walk through it. But when a storm comes, water from miles around pours into the same low path. It turns into a fast, muddy river that can sweep away rocks, branches, and even cars.",
   "ask": {
    "q": "How is this part built?",
    "choices": [
     "Compare: how a wash is different from a wadi",
     "Cause and effect: storms make the dry wash flood",
     "Time order: first the dry path, then the storm, then the flood"
    ],
    "answer": "Cause and effect: storms make the dry wash flood",
    "proof": [
     "But when a storm comes, water from miles around pours into the same low path.",
     "It turns into a fast, muddy river"
    ],
    "pickHint": "Washes and wadis are two names for one thing, not two things to compare. What does the storm water DO to the path?",
    "hint": "Find what changes the dry path. What happens because of it?",
    "kind": "structure: cause and effect (trap: two names = compare?)",
    "twin": {
     "text": "Most of the year, the pond behind the shul is full of frogs. But in a hot, dry summer, the water dries up. Then the frogs hop away to find a wetter home.",
     "q": "How is this part built?",
     "choices": [
      "Cause and effect: dry weather makes the frogs leave",
      "Problem and solution: how to keep the pond full",
      "Time order: the pond in spring, then in summer, then later"
     ],
     "answer": "Cause and effect: dry weather makes the frogs leave",
     "proof": [
      "But in a hot, dry summer, the water dries up.",
      "Then the frogs hop away to find a wetter home."
     ],
     "hint": "Find what changes the pond. What happens because of it?",
     "pic": "/pics/bullfrog.webp",
     "alt": "A green bullfrog sitting at the edge of a pond"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/brown-rushing-river.webp",
   "alt": "Fast brown water rushing and splashing in a river.",
   "text": "There are smart rules for staying safe. Before a desert trip, always check the weather report. Never camp or rest in a dry riverbed, even if it looks calm. If the water starts to rise, climb to high ground right away. Never walk or drive into moving water. Even water that looks shallow can knock a grown man off his feet or carry a car away. Weather experts in America have a short saying to help people remember: \"Turn around, don't drown.\"",
   "ask": {
    "q": "How is this part built?",
    "choices": [
     "Problem and solution: a danger, and how to avoid it",
     "Time order: what to do before, during and after a trip",
     "Compare: a calm riverbed and a rising river"
    ],
    "answer": "Problem and solution: a danger, and how to avoid it",
    "proof": [
     "There are smart rules for staying safe.",
     "Even water that looks shallow can knock a grown man off his feet or carry a car away.",
     "Before a desert trip, always check the weather report.",
     "Never camp or rest in a dry riverbed, even if it looks calm.",
     "If the water starts to rise, climb to high ground right away.",
     "Never walk or drive into moving water."
    ],
    "pickHint": "What could go wrong near water? What does this part give for it?",
    "hint": "Every line after the first gives a rule. What are all the rules for?",
    "kind": "structure: problem and solution",
    "twin": {
     "text": "A bee may sting when it is scared. If a bee lands on you, stay still. Never swat at it. Walk away slowly once it flies off.",
     "q": "How is this part built?",
     "choices": [
      "Problem and solution: a danger, and what to do about it",
      "Time order: a bee's day from morning to night",
      "Compare: a calm bee and a scared bee"
     ],
     "answer": "Problem and solution: a danger, and what to do about it",
     "proof": [
      "A bee may sting when it is scared.",
      "If a bee lands on you, stay still.",
      "Never swat at it.",
      "Walk away slowly once it flies off."
     ],
     "hint": "Find the danger first. What does the rest of the part tell you to do?",
     "pic": "/pics/bees-on-flower-pollen.webp",
     "alt": "Two honey bees on a white flower with a yellow middle"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-map-eretz-yisroel.webp",
   "alt": "A painted map of Eretz Yisroel from above, with the sea on the left and desert hills in the south.",
   "text": "Look at a map of Israel. The whole bottom part, shaped a bit like a triangle, is the Negev desert. It covers more than half of the country's land. The Negev gets very little rain, and its summers are long and hot. Long ago, many people thought almost nothing could grow there. Today, the Negev is full of farms, thanks to clever ideas that help farmers use every drop of water.",
   "ask": {
    "q": "What plan is this part built on?",
    "choices": [
     "Compare: the Negev and the rest of Israel",
     "Time order: how the Negev went from long ago to today",
     "Problem and solution: a dry land that now has farms"
    ],
    "answer": "Problem and solution: a dry land that now has farms",
    "proof": [
     [
      "The Negev gets very little rain, and its summers are long and hot.",
      "Long ago, many people thought almost nothing could grow there."
     ],
     "thanks to clever ideas that help farmers use every drop of water."
    ],
    "proofAll": true,
    "partNote": "Yes, one part of the plan. Now find the other part.",
    "pickHint": "What was hard about the Negev? And what changed it?",
    "hint": "Find what people once believed about the Negev. Then find what made farming there possible.",
    "slot": "negev",
    "fill": "problem → fix",
    "kind": "structure: problem and solution (two parts)",
    "twin": {
     "text": "The hill behind the yeshiva is steep, and boys used to slip on it in the snow. So the yeshiva built wide steps with a strong rail. Now everyone gets up safely, even in winter.",
     "q": "What plan is this part built on?",
     "choices": [
      "Problem and solution: a hard climb, made safe",
      "Time order: a boy's walk from home to yeshiva",
      "Compare: the hill in summer and in winter"
     ],
     "answer": "Problem and solution: a hard climb, made safe",
     "proof": [
      "The hill behind the yeshiva is steep, and boys used to slip on it in the snow.",
      "So the yeshiva built wide steps with a strong rail."
     ],
     "proofAll": true,
     "partNote": "Yes, one part of the plan. Now find the other part.",
     "hint": "Find what was hard at first. Then find what fixed it.",
     "pic": "/pics/t2c-handrail-concrete-steps.webp",
     "alt": "A metal handrail curves along a few concrete steps."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-drip-hose-along-plants.webp",
   "alt": "Young green plants in a row, with a thin black hose running along the ground beside them.",
   "text": "The most important idea is drip irrigation. With regular watering, a sprinkler sprays water all over a field. Much of it lands on bare ground or dries up in the hot air. Drip irrigation is different. Thin hoses with tiny holes run along the rows of plants. Water comes out drop by drop, right at the roots. Almost nothing is wasted, and each plant gets just what it needs.",
   "ask": {
    "q": "How is this paragraph built?",
    "choices": [
     "Time order: first the sprinkler, then the drip hose",
     "Compare: two ways to water a field",
     "Cause and effect: why the fields need so much water"
    ],
    "answer": "Compare: two ways to water a field",
    "proof": [
     "Drip irrigation is different."
    ],
    "hint": "Look for a clue word that shows two things set side by side.",
    "kind": "structure: compare (clue: different)",
    "twin": {
     "text": "A pencil mark can be erased when you make a mistake. A pen is different. Its ink stays on the page for good.",
     "q": "How is this paragraph built?",
     "choices": [
      "Compare: two things to write with",
      "Time order: the steps to write a letter",
      "Cause and effect: why a pen runs out of ink"
     ],
     "answer": "Compare: two things to write with",
     "proof": [
      "A pen is different."
     ],
     "hint": "Look for a clue word that shows two things side by side."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-drops-on-drip-line.webp",
   "alt": "Drops of water hang from a thin black hose.",
   "text": "Many years ago, an Israeli water engineer named Simcha Blass noticed something strange. In a row of trees, one tree grew much bigger than all the others. Next to it was a pipe with a tiny leak. Years later, Blass and his son worked out a way to water whole fields like that leaky pipe. In the 1960s, a farming village in the Negev started a company to make the new drip hoses. Today, farmers all over the world use them.",
   "ask": {
    "q": "How is this paragraph built?",
    "choices": [
     "Compare: one big tree and the small trees",
     "Problem and solution: how to fix a leaky pipe in a row of trees",
     "Time order: how a small find grew over the years"
    ],
    "answer": "Time order: how a small find grew over the years",
    "proof": [
     "Many years ago,",
     "In the 1960s,",
     "Years later,",
     "Today,"
    ],
    "proofAll": true,
    "partNote": "There are four time clues. Find them all.",
    "pickHint": "Look at how the sentences start. Do they tell when?",
    "hint": "Look at the start of each sentence. Tap every clue that tells when.",
    "kind": "structure: time order (three clues)",
    "twin": {
     "text": "In 1903, two brothers flew the first airplane for a few seconds. Years later, planes carried mail across the country. Today, people fly across the ocean in one night.",
     "q": "How is this paragraph built?",
     "choices": [
      "Time order: how flying grew over the years",
      "Compare: flying the mail and flying people",
      "Cause and effect: why the first plane flew so short"
     ],
     "answer": "Time order: how flying grew over the years",
     "proof": [
      "In 1903,",
      "Years later,",
      "Today,"
     ],
     "proofAll": true,
     "partNote": "That is one time clue. Find the others.",
     "hint": "Look at how each sentence starts. Tap every clue that tells when."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/big-dipper-and-north-star.webp",
   "alt": "A clear night sky full of bright stars above rocky mountains.",
   "text": "Think about a cloudy night at home in Baltimore. The clouds hang over the city like a cozy quilt. Heat from the ground rises up, and much of it is held in under the clouds. Over the desert, the sky is usually clear, with no clouds at all. The heat escapes up through the clear sky and out into space.",
   "ask": {
    "q": "How is this paragraph built?",
    "choices": [
     "Compare: two kinds of night skies",
     "Time order: what happens first and last on one night",
     "Problem and solution: how to stay warm in Baltimore"
    ],
    "answer": "Compare: two kinds of night skies",
    "proof": [
     [
      "Think about a cloudy night at home in Baltimore.",
      "The clouds hang over the city like a cozy quilt.",
      "much of it is held in under the clouds"
     ],
     [
      "Over the desert, the sky is usually clear, with no clouds at all.",
      "The heat escapes up through the clear sky and out into space."
     ]
    ],
    "pickHint": "First a night in Baltimore, then a night somewhere else. Where?",
    "hint": "First comes a night at home. Find where the other night is, and how it is different.",
    "slot": "night",
    "fill": "compare",
    "kind": "structure: compare (no clue word)",
    "twin": {
     "text": "In the city, the streets are loud all night with cars and buses. On the farm, the only sound at night is the crickets.",
     "q": "How is this paragraph built?",
     "choices": [
      "Compare: what you hear after dark in two places",
      "Time order: what happens first and last at night",
      "Problem and solution: how to sleep near loud buses"
     ],
     "answer": "Compare: what you hear after dark in two places",
     "proof": [
      "In the city, the streets are loud all night with cars and buses.",
      "On the farm, the only sound at night is the crickets."
     ],
     "hint": "Two places are set side by side. What is different about them?",
     "proofAll": true,
     "partNote": "Yes, that is one side. Now find the other side."
    },
    "proofAll": true,
    "partNote": "Yes, that is one side. Now find the other side."
   }
  },
  {
   "type": "page",
   "pic": "/pics/dromedary-camel-standing.webp",
   "alt": "A camel with one hump standing on the sand in the desert.",
   "text": "The camel's hump is not a water tank. Many people think it is, but that is a mistake. The hump is really a big lump of fat. When food is hard to find, the camel's body uses the fat for energy. As the fat gets used up, the hump grows smaller. It can even flop over to one side! When the camel eats well again, the hump fills back up. Keeping its fat in one spot also helps the rest of the camel's body stay cooler.",
   "ask": {
    "q": "What plan is most of it built on?",
    "choices": [
     "Compare: a camel's hump and a water tank",
     "Time order: a camel's hump from morning to night",
     "Cause and effect: one change in the body leads to the next",
     "Problem and solution: how to fix a flopped hump"
    ],
    "answer": "Cause and effect: one change in the body leads to the next",
    "proof": [
     "As the fat gets used up, the hump grows smaller.",
     "When food is hard to find, the camel's body uses the fat for energy.",
     "When the camel eats well again, the hump fills back up."
    ],
    "pickHint": "But is only in one sentence. What do most of the sentences tell about?",
    "hint": "Skip the but sentence. What do the other sentences tell about the hump?",
    "kind": "clue-word trap: but, yet the part is cause and effect",
    "twin": {
     "text": "Many people think owls can turn their heads all the way around, but that is not true. An owl can turn its head most of the way. Its neck has extra bones that let it twist so far.",
     "q": "What plan is most of this part built on?",
     "choices": [
      "Compare: owls and people",
      "Time order: how an owl's neck grows over the years",
      "Cause and effect: the way its neck is built lets it turn far",
      "Problem and solution: how to stop an owl from turning its head"
     ],
     "answer": "Cause and effect: the way its neck is built lets it turn far",
     "proof": [
      "Its neck has extra bones that let it twist so far."
     ],
     "hint": "Skip the but sentence. What do the other sentences tell about?",
     "pic": "/pics/barn-owl.webp",
     "alt": "A barn owl with a round white face"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-dry-wadi-desert.webp",
   "alt": "A dry, sandy riverbed winds between bare desert hills.",
   "q": "How is the part about why the dry riverbed floods built? Say it with proof.",
   "answers": [
    {
     "t": "Cause and effect: one thing leads to the next",
     "ok": true
    },
    {
     "t": "Compare: a wash and a wadi",
     "why": "Those are two names for one thing."
    },
    {
     "t": "Time order: a hike from start to end",
     "why": "No hike is told step by step."
    }
   ],
   "proofs": [
    {
     "t": "But when a storm comes, water from miles around pours into the same low path.",
     "ok": true,
     "why": "The storm makes the water pour into the path, so the dry path floods. One thing causes the next."
    },
    {
     "t": "In America, these riverbeds are called washes.",
     "why": "That only gives a name."
    },
    {
     "t": "Never camp or rest in a dry riverbed, even if it looks calm.",
     "why": "That is a safety rule, from another part."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Every blueprint found!",
   "stamp": "Built!",
   "button": "A new article ▶",
   "pic": "/pics/read-comp-shabbos-camels.webp",
   "alt": "At the Shabbos table a boy shapes a hump with his hands beside a picture book of camels."
  },
  {
   "type": "case",
   "title": "New article: Built for the Desert",
   "pic": "/pics/camel-head-closeup.webp",
   "alt": "The head of a camel, close up, with long eyelashes.",
   "unseen": true,
   "text": "Walk across soft sand, and your feet sink with every step. Each step takes extra work. A camel's foot has two toes and a wide, thick pad underneath. When the camel steps down, the pad spreads out flat, like a snowshoe. The pad is tough and leathery, so hot sand does not burn it. A camel can walk on sand all day and hardly sink at all.",
   "asks": [
    {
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
    },
    {
     "q": "What is the solution, in the camel's body?",
     "choices": [
      "Long legs that step over the sand",
      "Two toes that dig into the sand",
      "A broad, thick pad under each foot"
     ],
     "answer": "A broad, thick pad under each foot",
     "proof": [
      "When the camel steps down, the pad spreads out flat, like a snowshoe.",
      "A camel's foot has two toes and a wide, thick pad underneath."
     ],
     "pickHint": "Which part of the foot does the work?",
     "hint": "Which part of the foot changes shape as the camel walks?",
     "slot": "fix",
     "label": "Fix:",
     "icon": "what",
     "kind": "solution detail",
     "twin": {
      "text": "A duck paddles across the pond with its feet. Each foot has skin between the toes. When the duck pushes back, the skin opens wide, like a fan.",
      "q": "What helps the duck push through the water?",
      "choices": [
       "Feet that spread out to push more water",
       "Toes that grip the bottom of the pond",
       "A long neck that reaches down"
      ],
      "answer": "Feet that spread out to push more water",
      "proof": [
       "When the duck pushes back, the skin opens wide, like a fan."
      ],
      "hint": "Which part of the foot changes shape as the duck paddles?",
      "pic": "/pics/mallard-duck-on-pond.webp",
      "alt": "A mallard duck with a green head on a pond"
     }
    }
   ],
   "more": [
    {
     "text": "In the far north, the snow is deep and soft, and most animals sink when they run. A snowshoe hare has very big back feet covered with thick fur. When the hare hops, its wide feet spread out on top of the snow, like snowshoes. The fur also keeps its feet warm. A snowshoe hare can race across deep snow and hardly sink at all.",
     "pic": "/pics/snowshoe-hare-winter.webp",
     "alt": "A snowshoe hare sitting outside in winter.",
     "asks": [
      {
       "q": "How is this paragraph built?",
       "choices": [
        "Problem and solution: deep snow, and the hare's feet",
        "Time order: a hare's day in the snow from morning to night",
        "Compare: a hare's feet and a snowshoe"
       ],
       "answer": "Problem and solution: deep snow, and the hare's feet",
       "proof": [
        [
         "In the far north, the snow is deep and soft, and most animals sink when they run."
        ],
        [
         "A snowshoe hare has very big back feet covered with thick fur.",
         "its wide feet spread out on top of the snow, like snowshoes.",
         "A snowshoe hare can race across deep snow and hardly sink at all."
        ]
       ],
       "pickHint": "Something is hard here. What is it, and what helps?",
       "hint": "First find what is hard about deep snow. Then find what the hare has for it.",
       "partNote": "Yes, that is the problem. Now find the fix.",
       "slot": "plan",
       "icon": "where",
       "label": "Plan:",
       "kind": "structure: problem and solution",
       "proofAll": true
      },
      {
       "q": "What is the solution, in the hare's body?",
       "choices": [
        "Long ears that hear danger coming",
        "Short legs that stay low on the snow",
        "Big, furry back feet that spread out"
       ],
       "answer": "Big, furry back feet that spread out",
       "proof": [
        "When the hare hops, its wide feet spread out on top of the snow, like snowshoes.",
        "A snowshoe hare has very big back feet covered with thick fur."
       ],
       "pickHint": "Which part of the body does the work?",
       "hint": "Which part of the hare spreads out on the snow?",
       "slot": "fix",
       "icon": "what",
       "label": "Fix:",
       "kind": "solution detail"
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
   "title": "Last article. You do it alone!",
   "pic": "/pics/cactus-sharp-spines-closeup.webp",
   "alt": "A round cactus covered with long, sharp spines, up close.",
   "picAfter": true,
   "unseen": true,
   "text": "A cactus has spines instead of leaves. Big, flat leaves lose a lot of water into the air. Thin, sharp spines lose very little. The spines also keep hungry and thirsty animals from biting into the juicy stem. When many spines grow close together, they even make a bit of shade for the cactus. Since the cactus has no regular leaves, its green stem does the job of making food from sunlight.",
   "asks": [
    {
     "q": "How are the first three sentences built?",
     "choices": [
      "Cause and effect: the cactus has no leaves, so its stem makes food",
      "Compare: spines and leaves",
      "Problem and solution: animals bite the cactus, and spines protect it"
     ],
     "answer": "Compare: spines and leaves",
     "proof": [
      "Big, flat leaves lose a lot of water into the air.",
      "Thin, sharp spines lose very little.",
      "A cactus has spines instead of leaves."
     ],
     "slot": "plan",
     "label": "Plan:",
     "icon": "glass",
     "kind": "structure: compare"
    },
    {
     "q": "Which clue word in the first sentence shows the plan? Tap it.",
     "answer": "instead",
     "slot": "clue",
     "label": "Clue:",
     "icon": "what",
     "kind": "clue word"
    },
    {
     "q": "Besides saving water, how do the spines help?",
     "choices": [
      "They catch the rain and save it for later.",
      "They help it grow taller.",
      "They protect it from being eaten."
     ],
     "answer": "They protect it from being eaten.",
     "proof": [
      "The spines also keep hungry and thirsty animals from biting into the juicy stem."
     ],
     "slot": "also",
     "label": "Also:",
     "icon": "where",
     "kind": "detail"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can see how an article is built!",
   "pic": "/pics/core-c45-u41-opener.webp",
   "alt": "The boys of the crew work like detectives in a classroom office: one reads with a magnifying glass, one writes, one pins a map to the wall."
  }
 ],
 "next": [
  {
   "text": "Matzah for Pesach must be made fast. First, the baker pours cold water into the flour. Next, he mixes it into a stiff dough and rolls it flat. Then he pokes rows of little holes in it, so it will not puff up. Finally, it goes into a very hot oven. From the first drop of water until the oven, the whole job must take less than eighteen minutes.",
   "pic": "/pics/bowl-of-flour.webp",
   "alt": "A metal bowl full of flour.",
   "asks": [
    {
     "q": "How is this article built?",
     "choices": [
      "Time order: the steps from flour to oven",
      "Cause and effect: why the dough must be made so fast",
      "Problem and solution: dough that puffs up, and holes that stop it"
     ],
     "answer": "Time order: the steps from flour to oven",
     "proof": [
      "First,",
      "Next,",
      "Finally,",
      "Then he pokes"
     ],
     "slot": "plan",
     "label": "Plan:",
     "icon": "when"
    },
    {
     "q": "One sentence says why the baker pokes holes. What plan is that sentence built on?",
     "choices": [
      "Cause and effect: the baker does this to stop something",
      "Time order: the steps from flour to oven",
      "Compare: dough with holes and dough without"
     ],
     "answer": "Cause and effect: the baker does this to stop something",
     "proof": [
      "Then he pokes rows of little holes in it, so it will not puff up."
     ],
     "slot": "why",
     "label": "Why:",
     "icon": "what"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0025",
   "text": "I had not slept all night. The ranger let me stand behind her and watch the screen. At first it was all gray. Then the fog thinned, and I saw it: a long white line with two short lines at one end. An arrow! Two tiny people jumped up and down next to it. I wondered if they were cold. I wondered if they were scared. I could not tell from up there. But I knew one thing for sure: those were my friends.",
   "pic": "/pics/core-c45-cast-dovid.webp",
   "alt": "Dovid Lerner, a boy in a kippah, standing and smiling.",
   "ask": {
    "q": "Who is telling this?",
    "choices": [
     "Dovid: first person",
     "An outside teller: third person",
     "The ranger: third person"
    ],
    "answer": "Dovid: first person",
    "proof": [
     "I had not slept all night",
     "those were my friends",
     "The ranger let me stand behind her",
     "I saw it",
     "I wondered if they were cold.",
     "I wondered if they were scared.",
     "I could not tell from up there.",
     "But I knew one thing for sure"
    ],
    "pickHint": "Who stands behind the ranger? Who says I?",
    "hint": "Find a line where the teller says I or my.",
    "slot": "teller",
    "label": "Teller?",
    "icon": "who",
    "kind": "first person",
    "twin": {
     "text": "I held the flashlight while Zeidy fixed the sink. My arm got tired, but I did not drop it. Zeidy winked at me when the drip stopped.",
     "q": "Who is telling this?",
     "choices": [
      "The boy with the flashlight: first person",
      "An outside teller: third person",
      "Zeidy, who fixed the sink: first person"
     ],
     "answer": "The boy with the flashlight: first person",
     "proof": [
      "I held the flashlight while Zeidy fixed the sink.",
      "My arm got tired, but I did not drop it.",
      "Zeidy winked at me when the drip stopped."
     ],
     "hint": "Find the words the teller uses about himself. Then ask who is holding the light."
    }
   }
  },
  {
   "from": "T-0018",
   "text": "Rabbi Feldman gave each table fifty paper cups. \"The tallest tower wins,\" he said.\n\nShmuel's tower fell at ten cups. He started again from the bottom. It fell at twenty. Most boys gave up and went to get a drink. Shmuel started again from the bottom, slower this time.\n\nAt the last cup, his hand shook. The whole class held its breath. The tower stood.\n\nShmuel looked around. Moshe's table had only a pile of cups. \"Come,\" said Shmuel. \"I'll show you how I do the bottom.\"",
   "pic": "/pics/read-comp-cup-tower.webp",
   "alt": "In a classroom a boy carefully adds the top paper cup to a tall tower of cups; his classmates watch, amazed.",
   "ask": {
    "q": "What does Shmuel do each time his tower falls?",
    "choices": [
     "He builds it up once more",
     "He gives up and gets a drink like most boys",
     "He stops at twenty cups"
    ],
    "answer": "He builds it up once more",
    "proof": [
     "He started again from the bottom.",
     "Shmuel started again from the bottom, slower this time."
    ],
    "pickHint": "Read what Shmuel does after it falls. What do most boys do?",
    "hint": "Find what Shmuel does after the tower falls.",
    "slot": "does",
    "label": "Does",
    "icon": "what",
    "twin": {
     "text": "Avi's kite crashed in the wind. He fixed the stick and ran again. It crashed again. He tied the string tighter and tried once more.",
     "q": "What does Avi do each time his kite crashes?",
     "choices": [
      "He mends it and keeps going",
      "He gives up and goes home",
      "He asks for a new kite"
     ],
     "answer": "He mends it and keeps going",
     "proof": [
      "He fixed the stick and ran again.",
      "He tied the string tighter and tried once more."
     ],
     "hint": "Find what Avi does right after each crash."
    }
   }
  },
  {
   "from": "T-0011",
   "text": "Ezra wanted to build the sukkah lantern all by himself. “Do you want me to hold the sides?” asked his big brother Pinchas. “No, thank you,” said Ezra. “I can do it alone.”\n\nEvery time he taped one corner, another corner fell down. After an hour, the lantern was still flat.\n\nFinally, Ezra went outside. “Pinchas, can you hold the corners while I tape them?”\n\nWith four hands instead of two, the lantern stood up in five minutes. “Next year,” said Ezra, “let's build two.”",
   "pic": "/pics/core-c45-p-sukkah.webp",
   "alt": "At night, a boy holds up a white sukkah wall while a man fixes the frame on a ladder. A lantern stands on the table.",
   "ask": {
    "q": "What goes wrong for Ezra?",
    "choices": [
     "Pinchas will not let him help with the lantern",
     "On his own, it keeps falling apart",
     "He has no paper or tape"
    ],
    "answer": "On his own, it keeps falling apart",
    "proof": [
     "another corner fell down",
     "the lantern was still flat"
    ],
    "pickHint": "Read what happens every time he tapes a corner.",
    "hint": "Find what happens to the corners, or how the lantern looks after an hour.",
    "slot": "prob",
    "label": "Problem",
    "icon": "what",
    "twin": {
     "text": "Shimon tried to carry the long table by himself. One end bumped the wall. The other end scraped the floor. After ten minutes, the table was still in the hall.",
     "q": "What goes wrong for Shimon?",
     "choices": [
      "By himself, he cannot get it moved",
      "Someone took his table away",
      "The table is too short for the room"
     ],
     "answer": "By himself, he cannot get it moved",
     "proof": [
      "One end bumped the wall.",
      "The other end scraped the floor.",
      "After ten minutes, the table was still in the hall."
     ],
     "hint": "Read what happens to each end of the table, and where it is at the end."
    }
   }
  }
 ]
}));
