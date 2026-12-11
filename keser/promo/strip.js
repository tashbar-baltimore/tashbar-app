// picture of a segment every N seconds: node strip.js dir step out
const fs=require('fs'),path=require('path'),cp=require('child_process');const [dir,step,out]=process.argv.slice(2);const M=JSON.parse(fs.readFileSync(path.join(dir,'meta.json')));
const files=[];for(let t=0;t<(M.t1-M.t0)/1000;t+=+step){const at=M.t0+t*1000;let i=M.frames.findIndex(x=>x>at);if(i<0)i=M.frames.length-1;i=Math.max(0,i-1);files.push(path.join(dir,'f'+String(i).padStart(5,'0')+'.jpg'));}
cp.execFileSync('montage',[...files,'-tile','10x','-geometry','130x195+2+2','-pointsize','10','-title',path.basename(dir)+' every '+step+'s',out]);
