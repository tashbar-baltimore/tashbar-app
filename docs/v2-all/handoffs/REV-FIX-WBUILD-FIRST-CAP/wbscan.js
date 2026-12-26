const fs=require('fs'),path=require('path');const R=process.argv[2];
let src=fs.readFileSync(path.join(R,'v2/tests/wbuild-cap.js'),'utf8');
const lb=src.slice(src.indexOf('function lessonBuilds'),src.indexOf('module.exports'));
const G=path.join(R,'v2','app','grammar'),WTOK=/[A-Za-z0-9'\u2019]+|[.?!,]/g;eval(lb);
let same=[],tot=0,les={};
for(const f of fs.readdirSync(G).filter(f=>/^g\d-\d+\.js$/.test(f))){let its;try{its=lessonBuilds(f)}catch(e){continue}
 for(const it of its){const wt=String(it.n).match(WTOK);if(!wt||it.low)continue;const oks=[wt.join(' ')].concat(it.alt.map(a=>(String(a).match(WTOK)||[]).join(' ')));
  if(!oks.some(o=>o.split(' ')[0]!==wt[0]))continue;tot++;les[f]=(les[f]||0)+1;
  const ex=it.extra||[];ex.forEach(x=>{const C=x.charAt(0).toUpperCase()+x.slice(1);if(wt.indexOf(x)>=0&&oks.some(o=>o.split(" ")[0]===C||o.split(" ")[0]===x))same.push(f+': decoy "'+x+'" same as a sentence tile in "'+it.n+'"')});
  // free capital: a right order whose first word is a sentence tile that is small in the tiles
  }}
console.log('capF builds',tot,JSON.stringify(les));console.log(same.slice(0,20).join('\n'),'\nsame-text decoys:',same.length);
