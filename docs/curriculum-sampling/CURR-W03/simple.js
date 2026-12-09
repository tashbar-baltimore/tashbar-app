/* Sweep 2 (HoS 2026-12-09: "it got confusing halfway ... simplify").
   One question for the whole lesson (Q). Together = the same 3 steps as Watch me, on one new text, one step at a time.
   On your own and Show = the same question, the same move, only the text changes. No twist questions. */
function P(id,o){Object.assign(LESSONS.find(l=>l.id===id),o);}

P('g2-retell',{Q:'Put the story in order.',
 together:{pic:'g2-camp-c2p1',text:['Pickle the turtle was missing.','The boys looked under the bed.','They looked in the tub.','At last they found him in Abba’s slipper!'],steps:[
  {q:'What happened at the very start?',k:'choice',opts:[['Pickle was missing.',true],['They found him in a slipper.','That is the end.'],['They looked in the tub.','That came later.']],a:'Pickle was missing.',hl:[0]},
  {q:'What did they do next?',k:'choice',opts:[['They looked under the bed, then in the tub.',true],['They found Pickle.','That is the very end.'],['They went to sleep.','That is not in the story.']],a:'They looked under the bed, then in the tub.',hl:[1,2]},
  {q:'How did it end?',k:'choice',opts:[['They found Pickle in Abba’s slipper.',true],['Pickle was missing.','That is how it started.'],['They looked under the bed.','That is in the middle.']],a:'They found Pickle in a slipper.',hl:[3]}]},
 own:[
  {k:'order',steps:['Abba buys the challah.','Ima lights the candles.','Abba makes Kiddush.','Everyone eats the challah.'],text:'Before Shabbos, Abba buys the challah. Ima lights the candles. Then Abba makes Kiddush, and everyone eats the challah.',walk:['What comes first? Buying the challah.','Shabbos starts with candles.','Kiddush, and then we eat.']},
  {k:'order',text:'It snowed all night. In the morning, the boys ran outside. They rolled three big balls of snow. They put a hat on top. The sun came out, and the snowman began to melt.',steps:['It snowed all night.','The boys ran outside.','They rolled three snowballs.','They put a hat on top.','The snowman began to melt.'],walk:['At night: snow.','In the morning: they ran out and rolled snow.','The end: the sun melted it.']},
  {k:'order',text:'Avi lost his kippah at the park. He looked on the slide. He looked by the swings. A boy ran over holding it up. Avi said, “Thank you!”',steps:['Avi lost his kippah.','He looked on the slide.','He looked by the swings.','A boy brought it back.','Avi said thank you.'],walk:['The problem comes first: the lost kippah.','Then he looks: slide, swings.','Then the fix, and last, “Thank you!”']}],
 show:[
  {k:'order',text:'Yaakov planted a seed in a cup. He gave it water every day. A tiny green sprout came up. Soon it grew a big yellow flower.',steps:['Yaakov planted a seed.','He gave it water.','A sprout came up.','It grew a flower.'],walk:['First the seed.','Then water.','Then a sprout, then a flower.']},
  {k:'order',text:'The bus was late. Dovi waited and waited. Then it started to rain. Just then, the bus came around the corner!',steps:['The bus was late.','Dovi waited.','It started to rain.','The bus came.'],walk:['The problem: the bus was late.','He waited, then rain.','Last, the bus came.']},
  {k:'build',make:true,pic:'g2-camp-c2p4',q:'Now tell the tent story in order. Tap the pieces.',slots:['First','Next','Then','Last'],tiles:[['they set up a tent.',0],['the tent fell on Eli.',1],['Dov’s Abba helped.',2],['they ate cupcakes inside.',3],['they went to school.',-1,'That was not in the story.']],why:'You told the whole story in order!'}]});

P('g2-adj',{Q:'Tap the describing word.',
 start:{warm:{k:'choice',q:'Which one helps you <b>see</b> it?',opts:[['a tiny, wet puppy',true],['a puppy','You can’t tell what it looks like.']],why:'“Tiny” and “wet” tell what it is like.'},
  tryit:{k:'tap',pic:'g2-bear-c2p1',text:['A','furry','shape','climbed','the','stairs.'],ok:[1],nomsg:'Does that word tell what the shape is like?',why:'“Furry” tells what the shape is like.'}},
 together:{text:['The','cold','snow','fell','on','the','roof.'],steps:[
  {q:'What thing is it telling about?',k:'choice',opts:[['the snow',true],['fell','“Fell” is what it did.'],['on','“On” is a little word. What thing do you see?']],a:'The snow.'},
  {q:'What is the snow like? Tap that word.',k:'tap',ok:[1],nomsg:'Ask: what kind of snow?',a:'Cold.',hl:[1]},
  {q:'Does “cold” help you see or feel the snow?',k:'choice',opts:[['Yes. I can feel how cold it is.',true],['No.','Read it with and without “cold”. Which one paints a picture?']],a:'Yes. “Cold” is a describing word.'}]},
 own:[
  {k:'tap',text:['Shmuli','ate','a','red','apple.'],ok:[3],nomsg:'What kind of apple?',why:'“Red” tells what the apple is like.'},
  {k:'tap',text:['The','loud','bus','came','down','the','street.'],ok:[1],nomsg:'What kind of bus?',why:'“Loud” tells what the bus is like.'},
  {k:'tap',text:['A','tiny','gray','mouse','ran','away.'],ok:[1,2],nomsg:'What kind of mouse?',why:'“Tiny” and “gray” both describe the mouse.'}],
 show:[
  {k:'tap',text:['A','soft','blanket','was','on','the','bed.'],ok:[1],nomsg:'What kind of blanket?',why:'Soft.'},
  {k:'tap',text:['The','shaggy','dog','barked.'],ok:[1],nomsg:'What kind of dog?',why:'Shaggy.'},
  {k:'write',make:true,pic:'g2-camp-c2p3',q:'Now you write one. Tell about the tent with <b>two</b> describing words.',frame:'The ___ ___ tent …',ph:'The glowing, cozy tent …',checks:[['It tells about the tent','tent'],['It has two describing words','\\b(big|little|small|tiny|cozy|warm|glowing|orange|bright|soft|happy|fun|dark|round|green|yellow|red|blue|tall|cool|nice|great|light|snug|wide)\\b[\\s\\S]*\\b(big|little|small|tiny|cozy|warm|glowing|orange|bright|soft|happy|fun|dark|round|green|yellow|red|blue|tall|cool|nice|great|light|snug|wide)\\b'],['It ends with a period','[.!]\\s*$']],model:'The cozy, glowing tent kept the boys warm.'}]});

