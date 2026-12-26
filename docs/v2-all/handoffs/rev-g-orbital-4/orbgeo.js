const fs=require('fs'),path=require('path');const R=process.argv[2];
const win={};new Function('window',fs.readFileSync(path.join(R,'v2/app/games/flight/bank.js'),'utf8'))(win);const B=win.FLIGHTBANK;
const js=fs.readFileSync(process.argv[3],'utf8');
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const grab=n=>{const i=js.indexOf('function '+n+'(');let d=0,j=js.indexOf('{',i);for(let k=j;;k++){if(js[k]==='{')d++;else if(js[k]==='}'&&--d===0)return js.slice(i,k+1);}};
const crateTrio=js.includes('function crateTrio(')?null:null;const choiceSpots=new Function('same',grab('choiceSpots')+';return choiceSpots')(same);
const CT=js.includes('function crateTrio(')?new Function('same','choiceSpots',grab('crateTrio')+';return crateTrio')(same,choiceSpots):null;
const makeDocks=new Function('same','choiceSpots',grab('makeReceivingDocks')+';return makeReceivingDocks')(same,choiceSpots);
const lv=B.level('G3');const walks=lv.items.map((s,i)=>({s,i})).filter(o=>o.s.kind==='walk').map(o=>B.item('G3',o.i));
console.log('walk items',walks.length, walks.map(w=>JSON.stringify(w.d.from)+'->'+JSON.stringify(w.d.at)).join(' '));
const D=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
function medoid(tr){const sc=tr.map(p=>tr.reduce((s,q)=>s+D(p,q),0));const m=Math.min(...sc);const w=sc.map((v,i)=>v===m?i:-1).filter(i=>i>=0);return w;}
let N=0,crateHit=0,crateTie=0,dockHit=0,dockTie=0,crateNearBase=0,dockPos=[0,0,0];
for(let n=0;n<12000;n++){const it=walks[n%walks.length];const a=it.d.at,p=it.d.from,sw=[p[0]+a[1]-p[1],p[1]+a[0]-p[0]];
 const rs=CT?CT(a,p,sw):choiceSpots(a,sw);// target is rs[0]
 const m=medoid(rs);if(m.length===1&&m[0]===0)crateHit++;else if(m.includes(0))crateTie++;
 const ds=makeDocks(q=>!same(q,p)&&!same(q,a));const md=medoid(ds);if(md.length===1&&md[0]===0)dockHit++;else if(md.includes(0))dockTie++;
 const srt=ds.map((q,i)=>[q,i]).sort((x,y)=>x[0][0]-y[0][0]||x[0][1]-y[0][1]);dockPos[srt.findIndex(z=>z[1]===0)]++;N++;}
console.log('crates: right crate is the unique middle (min total distance)',crateHit,'/',N,'tie incl',crateTie);
console.log('docks: right dock is the unique middle',dockHit,'/',N,'tie incl',dockTie,' sorted position',dockPos.join('/'));
{let near=0,far=0,pos=[0,0,0],N=12000;for(let n=0;n<N;n++){const it=walks[n%walks.length];const a=it.d.at,p=it.d.from,sw=[p[0]+a[1]-p[1],p[1]+a[0]-p[0]];const rs=CT?CT(a,p,sw):choiceSpots(a,sw);
 const dd=rs.map(q=>D(q,p));if(dd[0]<Math.min(dd[1],dd[2]))near++;if(dd[0]>Math.max(dd[1],dd[2]))far++;const srt=rs.map((q,i)=>[q,i]).sort((x,y)=>x[0][0]-y[0][0]||x[0][1]-y[0][1]);pos[srt.findIndex(z=>z[1]===0)]++;}
console.log('crates: nearest to base',near,'farthest',far,'sorted position',pos.join('/'));}
