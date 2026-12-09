// MORE HOMEWORK TWINS for 1.7 (superposition) and 1.8 (VCVS amplifier). Same rules as t9_hwx.js.
(function (G) {
  const { S, U, B, LK } = G;
  const { D, step, trap, tip, w, p, rR, pk, T, st, gt, par, cfig, ca, cb, cc } = B;
  const { val, n4, sub, oc, dvs, MUTE } = B.hwkit, F = B.hwF;
  const Q = (id) => LK.byId[id];
  const ps = (id, extra) => { const o = {}; Object.entries(Q(id).params).forEach(([k, q]) => { o[k] = { ...q, sym: null }; }); return Object.assign(o, extra || {}); };
  const tw = (base, kind = 'same circuit', marks = '20%') => { const b = Q(base).src.label.replace(' · ', ' ');
    return { type: 'new', q: kind, hwOf: base, label: `New question · ${kind === 'same circuit' ? 'same circuit as ' + b + ', asks something else' : 'changed circuit, same method as ' + b}`, marks }; };

  // ================================================================ 1.7 SUPERPOSITION
  // ---------------------------------------------------------------- same circuit: power does NOT superpose
  const supNet = (v, Is, Vs) => [['I', '0', 'a', Is], ['R', 'a', '0', v.R1], ['R', 'a', 'b', v.R2], ['R', 'b', '0', v.R3], ['R', 'b', 'c', v.R4], ['V', 'c', 'd', Vs], ['R', 'd', '0', v.R5]];
  const i5 = (v, Is, Vs) => -U.mna(supNet(v, Is, Vs)).v('d') / v.R5;
  LK.add({
    id: 'hwx-sup-pwr', topic: 'dc', src: tw('hw1-1c'),
    title: 'Superposition → power in R<sub>5</sub> (the trap)',
    params: ps('hw1-1c'),
    ask: 'Calculate the power dissipated in R<sub>5</sub> when (i) I<sub>s</sub> acts alone, (ii) V<sub>s</sub> acts alone, and (iii) both sources are on. Is (iii) equal to (i) + (ii)?',
    fig: (v) => F.h1c(v),
    calc: (v) => { const a = Q('hw1-1c').calc(v), Pi = a.Ii * a.Ii * v.R5, Pii = a.Iii * a.Iii * v.R5, P = a.I5 * a.I5 * v.R5; return { ...a, Pi, Pii, P, Psum: Pi + Pii }; },
    answers: [{ k: 'Pi', label: '(i) P(R<sub>5</sub>), I<sub>s</sub> alone', unit: 'W' }, { k: 'Pii', label: '(ii) P(R<sub>5</sub>), V<sub>s</sub> alone', unit: 'W' }, { k: 'P', label: '(iii) P(R<sub>5</sub>), both', unit: 'W' }],
    net: (v) => supNet(v, v.Is, v.Vs), probe: (m, v) => { const i = -m.v('d') / v.R5; return { P: i * i * v.R5 }; },
    chk: (v, a) => [['Is alone', i5(v, v.Is, 0) ** 2 * v.R5, a.Pi], ['Vs alone', i5(v, 0, v.Vs) ** 2 * v.R5, a.Pii]],
    hints: ['Find the current first, exactly as in the homework. Then P = I²R.', 'For (iii) add the <b>currents</b>, then square. Never add the powers.'],
    sol: (v, a) => step('1 · The currents (the homework answer)', D(T`I(R_5)_{(i)} = ${st(a.Ii, 'A', 4)} \qquad I(R_5)_{(ii)} = ${st(a.Iii, 'A', 4)} \qquad I(R_5) = ${st(a.I5, 'A', 4)}`),
        'Same steps as HW 1 Q1(c): I<sub>s</sub> alone through the current divider, V<sub>s</sub> alone round one loop, then add with signs.') +
      step('2 · (i) and (ii) Power from each source alone', D(T`P_{(i)} = I_{(i)}^2 R_5 = (${st(a.Ii, 'A', 4)})^2\times${n4(v.R5)} = \boxed{${st(a.Pi, 'W')}}`) + D(T`P_{(ii)} = I_{(ii)}^2 R_5 = (${st(a.Iii, 'A', 4)})^2\times${n4(v.R5)} = \boxed{${st(a.Pii, 'W')}}`),
        'Square the current, times the resistance. The sign of the current does not matter once it is squared.') +
      step('3 · (iii) Both on: square the total current', D(T`P = I^2 R_5 = (${st(a.I5, 'A', 4)})^2\times${n4(v.R5)} = \boxed{${st(a.P, 'W')}}`), 'Add the currents first (step 1), then square.') +
      step('4 · Compare', D(T`P_{(i)} + P_{(ii)} = ${st(a.Psum, 'W', 4)} \;\neq\; ${st(a.P, 'W', 4)}`), 'No. Power is I²R, and (I<sub>1</sub> + I<sub>2</sub>)² is not I<sub>1</sub>² + I<sub>2</sub>². The two currents here have opposite signs, so the true power is smaller than the sum.') +
      trap('Superposition works for <b>currents and voltages</b> only. Never superpose powers: add the currents, then square.'),
  });

  // ---------------------------------------------------------------- changed circuit: three sources
  F.sup3 = (v, x = {}) => w(
    (x.kill === 'Va' ? S.wire([[40, 60], [40, 190]], { hl: true }) + S.text([28, 130], 'wire', { anchor: 'end', c: MUTE }) : S.V([40, 60], [40, 190], { lab: 'Va', side: 'left', val: val(x, v, 'Va', 'V') })) +
    S.R([40, 60], [150, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([150, 60], [150, 190], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.wire([[150, 60], [250, 60]]) +
    (x.kill === 'Is' ? oc(250, 100) + oc(250, 150) + S.wire([[250, 60], [250, 96]]) + S.wire([[250, 154], [250, 190]]) + S.text([262, 130], 'gap', { anchor: 'start', c: MUTE }) : S.I([250, 190], [250, 60], { lab: 'Is', val: val(x, v, 'Is', 'A') })) +
    S.R([250, 60], [370, 60], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) +
    (x.kill === 'Vb' ? S.wire([[370, 60], [370, 190]], { hl: true }) + S.text([382, 130], 'wire', { anchor: 'start', c: MUTE }) : S.V([370, 60], [370, 190], { lab: 'Vb', val: val(x, v, 'Vb', 'V') })) +
    S.wire([[40, 190], [370, 190]]) + S.gnd([95, 190]) + S.dot([150, 60]) + S.dot([250, 60]) + S.dot([150, 190]) + S.dot([250, 190]) + S.flag([200, 60], 'n', 'up'), 450, 235);
  const sup3Net = (v, Va, Vb, Is) => [['V', 'a', '0', Va], ['R', 'a', 'n', v.R1], ['R', 'n', '0', v.R2], ['I', '0', 'n', Is], ['R', 'n', 'b', v.R3], ['V', 'b', '0', Vb]];
  LK.add({
    id: 'hwx-sup3', topic: 'dc', src: tw('hw1-1c', 'changed circuit'),
    title: 'Superposition with three sources',
    params: { Va: p(12, 'V', null, 0, pk([6, 9, 12])), Vb: p(5, 'V', null, 0, pk([3, 5])), Is: p(2e-3, 'A', null, 0, pk([1e-3, 2e-3, 3e-3])), R1: p(2200, 'Ω', null, 0, rR()), R2: p(4700, 'Ω', null, 0, rR()), R3: p(3300, 'Ω', null, 0, rR()) },
    ask: 'Use superposition to calculate the voltage at node n due to (i) V<sub>a</sub> alone, (ii) V<sub>b</sub> alone, (iii) I<sub>s</sub> alone, and (iv) all three sources together.',
    fig: (v) => F.sup3(v),
    calc: (v) => { const P23 = par(v.R2, v.R3), ea = v.Va * P23 / (v.R1 + P23), P12 = par(v.R1, v.R2), eb = v.Vb * P12 / (v.R3 + P12), Pall = par(P12, v.R3), ei = v.Is * Pall; return { P23, ea, P12, eb, Pall, ei, en: ea + eb + ei }; },
    answers: [{ k: 'ea', label: '(i) e<sub>n</sub>, V<sub>a</sub> alone', unit: 'V' }, { k: 'eb', label: '(ii) e<sub>n</sub>, V<sub>b</sub> alone', unit: 'V' }, { k: 'ei', label: '(iii) e<sub>n</sub>, I<sub>s</sub> alone', unit: 'V' }, { k: 'en', label: '(iv) e<sub>n</sub>, all three', unit: 'V' }],
    net: (v) => sup3Net(v, v.Va, v.Vb, v.Is), probe: (m) => ({ en: m.v('n') }),
    chk: (v, a) => [['Va alone', U.mna(sup3Net(v, v.Va, 0, 0)).v('n'), a.ea], ['Vb alone', U.mna(sup3Net(v, 0, v.Vb, 0)).v('n'), a.eb], ['Is alone', U.mna(sup3Net(v, 0, 0, v.Is)).v('n'), a.ei]],
    hints: ['Three sources means three small circuits. In each one, the other two are off: voltage sources become wires, the current source becomes a gap.', 'With only I<sub>s</sub> on, R<sub>1</sub>, R<sub>2</sub> and R<sub>3</sub> all go from node n to ground.'],
    sol: (v, a) => step('1 · (i) V<sub>a</sub> alone', cfig({ R2: 'a', R3: 'a', R1: 'b' }, () => F.sup3(v, { noval: true, kill: 'Vb' })) +
        D(T`e_n = V_a\,\frac{${ca('R_2 \\parallel R_3')}}{${cb('R_1')} + ${ca('R_2 \\parallel R_3')}} = ${gt(v.Va, 'V')}\times\frac{${n4(a.P23)}}{${n4(v.R1)} + ${n4(a.P23)}} = \boxed{${st(a.ea, 'V')}}`),
        'V<sub>b</sub> is a wire and I<sub>s</sub> is a gap (left out of the picture). R<sub>3</sub> now runs from n to ground, in parallel with R<sub>2</sub>. R<sub>1</sub> sits on top: a divider.') +
      step('2 · (ii) V<sub>b</sub> alone', F.sup3(v, { noval: true, kill: 'Va' }) + D(T`e_n = V_b\,\frac{R_1 \parallel R_2}{R_3 + R_1 \parallel R_2} = ${gt(v.Vb, 'V')}\times\frac{${n4(a.P12)}}{${n4(v.R3)} + ${n4(a.P12)}} = \boxed{${st(a.eb, 'V')}}`),
        'Mirror image. V<sub>a</sub> is a wire, so R<sub>1</sub> is in parallel with R<sub>2</sub>, and R<sub>3</sub> is on top of the divider.') +
      step('3 · (iii) I<sub>s</sub> alone', D(T`e_n = I_s\,(R_1 \parallel R_2 \parallel R_3) = ${gt(v.Is, 'A')}\times${n4(a.Pall)} = \boxed{${st(a.ei, 'V')}}`),
        'Both voltage sources are wires. All three resistors go from n to ground, so I<sub>s</sub> pushes into three in parallel. Ohm\'s law.') +
      step('4 · (iv) Add them', D(T`e_n = ${st(a.ea, 'V', 4)} + ${st(a.eb, 'V', 4)} + ${st(a.ei, 'V', 4)} = \boxed{${st(a.en, 'V')}}`), 'All three push node n up, so all three parts are positive.') +
      tip('Pattern: a voltage source alone gives a <b>divider</b>. A current source alone gives <b>I × (everything in parallel)</b>. Same two moves every time.'),
  });

  // ================================================================ 1.8 VCVS AMPLIFIER
  // ---------------------------------------------------------------- same circuit, loaded: inside the amplifier
  const vcNet = (v, load) => [['V', 's', '0', v.Vs], ['R', 's', 'i', v.Rs], ['R', 'i', '0', v.R3], ['G', '0', 'o', 'i', '2', v.A / v.R4], ['R', 'o', '0', v.R4], ['R', 'o', '2', v.R1], ['R', '2', '0', v.R2], ['R', 'o', '0', load]];
  LK.add({
    id: 'hwx-vcvs-in', topic: 'dc', src: tw('hw1-q2'),
    title: 'VCVS amplifier → v<sub>d</sub>, node 2 and the diamond\'s power',
    params: ps('hw1-q2'),
    lead: 'The diamond is a voltage-controlled voltage source worth A × v<sub>d</sub>, where v<sub>d</sub> = v(in) − v(2). Its control terminals draw no current. R<sub>L</sub> is connected.',
    ask: 'With R<sub>L</sub> connected, calculate (a) the voltage at node 2, (b) the current through R<sub>4</sub>, (c) the control voltage v<sub>d</sub>, and (d) the power delivered by the diamond.',
    fig: (v) => F.h1q(v),
    calc: (v) => { const a = Q('hw1-q2').calc(v), v2 = a.Vout * a.be, vd = a.vin - v2, I4 = (v.A * vd - a.Vout) / v.R4; return { ...a, v2, vd, I4, Pd: v.A * vd * I4 }; },
    answers: [{ k: 'v2', label: 'v(2)', unit: 'V' }, { k: 'I4', label: 'I(R<sub>4</sub>)', unit: 'A' }, { k: 'vd', label: 'v<sub>d</sub>', unit: 'V' }, { k: 'Pd', label: 'P delivered by the diamond', unit: 'W' }],
    chk: (v, a, { ac }) => { const s = ac(vcNet(v, v.RL), 0), vo = s.v('o')[0], vi = s.v('i')[0], v2 = s.v('2')[0], vd = vi - v2, i4 = (v.A * vd - vo) / v.R4;
      return [['v2', v2, a.v2, 1e-5], ['vd', vd, a.vd, 1e-3], ['I4', i4, a.I4, 1e-5], ['Pd', v.A * vd * i4, a.Pd, 1e-4]]; },
    hints: ['Start from the homework: you already have v<sub>in</sub> and V<sub>out</sub>.', 'v<sub>d</sub> is tiny. Find the current in R<sub>4</sub> first, then the diamond\'s voltage is V<sub>out</sub> + I(R<sub>4</sub>)R<sub>4</sub>.'],
    sol: (v, a) => step('1 · From the homework', D(T`v_{in} = ${st(a.vin, 'V', 5)} \qquad V_{out} = ${st(a.Vout, 'V', 5)}`), 'Same circuit as HW 1 Q2, so v<sub>in</sub> (input divider) and V<sub>out</sub> (with R<sub>L</sub>) are already known.') +
      step('2 · (a) Node 2: the feedback divider', D(T`v_2 = V_{out}\,\frac{R_2}{R_1 + R_2} = ${st(a.Vout, 'V', 5)}\times${n4(a.be)} = \boxed{${st(a.v2, 'V')}}`), 'No current goes into the control terminal, so R<sub>1</sub> and R<sub>2</sub> split V<sub>out</sub>.') +
      step('3 · (b) Current through R<sub>4</sub>', cfig({ R4: 'a', R1: 'b', R2: 'b', RL: 'c' }, () => F.h1q(v, { noval: true })) + D(T`${ca('I(R_4)')} = ${cb(T`\frac{V_{out}}{R_1 + R_2}`)} + ${cc(T`\frac{V_{out}}{R_L}`)} = \boxed{${st(a.I4, 'A')}}`),
        'Everything that leaves the diamond through R<sub>4</sub> goes on through the feedback chain or the load. Almost all of it goes into R<sub>L</sub>.') +
      step('4 · (c) The control voltage', D(T`A\,v_d = V_{out} + I(R_4)\,R_4 = ${st(a.Vout, 'V', 4)} + ${st(a.I4 * v.R4, 'V', 4)} = ${st(v.A * a.vd, 'V', 4)}`) + D(T`v_d = \frac{${st(v.A * a.vd, 'V', 4)}}{${n4(v.A)}} = \boxed{${st(a.vd, 'V')}}`),
        'Walk from ground up through the diamond (A v<sub>d</sub>), then down R<sub>4</sub> to the output. Don\'t work v<sub>in</sub> − v<sub>2</sub> directly: they are almost equal and the subtraction loses every digit.') +
      step('5 · (d) Power from the diamond', D(T`P = (A\,v_d)\times I(R_4) = ${st(v.A * a.vd, 'V', 4)}\times${st(a.I4, 'A', 4)} = \boxed{${st(a.Pd, 'W')}}`), 'The diamond\'s voltage times the current out of its + terminal.') +
      tip('v<sub>d</sub> is microvolts while V<sub>out</sub> is hundreds of millivolts. That is the "virtual short" of an op-amp: the two inputs sit at almost the same voltage.'),
  });

  // ---------------------------------------------------------------- changed circuit: voltage follower
  F.vfol = (v, x = {}) => w(
    S.V([40, 110], [40, 230], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.R([40, 110], [150, 110], { lab: 'Rs', val: val(x, v, 'Rs', 'Ω') }) + oc(150, 110) + S.flag([150, 110], 'in', 'up') +
    dvs(250, 70, 230, 'A·' + sub('v', 'd')) + S.R([250, 70], [370, 70], { lab: 'Ro', val: val(x, v, 'Ro', 'Ω') }) + S.flag([370, 70], 'out', 'up') +
    (x.open ? S.wire([[370, 70], [440, 70]]) + oc(440, 70) + oc(440, 230) : S.wire([[370, 70], [440, 70]]) + S.R([440, 70], [440, 230], { lab: 'RL', val: val(x, v, 'RL', 'Ω') })) +
    S.wire([[40, 230], [x.open ? 436 : 440, 230]]) + S.gnd([150, 230]) + S.dot([250, 230]) + S.dot([370, 70]) +
    S.text([40, 40], sub('v', 'd') + ' = v(in) − v(out)', { anchor: 'start' }), 510, 270);
  LK.add({
    id: 'hwx-vcvs-fol', topic: 'dc', src: tw('hw1-q2', 'changed circuit'),
    title: 'Voltage follower built from a VCVS',
    params: { Vs: p(2, 'V', null, 0, pk([1, 2, 5])), Rs: p(10e3, 'Ω', null, 0, pk([10e3, 47e3, 100e3])), A: p(50, 'V/V', null, 0, pk([20, 50, 100])), Ro: p(100, 'Ω', null, 0, pk([50, 100, 200])), RL: p(1000, 'Ω', null, 0, pk([470, 1000, 2200])) },
    lead: 'The diamond is a voltage-controlled voltage source worth A × v<sub>d</sub>, where v<sub>d</sub> = v(in) − v(out). Its control terminal at "in" draws no current, so nothing else connects to it.',
    ask: 'Calculate (a) the gain V<sub>out</sub>/V<sub>s</sub> with R<sub>L</sub> connected, (b) V<sub>out</sub>, and (c) the output resistance R<sub>out</sub> seen at the output.',
    fig: (v) => F.vfol(v),
    calc: (v) => { const H = v.A / (1 + v.A + v.Ro / v.RL), Voc = v.A * v.Vs / (1 + v.A), Isc = v.A * v.Vs / v.Ro; return { H, Vout: H * v.Vs, Voc, Isc, Rout: Voc / Isc }; },
    answers: [{ k: 'H', label: 'V<sub>out</sub>/V<sub>s</sub>', unit: '' }, { k: 'Vout', label: 'V<sub>out</sub>', unit: 'V' }, { k: 'Rout', label: 'R<sub>out</sub>', unit: 'Ω' }],
    chk: (v, a, { ac }) => { const net = (load) => [['V', 's', '0', v.Vs], ['R', 's', 'i', v.Rs], ['G', '0', 'o', 'i', 'o', v.A / v.Ro], ['R', 'o', '0', v.Ro], ['R', 'o', '0', load]];
      const vo = ac(net(v.RL), 0).v('o')[0], voc = ac(net(1e15), 0).v('o')[0], isc = ac(net(1e-9), 0).v('o')[0] / 1e-9; return [['Vout', vo, a.Vout, 1e-5], ['Rout', voc / isc, a.Rout, 1e-4]]; },
    hints: ['No current flows in R<sub>s</sub>, so v(in) = V<sub>s</sub>.', 'KCL at the output: current through R<sub>o</sub> = current into R<sub>L</sub>. v<sub>d</sub> contains V<sub>out</sub>, so collect V<sub>out</sub> on one side.'],
    sol: (v, a) => step('1 · No current in R<sub>s</sub>', D(T`v_{in} = V_s \qquad v_d = V_s - V_{out}`), 'The control terminal draws no current, so there is no drop across R<sub>s</sub>.') +
      step('2 · KCL at the output', cfig({ Ro: 'a', RL: 'b' }, () => F.vfol(v, { noval: true })) + D(T`${ca(T`\frac{A\,(V_s - V_{out}) - V_{out}}{R_o}`)} = ${cb(T`\frac{V_{out}}{R_L}`)}`), 'What comes out of the diamond through R<sub>o</sub> all goes into R<sub>L</sub>.') +
      step('3 · (a) and (b) Collect V<sub>out</sub>', D(T`\frac{V_{out}}{V_s} = \frac{A}{1 + A + \dfrac{R_o}{R_L}} = \frac{${n4(v.A)}}{1 + ${n4(v.A)} + ${n4(v.Ro / v.RL)}} = \boxed{${n4(a.H)}}`) + D(T`V_{out} = ${n4(a.H)}\times${gt(v.Vs, 'V')} = \boxed{${st(a.Vout, 'V')}}`), 'Multiply through by R<sub>o</sub>, move every V<sub>out</sub> term to one side.') +
      step('4 · (c) Output resistance', D(T`V_{o/c} = \frac{A\,V_s}{1 + A} \qquad I_{s/c} = \frac{A\,V_s}{R_o} \qquad R_{out} = \frac{V_{o/c}}{I_{s/c}} = \frac{R_o}{1 + A} = \boxed{${st(a.Rout, 'Ω')}}`),
        'Open circuit: put R<sub>L</sub> → ∞ in step 3. Short circuit: V<sub>out</sub> = 0, so v<sub>d</sub> = V<sub>s</sub> and the diamond puts A·V<sub>s</sub> across R<sub>o</sub>.') +
      tip('Gain is just under 1 and R<sub>out</sub> is R<sub>o</sub> shrunk by (1 + A). That is the op-amp buffer: it copies the input but can drive a heavy load. R<sub>s</sub> does nothing, which is exactly why buffers are used.'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