P('g2-time',{Q:'What time is it?',
 together:{vis:clock(7,10),steps:[
  {q:'Find the short hand. What hour is it?',k:'choice',opts:[['7',true],['2','That is where the long hand points.'],['10','Look at the short hand.']],a:'7.'},
  {q:'The long hand is on 2. Count by 5s: 5, 10 … How many minutes?',k:'choice',opts:[['10',true],['2','Each number means 5 minutes. Count by 5s.'],['20','Count again: 5, 10.']],a:'10 minutes.'},
  {q:'So what time is it?',k:'choice',opts:[['7:10',true],['2:35','The short hand is the hour.'],['10:07','Say the hour first.']],a:'7:10.'}]},
 own:[
  {k:'choice',vis:clock(2,20),opts:[['2:20',true],['4:10','You switched the hands.'],['2:04','Each number means 5 minutes.']],walk:['Short hand: 2.','Long hand on 4: 5, 10, 15, 20.']},
  {k:'choice',vis:clock(9,45),opts:[['9:45',true],['10:45','The short hand has not reached 10 yet.'],['9:09','The long hand on 9 means 45 minutes.']],walk:['The short hand is still before 10, so it is 9.','Long hand on 9: 9 fives = 45.']},
  {k:'choice',vis:clock(11,55),opts:[['11:55',true],['12:55','The short hand has not reached 12 yet.'],['11:11','The long hand on 11 means 55 minutes.']],walk:['Hour: still 11.','Long hand on 11: 55.']}],
 show:[
  {k:'choice',vis:clock(6,15),opts:[['6:15',true],['3:30','You switched the hands.'],['6:03','The long hand on 3 means 15 minutes.']]},
  {k:'choice',vis:clock(8,50),opts:[['8:50',true],['9:50','The short hand has not reached 9 yet.'],['8:10','The long hand on 10 means 50 minutes.']]},
  {k:'build',make:true,vis:clock(10,35),q:'Now build the time on this clock.',slots:['hour',':','minutes'],tiles:[['10',0],[':',1],['35',2],['7',-1,'Count by 5s to the long hand.'],['11',-1,'The short hand has not reached 11 yet.']],why:'10:35!'}]});

P('g3-main',{Q:'What is this mostly about?',
 together:{pic:'core-c45-p-owls',text:['A barn owl hunts at night.','It can hear a mouse moving under the snow.','Soft feathers let it fly without a sound.','Its big eyes see in the dark.'],steps:[
  {q:'Who or what is it about?',k:'choice',opts:[['a barn owl',true],['a mouse','The mouse is in one sentence. Who is in every sentence?'],['snow','Snow is in one sentence.']],a:'A barn owl.'},
  {q:'What do most sentences tell about the owl?',k:'choice',opts:[['how it hunts at night',true],['what color it is','No sentence tells its color.'],['where it sleeps','No sentence tells that.']],a:'How it hunts at night: ears, feathers, eyes.',hl:[1,2,3]},
  {q:'So what is it mostly about?',k:'choice',opts:[['How a barn owl hunts at night',true],['Owls have big eyes','That is one detail.'],['Mice under the snow','That is one detail.']],a:'How a barn owl hunts at night.',hl:[0]}]},
 own:[
  {k:'choice',pic:'emperor-penguins-group',text:'Emperor penguins live in the coldest place on Earth. They huddle close together. Thick fat under their skin keeps heat in. Their feathers lock out the wind.',opts:[['How penguins live in the cold',true],['Penguin feathers','That is one detail.'],['The coldest place','It is about the penguins.']]},
  {k:'choice',text:'Our class planted a garden. First we dug the dirt. Then we planted tomato seeds. We watered them every day.',opts:[['How our class planted a garden',true],['Digging dirt','That is one step.'],['Tomatoes','That is one detail.']]},
  {k:'choice',pic:'monarch-butterfly',text:'Monarch butterflies fly a very long way. Each fall they fly south to Mexico. Some fly 3,000 miles. In spring, they head north again.',opts:[['Monarchs fly a very long way.',true],['Some fly 3,000 miles.','That is one detail.'],['Mexico','That is one place in the text.']]}],
 show:[
  {k:'choice',text:'Beavers are great builders. They cut down trees with their sharp teeth. They pile up sticks and mud to block a stream. They build a home with a door under the water.',opts:[['Beavers are great builders.',true],['Beavers have sharp teeth.','That is one detail.'],['Streams','The text is about beavers.']]},
  {k:'choice',text:'Camels are made for the desert. Their wide feet do not sink in the sand. Long eyelashes keep sand out of their eyes. They can go many days without water.',opts:[['Camels are made for the desert.',true],['Camels have long eyelashes.','That is one detail.'],['Sand','The text is about camels.']]},
  {k:'build',make:true,text:'The shul kitchen is busy before Shabbos. Men set up the urn for hot water. Boys fill bowls with pretzels. Someone wipes every table.',q:'Now build your answer.',slots:['This is mostly about','One detail is'],tiles:[['how busy the shul kitchen is',0],['boys fill bowls with pretzels',1],['pretzels',-1,'Too small. What is the whole thing about?'],['Shabbos is long',-1,'The text never says that.']],why:'The big point, plus a detail that shows it.'}]});

P('g3-cause',{Q:'Why did it happen?',
 together:{text:['Dovi forgot his lunch at home.','At noon his stomach growled.','His friend shared half a sandwich.'],steps:[
  {q:'What happened?',k:'choice',opts:[['Dovi’s stomach growled.',true],['It was noon.','That is when, not what.'],['His friend shared.','That came after.']],a:'His stomach growled.',hl:[1]},
  {q:'Look back. Why did it growl?',k:'choice',opts:[['He forgot his lunch.',true],['His friend shared.','That came after. It fixed the problem.'],['It was a sandwich.','Look earlier in the story.']],a:'He forgot his lunch.',hl:[0]},
  {q:'Say it with “because”. Which one makes sense?',k:'choice',opts:[['His stomach growled because he forgot his lunch.',true],['He forgot his lunch because his stomach growled.','That is backwards. Which came first?']],a:'His stomach growled because he forgot his lunch.'}]},
 own:[
  {k:'choice',q:'Why were there puddles?',text:'It rained all night. In the morning, the street was full of puddles.',opts:[['It rained all night.',true],['It was morning.','Morning does not make puddles.'],['The street was full.','That is what happened. Why?']]},
  {k:'choice',q:'Why did the new bridge hold a full bucket?',pic:'g4-bridge-c9',text:'The boys added sticks in triangles. The new bridge held a full bucket of sand.',opts:[['The boys added triangles.',true],['There was sand.','The sand was there both times.'],['It was new.','What did the boys change?']]},
  {k:'choice',q:'Why did the plant die?',text:'Shmuli went to camp for two weeks. Nobody watered his plant. When he came home, it was brown and dry.',opts:[['Nobody watered it.',true],['Shmuli came home.','That is when he saw it.'],['It was brown.','That is what happened. Why?']]}],
 show:[
  {k:'choice',q:'Why did the branch fall?',text:'The wind blew hard all night. In the morning a big branch was lying on the car.',opts:[['The wind blew hard.',true],['There was a car.','The car did not make it fall.'],['It was morning.','That is when they saw it.']]},
  {k:'choice',q:'Why did Yehuda read with no mistakes?',text:'Yehuda practiced his leining every night. On Shabbos he read without one mistake.',opts:[['He practiced every night.',true],['It was Shabbos.','That is when, not why.'],['His Zaidy smiled.','That came after.']]},
  {k:'write',make:true,pic:'g4-bridge-c4',text:'The boys put too much sand in the bucket. The craft-stick bridge snapped!',q:'Now you write it. Why did the bridge break? Use “because”.',frame:'The bridge broke because ___.',ph:'The bridge broke because …',checks:[['It tells what happened','broke|snap|fell|crack'],['It uses “because”','because'],['It gives the reason','sand|heavy|weight|much|bucket']],model:'The bridge broke because there was too much sand in the bucket.'}]});

