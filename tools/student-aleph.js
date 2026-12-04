/* Build the unlocked student edition of Book 1. The book comes from the same
   Code Aleph checkout as the editorial reader; do not copy its text into Git. */
const fs = require('node:fs'), path = require('node:path');
const { md2html } = require('./aleph-reader.js');
const SHORTS = ['C23.ST.01','C23.ST.02','FH1.K.15'];
const BOOK = 'The Key in the Snow';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css = `
:root{color-scheme:light;--ink:#1b2840;--muted:#45556f;--paper:#fffcf5;--line:#d4dfed;--nav:#e9f0fa;--link:#164882;background:var(--paper);color:var(--ink)}
@media(prefers-color-scheme:dark){:root{color-scheme:dark;--ink:#ebf0fc;--muted:#becce3;--paper:#151e2e;--line:#425473;--nav:#222f45;--link:#b7d7ff}}
*{box-sizing:border-box}body{margin:0;font:clamp(1.18rem,1rem + .38vw,1.45rem)/1.65 Georgia,"Times New Roman",serif}
a{color:var(--link);text-underline-offset:3px}a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid #946224;outline-offset:4px}
header{background:var(--nav);border-bottom:1px solid var(--line)}.wrap,main{max-width:42rem;margin:auto;padding:0 18px}
.wrap{min-height:56px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0 14px}
header a,.actions a{display:inline-flex;min-height:44px;align-items:center}
header,.kicker,.actions,summary,.end,.list{font:650 1rem/1.4 system-ui,sans-serif}
main{padding-top:clamp(28px,6vw,52px);padding-bottom:48px}
.kicker,.end{color:var(--muted)}h1{font:800 clamp(2rem,5.5vw,3.3rem)/1.08 Georgia,serif;margin:.2em 0 .55em}
h2{font-size:1.4rem;margin:1.25em 0 .5em}p{margin:0 0 .78em}hr{border:0;border-top:1px solid var(--line);margin:1.6em auto;width:45%}
.story{overflow-wrap:break-word}.story em,.story i{font-style:italic}.story img{max-width:100%;height:auto;display:block}
.actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:1.2rem 0}
.button{border:1px solid var(--line);border-radius:12px;padding:6px 14px;background:var(--nav);text-decoration:none;font-weight:750}
.list{padding-left:1.65em}.list li{padding:.08rem 0}.list a{display:inline-flex;min-height:44px;align-items:center}
.cover{width:clamp(110px,30vw,190px);aspect-ratio:2/3;object-fit:contain;float:right;margin:0 0 16px 16px;border-radius:8px}
details{padding:.45em .8em;border:1px solid var(--line);border-radius:11px;margin:1.4rem 0;clear:both}summary{cursor:pointer;padding:.45em 0}
.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:.9em;margin:0 0 1em}th,td{border-bottom:1px solid var(--line);text-align:start;padding:.4em}
.page-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.page-head span,.status{font:600 .92rem/1.4 system-ui,sans-serif;color:var(--muted)}
button.button{font:700 .95rem/1.4 system-ui,sans-serif;min-height:44px;color:var(--link);cursor:pointer}
.shelf{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr))}
.shelf section{border:1px solid var(--line);background:var(--paper);padding:16px;border-radius:12px}
.shelf h2{margin:0 0 8px}.shelf p{margin:0 0 12px}.shelf .cover{width:68px;margin-left:8px}
.skip{position:absolute;left:5px;top:-100px;padding:10px;background:var(--paper);z-index:1}.skip:focus{top:5px}
@media(max-width:360px){.wrap,main{padding-inline:14px}.cover{width:105px}}
`;
function page(title, contents, body, mode) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>'+esc(title)+' · Code Aleph</title><style>'+css+'</style></head><body><a class="skip" href="#reading">Skip to reading</a><header><nav class="wrap" aria-label="Book navigation"><a href="/" data-library-home>Tashbar Learning</a>'+(contents?'<a href="./">All chapters</a>':'')+'</nav></header><main id="reading"'+(mode==='leaf'?' data-leaf="1"':mode==='shelf'?' data-shelf="1"':'')+'>'+body+'</main><script src="/read/library/reader.js" defer></script></body></html>';
}
function studentMarkdown(text) {
  /* Retain authored verse/suspense lines but not author-only picture instructions.
     The private manuscript has no need for external links in the student reader. */
  return md2html(text.replace(/^(\*[^*\n]+\*)(?=\n\*[^*\n]+\*\s*$)/gm,'$1\uE000'), () => '#').replace(/\uE000 ?/g,'<br>');
}
function build(src, dest) {
  const chapters = Array.from({length:40},(_,i)=>{
    const n=i+1, file='ch'+String(n).padStart(2,'0'), md=fs.readFileSync(path.join(src,'books','book-1',file+'.md'),'utf8');
    const a=/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(md);
    if(!a)throw Error('No chapter metadata: '+file);
    const title=/^title:[ \t]*(.+)$/m.exec(a[1]), number=/^chapter:\s*(\d+)\s*$/m.exec(a[1]);
    if(!title||!number||Number(number[1])!==n)throw Error('Incorrect chapter metadata: '+file);
    const student=a[2].split(/^##\s+Pictures\s*$/mi)[0];
    const section=student.search(/^##\s+(?:Kivi|Code corner)/mi);
    const story=section<0?student:student.slice(0,section), extras=section<0?'':student.slice(section);
    if(story.trim().split(/\s+/).length<300)throw Error('Incomplete chapter: '+file);
    return {n,file,title:title[1].trim().replace(/^["']|["']$/g,''), story,extras};
  });
  fs.mkdirSync(dest,{recursive:true});
  const cover=path.join(src,'art','pics','ca-b1-cover.png');
  if(fs.existsSync(cover))fs.copyFileSync(cover,path.join(dest,'cover.png'));
  const coverImg=fs.existsSync(cover)?'<img class="cover" src="cover.png" alt="The Key in the Snow cover" width="190" height="285">':'';
  const list=chapters.map(c=>'<li><a href="'+c.file+'.html">'+esc(c.title)+'</a></li>').join('');
  fs.writeFileSync(path.join(dest,'index.html'),page(BOOK,false,coverImg+'<p class="kicker">Code Aleph · Book 1</p><h1>'+BOOK+'</h1><p>A lights-out mystery. A clue in Hebrew. A key hidden in the snow.</p><div class="actions"><a class="button" href="ch01.html">Start reading</a></div><h2>All 40 chapters</h2><ol class="list">'+list+'</ol>'));
  const leaves = chapters.flatMap(c=>splitStory(c.story).map((body,i,all)=>({c,body,i,len:all.length,file:c.file+(i?'-p'+(i+1):'')+'.html'})));
  for(const [i,l] of leaves.entries()){
    const {c}=l, prev=leaves[i-1], next=leaves[i+1];
    const extras=l.i===l.len-1&&c.extras?'<details><summary>Keeper Notebook and Code Corner</summary>'+studentMarkdown(c.extras)+'</details>':'';
    const body=leafHeader('Chapter '+c.n+' of '+chapters.length, i+1,leaves.length)+'<h1>'+esc(c.title)+'</h1><article class="story">'+studentMarkdown(l.body)+'</article>'+extras+turns(prev?.file,next?.file,'./');
    fs.writeFileSync(path.join(dest,l.file),page(c.title,true,body,'leaf'));
  }
  return chapters.length;
}
/* Keep paragraph pauses and riddle lines. A short page is intentional on a
   Chromebook; it scrolls as necessary at larger zoom, never hides words. */
function splitStory(text){
  const groups=text.trim().split(/\r?\n[ \t]*\r?\n/), pages=[];
  let acc=[], n=0;
  for(const g of groups){
    const w=g.trim().split(/\s+/).length;
    if(n>=120&&n+w>230){pages.push(acc.join('\n\n')); acc=[]; n=0;}
    acc.push(g); n+=w;
  }
  if(acc.length)pages.push(acc.join('\n\n'));
  return pages;
}
const leafHeader=(label,i,n)=>'<div class="page-head"><div><p class="kicker">'+esc(label)+'</p><span>Page '+i+' of '+n+'</span></div><button type="button" class="button" data-bookmark hidden>Bookmark page</button></div><p class="status" data-book-status role="status"></p>';
function turns(prev,next,home){
  return '<nav class="actions" aria-label="Turn pages">'+(prev?'<a class="button" rel="prev" href="'+prev+'">← Previous page</a>':'')+(next?'<a class="button" rel="next" href="'+next+'">Next page →</a>':'<a class="button" href="'+home+'">Finished reading</a>')+'</nav>';
}
function buildShelf(dest,hasAleph){
  const {out,problems}=require('./core/texts.js').load();
  if(problems.length)throw new Error('Student shelf needs valid school texts.');
  fs.mkdirSync(dest,{recursive:true});
  fs.copyFileSync(path.join(__dirname,'../web/student-library/reader.js'),path.join(dest,'reader.js'));
  const cards=[];
  if(hasAleph)cards.push('<section><img src="/read/code-aleph/cover.png" alt="" class="cover" loading="lazy"><h2>'+BOOK+'</h2><p>Code Aleph · 40 chapters</p><p>Read the mystery and learn Hebrew words along the way.</p><a class="button" href="/read/code-aleph/" data-book-resume="aleph">Open book</a></section>');
  for(const [j,id] of SHORTS.entries()){
    const t=out.find(t=>t.id===id);
    if(!t||t.source!=='original'||t.kind!=='story'||!t.pages.length)throw new Error('Not an eligible school original: '+id);
    const book='story'+(j+1), filenames=t.pages.map((_,i)=>book+'-p'+(i+1)+'.html');
    cards.push('<section><h2>'+esc(t.title)+'</h2><p>'+esc((t.grade==='K'||t.grade===0)?'Early reader':'Grade '+t.grade)+' · Short story</p><a class="button" href="'+filenames[0]+'" data-book-resume="'+book+'">Open book</a></section>');
    for(const [i,pg] of t.pages.entries()){
      const body=pg.map(p=>'<p dir="auto">'+(p.who?'<strong>'+esc(p.who)+'</strong> ':'' )+esc(p.s.join(' '))+'</p>').join('');
      fs.writeFileSync(path.join(dest,filenames[i]),page(t.title,false,leafHeader('Short story',i+1,t.pages.length)+'<h1>'+esc(t.title)+'</h1><article class="story">'+body+'</article>'+turns(filenames[i-1],filenames[i+1],'./'),'leaf'));
    }
  }
  fs.writeFileSync(path.join(dest,'index.html'),page('Tashbar Library',false,'<p class="kicker">Tashbar’s own books</p><h1>Take a book out</h1><p>Pick something to read, just because you like it. Nothing is due.</p><div class="shelf">'+cards.join('')+'</div>','shelf'));
  return cards.length;
}
module.exports = {build,buildShelf,splitStory};
