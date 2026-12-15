// Simple flat drawings for lesson previews. No words in any picture.
window.ART=(function(){
const SKIN='#f1c7a1',HAIR='#5b3a1e';
function head(cx,cy,o={}){
  const k=o.kippah||'#1d3b8f',st=o.state||'awake';
  let eyes,mouth;
  if(st==='asleep'){eyes=`<path d="M${cx-9},${cy} q3,3 6,0 M${cx+3},${cy} q3,3 6,0" stroke="#3a2a1c" stroke-width="2" fill="none" stroke-linecap="round"/>`}
  else if(st==='scared'){eyes=`<circle cx="${cx-6}" cy="${cy}" r="3" fill="#fff"/><circle cx="${cx+6}" cy="${cy}" r="3" fill="#fff"/><circle cx="${cx-6}" cy="${cy}" r="1.8" fill="#222"/><circle cx="${cx+6}" cy="${cy}" r="1.8" fill="#222"/>`}
  else{eyes=`<circle cx="${cx-6}" cy="${cy}" r="2.2" fill="#222"/><circle cx="${cx+6}" cy="${cy}" r="2.2" fill="#222"/>`}
  if(st==='laugh')mouth=`<path d="M${cx-7},${cy+6} q7,10 14,0 z" fill="#7a2b2b"/>`;
  else if(st==='asleep'||st==='snore')mouth=`<ellipse cx="${cx}" cy="${cy+8}" rx="3" ry="${st==='snore'?3:1.2}" fill="#7a2b2b"/>`;
  else if(st==='scared')mouth=`<ellipse cx="${cx}" cy="${cy+8}" rx="3" ry="4" fill="#7a2b2b"/>`;
  else mouth=`<path d="M${cx-6},${cy+6} q6,6 12,0" stroke="#7a2b2b" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  if(st==='snore'||st==='asleep')eyes=`<path d="M${cx-9},${cy} q3,3 6,0 M${cx+3},${cy} q3,3 6,0" stroke="#3a2a1c" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  return `<g>
  <circle cx="${cx}" cy="${cy}" r="18" fill="${SKIN}"/>
  <path d="M${cx-18},${cy-2} A18,18 0 0 1 ${cx+18},${cy-2} Q${cx+8},${cy-10} ${cx},${cy-9} Q${cx-10},${cy-10} ${cx-18},${cy-2}Z" fill="${o.hair||HAIR}"/>
  <path d="M${cx-17},${cy-1} q-4,9 1,15" stroke="${o.hair||HAIR}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M${cx+17},${cy-1} q4,9 -1,15" stroke="${o.hair||HAIR}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M${cx-10},${cy-14} A11,9 0 0 1 ${cx+10},${cy-14} Z" fill="${k}"/>
  ${eyes}${mouth}</g>`;
}
function lying(x,y,o){ // sleeping bag from x, head at left
  return `<g><ellipse cx="${x+6}" cy="${y-2}" rx="22" ry="10" fill="#f4f1e8"/>
  <rect x="${x+14}" y="${y-10}" width="130" height="34" rx="16" fill="${o.bag}"/>
  <path d="M${x+40},${y-10} v34" stroke="#0003" stroke-width="2"/>
  ${head(x+6,y-14,o)}</g>`;
}
function sitting(x,y,o){ // bag over legs, torso up
  return `<g><rect x="${x-10}" y="${y-8}" width="130" height="32" rx="15" fill="${o.bag}"/>
  <rect x="${x-17}" y="${y-58}" width="34" height="54" rx="12" fill="#f7f7f2"/>
  <path d="M${x-10},${y-6} v10 M${x-6},${y-6} v12 M${x+6},${y-6} v12 M${x+10},${y-6} v10" stroke="#e9e5d8" stroke-width="1.6"/>
  ${o.arm||`<path d="M${x-14},${y-44} q-14,18 -2,30" stroke="#f7f7f2" stroke-width="9" fill="none" stroke-linecap="round"/>`}
  ${head(x,y-76,o)}</g>`;
}
function squirrel(x,y,s=1,o={}){
  return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-10,12 C-48,10 -52,-48 -18,-46 C-2,-45 -4,-24 -14,-22 C-26,-20 -22,-6 -8,-4 Z" fill="#8f929c" stroke="#6e717b" stroke-width="2"/>
  <ellipse cx="0" cy="0" rx="14" ry="18" fill="#9b9ea8"/>
  <ellipse cx="3" cy="4" rx="7" ry="11" fill="#d9d9de"/>
  <circle cx="8" cy="-22" r="11" fill="#9b9ea8"/>
  <path d="M4,-31 l3,-10 l5,9 z" fill="#8f929c"/>
  <circle cx="11" cy="-24" r="2.2" fill="#111"/><circle cx="18" cy="-20" r="1.8" fill="#4a2f2f"/>
  ${o.challah?`<g transform="translate(14,-4) rotate(-20)"><ellipse cx="0" cy="0" rx="12" ry="6" fill="#d9963b"/><ellipse cx="-5" cy="-1" rx="5" ry="4" fill="#e6ab55"/><ellipse cx="5" cy="-1" rx="5" ry="4" fill="#e6ab55"/><path d="M-9,-2 q4,3 8,0 q4,3 8,0" stroke="#b9772a" fill="none" stroke-width="1.4"/></g>`:''}
  <ellipse cx="-6" cy="17" rx="6" ry="3" fill="#8f929c"/><ellipse cx="8" cy="17" rx="6" ry="3" fill="#8f929c"/></g>`;
}
function sukkah(o){
  const stars=[[30,30],[90,18],[150,40],[210,22],[270,34],[330,16],[390,38],[450,24],[60,52],[240,54],[420,56]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#fff8d0"/>`).join('');
  const schach=[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${-20+i*60},${62+(i%2)*6} q30,-26 70,-4" stroke="#3f7a3a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${i*60},${58} l8,-10 M${i*60+20},${56} l6,-12 M${i*60+38},${60} l9,-9" stroke="#5c9c4f" stroke-width="4" stroke-linecap="round"/>`).join('');
  const deco=[[70,'#e0533d'],[170,'#f0b429'],[300,'#e0533d'],[400,'#7bb661']].map(([x,c])=>`<path d="M${x},64 v26" stroke="#c9b58a" stroke-width="1.5"/><circle cx="${x}" cy="96" r="8" fill="${c}"/>`).join('');
  let people='';
  const ari=o.ari||'asleep',dov=o.dovid||'asleep';
  people+= (ari==='laugh')?sitting(100,236,{bag:'#2f6db5',state:'laugh',kippah:'#222'}):lying(40,236,{bag:'#2f6db5',state:ari==='snore'?'snore':'asleep',kippah:'#222'});
  const flash=o.beam?`<path d="M${226},${178} l26,-6" stroke="#f7f7f2" stroke-width="9" stroke-linecap="round"/><rect x="248" y="166" width="20" height="10" rx="3" fill="#c0392b" transform="rotate(-12 258 171)"/>`:`<path d="M${226},${178} q14,14 6,30" stroke="#f7f7f2" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  if(dov==='asleep')people+=lying(190,236,{bag:'#c0573e',state:'asleep'});
  else if(dov==='awake')people+=lying(190,236,{bag:'#c0573e',state:'awake'});
  else people+=sitting(212,236,{bag:'#c0573e',state:dov==='laugh'?'laugh':dov==='scared'?'scared':'awake',arm:flash});
  const dark=o.dark?`<rect width="480" height="300" fill="#000" opacity="${o.dark}"/>`:'';
  const beam=o.beam?`<path d="M270,166 L480,120 L480,250 L270,176 Z" fill="#fff6b0" opacity=".38"/>`:'';
  const eyes=o.eyes?`<g><circle cx="398" cy="176" r="7" fill="#fffbe0"/><circle cx="418" cy="176" r="7" fill="#fffbe0"/><circle cx="399" cy="177" r="3.2" fill="#111"/><circle cx="419" cy="177" r="3.2" fill="#111"/></g>`:'';
  const noise=o.noise?`<g stroke="#ffe27a" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M440,168 q8,6 0,12"/><path d="M450,160 q12,10 0,22"/><path d="M460,152 q16,14 0,34"/></g>`:'';
  const snore=o.snore?`<g fill="#cfe3ff" opacity=".9"><circle cx="66" cy="200" r="4"/><circle cx="76" cy="186" r="6"/><circle cx="90" cy="168" r="8"/></g>`:'';
  const sq=o.squirrel==='table'?squirrel(405,180,1.1,{challah:true}):o.squirrel==='leaving'?`<g transform="rotate(-35 430 96)">${squirrel(430,96,.8)}</g>`:'';
  const table=`<rect x="340" y="196" width="130" height="12" rx="3" fill="#8a5a3c"/><rect x="350" y="208" width="8" height="34" fill="#6d452d"/><rect x="452" y="208" width="8" height="34" fill="#6d452d"/>${o.squirrel!=='table'?'<ellipse cx="380" cy="192" rx="16" ry="6" fill="#e6ab55"/>':''}`;
  return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.alt||''}">
  <rect width="480" height="300" fill="#1c2657"/>${stars}
  <rect x="0" y="66" width="480" height="180" fill="#44508a"/>
  <path d="M0,90 H480 M0,140 H480 M0,190 H480" stroke="#3b4680" stroke-width="2"/>
  ${schach}${deco}
  <rect x="0" y="238" width="480" height="62" fill="#6b5240"/><path d="M0,258 H480 M0,280 H480" stroke="#5a4334" stroke-width="2"/>
  ${table}${people}${dark}${beam}${o.squirrel==='table'&&o.beam?sq:''}${eyes}${noise}${snore}${o.squirrel==='leaving'?sq:''}</svg>`;
}
function standing(x,y,o){
  return `<g><rect x="${x-9}" y="${y+46}" width="8" height="40" rx="3" fill="#2d2d38"/><rect x="${x+1}" y="${y+46}" width="8" height="40" rx="3" fill="#2d2d38"/>
  <ellipse cx="${x-6}" cy="${y+88}" rx="8" ry="4" fill="#222"/><ellipse cx="${x+6}" cy="${y+88}" rx="8" ry="4" fill="#222"/>
  <rect x="${x-16}" y="${y}" width="32" height="50" rx="10" fill="${o.shirt}"/>
  <path d="M${x-8},${y+48} v10 M${x+8},${y+48} v10" stroke="#eee" stroke-width="1.6"/>
  ${o.arms||`<path d="M${x-14},${y+8} q-10,16 -6,30 M${x+14},${y+8} q10,16 6,30" stroke="${o.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>`}
  ${head(x,y-18,o)}</g>`;
}
function dog(){
  return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect width="480" height="300" fill="#f9d29b"/><circle cx="400" cy="118" r="34" fill="#f59f4c"/>
  <rect y="120" width="480" height="20" fill="#f9d29b"/>
  ${[...Array(16)].map((_,i)=>`<path d="M${i*31+4},210 V112 l12,-12 l12,12 V210Z" fill="#c08850" stroke="#9b6a3a" stroke-width="2"/>`).join('')}
  <rect y="200" width="480" height="100" fill="#6aa84f"/>
  <ellipse cx="300" cy="246" rx="40" ry="12" fill="#3b2a1f"/>
  <path d="M330,240 q24,-30 50,0 z" fill="#8a5a3c"/><circle cx="352" cy="206" r="4" fill="#8a5a3c"/><circle cx="366" cy="196" r="3" fill="#8a5a3c"/>
  <g><ellipse cx="236" cy="236" rx="40" ry="20" fill="#a0662f"/><path d="M198,228 q-18,-22 -6,-34" stroke="#a0662f" stroke-width="8" fill="none" stroke-linecap="round"/>
   <rect x="208" y="246" width="9" height="22" rx="4" fill="#a0662f"/><rect x="250" y="246" width="9" height="22" rx="4" fill="#a0662f"/>
   <ellipse cx="212" cy="268" rx="8" ry="4" fill="#5a3a1c"/><ellipse cx="255" cy="268" rx="8" ry="4" fill="#5a3a1c"/>
   <circle cx="278" cy="222" r="17" fill="#a0662f"/><ellipse cx="270" cy="226" rx="7" ry="13" fill="#7a4a20" transform="rotate(20 270 226)"/>
   <circle cx="284" cy="218" r="2.4" fill="#111"/><circle cx="294" cy="228" r="3.5" fill="#222"/></g>
  ${standing(110,150,{shirt:'#3c7dd9',state:'awake',arms:`<path d="M96,158 q-8,16 -4,30" stroke="#3c7dd9" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M124,158 q12,10 20,24" stroke="#3c7dd9" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M146,120 L150,236" stroke="#7a5230" stroke-width="5"/><path d="M140,232 h20 l-4,18 h-12z" fill="#9aa3ad"/>`})}
  </svg>`;
}
function recess(){
  return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect width="480" height="300" fill="#bfe3ff"/><circle cx="70" cy="56" r="26" fill="#ffd34d"/>
  <rect y="210" width="480" height="90" fill="#d9bf8c"/>
  <rect x="300" y="110" width="180" height="105" fill="#ffffff22" stroke="#8a929b" stroke-width="3"/>
  ${[...Array(12)].map((_,i)=>`<path d="M${300+i*16},110 l40,105 M${340+i*16-40},110 l-40,105" stroke="#9aa3ad" stroke-width="1.5"/>`).join('')}
  <path d="M300,106 H480" stroke="#6d757e" stroke-width="5"/>
  <path d="M165,214 Q300,20 410,70" stroke="#5a6a7a" stroke-width="3" stroke-dasharray="6 8" fill="none"/>
  <circle cx="414" cy="72" r="14" fill="#fff" stroke="#333" stroke-width="1.5"/><path d="M414,66 l6,4 l-2,7 h-8 l-2,-7z" fill="#222"/>
  ${standing(110,128,{shirt:'#e07b39',state:'awake',kippah:'#222',arms:`<path d="M96,136 q-14,-14 -12,-34 M124,136 q14,-14 12,-34" stroke="#e07b39" stroke-width="8" fill="none" stroke-linecap="round"/>`})}
  ${standing(220,128,{shirt:'#2e8b57',state:'awake',kippah:'#3b2a7a',hair:'#2b1d12'})}
  </svg>`;
}
function porch(){
  return `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect width="480" height="300" fill="#1c2657"/><circle cx="420" cy="50" r="22" fill="#fff6c9"/><circle cx="430" cy="44" r="20" fill="#1c2657"/>
  ${[[60,40],[140,24],[220,50],[300,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff8d0"/>`).join('')}
  <rect x="20" y="80" width="300" height="160" fill="#8b5e4a"/><rect x="60" y="110" width="70" height="130" fill="#5b3a2a"/><rect x="66" y="116" width="58" height="124" fill="#ffd77a"/>
  <rect x="200" y="110" width="80" height="60" fill="#ffd77a" stroke="#5b3a2a" stroke-width="6"/>
  <rect x="0" y="236" width="360" height="16" fill="#a3785e"/><rect x="0" y="252" width="380" height="16" fill="#8f6650"/><rect x="0" y="268" width="400" height="32" fill="#7b5644"/>
  <rect x="400" y="268" width="80" height="32" fill="#2f4a2a"/>
  ${standing(96,150,{shirt:'#f7f7f2',state:'awake',kippah:'#222'})}
  <g transform="translate(250,214)"><ellipse cx="0" cy="0" rx="26" ry="14" fill="#f2a541"/><path d="M-24,-4 q-26,-10 -16,-34" stroke="#f2a541" stroke-width="7" fill="none" stroke-linecap="round"/>
   <circle cx="26" cy="-12" r="13" fill="#f2a541"/><path d="M18,-22 l2,-12 l8,8z M30,-24 l6,-10 l4,12z" fill="#f2a541"/>
   <circle cx="30" cy="-14" r="2" fill="#111"/><circle cx="37" cy="-12" r="2" fill="#111"/>
   <rect x="-18" y="8" width="6" height="14" rx="3" fill="#f2a541"/><rect x="14" y="8" width="6" height="14" rx="3" fill="#f2a541"/></g>
  </svg>`;
}
function icon(id){
  if(id==='who')return `<svg viewBox="0 0 40 40"><circle cx="20" cy="14" r="8" fill="currentColor"/><path d="M6,36 q14,-20 28,0z" fill="currentColor"/></svg>`;
  if(id==='where')return `<svg viewBox="0 0 40 40"><path d="M6,20 L20,7 L34,20 V35 H6Z" fill="currentColor"/><rect x="16" y="24" width="8" height="11" fill="#fff"/></svg>`;
  if(id==='when')return `<svg viewBox="0 0 40 40"><path d="M26,6 A15,15 0 1 0 34,28 A12,12 0 1 1 26,6Z" fill="currentColor"/><circle cx="30" cy="12" r="2" fill="currentColor"/></svg>`;
  if(id==='what')return `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="20" cy="20" r="5" fill="currentColor"/></svg>`;
  if(id==='cat')return `<svg viewBox="0 0 120 100"><ellipse cx="60" cy="70" rx="30" ry="22" fill="#f2a541"/><circle cx="60" cy="40" r="20" fill="#f2a541"/><path d="M44,28 l2,-18 l12,12z M76,28 l-2,-18 l-12,12z" fill="#f2a541"/><circle cx="53" cy="40" r="3" fill="#111"/><circle cx="67" cy="40" r="3" fill="#111"/><path d="M90,74 q20,-4 14,-26" stroke="#f2a541" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;
  if(id==='owl')return `<svg viewBox="0 0 120 100"><ellipse cx="60" cy="56" rx="28" ry="36" fill="#8a6a4a"/><ellipse cx="60" cy="66" rx="17" ry="22" fill="#d8c3a5"/><circle cx="49" cy="38" r="10" fill="#fff"/><circle cx="71" cy="38" r="10" fill="#fff"/><circle cx="49" cy="38" r="5" fill="#111"/><circle cx="71" cy="38" r="5" fill="#111"/><path d="M56,48 l4,8 l4,-8z" fill="#f0a020"/><path d="M38,22 l6,10 M82,22 l-6,10" stroke="#8a6a4a" stroke-width="6" stroke-linecap="round"/></svg>`;
  if(id==='squirrel')return `<svg viewBox="-60 -60 120 100">${squirrel(10,10,1.3)}</svg>`;
  if(id==='glass')return `<svg viewBox="0 0 40 40"><circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="4"/><path d="M24,24 L35,35" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`;
  return '';
}
function draw(name){
  const [k,v]=String(name).split(':');
  if(k==='sukkah'){const S={
    noise:{noise:1,alt:'Two boys asleep in a sukkah at night. Something moves in the dark corner.'},
    asleep:{},
    awake:{dovid:'awake',alt:'Dovid lies awake in the sukkah at night. His brother sleeps.'},
    snore:{dovid:'scared',ari:'snore',snore:1,noise:1,alt:'Dovid sits up, worried. Ari is fast asleep.'},
    eyes:{dovid:'scared',beam:1,dark:.25,eyes:1,alt:'Dovid shines a flashlight. Two shiny eyes look back.'},
    squirrel:{dovid:'awake',beam:1,squirrel:'table',alt:'A squirrel on the table holds a piece of challah in the flashlight beam.'},
    laugh:{dovid:'laugh',ari:'laugh',squirrel:'leaving',alt:'Both boys laugh. The squirrel runs up and out through the schach.'}}[v]||{};
    return sukkah(S)}
  if(k==='dog')return dog();if(k==='recess')return recess();if(k==='porch')return porch();
  return '';
}
return {draw,icon};
})();