P('g3-mult',{Q:'How many in all?',
 together:{vis:groups(3,4,'🍩'),steps:[
  {q:'How many groups?',k:'choice',opts:[['3',true],['4','That is how many in each plate. Count the plates.'],['12','That is all of them. Count the plates.']],a:'3 plates.'},
  {q:'How many in each group?',k:'choice',opts:[['4',true],['3','That is the plates. Count one plate.'],['7','Count just one plate.']],a:'4 in each.'},
  {q:'Groups × in each = ?',k:'choice',opts:[['3 × 4 = 12',true],['3 + 4 = 7','We have 3 groups of 4. That is ×.'],['3 × 4 = 7','Count by 4s: 4, 8, 12.']],a:'3 × 4 = 12.'}]},
 own:[
  {k:'choice',vis:groups(6,2,'🧦'),opts:[['12',true],['8','That is 6 + 2.'],['62','Count them.']],walk:['6 groups.','2 in each.','6 × 2 = 12.']},
  {k:'choice',vis:array(3,5,'🪑'),opts:[['15',true],['8','That is 3 + 5.'],['35','Count by 5s: 5, 10, 15.']],walk:['3 rows.','5 in each row.','3 × 5 = 15.']},
  {k:'choice',vis:groups(5,4,'🍪'),opts:[['20',true],['9','That is 5 + 4.'],['16','Count by 4s five times: 4, 8, 12, 16, 20.']],walk:['5 plates.','4 on each.','5 × 4 = 20.']}],
 show:[
  {k:'choice',vis:groups(2,5,'🍓'),opts:[['10',true],['7','That is 2 + 5.'],['25','There are 2 groups, not 5.']]},
  {k:'choice',vis:array(4,4,'🪑'),opts:[['16',true],['8','That is 4 + 4.'],['12','Count by 4s: 4, 8, 12, 16.']]},
  {k:'build',make:true,vis:groups(4,5,'🍪'),q:'Now build the number sentence.',slots:['groups','×','in each','=','in all'],tiles:[['4',0],['×',1],['5',2],['=',3],['20',4],['9',-1,'9 is 4 + 5. We multiply.'],['+',-1,'Equal groups means ×.']],why:'4 × 5 = 20!'}]});

P('g4-trait',{Q:'What is he like?',
 together:{pic:'g7-lit-bus-wallet',text:['Moshe saw a wallet on the bus seat.','He looked inside and saw a name.','He got off at the next stop and walked it to the man’s house.'],steps:[
  {q:'What did Moshe do? Tap it.',k:'tap',ok:[2],no:{0:'Seeing is not a choice. What did he decide to do?',1:'Good step. What did he do in the end?'},a:'He walked the wallet to the man’s house.',hl:[2]},
  {q:'What kind of person does that?',k:'choice',opts:[['honest',true],['lucky','Finding it was luck. Bringing it back was a choice.'],['tired','Nothing shows that.']],a:'Honest.'},
  {q:'Put it together.',k:'choice',opts:[['Moshe is honest because he brought the wallet back.',true],['Moshe is lucky because he found a wallet.','Finding is luck. What did he <i>choose</i>?'],['Moshe is honest because he rode the bus.','Riding a bus does not prove honest.']],a:'Moshe is honest because he brought the wallet back.'}]},
 own:[
  {k:'choice',pic:'core-c45-p-snow',text:'At 5 in the morning, Abba was already outside shoveling. He cleared the whole walk so Zaidy would not slip on his way to shul.',opts:[['caring',true],['cold','That is a feeling, and it is about the weather.'],['sleepy','What did he do, and for whom?']],walk:['He shoveled at 5 a.m.','He did it so Zaidy would not slip.','That is caring.']},
  {k:'choice',text:'Yossi broke the vase while playing ball. Nobody saw. He wrote a note, put it on the kitchen table, and waited for Ima.',opts:[['honest',true],['scared','Maybe for a minute. What did he choose to do?'],['careless','Breaking it was an accident. What did he do after?']],walk:['Nobody saw.','He still told Ima.','That is honest.']},
  {k:'choice',text:'Every morning before school, Avi checks his bag twice: seforim, lunch, pencil case. He has never forgotten anything.',opts:[['careful',true],['nervous','Nothing shows he is worried.'],['slow','Checking twice is careful.']],walk:['He checks twice, every day.','He never forgets.','That is careful.']}],
 show:[
  {k:'choice',text:'Shimmy saw a first grader crying by the gate. He knelt down, tied the boy’s shoe, and walked him to his class.',opts:[['kind',true],['sad','The first grader was sad, not Shimmy.'],['late','The story does not say that.']]},
  {k:'choice',text:'Dovid lost the spelling bee in the first round. He clapped for the winner and said, “Next year I’ll study more.”',opts:[['a good sport',true],['angry','Did he act angry?'],['smart','We don’t know that.']]},
  {k:'build',make:true,pic:'g7-lit-polio-line',text:'The line for the polio shot was long. Eli was scared of needles. When his little brother started to cry, Eli held his hand and said, “Watch me go first.”',q:'Now build your answer about Eli.',slots:['He is','because'],tiles:[['brave',0],['he went first so his brother would not be scared',1],['scared',-1,'That is a feeling. What did he <i>do</i>?'],['the line was long',-1,'That is not something Eli did.']],why:'A trait, and what he did that proves it.'}]});

