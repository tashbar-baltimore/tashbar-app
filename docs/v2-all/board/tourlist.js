const fs=require('fs'),path=require('path');const ROOT=process.argv[2],OUT=process.argv[3];
function walk(d,b=''){let o=[];for(const n of fs.readdirSync(d)){const f=path.join(d,n),rel=b+'/'+n;if(fs.statSync(f).isDirectory()){if(/^(art|audio|all|img|pics)$/.test(n))continue;o=o.concat(walk(f,rel))}else if(n.endsWith('.html'))o.push(rel)}return o}
let pages=walk(ROOT).filter(p=>p!=='/k-kriyah/play.html');const kr=fs.readFileSync(ROOT+'/k-kriyah/units.js','utf8').match(/u\d+g\d+/g);[...new Set(kr)].forEach(g=>pages.push('/k-kriyah/play.html?g='+g));
const files=fs.readdirSync(OUT);const key=u=>u.replace(/[^a-z0-9]+/gi,'_').replace(/^_|_$/g,'');
const res=pages.map(u=>({u,shots:files.filter(f=>f.startsWith(key(u)+'_')&&/^_\d+\.jpg$/.test(f.slice(key(u).length))).sort()}));
fs.writeFileSync(OUT+'/list.json',JSON.stringify(res));const miss=res.filter(r=>!r.shots.length).map(r=>r.u);fs.writeFileSync(OUT+'/missing.json',JSON.stringify(miss));
const c={};res.forEach(x=>{c[x.shots.length]=(c[x.shots.length]||0)+1});console.log(pages.length,c,miss.slice(0,10));
