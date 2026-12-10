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
  // ================================================================ 6.4 EQUIVALENT CAPACITANCE
  LK.add({
    id: 'hwx-ceq-v', topic: 'trans', src: tw('hw2-1a'),
    title: 'Six capacitors on a DC source → charge, and the voltage across C<sub>1</sub>',
    params: ps('hw2-1a', { V: p(12, 'V', null, 0, pk([6, 9, 12])) }),
    ask: 'A DC voltage V is applied between A and B (+ on A), and the capacitors start uncharged. Calculate (a) the charge that flows onto the network, and (b) the voltage across C<sub>1</sub>.',
    fig: (v) => F.h2a(v),
    calc: (v) => { const a = Q('hw2-1a').calc(v), Qc = a.Cab * v.V; return { ...a, Qc, V1: Qc / v.C1, Va: Qc / a.Ca, Vb: Qc / a.Cb }; },
    answers: [{ k: 'Qc', label: 'Charge', unit: 'C' }, { k: 'V1', label: 'Voltage across C<sub>1</sub>', unit: 'V' }],
    ac: (v) => ({ w: 1e6, net: [['V', 'A', '0', v.V], ['C', 'A', '1', v.C1], ['C', '1', '2', v.C2], ['C', '1', '2', v.C3], ['C', '2', '0', v.C4], ['C', '2', '0', v.C5], ['C', '2', '0', v.C6]], probe: (s, c) => ({ V1: c.abs(c.sub(s.v('A'), s.v('1'))) }) }),
    hints: ['Find C<sub>AB</sub> first, exactly as in the homework. Then Q = C<sub>AB</sub>V.', 'Capacitors in series all carry the same charge. So V<sub>1</sub> = Q/C<sub>1</sub>.'],
    sol: (v, a) => { const pF = (c) => n4(c * 1e12);
      return step('1 · Equivalent capacitance (the homework)', cfig({ C2: 'a', C3: 'a', C4: 'b', C5: 'b', C6: 'b' }, () => F.h2a(v, { noval: true })) + D(T`${ca(T`C_a = C_2 + C_3 = ${pF(a.Ca)}\ \mathrm{pF}`)} \qquad ${cb(T`C_b = C_4 + C_5 + C_6 = ${pF(a.Cb)}\ \mathrm{pF}`)}`) + D(T`\frac{1}{C_{AB}} = \frac{1}{C_1} + \frac{1}{C_a} + \frac{1}{C_b} \;\Rightarrow\; C_{AB} = ${st(a.Cab, 'F', 4)}`), 'Parallel groups add. What is left is a chain of three: C<sub>1</sub>, C<sub>a</sub>, C<sub>b</sub>.') +
        step('2 · (a) Charge', D(T`Q = C_{AB}\,V = ${st(a.Cab, 'F', 4)}\times${gt(v.V, 'V')} = \boxed{${st(a.Qc, 'C')}}`), 'Q = CV for the whole network.') +
        step('3 · (b) Voltage across C<sub>1</sub>', D(T`V_1 = \frac{Q}{C_1} = \frac{${st(a.Qc, 'C', 4)}}{${gt(v.C1, 'F')}} = \boxed{${st(a.V1, 'V')}}`), 'In a series chain the same charge sits on every capacitor, because whatever leaves one plate has nowhere to go but the next.') +
        tip('Check: the three voltages add up to V. ' + U.si(a.V1, 'V') + ' + ' + U.si(a.Va, 'V') + ' + ' + U.si(a.Vb, 'V') + ' = ' + U.si(a.V1 + a.Va + a.Vb, 'V') + '. The <b>smallest</b> capacitor takes the biggest share, the opposite of resistors in series.'); },
  });
  F.ceq2 = (v, x = {}) => w(S.term([30, 90], 'A') + S.wire([[30, 90], [80, 90]]) + S.wire([[80, 50], [80, 130]]) + S.C([80, 50], [260, 50], { lab: 'C1', val: val(x, v, 'C1', 'F') }) +
    S.C([80, 130], [170, 130], { lab: 'C2', side: 'bottom', val: val(x, v, 'C2', 'F') }) + S.C([170, 130], [260, 130], { lab: 'C3', side: 'bottom', val: val(x, v, 'C3', 'F') }) + S.wire([[260, 50], [260, 130]]) +
    S.C([260, 90], [360, 90], { lab: 'C4', val: val(x, v, 'C4', 'F') }) + S.term([360, 90], 'B', 'right') + S.dot([80, 90]) + S.dot([260, 90]), 410, 185);
  const cq = (b) => p(b, 'F', null, 0, pk([470e-12, 1e-9, 2.2e-9, 3.3e-9, 4.7e-9]));
  LK.add({
    id: 'hwx-ceq2', topic: 'trans', src: tw('hw2-1a', 'changed circuit'),
    title: 'Equivalent capacitance: a series pair inside a parallel group',
    params: { C1: cq(1e-9), C2: cq(2.2e-9), C3: cq(4.7e-9), C4: cq(3.3e-9) },
    ask: 'Calculate the equivalent capacitance C<sub>AB</sub> between nodes A and B.',
    fig: (v) => F.ceq2(v),
    calc: (v) => { const Cs = v.C2 * v.C3 / (v.C2 + v.C3), Cp = v.C1 + Cs; return { Cs, Cp, Cab: Cp * v.C4 / (Cp + v.C4) }; },
    answers: [{ k: 'Cab', label: 'C<sub>AB</sub>', unit: 'F' }],
    ac: (v) => ({ w: 1e6, net: [['I', '0', 'A', 1], ['C', 'A', 'm', v.C1], ['C', 'A', 'k', v.C2], ['C', 'k', 'm', v.C3], ['C', 'm', '0', v.C4]], probe: (s, c) => ({ Cab: 1 / (1e6 * c.abs(s.v('A'))) }) }),
    hints: ['Work from the inside out. C<sub>2</sub> and C<sub>3</sub> are in a chain: series.', 'That pair shares both ends with C<sub>1</sub>: parallel. Then C<sub>4</sub> is in series with the lot.'],
    sol: (v, a) => { const pF = (c) => n4(c * 1e12);
      return step('1 · Innermost pair: series', cfig({ C2: 'a', C3: 'a' }, () => F.ceq2(v, { noval: true })) + D(T`${ca(T`C_s = \frac{C_2C_3}{C_2 + C_3} = \frac{${pF(v.C2)}\times${pF(v.C3)}}{${pF(v.C2)} + ${pF(v.C3)}} = ${pF(a.Cs)}\ \mathrm{pF}`)}`), 'C<sub>2</sub> and C<sub>3</sub> are in a chain with nothing else joined between them. Series capacitors: product over sum.') +
        step('2 · In parallel with C<sub>1</sub>', D(T`C_p = C_1 + C_s = ${pF(v.C1)} + ${pF(a.Cs)} = ${pF(a.Cp)}\ \mathrm{pF}`), 'The pair and C<sub>1</sub> share both ends. Parallel capacitors add.') +
        step('3 · In series with C<sub>4</sub>', D(T`C_{AB} = \frac{C_p\,C_4}{C_p + C_4} = \frac{${pF(a.Cp)}\times${pF(v.C4)}}{${pF(a.Cp)} + ${pF(v.C4)}}\ \mathrm{pF} = \boxed{${st(a.Cab, 'F')}}`), 'What is left is a chain of two.') +
        tip('Same moves as an equivalent-resistance question, with the two rules swapped: capacitors <b>add in parallel</b> and use <b>product over sum in series</b>.'); },
  });

  // ---- two branches between the same nodes, one of them a series pair, then a chain (changed circuit, for practice)
  F.ceq3 = (v, x = {}) => w(S.term([30, 110], 'A') + S.C([30, 110], [120, 110], { lab: 'C1', val: val(x, v, 'C1', 'F') }) + S.wire([[120, 50], [120, 170]]) +
    S.C([120, 50], [210, 50], { lab: 'C2', val: val(x, v, 'C2', 'F') }) + S.C([210, 50], [300, 50], { lab: 'C3', val: val(x, v, 'C3', 'F') }) +
    S.C([120, 170], [300, 170], { lab: 'C4', side: 'bottom', val: val(x, v, 'C4', 'F') }) + S.wire([[300, 50], [300, 170]]) +
    S.C([300, 110], [400, 110], { lab: 'C5', val: val(x, v, 'C5', 'F') }) + S.term([400, 110], 'B', 'right') + S.dot([120, 110]) + S.dot([300, 110]) +
    S.text([109, 132], '1', { cls: 'sl b' }) + S.text([311, 132], '2', { cls: 'sl b' }), 450, 225);
  LK.add({
    id: 'hwx-ceq3', topic: 'trans', src: tw('hw2-1a', 'changed circuit'),
    title: 'Series pair beside a single capacitor, in a chain → C<sub>AB</sub> and the voltage on C<sub>5</sub>',
    params: { C1: cq(2.2e-9), C2: cq(1e-9), C3: cq(4.7e-9), C4: cq(1e-9), C5: cq(3.3e-9), V: p(10, 'V', null, 0, pk([5, 9, 10, 12])) },
    ask: (v) => `(a) Calculate the equivalent capacitance C<sub>AB</sub> between A and B. (b) A DC voltage of ${U.given(v.V, 'V')} is applied between A and B, with every capacitor uncharged to start. Calculate the voltage across C<sub>5</sub>.`,
    fig: (v) => F.ceq3(v),
    calc: (v) => { const Cs = v.C2 * v.C3 / (v.C2 + v.C3), Cp = Cs + v.C4, Cab = 1 / (1 / v.C1 + 1 / Cp + 1 / v.C5), Qc = Cab * v.V; return { Cs, Cp, Cab, Qc, V5: Qc / v.C5 }; },
    answers: [{ k: 'Cab', label: 'C<sub>AB</sub>', unit: 'F' }, { k: 'V5', label: 'Voltage across C<sub>5</sub>', unit: 'V' }],
    ac: (v) => ({ w: 1e6, net: [['V', 'A', '0', v.V], ['C', 'A', '1', v.C1], ['C', '1', 'k', v.C2], ['C', 'k', '2', v.C3], ['C', '1', '2', v.C4], ['C', '2', '0', v.C5]],
      probe: (s, c) => ({ Cab: v.C1 * c.abs(c.sub(s.v('A'), s.v('1'))) / v.V, V5: c.abs(s.v('2')) }) }),
    hints: ['Inside out: C<sub>2</sub> and C<sub>3</sub> are a chain, so series first.', 'That pair and C<sub>4</sub> both run from node 1 to node 2: parallel. Then C<sub>1</sub>, that group and C<sub>5</sub> are a chain. For (b): Q = C<sub>AB</sub>V, and every capacitor in the chain carries that same Q.'],
    sol: (v, a) => { const pF = (c) => n4(c * 1e12);
      return step('1 · Innermost pair: series', cfig({ C2: 'a', C3: 'a' }, () => F.ceq3(v, { noval: true })) + D(T`${ca(T`C_s = \frac{C_2C_3}{C_2 + C_3} = \frac{${pF(v.C2)}\times${pF(v.C3)}}{${pF(v.C2)} + ${pF(v.C3)}} = ${pF(a.Cs)}\ \mathrm{pF}`)}`), 'C<sub>2</sub> and C<sub>3</sub> are a chain with nothing else joined between them. Series capacitors: product over sum.') +
        step('2 · Beside C<sub>4</sub>: parallel', D(T`C_p = C_s + C_4 = ${pF(a.Cs)} + ${pF(v.C4)} = ${pF(a.Cp)}\ \mathrm{pF}`), 'The pair and C<sub>4</sub> both run from node 1 to node 2. Parallel capacitors add.') +
        step('3 · (a) The chain', D(T`\frac{1}{C_{AB}} = \frac{1}{C_1} + \frac{1}{C_p} + \frac{1}{C_5} = \frac{1}{${pF(v.C1)}} + \frac{1}{${pF(a.Cp)}} + \frac{1}{${pF(v.C5)}}\ \ (\mathrm{pF}^{-1})`) + D(T`C_{AB} = \boxed{${st(a.Cab, 'F')}}`), 'What is left is A → C<sub>1</sub> → C<sub>p</sub> → C<sub>5</sub> → B: a series chain of three.') +
        step('4 · (b) Charge, then the voltage on C<sub>5</sub>', D(T`Q = C_{AB}\,V = ${st(a.Cab, 'F', 4)}\times${gt(v.V, 'V')} = ${st(a.Qc, 'C', 4)}`) + D(T`V_5 = \frac{Q}{C_5} = \frac{${st(a.Qc, 'C', 4)}}{${gt(v.C5, 'F')}} = \boxed{${st(a.V5, 'V')}}`), 'Capacitors in a chain all carry the same charge Q. So the voltage on any one of them is Q over its own C.') +
        trap('Using the resistor rules. Capacitors are the other way round: parallel <b>adds</b>, series is product over sum. And in (b) the smallest capacitor in the chain takes the <b>biggest</b> voltage.'); },
  });

  // ================================================================ 6.1 STEP OR SWITCH (HW 2 Q1(d) circuit)
  LK.add({
    id: 'hwx-step-t', topic: 'trans', src: tw('hw2-1d'),
    title: 'Switch closes onto a charged capacitor → when does it reach a given voltage?',
    params: { Vs: p(5, 'V', null, 0, pk([3, 5, 6])), V0: p(9, 'V', null, 0, pk([9, 12])), R: p(1000, 'Ω', null, 0, rR(1000, 4700)), C: p(220e-9, 'F', null, 0, pk([100e-9, 220e-9, 330e-9])), Vx: p(6, 'V', null, 0, pk([7, 8])) },
    ask: 'Before t = 0 the switch is open and V<sub>c</sub> = V<sub>0</sub>. The switch closes at t = 0. Calculate (a) the time at which V<sub>c</sub> has fallen to V<sub>x</sub>, and (b) the current that flows from the source towards the capacitor just after the switch closes.',
    fig: (v) => F.h2d(v),
    calc: (v) => { const tau = v.R * v.C, ratio = (v.V0 - v.Vs) / (v.Vx - v.Vs); return { tau, ratio, tx: tau * Math.log(ratio), I0: (v.Vs - v.V0) / v.R, Vxc: v.Vx }; },
    answers: [{ k: 'tx', label: 'Time to reach V<sub>x</sub>', unit: 's' }, { k: 'I0', label: 'Current at t = 0<sup>+</sup>', unit: 'A' }],
    tran: (v) => { const tau = v.R * v.C, tx = tau * Math.log((v.V0 - v.Vs) / (v.Vx - v.Vs)); return { net: [['V', '1', '0', (tt) => (tt < 0 ? v.V0 : v.Vs)], ['R', '1', '2', v.R], ['C', '2', '0', v.C]], t0: -12 * tau, t1: tx, steps: 40000, probe: (r) => ({ Vxc: r.end('2') }) }; },
    hints: ['Write V<sub>c</sub>(t) with the one formula, then set it equal to V<sub>x</sub>.', 'Just after the switch closes the capacitor is still at V<sub>0</sub>.'],
    sol: (v, a) => step('1 · The formula for this circuit', D(T`V_c(t) = V_s + (V_0 - V_s)\,e^{-t/\tau} \qquad \tau = RC = ${n4(v.R)}\times${gt(v.C, 'F')} = ${st(a.tau, 's', 4)}`), 'Start value V<sub>0</sub> (it cannot jump), final value V<sub>s</sub> (the capacitor ends up as a gap), and τ = RC.') +
      step('2 · (a) Set V<sub>c</sub> = V<sub>x</sub> and solve for t', D(T`e^{-t/\tau} = \frac{V_x - V_s}{V_0 - V_s} \;\Rightarrow\; t = \tau\,\ln\!\Big(\frac{V_0 - V_s}{V_x - V_s}\Big) = ${st(a.tau, 's', 4)}\times\ln\!\Big(\frac{${n4(v.V0 - v.Vs)}}{${n4(v.Vx - v.Vs)}}\Big) = \boxed{${st(a.tx, 's')}}`), 'Get the exponential on its own, then take the natural log of both sides. Flipping the fraction removes the minus sign.') +
      step('3 · (b) Current just after the switch closes', D(T`I(0^+) = \frac{V_s - V_c(0)}{R} = \frac{${gt(v.Vs, 'V')} - ${gt(v.V0, 'V')}}{${n4(v.R)}} = \boxed{${st(a.I0, 'A')}}`), 'The capacitor is still at V<sub>0</sub>, so R has V<sub>s</sub> on one end and V<sub>0</sub> on the other. The answer is negative: the capacitor is above the source, so current flows back into the source.') +
      tip('ln(' + U.num(a.ratio, 3) + ') = ' + U.num(Math.log(a.ratio), 3) + ', so the answer is ' + U.num(Math.log(a.ratio), 3) + ' time constants. "Find the time" always ends with a natural log.'),
  });

  // ================================================================ 5.3 AVERAGE POWER (HW 3 Q1(d) circuit)
  LK.add({
    id: 'hwx-pavg-r1', topic: 'pow', src: tw('hw3-1d'),
    title: 'Series RC load → power lost in R<sub>1</sub> and power from the source',
    params: ps('hw3-1d'),
    ask: 'V<sub>s</sub> is a sinusoid of V<sub>pp</sub> peak-to-peak at frequency f. Calculate (a) the average power dissipated in R<sub>1</sub>, and (b) the average power supplied by the source.',
    fig: (v) => F.h3d(v),
    calc: (v) => { const a = Q('hw3-1d').calc(v); return { ...a, P1: 0.5 * a.I * a.I * v.R1, Ps: 0.5 * a.I * a.I * a.Rt, pf: a.Rt / a.Zt }; },
    answers: [{ k: 'P1', label: 'Average power in R<sub>1</sub>', unit: 'W' }, { k: 'Ps', label: 'Average source power', unit: 'W' }],
    ac: (v) => ({ w: TAU * v.f, net: [['V', 's', '0', v.Vpp / 2], ['R', 's', 'a', v.R1], ['L', 'a', 'b', v.L2], ['C', 'b', 'c', v.C3], ['R', 'c', '0', v.R4]], probe: (s, c) => { const I = c.abs(s.v('c')) / v.R4; return { P1: 0.5 * I * I * v.R1, Ps: 0.5 * I * I * (v.R1 + v.R4) }; } }),
    hints: ['Same loop, same peak current as the homework.', 'Only resistors use average power. The source supplies what the resistors use.'],
    sol: (v, a) => step('1 · Peak current (the homework)', cfig({ R1: 'a', R4: 'a', L2: 'b', C3: 'b' }, () => F.h3d(v, { noval: true })) + D(T`|Z| = \sqrt{${ca('(R_1 + R_4)^2')} + ${cb('(X_L - X_C)^2')}} = ${st(a.Zt, 'Ω', 4)} \qquad I_{pk} = \frac{V_m}{|Z|} = \frac{${gt(a.Vm, 'V')}}{${st(a.Zt, 'Ω', 4)}} = ${st(a.I, 'A', 4)}`), 'V<sub>m</sub> is half of the peak-to-peak value. X<sub>C</sub> = ' + U.si(a.XC, 'Ω', 4) + ' and X<sub>L</sub> = ' + U.si(a.XL, 'Ω', 3) + '.') +
      step('2 · (a) Power in R<sub>1</sub>', D(T`P(R_1) = \tfrac12\,I_{pk}^2\,R_1 = \tfrac12\times(${st(a.I, 'A', 4)})^2\times${n4(v.R1)} = \boxed{${st(a.P1, 'W')}}`), 'The same current flows in every part of the loop.') +
      step('3 · (b) Power from the source', D(T`P_s = \tfrac12\,I_{pk}^2\,(R_1 + R_4) = \tfrac12\times(${st(a.I, 'A', 4)})^2\times${n4(a.Rt)} = \boxed{${st(a.Ps, 'W')}}`), 'Capacitors and inductors use no average power. So everything the source supplies ends up in the two resistors.') +
      tip('Same number from the source side: P = ½V<sub>m</sub>I<sub>pk</sub>cos φ, with cos φ = (R<sub>1</sub> + R<sub>4</sub>)/|Z| = ' + U.num(a.pf, 3) + '. That cos φ is the power factor.'),
  });

  // ================================================================ 3.5 PASSIVE FILTER (HW 3 Q2 circuit)
  LK.add({
    id: 'hwx-h3q-r1', topic: 'opamp', src: tw('hw3-q2', 'same circuit', '20%'),
    title: 'RC network → the voltage across R<sub>1</sub> instead of the output',
    params: ps('hw3-q2'), hideParams: ['Vi'],
    ask: 'Let V<sub>R1</sub> be the voltage across R<sub>1</sub> (+ on the source side). Calculate the magnitude and the angle of H<sub>1</sub> = V<sub>R1</sub>/V<sub>in</sub> at frequency f.',
    fig: (v) => F.h3q(v),
    calc: (v) => { const a = Q('hw3-q2').calc(v); return { ...a, H1m: v.R1 / a.dm, H1p: -a.dp }; },
    answers: [{ k: 'H1m', label: '|H<sub>1</sub>|', unit: '' }, { k: 'H1p', label: '∠H<sub>1</sub>', unit: '°' }],
    ac: (v) => ({ w: TAU * v.f, net: [['V', 'i', '0', 1], ['R', 'i', 'a', v.R1], ['R', 'a', 'b', v.R2], ['C', 'a', 'b', v.C3], ['C', 'b', '0', v.C4]], probe: (s, c) => { const d = c.sub(s.v('i'), s.v('a')); return { H1m: c.abs(d), H1p: c.deg(d) }; } }),
    hints: ['It is the same divider. Only the part on top of the fraction changes: Z<sub>1</sub> instead of Z<sub>4</sub>.', 'The bottom of the fraction is the same complex number as in the homework.'],
    sol: (v, a) => step('1 · Same divider, different part on top', cfig({ R1: 'a', R2: 'b', C3: 'b', C4: 'c' }, () => F.h3q(v, { noval: true })) + D(T`H_1 = \frac{${ca('Z_1')}}{${ca('Z_1')} + ${cb(T`\dfrac{Z_2Z_3}{Z_2 + Z_3}`)} + ${cc('Z_4')}}`), 'One current flows through Z<sub>1</sub>, the pair and Z<sub>4</sub>. Each part gets its share of V<sub>in</sub>. For the voltage across R<sub>1</sub>, Z<sub>1</sub> goes on top.') +
      step('2 · The bottom (from the homework)', D(T`Z_1 + Z_p + Z_4 = ${B.cT([a.dr, a.di], 4)} = ${n4(a.dm)}\angle ${n4(a.dp)}^\circ\ \Omega`), 'X<sub>3</sub> = ' + U.si(a.X3, 'Ω', 4) + ', X<sub>4</sub> = ' + U.si(a.X4, 'Ω', 4) + ', the pair is ' + B.cT([a.pr, a.pi], 4).replace('j', 'j ') + ' Ω. Add real to real and imaginary to imaginary.') +
      step('3 · Magnitude and angle', D(T`|H_1| = \frac{R_1}{|\text{bottom}|} = \frac{${n4(v.R1)}}{${n4(a.dm)}} = \boxed{${n4(a.H1m)}} \qquad \angle H_1 = 0^\circ - (${n4(a.dp)}^\circ) = \boxed{${st(a.H1p, '°')}}`), 'R<sub>1</sub> is real, so its angle is 0°. Divide: magnitudes divide, angles subtract.') +
      tip('V<sub>R1</sub> leads V<sub>in</sub> (positive angle) while V<sub>out</sub> on the capacitor lags it. The parts of a divider do not have to be in step with each other. They only have to add up, as phasors, to V<sub>in</sub>.'),
  });

  // ================================================================ 5.2 MAXIMUM POWER (HW 4 Q1(a) circuit)
  const pmNet = (v, n, CS) => [['V', 's', '0', v.Vm], ['R', 's', 'a', v.RS], ['C', 'a', 'p', CS], ['XF', 'p', '0', 'q', '0', n], ['R', 'q', 'r', v.RL], ['L', 'r', '0', v.L]];
  LK.add({
    id: 'hwx-pmax-n', topic: 'pow', src: tw('hw4-1a'),
    title: 'Choose the turns ratio <b>and</b> C<sub>S</sub> for maximum power',
    params: { RS: p(1000, 'Ω', null, 0, rR()), RL: p(40, 'Ω', null, 0, pk([8, 16, 40])), L: p(1e-6, 'H', null, 0, pk([1e-6, 10e-6, 100e-6])), Vm: p(1, 'V', null, 0, pk([1, 2, 5])), f: p(12.75e3, 'Hz', null, 0, pk([5e3, 12.75e3, 20e3])) },
    ask: 'V<sub>S</sub> is a sinewave of amplitude V<sub>m</sub> at frequency f. This time you may choose both the turns ratio n = N<sub>1</sub>/N<sub>2</sub> and C<sub>S</sub>. Calculate (a) n and (b) C<sub>S</sub> for maximum power in the load (R<sub>L</sub> and L), and (c) that maximum power.',
    fig: (v) => F.h4a(v),
    calc: (v) => { const om = TAU * v.f, n = Math.sqrt(v.RS / v.RL), XL = om * v.L, Xr = n * n * XL; return { om, n, XL, Xr, CS: 1 / (om * Xr), Pmax: v.Vm * v.Vm / (8 * v.RS) }; },
    answers: [{ k: 'n', label: 'n = N<sub>1</sub>/N<sub>2</sub>', unit: '' }, { k: 'CS', label: 'C<sub>S</sub>', unit: 'F' }, { k: 'Pmax', label: 'Maximum load power', unit: 'W' }],
    chk: (v, a, { ac, cx }) => { const P = (n, C) => { const s = ac(pmNet(v, n, C), a.om), I2 = cx.abs(cx.sub(s.v('q'), s.v('r'))) / v.RL; return 0.5 * I2 * I2 * v.RL; };
      return [['Pmax', P(a.n, a.CS), a.Pmax], ['n and CS are the best choice', Math.max(P(a.n * 1.3, a.CS), P(a.n / 1.3, a.CS), P(a.n, a.CS * 1.5), P(a.n, a.CS / 1.5)) < P(a.n, a.CS) ? 1 : 0, 1]]; },
    hints: ['Two conditions for a full match: the moved resistance equals R<sub>S</sub>, and the reactances cancel.', 'When both hold, the load gets V<sub>m</sub>²/(8R<sub>S</sub>).'],
    sol: (v, a) => step('1 · Move the load to the source side', cfig({ RS: 'a', RL: 'a', CS: 'b', L: 'b' }, () => F.h4a(v, { noval: true })) + D(T`Z_{total} = ${ca('R_S + n^2R_L')} + j\,${cb(T`\Big(n^2\omega L - \frac{1}{\omega C_S}\Big)`)}`), 'Through the transformer the load looks n² times bigger. It sits in one loop with R<sub>S</sub> and C<sub>S</sub>.') +
      step('2 · (a) Match the resistances', D(T`n^2R_L = R_S \;\Rightarrow\; n = \sqrt{\frac{R_S}{R_L}} = \sqrt{\frac{${n4(v.RS)}}{${n4(v.RL)}}} = \boxed{${n4(a.n)}}`), 'A source with resistance R<sub>S</sub> gives the most power to a resistance equal to R<sub>S</sub>. The turns ratio is what lets you make R<sub>L</sub> look like R<sub>S</sub>.') +
      step('3 · (b) Cancel the reactance', D(T`\frac{1}{\omega C_S} = n^2\omega L = ${n4(a.n * a.n)}\times${n4(a.XL)} = ${st(a.Xr, 'Ω', 4)} \;\Rightarrow\; C_S = \frac{1}{${n4(a.om)}\times${n4(a.Xr)}} = \boxed{${st(a.CS, 'F')}}`), 'ω = 2πf = ' + U.num(a.om, 4) + ' rad/s. C<sub>S</sub> must cancel the inductor as seen from the source side, so use the n from part (a).') +
      step('4 · (c) The power', D(T`I_{1,pk} = \frac{V_m}{2R_S} \qquad P_{max} = \tfrac12\,I_{1,pk}^2\,R_S = \frac{V_m^2}{8R_S} = \frac{(${gt(v.Vm, 'V')})^2}{8\times${n4(v.RS)}} = \boxed{${st(a.Pmax, 'W')}}`), 'Matched: the source sees R<sub>S</sub> + R<sub>S</sub>, and half of the voltage is across the moved load.') +
      tip('In the homework n was fixed, so only C<sub>S</sub> could be chosen. V<sub>m</sub>²/(8R<sub>S</sub>) is the ceiling: no choice of load can take more than that from this source.'),
  });

  // ================================================================ 4.3 DIODE ON OR OFF (HW 4 Q1(b), diodes turned round)
  LK.add({
    id: 'hwx-di-up', topic: 'diode', src: tw('hw4-1b', 'changed circuit'),
    title: 'Two diodes pulling one node up',
    params: { VS: p(1, 'V', null, 0, pk([0.5, 1, 1.5])), RS: p(1000, 'Ω', null, 0, rR()), VA: p(3, 'V', null, 0, pk([2, 3, 5])), VB: p(4, 'V', null, 0, pk([2.5, 4, 6])), Vd: p(0.7, 'V') },
    ask: 'The two diodes now point up, from their batteries towards the node. Calculate V<sub>out</sub> and the current I<sub>RS</sub> (in the direction of the arrow). Model each diode with a threshold voltage V<sub>d</sub>.',
    fig: (v) => F.h4b(v, { up: true }),
    calc: (v) => { const Ha = v.VA - v.Vd, Hb = v.VB - v.Vd, Vout = Math.max(v.VS, Ha, Hb); return { Ha, Hb, Vout, IRS: (v.VS - Vout) / v.RS }; },
    answers: [{ k: 'Vout', label: 'V<sub>out</sub>', unit: 'V' }, { k: 'IRS', label: 'I<sub>RS</sub>', unit: 'A' }],
    tran: (v) => ({ net: [['V', 's', '0', v.VS], ['R', 's', 'n', v.RS], ['D', 'a1', 'n', v.Vd], ['R', 'a', 'a1', 1e-3], ['V', 'a', '0', v.VA], ['D', 'b1', 'n', v.Vd], ['R', 'b', 'b1', 1e-3], ['V', 'b', '0', v.VB]], t0: 0, t1: 1e-3, steps: 40, tol: 1e-5, probe: (r) => ({ Vout: r.end('n'), IRS: (v.VS - r.end('n')) / v.RS }) }),
    hints: ['Pretend both diodes are off: the node sits at V<sub>S</sub>.', 'A diode pointing up conducts when the node is at least one drop <b>below</b> its battery. This time the higher limit wins.'],
    sol: (v, a) => { const hi = a.Ha >= a.Hb ? 'A' : 'B', lo = hi === 'A' ? 'B' : 'A', Vlo = hi === 'A' ? v.VB : v.VA;
      return step('1 · Pretend both diodes are off', D(T`I_{RS} = 0 \;\Rightarrow\; V_{out} = V_S = ${gt(v.VS, 'V')}`), 'Same first move as the homework: guess, work it out, check.') +
        step('2 · When would each diode switch on?', D(T`D_A:\ V_{out} \le V_A - V_d = ${gt(a.Ha, 'V')} \qquad\quad D_B:\ V_{out} \le V_B - V_d = ${gt(a.Hb, 'V')}`), 'The arrows point from the batteries to the node. A diode conducts once the node is one drop below its battery. ' + U.given(v.VS, 'V') + ' is below both limits, so the guess was wrong.') +
        step('3 · The higher limit wins', cfig({ ['D' + hi]: 'b', ['D' + lo]: 'a' }, () => F.h4b(v, { noval: true, up: true, st: { A: hi === 'A', B: hi === 'B' } })) + D(T`V_{out} = V_${hi} - V_d = \boxed{${st(a.Vout, 'V')}}`) + D(T`D_${lo}:\ V_${lo} - V_{out} = ${gt(Vlo, 'V')} - ${st(a.Vout, 'V', 4)} = ${st(Vlo - a.Vout, 'V', 3)} < ${U.num(v.Vd, 2)}\ \mathrm{V} \;\Rightarrow\; \text{OFF}`),
          'D<sub>' + hi + '</sub> lifts the node to ' + U.given(Math.max(a.Ha, a.Hb), 'V') + '. With the node that high, D<sub>' + lo + '</sub> has less than its threshold across it, so it is off.') +
        step('4 · The current', D(T`I_{RS} = \frac{V_S - V_{out}}{R_S} = \frac{${gt(v.VS, 'V')} - ${st(a.Vout, 'V', 4)}}{${n4(v.RS)}} = \boxed{${st(a.IRS, 'A')}}`), 'Negative: the node is above V<sub>S</sub>, so the current flows from the node back into the source, against the arrow.') +
        tip('Diodes pulling a node <b>down</b>: the lowest limit wins (the homework). Diodes pulling it <b>up</b>: the highest wins. Either way only one of them conducts.'); },
  });

  // ================================================================ 4.2 RECTIFIER AND SMOOTHING (HW 4 Q1(d) circuit)
  LK.add({
    id: 'hwx-rect-c', topic: 'diode', src: tw('hw4-1d'),
    title: 'Half-wave rectifier → choose C for a given ripple',
    params: { A: p(5, 'V', null, 0, pk([5, 8, 10])), f: p(1000, 'Hz', null, 0, pk([500, 1000, 2000])), Vd: p(0.7, 'V'), RL: p(1000, 'Ω', null, 0, rR(1000, 4700)), dV: p(0.5, 'V', null, 0, pk([0.2, 0.5])) },
    ask: 'V<sub>S</sub> is a sinewave of amplitude A and frequency f, and the diode has a threshold V<sub>d</sub>. The output must not droop by more than ΔV between peaks. (a) Estimate the capacitor needed. (b) With that capacitor, estimate the average output voltage.',
    fig: (v) => F.h4d(v, { cq: true }),
    calc: (v) => { const Vmax = v.A - v.Vd, T0 = 1 / v.f, C = Vmax * T0 / (v.RL * v.dV); return { Vmax, T0, C, tau: v.RL * C, Vavg: Vmax - v.dV / 2 }; },
    answers: [{ k: 'C', label: 'C', unit: 'F' }, { k: 'Vavg', label: 'Average V<sub>out</sub>', unit: 'V' }],
    chk: (v, a, { tran }) => { const r = tran([['V', '1', '0', (t) => v.A * Math.sin(TAU * v.f * t)], ['D', '1', '2', v.Vd], ['C', '2', '0', a.C], ['R', '2', '0', v.RL]], 0, 6 / v.f, 60000), rip = r.max('2', 4 / v.f, 6 / v.f) - r.min('2', 4 / v.f, 6 / v.f);
      return [['ripple within the limit', rip <= v.dV && rip >= 0.7 * v.dV ? 1 : 0, 1], ['average', r.avg('2', 4 / v.f, 6 / v.f), a.Vavg, 0.03]]; },
    hints: ['The peak is A − V<sub>d</sub>. Between peaks the capacitor feeds R<sub>L</sub> on its own for about one period.', 'For a small droop the exponential is nearly a straight line: ΔV ≈ V<sub>max</sub> × T/(R<sub>L</sub>C).'],
    sol: (v, a) => step('1 · The peak', D(T`V_{max} = A - V_d = ${gt(v.A, 'V')} - ${U.num(v.Vd, 2)} = ${st(a.Vmax, 'V')}`), 'At the top of the sine the diode conducts and the capacitor charges to one drop below the source.') +
      step('2 · The droop between peaks', D(T`\Delta V \approx V_{max}\,\frac{T}{R_LC} \qquad T = \frac{1}{f} = ${st(a.T0, 's', 4)}`), 'After the peak the diode is off and the capacitor discharges into R<sub>L</sub> for about one period. A small droop means t is much less than τ, and then V<sub>max</sub>(1 − e<sup>−T/τ</sup>) ≈ V<sub>max</sub>T/τ.') +
      step('3 · (a) Solve for C', D(T`C = \frac{V_{max}\,T}{R_L\,\Delta V} = \frac{${st(a.Vmax, 'V', 4)}\times${st(a.T0, 's', 4)}}{${n4(v.RL)}\times${gt(v.dV, 'V')}} = \boxed{${st(a.C, 'F')}}`), 'Rearrange the droop formula.') +
      step('4 · (b) Average output', D(T`V_{avg} \approx V_{max} - \frac{\Delta V}{2} = ${st(a.Vmax, 'V', 4)} - ${st(v.dV / 2, 'V', 3)} = \boxed{${st(a.Vavg, 'V')}}`), 'The output saws between V<sub>max</sub> and V<sub>max</sub> − ΔV, so its average sits about halfway.') +
      tip('This is the homework run backwards: there C was given and you found the minimum. The estimate is on the safe side, because the diode comes back on a little before a full period is up. Here τ = R<sub>L</sub>C = ' + U.si(a.tau, 's') + ', which is ' + U.num(a.tau / a.T0, 3) + ' periods.'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