P('g4-mainhidden',{Q:'What is the main idea?',
 together:{pic:'emperor-penguins-group',text:['Emperor penguins stand in a huddle all winter.','The ones on the outside slowly move in.','The ones in the middle move out.','That way no penguin freezes.'],steps:[
  {q:'What is it about?',k:'choice',opts:[['emperor penguins',true],['winter','Winter is when. Who is it about?'],['ice','Ice is not in the text.']],a:'Emperor penguins.'},
  {q:'What do the details say about them?',k:'choice',opts:[['They take turns moving in and out.',true],['They are black and white.','The text never says that.'],['They eat fish.','The text never says that.']],a:'They take turns moving in and out.',hl:[1,2]},
  {q:'One sentence that covers every detail:',k:'choice',opts:[['Penguins take turns to keep everyone warm.',true],['Penguins stand in a huddle.','Too small. It leaves out the turns.'],['Animals live in cold places.','Too big. It is only about penguins.']],a:'Penguins take turns to keep everyone warm.',hl:[3]}]},
 own:[
  {k:'choice',pic:'monarch-butterfly',text:'A monarch butterfly weighs less than a paper clip. Yet each fall it flies up to 3,000 miles. It finds the same forest in Mexico that it has never seen.',opts:[['A tiny monarch makes an amazing trip.',true],['Monarchs are light.','Too small.'],['Mexico has forests.','That is not the point.']]},
  {k:'choice',pic:'core-c45-p-hunters',text:'Hurricane hunters fly right into the storm. Their plane shakes in winds of 150 miles an hour. They drop tools that measure the wind. Their numbers warn whole towns to leave in time.',opts:[['Hurricane hunters do dangerous work to keep people safe.',true],['The plane shakes.','Too small.'],['Weather can be bad.','Too big.']]},
  {k:'choice',text:'Long ago a sofer used a feather quill. He made his own ink. He wrote on parchment from a kosher animal. One Sefer Torah took him about a year.',opts:[['Writing a Sefer Torah takes great care and work.',true],['A sofer used a quill.','Too small.'],['Books are important.','Too big.']]}],
 show:[
  {k:'choice',text:'Camels can drink 30 gallons of water at once. They store fat in their humps for food. Their thick fur keeps out the hot sun.',opts:[['Camels are built to live in the desert.',true],['Camels drink a lot.','Too small.'],['Deserts are hot.','It is about camels.']]},
  {k:'choice',text:'At the chesed sale, boys sold blankets they knitted. Others sold cookies. A third grade sold drawings. By the end they had $900 for families in need.',opts:[['Everyone helped raise money for families in need.',true],['Boys knitted blankets.','Too small.'],['Cookies are good.','Not the point.']]},
  {k:'write',make:true,pic:'erie-canal-calm-water',text:'Before the canal, towns along the route were tiny. After it opened, stores, mills and docks sprang up. Buffalo grew from 2,000 people to 18,000.',q:'Now write the main idea in your own sentence.',frame:'The main idea is ___.',ph:'The main idea is …',checks:[['It names the canal or the towns','canal|town|buffalo|cit'],['It tells they grew','gr[eo]w|bigger|larger|more people|boom']],model:'The main idea is that the canal made the towns grow.'}]});

P('g4-simile',{Q:'What does it really mean?',
 together:{text:['After the long hike, Avi was as hungry as a bear.'],steps:[
  {q:'Which two things are compared?',k:'choice',opts:[['Avi and a bear',true],['the hike and a bear','What was hungry?'],['Avi and the hike','A hike is not compared to anything.']],a:'Avi and a bear.'},
  {q:'How are they alike?',k:'choice',opts:[['Both are very hungry.',true],['Both have fur.','Boys don’t have fur!'],['Both live in the woods.','Avi doesn’t live there.']],a:'Both are very hungry.'},
  {q:'So what does it really mean?',k:'choice',opts:[['Avi was very hungry.',true],['Avi looked like a bear.','It does not say how he looked.'],['Avi saw a bear.','There was no bear.']],a:'Avi was very hungry.'}]},
 own:[
  {k:'choice',text:'The classroom was a zoo before the rebbe came in.',opts:[['The class was wild and noisy.',true],['There were animals in class.','No real animals. It is a comparison.'],['The class went on a trip.','Nobody went anywhere.']],walk:['Classroom and zoo.','A zoo is loud and wild.','So the class was wild and noisy.']},
  {k:'choice',text:'The snow was a white blanket over the whole town.',opts:[['Snow covered everything.',true],['Someone put out a blanket.','No real blanket.'],['The snow was warm.','Think about what a blanket does: it covers.']],walk:['Snow and a blanket.','A blanket covers everything.','So the snow covered everything.']},
  {k:'choice',pic:'core-c45-p-hunters',text:'The plane bounced like a ping-pong ball in the storm.',opts:[['The plane was tossed around hard and fast.',true],['The plane was white and round.','It is about how it moved.'],['They played ping-pong.','No one played.']],walk:['Plane and ping-pong ball.','A ping-pong ball bounces fast.','So the plane was tossed around.']}],
 show:[
  {k:'choice',text:'Zaidy’s hands were as rough as sandpaper.',opts:[['His hands were very rough.',true],['He was holding sandpaper.','It is a comparison.'],['His hands were soft.','Sandpaper is not soft!']]},
  {k:'choice',text:'The library was as quiet as a mouse.',opts:[['The library was very quiet.',true],['There was a mouse in the library.','It is a comparison.'],['The library was small.','Think about what a mouse is known for.']]},
  {k:'build',make:true,text:'Dovi was a rocket off the starting line.',q:'Now build your answer.',slots:['It compares','to','It means'],tiles:[['Dovi',0],['a rocket',1],['Dovi started very fast',2],['Dovi built a rocket',-1,'No real rocket. What is a rocket known for?'],['the starting line',-1,'Which two things are compared?']],why:'Two things compared, and what it really means.'}]});

