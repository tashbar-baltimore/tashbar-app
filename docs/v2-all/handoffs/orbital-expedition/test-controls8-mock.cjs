const fs=require('fs'),vm=require('vm'),{createCanvas}=require('@napi-rs/canvas'),assert=require('assert');
const ROOT=process.argv[2]||process.cwd(),OUT=process.env.ORBITAL_QA_OUT||'/tmp/orbital-qa';const html=fs.readFileSync(ROOT+'/v2/app/lab/orbital-expedition/index.html','utf8');
const source=html.match(/<script>([\s\S]*?)<\/script>/)[1],bank=fs.readFileSync(ROOT+'/v2/app/games/flight/bank.js','utf8');
function test(w,h,touch){
 const map=new Map(), handlers={},keys=['up','left','down','right'];let raf=null,time=0;
 class Element{constructor(id){this.id=id;this.dataset={};this.hidden=false;this.disabled=false;this.textContent='';this.listeners={};this.tagName='BUTTON';}
 set innerHTML(v){this._html=v;for(const m of v.matchAll(/id="([^"]+)"/g))get(m[1]);}
 get innerHTML(){return this._html||'';}querySelector(q){return q==='button'?new Element('dialogButton'):get(q.slice(1));}
 addEventListener(e,f){(this.listeners[e]??=[]).push(f)}focus(){}setPointerCapture(){}
 emit(e,props={}){const obj={preventDefault(){},pointerId:1,detail:1,target:this,...props};for(const f of this.listeners[e]||[])f(obj)}
 click(){if(!this.disabled)this.onclick?.()}}
 function get(id){if(!map.has(id))map.set(id,new Element(id));return map.get(id)}
 const canvas=createCanvas(w,h),cv=get('scene');cv.getContext=(...a)=>canvas.getContext(...a);cv.getBoundingClientRect=()=>({left:0,top:0,width:w,height:h});Object.defineProperties(cv,{width:{get:()=>canvas.width,set:v=>canvas.width=v},height:{get:()=>canvas.height,set:v=>canvas.height=v}});
 const pad=keys.map(k=>{let el=get(k);el.dataset.key=k;return el;});
 const doc={querySelector:q=>get(q.replace('#','')),querySelectorAll:q=>pad,addEventListener:(e,f)=>(handlers[e]??=[]).push(f)};
 const context={document:doc,console,devicePixelRatio:1,ResizeObserver:class{constructor(f){this.f=f}observe(){this.f()}},performance:{now:()=>time},requestAnimationFrame:f=>{raf=f},window:{addEventListener:(e,f)=>(handlers['window:'+e]??=[]).push(f)},Math,Error};vm.createContext(context);vm.runInContext(bank,context);vm.runInContext(source,context);const state=()=>context.window.__orbital.state();
 function tick(ms){for(let i=0;i<ms;i+=16.6667){time+=16.6667;const f=raf;f(time)}}
 function key(k,down,repeat=false){for(const f of handlers[down?'keydown':'keyup']||[])f({key:k,code:k,repeat,target:{tagName:'BODY'},preventDefault(){}})}
 function click(id){get(id).click();tick(20)}function touchKey(k){get(k).emit('pointerdown');tick(45);get(k).emit('pointerup');tick(250)}
 function move(p){let G=state().geometry;cv.emit('pointerdown',{clientX:G.left+p[0]*G.s,clientY:G.top+(10-p[1])*G.s});let i=0;while(state().target&&i++<500)tick(16.7);assert(!state().target,'target reached');tick(300)}
 function snap(n){assert(canvas.toBuffer('image/png').length>1000,'canvas render');}
 click('launch');tick(1000);assert(state().total===0&&get('act').disabled,'idle');click('pause');let pos=JSON.stringify(state().ship);key('ArrowRight',true);tick(1000);key('ArrowRight',false);assert(JSON.stringify(state().ship)===pos,'paused');click('resume');
 // Real source control events at simulated short durations (not a real browser).
 const xy=()=>[state().ship.x,state().ship.y],eq=(x,y)=>assert.deepEqual(xy(),[x,y]);
 for(const [i,ms] of [40,80,90,120,160].entries()){key('ArrowRight',true);eq(i+1,0);tick(ms);key('ArrowRight',false);tick(120);eq(i+1,0);}
 for(let i=0;i<5;i++){key('ArrowUp',true);tick(90);key('ArrowUp',false);tick(120);eq(5,i+1);}
 for(let i=0;i<5;i++){get('left').emit('pointerdown',{pointerId:10});eq(4-i,5);tick(80);get('left').emit('pointerup',{pointerId:10});get('left').emit('lostpointercapture',{pointerId:10});get('left').emit('click',{detail:1});tick(120);eq(4-i,5);}
 key('ArrowDown',true);eq(0,4);key('ArrowDown',true,true);tick(90);key('ArrowDown',false);tick(100);eq(0,4);
 key('ArrowLeft',true);tick(90);key('ArrowLeft',false);tick(100);eq(0,4); // bound
 key('ArrowRight',true);eq(1,4);tick(700);assert(state().ship.x>2.4,'hold continues smoothly');key('ArrowRight',false);tick(900);assert(Math.abs(state().ship.x-Math.round(state().ship.x))<.01);
 move([0,0]);key('ArrowRight',true);click('pause');let held=xy();tick(900);key('ArrowRight',false);assert.deepEqual(xy(),held);click('resume');tick(500);assert.deepEqual(xy(),held);
 move([0,0]);key('ArrowRight',true);for(const f of handlers['window:blur']||[])f();tick(900);eq(1,0);key('ArrowRight',false);move([0,0]);key('ArrowRight',true);key('ArrowRight',true,true);tick(90);key('ArrowRight',false);eq(1,0);
 move([0,0]);get('right').emit('pointerdown',{pointerId:12});eq(1,0);tick(700);assert(state().ship.x>2.4,'pad hold continues');get('right').emit('pointercancel',{pointerId:12});tick(900);assert(Math.abs(state().ship.x-Math.round(state().ship.x))<.01);
 move([0,0]);get('right').emit('click',{detail:0});eq(1,0);tick(700);eq(1,0);
 assert.equal(state().decisions,0);assert.equal(state().total,0);

 assert(state().ship.x>.4,'movement');assert.equal(state().ship.z,0);
 let p=state().item.d.at;move([p[0]===1?2:1,0]);click('act');assert.equal(state().attempts,1);assert.equal(state().total,0);assert.equal(state().mode,'play');move([p[0]===1?2:1,0]);click('act');assert.equal(state().attempts,2);assert.equal(state().mode,'help');assert(state().paused);assert(state().helped);assert(!state().revealGuide);assert(get('dialog').innerHTML.includes('Worked grid example'));click('guide');assert(!state().revealGuide);
 for(let stage=0;stage<3;stage++){
  for(let j=0;j<4;j++){
   assert.equal(state().stage,stage);assert.equal(state().turn,j);
   assert.equal(state().ship.z,0);assert(get('hud').hidden&&get('hud').textContent==='','no coordinate readout leak');
   if(stage===1&&j===0){click('help');assert(state().paused);click('reveal');assert(state().helped);assert(state().revealGuide)}
   if(stage===2&&j===0){let bad=state().rescueSpots[1];assert(bad);for(let k=1;k<=2;k++){move(bad);click('act');assert.equal(state().attempts,k);assert.equal(state().total,8);if(k===1){assert.equal(state().mode,'play');assert(!get('status').textContent.includes(state().item.d.at.join(', ')));}else{assert.equal(state().mode,'help');assert(!state().revealGuide);assert(get('dialog').innerHTML.includes('Do not start at zero.'));click('guide')}}}
   p=state().item.d.at;move(p);assert(!get('act').disabled);click('act');
   if(stage===2){assert.equal(state().phase,'tow');assert(!state().pending);assert.equal(state().total,8+j);snap('tow');assert(get('ask').textContent==='Deliver cargo to dock ('+state().returnDock.join(', ')+').');assert(get('hud').hidden&&get('hud').textContent==='');if(j===0){let d=state().returnDock,bad=state().dockSpots[1];for(let k=3;k<=4;k++){move(bad);click('act');assert.equal(state().total,8);assert.equal(state().attempts,k);if(k===4){assert.equal(state().mode,'help');assert(!state().revealGuide);assert(get('dialog').innerHTML.includes('From (0, 0)'));click('guide')}else assert.equal(state().mode,'play')}}move(state().returnDock);click('act')}
   assert(state().pending);let heldPos=xy();key('ArrowLeft',true);tick(300);key('ArrowLeft',false);assert.deepEqual(xy(),heldPos,'pending ignores movement');if(j===0)snap('stage'+(stage+1));click('next')
  }
  click('advance');if(stage<2)click('launch')
 }
 let end=state();assert(end.completed);assert.equal(end.total,12);assert.equal(end.first,9);assert.equal(end.receipts[0].attempts,2);assert(end.receipts[4].helped);assert.equal(end.receipts[8].attempts,4);assert(!end.receipts[8].firstTry);assert(end.receipts.slice(8).every(q=>q.delivery));assert(end.receipts.every(q=>q.practiceId && q.practiceSource));assert(end.receipts.every(q=>q.practiceSource==='flight-bank'?Number.isInteger(q.item):q.item===null));
 return {size:w+'x'+h,mode:touch?'synthetic pointer/touch D-pad':'synthetic held keys + pointer',assignments:end.total,unaided:end.first,decisions:end.decisions,playTime:end.playTime.toFixed(1),flightTime:end.flightTime.toFixed(1),status:'PASS in VM with canvas, not browser'};
}
console.log(JSON.stringify([test(1366,490,false),test(390,405,true)],null,2))
