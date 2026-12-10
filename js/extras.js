// "Notes as we go": the pop-up in the bottom-right corner. Content lives in data/mynotes.js.
(function () {
  var b = document.getElementById('nbtn'), p = document.getElementById('npanel'), built = false, isFull = false;
  try { isFull = localStorage.getItem('eeen.notes-full') === '1'; } catch (e) { }
  function tex(h) {
    if (!window.katex) return h;
    var r = function (d) { return function (m, t) { try { return katex.renderToString(t, { displayMode: d, throwOnError: false, strict: false }); } catch (e) { return m; } }; };
    return h.replace(/\$\$([\s\S]+?)\$\$/g, r(true)).replace(/\$([^$\n]+?)\$/g, r(false));
  }
  // the site's full solution for a question, laid out the same way as on its page (numbered steps, answer, ∎)
  function solHTML(q, v) {
    var a = q.calc(v), t = document.createElement('template'), steps = [];
    t.innerHTML = q.sol(v, a, q);
    [].forEach.call(t.content.children, function (c) {
      if (c.classList.contains('step')) { var h = c.querySelector('h4'), tl = h ? h.innerHTML.replace(/^\d+\s*·\s*/, '') : ''; if (h) h.remove(); steps.push({ t: tl, b: c.innerHTML }); }
      else if (steps.length) steps[steps.length - 1].b += c.outerHTML;
      else steps.push({ t: 'Before you start', b: c.outerHTML });
    });
    var ans = q.answers.map(function (an) { return an.label + ' = <b>' + U.si(a[an.k], an.unit) + '</b>'; }).join(' &nbsp;·&nbsp; ');
    return '<div class="sol"><div class="lab">Solution.</div>' + steps.map(function (x, k) { return '<div class="step"><span class="n">' + (k + 1) + '.</span><div><h3>' + x.t + '</h3>' + x.b + '</div></div>'; }).join('') +
      '<div class="ans"><span class="l">Answer.</span>' + ans + '</div><div class="qed">∎</div></div>';
  }
  // an item is a line of HTML, or { fig: question id, v: values } to draw that question's circuit
  function oops(id, e) { return '<li style="color:#b91c1c">Couldn\'t draw ' + id + ': ' + String(e && e.message || e) + ' (hard refresh: Ctrl+Shift+R)</li>'; }
  function item(i) {
    if (i && i.sol) { var qs = window.LK && LK.byId[i.sol]; if (!qs) return oops(i.sol, 'question not found'); try { return '<li class="nsol">' + solHTML(qs, i.v) + '</li>'; } catch (e) { return oops(i.sol, e); } }
    if (i && i.fig) { var q = window.LK && LK.byId[i.fig]; if (!q) return oops(i.fig, 'question not found'); try { return '<li class="nfig">' + q.fig(i.v) + '</li>'; } catch (e) { return oops(i.fig, e); } }
    return '<li>' + tex(i) + '</li>';
  }
  function build() {
    var n = window.MYNOTES || [], h = '<h3>Notes as we go <span class="nbs"><button id="nfull"></button><button id="nclose" aria-label="Close notes">✕ close</button></span></h3>';
    if (!n.length) h += '<p class="empty">No notes yet. Say "add that to the notes" while we study and it lands here.</p>';
    n.forEach(function (t) { h += '<h4>' + t.topic + '</h4><ul>' + t.items.map(item).join('') + '</ul>'; });
    p.innerHTML = h; document.getElementById('nclose').onclick = toggle; document.getElementById('nfull').onclick = full; label(); built = true;
  }
  // shrink any display equation wider than the panel (the pop-up is narrow)
  function fit() {
    [].forEach.call(p.querySelectorAll('.katex-display'), function (d) { d.style.fontSize = ''; var k = d.firstElementChild; if (!k) return; for (var i = 0, pct = 100; i < 4; i++) { var need = k.scrollWidth, have = d.clientWidth - 2; if (need <= have || have <= 40) break; pct = Math.max(55, Math.floor(pct * have / need) - 1); d.style.fontSize = pct + '%'; } });
  }
  function label() { var f = document.getElementById('nfull'); if (f) f.textContent = isFull ? '⤡ Exit full screen' : '⤢ Full screen'; p.classList.toggle('full', isFull); b.style.display = isFull && p.classList.contains('open') ? 'none' : ''; }
  function full() { isFull = !isFull; try { localStorage.setItem('eeen.notes-full', isFull ? '1' : '0'); } catch (e) { } label(); fit(); p.scrollTop = 0; }
  function toggle() { if (!built) build(); p.classList.toggle('open'); b.textContent = p.classList.contains('open') ? '✕ Close notes' : '✎ Notes'; label(); fit(); }
  b.onclick = toggle;
  document.addEventListener('keydown', function (e) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('.demo')) return;
    if (e.key === 'n' || e.key === 'N') toggle();
    else if ((e.key === 'f' || e.key === 'F') && p.classList.contains('open')) full();
    else if (e.key === 'Escape' && p.classList.contains('open')) toggle();
  });
})();