P('g4-frac',{Q:'Find the equal fraction.',
 together:{vis:bars([[1,3],[2,6]]),steps:[
  {q:'1/3 = ?/6. The bottom went from 3 to 6. Times what?',k:'choice',opts:[['× 2',true],['× 3','3 × 3 = 9, not 6.'],['+ 3','We multiply, we don’t add.']],a:'× 2.'},
  {q:'Do the same to the top: 1 × 2 = ?',k:'choice',opts:[['2',true],['1','Multiply the top too.'],['3','1 × 2 = 2.']],a:'2.'},
  {q:'So 1/3 = ?',k:'choice',opts:[['2/6',true],['1/6','Look at the bars: 1/6 is smaller.'],['3/6','3/6 is a half.']],a:'1/3 = 2/6. Same blue in the bars!'}]},
 own:[
  {k:'choice',q:'1/2 = ?/8',vis:bars([[1,2],[4,8]]),opts:[['4/8',true],['2/8','2/8 is a quarter.'],['1/8','Multiply the top too.']],walk:['2 → 8 is × 4.','1 × 4 = 4.','4/8.']},
  {k:'choice',q:'3/4 = ?/8',opts:[['6/8',true],['3/8','Multiply the top too.'],['4/8','4/8 is a half.']],walk:['4 → 8 is × 2.','3 × 2 = 6.','6/8.']},
  {k:'choice',q:'2/3 = ?/9',pic:'core-math-frac0405-today',opts:[['6/9',true],['2/9','Multiply the top too.'],['5/9','We multiply, we don’t add.']],walk:['3 → 9 is × 3.','2 × 3 = 6.','6/9.']}],
 show:[
  {k:'choice',q:'2/5 = ?/10',opts:[['4/10',true],['2/10','Multiply the top too.'],['7/10','We multiply, we don’t add.']]},
  {k:'choice',q:'3/4 = ?/12',vis:bars([[3,4],[9,12]]),opts:[['9/12',true],['3/12','Multiply the top too.'],['6/12','6/12 is a half.']]},
  {k:'build',make:true,vis:bars([[1,4],[2,8]]),q:'Now build the proof.',slots:['fraction','=','fraction','because'],tiles:[['1/4',0],['=',1],['2/8',2],['× 2 top and bottom',3],['+ 1 top and bottom',-1,'Adding does not keep it equal.'],['2/4',-1,'Look: the bar has 8 pieces.']],why:'You proved it!'}]});

P('g5-theme',{Q:'What is the story teaching?',
 together:{pic:'g3-clock-c6',text:['Naftali yelled at Chaim for losing the plan.','Avi walked out, and the club stopped meeting.','A week later Naftali found the plan in his own coat.','He went to Chaim’s house and said, “I was wrong. I’m sorry.”','The club met again that night.'],steps:[
  {q:'What problem did Naftali have?',k:'choice',opts:[['He blamed his friend, and the club fell apart.',true],['He lost his coat.','His coat was never lost.'],['It was raining.','The weather was not the problem.']],a:'He blamed his friend, and the club fell apart.',hl:[0,1]},
  {q:'What did he do to fix it?',k:'choice',opts:[['He said, “I was wrong. I’m sorry.”',true],['He found the plan.','Finding it was not enough. What did he do then?'],['He started a new club.','Read it again.']],a:'He said sorry.',hl:[3]},
  {q:'So what is the story teaching, for anyone?',k:'choice',opts:[['Saying “I was wrong” can fix a friendship.',true],['Always check your coat.','That is a tip, not a big lesson.'],['Naftali found the plan.','That is a fact from the story.']],a:'Saying “I was wrong” can fix a friendship.',hl:[4]}]},
 own:[
  {k:'choice',text:'Pinny was the slowest runner in class. Every morning he ran one more lap. By spring he finished third in the race.',opts:[['Steady practice helps you get better.',true],['Running is good exercise.','True, but is that what the story shows?'],['Pinny came in third.','That is a fact.']]},
  {k:'choice',text:'Yanky bragged that he would win the chess game easily. He did not study. Sruly, who practiced quietly, beat him in ten moves.',opts:[['Being too sure of yourself can make you fail.',true],['Chess is hard.','Not the lesson.'],['Sruly is good at chess.','A fact, not a lesson.']]},
  {k:'choice',text:'Meir found $20 on the floor of the store. He wanted a new ball. He gave the money to the owner. The next day a woman came looking for it, and she cried with thanks.',opts:[['Doing the right thing helps others.',true],['Stores have money on the floor.','Not the lesson.'],['Meir wanted a ball.','A fact.']]}],
 show:[
  {k:'choice',text:'Eli was scared to read the haftorah. He practiced in front of his brother, then his parents, then his rebbe. On Shabbos his voice shook a little, but he read every word.',opts:[['Being brave means doing it even when you are scared.',true],['Haftorah is long.','Not the lesson.'],['Eli has a brother.','A fact.']]},
  {k:'choice',text:'Mendy always finished first and laughed at slow boys. One day he rushed a test and got half wrong. Shloimy, slow and careful, got them all right.',opts:[['Fast is not always best; care matters.',true],['Tests are hard.','Not the lesson.'],['Shloimy is slow.','A fact.']]},
  {k:'write',make:true,pic:'g4-bridge-c5b',text:'Binyamin’s bridge snapped. He wanted to quit. He studied the break, added triangles, and built it again. It held twice the weight.',q:'Now you write it. What does the story teach? How do you know?',frame:'The story teaches that ___. I know because ___.',ph:'The story teaches that …',checks:[['A lesson for anyone','teach|learn|lesson|mistake|try again|give up|keep trying|better'],['It uses “because”','because'],['It says what happened','bridge|broke|snap|triangle|built|stronger|again']],model:'The story teaches that mistakes can help us do better. I know because Binyamin studied the break and built a stronger bridge.'}]});

P('g5-quote',{Q:'Tap the exact words that prove it.',
 together:{text:['A honeybee visits about 100 flowers on one trip.','It carries pollen home on its back legs.','A hive can make 50 pounds of honey in a summer.'],steps:[
  {q:'What am I proving?',k:'choice',opts:[['Bees work very hard.',true],['Bees are yellow.','The text never says that.'],['Honey is sweet.','The text never says that.']],a:'Bees work very hard.'},
  {q:'Tap the sentence that proves it best.',k:'tap',ok:[0,2],no:{1:'That tells how they carry pollen. Which sentence shows a LOT of work?'},a:'“A honeybee visits about 100 flowers on one trip.”'},
  {q:'Which is the right way to write it?',k:'choice',opts:[['The text says, “A honeybee visits about 100 flowers on one trip.”',true],['The text says bees go to lots of flowers.','Those are your words. Use the exact words.'],['The text says, A honeybee visits about 100 flowers on one trip.','Where are the quotation marks?']],a:'Exact words, inside “ ”.'}]},
 own:[
  {k:'tap',q:'Prove that owls hear very well. Tap the exact words.',pic:'core-c45-p-owls',text:['A barn owl’s face is shaped like a dish.','The dish sends sound to its ears.','An owl can hear a mouse’s heartbeat under a foot of snow.'],ok:[2],nomsg:'That is about its face. Which sentence shows how well it hears?'},
  {k:'tap',q:'Prove that Dovid is generous. Tap the exact words.',text:['Avrumi forgot to pack his poncho.','When the rain came, he shivered under a tree.','Dovid quietly handed him his own jacket.'],ok:[2],nomsg:'That is about Avrumi. Find what Dovid did.'},
  {k:'tap',q:'Prove that the penguins share. Tap the exact words.',text:['Emperor penguins huddle together all winter.','The birds on the outside slowly move to the middle.','Every penguin gets a turn to warm up.'],ok:[2],nomsg:'Which sentence shows sharing?'}],
 show:[
  {k:'tap',q:'Prove that digging the canal was a huge job. Tap the exact words.',text:['The Erie Canal was dug mostly by hand.','Workers used shovels and horses.','It took 8 years to dig 363 miles.'],ok:[2,0],nomsg:'That lists tools. Which shows how big the job was?'},
  {k:'tap',q:'Prove that the engine was winning at first. Tap the exact words.',pic:'core-c45-p-tomthumb',text:['In 1830, a little steam engine named Tom Thumb raced a horse.','At first the engine pulled ahead.','Then a belt slipped off.','The horse won the race.'],ok:[1],nomsg:'Which sentence shows the engine winning?'},
  {k:'write',make:true,pic:'core-c45-p-tomthumb',text:'In 1830, a little steam engine named Tom Thumb raced a horse. At first the engine pulled ahead. Then a belt slipped off, and the engine slowed to a crawl. The horse trotted past and won the race.',q:'Now you write it. Why did the horse win? Prove it with the exact words.',frame:'The text says, “___” This shows ___.',ph:'The text says, “…”',checks:[['It has quotation marks','["“”]'],['It quotes the reason','belt slipped|slowed to a crawl'],['It explains it','shows|means|because|so']],model:'The text says, “Then a belt slipped off, and the engine slowed to a crawl.” This shows the horse won because the engine broke.'}]});

