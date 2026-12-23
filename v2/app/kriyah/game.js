/* Kriyah Kingdom: the game around the practice.
   - sounds (from the shared art library, served at /sfx/), with a mute switch
   - "in a row" during practice, bigger at 5 and 10; a wrong answer is quiet (never a buzzer)
   - crown jewels: one for each item that becomes solid (right and quick) for the first time
   - a daily quest set from his own recent days, so it is always within reach
   - stars at the end: finished, beat today's goal, a new best run in a row
   - days in a row
   Rewards follow real progress only; nothing compares him with other children. */
(function(root){
"use strict";
const SOLID = ['FAST','KEPT'];
const Sound = {
  muted: (()=>{ try{ return localStorage.getItem('kriahsite:mute')==='1'; }catch(e){ return false; } })(),
  cache: {},
  play(name, vol){ if(this.muted) return; try{ let a=this.cache[name];
      if(!a){ a=this.cache[name]=new Audio('/sounds/'+name+'.mp3'); a.preload='auto'; }
      const c=a.cloneNode(); c.volume=vol==null?.7:vol; c.play().catch(()=>{}); }catch(e){} },
  toggle(){ this.muted=!this.muted; try{ localStorage.setItem('kriahsite:mute', this.muted?'1':'0'); }catch(e){} return this.muted; }
};

/* today's goal: right answers. A little above his usual, never below 10. */
function goalFor(S){
  const xs = (S.days||[]).slice(-5).map(d=>d.right).sort((a,b)=>a-b);
  if(!xs.length) return 15;
  return Math.max(10, Math.min(60, xs[xs.length>>1] + 2));
}
/* days practiced in a row, ending today or yesterday */
function dayStreak(S, today){
  const ds = new Set((S.days||[]).map(d=>d.day)); let n=0, d=ds.has(today)?today:today-1;
  while(ds.has(d)){ n++; d--; } return n;
}

function Session(K, day, total){
  // the goal can always be reached in today's practice
  const g = {day, right:0, tries:0, run:0, bestRun:0, jewels:[], goal:Math.max(5, Math.min(goalFor(K.S), Math.round((total||20)*.8)))};
  return {
    g,
    /* call before recording the answer, then after: it reacts and returns a little message (or null) */
    before(id){ return K.status(id); },
    after(it, ok, wasStatus){
      g.tries++;
      if(!ok){ g.run=0; Sound.play('sfx-pop-1', .35); return null; }
      g.right++; g.run++; g.bestRun=Math.max(g.bestRun,g.run);
      let msg=null;
      const now=K.status(it.id);
      if(SOLID.includes(now) && !SOLID.includes(wasStatus) && it.show){   // listening tasks (no page) are not jewels
        K.S.jewels = K.S.jewels || {}; if(!K.S.jewels[it.id]){ K.S.jewels[it.id]=day; g.jewels.push(it.id); msg={kind:'jewel', text:'A new crown jewel!', show:it.show}; }
      }
      if(g.run===10){ Sound.play('sfx-streak-3'); msg=msg||{kind:'run', text:'10 in a row! Amazing!'}; }
      else if(g.run===5){ Sound.play('sfx-streak-1'); msg=msg||{kind:'run', text:'5 in a row!'}; }
      else if(g.right===g.goal){ Sound.play('sfx-level-1'); msg=msg||{kind:'goal', text:"Today's goal reached! Keep going for a bonus."}; }
      if(msg && msg.kind==='jewel') Sound.play('sfx-coin-1');
      else if(!msg) Sound.play('sfx-right-'+(1+Math.min(9,g.run-1)), .5);
      return msg;
    },
    /* at the end: save the day and work out the stars */
    finish(){
      K.S.days = (K.S.days||[]).filter(d=>d.day!==day).concat([{day, right:g.right + ((K.S.days||[]).find(d=>d.day===day)||{right:0}).right}]).slice(-60);
      const prevBest = K.S.bestRun||0, newBest = g.bestRun > prevBest && g.bestRun >= 3;
      if(g.bestRun > prevBest) K.S.bestRun = g.bestRun;
      const stars = 1 + (g.right>=g.goal?1:0) + (newBest?1:0);
      return {stars, right:g.right, goal:g.goal, jewels:g.jewels.slice(), bestRun:g.bestRun, newBest, streak:dayStreak(K.S, day)};
    }
  };
}

/* the jewel case: every letter and nekudah, shining once solid */
function treasure(K){
  const pick = step => K.BANK.filter(i=>i.step===step);
  const all = pick('let').concat(pick('nek'));
  const have = all.filter(i=>SOLID.includes(K.status(i.id))||(K.S.jewels||{})[i.id]).length;
  const words = Object.keys(K.S.jewels||{}).filter(id=>{ const i=K.ITEM[id]; return i && !['let','nek'].includes(i.step); }).length;
  return {all, have, words, total:Object.keys(K.S.jewels||{}).length};
}

root.KriahGame = {Sound, Session, goalFor, dayStreak, treasure, SOLID};
})(typeof self !== 'undefined' ? self : this);
