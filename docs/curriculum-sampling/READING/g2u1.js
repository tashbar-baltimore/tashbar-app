/* READING · GRADE 2 · UNIT 1: Good readers ask questions (RL.2.1)
   Every page, picture and line comes from the Grade 2 chapter books the boys read (texts/F/F.G2.*). */
const U1='Unit 1 · Good readers ask questions';
window.LESSONS=[
{id:'r2-u1-who',unit:U1,g:'Grade 2',subj:'Reading · Unit 1 · Lesson 1',title:'Who Did It?',skill:'Answer a “who” question from the page',pic:'g2-robot-c2p1',
today:'answer “who” questions. The page tells you who.',
why:'A good reader always knows who did what.',
frame:'<b>Who</b> did it? <b>___</b> did.',
how:['Does it ask “who”? Then the answer is a person.','Find the words from the question on the page.','The name next to them is your answer.'],
start:{
 warm:{k:'choice',q:'A “who” question asks about …',opts:[['a person',true],['a place','A place is a “where” question.'],['a time','A time is a “when” question.']],why:'Who = a person.'},
 tryit:{k:'choice',pic:'g2-robot-c1p3',text:['Shmuli went to see Dov.','Dov was making a rocket from a box.','“I can’t bring Hop,” said Shmuli.'],q:'Who was making a rocket?',opts:[['Dov',true],['Shmuli','Shmuli went to see him. Find “making a rocket”.'],['Hop','Hop stayed home.']],why:'“Dov was making a rocket.”'}},
watch:{title:'Watch me: Who made a plan?',pic:'g2-robot-c2p1',text:['They got a basket and two paper cups.','They got a tin can and some tape.','Dov made a plan on paper.'],
 steps:[{q:'Does it ask “who”?',a:'Yes. So the answer is a person.'},{q:'Find “made a plan” on the page.',a:'Here: “Dov made a plan on paper.”',hl:[2]},{q:'Who is next to those words?',a:'Dov!'}],
 result:'Who made a plan? <b>Dov</b> did.'},
Q:'Who did it?',
together:{pic:'g2-clue-c1p3',text:['They ran to the fruit trees.','A blue card hung on a branch.','Eli grabbed it.','“Clue two,” said Shmuli.'],steps:[
 {q:'Who grabbed the card? Is the answer a person or a place?',k:'choice',opts:[['a person',true],['a place','“Who” asks for a person.']],a:'A person.'},
 {q:'Find the word “grabbed”. Tap that sentence.',k:'tap',ok:[2],nomsg:'Look for “grabbed”.',a:'“Eli grabbed it.”',hl:[2]},
 {q:'So who grabbed the card?',k:'choice',opts:[['Eli',true],['Shmuli','Shmuli read the clue. Who grabbed it?'],['Pita','Pita is not on this page.']],a:'Eli did.'}]},
own:[
 {k:'choice',pic:'g2-bear-c1p3',text:['Eli tiptoed to Shmuli’s bed.','He gave him a shake.','“Shmuli! Wake up!”'],q:'Who tiptoed to the bed?',opts:[['Eli',true],['Shmuli','Eli tiptoed TO Shmuli’s bed.'],['Abba','Abba is not on this page.']],walk:['It asks “who”: a person.','Find “tiptoed”.','“Eli tiptoed.”']},
 {k:'choice',pic:'g2-camp-c2p2',text:['They set it up again.','Flop! Down it came again.','This time Hop was stuck inside.','Dov’s Abba came out to help.'],q:'Who came out to help?',opts:[['Dov’s Abba',true],['Hop','Hop was stuck. Who helped?'],['Eli','Find “came out to help”.']],walk:['A person.','Find “came out to help”.','“Dov’s Abba came out to help.”']},
 {k:'choice',pic:'g2-robot-c3p2',text:['Shmuli pressed the red button.','Nothing!','Then the basket began to shake.','“He can hop!” said Dov.'],q:'Who pressed the button?',opts:[['Shmuli',true],['Dov','Dov said “He can hop!” Who pressed?'],['Rabbi Gold','Find “pressed”.']],walk:['A person.','Find “pressed”.','“Shmuli pressed the red button.”']}],
show:[
 {k:'choice',pic:'g2-turtle-c1p3',text:['Shmuli bent down to look.','It was a little turtle!','It had a green shell.'],q:'Who bent down to look?',opts:[['Shmuli',true],['Eli','Find “bent down”.'],['Abba','Find “bent down”.']]},
 {k:'choice',pic:'g2-clue-c3p3',text:['Zeidy stepped out with a smile.','“Did you find all the clues?”','“Not all,” said Eli.','“Pita ate one!”'],q:'Who ate a clue?',opts:[['Pita',true],['Eli','Eli SAID it. Who ate it?'],['Zeidy','Find “ate one”.']]},
 {k:'build',make:true,pic:'g2-draw-c2p1',text:['Shmuli found a crack in the wall.','He looked in.','He saw a boy with a box of chalk.'],q:'Who found a crack? Tap the pieces to answer.',slots:['Who','did what'],tiles:[['Shmuli',0],['found a crack in the wall.',1],['Shaul',-1,'Shaul is behind the wall. Who found the crack?'],['saw a hawk.',-1,'Read it again. What did he find?']],why:'Shmuli found a crack in the wall.'}],
game:{name:'Who Did It?',intro:'Read the line. Who did it? Be fast!',cards:[
 {q:'“Dov gave the ball a big kick.” Who kicked?',o:['Dov','Shmuli','Hop']},{q:'“Shmuli put on his glasses.” Who?',o:['Shmuli','Eli','Abba']},{q:'“Eli put on his boots.” Who?',o:['Eli','Dov','Pita']},{q:'“Pita smelled something sweet.” Who?',o:['Pita','Hop','Zeidy']},{q:'“Shaul held up the ball.” Who?',o:['Shaul','Dov','Shmuli']},{q:'“Rabbi Gold smiled.” Who?',o:['Rabbi Gold','Abba','Eli']},{q:'“Abba gave them a box of cupcakes.” Who?',o:['Abba','Dov','Zeidy']},{q:'“Hop hid behind the basket.” Who?',o:['Hop','Pickle','Pita']}]}},

{id:'r2-u1-where',unit:U1,g:'Grade 2',subj:'Reading · Unit 1 · Lesson 2',title:'Where and When?',skill:'Answer “where” and “when” questions from the page',pic:'g2-draw-c1p1',
today:'answer “where” and “when” questions.',
why:'Where and when help you picture the story.',
frame:'Where? <b>On ___</b>. When? <b>In ___</b>.',
how:['Where asks for a place. When asks for a time.','Place words: in, at, on, by. Time words: day, night, morning.','Answer with the words on the page.'],
start:{
 warm:{k:'choice',q:'Which one is a <b>when</b> word?',opts:[['morning',true],['barn','A barn is a place. That is “where”.'],['Dov','Dov is a person. That is “who”.']],why:'Morning is a time.'},
 tryit:{k:'choice',pic:'g2-clue-c1p1',text:['It was Tuesday at Zeidy’s farm.','Shmuli and Eli sat down to eat.'],q:'Where were the boys?',opts:[['at Zeidy’s farm',true],['on Tuesday','Tuesday is when, not where.'],['at school','Look for “at” on the page.']],why:'“at Zeidy’s farm”.'}},
watch:{title:'Watch me: Where were the puddles? When?',pic:'g2-turtle-c1p1',text:['It rained all night.','In the morning, there were puddles all over the sidewalk.'],
 steps:[{q:'Where asks for a place. Find a place word.',a:'“all over the sidewalk”. A place!',hl:[1]},{q:'When asks for a time. Find a time word.',a:'“In the morning”. A time!',hl:[1]},{q:'Say both.',a:'The puddles were on the sidewalk, in the morning.'}],
 result:'Where? <b>On the sidewalk.</b> When? <b>In the morning.</b>'},
Q:'Where? When?',
together:{pic:'g2-draw-c1p1',text:['It was a warm day in August.','Shmuli and Dov played ball on the lawn.','Hop sat on the grass.'],steps:[
 {q:'When did they play? Tap the time words.',k:'tap',ok:[0],nomsg:'Look for a day or a month.',a:'“a warm day in August”',hl:[0]},
 {q:'Where did the boys play? Tap the place.',k:'tap',ok:[1],no:{2:'That is where Hop sat. Where did the boys play?'},nomsg:'Look for “on”.',a:'“on the lawn”',hl:[1]},
 {q:'Put it together.',k:'choice',opts:[['They played on the lawn on a warm August day.',true],['They played on the grass at night.','Read it again. Was it night?'],['They played at school.','School is not on this page.']],a:'On the lawn, on a warm day in August.'}]},
own:[
 {k:'choice',pic:'g2-camp-c1p1',text:['On Sunday, Dov came over with a big smile.','“A campout in my backyard!”'],q:'When did Dov come over?',opts:[['on Sunday',true],['in the backyard','That is where, not when.'],['at night','Look for a day word.']],walk:['When = a time.','Find a day word.','“On Sunday.”']},
 {k:'choice',pic:'g2-bear-c1p2',text:['Creak. Creak.','Something was on the stairs.','Eli sat up in bed.'],q:'Where was the something?',opts:[['on the stairs',true],['in bed','That is where Eli was.'],['at the farm','Find “something was”.']],walk:['Where = a place.','Find “Something was”.','“on the stairs”.']},
 {k:'choice',pic:'g2-turtle-c3p4',text:['They took Pickle to the pond by the park.','He paddled away.'],q:'Where did they take Pickle?',opts:[['to the pond by the park',true],['to school','Find “took Pickle to”.'],['to the tub','He lived in the tub before. Where now?']],walk:['Where = a place.','Find “took Pickle to”.','“the pond by the park”.']}],
show:[
 {k:'choice',pic:'g2-camp-c3p1',text:['It was still dark.','Hop was thumping his foot on Shmuli’s sleeping bag.'],q:'When did Hop wake Shmuli?',opts:[['when it was still dark',true],['on the sleeping bag','That is where.'],['at lunch','Find a time word.']]},
 {k:'choice',pic:'g2-clue-c3p1',text:['Sniff, sniff.','Pita smelled something sweet.','He went right to the old red barn.'],q:'Where did Pita go?',opts:[['to the old red barn',true],['to his pen','Read it: “He went right to …”'],['in the morning','That is when, not where.']]},
 {k:'write',make:true,pic:'g2-robot-c1p1',text:['At school, Rabbi Gold had big news.','“Bring something fun for show and tell!”'],q:'Where did Rabbi Gold have big news? Write it.',frame:'Rabbi Gold had big news ___.',checks:[['It tells the place','school|class'],['It ends with a period','[.!]\\s*$']],model:'Rabbi Gold had big news at school.'}],
game:{name:'Where or When?',intro:'Is it a place or a time? Go!',cards:[
 {q:'“on the lawn”',o:['where','when']},{q:'“in the morning”',o:['when','where']},{q:'“at Zeidy’s farm”',o:['where','when']},{q:'“on Sunday”',o:['when','where']},{q:'“by the park”',o:['where','when']},{q:'“late at night”',o:['when','where']},{q:'“in the tent”',o:['where','when']},{q:'“in August”',o:['when','where']}]}},

{id:'r2-u1-what',unit:U1,g:'Grade 2',subj:'Reading · Unit 1 · Lesson 3',title:'What Happened?',skill:'Tell what happened on a page',pic:'g2-camp-c2p1',
today:'tell what happened on a page, in one short sentence.',
why:'If you can say what happened, you understood it.',
frame:'What happened? <b>___</b>.',
how:['Who is on the page?','What did they do? Find the action words.','Say it in one short sentence.'],
start:{
 warm:{k:'choice',q:'Which one tells what <b>happened</b>?',opts:[['The ball went over the wall.',true],['The ball.','That only names a thing. What did it do?'],['A big red ball.','That tells what it looks like.']],why:'It tells what the ball did.'},
 tryit:{k:'choice',pic:'g2-draw-c1p2',text:['The ball went over the tall wall.','Thump!','“Oh no,” said Shmuli.'],q:'What happened?',opts:[['The ball went over the wall.',true],['Shmuli kicked the wall.','Read it again.'],['The ball broke.','The page does not say that.']],why:'“The ball went over the tall wall.”'}},
watch:{title:'Watch me: What happened?',pic:'g2-camp-c2p1',text:['The boys set up the tent.','Up it went.','Then flop! Down it came.','Eli was stuck inside.'],
 steps:[{q:'Who is on the page?',a:'The boys, and Eli.'},{q:'What did they do? Find the action words.',a:'set up … came down … stuck.',hl:[0,2,3]},{q:'Say it in one short sentence.',a:'The tent fell down on Eli.'}],
 result:'What happened? <b>The tent fell down on Eli.</b>'},
Q:'What happened?',
together:{pic:'g2-robot-c3p3',text:['Out of the basket hopped … the real Hop!','Robo-Hop fell on the rug.','Clank!'],steps:[
 {q:'Who is on the page?',k:'choice',opts:[['Hop and Robo-Hop',true],['Rabbi Gold','He is not on this page.'],['Pita','Pita is at the farm.']],a:'Hop and Robo-Hop.'},
 {q:'What did the real Hop do? Tap it.',k:'tap',ok:[0],nomsg:'Find “hopped”.',a:'He hopped out of the basket.',hl:[0]},
 {q:'So what happened?',k:'choice',opts:[['The real Hop hopped out of the basket.',true],['Robo-Hop hopped away.','Robo-Hop fell. Who hopped?'],['Hop stayed home.','Read the first line.']],a:'The real Hop hopped out!'}]},
own:[
 {k:'choice',pic:'g2-clue-c1p4',text:['They ran to Pita’s pen.','Pita was chewing on something.','Something blue!','“Pita is eating clue three!”'],opts:[['Pita was eating a clue.',true],['Pita ran away.','Read it again.'],['Eli ate a clue.','Who was chewing?']],walk:['Who: Pita.','Action: chewing … eating.','Pita was eating a clue.']},
 {k:'choice',pic:'g2-bear-c3p1',text:['Click! The light went on.','There stood Abba, in his slippers!','In his arms was a giant teddy bear.'],opts:[['The light went on. It was Abba with a teddy bear.',true],['A real bear came in.','Look again: who stood there?'],['Eli went to sleep.','Not on this page.']],walk:['Who: Abba.','Action: the light went on; Abba stood there.','It was Abba with a teddy bear!']},
 {k:'choice',pic:'g2-turtle-c3p1',text:['The next morning, Eli ran to the tub.','It was empty!','“Pickle is gone!” he called.'],opts:[['Pickle was gone from the tub.',true],['Pickle ate an apple.','That was the day before.'],['Eli lost his boots.','Read it again.']],walk:['Who: Eli, and Pickle.','Action: ran … empty … gone.','Pickle was gone!']}],
show:[
 {k:'choice',pic:'g2-draw-c3p3',text:['Shaul gave the ball a big kick.','Up, up, up!','It sailed over the wall.'],opts:[['Shaul kicked the ball over the wall.',true],['Shaul fell down.','He was afraid he would. What happened?'],['Dov kicked the ball.','Who kicked it this time?']]},
 {k:'choice',pic:'g2-story-c1p4',text:['He wrote one line.','Then he erased it.','He wrote another line.','He erased that too.'],opts:[['Shmuli kept writing and erasing.',true],['Shmuli finished his page.','Not yet!'],['Shmuli drew a hawk.','Read it again.']]},
 {k:'write',make:true,pic:'g2-camp-c3p3',text:['The sun came up over the rooftops.','It was the best sunrise ever.','The boys sat and did not say a thing.'],q:'What happened? Write it in one short sentence.',frame:'The sun ___.',checks:[['It tells about the sun','sun'],['It says what the sun did','came up|rose|rise|up']],model:'The sun came up over the rooftops.'}],
game:{name:'What Happened?',intro:'Pick what happened. Quick!',cards:[
 {q:'“Splash! Eli jumped in the biggest puddle.”',o:['Eli jumped in a puddle.','Eli went to sleep.','Eli ate a plum.']},{q:'“Shaul’s face turned pink.”',o:['Shaul’s face got pink.','Shaul fell down.','Shaul drew a hawk.']},{q:'“Pickle hid in his shell.”',o:['Pickle hid.','Pickle ran away.','Pickle ate.']},{q:'“The boys tugged and tugged.”',o:['The boys pulled hard.','The boys slept.','The boys ate.']},{q:'“Robo-Hop fell on the rug.”',o:['Robo-Hop fell.','Robo-Hop hopped.','Robo-Hop talked.']},{q:'“Shmuli hugged him.”',o:['Shmuli gave a hug.','Shmuli cried.','Shmuli ran.']},{q:'“Click! The light went on.”',o:['The light went on.','The door shut.','The bear ran.']},{q:'“Hop ate the bits that fell.”',o:['Hop ate crumbs.','Hop hid.','Hop slept.']}]}},

{id:'r2-u1-why',fresh:true,unit:U1,g:'Grade 2',subj:'Reading · Unit 1 · Lesson 4',title:'Why Did It Happen?',skill:'Answer a “why” question with “because”',pic:'g2-bear-c1p1',
today:'find out WHY things happen in a story',
hello:'Hi! Today you are a <b>WHY detective</b>. 🔎<br>Here is a secret: the book always tells you why. It hides the answer close by. I will show you where to look!',
why:'You will read <b>The Bear on the Stairs</b>, one page at a time.',
frame:'Why? <b>Because ___.</b>',
book:'The Bear on the Stairs',
how:['Ask: why did it happen?','The answer is close by. Read the line just before it, or just after it.','Answer with “because”.'],
steps1:['Remember: the why is close by. Read just before or just after. Then say “because”.'],
start:{
 warm:{k:'choice',talk:'Let’s warm up! 🙂 When someone asks you <b>why</b>, there is one special word you use to answer.',q:'Which word starts a “why” answer?',opts:[['because',true],['where','“Where” is for a place.'],['who','“Who” is for a person.']],why:'“Why?” “<b>Because</b> …” You will use it all day!'},
 tryit:{k:'choice',talk:'Here is the first page of our story. Just try it! If it is hard, that’s OK. That’s how we learn.',pic:'g2-bear-c1p1',text:['It was late.','Eli was in bed.','But he could not sleep.','Tomorrow was his birthday!'],q:'Why couldn’t Eli sleep?',opts:[['because tomorrow was his birthday',true],['because he was hungry','Hmm, the page does not say that. Read the last line.'],['because the bed was too small','Hmm, the page does not say that.']],why:'Tomorrow was his birthday! Who could sleep? 🎉'}},
watch:{title:'Why was Eli scared?',pic:'g2-bear-c1p2',text:['Creak. Creak.','Something was on the stairs.','Eli sat up in bed.','He was scared.'],
 steps:[{say:'Look! It says <b>He was scared.</b> Hmm… but WHY was he scared? 🤔',hl:[3]},{say:'The answer is close by. I read the line just before… <b>Something was on the stairs!</b> That is why!',hl:[1]},{q:''}],
 result:'So my answer is: He was scared <b>because something was on the stairs.</b> 😮'},
Q:'Why?',
together:{ask:'Why did Eli grab Shmuli’s arm?',lit:[3],pic:'g2-bear-c1p4',text:['Shmuli put on his glasses.','The boys peeked out the door.','A big brown shape came up the stairs!','Eli grabbed Shmuli’s arm.'],steps:[
 {talk:'🤝 Now we do one <b>together</b>. Look: Eli grabbed Shmuli’s arm. I lit it up. Why would he do that? The reason is close by!',q:'Read the line just before it. Tap the line that tells why.',k:'tap',ok:[2],nomsg:'Try the line right before “Eli grabbed Shmuli’s arm.”',a:'A big brown shape came up the stairs! That’s scary!',hl:[2]},
 {talk:'You found it! 👏 A big brown shape was coming. No wonder he grabbed Shmuli!',q:'Now tap the answer that starts with “because”.',k:'choice',opts:[['Because a big brown shape came up the stairs.',true],['Because he could not see.','Hmm. Read the line you tapped.'],['Because it was his birthday.','That is why he could not sleep. Read the line you tapped.']],a:'Because a big brown shape came up the stairs.'}]},
own:[
 {ask:'Why did Eli think it was a bear?',lit:[3],pic:'g2-bear-c2p1',pos:'center 12%',text:['The shape had brown fur.','It had a big round head.','It was so big!','“It’s a bear!” said Eli.'],steps:[
  {talk:'Now <b>you</b> try. I will still help a little. 🙂 Eli says, “It’s a bear!” 🐻 Why does he think so? The clues are right before.',q:'Tap a line that tells why.',k:'tap',ok:[0,1,2],nomsg:'Try a line before Eli talks.',a:'Brown fur, a big round head, so big… that sounds like a bear!',hl:[0,1,2]},
  {talk:'Great detective work! 🔎',q:'Now tap the answer that starts with “because”.',k:'choice',opts:[['Because it had brown fur and a big round head.',true],['Because it growled at him.','Did it growl? The page does not say that.'],['Because Abba told him.','The page does not say that.']],a:'Because it had brown fur and a big round head.'}]},
 {k:'choice',remind:true,talk:'You are getting good at this! Shmuli grabs the pear. 🍐 Why? Read what he says next.',pic:'g2-bear-c2p3',text:['Shmuli grabbed the pear.','“If it is a bear,” he said,','“I will give it a pear.”'],q:'Why did Shmuli grab the pear?',opts:[['because he would give it to the bear',true],['because he was hungry','Hmm. Read what Shmuli said.'],['because Eli asked for it','The page does not say that.']],why:'He wants to give it to the bear! Smart thinking, Shmuli.',walk:['Shmuli grabbed the pear. Why?','Read the line just after: “I will give it a pear.”','Answer: because he would give it to the bear.']},
 {k:'choice',talk:'This one is all by yourself. You can do it! 💪 Eli hides behind a chair. Why?',pic:'g2-bear-c2p4',pos:'center 0%',text:['“Who is there?” called Shmuli.','The bear did not speak.','It just came up, step by step.','Eli hid behind a chair.'],q:'Why did Eli hide behind a chair?',opts:[['because the bear kept coming up',true],['because Shmuli called out','Shmuli asked who was there. Now read what the bear did.'],['because he was playing a game','The page does not say that.']],why:'Step by step, it kept coming! I would hide too.',walk:['Eli hid behind a chair. Why?','Read the line just before: “It just came up, step by step.”','Answer: because the bear kept coming up.']}],
show:[
 {k:'choice',talk:'Show me what you know! Get 3 right in a row. ⭐ Look, it was Abba all along!',pic:'g2-bear-c3p2',text:['“Shh!” said Abba.','“This bear is a surprise.','It is for tomorrow!','I had to hide it.”'],q:'Why did Abba hide the bear?',opts:[['because it was a surprise',true],['because Eli was scared of it','Hmm. Read what Abba said.'],['because it was broken','The page does not say that.']],why:'A birthday surprise! 🎁',walk:['Abba hid the bear. Why?','Read just before it: “This bear is a surprise.”','Answer: because it was a surprise.']},
 {k:'choice',talk:'Everyone is smiling now. 😄 Why?',pic:'g2-bear-c3p3',text:['Then they saw Hop.','Hop sat on the bear like a hat.','Shmuli began to grin.'],q:'Why did Shmuli grin?',opts:[['because Hop sat on the bear like a hat',true],['because Abba was mad','Was Abba mad? Read it again.'],['because he got a gift','The page does not say that.']],why:'A bunny hat on a bear! That is funny. 🐰',walk:['Shmuli began to grin. Why?','Read the line just before: “Hop sat on the bear like a hat.”','Answer: because Hop sat on the bear like a hat.']},
 {k:'write',make:true,talk:'Last one! This time <b>you</b> write the answer. ✏️ Start with the words in the box.',pic:'g2-bear-c3p4',text:['Shmuli gave the pear to the bear.','Eli hugged the bear.','“His name is Pear Bear!” said Eli.'],q:'Why did Eli name him Pear Bear?',frame:'Eli named him Pear Bear because ___.',checks:[['I used “because”.','because'],['I told about the pear.','pear']],model:'Eli named him Pear Bear because Shmuli gave the bear a pear.',why:'You wrote a real “why” answer. Wow!'}],
game:{name:'Because!',intro:'Quick! Match each why to its because. All from The Bear on the Stairs.',cards:[
 {q:'Why couldn’t Eli sleep?',o:['because tomorrow was his birthday','because he was hungry','because it was noisy']},{q:'Why was Eli scared?',o:['because something was on the stairs','because it was cold','because Shmuli yelled']},{q:'Why did Eli shake Shmuli?',o:['to wake him up','because Shmuli was cold','because it was morning']},{q:'Why did Eli hide?',o:['because the bear kept coming up','because he was playing','because Abba called him']},{q:'Why did Shmuli grab the pear?',o:['to give it to the bear','because he was hungry','because Eli wanted it']},{q:'Why did Abba hide the bear?',o:['because it was a surprise','because it was broken','because it was Shmuli’s']},{q:'Why did Shmuli grin?',o:['because Hop sat on the bear like a hat','because Abba sang','because he found a toy']},{q:'A why answer starts with …',o:['because','who','where']}]}},

{id:'r2-u1-how',unit:U1,g:'Grade 2',subj:'Reading · Unit 1 · Lesson 5',title:'How Did He Feel?',skill:'Tell how a person feels, with a clue from the page',pic:'g2-bear-c2p2',
today:'tell how a person feels, and find the clue that shows it.',
why:'Books don’t always say the feeling. They give you a clue.',
frame:'He felt <b>___</b>. The clue is <b>___</b>.',
how:['What did he do or say? How did his face look?','What feeling makes a person do that?','Say the feeling, then the clue.'],
start:{
 warm:{k:'choice',q:'Your friend says, “Great job!” Your face turns pink. You feel …',opts:[['shy and happy',true],['angry','Would a kind word make you angry?'],['sleepy','Pink cheeks are not sleepy.']],why:'A kind word can make you shy and happy.'},
 tryit:{k:'choice',pic:'g2-bear-c1p2',text:['Creak. Creak.','Something was on the stairs.','Eli sat up in bed.','He stared at the door.'],q:'How did Eli feel?',opts:[['scared',true],['silly','Creaks at night are not silly.'],['hungry','Read what he did.']],why:'He sat up and stared. He was scared.'}},
watch:{title:'Watch me: How did Shmuli feel?',pic:'g2-bear-c2p2',text:['“Bears do not live on Maple Street,” said Shmuli.','But his voice was very, very small.'],
 steps:[{q:'What did he do or say?',a:'He said bears don’t live here. But his voice was very small.',hl:[1]},{q:'What feeling makes a voice small?',a:'Being scared.'},{q:'Say the feeling, then the clue.',a:'Shmuli felt scared. The clue: his voice was very, very small.'}],
 result:'He felt <b>scared</b>. The clue is <b>his voice was very small</b>.'},
Q:'How did he feel?',
together:{pic:'g2-robot-c3p4',text:['All the boys clapped.','Rabbi Gold smiled.','“Hop can stay for the day,” he said.'],steps:[
 {q:'What did Rabbi Gold do? Tap it.',k:'tap',ok:[1],no:{0:'That is what the boys did.'},nomsg:'Find Rabbi Gold.',a:'“Rabbi Gold smiled.”',hl:[1]},
 {q:'What feeling makes you smile?',k:'choice',opts:[['happy',true],['angry','Do angry people smile?'],['scared','Scared people don’t smile.']],a:'Happy.'},
 {q:'Say the feeling, then the clue.',k:'choice',opts:[['He felt happy. He smiled.',true],['He felt angry. He said no.','He said Hop can stay!'],['He felt sad. He clapped.','The boys clapped.']],a:'He felt happy. He smiled.'}]},
own:[
 {k:'choice',pic:'g2-clue-c2p4',text:['Eli sat on a hay bale.','“We will never find it,” he said.'],q:'How did Eli feel?',opts:[['like giving up',true],['excited','Would he say “never”?'],['proud','He did not find it.']],walk:['He sat down. He said “never”.','That feeling is giving up.','He felt like giving up.']},
 {k:'choice',pic:'g2-draw-c2p4',text:['“You can draw so well!”','Shaul’s face turned pink.'],q:'How did Shaul feel?',opts:[['shy and happy',true],['angry','A kind word made his face pink.'],['cold','His face got pink from a kind word.']],walk:['A kind word. His face turned pink.','That is shy and happy.','He felt shy and happy.']},
 {k:'choice',pic:'g2-turtle-c2p3',text:['Eli gave Pickle a bit of apple.','Pickle took a little bite.','Then he took a big bite.','The boys began to giggle.'],q:'How did the boys feel?',opts:[['happy and silly',true],['scared','Do scared boys giggle?'],['tired','Find “giggle”.']],walk:['They giggled.','Giggling is happy and silly.','They felt happy and silly.']}],
show:[
 {k:'choice',pic:'g2-robot-c1p2',text:['“No pets in class.','Hop has to stay home.”','Shmuli’s smile went away.'],q:'How did Shmuli feel?',opts:[['sad',true],['happy','His smile went AWAY.'],['scared','Find “smile went away”.']]},
 {k:'choice',pic:'g2-story-c3p3',text:['“You wrote a whole book on one page!”','Shmuli smiled a big, happy smile.'],q:'How did Shmuli feel?',opts:[['proud',true],['bored','A big, happy smile is not bored.'],['worried','He smiled big.']]},
 {k:'build',make:true,pic:'g2-bear-c1p4',text:['A big brown shape came up the stairs!','Eli grabbed Shmuli’s arm.'],q:'How did Eli feel? Tap the pieces.',slots:['He felt','The clue is'],tiles:[['scared',0],['he grabbed Shmuli’s arm.',1],['happy',-1,'Do you grab an arm when you are happy?'],['it was his birthday.',-1,'That is not on this page.']],why:'He felt scared. The clue is he grabbed Shmuli’s arm.'}],
game:{name:'Feelings Detective',intro:'Read the clue. Name the feeling!',cards:[
 {q:'His smile went away.',o:['sad','happy','silly']},{q:'He jumped up and cheered.',o:['excited','sleepy','scared']},{q:'His voice was very small.',o:['scared','proud','angry']},{q:'He giggled and giggled.',o:['silly','sad','angry']},{q:'He stomped his foot and yelled.',o:['angry','calm','shy']},{q:'He yawned and rubbed his eyes.',o:['tired','excited','proud']},{q:'His face turned pink after “Great job!”',o:['shy and happy','angry','cold']},{q:'He hugged his new teddy bear.',o:['happy','scared','bored']}]}}
];
window.HUB={title:'Reading, Grades 2 to 8',intro:'One subject, all the way up. Grade 2, Unit 1 is built in full: 5 lessons on the boys’ own Grade 2 chapter books, every page with its own picture. The whole plan for Grades 2 to 8 is below the lessons.'};
