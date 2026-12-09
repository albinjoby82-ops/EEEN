// THIS YEAR'S HOMEWORK (Autumn 2026/27), Homework 1 and Homework 2: every question, fully worked.
// Values follow the homework sheet: base value + student-number digit. Type your number in the sidebar to get your own sheet.
// The LTspice parts are left out (the exam is on paper). Every answer is checked against the simulator in tests/verify.mjs.
(function (G) {
  const { S, U, B, LK } = G;
  const { D, step, trap, tip, w, p, rR, pk, T, st, gt, par, CH, cfig, ca, cb, cc } = B;
  const val = (x, v, k, u) => (x && x.noval ? '' : U.given(v[k], u));
  const hw = (n, q, marks) => ({ type: 'hw', hw: n, q, label: `HW ${n} · Q${q}`, marks });
  // Colour-coded step: cfig({ R1: 'a', ... }, () => F.fig(...)) with ca / cb / cc on the matching terms (tools in base.js).
  const MUTE = 'var(--mute)';
  const n4 = (x) => U.num(x, 4);
  const sub = (a, b) => `${a}<tspan class="ssub" dy="4">${b}</tspan><tspan dy="-4"></tspan>`;
  const oc = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="var(--bg-card)" stroke="var(--ink)" stroke-width="1.6"/>`;
  // controlled VOLTAGE source (diamond with + and −), drawn vertically at x from y1 (+) down to y2
  const dvs = (x, y1, y2, lab) => { const m = (y1 + y2) / 2;
    return `<g stroke="var(--ink)" stroke-width="1.6" fill="none"><line x1="${x}" y1="${y1}" x2="${x}" y2="${m - 20}"/><line x1="${x}" y1="${m + 20}" x2="${x}" y2="${y2}"/><polygon points="${x},${m - 20} ${x + 16},${m} ${x},${m + 20} ${x - 16},${m}" fill="var(--bg-card)"/></g>` +
      S.text([x, m - 3], '+', { cls: 'pm' }) + S.text([x, m + 14], '−', { cls: 'pm' }) + S.text([x - 24, m + 5], lab, { anchor: 'end' }); };
  B.hwkit = { val, hw, n4, sub, oc, dvs, MUTE };
  const F = {};

  // ================================================================ HOMEWORK 1
  // ---------------------------------------------------------------- HW 1 Q1(a)
  F.h1a = (v, x = {}) => w(
    S.I([40, 190], [40, 60], { lab: 'Is', side: 'left', val: val(x, v, 'Is', 'A') }) + S.R([40, 60], [170, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.R([170, 60], [170, 190], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.wire([[170, 60], [290, 60]]) +
    S.R([290, 60], [290, 190], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.wire([[40, 190], [290, 190]]) + S.gnd([105, 190]) + S.dot([170, 60]) + S.dot([170, 190]) +
    (x.noI ? '' : S.arrow([170, 84], 'd', 'I(R2)', { tx: 160, ty: 89, anchor: 'end' })) + (x.extra || ''), 360, 235);
  LK.add({
    id: 'hw1-1a', topic: 'dc', symset: 'hw', src: hw(1, '1(a)', '15%'),
    title: 'Current source into two resistors (current divider)',
    params: { R1: p(1000, 'Ω', 'α', 1, rR()), R2: p(2200, 'Ω', 'δ', 1, rR()), R3: p(3300, 'Ω', 'γ', 1, rR()), Is: p(1e-3, 'A', 'λ', 1e-6, () => U.R.amp()) },
    ask: 'Calculate the current I(R<sub>2</sub>) that flows from top to bottom in resistor R<sub>2</sub>.',
    fig: (v) => F.h1a(v),
    calc: (v) => ({ e: v.Is * par(v.R2, v.R3), Rp: par(v.R2, v.R3), I2: v.Is * v.R3 / (v.R2 + v.R3) }),
    answers: [{ k: 'I2', label: 'I(R<sub>2</sub>)', unit: 'A' }],
    net: (v) => [['I', '0', 'a', v.Is], ['R', 'a', 'n', v.R1], ['R', 'n', '0', v.R2], ['R', 'n', '0', v.R3]],
    probe: (m, v) => ({ I2: m.v('n') / v.R2, e: m.v('n') }),
    hints: ['A current source pushes its full current through whatever is in series with it. Does R<sub>1</sub> change how much arrives at the top node?', 'All of I<sub>s</sub> arrives at the node and splits between R<sub>2</sub> and R<sub>3</sub>.'],
    sol: (v, a) => step('1 · R<sub>1</sub> changes nothing', `<p>All of I<sub>s</sub> = ${U.given(v.Is, 'A')} arrives at the top node, whatever R<sub>1</sub> is.</p>`, 'A current source sets the current in its own branch. R<sub>1</sub> is in that branch, so it carries I<sub>s</sub>. It only changes the voltage across the source.') +
      step('2 · KCL at the top node', cfig({ R2: 'a', R3: 'b' }, () => F.h1a(v, { noval: true, extra: S.nodeV([170, 60], 'e', { dy: -18 }) })) + D(T`I_s = ${ca(T`\frac{e}{R_2}`)} + ${cb(T`\frac{e}{R_3}`)}`), 'Call the top node e. The current coming in (I<sub>s</sub>) equals the current leaving through R<sub>2</sub> plus the current leaving through R<sub>3</sub>.') +
      step('3 · Solve for e', D(T`e = I_s\,\frac{R_2R_3}{R_2 + R_3} = ${gt(v.Is, 'A')}\times\frac{${n4(v.R2)}\times${n4(v.R3)}}{${n4(v.R2)} + ${n4(v.R3)}} = ${st(a.e, 'V', 4)}`), 'R<sub>2</sub> and R<sub>3</sub> share both ends, so they are in parallel: ' + U.si(a.Rp, 'Ω', 4) + '.') +
      step('4 · Current in R<sub>2</sub>', D(T`I(R_2) = \frac{e}{R_2} = I_s\,\frac{R_3}{R_2 + R_3} = \frac{${st(a.e, 'V', 4)}}{${n4(v.R2)}} = \boxed{${st(a.I2, 'A')}}`), 'Ohm\'s law on R<sub>2</sub>. The current flows from e down to ground, which is the direction asked.') +
      trap('R<sub>1</sub> is not in the answer. Putting it into a divider formula is the usual mistake.') +
      tip('This is the <b>current divider</b>. R<sub>2</sub>\'s share has the <b>other</b> resistor on top: the bigger resistor takes less current.'),
  });

  // ---------------------------------------------------------------- HW 1 Q1(b)
  F.h1b = (v, x = {}) => w(
    S.V([40, 40], [40, 140], { lab: 'Vs1', side: 'left', val: val(x, v, 'Vs1', 'V') }) + S.V([40, 140], [40, 240], { lab: 'Vs2', side: 'left', val: val(x, v, 'Vs2', 'V') }) + S.wire([[40, 40], [290, 40]]) +
    S.R([170, 40], [170, 140], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([290, 40], [290, 140], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.wire([[170, 140], [290, 140]]) +
    S.R([170, 140], [170, 240], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.R([290, 140], [290, 240], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) + S.wire([[40, 240], [290, 240]]) + S.gnd([105, 240]) +
    S.dot([170, 40]) + S.dot([170, 140]) + S.dot([290, 140]) + S.dot([170, 240]) + (x.noI ? '' : S.arrow([170, 122], 'd', 'I(R1)', { tx: 160, ty: 127, anchor: 'end' })) + (x.extra || ''), 360, 285);
  LK.add({
    id: 'hw1-1b', topic: 'dc', symset: 'hw', src: hw(1, '1(b)', '15%'),
    title: 'Two stacked sources and two parallel pairs',
    params: { Vs1: p(1.5, 'V', null, 0, pk([1.5, 3, 4.5])), Vs2: p(1.5, 'V', null, 0, pk([1.5, 3, 4.5])), R1: p(1000, 'Ω', 'δ', 1, rR()), R2: p(2200, 'Ω', 'ε', 1, rR()), R3: p(3300, 'Ω', 'θ', 1, rR()), R4: p(4700, 'Ω', 'α', 1, rR()) },
    ask: 'Calculate the current I(R<sub>1</sub>) flowing from top to bottom in resistor R<sub>1</sub>.',
    fig: (v) => F.h1b(v),
    calc: (v) => { const Vt = v.Vs1 + v.Vs2, Ra = par(v.R1, v.R3), Rb = par(v.R2, v.R4), e = Vt * Rb / (Ra + Rb); return { Vt, Ra, Rb, e, I1: (Vt - e) / v.R1 }; },
    answers: [{ k: 'I1', label: 'I(R<sub>1</sub>)', unit: 'A' }],
    net: (v) => [['V', 't', 'j', v.Vs1], ['V', 'j', '0', v.Vs2], ['R', 't', 'm', v.R1], ['R', 't', 'm', v.R3], ['R', 'm', '0', v.R2], ['R', 'm', '0', v.R4]],
    probe: (m, v) => ({ I1: (m.v('t') - m.v('m')) / v.R1, e: m.v('m') }),
    hints: ['Nothing is connected to the point between the two sources. So they simply add.', 'R<sub>1</sub> and R<sub>3</sub> share both ends. So do R<sub>2</sub> and R<sub>4</sub>.'],
    sol: (v, a) => step('1 · Add the sources', D(T`V_{top} = V_{s1} + V_{s2} = ${gt(v.Vs1, 'V')} + ${gt(v.Vs2, 'V')} = ${gt(a.Vt, 'V')}`), 'The sources are stacked + to −, and nothing else connects to the point between them. Together they are one source from the bottom rail to the top rail.') +
      step('2 · Spot the two parallel pairs', cfig({ R1: 'a', R3: 'a', R2: 'b', R4: 'b' }, () => F.h1b(v, { noval: true, extra: S.nodeV([230, 140], 'e', { dy: -16 }) })) +
        D(T`${ca(T`R_a = R_1 \parallel R_3 = \frac{${n4(v.R1)}\times${n4(v.R3)}}{${n4(v.R1)} + ${n4(v.R3)}} = ${st(a.Ra, 'Ω', 4)}`)}`) + D(T`${cb(T`R_b = R_2 \parallel R_4 = \frac{${n4(v.R2)}\times${n4(v.R4)}}{${n4(v.R2)} + ${n4(v.R4)}} = ${st(a.Rb, 'Ω', 4)}`)}`),
        'R<sub>1</sub> and R<sub>3</sub> both run from the top rail to the middle wire: parallel. R<sub>2</sub> and R<sub>4</sub> both run from the middle wire to the bottom rail: parallel.') +
      step('3 · Divider for the middle node', D(T`e = V_{top}\,\frac{R_b}{R_a + R_b} = ${gt(a.Vt, 'V')}\times\frac{${n4(a.Rb)}}{${n4(a.Ra)} + ${n4(a.Rb)}} = ${st(a.e, 'V', 4)}`), 'R<sub>a</sub> sits on top of R<sub>b</sub>. The middle node gets R<sub>b</sub>\'s share of the total voltage.') +
      step('4 · Current in R<sub>1</sub>', D(T`I(R_1) = \frac{V_{top} - e}{R_1} = \frac{${gt(a.Vt, 'V')} - ${st(a.e, 'V', 4)}}{${n4(v.R1)}} = \boxed{${st(a.I1, 'A')}}`), 'R<sub>1</sub> has V<sub>top</sub> on its upper end and e on its lower end. Ohm\'s law, top to bottom.') +
      tip('Same thing as one KCL at the middle node: (e − V<sub>top</sub>)/R<sub>1</sub> + (e − V<sub>top</sub>)/R<sub>3</sub> + e/R<sub>2</sub> + e/R<sub>4</sub> = 0. It looks like a bridge, but the middle wire joins both sides, so there is only one unknown node.'),
  });

  // ---------------------------------------------------------------- HW 1 Q1(c)  superposition
  F.h1c = (v, x = {}) => w(
    (x.kill === 'Is' ? oc(40, 100) + oc(40, 170) + S.wire([[40, 70], [40, 96]]) + S.wire([[40, 174], [40, 200]]) + S.text([52, 140], 'gap', { anchor: 'start', c: MUTE })
      : S.I([40, 200], [40, 70], { lab: 'Is', side: 'left', val: val(x, v, 'Is', 'A') })) + S.wire([[40, 70], [130, 70]]) +
    S.R([130, 70], [130, 200], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([130, 70], [250, 70], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) +
    S.R([250, 70], [250, 200], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.R([250, 70], [370, 70], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) +
    (x.kill === 'Vs' ? S.wire([[370, 70], [370, 200]], x.wc ? { c: x.wc } : { hl: true }) + S.text([382, 140], 'wire', { anchor: 'start', c: MUTE }) : S.V([370, 70], [370, 200], { lab: 'Vs', val: val(x, v, 'Vs', 'V') })) +
    S.R([250, 200], [370, 200], { lab: 'R5', val: val(x, v, 'R5', 'Ω') }) + S.wire([[40, 200], [250, 200]]) + S.gnd([190, 200]) +
    S.dot([130, 70]) + S.dot([250, 70]) + S.dot([130, 200]) + S.dot([250, 200]) + S.flag([130, 70], 'a', 'up') + S.flag([250, 70], 'b', 'up') +
    (x.noI ? '' : S.arrow([352, 200], 'r', 'I(R5)', { tx: 340, ty: 224 })) + (x.extra || ''), 440, 255);
  // reduced versions of the HW1 Q1(c) circuit, for the step-by-step solution
  const h1r = (o) => S.R([250, 70], [370, 70], { lab: 'R4' }) + S.R([250, 200], [370, 200], { lab: 'R5' }) + S.arrow([352, 200], 'r', 'I(R5)', { tx: 340, ty: 224 }) +
    (o.vsWire ? S.wire([[370, 70], [370, 200]], { c: o.vsWire }) + S.text([382, 140], 'wire', { anchor: 'start', c: MUTE }) : S.V([370, 70], [370, 200], { lab: 'Vs' }));
  F.h1c2 = (v, a, x = {}) => w(S.I([40, 200], [40, 70], { lab: 'Is', side: 'left' }) + S.wire([[40, 70], [130, 70]]) + S.R([130, 70], [130, 200], { lab: 'R1' }) + S.R([130, 70], [250, 70], { lab: 'R2' }) +
    S.R([250, 70], [250, 200], { lab: 'R3', val: n4(v.R3) + ' Ω' }) + S.wire([[250, 70], [370, 70]], { c: x.pc }) + S.R([370, 70], [370, 200], { lab: 'R₄ + R₅', val: n4(a.R45) + ' Ω' }) +
    S.wire([[40, 200], [250, 200]]) + S.wire([[250, 200], [370, 200]], { c: x.pc }) + S.gnd([190, 200]) + S.dot([130, 70]) + S.dot([250, 70]) + S.dot([130, 200]) + S.dot([250, 200]) +
    S.flag([130, 70], 'a', 'up') + S.flag([250, 70], 'b', 'up') + (x.extra || ''), 440, 255);
  F.h1c3 = (v, a, x = {}) => w(S.I([40, 200], [40, 70], { lab: 'Is', side: 'left', val: gtxt(v.Is, 'A') }) + S.wire([[40, 70], [130, 70]]) + S.R([130, 70], [130, 200], { lab: 'R1', val: n4(v.R1) + ' Ω' }) +
    S.wire([[130, 70], [250, 70]], { c: x.pc }) + S.R([250, 70], [250, 200], { lab: 'R₂ + Rₚ', val: n4(a.R2p) + ' Ω' }) + S.wire([[40, 200], [130, 200]]) + S.wire([[130, 200], [250, 200]], { c: x.pc }) +
    S.gnd([190, 200]) + S.dot([130, 70]) + S.dot([130, 200]) + S.flag([130, 70], 'a', 'up') + (x.extra || ''), 330, 255);
  F.h1c4 = (v, a, x = {}) => w(S.R([130, 70], [130, 200], { lab: 'R₁ + R₂', side: 'left', val: n4(a.R12) + ' Ω' }) + S.wire([[130, 70], [250, 70]], { c: x.pc }) + S.wire([[130, 200], [250, 200]], { c: x.pc }) +
    S.R([250, 70], [250, 200], { lab: 'R3', val: n4(v.R3) + ' Ω' }) + h1r({}) + S.gnd([190, 200]) + S.dot([250, 70]) + S.dot([250, 200]) + S.flag([250, 70], 'b', 'up') + (x.extra || ''), 440, 255);
  F.h1c5 = (v, a, x = {}) => w(S.R([250, 70], [250, 200], { lab: 'Rb', side: 'left', val: n4(a.Rb) + ' Ω' }) + h1r({}) + S.gnd([250, 200]) + S.flag([250, 70], 'b', 'up') + (x.extra || ''), 440, 255);
  const gtxt = (x, u) => U.given(x, u);
  LK.add({
    id: 'hw1-1c', topic: 'dc', symset: 'hw', src: hw(1, '1(c)', '15%'),
    title: 'Superposition: one current source, one voltage source',
    params: { R1: p(1200, 'Ω', 'η', 1, rR()), R2: p(2200, 'Ω', 'θ', 1, rR()), R3: p(3300, 'Ω', 'λ', 1, rR()), R4: p(4700, 'Ω', 'α', 1, rR()), R5: p(5600, 'Ω', 'δ', 1, rR()), Is: p(1e-3, 'A', null, 0, pk([1e-3, 2e-3, 3e-3])), Vs: p(9, 'V', null, 0, pk([6, 9, 12])) },
    ask: 'Calculate the current I(R<sub>5</sub>), in the direction of the arrow, when (i) I<sub>s</sub> acts alone (V<sub>s</sub> = 0 V), (ii) V<sub>s</sub> acts alone (I<sub>s</sub> = 0 mA), and (iii) both sources are on.',
    fig: (v) => F.h1c(v),
    calc: (v) => { const R45 = v.R4 + v.R5, Rp = par(v.R3, R45), I2 = v.Is * v.R1 / (v.R1 + v.R2 + Rp), eb = I2 * Rp, Ii = -eb / R45, R12 = v.R1 + v.R2, Rb = par(v.R3, R12), Iii = v.Vs / (R45 + Rb);
      return { R2p: v.R2 + Rp, I1: v.Is - I2, R45, Rp, I2, eb, Ii, R12, Rb, Iii, I5: Ii + Iii }; },
    answers: [{ k: 'Ii', label: '(i) I(R<sub>5</sub>), I<sub>s</sub> alone', unit: 'A' }, { k: 'Iii', label: '(ii) I(R<sub>5</sub>), V<sub>s</sub> alone', unit: 'A' }, { k: 'I5', label: '(iii) I(R<sub>5</sub>), both', unit: 'A' }],
    net: (v) => [['I', '0', 'a', v.Is], ['R', 'a', '0', v.R1], ['R', 'a', 'b', v.R2], ['R', 'b', '0', v.R3], ['R', 'b', 'c', v.R4], ['V', 'c', 'd', v.Vs], ['R', 'd', '0', v.R5]],
    probe: (m, v) => ({ I5: -m.v('d') / v.R5 }),
    chk: (v, a) => [['Is alone', -U.mna([['I', '0', 'a', v.Is], ['R', 'a', '0', v.R1], ['R', 'a', 'b', v.R2], ['R', 'b', '0', v.R3], ['R', 'b', 'c', v.R4], ['V', 'c', 'd', 0], ['R', 'd', '0', v.R5]]).v('d') / v.R5, a.Ii],
      ['Vs alone', -U.mna([['R', 'a', '0', v.R1], ['R', 'a', 'b', v.R2], ['R', 'b', '0', v.R3], ['R', 'b', 'c', v.R4], ['V', 'c', 'd', v.Vs], ['R', 'd', '0', v.R5]]).v('d') / v.R5, a.Iii]],
    hints: ['Off means zero. A voltage source at 0 V is a <b>wire</b>. A current source at 0 A is a <b>gap</b>.', 'With V<sub>s</sub> replaced by a wire, R<sub>4</sub> and R<sub>5</sub> are in series, and that pair is in parallel with R<sub>3</sub>.'],
    sol: (v, a) => step('1 · The rule', `<p>Find I(R<sub>5</sub>) from each source on its own, then add. Keep the arrow pointing the same way every time.</p>`, 'The circuit is linear, so the effect of two sources is the sum of the effect of each. A source that is "off" gives zero: a voltage source becomes a wire, a current source becomes a gap.') +
      step('2 · (i) Switch V<sub>s</sub> off: R<sub>4</sub> and R<sub>5</sub> are in series',
        `<p>Start at b and follow the purple path: along R<sub>4</sub>, down the wire where V<sub>s</sub> was, back along R<sub>5</sub> to the bottom rail.</p>` +
        cfig({ R4: 'c', R5: 'c' }, () => F.h1c(v, { noval: true, noI: true, kill: 'Vs', wc: CH.c })) +
        D(T`${cc('R_4 + R_5')} = ${n4(v.R4)} + ${n4(v.R5)} = ${st(a.R45, 'Ω', 4)}`),
        'Nothing branches off between R<sub>4</sub> and R<sub>5</sub>, so every bit of current through one goes through the other. One path, no side exits = series. Series resistors add.') +
      step('3 · (i) R<sub>3</sub> is in parallel with that path',
        `<p>The purple path is now one ${n4(a.R45)} Ω resistor. R<sub>3</sub> and it both start at b and both end on the bottom rail.</p>` +
        cfig({ R3: 'c', 'R₄ + R₅': 'c' }, () => F.h1c2(v, a, { pc: CH.c })) +
        D(T`${cc(T`R_p = \frac{R_3 \times (R_4 + R_5)}{R_3 + (R_4 + R_5)}`)} = \frac{${n4(v.R3)}\times${n4(a.R45)}}{${n4(v.R3)} + ${n4(a.R45)}} = ${st(a.Rp, 'Ω', 4)}`),
        'Same start node, same end node = parallel. Two in parallel: product over sum. Check: the answer is smaller than the smaller one.') +
      step('4 · (i) R<sub>2</sub> and R<sub>p</sub> in series, then split I<sub>s</sub> at a',
        `<p>Everything right of b is one resistor R<sub>p</sub>, straight after R<sub>2</sub>: series. Now the current source sees just two paths from a to the rail.</p>` +
        cfig({ R1: 'a', 'R₂ + Rₚ': 'b' }, () => F.h1c3(v, a, { pc: CH.b })) +
        D(T`R_2 + R_p = ${n4(v.R2)} + ${n4(a.Rp)} = ${st(a.R2p, 'Ω', 4)}`) +
        D(T`I(R_2) = I_s \times \frac{${ca('R_1')}}{${ca('R_1')} + ${cb(T`(R_2 + R_p)`)}} = ${gt(v.Is, 'A')}\times\frac{${n4(v.R1)}}{${n4(v.R1)} + ${n4(a.R2p)}} = ${st(a.I2, 'A', 4)}`),
        'Current divider: the current down one path = total × the <b>other</b> path ÷ both added. We want the teal path, so R<sub>1</sub> goes on top. The rest, ' + U.si(a.I1, 'A', 4) + ', goes down R<sub>1</sub>.') +
      step('5 · (i) Split I(R<sub>2</sub>) again at b',
        `<p>That current arrives at b and splits between R<sub>3</sub> (orange) and the R<sub>4</sub>, R<sub>5</sub> path (teal). Same divider.</p>` +
        cfig({ R3: 'a', R4: 'b', R5: 'b' }, () => F.h1c(v, { noval: true, kill: 'Vs', wc: CH.b,
          extra: S.arrow([352, 70], 'r', '', { c: CH.b }) + S.arrow([370, 115], 'd', '', { c: CH.b }) + S.arrow([270, 200], 'l', '', { c: CH.b }) })) +
        D(T`I_{R_4,R_5} = I(R_2) \times \frac{${ca('R_3')}}{${ca('R_3')} + ${cb(T`(R_4 + R_5)`)}} = ${st(a.I2, 'A', 4)}\times\frac{${n4(v.R3)}}{${n4(v.R3)} + ${n4(a.R45)}} = ${st(-a.Ii, 'A', 4)}`),
        'We want the teal path, so the other path, R<sub>3</sub>, goes on top.') +
      step('6 · (i) Which way does it flow?', D(T`I(R_5)_{(i)} = \boxed{${st(a.Ii, 'A')}}`),
        'Follow the teal arrows above: right along R<sub>4</sub>, down the wire, then <b>right to left</b> along R<sub>5</sub>. The I(R<sub>5</sub>) arrow points left to right. Against the arrow = negative.') +
      step('7 · (ii) Switch I<sub>s</sub> off: R<sub>1</sub> and R<sub>2</sub> are in series',
        `<p>I<sub>s</sub> leaves a gap. Start at b and go left: along R<sub>2</sub>, through a, down R<sub>1</sub> to the rail. Nothing else leaves a now.</p>` +
        cfig({ R1: 'c', R2: 'c' }, () => F.h1c(v, { noval: true, kill: 'Is' })) +
        D(T`${cc('R_1 + R_2')} = ${n4(v.R1)} + ${n4(v.R2)} = ${st(a.R12, 'Ω', 4)}`),
        'With the source gone, a only joins R<sub>1</sub> and R<sub>2</sub>. One path, no side exits = series.') +
      step('8 · (ii) R<sub>3</sub> is in parallel with that path',
        `<p>Both run from b down to the rail.</p>` +
        cfig({ R3: 'c', 'R₁ + R₂': 'c' }, () => F.h1c4(v, a, { pc: CH.c })) +
        D(T`${cc(T`R_b = \frac{R_3 \times (R_1 + R_2)}{R_3 + (R_1 + R_2)}`)} = \frac{${n4(v.R3)}\times${n4(a.R12)}}{${n4(v.R3)} + ${n4(a.R12)}} = ${st(a.Rb, 'Ω', 4)}`),
        'Same start node, same end node = parallel. Product over sum.') +
      step('9 · (ii) One loop: Ohm\'s law',
        `<p>Now there is only one loop: out of V<sub>s</sub>'s + end, left along R<sub>4</sub>, down R<sub>b</sub>, right along R<sub>5</sub>, back into V<sub>s</sub>.</p>` +
        cfig({ Vs: 'a', R4: 'a', Rb: 'a', R5: 'a' }, () => F.h1c5(v, a, {
          extra: S.arrow([370, 95], 'u', '', { c: CH.a }) + S.arrow([268, 70], 'l', '', { c: CH.a }) + S.arrow([250, 95], 'd', '', { c: CH.a }) })) +
        D(T`I(R_5)_{(ii)} = \frac{${ca('V_s')}}{${ca('R_4 + R_5 + R_b')}} = \frac{${gt(v.Vs, 'V')}}{${n4(a.R45)} + ${n4(a.Rb)}} = \boxed{${st(a.Iii, 'A')}}`),
        'One loop means one current: the source voltage over the total resistance. It flows left to right along R<sub>5</sub>, the same way as the arrow: positive.') +
      step('10 · (iii) Add them', D(T`I(R_5) = ${st(a.Ii, 'A')} + ${st(a.Iii, 'A')} = \boxed{${st(a.I5, 'A')}}`), 'Both sources on: add the two answers with their signs.') +
      trap('Switching a source off does not mean deleting it. A voltage source leaves a <b>wire</b> behind. A current source leaves a <b>gap</b>.'),
  });

  // ---------------------------------------------------------------- HW 1 Q1(d)  Norton
  F.h1d = (v, x = {}) => w(
    (x.kill ? S.wire([[40, 60], [40, 190]], { hl: true }) : S.V([40, 60], [40, 190], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') })) + S.R([40, 60], [150, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.R([150, 60], [150, 190], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.R([150, 60], [260, 60], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) +
    S.R([260, 60], [260, 190], { lab: 'R4', val: val(x, v, 'R4', 'Ω'), hl: x.dead }) + S.wire([[260, 60], [330, 60]]) + S.wire([[40, 190], [330, 190]]) + S.gnd([95, 190]) +
    S.dot([150, 60]) + S.dot([150, 190]) + S.dot([260, 60]) + S.dot([260, 190]) +
    (x.short ? S.wire([[330, 60], [330, 190]], { hl: true }) + S.arrow([330, 125], 'd', sub('I', 'n'), { tx: 342, ty: 130 }) : '') +
    (x.load ? S.wire([[330, 60], [400, 60]]) + S.wire([[330, 190], [400, 190]]) + S.R([400, 60], [400, 190], { lab: 'RL', val: val(x, v, 'RL', 'Ω') }) : '') +
    oc(330, 60) + oc(330, 190) + S.text([330, 46], 'A', { cls: 'sl b' }) + S.text([330, 212], 'B', { cls: 'sl b' }) + (x.extra || ''), x.load ? 460 : 390, 235);
  LK.add({
    id: 'hw1-1d', topic: 'dc', symset: 'hw', src: hw(1, '1(d)', '15%'),
    title: 'Norton equivalent, then the current in a load',
    params: { Vs: p(12, 'V', null, 0, pk([6, 9, 12, 15])), R1: p(1000, 'Ω', 'η', 1, rR()), R2: p(3300, 'Ω', 'θ', 1, rR()), R3: p(1200, 'Ω', 'λ', 1, rR()), R4: p(3600, 'Ω', 'α', 1, rR()), RL: p(1000, 'Ω', null, 0, pk([1000, 2200, 4700])) },
    ask: 'Calculate the Norton equivalent current I<sub>n</sub> and the Norton equivalent resistance R<sub>n</sub> between nodes A and B. If a resistor R<sub>L</sub> is then connected between A and B, what current flows from A to B through it?',
    fig: (v) => F.h1d(v),
    calc: (v) => { const Rx = par(v.R2, v.R3), Vx = v.Vs * Rx / (v.R1 + Rx), In = Vx / v.R3, R12 = par(v.R1, v.R2), Rn = par(v.R4, v.R3 + R12); return { Rx, Vx, In, R12, Rn, IL: In * Rn / (Rn + v.RL), Vth: In * Rn }; },
    answers: [{ k: 'In', label: 'I<sub>n</sub>', unit: 'A' }, { k: 'Rn', label: 'R<sub>n</sub>', unit: 'Ω' }, { k: 'IL', label: 'Current in R<sub>L</sub>', unit: 'A' }],
    net: (v) => [['V', 's', '0', v.Vs], ['R', 's', 'x', v.R1], ['R', 'x', '0', v.R2], ['R', 'x', 'A', v.R3], ['R', 'A', '0', v.R4], ['R', 'A', '0', v.RL]],
    probe: (m, v) => ({ IL: m.v('A') / v.RL }),
    chk: (v, a) => [['In short circuit', U.mna([['V', 's', '0', v.Vs], ['R', 's', 'x', v.R1], ['R', 'x', '0', v.R2], ['R', 'x', 'A', v.R3], ['R', 'A', '0', v.R4], ['R', 'A', '0', 1e-6]]).v('A') / 1e-6, a.In, 1e-5],
      ['Rn test current', U.mna([['R', 'x', '0', v.R1], ['R', 'x', '0', v.R2], ['R', 'x', 'A', v.R3], ['R', 'A', '0', v.R4], ['I', '0', 'A', 1]]).v('A'), a.Rn]],
    hints: ['I<sub>n</sub> is the current in a wire joined across A and B. That wire is in parallel with R<sub>4</sub>.', 'R<sub>n</sub> is found exactly like R<sub>th</sub>: source replaced by a wire, look in from A and B.'],
    sol: (v, a) => step('1 · What Norton means', `<p><b>I<sub>n</sub></b> = the current that flows in a wire joined across A and B (the short-circuit current).</p><p><b>R<sub>n</sub></b> = the resistance seen from A and B with the source off. It is the same number as R<sub>th</sub>.</p>`, 'A Norton equivalent is a current source I<sub>n</sub> with R<sub>n</sub> across it. It behaves exactly like the real network at A and B.') +
      step('2 · Join A to B with a wire', F.h1d(v, { noval: true, short: true, dead: true }), 'The wire is in parallel with R<sub>4</sub>. Current takes the wire, so R<sub>4</sub> carries nothing: ignore it. A is now at 0 V, so R<sub>3</sub> runs from the middle node to ground, in parallel with R<sub>2</sub>.') +
      step('3 · Middle node, then I<sub>n</sub>', cfig({ R2: 'a', R3: 'a', R1: 'b' }, () => F.h1d(v, { noval: true, short: true })) + D(T`V_x = V_s\,\frac{${ca('R_2 \\parallel R_3')}}{${cb('R_1')} + ${ca('R_2 \\parallel R_3')}} = ${gt(v.Vs, 'V')}\times\frac{${n4(a.Rx)}}{${n4(v.R1)} + ${n4(a.Rx)}} = ${st(a.Vx, 'V', 4)}`) +
        D(T`I_n = \frac{V_x}{R_3} = \frac{${st(a.Vx, 'V', 4)}}{${n4(v.R3)}} = \boxed{${st(a.In, 'A')}}`), 'A divider gives the middle node: R<sub>1</sub> on top, R<sub>2</sub> ∥ R<sub>3</sub> = ' + U.si(a.Rx, 'Ω', 4) + ' underneath. The current in R<sub>3</sub> is the current that goes on through the wire.') +
      step('4 · R<sub>n</sub>: source becomes a wire, look in from A–B', F.h1d(v, { noval: true, kill: true }) + D(T`R_n = R_4 \parallel \big(R_3 + R_1 \parallel R_2\big) = ${n4(v.R4)} \parallel (${n4(v.R3)} + ${n4(a.R12)}) = \boxed{${st(a.Rn, 'Ω')}}`),
        'Remove the shorting wire. With V<sub>s</sub> replaced by a wire, R<sub>1</sub> and R<sub>2</sub> both go from the middle node to ground: parallel. R<sub>3</sub> is in series with that pair. R<sub>4</sub> is straight across A–B, in parallel with all of it.') +
      step('5 · Connect R<sub>L</sub>', D(T`I(R_L) = I_n\,\frac{R_n}{R_n + R_L} = ${st(a.In, 'A', 4)}\times\frac{${n4(a.Rn)}}{${n4(a.Rn)} + ${n4(v.RL)}} = \boxed{${st(a.IL, 'A')}}`), 'The network is now just I<sub>n</sub> feeding R<sub>n</sub> and R<sub>L</sub> in parallel: a current divider.') +
      tip('Thévenin and Norton are the same thing drawn two ways: V<sub>th</sub> = I<sub>n</sub> × R<sub>n</sub> = ' + U.si(a.Vth, 'V') + '. If the exam asks for Thévenin on this circuit, you already have it.'),
  });

  // ---------------------------------------------------------------- HW 1 Q2  VCVS feedback amplifier
  F.h1q = (v, x = {}) => w(
    S.V([40, 110], [40, 230], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.R([40, 110], [140, 110], { lab: 'Rs', val: val(x, v, 'Rs', 'Ω') }) + S.R([140, 110], [140, 230], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) +
    S.flag([140, 110], 'in', 'up') + dvs(250, 70, 230, 'A·' + sub('v', 'd')) + S.R([250, 70], [360, 70], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) +
    S.R([360, 70], [360, 150], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([360, 150], [360, 230], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) +
    (x.open ? S.wire([[360, 70], [430, 70]]) + oc(430, 70) + oc(430, 230) : x.short ? S.wire([[360, 70], [450, 70], [450, 230]], { hl: true }) + S.arrow([450, 150], 'd', sub('I', 's/c'), { tx: 462, ty: 155 }) : S.wire([[360, 70], [450, 70]]) + S.R([450, 70], [450, 230], { lab: 'RL', val: val(x, v, 'RL', 'Ω') })) +
    S.wire([[40, 230], [x.open ? 426 : 450, 230]]) + S.gnd([250, 230]) + S.dot([140, 110]) + S.dot([140, 230]) + S.dot([360, 70]) + S.dot([360, 150]) + S.dot([360, 230]) +
    S.flag([360, 70], 'out', 'up') + S.flag([360, 150], '2', 'left') + S.text([40, 40], sub('v', 'd') + ' = v(in) − v(2)', { anchor: 'start' }) + (x.extra || ''), 520, 270);
  LK.add({
    id: 'hw1-q2', topic: 'dc', symset: 'hw', src: hw(1, '2', '40 marks'),
    title: 'Feedback amplifier built from a voltage-controlled voltage source',
    params: { Vs: p(0.1, 'V', 'α', 1e-3, pk([0.05, 0.1, 0.2])), Rs: p(50, 'Ω'), R3: p(10e3, 'Ω', 'γ', 1000, pk([10e3, 12e3, 15e3])), R4: p(75, 'Ω'), A: p(1e5, 'V/V', 'θ', 1000, pk([5e4, 1e5, 2e5])), R1: p(10e3, 'Ω'), R2: p(2200, 'Ω', 'ε', 1, rR(1000, 4700)), RL: p(32, 'Ω') },
    lead: 'The diamond is a voltage-controlled voltage source. Its voltage is A times v<sub>d</sub>, the voltage between the input node and node 2. Its control terminals draw no current.',
    ask: '(a) Write a formula for the open-circuit output voltage V<sub>o/c</sub> (R<sub>L</sub> removed). (b) Write a formula for the short-circuit output current I<sub>s/c</sub> (R<sub>L</sub> replaced by a wire). With the values given, calculate (c) V<sub>out</sub> with R<sub>L</sub> connected, (d) the power supplied by V<sub>s</sub>, and (e) the power dissipated in R<sub>L</sub>.',
    fig: (v) => F.h1q(v),
    calc: (v) => { const k = v.R3 / (v.Rs + v.R3), vin = v.Vs * k, Rf = v.R1 + v.R2, be = v.R2 / Rf, den = 1 + v.A * be + v.R4 / Rf, Voc = v.A * vin / den, Isc = v.A * vin / v.R4, Rout = Voc / Isc;
      const Vout = Voc * v.RL / (Rout + v.RL); return { k, vin, Rf, be, den, Voc, Isc, Rout, Vout, PVs: v.Vs * v.Vs / (v.Rs + v.R3), PRL: Vout * Vout / v.RL }; },
    answers: [{ k: 'Voc', label: 'V<sub>o/c</sub>', unit: 'V' }, { k: 'Isc', label: 'I<sub>s/c</sub>', unit: 'A' }, { k: 'Vout', label: 'V<sub>out</sub>', unit: 'V' }, { k: 'PVs', label: 'P(V<sub>s</sub>)', unit: 'W' }, { k: 'PRL', label: 'P(R<sub>L</sub>)', unit: 'W' }],
    chk: (v, a, { ac }) => { const net = (load) => [['V', 's', '0', v.Vs], ['R', 's', 'i', v.Rs], ['R', 'i', '0', v.R3], ['G', '0', 'o', 'i', '2', v.A / v.R4], ['R', 'o', '0', v.R4], ['R', 'o', '2', v.R1], ['R', '2', '0', v.R2], ['R', 'o', '0', load]];
      return [['Voc', ac(net(1e15), 0).v('o')[0], a.Voc, 1e-5], ['Isc', ac(net(1e-9), 0).v('o')[0] / 1e-9, a.Isc, 1e-5], ['Vout', ac(net(v.RL), 0).v('o')[0], a.Vout, 1e-5], ['PVs', v.Vs * (v.Vs - ac(net(v.RL), 0).v('i')[0]) / v.Rs, a.PVs, 1e-5]]; },
    hints: ['The control terminals draw no current. So R<sub>s</sub> and R<sub>3</sub> are a plain divider, and R<sub>1</sub>, R<sub>2</sub> are a plain divider from the output.', 'For the short circuit: V<sub>out</sub> = 0 makes node 2 zero as well.'],
    sol: (v, a) => step('1 · The input side is a divider', D(T`v_{in} = V_s\,\frac{R_3}{R_s + R_3}`), 'The control terminals of the diamond draw no current. So all the current in R<sub>s</sub> goes on through R<sub>3</sub>.') +
      step('2 · The feedback is a divider too', D(T`v_2 = V_{out}\,\frac{R_2}{R_1 + R_2} \qquad\qquad v_d = v_{in} - v_2`), 'No current leaves node 2 into the control terminal, so R<sub>1</sub> and R<sub>2</sub> split V<sub>out</sub>.') +
      step('3 · (a) Open circuit: KCL at the output', cfig({ R4: 'a', R1: 'b', R2: 'b' }, () => F.h1q(v, { noval: true, open: true })) + D(T`${ca(T`\frac{A\,v_d - V_{out}}{R_4}`)} = ${cb(T`\frac{V_{out}}{R_1 + R_2}`)}`) +
        D(T`A\Big(v_{in} - V_{out}\tfrac{R_2}{R_1+R_2}\Big) = V_{out}\Big(1 + \tfrac{R_4}{R_1+R_2}\Big)`) +
        D(T`\boxed{V_{o/c} = \frac{A\,V_s\,R_3\,(R_1 + R_2)}{(R_s + R_3)\,(R_1 + R_2 + A R_2 + R_4)}}`), 'With R<sub>L</sub> removed, the current that arrives through R<sub>4</sub> can only leave through R<sub>1</sub> and R<sub>2</sub>. Put in v<sub>d</sub> from step 2, then collect V<sub>out</sub> on one side.') +
      step('4 · (b) Short circuit', F.h1q(v, { noval: true, short: true }) + D(T`V_{out} = 0 \;\Rightarrow\; v_2 = 0 \;\Rightarrow\; v_d = v_{in}`) + D(T`\boxed{I_{s/c} = \frac{A\,v_{in}}{R_4} = \frac{A\,V_s\,R_3}{(R_s + R_3)\,R_4}}`),
        'The wire holds the output at 0 V, so the feedback divider gives 0 V. The diamond puts out A·v<sub>in</sub> and all of it is across R<sub>4</sub>. No current flows in R<sub>1</sub> and R<sub>2</sub>: both of their ends are at 0 V.') +
      step('5 · Numbers for (a) and (b)', D(T`v_{in} = ${gt(v.Vs, 'V')}\times\frac{${n4(v.R3)}}{${n4(v.Rs)} + ${n4(v.R3)}} = ${st(a.vin, 'V', 4)}`) +
        D(T`V_{o/c} = \frac{${n4(v.A)}\times${n4(a.vin)}}{1 + ${n4(v.A)}\times${n4(a.be)} + ${n4(v.R4 / a.Rf)}} = \boxed{${st(a.Voc, 'V')}} \qquad I_{s/c} = \frac{${n4(v.A)}\times${n4(a.vin)}}{${n4(v.R4)}} = \boxed{${st(a.Isc, 'A')}}`), 'Here R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) = ' + n4(a.be) + '.') +
      step('6 · (c) Connect R<sub>L</sub>', D(T`R_{out} = \frac{V_{o/c}}{I_{s/c}} = \frac{${st(a.Voc, 'V', 4)}}{${st(a.Isc, 'A', 4)}} = ${st(a.Rout, 'Ω', 4)}`) + D(T`V_{out} = V_{o/c}\,\frac{R_L}{R_{out} + R_L} = ${st(a.Voc, 'V', 4)}\times\frac{${n4(v.RL)}}{${n4(a.Rout)} + ${n4(v.RL)}} = \boxed{${st(a.Vout, 'V')}}`),
        'Open-circuit voltage and short-circuit current are a Thévenin equivalent of the output: V<sub>th</sub> = V<sub>o/c</sub> and R<sub>th</sub> = V<sub>o/c</sub>/I<sub>s/c</sub>. Then R<sub>L</sub> makes a divider with R<sub>out</sub>.') +
      step('7 · (d) Power supplied by V<sub>s</sub>', D(T`P(V_s) = \frac{V_s^2}{R_s + R_3} = \frac{(${gt(v.Vs, 'V')})^2}{${n4(v.Rs)} + ${n4(v.R3)}} = \boxed{${st(a.PVs, 'W')}}`), 'V<sub>s</sub> only sees R<sub>s</sub> and R<sub>3</sub> in series. Power = V × I = V²/R.') +
      step('8 · (e) Power in R<sub>L</sub>', D(T`P(R_L) = \frac{V_{out}^2}{R_L} = \frac{(${st(a.Vout, 'V', 4)})^2}{${n4(v.RL)}} = \boxed{${st(a.PRL, 'W')}}`), 'All of V<sub>out</sub> is across R<sub>L</sub>.') +
      tip('A is huge, so V<sub>o/c</sub> ≈ v<sub>in</sub>(1 + R<sub>1</sub>/R<sub>2</sub>) and R<sub>out</sub> is a tiny fraction of an ohm. This is a non-inverting op-amp: an op-amp <b>is</b> this diamond with A → ∞. The load gets thousands of times more power than V<sub>s</sub> supplies. The extra comes from the diamond.'),
  });

  // ================================================================ HOMEWORK 2
  // ---------------------------------------------------------------- HW 2 Q1(a)  equivalent capacitance
  F.h2a = (v, x = {}) => w(
    S.term([30, 110], 'A') + S.C([30, 110], [120, 110], { lab: 'C1', val: val(x, v, 'C1', 'F') }) + S.wire([[120, 50], [120, 170]]) +
    S.C([120, 50], [240, 50], { lab: 'C2', val: val(x, v, 'C2', 'F') }) + S.C([120, 170], [240, 170], { lab: 'C3', side: 'bottom', val: val(x, v, 'C3', 'F') }) + S.wire([[240, 50], [240, 170]]) +
    S.C([240, 50], [360, 50], { lab: 'C4', val: val(x, v, 'C4', 'F') }) + S.C([240, 110], [360, 110], { lab: 'C5', val: val(x, v, 'C5', 'F') }) + S.C([240, 170], [360, 170], { lab: 'C6', side: 'bottom', val: val(x, v, 'C6', 'F') }) +
    S.wire([[360, 50], [360, 170]]) + S.wire([[360, 110], [420, 110]]) + S.term([420, 110], 'B', 'right') + S.dot([120, 110]) + S.dot([240, 50]) + S.dot([240, 110]) + S.dot([240, 170]) + S.dot([360, 110]) +
    S.text([109, 132], '1', { cls: 'sl b' }) + S.text([229, 132], '2', { cls: 'sl b' }) + (x.extra || ''), 470, 225);
  const cP = () => p(1e-9, 'F', null, 1e-12, pk([470e-12, 1e-9, 2.2e-9, 3.3e-9]));
  LK.add({
    id: 'hw2-1a', topic: 'trans', symset: 'hw', src: hw(2, '1(a)', '15%'),
    title: 'Equivalent capacitance of six capacitors',
    params: { C1: { ...cP(), sym: 'α' }, C2: { ...cP(), sym: 'δ' }, C3: { ...cP(), sym: 'γ' }, C4: { ...cP(), sym: 'ε' }, C5: { ...cP(), sym: 'θ' }, C6: { ...cP(), sym: 'λ' } },
    ask: 'Calculate the equivalent capacitance C<sub>AB</sub> between nodes A and B.',
    fig: (v) => F.h2a(v),
    calc: (v) => { const Ca = v.C2 + v.C3, Cb = v.C4 + v.C5 + v.C6; return { Ca, Cb, Cab: 1 / (1 / v.C1 + 1 / Ca + 1 / Cb) }; },
    answers: [{ k: 'Cab', label: 'C<sub>AB</sub>', unit: 'F' }],
    ac: (v) => ({ w: 1e6, net: [['I', '0', 'A', 1], ['C', 'A', '1', v.C1], ['C', '1', '2', v.C2], ['C', '1', '2', v.C3], ['C', '2', '0', v.C4], ['C', '2', '0', v.C5], ['C', '2', '0', v.C6]], probe: (s, c) => ({ Cab: 1 / (1e6 * c.abs(s.v('A'))) }) }),
    hints: ['Capacitors in parallel <b>add</b>. Capacitors in series use the product-over-sum rule. It is the opposite of resistors.', 'C<sub>2</sub> and C<sub>3</sub> both run from node 1 to node 2. C<sub>4</sub>, C<sub>5</sub> and C<sub>6</sub> all run from node 2 to B.'],
    sol: (v, a) => { const pF = (c) => n4(c * 1e12);
      return step('1 · The rule is the opposite of resistors', D(T`\text{parallel: } C = C_a + C_b \qquad\qquad \text{series: } \frac{1}{C} = \frac{1}{C_a} + \frac{1}{C_b}`), 'Side by side (parallel) the plate areas add, so the capacitance adds. In a chain (series) each capacitor takes a share of the voltage, so the total is smaller.') +
        step('2 · Collapse the parallel groups', cfig({ C2: 'a', C3: 'a', C4: 'b', C5: 'b', C6: 'b' }, () => F.h2a(v, { noval: true })) + D(T`${ca(T`C_a = C_2 + C_3 = ${pF(v.C2)} + ${pF(v.C3)} = ${pF(a.Ca)}\ \mathrm{pF}`)}`) + D(T`${cb(T`C_b = C_4 + C_5 + C_6 = ${pF(v.C4)} + ${pF(v.C5)} + ${pF(v.C6)} = ${pF(a.Cb)}\ \mathrm{pF}`)}`),
          'C<sub>2</sub> and C<sub>3</sub> both connect node 1 to node 2 (the upright wire in the middle is all node 2). C<sub>4</sub>, C<sub>5</sub> and C<sub>6</sub> all connect node 2 to B.') +
        step('3 · Three in a chain', D(T`\frac{1}{C_{AB}} = \frac{1}{C_1} + \frac{1}{C_a} + \frac{1}{C_b} = \frac{1}{${pF(v.C1)}} + \frac{1}{${pF(a.Ca)}} + \frac{1}{${pF(a.Cb)}}\ \ (\mathrm{pF}^{-1})`) + D(T`C_{AB} = \boxed{${st(a.Cab, 'F')}}`), 'What is left is A → C<sub>1</sub> → C<sub>a</sub> → C<sub>b</sub> → B: a series chain. Work in pF to keep the numbers easy.') +
        tip('Check: a series chain is always smaller than its smallest member. C<sub>AB</sub> must be less than C<sub>1</sub> = ' + U.si(v.C1, 'F', 4) + '.'); },
  });

  // ---------------------------------------------------------------- HW 2 Q1(b)  VCCS amplifier with feedback resistor
  F.h2b = (v, x = {}) => w(
    S.Vac([40, 110], [40, 220], { lab: 'Vin', side: 'left', val: val(x, v, 'Vm', 'V') }) + S.R([40, 110], [150, 110], { lab: 'Rg', val: val(x, v, 'Rg', 'Ω') }) +
    S.wire([[150, 110], [150, 50]]) + S.R([150, 50], [330, 50], { lab: 'Rf', val: val(x, v, 'Rf', 'Ω') }) + S.wire([[330, 50], [330, 110]]) +
    S.CS([240, 110], [240, 220], { lab: 'gm·Vgs', side: 'left' }) + S.wire([[240, 110], [420, 110]]) + S.R([330, 110], [330, 220], { lab: 'Ro', val: val(x, v, 'Ro', 'Ω') }) + S.R([420, 110], [420, 220], { lab: 'RL', val: val(x, v, 'RL', 'Ω') }) +
    S.wire([[40, 220], [420, 220]]) + S.gnd([195, 220]) + S.dot([150, 110]) + S.dot([330, 110]) + S.dot([240, 220]) + S.dot([330, 220]) + S.flag([150, 110], '2', 'down') + S.flag([330, 50], '3', 'right') +
    S.vmark([505, 122], [505, 208], 'Vout', { dx: 22 }) + (x.extra || ''), 560, 255);
  LK.add({
    id: 'hw2-1b', topic: 'dc', symset: 'hw', src: hw(2, '1(b)', '15%'),
    title: 'g<sub>m</sub> amplifier with a feedback resistor → largest output voltage',
    params: { Vm: p(0.25, 'V', null, 0, pk([0.1, 0.25, 0.5])), Rg: p(1000, 'Ω', 'δ', 1, rR()), Rf: p(10e3, 'Ω', 'λ', 1000, pk([10e3, 12e3, 15e3, 22e3])), gm: p(2.2e-3, 'S', 'ε', 1e-6, pk([1e-3, 2.2e-3, 4.7e-3])), Ro: p(100e3, 'Ω', 'θ', 1000, pk([47e3, 100e3, 150e3])), RL: p(5600, 'Ω', 'α', 1, rR(2000, 10000)) },
    lead: 'V<sub>in</sub> = V<sub>m</sub> sin(4000πt). The diamond is a voltage-controlled current source: it carries a current g<sub>m</sub> × V<sub>gs</sub>, where V<sub>gs</sub> is the voltage at node 2. Its control terminal draws no current.',
    ask: 'Calculate the gain V<sub>out</sub>/V<sub>in</sub> and the maximum (positive) value of V<sub>out</sub>.',
    fig: (v) => F.h2b(v),
    calc: (v) => { const GL = 1 / v.Rf + 1 / v.Ro + 1 / v.RL, Kk = (1 / v.Rf - v.gm) / GL, H = Kk / (1 + v.Rg * (1 - Kk) / v.Rf); return { GL, Kk, H, Vmax: Math.abs(H) * v.Vm }; },
    answers: [{ k: 'H', label: 'V<sub>out</sub>/V<sub>in</sub>', unit: '' }, { k: 'Vmax', label: 'Maximum of V<sub>out</sub>', unit: 'V' }],
    ac: (v) => ({ w: 0, net: [['V', '1', '0', 1], ['R', '1', '2', v.Rg], ['R', '2', '3', v.Rf], ['G', '3', '0', '2', '0', v.gm], ['R', '3', '0', v.Ro], ['R', '3', '0', v.RL]], probe: (s) => ({ H: s.v('3')[0] }) }),
    hints: ['Two unknown nodes (2 and 3), so two KCL equations. Start at node 3: it gives v<sub>3</sub> as a number times v<sub>2</sub>.', 'The gain is negative. So the biggest positive output happens when the input is at its most negative.'],
    sol: (v, a) => { const mS = (g) => n4(g * 1e3);
      return step('1 · What the diamond does', D(T`V_{gs} = v_2 \qquad\qquad \text{diamond current} = g_m\,v_2 \ \text{(from node 3 down to ground)}`), 'V<sub>gs</sub> is measured from node 2 to ground, so it is just the node voltage v<sub>2</sub>. The control terminal draws no current.') +
        step('2 · KCL at node 3 (the output)', cfig({ Rf: 'a', 'gm·Vgs': 'b', Ro: 'c', RL: 'c' }, () => F.h2b(v, { noval: true })) + D(T`${ca(T`\frac{v_3 - v_2}{R_f}`)} + ${cb('g_m v_2')} + ${cc(T`\frac{v_3}{R_o} + \frac{v_3}{R_L}`)} = 0`), 'Four things leave node 3: R<sub>f</sub> (to node 2), the diamond, R<sub>o</sub> and R<sub>L</sub> (to ground). Currents leaving add to zero.') +
        step('3 · v<sub>3</sub> as a multiple of v<sub>2</sub>', D(T`v_3 = K\,v_2 \qquad K = \frac{\dfrac{1}{R_f} - g_m}{\dfrac{1}{R_f} + \dfrac{1}{R_o} + \dfrac{1}{R_L}} = \frac{${mS(1 / v.Rf)} - ${mS(v.gm)}}{${mS(a.GL)}} = ${n4(a.Kk)}`), 'Collect v<sub>3</sub> on one side and v<sub>2</sub> on the other. The numbers are in mS (1/kΩ).') +
        step('4 · KCL at node 2', D(T`\frac{v_2 - V_{in}}{R_g} + \frac{v_2 - v_3}{R_f} = 0 \;\Rightarrow\; v_2 = \frac{V_{in}}{1 + \dfrac{R_g(1 - K)}{R_f}}`), 'Only R<sub>g</sub> and R<sub>f</sub> carry current at node 2. Put v<sub>3</sub> = K v<sub>2</sub> in and solve for v<sub>2</sub>.') +
        step('5 · Gain', D(T`\frac{V_{out}}{V_{in}} = \frac{K}{1 + \dfrac{R_g(1-K)}{R_f}} = \frac{${n4(a.Kk)}}{1 + \dfrac{${n4(v.Rg)}\times${n4(1 - a.Kk)}}{${n4(v.Rf)}}} = \boxed{${n4(a.H)}}`), 'V<sub>out</sub> = v<sub>3</sub> = K v<sub>2</sub>.') +
        step('6 · Largest positive output', D(T`V_{out,max} = \left|\frac{V_{out}}{V_{in}}\right|\times V_m = ${n4(Math.abs(a.H))}\times${gt(v.Vm, 'V')} = \boxed{${st(a.Vmax, 'V')}}`), 'The gain is negative: the output is the input upside down and bigger. V<sub>out</sub> is at its most positive when the sine is at −V<sub>m</sub>.') +
        trap('There are no capacitors or inductors, so the frequency does not matter. The 4000π is only there to distract you.'); },
  });

  // ---------------------------------------------------------------- HW 2 Q1(c)  CCCS: Thevenin resistance and maximum power
  F.h2c = (v, x = {}) => w(
    (x.kill ? S.wire([[40, 70], [40, 200]], { hl: true }) : S.V([40, 70], [40, 200], { lab: 'Vin', side: 'left', val: val(x, v, 'Vin', 'V') })) + S.R([40, 70], [130, 70], { lab: 'Rs', val: val(x, v, 'Rs', 'Ω') }) +
    S.R([130, 70], [230, 70], { lab: 'Rπ', val: val(x, v, 'Rpi', 'Ω') }) + S.wire([[230, 70], [430, 70]]) + S.CS([290, 200], [290, 70], { lab: 'β·Ib' }) +
    S.R([370, 70], [370, 200], { lab: 'Ro', val: val(x, v, 'Ro', 'Ω') }) + S.wire([[40, 200], [430, 200]]) + S.gnd([165, 200]) + S.dot([290, 70]) + S.dot([370, 70]) + S.dot([290, 200]) + S.dot([370, 200]) +
    S.arrow([256, 70], 'r', sub('I', 'b'), { ty: 58 }) +
    (x.load ? S.wire([[430, 70], [500, 70]]) + S.wire([[430, 200], [500, 200]]) + S.R([500, 70], [500, 200], { lab: 'RL', val: x.RLv || '' }) : '') +
    (x.test ? S.wire([[430, 70], [500, 70]]) + S.wire([[430, 200], [500, 200]]) + S.V([500, 70], [500, 200], { lab: 'Vt' }) + S.arrow([468, 70], 'l', sub('I', 't'), { ty: 58 }) : '') +
    oc(430, 70) + oc(430, 200) + S.text([430, 56], 'A', { cls: 'sl b' }) + S.text([430, 222], 'B', { cls: 'sl b' }) + (x.extra || ''), x.load || x.test ? 560 : 490, 245);
  LK.add({
    id: 'hw2-1c', topic: 'dc', symset: 'hw', src: hw(2, '1(c)', '15%'),
    title: 'Thévenin resistance with a current-controlled source → load for maximum power',
    params: { Vin: p(1, 'V'), Rs: p(100, 'Ω', 'δ', 1, pk([50, 100, 220])), Rpi: p(10e3, 'Ω', 'ε', 1000, pk([5e3, 10e3, 15e3])), beta: p(199, '', 'θ', 1, pk([99, 149, 199])), Ro: p(100e3, 'Ω', 'η', 1000, pk([47e3, 100e3, 220e3])) },
    lead: 'The diamond is a current-controlled current source. It carries β times the current I<sub>b</sub> that flows in R<sub>π</sub>.',
    ask: 'Calculate the Thévenin equivalent resistance of the network to the left of nodes A and B. Hence calculate the value of a load R<sub>L</sub> (connected from A to B) in which maximum power is dissipated.',
    fig: (v) => F.h2c(v),
    calc: (v) => { const Rb = v.Rs + v.Rpi, Rth = 1 / (1 / v.Ro + (1 + v.beta) / Rb); return { Rb, Rx: Rb / (1 + v.beta), Rth, RLm: Rth, Vth: (1 + v.beta) * v.Ro * v.Vin / (Rb + (1 + v.beta) * v.Ro) }; },
    answers: [{ k: 'Rth', label: 'R<sub>th</sub>', unit: 'Ω' }, { k: 'RLm', label: 'R<sub>L</sub> for maximum power', unit: 'Ω' }],
    ac: (v) => ({ w: 0, net: [['I', '0', 'A', 1], ['R', 'A', '0', v.Ro], ['R', '2', 'A', v.Rpi], ['R', '2', '0', v.Rs], ['FR', '0', 'A', '2', 'A', v.Rpi, v.beta]], probe: (s) => ({ Rth: s.v('A')[0] }) }),
    hints: ['You cannot switch off a diamond source. Switch off only V<sub>in</sub>, then push a test voltage onto A–B and find the current it supplies.', 'With V<sub>in</sub> replaced by a wire, I<sub>b</sub> = −V<sub>t</sub>/(R<sub>s</sub> + R<sub>π</sub>).'],
    sol: (v, a) => step('1 · The method when there is a diamond', D(T`R_{th} = \frac{V_t}{I_t}`), 'A diamond source cannot be switched off: it depends on I<sub>b</sub>. So switch off only the ordinary source (V<sub>in</sub> becomes a wire), put a test voltage V<sub>t</sub> on A–B, and find the current I<sub>t</sub> it has to supply.') +
      step('2 · I<sub>b</sub> in terms of V<sub>t</sub>', F.h2c(v, { noval: true, kill: true, test: true }) + D(T`I_b = -\frac{V_t}{R_s + R_\pi}`), 'With V<sub>in</sub> a wire, R<sub>s</sub> and R<sub>π</sub> are in series between A and ground. The test voltage drives current through them from A back towards ground. That is against the I<sub>b</sub> arrow, so I<sub>b</sub> is negative.') +
      step('3 · KCL at node A', cfig({ Ro: 'a', Rs: 'b', 'Rπ': 'b', 'β·Ib': 'c' }, () => F.h2c(v, { noval: true, kill: true, test: true })) + D(T`I_t = ${ca(T`\frac{V_t}{R_o}`)} ${cb('-\\,I_b')} ${cc('-\\,\\beta I_b')} = \frac{V_t}{R_o} + \frac{(1+\beta)\,V_t}{R_s + R_\pi}`), 'I<sub>t</sub> flows into A. It leaves through R<sub>o</sub>. I<sub>b</sub> and βI<sub>b</sub> both arrive at A, so they count as minus. Then put in I<sub>b</sub> from step 2.') +
      step('4 · R<sub>th</sub>', D(T`R_{th} = \frac{V_t}{I_t} = R_o \parallel \frac{R_s + R_\pi}{1 + \beta} = ${n4(v.Ro)} \parallel \frac{${n4(a.Rb)}}{${n4(1 + v.beta)}} = ${n4(v.Ro)} \parallel ${n4(a.Rx)} = \boxed{${st(a.Rth, 'Ω')}}`), 'Two terms added in I<sub>t</sub> means two resistances in parallel.') +
      step('5 · Load for maximum power', D(T`R_L = R_{th} = \boxed{${st(a.RLm, 'Ω')}}`), 'A resistive source delivers the most power when the load equals its Thévenin resistance.') +
      tip('The diamond makes the input branch carry (1 + β) times its own current. So from the output, R<sub>s</sub> + R<sub>π</sub> looks (1 + β) times <b>smaller</b>: about ' + U.si(a.Rx, 'Ω') + ' instead of ' + U.si(a.Rb, 'Ω') + '. AUT25 Q1(b) used the same test-source method.'),
  });

  // ---------------------------------------------------------------- HW 2 Q1(d)  RC with a switch
  F.h2d = (v, x = {}) => w(
    S.V([40, 60], [40, 190], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.wire([[40, 60], [80, 60]]) + S.SW([80, 60], [160, 60], { lab: 'S1', closed: x.closed }) +
    S.R([160, 60], [290, 60], { lab: 'R', val: val(x, v, 'R', 'Ω') }) + S.C([290, 60], [290, 190], { lab: 'C', side: 'left', val: val(x, v, 'C', 'F') }) + S.wire([[40, 190], [290, 190]]) + S.gnd([165, 190]) +
    S.vmark([318, 82], [318, 168], 'Vc', { dx: 16 }) + (x.extra || ''), 370, 235);
  LK.add({
    id: 'hw2-1d', topic: 'trans', symset: 'hw', src: hw(2, '1(d)', '15%'),
    title: 'Switch closes onto a charged capacitor',
    params: { Vs: p(5, 'V', null, 0, pk([3, 5, 6])), V0: p(9, 'V', null, 0, pk([9, 12])), R: p(1000, 'Ω', 'θ', 1, rR(1000, 4700)), C: p(220e-9, 'F', 'λ', 1e-9, pk([100e-9, 220e-9, 330e-9])), t: p(250e-6, 's', null, 0, pk([100e-6, 250e-6, 500e-6])) },
    ask: 'Before time t = 0 the switch S<sub>1</sub> is open and the capacitor voltage is V<sub>c</sub> = V<sub>0</sub>. The switch is closed at t = 0. Calculate V<sub>c</sub> at time t.',
    fig: (v) => F.h2d(v),
    calc: (v) => { const tau = v.R * v.C; return { tau, ex: Math.exp(-v.t / tau), Vc: v.Vs + (v.V0 - v.Vs) * Math.exp(-v.t / tau) }; },
    answers: [{ k: 'Vc', label: 'V<sub>c</sub>(t)', unit: 'V' }],
    tran: (v) => ({ net: [['V', '1', '0', (tt) => (tt < 0 ? v.V0 : v.Vs)], ['R', '1', '2', v.R], ['C', '2', '0', v.C]], t0: -12 * v.R * v.C, t1: v.t, steps: 40000, probe: (r) => ({ Vc: r.end('2') }) }),
    hints: ['Three numbers: where it starts (V<sub>0</sub>), where it ends up (V<sub>s</sub>), and τ = RC.', 'x(t) = x<sub>∞</sub> + (x<sub>0</sub> − x<sub>∞</sub>)e<sup>−t/τ</sup>.'],
    sol: (v, a) => step('1 · Start value', D(T`V_c(0) = V_0 = ${gt(v.V0, 'V')}`), 'A capacitor voltage cannot jump. Just after the switch closes it is still what it was just before.') +
      step('2 · Final value', F.h2d(v, { noval: true, closed: true }) + D(T`V_c(\infty) = V_s = ${gt(v.Vs, 'V')}`), 'After a long time the capacitor is a gap. No current flows, so R drops nothing and the capacitor sits at the source voltage.') +
      step('3 · Time constant', D(T`\tau = RC = ${n4(v.R)}\times${gt(v.C, 'F')} = ${st(a.tau, 's', 4)}`), 'With the source replaced by a wire, the capacitor sees only R.') +
      step('4 · The formula', D(T`V_c(t) = V_c(\infty) + \big(V_c(0) - V_c(\infty)\big)\,e^{-t/\tau}`) + D(T`V_c = ${gt(v.Vs, 'V')} + (${gt(v.V0, 'V')} - ${gt(v.Vs, 'V')})\,e^{-${n4(v.t * 1e6)}/${n4(a.tau * 1e6)}} = ${n4(v.Vs)} + ${n4(v.V0 - v.Vs)}\times${n4(a.ex)} = \boxed{${st(a.Vc, 'V')}}`), 'Final value, plus the gap between start and final, shrinking as e<sup>−t/τ</sup>. Both times in the exponent are in µs.') +
      tip('Check: the answer must lie between the start (' + U.given(v.V0, 'V') + ') and the final value (' + U.given(v.Vs, 'V') + '). Here the capacitor starts above the source, so it discharges down towards it.'),
  });

  // ---------------------------------------------------------------- HW 2 Q2  op-amp current source (Howland)
  F.h2q = (v, x = {}) => w(
    S.gnd([70, 50]) + S.R([70, 50], [190, 50], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.R([190, 50], [310, 50], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.wire([[310, 50], [310, 110]]) + S.wire([[190, 50], [190, 96], [220, 96]]) +
    S.opamp([220, 110]) + S.wire([[280, 110], [310, 110]]) + S.R([310, 110], [310, 200], { lab: 'R4', val: x.r4q ? '?' : val(x, v, 'R4', 'Ω') }) + S.wire([[220, 124], [190, 124], [190, 200]]) +
    S.V([40, 200], [40, 290], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.wire([[40, 200], [70, 200]]) + S.R([70, 200], [190, 200], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.wire([[190, 200], [400, 200]]) +
    S.R([400, 200], [400, 290], { lab: 'RL', val: val(x, v, 'RL', 'Ω') }) + S.wire([[40, 290], [400, 290]]) + S.gnd([220, 290]) + S.dot([190, 50]) + S.dot([310, 110]) + S.dot([190, 200]) + S.dot([310, 200]) +
    S.flag([70, 200], '1', 'up') + S.flag([190, 200], '2', 'down') + S.flag([190, 50], '3', 'up') + S.flag([310, 110], '4', 'right') + S.arrow([400, 216], 'd', 'I(RL)', { tx: 390, ty: 221, anchor: 'end' }) + (x.extra || ''), 470, 325);
  LK.add({
    id: 'hw2-q2', topic: 'opamp', symset: 'hw', src: hw(2, '2', '40 marks'),
    title: 'Op-amp current source',
    params: { R1: p(10e3, 'Ω', 'θ', 1000, pk([11e3, 13e3, 17e3])), R2: p(10e3, 'Ω', 'ε', 1000, pk([10e3, 12e3, 14e3])), R3: p(12e3, 'Ω', 'γ', 1000, pk([12e3, 15e3, 18e3])), R4: p(12e3, 'Ω', 'λ', 1000, pk([12e3, 16e3, 20e3])), RL: p(1000, 'Ω', 'δ', 1, rR(470, 2200)), Vs: p(10, 'V', 'α', 1, pk([5, 10, 12])) },
    lead: 'Starting with Kirchhoff\'s Current Law at node 2, the current in R<sub>L</sub> can be written as I(R<sub>L</sub>) = (1/R<sub>1</sub>)V<sub>s</sub> + (1/R<sub>0</sub>)e<sub>2</sub>, where e<sub>2</sub> is the voltage at node 2.',
    ask: '(a) Express R<sub>0</sub> as a function of R<sub>1</sub>, R<sub>2</sub>, R<sub>3</sub> and R<sub>4</sub>. Then calculate (b) R<sub>0</sub>, (c) the current I(R<sub>L</sub>), (d) the node voltage e<sub>2</sub>, and (e) the node voltage e<sub>4</sub>.',
    fig: (v) => F.h2q(v),
    calc: (v) => { const den = v.R1 * v.R3 - v.R2 * v.R4, G0 = den / (v.R1 * v.R2 * v.R4), R0 = den === 0 ? Infinity : 1 / G0, I = (v.Vs / v.R1) / (1 - v.RL * G0), e2 = I * v.RL; return { den, G0, R0, I, e2, e4: e2 * (1 + v.R3 / v.R2) }; },
    answers: [{ k: 'R0', label: 'R<sub>0</sub>', unit: 'Ω', inf: true }, { k: 'I', label: 'I(R<sub>L</sub>)', unit: 'A' }, { k: 'e2', label: 'e<sub>2</sub>', unit: 'V' }, { k: 'e4', label: 'e<sub>4</sub>', unit: 'V' }],
    ac: (v) => ({ w: 0, net: [['V', '1', '0', v.Vs], ['R', '1', '2', v.R1], ['R', '2', '0', v.RL], ['R', '4', '2', v.R4], ['R', '3', '0', v.R2], ['R', '3', '4', v.R3], ['OP', '2', '3', '4']], probe: (s) => ({ I: s.v('2')[0] / v.RL, e2: s.v('2')[0], e4: s.v('4')[0] }) }),
    hints: ['Op-amp rule 2: the − input (node 3) is at the same voltage as the + input (node 2).', 'R<sub>2</sub> and R<sub>3</sub> make a divider from node 4 down to node 3. That links e<sub>4</sub> to e<sub>2</sub>.'],
    sol: (v, a) => { const k = (r) => n4(r / 1e3), inf = !isFinite(a.R0);
      return step('1 · Op-amp rules', D(T`e_3 = e_2`), 'No current flows into either input, and feedback makes the two inputs equal. Node 3 is the − input and node 2 is the + input.') +
        step('2 · Link e<sub>4</sub> to e<sub>2</sub>', D(T`e_3 = e_4\,\frac{R_2}{R_2 + R_3} = e_2 \;\Rightarrow\; e_4 = e_2\Big(1 + \frac{R_3}{R_2}\Big) \;\Rightarrow\; e_4 - e_2 = e_2\,\frac{R_3}{R_2}`), 'No current goes into the − input, so R<sub>3</sub> and R<sub>2</sub> are a plain divider from node 4 to ground.') +
        step('3 · KCL at node 2', cfig({ R1: 'a', R4: 'b', RL: 'c' }, () => F.h2q(v, { noval: true })) + D(T`${ca(T`\frac{V_s - e_2}{R_1}`)} + ${cb(T`\frac{e_4 - e_2}{R_4}`)} = ${cc('I(R_L)')}`), 'Current arrives at node 2 through R<sub>1</sub> (from V<sub>s</sub>) and through R<sub>4</sub> (from node 4). It leaves through R<sub>L</sub>. Nothing goes into the op-amp.') +
        step('4 · (a) Match it to the given form', D(T`I(R_L) = \frac{V_s}{R_1} + e_2\Big(\frac{R_3}{R_2R_4} - \frac{1}{R_1}\Big) \;\Rightarrow\; \frac{1}{R_0} = \frac{R_3}{R_2R_4} - \frac{1}{R_1}`) + D(T`\boxed{R_0 = \frac{R_1R_2R_4}{R_1R_3 - R_2R_4}}`), 'Put in e<sub>4</sub> − e<sub>2</sub> from step 2 and collect the e<sub>2</sub> terms. Whatever multiplies e<sub>2</sub> is 1/R<sub>0</sub>.') +
        step('5 · (b) Number for R<sub>0</sub>', D(T`R_0 = \frac{${k(v.R1)}\times${k(v.R2)}\times${k(v.R4)}}{${k(v.R1)}\times${k(v.R3)} - ${k(v.R2)}\times${k(v.R4)}}\ \mathrm{k}\Omega = \frac{${n4(v.R1 * v.R2 * v.R4 / 1e9)}}{${n4(a.den / 1e6)}}\ \mathrm{k}\Omega = \boxed{${st(a.R0, 'Ω')}}`), 'Work in kΩ.' + (inf ? ' Here R<sub>1</sub>R<sub>3</sub> = R<sub>2</sub>R<sub>4</sub> exactly, so the bottom is zero: R<sub>0</sub> is infinite and the e<sub>2</sub> term disappears.' : a.R0 < 0 ? ' A negative R<sub>0</sub> is fine. It is only a number in a formula, not a real resistor.' : '')) +
        step('6 · (c) The current', D(T`e_2 = I(R_L)\,R_L \;\Rightarrow\; I(R_L) = \frac{V_s/R_1}{1 - R_L/R_0} = \frac{${st(v.Vs / v.R1, 'A', 4)}}{1 - ${inf ? '0' : n4(v.RL * a.G0)}} = \boxed{${st(a.I, 'A')}}`), 'e<sub>2</sub> is also the voltage across R<sub>L</sub>. Put e<sub>2</sub> = I(R<sub>L</sub>) R<sub>L</sub> into the formula from step 4 and solve for the current.') +
        step('7 · (d) and (e) The node voltages', D(T`e_2 = I(R_L)\,R_L = ${st(a.I, 'A', 4)}\times${n4(v.RL)} = \boxed{${st(a.e2, 'V')}}`) + D(T`e_4 = e_2\Big(1 + \frac{R_3}{R_2}\Big) = ${st(a.e2, 'V', 4)}\times\Big(1 + \frac{${k(v.R3)}}{${k(v.R2)}}\Big) = \boxed{${st(a.e4, 'V')}}`), 'Ohm\'s law on R<sub>L</sub>, then the link from step 2.') +
        tip('When R<sub>1</sub>R<sub>3</sub> = R<sub>2</sub>R<sub>4</sub>, 1/R<sub>0</sub> = 0 and I(R<sub>L</sub>) = V<sub>s</sub>/R<sub>1</sub> whatever the load is. That is why it is called a current source. The bigger |R<sub>0</sub>| is compared with R<sub>L</sub>, the closer it gets.'); },
  });
  B.hwF = Object.assign(B.hwF || {}, F);   // the homework figures, reused by the exam-style twins in t9_hwx.js
})(typeof window !== 'undefined' ? window : globalThis);
