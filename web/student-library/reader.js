/* The public reader works without a session. Only when it is opened from the
   student Library can it ask the app to remember a page on this device. */
(() => {
  'use strict';
  const main = document.querySelector('main'), leaf = main?.dataset.leaf;
  const embedded = parent !== window, origin = location.origin;
  const send = (type, more = {}) => { if (embedded) parent.postMessage({channel:'tashbar-books-v1', type, ...more}, origin); };
  if (embedded) {
    if (main?.dataset.shelf === '1') document.body.classList.add('library-embedded');
    send('ready');
    let lastActivity = 0;
    for (const event of ['pointerdown','keydown','touchstart','wheel']) document.addEventListener(event,e=>{
      if (!e.isTrusted || document.visibilityState !== 'visible' || Date.now() - lastActivity < 800) return;
      lastActivity = Date.now();
      send('activity');
    }, {passive:true,capture:true});
    const home = document.querySelector('[data-library-home]');
    if (home) {
      home.href = '/read/library/';
      home.textContent = 'Library shelves';
    }
    if (leaf) send('page', {path:location.pathname});
    else if (main?.dataset.shelf === '1') {
      window.addEventListener('message', e => {
        const m = e.data;
        if (e.origin !== origin || e.source !== parent || m?.channel !== 'tashbar-books-v1' || m.type !== 'shelf') return;
        for (const link of document.querySelectorAll('[data-book-resume]')) {
          const resume = m.paths?.[link.dataset.bookResume];
          if (typeof resume === 'string' && resume.startsWith('/read/') && !resume.startsWith('//')) {
            link.href = resume;
            const action = link.querySelector('[data-book-action]');
            if (action) { action.textContent = 'Continue reading'; link.setAttribute('data-spine-bookmark',''); }
            else link.textContent = 'Continue reading';
          }
        }
      });
      send('shelf');
    }
  }
  if (!leaf) return;
  const fields={type:['book','clear','wide'],size:['small','medium','standard','large','largest'],paper:['warm','white','night']};
  const valid = prefs => Object.fromEntries(Object.entries(fields).map(([k,values])=>[k,values.includes(prefs?.[k])?prefs[k]:(k==='type'?'book':k==='size'?'standard':'warm')]));
  const selectors=[...document.querySelectorAll('[data-reading-pref]')], look=document.querySelector('[data-reading-look]');
  const key='tashbar.public-reading-look.v1';
  let prefs={};
  if(!embedded)try{prefs=JSON.parse(sessionStorage.getItem(key)||'{}');}catch(e){}
  function applyLook(value){
    prefs=valid(value);
    for(const [k,v] of Object.entries(prefs))document.body.dataset[k]=v;
    for(const node of selectors)node.value=prefs[node.dataset.readingPref];
  }
  applyLook(prefs);
  if(look)look.hidden=false;
  for(const node of selectors)node.addEventListener('change',()=>{
    applyLook({...prefs,[node.dataset.readingPref]:node.value});
    if(embedded)send('appearance-set',{prefs});
    else try{sessionStorage.setItem(key,JSON.stringify(prefs));}catch(e){}
  });
  if(embedded){
    window.addEventListener('message',e=>{
      const m=e.data;
      if(e.origin===origin&&e.source===parent&&m?.channel==='tashbar-books-v1'&&m.type==='appearance')applyLook(m.prefs);
    });
    send('appearance-get');
  }
  const mark = document.querySelector('[data-bookmark]'), status = document.querySelector('[data-book-status]');
  if (mark && embedded) mark.hidden = false;
  if (mark) mark.addEventListener('click', () => send('bookmark', {path:location.pathname}));
  if (embedded) window.addEventListener('message', e => {
    const m = e.data;
    if (e.origin !== origin || e.source !== parent || m?.channel !== 'tashbar-books-v1' || m.type !== 'bookmark' || !status) return;
    if(m.saved)main.dataset.marked='true';
    status.textContent = m.saved ? 'Bookmark saved on this Chromebook.' : 'This Chromebook could not save the bookmark.';
  });
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    if (e.target?.closest?.('a,button,summary,input,textarea,select,[contenteditable]') || window.getSelection()?.toString()) return;
    const control = document.querySelector('a[rel="' + (e.key === 'ArrowRight' ? 'next' : 'prev') + '"]');
    if (control) { e.preventDefault(); control.click(); }
  });
})();
