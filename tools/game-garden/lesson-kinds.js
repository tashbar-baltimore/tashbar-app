/* tools/game-garden/lesson-kinds.js (G-E7 The Sky Garden, gate 1): counts each SCI.SKY/LAND/PLANT/MATT rung's live practice[] and check[]
   item kinds (packs/ScienceMore.html L03-L06, packs/ScienceMore2.html L07-L09) and the Round 2 unit files' play activities
   (src/U_G4_SCI_SKY.html, src/U_G5_SCI_LAND.html, src/U_G6_SCI_LAND.html). Used for the rung tables in docs/games/designs/G-E7.md.
   Run: node tools/game-garden/lesson-kinds.js > out.json   (an item with options and no kind counts as mc) */
function objsAt(txt,id){const out=[];let re=new RegExp('(\\\\?)"'+id.replace(/\./g,'\\.')+'\\\\?"\\s*:\\s*\\{','g');let m;
 while((m=re.exec(txt))){const esc=m[1]==='\\';let i=m.index+m[0].length-1;let d=0,j=i,inS=false;
  for(;j<txt.length;j++){const c=txt[j];if(inS){if(c==='\\'){j++;continue}if(c==='"')inS=false;continue}if(c==='"'){inS=true;continue}if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}
  let s=txt.slice(i,j+1);if(esc){try{s=JSON.parse('"'+s+'"')}catch(e){}}
  let o=null;try{o=JSON.parse(s)}catch(e){try{o=Function('return ('+s+')')()}catch(e2){}}
  out.push({at:m.index,esc,keys:o?Object.keys(o).slice(0,8):null,o});}
 return out;}
const fs=require('fs'),vm=require('vm'),path=require('path');
function uLessons(file){const t=fs.readFileSync(file,'utf8').replace(/^\s*<script>/,'').replace(/<\/script>\s*$/,'');
 const w={ONE_BITE:{},TL_DO:{}};const ctx={window:w,console};ctx.self=w;vm.createContext(ctx);vm.runInContext(t,ctx);return JSON.parse(JSON.stringify(w.ONE_BITE));}
const wt=path.join(__dirname,'..','..')+'/';
const P=fs.readFileSync(wt+'src/Placement.js','utf8');const ids=[];const re=/"(SCI\.(SKY|LAND|PLANT|MATT)\.L0([3-9])\.\d\d)"/g;let x;while((x=re.exec(P)))if(!ids.includes(x[1]))ids.push(x[1]);
const SM=fs.readFileSync(wt+'packs/ScienceMore.html','utf8'),SM2=fs.readFileSync(wt+'packs/ScienceMore2.html','utf8');
const U={};['U_G4_SCI_SKY','U_G5_SCI_LAND','U_G6_SCI_LAND'].forEach(f=>{const u=uLessons(wt+'src/'+f+'.html');for(const k in u)U[k]={f,o:u[k]};});
const kind=it=>it.t||(it.o?'mc':it.pairs?'pairs':'?');
const res={};
ids.forEach(id=>{const L=+id.match(/\.L0(\d)/)[1];const src=L<=6?['packs/ScienceMore.html',SM]:['packs/ScienceMore2.html',SM2];
 const o=objsAt(src[1],id).map(z=>z.o).find(z=>z&&z.practice&&z.check);
 if(!o){res[id]={err:'no bank in '+src[0]};return;}
 const cnt=a=>{const c={};a.forEach(it=>{const k=kind(it);c[k]=(c[k]||0)+1});return c;};
 const r={src:src[0],p:cnt(o.practice),c:cnt(o.check),pItems:o.practice,cItems:o.check};
 if(U[id]){r.u=U[id].f;r.play=(U[id].o.play||[]).map(a=>a.type);}
 res[id]=r;});
const brief={};for(const k in res){const r=res[k];brief[k]={src:r.src,practice:r.p,check:r.c,round2:r.u||null,play:r.play||null};}console.log(JSON.stringify(brief,null,1));


