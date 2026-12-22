/* g3-apos.js: Level 3 Lessons 26-28 (possessives), 42 (contractions) and 43 (apostrophes). The apostrophe is the whole lesson, but in Andika it prints as a thin tick, so at 390
   "boy's" and "boys'" looked almost the same (GRAM-G3-F review, 3G2, top note 1). This shows every apostrophe a boy reads (choices, cards,
   tiles, teach lines, the point) as a big curly mark in the stage's teaching colour. Display only: answers are checked by position and by the
   lesson data, never by the text on the button, so no answer can change. Seat 3L2. */
(function () {
  var st = document.createElement('style');
  st.textContent = 'tl-apw{white-space:nowrap}tl-apo{color:#b5541c;font-weight:700;font-size:1.35em;line-height:0;padding:0 .04em;position:relative;top:.06em}';
  document.head.appendChild(st);
  var RX = /([A-Za-z])['\u2019]/;
  function wrap(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, todo = [];
    while ((n = w.nextNode())) {
      var p = n.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.nodeName) || (p.closest && p.closest('tl-apo, tl-apw, #nav, .st-go, .st-top, header'))) continue;   /* never the kit's own buttons (BUTTON-SYSTEM) */
      if (RX.test(n.nodeValue)) todo.push(n);
    }
    todo.forEach(function (t) {   /* word + mark + its end mark stay on one line: <tl-apw>boys<tl-apo>’</tl-apo>.</tl-apw> (custom tags: the point box styles every span as its label) */
      var f = document.createDocumentFragment(), rx = /([A-Za-z]+)['\u2019]([A-Za-z]*[.,!?]*)/g, v = t.nodeValue, last = 0, m;
      while ((m = rx.exec(v))) {
        if (m.index > last) f.appendChild(document.createTextNode(v.slice(last, m.index)));
        var w = document.createElement('tl-apw'); w.appendChild(document.createTextNode(m[1]));
        var sp = document.createElement('tl-apo'); sp.textContent = '\u2019'; w.appendChild(sp);
        if (m[2]) w.appendChild(document.createTextNode(m[2]));
        f.appendChild(w); last = rx.lastIndex;
      }
      if (last < v.length) f.appendChild(document.createTextNode(v.slice(last)));
      t.parentNode.replaceChild(f, t);
    });
  }
  function go() {
    var app = document.getElementById('app') || document.body; wrap(app);
    new MutationObserver(function () { wrap(app); }).observe(app, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
