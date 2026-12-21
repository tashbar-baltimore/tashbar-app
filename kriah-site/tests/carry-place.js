/* A live boy at every place of the 67-lesson course (v2 record) never lands earlier in the new course than the furthest
   lesson he had reached, and keeps every mark he had. Run: node kriah-site/tests/carry-place.js */
const path=require('path'), C=require('../public/course.js');
const OLD=require(process.env.OLD || path.join(__dirname,'fixtures','course-v2-ids.json'));
let bad=0;
for(let i=1;i<=OLD.length;i++){
  const done={}; OLD.slice(0,i).forEach(id=>done[id]=20441);
  const S={course:{at:i,v:2,done:{...done},tries:{},h:{}}}; const at=C.at(S); const D=S.course.done;
  const reach=C.placeFrom(OLD.slice(0,i));
  const lost=Object.keys(done).filter(id=>C.SEQ.some(s=>s.id===id) && D[id]==null);
  const cu=C.catchUp(S), cuBad=cu.some(k=>k>=at) || cu.length!==S.course.catch.length;   // the catch-up: only lessons before his place, all offered
  const ok = reach>=0 && at>=reach && !lost.length && !cuBad; if(process.env.SHOW) console.log("old",i,OLD[i-1],"-> new",at+1,C.SEQ[at].id,"(was at",reach+1+")","catch-up",S.course.catch.length);
  if(!ok){ bad++; console.log('FAIL old',i,'->',at+1,'reach',reach+1,'lost',lost.join(' '),cuBad?'catch-up wrong':''); }
}
console.log(bad? bad+' places fail' : 'ok   every old place ('+OLD.length+') lands at or past where he was, no mark lost');
process.exit(bad?1:0);
