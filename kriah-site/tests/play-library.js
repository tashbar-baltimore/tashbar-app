/* The library's little books, played as a boy with a grown-up (node kriah-site/tests/play-library.js [pictures folder]):
   a boy who reads letters, nekudos, closed words and a Sheva at the start sees the shelf with "Short words" as the gold button;
   the grown-up taps a slip, shows the sounds, reads to the end; the book is saved with its stars and the slip. */
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log(c?'ok  ':'FAIL',m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):path.join(root,u==='/'?'index.html':u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);return r.end();} r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream'}); r.end(d); }); });
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch(),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));
 p.on('console',m=>{ if(m.type()==='error'&&!/Failed to load resource|ERR_|fonts/.test(m.text())) errs.push(m.text()); });
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 await p.goto('http://localhost:'+srv.address().port+'/'); await p.waitForSelector('#bn'); await p.fill('#bn','Moshe'); await p.click('#addb');
 await p.waitForFunction(()=>window.__kriah&&window.__kriah.K);
 await p.evaluate(()=>{ const K=window.__kriah.K, d0=Math.floor(Date.now()/864e5)-9;
   const right=id=>{ for(let k=0;k<3;k++) K.record(id,true,null,600,d0+k*3,'today'); };
   K.BANK.filter(i=>['let','nek'].includes(i.step)).forEach(i=>right(i.id));
   ['closed','sheva'].forEach(s=>K.BANK.filter(i=>i.step===s).slice(0,5).forEach(i=>right(i.id)));
   const g=document.createElement('button'); g.dataset.go='page'; document.getElementById('app').appendChild(g); g.click(); });
 await p.waitForSelector('.library .shelf');
 ok(await p.$$eval('button.gold',x=>x.length)===1, vp.width+': one gold button on the shelf');
 ok((await p.textContent('button.gold')).includes('Short words'), vp.width+': the gold button opens "Short words"');
 ok(await p.$$eval('.book.open',x=>x.length)===7 && await p.$$eval('.book.locked',x=>x.length)===12, vp.width+': 7 books open, 12 wait');
 await p.screenshot({path:out+'/library-shelf-'+vp.width+'.png',fullPage:true});
 await p.click('.book.locked',{force:true}); ok(!!await p.$('.library .shelf'), vp.width+': a locked book does not open');
 await p.click('button.gold'); await p.waitForSelector('.readbook');
 ok(await p.$$eval('.readbook .page p',x=>x.length)===4, vp.width+': page 1 has 4 lines');
 await p.click('.pw'); await p.click('#bsay'); ok(await p.$$eval('.sayline',x=>x.length)===4, vp.width+': the sounds show for the grown-up');
 ok((await p.textContent('.sayline')).includes('gan'), vp.width+': first sound line starts "gan"');
 await p.screenshot({path:out+'/library-book-'+vp.width+'.png',fullPage:true});
 ok(await p.$$eval('.pw.slip',x=>x.length)===1, vp.width+': the slip stays marked after showing the sounds');
 await p.click('#bnext'); await p.waitForSelector('.readbook'); ok((await p.textContent('#bnext')).includes('He read it all'), vp.width+': page 2 is the last');
 await p.click('#bnext'); await p.waitForSelector('.reward');
 const saved=await p.evaluate(()=>window.__kriah.K.S.books.short); ok(saved&&saved.reads===1&&saved.best===2&&saved.slips[0]==='גַּן', vp.width+': saved: 1 read, 2 stars, the slip גַּן');
 await p.screenshot({path:out+'/library-done-'+vp.width+'.png',fullPage:true});
 await p.click('#bshelf'); await p.waitForSelector('.library .shelf'); ok((await p.textContent('.book.open small')).includes('read 1 time'), vp.width+': the shelf shows the read');
 await p.click('#lmix'); await p.waitForSelector('.readpage'); ok(true, vp.width+': "A mixed page" opens the old page');
 await p.close(); }
ok(!errs.length, 'no errors in the console '+errs.join('|')); await b.close(); srv.close(); process.exit(bad?1:0); })();
