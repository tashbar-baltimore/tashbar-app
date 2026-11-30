const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'../../../../src/CoreKitActs.html'),'utf8');
const a=src.indexOf("  var WR_END ="), b=src.indexOf("  function wrQ(");
const body=src.slice(a,b);
const pre=`var S=function(x){return String(x==null?'':x)}, isArr=Array.isArray; var num=function(v){return typeof v==='number'&&isFinite(v)}; function idx(n){var o=[];for(var i=0;i<n;i++)o.push(i);return o;}`;
const f=new Function(pre+body+"; return {wrCheck:wrCheck,wrFull:wrFull};");
module.exports=f();
