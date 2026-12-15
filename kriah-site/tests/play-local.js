// Plays the site in "this device only" mode as a made-up parent and rebbe.
// Run: node kriah-site/tests/play-local.js [screenshot folder]
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const root = path.join(__dirname, '..', 'public'), shots = process.argv[2];
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const srv = http.createServer((q,r)=>{ const f=path.join(root, q.url==='/'?'index.html':q.url.split('?')[0]);
  if(!f.startsWith(root)||!fs.existsSync(f)){ r.writeHead(404); return r.end(); } r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(r); });
const ok = (c,m) => { if(!c){ console.log('FAIL', m); process.exitCode = 1; } else console.log('ok  ', m); };
(async()=>{
  await new Promise(r=>srv.listen(0,r)); const url='http://localhost:'+srv.address().port+'/';
  const b = await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs = [];
  for (const vp of [{width:1366,height:768},{width:390,height:844}]) {
    const p = await b.newPage({viewport:vp}); p.on('pageerror', e=>errs.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    await p.goto(url); await p.waitForSelector('#bn');
    const snap = async n => shots && p.screenshot({path:path.join(shots, vp.width+'-'+n+'.png'), fullPage:true});
    await snap('1-start');
    // rebbe makes a class
    await p.fill('#cn','Kitah Alef'); await p.click('#addc'); await p.waitForSelector('.code');
    const code = await p.textContent('.code'); ok(/^[A-Z2-9]{6}$/.test(code), 'class code made: '+code);
    // parent adds a boy and starts
    await p.fill('#bn','Moshe'); await p.click('#addb'); await p.waitForSelector('[data-go=check]');
    await p.click('[data-go=check]');
    // twin boy: reads everything right except bet/kaf mixups
    const answerAll = async () => { for (let n=0; n<400; n++) {
      if (await p.$('#tdone')) { await p.click('#tdone'); continue; }
      if (!await p.$('[data-a=RIGHT]')) break;
      const big = await p.$('.big'), t = big ? (await big.textContent()).trim() : '';
      if ((t==='ב'||t==='כ') && await p.$('[data-a=TW]')) { await p.click('[data-a=TW]'); const c=await p.$('[data-c^="TWIN:"]'); if(c) await c.click(); }
      else await p.click('[data-a=RIGHT]');
    } };
    await answerAll();
    await p.waitForSelector('h2'); ok(/gap map/.test(await p.textContent('#app')), 'checkup ends on his gap map');
    // two more practices (as if on later days)
    for (let d=1; d<=2; d++) {
      await p.evaluate(d=>{ const D=Date; window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[D.now()+d*864e5])); } static now(){ return D.now()+d*864e5; } }; }, d);
      await p.click('[data-go=home]'); await p.click('[data-go=today]'); await answerAll();
    }
    await p.waitForSelector('.hole'); await snap('2-map');
    ok(/ב|כ/.test(await p.textContent('.hole h3')), 'found the bet/kaf mix-up');
    await p.click('[data-go=home]'); await p.click('[data-go=boys]'); await p.waitForSelector('[data-join]');
    await p.fill('[data-code]', code.toLowerCase()); await p.click('[data-join]'); await p.waitForSelector('[data-leave]');
    ok(/is in Kitah Alef/.test(await p.textContent('#app')), 'joined the class with the code');
    await snap('3-boys');
    await p.click('[data-class]'); await p.waitForSelector('.group');
    const cls = await p.textContent('#app'); ok(/Moshe/.test(cls) && /\(1\)/.test(cls), 'class page shows him in his group');
    await snap('4-class');
    // a reload keeps everything
    await p.reload(); await p.waitForSelector('[data-boy]'); await p.click('[data-boy]'); await p.waitForSelector('[data-go=today]');
    ok(true, 'after reload he is ready for today');
    await p.click('[data-go=today]'); await p.waitForSelector('.big, .teach'); await snap('5-today');
    const w = await p.evaluate(()=>document.documentElement.scrollWidth); ok(w <= vp.width, 'no sideways scroll at '+vp.width);
    // a strong reader: all right in the checkup, so he rises in rank at once
    await p.click('[data-go=home]').catch(()=>{}); await p.click('[data-go=boys]'); await p.waitForSelector('#bn');
    await p.fill('#bn','Dovid'); await p.click('#addb'); await p.waitForSelector('[data-go=check]');
    ok(/Guest of the King/.test(await p.textContent('.rank')), 'a new child starts as Guest of the King');
    await p.click('[data-go=check]');
    for (let n=0; n<400; n++) { if (await p.$('#tdone')) { await p.click('#tdone'); continue; } if (!await p.$('[data-a=RIGHT]')) break; await p.click('[data-a=RIGHT]'); }
    await p.waitForSelector('h2'); const rose = await p.$('.newrank'); ok(!!rose, 'a strong reader sees the new-rank crown');
    if (rose) console.log('     ', (await rose.textContent()).replace(/\s+/g,' ').trim());
    await snap('6-rank');
    await p.click('[data-go=home]'); await p.click('[data-go=boys]'); await p.waitForSelector('.rank');
    ok((await p.$$('.rank')).length >= 2, 'ranks show on the family list');
    // recording: parent turns it on, practice records each word, then he can hear and mark them
    await p.click('[data-boy]'); await p.waitForSelector('[data-go=voice]'); await p.click('[data-go=voice]');
    await p.check('#vtrain'); ok(await p.isChecked('#vrec'), 'allowing training also turns on recording');
    await p.click('#vsave'); await p.waitForSelector('[data-go=listen]'); ok(true, 'recording is on');
    await p.click('[data-go=today]'); await p.waitForSelector('[data-a=RIGHT], #tdone');
    for (let n=0; n<6; n++) { if (await p.$('#tdone')) { await p.click('#tdone'); continue; } if(!await p.$('[data-a=RIGHT]')) break; await p.waitForTimeout(700); await p.click(n===2?'[data-a=STUCK]':'[data-a=RIGHT]'); }
    await p.waitForTimeout(800); await p.click('[data-go=home]'); await p.click('[data-go=listen]'); await p.waitForSelector('h2');
    const nclips = (await p.$$('[data-clip]')).length; ok(nclips >= 2, nclips+' recordings saved with their marks');
    ok(/Stuck/.test(await p.textContent('#app')), 'the adult\'s tap is saved as the mark');
    await snap('7-listen');
    await p.click('[data-play]'); await p.waitForTimeout(500);
    await p.click('[data-clip] [data-mark=WRONG]'); await p.waitForFunction(()=>/Not right/.test(document.querySelector('[data-mk]').textContent)); ok(true, 'a recording can be re-marked');
    await p.click('[data-go=home]'); await p.click('[data-go=voice]'); await p.click('#verase'); await p.click('#verase'); await p.waitForFunction(()=>/Erased/.test(document.body.textContent));
    await p.click('[data-go=home]'); await p.click('[data-go=listen]'); await p.waitForSelector('h2'); ok((await p.$$('[data-clip]')).length===0, 'erase removes every recording');
    await p.evaluate(()=>localStorage.clear()); await p.close();
  }
  ok(errs.length===0, 'no page errors '+errs.join(' | '));
  await b.close(); srv.close();
})();
