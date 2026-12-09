window.LESSONS=[
/* ================= GRADE 2 ================= */
{id:'g2-retell',g:'Grade 2',subj:'Reading',title:'Tell the Story in Order',skill:'Retell a story in order',pic:'g2-camp-c2p1',
today:'retell a story in order: first, next, then, last.',
why:'When you can tell a story in order, you really understood it. You can tell it to Abba, to a friend, or to your little brother.',
frame:'<b>First</b> … <b>Next</b> … <b>Then</b> … <b>Last</b> …',
how:['What happened at the very start?','What happened because of that?','How did it end?'],
start:{
 warm:{k:'choice',pic:'g2-camp-c1p3',q:'Shmuli is packing a flashlight and a sleeping bag. What do you think he will do <b>next</b>?',opts:[['Sleep in a tent',true],['Go to school','Look at what he packed. A sleeping bag is for sleeping somewhere new.'],['Eat lunch','Lunch does not need a sleeping bag. What is he packing for?']],why:'A sleeping bag and a flashlight mean a night outside.'},
 tryit:{k:'order',q:'Put the morning in order. Tap what happened first, then next.',steps:['Eli wakes up.','Eli puts on his clothes.','Eli eats breakfast.','Eli walks to school.'],why:'You can’t walk to school before you wake up!'}},
watch:{title:'Watch me tell the tent story',pic:'g2-camp-c2p3',text:['Dov came over with a tent.','The boys set it up in the backyard.','The tent flopped down, and Eli was stuck under it!','Dov’s Abba came and helped them.','At night the boys ate cupcakes in the tent.'],
 steps:[{q:'First: what happened at the very start?',a:'Dov came with a tent, and they set it up.',hl:[0,1]},{q:'Next and then: what went wrong, and how did they fix it?',a:'The tent flopped on Eli. Then Dov’s Abba helped.',hl:[2,3]},{q:'Last: how did it end?',a:'They ate cupcakes in the tent at night.',hl:[4]}],
 result:'<b>First</b> they set up the tent. <b>Next</b> it fell on Eli. <b>Then</b> Abba helped. <b>Last</b> they ate cupcakes inside.'},
together:[
 {k:'choice',pic:'g2-camp-c2p1',q:'In the tent story, what happened <b>next</b>, right after the tent flopped down?',hint:'Find the problem in the story. What fixed it?',opts:[['Dov’s Abba came to help.',true],['They ate cupcakes.','That was at the very end, at night.'],['Dov came over with a tent.','That was the very first thing.']],why:'The tent fell, so Abba came to help. One thing leads to the next.'},
 {k:'order',q:'Put the tent story in order.',hint:'Start with the very first thing. Then ask: what happened because of that?',steps:['Dov came with a tent.','The tent flopped on Eli.','Dov’s Abba helped.','They ate cupcakes in the tent.'],walk:['The story starts when Dov comes with a tent.','The problem: the tent falls on Eli.','The fix: Abba helps. The end: cupcakes!']}],
own:[
 {k:'order',q:'Shabbos is coming! Put it in order.',steps:['Abba buys the challah.','Ima lights the candles.','Abba makes Kiddush.','Everyone eats the challah.'],walk:['What comes before Shabbos starts? Shopping.','Shabbos starts with the candles.','We make Kiddush, and then we eat.']},
 {k:'choice',text:'Pickle the turtle was missing. The boys looked under the bed. They looked in the tub. At last they found him in Abba’s slipper!',q:'What happened <b>last</b>?',opts:[['They found Pickle in a slipper.',true],['They looked under the bed.','That was one of the first places they looked.'],['Pickle was missing.','That is how the story started.']],why:'“At last” tells you it is the end.'},
 {k:'order',q:'Put the snowman story in order.',text:'It snowed all night. In the morning, the boys ran outside. They rolled three big balls of snow. They put a hat on top. The sun came out, and the snowman began to melt.',steps:['It snowed all night.','The boys ran outside.','They rolled three snowballs.','They put a hat on top.','The snowman began to melt.'],walk:['What happened at night? Snow.','What did they do in the morning? Ran out and rolled snow.','How did it end? The sun came, and it melted.']}],
show:[
 {k:'order',text:'Yaakov planted a seed in a cup. He gave it water every day. A tiny green sprout came up. Soon it grew a big yellow flower.',q:'Put it in order.',steps:['Yaakov planted a seed.','He gave it water.','A sprout came up.','It grew a flower.'],walk:['What comes first with a plant? The seed.','What does a seed need? Water.','Then it grows: sprout, then flower.']},
 {k:'choice',text:'The bus was late. Dovi waited and waited. Then it started to rain. Just then, the bus came around the corner!',q:'What happened <b>right before</b> the bus came?',opts:[['It started to rain.',true],['The bus was late.','That was the start.'],['Dovi got on the bus.','The story does not say that. It ends when the bus comes.']],why:'“Then it started to rain. Just then, the bus came.”'},
 {k:'order',text:'Avi lost his kippah at the park. He looked on the slide. He looked by the swings. A boy ran over holding it up. Avi said, “Thank you!”',q:'Put it in order.',steps:['Avi lost his kippah.','He looked on the slide.','He looked by the swings.','A boy brought it back.','Avi said thank you.'],walk:['The problem comes first: the lost kippah.','Then he looks: slide, swings.','Then the fix, and last, “Thank you!”']},
 {k:'build',make:true,pic:'g2-camp-c2p4',q:'Build your own retell of the tent story. Tap the pieces in order.',slots:['First','Next','Then','Last'],tiles:[['they set up a tent.',0],['the tent fell on Eli.',1],['Dov’s Abba helped.',2],['they ate cupcakes inside.',3],['they went to school.',-1,'That was not in the story. Only tell what happened.']],why:'You retold the whole story in order!'}],
game:{name:'Story Train',intro:'Which car comes next? Be quick!',cards:[
 {q:'First: the cake goes in the oven. <b>Next</b>?',o:['The cake bakes.','We eat the cake.','We mix the eggs.']},
 {q:'First: plant a seed. <b>Next</b>?',o:['Water it.','Pick the flower.','Smell the flower.']},
 {q:'First: the alarm rings. <b>Next</b>?',o:['You wake up.','You eat lunch.','You go to sleep.']},
 {q:'First: Abba says Hamotzi. <b>Next</b>?',o:['We eat the challah.','We wash our hands.','We bentch.']},
 {q:'First: the glass falls. <b>Next</b>?',o:['It breaks.','We buy a glass.','We fill it.']},
 {q:'Which word tells the <b>end</b>?',o:['Last','First','Next']},
 {q:'Which word tells the <b>start</b>?',o:['First','Then','Last']},
 {q:'First: it rains. <b>Next</b>?',o:['There are puddles.','The sun dries the street.','The clouds come.']},
 {q:'First: you put on your coat. <b>Next</b>?',o:['You go outside.','You take off your coat.','You buy a coat.']}]}},

{id:'g2-adj',g:'Grade 2',subj:'Grammar and writing',title:'Words That Paint a Picture',skill:'Use describing words',pic:'g2-bear-c2p1',
today:'use describing words that paint a picture.',
why:'A describing word (an adjective) tells what something is like. It helps the reader see what you see.',
frame:'The <b>___</b> <b>___</b> thing.',
how:['What thing am I telling about?','What does it look, sound or feel like?','Which word helps a reader see it?'],
start:{
 warm:{k:'choice',q:'Which one helps you <b>see</b> it better?',opts:[['a tiny, wet puppy',true],['a puppy','That is fine, but you can’t tell what it looks like.']],why:'“Tiny” and “wet” paint a picture.'},
 tryit:{k:'tap',pic:'g2-bear-c2p1',q:'Tap the sentence that helps you see the shape best.',text:['Something was on the stairs.','A big, furry, brown shape climbed up the dark stairs.'],ok:[1],no:{0:'“Something” could be anything! Can you see it?'},why:'Big, furry, brown and dark: now you can see it.'}},
watch:{title:'Watch me paint a picture with words',pic:'g2-bear-c2p1',
 steps:[{q:'What thing am I telling about?',a:'The shape on the stairs.'},{q:'What does it look like?',a:'It is big. It is furry. It is brown.'},{q:'Put the words before the thing.',a:'“A big, furry, brown shape.”'}],
 result:'A <b>big, furry, brown</b> shape climbed the <b>dark</b> stairs.'},
together:[
 {k:'tap',text:['The','cold','snow','fell','on','the','tall','tree.'],q:'Tap <b>one</b> describing word. (There are two!)',hint:'Ask: which word tells what the snow or the tree is like?',ok:[1,6],nomsg:'Does that word tell what something is like? Try “What kind of snow?”',why:'“Cold” tells what kind of snow. “Tall” tells what kind of tree.'},
 {k:'choice',pic:'core-c45-p-snow',q:'Pick the best words for this picture.',hint:'Look hard at the picture. What do you see?',opts:[['deep, white snow',true],['hot, sunny sand','Look again. Is it hot in the picture?'],['green, wet grass','Can you see grass? What covers the ground?']],why:'The picture shows deep, white snow.'}],
own:[
 {k:'tap',text:['Shmuli','ate','a','sweet,','red','apple.'],q:'Tap the word that tells <b>what color</b>.',ok:[4],no:{3:'“Sweet” tells how it tastes. Which word is a color?'},nomsg:'Which word is a color?',why:'Red is a color word.'},
 {k:'choice',q:'Which sentence paints the best picture?',opts:[['The loud, old bus bumped down the road.',true],['The bus went.','You can’t see or hear this bus.'],['The bus was a bus.','That says nothing new!']],why:'Loud and old help you hear and see it.'},
 {k:'build',q:'Build a sentence that paints a picture.',slots:['The','what kind?','what kind?','thing','did what?'],tiles:[['The',0],['tiny',1],['gray',2],['mouse',3],['ran fast.',4],['ran',-1,'First tell what the mouse is like.']],why:'“The tiny gray mouse ran fast.” Now we can see it!'}],
show:[
 {k:'tap',text:['A','soft,','warm','blanket','was','on','the','bed.'],q:'Tap a word that tells how the blanket <b>feels</b>.',ok:[1,2],nomsg:'Which word tells how it feels when you touch it?',why:'Soft and warm tell how it feels.'},
 {k:'choice',q:'Which word paints the best picture? “The ___ dog barked.”',opts:[['shaggy',true],['the','“The” does not tell what the dog is like.'],['ran','“Ran” is something it does, not what it is like.']],why:'Shaggy tells what the dog looks like.'},
 {k:'choice',pic:'g2-camp-c2p3',q:'Pick the best words for this picture.',opts:[['a glowing, orange tent',true],['a dark, cold tent','Look! Is the tent dark?'],['a tiny, wet tent','Does it look wet?']],why:'The tent glows orange in the picture.'},
 {k:'write',make:true,pic:'g2-camp-c2p3',q:'Write one sentence about the tent. Use <b>two</b> describing words.',frame:'The ___ ___ tent …',ph:'The glowing, cozy tent …',checks:[['It tells about the tent','tent'],['It has two describing words','\\b(big|little|small|tiny|cozy|warm|glowing|orange|bright|soft|happy|fun|dark|round|green|yellow|red|blue|tall|cool|nice|great|light|snug|wide)\\b[\\s\\S]*\\b(big|little|small|tiny|cozy|warm|glowing|orange|bright|soft|happy|fun|dark|round|green|yellow|red|blue|tall|cool|nice|great|light|snug|wide)\\b'],['It ends with a period','[.!]\\s*$']],model:'The cozy, glowing tent kept the boys warm.'}],
game:{name:'Paint It!',intro:'Pick the word that paints the best picture.',cards:[
 {q:'The ___ lion roared.',o:['huge','the','ran']},{q:'A ___ cup of cocoa.',o:['steaming','a','drink']},{q:'The ___ baby slept.',o:['tiny','slept','and']},{q:'Which is a describing word?',o:['bumpy','jump','under']},{q:'Which is a describing word?',o:['shiny','sing','with']},{q:'The ___ ice cream.',o:['cold','ate','is']},{q:'A ___ rock.',o:['heavy','throw','it']},{q:'Which tells color?',o:['purple','soft','loud']},{q:'Which tells sound?',o:['noisy','round','green']}]}},

{id:'g2-time',g:'Grade 2',subj:'Math',title:'Read the Clock to 5 Minutes',skill:'Tell time to 5 minutes',pic:'g3-clock-c10',
today:'tell time to 5 minutes on a clock with hands.',
why:'Clocks are everywhere: in shul, in school, at home. If you can read one, you know when to daven, when recess ends, and when Shabbos starts.',
frame:'The time is <b>__ : __</b>',
how:['Where is the short hand? That is the hour.','Where is the long hand? Count by 5s from the 12.','Say the hour, then the minutes.'],
start:{
 warm:{k:'choice',q:'Count by 5s: 5, 10, 15, 20, <b>__</b>',opts:[['25',true],['21','Count by 5s, not 1s.'],['30','Close! You skipped one.']],why:'5, 10, 15, 20, 25.'},
 tryit:{k:'choice',vis:clock(3,0),q:'What time is it?',opts:[['3:00',true],['12:03','The long hand on 12 means “o’clock”. Look at the short hand.'],['3:12','When the long hand is on 12, it is 0 minutes.']],why:'Short hand on 3, long hand on 12: 3 o’clock.'}},
watch:{title:'Watch me read this clock',vis:clock(4,25),
 steps:[{q:'Find the short hand. That is the hour.',a:'It is just past the 4. So the hour is 4.'},{q:'Find the long hand. Count by 5s from the 12.',a:'1 → 5, 2 → 10, 3 → 15, 4 → 20, 5 → 25.'},{q:'Say the hour, then the minutes.',a:'4 and 25 minutes.'}],
 result:'The time is <b>4:25</b>'},
together:[
 {k:'choice',vis:clock(7,10),q:'What time is it?',hint:'The short hand is on 7. Count the long hand by 5s: 5, 10 …',opts:[['7:10',true],['2:35','You switched the hands. The short one is the hour.'],['7:02','The long hand points at 2, but each number means 5 minutes.']],why:'7 and 10 minutes.',walk:['Short hand: 7.','Long hand on 2. Count: 5, 10.','7:10.']},
 {k:'choice',vis:clock(9,45),q:'What time is it?',hint:'The short hand is almost at 10, but not yet. Count the long hand by 5s.',opts:[['9:45',true],['10:45','The short hand has not reached 10 yet. It is still 9.'],['9:09','The long hand is on 9. That means 9 fives.']],why:'9 and 45 minutes.',walk:['The short hand is between 9 and 10. It has not reached 10, so the hour is 9.','The long hand is on 9. Count 9 fives: 45.','9:45.']}],
own:[
 {k:'choice',vis:clock(2,20),q:'What time is it?',opts:[['2:20',true],['4:10','You switched the hands.'],['2:04','Each number on the clock means 5 minutes.']],why:'2:20.',walk:['Short hand: 2.','Long hand on 4. Count: 5, 10, 15, 20.']},
 {k:'choice',vis:clock(11,55),q:'What time is it?',opts:[['11:55',true],['12:55','The short hand is almost at 12, but it is still 11.'],['11:11','The long hand on 11 means 55 minutes.']],why:'11:55. Almost 12!',walk:['The short hand is just before 12. The hour is still 11.','The long hand is on 11. 11 fives = 55.']},
 {k:'choice',q:'Mincha is at <b>1:35</b>. Which clock shows it?',vis:`<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${[[1,35,'A'],[7,5,'B'],[1,5,'C']].map(([h,m,l])=>`<div style="text-align:center">${clock(h,m).replace('width="220"','width="120"')}<br><b>${l}</b></div>`).join('')}</div>`,opts:[['A',true],['B','B shows 7:05. You switched the hands.'],['C','C shows 1:05. The long hand on 1 means 5 minutes.']],keep:true,why:'A: short hand past 1, long hand on 7 (35 minutes).'}],
show:[
 {k:'choice',vis:clock(6,15),q:'What time is it?',opts:[['6:15',true],['3:30','You switched the hands.'],['6:03','The long hand on 3 means 15 minutes.']],why:'6:15.'},
 {k:'choice',vis:clock(8,50),q:'What time is it?',opts:[['8:50',true],['9:50','The short hand has not reached 9 yet.'],['8:10','The long hand on 10 means 50 minutes.']],why:'8:50.'},
 {k:'choice',vis:clock(12,5),q:'What time is it?',opts:[['12:05',true],['1:00','The long hand on 1 means 5 minutes, not 1 o’clock.'],['5:00','The long hand is the minutes, not the hours.']],why:'12:05.'},
 {k:'choice',vis:clock(5,40),q:'What time is it?',opts:[['5:40',true],['8:25','You switched the hands.'],['6:40','The short hand has not reached 6 yet.']],why:'5:40.'},
 {k:'build',make:true,vis:clock(10,35),q:'Build the time on this clock.',slots:['hour',':','minutes'],tiles:[['10',0],[':',1],['35',2],['7',-1,'The 7 is where the long hand points. Count by 5s to find the minutes.'],['11',-1,'The short hand has not reached 11 yet.']],why:'10:35!'}],
game:{name:'Beat the Bell',intro:'Read the clock before the bell rings!',cards:[
 {v:clock(1,5),q:'What time?',o:['1:05','5:05','1:01']},{v:clock(4,30),q:'What time?',o:['4:30','6:20','4:06']},{v:clock(10,10),q:'What time?',o:['10:10','2:50','10:02']},{v:clock(3,45),q:'What time?',o:['3:45','9:15','4:45']},{v:clock(6,55),q:'What time?',o:['6:55','7:55','11:30']},{v:clock(12,25),q:'What time?',o:['12:25','5:00','12:05']},{v:clock(8,0),q:'What time?',o:['8:00','12:40','8:12']},{v:clock(2,40),q:'What time?',o:['2:40','8:10','3:40']}]}},

/* ================= GRADE 3 ================= */
{id:'g3-main',g:'Grade 3',subj:'Reading',title:'What Is It Mostly About?',skill:'Find the main idea and key details',pic:'core-c45-p-bees',
today:'find the main idea of a paragraph and the details that tell about it.',
why:'Every true book has a big point. If you find it, you remember the whole thing, not just bits.',
frame:'This is mostly about <b>___</b>. One detail is <b>___</b>.',
how:['Who or what is it about?','What does almost every sentence tell about it?','Which sentence says the big point?'],
start:{
 warm:{k:'choice',q:'Apples, bananas and grapes are all …',opts:[['fruit',true],['red','Bananas are not red!'],['apples','Apples are just one of them.']],why:'“Fruit” covers all three. That is a main idea!'},
 tryit:{k:'choice',pic:'core-c45-p-bees',text:'Honeybees stay warm in winter in a clever way. They crowd into a tight ball inside the hive. They shiver their wing muscles to make heat. The bees take turns moving to the warm middle.',q:'What is this mostly about?',opts:[['How bees stay warm in winter',true],['Bees shiver','That is one detail. What do all the sentences tell about?'],['Bees make honey','The paragraph never talks about honey.']],why:'Every sentence tells a way bees stay warm.'}},
watch:{title:'Watch me find the main idea',pic:'core-c45-p-bees',text:['Honeybees stay warm in winter in a clever way.','They crowd into a tight ball inside the hive.','They shiver their wing muscles to make heat.','The bees take turns moving to the warm middle.'],
 steps:[{q:'Who or what is it about?',a:'Honeybees.'},{q:'What do the other sentences tell about them?',a:'Ways they stay warm: a ball, shivering, taking turns.',hl:[1,2,3]},{q:'Which sentence says the big point?',a:'The first one! It tells the main idea.',hl:[0]}],
 result:'This is mostly about <b>how bees stay warm in winter</b>. One detail is <b>they shiver to make heat</b>.'},
together:[
 {k:'tap',pic:'core-c45-p-owls',text:['A barn owl hunts at night.','It can hear a mouse moving under the snow.','Soft feathers let it fly without a sound.','Its big eyes see in the dark.'],q:'Tap the sentence that tells the <b>main idea</b>.',hint:'Which sentence do all the others tell more about?',ok:[0],nomsg:'That is a detail. It tells one thing about how the owl hunts. Find the sentence it fits under.',why:'Hearing, quiet feathers and big eyes all help it hunt at night.'},
 {k:'tap',text:['A barn owl hunts at night.','It can hear a mouse moving under the snow.','Soft feathers let it fly without a sound.','Its big eyes see in the dark.'],q:'Now tap a <b>detail</b> that helps the owl hunt.',hint:'A detail is one small fact that tells more about the big point.',ok:[1,2,3],no:{0:'That is the main idea. Tap one fact that tells more about it.'},why:'Yes. That fact shows how the owl hunts.'}],
own:[
 {k:'choice',pic:'emperor-penguins-group',text:'Emperor penguins live in the coldest place on Earth. They huddle close together. Thick fat under their skin keeps heat in. Their feathers lock out the wind.',q:'What is this mostly about?',opts:[['How penguins live in the cold',true],['Penguin feathers','That is just one detail.'],['The coldest place','The paragraph is about the penguins, not the place.']],why:'Huddling, fat and feathers all help them in the cold.'},
 {k:'tap',text:['Our class planted a garden.','First we dug the dirt.','Then we planted tomato seeds.','We watered them every day.'],q:'Tap the main idea.',ok:[0],nomsg:'That is one step. Which sentence do all the steps tell about?',why:'Digging, planting and watering are all part of planting the garden.'},
 {k:'choice',text:'Monarch butterflies fly a very long way. Each fall they fly south to Mexico. Some fly 3,000 miles. In spring, they head north again.',pic:'monarch-butterfly',q:'Which detail <b>best</b> supports the main idea?',opts:[['Some fly 3,000 miles.',true],['Monarchs are orange.','That is true, but this paragraph never says it, and it is not about flying far.'],['Monarch butterflies fly a very long way.','That is the main idea itself. Pick a detail that proves it.']],why:'3,000 miles shows how far they fly.'}],
show:[
 {k:'choice',text:'Beavers are great builders. They cut down trees with their sharp teeth. They pile up sticks and mud to block a stream. They build a home with a door under the water.',q:'What is this mostly about?',opts:[['Beavers are great builders.',true],['Beavers have sharp teeth.','That is one detail.'],['Streams have water.','The paragraph is about beavers.']],why:'Every detail shows how they build.'},
 {k:'tap',text:['The shul kitchen is busy before Shabbos.','Men set up the urn for hot water.','Boys fill bowls with pretzels.','Someone wipes every table.'],q:'Tap the main idea.',ok:[0],nomsg:'That is one job. Which sentence do all the jobs tell about?',why:'All the jobs show how busy it is.'},
 {k:'choice',text:'Camels are made for the desert. Their wide feet do not sink in the sand. Long eyelashes keep sand out of their eyes. They can go many days without water.',q:'Which detail supports the main idea?',opts:[['Wide feet do not sink in the sand.',true],['Camels are made for the desert.','That is the main idea. Pick a detail.'],['Horses are fast.','The paragraph is not about horses.']],why:'Wide feet help a camel in the desert.'},
 {k:'build',make:true,text:'Beavers are great builders. They cut down trees with their sharp teeth. They pile up sticks and mud to block a stream. They build a home with a door under the water.',q:'Build your answer about the beavers.',slots:['This is mostly about','One detail is'],tiles:[['how beavers build',0],['they block a stream with sticks and mud',1],['beavers are brown',-1,'The paragraph never says that. Use what it says.'],['streams',-1,'That is too small. What is the whole paragraph about?']],why:'Main idea plus a detail that proves it. That is the whole skill!'}],
game:{name:'Umbrella Catch',intro:'Which big idea covers all three?',cards:[
 {q:'hammer, saw, drill',o:['tools','wood','nails']},{q:'Pesach, Sukkos, Shavuos',o:['Yomim Tovim','spring','food']},{q:'rain, snow, wind',o:['weather','winter','cold']},{q:'robin, eagle, owl',o:['birds','night','trees']},{q:'chumash, siddur, gemara',o:['seforim','shul','paper']},{q:'carrot, pea, corn',o:['vegetables','orange','soup']},{q:'bus, car, train',o:['ways to travel','wheels','roads']},{q:'piano, drum, violin',o:['instruments','music class','wood']}]}},

{id:'g3-cause',g:'Grade 3',subj:'Reading',title:'Why Did It Happen?',skill:'Find cause and effect',pic:'g4-bridge-c4',
today:'find what happened and why it happened.',
why:'Nothing just happens. When you know why things happen, you understand stories, science and your own day.',
frame:'<b>___</b> happened <b>because</b> <b>___</b>.',
how:['What happened? (the effect)','Why did it happen? (the cause)','Does it make sense with “because”?'],
start:{
 warm:{k:'choice',q:'The ice cream melted <b>because</b> …',opts:[['it was a hot day.',true],['it was chocolate.','Chocolate does not make it melt. What does?'],['we ate it.','Eating it does not make it melt.']],why:'Heat makes ice cream melt.'},
 tryit:{k:'choice',pic:'g4-bridge-c4',text:'The boys put too much sand in the bucket. The craft-stick bridge snapped!',q:'Why did the bridge snap?',opts:[['There was too much sand in the bucket.',true],['The boys were in a basement.','Where they were did not break it.'],['The bridge snapped.','That is what happened. Why did it happen?']],why:'Too much weight broke it.'}},
watch:{title:'Watch me find cause and effect',pic:'g4-bridge-c4',text:['The boys built a bridge out of craft sticks.','They used only a little glue at one end.','When they hung the bucket of sand, that end broke first.'],
 steps:[{q:'What happened? (the effect)',a:'One end of the bridge broke.',hl:[2]},{q:'Why? Look back for the reason.',a:'They used only a little glue at that end.',hl:[1]},{q:'Say it with “because”.',a:'“That end broke because it had only a little glue.” It makes sense!'}],
 result:'<b>The end broke</b> because <b>it had only a little glue</b>.'},
together:[
 {k:'choice',text:'It rained all night. In the morning, the street was full of puddles.',q:'What <b>caused</b> the puddles?',hint:'Puddles are the effect. Look for what came before them.',opts:[['It rained all night.',true],['It was morning.','Morning does not make puddles.'],['The street was full.','That is the effect, not the cause.']],why:'Rain made the puddles.'},
 {k:'tap',text:['Dovi forgot his lunch at home.','At noon his stomach growled.','His friend shared half a sandwich.'],q:'Tap the <b>cause</b> of Dovi’s stomach growling.',hint:'Why was he hungry? What came first?',ok:[0],no:{1:'That is what happened. Why did it happen?',2:'That came after. It fixed the problem.'},why:'No lunch, so he was hungry.'}],
own:[
 {k:'choice',pic:'g4-bridge-c9',text:'The boys added sticks in triangles. The new bridge held a full bucket of sand.',q:'What was the <b>effect</b> of the triangles?',opts:[['The bridge held a full bucket.',true],['The boys added sticks.','That is what they did, the cause.'],['They used sand.','The sand was there both times.']],why:'Triangles made it strong.'},
 {k:'build',q:'Build a cause-and-effect sentence.',slots:['What happened','because','Why'],tiles:[['The plant died',0],['because',1],['nobody watered it.',2],['so',-1,'Use “because” before the reason.'],['it was green.',-1,'Being green does not make a plant die.']],why:'“The plant died because nobody watered it.”'},
 {k:'choice',text:'Shmuli left the gate open. The dog ran out. Everyone had to look for him all afternoon.',q:'Which one is a cause <b>and</b> an effect?',opts:[['The dog ran out.',true],['Shmuli left the gate open.','That only starts it. Nothing caused it in the story.'],['They looked all afternoon.','That is only an effect. It does not cause anything after.']],why:'The open gate caused the dog to run out, and the dog running out caused the search. One thing can be both!'}],
show:[
 {k:'choice',text:'The wind blew hard. A big branch fell on the car.',q:'Why did the branch fall?',opts:[['The wind blew hard.',true],['There was a car.','The car did not make it fall.'],['It was big.','Big branches do not fall by themselves.']],why:'The wind caused it.'},
 {k:'tap',text:['Yehuda practiced his leining every night.','On Shabbos he read without one mistake.','His Zaidy smiled.'],q:'Tap the <b>cause</b> of reading with no mistakes.',ok:[0],no:{1:'That is the effect.',2:'That came after, because of the great reading.'},why:'Practice made it perfect.'},
 {k:'choice',text:'The bakery ran out of challah early on Friday. So Abba baked his own.',q:'What was the <b>effect</b> of the bakery running out?',opts:[['Abba baked challah.',true],['It was Friday.','That is when it happened, not what it caused.'],['The bakery ran out.','That is the cause.']],why:'“So” points to the effect.'},
 {k:'write',make:true,pic:'g4-bridge-c4',q:'Write why the bridge broke. Use “because”.',frame:'___ because ___.',ph:'The bridge broke because …',checks:[['It tells what happened','broke|snap|fell|crack'],['It uses “because”','because'],['It gives a real reason','sand|heavy|weight|glue|much|weak|bucket']],model:'The bridge broke because the bucket of sand was too heavy.'}],
game:{name:'Domino Run',intro:'Match the cause to its effect. Fast!',cards:[
 {q:'You drop a glass, so …',o:['it breaks.','it fills.','it shines.']},{q:'It snowed a lot, so …',o:['school closed.','the grass grew.','it got hot.']},{q:'He studied hard, so …',o:['he knew the answers.','he was late.','he got wet.']},{q:'The tire got a hole, so …',o:['it went flat.','it got bigger.','it turned red.']},{q:'Why is the floor wet?',o:['The cup spilled.','The floor is brown.','It is Tuesday.']},{q:'Why did the baby cry?',o:['He was hungry.','He was asleep.','He is little.']},{q:'Why are the leaves falling?',o:['It is fall.','Trees are tall.','Birds sing.']},{q:'Which word shows a cause?',o:['because','and','the']}]}},

{id:'g3-mult',g:'Grade 3',subj:'Math',title:'Equal Groups',skill:'Use multiplication for equal groups',pic:'core-math-ops0402-today',
today:'use multiplication to count equal groups fast.',
why:'When things come in equal groups, like cookies on plates or chairs in rows, multiplying is a shortcut for adding again and again.',
frame:'<b>__</b> groups of <b>__</b> = <b>__ × __</b> = <b>__</b>',
how:['How many groups are there?','How many are in each group?','Groups × in each = total.'],
start:{
 warm:{k:'choice',q:'3 + 3 + 3 + 3 = ?',opts:[['12',true],['9','Count again: there are four 3s.'],['33','We add the 3s, not write them next to each other.']],why:'Four 3s make 12.'},
 tryit:{k:'choice',pic:'core-math-ops0402-today',vis:groups(4,3),q:'4 plates, 3 cookies on each. How many cookies?',opts:[['12',true],['7','That is 4 + 3. But there are 3 cookies on each of the 4 plates.'],['43','Count the cookies.']],why:'4 groups of 3 is 12.'}},
watch:{title:'Watch me count equal groups',vis:groups(5,2,'🍎'),
 steps:[{q:'How many groups?',a:'5 bowls.'},{q:'How many in each group?',a:'2 apples in each.'},{q:'Groups × in each.',a:'5 × 2 = 10. (Check: 2, 4, 6, 8, 10.)'}],
 result:'<b>5</b> groups of <b>2</b> = <b>5 × 2</b> = <b>10</b>'},
together:[
 {k:'choice',vis:groups(3,4,'🍩'),q:'Which multiplication matches?',hint:'Count the groups first. Then count how many are in one group.',opts:[['3 × 4',true],['3 + 4','That adds the numbers. We need 3 groups of 4.'],['4 × 4','Count the groups again.']],why:'3 groups of 4.',walk:['There are 3 plates.','Each plate has 4.','3 × 4 = 12.']},
 {k:'choice',vis:array(3,5,'🪑'),q:'Chairs in rows. How many chairs?',hint:'Each row is a group. How many rows? How many in each row?',opts:[['15',true],['8','That is 3 + 5. There are 3 rows of 5.'],['35','Count by 5s: 5, 10, 15.']],why:'3 rows × 5 = 15.',walk:['3 rows.','5 chairs in each row.','5, 10, 15.']}],
own:[
 {k:'choice',vis:groups(6,2,'🧦'),q:'How many socks?',opts:[['12',true],['8','That is 6 + 2.'],['62','Count the socks.']],why:'6 × 2 = 12.'},
 {k:'choice',q:'Which picture shows <b>4 × 3</b>?',vis:`<div style="display:grid;gap:10px"><div><b>A</b> ${groups(4,3,'⚽').replace(/92px/g,'70px')}</div><div><b>B</b> ${groups(3,3,'⚽').replace(/92px/g,'70px')}</div></div>`,opts:[['A',true],['B','B has 3 groups of 3. We need 4 groups of 3.']],keep:true,why:'4 groups of 3.'},
 {k:'choice',text:'The shul has 6 tables for the kiddush. Each table gets 5 bottles of seltzer.',q:'How many bottles?',opts:[['30',true],['11','That adds 6 + 5. Each of 6 tables gets 5.'],['25','That is 5 × 5. There are 6 tables.']],why:'6 × 5 = 30.',walk:['Groups: 6 tables.','In each: 5 bottles.','6 × 5 = 30.']}],
show:[
 {k:'choice',vis:groups(2,5,'🍓'),q:'How many strawberries?',opts:[['10',true],['7','That is 2 + 5.'],['25','There are 2 groups, not 5.']],why:'2 × 5 = 10.'},
 {k:'choice',vis:array(4,4,'🪑'),q:'How many chairs?',opts:[['16',true],['8','That is 4 + 4.'],['12','Count by 4s: 4, 8, 12, 16.']],why:'4 × 4 = 16.'},
 {k:'choice',text:'Eli has 3 packs of markers. Each pack has 8 markers.',q:'How many markers?',opts:[['24',true],['11','That is 3 + 8.'],['16','That is 2 packs. He has 3.']],why:'3 × 8 = 24.'},
 {k:'choice',text:'7 boys each bring 2 apples to the class party.',q:'Which shows it?',opts:[['7 × 2',true],['7 + 2','Each boy brings 2. That is groups.'],['7 × 7','Each boy brings 2, not 7.']],why:'7 groups of 2.'},
 {k:'build',make:true,vis:groups(4,5,'🍪'),q:'Build the number sentence.',slots:['groups','×','in each','=','total'],tiles:[['4',0],['×',1],['5',2],['=',3],['20',4],['9',-1,'9 is 4 + 5. We are multiplying.'],['+',-1,'Equal groups means ×.']],why:'4 × 5 = 20!'}],
game:{name:'Fast Groups',intro:'How many in all? Go!',cards:[
 {v:groups(2,3),q:'How many?',o:['6','5','23']},{v:groups(5,1,'⭐'),q:'How many?',o:['5','6','1']},{v:groups(3,3,'🍎'),q:'How many?',o:['9','6','33']},{q:'4 × 2 = ?',o:['8','6','42']},{q:'5 × 3 = ?',o:['15','8','53']},{q:'3 rows of 6 chairs?',o:['18','9','36']},{q:'2 groups of 10?',o:['20','12','210']},{q:'6 × 2 = ?',o:['12','8','62']}]}},
];
