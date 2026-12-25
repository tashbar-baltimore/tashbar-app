// Actual browser regression for Orbital 8. Run in exact checkout with Playwright Chromium:
// ORB_ROOT=. node docs/v2-all/handoffs/orbital-expedition/test-controls8.cjs
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), assert = require('assert');
const ROOT = process.env.ORB_ROOT || process.cwd();
(async()=>{
 const browser=await chromium.launch(process.env.ORBITAL_CHROMIUM?{executablePath:process.env.ORBITAL_CHROMIUM}:{});
 try {
  for(const [width,height] of [[1366,768],[911,512],[1024,576],[390,844],[260,563]]){
   const context=await browser.newContext({viewport:{width,height},hasTouch:width<651,isMobile:width<651});
   const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.route('**/*',route=>{const u=new URL(route.request().url()),file=path.join(ROOT,decodeURIComponent(u.pathname));return u.host==='v2.test'&&fs.existsSync(file)?route.fulfill({body:fs.readFileSync(file),contentType:file.endsWith('.js')?'text/javascript':'text/html'}):route.abort()});
   await page.goto('http://v2.test/v2/app/lab/orbital-expedition/index.html');await page.click('#launch');await page.focus('#scene');
   const state=()=>page.evaluate(()=>window.__orbital.state());
   const pos=async()=>{const s=await state();return [Math.round(s.ship.x*100)/100,Math.round(s.ship.y*100)/100]};
   const eq=async(x,y,label)=>assert.deepStrictEqual(await pos(),[x,y],width+' '+height+' '+label);
   for(const [i,ms] of [40,80,90,120,160].entries()){
    await page.keyboard.down('ArrowRight');await page.waitForTimeout(ms);await page.keyboard.up('ArrowRight');await page.waitForTimeout(130);await eq(i+1,0,'short hold '+ms);
   }
   for(let i=0;i<5;i++){await page.keyboard.down('ArrowUp');await page.waitForTimeout(90);await page.keyboard.up('ArrowUp');await page.waitForTimeout(120);await eq(5,i+1,'countable up taps');}
   for(let i=0;i<5;i++){const btn=page.locator('[data-key=left]');if(width<651)await btn.tap();else await btn.click();await page.waitForTimeout(120);await eq(4-i,5,'pad parity / no duplicate click');}
   await page.keyboard.down('ArrowDown');await page.keyboard.down('ArrowDown');await page.waitForTimeout(90);await page.keyboard.up('ArrowDown');await page.waitForTimeout(120);await eq(0,4,'native repeat before hold threshold');
   await page.keyboard.down('ArrowRight');await page.waitForTimeout(700);assert((await pos())[0]>2.4,'continuous flight after hold threshold');await page.keyboard.up('ArrowRight');await page.waitForTimeout(900);
   const settled=await pos();assert(Math.abs(settled[0]-Math.round(settled[0]))<.02);
   await page.keyboard.down('ArrowUp');await page.keyboard.press('Escape');const paused=await pos();await page.waitForTimeout(700);await page.keyboard.up('ArrowUp');await eq(...paused,'pause clears held input');await page.click('#resume');await page.waitForTimeout(300);await eq(...paused,'resume without drift');
   const s=await state();assert.strictEqual(s.decisions,0);assert.strictEqual(s.total,0);assert(!errors.length,errors);
   console.log(JSON.stringify({width,height,shortHolds:5,upTaps:5,padTaps:5,continuous:true,pause:true,errors}));await context.close();
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