P('g6-cre',{Q:'Which is the best evidence?',
 together:{text:['Every class should have a fish tank.','Caring for a pet teaches responsibility.','Mrs. Green’s class fed their fish every day for a year, with no misses.'],steps:[
  {q:'Which sentence is the claim (what he thinks)?',k:'choice',opts:[['Every class should have a fish tank.',true],['Caring for a pet teaches responsibility.','That is the reason, the why.'],['Mrs. Green’s class fed their fish …','That is the proof.']],a:'Every class should have a fish tank.',hl:[0]},
  {q:'Which sentence is the reason (why)?',k:'choice',opts:[['Caring for a pet teaches responsibility.',true],['Every class should have a fish tank.','That is the claim.'],['Fish are cute.','That is a feeling, and it is not in the text.']],a:'Caring for a pet teaches responsibility.',hl:[1]},
  {q:'Which is the evidence (the proof)?',k:'choice',opts:[['A class fed their fish every day for a year.',true],['Fish are cute.','A feeling is not proof.'],['I like fish.','One boy’s feeling.']],a:'A real class, a whole year, no misses.',hl:[2]}]},
 own:[
  {k:'choice',text:'Claim: The library should stay open later.',opts:[['40 boys signed a list asking for later hours.',true],['Libraries are great.','Opinion.'],['I like reading at night.','One boy’s feeling.']]},
  {k:'choice',text:'Claim: Kids need more sleep.',opts:[['Doctors say kids 6–12 need 9 to 12 hours a night.',true],['I am always tired.','One person.'],['Sleep is nice.','Opinion.']]},
  {k:'choice',text:'Claim: Our shul should add a second Mincha.',opts:[['Last month, 30 men missed Mincha because of work hours.',true],['Mincha is important.','True, but it does not prove a second one is needed.'],['My father likes Mincha.','One person.']]}],
 show:[
  {k:'choice',text:'Claim: Every boy should learn to swim.',opts:[['A safety study found swimmers are far less likely to drown.',true],['Swimming is fun.','Opinion.'],['The pool is blue.','Not about the claim.']]},
  {k:'choice',text:'Claim: Our school should have a chess team.',opts:[['A study of 4,000 students found chess players did better in math.',true],['Chess boards are black and white.','Not about the claim.'],['Chess is cool.','Opinion.']]},
  {k:'write',make:true,pic:'w48-best-evidence',q:'Now you write one. Should your class get 10 more minutes of recess? Give a claim, a reason and evidence.',frame:'I think ___ because ___. For example, ___.',ph:'I think …',checks:[['A claim','i think|should|ought'],['A reason (because)','because'],['Evidence (a fact, number or example)','for example|for instance|\\d|study|doctors|research|survey|last year']],model:'I think we should get 10 more minutes of recess because moving helps us focus. For example, our class finished more math problems on days with gym.'}]});

P('g6-context',{Q:'What does the bold word mean?',
 together:{text:['Unlike his <b>frugal</b> brother, who saved every penny, Yossi spent all his money in one day.'],steps:[
  {q:'What words near it give a hint?',k:'choice',opts:[['“saved every penny”',true],['“his brother”','That says who, not what he is like.'],['“in one day”','That is about Yossi.']],a:'“saved every penny”.'},
  {q:'What does the hint tell you about the brother?',k:'choice',opts:[['He is careful with money.',true],['He spends a lot.','That is Yossi!'],['He is younger.','The hint is about money.']],a:'He is careful with money.'},
  {q:'Try it in the sentence. Frugal means …',k:'choice',opts:[['careful with money',true],['spends a lot','“Unlike” Yossi, who spent it all.'],['rich','He saved. That does not mean he had a lot.']],a:'Frugal means careful with money.'}]},
 own:[
  {k:'choice',pic:'core-c45-p-hunters',text:'The storm’s winds were so <b>ferocious</b> that they ripped roofs off houses.',opts:[['wild and powerful',true],['gentle','Gentle winds don’t rip off roofs.'],['cold','The hint is about strength.']]},
  {k:'choice',text:'Dovi was <b>reluctant</b> to jump in the cold lake. He stood on the dock for ten minutes, dipping one toe in at a time.',opts:[['not wanting to',true],['excited','Would an excited boy wait ten minutes?'],['able to','The hint shows how he felt.']]},
  {k:'choice',text:'The old man’s answers were always <b>concise</b>. He never used ten words when three would do.',opts:[['short and clear',true],['long and slow','The hint says the opposite.'],['loud','Not about sound.']]}],
 show:[
  {k:'choice',text:'The food was <b>meager</b>: one roll and a little soup for six hungry hikers.',opts:[['too little',true],['delicious','The hint is about how much.'],['hot','Not the hint.']]},
  {k:'choice',text:'Instead of hiding the broken window, Moshe was <b>candid</b> and told his father everything.',opts:[['honest',true],['afraid','“Instead of hiding”, so he was …'],['quiet','He told everything.']]},
  {k:'build',make:true,text:'After the long fast, the boys <b>devoured</b> the meal. In five minutes every plate was empty.',q:'Now build your answer.',slots:['The word','means','The hint is'],tiles:[['devoured',0],['ate fast and hungrily',1],['“every plate was empty”',2],['cooked',-1,'Did they cook it? Look at the hint.'],['“the boys”',-1,'That does not tell what the word means.']],why:'Word, meaning, hint. You cracked it!'}]});

