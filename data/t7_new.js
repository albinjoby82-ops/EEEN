// NEW exam-style questions: written to fill question types that have fewer than three past-paper questions.
// Two kinds: the SAME circuit asking for something else (what every resit paper does),
// and a CHANGED circuit that needs the same method (what a new autumn paper does).
// Every answer is checked against the circuit simulator in tests/verify.mjs, like the past-paper questions.
(function (G) {
  const { S, U, B, LK } = G;
  const { D, step, trap, tip, w, p, rR, pk, T, st, gt, par } = B;
  const { cfig, CH, ca, cb, cc } = B; // colour-coded solution figures: see data/base.js
  const Z = U.Z, TAU = 2 * Math.PI, E = Math.exp, deg = (r) => r * 180 / Math.PI, dB = (x) => 20 * Math.log10(x);
  const val = (x, v, k, u) => (x && x.noval ? '' : U.given(v[k], u));
  const sub = (a, b) => `${a}<tspan class="ssub" dy="4">${b}</tspan><tspan dy="-4"></tspan>`;
  // kind: 'same circuit' | 'changed circuit'.  base: the past-paper question it grew from.
  const src = (kind, base, marks = '20%') => { const b = LK.byId[base].src; return { type: 'new', q: kind, label: `New question · ${kind === 'same circuit' ? 'same circuit as ' + b.label.replace(' · ', ' ') + ', asks something else' : 'changed circuit, same method as ' + b.label.replace(' · ', ' ')}`, marks, baseId: kind === 'same circuit' ? base : undefined }; };
  const F = {};

  // ================================================================ 1 · DC
  // ---- Thévenin of a divider feeding a load (changed circuit)
  // x.short: draw Vs as a wire (source switched off). Pass a colour to draw that wire as part of a coloured branch.
  F.thev = (v, x = {}) => w(
    (x.short ? S.wire([[40, 60], [40, 190]], { c: x.short === true ? null : x.short }) : S.V([40, 60], [40, 190], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') })) + S.R([40, 60], [150, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.R([150, 60], [150, 190], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.R([150, 60], [270, 60], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.wire([[40, 190], [270, 190]]) + S.gnd([95, 190]) + S.dot([150, 60]) + S.dot([150, 190]) +
    (x.open ? '' : S.wire([[270, 60], [345, 60]]) + S.wire([[270, 190], [345, 190]]) + S.R([345, 60], [345, 190], { lab: 'RL', val: val(x, v, 'RL', 'Ω'), hl: x.hl })) +
    `<circle cx="270" cy="60" r="4" fill="var(--bg-card)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="270" cy="190" r="4" fill="var(--bg-card)" stroke="var(--ink)" stroke-width="1.6"/>` +
    S.text([270, 46], 'A', { cls: 'sl b' }) + S.text([270, 212], 'B', { cls: 'sl b' }) + (x.extra || ''), 400, 235);
  LK.add({
    id: 'new-dc-thev', topic: 'dc', src: src('changed circuit', 'aut25-1a'),
    title: 'Thévenin equivalent of a divider, then the load current',
    params: { Vs: p(12, 'V', null, 0, pk([6, 9, 12, 15])), R1: p(1000, 'Ω', null, 0, rR()), R2: p(2200, 'Ω', null, 0, rR()), R3: p(470, 'Ω', null, 0, rR(300, 3000)), RL: p(1000, 'Ω', null, 0, rR()) },
    ask: '(a) Find the Thévenin equivalent (V<sub>th</sub> and R<sub>th</sub>) of the circuit to the left of A and B. (b) Hence calculate the current through R<sub>L</sub>.',
    fig: (v) => F.thev(v),
    calc: (v) => { const Vth = v.Vs * v.R2 / (v.R1 + v.R2), Rp = par(v.R1, v.R2), Rth = v.R3 + Rp; return { Vth, Rp, Rth, IL: Vth / (Rth + v.RL) }; },
    answers: [{ k: 'Vth', label: 'V<sub>th</sub>', unit: 'V' }, { k: 'Rth', label: 'R<sub>th</sub>', unit: 'Ω' }, { k: 'IL', label: 'I(R<sub>L</sub>)', unit: 'A' }],
    net: (v) => [['V', 's', '0', v.Vs], ['R', 's', 'x', v.R1], ['R', 'x', '0', v.R2], ['R', 'x', 'A', v.R3], ['R', 'A', '0', v.RL]],
    probe: (m, v) => ({ IL: m.v('A') / v.RL }),
    chk: (v, a) => [['Vth open circuit', U.mna([['V', 's', '0', v.Vs], ['R', 's', 'x', v.R1], ['R', 'x', '0', v.R2], ['R', 'x', 'A', v.R3], ['R', 'A', '0', 1e13]]).v('A'), a.Vth],
      ['Rth test current', U.mna([['R', 'x', '0', v.R1], ['R', 'x', '0', v.R2], ['R', 'x', 'A', v.R3], ['I', '0', 'A', 1]]).v('A'), a.Rth]],
    hints: ['Lift R<sub>L</sub> out first. Everything is measured at the empty terminals.', 'With nothing on A–B, no current flows in R<sub>3</sub>. So it drops no voltage.'],
    sol: (v, a) => step('1 · Lift out the load', F.thev(v, { open: true, noval: true }), 'Thévenin is always found with the load removed. A and B are left open.') +
      step('2 · V<sub>th</sub> = open-circuit voltage: read the divider',
        `<p>R<sub>3</sub> carries no current, so it stays black. Look at the coloured loop: V<sub>th</sub> is the voltage on R<sub>2</sub>.</p>` +
        cfig({ Vs: 'a', R1: 'a', R2: 'b' }, () => F.thev(v, { open: true, noval: true,
          extra: S.text([210, 84], 'I = 0', { cls: 'sl cur' }) + S.vmark([298, 80], [298, 170], sub('V', 'th')) })) +
        D(T`V_{th} = ${ca('V_s')}\,\frac{${cb('R_2')}}{${ca('R_1')} + ${cb('R_2')}}`) +
        D(T`V_{th} = ${gt(v.Vs, 'V')}\times\frac{${U.num(v.R2, 4)}}{${U.num(v.R1, 4)} + ${U.num(v.R2, 4)}} = \boxed{${st(a.Vth, 'V')}}`),
        'Nothing is connected to A, so no current flows in R<sub>3</sub> and it drops nothing. A sits at the divider voltage between R<sub>1</sub> and R<sub>2</sub>.') +
      step('3 · R<sub>th</sub>: short the source, look in from A–B',
        `<p>Walk in from A. First R<sub>3</sub>. Then the pair R<sub>1</sub> and R<sub>2</sub>, side by side.</p>` +
        cfig({ R3: 'a', R1: 'b', R2: 'b' }, () => F.thev(v, { open: true, noval: true, short: CH.b,
          extra: S.text([30, 124], sub('V', 's'), { anchor: 'end' }) + S.text([30, 142], '→ wire', { anchor: 'end' }) + S.arrow([292, 125], 'l', sub('R', 'th'), { tx: 304, ty: 130, anchor: 'start' }) })) +
        D(T`R_{th} = ${ca('R_3')} + ${cb(T`(R_1 \parallel R_2)`)}`) +
        D(T`R_{th} = ${U.num(v.R3, 4)} + \frac{${U.num(v.R1, 4)}\times${U.num(v.R2, 4)}}{${U.num(v.R1, 4)} + ${U.num(v.R2, 4)}} = ${U.num(v.R3, 4)} + ${U.num(a.Rp, 4)} = \boxed{${st(a.Rth, 'Ω')}}`),
        'With V<sub>s</sub> replaced by a wire, R<sub>1</sub> and R<sub>2</sub> both run from the middle node to ground: parallel. R<sub>3</sub> is in series with that pair.') +
      step('4 · Put the load back', D(T`I(R_L) = \frac{V_{th}}{R_{th} + R_L} = \frac{${st(a.Vth, 'V', 4)}}{${U.num(a.Rth, 4)} + ${U.num(v.RL, 4)}} = \boxed{${st(a.IL, 'A')}}`), 'The whole left side is now one source and one resistor in series with R<sub>L</sub>.') +
      tip('Same four moves as the AUT25 bridge: lift out, V<sub>th</sub>, R<sub>th</sub>, put back. Only the drawing changed.'),
  });

  // ---- two unknown nodes, two sources (changed circuit)
  // x.noI: leave out the I(R3) arrow (the KCL figures in the solution draw their own branch arrows)
  F.two = (v, x = {}) => w(
    S.V([40, 60], [40, 190], { lab: 'Va', side: 'left', val: val(x, v, 'Va', 'V') }) + S.R([40, 60], [150, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([150, 60], [150, 190], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) +
    S.R([150, 60], [270, 60], { lab: 'R3', val: val(x, v, 'R3', 'Ω'), hl: x.hl }) + S.R([270, 60], [270, 190], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) + S.R([270, 60], [380, 60], { lab: 'R5', val: val(x, v, 'R5', 'Ω') }) +
    S.V([380, 60], [380, 190], { lab: 'Vb', val: val(x, v, 'Vb', 'V') }) + S.wire([[40, 190], [380, 190]]) + S.gnd([210, 190]) + S.dot([150, 60]) + S.dot([270, 60]) + S.dot([150, 190]) + S.dot([270, 190]) +
    S.flag([150, 60], '1', 'up') + S.flag([270, 60], '2', 'up') + (x.noI ? '' : S.arrow([183, 60], 'r', 'I(R3)', { ty: 84, tx: 196 })) + (x.extra || ''), 440, 235);
  LK.add({
    id: 'new-dc-two', topic: 'dc', src: src('changed circuit', 'aut23-1b'),
    title: 'Two unknown nodes between two sources → current through R₃',
    params: { Va: p(10, 'V', null, 0, pk([6, 9, 10, 12])), Vb: p(4, 'V', null, 0, pk([2, 3, 4, 5])), R1: p(1000, 'Ω', null, 0, rR()), R2: p(2200, 'Ω', null, 0, rR()), R3: p(1000, 'Ω', null, 0, rR()), R4: p(4700, 'Ω', null, 0, rR()), R5: p(2200, 'Ω', null, 0, rR()) },
    ask: 'Calculate the node voltages e<sub>1</sub> and e<sub>2</sub>. Hence calculate the current flowing from node 1 to node 2 through R<sub>3</sub>.',
    fig: (v) => F.two(v),
    calc: (v) => { const g3 = 1 / v.R3, G11 = 1 / v.R1 + 1 / v.R2 + g3, G22 = g3 + 1 / v.R4 + 1 / v.R5, I1 = v.Va / v.R1, I2 = v.Vb / v.R5, det = G11 * G22 - g3 * g3;
      const e1 = (I1 * G22 + g3 * I2) / det, e2 = (G11 * I2 + g3 * I1) / det; return { g3, G11, G22, I1, I2, det, e1, e2, i3: (e1 - e2) / v.R3 }; },
    answers: [{ k: 'e1', label: 'e<sub>1</sub>', unit: 'V' }, { k: 'e2', label: 'e<sub>2</sub>', unit: 'V' }, { k: 'i3', label: 'I(R<sub>3</sub>)', unit: 'A' }],
    net: (v) => [['V', 'a', '0', v.Va], ['R', 'a', '1', v.R1], ['R', '1', '0', v.R2], ['R', '1', '2', v.R3], ['R', '2', '0', v.R4], ['R', '2', 'b', v.R5], ['V', 'b', '0', v.Vb]],
    probe: (m, v) => ({ e1: m.v('1'), e2: m.v('2'), i3: (m.v('1') - m.v('2')) / v.R3 }),
    hints: ['Two unknown nodes, so two KCL equations. The sources pin the outer ends at V<sub>a</sub> and V<sub>b</sub>.', 'Work in kΩ and mA. Then solve the pair.'],
    sol: (v, a) => { const m = (x) => U.num(x * 1e3, 4);
      // black bubbles on the two unknown nodes, the same place in all three figures (call it inside cfig so they come out black)
      const nodes = () => S.nodeV([150, 60], 'e₁', { dx: -32, dy: 30 }) + S.nodeV([270, 60], 'e₂', { dx: 32, dy: 30 });
      return step('1 · KCL at node 1: one term per branch',
        `<p>Each coloured branch leaving node 1 gives one term: (e<sub>1</sub> − far end) ÷ R.</p>` +
        cfig({ Va: 'a', R1: 'a', R2: 'b', R3: 'c' }, () => F.two(v, { noval: true, noI: true,
          extra: S.arrow([128, 60], 'l', '', { c: CH.a }) + S.arrow([150, 84], 'd', '', { c: CH.b }) + S.arrow([172, 60], 'r', '', { c: CH.c }) + nodes() })) +
        D(T`${ca(T`\frac{e_1 - V_a}{R_1}`)} + ${cb(T`\frac{e_1}{R_2}`)} + ${cc(T`\frac{e_1 - e_2}{R_3}`)} = 0`),
        'Three resistors leave node 1: to V<sub>a</sub>, to ground, and across to node 2. Currents leaving add to zero.') +
        step('2 · KCL at node 2: one term per branch',
          `<p>Now stand on node 2. The colours start again: one term per branch leaving it.</p>` +
          cfig({ R3: 'a', R4: 'b', R5: 'c', Vb: 'c' }, () => F.two(v, { noval: true, noI: true,
            extra: S.arrow([248, 60], 'l', '', { c: CH.a }) + S.arrow([270, 84], 'd', '', { c: CH.b }) + S.arrow([292, 60], 'r', '', { c: CH.c }) + nodes() })) +
          D(T`${ca(T`\frac{e_2 - e_1}{R_3}`)} + ${cb(T`\frac{e_2}{R_4}`)} + ${cc(T`\frac{e_2 - V_b}{R_5}`)} = 0`),
          'Same rule at node 2: to node 1, to ground, to V<sub>b</sub>.') +
        step('3 · Tidy into two equations (mS and mA)', D(T`\left(\tfrac{1}{R_1}+\tfrac{1}{R_2}+\tfrac{1}{R_3}\right)e_1 - \tfrac{1}{R_3}e_2 = \tfrac{V_a}{R_1} \;\Rightarrow\; ${m(a.G11)}\,e_1 - ${m(a.g3)}\,e_2 = ${m(a.I1)}`) + D(T`-\tfrac{1}{R_3}e_1 + \left(\tfrac{1}{R_3}+\tfrac{1}{R_4}+\tfrac{1}{R_5}\right)e_2 = \tfrac{V_b}{R_5} \;\Rightarrow\; -${m(a.g3)}\,e_1 + ${m(a.G22)}\,e_2 = ${m(a.I2)}`), 'Collect e<sub>1</sub> and e<sub>2</sub> on the left, the sources on the right. Using 1/kΩ = mS keeps every number near 1.') +
        step('4 · Solve the pair (Cramer\'s rule)', D(T`\Delta = ${m(a.G11)}\times${m(a.G22)} - ${m(a.g3)}^2 = ${U.num(a.det * 1e6, 4)}`) + D(T`e_1 = \frac{${m(a.I1)}\times${m(a.G22)} + ${m(a.g3)}\times${m(a.I2)}}{\Delta} = \boxed{${st(a.e1, 'V')}}`) + D(T`e_2 = \frac{${m(a.G11)}\times${m(a.I2)} + ${m(a.g3)}\times${m(a.I1)}}{\Delta} = \boxed{${st(a.e2, 'V')}}`), 'Or type the two equations into the calculator\'s equation mode.') +
        step('5 · Current through R<sub>3</sub>: Ohm\'s law on one resistor',
          `<p>The arrow runs from node 1 (at e<sub>1</sub>) to node 2 (at e<sub>2</sub>).</p>` +
          cfig({ R3: 'a' }, () => F.two(v, { noval: true, noI: true, extra: S.arrow([172, 60], 'r', 'I(R3)', { ty: 84, tx: 196, c: CH.a }) + nodes() })) +
          D(T`I(R_3) = ${ca(T`\frac{e_1 - e_2}{R_3}`)}`) +
          D(T`I(R_3) = \frac{${st(a.e1, 'V', 4)} - ${st(a.e2, 'V', 4)}}{${U.num(v.R3, 4)}} = \boxed{${st(a.i3, 'A')}}`),
          'Ohm\'s law across R<sub>3</sub>, in the direction asked: node 1 to node 2.' + (a.i3 < 0 ? ' Negative means it really flows from node 2 to node 1.' : '')) +
        tip('The R–2R ladder on AUT23 is this exact method. Two unknown nodes always means two KCL equations.'); },
  });

  // ---- supernode circuit asking for a current (same circuit as AUT21 Q1(b))
  LK.add({
    id: 'new-dc-super', topic: 'dc', src: src('same circuit', 'aut21-1b'),
    title: 'Floating source → current through R₅',
    params: { V1: p(6, 'V', null, 0, () => U.R.volt(2, 9)), R2: p(1000, 'Ω', null, 0, rR()), R3: p(2200, 'Ω', null, 0, rR()), V4: p(2, 'V', null, 0, () => U.R.volt(1, 5)), R5: p(4700, 'Ω', null, 0, rR()) },
    ask: 'Calculate the current flowing from node 3 to ground through R<sub>5</sub>.',
    fig: (v) => LK.dcFigs.ladder3(v),
    calc: (v) => { const e2 = (v.V1 / v.R2 + v.V4 / v.R5) / (1 / v.R2 + 1 / v.R3 + 1 / v.R5), e3 = e2 - v.V4; return { e2, e3, i5: e3 / v.R5 }; },
    answers: [{ k: 'i5', label: 'I(R<sub>5</sub>)', unit: 'A' }],
    net: (v) => [['V', '1', '0', v.V1], ['R', '1', '2', v.R2], ['R', '2', '0', v.R3], ['V', '2', '3', v.V4], ['R', '3', '0', v.R5]],
    probe: (m, v) => ({ i5: m.v('3') / v.R5 }),
    hints: ['The current in R<sub>5</sub> needs e<sub>3</sub>. V<sub>4</sub> ties it to e<sub>2</sub>: e<sub>3</sub> = e<sub>2</sub> − V<sub>4</sub>.', 'One KCL equation for the bubble around V<sub>4</sub> gives e<sub>2</sub>.'],
    sol: (v, a) => step('1 · What do the sources fix?', D(T`e_1 = V_1 = ${gt(v.V1, 'V')}, \qquad e_3 = e_2 - V_4`), 'V<sub>1</sub> goes to ground, so it pins node 1. V<sub>4</sub> floats between nodes 2 and 3 (+ on node 2): it pins the gap between them. One unknown is left: e<sub>2</sub>.') +
      step('2 · KCL out of the supernode: one term per branch',
        `<p>Each coloured branch leaving the supernode gives one term. V<sub>4</sub> is inside it, so it stays black.</p>` +
        cfig({ V1: 'a', R2: 'a', R3: 'b', R5: 'c' }, () => LK.dcFigs.ladder3(v, { noval: true,
          extra: S.arrow([136, 60], 'l', '', { c: CH.a }) + S.arrow([160, 84], 'd', '', { c: CH.b }) + S.arrow([280, 84], 'd', '', { c: CH.c }) +
            S.nodeV([160, 60], 'e₂', { dx: -32, dy: 30 }) + S.nodeV([280, 60], 'e₂ − V₄', { dx: -50, dy: 34 }) })) +
        D(T`${ca(T`\frac{e_2 - V_1}{R_2}`)} + ${cb(T`\frac{e_2}{R_3}`)} + ${cc(T`\frac{e_2 - V_4}{R_5}`)} = 0`), 'Draw a bubble round V<sub>4</sub> and its two nodes. Three resistors leave the bubble: R<sub>2</sub> and R<sub>3</sub> from node 2, R<sub>5</sub> from node 3 (which sits at e<sub>2</sub> − V<sub>4</sub>).') +
      step('3 · Solve for e<sub>2</sub>', D(T`e_2 = \frac{\dfrac{V_1}{R_2} + \dfrac{V_4}{R_5}}{\dfrac{1}{R_2}+\dfrac{1}{R_3}+\dfrac{1}{R_5}} = ${st(a.e2, 'V', 4)}`), 'Collect the e<sub>2</sub> terms.') +
      step('4 · Node 3, then the current', D(T`e_3 = e_2 - V_4 = ${st(a.e2, 'V', 4)} - ${gt(v.V4, 'V')} = ${st(a.e3, 'V', 4)}`) + D(T`I(R_5) = \frac{e_3}{R_5} = \frac{${st(a.e3, 'V', 4)}}{${U.num(v.R5, 4)}} = \boxed{${st(a.i5, 'A')}}`), 'R<sub>5</sub> runs from node 3 to ground, so Ohm\'s law on e<sub>3</sub> gives its current.' + (a.i5 < 0 ? ' Negative: node 3 is below ground, so the current really flows up from ground.' : '')) +
      tip('AUT21 asked for e<sub>2</sub> and SPR22 asked for e<sub>3</sub> on this circuit. A resit can ask for any current too. It is always the same supernode equation first.'),
  });

  // ---- supernode between two sources, + on the RIGHT (changed circuit)
  F.sup2 = (v, x = {}) => w(
    S.V([40, 60], [40, 190], { lab: 'Va', side: 'left', val: val(x, v, 'Va', 'V') }) + S.R([40, 60], [150, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.V([270, 60], [150, 60], { lab: 'Vx', side: 'top', val: val(x, v, 'Vx', 'V') }) +
    S.R([270, 60], [270, 190], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.R([270, 60], [380, 60], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) +
    S.V([380, 60], [380, 190], { lab: 'Vb', val: val(x, v, 'Vb', 'V') }) + S.wire([[40, 190], [380, 190]]) + S.gnd([210, 190]) +
    S.dot([150, 60]) + S.dot([270, 60]) + S.dot([270, 190]) + S.flag([150, 60], '1', 'up') + S.flag([270, 60], '2', 'up') + (x.extra || ''), 440, 235);
  LK.add({
    id: 'new-dc-super2', topic: 'dc', src: src('changed circuit', 'aut21-1b'),
    title: 'Floating source between two grounded sources (+ on the right)',
    params: { Va: p(9, 'V', null, 0, pk([5, 6, 9, 12])), Vb: p(3, 'V', null, 0, pk([2, 3, 4, 5])), Vx: p(2, 'V', null, 0, pk([1, 2, 3, 4])), R1: p(1000, 'Ω', null, 0, rR()), R3: p(2200, 'Ω', null, 0, rR()), R4: p(3300, 'Ω', null, 0, rR()) },
    ask: 'Calculate the node voltages e<sub>1</sub> and e<sub>2</sub>. Hence calculate the current flowing from node 2 to ground through R<sub>3</sub>.',
    fig: (v) => F.sup2(v),
    calc: (v) => { const e1 = (v.Va / v.R1 - v.Vx / v.R3 + (v.Vb - v.Vx) / v.R4) / (1 / v.R1 + 1 / v.R3 + 1 / v.R4), e2 = e1 + v.Vx; return { e1, e2, i3: e2 / v.R3 }; },
    answers: [{ k: 'e1', label: 'e<sub>1</sub>', unit: 'V' }, { k: 'e2', label: 'e<sub>2</sub>', unit: 'V' }, { k: 'i3', label: 'I(R<sub>3</sub>)', unit: 'A' }],
    net: (v) => [['V', 'a', '0', v.Va], ['R', 'a', '1', v.R1], ['V', '2', '1', v.Vx], ['R', '2', '0', v.R3], ['R', '2', 'b', v.R4], ['V', 'b', '0', v.Vb]],
    probe: (m, v) => ({ e1: m.v('1'), e2: m.v('2'), i3: m.v('2') / v.R3 }),
    hints: ['Look at the + sign on V<sub>x</sub>. It is on the node 2 side this time, so node 2 is the higher one: e<sub>2</sub> = e<sub>1</sub> + V<sub>x</sub>.', 'Bubble round V<sub>x</sub>. R<sub>1</sub> leaves from node 1; R<sub>3</sub> and R<sub>4</sub> leave from node 2.'],
    sol: (v, a) => step('1 · What do the sources fix?', D(T`e_2 = e_1 + V_x`), 'V<sub>a</sub> and V<sub>b</sub> go to ground, so they pin the outer ends. V<sub>x</sub> floats between nodes 1 and 2 with + on node 2, so node 2 sits V<sub>x</sub> <b>above</b> node 1. One unknown is left: e<sub>1</sub>.') +
      step('2 · KCL out of the supernode: one term per branch',
        `<p>Each coloured branch leaving the bubble gives one term: (voltage where it leaves − far end) ÷ R. V<sub>x</sub> is inside the bubble, so it stays black.</p>` +
        cfig({ Va: 'a', R1: 'a', R3: 'b', R4: 'c', Vb: 'c' }, () => F.sup2(v, { noval: true,
          extra: S.arrow([135, 60], 'l', '', { c: CH.a }) + S.arrow([270, 84], 'd', '', { c: CH.b }) + S.arrow([292, 60], 'r', '', { c: CH.c }) +
            S.nodeV([150, 60], 'e₁', { dx: 6, dy: 34 }) + S.nodeV([270, 60], 'e₁ + Vₓ', { dx: -44, dy: 34 }) })) +
        D(T`${ca(T`\frac{e_1 - V_a}{R_1}`)} + ${cb(T`\frac{(e_1 + V_x) - 0}{R_3}`)} + ${cc(T`\frac{(e_1 + V_x) - V_b}{R_4}`)} = 0`),
        'R<sub>1</sub> leaves from node 1 (at e<sub>1</sub>). R<sub>3</sub> and R<sub>4</sub> leave from node 2, which is at e<sub>1</sub> + V<sub>x</sub>.') +
      step('3 · Solve for e<sub>1</sub>', D(T`e_1\left(\frac{1}{R_1}+\frac{1}{R_3}+\frac{1}{R_4}\right) = \frac{V_a}{R_1} - \frac{V_x}{R_3} + \frac{V_b - V_x}{R_4}`) +
        D(T`e_1 = \frac{\dfrac{${gt(v.Va, 'V')}}{${U.num(v.R1, 4)}} - \dfrac{${gt(v.Vx, 'V')}}{${U.num(v.R3, 4)}} + \dfrac{${gt(v.Vb, 'V')} - ${gt(v.Vx, 'V')}}{${U.num(v.R4, 4)}}}{\dfrac{1}{${U.num(v.R1, 4)}}+\dfrac{1}{${U.num(v.R3, 4)}}+\dfrac{1}{${U.num(v.R4, 4)}}} = \boxed{${st(a.e1, 'V')}}`), 'Keep the e<sub>1</sub> terms on the left. Every number without e<sub>1</sub> goes to the right with its sign flipped.') +
      step('4 · Node 2, then the current', D(T`e_2 = e_1 + V_x = ${st(a.e1, 'V', 4)} + ${gt(v.Vx, 'V')} = \boxed{${st(a.e2, 'V')}}`) + D(T`I(R_3) = \frac{e_2}{R_3} = \frac{${st(a.e2, 'V', 4)}}{${U.num(v.R3, 4)}} = \boxed{${st(a.i3, 'A')}}`), 'R<sub>3</sub> runs from node 2 to ground.') +
      trap('The + is on the right this time, so it is e<sub>1</sub> <b>+</b> V<sub>x</sub>, not minus. Always read the + sign before writing the link.') +
      tip('Same three moves as AUT21: link the two nodes with the floating source, one bubble, one KCL. Two outer sources just means two "far ends" that are not 0.'),
  });

  // ---- supernode fed by a current source, floating source standing upright (changed circuit)
  F.sup3 = (v, x = {}) => w(
    S.I([40, 230], [40, 60], { lab: 'Is', side: 'left', val: val(x, v, 'Is', 'A') }) + S.R([40, 60], [160, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.R([160, 60], [160, 230], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.wire([[160, 60], [290, 60]]) +
    S.V([290, 60], [290, 125], { lab: 'Vx', val: val(x, v, 'Vx', 'V') }) + S.R([290, 125], [290, 230], { lab: 'R3', side: 'left', val: val(x, v, 'R3', 'Ω') }) +
    S.wire([[290, 125], [390, 125]]) + S.R([390, 125], [390, 230], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) +
    S.wire([[40, 230], [390, 230]]) + S.gnd([225, 230]) + S.dot([160, 60]) + S.dot([160, 230]) + S.dot([290, 125]) + S.dot([290, 230]) +
    S.flag([160, 60], '1', 'up') + S.flag([290, 125], '2', 'left') + (x.extra || ''), 440, 275);
  LK.add({
    id: 'new-dc-super3', topic: 'dc', src: src('changed circuit', 'aut21-1b'),
    title: 'Current source into a supernode, floating source standing upright',
    params: { Is: p(2e-3, 'A', null, 0, pk([1e-3, 2e-3, 3e-3, 5e-3])), Vx: p(4, 'V', null, 0, pk([2, 3, 4, 5, 6])), R1: p(1000, 'Ω', null, 0, rR()), R2: p(4700, 'Ω', null, 0, rR()), R3: p(2200, 'Ω', null, 0, rR()), R4: p(3300, 'Ω', null, 0, rR()) },
    ask: 'Calculate the node voltages e<sub>1</sub> and e<sub>2</sub>. Hence calculate the current flowing down through R<sub>4</sub>.',
    fig: (v) => F.sup3(v),
    calc: (v) => { const G2 = 1 / par(v.R3, v.R4), e1 = (v.Is + v.Vx * G2) / (1 / v.R2 + G2), e2 = e1 - v.Vx; return { e1, e2, i4: e2 / v.R4 }; },
    answers: [{ k: 'e1', label: 'e<sub>1</sub>', unit: 'V' }, { k: 'e2', label: 'e<sub>2</sub>', unit: 'V' }, { k: 'i4', label: 'I(R<sub>4</sub>)', unit: 'A' }],
    net: (v) => [['I', '0', 's', v.Is], ['R', 's', '1', v.R1], ['R', '1', '0', v.R2], ['V', '1', '2', v.Vx], ['R', '2', '0', v.R3], ['R', '2', '0', v.R4]],
    probe: (m, v) => ({ e1: m.v('1'), e2: m.v('2'), i4: m.v('2') / v.R4 }),
    hints: ['R<sub>1</sub> is in series with a current source. Whatever R<sub>1</sub> is, I<sub>s</sub> still flows through it into node 1.', 'V<sub>x</sub> stands upright between nodes 1 and 2, + on top: e<sub>2</sub> = e<sub>1</sub> − V<sub>x</sub>. Then one KCL for the bubble.'],
    sol: (v, a) => step('1 · What do the sources fix?', D(T`e_2 = e_1 - V_x`), 'V<sub>x</sub> has neither end on ground: it floats between node 1 (top, +) and node 2 (below). So node 2 is V<sub>x</sub> below node 1. I<sub>s</sub> fixes a <b>current</b>, not a voltage: I<sub>s</sub> flows through R<sub>1</sub> into node 1 whatever R<sub>1</sub> is.') +
      step('2 · KCL out of the supernode: one term per branch',
        `<p>Bubble round V<sub>x</sub> with nodes 1 and 2. The current source branch gives −I<sub>s</sub> (its current flows <b>into</b> the bubble). The resistors give (voltage where it leaves − 0) ÷ R.</p>` +
        cfig({ Is: 'a', R1: 'a', R2: 'b', R3: 'c', R4: 'c' }, () => F.sup3(v, { noval: true,
          extra: S.arrow([140, 60], 'r', '', { c: CH.a }) + S.arrow([160, 90], 'd', '', { c: CH.b }) + S.arrow([290, 142], 'd', '', { c: CH.c }) + S.arrow([390, 142], 'd', '', { c: CH.c }) +
            S.nodeV([160, 60], 'e₁', { dx: 60, dy: -18 }) + S.nodeV([290, 125], 'e₁ − Vₓ', { dx: 52, dy: 22 }) })) +
        D(T`${ca(T`-I_s`)} + ${cb(T`\frac{e_1 - 0}{R_2}`)} + ${cc(T`\frac{(e_1 - V_x) - 0}{R_3 \parallel R_4}`)} = 0`),
        'R<sub>3</sub> and R<sub>4</sub> both run from node 2 to ground, so they are in parallel: one branch, one colour. Node 2 is at e<sub>1</sub> − V<sub>x</sub>.') +
      step('3 · Solve for e<sub>1</sub>', D(T`R_3 \parallel R_4 = \frac{${U.num(v.R3, 4)}\times${U.num(v.R4, 4)}}{${U.num(v.R3, 4)} + ${U.num(v.R4, 4)}} = ${U.num(par(v.R3, v.R4), 4)}\ \Omega`) +
        D(T`e_1 = \frac{I_s + \dfrac{V_x}{R_3 \parallel R_4}}{\dfrac{1}{R_2} + \dfrac{1}{R_3 \parallel R_4}} = \frac{${gt(v.Is, 'A')} + \dfrac{${gt(v.Vx, 'V')}}{${U.num(par(v.R3, v.R4), 4)}}}{\dfrac{1}{${U.num(v.R2, 4)}} + \dfrac{1}{${U.num(par(v.R3, v.R4), 4)}}} = \boxed{${st(a.e1, 'V')}}`), 'Move −I<sub>s</sub> and the V<sub>x</sub> term to the right, then divide by the bracket.') +
      step('4 · Node 2, then the current', D(T`e_2 = e_1 - V_x = ${st(a.e1, 'V', 4)} - ${gt(v.Vx, 'V')} = \boxed{${st(a.e2, 'V')}}`) + D(T`I(R_4) = \frac{e_2}{R_4} = \frac{${st(a.e2, 'V', 4)}}{${U.num(v.R4, 4)}} = \boxed{${st(a.i4, 'A')}}`), 'R<sub>4</sub> runs from node 2 down to ground.' + (a.i4 < 0 ? ' Negative: node 2 is below ground, so the current really flows up.' : '')) +
      trap('R<sub>1</sub> never appears in the answer. A resistor in series with a current source changes nothing at the nodes. Do not put it in the KCL.') +
      tip('The floating source can be drawn on its side or standing up. The test is the same: neither end on ground. Then link the two nodes and do one KCL for the bubble.'),
  });

  // ---- gm amplifier: given gm, find the gain and the output (same circuit as AUT23 Q3)
  LK.add({
    id: 'new-dc-gm', topic: 'dc', src: src('same circuit', 'aut23-3', '50 marks'),
    title: 'g<sub>m</sub> amplifier: gain in dB and output amplitude for a given g<sub>m</sub>',
    params: { Rs: p(1000, 'Ω', null, 0, pk([1000, 2200])), R1: p(220, 'Ω', null, 0, pk([100, 150, 220, 330])), R2: p(33e3, 'Ω', null, 0, pk([22e3, 33e3, 47e3])), gm: p(20e-3, 'S', null, 0, pk([10e-3, 20e-3, 40e-3])), Vm: p(10e-3, 'V', null, 0, pk([5e-3, 10e-3, 20e-3])) },
    hideParams: ['gm', 'Vm'],
    ask: (v) => `(a) Derive H = V<sub>o</sub>/V<sub>s</sub> in terms of R<sub>s</sub>, R<sub>1</sub>, R<sub>2</sub> and g<sub>m</sub>. (b) Calculate the gain in dB when g<sub>m</sub> = ${U.given(v.gm, 'S')}. (c) V<sub>s</sub> is a sine wave of amplitude ${U.given(v.Vm, 'V')}. Find the amplitude of V<sub>o</sub>. Is V<sub>o</sub> in step with V<sub>s</sub>, or upside down?`,
    fig: (v) => LK.F1b.gm(v),
    calc: (v) => { const H = v.gm * v.R2 / (1 + v.gm * v.R1); return { H, HdB: dB(H), Vo: H * v.Vm }; },
    answers: [{ k: 'HdB', label: 'Gain', unit: 'dB' }, { k: 'Vo', label: 'Amplitude of V<sub>o</sub>', unit: 'V' }],
    chk: (v, a, sim) => { const s = sim.ac([['V', 's', '0', v.Vm], ['R', 's', 'g', v.Rs], ['G', 'd', 'x', 'g', 'x', v.gm], ['R', 'x', '0', v.R1], ['R', 'd', '0', v.R2]], 0); return [['Vo', Math.abs(s.v('d')[0]), a.Vo], ['HdB', dB(Math.abs(s.v('d')[0]) / v.Vm), a.HdB], ['inverting', s.v('d')[0] < 0 ? 1 : 0, 1]]; },
    hints: ['Part (a) is the same derivation as the paper: i<sub>g</sub> = 0, then v<sub>gs</sub> = V<sub>s</sub> − g<sub>m</sub>v<sub>gs</sub>R<sub>1</sub>.', 'dB = 20 log<sub>10</sub>|H|.'],
    sol: (v, a) => step('(a) · Gate voltage', D(T`i_g = 0 \;\Rightarrow\; v_g = V_s`), 'No current flows into the gate, so R<sub>s</sub> drops nothing. R<sub>s</sub> is a decoy.') +
      step('(a) · Solve for v<sub>gs</sub>: gate voltage minus the voltage on R<sub>1</sub>',
        `<p>The gate side gives V<sub>s</sub>. The diamond's current flowing down through R<sub>1</sub> gives the drop g<sub>m</sub>v<sub>gs</sub>R<sub>1</sub>.</p>` +
        cfig({ Vs: 'a', Rs: 'a', 'gm·vgs': 'b', R1: 'b' }, () => LK.F1b.gm(v, { noval: true,
          extra: S.wire([[140, 80], [165, 80]], { c: CH.a }) + S.arrow([152, 80], 'r', '', { c: CH.a }) + S.arrow([240, 143], 'd', '', { c: CH.b }) })) +
        D(T`v_{gs} = ${ca('V_s')} - ${cb(T`g_mv_{gs}R_1`)}`) +
        D(T`v_{gs}\,(1 + g_mR_1) = V_s \;\Rightarrow\; v_{gs} = \frac{V_s}{1 + g_mR_1}`),
        'The diamond\'s current g<sub>m</sub>v<sub>gs</sub> is the only current in R<sub>1</sub>. v<sub>gs</sub> is the gate voltage minus the voltage on R<sub>1</sub>.') +
      step('(a) · Output: the same current comes up through R<sub>2</sub>',
        `<p>Follow the diamond's current: up through R<sub>2</sub> from ground, then down through the diamond.</p>` +
        cfig({ 'gm·vgs': 'c', R2: 'c' }, () => LK.F1b.gm(v, { noval: true,
          extra: S.wire([[240, 60], [340, 60]], { c: CH.c }) + S.arrow([340, 205], 'u', '', { c: CH.c }) + S.arrow([290, 60], 'l', '', { c: CH.c }) })) +
        D(T`V_o = -\,${cc(T`g_mv_{gs}R_2`)}`) +
        D(T`V_o = -g_mR_2\cdot\frac{V_s}{1 + g_mR_1} \;\Rightarrow\; \boxed{H = -\frac{g_mR_2}{1 + g_mR_1}}`),
        'The diamond pulls its current down out of the top node, so the top of R<sub>2</sub> goes negative.') +
      step('(b) · Numbers, then dB', D(T`|H| = \frac{${gt(v.gm, 'S')}\times${gt(v.R2, 'Ω')}}{1 + ${gt(v.gm, 'S')}\times${gt(v.R1, 'Ω')}} = \frac{${U.num(v.gm * v.R2, 4)}}{${U.num(1 + v.gm * v.R1, 4)}} = ${U.num(a.H, 4)}`) + D(T`20\log_{10}(${U.num(a.H, 4)}) = \boxed{${st(a.HdB, 'dB')}}`), 'dB uses the size of H. The minus sign is dealt with in part (c).') +
      step('(c) · Output amplitude', D(T`|V_o| = |H|\times|V_s| = ${U.num(a.H, 4)}\times${gt(v.Vm, 'V')} = \boxed{${st(a.Vo, 'V')}}`), 'Resistors only, so the output is the same sine wave, scaled. The minus sign in H means it is upside down (180° out of step).') +
      tip('The paper gave the dB and asked for g<sub>m</sub>. This is the same formula run forwards. As g<sub>m</sub> grows, |H| heads for R<sub>2</sub>/R<sub>1</sub> = ' + U.num(v.R2 / v.R1) + '.'),
  });

  // ================================================================ 2 · Impedance
  F.rlr = (v, x = {}) => w(
    S.term([30, 60], 'A') + S.R([30, 60], [160, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.wire([[160, 60], [340, 60]]) +
    S.L([250, 60], [250, 180], { lab: 'L', side: 'left', val: val(x, v, 'L', 'H'), hl: x.hl }) + S.R([340, 60], [340, 180], { lab: 'R2', val: val(x, v, 'R2', 'Ω'), hl: x.hl }) +
    S.wire([[30, 180], [340, 180]]) + S.term([30, 180], 'B') + S.dot([250, 60]) + S.dot([250, 180]), 410, 215);
  LK.add({
    id: 'new-imp-mix', topic: 'imp', src: src('changed circuit', 'aut25-1d'),
    title: 'R in series with L ∥ R → |Z| and phase',
    params: { R1: p(47, 'Ω', null, 0, pk([22, 47, 68, 100])), L: p(10e-3, 'H', null, 0, pk([4.7e-3, 10e-3, 22e-3])), R2: p(220, 'Ω', null, 0, pk([100, 150, 220, 330])), f: p(2000, 'Hz', null, 0, pk([1e3, 2e3, 5e3])) },
    ask: 'Calculate the magnitude and phase of the impedance Z<sub>AB</sub> between A and B at frequency f.',
    fig: (v) => F.rlr(v),
    calc: (v) => { const om = TAU * v.f, XL = om * v.L, Zp = Z.par([v.R2, 0], [0, XL]), Zt = Z.add([v.R1, 0], Zp); return { om, XL, Zp, Zt, Zm: Z.abs(Zt), Zph: Z.deg(Zt) }; },
    answers: [{ k: 'Zm', label: '|Z<sub>AB</sub>|', unit: 'Ω' }, { k: 'Zph', label: 'Phase of Z<sub>AB</sub>', unit: '°' }],
    ac: (v) => ({ w: TAU * v.f, net: [['I', '0', 'A', 1], ['R', 'A', 'y', v.R1], ['L', 'y', '0', v.L], ['R', 'y', '0', v.R2]], probe: (s, c) => ({ Zm: c.abs(s.v('A')), Zph: c.deg(s.v('A')) }) }),
    hints: ['L and R<sub>2</sub> share both ends: parallel. R<sub>1</sub> is in series with that pair.', 'Parallel of R and jX: (R)(jX)/(R + jX). Multiply top and bottom by (R − jX).'],
    sol: (v, a) => step('1 · Structure', F.rlr(v, { noval: true, hl: true }) + D(T`Z_{AB} = R_1 + \left(R_2 \parallel j\omega L\right)`), 'L and R<sub>2</sub> both run from the top wire to the B wire, so they are in parallel. R<sub>1</sub> is in series with the pair.') +
      step('2 · Reactance', D(T`X_L = 2\pi fL = 2\pi\times${gt(v.f, 'Hz')}\times${gt(v.L, 'H')} = ${st(a.XL, 'Ω', 4)}`), 'Turn the inductor into ohms at this frequency.') +
      step('3 · The parallel pair', D(T`Z_p = \frac{R_2(jX_L)}{R_2 + jX_L} = \frac{R_2X_L^2 + jR_2^2X_L}{R_2^2 + X_L^2} = ${B.cT(a.Zp, 4)}\ \Omega`), 'Product over sum. Then multiply top and bottom by the conjugate (R<sub>2</sub> − jX<sub>L</sub>) so the bottom is a plain number.') +
      step('4 · Add the series resistor', D(T`Z_{AB} = (${U.num(v.R1)} + ${U.num(a.Zp[0], 4)}) + j${U.num(a.Zp[1], 4)} = ${B.cT(a.Zt, 4)}\ \Omega`) + B.tri(a.Zt[0], a.Zt[1]), 'Real adds to real. The imaginary part is untouched.') +
      step('5 · Magnitude and phase', D(T`|Z_{AB}| = \sqrt{${U.num(a.Zt[0], 4)}^2 + ${U.num(a.Zt[1], 4)}^2} = \boxed{${st(a.Zm, 'Ω')}}`) + D(T`\theta = \tan^{-1}\!\left(\frac{${U.num(a.Zt[1], 4)}}{${U.num(a.Zt[0], 4)}}\right) = \boxed{${st(a.Zph, '°')}}`), 'The same last two moves as every impedance question. Positive angle: it is inductive.') +
      tip('AUT25 had C ∥ R after a series R and L. Here it is L ∥ R after a series R. Mark the parallel pair first and the rest is identical.'),
  });
  LK.add({
    id: 'new-imp-cur', topic: 'imp', src: src('same circuit', 'aut25-1d'),
    title: 'Series R–L feeding C ∥ R → the current a source supplies',
    params: { Vm: p(5, 'V', null, 0, pk([2, 5, 10])), R1: p(10, 'Ω', null, 0, pk([4.7, 10, 22])), L: p(1e-3, 'H', null, 0, pk([430e-6, 1e-3, 2.2e-3])), C: p(47e-6, 'F', null, 0, pk([10e-6, 47e-6, 100e-6])), R2: p(100, 'Ω', null, 0, pk([47, 100, 220])), f: p(500, 'Hz', null, 0, pk([500, 1e3, 2e3])) },
    lead: () => 'A source V<sub>s</sub> = V<sub>m</sub> cos(2πft) is connected across A and B.',
    ask: 'Calculate the amplitude of the current the source supplies, and its phase relative to V<sub>s</sub>.',
    fig: (v) => LK.F3.ab(v),
    calc: (v) => { const om = TAU * v.f, XL = om * v.L, XC = 1 / (om * v.C), Zp = Z.par([v.R2, 0], [0, -XC]), Zt = Z.add([v.R1, XL], Zp), Zm = Z.abs(Zt), Zph = Z.deg(Zt); return { om, XL, XC, Zp, Zt, Zm, Zph, Im: v.Vm / Zm, Iph: -Zph }; },
    answers: [{ k: 'Im', label: 'Current amplitude', unit: 'A' }, { k: 'Iph', label: 'Phase of the current', unit: '°' }],
    ac: (v) => ({ w: TAU * v.f, net: [['V', 'A', '0', v.Vm], ['R', 'A', 'x', v.R1], ['L', 'x', 'y', v.L], ['C', 'y', '0', v.C], ['R', 'y', '0', v.R2]],
      probe: (s, c) => { const i = c.div(c.sub(s.v('A'), s.v('x')), [v.R1, 0]); return { Im: c.abs(i), Iph: c.deg(i) }; } }),
    hints: ['Find Z<sub>AB</sub> exactly as on the paper. Then I = V/Z.', 'Dividing by Z: divide by its size, subtract its angle.'],
    sol: (v, a) => step('1 · Impedance between A and B', D(T`X_L = \omega L = ${st(a.XL, 'Ω', 4)}, \qquad X_C = \frac{1}{\omega C} = ${st(a.XC, 'Ω', 4)}`) + D(T`Z_p = R_2 \parallel (-jX_C) = ${B.cT(a.Zp, 4)}\ \Omega`) + D(T`Z_{AB} = R_1 + jX_L + Z_p = ${B.cT(a.Zt, 4)}\ \Omega`), 'This is the AUT25 question so far: reactances, the parallel pair (conjugate trick), then add the series parts.') +
      step('2 · Size and angle of Z', D(T`|Z_{AB}| = ${st(a.Zm, 'Ω', 4)}, \qquad \theta_Z = ${st(a.Zph, '°', 4)}`), 'Pythagoras and inverse tan on the real and imaginary parts.') +
      step('3 · Ohm\'s law with phasors', D(T`I = \frac{V_s}{Z_{AB}} \;\Rightarrow\; |I| = \frac{V_m}{|Z_{AB}|} = \frac{${gt(v.Vm, 'V')}}{${st(a.Zm, 'Ω', 4)}} = \boxed{${st(a.Im, 'A')}}`) + D(T`\angle I = 0^\circ - \theta_Z = \boxed{${st(a.Iph, '°')}}`), 'To divide complex numbers: divide the sizes, subtract the angles. V<sub>s</sub> is the reference, so its angle is 0°.') +
      tip(a.Iph > 0 ? 'The current leads the voltage: the circuit looks capacitive at this frequency.' : 'The current lags the voltage: the circuit looks inductive at this frequency.'),
  });
  F.rrc = (v, x = {}) => w(
    S.term([30, 60], 'A') + S.R([30, 60], [160, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.wire([[160, 60], [340, 60]]) +
    S.R([250, 60], [250, 180], { lab: 'R2', side: 'left', val: val(x, v, 'R2', 'Ω'), hl: x.hl }) + S.C([340, 60], [340, 180], { lab: 'C', val: val(x, v, 'C', 'F'), hl: x.hl }) +
    S.wire([[30, 180], [340, 180]]) + S.term([30, 180], 'B') + S.dot([250, 60]) + S.dot([250, 180]), 410, 215);
  LK.add({
    id: 'new-imp-formula', topic: 'imp', src: src('changed circuit', 'aut24-1c'),
    title: 'Write a formula for Z<sub>AB</sub>(jω): R in series with R ∥ C',
    params: { R1: p(1000, 'Ω', null, 0, rR()), R2: p(4700, 'Ω', null, 0, rR()), C: p(100e-9, 'F', null, 0, pk([47e-9, 100e-9, 220e-9])), f: p(1000, 'Hz', null, 0, pk([500, 1e3, 2e3])) },
    hideParams: ['R1', 'R2', 'C', 'f'],
    note: (v) => `The exam answer is a formula. To check yours, plug in R<sub>1</sub> = ${U.given(v.R1, 'Ω')}, R<sub>2</sub> = ${U.given(v.R2, 'Ω')}, C = ${U.given(v.C, 'F')}, f = ${U.given(v.f, 'Hz')}.`,
    ask: 'Write a formula for the impedance Z<sub>AB</sub>(jω) between A and B, as a single fraction.',
    fig: (v) => F.rrc(v, { noval: true }),
    calc: (v) => { const om = TAU * v.f, Zt = Z.add([v.R1, 0], Z.par([v.R2, 0], [0, -1 / (om * v.C)])); return { Zm: Z.abs(Zt) }; },
    answers: [{ k: 'Zm', label: 'Check: |Z<sub>AB</sub>| at the test values', unit: 'Ω' }],
    ac: (v) => ({ w: TAU * v.f, net: [['I', '0', 'A', 1], ['R', 'A', 'y', v.R1], ['R', 'y', '0', v.R2], ['C', 'y', '0', v.C]], probe: (s, c) => ({ Zm: c.abs(s.v('A')) }) }),
    hints: ['R<sub>2</sub> and C share both ends: parallel. R<sub>1</sub> is in series with the pair.', 'R ∥ C = R/(1 + jωRC). It is worth knowing that one by heart.'],
    sol: (v, a) => step('1 · Spot the structure', F.rrc(v, { noval: true, hl: true }), 'R<sub>2</sub> and C both run from the top wire to the B wire: parallel. R<sub>1</sub> is in series with them.') +
      step('2 · The parallel pair', D(T`R_2 \parallel \frac{1}{j\omega C} = \frac{R_2\cdot\dfrac{1}{j\omega C}}{R_2 + \dfrac{1}{j\omega C}} = \frac{R_2}{1 + j\omega R_2C}`), 'Product over sum, then multiply top and bottom by jωC.') +
      step('3 · Add the series resistor', D(T`Z_{AB} = R_1 + \frac{R_2}{1 + j\omega R_2C}`) + D(T`\boxed{Z_{AB}(j\omega) = \frac{R_1 + R_2 + j\omega R_1R_2C}{1 + j\omega R_2C}}`), 'Series, so add. Put R<sub>1</sub> over the same bottom line to make one fraction.') +
      step('Number check', D(T`|Z_{AB}| = ${st(a.Zm, 'Ω')}`), 'Plug the test values into your own formula. It should give this.') +
      tip('Low frequency: the capacitor is a gap, Z → R<sub>1</sub> + R<sub>2</sub> ✓. High frequency: the capacitor shorts R<sub>2</sub>, Z → R<sub>1</sub> ✓.'),
  });

  // ================================================================ 3 · Op-amps
  F.sum = (v, x = {}) => w('<g transform="translate(0,24)">' +
    `<circle cx="40" cy="90" r="4" fill="var(--bg-card)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="40" cy="175" r="4" fill="var(--bg-card)" stroke="var(--ink)" stroke-width="1.6"/>` +
    S.text([30, 95], sub('V', 's1'), { anchor: 'end', cls: 'sl b' }) + S.text([30, 180], sub('V', 's2'), { anchor: 'end', cls: 'sl b' }) +
    S.R([44, 90], [150, 90], { lab: 'R1', val: val(x, v, 'R1', 'Ω'), hl: x.hl === 1 }) + S.R([44, 175], [150, 175], { lab: 'R2', side: 'bottom', off: 10, val: val(x, v, 'R2', 'Ω'), hl: x.hl === 2 }) +
    S.wire([[150, 90], [165, 90], [165, 175], [150, 175]]) + S.wire([[165, 130], [200, 130]]) + S.opamp([200, 144]) + S.wire([[200, 158], [186, 158], [186, 215]]) + S.gnd([186, 215]) +
    S.wire([[165, 90], [165, 20]]) + S.C([165, 20], [290, 20], { lab: 'Cf', val: val(x, v, 'Cf', 'F') }) + S.wire([[165, 55], [180, 55]]) + S.R([180, 55], [290, 55], { lab: 'Rf', side: 'bottom', off: 10, val: val(x, v, 'Rf', 'Ω') }) +
    S.wire([[290, 20], [290, 144]]) + S.wire([[260, 144], [325, 144]]) + `<circle cx="329" cy="144" r="4" fill="var(--bg-card)" stroke="var(--ink)" stroke-width="1.6"/>` + S.text([340, 149], sub('V', 'out'), { anchor: 'start', cls: 'sl b' }) +
    S.dot([165, 130]) + S.dot([165, 90]) + S.dot([165, 55]) + S.dot([290, 55]) + S.dot([290, 144]) + '</g>', 390, 272);
  LK.add({
    id: 'new-op-sum', topic: 'opamp', src: src('changed circuit', 'aut21-2', '50 marks'),
    title: 'Summing filter: two inputs at two frequencies → V<sub>out</sub>(t)',
    params: { A1: p(1, 'V', null, 0, pk([0.5, 1, 2])), f1: p(1000, 'Hz', null, 0, pk([500, 1e3, 2e3])), A2: p(0.5, 'V', null, 0, pk([0.2, 0.5, 1])), f2: p(20e3, 'Hz', null, 0, pk([20e3, 50e3])), R1: p(10e3, 'Ω', null, 0, pk([4.7e3, 10e3])), R2: p(4700, 'Ω', null, 0, pk([2.2e3, 4.7e3, 10e3])), Rf: p(22e3, 'Ω', null, 0, pk([10e3, 22e3, 47e3])), Cf: p(1e-9, 'F', null, 0, pk([470e-12, 1e-9, 2.2e-9])) },
    hideParams: ['A1', 'f1', 'A2', 'f2'],
    lead: (v) => `V<sub>s1</sub>(t) = ${U.num(v.A1)} cos(2π·${U.given(v.f1, 'Hz')}·t) V and V<sub>s2</sub>(t) = ${U.num(v.A2)} cos(2π·${U.given(v.f2, 'Hz')}·t) V.`,
    ask: '(a) Derive H<sub>1</sub>(ω) = V<sub>out</sub>/V<sub>s1</sub>. (b) Derive H<sub>2</sub>(ω) = V<sub>out</sub>/V<sub>s2</sub>. (c) Calculate the steady-state V<sub>out</sub>(t).',
    form: 'V<sub>out</sub>(t) = a<sub>1</sub> cos(2πf<sub>1</sub>t + φ<sub>1</sub>) + a<sub>2</sub> cos(2πf<sub>2</sub>t + φ<sub>2</sub>)',
    fig: (v) => F.sum(v),
    calc: (v) => { const one = (A, f, R) => { const x = TAU * f * v.Rf * v.Cf, m = v.Rf / R / Math.hypot(1, x); return { x, m, a: A * m, ph: 180 - deg(Math.atan(x)) }; }, s1 = one(v.A1, v.f1, v.R1), s2 = one(v.A2, v.f2, v.R2); return { s1, s2, a1: s1.a, p1: s1.ph, a2: s2.a, p2: s2.ph }; },
    answers: [{ k: 'a1', label: 'a<sub>1</sub>', unit: 'V' }, { k: 'p1', label: 'φ<sub>1</sub>', unit: '°' }, { k: 'a2', label: 'a<sub>2</sub>', unit: 'V' }, { k: 'p2', label: 'φ<sub>2</sub>', unit: '°' }],
    chk: (v, a, sim) => { const run = (A1, A2, f) => sim.ac([['V', 'a', '0', A1], ['V', 'b', '0', A2], ['R', 'a', 'n', v.R1], ['R', 'b', 'n', v.R2], ['R', 'n', 'o', v.Rf], ['C', 'n', 'o', v.Cf], ['OP', '0', 'n', 'o']], TAU * f).v('o');
      const o1 = run(v.A1, 0, v.f1), o2 = run(0, v.A2, v.f2); return [['a1', sim.cx.abs(o1), a.a1], ['p1', sim.cx.deg(o1), a.p1], ['a2', sim.cx.abs(o2), a.a2], ['p2', sim.cx.deg(o2), a.p2]]; },
    hints: ['Two sources: one at a time. The other becomes 0 V.', 'With V<sub>s2</sub> = 0, R<sub>2</sub> has 0 V on both ends (virtual ground), so no current flows in it. It drops out.'],
    sol: (v, a) => { const H = (k) => T`H_${k}(\omega) = -\frac{R_f}{R_${k}}\cdot\frac{1}{1 + j\omega R_fC_f}`;
      const num = (k, s, A, f) => D(T`\omega R_fC_f = 2\pi\times${gt(f, 'Hz')}\times${gt(v.Rf, 'Ω')}\times${gt(v.Cf, 'F')} = ${U.num(s.x, 4)}`) + D(T`|H_${k}| = \frac{${U.num(v.Rf / (k === 1 ? v.R1 : v.R2), 4)}}{\sqrt{1 + ${U.num(s.x, 4)}^2}} = ${U.num(s.m, 4)}, \qquad \angle H_${k} = 180^\circ - \tan^{-1}(${U.num(s.x, 4)}) = ${st(s.ph, '°', 4)}`) + D(T`a_${k} = ${U.num(A)}\times${U.num(s.m, 4)} = \boxed{${st(s.a, 'V')}}, \qquad \varphi_${k} = \boxed{${st(s.ph, '°')}}`);
      return step('Set up', D(T`V_- = V_+ = 0, \qquad Z_f = R_f \parallel \frac{1}{j\omega C_f} = \frac{R_f}{1 + j\omega R_fC_f}`), 'The + input is grounded, so the − input is a virtual ground. The feedback is R<sub>f</sub> with C<sub>f</sub> across it. Two sources, so use superposition.') +
        step('(a) · V<sub>s1</sub> alone', F.sum(v, { noval: true, hl: 1 }) + D(T`\frac{V_{s1}}{R_1} + \frac{V_{out}}{Z_f} = 0 \;\Rightarrow\; \boxed{${H(1)}}`), 'Set V<sub>s2</sub> = 0. R<sub>2</sub> then has 0 V at both ends, so it carries no current and drops out. What is left is a plain inverting amplifier: −Z<sub>f</sub>/R<sub>1</sub>.') +
        step('(b) · V<sub>s2</sub> alone', D(T`\boxed{${H(2)}}`), 'Same again with the sources swapped: now R<sub>1</sub> drops out and the input resistor is R<sub>2</sub>.') +
        step('(c) · The f<sub>1</sub> term', num(1, a.s1, v.A1, v.f1), 'Evaluate H<sub>1</sub> at the frequency of V<sub>s1</sub>. Amplitude × |H|, phase + ∠H. The minus sign is the 180°.') +
        step('(c) · The f<sub>2</sub> term', num(2, a.s2, v.A2, v.f2), 'Evaluate H<sub>2</sub> at the frequency of V<sub>s2</sub>. It is a different frequency, so ωR<sub>f</sub>C<sub>f</sub> is a different number.') +
        step('(c) · Add the two outputs', D(T`V_{out}(t) = ${U.num(a.a1)}\cos(2\pi f_1t ${B.phT(a.p1)}) + ${U.num(a.a2)}\cos(2\pi f_2t ${B.phT(a.p2)})\ \mathrm{V}`), 'Different frequencies cannot be merged into one cosine. Leave the answer as two terms.') +
        tip('AUT21 put two sources on a difference amplifier. AUT25 put two frequencies into one input. This is both ideas at once, and the method is still: one source at a time.') +
        trap('Adding the two amplitudes together. You can only add phasors when the frequencies are the same.'); },
  });

  // ================================================================ 4 · Diodes
  F.dor2 = (v, x = {}) => w(
    S.V([40, 60], [40, 200], { lab: 'VA', side: 'left' }) + S.D([40, 60], [170, 60], { lab: 'DA', hl: x.hl === 'A' }) + S.V([110, 120], [110, 200], { lab: 'VB', side: 'left' }) + S.wire([[110, 120], [120, 120]]) + S.D([120, 120], [230, 120], { lab: 'DB', hl: x.hl === 'B' }) +
    S.wire([[170, 60], [270, 60], [270, 120]]) + S.wire([[230, 120], [270, 120]]) + S.R([270, 120], [270, 200], { lab: 'RL', val: val(x, v, 'RL', 'Ω') }) + S.wire([[40, 200], [270, 200]]) + S.gnd([190, 200]) +
    S.dot([270, 120]) + S.dot([110, 200]) + S.flag([270, 120], '3', 'right'), 360, 245);
  LK.add({
    id: 'new-di-or', topic: 'diode', src: src('changed circuit', 'aut24-1e'),
    title: 'Two diodes into one resistor: node voltage for two sets of inputs',
    params: { RL: p(10e3, 'Ω', null, 0, pk([4.7e3, 10e3, 22e3])), VD: p(0.6, 'V', null, 0, pk([0.5, 0.6, 0.7])), VA1: p(3, 'V', null, 0, pk([2.5, 3, 4])), VB1: p(1, 'V', null, 0, pk([0.5, 1, 1.5])), VA2: p(0.4, 'V', null, 0, pk([0.2, 0.3, 0.4])), VB2: p(0.2, 'V', null, 0, pk([0.1, 0.2])) },
    hideParams: ['VD', 'VA1', 'VB1', 'VA2', 'VB2'], lead: (v) => `The forward voltage drop across a conducting diode is ${U.given(v.VD, 'V')}.`,
    ask: (v) => `Calculate the voltage at node 3 when (i) V<sub>A</sub> = ${U.given(v.VA1, 'V')}, V<sub>B</sub> = ${U.given(v.VB1, 'V')} and (ii) V<sub>A</sub> = ${U.given(v.VA2, 'V')}, V<sub>B</sub> = ${U.given(v.VB2, 'V')}.`,
    fig: (v) => F.dor2(v),
    calc: (v) => { const e = (a, b) => Math.max(0, Math.max(a, b) - v.VD); return { e3a: e(v.VA1, v.VB1), e3b: e(v.VA2, v.VB2) }; },
    answers: [{ k: 'e3a', label: 'e<sub>3</sub> for (i)', unit: 'V' }, { k: 'e3b', label: 'e<sub>3</sub> for (ii)', unit: 'V' }],
    chk: (v, a, sim) => { const run = (VA, VB) => sim.tran([['V', 'a', '0', VA], ['D', 'a', '3', v.VD], ['V', 'b', '0', VB], ['D', 'b', '3', v.VD], ['R', '3', '0', v.RL]], 0, 1, 4).end('3'); return [['e3a', run(v.VA1, v.VB1), a.e3a], ['e3b', run(v.VA2, v.VB2), a.e3b]]; },
    hints: ['Guess both diodes off. Then no current flows in R<sub>L</sub> and e<sub>3</sub> = 0 V.', 'Test each diode: does its source beat e<sub>3</sub> by at least the forward drop?', 'When one diode turns on it lifts node 3. Re-test the other diode against the new e<sub>3</sub>.'],
    sol: (v, a) => { const one = (VA, VB, e, lab) => { const hi = Math.max(VA, VB), on = hi > v.VD, who = VA >= VB ? 'A' : 'B', lo = Math.min(VA, VB);
        return step(`${lab} · V<sub>A</sub> = ${U.given(VA, 'V')}, V<sub>B</sub> = ${U.given(VB, 'V')}`, on
          ? D(T`\text{both off} \Rightarrow e_3 = 0:\quad V_${who} - 0 = ${st(hi, 'V')} > ${gt(v.VD, 'V')} \;\Rightarrow\; D_${who}\ \text{is ON}`) + D(T`e_3 = V_${who} - V_D = ${U.num(hi)} - ${U.num(v.VD)} = \boxed{${st(e, 'V')}}`) + D(T`\text{other diode:}\quad ${U.num(lo)} - ${U.num(e)} = ${st(lo - e, 'V')} < ${gt(v.VD, 'V')} \;\Rightarrow\; \text{OFF}`)
          : D(T`\text{both off} \Rightarrow e_3 = 0:\quad V_A = ${st(VA, 'V')} < ${gt(v.VD, 'V')}, \quad V_B = ${st(VB, 'V')} < ${gt(v.VD, 'V')}`) + D(T`\text{both stay OFF:}\quad e_3 = \boxed{0\,\mathrm{V}}`),
          on ? `With both off, R<sub>L</sub> pulls node 3 to 0 V. D<sub>${who}</sub> then has more than its forward drop across it, so it must be on, and node 3 sits one drop below V<sub>${who}</sub>. Re-test the other diode against that new e<sub>3</sub>: it is reverse biased, so it stays off.`
            : 'With both off, R<sub>L</sub> pulls node 3 to 0 V. Neither source is big enough to give its diode the forward drop, so the guess was right. No current, no voltage on R<sub>L</sub>.'); };
      return step('Method', F.dor2(v, { noval: true }) + '<p>Guess every diode OFF. Find the voltage each one would have across it. Any diode with at least the forward drop is really ON. Then re-check the rest.</p>', 'The on/off test from the paper, done once per diode.') + one(v.VA1, v.VB1, a.e3a, '(i)') + one(v.VA2, v.VB2, a.e3b, '(ii)') +
        tip('The higher input wins: node 3 follows the bigger source, one diode drop below it. The paper version had a pull-up resistor; this one pulls down. The test is the same.'); },
  });

  // ================================================================ 5 · AC power
  LK.add({
    id: 'new-pw-src', topic: 'pow', src: src('same circuit', 'aut22-1a'),
    title: 'Series RL load → power lost in R<sub>s</sub> and power supplied by the source',
    params: { Vm: p(325, 'V', null, 0, pk([155, 325])), f: p(50, 'Hz', null, 0, pk([50, 60])), Rs: p(22, 'Ω', null, 0, pk([10, 22, 47])), R1: p(220, 'Ω', null, 0, pk([100, 220, 330])), L2: p(0.5, 'H', null, 0, pk([0.2, 0.5, 1])) },
    lead: () => 'V<sub>s</sub> = V<sub>m</sub> cos(2πft). The load (right of A and B) is R<sub>1</sub> in series with L<sub>2</sub>.',
    ask: 'Calculate (a) the average power dissipated in R<sub>s</sub> and (b) the average power supplied by the source.',
    fig: (v) => LK.F4.load(v, { kind: 'rl' }),
    calc: (v) => { const XL = TAU * v.f * v.L2, Zm = Math.hypot(v.Rs + v.R1, XL), Ipk = v.Vm / Zm; return { XL, Zm, Ipk, Ps: 0.5 * Ipk * Ipk * v.Rs, Pt: 0.5 * Ipk * Ipk * (v.Rs + v.R1) }; },
    answers: [{ k: 'Ps', label: 'P in R<sub>s</sub>', unit: 'W' }, { k: 'Pt', label: 'P from the source', unit: 'W' }],
    ac: (v) => ({ w: TAU * v.f, net: [['V', '1', '0', v.Vm], ['R', '1', 'A', v.Rs], ['R', 'A', 'x', v.R1], ['L', 'x', '0', v.L2]],
      probe: (s, c) => { const i = c.div(c.sub(s.v('1'), s.v('A')), [v.Rs, 0]); return { Ps: c.abs(i) ** 2 * v.Rs / 2, Pt: 0.5 * (s.v('1')[0] * i[0] + s.v('1')[1] * i[1]) }; } }),
    hints: ['One loop, one current. Find its peak from the total impedance.', 'The inductor takes no average power. So the source only has to feed the two resistors.'],
    sol: (v, a) => step('1 · Reactance of L<sub>2</sub>', D(T`X_L = 2\pi fL_2 = 2\pi\times${U.num(v.f)}\times${U.num(v.L2)} = ${st(a.XL, 'Ω', 4)}`), 'Turn the inductor into ohms.') +
      step('2 · Total impedance and peak current', D(T`|Z| = \sqrt{(R_s + R_1)^2 + X_L^2} = \sqrt{${U.num(v.Rs + v.R1, 4)}^2 + ${U.num(a.XL, 4)}^2} = ${st(a.Zm, 'Ω', 4)}`) + D(T`I_{pk} = \frac{V_m}{|Z|} = \frac{${U.num(v.Vm)}}{${U.num(a.Zm, 4)}} = ${st(a.Ipk, 'A', 4)}`), 'Everything is in series, so one current flows through all of it.') +
      step('3 · (a) Power in R<sub>s</sub>', D(T`P_{R_s} = \tfrac12 I_{pk}^2R_s = \tfrac12\times${U.num(a.Ipk, 4)}^2\times${U.num(v.Rs)} = \boxed{${st(a.Ps, 'W')}}`), 'Same formula as the paper, with R<sub>s</sub> in place of the load resistor.') +
      step('4 · (b) Power from the source', D(T`P_{source} = \tfrac12 I_{pk}^2(R_s + R_1) = \tfrac12\times${U.num(a.Ipk, 4)}^2\times${U.num(v.Rs + v.R1, 4)} = \boxed{${st(a.Pt, 'W')}}`), 'Only resistors use up average power. The inductor stores energy and hands it back. So the source supplies exactly what the two resistors burn.') +
      tip('AUT22 asked for the power in the load, ½I²R<sub>1</sub>. Once you have I<sub>pk</sub>, the power in any resistor is one line.'),
  });

  // ================================================================ 6 · Transients
  LK.add({
    id: 'new-tr-pulse', topic: 'trans', src: src('changed circuit', 'aut24-1b'),
    title: 'Voltage pulse into RC → capacitor voltage after the pulse',
    params: { Vp: p(5, 'V', null, 0, pk([2, 3.3, 5])), tp: p(1e-3, 's', null, 0, pk([0.5e-3, 1e-3])), R2: p(2200, 'Ω', null, 0, pk([1000, 2200, 4700])), C3: p(220e-9, 'F', null, 0, pk([100e-9, 220e-9, 470e-9])), t: p(1.5e-3, 's', null, 0, pk([1.5e-3, 2e-3])) },
    hideParams: ['Vp', 'tp', 't'],
    lead: (v) => `V<sub>1</sub> has been at 0 V for a long time. At t = 0 it steps up to ${U.given(v.Vp, 'V')}, stays there for ${U.given(v.tp, 's')}, then steps back to 0 V and stays there.`,
    ask: (v) => `Calculate the voltage e<sub>2</sub> at node 2 at time t = ${U.given(v.t, 's')}.`,
    fig: (v) => LK.F2.rc(v),
    calc: (v) => { const tau = v.R2 * v.C3, e1 = v.Vp * (1 - E(-v.tp / tau)); return { tau, e1, e2: e1 * E(-(v.t - v.tp) / tau) }; },
    answers: [{ k: 'e2', label: 'e<sub>2</sub>(t)', unit: 'V' }],
    tran: (v) => ({ net: [['V', '1', '0', (t) => (t >= 0 && t < v.tp ? v.Vp : 0)], ['R', '1', '2', v.R2], ['C', '2', '0', v.C3]], t0: -v.tp * 0.1, t1: v.t, steps: 40000, tol: 1.5e-2, probe: (r) => ({ e2: r.end('2') }) }),
    hints: ['Two stages. Stage 1: charging towards V<sub>p</sub> for the length of the pulse.', 'Stage 2: discharging towards 0, starting from wherever stage 1 ended.'],
    sol: (v, a) => step('1 · Time constant', D(T`\tau = R_2C_3 = ${gt(v.R2, 'Ω')}\times${gt(v.C3, 'F')} = ${st(a.tau, 's')}`), 'The same R and C in both stages, so τ is the same throughout.') +
      step(`2 · Stage 1: pulse on (0 → ${U.given(v.tp, 's')})`, D(T`e_2(t) = V_p\left(1 - e^{-t/\tau}\right) \;\Rightarrow\; e_2(t_p) = ${gt(v.Vp, 'V')}\left(1 - e^{-${U.num(v.tp / a.tau, 4)}}\right) = ${st(a.e1, 'V', 4)}`), 'Start value 0 V (the capacitor was empty). Final value V<sub>p</sub>. Run the formula up to the end of the pulse and write down where it got to.') +
      step('3 · Stage 2: pulse off', D(T`e_2(t) = e_2(t_p)\,e^{-(t - t_p)/\tau} = ${st(a.e1, 'V', 4)}\times e^{-${U.num((v.t - v.tp) / a.tau, 4)}} = \boxed{${st(a.e2, 'V')}}`), 'New start value: what stage 1 reached (the capacitor voltage cannot jump). New final value: 0 V. The clock restarts at the end of the pulse, so use t − t<sub>p</sub>.') +
      trap('Using t instead of t − t<sub>p</sub> in stage 2. Or assuming the capacitor reached the full V<sub>p</sub>: it only does if the pulse lasts about 5τ.') +
      tip('The paper version used an inductor (current cannot jump). Here it is a capacitor (voltage cannot jump). Same two stages.'),
  });
  LK.add({
    id: 'new-tr-sq', topic: 'trans', src: src('same circuit', 'aut25-3', '50 marks'),
    title: 'Square wave into RC: peak-to-peak ripple and average',
    params: { Vl: p(1, 'V', null, 0, pk([0, 1, 2])), Vh: p(6, 'V', null, 0, pk([5, 6, 8, 10])), f: p(2000, 'Hz', null, 0, pk([1e3, 2e3, 5e3])), R: p(22e3, 'Ω', null, 0, pk([10e3, 22e3])), C: p(22e-9, 'F', null, 0, pk([10e-9, 22e-9, 47e-9])) },
    hideParams: ['Vl', 'Vh', 'f'],
    lead: (v) => `V<sub>s</sub> is a square wave between ${U.given(v.Vl, 'V')} (low) and ${U.given(v.Vh, 'V')} (high), frequency ${U.given(v.f, 'Hz')}, 50% duty cycle.`,
    ask: 'After the initial transient has passed, calculate (a) the peak-to-peak size of the ripple on V<sub>c</sub>(t) and (b) the average value of V<sub>c</sub>(t).',
    fig: (v) => LK.F2.rcsq(v),
    calc: (v) => { const a = LK.sqCalc(v); return { ...a, pp: a.Vmax - a.Vmin, avg: (v.Vl + v.Vh) / 2 }; },
    answers: [{ k: 'pp', label: 'Peak-to-peak', unit: 'V' }, { k: 'avg', label: 'Average of V<sub>c</sub>', unit: 'V' }],
    tran: (v) => ({ net: [['V', '1', '0', (t) => (((t * v.f) % 1 + 1) % 1 < 0.5 ? v.Vl : v.Vh)], ['R', '1', '2', v.R], ['C', '2', '0', v.C]], t0: 0, t1: Math.ceil(12 * v.R * v.C * v.f + 2) / v.f, steps: 40000, abs: 2e-5,
      probe: (r) => ({ pp: r.max('2', r.t1 - 1 / v.f, r.t1) - r.min('2', r.t1 - 1 / v.f, r.t1), avg: r.avg('2', r.t1 - 1 / v.f, r.t1) }) }),
    hints: ['Find V<sub>max</sub> and V<sub>min</sub> exactly as on the paper. Peak-to-peak is the gap between them.', 'The average of the capacitor voltage equals the average of the source.'],
    sol: (v, a) => step('1 · Half period and time constant', D(T`\frac{T}{2} = \frac{1}{2f} = ${st(a.T / 2, 's')}, \qquad \tau = RC = ${st(a.tau, 's')}, \qquad x = e^{-T/(2\tau)} = ${U.num(a.x, 4)}`), 'x is how much of the gap is left after one half cycle. It is used in both halves.') +
      step('2 · One equation per half', D(T`V_{max} = V_h + (V_{min} - V_h)\,x \qquad\qquad V_{min} = V_l + (V_{max} - V_l)\,x`), 'High half: starts at V<sub>min</sub>, heads for V<sub>h</sub>, ends at V<sub>max</sub>. Low half: starts at V<sub>max</sub>, heads for V<sub>l</sub>, ends at V<sub>min</sub>. Steady state means these join up.') +
      step('3 · Solve the pair', D(T`V_{max} = V_l + \frac{V_h - V_l}{1 + x} = ${st(a.Vmax, 'V', 4)} \qquad V_{min} = V_l + \frac{(V_h - V_l)\,x}{1 + x} = ${st(a.Vmin, 'V', 4)}`) + LK.sqPlot(v, a), 'Substitute one into the other.') +
      step('4 · (a) Peak-to-peak', D(T`V_{max} - V_{min} = (V_h - V_l)\,\frac{1 - x}{1 + x} = ${U.num(v.Vh - v.Vl)}\times\frac{${U.num(1 - a.x, 4)}}{${U.num(1 + a.x, 4)}} = \boxed{${st(a.pp, 'V')}}`), 'Subtract the two results.') +
      step('5 · (b) Average', D(T`\overline{V_c} = \frac{V_h + V_l}{2} = \boxed{${st(a.avg, 'V')}}`), 'No DC current can flow through a capacitor, so on average there is no drop across R. The capacitor sits at the average of the source, and a 50% square wave averages half way between its levels.') +
      tip('AUT25 asked for the period, V<sub>max</sub> and V<sub>min</sub>. A resit on the same circuit can ask for the ripple or the average. Steps 1 to 3 are the same every time.'),
  });
  // ---- square wave into a divider, capacitor across the bottom resistor (changed circuit)
  // x.gap: draw C as an open gap (a settled capacitor). x.short: draw Vs as a wire (source switched off).
  F.sqdiv = (v, x = {}) => w(
    (x.short ? S.wire([[40, 60], [40, 190]]) : S.Vsq([40, 60], [40, 190], { lab: 'Vs', side: 'left' })) +
    S.R([40, 60], [170, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.R([170, 60], [170, 190], { lab: 'R2', side: 'left', val: val(x, v, 'R2', 'Ω') }) +
    S.wire([[170, 60], [290, 60]]) +
    (x.gap ? S.wire([[290, 60], [290, 104]]) + S.wire([[290, 146], [290, 190]]) +
      `<circle cx="290" cy="108" r="4" fill="var(--bg-card)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="290" cy="142" r="4" fill="var(--bg-card)" stroke="var(--ink)" stroke-width="1.6"/>` +
      S.text([262, 129], 'gap', { cls: 'sv' })
      : S.C([290, 60], [290, 190], { lab: 'C', side: 'left', val: val(x, v, 'C', 'F') })) +
    S.wire([[40, 190], [290, 190]]) + S.gnd([105, 190]) + S.dot([170, 60]) + S.dot([170, 190]) +
    S.vmark([322, 78], [322, 172], 'V<tspan class="ssub" dy="4">c</tspan>', { dx: 4 }) + (x.extra || ''), 380, 235);
  const sqdivPlot = (v, a) => S.plot({ w: 340, h: 200, x: [0, 2 * a.T], y: [Math.min(0, v.Vl), v.Vh * 1.08],
    curves: [{ f: (t) => ((t % a.T) < a.T / 2 ? v.Vl : v.Vh), c: 'var(--muted)', dash: 1, w: 1.4, n: 400 },
      { f: (t) => { const u = t % a.T; return u < a.T / 2 ? a.Tl + (a.Vmax - a.Tl) * E(-u / a.tau) : a.Th + (a.Vmin - a.Th) * E(-(u - a.T / 2) / a.tau); }, n: 400 }],
    marks: [{ y: a.Vmax, t: U.num(a.Vmax) }, { y: a.Vmin, t: U.num(a.Vmin) }], xm: [{ x: a.T / 2, t: 'T/2' }, { x: a.T, t: 'T' }, { x: 2 * a.T, t: '2T' }], yl: 'Vc (V)   - - Vs' });
  LK.add({
    id: 'new-tr-sq2', topic: 'trans', src: src('changed circuit', 'aut25-3', '50 marks'),
    title: 'Square wave into a divider with C: steady-state max and min',
    params: { Vl: p(0, 'V', null, 0, pk([0, 0, 1, 2])), Vh: p(10, 'V', null, 0, pk([5, 6, 8, 10, 12])), f: p(2000, 'Hz', null, 0, pk([1e3, 2e3, 5e3])), R1: p(10e3, 'Ω', null, 0, pk([4700, 10e3, 22e3])), R2: p(15e3, 'Ω', null, 0, pk([10e3, 15e3, 22e3, 33e3])), C: p(47e-9, 'F', null, 0, pk([22e-9, 47e-9, 100e-9])) },
    hideParams: ['Vl', 'Vh', 'f'],
    lead: (v) => `V<sub>s</sub> is a square wave between ${U.given(v.Vl, 'V')} (low) and ${U.given(v.Vh, 'V')} (high), frequency ${U.given(v.f, 'Hz')}, 50% duty cycle (low for the first half of each cycle, high for the second half).`,
    ask: 'After the initial transient has passed: (a) sketch V<sub>c</sub>(t), (b) find its period, (c) its maximum and (d) its minimum.',
    fig: (v) => F.sqdiv(v),
    calc: (v) => { const k = v.R2 / (v.R1 + v.R2), Rth = par(v.R1, v.R2), Th = v.Vh * k, Tl = v.Vl * k; return { ...LK.sqCalc({ Vl: Tl, Vh: Th, f: v.f, R: Rth, C: v.C }), k, Rth, Th, Tl }; },
    answers: [{ k: 'T', label: 'Period', unit: 's' }, { k: 'Vmax', label: 'V<sub>c,max</sub>', unit: 'V' }, { k: 'Vmin', label: 'V<sub>c,min</sub>', unit: 'V' }],
    tran: (v) => { const tau = par(v.R1, v.R2) * v.C; return { net: [['V', '1', '0', (t) => (((t * v.f) % 1 + 1) % 1 < 0.5 ? v.Vl : v.Vh)], ['R', '1', '2', v.R1], ['R', '2', '0', v.R2], ['C', '2', '0', v.C]], t0: 0, t1: Math.ceil(12 * tau * v.f + 2) / v.f, steps: 40000, abs: 2e-5,
      probe: (r) => ({ Vmax: r.max('2', r.t1 - 1 / v.f, r.t1), Vmin: r.min('2', r.t1 - 1 / v.f, r.t1) }) }; },
    hints: ['Where is V<sub>c</sub> heading while the source is high? Treat C as a gap: R<sub>1</sub> and R<sub>2</sub> are a divider.', 'For τ, switch the source off (a wire). What resistance does C see between its two ends?'],
    sol: (v, a) => step('(b) · Period', D(T`T = \frac{1}{f} = \frac{1}{${gt(v.f, 'Hz')}} = \boxed{${st(a.T, 's')}}`), 'The circuit settles to a waveform with the <b>same period</b> as the source.') +
      step('Targets: where V<sub>c</sub> is heading in each half',
        cfig({ R2: 'a', R1: 'b' }, () => F.sqdiv(v, { noval: true, gap: true })) +
        D(T`V_h = V_{s,\text{high}}\times\frac{${ca('R_2')}}{${cb('R_1')} + ${ca('R_2')}} = ${gt(v.Vh, 'V')}\times\frac{${gt(v.R2, 'Ω')}}{${gt(v.R1, 'Ω')} + ${gt(v.R2, 'Ω')}} = ${st(a.Th, 'V')}`) +
        D(T`V_l = V_{s,\text{low}}\times\frac{R_2}{R_1 + R_2} = ${v.Vl ? gt(v.Vl, 'V') : T`0\,\mathrm{V}`}\times${U.num(a.k, 4)} = ${a.Tl ? st(a.Tl, 'V') : T`0\,\mathrm{V}`}`),
        'If the source stayed high for ever, the capacitor would become a gap. Then R<sub>1</sub> and R<sub>2</sub> are a plain divider and C sits across R<sub>2</sub>. So V<sub>c</sub> heads for the <b>divider voltage</b>, not the full source voltage.') +
      step('Time constant', F.sqdiv(v, { noval: true, short: true }) +
        D(T`R_{seen} = R_1 \parallel R_2 = \frac{${gt(v.R1, 'Ω')}\times${gt(v.R2, 'Ω')}}{${gt(v.R1, 'Ω')} + ${gt(v.R2, 'Ω')}} = ${st(a.Rth, 'Ω')}`) +
        D(T`\tau = R_{seen}\,C = ${st(a.Rth, 'Ω')}\times${gt(v.C, 'F')} = ${st(a.tau, 's')}`),
        'Switch the source off (a wire). Looking out from the capacitor, R<sub>1</sub> and R<sub>2</sub> both run from the top node to ground, so they are in parallel.') +
      step('Shrink factor x', D(T`\frac{T}{2} = ${st(a.T / 2, 's')}, \qquad x = e^{-(T/2)/\tau} = e^{-${U.num(a.T / 2 / a.tau, 4)}} = ${U.num(a.x, 4)}`), 'x is the fraction of the gap that is <b>left</b> after one half-cycle. The same x works for both halves.') +
      step('(c), (d) · Max and min', D(T`V_{max} = V_l + \frac{V_h - V_l}{1+x} = ${U.num(a.Tl)} + \frac{${U.num(a.Th - a.Tl)}}{1+${U.num(a.x, 4)}} = \boxed{${st(a.Vmax, 'V')}}`) +
        D(T`V_{min} = V_l + \frac{(V_h - V_l)\,x}{1+x} = ${U.num(a.Tl)} + \frac{${U.num(a.Th - a.Tl)}\times${U.num(a.x, 4)}}{1+${U.num(a.x, 4)}} = \boxed{${st(a.Vmin, 'V')}}`),
        'The same two formulas as the plain RC circuit, with the <b>targets</b> from above in place of the source voltages.') +
      step('(a) · Sketch', sqdivPlot(v, a), 'Low half: V<sub>c</sub> decays from V<sub>max</sub> to V<sub>min</sub>. High half: it rises back to V<sub>max</sub>. Label both levels, T/2 and T. It never gets near the top of the square wave, because it is only heading for ' + U.given(a.Th, 'V') + '.') +
      trap('Using the source voltages as the targets, or τ = R<sub>1</sub>C. The capacitor sees the divider: targets × R<sub>2</sub>/(R<sub>1</sub>+R<sub>2</sub>), and R<sub>1</sub>∥R<sub>2</sub> for τ.') +
      tip('Check: V<sub>max</sub> + V<sub>min</sub> = V<sub>h</sub> + V<sub>l</sub> = ' + U.num(a.Th + a.Tl) + ' V.'),
  });
  // ---- pulse into a divider, capacitor across the bottom resistor (changed circuit)
  LK.add({
    id: 'new-tr-pulse2', topic: 'trans', src: src('changed circuit', 'aut24-1b'),
    title: 'Voltage pulse into a divider with C → capacitor voltage after the pulse',
    params: { Vp: p(6, 'V', null, 0, pk([3, 5, 6, 10])), tp: p(200e-6, 's', null, 0, pk([100e-6, 200e-6, 300e-6])), R1: p(10e3, 'Ω', null, 0, pk([4700, 10e3, 22e3])), R2: p(15e3, 'Ω', null, 0, pk([10e3, 15e3, 22e3, 33e3])), C: p(47e-9, 'F', null, 0, pk([22e-9, 47e-9])), dt: p(150e-6, 's', null, 0, pk([100e-6, 150e-6, 200e-6])) },
    hideParams: ['Vp', 'tp', 'dt'],
    lead: (v) => `V<sub>s</sub> has been at 0 V for a long time. At t = 0 it steps up to ${U.given(v.Vp, 'V')}, stays there for ${U.given(v.tp, 's')}, then steps back to 0 V and stays there.`,
    ask: (v) => `Calculate the capacitor voltage V<sub>c</sub> at time t = ${U.given(v.tp + v.dt, 's')}.`,
    fig: (v) => F.sqdiv(v),
    calc: (v) => { const k = v.R2 / (v.R1 + v.R2), Rth = par(v.R1, v.R2), tau = Rth * v.C, Vt = v.Vp * k, V1 = Vt * (1 - E(-v.tp / tau)); return { k, Rth, tau, Vt, V1, Vc: V1 * E(-v.dt / tau) }; },
    answers: [{ k: 'Vc', label: 'V<sub>c</sub>(t)', unit: 'V' }],
    tran: (v) => ({ net: [['V', '1', '0', (t) => (t >= 0 && t < v.tp ? v.Vp : 0)], ['R', '1', '2', v.R1], ['R', '2', '0', v.R2], ['C', '2', '0', v.C]], t0: -v.tp * 0.1, t1: v.tp + v.dt, steps: 40000, tol: 1.5e-2, probe: (r) => ({ Vc: r.end('2') }) }),
    hints: ['Where is V<sub>c</sub> heading while the pulse is on? Treat C as a gap: R<sub>1</sub> and R<sub>2</sub> are a divider.', 'For τ, switch the source off (a wire). Then two stages, as on the paper.'],
    sol: (v, a) => step('1 · Time constant', F.sqdiv(v, { noval: true, short: true }) +
        D(T`R_{seen} = R_1 \parallel R_2 = \frac{${gt(v.R1, 'Ω')}\times${gt(v.R2, 'Ω')}}{${gt(v.R1, 'Ω')} + ${gt(v.R2, 'Ω')}} = ${st(a.Rth, 'Ω')}`) + D(T`\tau = R_{seen}\,C = ${st(a.Rth, 'Ω')}\times${gt(v.C, 'F')} = ${st(a.tau, 's')}`),
        'Switch the source off (a wire). From the capacitor, R<sub>1</sub> and R<sub>2</sub> both run from the top node to ground, so they are in parallel. The same τ applies in both stages.') +
      step('2 · Target while the pulse is on', cfig({ R2: 'a', R1: 'b' }, () => F.sqdiv(v, { noval: true, gap: true })) +
        D(T`V_c(\infty) = V_p\times\frac{${ca('R_2')}}{${cb('R_1')} + ${ca('R_2')}} = ${gt(v.Vp, 'V')}\times\frac{${gt(v.R2, 'Ω')}}{${gt(v.R1, 'Ω')} + ${gt(v.R2, 'Ω')}} = ${st(a.Vt, 'V')}`),
        'If the pulse stayed on for ever the capacitor would be a gap, and it sits across R<sub>2</sub>. So it heads for the divider voltage, not the full pulse voltage.') +
      step(`3 · Stage 1: pulse on (0 → ${U.given(v.tp, 's')})`, D(T`V_c(t_p) = V_c(\infty)\left(1 - e^{-t_p/\tau}\right) = ${st(a.Vt, 'V')}\left(1 - e^{-${U.num(v.tp / a.tau, 4)}}\right) = ${st(a.V1, 'V', 4)}`), 'Start value 0 V (the capacitor was empty). Run the formula up to the end of the pulse and write down where it got to.') +
      step('4 · Stage 2: pulse off', D(T`V_c(t) = V_c(t_p)\,e^{-(t - t_p)/\tau} = ${st(a.V1, 'V', 4)}\times e^{-${U.num(v.dt / a.tau, 4)}} = \boxed{${st(a.Vc, 'V')}}`) +
        S.plot({ x: [0, (v.tp + v.dt) * 1.5], y: [0, a.Vt * 1.25], curves: [{ f: (t) => (t < v.tp ? a.Vt * (1 - E(-t / a.tau)) : a.V1 * E(-(t - v.tp) / a.tau)) }], xm: [{ x: v.tp, t: 'pulse ends' }, { x: v.tp + v.dt, t: 't' }], yl: 'Vc (V)', marks: [{ y: a.Vt, t: 'target' }] }),
        'New start value: what stage 1 reached (capacitor voltage cannot jump). New target: 0 V. The clock restarts at the end of the pulse: t − t<sub>p</sub> = ' + U.given(v.dt, 's') + '.') +
      trap('Using the full pulse voltage as the target, or τ = R<sub>1</sub>C. The capacitor sees the divider: target × R<sub>2</sub>/(R<sub>1</sub>+R<sub>2</sub>), and R<sub>1</sub>∥R<sub>2</sub> for τ.'),
  });
  LK.Fnew = F;
})(typeof window !== 'undefined' ? window : globalThis);
