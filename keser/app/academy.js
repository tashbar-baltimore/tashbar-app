/* THE KESER ACADEMY HALL (M. Heinemann 2026-11-30): adds the hall (arches, lamps, polished floor) and the house banners behind any page
   with <body data-academy>. Looks only; nothing to tap. data-academy="banners" gives the banners alone (over a 3D world that draws its own hall). */
(function () {
  var mode = document.body.dataset.academy; if (mode == null) return;
  var hall = document.createElement('div'); hall.className = 'k-hall'; hall.setAttribute('aria-hidden', 'true');
  if (mode === 'banners') hall.style.background = 'none';
  else hall.innerHTML = '<div class="arches"></div><div class="lamps"></div><div class="floor"></div>';
  /* the four Keser colors, mirrored, so each wall carries every house: purple, burgundy (Keser Torah), green (Keser Kehuna), royal blue (Keser Malchus) */
  var C = ['#4B2A85', '#6E1428', '#155E3C', '#1E3F8F'], row = C.concat(C.slice().reverse()), html = '';
  row.forEach(function (c, i) { var far = i > 1 && i < row.length - 2 ? ' far' : '';
    html += '<i class="k-banner' + far + '" style="--c:' + c + ';--d:' + (-i * 0.9).toFixed(1) + 's"></i>'; });
  var b = document.createElement('div'); b.className = 'k-banners'; b.innerHTML = html; hall.appendChild(b);
  document.body.insertBefore(hall, document.body.firstChild);
})();
