/* SAMPLE (HoS 2026-12-14): the reading lesson as a boy sees it, full screen, on the new stage.
   Lesson data and player are the comprehension Review Room's, unchanged. */
(function(){
const K={cents:0,streak:0,books:0,slots:30,miss:new Set(),paid:new Set(),last:null,key:'',fin:0};
document.body.classList.add('kid');
if(!location.hash)location.hash='T-0003';
const hud=document.createElement('div');hud.className='khud';document.body.appendChild(hud);
const COL=['#e86a4a','#4aa3e8','#2e9e4f','#f5b700','#8a5cc7','#ef8a3d'];
function draw(fresh){let b='';for(let i=0;i<K.slots;i++){const on=i<K.books;b+=`<i class="bk${on?' on':''}${on&&fresh&&i==K.books-1?' new':''}" style="${on?`background:${COL[i%6]};height:${26+(i*7)%12}px`:''}"></i>`;}
 hud.innerHTML=`<div class="kshelf"><b>My reading shelf</b><div class="books">${b}</div><span>${K.books} books</span></div>
 <div class="kstreak${K.streak>=3?' hot':''}"><b>${K.streak}</b><span>in a row</span></div><div class="kjar" id="kjar"><b>$${(K.cents/100).toFixed(2)}</b><span>earned</span></div>`;}
draw();
const tone=seq=>{try{const a=K.ac=K.ac||new AudioContext();let t=a.currentTime;seq.forEach(([f,d,v,ty])=>{const o=a.createOscillator(),g=a.createGain();o.type=ty||'triangle';o.frequency.value=f;g.gain.setValueAtTime(v||.16,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d);t+=d*.7;});}catch(e){}};
function burst(el){if(!el||!el.isConnected)return;const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;for(let i=0;i<16;i++){const s=document.createElement('i');s.className='ksp';const a=i/16*6.283,d=70+Math.random()*60;Object.assign(s.style,{left:cx+'px',top:cy+'px',background:COL[i%6]});s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),800);}}
function coin(el){const j=document.getElementById('kjar');if(!j||!el)return;const a=el.getBoundingClientRect(),b=j.getBoundingClientRect(),c=document.createElement('i');c.className='kcoin';c.textContent='10¢';Object.assign(c.style,{left:a.left+a.width/2+'px',top:a.top+'px'});document.body.appendChild(c);requestAnimationFrame(()=>{c.style.transform=`translate(${b.left-a.left-a.width/2+20}px,${b.top-a.top}px) scale(.6)`;c.style.opacity=.2;});setTimeout(()=>c.remove(),800);}
function banner(t){const d=document.createElement('div');d.className='kban';d.innerHTML=t;document.body.appendChild(d);setTimeout(()=>d.remove(),1700);}
let lastRect=null;
addEventListener('pointerdown',e=>{const b=e.target.closest('button,.w');if(b){K.last=b;lastRect=b.getBoundingClientRect();}},true);
const ghost=()=>{if(K.last&&K.last.isConnected)return K.last;if(!lastRect)return null;const g=document.createElement('i');Object.assign(g.style,{position:'fixed',left:lastRect.left+'px',top:lastRect.top+'px',width:lastRect.width+'px',height:lastRect.height+'px'});document.body.appendChild(g);setTimeout(()=>g.remove(),900);return g;};
function check(){if(!window.__st)return;let st;try{st=window.__st();}catch(e){return}
 const scr=document.getElementById('scr');if(scr)scr.dataset.type=st.type;if(st.i!==K.si){K.si=st.i;const ks=scr&&scr.closest('.kscreen');if(ks)ks.scrollTop=0;}
 const id=st.i+'|'+st.ai,key=id+'|'+st.state+'|'+(st.pickDone?1:0)+'|'+st.type;if(key===K.key)return;K.key=key;
 if(st.state==='wrong'||st.state==='show'){K.miss.add(id);const el=K.last&&K.last.isConnected?K.last:null;if(el){el.classList.remove('kshake');void el.offsetWidth;el.classList.add('kshake');}tone([[200,.16,.18,'sawtooth'],[150,.2,.14,'sawtooth']]);if(K.streak){K.streak=0;draw();}return;}
 if(st.state==='right'){const el=ghost();burst(el);tone([[660,.12],[880,.12],[1320,.22]]);if(K.miss.has(id)||K.paid.has(id))return;K.paid.add(id);K.streak++;K.cents+=10;K.books=Math.min(K.slots,K.books+1);coin(el);
  setTimeout(()=>tone([[1568,.08,.1,'sine'],[2093,.14,.1,'sine']]),220);if(K.streak%10==0){K.cents+=100;setTimeout(()=>banner(`<b>${K.streak} in a row!</b> +$1.00`),400);}setTimeout(()=>draw(true),380);return;}
 if(st.type==='done'&&!K.fin){K.fin=1;setTimeout(()=>{const m=K.miss.size,stars=m<=1?3:m<=3?2:1,key2='kbest-'+location.hash,old=+localStorage.getItem(key2)||0,nb=K.cents>old;if(nb)localStorage.setItem(key2,K.cents);
  const box=document.createElement('div');box.className='kend';box.innerHTML=`<div class="kstars">${[1,2,3].map(i=>`<span class="${i<=stars?'on':''}" style="animation-delay:${i*.25}s">★</span>`).join('')}</div><p><b>$${(K.cents/100).toFixed(2)}</b> earned · <b>${K.books}</b> books on your shelf${nb&&old?' · <span class="knb">New best!</span>':''}</p>`;
  const s2=document.getElementById('scr');const kb=s2&&s2.querySelector('.kbody');if(kb)kb.prepend(box);tone([[523,.12],[659,.12],[784,.12],[1047,.4]]);},150);}}
new MutationObserver(()=>check()).observe(document.body,{subtree:true,childList:true});
})();