P('g7-summary',{Q:'Which is the best summary?',
 together:{pic:'core-c45-p-owls',text:['Barn owls hunt in total darkness.','Their dish-shaped faces send sound to their ears.','One ear is higher than the other, so they can tell exactly where a sound comes from.','I think owls are the coolest birds.'],steps:[
  {q:'What is it mostly about?',k:'choice',opts:[['How barn owls hunt in the dark',true],['Owls are cool','That is the writer’s opinion.'],['One ear is higher','Too small.']],a:'How barn owls hunt in the dark.',hl:[0]},
  {q:'What are the key points?',k:'choice',opts:[['Their faces and ears help them find sounds.',true],['Owls are the coolest birds.','That is an opinion. Leave it out.'],['Owls have feathers.','The text does not say that.']],a:'Their faces and ears help them find sounds.',hl:[1,2]},
  {q:'Which summary is fair and complete?',k:'choice',opts:[['Barn owls hunt in the dark by using their faces and ears to find sounds.',true],['Barn owls are amazing hunters everyone should love.','Opinion.'],['One ear is higher than the other.','Too small.']],a:'Main idea + key points, no opinion.'}]},
 own:[
  {k:'choice',text:'In 1825 the Erie Canal opened. Before it, shipping a ton of flour from Buffalo to New York cost $100 and took three weeks. After, it cost $10 and took eight days. Towns along the canal grew fast.',opts:[['The Erie Canal made shipping much cheaper and faster, and towns along it grew.',true],['The Erie Canal was the greatest thing ever built.','Opinion.'],['It cost $100 before.','Too small.']]},
  {k:'choice',pic:'core-c45-p-hunters',text:'Hurricane hunters are pilots who fly into storms on purpose. They drop tools that measure wind and pressure. Their data helps forecasters predict where a storm will hit, so towns can get ready.',opts:[['Hurricane hunters fly into storms to collect data that helps warn towns.',true],['Hurricane hunters are heroes who deserve medals.','Opinion.'],['They drop tools.','Too small.']]},
  {k:'choice',text:'The B&O Railroad began in Baltimore in 1828. It was one of the first railroads in America. It helped Baltimore trade with towns far to the west.',opts:[['The B&O, one of America’s first railroads, helped Baltimore trade with the west.',true],['The B&O is the most interesting railroad ever.','Opinion.'],['It began in 1828.','Too small.']]}],
 show:[
  {k:'choice',text:'Honeybees survive winter by forming a tight ball inside the hive. They shiver their muscles to make heat. Bees on the cold outside take turns moving to the warm center.',opts:[['Honeybees survive winter by huddling, shivering for heat, and taking turns in the center.',true],['Bees are hard workers and very smart.','Opinion, and not from the text.'],['Bees shiver.','Too small.']]},
  {k:'choice',text:'A sofer writes a Sefer Torah by hand with a feather quill. He uses special ink and parchment from a kosher animal. The whole Torah takes about a year.',opts:[['A sofer writes a Sefer Torah by hand with special materials over about a year.',true],['Writing a Torah is the most beautiful job.','Opinion.'],['He uses a quill.','Too small.']]},
  {k:'write',make:true,pic:'core-c45-b5-ch1',text:'Screwpile lighthouses stood on iron legs screwed deep into the soft mud of the bay. They were cheaper than stone towers. But in hard winters, sheets of ice crashed into the legs and knocked many of them down. Today only one stands in its original place in the Chesapeake Bay.',q:'Now you write one. Summarize it in 1 or 2 sentences, with no opinion.',frame:'The passage explains that ___.',ph:'The passage explains that …',checks:[['It names the topic','screwpile|lighthouse'],['It has a key point','iron|legs|mud|cheap|ice|knock|winter'],['No opinion words','^(?![\\s\\S]*\\b(cool|amazing|awesome|best|beautiful|i think|i like|boring|great)\\b)'],['Short (under 45 words)','^\\s*(\\S+\\s+){0,44}\\S*\\s*$']],model:'The passage explains that screwpile lighthouses stood on iron legs in mud and were cheaper than stone, but ice knocked many of them down.'}]});

P('g7-rate',{Q:'Which is the better buy?',
 together:{vis:tags([['6 bagels','$4.20'],['12 bagels','$7.80']]),steps:[
  {q:'6 bagels for $4.20. What does one bagel cost?',k:'choice',opts:[['$0.70',true],['$25.20','You multiplied. Divide: $4.20 ÷ 6.'],['$1.43','You divided the wrong way.']],a:'$4.20 ÷ 6 = $0.70.'},
  {q:'12 bagels for $7.80. What does one bagel cost?',k:'choice',opts:[['$0.65',true],['$0.70','Divide again: $7.80 ÷ 12.'],['$1.54','You divided the wrong way.']],a:'$7.80 ÷ 12 = $0.65.'},
  {q:'Which is the better buy?',k:'choice',opts:[['12 bagels',true],['6 bagels','Compare: 70¢ or 65¢ each?'],['Same','70¢ and 65¢ are not the same.']],a:'65¢ < 70¢. The 12-pack wins.'}]},
 own:[
  {k:'choice',vis:tags([['Brand A · 8 oz','$2.00'],['Brand B · 5 oz','$1.50']]),opts:[['Brand A',true],['Brand B','B costs less, but more per ounce: 30¢ vs 25¢.'],['Same','Check: 25¢ vs 30¢.']],walk:['A: $2.00 ÷ 8 = 25¢.','B: $1.50 ÷ 5 = 30¢.','25¢ is lower: A.']},
  {k:'choice',vis:tags([['Store 1 · 3 lb','$4.50'],['Store 2 · 5 lb','$7.00']]),opts:[['Store 2',true],['Store 1','Store 1: $1.50 a pound. Store 2: $1.40.'],['Same','Divide and compare.']],walk:['$4.50 ÷ 3 = $1.50.','$7.00 ÷ 5 = $1.40.','Store 2.']},
  {k:'choice',vis:tags([['16 oz','$2.40'],['24 oz','$3.36']]),opts:[['24 oz',true],['16 oz','16: 15¢ an ounce. 24: 14¢.'],['Same','Check: 15¢ vs 14¢.']],walk:['$2.40 ÷ 16 = 15¢.','$3.36 ÷ 24 = 14¢.','24 oz.']}],
 show:[
  {k:'choice',vis:tags([['Pack of 4','$5.00'],['Pack of 10','$13.00']]),opts:[['Pack of 4',true],['Pack of 10','Bigger is not always better: $1.30 vs $1.25 each.'],['Same','Check: $1.25 vs $1.30.']]},
  {k:'choice',vis:tags([['2 liters','$3.00'],['3 liters','$4.20']]),opts:[['3 liters',true],['2 liters','2 L: $1.50 a liter. 3 L: $1.40.'],['Same','Divide and compare.']]},
  {k:'build',make:true,vis:tags([['Small · 10 oz','$2.50'],['Big · 15 oz','$3.30']]),q:'Now build the proof.',slots:['Small, per oz','Big, per oz','Better buy'],tiles:[['$0.25',0],['$0.22',1],['Big',2],['$4.00',-1,'Divide price by ounces: $2.50 ÷ 10.'],['Small',-1,'Which is lower, 25¢ or 22¢?']],why:'22¢ < 25¢: the big one wins.'}]});

