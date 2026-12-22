/* Run against a local site build; fake students and a blank homework list. */
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), {chromium} = require('playwright');
const root = path.resolve(process.env.TL_OUT||'web/dist');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
(async()=>{
 const r=path.join(root,'read','code-aleph');
 /* 7 school stories + every Code Aleph book the build made (tools/student-aleph.js BOOKS). */
 const SPINES=7+require('../tools/student-aleph.js').BOOKS.filter(b=>fs.existsSync(path.join(r,b.dir,'index.html'))).length;
 const index=fs.readFileSync(path.join(r,'index.html'),'utf8');
 const chapters=[...index.matchAll(/<li><a href="(ch\d\d\.html)">/g)];
 assert.equal(chapters.length,40);
 let n=0, pageFile='ch01.html', seen=new Set();
 while(pageFile){
  assert.ok(!seen.has(pageFile)); seen.add(pageFile);
  const body=fs.readFileSync(path.join(r,pageFile),'utf8');
  assert.match(body,new RegExp('Page '+(++n)+' of ')); assert.doesNotMatch(body,/Teaching notes|## Pictures|Answer key/i);
  pageFile=/<a class="button" rel="next" href="([^"]+)"/.exec(body)?.[1];
 }
 assert.ok(n>40); assert.ok(seen.has('ch40.html'));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM,headless:true,args:['--no-sandbox']});
 try{
  const p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce',serviceWorkers:'block'});
  await p.clock.install();
  p.on('pageerror', e=>console.log('page error:',String(e).slice(0,180)));
  await p.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(route.request().method()==='POST'&&u.hostname.endsWith('.run.app')){
    const q=route.request().postDataJSON(), a={msBootstrap:{version:'fixture',students:[]},msMusicInfo:{off:false,tracks:[]},libMyLibrary:{on:true,picks:[],shelves:[]},msSave:{ok:true,rev:1}};
    return route.fulfill({headers:{'Access-Control-Allow-Origin':'*'},json:{ok:true,result:a[q.fn]??null}});
   }
   if(u.hostname!=='localhost')return route.abort();
   const f=path.join(root,u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname);
   if(fs.existsSync(f)&&fs.statSync(f).isFile())return route.fulfill({path:f,contentType:types[path.extname(f)]||'application/octet-stream'});
   return route.fulfill({status:404,body:''});
  });
  await p.goto('http://localhost/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.SHK && window.SHP && typeof A!=='undefined');
  const asKid=id=>p.evaluate(id=>{
   SHK.closeAll(); SRV.token='fixture'; window.TL_MAP={sid:id,grade:3,subjects:{},kodesh:{}};
   A.st=loadStudent({id,name:'Practice Reader'});A.st.fx='off';document.body.classList.remove('k1-home');A.view='hub';render();SHK.go('library');
  },id);
  await asKid('FIXTURE-A'); await p.getByRole('button',{name:'Take a book out'}).click();
  const frame = p.frameLocator('#shk-student-reader iframe');
  await frame.getByRole('heading',{name:'Take a book out'}).waitFor(); assert.equal(await frame.locator('.shelf section').count(),SPINES);
  const entries=await frame.locator('.spine').evaluateAll(xs=>xs.map(x=>[x.dataset.bookResume,x.pathname,x.querySelector('strong').textContent]));
  assert.equal(new Set(entries.map(x=>x[0])).size,SPINES);
  for(const [handle,href,title] of entries){
   const file=path.join(root,href.endsWith('/')?href+'index.html':href);
   assert.ok(fs.readFileSync(file,'utf8').includes('<h1>'+title+'</h1>'),handle+' opens a real matching book');
  }
  const proof=process.env.TL_SHELF_PROOF;
  if(proof){
   fs.mkdirSync(proof,{recursive:true});
   for(const [w,h] of [[1366,768],[800,600],[390,740]]){
    await p.setViewportSize({width:w,height:h});
    const seen=await frame.locator('.spine').evaluateAll(all=>all.map(a=>({w:a.getBoundingClientRect().width,h:a.getBoundingClientRect().height,c:a.querySelector('strong').textContent,img:getComputedStyle(document.body).backgroundImage,overflow:document.documentElement.scrollWidth-innerWidth})));
    assert.equal(seen.length,SPINES);assert(seen.every(x=>x.w>=44&&x.h>=44&&x.c&&x.img.includes('ycw-k-library')&&x.overflow<=1),JSON.stringify(seen));
    await p.screenshot({path:path.join(proof,'Tashbar-Bookshelf-'+w+'.png'),animations:'disabled'});
   }
   await p.setViewportSize({width:800,height:600});
   await frame.getByRole('link',{name:'Kodesh'}).click();
   await p.screenshot({path:path.join(proof,'Tashbar-Kodesh-Shelf-800.png'),animations:'disabled'});
   await frame.getByRole('link',{name:'Comics'}).click();
   await frame.locator('#comics').getByText('Coming later').waitFor();
   assert.equal(await frame.locator('#comics a,#comics button').count(),0);
   await p.screenshot({path:path.join(proof,'Tashbar-Comics-Shelf-800.png'),animations:'disabled'});
   await frame.getByRole('link',{name:'Stories'}).click();
   await p.screenshot({path:path.join(proof,'Tashbar-Stories-Shelf-800.png'),animations:'disabled'});
  }
  const aleph = frame.locator('.shelf section').filter({hasText:'The Key in the Snow'});
  const spine=aleph.getByRole('link',{name:/Open book/}); await spine.focus();
  assert(await spine.evaluate(a=>document.activeElement===a));await p.keyboard.press('Enter');
  await frame.getByRole('link',{name:'Start reading'}).click(); await frame.getByRole('heading',{name:'Lights Out'}).waitFor();
  const story=frame.locator('.story'), appearance=frame.locator('body.book-page');
  await frame.getByText('Reading settings',{exact:true}).click();
  assert.equal(await frame.getByLabel('Font',{exact:true}).locator('option').count(),3);
  assert.equal(await frame.getByLabel('Text size',{exact:true}).locator('option').count(),5);
  assert.equal(await frame.getByLabel('Paper',{exact:true}).locator('option').count(),3);
  const standardSize=await story.evaluate(e=>parseFloat(getComputedStyle(e).fontSize));
  await frame.getByLabel('Font',{exact:true}).selectOption('wide');
  await frame.getByLabel('Text size',{exact:true}).selectOption('largest');
  await frame.getByLabel('Paper',{exact:true}).selectOption('night');
  assert.match(await story.evaluate(e=>getComputedStyle(e).fontFamily),/Verdana/);
  assert((await story.evaluate(e=>parseFloat(getComputedStyle(e).fontSize)))>standardSize);
  assert.equal(await appearance.getAttribute('data-paper'),'night');
  await p.setViewportSize({width:390,height:740});
  assert.ok(await appearance.evaluate(e=>document.documentElement.scrollWidth<=innerWidth+1));
  await p.setViewportSize({width:800,height:600});
  if(proof)await p.screenshot({path:path.join(proof,'Code-Aleph-Reading-Settings.png'),animations:'disabled'});
  await frame.getByText('Reading settings',{exact:true}).click();

  await frame.getByRole('link',{name:'Next page'}).click(); await frame.getByText(new RegExp('Page 2 of '+n)).waitFor();
  await frame.locator('body[data-paper=night][data-size=largest][data-type=wide]').waitFor();

  await frame.getByRole('button',{name:'Bookmark page'}).click(); await frame.getByRole('status').getByText('Bookmark saved on this Chromebook.').waitFor();
  await p.evaluate(()=>SHK.close('student-reader','back'));
  await p.getByRole('button',{name:'Continue reading'}).click(); await frame.getByText(new RegExp('Page 2 of '+n)).waitFor();
  await p.setViewportSize({width:768,height:1024});
  assert.ok(await frame.locator('body').evaluate(el=>el.scrollWidth<=innerWidth));
  await frame.getByRole('link',{name:'Library shelves'}).click(); await aleph.getByRole('link',{name:/Continue reading/}).waitFor(); assert.equal(await aleph.locator('.spine strong').innerText(),'The Key in the Snow');
  const short=frame.locator('.shelf section').filter({hasText:'The Noise in the Sukkah'});
  await short.getByRole('link',{name:/Open book/}).click();
  await frame.getByRole('heading',{name:'The Noise in the Sukkah'}).waitFor();
  await frame.locator('body').click({position:{x:10,y:75}}); await p.keyboard.press('ArrowRight');
  await frame.getByText(/Page 2 of/).waitFor();
  await p.clock.fastForward(4*60*1000);
  await p.evaluate(()=>{window.readerTestActivity=false;document.addEventListener('tashbar-reader-active',()=>{window.readerTestActivity=true;},{once:true});});
  await frame.getByRole('button',{name:'Bookmark page'}).click();
  // The iframe's postMessage arrives asynchronously. Advance the parent clock
  // only after the real reader interaction has been received by the app.
  await p.waitForFunction(()=>window.readerTestActivity===true);
  await p.clock.fastForward(2*60*1000); assert.ok(await p.evaluate(()=>!!A.st));
  await p.clock.fastForward(4*60*1000); await p.waitForFunction(()=>A.st===null&&A.view==='signin');
  assert.equal(await p.locator('#shk-student-reader').count(),0);
  await asKid('FIXTURE-B'); assert.equal(await p.getByRole('button',{name:'Continue reading'}).count(),0);
  await p.getByRole('button',{name:'Take a book out'}).click(); await frame.getByRole('heading',{name:'Take a book out'}).waitFor();
  assert.equal(await frame.getByRole('link',{name:/Continue reading/}).count(),0);
  await frame.locator('.shelf section').filter({hasText:'The Key in the Snow'}).getByRole('link',{name:/Open book/}).click();
  await frame.getByRole('link',{name:'Start reading'}).click();
  await frame.locator('body[data-paper=warm][data-size=standard][data-type=book]').waitFor();
  assert.match(await frame.locator('main').evaluate(e=>getComputedStyle(e).backgroundImage),/gradient/);
  if(proof)await p.screenshot({path:path.join(proof,'Code-Aleph-Warm-Paper.png'),animations:'disabled'});

  await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.SHK && window.SHP && typeof A!=='undefined');
  await asKid('FIXTURE-A'); await p.getByRole('button',{name:'Continue reading'}).waitFor();
  await p.getByRole('button',{name:'Continue reading'}).click(); await frame.getByRole('heading',{name:'The Noise in the Sukkah'}).waitFor();
  await frame.getByText(/Page 2 of/).waitFor();
  await frame.locator('body[data-paper=night][data-size=largest][data-type=wide]').waitFor();
  const raw=await p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('tashbar.books')).map(k=>[k,localStorage.getItem(k)])))); assert.doesNotMatch(raw,/FIXTURE-A|FIXTURE-B|Practice Reader|fixture/);
  await p.goto('http://localhost/read/code-aleph/ch01.html'); await p.getByRole('heading',{name:'Lights Out'}).waitFor();
  assert.equal(await p.getByRole('button',{name:'Bookmark page'}).count(),0);
  await p.getByText('Reading settings',{exact:true}).click();
  await p.getByLabel('Font',{exact:true}).selectOption('clear');await p.getByLabel('Paper',{exact:true}).selectOption('white');
  await p.getByRole('link',{name:'Next page'}).click();
  await p.locator('body[data-type=clear][data-paper=white]').waitFor();
  assert.equal(await p.getByRole('button',{name:'Bookmark page'}).count(),0);

  console.log('PASS: '+SPINES+' original books/readings, four named sections, 40 chapters, '+n+' sequential pages, Chromebook and tablet, arrows, bookmark reopening and two-student separation, direct reading unlocked; warm book layout, three fonts, five sizes and three paper tones; settings persist across turns and reload, separately for each child.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
