/* g3-apos.js: Level 3 Lessons 26-28 (possessives). The apostrophe is the whole lesson, but in Andika it prints as a thin tick, so at 390
   "boy's" and "boys'" looked almost the same (GRAM-G3-F review, 3G2, top note 1). This shows every apostrophe a boy reads (choices, cards,
   tiles, teach lines, the point) as a big curly mark in the stage's teaching colour. Display only: answers are checked by position and by the
   lesson data, never by the text on the button, so no answer can change. Seat 3L2. */
(function () {
  var st = document.createElement('style');
  st.textContent = '.apo{color:#b5541c;font-weight:700;font-size:1.35em;line-height:0;padding:0 .04em;position:relative;top:.06em}';
  document.head.appendChild(st);
  var RX = /([A-Za-z])['\u2019]/;
  function wrap(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, todo = [];
    while ((n = w.nextNode())) {
      var p = n.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.nodeName) || (p.classList && p.classList.contains('apo'))) continue;
      if (RX.test(n.nodeValue)) todo.push(n);
    }
    todo.forEach(function (t) {
      var f = document.createDocumentFragment(), parts = t.nodeValue.split(/(['\u2019])/);
      parts.forEach(function (s, i) {
        if (s === "'" || s === '\u2019') {
          var prev = parts[i - 1] || '';
          if (/[A-Za-z]$/.test(prev)) { var sp = document.createElement('span'); sp.className = 'apo'; sp.textContent = '\u2019'; f.appendChild(sp); return; }
        }
        if (s) f.appendChild(document.createTextNode(s));
      });
      t.parentNode.replaceChild(f, t);
    });
  }
  function go() {
    var app = document.getElementById('app') || document.body; wrap(app);
    new MutationObserver(function () { wrap(app); }).observe(app, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