P('g8-argue',{Q:'Is the evidence strong enough?',
 together:{text:['Claim: Every school should have a garden.','A study of 30 schools found science scores went up after gardens were added.','Tomatoes are red.'],steps:[
  {q:'What is the claim?',k:'choice',opts:[['Every school should have a garden.',true],['Tomatoes are red.','That is a fact, not the claim.'],['Science scores went up.','That is evidence.']],a:'Every school should have a garden.',hl:[0]},
  {q:'Is each piece on topic? Tap the one that is NOT.',k:'tap',ok:[2],nomsg:'That one connects to gardens and learning. Find the one that does not.',a:'“Tomatoes are red” proves nothing. Cross it out.'},
  {q:'Is what is left strong enough?',k:'choice',opts:[['Yes: a study of 30 schools is real proof.',true],['No: it is only an opinion.','A study with results is not an opinion.'],['No: tomatoes are red.','We crossed that out.']],a:'Yes: a study of 30 schools.',hl:[1]}]},
 own:[
  {k:'choice',text:'Claim: This cereal makes kids smarter. Evidence: A boy ate it and got 100 on his test.',opts:[['Not strong: one boy, and he may have studied.',true],['Strong: he got 100.','One boy proves very little.'],['Not on topic.','It is on topic. But is one boy enough?']]},
  {k:'choice',text:'Claim: Phones should not be used in class. Evidence: A study of 130,000 students found test scores went up when schools banned phones.',opts:[['Strong: on topic and a huge study.',true],['Not strong: it is one study.','One study, but 130,000 students.'],['Not on topic.','It is about phones and learning.']]},
  {k:'choice',pic:'w48-g7u1-opener',text:'Ad: “4 out of 5 dentists recommend Brite gum!” Small print: “We asked 5 dentists.”',opts:[['Not strong: only 5 dentists.',true],['Strong: dentists know teeth.','They do, but 5 people is very few.'],['Not on topic.','Dentists are on topic for gum.']]}],
 show:[
  {k:'choice',text:'Claim: Reading every night helps students. Evidence: Everyone knows it is true.',opts:[['Not strong: “everyone knows” is not proof.',true],['Strong: everyone agrees.','Who? Where are the facts?'],['Not on topic.','It is on topic. It has no proof.']]},
  {k:'choice',text:'Claim: Our team is the best in the league. Evidence: Our uniforms are brand new.',opts:[['Not strong: uniforms are not on topic.',true],['Strong: new uniforms.','Do uniforms win games?'],['Strong: it is a fact.','A true fact can still be off topic.']]},
  {k:'write',make:true,text:'Claim: Our class should get a class pet. Evidence: Pets are cute. My neighbor has a cat.',q:'Now you judge it. Is the evidence strong enough? Say why.',frame:'The evidence is ___ because ___.',ph:'The evidence is …',checks:[['You judge it','not enough|weak|not strong|not on topic|off topic|irrelevant|does not prove|doesn.t prove'],['You say why (because)','because'],['You point to the evidence','cute|neighbor|cat|one|opinion|feeling']],model:'The evidence is weak because “cute” is an opinion and one neighbor’s cat does not show a class pet would help us.'}]});

P('g8-formal',{Q:'Which is the formal way to say it?',
 together:{text:['We gotta fix the bike rack ASAP.'],steps:[
  {q:'Who will read this?',k:'choice',opts:[['The menahel',true],['My best friend','This note goes to the menahel.'],['My little brother','This note goes to the menahel.']],a:'The menahel. So it must be formal.'},
  {q:'Which words are too casual?',k:'choice',opts:[['“gotta” and “ASAP”',true],['“bike rack”','That is the name of the thing.'],['“fix”','“Fix” is fine.']],a:'“gotta” and “ASAP”.'},
  {q:'Which is the formal way to say it?',k:'choice',opts:[['The bike rack needs to be repaired as soon as possible.',true],['We gotta fix it soon.','“Gotta” is still there.'],['Bike rack, ASAP!','Still a short-cut.']],a:'The bike rack needs to be repaired as soon as possible.'}]},
 own:[
  {k:'choice',text:'Casual: “The book was kinda boring but the ending was cool.”',opts:[['The book was slow at first, but the ending was exciting.',true],['The book was boring, but cool.','“Cool” is casual.'],['Book = meh. Ending = cool.','Short-cuts are casual.']]},
  {k:'choice',text:'Casual: “Our class wants to do a chesed thing for the old people’s home.”',opts:[['Our class would like to organize a chesed project for the senior home.',true],['Our class wanna do chesed stuff.','“Wanna” and “stuff” are casual.'],['Chesed thing for old people!','Casual and not respectful.']]},
  {k:'choice',text:'Casual: “Lots of kids think recess is way too short.”',opts:[['Many students feel that recess is too short.',true],['Lots of kids think recess is super short.','“Lots of kids” and “super” are casual.'],['Recess = too short!!','Short-cuts.']]}],
 show:[
  {k:'choice',text:'Casual: “The book sale was awesome and tons of kids came.”',opts:[['The book sale was a success, and many students came.',true],['The book sale was awesome, and tons came.','“Awesome” and “tons” are casual.'],['Book sale = huge!!','Short-cuts.']]},
  {k:'choice',text:'Casual: “Plz fix the benches, they’re totally busted.”',opts:[['Please repair the benches; they are broken.',true],['Plz fix the benches.','“Plz” is texting.'],['The benches are totally busted.','“Totally busted” is slang.']]},
  {k:'write',make:true,pic:'w48-formal-voice',text:'Casual: “Hey, the water fountain is broken again and it’s super gross. Can u fix it?”',q:'Now you write it formally to the menahel.',frame:'Dear Rabbi ___, …',ph:'Dear Rabbi Stern, …',checks:[['A polite greeting (Dear …)','^\\s*dear'],['No slang (hey, super, gross, u, gonna, kinda)','^(?![\\s\\S]*\\b(hey|super|gross|u|gonna|kinda|gotta|stuff)\\b)'],['It names the problem','fountain'],['It asks politely','please|would|could|request|ask']],model:'Dear Rabbi Stern, The water fountain is broken again and is not clean. Could it please be repaired? Thank you.'}]});
