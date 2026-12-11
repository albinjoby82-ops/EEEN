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
  // ---- { type: 'dc-node', key: '…', f: ['…'], n: 2 } = a whole question type from the exam path:
  //      its recipe (spot it, the steps, the formulas written here), then the first n questions of its page, fully worked.
  var NICE = { Rl: 'R<sub>load</sub>', Ll: 'L<sub>load</sub>', Cl: 'C<sub>load</sub>', beta: 'β', om: 'ω', Rpi: 'R<sub>π</sub>', Vpp: 'V<sub>pp</sub>', f1: 'f<sub>1</sub>' };
  function nm(k) { return NICE[k] || (k.length === 1 ? k : k.replace(/^([A-Za-z])(.+)$/, '$1<sub>$2</sub>')); }
  function fnv(x, v) { return typeof x === 'function' ? x(v) : x || ''; }
  function myValues(q) {
    var sn = ''; try { sn = JSON.parse(localStorage.getItem('eeen.sn') || '""'); } catch (e) { }
    var sym = U.symbols(sn, q.symset || 'exam'), v = {};
    Object.keys(q.params).forEach(function (k) { var p = q.params[k]; v[k] = p.sym ? +(p.base + sym[p.sym] * p.step).toPrecision(12) : p.base; });
    return v;
  }
  function givenLine(q, v) {
    if (q.hideGiven) return '';
    return Object.keys(q.params).filter(function (k) { return (q.hideParams || []).indexOf(k) < 0; }).map(function (k) {
      var p = q.params[k]; return nm(k) + ' = ' + U.given(v[k], p.unit) + (p.sym ? ' (' + U.given(p.base, p.unit) + ' + ' + p.sym + ')' : ''); }).join(', ');
  }
  function isReal(q) { return q.src.type === 'exam' || q.src.type === 'hw' || q.src.type === 'phw'; }
  function expand(t) {
    if (!t.type) return [t];
    var y = null; (LK.path || []).forEach(function (tp) { tp.types.forEach(function (x) { if (x.id === t.type) y = x; }); });
    if (!y) return [{ topic: t.type, items: ['<span style="color:#b91c1c">No question type called ' + t.type + '</span>'] }];
    var items = ['<b>Spot it:</b> ' + y.spot];
    if (t.key) items.push('<mark>' + t.key + '</mark>');
    y.steps.forEach(function (s, k) { items.push('<b>' + (k + 1) + ' ·</b> ' + s); });
    (t.f || []).forEach(function (x) { items.push(x); });
    var out = [{ topic: y.num + ' ' + y.name + ' (recipe)', items: items, cls: 'rec' }];
    // same order as the type's page: past papers and homework first, then the questions written for the site
    var all = y.qs.concat(y.hw), real = all.filter(function (id) { return isReal(LK.byId[id]); }), gen = all.filter(function (id) { return !isReal(LK.byId[id]); });
    var seq = real.concat(y.more, y.phw, gen);
    real.concat(gen).slice(0, t.n || 2).forEach(function (id) {
      var q = LK.byId[id], v = myValues(q), g = givenLine(q, v);
      var lab = q.src.type === 'new' ? 'New question' : q.src.label.replace(' · ', ' ');
      out.push({ topic: y.num + '.' + (seq.indexOf(id) + 1) + ' · ' + lab + ' · ' + q.title, items: [
        '<span class="qst">' + [fnv(q.note, v), fnv(q.lead, v), fnv(q.ask, v)].filter(Boolean).join(' ') + (g ? '<br><b>Given:</b> ' + g : '') + '</span>',
        { fig: id, v: v }, { sol: id, v: v }] });
    });
    return out;
  }
  function build() {
    var n = window.MYNOTES || [], h = '<h3>Notes as we go <span class="nbs"><button id="nfull"></button><button id="nclose" aria-label="Close notes">✕ close</button></span></h3>';
    if (!n.length) h += '<p class="empty">No notes yet. Say "add that to the notes" while we study and it lands here.</p>';
    var all = []; n.forEach(function (t) { try { all = all.concat(expand(t)); } catch (e) { all.push({ topic: t.topic || t.type, items: ['<span style="color:#b91c1c">Couldn\'t build this section: ' + e.message + '</span>'] }); } });
    // jump list: one chip per recipe / section, so a method is two taps away in the exam
    var jl = all.map(function (t, k) { var m = /^(\d+\.\d+)(?![.\d])/.exec(t.topic); return m ? '<a href="#nn' + k + '" data-k="' + k + '">' + m[1] + '</a>' : ''; }).join('');
    if (jl) h += '<div class="njump"><span>Jump to a recipe:</span>' + jl + '</div>';
    all.forEach(function (t, k) { h += '<h4 id="nn' + k + '"' + (t.cls ? ' class="' + t.cls + '"' : '') + '>' + t.topic + '</h4><ul>' + t.items.map(item).join('') + '</ul>'; });
    p.innerHTML = h; [].forEach.call(p.querySelectorAll('.njump a'), function (a) { a.onclick = function (e) { e.preventDefault(); var t = document.getElementById('nn' + a.getAttribute('data-k')); if (t) p.scrollTop = t.offsetTop - 70; }; }); document.getElementById('nclose').onclick = toggle; document.getElementById('nfull').onclick = full; label(); built = true;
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
