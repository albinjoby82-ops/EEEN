// "Notes as we go": the pop-up in the bottom-right corner. Content lives in data/mynotes.js.
(function () {
  var b = document.getElementById('nbtn'), p = document.getElementById('npanel'), built = false, isFull = false;
  try { isFull = localStorage.getItem('eeen.notes-full') === '1'; } catch (e) { }
  function tex(h) {
    if (!window.katex) return h;
    var r = function (d) { return function (m, t) { try { return katex.renderToString(t, { displayMode: d, throwOnError: false, strict: false }); } catch (e) { return m; } }; };
    return h.replace(/\$\$([\s\S]+?)\$\$/g, r(true)).replace(/\$([^$\n]+?)\$/g, r(false));
  }
  // an item is a line of HTML, or { fig: question id, v: values } to draw that question's circuit
  function item(i) {
    if (i && i.fig) { var q = window.LK && LK.byId[i.fig]; try { return '<li class="nfig">' + (q ? q.fig(i.v) : '') + '</li>'; } catch (e) { return ''; } }
    return '<li>' + tex(i) + '</li>';
  }
  function build() {
    var n = window.MYNOTES || [], h = '<h3>Notes as we go <span class="nbs"><button id="nfull"></button><button id="nclose" aria-label="Close notes">✕ close</button></span></h3>';
    if (!n.length) h += '<p class="empty">No notes yet. Say "add that to the notes" while we study and it lands here.</p>';
    n.forEach(function (t) { h += '<h4>' + t.topic + '</h4><ul>' + t.items.map(item).join('') + '</ul>'; });
    p.innerHTML = h; document.getElementById('nclose').onclick = toggle; document.getElementById('nfull').onclick = full; label(); built = true;
  }
  function label() { var f = document.getElementById('nfull'); if (f) f.textContent = isFull ? '⤡ Exit full screen' : '⤢ Full screen'; p.classList.toggle('full', isFull); b.style.display = isFull && p.classList.contains('open') ? 'none' : ''; }
  function full() { isFull = !isFull; try { localStorage.setItem('eeen.notes-full', isFull ? '1' : '0'); } catch (e) { } label(); p.scrollTop = 0; }
  function toggle() { if (!built) build(); p.classList.toggle('open'); b.textContent = p.classList.contains('open') ? '✕ Close notes' : '✎ Notes'; label(); }
  b.onclick = toggle;
  document.addEventListener('keydown', function (e) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('.demo')) return;
    if (e.key === 'n' || e.key === 'N') toggle();
    else if ((e.key === 'f' || e.key === 'F') && p.classList.contains('open')) full();
    else if (e.key === 'Escape' && p.classList.contains('open')) toggle();
  });
})();
