// JOURNEY-G24: checks the Yard 'Write it in digits' slip grows past H T O as he types (serve a v2 build on :8765). node yard-slip-check.js 1366|390
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const W=+process.argv[2]||1366;
  const p = await b.newPage({ viewport: W<600?{width:390,height:844}:{ width: 1366, height: 768 }, hasTouch: W<600 });
  const errs=[]; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8765/games/yard/index.html?skill=MATH.PV.L05.01&lv=M1', { waitUntil: 'load' });
  for (let t=0;t<40;t++){ await p.waitForTimeout(500); const q=await p.evaluate(()=>document.body.innerText); if(/Write it in digits/i.test(q)&&!/Got it|Start/.test(q.slice(0,0))) break;
    const btn=p.locator('button:visible').filter({hasText:/^(Start|Go|Next|Let's go|OK|Begin)/i}).first(); if(await btn.count()) await btn.click().catch(()=>{}); else await p.mouse.click(683,500).catch(()=>{}); }
  await p.waitForFunction(()=>/Write it in digits:/.test(document.body.innerText),null,{timeout:20000}).catch(()=>{}); await p.waitForTimeout(800);
  const ask=(await p.evaluate(()=>document.body.innerText)).match(/Write it in digits:[^\n]*/); console.log('ASK',ask&&ask[0]);
  const words=ask?ask[0].replace(/.*digits:\s*/,''):'';
  const N={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
  const part=s=>{let t=0,c=0; s.split(/[\s-]+/).filter(Boolean).forEach(w=>{ if(w==='hundred') c*=100; else if(N[w]!=null) c+=N[w]; }); return c;};
  const [th,rest]=words.includes('thousand')?words.split('thousand'):['',words]; const val=part(th)*1000+part(rest.replace(/,/g,' ')); console.log('VALUE',val);
  const boxes=async()=>p.evaluate(()=>{const s=[...document.querySelectorAll('*')].filter(e=>/^(H|T|O|Th|TTh|HTh)$/.test(e.textContent.trim())&&e.children.length===0&&e.offsetParent).map(e=>e.textContent.trim()); return s.join(' ');});
  console.log('BOXES before', await boxes());
  for (const d of String(val)) { const k=p.locator('button:visible').filter({hasText:new RegExp('^'+d+'$')}).first(); await k.click(); await p.waitForTimeout(150); }
  console.log('BOXES after', await boxes());
  const slip=await p.evaluate(()=>{const e=[...document.querySelectorAll('[class*=slip],[class*=num],[class*=digit]')].filter(x=>x.offsetParent).map(x=>x.className+':'+x.textContent.trim().slice(0,30)); return e.slice(0,12);}); console.log(slip.join('\n'));
  await p.screenshot({ path: '/tmp/claude-0/s/596447695236/scratchpad/yslip-'+W+'.png' });
  const send=p.locator('button:visible').filter({hasText:/Send the slip/}).first(); await send.click().catch(e=>console.log('send fail',e.message.slice(0,80))); await p.waitForTimeout(1500);
  console.log('AFTER SEND', (await p.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,300)); console.log('errors',errs.length, errs.slice(0,2).join(' | '));
  await b.close(); })();
