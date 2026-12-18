const KK=require('./kk.js');
/* The library's little books, played as a boy with a grown-up (node kriah-site/tests/play-library.js [pictures folder]):
   a boy who reads letters, nekudos, closed words and a Sheva at the start sees the shelf with "Short words" as the gold button;
   the grown-up taps a slip, shows the sounds, reads to the end; the book is saved with its stars and the slip. */
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log(c?'ok  ':'FAIL',m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):path.join(root,u==='/'?'index.html':u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);return r.end();} r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream'}); r.end(d); }); });
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));
 p.on('console',m=>{ if(m.type()==='error'&&!/Failed to load resource|ERR_|fonts/.test(m.text())) errs.push(m.text()); });
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe');
 await p.waitForFunction(()=>window.__kriah&&window.__kriah.K);
 await p.evaluate(()=>{ const K=window.__kriah.K, d0=Math.floor(Date.now()/864e5)-9;
   const right=id=>{ for(let k=0;k<3;k++) K.record(id,true,null,600,d0+k*3,'today'); };
   K.S.course={at:0, v:2}; window.KriahSystem.placeApply(K.S, 49, 1);   /* the one system: placed after the quiet Sheva (letters, nekudos, closed words, a Sheva at the start) */
   K.BANK.filter(i=>['let','nek'].includes(i.step)).forEach(i=>right(i.id));
   ['closed','sheva'].forEach(s=>K.BANK.filter(i=>i.step===s).slice(0,5).forEach(i=>right(i.id)));
   K.S.books={kometz1:{reads:1,best:3,day:d0,slips:[]}, kometz2:{reads:1,best:3,day:d0,slips:[]}, two:{reads:1,best:3,day:d0,slips:[]}, boy:{reads:1,best:3,day:d0,slips:[]}, moves:{reads:1,best:3,day:d0,slips:[]}, smallgan:{reads:1,best:3,day:d0,slips:[]}, city:{reads:1,best:3,day:d0,slips:[]}, cloud:{reads:1,best:3,day:d0,slips:[]}, clouds:{reads:1,best:3,day:d0,slips:[]}};   /* at lesson 49 he has read the books that opened before lesson 42 (the shelf stands in course order: two and boy open at 41) with 3 stars: "Short words" is next */
   });
 // the way in: his name at the gate, the courtyard's Library door, then "Read a page (with a grown-up)"
 await p.evaluate(()=>{ const K=window.__kriah.K; window.__items=K.S.items; K.S.items={}; });   // the shelf as a newly placed boy sees it: no old practice history (put back below)
 await KK.passGate(p); await KK.openDoors(p); await p.waitForTimeout(2500); await p.click(vp.width>1000?'.kkdoor[data-door=library]':'.kkdock [data-door=library]',{force:true});
 await p.waitForSelector('[data-go=page]',{timeout:20000});
 { const n=await p.$$eval('.pegshelf .pegmini',x=>x.length);   // a boy placed at lesson 50 never saw the earlier 'meet' cards: his letters and nekudos are on the shelf all the same (REVIEW 2026-12-17)
   ok(n>=30, vp.width+': a placed boy finds the letters and nekudos he knows on the Library shelf ('+n+')'); }
 await p.evaluate(()=>{ window.__kriah.K.S.items=window.__items; });
 await p.click('[data-go=page]');
 await p.waitForSelector('.library .shelf');
 ok(await p.$$eval('button.gold',x=>x.length)===1, vp.width+': one gold button on the shelf');
 ok((await p.textContent('button.gold')).includes('Short words'), vp.width+': the gold button opens "Short words"');
 ok(await p.$$eval('.book.open',x=>x.length)===15 && await p.$$eval('.book.locked',x=>x.length)===15, vp.width+': 15 books open at lesson 49 (the two Kometz books read; "Many things" too: every word is taught by then), 15 wait');
 { const nums = await p.$$eval('.book .bname', x=>x.map(e=>parseInt(e.textContent))), open = await p.$$eval('.book', x=>x.map(e=>e.classList.contains('open')));
   ok(nums.every((n,i)=>n===i+1) && open.lastIndexOf(true) < open.indexOf(false), vp.width+': the shelf is numbered 1, 2, 3 ... in course order, every open book before every locked one'); }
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
