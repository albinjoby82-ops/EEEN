// EEEN Lock-In.
// Exam path: six topics (big) > question types > questions (small). One PAGE per question type:
// the first question is worked, the next two are done alone on the same page, extras are folded away.
// Past papers and Off path keep one question per page.
(function () {
  var U = window.U, LK = window.LK;
  var KEY = 'eeen.';
  function get(k, d) { try { var v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { } }
  var st = get('prog2', {}), notes = get('notes', {}), sn = get('sn', ''), mode = get('mode', 'core'), paperOn = get('paper', false);
  var bms = get('bm', []), bmOpen = get('bmo', false);

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var fn = function (x, v) { return typeof x === 'function' ? x(v) : x || ''; };
  var isDrill = function (q) { return q.src.type === 'drill'; };
  var isReal = function (q) { return q.src.type === 'exam' || q.src.type === 'hw' || q.src.type === 'phw'; };   // set by the lecturer, not written for this site
  var plain = function (s) { return String(s).replace(/<[^>]+>/g, ''); };
  function short(q) { return isDrill(q) ? plain(q.title) : q.src.type === 'new' ? 'New · ' + q.src.q : q.src.label.replace(' · ', ' '); }
  function refOf(q) { return isDrill(q) ? 'Basics drill, new numbers every time' : q.src.label + (q.src.marks ? ', ' + q.src.marks : ''); }
  function hm(m) { return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + ('0' + m % 60).slice(-2) : ''); }

  // ---------- contents ----------
  var RULES = '<dl class="rules">' + LK.rules.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>';
  var INSIGHT = '<ul class="ins">' +
    '<li><b>Q2 is always a transfer function</b> (50 marks). Nine of ten use an op-amp. Phasors and op-amps deserve the most time.</li>' +
    '<li><b>Each resit reuses the autumn circuits</b> and asks for a different quantity (AUT24 → SPR25, AUT23 → SPR24, and so on). Learn every quantity in each circuit, not just the one asked.</li>' +
    '<li><b>The autumn paper changes most years.</b> AUT25 was new all the way through: a bridge, a controlled-source Thévenin, a bridge rectifier, a square wave into RC. Types tagged NEW 2025 come from it.</li>' +
    '<li><b>Q3 rotates:</b> diodes (5 papers), g<sub>m</sub> amplifier (2), transformer with RLC load (2), RC square wave (1).</li>' +
    '<li>Every paper has a DC part and a diode part. Nine of ten have a transient part.</li></ul>';
  var item = function (role) { return function (id) { return { q: LK.byId[id], role: role }; }; };
  var scr = get('scr', {}), typeOf = {};
  var DATA = { core: [], papers: [], off: [] };
  DATA.core.push({ title: 'Plan', col: 'c0', n: 0, rows: [{ key: 'plan', kind: 'plan', title: 'Lock-in plan', num: '', items: [], more: [] }] });
  LK.path.forEach(function (t) {
    DATA.core.push({ title: t.name, col: t.col, n: t.n, topic: t, days: t.days, rows: t.types.map(function (y) {
      // Order on the page: real questions first (past papers, then this year's homework), then the folded extras
      // (more past-paper questions and last year's homework: not counted), then the questions written for this site.
      var all = y.qs.map(function (id, i) { return item(i === 0 ? 'worked' : 'alone')(id); }).concat(y.hw.map(function (id) { return item(LK.byId[id].src.type === 'hw' ? 'hw' : 'hwx')(id); }));
      var real = all.filter(function (it) { return isReal(it.q); }), gen = all.filter(function (it) { return !isReal(it.q); });
      return { key: y.id, kind: 'type', title: y.name, type: y, num: y.num, mins: y.mins,
        items: real.concat(gen), nReal: real.length, more: y.more.map(item('more')).concat(y.phw.map(item('phw'))) };
    }).concat([scrRow(t)]) });
  });
  // ---------- scrambled: every exam question in a block, random order, as printed, no type names ----------
  // Own progress (eeen.scr), so a scramble tick never ticks the type page and the other way round.
  function scrRow(t) {
    var list = [];
    t.types.forEach(function (y) { y.qs.concat(y.more).forEach(function (id) { var q = LK.byId[id]; if (list.indexOf(id) < 0 && (q.src.type === 'exam' || q.src.type === 'new')) { list.push(id); if (!typeOf[id]) typeOf[id] = y; } }); });
    return { key: 'scr:' + t.id, kind: 'scramble', title: 'Scrambled: the whole block, mixed', num: t.n + '.' + (t.types.length + 1), mins: 30, topic: t, pool: list, items: [], more: [] };
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function scrOf(pg) {
    var k = pg.topic.id, s = scr[k];
    var same = s && s.o && s.o.length === pg.pool.length && pg.pool.every(function (id) { return s.o.indexOf(id) >= 0; });
    if (!same) { s = scr[k] = { o: shuffle(pg.pool), i: 0, r: {} }; set('scr', scr); }
    return s;
  }
  function scrCount(pg) { var s = scrOf(pg), d = 0; s.o.forEach(function (id) { if (s.r[id] === 'got') d++; }); return { n: s.o.length, d: d }; }
  DATA.core.push({ title: 'Mock exams', col: 'c1', n: LK.path.length + 1, days: 'Mon 14', rows: LK.mocks.map(function (m, i) {
    return { key: 'mock:' + m.code, kind: 'mock', title: m.name, num: (LK.path.length + 1) + '.' + (i + 1), mins: 120, items: m.qs.map(item('mock')), more: [] };
  }) });
  var single = function (g, k) { return function (id, i) { var q = LK.byId[id]; return { key: id, kind: 'single', title: short(q), num: (k + 1) + '.' + (i + 1), items: [{ q: q, role: 'solo' }], more: [], big: q.src.marks === '50 marks' }; }; };
  LK.papers.forEach(function (p, k) {
    DATA.papers.push({ title: p.code, sub: p.name, col: 'c' + (k % 6 + 1), n: k + 1, src: 'Past paper, in order, fully worked', html: RULES + '<p><b>What the papers tell you</b></p>' + INSIGHT, label: 'Exam rules and pacing', rows: p.qs.map(single(p, k)) });
  });
  var HWNOTE = '<p>Every question from this year\'s homework sheets, in order, with a full worked solution.</p><p><b>Your own numbers:</b> type your student number at the bottom of the sidebar. The values then match your sheet, so you can check what you handed in. It is saved on this device only.</p><p>The LTspice parts are left out. The exam is on paper, so you cannot be asked to simulate.</p><p>Each question also sits on its question-type page in the exam path, marked <b>HW</b>. Your ticks carry over.</p>';
  var HWS = []; LK.homework.ids.forEach(function (id) { var n = LK.byId[id].src.hw; if (HWS.indexOf(n) < 0) HWS.push(n); }); HWS.sort();
  HWS.forEach(function (n, k) {
    DATA.off.push({ title: 'Homework ' + n, col: 'c' + (k % 6 + 1), n: k + 1, src: 'Homework ' + n + (n === 0 ? ' · practice sheet, DC warm-ups' : ' · this year\'s sheet, fully worked'), label: 'About the homework pages', html: HWNOTE,
      rows: LK.homework.ids.filter(function (id) { return LK.byId[id].src.hw === n; }).map(single(null, k)) });
  });
  // last year's sheets (2025/26): extra practice only
  var PHWNOTE = '<p>Last year\'s homework sheets (Autumn 2025/26), in order. <b>Extra practice only</b>: they are not part of the plan and do not change any star rating.</p><p>The solutions are short on purpose. The numbers are the sheet\'s base values (every Greek letter = 0), so each answer matches the official solutions.</p><p>Each question also sits on its question-type page in the exam path, folded under <b>More of this type</b>. Your ticks carry over.</p><p>The LTspice parts are left out.</p>';
  var PHW = []; (LK.homework.past || []).forEach(function (id) { var n = LK.byId[id].src.hw; if (PHW.indexOf(n) < 0) PHW.push(n); }); PHW.sort();
  PHW.forEach(function (n, k) {
    DATA.off.push({ title: 'HW ' + n + ' · 2025/26', sub: 'Homework ' + n + ' · Autumn 2025/26 (last year)', col: 'c' + ((HWS.length + k) % 6 + 1), n: HWS.length + k + 1, src: 'Last year\'s sheet · extra practice · short solutions · base values, so the answers match the official solutions', label: 'About the past homework pages', html: PHWNOTE,
      rows: LK.homework.past.filter(function (id) { return LK.byId[id].src.hw === n; }).map(single(null, HWS.length + k)) });
  });
  DATA.off.push({ title: 'Basics drills', col: 'c6', n: HWS.length + PHW.length + 1, src: 'Random numbers every time', cards: LK.path[0].cards, label: 'Notes', rows: LK.homework.drills.map(single(null, HWS.length + PHW.length)) });
  // ---------- Find it: a random real question, as printed; name the notes section (e.g. 3.3) that has its recipe ----------
  var FIND = { pool: [], typeOf: {} };
  LK.path.forEach(function (t) { t.types.forEach(function (y) { y.qs.concat(y.hw, y.more, y.phw).forEach(function (id) {
    var q = LK.byId[id]; if (!q || !isReal(q) || FIND.typeOf[id]) return; FIND.typeOf[id] = y; FIND.pool.push(id); }); }); });
  DATA.find = [{ title: 'Find it in the notes', col: 'c3', n: '', sub: 'A random real question → which notes section?', rows: [{ key: 'find', kind: 'find', title: 'Find it in the notes', num: '', items: [], more: [] }] }];
  if (!DATA[mode]) mode = 'core';

  var pages, cur = 0, bs = {}, active = null, paperFor = null, openG = {}, moreOpen = false, allOpen = false;
  function load() { pages = []; DATA[mode].forEach(function (g, gi) { g.rows.forEach(function (r, ri) { r.g = g; r.gi = gi; r.ri = ri; r.idx = pages.length; pages.push(r); }); }); }
  function ids(pg, withMore) { return pg.items.concat(withMore ? pg.more : []).map(function (it) { return it.q.id; }); }
  // the order questions are shown and numbered in: real ones, the folded extras, then the ones written for this site
  function nReal(pg) { return pg.nReal == null ? pg.items.length : pg.nReal; }
  function seq(pg) { var k = nReal(pg); return pg.items.slice(0, k).concat(pg.more, pg.items.slice(k)); }
  function moreLabel(pg) { var ne = pg.more.filter(function (it) { return it.role === 'more'; }).length, nh = pg.more.length - ne, parts = []; if (ne) parts.push(ne + ' past-paper'); if (nh) parts.push(nh + ' past-homework'); return parts.join(' + ') + ' question' + (pg.more.length > 1 ? 's' : ''); }
  function moreList(pg) {
    var ex = pg.more.filter(function (it) { return it.role === 'more'; }).map(function (it) { return short(it.q); }), by = {}, ks = [];
    pg.more.forEach(function (it) { if (it.role !== 'phw') return; var n = it.q.src.hw; if (!by[n]) { by[n] = []; ks.push(n); } by[n].push('Q' + it.q.src.q); });
    if (ks.length) ex.push('2025/26 ' + ks.map(function (n) { return 'HW ' + n + ' ' + by[n].join(', '); }).join(' · '));
    return ex.join(', ');
  }
  function findPage(id) { for (var i = 0; i < pages.length; i++) if (pages[i].key === id || ids(pages[i], true).indexOf(id) >= 0) return i; return -1; }
  function restore() { cur = 0; var i = findPage(get('at2-' + mode, null)); if (i < 0) i = findPage(get('at-' + mode, null)); if (i >= 0) cur = i; }
  load(); restore();
  var hashId = null;
  (function () { var h = (location.hash || '').slice(1); try { h = decodeURIComponent(h); } catch (e) { } if (!h) return; ['core', 'papers', 'off'].some(function (m) { var keep = mode; mode = m; load(); var i = findPage(h); if (i >= 0) { cur = i; if (LK.byId[h]) hashId = h; return true; } mode = keep; load(); return false; }); })();

  // ---------- progress ----------
  function done(pg) { if (pg.kind === 'scramble') { var c0 = scrCount(pg); return c0.n > 0 && c0.d === c0.n; } return pg.items.length > 0 && pg.items.every(function (it) { return st[it.q.id] === 'got'; }); }
  function count(list) { var seen = {}, n = 0, d = 0; list.forEach(function (pg) { pg.items.forEach(function (it) { if (seen[it.q.id]) return; seen[it.q.id] = 1; n++; if (st[it.q.id] === 'got') d++; }); }); return { n: n, d: d }; }
  function save() { set('prog2', st); emit(); }
  // tell the lock-in buddy (buddy.js) how much is done: whole pages and single questions on the exam path
  function emit() {
    var core = []; DATA.core.forEach(function (g) { g.rows.forEach(function (r) { if (r.kind === 'type') core.push(r); }); });
    var c = count(core), pd = core.filter(done).length, pg = pages[cur], n = pg.items.length, m = pg.items.filter(function (it) { return st[it.q.id] === 'got'; }).length;
    try { document.dispatchEvent(new CustomEvent('lockin-progress', { detail: { pd: pd, pg: core.length, sd: c.d, sm: c.n, simOnPage: n, simDoneOnPage: m } })); } catch (e) { }
  }
  function setSt(id, v) { if (st[id] === v) delete st[id]; else st[id] = v; save(); }

  // ---------- bookmarks ----------
  function saveBm() { set('bm', bms); set('bmo', bmOpen); }
  function bmIdx(id) { for (var i = 0; i < bms.length; i++) if (bms[i].id === id) return i; return -1; }
  function isBm(id) { return bmIdx(id) >= 0; }
  function toggleBm(id) { var i = bmIdx(id); if (i >= 0) bms.splice(i, 1); else { bms.push({ id: id, m: mode }); bmOpen = true; } saveBm(); redraw(id); nav(); }
  function bmWhere(b) { var r = null; (DATA[b.m] || []).forEach(function (g) { g.rows.forEach(function (pg) { if (!r && ids(pg, true).indexOf(b.id) >= 0) r = pg; }); }); return r; }
  function goBm(b) { if (b.m !== mode) { mode = b.m; set('mode', mode); load(); } var i = findPage(b.id); if (i >= 0) go(i, b.id); }

  // ---------- numbers ----------
  function hasSym(q) { return Object.keys(q.params).some(function (k) { return q.params[k].sym; }); }
  function paperValues(q) {
    var sym = U.symbols(sn, q.symset || 'exam'), v = {};
    Object.keys(q.params).forEach(function (k) { var p = q.params[k]; v[k] = p.sym ? +(p.base + sym[p.sym] * p.step).toPrecision(12) : p.base; });
    return v;
  }
  function randValues(q) { var v = {}; Object.keys(q.params).forEach(function (k) { var p = q.params[k]; v[k] = p.rand ? p.rand() : p.base; }); return v; }
  var NICE = { Rl: 'R<sub>load</sub>', Ll: 'L<sub>load</sub>', Cl: 'C<sub>load</sub>', beta: 'β', om: 'ω', Rpi: 'R<sub>π</sub>', Vpp: 'V<sub>pp</sub>', f1: 'f<sub>1</sub>' };
  function nm(k) { return NICE[k] || (k.length === 1 ? k : k.replace(/^([A-Za-z])(.+)$/, '$1<sub>$2</sub>')); }
  function given(q, v, mine) {
    if (q.hideGiven) return '';
    var items = Object.keys(q.params).filter(function (k) { return (q.hideParams || []).indexOf(k) < 0; }).map(function (k) {
      var p = q.params[k];
      return '<span class="gv">' + nm(k) + ' = <b>' + U.given(v[k], p.unit) + '</b>' + (mine && p.sym ? ' <span class="sym">(' + U.given(p.base, p.unit) + ' + ' + p.sym + ')</span>' : '') + '</span>';
    });
    return items.length ? '<div class="given"><span class="gl">Given</span>' + items.join('') + '</div>' : '';
  }
  // one question's state on this page: steps shown, similar-question numbers, worked steps
  function S(q) { return bs[q.id] || (bs[q.id] = { shown: 0, sim: false, vals: null, steps: null, ansr: null, note: !!notes[q.id] }); }
  function work(q) {
    var s = S(q); if (s.steps && s.vals) return s;
    s.vals = (s.sim || isDrill(q)) ? randValues(q) : paperValues(q);
    var a = s.a = q.calc(s.vals), t = document.createElement('template');
    t.innerHTML = q.sol(s.vals, a, q);
    s.steps = [];
    [].forEach.call(t.content.children, function (c) {
      if (q.src.type === 'mock' && c.classList.contains('flagbox')) return;
      if (c.classList.contains('step')) {
        var h = c.querySelector('h4'), title = h ? h.innerHTML.replace(/^\d+\s*·\s*/, '') : ''; if (h) h.remove();
        s.steps.push({ t: title, b: c.innerHTML });
      } else if (s.steps.length) s.steps[s.steps.length - 1].b += c.outerHTML;
      else s.steps.push({ t: 'Before you start', b: c.outerHTML });
    });
    s.ansr = q.answers.map(function (an) { return an.label + ' = <b>' + U.si(a[an.k], an.unit) + '</b>'; }).join(' &nbsp;·&nbsp; ') +
      (q.src.basedOn ? '<span class="like">Same style as ' + q.src.basedOn + '.</span>' : '');
    return s;
  }
  // shrink any display equation wider than the page
  function fit(root) {
    [].forEach.call(root.querySelectorAll('.m'), function (m) { m.style.fontSize = ''; var k = m.firstElementChild; if (!k) return; var need = k.scrollWidth, have = m.clientWidth - 2; if (need > have && have > 40) m.style.fontSize = Math.max(55, Math.floor(100 * have / need)) + '%'; });
  }
  window.addEventListener('resize', function () { fit(document); });

  // ---------- exam paper view: the question exactly as printed, in a split screen ----------
  function paperOf(q) {
    if (q.src.type === 'hw' || q.src.type === 'phw') {   // a homework question: the picture cut from its sheet
      var yr = q.src.year || 'AUT26', sh = (LK.hwSheets || {})[yr], hk = yr + '-HW' + q.src.hw + '-' + String(q.src.q).replace(/[()]/g, ''), hp = (LK.hwPages || {})[hk];
      if (!sh || !hp) return null;
      return { key: hk, label: q.src.label, page: hp, name: 'Homework ' + q.src.hw + ' · ' + sh.name, pdf: sh.file(q.src.hw), img: 'homework/q/' + hk + '.png', other: false, hw: true, past: q.src.type === 'phw' };
    }
    var s = q.src.type === 'exam' ? q.src : q.src.baseId && LK.byId[q.src.baseId] ? LK.byId[q.src.baseId].src : null;
    if (!s || !s.paper || !s.q) return null;
    var key = s.paper + '-' + s.q.replace(/[()]/g, ''), pg = (LK.paperPages || {})[key];
    var pp = LK.papers.filter(function (x) { return x.code === s.paper; })[0];
    if (!pg || !pp) return null;
    return { key: key, label: s.label, page: pg, name: pp.name, pdf: pp.file, img: 'papers/q/' + key + '.png', other: q.src.type !== 'exam' };
  }
  var pane = el('aside', ''); pane.id = 'paper'; pane.hidden = true; document.body.appendChild(pane);
  function togglePaper(q) {
    if (!q || !paperOf(q)) return;
    if (paperOn && paperFor === q.id) paperOn = false; else { paperOn = true; paperFor = q.id; }
    set('paper', paperOn); showPaper(); pages[cur].items.concat(pages[cur].more).forEach(function (it) { redraw(it.q.id); });
  }
  function showPaper() {
    var q = paperFor && LK.byId[paperFor], r = q && paperOf(q), on = paperOn && !!r;
    document.body.classList.toggle('split', on); pane.hidden = !on;
    if (!on || pane.dataset.key === r.key + r.other) return;
    pane.dataset.key = r.key + r.other;
    var what = r.hw ? 'homework sheet' : 'exam paper';
    pane.innerHTML = '<div class="ph"><div><b>' + r.label + '</b> <span>as printed on the ' + what + '</span><small>' + r.name + ' · page ' + r.page + '</small></div>' +
      '<button class="b" aria-label="Close the ' + what + '">✕</button></div>' +
      (r.other ? '<p class="mk">This question copies this exam question. The layout is the same; your numbers are different.</p>' : '') +
      (r.hw ? '<p class="mk">' + (r.past ? 'The site uses the sheet\'s base values (every Greek letter = 0), the same as the official solutions.' : 'The Greek letters come from your student number.') + ' The LTspice boxes under each question are left out.</p>' : '') +
      '<img src="' + r.img + '" alt="' + r.label + ' as printed on the ' + what + '">' +
      '<a class="pdf" href="' + r.pdf + '#page=' + r.page + '" target="_blank" rel="noopener">Open the whole ' + (r.hw ? 'sheet' : 'paper') + ' at page ' + r.page + ' ↗</a>';
    pane.querySelector('button').onclick = function () { togglePaper(LK.byId[paperFor]); };
    pane.scrollTop = 0;
  }

  // ---------- moving about ----------
  function firstOpen(pg) { for (var i = 0; i < pg.items.length; i++) if (st[pg.items[i].q.id] !== 'got') return pg.items[i].q.id; return pg.items.length ? pg.items[0].q.id : null; }
  function go(i, focusId) {
    cur = Math.max(0, Math.min(pages.length - 1, i)); bs = {}; moreOpen = false;
    var pg = pages[cur]; active = focusId || firstOpen(pg);
    if (focusId && pg.more.some(function (it) { return it.q.id === focusId; })) moreOpen = true;
    if (paperOn) { var w = pg.items.concat(pg.more).filter(function (it) { return paperOf(it.q); })[0]; paperFor = w ? w.q.id : null; }
    document.getElementById('nav').classList.remove('open'); render(); emit();
    if (focusId) jump(focusId); else window.scrollTo(0, 0);
  }
  function jump(id) { var b = document.getElementById('b-' + id); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'start' }); }
  function setMode(m) { if (mode === m) return; mode = m; set('mode', mode); load(); restore(); go(cur); }
  function nextTodo() { for (var k = 0; k < pages.length; k++) if (pages[k].kind !== 'plan' && pages[k].items.length && !done(pages[k]) && !(pages[k].kind === 'type' && pages[k].type.last)) return k; return -1; }

  // ---------- contents (left) ----------
  function nav() {
    var n = document.getElementById('nav'), keep = n.scrollTop; n.innerHTML = ''; n.className = (n.classList.contains('open') ? 'open ' : '') + 'big';
    var c = count(pages);
    n.appendChild(el('h1', '', 'EEEN Lock-In'));
    n.appendChild(el('div', 'sub sc', 'eeen20020 · electrical &amp; electronic circuits'));
    var ms = el('div', 'mode');
    [['core', 'Exam path'], ['papers', 'Past papers'], ['off', 'Homework'], ['find', 'Find it']].forEach(function (m) {
      var b = el('button', mode === m[0] ? 'on' : '', m[1]); b.onclick = function () { setMode(m[0]); }; ms.appendChild(b);
    });
    n.appendChild(ms);
    n.appendChild(el('div', 'prog', '<span>' + c.d + ' / ' + c.n + '</span><span class="bar"><i style="width:' + (100 * c.d / Math.max(1, c.n)) + '%"></i></span>'));
    var nx = nextTodo();
    if (mode === 'core' && nx >= 0 && nx !== cur) { var cb = el('button', 'cont', '<b>Continue →</b> ' + pages[nx].num + '<small>' + pages[nx].title + '</small>'); cb.onclick = function () { go(nx); }; n.appendChild(cb); }
    var live = bms.filter(bmWhere);
    var bh = el('button', 'bmg' + (bmOpen ? ' open' : ''), '<span>' + (bmOpen ? '▾' : '▸') + '</span><span>★ Bookmarks</span><span class="gp">' + live.length + '</span>');
    bh.onclick = function () { bmOpen = !bmOpen; saveBm(); nav(); }; n.appendChild(bh);
    if (bmOpen) {
      var bl = el('div', 'bml');
      if (!live.length) bl.appendChild(el('div', 'empty', 'Tap ☆ on any question (or press B) to save it here.'));
      live.forEach(function (b) {
        var pg = bmWhere(b), e = el('button', 'qlink', '<span class="r"><b>' + pg.num + '</b> · ' + short(LK.byId[b.id]) + (b.m !== mode ? ' <i>(' + { core: 'exam path', papers: 'past papers', off: 'homework' }[b.m] + ')</i>' : '') + '</span><span class="rm" title="Remove bookmark">×</span>');
        e.onclick = function (ev) { if (ev.target.classList.contains('rm')) { ev.stopPropagation(); toggleBm(b.id); return; } goBm(b); }; bl.appendChild(e);
      });
      n.appendChild(bl);
    }
    n.appendChild(el('div', 'toc-h sc', 'contents'));
    var fo = el('div', 'fold'), fa = el('button', '', 'Unfold all'), fc = el('button', '', 'Fold all');
    fa.onclick = function () { allOpen = true; openG = {}; nav(); }; fc.onclick = function () { allOpen = false; openG = {}; nav(); };
    fo.appendChild(fa); fo.appendChild(fc); n.appendChild(fo);

    DATA[mode].forEach(function (g, gi) {
      var isCur = pages[cur].gi === gi, open = openG[gi] != null ? openG[gi] : (allOpen || isCur), gc = count(g.rows);
      var mins = 0; g.rows.forEach(function (r) { mins += r.mins || 0; });
      var meta = mode === 'core' && g.n ? '<span class="gm">' + (g.days ? '<b>' + g.days + '</b> · ' : '') + (mins ? hm(mins) + ' · ' : '') + g.rows.length + (g.topic ? ' question types' : ' papers') + (g.topic && g.topic.hwSheets.length ? ' <span class="tag hwb" title="On this year\'s homework">HW ' + g.topic.hwSheets.join(' · ') + '</span>' : '') + '</span>' : (g.sub ? '<span class="gm">' + g.sub + '</span>' : '');
      var gb = el('button', 'part ' + g.col + (open ? ' open' : '') + (isCur ? ' cur' : '') + (gc.n && gc.d === gc.n ? ' alld' : ''),
        '<span class="num">' + (g.n || '') + '</span><span class="tl">' + g.title + '</span>' + (gc.n ? '<span class="cnt' + (gc.d === gc.n ? ' all' : '') + '">' + (gc.d === gc.n ? '✓' : gc.d + '/' + gc.n) + '</span>' : '') + meta);
      gb.onclick = function () { if (g.rows.length === 1 && (g.rows[0].kind === 'plan' || g.rows[0].kind === 'find')) { go(g.rows[0].idx); return; } openG[gi] = !open; nav(); };
      n.appendChild(gb);
      if (!open) return;
      g.rows.forEach(function (pg) {
        if (pg.kind === 'plan' || pg.kind === 'find') return;
        var on = pg.idx === cur;
        if (pg.kind === 'single') { n.appendChild(qlink(pg, pg.items[0], pg.num, on, function () { go(pg.idx); })); return; }
        if (pg.kind === 'scramble') {
          var sc = scrCount(pg), sd = sc.n && sc.d === sc.n;
          var sbt = el('button', 'topic scr ' + g.col + (on ? ' cur' : '') + (sd ? ' alld' : ''),
            '<span class="num">' + pg.num + '</span><span class="tl">⤮ ' + pg.title + '</span><span class="cnt' + (sd ? ' all' : '') + '">' + (sd ? '✓' : sc.d + '/' + sc.n) + '</span>' +
            '<span class="tm">' + sc.n + ' exam questions · random order · no type names · <b>' + hm(pg.mins) + '</b></span>');
          sbt.onclick = function () { go(pg.idx); }; n.appendChild(sbt); return;
        }
        var y = pg.type, pc = count([pg]), dn = done(pg);
        var tb = el('button', 'topic ' + g.col + (on ? ' cur' : '') + (dn ? ' alld' : '') + (y && y.last ? ' rare' : '') + (y && y.hwSheets.length ? ' hashw' : ''),
          '<span class="num">' + pg.num + '</span><span class="tl">' + pg.title + '</span><span class="cnt' + (dn ? ' all' : '') + '">' + (dn ? '✓' : pc.d + '/' + pc.n) + '</span>' +
          '<span class="tm">' + (y ? (y.hwSheets.length ? '<span class="tag hwb" title="On this year\'s homework: ' + y.hwRefs.join(', ') + '">HW ' + y.hwSheets.join(' · ') + '</span>' : '') + (y.stars ? '<span class="tag ' + y.tag + '" title="' + y.freq + '">' + y.stars + '</span>' : '') + (y.tag === 'new' || y.tag === 'rare' ? '' : y.tag === 'hwonly' ? 'not on a past paper' : y.count + ' of ' + LK.papers.length + ' papers') + (y.big ? ' · <b class="q50">50 marks</b>' : '') : '7 questions · 200 marks') + (pg.mins ? ' · <b>' + hm(pg.mins) + '</b>' : y ? ' · if time' : '') + '</span>');
        tb.onclick = function () { go(pg.idx); };
        n.appendChild(tb);
        if (!on) return;
        var ql = function (it) { n.appendChild(qlink(pg, it, numOf(pg, it.q), active === it.q.id, function () { act(it.q.id); jump(it.q.id); document.getElementById('nav').classList.remove('open'); })); };
        pg.items.slice(0, nReal(pg)).forEach(ql);
        if (pg.more.length) { var mb = el('button', 'qlink morel ' + g.col, '<span class="num"></span><span class="r">+ ' + moreLabel(pg) + ' <i>(extra)</i></span>'); mb.onclick = function () { openMore(pg.more[0].q.id); }; n.appendChild(mb); }
        pg.items.slice(nReal(pg)).forEach(ql);
      });
    });
    var cut = { core: '<i>Read the question, try it, follow the worked solution. Then do the next two alone.</i> ★★★ = in 5 or more of the 10 past papers. ★★ = 3 or 4. ★ = 2. <b>NEW 2025</b> = first seen on the latest paper. <b>RARE</b> = one old paper: leave it till last. On every page the real questions (papers, homework) come first and the ones written for this site come last.',
      papers: '<i>Every past paper in order, newest first.</i> These are the same questions as the exam path, so your ticks carry over.',
      find: '<i>The exam skill: read a question, know which part of the notes to open.</i> Every question here is real (past papers, this year\'s and last year\'s homework), shown exactly as printed. Type the notes section number, e.g. 3.3.',
      off: '<i>This year\'s homework, sheet by sheet.</i> Each question is also on its question-type page in the exam path (marked HW), so your ticks carry over. Last year\'s sheets (2025/26) come after them: extra practice only.' }[mode];
    n.appendChild(el('div', 'cut', cut + '<br>Content version ' + LK.version + '.'));
    var sb = el('label', 'snbox', 'Student number (sets α…λ on the 2021–22 papers and the homework)');
    var inp = document.createElement('input'); inp.inputMode = 'numeric'; inp.maxLength = 8; inp.value = sn; inp.placeholder = 'e.g. 12345678 (saved on this device only)';
    inp.onchange = function () { sn = inp.value.replace(/\D/g, '').slice(0, 8); set('sn', sn); bs = {}; render(true); };
    sb.appendChild(inp); n.appendChild(sb);
    n.scrollTop = keep;
    var onEl = n.querySelector('.topic.cur') || n.querySelector('.qlink.on');
    if (onEl) { var r = onEl.getBoundingClientRect(), nr = n.getBoundingClientRect(); if (r.top < nr.top + 40 || r.bottom > nr.bottom - 20) n.scrollTop += r.top - nr.top - nr.height / 3; }
  }
  // a small question line in the contents, with its own tick, cross and bookmark
  function qlink(pg, it, num, on, onGo) {
    var q = it.q, s = st[q.id];
    var b = el('button', 'qlink ' + pg.g.col + (pg.big || q.src.marks === '50 marks' ? ' big' : '') + (on ? ' on' : '') + (s ? ' ' + s : ''),
      '<span class="num">' + num + '</span><span class="r">' + (it.role === 'worked' ? '<i class="rw">worked</i> ' : '') + (q.src.type === 'hw' && mode === 'core' ? '<i class="rw hwq">HW</i> ' + short(q).replace(/^HW /, '') : it.role === 'hwx' ? '<i class="rw hwq">HW twin</i> ' + short(q).replace(/^New · /, '') : short(q)) + '</span>' + (notes[q.id] ? '<span class="nt" title="You wrote a note">✎</span>' : '') +
      '<span class="m">' + (s === 'redo' ? '↺' : '') + '</span><span class="bk' + (isBm(q.id) ? ' on' : '') + '" title="Bookmark">' + (isBm(q.id) ? '★' : '☆') + '</span>' +
      '<span class="tk" title="Got it (click again to clear)">✓</span><span class="xk" title="Not studied (click again to clear)">✗</span>');
    b.onclick = function (ev) {
      var c = ev.target.classList;
      if (c.contains('bk')) { ev.stopPropagation(); toggleBm(q.id); return; }
      if (c.contains('tk')) { ev.stopPropagation(); setSt(q.id, 'got'); redraw(q.id); nav(); doneBar(); return; }
      if (c.contains('xk')) { ev.stopPropagation(); setSt(q.id, 'skip'); redraw(q.id); nav(); doneBar(); return; }
      onGo();
    };
    return b;
  }

  // ---------- notes boxes ----------
  function cardsInto(db, cards) {
    cards.forEach(function (c) {
      var cd = el('details', 'card', '<summary>' + c.h + '</summary>'), cb = el('div', 'cb', c.body);
      if (c.check) {
        var ck = el('div', 'check', '<span class="h">Check.</span> ' + c.check.q), b = el('button', 'b', 'Show answer'), ca = el('div', 'ca', c.check.a);
        ca.hidden = true; b.onclick = function () { ca.hidden = false; b.hidden = true; }; ck.appendChild(b); ck.appendChild(ca); cb.appendChild(ck);
      }
      cd.appendChild(cb); cd.addEventListener('toggle', function () { if (cd.open) fit(cd); }); db.appendChild(cd);
    });
  }
  function box(label, cls) { var d = el('details', 'notes ' + (cls || ''), '<summary>' + label + '</summary>'), db = el('div', 'body'); d.appendChild(db); d.addEventListener('toggle', function () { if (d.open) fit(d); }); return { d: d, body: db }; }

  // ---------- one question on the page ----------
  var ROLE = { worked: ['Worked example', 'Read it, have a go, then follow the solution one step at a time.'], alone: ['Your turn', 'On paper, on your own. Type your answer in the box to check it.'], more: ['Extra practice', 'Same type again.'], mock: ['', ''], solo: ['', ''],
    phw: ['Past homework · extra practice', 'From last year\'s sheet (2025/26). Short solution. Base values, so the answer matches the official solutions.'],
    hw: ['This year\'s homework', 'Its circuit is a likely exam question. On paper first, then check each step.'], hwx: ['Homework twin', 'The homework circuit again, asking for something else. That is what the exam papers do.'] };
  function numOf(pg, q) { var all = seq(pg); for (var k = 0; k < all.length; k++) if (all[k].q.id === q.id) return pg.kind === 'single' ? pg.num : pg.num + '.' + (k + 1); return pg.num; }
  function act(id) { if (active === id) return; var old = active; active = id; [old, id].forEach(function (x) { var b = x && document.getElementById('b-' + x); if (b) b.classList.toggle('act', x === id); }); if (pages[cur].kind !== 'single') nav(); }
  function redraw(id) { var pg = pages[cur], it = pg.items.concat(pg.more).filter(function (x) { return x.q.id === id; })[0], old = document.getElementById('b-' + id); if (!it || !old) return; var nb = block(pg, it); old.replaceWith(nb); fit(nb); }
  function block(pg, it) {
    var q = it.q, s = work(q), rand = s.sim || isDrill(q), status = st[q.id];
    var bx = el('section', 'qb ' + it.role + (status ? ' ' + status : '') + (active === q.id ? ' act' : '') + (isBm(q.id) ? ' bm' : '')); bx.id = 'b-' + q.id;
    bx.addEventListener('pointerdown', function () { act(q.id); });
    var role = ROLE[it.role];
    if (it.role === 'mock') bx.appendChild(el('div', 'role', '<b>Q' + q.src.q + '</b><span>' + (q.src.marks === '50 marks' ? '50 marks · about 30 min' : '20 marks · about 12 min') + '</span>'));
    else if (role[0]) bx.appendChild(el('div', 'role', '<b>' + role[0] + '</b><span>' + role[1] + '</span>'));
    var pr = el('div', 'prob'), ref = paperOf(q), pon = paperOn && paperFor === q.id;
    if (ref) {
      var pb = el('button', 'b paperb' + (pon ? ' on' : ''), pon ? (ref.hw ? '✕ Hide homework sheet' : '✕ Hide exam paper') : (ref.hw ? '▤ See it on the homework sheet' : ref.other ? '▤ See the original exam question' : '▤ See it on the exam paper'));
      pb.title = 'Opens the question exactly as it looks on the real ' + (ref.hw ? 'sheet' : 'paper') + ', side by side (shortcut: P)'; pb.onclick = function () { togglePaper(q); }; pr.appendChild(pb);
    }
    if (s.sim) pr.appendChild(el('div', 'simtag', 'Similar question · same method, new numbers'));
    pr.appendChild(el('div', 'qtext', '<span class="lead">Problem ' + numOf(pg, q) + (s.sim ? '′' : '') + '</span> <span class="ref">(' + (s.sim ? 'like ' : '') + refOf(q) + ')</span>. <b>' + q.title + '.</b>' +
      (q.note ? '<p>' + fn(q.note, s.vals) + '</p>' : '') + (q.lead ? '<p>' + fn(q.lead, s.vals) + '</p>' : '') + '<p>' + fn(q.ask, s.vals) + '</p>'));
    pr.appendChild(el('div', '', given(q, s.vals, !rand && hasSym(q))));
    pr.appendChild(el('div', 'fig', q.fig(s.vals)));
    if (q.form) pr.appendChild(el('p', 'form', 'Answer format: ' + q.form));
    bx.appendChild(pr);
    bx.appendChild(ansBox(q, s));

    var n = s.steps.length, all = s.shown > n;
    if (s.shown > 0) {
      var sol = el('div', 'sol', '<div class="lab">Solution.</div>');
      var cb = el('button', 'b solclose', '✕ Close solution'); cb.onclick = function () { s.shown = 0; redraw(q.id); jump(q.id); }; sol.appendChild(cb);
      s.steps.slice(0, s.shown).forEach(function (x, i) { sol.appendChild(el('div', 'step', '<span class="n">' + (i + 1) + '.</span><div><h3>' + x.t + '</h3>' + x.b + '</div>')); });
      if (all) { sol.appendChild(el('div', 'ans', '<span class="l">Answer.</span>' + s.ansr)); sol.appendChild(el('div', 'qed', '∎')); }
      bx.appendChild(sol);
    }
    var row = el('div', 'row');
    var up = function () { redraw(q.id); var nb = document.getElementById('b-' + q.id), last = nb && (nb.querySelector('.ans') || nb.querySelectorAll('.sol > .step')[S(q).shown - 1]); if (last && last.scrollIntoView) last.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    if (!all) {
      var b1 = el('button', 'b pri', s.shown === 0 ? (it.role === 'worked' ? 'Show step 1' : 'Check: step 1') : (s.shown < n ? 'Next step (' + (s.shown + 1) + '/' + n + ')' : 'Show answer'));
      b1.onclick = function () { s.shown++; up(); }; row.appendChild(b1);
      var b2 = el('button', 'b', 'Full solution'); b2.onclick = function () { s.shown = n + 1; up(); }; row.appendChild(b2);
      if (s.shown > 0) { var b3 = el('button', 'b', 'Hide'); b3.onclick = function () { s.shown = 0; redraw(q.id); }; row.appendChild(b3); }
    } else {
      var h = el('button', 'b', 'Hide solution'); h.onclick = function () { s.shown = 0; redraw(q.id); jump(q.id); }; row.appendChild(h);
    }
    var g = el('button', 'b ok' + (status === 'got' ? ' set' : ''), status === 'got' ? '✓ Got it' : '✓ Got it'); g.onclick = function () { mark(q, 'got'); }; row.appendChild(g);
    var a = el('button', 'b warn' + (status === 'redo' ? ' set' : ''), '↺ Redo later'); a.onclick = function () { mark(q, 'redo'); }; row.appendChild(a);
    var xb = el('button', 'b skipb' + (status === 'skip' ? ' set' : ''), status === 'skip' ? 'Clear ✗' : '✗ Not studied'); xb.onclick = function () { setSt(q.id, 'skip'); redraw(q.id); nav(); doneBar(); }; row.appendChild(xb);
    var bk = isBm(q.id), bmb = el('button', 'b bmb' + (bk ? ' on' : ''), bk ? '★' : '☆'); bmb.title = bk ? 'Remove bookmark (B)' : 'Bookmark this question (B)'; bmb.onclick = function () { toggleBm(q.id); }; row.appendChild(bmb);
    var sb = el('button', 'b simb', rand ? 'New numbers ↻' : 'Similar question ↻'); sb.onclick = function () { similar(q); }; row.appendChild(sb);
    if (s.sim && !isDrill(q)) { var ob = el('button', 'b simb', '← Original'); ob.onclick = function () { original(q); }; row.appendChild(ob); }
    bx.appendChild(row);

    var nt = el('div', 'mynotes' + (s.note ? ' open' : ''));
    var nl = el('button', 'nlab', '✎ My note on this question' + (notes[q.id] ? '' : ' <small>(tap to write one)</small>')); nl.onclick = function () { s.note = !s.note; redraw(q.id); if (s.note) { var t2 = document.querySelector('#b-' + CSS.escape(q.id) + ' textarea'); if (t2) t2.focus(); } };
    nt.appendChild(nl);
    if (s.note) {
      var ta = document.createElement('textarea'); ta.rows = 2; ta.placeholder = 'Type anything you want to remember here. It saves by itself.'; ta.value = notes[q.id] || '';
      var grow = function () { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; };
      ta.oninput = function () { var had = !!notes[q.id]; if (ta.value.trim()) notes[q.id] = ta.value; else delete notes[q.id]; set('notes', notes); grow(); if (had !== !!notes[q.id]) nav(); };
      nt.appendChild(ta); setTimeout(grow, 0);
    }
    bx.appendChild(nt);
    return bx;
  }
  // ---------- answer boxes: laid out like the box printed on the paper. Type the answer, press Check. ----------
  var EG = { A: '2.5m', V: '3.3', 'Ω': '1.2k', Hz: '10.6k', s: '500u', F: '22n', W: '15m', S: '20m', '°': '-45', dB: '20' };
  var SAY = { near: 'close, but over 1% out. Keep 4 digits in your working, round at the end.', sign: 'right size, wrong sign', prefix: 'right digits, wrong prefix (µ, m or k?)', flip: '180° out: check the minus sign', bad: '✗ not yet', none: 'type a number here' };
  function judge(txt, truth, unit) {
    if (truth === Infinity || truth === -Infinity) return /^\s*$/.test(txt || '') ? 'none' : /^\s*[+\-−]?\s*(inf|∞)/i.test(txt) ? 'ok' : 'bad';
    var u = U.parse(txt, 1); if (!isFinite(u)) return 'none';
    var d = u - truth;
    if (unit === '°') { d = ((d % 360) + 540) % 360 - 180; return Math.abs(d) <= Math.max(0.6, Math.abs(truth) * 0.01) ? 'ok' : Math.abs(d) <= 3 ? 'near' : Math.abs(Math.abs(d) - 180) <= 1 ? 'flip' : 'bad'; }
    if (unit === 'dB' && Math.abs(d) <= 0.06) return 'ok';
    if (U.close(u, truth, 0.01)) return 'ok';
    if (U.close(u, truth, 0.03)) return 'near';
    if (U.close(-u, truth, 0.01)) return 'sign';
    if ([1e3, 1e-3, 1e6, 1e-6].some(function (k) { return U.close(u * k, truth, 0.01); })) return 'prefix';
    return 'bad';
  }
  function ansBox(q, s) {
    var bx = el('div', 'abox'), t = el('table', ''); s.ans = s.ans || {};
    bx.appendChild(el('div', 'ah', '<b>Your answer</b><span>as in the box on the paper: a number and its unit, to 3 significant figures</span>'));
    q.answers.forEach(function (an) {
      var r = s.res && s.res[an.k], tr = el('tr', r || ''), td = el('td', 'ai'), inp = document.createElement('input');
      tr.appendChild(el('td', 'al', '<span>' + an.label + '</span>'));
      inp.type = 'text'; inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false; inp.value = s.ans[an.k] || ''; inp.placeholder = EG[an.unit] ? 'e.g. ' + EG[an.unit] : 'number'; inp.setAttribute('aria-label', plain(an.label));
      inp.oninput = function () { s.ans[an.k] = inp.value; };
      inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); check(q); } };
      td.appendChild(inp); if (an.unit) td.appendChild(el('span', 'au', an.unit)); tr.appendChild(td);
      tr.appendChild(el('td', 'ar', r === 'ok' ? '✓ ' + U.si(s.a[an.k], an.unit) : r ? SAY[r] : ''));
      t.appendChild(tr);
    });
    bx.appendChild(t);
    var row = el('div', 'arow'), cb = el('button', 'b pri', 'Check'); cb.onclick = function () { check(q); }; row.appendChild(cb);
    row.appendChild(el('span', 'ahelp', s.allOk ? '<b class="aok">Correct. Ticked for you.</b>' : 'Prefixes work: 2.5m, 2.5 mA, 0.0025 and 2.5e-3 are the same. Type u for µ.'));
    bx.appendChild(row);
    return bx;
  }
  function check(q) {
    var s = S(q), all = true; s.res = {}; s.ans = s.ans || {};
    q.answers.forEach(function (an) { var r = judge(s.ans[an.k], s.a[an.k], an.unit); s.res[an.k] = r; if (r !== 'ok') all = false; });
    s.allOk = all;
    var spg = pages[cur];
    if (spg.kind === 'scramble') { var ss = scrOf(spg); if (all) { ss.r[q.id] = 'got'; set('scr', scr); } nav(); render(true); var bi = !all && document.querySelector('.abox tr:not(.ok) input'); if (bi) bi.focus(); return; }
    if (all && st[q.id] !== 'got') { st[q.id] = 'got'; save(); }
    redraw(q.id); nav(); doneBar();
    var b = document.getElementById('b-' + q.id), bad = !all && b && b.querySelector('.abox tr:not(.ok) input'); if (bad) bad.focus();
  }

  function mark(q, v) {
    var was = st[q.id]; setSt(q.id, v); redraw(q.id); nav(); doneBar();
    if (st[q.id] !== 'got' && st[q.id] !== 'redo') return;
    var pg = pages[cur];
    if (pg.kind === 'single') { if (was !== st[q.id]) go(cur + 1); return; }
    var all = seq(pg).filter(function (it) { return moreOpen || pg.more.indexOf(it) < 0; }), k = all.map(function (it) { return it.q.id; }).indexOf(q.id), nx = all[k + 1];
    if (nx) { act(nx.q.id); var b = document.getElementById('b-' + nx.q.id); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    else { var d = document.getElementById('donebar'); if (d && d.scrollIntoView) d.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
  function similar(q) { var s = S(q); s.sim = true; s.vals = null; s.steps = null; s.shown = 0; s.ans = {}; s.res = null; s.allOk = false; redraw(q.id); jump(q.id); }
  function original(q) { var s = S(q); if (!s.sim) return; s.sim = false; s.vals = null; s.steps = null; s.shown = 0; s.ans = {}; s.res = null; s.allOk = false; redraw(q.id); jump(q.id); }
  function openMore(focusId) { moreOpen = true; render(true); if (focusId) { act(focusId); jump(focusId); } }
  // the strip under the last question: what is left on this page, and the way on
  function doneBar() {
    var d = document.getElementById('donebar'), pg = pages[cur]; if (!d || pg.kind === 'single') return;
    var c = count([pg]), nxt = pages[cur + 1], dn = c.d === c.n;
    d.className = 'donebar' + (dn ? ' all' : '');
    d.innerHTML = '<span>' + (dn ? '<b>✓ ' + (pg.kind === 'mock' ? 'Mock done.' : 'Type done.') + '</b> ' + (pg.kind === 'mock' ? 'Mark it honestly, then redo anything you dropped marks on.' : 'You have the pattern. Move on.') : '<b>' + c.d + ' of ' + c.n + '</b> ticked on this page.' + (pg.mins ? ' Budget: ' + hm(pg.mins) + '.' : '')) + '</span>';
    if (nxt) { var b = el('button', 'b' + (dn ? ' pri' : ''), 'Next: ' + nxt.num + ' ' + plain(nxt.title) + ' →'); b.onclick = function () { go(cur + 1); }; d.appendChild(b); }
  }

  // ---------- the plan page ----------
  function planPage(v) {
    var today = new Date(), iso = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
    var byKey = {}; pages.forEach(function (pg) { byKey[pg.key] = pg; });
    v.appendChild(el('h2', '', 'Lock-in plan'));
    v.appendChild(el('div', 'src', 'Exam: Tuesday 15 December · 120 minutes · 200 marks · open book (paper notes only)'));
    v.appendChild(el('div', 'how', '<b>How every page works</b><ol><li><b>Read the first question and try it.</b> Two minutes of struggle is the point.</li><li><b>Follow the worked solution</b> one step at a time. Stuck on why? Open "The pattern" box.</li><li><b>Do the next two alone</b>, on paper. Type each answer into its box and press Check. Right answers tick themselves.</li><li><b>Move on when the minutes are up</b>, ticked or not. Mark it ↺ and come back on Monday.</li></ol>'));
    var h = '<table class="plan"><thead><tr><th>Day</th><th>Do these pages, in order</th><th>Time</th></tr></thead><tbody>';
    LK.plan.forEach(function (d) {
      var mins = 0, links = d.items.map(function (k) { var pg = byKey[k]; if (!pg) return ''; mins += pg.mins || 0; var dn = done(pg);
        return '<a href="#' + pg.key + '" data-k="' + pg.key + '" class="' + pg.g.col + (dn ? ' dn' : '') + '">' + (dn ? '✓ ' : '') + pg.num + ' ' + pg.title + (pg.type && pg.type.hwSheets.length ? ' <span class="tag hwb">HW</span>' : '') + '</a>'; }).join('');
      h += '<tr class="' + (d.date === iso ? 'today' : d.date < iso ? 'past' : '') + '"><td><b>' + d.day + '</b>' + (d.date === iso ? '<span class="now">today</span>' : '') + '</td><td><i>' + d.what + '</i>' + links + '</td><td>' + (mins ? hm(mins) : '') + '</td></tr>';
    });
    v.appendChild(el('div', 'planw', h + '</tbody></table>'));
    [].forEach.call(v.querySelectorAll('.plan a'), function (a) { a.onclick = function (e) { e.preventDefault(); var i = findPage(a.getAttribute('data-k')); if (i >= 0) go(i); }; });
    v.appendChild(el('p', 'src', 'Order: biggest marks first. DC and phasors go first only because everything else is built on them. Types marked <b>HW</b> were on this year\'s homework: do not skip those. Types tagged RARE with no HW mark are left out of the plan: do them on Monday if there is time.'));
    var r = box('Exam rules and pacing'); r.body.innerHTML = RULES; v.appendChild(r.d);
    var w = box('What the 10 past papers tell you'); w.body.innerHTML = INSIGHT; v.appendChild(w.d);
    var row = el('div', 'row'), nx = nextTodo(), b = el('button', 'b pri', nx >= 0 ? 'Continue → ' + pages[nx].num + ' ' + plain(pages[nx].title) : 'All done'); b.onclick = function () { if (nx >= 0) go(nx); }; row.appendChild(b); v.appendChild(row);
  }

  // ---------- the page ----------
  function render(keepY) {
    var y0 = window.scrollY, pg = pages[cur], g = pg.g, v = document.getElementById('view');
    set('at2-' + mode, pg.key);
    nav();
    v.innerHTML = ''; v.className = g.col;
    if (pg.kind === 'find') { findItPage(v); return; }
    v.appendChild(el('div', 'head', '<span class="sc">' + (g.n ? g.n + ' · ' : '') + g.title.toLowerCase() + '</span><span>' + (pg.kind === 'plan' ? '' : 'Page <b>' + (cur + (mode === 'core' ? 0 : 1)) + '</b> of ' + (pages.length - (mode === 'core' ? 1 : 0))) + '</span>'));
    if (pg.kind === 'plan') { planPage(v); showPaper(); return; }
    if (pg.kind === 'scramble') { scrPage(v, pg); pager(v); showPaper(); fit(v); if (keepY) window.scrollTo(0, y0); return; }
    var y = pg.type;
    v.appendChild(el('h2', '', '<span class="num">' + pg.num + '</span>' + (pg.kind === 'single' ? (g.sub || g.title) : pg.title)));
    if (y) {
      v.appendChild(el('div', 'src', '<span class="tag ' + y.tag + '">' + y.stars + '</span> ' + y.freq + (y.papers.length && y.tag !== 'new' ? ' (' + y.papers.join(', ') + ')' : '') + ' · ' + (y.tag === 'hwonly' ? (y.big ? 'a 40-mark homework question' : 'a 15% homework part') : y.big ? 'a 50-mark question, about 30 min in the exam' : 'a Q1 part, 20 marks, about 12 min in the exam') + (y.mins ? ' · study budget <b>' + hm(y.mins) + '</b>' : ' · only if there is time')));
      if (y.hwSheets.length) v.appendChild(el('div', 'hwline', '<span class="tag hwb">HW ' + y.hwSheets.join(' · ') + '</span> <b>On this year\'s homework:</b> ' + y.hwRefs.join(', ') + '. The exam likes to reuse homework circuits, so do ' + (y.hwRefs.length > 1 ? 'these' : 'this one') + ' as well.'));
      v.appendChild(el('div', 'spot', '<b>Spot it</b>' + y.spot));
      var pt = box('The pattern: the steps that never change <small>(open if you are stuck)</small>', 'pat');
      pt.body.innerHTML = '<ol class="pat">' + y.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>'; v.appendChild(pt.d);
      var tn = box('Notes from zero: ' + y.topic.name + ' <small>(' + (window.LKDEMO && window.LKDEMO[y.topic.id] ? 'try-it demo + ' : '') + 'the basics)</small>');
      if (window.LKDEMO && window.LKDEMO[y.topic.id]) { var dm = el('div', 'demo'); tn.body.appendChild(dm); var mounted = false; tn.d.addEventListener('toggle', function () { if (tn.d.open && !mounted) { mounted = true; window.LKDEMO[y.topic.id](dm); } }); }
      cardsInto(tn.body, y.topic.cards()); v.appendChild(tn.d);
      if (y.drill && window.LKDEMO && window.LKDEMO[y.drill]) { var dk = box('Drill: pick the resistors <small>(tap the numerator, then the denominator)</small>'), dkm = el('div', 'demo'), dkd = false; dk.body.appendChild(dkm); dk.d.addEventListener('toggle', function () { if (dk.d.open && !dkd) { dkd = true; window.LKDEMO[y.drill](dkm); } }); v.appendChild(dk.d); }
    } else if (pg.kind === 'mock') {
      v.appendChild(el('div', 'src', '7 questions · 200 marks · 120 minutes · new numbers, same style as the real papers. Do it on paper, against the clock. Type each answer into its box to mark it, before you open any solution.'));
      var mr = box('Exam rules and pacing'); mr.body.innerHTML = RULES; v.appendChild(mr.d);
    } else {
      v.appendChild(el('div', 'src', g.src || ''));
      if (g.html || g.cards) { var gb = box(g.label || 'Notes'); if (g.html) gb.body.innerHTML = g.html; if (g.cards) cardsInto(gb.body, g.cards()); v.appendChild(gb.d); }
    }
    if (!active || ids(pg, true).indexOf(active) < 0) active = firstOpen(pg);
    pg.items.slice(0, nReal(pg)).forEach(function (it) { v.appendChild(block(pg, it)); });
    if (pg.more.length) {
      var md = el('details', 'more', '<summary>More of this type: ' + moreLabel(pg) + ' <small>(extra practice, not counted on this page: ' + moreList(pg) + ')</small></summary>'), filled = false;
      var fill = function () { if (filled) return; filled = true; pg.more.forEach(function (it) { md.appendChild(block(pg, it)); }); fit(md); };
      md.addEventListener('toggle', function () { moreOpen = md.open; if (md.open) fill(); });
      if (moreOpen) { md.open = true; fill(); }
      v.appendChild(md);
    }
    if (nReal(pg) < pg.items.length) {
      if (pg.kind === 'type') v.appendChild(el('div', 'gensep', '<b>Written for this site</b><span>New questions in the same style. Everything above this line is from a real paper or homework sheet.</span>'));
      pg.items.slice(nReal(pg)).forEach(function (it) { v.appendChild(block(pg, it)); });
    }
    if (pg.kind !== 'single') { var db = el('div', 'donebar'); db.id = 'donebar'; v.appendChild(db); doneBar(); }
    pager(v);
    v.appendChild(el('div', 'keys', 'Enter in an answer box: check it. Other keys work on the question with the coloured bar. Space: next step · A: full solution · H: hide · G: got it · X: not studied · B: bookmark · S: similar question · O: back to original · P: exam paper · N: notes as we go · ← / →: previous / next page'));
    showPaper();
    fit(v);
    if (keepY) window.scrollTo(0, y0);
  }
  function pager(v) {
    var pgr = el('div', 'pager');
    function lbl(i) { var p2 = pages[i]; return '<span>' + (p2.num ? p2.num + ' · ' : '') + plain(p2.kind === 'single' ? p2.g.title : p2.title) + '</span><small>' + (p2.kind === 'single' ? plain(p2.title) : p2.g.title) + '</small>'; }
    var pv = el('button', 'pv' + (cur > 0 ? ' ' + pages[cur - 1].g.col : ''), cur > 0 ? '<small>← Previous</small>' + lbl(cur - 1) : ''); pv.disabled = cur === 0; pv.onclick = function () { go(cur - 1); }; pgr.appendChild(pv);
    var nx = el('button', 'nx' + (cur < pages.length - 1 ? ' ' + pages[cur + 1].g.col : ''), cur < pages.length - 1 ? '<small>Next →</small>' + lbl(cur + 1) : ''); nx.disabled = cur === pages.length - 1; nx.onclick = function () { go(cur + 1); }; pgr.appendChild(nx);
    v.appendChild(pgr);
  }

  // ---------- the scrambled page: one question at a time, exactly as the paper prints it ----------
  var scrView = { type: false, sol: false };
  function rawQ(q, s) {
    var r = paperOf(q);
    if (r && !r.other) {
      var mine = hasSym(q) ? '<div class="pq-mine"><b>Your numbers</b> (α…λ from your student number' + (sn ? '' : ', none set yet, so all zero') + '): ' +
        Object.keys(q.params).filter(function (k) { return q.params[k].sym; }).map(function (k) { return nm(k) + ' = ' + U.given(s.vals[k], q.params[k].unit); }).join(', ') + '</div>' : '';
      return '<div class="pq img"><img src="' + r.img + '" alt="Exam question as printed"></div>' + mine;
    }
    // a new question: set in the paper's own layout (Arial, marks on the right, values in one line, figure, caption)
    var big = q.src.marks === '50 marks';
    var giv = q.hideGiven ? '' : Object.keys(q.params).filter(function (k) { return (q.hideParams || []).indexOf(k) < 0; }).map(function (k) { return nm(k) + ' = ' + U.given(s.vals[k], q.params[k].unit); }).join(', ');
    var txt = [fn(q.lead, s.vals), fn(q.ask, s.vals)].filter(Boolean).join(' ');
    return '<div class="pq">' + (big ? '<div class="pq-big">Question (50 marks)</div>' : '') +
      '<div class="pq-l"><span>' + txt + '</span>' + (big ? '' : '<i>20%</i>') + '</div>' +
      (giv ? '<p>' + giv + '.</p>' : '') + (q.note ? '<p>' + fn(q.note, s.vals) + '</p>' : '') +
      '<div class="pq-fig">' + q.fig(s.vals) + '</div><div class="pq-cap">Figure</div>' +
      (q.form ? '<p>Give your answer in the form ' + q.form + '.</p>' : '') + '</div>';
  }
  function scrGo(pg, i) { var s = scrOf(pg); s.i = Math.max(0, Math.min(s.o.length - 1, i)); set('scr', scr); scrView = { type: false, sol: false }; render(); window.scrollTo(0, 0); }
  function scrMark(pg, id, v) {
    var s = scrOf(pg); if (s.r[id] === v) delete s.r[id]; else s.r[id] = v; set('scr', scr); nav();
    if (s.r[id]) { for (var k = 1; k <= s.o.length; k++) { var j = (s.i + k) % s.o.length; if (!s.r[s.o[j]]) return scrGo(pg, j); } }
    render(true);
  }
  function scrPage(v, pg) {
    var s = scrOf(pg), id = s.o[s.i], q = LK.byId[id], w = work(q), y = typeOf[id], c = scrCount(pg), res = s.r[id];
    active = id;
    v.appendChild(el('h2', '', '<span class="num">' + pg.num + '</span>Scrambled: ' + pg.topic.name));
    v.appendChild(el('div', 'src', 'Every exam question in this block (' + c.n + '), in a random order, exactly as printed on the paper. No type names, no hints.'));
    var hw = box('How to use it'); hw.body.innerHTML = '<ol class="pat"><li><b>Read it cold.</b> Before you write anything, say which method it is. Then press <b>Which method?</b> to check yourself.</li><li><b>Do it on paper</b>, against the clock. Type the answer in the box and press Check.</li><li><b>✓ Got it</b> or <b>✗ Missed it</b>, and the next one comes up. Missed ones stay red, so you can go back to them.</li><li>Shuffle again when the strip is full for a new order.</li></ol>'; v.appendChild(hw.d);
    // the strip: one square per question, coloured by how it went
    var strip = el('div', 'scrstrip');
    s.o.forEach(function (x, i) { var b = el('button', (i === s.i ? 'on ' : '') + (s.r[x] || ''), String(i + 1)); b.title = s.r[x] === 'got' ? 'Got it' : s.r[x] === 'miss' ? 'Missed it' : 'Not done yet'; b.onclick = function () { scrGo(pg, i); }; strip.appendChild(b); });
    var sh = el('button', 'b shuf', '⤮ Shuffle again'); sh.title = 'New random order. Clears the ✓ and ✗ on this page.';
    sh.onclick = function () { scr[pg.topic.id] = { o: shuffle(pg.pool), i: 0, r: {} }; set('scr', scr); scrGo(pg, 0); };
    var top = el('div', 'scrtop'); top.appendChild(el('span', 'tally', '<b>' + c.d + '</b> ✓ · <b class="mx">' + s.o.filter(function (x) { return s.r[x] === 'miss'; }).length + '</b> ✗ · ' + (c.n - Object.keys(s.r).length) + ' to go'));
    top.appendChild(sh); v.appendChild(top); v.appendChild(strip);

    var bx = el('section', 'qb scrq act' + (res ? ' ' + res : '')); bx.id = 'b-' + id;
    var big = q.src.marks === '50 marks';
    bx.appendChild(el('div', 'role', '<b>Question ' + (s.i + 1) + ' of ' + s.o.length + (res === 'got' ? ' ✓' : res === 'miss' ? ' ✗' : '') + '</b><span>' + (big ? '50 marks · about 30 min in the exam' : 'A Q1 part, 20 marks · about 12 min in the exam') + '</span>'));
    bx.appendChild(el('div', 'pqw', rawQ(q, w)));
    bx.appendChild(ansBox(q, w));
    var row = el('div', 'row');
    var tb = el('button', 'b pri', scrView.type ? 'Hide method' : 'Which method?'); tb.onclick = function () { scrView.type = !scrView.type; render(true); }; row.appendChild(tb);
    var ab = el('button', 'b', scrView.sol ? 'Hide solution' : 'Full solution'); ab.onclick = function () { scrView.sol = !scrView.sol; render(true); }; row.appendChild(ab);
    var g = el('button', 'b ok' + (res === 'got' ? ' set' : ''), '✓ Got it'); g.onclick = function () { scrMark(pg, id, 'got'); }; row.appendChild(g);
    var m = el('button', 'b skipb' + (res === 'miss' ? ' set' : ''), '✗ Missed it'); m.onclick = function () { scrMark(pg, id, 'miss'); }; row.appendChild(m);
    bx.appendChild(row);
    if (scrView.type || scrView.sol) {
      var yp = y && findPage(y.id);
      var tbox = el('div', 'spot scrtype', '<b>The method</b>' + (y ? y.num + ' · ' + y.name + '<br><small>' + y.spot + '</small>' : '') + '<small class="from">From: ' + q.src.label + '</small>');
      if (yp >= 0) { var gl = el('button', 'b', 'Open that question type →'); gl.onclick = function () { go(yp); }; tbox.appendChild(gl); }
      bx.appendChild(tbox);
    }
    if (scrView.sol) {
      var sol = el('div', 'sol', '<div class="lab">Solution.</div>');
      var cb = el('button', 'b solclose', '✕ Close solution'); cb.onclick = function () { scrView.sol = false; render(true); }; sol.appendChild(cb);
      w.steps.forEach(function (x, i) { sol.appendChild(el('div', 'step', '<span class="n">' + (i + 1) + '.</span><div><h3>' + x.t + '</h3>' + x.b + '</div>')); });
      sol.appendChild(el('div', 'ans', '<span class="l">Answer.</span>' + w.ansr)); sol.appendChild(el('div', 'qed', '∎'));
      bx.appendChild(sol);
    }
    v.appendChild(bx);
    var nvr = el('div', 'row scrnav');
    var pb = el('button', 'b', '← Previous question'); pb.disabled = s.i === 0; pb.onclick = function () { scrGo(pg, s.i - 1); }; nvr.appendChild(pb);
    var nb = el('button', 'b pri', s.i < s.o.length - 1 ? 'Next question →' : 'Back to question 1'); nb.onclick = function () { scrGo(pg, s.i < s.o.length - 1 ? s.i + 1 : 0); }; nvr.appendChild(nb);
    v.appendChild(nvr);
    v.appendChild(el('div', 'keys', 'Enter in the answer box: check it · T: which method? · A: full solution · G: got it · M: missed it · J / K: next / previous question · ← / →: previous / next page'));
  }

  // ---------- Find it in the notes ----------
  // eeen.find = { id: current question, f: { section: [topic filter] }, r: { id: { ok, bad } }, mix: { 'typed>right': n }, hist: [last ids], n, d, streak, best }
  var fd = get('find', {}), fv = null;   // fv = this question's state: { t0, tries: [typed], ok, shown, secs }
  ['r', 'mix'].forEach(function (k) { if (!fd[k]) fd[k] = {}; }); if (!fd.hist) fd.hist = []; var ALLT = LK.path.map(function (t) { return t.id; });
  if (!Array.isArray(fd.tops) || !fd.tops.length) fd.tops = fd.top && fd.top !== 'all' ? [fd.top] : ALLT.slice(); delete fd.top;
  fd.tops = fd.tops.filter(function (x) { return ALLT.indexOf(x) >= 0; }); if (!fd.tops.length) fd.tops = ALLT.slice();
  ['n', 'd', 'streak', 'best'].forEach(function (k) { if (!fd[k]) fd[k] = 0; });
  var secName = {}; LK.path.forEach(function (t) { t.types.forEach(function (y) { secName[y.num] = y; }); });
  function findPool() { return FIND.pool.filter(function (id) { return fd.tops.indexOf(FIND.typeOf[id].topic.id) >= 0; }); }
  function findPick() {
    var pool = findPool(), recent = fd.hist.slice(-Math.min(15, Math.floor(pool.length / 2)));
    var cand = pool.filter(function (id) { return recent.indexOf(id) < 0 && id !== fd.id; }); if (!cand.length) cand = pool;
    // weight: never seen 3, missed before 4, got before 1
    var w = cand.map(function (id) { var r = fd.r[id]; return !r ? 3 : r.bad > r.ok - 1 ? 4 : 1; }), tot = w.reduce(function (a, b) { return a + b; }, 0), x = Math.random() * tot;
    for (var i = 0; i < cand.length; i++) { x -= w[i]; if (x < 0) return cand[i]; } return cand[cand.length - 1];
  }
  function findNext() { fd.id = findPick(); fd.hist.push(fd.id); fd.hist = fd.hist.slice(-40); set('find', fd); fv = null; render(); window.scrollTo(0, 0); }
  function norm(t) { var m = /(\d+)\s*[.,·\s]\s*(\d+)/.exec(String(t)); return m ? m[1] + '.' + m[2] : ''; }
  function findDone(ok) {   // first answer on this question counts for the score
    if (fv.counted) return; fv.counted = true; fv.secs = Math.round((Date.now() - fv.t0) / 1000);
    var r = fd.r[fd.id] = fd.r[fd.id] || { ok: 0, bad: 0 }; fd.n++;
    if (ok) { r.ok++; fd.d++; fd.streak++; if (fd.streak > fd.best) fd.best = fd.streak; } else { r.bad++; fd.streak = 0; }
    set('find', fd);
  }
  function findCheck(val) {
    var y = FIND.typeOf[fd.id], t = norm(val); if (!t) return;
    if (!secName[t]) { if (fv.tries.indexOf(t) < 0) fv.tries.push(t); render(true); var i0 = document.getElementById('findin'); if (i0) i0.focus(); return; }   // not a section: a typo, not a wrong answer
    if (t === y.num) { findDone(true); fv.ok = true; }
    else { findDone(false); fv.tries.push(t); var key = t + '>' + y.num; fd.mix[key] = (fd.mix[key] || 0) + 1; set('find', fd); }
    render(true);
    var nb = document.getElementById('findnext'); if (fv.ok && nb) nb.focus(); else { var i = document.getElementById('findin'); if (i) i.focus(); }
  }
  function findShow() { if (!fv || fv.ok) return; findDone(false); fv.shown = true; render(true); var nb = document.getElementById('findnext'); if (nb) nb.focus(); }
  function findItPage(v) {
    if (!fd.id || !FIND.typeOf[fd.id] || findPool().indexOf(fd.id) < 0) { fd.id = findPick(); fd.hist.push(fd.id); set('find', fd); }
    if (!fv) fv = { t0: Date.now(), tries: [], ok: false, shown: false };
    var q = LK.byId[fd.id], y = FIND.typeOf[fd.id], w = work(q), over = fv.ok || fv.shown;
    active = q.id;
    v.appendChild(el('div', 'head', '<span class="sc">find it in the notes</span><span>' + FIND.pool.length + ' real questions</span>'));
    v.appendChild(el('h2', '', 'Which part of the notes?'));
    v.appendChild(el('div', 'src', 'Read it like it\'s the exam. Don\'t solve it. Find the recipe in your notes booklet and type its section number, e.g. <b>3.3</b>.'));
    // topic ticks: only ticked topics come up
    var chips = el('div', 'findtops'), allOn = fd.tops.length === ALLT.length;
    chips.appendChild(el('span', 'ftl', 'In rotation:'));
    var ab = el('button', 'b' + (allOn ? ' on' : ''), (allOn ? '☑' : '☐') + ' All topics'); ab.onclick = function () { fd.tops = ALLT.slice(); set('find', fd); findNext(); }; chips.appendChild(ab);
    LK.path.forEach(function (t) {
      var on = fd.tops.indexOf(t.id) >= 0, b = el('button', 'b' + (on ? ' on' : ''), (on ? '☑ ' : '☐ ') + t.n + ' ' + t.name);
      b.onclick = function () {
        if (on) { if (fd.tops.length === 1) return; fd.tops = fd.tops.filter(function (x) { return x !== t.id; }); } else fd.tops.push(t.id);
        set('find', fd); if (findPool().indexOf(fd.id) < 0) findNext(); else render(true);
      };
      chips.appendChild(b);
    });
    v.appendChild(chips);
    v.appendChild(el('div', 'fs', findPool().length + ' questions in rotation' + (allOn ? '' : ' · untick a topic you haven\'t studied, tick it back when you have')));
    var pc = fd.n ? Math.round(100 * fd.d / fd.n) : 0;
    v.appendChild(el('div', 'findstats', '<span><b>' + fd.d + '</b> / ' + fd.n + ' first try' + (fd.n ? ' (' + pc + '%)' : '') + '</span><span>Streak <b>' + fd.streak + '</b></span><span>Best <b>' + fd.best + '</b></span>'));
    var bx = el('section', 'qb scrq act' + (fv.ok ? ' got' : fv.shown ? ' miss' : '')); bx.id = 'b-' + q.id;
    bx.appendChild(el('div', 'role', '<b>' + (over ? q.src.label : 'A real question') + '</b><span>' + (q.src.marks === '50 marks' ? '50 marks' : q.src.type === 'exam' ? 'A Q1 part, 20 marks' : 'Homework') + '</span>'));
    bx.appendChild(el('div', 'pqw', rawQ(q, w)));
    // the box: type the section
    var fr = el('div', 'findrow');
    fr.appendChild(el('label', '', 'Notes section'));
    var inp = document.createElement('input'); inp.id = 'findin'; inp.placeholder = 'e.g. 3.3'; inp.inputMode = 'decimal'; inp.autocomplete = 'off'; inp.disabled = over;
    inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); findCheck(inp.value); } };
    fr.appendChild(inp);
    if (over) inp.value = y.num;
    if (!over) { var cb = el('button', 'b pri', 'Check'); cb.onclick = function () { findCheck(inp.value); }; fr.appendChild(cb); var sb = el('button', 'b', 'Show me'); sb.onclick = findShow; fr.appendChild(sb); }
    bx.appendChild(fr);
    // what happened
    var fb = '';
    fv.tries.forEach(function (t) { var o = secName[t]; fb += '<div class="findno">✗ <b>' + t + '</b> ' + (o ? 'is ' + o.name + '. Not this one.' : 'isn\'t a section in the notes (sections run 1.1 to 6.4). Doesn\'t count.') + '</div>'; });
    if (over) fb += '<div class="findyes"><b>' + (fv.ok ? '✓ ' : 'It\'s ') + y.num + ' · ' + y.name + '</b>' + (fv.ok && fv.secs != null ? ' <span class="fs">' + fv.secs + ' s' + (fv.tries.length ? ', ' + (fv.tries.length + 1) + ' tries' : '') + '</span>' : '') +
      '<div class="spoty"><b>Spot it:</b> ' + y.spot + '</div></div>';
    if (fb) bx.appendChild(el('div', 'findfb', fb));
    if (over) {
      var row = el('div', 'row');
      var a = el('a', 'b', 'Attempt it on the site ↗'); a.href = '#' + encodeURIComponent(q.id); a.target = '_blank'; a.rel = 'noopener'; a.title = 'Opens ' + y.num + ' with this question, in a new tab'; row.appendChild(a);
      var nx = el('button', 'b pri', 'Next question →'); nx.id = 'findnext'; nx.onclick = findNext; row.appendChild(nx);
      bx.appendChild(row);
    } else {
      var row2 = el('div', 'row'); var a2 = el('a', 'b', 'Attempt it on the site ↗'); a2.href = '#' + encodeURIComponent(q.id); a2.target = '_blank'; a2.rel = 'noopener'; a2.title = 'Opens its question page in a new tab (gives away the section)'; row2.appendChild(a2);
      var sk = el('button', 'b', 'Skip →'); sk.onclick = findNext; row2.appendChild(sk); bx.appendChild(row2);
    }
    v.appendChild(bx);
    // mix-ups: which sections you confuse
    var mx = Object.keys(fd.mix).map(function (k) { return [k, fd.mix[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 6);
    if (mx.length) {
      var mb = box('Your mix-ups <small>(you typed → it was)</small>');
      mb.body.innerHTML = '<ul class="findmix">' + mx.map(function (m) { var p = m[0].split('>'), A = secName[p[0]], B2 = secName[p[1]];
        return '<li><b>' + p[0] + '</b> ' + (A ? A.name : '') + ' → <b>' + p[1] + '</b> ' + (B2 ? B2.name : '') + ' <span class="fs">×' + m[1] + '</span></li>'; }).join('') + '</ul>' +
        '<p><button class="b" id="findreset">Reset score and mix-ups</button></p>';
      v.appendChild(mb.d);
      mb.body.querySelector('#findreset').onclick = function () { fd.mix = {}; fd.r = {}; fd.n = fd.d = fd.streak = fd.best = 0; set('find', fd); render(true); };
    }
    v.appendChild(el('div', 'keys', 'Enter: check · Enter again: next question · after answering, J: next question, N: notes as we go'));
    fit(v);
    if (!over) setTimeout(function () { var i = document.getElementById('findin'); if (i) i.focus({ preventScroll: true }); }, 0);
  }

  document.getElementById('menu').onclick = function () { document.getElementById('nav').classList.toggle('open'); };
  document.addEventListener('keydown', function (e) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('.demo')) return;
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === 'ArrowRight') return go(cur + 1);
    if (k === 'ArrowLeft') return go(cur - 1);
    var pg = pages[cur], q = active && LK.byId[active];
    if (pg.kind === 'find') { if (k === 'j') findNext(); else if (k === 's') findShow(); return; }
    if (pg.kind === 'scramble') {
      var ss = scrOf(pg), sid = ss.o[ss.i];
      if (k === 't') { scrView.type = !scrView.type; render(true); }
      else if (k === 'a') { scrView.sol = !scrView.sol; render(true); }
      else if (k === 'g') scrMark(pg, sid, 'got');
      else if (k === 'm') scrMark(pg, sid, 'miss');
      else if (k === 'j') scrGo(pg, ss.i + 1);
      else if (k === 'k') scrGo(pg, ss.i - 1);
      return;
    }
    if (pg.kind === 'plan') { if (k === ' ') { e.preventDefault(); var nx = nextTodo(); if (nx >= 0) go(nx); } return; }
    if (!q) return;
    var s = S(q), n = s.steps ? s.steps.length : 0;
    var up = function () { redraw(q.id); var nb = document.getElementById('b-' + q.id), last = nb && (nb.querySelector('.ans') || nb.querySelectorAll('.sol > .step')[s.shown - 1] || nb); if (last && last.scrollIntoView) last.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    if (k === ' ') { e.preventDefault(); if (s.shown <= n) { s.shown++; up(); } }
    else if (k === 'a') { s.shown = n + 1; up(); }
    else if (k === 'h') { s.shown = 0; redraw(q.id); jump(q.id); }
    else if (k === 'g') mark(q, 'got');
    else if (k === 'x') { setSt(q.id, 'skip'); redraw(q.id); nav(); doneBar(); }
    else if (k === 'b') toggleBm(q.id);
    else if (k === 's') similar(q);
    else if (k === 'o') original(q);
    else if (k === 'p') togglePaper(q);
  });
  active = firstOpen(pages[cur]);
  if (paperOn) { var w0 = pages[cur].items.filter(function (it) { return paperOf(it.q); })[0]; paperFor = w0 ? w0.q.id : null; }
  if (hashId) go(cur, hashId); else render();
  emit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(document); });
})();
