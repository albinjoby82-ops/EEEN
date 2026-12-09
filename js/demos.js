// "Try it" demos: one per topic, at the top of the Notes-from-zero box. Tap a control, watch the circuit respond.
(function () {
  var S = window.S, U = window.U;
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  // frame(root, title) -> { stage, ctl, out }.  knob(ctl, label, values, start, fmt, onChange) -> get()
  function frame(root, title, tip) {
    root.innerHTML = ''; root.appendChild(el('div', 'dh', '<b>Try it</b>' + title));
    var f = { ctl: el('div', 'dctl'), stage: el('div', 'dstage'), out: el('div', 'dout') };
    root.appendChild(f.ctl); root.appendChild(f.stage); root.appendChild(f.out);
    if (tip) root.appendChild(el('div', 'dtip', tip));
    return f;
  }
  function knob(ctl, label, vals, i, fmt, change) {
    var k = el('span', 'knob'), dn = el('button', '', '−'), up = el('button', '', '+'), v = el('b', '', '');
    var show = function () { v.innerHTML = fmt(vals[i]); dn.disabled = i === 0; up.disabled = i === vals.length - 1; };
    dn.onclick = function () { if (i > 0) { i--; show(); change(); } }; up.onclick = function () { if (i < vals.length - 1) { i++; show(); change(); } };
    k.appendChild(el('span', 'kl', label)); k.appendChild(dn); k.appendChild(v); k.appendChild(up); ctl.appendChild(k); show();
    return function () { return vals[i]; };
  }
  var si = function (u) { return function (x) { return U.si(x, u); }; };
  var range = function (a, b, s) { var r = []; for (var x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 100) / 100); return r; };
  var D = {};

  // 1 · DC: one node. Currents in always equal currents out.
  D.dc = function (root) {
    var f = frame(root, 'Change a source or a resistor. Watch node e settle where the currents balance.', 'This is KCL. Every DC question on the paper is this balance, written as an equation.');
    var R1 = 1000, R2 = 2000, draw = function () {
      var a = V1(), b = V2(), r3 = R3(), e = (a / R1 + b / R2) / (1 / R1 + 1 / R2 + 1 / r3), i1 = (a - e) / R1, i2 = (b - e) / R2, i3 = e / r3;
      var ar = function (p, into, out, i, t) { return Math.abs(i) < 1e-9 ? '' : S.arrow(p, i > 0 ? into : out, U.si(Math.abs(i), 'A'), { ty: p[1] + 24 }); };
      f.stage.innerHTML = S.svg(430, 235,
        S.V([40, 70], [40, 190], { lab: 'V1', side: 'left', val: U.given(a, 'V') }) + S.R([40, 70], [200, 70], { lab: 'R1', val: '1000 Ω' }) + S.R([200, 70], [360, 70], { lab: 'R2', val: '2000 Ω' }) +
        S.V([360, 70], [360, 190], { lab: 'V2', val: U.given(b, 'V') }) + S.R([200, 70], [200, 190], { lab: 'R3', val: U.given(r3, 'Ω') }) + S.wire([[40, 190], [360, 190]]) + S.gnd([200, 190]) + S.dot([200, 70]) + S.dot([200, 190]) +
        ar([78, 70], 'r', 'l', i1) + ar([322, 70], 'l', 'r', i2) + S.arrow([200, 96], 'd', U.si(i3, 'A'), { tx: 188, anchor: 'end', ty: 100 }) + S.nodeV([200, 70], 'e = ' + U.si(e, 'V'), { dy: -22 }));
      var inn = (i1 > 0 ? i1 : 0) + (i2 > 0 ? i2 : 0), out = i3 + (i1 < 0 ? -i1 : 0) + (i2 < 0 ? -i2 : 0);
      f.out.innerHTML = '<span>into the node <b>' + U.si(inn, 'A') + '</b></span><span>out of the node <b>' + U.si(out, 'A') + '</b></span><span class="ok">always equal ✓</span>';
    };
    var V1 = knob(f.ctl, 'V<sub>1</sub>', range(0, 10, 1), 6, si('V'), draw), V2 = knob(f.ctl, 'V<sub>2</sub>', range(0, 10, 1), 2, si('V'), draw), R3 = knob(f.ctl, 'R<sub>3</sub>', [470, 1000, 2200, 4700, 10000], 2, si('Ω'), draw);
    draw();
  };

  // 2 · Phasors: slide the frequency, watch the reactances swap over
  D.imp = function (root) {
    var f = frame(root, 'Step the frequency. The inductor grows, the capacitor shrinks, and Z swings round.', 'R never changes. X<sub>L</sub> = ωL rises with f. X<sub>C</sub> = 1/(ωC) falls. Where they cancel, Z is just R.');
    var R = 100, L = 10e-3, C = 1e-6, draw = function () {
      var w = 2 * Math.PI * F(), XL = w * L, XC = 1 / (w * C), X = Math.abs(XL - XC) < 1 ? 0 : XL - XC, Zm = Math.hypot(R, X), th = Math.atan2(X, R) * 180 / Math.PI, mx = 330;
      var bar = function (y, lab, v, c) { var len = Math.min(250, 250 * v / mx); return '<text x="52" y="' + (y + 5) + '" text-anchor="end" class="sl" fill="' + c + '">' + lab + '</text><rect x="60" y="' + (y - 8) + '" width="' + len.toFixed(1) + '" height="16" fill="' + c + '"/><text x="' + (68 + len).toFixed(1) + '" y="' + (y + 5) + '" class="sv">' + U.si(v, 'Ω') + (v > mx ? ' →' : '') + '</text>'; };
      f.stage.innerHTML = '<div class="d2"><svg viewBox="0 0 400 120" class="schem plot">' + bar(24, 'R', R, 'var(--blue)') + bar(60, 'X<tspan class="ssub" dy="4">L</tspan>', XL, 'var(--cur)') + bar(96, 'X<tspan class="ssub" dy="4">C</tspan>', XC, 'var(--volt)') + '</svg>' + window.B.tri(R, X) + '</div>';
      f.out.innerHTML = '<span>Z = <b>' + U.num(R) + (X < 0 ? ' − j' : ' + j') + U.num(Math.abs(X)) + ' Ω</b></span><span>|Z| = <b>' + U.si(Zm, 'Ω') + '</b></span><span>angle <b>' + U.num(th) + '°</b></span><span class="ok">' + (X === 0 ? 'reactances cancel: Z is just R (resonance)' : X > 0 ? 'inductor wins: angle +' : 'capacitor wins: angle −') + '</span>';
    };
    var F = knob(f.ctl, 'f', [200, 500, 1000, 1592, 2500, 5000], 2, si('Hz'), draw);
    f.ctl.appendChild(el('span', 'kfix', 'R = 100 Ω · L = 10 mH · C = 1 µF, in series'));
    draw();
  };

  // 3 · Op-amp: inverting low-pass. Same frequency out, new size, new shift.
  D.opamp = function (root) {
    var f = frame(root, 'Step the frequency or the feedback resistor. Watch the output (red) against the input (grey).', 'The output is the <b>same frequency</b>. Its size is × |H|. It is shifted by ∠H. That is all a transfer function says.');
    var Rin = 10e3, C = 10e-9, draw = function () {
      var fr = F(), rf = RF(), w = 2 * Math.PI * fr, den = Math.hypot(1, w * rf * C), H = rf / Rin / den, ph = 180 - Math.atan(w * rf * C) * 180 / Math.PI, lim = Math.max(1.2, rf / Rin * 1.1);
      f.stage.innerHTML = S.plot({ w: 420, h: 200, x: [0, 2], y: [-lim, lim], marks: [{ y: 1, t: '1 V' }, { y: -1, t: '−1 V' }], xl: 'two periods of the input',
        curves: [{ f: function (t) { return Math.cos(2 * Math.PI * t); }, c: 'var(--muted)', dash: 1, w: 1.5 }, { f: function (t) { return H * Math.cos(2 * Math.PI * t + ph * Math.PI / 180); } }] });
      f.out.innerHTML = '<span>|H| = <b>' + U.num(H) + '</b></span><span>gain <b>' + U.num(20 * Math.log10(H)) + ' dB</b></span><span>shift <b>' + U.num(ph) + '°</b></span><span class="ok">' + (w * rf * C < 0.3 ? 'low f: full gain R<sub>f</sub>/R<sub>in</sub>, upside down (180°)' : w * rf * C > 3 ? 'high f: the capacitor shorts the feedback, gain falls' : 'near the corner f = 1/(2πR<sub>f</sub>C)') + '</span>';
    };
    var F = knob(f.ctl, 'f', [100, 300, 1000, 3000, 10000, 30000], 1, si('Hz'), draw), RF = knob(f.ctl, 'R<sub>f</sub>', [10e3, 22e3, 47e3], 1, si('Ω'), draw);
    f.ctl.appendChild(el('span', 'kfix', 'R<sub>in</sub> = 10 kΩ · C = 10 nF across R<sub>f</sub> · input 1 V'));
    draw();
  };

  // 4 · Diodes: a two-sided clipper
  D.diode = function (root) {
    var f = frame(root, 'Raise the input, or move a battery. Watch where the output (red) gets cut flat.', 'A diode stays OFF until the output reaches its battery. Then it switches ON and holds the output there.');
    var draw = function () {
      var a = A(), hi = HI(), lo = LO(), lim = 8.5;
      f.stage.innerHTML = S.plot({ w: 420, h: 210, x: [0, 2], y: [-lim, lim], marks: [{ y: hi, t: '+' + hi + ' V' }, { y: -lo, t: '−' + lo + ' V' }], xl: 'time',
        curves: [{ f: function (t) { return a * Math.sin(2 * Math.PI * t); }, c: 'var(--muted)', dash: 1, w: 1.5 }, { f: function (t) { return Math.max(-lo, Math.min(hi, a * Math.sin(2 * Math.PI * t))); } }] });
      f.out.innerHTML = '<span>max <b>' + U.si(Math.min(a, hi), 'V') + '</b></span><span>min <b>' + U.si(-Math.min(a, lo), 'V') + '</b></span><span class="ok">' + (a <= hi && a <= lo ? 'the sine never reaches a limit: nothing is clipped' : a > hi && a > lo ? 'clipped top and bottom' : a > hi ? 'clipped on top only' : 'clipped on the bottom only') + '</span>';
    };
    var A = knob(f.ctl, 'input peak', range(1, 8, 1), 4, si('V'), draw), HI = knob(f.ctl, 'top battery', range(1, 6, 1), 2, si('V'), draw), LO = knob(f.ctl, 'bottom battery', range(1, 6, 1), 3, si('V'), draw);
    draw();
  };

  // 5 · Transformer: the turns ratio that gives the load the most power
  D.pow = function (root) {
    var f = frame(root, 'Step the turns ratio. Watch what the source sees, and the power the load gets.', 'The load looks n² times bigger from the source side. Power peaks when that matches R<sub>s</sub>.');
    var Rs = 200, RL = 8, Vm = 10, P = function (n) { var r = n * n * RL, i = Vm / (Rs + r); return 0.5 * i * i * r; }, draw = function () {
      var n = N(), r = n * n * RL;
      var X = 46 + 360 * (n - 0.5) / 11.5, Y = 170 - 156 * P(n) / 0.07;
      f.stage.innerHTML = S.plot({ w: 420, h: 200, x: [0.5, 12], y: [0, 0.07], yl: 'power in the load', xl: 'turns ratio n', xm: [{ x: n, t: 'n = ' + n }], curves: [{ f: P }] })
        .replace('</svg>', '<line x1="' + X + '" y1="170" x2="' + X + '" y2="' + Y + '" stroke="var(--blue)" stroke-dasharray="4 4"/><circle r="6" fill="var(--blue)" cx="' + X + '" cy="' + Y + '"/></svg>');
      f.out.innerHTML = '<span>source sees n²R<sub>L</sub> = <b>' + U.si(r, 'Ω') + '</b></span><span>R<sub>s</sub> = <b>200 Ω</b></span><span>P = <b>' + U.si(P(n), 'W') + '</b></span><span class="ok">' + (n === 5 ? 'matched: n²R<sub>L</sub> = R<sub>s</sub>, the most power possible' : r < Rs ? 'load looks too small: raise n' : 'load looks too big: lower n') + '</span>';
    };
    var N = knob(f.ctl, 'n = N<sub>1</sub>/N<sub>2</sub>', [1, 2, 3, 4, 5, 6, 8, 10], 1, function (x) { return x + ' : 1'; }, draw);
    f.ctl.appendChild(el('span', 'kfix', 'V<sub>m</sub> = 10 V · R<sub>s</sub> = 200 Ω · R<sub>L</sub> = 8 Ω'));
    draw();
  };

  // 6 · Transients: flip the switch on an RC circuit
  D.trans = function (root) {
    var f = frame(root, 'Flip the source. Watch the capacitor glide to the new value. Then change R or C.', 'It never jumps. After one time constant τ = RC it is 63% of the way. After 5τ it has arrived.');
    var hi = false, from = 0, t0 = 0, raf = 0, W = 420, H = 210, span = 6e-3;
    var X = function (t) { return 46 + (W - 60) * t / span; }, Y = function (v) { return H - 30 - (H - 44) * (v + 0.4) / 5.8; };
    var draw = function () {
      var tau = R() * C(), to = hi ? 5 : 0, x = function (t) { return to + (from - to) * Math.exp(-t / tau); };
      f.stage.innerHTML = S.plot({ w: W, h: H, x: [0, span], y: [-0.4, 5.4], yl: 'capacitor voltage', xl: 'time since the flip (6 ms across)', marks: [{ y: to, t: 'target' }, { y: to + (from - to) * 0.368, t: '63%' }], xm: [{ x: tau, t: 'τ' }, { x: 5 * tau, t: 5 * tau <= span ? '5τ' : '' }], curves: [{ f: x }] })
        .replace('</svg>', '<circle id="tdot" r="6" fill="var(--blue)" cx="' + X(0) + '" cy="' + Y(from) + '"/></svg>');
      f.out.innerHTML = '<span>source <b>' + (hi ? '5 V' : '0 V') + '</b></span><span>τ = RC = <b>' + U.si(tau, 's') + '</b></span><span>start <b>' + U.si(from, 'V') + '</b> → final <b>' + to + ' V</b></span>';
      cancelAnimationFrame(raf); t0 = performance.now();
      var step = function (now) { var t = (now - t0) / 2600 * span, d = f.stage.querySelector('#tdot'); if (!d) return; if (t > span) t = span; d.setAttribute('cx', X(t)); d.setAttribute('cy', Y(x(t))); if (t < span) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    var fl = el('button', 'flip', '⏻ Flip the source'); fl.onclick = function () { from = hi ? 5 : 0; hi = !hi; draw(); }; f.ctl.appendChild(fl);
    var R = knob(f.ctl, 'R', [1000, 2200, 4700], 1, si('Ω'), function () { draw(); }), C = knob(f.ctl, 'C', [100e-9, 220e-9, 470e-9], 1, si('F'), function () { draw(); });
    hi = true; draw();
  };

  // 7 · Drill: pick the resistors for a divider. Tap the numerator, tap the denominator, check. Six questions.
  D.thevres = function (root) {
    var f = frame(root, 'Pick the resistors. Tap the numerator, then tap the denominator resistors, then Check.',
      'The numerator is the resistor your node is measured ACROSS (the one between the node and the reference rail). The denominator is both resistors in that series chain. Only valid if nothing else touches the midpoint (that\'s why Thévenin removes the load first).');
    root.querySelector('.dh b').textContent = 'Drill';
    var vs = function (p1, p2, side) { return S.V(p1, p2, { lab: 'Vs', side: side || 'left', val: '12 V' }); };
    var node = function (p, t, dx) { var d = dx === undefined ? 14 : dx; return S.dot(p) + S.text([p[0] + d, p[1] + 4], t, { anchor: d < 0 ? 'end' : 'start', cls: 'sl b' }); };
    var gndUp = function (p) { return '<g transform="translate(' + p[0] + ',' + p[1] + ') scale(1,-1)">' + S.gnd([0, 0]) + '</g>'; };
    // one vertical resistor: accent while picked (NUM / DEN tag beside it), plus a transparent tap area
    var rr = function (sel, n, p1, p2, side) {
      var on = sel.num === n || sel.den.indexOf(n) >= 0, tag = sel.num === n ? 'NUM' : sel.den.indexOf(n) >= 0 ? 'DEN' : '';
      var mx = p1[0], my = (p1[1] + p2[1]) / 2, top = Math.min(p1[1], p2[1]), len = Math.abs(p2[1] - p1[1]);
      var tx = side === 'left' ? mx + 16 : mx - 16, anc = side === 'left' ? 'start' : 'end';
      return S.R(p1, p2, { lab: n, side: side, hl: on }) +
        (tag ? '<text x="' + tx + '" y="' + (my + 4) + '" text-anchor="' + anc + '" class="sv" style="fill:var(--hl);font-weight:700">' + tag + '</text>' : '') +
        '<rect data-r="' + n + '" x="' + (mx - 14) + '" y="' + (top - 10) + '" width="28" height="' + (len + 20) + '" fill="transparent" style="cursor:pointer"/>';
    };
    var QS = [
      { ask: 'Find V<sub>B</sub>: node B measured down to the bottom rail (ground).', num: 'R2', den: ['R1', 'R2'],
        why: 'B is measured across R<sub>2</sub>, the resistor between B and the bottom rail. The denominator is the whole chain, R<sub>1</sub> + R<sub>2</sub>.',
        draw: function (s) { return S.wire([[40, 30], [160, 30]]) + S.wire([[40, 200], [160, 200]]) + vs([40, 30], [40, 200]) + rr(s, 'R1', [160, 30], [160, 110], 'right') + rr(s, 'R2', [160, 110], [160, 200], 'right') + node([160, 110], 'B') + S.gnd([100, 200]); } },
      { ask: 'Find the voltage ACROSS R<sub>1</sub>, the top resistor.', num: 'R1', den: ['R1', 'R2'],
        why: 'Across R<sub>1</sub> means R<sub>1</sub> is the numerator. The denominator is still the whole chain, R<sub>1</sub> + R<sub>2</sub>.',
        draw: function (s) { return S.wire([[40, 30], [160, 30]]) + S.wire([[40, 200], [160, 200]]) + vs([40, 30], [40, 200]) + rr(s, 'R1', [160, 30], [160, 110], 'right') + rr(s, 'R2', [160, 110], [160, 200], 'right') + S.dot([160, 110]) + S.gnd([100, 200]); } },
      { ask: 'Find V<sub>B</sub>: node B measured down to the bottom rail. This divider is mirrored, on the right.', num: 'R4', den: ['R3', 'R4'],
        why: 'B is measured across R<sub>4</sub>, the resistor between B and the bottom rail. R<sub>3</sub> sits above B, so the denominator is R<sub>3</sub> + R<sub>4</sub>.',
        draw: function (s) { return S.wire([[240, 30], [360, 30]]) + S.wire([[240, 200], [360, 200]]) + vs([360, 30], [360, 200], 'right') + rr(s, 'R3', [240, 30], [240, 110], 'left') + rr(s, 'R4', [240, 110], [240, 200], 'left') + node([240, 110], 'B', -14) + S.gnd([300, 200]); } },
      { ask: 'Thévenin: find V<sub>th</sub> at node A. R<sub>5</sub> is the load, so lift it out first, then read the divider.', num: 'R2', den: ['R1', 'R2'],
        why: 'R<sub>5</sub> is lifted out (open circuit), so it never joins the sum. A is measured across R<sub>2</sub>, and the chain is R<sub>1</sub> + R<sub>2</sub>.',
        draw: function (s) { return S.wire([[40, 30], [160, 30]]) + S.wire([[40, 200], [260, 200]]) + S.wire([[160, 110], [260, 110]]) + vs([40, 30], [40, 200]) + rr(s, 'R1', [160, 30], [160, 110], 'right') + rr(s, 'R2', [160, 110], [160, 200], 'right') + rr(s, 'R5', [260, 110], [260, 200], 'right') + node([160, 110], 'A', -14) + S.gnd([100, 200]); } },
      { ask: 'Find V<sub>C</sub>: node C measured to the TOP rail, the 0 V reference.', num: 'R1', den: ['R1', 'R2'],
        why: 'The reference is on top, so C is measured across R<sub>1</sub>, the resistor between C and the top rail. The denominator is still R<sub>1</sub> + R<sub>2</sub>.',
        draw: function (s) { return S.wire([[40, 50], [160, 50]]) + S.wire([[40, 230], [160, 230]]) + vs([40, 230], [40, 50]) + gndUp([100, 50]) + S.text([130, 26], '0 V reference', { anchor: 'start', cls: 'sv' }) + rr(s, 'R1', [160, 50], [160, 130], 'right') + rr(s, 'R2', [160, 130], [160, 230], 'right') + node([160, 130], 'C'); } },
      { ask: 'Find V<sub>N</sub>: the node N between R<sub>2</sub> and R<sub>3</sub>, measured to ground. Three resistors in one chain.', num: 'R3', den: ['R1', 'R2', 'R3'],
        why: 'Only R<sub>3</sub> lies between N and ground, so it is the numerator. The denominator is all three resistors.',
        draw: function (s) { return S.wire([[40, 40], [160, 40]]) + S.wire([[40, 220], [160, 220]]) + vs([40, 40], [40, 220]) + S.gnd([100, 220]) + rr(s, 'R1', [160, 40], [160, 95], 'right') + rr(s, 'R2', [160, 95], [160, 150], 'right') + rr(s, 'R3', [160, 150], [160, 220], 'right') + S.dot([160, 95]) + node([160, 150], 'N'); } }
    ];
    var same = function (a, b) { return a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; }); };
    var i = 0, score = 0, first = {}, sel = { num: null, den: [], mode: 'num' }, msg = '';
    var bNum = el('button', 'b', '1 · Numerator'), bDen = el('button', 'b', '2 · Denominator'), bChk = el('button', 'b pri', 'Check'), bRst = el('button', 'b', 'Reset');
    var bNxt = el('button', 'b', 'Next →'), prog = el('span', 'kfix', '');
    [bNum, bDen, bChk, bRst, bNxt].forEach(function (b) { f.ctl.appendChild(b); }); f.ctl.appendChild(prog);
    var paint = function () {
      var q = QS[i];
      f.stage.innerHTML = '<p style="font-size:18px;margin:2px 0 4px">' + q.ask + '</p>' + S.svg(400, 250, q.draw(sel));
      bNum.className = 'b' + (sel.mode === 'num' ? ' pri' : ''); bDen.className = 'b' + (sel.mode === 'den' ? ' pri' : '');
      bNxt.textContent = i === QS.length - 1 ? 'Start again' : 'Next →';
      prog.innerHTML = 'Q <b>' + (i + 1) + '</b> of ' + QS.length + ' · score <b>' + score + '</b>';
      f.out.innerHTML = '<span>Numerator <b>' + (sel.num || '—') + '</b></span><span>Denominator <b>' + (sel.den.length ? sel.den.slice().sort().join(' + ') : '—') + '</b></span>' + msg;
    };
    f.stage.onclick = function (e) { var t = e.target.closest && e.target.closest('[data-r]'); if (!t) return; var n = t.getAttribute('data-r'); if (sel.mode === 'num') { sel.num = n; sel.mode = 'den'; } else { var k = sel.den.indexOf(n); if (k >= 0) sel.den.splice(k, 1); else sel.den.push(n); } msg = ''; paint(); };
    bNum.onclick = function () { sel.mode = 'num'; paint(); };
    bDen.onclick = function () { sel.mode = 'den'; paint(); };
    bRst.onclick = function () { sel = { num: null, den: [], mode: 'num' }; msg = ''; paint(); };
    bChk.onclick = function () {
      var q = QS[i];
      if (!sel.num) { msg = '<span>Tap the numerator resistor first.</span>'; paint(); return; }
      var okN = sel.num === q.num, okD = same(sel.den, q.den), ok = okN && okD;
      if (first[i] === undefined) { first[i] = ok; if (ok) score++; }
      msg = ok ? '<span class="ok">✓ Right. ' + q.why + '</span>' :
        '<span style="color:var(--hl)">✗ ' + (okN ? '' : 'The numerator is ' + q.num + '. ') + (okD ? '' : 'The denominator is ' + q.den.join(' + ') + '. ') + q.why + '</span>';
      paint();
    };
    bNxt.onclick = function () { if (i === QS.length - 1) { i = 0; score = 0; first = {}; } else i++; sel = { num: null, den: [], mode: 'num' }; msg = ''; paint(); };
    paint();
  };

  window.LKDEMO = D;
})();
