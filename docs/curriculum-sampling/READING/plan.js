/* The whole Reading plan: the ladder (Grades 2-8) and the Grade 2 year. */
const LADDER=[
 ['Ask and prove','who/what/where/when/why/how, from the page','answer with words from the text','details and examples; first inferences','quote exactly','cite evidence','several pieces of evidence','the strongest evidence'],
 ['Order and summary','retell beginning, middle, end','retell; recount a fable','summarize a story','summarize a story or text','objective summary','summary that follows how it develops','objective summary of a whole text'],
 ['The lesson (theme)','the lesson of the story','the lesson, and how the author shows it','theme from details','theme from how characters respond','how a theme is built','how a theme develops over the text','theme and how the plot carries it'],
 ['Characters','how a character feels and responds','traits, reasons, feelings','a character in depth','compare two characters','how a character changes','how setting shapes people','what words and actions reveal'],
 ['Words and language','sound and feeling words','literal and not literal','similes, metaphors, idioms','figurative language','connotation: the feeling of a word','sound, rhyme, repetition','tone and word choice; analogies'],
 ['Structure and voice','beginning and end; different voices','chapters and scenes; my view vs the narrator','poem, play, story; 1st and 3rd person','how chapters fit; the narrator’s view','how one part fits the whole','how form shapes meaning','compare structures; dramatic irony'],
 ['True texts: main idea','main topic and key details','main idea and key details','main idea and summary','two or more main ideas','central idea and summary','two central ideas','how a central idea develops'],
 ['Text features and structure','headings, captions, bold words, labels','text features and search tools','time order, compare, cause, problem-solution','compare structures','how a section fits','how the structure organizes ideas','how a paragraph is built'],
 ['Connections','steps and events in order','sequence, cause and effect','explain why, using the text','how people and events connect','how an idea is introduced and shown','how people, events and ideas affect each other','connections, comparisons, analogies'],
 ['Author’s reason and argument','the author’s main purpose','my view vs the author’s','reasons and evidence for a point','which reasons support which points','trace and judge an argument','judge the reasoning','relevant and sufficient evidence'],
 ['Two texts','two books on one topic','key points of two texts','put two texts together','several texts together','compare two authors','two authors, one topic','when texts disagree']];
const G2YEAR=[
 ['1','Good readers ask questions','who · where and when · what happened · why · how he felt','Robot Rabbit, Blue Clues, Bear on the Stairs, Turtle, Campout, Shaul Can Draw (painted pages)','BUILT: 5 lessons, play them above'],
 ['2','Beginning, middle, end','what starts it · the problem · how it ends · retell a chapter · retell a whole book','Campout, Turtle, Bear (all 12 pages each)','next'],
 ['3','How characters feel and change','feelings from words and faces · how he answers a problem · how he changes from start to end · two characters','Shaul Can Draw (shy → kicks), Bear (scared → hugs), Shmuli’s Story','planned'],
 ['4','The lesson of the story','what the character learned · the lesson for me · proof from the story','Robot Rabbit, Shaul Can Draw, Blue Clues, Grade 2 Shabbos stories','planned'],
 ['5','Words that make it come alive','sound words (creak, thump) · feeling words · words that paint a picture · rhythm in a poem','Bear, Campout, Turtle; short poems (new)','planned; poems need 4 pictures'],
 ['6','Who is talking?','quotation marks · who said it · reading in his voice · two characters see it differently','Blue Clues, Robot Rabbit, Bear','planned'],
 ['7','True books: main topic','what it is all about · key details · a fact or a feeling?','library photos: bees, owls, penguins, frogs, seeds, the moon','planned; photos in the library'],
 ['8','Text features','headings · captions · labels · bold words · a glossary','library photos plus drawn labels (no text in pictures; the page draws the labels)','planned'],
 ['9','Steps and connections','first, next, last in a how-to · a life cycle · what caused it','bean-seed-to-seedling, chick-hatching, frog-eggs (library); challah baking (Abba’s bakery art)','planned'],
 ['10','Two books, one topic, and the author’s reason','same and different · why the author wrote it · which reason fits','pairs of short true texts with library photos','planned']];
window.PLAN_HTML=`<div class="six" style="margin-top:22px"><b style="font:700 22px Georgia,serif">The Grade 2 Reading year: 10 units, about 48 lessons</b>
<table class="cmp"><tr><th>Unit</th><th>Skill</th><th>Lessons</th><th>Pages and pictures</th><th>Status</th></tr>
${G2YEAR.map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</table>
<b style="font:700 22px Georgia,serif">The Reading ladder, Grades 2 to 8</b>
<p style="margin:4px 0 8px">Each row is one skill. Each grade climbs one step on the same skill, so a boy always builds on what he learned the year before.</p>
<div style="overflow-x:auto"><table class="cmp" style="min-width:900px;table-layout:fixed;font-size:13px"><tr><th>Skill</th>${[2,3,4,5,6,7,8].map(g=>`<th>Grade ${g}</th>`).join('')}</tr>
${LADDER.map(r=>`<tr><td><b>${r[0]}</b></td>${r.slice(1).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div></div>`;
