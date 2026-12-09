global.window=global;global.document={querySelector(){}};global.location={};global.addEventListener=()=>{};
const fs=require('fs'),D='s3';(0,eval)(['engine.js','lessons1.js','lessons2.js','lessons3.js','simple.js','cut.js'].map(f=>fs.readFileSync(D+'/'+f,'utf8')).join('\n'));
const t=s=>String(s==null?'':s).replace(/<svg[\s\S]*?<\/svg>/g,'[picture]').replace(/<div[\s\S]*<\/div>/g,'[picture]').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ');
const out=[];let S_Q='';const P=x=>out.push(x);
function item(it,n){
 P(`${n}. ${it.q?'':'['+t(S_Q)+'] '}[${it.k}${it.make?' · he builds the answer':''}] ${t(it.q)}`);
 if(it.pic)P(`   Picture: ${it.pic}`);if(it.vis)P('   Picture: (drawn: clock / fraction bars / groups / price tags)');
 if(it.text)P(`   Text: ${t([].concat(it.text).join(' '))}`);
 if(it.hint)P(`   Hint on screen: ${t(it.hint)}`);
 if(it.k==='choice')it.opts.forEach(o=>P(`   ${o[1]===true?'✔':'✘'} ${t(o[0])}${o[1]===true?'':'  → '+t(o[1])}`));
 if(it.k==='tap')P(`   Right sentence(s): ${it.ok.map(i=>'“'+t(it.text[i])+'”').join(' or ')}`);
 if(it.k==='order')P(`   Right order: ${it.steps.join(' → ')}`);
 if(it.k==='build'){P(`   Boxes: ${it.slots.join(' | ')}`);P(`   Right: ${it.slots.map((s,i)=>t(it.tiles.find(x=>x[1]===i)[0])).join(' | ')}`);it.tiles.filter(x=>x[1]<0).forEach(x=>P(`   Trap: ${t(x[0])} → ${t(x[2])}`));}
 if(it.k==='write'){P(`   Frame: ${t(it.frame)}`);P(`   Self-check: ${it.checks.map(c=>c[0]).join('; ')}`);P(`   Model answer: ${t(it.model)}`);}
 if(it.why)P(`   When right: ${t(it.why)}`);
 if(it.walk)P(`   Walk me through it: ${it.walk.map(t).join(' / ')}`);
}
P('CURR-W03 v2 (simplified after the HoS played it: one question per lesson; Together walks the same 3 steps as Watch me) · THE NEW LESSON SHAPE: A SAMPLING OF 18 LESSONS, GRADES 2 TO 8');
P('Made 2026-12-09 for Rabbi Khaver. Playable copy: the HTML file in this folder (open it in a browser). Every lesson follows the same 6 steps:');
P('1 TODAY (Today we’re learning to…, why, the end product) · 2 LET’S START (warm-up + first try) · 3 WATCH ME (I do) · 4 TOGETHER (we do, hint on screen) · 5 ON YOUR OWN (practice that climbs) · 6 SHOW WHAT YOU KNOW (3 in a row, first try; the 3rd is always him writing or building the answer). Then “You got it” and a game.');
P('The skill is named on every screen with a stage bar. “How to do it” = 3 plain questions a good reader asks, plus “Walk me through this one”. A slip in step 6 shows the walk-through and a new question; the 3-in-a-row starts again.');
P('Dot: please review as a teacher. For each lesson: is the skill right for the grade? Is any answer wrong or arguable? Is any line hard for the weakest reader? Which pictures should be new (send prompts)?');
P('');
for(const L of LESSONS){S_Q=L.Q;
 P('════════════════════════════════════════');
 P(`${L.g.toUpperCase()} · ${L.subj} · ${L.title}  (id ${L.id})`);
 P(`SKILL: I can ${L.skill.toLowerCase()}.`);P(`THE ONE QUESTION (asked the same way all lesson): ${t(L.Q)}`);
 P(`Opening picture: ${L.pic}`);
 P(`1 TODAY: Today we’re learning to ${L.today}`);P(`   Why: ${t(L.why)}`);P(`   End product: ${t(L.frame)}`);
 P(`HOW TO DO IT: ${L.how.map((q,i)=>(i+1)+') '+q).join('  ')}`);
 P('2 LET’S START');item(L.start.warm,'Warm-up');item(L.start.tryit,'First try');
 P(`3 WATCH ME: ${t(L.watch.title)}${L.watch.pic?' (picture '+L.watch.pic+')':''}`);
 if(L.watch.text)P(`   Text: ${t(L.watch.text.join(' '))}`);
 L.watch.steps.forEach((s,i)=>P(`   Step ${i+1}: ${t(s.q)} → ${t(s.a)}`));P(`   Result: ${t(L.watch.result)}`);
 P('4 TOGETHER (the same 3 steps as Watch me, on this text, one at a time)');if(L.together.pic)P('   Picture: '+L.together.pic);if(L.together.text)P('   Text: '+t(L.together.text.join(' ')));L.together.steps.forEach((x,i)=>item(Object.assign({text:L.together.text},x),'Step '+(i+1)));
 P('5 ON YOUR OWN (climbs)');L.own.forEach((x,i)=>item(x,i+1));
 P('6 SHOW WHAT YOU KNOW (pool; he needs 3 in a row, the last is the make-it one)');L.show.forEach((x,i)=>item(x,i+1));
 P(`GAME: ${L.game.name}: ${L.game.intro}`);L.game.cards.forEach(c=>P(`   • ${t(c.q)} → ${t(c.o[0])} (not: ${c.o.slice(1).map(t).join(', ')})`));
 P('');
}
fs.writeFileSync('s3/CURR-W03-sampling.txt',out.join('\n'));console.log(out.length,'lines',fs.statSync('s3/CURR-W03-sampling.txt').size,'bytes');
