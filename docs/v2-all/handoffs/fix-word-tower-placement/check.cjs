/* Synthetic timing reproduction, NOT a browser/device pass. Run on the private fix branch:
 * node docs/v2-all/handoffs/fix-word-tower-placement/check.cjs
 * Fetch CI run6 commit if shallow. Optional argv[2] is a local exact baseline test file,
 * argv[3] patched test file; argv[4] actual GameCoreUI source. By default read git object.
 * The placement decision function after() is extracted unmodified from actual game core.
 * Render and key input are mocked; the placement test's extracted loop is executed unmodified.
 */
const fs=require('fs'), path=require('path'), assert=require('assert'), {execFileSync}=require('child_process');
const root=path.resolve(__dirname,'../../../..');
const read=fn=>fs.readFileSync(fn,'utf8');
const baseline=process.argv[2]?read(process.argv[2]):execFileSync('git',['show','4f5e3771e4a48132df9b7f70fb252b3e28b4e7c1:tests/lib/gametower.js'],{cwd:root,encoding:'utf8'});
const patched=read(process.argv[3]||path.join(root,'tests/lib/gametower.js'));
const src=read(process.argv[4]||path.join(root,'src/GameCoreUI.html'));
function loop(s){const a=s.indexOf('        /* 2. placement:'),b=s.indexOf('        /* 3. the map:',a);assert(a>=0&&b>a);return s.slice(a,b)}
const start=src.indexOf('  function after() {'),end=src.indexOf('  function endRound() {',start);
assert(start>=0&&end>start);const after=src.slice(start,end);
async function drive(code,slow) {
  let time=0, seq=0, tasks=[], T=slow?[200,400]:[], frameAt=0, frameScheduled=false,pendingFrames=[];
  const now=()=>time, Date={now}, performance={now};
  const enqueue=(t,cb)=>tasks.push({t,cb,seq:seq++});
  const setTimeout=(cb,n)=>enqueue(time+n,cb);
  const sleep=async(ms)=>{const finish=time+ms;while(true){tasks.sort((a,b)=>a.t-b.t||a.seq-b.seq);const e=tasks[0];if(!e||e.t>finish)break;tasks.shift();time=e.t;e.cb()}time=finish};
  const requestAnimationFrame=(cb)=>{pendingFrames.push(cb);if(frameScheduled)return;frameScheduled=true;const t=T.length&&T[0]>time?T.shift():Math.max(time,frameAt)+16;enqueue(t,()=>{frameAt=time;const q=pendingFrames;pendingFrames=[];frameScheduled=false;q.forEach(f=>f(time))})};
  const V={levels:[{id:'L1',target:5000},{id:'T1',target:5000}],target:5000},out={bad:[],saves:[],observed:[]},bad=m=>out.bad.push(m);
  let S={screen:'intro',round:null};
  const TLGAME={state:()=>S,isLive:()=>!!(S.round&&S.round.item&&!S.round.shut&&!S.round.lock&&S.screen==='play')};
  const Q=sel=>{if(sel.includes('data-tlg="play"'))return S.screen==='map'?{}:null;if(sel.includes('data-tlg="c"'))return S.screen==='play'?{}:null;if(sel.includes('.tlg-panel'))return S.screen==='map'?{}:null;return null};
  const wrongOf=R=>R.choices.find(c=>c!==String(R.item.a)),lvTarget=()=>5000;
  const nextItem=()=>{let R=S.round;R.item={lv:R.plan[R.pi],a:'right',d:['mock',R.answers.length]};R.typed='';R.t0=now();R.lock=false;R.choices=['right','wrong'];S.screen='play';requestAnimationFrame(()=>requestAnimationFrame(()=>{if(S&&S.round===R&&!R.typed)R.t0=now()}))};
  const endRound=()=>{let R=S.round;S.screen='saving';R.lock=true;setTimeout(()=>{out.saves.push({mode:'place',answers:R.answers.map(a=>({...a}))});S.screen='map';S.round=null},20)};
  const tap=()=>{setTimeout(()=>{S.round={mode:'place',plan:['L1','T1'],pi:0,pn:0,pfail:false,answers:[]};nextItem()},20);return true};
  const pickKey=word=>{const R=S.round;if(!R||R.lock||!TLGAME.isLive())return false;R.typed=word;R.lock=true;const a={lv:R.item.lv,g:word,ms:Math.round(now()-R.t0),ok:word===R.item.a};R.answers.push(a);out.observed.push(a);setTimeout(actualAfter,a.ok?260:2200);return true};
  const waitFor=async(fn,ms)=>{const t=Date.now();while(Date.now()-t<(ms||4000)){if(fn())return true;await sleep(40)}return false};
  // Direct eval in this disposable fixture makes the real source's after() see the fake round/timers.
  const actualAfter=eval('('+after+')');
  return await eval('(async()=>{'+code+'\nreturn out})()');
}
(async()=>{const result=[];
  for(const slow of [false,true]) for(const [version,source] of [['before',baseline],['after',patched]]) {
    const data=await drive(loop(source),slow);result.push({version,slow,...data});
    if(slow&&version==='before'){
      assert.deepStrictEqual(data.observed.map(a=>a.lv),['L1','L1','L1','T1']);assert(data.observed[0].ms<400);assert.strictEqual(data.saves.length,0);
      assert(data.bad.some(x=>x.includes('map with its Open button'))&&data.bad.some(x=>x.includes('save its 4 answers')));
    } else {
      assert.deepStrictEqual(data.bad,[]);assert.strictEqual(data.saves.length,1);
      assert.deepStrictEqual(data.saves[0].answers.map(a=>a.lv),['L1','L1','T1','T1']);
      assert.deepStrictEqual(data.saves[0].answers.map(a=>a.ok),[true,true,false,false]);
      assert(data.saves[0].answers.slice(0,2).every(a=>a.ms>=400&&a.ms<=5000));
    }
  }
  console.log(JSON.stringify(result,null,2));console.log('4/4 synthetic timing scenarios pass; browser/device pending.');
})().catch(err=>{console.error(err);process.exitCode=1});
