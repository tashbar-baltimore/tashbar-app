/* Tashbar Learning 2.0: KRIYAH KINGDOM on a K or Grade 1 boy's garden path (docs/kriah/INTO-2.0.md section 4, step 5).
   HoS 2026-12-18: Kriyah Kingdom is THE K-1 Kriyah course in 2.0. Its code is a copy in v2/app/kriyah/ (tools/kriyah-into-v2.js; never edited
   here). It opens in school mode (kriyah/?from=v2): his 2.0 sign-in is the only one, and this page answers it:
     kingdom -> here: {kk:'hello'}  {kk:'state',seq,id,S}  {kk:'summary',id,sum}  {kk:'exit'}
     here -> kingdom: {kk:'boy',boy:{id,name,grade},state}  {kk:'saved',seq,ok,error}
   His record is kept on the 2.0 server under his 2.0 id (src/V2Kriyah.js, v2kriyahState), never on the Chromebook. Only the frame this page made,
   on this same site, is answered. No money here: the server sets every amount (V2Money.js). */
export const KINGDOM = 'kingdom';   /* its picture: /pics/kk-courtyard.webp */
/* the stone on his path: today's Kriyah (his own next lesson is inside the kingdom, from his record) */
export function kriyahStone(base, pics) {
  return {id:KINGDOM, name:'Kriyah Kingdom', url:(base || './') + 'kriyah/?from=v2', pic:(pics || '/pics/') + 'kk-courtyard.webp', save:'kq', kingdom:true};
}
/* the K Kriyah units he passed on this computer (each unit's "Show what you know" at 2 stars or more, the same mark the path uses):
   the kingdom's start card points such a boy to its short checkup, so he never goes back (INTO-2.0 section 4) */
export async function kkUnits() {
  try { const {UNITS} = await import('../k-kriyah/units.js'), g = (JSON.parse(localStorage.getItem('tl2:k-kriyah')) || {}).games || {};
    return UNITS.filter(u => u.games.some(x => x.mastery && g[x.id] && g[x.id].stars >= 2)).map(u => u.n); } catch (e) { return []; }
}
/* answer the kingdom in this frame. call(fn, ...args) is the page's server call; token is his sign-in. Returns {stop}. */
export function kriyahHost(frame, call, token, opts) {
  opts = opts || {}; let gave = false, look = false;
  const post = m => { try { frame.contentWindow.postMessage(Object.assign({v:1}, m), location.origin); } catch (e) {} };
  const on = async e => {
    const m = e.data || {}; if (e.source !== frame.contentWindow || e.origin !== location.origin || !m.kk) return;
    if (m.kk === 'hello' && !gave) { gave = true;
      if (!token) { look = true; post({kk:'boy', boy:{id:'look', name:'Reader', grade:'K', kk:{units:await kkUnits()}}, state:null}); return; }   /* a demo or look page: nobody's record, nothing saved */
      try { const [r, units] = await Promise.all([call('v2kriyahState', token), kkUnits()]); post({kk:'boy', boy:Object.assign({}, r.boy, {kk:{units}}), state:r.state || null}); }
      catch (err) { gave = false; if (opts.onError) opts.onError(err); } }
    else if (m.kk === 'state') {
      if (look) { post({kk:'saved', seq:m.seq, ok:true}); return; }
      try { await call('v2kriyahState', token, m.S); post({kk:'saved', seq:m.seq, ok:true}); }
      catch (err) { post({kk:'saved', seq:m.seq, ok:false, error:String((err && err.message) || err).slice(0, 120)}); } }
    else if (m.kk === 'summary' && opts.onSummary) opts.onSummary(m.sum);
    else if (m.kk === 'exit' && opts.onExit) opts.onExit();
  };
  window.addEventListener('message', on);
  return {stop: () => window.removeEventListener('message', on)};
}
