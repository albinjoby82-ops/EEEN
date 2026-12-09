// EXAM-STYLE TWINS of this year's homework (Autumn 2026/27).
// The exam papers reuse a circuit and ask for a different quantity, so each twin is either the SAME homework circuit
// asking for something else, or a CHANGED circuit that needs the same method. Checked by tests/verify.mjs like everything else.
(function (G) {
  const { S, U, B, LK } = G;
  const { D, step, trap, tip, w, p, rR, pk, T, st, gt, par, cfig, ca, cb, cc } = B;
  const { val, n4, sub, dvs } = B.hwkit, F = B.hwF;
  const Z = U.Z, TAU = 2 * Math.PI, dB = (x) => 20 * Math.log10(x);
  const Q = (id) => LK.byId[id];
  // the homework question's own values, without the student-number symbols
  const ps = (id, extra) => { const o = {}; Object.entries(Q(id).params).forEach(([k, q]) => { o[k] = { ...q, sym: null }; }); return Object.assign(o, extra || {}); };
  const tw = (base, kind = 'same circuit', marks = '20%') => { const b = Q(base).src.label.replace(' · ', ' ');
    return { type: 'new', q: kind, hwOf: base, label: `New question · ${kind === 'same circuit' ? 'same circuit as ' + b + ', asks something else' : 'changed circuit, same method as ' + b}`, marks }; };
  const pol = (z, u) => `${n4(Z.abs(z))}${u ? '\\,\\mathrm{' + u + '}' : ''}\\angle ${n4(Z.deg(z))}^\\circ`;

  // ================================================================ 1.7 SUPERPOSITION
  const supNet = (v, Is, Vs) => [['I', '0', 'a', Is], ['R', 'a', '0', v.R1], ['R', 'a', 'b', v.R2], ['R', 'b', '0', v.R3], ['R', 'b', 'c', v.R4], ['V', 'c', 'd', Vs], ['R', 'd', '0', v.R5]];
  LK.add({
    id: 'hwx-sup-v', topic: 'dc', src: tw('hw1-1c'),
    title: 'Superposition → the voltage at node b',
    params: ps('hw1-1c'),
    ask: 'Use superposition to calculate the voltage at node b (relative to ground) when (i) I<sub>s</sub> acts alone, (ii) V<sub>s</sub> acts alone, and (iii) both sources are on.',
    fig: (v) => F.h1c(v, { noI: true }),
    calc: (v) => { const a = Q('hw1-1c').calc(v), ebi = a.eb, ebii = v.Vs * a.Rb / (a.R45 + a.Rb); return { ...a, ebi, ebii, ebt: ebi + ebii }; },
    answers: [{ k: 'ebi', label: '(i) e<sub>b</sub>, I<sub>s</sub> alone', unit: 'V' }, { k: 'ebii', label: '(ii) e<sub>b</sub>, V<sub>s</sub> alone', unit: 'V' }, { k: 'ebt', label: '(iii) e<sub>b</sub>, both', unit: 'V' }],
    net: (v) => supNet(v, v.Is, v.Vs), probe: (m) => ({ ebt: m.v('b') }),
    chk: (v, a) => [['Is alone', U.mna(supNet(v, v.Is, 0)).v('b'), a.ebi], ['Vs alone', U.mna(supNet(v, 0, v.Vs)).v('b'), a.ebii]],
    hints: ['V<sub>s</sub> off is a wire. I<sub>s</sub> off is a gap.', 'With V<sub>s</sub> alone, node b sits on a divider: R<sub>4</sub> + R<sub>5</sub> on one side, R<sub>3</sub> ∥ (R<sub>1</sub> + R<sub>2</sub>) on the other.'],
    sol: (v, a) => step('1 · (i) I<sub>s</sub> alone', cfig({ R1: 'a', R2: 'b', R3: 'c', R4: 'c', R5: 'c' }, () => F.h1c(v, { noval: true, kill: 'Vs', noI: true })) + D(T`${cc(T`R_p = R_3 \parallel (R_4 + R_5) = ${st(a.Rp, 'Ω', 4)}`)}`) +
        D(T`I(R_2) = I_s\,\frac{${ca('R_1')}}{${ca('R_1')} + ${cb('R_2')} + ${cc('R_p')}} = ${st(a.I2, 'A', 4)} \qquad e_b = I(R_2)\,R_p = \boxed{${st(a.ebi, 'V')}}`),
        'V<sub>s</sub> becomes a wire. R<sub>4</sub> and R<sub>5</sub> are then in series, in parallel with R<sub>3</sub>. I<sub>s</sub> splits between R<sub>1</sub> and the path through R<sub>2</sub>. The current that goes through R<sub>2</sub> flows on down through R<sub>p</sub>.') +
      step('2 · (ii) V<sub>s</sub> alone', F.h1c(v, { noval: true, kill: 'Is', noI: true }) + D(T`R_b = R_3 \parallel (R_1 + R_2) = ${st(a.Rb, 'Ω', 4)}`) + D(T`e_b = V_s\,\frac{R_b}{R_4 + R_5 + R_b} = ${gt(v.Vs, 'V')}\times\frac{${n4(a.Rb)}}{${n4(a.R45)} + ${n4(a.Rb)}} = \boxed{${st(a.ebii, 'V')}}`),
        'I<sub>s</sub> becomes a gap. One loop is left: V<sub>s</sub>, R<sub>4</sub>, R<sub>b</sub>, R<sub>5</sub>. Node b is the top of R<sub>b</sub>, so it gets R<sub>b</sub>\'s share of V<sub>s</sub>.') +
      step('3 · (iii) Add them', D(T`e_b = ${st(a.ebi, 'V')} + ${st(a.ebii, 'V')} = \boxed{${st(a.ebt, 'V')}}`), 'Both sources push node b up, so both parts are positive.') +
      tip('Check against the homework answer: I(R<sub>5</sub>) = (V<sub>s</sub> − e<sub>b</sub>)/(R<sub>4</sub> + R<sub>5</sub>) = ' + U.si((v.Vs - a.ebt) / a.R45, 'A') + '. Same circuit, same numbers, different question.'),
  });

  F.sup2 = (v, x = {}) => w(
    (x.kill === 'Va' ? S.wire([[40, 60], [40, 190]], { hl: true }) : S.V([40, 60], [40, 190], { lab: 'Va', side: 'left', val: val(x, v, 'Va', 'V') })) + S.R([40, 60], [160, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.R([160, 60], [160, 190], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.R([160, 60], [280, 60], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) +
    (x.kill === 'Vb' ? S.wire([[280, 60], [280, 190]], { hl: true }) : S.V([280, 60], [280, 190], { lab: 'Vb', val: val(x, v, 'Vb', 'V') })) + S.wire([[40, 190], [280, 190]]) + S.gnd([100, 190]) + S.dot([160, 60]) + S.dot([160, 190]) +
    S.arrow([160, 84], 'd', 'I(R2)', { tx: 150, ty: 89, anchor: 'end' }), 350, 235);
  const sup2Net = (v, Va, Vb) => [['V', 'a', '0', Va], ['R', 'a', 'n', v.R1], ['R', 'n', '0', v.R2], ['R', 'n', 'b', v.R3], ['V', 'b', '0', Vb]];
  LK.add({
    id: 'hwx-sup2', topic: 'dc', src: tw('hw1-1c', 'changed circuit'),
    title: 'Superposition with two voltage sources',
    params: { Va: p(9, 'V', null, 0, pk([6, 9, 12])), Vb: p(5, 'V', null, 0, pk([3, 5])), R1: p(1000, 'Ω', null, 0, rR()), R2: p(2200, 'Ω', null, 0, rR()), R3: p(4700, 'Ω', null, 0, rR()) },
    ask: 'Use superposition to calculate the current I(R<sub>2</sub>), flowing downwards, due to (i) V<sub>a</sub> alone, (ii) V<sub>b</sub> alone, and (iii) both sources.',
    fig: (v) => F.sup2(v),
    calc: (v) => { const Pa = par(v.R2, v.R3), ea = v.Va * Pa / (v.R1 + Pa), Ia = ea / v.R2, Pb = par(v.R1, v.R2), eb = v.Vb * Pb / (v.R3 + Pb), Ib = eb / v.R2; return { Pa, ea, Ia, Pb, eb, Ib, I2: Ia + Ib }; },
    answers: [{ k: 'Ia', label: '(i) I(R<sub>2</sub>), V<sub>a</sub> alone', unit: 'A' }, { k: 'Ib', label: '(ii) I(R<sub>2</sub>), V<sub>b</sub> alone', unit: 'A' }, { k: 'I2', label: '(iii) I(R<sub>2</sub>), both', unit: 'A' }],
    net: (v) => sup2Net(v, v.Va, v.Vb), probe: (m, v) => ({ I2: m.v('n') / v.R2 }),
    chk: (v, a) => [['Va alone', U.mna(sup2Net(v, v.Va, 0)).v('n') / v.R2, a.Ia], ['Vb alone', U.mna(sup2Net(v, 0, v.Vb)).v('n') / v.R2, a.Ib]],
    hints: ['A voltage source that is off is a wire. With V<sub>b</sub> off, R<sub>3</sub> runs from the middle node to ground.', 'Each case is a divider: one resistor on top, a parallel pair underneath.'],
    sol: (v, a) => step('1 · (i) V<sub>a</sub> alone', cfig({ R2: 'a', R3: 'a', R1: 'b' }, () => F.sup2(v, { noval: true, kill: 'Vb' })) + D(T`e = V_a\,\frac{${ca('R_2 \\parallel R_3')}}{${cb('R_1')} + ${ca('R_2 \\parallel R_3')}} = ${gt(v.Va, 'V')}\times\frac{${n4(a.Pa)}}{${n4(v.R1)} + ${n4(a.Pa)}} = ${st(a.ea, 'V', 4)}`) +
        D(T`I(R_2)_{(i)} = \frac{e}{R_2} = \boxed{${st(a.Ia, 'A')}}`), 'V<sub>b</sub> becomes a wire, so R<sub>3</sub> now goes from the middle node to ground, in parallel with R<sub>2</sub>. R<sub>1</sub> sits on top of that pair: a divider.') +
      step('2 · (ii) V<sub>b</sub> alone', F.sup2(v, { noval: true, kill: 'Va' }) + D(T`e = V_b\,\frac{R_1 \parallel R_2}{R_3 + R_1 \parallel R_2} = ${gt(v.Vb, 'V')}\times\frac{${n4(a.Pb)}}{${n4(v.R3)} + ${n4(a.Pb)}} = ${st(a.eb, 'V', 4)}`) +
        D(T`I(R_2)_{(ii)} = \frac{e}{R_2} = \boxed{${st(a.Ib, 'A')}}`), 'Mirror image: V<sub>a</sub> becomes a wire, so R<sub>1</sub> is now in parallel with R<sub>2</sub>, and R<sub>3</sub> is the top of the divider.') +
      step('3 · (iii) Add them', D(T`I(R_2) = ${st(a.Ia, 'A')} + ${st(a.Ib, 'A')} = \boxed{${st(a.I2, 'A')}}`), 'Both currents flow downwards in R<sub>2</sub>, so they add.') +
      tip('Same answer as one KCL at the middle node. Superposition is slower here, but when a question says "due to each source", this is the method it wants.'),
  });

  // ================================================================ 1.8 CONTROLLED-VOLTAGE-SOURCE AMPLIFIER
  const vcNet = (v, load) => [['V', 's', '0', v.Vs], ['R', 's', 'i', v.Rs], ['R', 'i', '0', v.R3], ['G', '0', 'o', 'i', '2', v.A / v.R4], ['R', 'o', '0', v.R4], ['R', 'o', '2', v.R1], ['R', '2', '0', v.R2], ['R', 'o', '0', load]];
  LK.add({
    id: 'hwx-vcvs-g', topic: 'dc', src: tw('hw1-q2', 'same circuit', '20%'),
    title: 'VCVS amplifier → gain in dB and output resistance',
    params: ps('hw1-q2'), hideParams: ['RL'],
    lead: 'The diamond is a voltage-controlled voltage source worth A × v<sub>d</sub>, where v<sub>d</sub> = v(in) − v(2). Its control terminals draw no current. No load is connected.',
    ask: 'Calculate (a) the open-circuit voltage gain V<sub>o/c</sub>/V<sub>s</sub>, (b) that gain in dB, and (c) the output resistance R<sub>out</sub> seen at the output terminal.',
    fig: (v) => F.h1q(v, { open: true }),
    calc: (v) => { const a = Q('hw1-q2').calc(v), Av = a.Voc / v.Vs; return { ...a, Av, AdB: dB(Av), ideal: a.k * (1 + v.R1 / v.R2) }; },
    answers: [{ k: 'Av', label: 'V<sub>o/c</sub>/V<sub>s</sub>', unit: '' }, { k: 'AdB', label: 'Gain', unit: 'dB' }, { k: 'Rout', label: 'R<sub>out</sub>', unit: 'Ω' }],
    chk: (v, a, { ac }) => { const voc = ac(vcNet(v, 1e15), 0).v('o')[0], isc = ac(vcNet(v, 1e-9), 0).v('o')[0] / 1e-9; return [['Av', voc / v.Vs, a.Av, 1e-5], ['Rout', voc / isc, a.Rout, 1e-4]]; },
    hints: ['Open circuit: the current through R<sub>4</sub> can only go on through R<sub>1</sub> and R<sub>2</sub>.', 'R<sub>out</sub> = (open-circuit voltage) / (short-circuit current).'],
    sol: (v, a) => step('1 · Input divider and feedback divider', D(T`v_{in} = V_s\,\frac{R_3}{R_s + R_3} \qquad v_2 = V_{out}\,\frac{R_2}{R_1 + R_2} \qquad v_d = v_{in} - v_2`), 'The control terminals draw no current, so both are plain dividers.') +
      step('2 · KCL at the output, no load', cfig({ R4: 'a', R1: 'b', R2: 'b' }, () => F.h1q(v, { noval: true, open: true })) + D(T`${ca(T`\frac{A\,v_d - V_{out}}{R_4}`)} = ${cb(T`\frac{V_{out}}{R_1 + R_2}`)} \;\Rightarrow\; V_{o/c} = \frac{A\,v_{in}}{1 + \dfrac{A R_2 + R_4}{R_1 + R_2}}`),
        'What arrives through R<sub>4</sub> leaves through R<sub>1</sub> and R<sub>2</sub>. Put in v<sub>d</sub> and collect V<sub>out</sub>.') +
      step('3 · (a) and (b) The gain', D(T`\frac{V_{o/c}}{V_s} = \frac{${st(a.Voc, 'V', 4)}}{${gt(v.Vs, 'V')}} = \boxed{${n4(a.Av)}} \qquad 20\log_{10}(${n4(a.Av)}) = \boxed{${U.num(a.AdB, 3)}\ \mathrm{dB}}`), 'A voltage ratio in dB is 20 log<sub>10</sub> of the ratio.') +
      step('4 · (c) Output resistance', D(T`I_{s/c} = \frac{A\,v_{in}}{R_4} \qquad R_{out} = \frac{V_{o/c}}{I_{s/c}} = \frac{R_4\,(R_1 + R_2)}{R_1 + R_2 + A R_2 + R_4} = \boxed{${st(a.Rout, 'Ω')}}`), 'With the output shorted, v<sub>2</sub> = 0, so the diamond puts A·v<sub>in</sub> across R<sub>4</sub>. Open-circuit voltage over short-circuit current is the Thévenin resistance.') +
      tip('Because A is huge the gain is almost exactly (R<sub>3</sub>/(R<sub>s</sub> + R<sub>3</sub>)) × (1 + R<sub>1</sub>/R<sub>2</sub>) = ' + n4(a.ideal) + ', and the feedback shrinks R<sub>4</sub> = ' + U.given(v.R4, 'Ω') + ' to a few milliohms.'),
  });

  F.vinv = (v, x = {}) => w(
    S.V([40, 110], [40, 230], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.R([40, 110], [170, 110], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.wire([[170, 110], [170, 50]]) +
    S.R([170, 50], [320, 50], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.wire([[320, 50], [320, 110]]) + dvs(320, 110, 230, '−A·' + sub('v', 'x')) + S.wire([[320, 110], [390, 110]]) + S.flag([390, 110], 'out', 'right') +
    S.wire([[40, 230], [320, 230]]) + S.gnd([180, 230]) + S.dot([170, 110]) + S.dot([320, 110]) + S.flag([170, 110], 'x', 'down'), 460, 265);
  LK.add({
    id: 'hwx-vcvs-inv', topic: 'dc', src: tw('hw1-q2', 'changed circuit'),
    title: 'Inverting amplifier built from a VCVS',
    params: { Vs: p(0.5, 'V', null, 0, pk([0.2, 0.5, 1])), R1: p(1000, 'Ω', null, 0, rR(1000, 4700)), R2: p(10e3, 'Ω', null, 0, pk([10e3, 22e3, 47e3])), A: p(100, 'V/V', null, 0, pk([50, 100, 1000])) },
    lead: 'The diamond is a voltage-controlled voltage source. It holds the output at −A × v<sub>x</sub>, where v<sub>x</sub> is the voltage at node x. Its control terminal draws no current.',
    ask: 'Calculate (a) the gain V<sub>out</sub>/V<sub>s</sub>, (b) V<sub>out</sub>, and (c) the voltage v<sub>x</sub>.',
    fig: (v) => F.vinv(v),
    calc: (v) => { const H = -v.A * v.R2 / (v.R2 + (v.A + 1) * v.R1), Vout = H * v.Vs; return { H, Vout, vx: -Vout / v.A, ideal: -v.R2 / v.R1 }; },
    answers: [{ k: 'H', label: 'V<sub>out</sub>/V<sub>s</sub>', unit: '' }, { k: 'Vout', label: 'V<sub>out</sub>', unit: 'V' }, { k: 'vx', label: 'v<sub>x</sub>', unit: 'V' }],
    chk: (v, a, { ac }) => { const s = ac([['V', 's', '0', v.Vs], ['R', 's', 'x', v.R1], ['R', 'x', 'o', v.R2], ['G', '0', 'o', '0', 'x', v.A / 1e-3], ['R', 'o', '0', 1e-3]], 0); return [['Vout', s.v('o')[0], a.Vout, 1e-4], ['vx', s.v('x')[0], a.vx, 1e-4]]; },
    hints: ['One unknown node (x). The output is tied to it: V<sub>out</sub> = −A v<sub>x</sub>.', 'KCL at x, then replace v<sub>x</sub> by −V<sub>out</sub>/A.'],
    sol: (v, a) => step('1 · What the diamond fixes', D(T`V_{out} = -A\,v_x \;\Rightarrow\; v_x = -\frac{V_{out}}{A}`), 'The control terminal draws no current, so every bit of current in R<sub>1</sub> goes on through R<sub>2</sub>.') +
      step('2 · KCL at node x', cfig({ R1: 'a', R2: 'b' }, () => F.vinv(v, { noval: true })) + D(T`${ca(T`\frac{v_x - V_s}{R_1}`)} + ${cb(T`\frac{v_x - V_{out}}{R_2}`)} = 0`), 'Two resistors leave node x: R<sub>1</sub> to the source, R<sub>2</sub> to the output.') +
      step('3 · (a) The gain', D(T`\frac{V_{out}}{V_s} = -\frac{A\,R_2}{R_2 + (A + 1)\,R_1} = -\frac{${n4(v.A)}\times${n4(v.R2)}}{${n4(v.R2)} + ${n4(v.A + 1)}\times${n4(v.R1)}} = \boxed{${n4(a.H)}}`), 'Put v<sub>x</sub> = −V<sub>out</sub>/A into step 2, multiply through by A R<sub>1</sub>R<sub>2</sub> and collect V<sub>out</sub>.') +
      step('4 · (b) and (c)', D(T`V_{out} = ${n4(a.H)}\times${gt(v.Vs, 'V')} = \boxed{${st(a.Vout, 'V')}} \qquad v_x = -\frac{V_{out}}{A} = \boxed{${st(a.vx, 'V')}}`), 'The input times the gain, then back through the diamond\'s rule.') +
      tip('Let A grow and the gain becomes −R<sub>2</sub>/R<sub>1</sub> = ' + n4(a.ideal) + ' while v<sub>x</sub> shrinks to zero. That is the inverting op-amp and its virtual ground. With A = ' + U.num(v.A) + ' you can still see the gap.'),
  });

  // ================================================================ 1.5 gm AMPLIFIER (HW 2 Q1(b) circuit)
  LK.add({
    id: 'hwx-gm-in', topic: 'dc', src: tw('hw2-1b'),
    title: 'g<sub>m</sub> amplifier with feedback → input current and input resistance',
    params: ps('hw2-1b'),
    lead: 'V<sub>in</sub> is a sinewave of amplitude V<sub>m</sub>. The diamond carries g<sub>m</sub> × V<sub>gs</sub>, where V<sub>gs</sub> is the voltage at node 2. Its control terminal draws no current.',
    ask: 'Calculate the amplitude of (a) the voltage at node 2, and (b) the current drawn from V<sub>in</sub>. Hence find (c) the input resistance R<sub>in</sub> = V<sub>in</sub>/I<sub>in</sub> seen by the source.',
    fig: (v) => F.h2b(v),
    calc: (v) => { const a = Q('hw2-1b').calc(v), V2 = v.Vm / (1 + v.Rg * (1 - a.Kk) / v.Rf), Iin = (v.Vm - V2) / v.Rg; return { ...a, V2, Iin, Rin: v.Vm / Iin, Rm: v.Rf / (1 - a.Kk) }; },
    answers: [{ k: 'V2', label: 'Amplitude at node 2', unit: 'V' }, { k: 'Iin', label: 'Amplitude of I<sub>in</sub>', unit: 'A' }, { k: 'Rin', label: 'R<sub>in</sub>', unit: 'Ω' }],
    ac: (v) => ({ w: 0, net: [['V', '1', '0', v.Vm], ['R', '1', '2', v.Rg], ['R', '2', '3', v.Rf], ['G', '3', '0', '2', '0', v.gm], ['R', '3', '0', v.Ro], ['R', '3', '0', v.RL]], probe: (s) => { const v2 = s.v('2')[0], i = (v.Vm - v2) / v.Rg; return { V2: v2, Iin: i, Rin: v.Vm / i }; } }),
    hints: ['KCL at node 3 gives v<sub>3</sub> = K v<sub>2</sub>, exactly as in the homework.', 'The current from the source is the current in R<sub>g</sub>.'],
    sol: (v, a) => step('1 · Node 3 first (as in the homework)', cfig({ Rf: 'a', 'gm·Vgs': 'b', Ro: 'c', RL: 'c' }, () => F.h2b(v, { noval: true })) + D(T`${ca(T`\frac{v_3 - v_2}{R_f}`)} + ${cb('g_m v_2')} + ${cc(T`\frac{v_3}{R_o} + \frac{v_3}{R_L}`)} = 0 \;\Rightarrow\; v_3 = K\,v_2, \quad K = ${n4(a.Kk)}`), 'Everything leaving node 3 adds to zero. That ties v<sub>3</sub> to v<sub>2</sub>.') +
      step('2 · (a) Node 2', D(T`\frac{v_2 - V_{in}}{R_g} + \frac{v_2 - K v_2}{R_f} = 0 \;\Rightarrow\; v_2 = \frac{V_m}{1 + \dfrac{R_g(1 - K)}{R_f}} = \frac{${gt(v.Vm, 'V')}}{1 + \dfrac{${n4(v.Rg)}\times${n4(1 - a.Kk)}}{${n4(v.Rf)}}} = \boxed{${st(a.V2, 'V')}}`), 'Only R<sub>g</sub> and R<sub>f</sub> carry current at node 2.') +
      step('3 · (b) Current from the source', D(T`I_{in} = \frac{V_m - v_2}{R_g} = \frac{${gt(v.Vm, 'V')} - ${st(a.V2, 'V', 4)}}{${n4(v.Rg)}} = \boxed{${st(a.Iin, 'A')}}`), 'Ohm\'s law on R<sub>g</sub>: it is the only part connected to the source.') +
      step('4 · (c) Input resistance', D(T`R_{in} = \frac{V_m}{I_{in}} = R_g + \frac{R_f}{1 - K} = ${n4(v.Rg)} + ${n4(a.Rm)} = \boxed{${st(a.Rin, 'Ω')}}`), 'Divide the source voltage by the current it supplies.') +
      tip('R<sub>f</sub> = ' + U.given(v.Rf, 'Ω') + ' looks like only ' + U.si(a.Rm, 'Ω') + ' from the input. Its far end swings the opposite way, K times as far, so (1 − K) times more current flows in it.'),
  });

  // ================================================================ 1.1 ONE UNKNOWN NODE (HW 1 Q1(a), Q1(b) circuits)
  LK.add({
    id: 'hwx-node-ps', topic: 'dc', src: tw('hw1-1a'),
    title: 'Current source into two resistors → voltage across the source and its power',
    params: ps('hw1-1a'),
    ask: 'Calculate (a) the voltage V across the current source I<sub>s</sub>, and (b) the power the source delivers.',
    fig: (v) => F.h1a(v, { noI: true, extra: S.vmark([78, 84], [78, 168], 'V', { dx: 14 }) }),
    calc: (v) => { const Rp = par(v.R2, v.R3), e = v.Is * Rp, V1 = v.Is * v.R1, Vsrc = e + V1; return { Rp, e, V1, Vsrc, P: Vsrc * v.Is }; },
    answers: [{ k: 'Vsrc', label: 'V across I<sub>s</sub>', unit: 'V' }, { k: 'P', label: 'Power delivered', unit: 'W' }],
    net: (v) => Q('hw1-1a').net(v), probe: (m, v) => ({ Vsrc: m.v('a'), P: m.v('a') * v.Is }),
    hints: ['I<sub>s</sub> flows through R<sub>1</sub>, then through R<sub>2</sub> ∥ R<sub>3</sub>. The source voltage is the sum of the two drops.', 'Power delivered = (voltage across the source) × I<sub>s</sub>.'],
    sol: (v, a) => step('1 · Follow the current', cfig({ R1: 'a', R2: 'b', R3: 'b' }, () => F.h1a(v, { noval: true, noI: true })) + D(T`V = ${ca('I_s R_1')} + ${cb('I_s\\,(R_2 \\parallel R_3)')}`), 'All of I<sub>s</sub> flows through R<sub>1</sub>, then splits between R<sub>2</sub> and R<sub>3</sub>. Walk from the top of the source down to ground: the voltage across the source is the drop on R<sub>1</sub> plus the drop on the parallel pair.') +
      step('2 · (a) Numbers', D(T`V = ${gt(v.Is, 'A')}\times${n4(v.R1)} + ${gt(v.Is, 'A')}\times${n4(a.Rp)} = ${st(a.V1, 'V', 4)} + ${st(a.e, 'V', 4)} = \boxed{${st(a.Vsrc, 'V')}}`), 'R<sub>2</sub> ∥ R<sub>3</sub> = ' + U.si(a.Rp, 'Ω', 4) + '.') +
      step('3 · (b) Power', D(T`P = V\,I_s = ${st(a.Vsrc, 'V', 4)}\times${gt(v.Is, 'A')} = \boxed{${st(a.P, 'W')}}`), 'The current leaves the source at its + end, so it is delivering power.') +
      trap('In the homework, R<sub>1</sub> did not matter for I(R<sub>2</sub>). For the <b>voltage across the source</b> it does. Same circuit, different question, different answer about R<sub>1</sub>.'),
  });
  LK.add({
    id: 'hwx-node-b4', topic: 'dc', src: tw('hw1-1b'),
    title: 'Two stacked sources → current in R<sub>4</sub> and power from V<sub>s1</sub>',
    params: ps('hw1-1b'),
    ask: 'Calculate (a) the total current supplied by the sources, (b) the current I(R<sub>4</sub>) flowing downwards in R<sub>4</sub>, and (c) the power delivered by V<sub>s1</sub>.',
    fig: (v) => F.h1b(v, { noI: true, extra: S.arrow([290, 224], 'd', 'I(R4)', { tx: 302, ty: 229 }) }),
    calc: (v) => { const a = Q('hw1-1b').calc(v), It = a.Vt / (a.Ra + a.Rb); return { ...a, It, I4: a.e / v.R4, P1: v.Vs1 * It }; },
    answers: [{ k: 'It', label: 'Total current', unit: 'A' }, { k: 'I4', label: 'I(R<sub>4</sub>)', unit: 'A' }, { k: 'P1', label: 'P(V<sub>s1</sub>)', unit: 'W' }],
    net: (v) => Q('hw1-1b').net(v), probe: (m, v) => ({ I4: m.v('m') / v.R4, It: (m.v('t') - m.v('m')) * (1 / v.R1 + 1 / v.R3) }),
    hints: ['The sources add. The resistors are two parallel pairs in series.', 'The same current flows through both sources.'],
    sol: (v, a) => step('1 · Reduce the circuit', cfig({ R1: 'a', R3: 'a', R2: 'b', R4: 'b' }, () => F.h1b(v, { noval: true, noI: true })) + D(T`V_{top} = V_{s1} + V_{s2} = ${gt(a.Vt, 'V')} \qquad ${ca(T`R_a = R_1 \parallel R_3 = ${st(a.Ra, 'Ω', 4)}`)} \qquad ${cb(T`R_b = R_2 \parallel R_4 = ${st(a.Rb, 'Ω', 4)}`)}`), 'Stacked sources add. R<sub>1</sub>, R<sub>3</sub> share both ends, and so do R<sub>2</sub>, R<sub>4</sub>.') +
      step('2 · (a) Total current', D(T`I = \frac{V_{top}}{R_a + R_b} = \frac{${gt(a.Vt, 'V')}}{${n4(a.Ra)} + ${n4(a.Rb)}} = \boxed{${st(a.It, 'A')}}`), 'One source, two resistances in series.') +
      step('3 · (b) Current in R<sub>4</sub>', D(T`e = I\,R_b = ${st(a.e, 'V', 4)} \qquad I(R_4) = \frac{e}{R_4} = \frac{${st(a.e, 'V', 4)}}{${n4(v.R4)}} = \boxed{${st(a.I4, 'A')}}`), 'The middle node is the voltage across the lower pair. R<sub>4</sub> is one of that pair.') +
      step('4 · (c) Power from V<sub>s1</sub>', D(T`P(V_{s1}) = V_{s1}\,I = ${gt(v.Vs1, 'V')}\times${st(a.It, 'A', 4)} = \boxed{${st(a.P1, 'W')}}`), 'The two sources are in series, so the same total current flows through each.'),
  });

  // ================================================================ 1.2 THEVENIN AND NORTON (HW 1 Q1(d), HW 2 Q1(c) circuits)
  LK.add({
    id: 'hwx-thev-n', topic: 'dc', src: tw('hw1-1d'),
    title: 'Thévenin equivalent of the Norton circuit, and the most power a load can get',
    params: ps('hw1-1d'), hideParams: ['RL'],
    ask: 'Calculate (a) the Thévenin voltage V<sub>th</sub> and (b) the Thévenin resistance R<sub>th</sub> between A and B. (c) What is the maximum power this network can deliver to a load resistor?',
    fig: (v) => F.h1d(v),
    calc: (v) => { const a = Q('hw1-1d').calc(v), R34 = v.R3 + v.R4, P = par(v.R2, R34), Vx = v.Vs * P / (v.R1 + P), Vth = Vx * v.R4 / R34; return { ...a, R34, P, Vx2: Vx, Vth, Rth: a.Rn, Pmax: Vth * Vth / (4 * a.Rn) }; },
    answers: [{ k: 'Vth', label: 'V<sub>th</sub>', unit: 'V' }, { k: 'Rth', label: 'R<sub>th</sub>', unit: 'Ω' }, { k: 'Pmax', label: 'Maximum load power', unit: 'W' }],
    net: (v) => [['V', 's', '0', v.Vs], ['R', 's', 'x', v.R1], ['R', 'x', '0', v.R2], ['R', 'x', 'A', v.R3], ['R', 'A', '0', v.R4]], probe: (m) => ({ Vth: m.v('A') }),
    chk: (v, a) => [['Pmax into Rth', Math.pow(U.mna([['V', 's', '0', v.Vs], ['R', 's', 'x', v.R1], ['R', 'x', '0', v.R2], ['R', 'x', 'A', v.R3], ['R', 'A', '0', v.R4], ['R', 'A', '0', a.Rth]]).v('A'), 2) / a.Rth, a.Pmax]],
    hints: ['V<sub>th</sub> is the voltage at A with nothing connected. Two dividers, one after the other.', 'Maximum power needs R<sub>L</sub> = R<sub>th</sub>. Then half of V<sub>th</sub> is across the load.'],
    sol: (v, a) => step('1 · (a) Open-circuit voltage', cfig({ R2: 'a', R3: 'a', R4: 'a', R1: 'b' }, () => F.h1d(v, { noval: true })) + D(T`V_x = V_s\,\frac{${ca('R_2 \\parallel (R_3 + R_4)')}}{${cb('R_1')} + ${ca('R_2 \\parallel (R_3 + R_4)')}} = ${gt(v.Vs, 'V')}\times\frac{${n4(a.P)}}{${n4(v.R1)} + ${n4(a.P)}} = ${st(a.Vx2, 'V', 4)}`) +
        D(T`V_{th} = V_x\,\frac{R_4}{R_3 + R_4} = ${st(a.Vx2, 'V', 4)}\times\frac{${n4(v.R4)}}{${n4(a.R34)}} = \boxed{${st(a.Vth, 'V')}}`), 'With nothing on A–B, R<sub>3</sub> and R<sub>4</sub> are in series, and that pair is in parallel with R<sub>2</sub>. First divider: the middle node. Second divider: A is R<sub>4</sub>\'s share of the middle node.') +
      step('2 · (b) Thévenin resistance', D(T`R_{th} = R_4 \parallel \big(R_3 + R_1 \parallel R_2\big) = \boxed{${st(a.Rth, 'Ω')}}`), 'Source replaced by a wire, look in from A–B. It is the same number as R<sub>n</sub> in the homework.') +
      step('3 · Check with the homework', D(T`V_{th} = I_n\,R_n = ${st(a.In, 'A', 4)}\times${n4(a.Rn)} = ${st(a.In * a.Rn, 'V')}`), 'Thévenin and Norton describe the same network, so V<sub>th</sub> must equal I<sub>n</sub>R<sub>n</sub>.') +
      step('4 · (c) Maximum power', D(T`R_L = R_{th} \;\Rightarrow\; P_{max} = \frac{V_{th}^2}{4R_{th}} = \frac{(${st(a.Vth, 'V', 4)})^2}{4\times${n4(a.Rth)}} = \boxed{${st(a.Pmax, 'W')}}`), 'The most power goes to a load equal to R<sub>th</sub>. Then the load gets half of V<sub>th</sub>, so P = (V<sub>th</sub>/2)²/R<sub>th</sub>.'),
  });
  LK.add({
    id: 'hwx-thev-b', topic: 'dc', src: tw('hw2-1c'),
    title: 'Current-controlled source → Thévenin voltage and maximum load power',
    params: ps('hw2-1c'),
    lead: 'The diamond carries β times the current I<sub>b</sub> that flows in R<sub>π</sub>.',
    ask: 'Calculate (a) the Thévenin voltage V<sub>th</sub> between A and B (the open-circuit voltage), and (b) the maximum power that can be delivered to a load connected from A to B.',
    fig: (v) => F.h2c(v),
    calc: (v) => { const a = Q('hw2-1c').calc(v); return { ...a, Rg: (1 + v.beta) * v.Ro, Ib: (v.Vin - a.Vth) / a.Rb, Pmax: a.Vth * a.Vth / (4 * a.Rth) }; },
    answers: [{ k: 'Vth', label: 'V<sub>th</sub>', unit: 'V' }, { k: 'Pmax', label: 'Maximum load power', unit: 'W' }],
    ac: (v) => ({ w: 0, net: [['V', '1', '0', v.Vin], ['R', '1', '2', v.Rs], ['R', '2', 'A', v.Rpi], ['FR', '0', 'A', '2', 'A', v.Rpi, v.beta], ['R', 'A', '0', v.Ro]], probe: (s) => ({ Vth: s.v('A')[0] }) }),
    chk: (v, a, { ac }) => { const s = ac([['V', '1', '0', v.Vin], ['R', '1', '2', v.Rs], ['R', '2', 'A', v.Rpi], ['FR', '0', 'A', '2', 'A', v.Rpi, v.beta], ['R', 'A', '0', v.Ro], ['R', 'A', '0', a.Rth]], 0); return [['Pmax into Rth', s.v('A')[0] ** 2 / a.Rth, a.Pmax]]; },
    hints: ['Open circuit: I<sub>b</sub> and βI<sub>b</sub> both arrive at A and can only leave through R<sub>o</sub>.', 'R<sub>th</sub> is the homework answer: R<sub>o</sub> ∥ (R<sub>s</sub> + R<sub>π</sub>)/(1 + β).'],
    sol: (v, a) => step('1 · Open circuit: KCL at A', cfig({ Ro: 'a', Rs: 'b', 'Rπ': 'b' }, () => F.h2c(v, { noval: true })) + D(T`${ca(T`\frac{V_A}{R_o}`)} = (1 + \beta)\,I_b \qquad I_b = ${cb(T`\frac{V_{in} - V_A}{R_s + R_\pi}`)}`), 'With no load, the current arriving at A is I<sub>b</sub> plus βI<sub>b</sub> from the diamond. All of it leaves through R<sub>o</sub>. I<sub>b</sub> is set by the voltage across R<sub>s</sub> and R<sub>π</sub>.') +
      step('2 · (a) Solve for V<sub>A</sub>', D(T`V_{th} = V_{in}\,\frac{(1+\beta)R_o}{R_s + R_\pi + (1+\beta)R_o} = ${gt(v.Vin, 'V')}\times\frac{${n4(a.Rg)}}{${n4(a.Rb)} + ${n4(a.Rg)}} = \boxed{${st(a.Vth, 'V')}}`), 'Put I<sub>b</sub> into the first equation and collect V<sub>A</sub>. It has the shape of a divider in which R<sub>o</sub> looks (1 + β) times bigger.') +
      step('3 · (b) Maximum power', D(T`R_{th} = R_o \parallel \frac{R_s + R_\pi}{1+\beta} = ${st(a.Rth, 'Ω', 4)} \qquad P_{max} = \frac{V_{th}^2}{4R_{th}} = \frac{(${st(a.Vth, 'V', 4)})^2}{4\times${n4(a.Rth)}} = \boxed{${st(a.Pmax, 'W')}}`), 'R<sub>th</sub> comes from the test-source method in the homework. A load equal to R<sub>th</sub> takes the most power.') +
      tip('V<sub>th</sub> is almost V<sub>in</sub>, and R<sub>th</sub> is small. This circuit copies its input voltage and can drive a heavy load: a voltage follower.'),
  });

  // ================================================================ 3.6 OP-AMP WITH RESISTORS ONLY
  LK.add({
    id: 'hwx-opres-bal', topic: 'opamp', src: tw('hw2-q2'),
    title: 'Op-amp current source → choose R<sub>4</sub> so the load does not matter',
    params: { R1: p(10e3, 'Ω', null, 0, pk([10e3, 12e3, 15e3])), R2: p(10e3, 'Ω', null, 0, pk([10e3, 22e3])), R3: p(12e3, 'Ω', null, 0, pk([12e3, 22e3, 33e3])), RL: p(1000, 'Ω', null, 0, rR(470, 2200)), Vs: p(10, 'V', null, 0, pk([5, 10, 12])) },
    ask: '(a) Choose R<sub>4</sub> so that the current in R<sub>L</sub> does not depend on R<sub>L</sub>. With that value, calculate (b) I(R<sub>L</sub>) and (c) the op-amp output voltage e<sub>4</sub>.',
    fig: (v) => F.h2q(v, { r4q: true }),
    calc: (v) => { const R4 = v.R1 * v.R3 / v.R2, I = v.Vs / v.R1, e2 = I * v.RL; return { R4, I, e2, e4: e2 * (1 + v.R3 / v.R2) }; },
    answers: [{ k: 'R4', label: 'R<sub>4</sub>', unit: 'Ω' }, { k: 'I', label: 'I(R<sub>L</sub>)', unit: 'A' }, { k: 'e4', label: 'e<sub>4</sub>', unit: 'V' }],
    chk: (v, a, { ac }) => { const run = (RL) => ac([['V', '1', '0', v.Vs], ['R', '1', '2', v.R1], ['R', '2', '0', RL], ['R', '4', '2', a.R4], ['R', '3', '0', v.R2], ['R', '3', '4', v.R3], ['OP', '2', '3', '4']], 0);
      return [['I', run(v.RL).v('2')[0] / v.RL, a.I], ['e4', run(v.RL).v('4')[0], a.e4], ['I with twice the load', run(2 * v.RL).v('2')[0] / (2 * v.RL), a.I]]; },
    hints: ['From the homework: I(R<sub>L</sub>) = V<sub>s</sub>/R<sub>1</sub> + e<sub>2</sub>(R<sub>3</sub>/(R<sub>2</sub>R<sub>4</sub>) − 1/R<sub>1</sub>).', 'The load only enters through e<sub>2</sub>. Make the bracket zero.'],
    sol: (v, a) => { const k = (r) => n4(r / 1e3);
      return step('1 · KCL at node 2 (as in the homework)', cfig({ R1: 'a', R4: 'b', RL: 'c' }, () => F.h2q(v, { noval: true })) + D(T`${ca(T`\frac{V_s - e_2}{R_1}`)} + ${cb(T`\frac{e_4 - e_2}{R_4}`)} = ${cc('I(R_L)')} \qquad e_4 = e_2\Big(1 + \frac{R_3}{R_2}\Big)`) + D(T`I(R_L) = \frac{V_s}{R_1} + e_2\Big(\frac{R_3}{R_2R_4} - \frac{1}{R_1}\Big)`),
        'The op-amp makes node 3 equal node 2, and R<sub>2</sub>, R<sub>3</sub> form a divider from node 4. Put e<sub>4</sub> into the KCL and collect e<sub>2</sub>.') +
        step('2 · (a) Remove the load from the formula', D(T`\frac{R_3}{R_2R_4} = \frac{1}{R_1} \;\Rightarrow\; R_4 = \frac{R_1R_3}{R_2} = \frac{${k(v.R1)}\times${k(v.R3)}}{${k(v.R2)}}\ \mathrm{k}\Omega = \boxed{${st(a.R4, 'Ω')}}`), 'R<sub>L</sub> only appears through e<sub>2</sub> = I(R<sub>L</sub>)R<sub>L</sub>. If the bracket is zero, e<sub>2</sub> drops out and the load cannot change the current.') +
        step('3 · (b) The current', D(T`I(R_L) = \frac{V_s}{R_1} = \frac{${gt(v.Vs, 'V')}}{${n4(v.R1)}} = \boxed{${st(a.I, 'A')}}`), 'Only the first term is left.') +
        step('4 · (c) The op-amp output', D(T`e_2 = I(R_L)\,R_L = ${st(a.e2, 'V', 4)} \qquad e_4 = e_2\Big(1 + \frac{R_3}{R_2}\Big) = ${st(a.e2, 'V', 4)}\times${n4(1 + v.R3 / v.R2)} = \boxed{${st(a.e4, 'V')}}`), 'Ohm\'s law on the load, then the divider link.') +
        tip('The current is fixed, so a bigger R<sub>L</sub> needs a bigger e<sub>4</sub>. A real op-amp runs out of output voltage, and that sets the largest load this current source can drive.'); },
  });
  F.nonr = (v, x = {}) => w(
    S.V([40, 150], [40, 250], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.R([40, 150], [150, 150], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([150, 150], [150, 250], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.wire([[150, 150], [220, 150]]) +
    S.opamp([220, 136]) + S.wire([[220, 122], [190, 122], [190, 60]]) + S.gnd([70, 60]) + S.R([70, 60], [190, 60], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) + S.R([190, 60], [330, 60], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.wire([[330, 60], [330, 136]]) +
    S.wire([[280, 136], [390, 136]]) + S.flag([390, 136], 'out', 'right') + S.wire([[40, 250], [150, 250]]) + S.gnd([95, 250]) + S.dot([150, 150]) + S.dot([190, 60]) + S.dot([330, 136]) + S.flag([150, 150], 'p', 'up'), 460, 285);
  LK.add({
    id: 'hwx-opres-ni', topic: 'opamp', src: tw('hw2-q2', 'changed circuit'),
    title: 'Divider into a non-inverting amplifier (resistors only)',
    params: { Vs: p(2, 'V', null, 0, pk([1, 2, 3])), R1: p(10e3, 'Ω', null, 0, pk([10e3, 22e3])), R2: p(22e3, 'Ω', null, 0, pk([10e3, 22e3, 47e3])), R3: p(47e3, 'Ω', null, 0, pk([22e3, 47e3, 100e3])), R4: p(10e3, 'Ω', null, 0, pk([4700, 10e3])) },
    ask: 'Calculate (a) the voltage at node p (the + input), (b) V<sub>out</sub>, and (c) the current supplied by V<sub>s</sub>.',
    fig: (v) => F.nonr(v),
    calc: (v) => { const ep = v.Vs * v.R2 / (v.R1 + v.R2); return { ep, Vout: ep * (1 + v.R3 / v.R4), Is: v.Vs / (v.R1 + v.R2), g: 1 + v.R3 / v.R4 }; },
    answers: [{ k: 'ep', label: 'e<sub>p</sub>', unit: 'V' }, { k: 'Vout', label: 'V<sub>out</sub>', unit: 'V' }, { k: 'Is', label: 'Current from V<sub>s</sub>', unit: 'A' }],
    ac: (v) => ({ w: 0, net: [['V', 's', '0', v.Vs], ['R', 's', 'p', v.R1], ['R', 'p', '0', v.R2], ['R', 'n', '0', v.R4], ['R', 'n', 'o', v.R3], ['OP', 'p', 'n', 'o']], probe: (s) => ({ ep: s.v('p')[0], Vout: s.v('o')[0], Is: (v.Vs - s.v('p')[0]) / v.R1 }) }),
    hints: ['No current flows into the + input, so R<sub>1</sub> and R<sub>2</sub> are a plain divider.', 'The − input is at the same voltage as the + input. Then KCL at the − input.'],
    sol: (v, a) => step('1 · (a) The + input', D(T`e_p = V_s\,\frac{R_2}{R_1 + R_2} = ${gt(v.Vs, 'V')}\times\frac{${n4(v.R2)}}{${n4(v.R1)} + ${n4(v.R2)}} = \boxed{${st(a.ep, 'V')}}`), 'No current enters the op-amp, so everything in R<sub>1</sub> goes on through R<sub>2</sub>: a divider.') +
      step('2 · Rule 2', D(T`V_- = V_+ = e_p`), 'With feedback, the op-amp moves its output until the two inputs are equal.') +
      step('3 · (b) KCL at the − input', cfig({ R4: 'a', R3: 'b' }, () => F.nonr(v, { noval: true })) + D(T`${ca(T`\frac{e_p}{R_4}`)} = ${cb(T`\frac{V_{out} - e_p}{R_3}`)} \;\Rightarrow\; V_{out} = e_p\Big(1 + \frac{R_3}{R_4}\Big) = ${st(a.ep, 'V', 4)}\times${n4(a.g)} = \boxed{${st(a.Vout, 'V')}}`), 'The current that comes down R<sub>3</sub> from the output is the current that goes on through R<sub>4</sub> to ground. None enters the op-amp.') +
      step('4 · (c) Current from the source', D(T`I = \frac{V_s}{R_1 + R_2} = \frac{${gt(v.Vs, 'V')}}{${n4(v.R1)} + ${n4(v.R2)}} = \boxed{${st(a.Is, 'A')}}`), 'The source only sees R<sub>1</sub> and R<sub>2</sub> in series.') +
      tip('Same three moves as the homework current source: V<sub>−</sub> = V<sub>+</sub>, the − side is a divider from the output, then one KCL.'),
  });

  // ================================================================ 2.1 / 2.2 IMPEDANCE (HW 3 Q1(a), Q1(c), HW 4 Q1(c) circuits)
  LK.add({
    id: 'hwx-ser-45', topic: 'imp', src: tw('hw3-1a'),
    title: 'Series RC → the frequency where the angle is −45°',
    params: ps('hw3-1a'), hideParams: ['f'],
    ask: 'At what frequency is the angle of Z<sub>AB</sub> exactly −45°? What is |Z<sub>AB</sub>| at that frequency?',
    fig: (v) => F.h3a(v),
    calc: (v) => ({ f45: 1 / (TAU * v.R1 * v.C2), Z45: Math.SQRT2 * v.R1, ang: -45 }),
    answers: [{ k: 'f45', label: 'Frequency', unit: 'Hz' }, { k: 'Z45', label: '|Z<sub>AB</sub>|', unit: 'Ω' }],
    ac: (v) => ({ w: 1 / (v.R1 * v.C2), net: [['I', '0', 'A', 1], ['R', 'A', 'x', v.R1], ['C', 'x', '0', v.C2]], probe: (s, c) => ({ Z45: c.abs(s.v('A')), ang: c.deg(s.v('A')) }) }),
    hints: ['Z = R<sub>1</sub> − jX<sub>C</sub>. The angle is −45° when the real and imaginary parts are the same size.', 'X<sub>C</sub> = 1/(2πf C<sub>2</sub>). Set it equal to R<sub>1</sub>.'],
    sol: (v, a) => step('1 · What −45° means', D(T`Z_{AB} = R_1 - jX_C \qquad \tan^{-1}\!\Big(\frac{-X_C}{R_1}\Big) = -45^\circ \;\Rightarrow\; X_C = R_1`) + B.tri(v.R1, -v.R1), 'tan 45° = 1. So the angle is −45° exactly when the imaginary part is as big as the real part.') +
      step('2 · Solve for the frequency', D(T`\frac{1}{2\pi f C_2} = R_1 \;\Rightarrow\; f = \frac{1}{2\pi R_1C_2} = \frac{1}{2\pi\times${n4(v.R1)}\times${gt(v.C2, 'F')}} = \boxed{${st(a.f45, 'Hz')}}`), 'Write the reactance with f in it and rearrange.') +
      step('3 · Magnitude there', D(T`|Z_{AB}| = \sqrt{R_1^2 + R_1^2} = \sqrt2\,R_1 = \boxed{${st(a.Z45, 'Ω')}}`), 'Both sides of the triangle are R<sub>1</sub>.') +
      tip('f = 1/(2πRC) is the corner frequency of every RC circuit: the 45° point here, and the 3 dB point of an RC filter. Worth knowing by heart.'),
  });
  LK.add({
    id: 'hwx-mix-i', topic: 'imp', src: tw('hw3-1c'),
    title: 'R, then R ∥ C, then C → the current a source drives through it',
    params: ps('hw3-1c', { Vm: p(1, 'V', null, 0, pk([1, 2, 5])) }),
    ask: 'A voltage V<sub>m</sub> cos(2πf t) is applied between A and B. Calculate the amplitude of the current that flows, and its phase relative to the voltage.',
    fig: (v) => F.h3c(v),
    calc: (v) => { const a = Q('hw3-1c').calc(v); return { ...a, Im: v.Vm / a.Zm, ph: -a.Zp }; },
    answers: [{ k: 'Im', label: 'Current amplitude', unit: 'A' }, { k: 'ph', label: 'Phase of the current', unit: '°' }],
    ac: (v) => ({ w: TAU * v.f, net: [['V', 'A', '0', v.Vm], ['R', 'A', 'x', v.R1], ['R', 'x', 'y', v.R2], ['C', 'x', 'y', v.C3], ['C', 'y', '0', v.C4]], probe: (s, c) => { const I = c.sub(s.v('A'), s.v('x')); return { Im: c.abs(I) / v.R1, ph: c.deg(I) }; } }),
    hints: ['Find Z<sub>AB</sub> exactly as in the homework: the parallel pair first, then add the series parts.', 'I = V/Z. Magnitudes divide, angles subtract.'],
    sol: (v, a) => step('1 · Z<sub>AB</sub> (the homework method)', cfig({ R2: 'a', C3: 'a' }, () => F.h3c(v, { noval: true })) + D(T`${ca(T`Z_p = \frac{R_2\,(-jX_3)}{R_2 - jX_3} = ${B.cT([a.pr, a.pi], 4)}\ \Omega`)} \qquad X_3 = ${st(a.X3, 'Ω', 4)},\ X_4 = ${st(a.X4, 'Ω', 4)}`) +
        D(T`Z_{AB} = R_1 + Z_p - jX_4 = ${B.cT([a.Re, a.Im], 4)} = ${n4(a.Zm)}\angle ${n4(a.Zp)}^\circ\ \Omega`), 'Reactances at this frequency, the parallel pair as a + jb, then add the series parts. Finish in magnitude-and-angle form because the next step is a division.') +
      step('2 · Ohm\'s law with phasors', D(T`I = \frac{V}{Z_{AB}} = \frac{${n4(v.Vm)}\angle 0^\circ}{${n4(a.Zm)}\angle ${n4(a.Zp)}^\circ} = \boxed{${st(a.Im, 'A')}} \angle\, \boxed{${st(a.ph, '°')}}`), 'The voltage is the reference, at 0°. Divide: magnitudes divide, angles subtract.') +
      step('3 · As a time function', D(T`i(t) = ${n4(a.Im * 1e6)}\cos\!\big(2\pi\times${n4(v.f)}\,t + ${n4(a.ph)}^\circ\big)\ \mu\mathrm{A}`), 'Amplitude and phase go straight back into the cosine.') +
      tip('The angle of Z is negative (capacitors), so the current comes out with a positive angle: it <b>leads</b> the voltage.'),
  });
  LK.add({
    id: 'hwx-lad-v', topic: 'imp', src: tw('hw4-1c'),
    title: 'Two-stage RC network → the output voltage as a function of time',
    params: ps('hw4-1c'),
    ask: 'A voltage V<sub>s</sub>(t) = V<sub>m</sub> sin(2πf t) is applied. Express the voltage V<sub>out</sub>(t) across C<sub>2</sub> in the form V<sub>o</sub> sin(2πf t + φ): give V<sub>o</sub> and φ.',
    fig: (v) => F.h4c(v, { noI: true, wide: 400, extra: S.wire([[280, 60], [330, 60]]) + S.vmark([345, 80], [345, 182], 'Vout', { dx: 22 }) }),
    calc: (v) => { const m = Q('hw4-1c').calc(v); return { ...m, Vo: Z.abs(m.V3), pho: Z.deg(m.V3), h: Z.div([0, -m.X2], m.Z2) }; },
    answers: [{ k: 'Vo', label: 'V<sub>o</sub>', unit: 'V' }, { k: 'pho', label: 'φ', unit: '°' }],
    ac: (v) => ({ w: TAU * v.f, net: [['V', 's', '0', v.Vm], ['R', 's', '2', v.R1], ['C', '2', '0', v.C1], ['R', '2', '3', v.R2], ['C', '3', '0', v.C2]], probe: (s, c) => ({ Vo: c.abs(s.v('3')), pho: c.deg(s.v('3')) }) }),
    hints: ['Node 2 first, with the homework method: Z<sub>p</sub> = C<sub>1</sub> ∥ (R<sub>2</sub> + C<sub>2</sub>), then a divider with R<sub>1</sub>.', 'Then a second divider: C<sub>2</sub>\'s share of the voltage at node 2.'],
    sol: (v, a) => step('1 · Node 2 (the homework method)', cfig({ C1: 'a', R2: 'b', C2: 'b', R1: 'c' }, () => F.h4c(v, { noval: true, noI: true })) + D(T`Z_p = \frac{${ca('(-jX_1)')}\;${cb('Z_2')}}{${ca('(-jX_1)')} + ${cb('Z_2')}} = ${pol(a.Zp)}\ \Omega \qquad V_2 = V_s\,\frac{Z_p}{${cc('R_1')} + Z_p} = ${pol(a.V2, 'V')}`),
        'X<sub>1</sub> = ' + U.si(a.X1, 'Ω', 4) + ', X<sub>2</sub> = ' + U.si(a.X2, 'Ω', 4) + ', and Z<sub>2</sub> = R<sub>2</sub> − jX<sub>2</sub>. C<sub>1</sub> is in parallel with the R<sub>2</sub>–C<sub>2</sub> branch, and R<sub>1</sub> sits on top: a divider.') +
      step('2 · Second divider: C<sub>2</sub>\'s share', D(T`V_{out} = V_2\,\frac{-jX_2}{R_2 - jX_2} = ${pol(a.V2)}\times${pol(a.h)} = \boxed{${st(a.Vo, 'V')}} \angle\, \boxed{${st(a.pho, '°')}}`), 'Inside the branch, R<sub>2</sub> and C<sub>2</sub> split the voltage at node 2. Multiply: magnitudes multiply, angles add.') +
      step('3 · Back to a time function', D(T`V_{out}(t) = ${n4(a.Vo * 1e3)}\,\sin\!\big(2\pi\times${n4(v.f)}\,t ${a.pho < 0 ? '-' : '+'} ${n4(Math.abs(a.pho))}^\circ\big)\ \mathrm{mV}`), 'The sine was the 0° reference, so the answer is a sine with this phase.') +
      tip('Check with the homework: I<sub>C2</sub> = V<sub>out</sub> × jωC<sub>2</sub>. That is ' + U.si(a.Vo / a.X2, 'A') + ' at ' + U.num(a.pho + 90, 3) + '°, the homework answer. Each RC stage makes the output smaller and later.'),
  });

  // ================================================================ 3.1 INVERTING FILTER (HW 4 Q2 circuit)
  const invNet = (v) => [['V', '1', '0', 1], ['R', '1', 'x', v.R1], ['L', 'x', '2', v.L2], ['R', '2', '3', v.R3], ['C', '2', '3', v.C4], ['OP', '0', '2', '3']];
  LK.add({
    id: 'hwx-inv-0db', topic: 'opamp', src: tw('hw4-q2', 'same circuit', '20%'),
    title: 'Op-amp filter → low-frequency gain in dB and the unity-gain frequency',
    params: ps('hw4-q2', { R1: p(1200, 'Ω', null, 0, pk([1000, 1200, 1500])), R3: p(2200, 'Ω', null, 0, pk([2200, 4700, 10e3])) }), hideParams: ['f1'],
    ask: 'Calculate (a) the low-frequency gain of the amplifier in dB, and (b) the frequency at which the magnitude of the gain has fallen to 1 (0 dB).',
    fig: (v) => F.h4q(v),
    calc: (v) => { const m = Q('hw4-q2').calc(v), g2 = m.G0 * m.G0 - 1, s2 = m.t1 * m.t1 + m.t2 * m.t2, x = 2 * g2 / (s2 + Math.sqrt(s2 * s2 + 4 * m.t1 * m.t1 * m.t2 * m.t2 * g2)), w0 = Math.sqrt(x); return { ...m, GdB: dB(m.G0), w0, f0: w0 / TAU, one: 1 }; },
    answers: [{ k: 'GdB', label: 'Low-frequency gain', unit: 'dB' }, { k: 'f0', label: 'Unity-gain frequency', unit: 'Hz' }],
    chk: (v, a, { ac, cx }) => [['|H| at f0', cx.abs(ac(invNet(v), a.w0).v('3')), 1], ['low-frequency gain', cx.abs(ac(invNet(v), 1).v('3')), a.G0, 1e-5]],
    hints: ['H = −(R<sub>3</sub>/R<sub>1</sub>) / ((1 + jωτ<sub>1</sub>)(1 + jωτ<sub>2</sub>)), as in the homework.', 'Set |H| = 1 and solve for ω.'],
    sol: (v, a) => { const small = a.t2 < a.t1 / 100;
      return step('1 · The transfer function (from the homework)', cfig({ R1: 'a', L2: 'a', R3: 'b', C4: 'c' }, () => F.h4q(v, { noval: true })) + D(T`${ca(T`\frac{V_s}{R_1 + j\omega L_2}`)} + ${cb(T`\frac{V_{out}}{R_3}`)} + ${cc('j\\omega C_4\\,V_{out}')} = 0 \;\Rightarrow\; H = -\frac{R_3}{R_1}\cdot\frac{1}{(1 + j\omega\tau_1)(1 + j\omega\tau_2)}`),
          'Node 2 is a virtual ground, so one KCL there gives H. τ<sub>1</sub> = R<sub>3</sub>C<sub>4</sub> = ' + U.si(a.t1, 's', 4) + ' and τ<sub>2</sub> = L<sub>2</sub>/R<sub>1</sub> = ' + U.si(a.t2, 's', 4) + '.') +
        step('2 · (a) Low-frequency gain', D(T`|H| \to \frac{R_3}{R_1} = ${n4(a.G0)} \qquad 20\log_{10}(${n4(a.G0)}) = \boxed{${U.num(a.GdB, 3)}\ \mathrm{dB}}`), 'At low frequency both brackets are 1. The capacitor is a gap and the inductor is a wire, so it is a plain inverting amplifier.') +
        step('3 · (b) Where the gain is 1', D(T`\big(1 + (\omega\tau_1)^2\big)\big(1 + (\omega\tau_2)^2\big) = \Big(\frac{R_3}{R_1}\Big)^2`) + (small ? D(T`\omega = \frac{\sqrt{(R_3/R_1)^2 - 1}}{\tau_1} = \frac{\sqrt{${n4(a.G0 * a.G0)} - 1}}{${st(a.t1, 's', 4)}} = ${n4(a.w0)}\ \mathrm{rad/s} \;\Rightarrow\; f = \frac{\omega}{2\pi} = \boxed{${st(a.f0, 'Hz')}}`)
          : D(T`\tau_1^2\tau_2^2\,x^2 + (\tau_1^2 + \tau_2^2)\,x - \Big(\frac{R_3^2}{R_1^2} - 1\Big) = 0 \quad (x = \omega^2) \;\Rightarrow\; \omega = ${n4(a.w0)}\ \mathrm{rad/s} \;\Rightarrow\; f = \boxed{${st(a.f0, 'Hz')}}`)),
          'Set |H| = 1: the two brackets under the square roots must multiply to (R<sub>3</sub>/R<sub>1</sub>)².' + (small ? ' τ<sub>2</sub> is tiny, so its bracket is 1.' : ' Both time constants matter here, so it is a quadratic in ω².')) +
        tip('0 dB means "as big as the input". Past this frequency the circuit makes the signal smaller, not bigger.'); },
  });
})(typeof window !== 'undefined' ? window : globalThis);
