/* v2/app/games/half.js: THE HANDOFF (2.0 job 2; HoS 2026-12-15: "What needs to be learned is learned through a lesson, and then
   everything else is played through a game." "Games need to be made to be part two of every core skill").
   Each 2.0 lesson names the game level that is its part two. When he passes SHOW ME, the lesson's one gold button opens that game on his
   rung, over the lesson (no menu, no map, no story). The game's "Back to the lesson" (postMessage 'half-done') closes it and the lesson
   shows its Done screen. A weak SHOW ME (both check sets missed) gets the lesson's own re-teach, not the game.
   HALF.map is the one list: add a line here when a lesson or a game level is built. Test: node v2/tests/half.js. */
(function () {
  var MAP = {
    /* Grade 2 Math, place value -> The Builders' Yard (v2/app/games/yard, levels by rung in its bank.js) */
    'g2-math/pv1': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L03.02', does: 'build and read 3-digit loads' },
    'g2-math/pv2': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L03.03', does: 'stretch and squeeze loads (expanded form)' },
    'g2-math/pv3': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L03.01', does: 'compare and line up loads' },
    'g2-math/pv4': { game: 'yard', name: 'The Builders’ Yard', skill: 'MATH.PV.L03.04', does: 'jump 10 or 100 more or less' },
    /* Grade 2 Word Study (Mrs. Khaver's units) -> Snowline (v2/app/games/snowline, one level per unit, ws-bank.js made from the lessons) */
    'g2-words/ws1': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U01', does: 'ski the gates for Word Study Unit 1' },
    'g2-words/ws2': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U02', does: 'ski the gates for Word Study Unit 2' },
    'g2-words/ws3': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U03', does: 'ski the gates for Word Study Unit 3' },
    'g2-words/ws4': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U04', does: 'ski the gates for Word Study Unit 4' },
    'g2-words/ws5': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U05', does: 'ski the gates for Word Study Unit 5' },
    'g2-words/ws6': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U06', does: 'ski the gates for Word Study Unit 6' },
    'g2-words/ws7': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U07', does: 'ski the gates for Word Study Unit 7' },
    'g2-words/ws8': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U08', does: 'ski the gates for Word Study Unit 8' },
    'g2-words/ws9': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U09', does: 'ski the gates for Word Study Unit 9' },
    'g2-words/ws10': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U10', does: 'ski the gates for Word Study Unit 10' },
    'g2-words/ws11': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U11', does: 'ski the gates for Word Study Unit 11' },
    'g2-words/ws12': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U12', does: 'ski the gates for Word Study Unit 12' },
    'g2-words/ws13': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U13', does: 'ski the gates for Word Study Unit 13' },
    'g2-words/ws14': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U14', does: 'ski the gates for Word Study Unit 14' },
    'g2-words/ws15': { game: 'snowline', name: 'Snowline', skill: 'WS.G2.U15', does: 'ski the gates for Word Study Unit 15' },
    /* Grade 3 Math, times and divide facts -> The Sky Bridges (v2/app/games/sky-bridges, levels by rung in its bank.js) */
    'g3-math/times1': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.04', does: 'times 0, 1, 2, 5 and 10' },
    'g3-math/times2': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.05', does: 'times 3, 4 and 6' },
    'g3-math/times3': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.06', does: 'times 7, 8 and 9' },
    'g3-math/times4': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.01', does: 'every times fact to 10 × 10' },
    'g3-math/div2': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.02', does: 'divide facts' },
    'g3-math/times5': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.08', does: 'times tens (3 × 40)' },
    /* Grade 4 Math (seat 2L) -> The Sky Bridges, chapter 7 */
    'g4-math/fact12': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L05.12', does: 'times and divide facts to 12' }
  };
  function here() { var m = location.pathname.match(/([a-z0-9-]+\/[a-z0-9-]+)\.html$/); return m ? m[1] : ''; }
  var open = null;
  window.HALF = {
    map: MAP,
    of: function (k) { return window.__noHalf ? null : MAP[k || here()] || null; },   /* __noHalf: only the lesson tests that play to Done */
    url: function (h) { return '/games/' + h.game + '/index.html?skill=' + encodeURIComponent(h.skill) + '&from=lesson'; },
    /* opens the game over the lesson; onClose runs when he comes back. Returns false (and runs onClose) when the lesson has no game yet. */
    open: function (k, onClose) {
      var h = this.of(k);
      if (!h || open) { if (!h && onClose) onClose(); return !!h; }
      var d = document.createElement('div');
      d.className = 'half-game';
      d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#0d1a33';
      d.innerHTML = '<iframe src="' + this.url(h) + '" title="' + h.name + '" allow="autoplay" style="border:0;width:100%;height:100%;display:block"></iframe>';
      document.body.appendChild(d);
      try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
      var f = d.firstChild;
      open = function (e) {
        if (e.source !== f.contentWindow || e.data !== 'half-done') return;
        window.removeEventListener('message', open); open = null; d.remove();
        try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (x) {}
        if (onClose) onClose();
      };
      window.addEventListener('message', open);
      return true;
    }
  };
})();
