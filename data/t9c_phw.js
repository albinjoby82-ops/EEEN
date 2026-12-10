// PAST HOMEWORK: last year's sheets (Autumn 2025/26), Homework 0 to Homework 3. EXTRA PRACTICE ONLY.
// They are not used for the star ratings, the HW badges or the plan (src.type is 'phw', not 'hw').
// Values are the sheet's base numbers (every student-number letter = 0), so each answer matches the official solutions.
// Short solutions on purpose. The LTspice parts are left out. Every answer is checked against the simulator in tests/verify.mjs.
(function (G) {
  const { S, U, B, LK } = G;
  const { D, step, trap, tip, flag, w, p, rR, pk, T, st, gt, par } = B;
  const { val, sub, oc, dvs } = B.hwkit;
  const n4 = (x) => String(+Number(x).toPrecision(4));   // 4 significant figures, no trailing zeros (470, not 470.0)
  const phw = (n, q, marks) => ({ type: 'phw', hw: n, year: 'AUT25', q, label: `2025/26 HW ${n} · Q${q}`, marks });
  const P = (base, unit, rand) => p(base, unit, null, 0, rand);   // a value with no student-number letter
  const TAU = 2 * Math.PI, deg = (r) => r * 180 / Math.PI;
  const F = {};

  // ================================================================ 2025/26 HOMEWORK 0 (DC warm-ups)
  // ---------------------------------------------------------------- HW 0 Q1(a)
  F.a0a = (v, x = {}) => w(
    S.V([60, 50], [60, 130], { lab: 'Va', side: 'left', val: val(x, v, 'Va', 'V') }) + S.R([60, 130], [60, 210], { lab: 'R1', side: 'left', val: val(x, v, 'R1', 'Ω') }) +
    S.wire([[60, 50], [220, 50]]) + S.R([220, 50], [220, 130], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.V([220, 210], [220, 130], { lab: 'Vb', val: val(x, v, 'Vb', 'V') }) + S.wire([[60, 210], [220, 210]]) +
    S.dot([60, 130]) + S.dot([220, 50]) + S.dot([220, 130]) + S.dot([220, 210]) + S.flag([60, 130], '4', 'left') + S.flag([220, 50], '1', 'right') + S.flag([220, 130], '2', 'right') + S.flag([220, 210], '3', 'right') +
    S.vmark([335, 52], [335, 128], sub('V', '12')) + (x.extra || ''), 390, 250);
  LK.add({
    id: 'ph0-1a', topic: 'dc', src: phw(0, '1(a)', '15%'),
    title: 'One loop, two sources → voltage across R<sub>2</sub>',
    params: { R1: P(1200, 'Ω', rR()), R2: P(2200, 'Ω', rR()), Va: P(1.5, 'V', pk([1.5, 3, 4.5])), Vb: P(1.5, 'V', pk([1.5, 3, 4.5])) },
    ask: 'Calculate the voltage V<sub>12</sub> across resistor R<sub>2</sub> (node 1 is the + end).',
    fig: (v) => F.a0a(v),
    calc: (v) => { const Vt = v.Va + v.Vb, I = Vt / (v.R1 + v.R2); return { Vt, I, V12: I * v.R2 }; },
    answers: [{ k: 'V12', label: 'V<sub>12</sub>', unit: 'V' }],
    net: (v) => [['V', '1', '4', v.Va], ['R', '4', '0', v.R1], ['R', '1', '2', v.R2], ['V', '0', '2', v.Vb]],
    probe: (m) => ({ V12: m.v('1') - m.v('2') }),
    sol: (v, a) => step('1 · One loop: the sources add', D(T`V_a + V_b = ${gt(v.Va, 'V')} + ${gt(v.Vb, 'V')} = ${gt(a.Vt, 'V')}`), 'Go round the loop. Each source is crossed from − to +, so both push the same way.') +
      step('2 · Voltage divider', D(T`V_{12} = (V_a + V_b)\,\frac{R_2}{R_1 + R_2} = ${gt(a.Vt, 'V')}\times\frac{${n4(v.R2)}}{${n4(v.R1)} + ${n4(v.R2)}} = \boxed{${st(a.V12, 'V')}}`), 'R<sub>1</sub> and R<sub>2</sub> carry the same current. R<sub>2</sub> gets its share of the total.'),
  });

  // ---------------------------------------------------------------- HW 0 Q1(b) and HW 1 Q1(b): the same circuit
  F.a0b = (v, x = {}) => w(
    S.V([40, 40], [40, 240], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.wire([[40, 40], [290, 40]]) +
    S.R([170, 40], [170, 140], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([290, 40], [290, 140], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.wire([[170, 140], [290, 140]]) +
    S.R([170, 140], [170, 240], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.R([290, 140], [290, 240], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) + S.wire([[40, 240], [290, 240]]) + S.gnd([105, 240]) +
    S.dot([170, 40]) + S.dot([170, 140]) + S.dot([290, 140]) + S.dot([170, 240]) +
    (x.arr === 'R4' ? S.arrow([290, 222], 'd', 'I(R4)', { tx: 280, ty: 227, anchor: 'end' }) : S.arrow([290, 122], 'd', 'I(R3)', { tx: 280, ty: 127, anchor: 'end' })) + (x.extra || ''), 360, 285);
  const bP = () => ({ Vs: P(9, 'V', pk([6, 9, 12])), R1: P(1000, 'Ω', rR()), R2: P(2200, 'Ω', rR()), R3: P(3300, 'Ω', rR()), R4: P(4700, 'Ω', rR()) });
  const bCalc = (v) => { const Ra = par(v.R1, v.R3), Rb = par(v.R2, v.R4), e = v.Vs * Rb / (Ra + Rb); return { Ra, Rb, e, I3: (v.Vs - e) / v.R3, I4: e / v.R4 }; };
  const bNet = (v) => [['V', 't', '0', v.Vs], ['R', 't', 'm', v.R1], ['R', 't', 'm', v.R3], ['R', 'm', '0', v.R2], ['R', 'm', '0', v.R4]];
  const bSol = (v, a) => step('1 · Two parallel pairs', D(T`R_a = R_1 \parallel R_3 = \frac{${n4(v.R1)}\times${n4(v.R3)}}{${n4(v.R1)} + ${n4(v.R3)}} = ${st(a.Ra, 'Ω', 4)} \qquad R_b = R_2 \parallel R_4 = ${st(a.Rb, 'Ω', 4)}`), 'The middle wire joins both columns. So R<sub>1</sub> and R<sub>3</sub> share both ends, and so do R<sub>2</sub> and R<sub>4</sub>.') +
    step('2 · Middle node (divider)', D(T`e = V_s\,\frac{R_b}{R_a + R_b} = ${gt(v.Vs, 'V')}\times\frac{${n4(a.Rb)}}{${n4(a.Ra)} + ${n4(a.Rb)}} = ${st(a.e, 'V', 4)}`));
  LK.add({
    id: 'ph0-1b', topic: 'dc', src: phw(0, '1(b)', '15%'),
    title: 'Two parallel pairs → current in R<sub>3</sub>',
    params: bP(), ask: 'Calculate the current I(R<sub>3</sub>) flowing from top to bottom in resistor R<sub>3</sub>.',
    fig: (v) => F.a0b(v), calc: bCalc, answers: [{ k: 'I3', label: 'I(R<sub>3</sub>)', unit: 'A' }],
    net: bNet, probe: (m, v) => ({ I3: (m.v('t') - m.v('m')) / v.R3, e: m.v('m') }),
    sol: (v, a) => bSol(v, a) + step('3 · Ohm\'s law on R<sub>3</sub>', D(T`I(R_3) = \frac{V_s - e}{R_3} = \frac{${gt(v.Vs, 'V')} - ${st(a.e, 'V', 4)}}{${n4(v.R3)}} = \boxed{${st(a.I3, 'A')}}`), 'R<sub>3</sub> has V<sub>s</sub> on its top end and e on its bottom end.'),
  });

  // ---------------------------------------------------------------- HW 0 Q1(c)
  F.a0c = (v, x = {}) => w(
    S.I([50, 60], [50, 190], { lab: 'I1', side: 'left', val: val(x, v, 'I1', 'A') }) + S.wire([[50, 60], [140, 60]]) + S.R([140, 60], [140, 190], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.R([140, 60], [270, 60], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.R([270, 60], [270, 190], { lab: 'R3', side: 'left', val: val(x, v, 'R3', 'Ω') }) + S.wire([[270, 60], [340, 60]]) + S.wire([[50, 190], [340, 190]]) +
    S.dot([140, 60]) + S.dot([140, 190]) + S.dot([270, 60]) + S.dot([270, 190]) + oc(340, 60) + oc(340, 190) + S.text([340, 46], 'A', { cls: 'sl b' }) + S.text([340, 212], 'B', { cls: 'sl b' }) +
    S.vmark([372, 74], [372, 176], 'V') + (x.extra || ''), 420, 235);
  LK.add({
    id: 'ph0-1c', topic: 'dc', src: phw(0, '1(c)', '15%'),
    title: 'Current source pointing down → voltage between A and B',
    params: { I1: P(1e-3, 'A', pk([1e-3, 2e-3, 3e-3])), R1: P(1200, 'Ω', rR()), R2: P(2200, 'Ω', rR()), R3: P(3300, 'Ω', rR()) },
    ask: 'Calculate the voltage V between nodes A and B (A is the + end).',
    fig: (v) => F.a0c(v),
    calc: (v) => { const R23 = v.R2 + v.R3, Rp = par(v.R1, R23), Vt = -v.I1 * Rp; return { R23, Rp, Vt, V: Vt * v.R3 / R23 }; },
    answers: [{ k: 'V', label: 'V', unit: 'V' }],
    net: (v) => [['I', 't', '0', v.I1], ['R', 't', '0', v.R1], ['R', 't', 'A', v.R2], ['R', 'A', '0', v.R3]],
    probe: (m) => ({ V: m.v('A'), Vt: m.v('t') }),
    sol: (v, a) => step('1 · What the source sees', D(T`R_p = R_1 \parallel (R_2 + R_3) = ${n4(v.R1)} \parallel ${n4(a.R23)} = ${st(a.Rp, 'Ω', 4)}`), 'Nothing is connected to A and B, but R<sub>2</sub> and R<sub>3</sub> still make a path from the top wire to the bottom wire. They are in series, and that pair is in parallel with R<sub>1</sub>.') +
      step('2 · Top node', D(T`V_{top} = -I_1 R_p = -(${gt(v.I1, 'A')})(${n4(a.Rp)}\,\Omega) = ${st(a.Vt, 'V', 4)}`), 'The arrow points down, so the source takes current <b>out of</b> the top wire. The top wire ends up below the bottom wire: that is the minus sign.') +
      step('3 · Divider to A', D(T`V = V_{top}\,\frac{R_3}{R_2 + R_3} = ${st(a.Vt, 'V', 4)}\times\frac{${n4(v.R3)}}{${n4(a.R23)}} = \boxed{${st(a.V, 'V')}}`), 'V is the voltage across R<sub>3</sub>.'),
  });

  // ---------------------------------------------------------------- HW 0 Q1(d)
  F.a0d = (v, x = {}) => w(
    S.wire([[40, 50], [250, 50]]) + S.R([250, 50], [250, 130], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.wire([[160, 130], [250, 130]]) +
    S.R([160, 130], [160, 220], { lab: 'R2', side: 'left', val: val(x, v, 'R2', 'Ω') }) + S.R([250, 130], [250, 220], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.wire([[40, 220], [250, 220]]) +
    S.dot([250, 130]) + S.dot([160, 220]) + S.term([40, 50], 'A') + S.term([40, 220], 'B') + (x.extra || ''), 330, 260);
  LK.add({
    id: 'ph0-1d', topic: 'dc', src: phw(0, '1(d)', '15%'),
    title: 'Equivalent resistance between A and B',
    params: { R1: P(1200, 'Ω', rR()), R2: P(2200, 'Ω', rR()), R3: P(3300, 'Ω', rR()) },
    ask: 'Calculate the equivalent resistance between nodes A and B.',
    fig: (v) => F.a0d(v),
    calc: (v) => ({ R23: par(v.R2, v.R3), Req: v.R1 + par(v.R2, v.R3) }),
    answers: [{ k: 'Req', label: 'R<sub>AB</sub>', unit: 'Ω' }],
    net: (v) => [['I', '0', 'A', 1], ['R', 'A', 'm', v.R1], ['R', 'm', '0', v.R2], ['R', 'm', '0', v.R3]],
    probe: (m) => ({ Req: m.v('A') }),
    sol: (v, a) => step('1 · The parallel pair', D(T`R_2 \parallel R_3 = \frac{${n4(v.R2)}\times${n4(v.R3)}}{${n4(v.R2)} + ${n4(v.R3)}} = ${st(a.R23, 'Ω', 4)}`), 'R<sub>2</sub> and R<sub>3</sub> both run from the middle node down to B.') +
      step('2 · Add R<sub>1</sub> (series)', D(T`R_{AB} = R_1 + R_2 \parallel R_3 = ${n4(v.R1)} + ${n4(a.R23)} = \boxed{${st(a.Req, 'Ω')}}`), 'All the current from A goes through R<sub>1</sub> first.'),
  });

  // ---------------------------------------------------------------- HW 0 Q2
  F.a0q = (v, x = {}) => w(
    S.V([40, 60], [40, 250], { lab: 'V1', side: 'left', val: val(x, v, 'V1', 'V') }) + S.wire([[40, 60], [170, 60]]) + S.R([170, 60], [170, 150], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.wire([[100, 150], [170, 150]]) + S.R([100, 150], [100, 250], { lab: 'R2', side: 'left', val: val(x, v, 'R2', 'Ω') }) + S.R([170, 150], [170, 250], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) +
    S.R([170, 60], [290, 60], { lab: 'R4', val: val(x, v, 'R1', 'Ω') }) + S.R([290, 60], [290, 250], { lab: 'R5', val: val(x, v, 'R2', 'Ω') }) + S.R([290, 60], [410, 60], { lab: 'R6', val: val(x, v, 'R3', 'Ω') }) + S.wire([[410, 60], [410, 250]]) +
    S.wire([[40, 250], [410, 250]]) + S.gnd([170, 250]) + S.dot([170, 60]) + S.dot([170, 150]) + S.dot([290, 60]) + S.dot([100, 250]) + S.dot([170, 250]) + S.dot([290, 250]) +
    S.flag([170, 60], 'A', 'up') + S.flag([290, 60], 'C', 'up') + S.flag([170, 150], 'B', 'right') + (x.extra || ''), 460, 295);
  LK.add({
    id: 'ph0-2', topic: 'dc', src: phw(0, '2', '40 marks'),
    title: 'Two dividers across one source → V<sub>AB</sub> and the power in R<sub>5</sub>',
    params: { V1: P(9, 'V', pk([6, 9, 12])), R1: P(1000, 'Ω', rR()), R2: P(2200, 'Ω', rR()), R3: P(1800, 'Ω', rR()) },
    note: 'R<sub>4</sub> = R<sub>1</sub>, R<sub>5</sub> = R<sub>2</sub>, R<sub>6</sub> = R<sub>3</sub>.',
    ask: '(a) Calculate the voltage V<sub>AB</sub> across resistor R<sub>1</sub>. (c) Calculate the power dissipated in R<sub>5</sub>.',
    fig: (v) => F.a0q(v),
    calc: (v) => { const R23 = par(v.R2, v.R3), VAB = v.V1 * v.R1 / (v.R1 + R23), VC = v.V1 * R23 / (v.R1 + R23); return { R23, VAB, VC, PR5: VC * VC / v.R2 }; },
    answers: [{ k: 'VAB', label: 'V<sub>AB</sub>', unit: 'V' }, { k: 'PR5', label: 'P(R<sub>5</sub>)', unit: 'W' }],
    net: (v) => [['V', 'A', '0', v.V1], ['R', 'A', 'B', v.R1], ['R', 'B', '0', v.R2], ['R', 'B', '0', v.R3], ['R', 'A', 'C', v.R1], ['R', 'C', '0', v.R2], ['R', 'C', '0', v.R3]],
    probe: (m, v) => ({ VAB: m.v('A') - m.v('B'), PR5: m.v('C') ** 2 / v.R2 }),
    sol: (v, a) => step('1 · Two separate branches', `<p>The branch A–B–ground and the branch A–C–ground both hang straight across V<sub>1</sub>. Each one is its own divider.</p>`) +
      step('2 · (a) Left branch', D(T`R_2 \parallel R_3 = ${st(a.R23, 'Ω', 4)} \qquad V_{AB} = V_1\,\frac{R_1}{R_1 + R_2 \parallel R_3} = ${gt(v.V1, 'V')}\times\frac{${n4(v.R1)}}{${n4(v.R1)} + ${n4(a.R23)}} = \boxed{${st(a.VAB, 'V', 4)}}`), 'V<sub>AB</sub> is across R<sub>1</sub>, the top part of the divider.') +
      step('3 · (c) Right branch', D(T`V_C = V_1\,\frac{R_5 \parallel R_6}{R_4 + R_5 \parallel R_6} = ${gt(v.V1, 'V')}\times\frac{${n4(a.R23)}}{${n4(v.R1)} + ${n4(a.R23)}} = ${st(a.VC, 'V', 4)}`) + D(T`P(R_5) = \frac{V_C^2}{R_5} = \frac{(${n4(a.VC)})^2}{${n4(v.R2)}} = \boxed{${st(a.PR5, 'W', 4)}}`), 'R<sub>6</sub> goes from C round to the bottom rail, so it is in parallel with R<sub>5</sub>. All of V<sub>C</sub> is across R<sub>5</sub>.') +
      flag('The answer box on the sheet is labelled P(R1). The question asks for P(R<sub>5</sub>), and the official number is P(R<sub>5</sub>).'),
  });

  // ================================================================ 2025/26 HOMEWORK 1
  // ---------------------------------------------------------------- HW 1 Q1(a)
  F.a1a = (v, x = {}) => w(
    S.I([50, 60], [50, 190], { lab: 'Is', side: 'left', val: val(x, v, 'Is', 'A') }) + S.wire([[50, 60], [320, 60]]) + S.wire([[50, 190], [320, 190]]) +
    S.R([140, 60], [140, 190], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([230, 60], [230, 190], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.R([320, 60], [320, 190], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) +
    S.dot([140, 60]) + S.dot([230, 60]) + S.dot([140, 190]) + S.dot([230, 190]) + S.arrow([230, 82], 'd', 'I(R2)', { tx: 222, ty: 87, anchor: 'end' }) + (x.extra || ''), 390, 235);
  LK.add({
    id: 'ph1-1a', topic: 'dc', src: phw(1, '1(a)', '15%'),
    title: 'Current source pointing down, three resistors in parallel',
    params: { R1: P(1000, 'Ω', rR()), R2: P(2200, 'Ω', rR()), R3: P(3300, 'Ω', rR()), Is: P(1e-3, 'A', pk([1e-3, 2e-3, 5e-3])) },
    ask: 'Calculate the current I(R<sub>2</sub>) that flows from top to bottom in resistor R<sub>2</sub>.',
    fig: (v) => F.a1a(v),
    calc: (v) => { const Rp = 1 / (1 / v.R1 + 1 / v.R2 + 1 / v.R3), e = -v.Is * Rp; return { Rp, e, I2: e / v.R2 }; },
    answers: [{ k: 'I2', label: 'I(R<sub>2</sub>)', unit: 'A' }],
    net: (v) => [['I', 't', '0', v.Is], ['R', 't', '0', v.R1], ['R', 't', '0', v.R2], ['R', 't', '0', v.R3]],
    probe: (m, v) => ({ I2: m.v('t') / v.R2, e: m.v('t') }),
    sol: (v, a) => step('1 · Three in parallel', D(T`\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} = \frac{1}{${n4(v.R1)}} + \frac{1}{${n4(v.R2)}} + \frac{1}{${n4(v.R3)}} \;\Rightarrow\; R_p = ${st(a.Rp, 'Ω', 4)}`), 'All three resistors run from the top wire to the bottom wire.') +
      step('2 · Top wire voltage', D(T`e = -I_s R_p = -(${gt(v.Is, 'A')})(${n4(a.Rp)}\,\Omega) = ${st(a.e, 'V', 4)}`), 'The arrow points down: the source takes current <b>out of</b> the top wire, so the top wire is negative.') +
      step('3 · Current in R<sub>2</sub>', D(T`I(R_2) = \frac{e}{R_2} = \frac{${st(a.e, 'V', 4)}}{${n4(v.R2)}} = \boxed{${st(a.I2, 'A')}}`)) +
      trap('The real current in R<sub>2</sub> flows bottom to top. The question asks for top to bottom, so the answer is negative.'),
  });

  // ---------------------------------------------------------------- HW 1 Q1(b)
  LK.add({
    id: 'ph1-1b', topic: 'dc', src: phw(1, '1(b)', '15%'),
    title: 'Two parallel pairs → current in R<sub>4</sub>',
    params: bP(), ask: 'Calculate the current I(R<sub>4</sub>) flowing from top to bottom in resistor R<sub>4</sub>.',
    fig: (v) => F.a0b(v, { arr: 'R4' }), calc: bCalc, answers: [{ k: 'I4', label: 'I(R<sub>4</sub>)', unit: 'A' }],
    net: bNet, probe: (m, v) => ({ I4: m.v('m') / v.R4, e: m.v('m') }),
    sol: (v, a) => bSol(v, a) + step('3 · Ohm\'s law on R<sub>4</sub>', D(T`I(R_4) = \frac{e}{R_4} = \frac{${st(a.e, 'V', 4)}}{${n4(v.R4)}} = \boxed{${st(a.I4, 'A')}}`), 'R<sub>4</sub> runs from the middle node to ground.'),
  });

  // ---------------------------------------------------------------- HW 1 Q1(c)  superposition
  F.a1c = (v, x = {}) => w(
    S.I([40, 200], [40, 70], { lab: 'Is', side: 'left', val: val(x, v, 'Is', 'A') }) + S.wire([[40, 70], [130, 70]]) + S.R([130, 70], [130, 200], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.R([130, 70], [250, 70], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.R([250, 70], [250, 200], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.R([250, 70], [380, 70], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) +
    S.V([380, 70], [380, 200], { lab: 'Vs', val: val(x, v, 'Vs', 'V') }) + S.wire([[40, 200], [380, 200]]) + S.gnd([190, 200]) +
    S.dot([130, 70]) + S.dot([250, 70]) + S.dot([130, 200]) + S.dot([250, 200]) + S.flag([130, 70], 'a', 'up') + S.flag([250, 70], 'b', 'up') +
    S.arrow([274, 70], 'r', 'I(R4)', { tx: 286, ty: 92 }) + (x.extra || ''), 450, 250);
  const cNet = (v, Is, Vs) => [['I', '0', 'a', Is], ['R', 'a', '0', v.R1], ['R', 'a', 'b', v.R2], ['R', 'b', '0', v.R3], ['R', 'b', 'c', v.R4], ['V', 'c', '0', Vs]];
  LK.add({
    id: 'ph1-1c', topic: 'dc', src: phw(1, '1(c)', '15%'),
    title: 'Superposition → current in R<sub>4</sub>',
    params: { R1: P(1200, 'Ω', rR()), R2: P(2200, 'Ω', rR()), R3: P(3300, 'Ω', rR()), R4: P(4700, 'Ω', rR()), Is: P(1e-3, 'A', pk([1e-3, 2e-3, 3e-3])), Vs: P(9, 'V', pk([6, 9, 12])) },
    ask: 'Calculate the current I(R<sub>4</sub>), in the direction of the arrow, when (i) I<sub>s</sub> acts alone (V<sub>s</sub> = 0 V), (ii) V<sub>s</sub> acts alone (I<sub>s</sub> = 0 mA), and (iii) both sources are on.',
    fig: (v) => F.a1c(v),
    calc: (v) => { const R34 = par(v.R3, v.R4), I2 = v.Is * v.R1 / (v.R1 + v.R2 + R34), eb = I2 * R34, Ii = eb / v.R4, R12 = v.R1 + v.R2, Rb = par(v.R3, R12), Iii = -v.Vs / (v.R4 + Rb); return { R34, I2, eb, Ii, R12, Rb, Iii, I4: Ii + Iii }; },
    answers: [{ k: 'Ii', label: '(i) I(R<sub>4</sub>), I<sub>s</sub> alone', unit: 'A' }, { k: 'Iii', label: '(ii) I(R<sub>4</sub>), V<sub>s</sub> alone', unit: 'A' }, { k: 'I4', label: '(iii) I(R<sub>4</sub>), both', unit: 'A' }],
    net: (v) => cNet(v, v.Is, v.Vs), probe: (m, v) => ({ I4: (m.v('b') - m.v('c')) / v.R4 }),
    chk: (v, a) => [['Is alone', U.mna(cNet(v, v.Is, 0)).v('b') / v.R4, a.Ii], ['Vs alone', (U.mna(cNet(v, 0, v.Vs)).v('b') - v.Vs) / v.R4, a.Iii]],
    sol: (v, a) => step('1 · (i) I<sub>s</sub> alone: V<sub>s</sub> becomes a wire', D(T`R_3 \parallel R_4 = ${st(a.R34, 'Ω', 4)} \qquad I(R_2) = I_s\,\frac{R_1}{R_1 + R_2 + R_3 \parallel R_4} = ${gt(v.Is, 'A')}\times\frac{${n4(v.R1)}}{${n4(v.R1)} + ${n4(v.R2)} + ${n4(a.R34)}} = ${st(a.I2, 'A', 4)}`) +
        D(T`e_b = I(R_2)\times(R_3 \parallel R_4) = ${st(a.eb, 'V', 4)} \qquad I(R_4) = \frac{e_b}{R_4} = \boxed{${st(a.Ii, 'A')}}`), 'With V<sub>s</sub> a wire, the right end of R<sub>4</sub> is on ground: R<sub>3</sub> and R<sub>4</sub> are in parallel. I<sub>s</sub> splits between R<sub>1</sub> and the path through R<sub>2</sub> (current divider). The current in R<sub>4</sub> flows from b to the right, with the arrow: positive.') +
      step('2 · (ii) V<sub>s</sub> alone: I<sub>s</sub> becomes a gap', D(T`R_b = R_3 \parallel (R_1 + R_2) = ${n4(v.R3)} \parallel ${n4(a.R12)} = ${st(a.Rb, 'Ω', 4)}`) + D(T`I(R_4) = -\frac{V_s}{R_4 + R_b} = -\frac{${gt(v.Vs, 'V')}}{${n4(v.R4)} + ${n4(a.Rb)}} = \boxed{${st(a.Iii, 'A')}}`), 'One loop is left: V<sub>s</sub>, R<sub>4</sub>, then R<sub>b</sub>. The current leaves the + of V<sub>s</sub> and goes right to left through R<sub>4</sub>, against the arrow: negative.') +
      step('3 · (iii) Add them', D(T`I(R_4) = ${st(a.Ii, 'A')} + (${st(a.Iii, 'A')}) = \boxed{${st(a.I4, 'A')}}`)),
  });

  // ---------------------------------------------------------------- HW 1 Q1(d)  Norton equivalent of a bridge
  F.a1d = (v, x = {}) => w(
    S.V([40, 50], [40, 230], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.wire([[40, 50], [350, 50]]) + S.wire([[40, 230], [350, 230]]) +
    S.R([150, 50], [150, 140], { lab: 'R1', side: 'left', val: val(x, v, 'R1', 'Ω') }) + S.R([150, 140], [150, 230], { lab: 'R2', side: 'left', val: val(x, v, 'R2', 'Ω') }) +
    S.R([350, 50], [350, 140], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.R([350, 140], [350, 230], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) +
    S.wire([[150, 140], [200, 140]]) + S.wire([[300, 140], [350, 140]]) + S.dot([150, 50]) + S.dot([150, 140]) + S.dot([350, 140]) + S.dot([150, 230]) +
    (x.load ? S.R([200, 140], [300, 140], { lab: 'RL', val: val(x, v, 'RL', 'Ω') }) : '') + oc(200, 140) + oc(300, 140) + S.text([200, 126], 'A', { cls: 'sl b' }) + S.text([300, 126], 'B', { cls: 'sl b' }) + (x.extra || ''), 430, 265);
  LK.add({
    id: 'ph1-1d', topic: 'dc', src: phw(1, '1(d)', '15%'),
    title: 'Norton equivalent of a Wheatstone bridge, then the current in a load',
    params: { Vs: P(12, 'V', pk([6, 9, 12, 15])), R1: P(1000, 'Ω', rR()), R2: P(3300, 'Ω', rR()), R3: P(1200, 'Ω', rR()), R4: P(3600, 'Ω', pk([1500, 3600, 5600, 8200])), RL: P(1000, 'Ω', pk([1000, 2200, 4700])) },
    ask: 'Calculate the Norton equivalent current I<sub>n</sub> and the Norton equivalent resistance R<sub>n</sub> between nodes A and B of the Wheatstone bridge. If a resistor R<sub>L</sub> is then connected between A and B, what current flows from A to B through it?',
    fig: (v) => F.a1d(v),
    calc: (v) => { const VA = v.Vs * v.R2 / (v.R1 + v.R2), VB = v.Vs * v.R4 / (v.R3 + v.R4), Vth = VA - VB, Ra = par(v.R1, v.R2), Rb = par(v.R3, v.R4), Rn = Ra + Rb; return { VA, VB, Vth, Ra, Rb, Rn, In: Vth / Rn, IL: Vth / (Rn + v.RL) }; },
    answers: [{ k: 'In', label: 'I<sub>n</sub>', unit: 'A' }, { k: 'Rn', label: 'R<sub>n</sub>', unit: 'Ω' }, { k: 'IL', label: 'Current in R<sub>L</sub>', unit: 'A' }],
    net: (v) => [['V', 's', '0', v.Vs], ['R', 's', 'A', v.R1], ['R', 'A', '0', v.R2], ['R', 's', 'B', v.R3], ['R', 'B', '0', v.R4], ['R', 'A', 'B', v.RL]],
    probe: (m, v) => ({ IL: (m.v('A') - m.v('B')) / v.RL }),
    chk: (v, a) => { const sc = U.mna([['V', 's', '0', v.Vs], ['R', 's', 'A', v.R1], ['R', 'A', '0', v.R2], ['R', 's', 'B', v.R3], ['R', 'B', '0', v.R4], ['R', 'A', 'B', 1e-3]]), rt = U.mna([['R', 'A', '0', v.R1], ['R', 'A', '0', v.R2], ['R', 'B', '0', v.R3], ['R', 'B', '0', v.R4], ['I', 'B', 'A', 1]]);
      return [['In short circuit', (sc.v('A') - sc.v('B')) / 1e-3, a.In, 1e-5], ['Rn test current', rt.v('A') - rt.v('B'), a.Rn]]; },
    sol: (v, a) => step('1 · Open-circuit voltage: two dividers', D(T`V_A = V_s\,\frac{R_2}{R_1 + R_2} = ${st(a.VA, 'V', 4)} \qquad V_B = V_s\,\frac{R_4}{R_3 + R_4} = ${st(a.VB, 'V', 4)}`) + D(T`V_{th} = V_A - V_B = ${st(a.Vth, 'V', 4)}`), 'With nothing between A and B, each side of the bridge is its own divider across V<sub>s</sub>.') +
      step('2 · R<sub>n</sub>: the source becomes a wire', D(T`R_n = R_1 \parallel R_2 + R_3 \parallel R_4 = ${n4(a.Ra)} + ${n4(a.Rb)} = \boxed{${st(a.Rn, 'Ω', 4)}}`), 'With V<sub>s</sub> a wire, the top and bottom rails are one node. From A you see R<sub>1</sub> ∥ R<sub>2</sub> to that node, then R<sub>3</sub> ∥ R<sub>4</sub> on to B.') +
      step('3 · Norton current', D(T`I_n = \frac{V_{th}}{R_n} = \frac{${st(a.Vth, 'V', 4)}}{${n4(a.Rn)}} = \boxed{${st(a.In, 'A')}}`), 'I<sub>n</sub> is the current in a wire joining A to B. It always equals V<sub>th</sub>/R<sub>n</sub>.') +
      step('4 · Connect R<sub>L</sub>', D(T`I(R_L) = \frac{V_{th}}{R_n + R_L} = \frac{${st(a.Vth, 'V', 4)}}{${n4(a.Rn)} + ${n4(v.RL)}} = \boxed{${st(a.IL, 'A')}}`)),
  });

  // ---------------------------------------------------------------- HW 1 Q2  VCVS amplifier
  F.a1q = (v, x = {}) => w(
    S.V([40, 110], [40, 230], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.R([40, 110], [140, 110], { lab: 'Rs', val: val(x, v, 'Rs', 'Ω') }) + S.R([140, 110], [140, 230], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) +
    S.flag([140, 110], 'in', 'up') + dvs(260, 70, 230, 'A·' + sub('v', 'd')) + S.wire([[260, 70], [370, 70]]) + S.R([370, 70], [370, 150], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([370, 150], [370, 230], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) +
    S.wire([[40, 230], [370, 230]]) + S.gnd([260, 230]) + S.dot([140, 110]) + S.dot([140, 230]) + S.dot([370, 70]) + S.dot([370, 150]) + S.dot([260, 230]) +
    S.flag([370, 70], 'out', 'up') + S.flag([370, 150], '2', 'left') + S.text([40, 40], sub('v', 'd') + ' = v(in) − v(2)', { anchor: 'start' }) + (x.extra || ''), 470, 270);
  LK.add({
    id: 'ph1-2', topic: 'dc', src: phw(1, '2', '40 marks'),
    title: 'Amplifier built from a voltage-controlled voltage source',
    params: { Vs: P(0.1, 'V', pk([0.05, 0.1, 0.2])), Rs: P(50, 'Ω'), R3: P(10e3, 'Ω', pk([10e3, 12e3, 15e3])), A: P(1e5, 'V/V', pk([5e4, 1e5, 2e5])), R1: P(18e3, 'Ω', pk([10e3, 18e3, 22e3])), R2: P(2200, 'Ω', rR(1000, 4700)) },
    lead: 'The diamond is a voltage-controlled voltage source. Its voltage is A times v<sub>d</sub>, the voltage between the input node and node 2. Its control terminals draw no current.',
    ask: '(a) Write a formula for V<sub>in</sub> (the input node) in terms of V<sub>s</sub>. (b) Write a formula for V<sub>out</sub> in terms of V<sub>in</sub>. With the values given, calculate (c) V<sub>out</sub>, (d) the power supplied by V<sub>s</sub>, (e) the power dissipated in R<sub>1</sub> and (f) the power dissipated in R<sub>2</sub>.',
    fig: (v) => F.a1q(v),
    calc: (v) => { const Vin = v.Vs * v.R3 / (v.Rs + v.R3), Rf = v.R1 + v.R2, H = v.A * Rf / (Rf + v.A * v.R2), Vout = H * Vin, I = Vout / Rf; return { Vin, Rf, H, Vout, I, PVs: v.Vs * v.Vs / (v.Rs + v.R3), PR1: I * I * v.R1, PR2: I * I * v.R2 }; },
    answers: [{ k: 'Vin', label: 'V<sub>in</sub>', unit: 'V' }, { k: 'Vout', label: 'V<sub>out</sub>', unit: 'V' }, { k: 'PVs', label: 'P(V<sub>s</sub>)', unit: 'W' }, { k: 'PR1', label: 'P(R<sub>1</sub>)', unit: 'W' }, { k: 'PR2', label: 'P(R<sub>2</sub>)', unit: 'W' }],
    chk: (v, a, { ac }) => { const r = 1e-3, s = ac([['V', 's', '0', v.Vs], ['R', 's', 'i', v.Rs], ['R', 'i', '0', v.R3], ['G', '0', 'o', 'i', '2', v.A / r], ['R', 'o', '0', r], ['R', 'o', '2', v.R1], ['R', '2', '0', v.R2]], 0), vo = s.v('o')[0], v2 = s.v('2')[0];
      return [['Vin', s.v('i')[0], a.Vin], ['Vout', vo, a.Vout, 1e-5], ['PR1', (vo - v2) ** 2 / v.R1, a.PR1, 1e-5], ['PR2', v2 * v2 / v.R2, a.PR2, 1e-5], ['PVs', v.Vs * (v.Vs - s.v('i')[0]) / v.Rs, a.PVs, 1e-5]]; },
    sol: (v, a) => step('1 · (a) The input side is a divider', D(T`\boxed{V_{in} = V_s\,\frac{R_3}{R_s + R_3}} = ${gt(v.Vs, 'V')}\times\frac{${n4(v.R3)}}{${n4(v.Rs)} + ${n4(v.R3)}} = ${st(a.Vin, 'V', 4)}`), 'The control terminals draw no current, so all the current in R<sub>s</sub> goes on through R<sub>3</sub>.') +
      step('2 · (b) The feedback is a divider too', D(T`v_2 = V_{out}\,\frac{R_2}{R_1 + R_2} \qquad V_{out} = A\,v_d = A\,(V_{in} - v_2)`) + D(T`\boxed{V_{out} = \frac{A\,(R_1 + R_2)}{(R_1 + R_2) + A R_2}\;V_{in}}`), 'Put v<sub>2</sub> into V<sub>out</sub> = A(V<sub>in</sub> − v<sub>2</sub>). V<sub>out</sub> is on both sides: collect it and divide.') +
      step('3 · (c) Number', D(T`V_{out} = \frac{${n4(v.A)}\times${n4(a.Rf)}}{${n4(a.Rf)} + ${n4(v.A)}\times${n4(v.R2)}}\times${st(a.Vin, 'V', 4)} = ${n4(a.H)}\times${st(a.Vin, 'V', 4)} = \boxed{${st(a.Vout, 'V', 4)}}`), 'A is huge, so the gain is nearly 1 + R<sub>1</sub>/R<sub>2</sub> = ' + n4(1 + v.R1 / v.R2) + '.') +
      step('4 · (d) Power from V<sub>s</sub>', D(T`P(V_s) = \frac{V_s^2}{R_s + R_3} = \frac{(${gt(v.Vs, 'V')})^2}{${n4(v.Rs)} + ${n4(v.R3)}} = \boxed{${st(a.PVs, 'W')}}`), 'V<sub>s</sub> only sees R<sub>s</sub> and R<sub>3</sub> in series.') +
      step('5 · (e), (f) Power in R<sub>1</sub> and R<sub>2</sub>', D(T`I = \frac{V_{out}}{R_1 + R_2} = \frac{${st(a.Vout, 'V', 4)}}{${n4(a.Rf)}} = ${st(a.I, 'A', 4)}`) + D(T`P(R_1) = I^2 R_1 = \boxed{${st(a.PR1, 'W')}} \qquad P(R_2) = I^2 R_2 = \boxed{${st(a.PR2, 'W')}}`), 'The same current flows down through R<sub>1</sub> and R<sub>2</sub>.'),
  });

  // ================================================================ 2025/26 HOMEWORK 2
  // ---------------------------------------------------------------- HW 2 Q1(a)  C-2C ladder
  F.a2a = (v, x = {}) => w(
    S.C([30, 60], [140, 60], { lab: 'C1', val: val(x, v, 'C1', 'F') }) + S.C([140, 60], [260, 60], { lab: 'C3', val: val(x, v, 'C3', 'F') }) + S.wire([[260, 60], [350, 60]]) +
    S.C([140, 60], [140, 180], { lab: 'C2', val: val(x, v, 'C2', 'F') }) + S.C([260, 60], [260, 180], { lab: 'C4', val: val(x, v, 'C4', 'F') }) + S.C([350, 60], [350, 180], { lab: 'C5', val: val(x, v, 'C5', 'F') }) + S.wire([[30, 180], [350, 180]]) +
    S.dot([140, 60]) + S.dot([260, 60]) + S.dot([140, 180]) + S.dot([260, 180]) + S.term([30, 60], 'A') + S.term([30, 180], 'B') + S.text([128, 82], '1', { cls: 'sl b' }) + S.text([248, 82], '2', { cls: 'sl b' }) + (x.extra || ''), 420, 220);
  LK.add({
    id: 'ph2-1a', topic: 'trans', src: phw(2, '1(a)', '15%'),
    title: 'Equivalent capacitance of a C-2C ladder',
    params: { C1: P(2e-9, 'F', pk([1e-9, 2e-9, 4.7e-9])), C2: P(1e-9, 'F', pk([1e-9, 2.2e-9])), C3: P(2e-9, 'F', pk([1e-9, 2e-9, 4.7e-9])), C4: P(1e-9, 'F', pk([1e-9, 2.2e-9])), C5: P(1e-9, 'F', pk([1e-9, 2.2e-9])) },
    ask: 'Calculate the equivalent capacitance C<sub>AB</sub> between nodes A and B of the C-2C ladder.',
    fig: (v) => F.a2a(v),
    calc: (v) => { const C45 = v.C4 + v.C5, Cs = v.C3 * C45 / (v.C3 + C45), Cn = v.C2 + Cs; return { C45, Cs, Cn, Cab: v.C1 * Cn / (v.C1 + Cn) }; },
    answers: [{ k: 'Cab', label: 'C<sub>AB</sub>', unit: 'F' }],
    ac: (v) => ({ w: 1e6, net: [['I', '0', 'A', 1], ['C', 'A', '1', v.C1], ['C', '1', '0', v.C2], ['C', '1', '2', v.C3], ['C', '2', '0', v.C4], ['C', '2', '0', v.C5]], probe: (s, c) => ({ Cab: 1 / (1e6 * c.abs(s.v('A'))) }) }),
    sol: (v, a) => { const pF = (c) => n4(c * 1e12);
      return step('1 · Start at the far end: C<sub>4</sub> ∥ C<sub>5</sub>', D(T`C_4 + C_5 = ${pF(v.C4)} + ${pF(v.C5)} = ${pF(a.C45)}\ \mathrm{pF}`), 'Capacitors are the opposite of resistors: parallel <b>adds</b>, series is product over sum. C<sub>4</sub> and C<sub>5</sub> both run from node 2 to B.') +
        step('2 · That in series with C<sub>3</sub>', D(T`\frac{C_3 \times ${pF(a.C45)}}{C_3 + ${pF(a.C45)}} = \frac{${pF(v.C3)}\times${pF(a.C45)}}{${pF(v.C3)} + ${pF(a.C45)}} = ${pF(a.Cs)}\ \mathrm{pF}`)) +
        step('3 · That in parallel with C<sub>2</sub>', D(T`C_2 + ${pF(a.Cs)} = ${pF(v.C2)} + ${pF(a.Cs)} = ${pF(a.Cn)}\ \mathrm{pF}`), 'Both run from node 1 to B.') +
        step('4 · That in series with C<sub>1</sub>', D(T`C_{AB} = \frac{${pF(v.C1)}\times${pF(a.Cn)}}{${pF(v.C1)} + ${pF(a.Cn)}}\ \mathrm{pF} = \boxed{${st(a.Cab, 'F')}}`)); },
  });

  // ---------------------------------------------------------------- HW 2 Q1(b)  VCCS amplifier
  F.a2b = (v, x = {}) => w(
    S.Vac([40, 90], [40, 210], { lab: 'Vin', side: 'left', val: val(x, v, 'Vm', 'V') }) + S.R([40, 90], [160, 90], { lab: 'Rg', val: val(x, v, 'Rg', 'Ω') }) + oc(160, 90) + S.flag([160, 86], '2', 'up') + S.vmark([160, 112], [160, 192], sub('V', 'gs'), { dx: 24 }) +
    S.CS([300, 90], [300, 210], { lab: 'Gm·Vgs', side: 'left' }) + S.wire([[300, 90], [480, 90]]) + S.R([390, 90], [390, 210], { lab: 'Ro', val: val(x, v, 'Ro', 'Ω') }) + S.R([480, 90], [480, 210], { lab: 'RL', val: val(x, v, 'RL', 'Ω') }) +
    S.wire([[40, 210], [480, 210]]) + S.gnd([230, 210]) + S.dot([390, 90]) + S.dot([300, 210]) + S.dot([390, 210]) + S.flag([390, 90], '3', 'up') + S.vmark([560, 102], [560, 198], sub('V', 'out')) + (x.extra || ''), 610, 250);
  LK.add({
    id: 'ph2-1b', topic: 'dc', src: phw(2, '1(b)', '15%'),
    title: 'G<sub>m</sub> amplifier → formula for V<sub>out</sub> and its largest value',
    params: { Vm: P(0.5, 'V', pk([0.1, 0.25, 0.5])), Rg: P(1000, 'Ω', rR()), Gm: P(2.2e-3, 'S', pk([1e-3, 2.2e-3, 4.7e-3])), Ro: P(50e3, 'Ω', pk([47e3, 50e3, 100e3])), RL: P(4700, 'Ω', rR(2000, 10000)) },
    lead: 'V<sub>in</sub> = V<sub>m</sub> sin(2000πt). The diamond is a voltage-controlled current source: it carries a current G<sub>m</sub> × V<sub>gs</sub>, where V<sub>gs</sub> is the voltage at node 2. Its control terminal draws no current.',
    ask: 'Write a formula for V<sub>out</sub> in terms of V<sub>in</sub>. Then calculate the gain V<sub>out</sub>/V<sub>in</sub> and the maximum (positive) value of V<sub>out</sub>.',
    fig: (v) => F.a2b(v),
    calc: (v) => { const Rp = par(v.Ro, v.RL), H = -v.Gm * Rp; return { Rp, H, Vmax: -H * v.Vm }; },
    answers: [{ k: 'H', label: 'V<sub>out</sub>/V<sub>in</sub>', unit: '' }, { k: 'Vmax', label: 'Maximum of V<sub>out</sub>', unit: 'V' }],
    ac: (v) => ({ w: 0, net: [['V', '1', '0', 1], ['R', '1', '2', v.Rg], ['G', '3', '0', '2', '0', v.Gm], ['R', '3', '0', v.Ro], ['R', '3', '0', v.RL]], probe: (s) => ({ H: s.v('3')[0] }) }),
    sol: (v, a) => step('1 · No current in R<sub>g</sub>', D(T`V_{gs} = V_{in}`), 'The control terminal draws no current. So nothing flows in R<sub>g</sub> and it drops no voltage: node 2 is at V<sub>in</sub>.') +
      step('2 · KCL at node 3', D(T`G_m V_{gs} + \frac{V_{out}}{R_o} + \frac{V_{out}}{R_L} = 0 \;\Rightarrow\; \boxed{V_{out} = -G_m\,\frac{R_o R_L}{R_o + R_L}\,V_{in}}`), 'Three things leave node 3: the diamond (down to ground), R<sub>o</sub> and R<sub>L</sub>. Currents leaving add to zero.') +
      step('3 · Numbers', D(T`R_o \parallel R_L = \frac{${n4(v.Ro)}\times${n4(v.RL)}}{${n4(v.Ro)} + ${n4(v.RL)}} = ${st(a.Rp, 'Ω', 4)} \qquad \frac{V_{out}}{V_{in}} = -(${gt(v.Gm, 'S')})(${n4(a.Rp)}\,\Omega) = \boxed{${n4(a.H)}}`)) +
      step('4 · Largest positive output', D(T`V_{out,max} = ${n4(-a.H)}\times${gt(v.Vm, 'V')} = \boxed{${st(a.Vmax, 'V')}}`), 'The gain is negative, so V<sub>out</sub> is most positive when the sine is at −V<sub>m</sub>. No capacitors, so the frequency does not matter.'),
  });

  // ---------------------------------------------------------------- HW 2 Q1(c)  Thevenin resistance with a CCCS and an emitter resistor
  F.a2c = (v, x = {}) => w(
    (x.kill ? S.wire([[40, 70], [40, 250]], { hl: true }) : S.V([40, 70], [40, 250], { lab: 'Vin', side: 'left' })) + S.R([40, 70], [150, 70], { lab: 'Rs', val: val(x, v, 'Rs', 'Ω') }) +
    S.R([150, 70], [150, 170], { lab: 'Rπ', side: 'left', val: val(x, v, 'Rpi', 'Ω') }) + S.arrow([150, 88], 'd', sub('I', 'b'), { tx: 162, ty: 93 }) + S.wire([[150, 170], [370, 170]]) +
    S.CS([260, 70], [260, 170], { lab: 'β·Ib', side: 'left' }) + S.wire([[260, 70], [440, 70]]) + S.R([370, 70], [370, 170], { lab: 'Ro', val: val(x, v, 'Ro', 'Ω') }) +
    S.R([310, 170], [310, 250], { lab: 'RE', val: val(x, v, 'RE', 'Ω') }) + S.wire([[40, 250], [440, 250]]) + S.gnd([200, 250]) +
    S.dot([260, 170]) + S.dot([310, 170]) + S.dot([370, 70]) + S.dot([310, 250]) + S.flag([150, 70], '2', 'up') + S.flag([370, 70], '3', 'up') + S.text([210, 190], '4', { cls: 'sl b' }) +
    (x.test ? S.wire([[440, 70], [510, 70]]) + S.wire([[440, 250], [510, 250]]) + S.I([510, 250], [510, 70], { lab: 'It' }) : '') +
    oc(440, 70) + oc(440, 250) + S.text([440, 56], 'A', { cls: 'sl b' }) + S.text([440, 272], 'B', { cls: 'sl b' }) + (x.extra || ''), x.test ? 570 : 500, 290);
  LK.add({
    id: 'ph2-1c', topic: 'dc', src: phw(2, '1(c)', '15%'),
    title: 'Thévenin resistance with a current-controlled source and R<sub>E</sub>',
    params: { Rs: P(50, 'Ω', pk([50, 100, 220])), Rpi: P(10e3, 'Ω', pk([5e3, 10e3, 15e3])), beta: P(150, '', pk([100, 150, 200])), RE: P(470, 'Ω', pk([220, 470, 1000])), Ro: P(80e3, 'Ω', pk([47e3, 80e3, 100e3])) },
    lead: 'The diamond is a current-controlled current source. It carries β times the current I<sub>b</sub> that flows down through R<sub>π</sub>.',
    ask: 'Calculate the Thévenin equivalent resistance between nodes A and B.',
    fig: (v) => F.a2c(v),
    calc: (v) => { const Rb = v.Rs + v.Rpi, Rp = par(v.RE, Rb), k = v.beta * Rp / Rb; return { Rb, Rp, k, Rth: Rp + v.Ro * (1 + k) }; },
    answers: [{ k: 'Rth', label: 'R<sub>th</sub>', unit: 'Ω' }],
    ac: (v) => ({ w: 0, net: [['I', '0', 'A', 1], ['R', '2', '0', v.Rs], ['R', '2', '4', v.Rpi], ['FR', 'A', '4', '2', '4', v.Rpi, v.beta], ['R', 'A', '4', v.Ro], ['R', '4', '0', v.RE]], probe: (s) => ({ Rth: s.v('A')[0] }) }),
    sol: (v, a) => step('1 · The method when there is a diamond', F.a2c(v, { noval: true, kill: true, test: true }) + D(T`R_{th} = \frac{V_t}{I_t}`), 'A diamond source cannot be switched off. Switch off only V<sub>in</sub> (it becomes a wire), push a test current I<sub>t</sub> into A, and find the voltage V<sub>t</sub> it makes at A.') +
      step('2 · Node 4', D(T`e_4 = I_t\,R_p \qquad R_p = R_E \parallel (R_s + R_\pi) = ${n4(v.RE)} \parallel ${n4(a.Rb)} = ${st(a.Rp, 'Ω', 4)}`), 'All of I<sub>t</sub> arrives at node 4 (through the diamond or through R<sub>o</sub>). It leaves to ground two ways: down R<sub>E</sub>, or up through R<sub>π</sub> and R<sub>s</sub>. Two paths to ground = parallel.') +
      step('3 · I<sub>b</sub>', D(T`I_b = -\frac{e_4}{R_s + R_\pi}`), 'That second path carries current <b>up</b> through R<sub>π</sub>, against the I<sub>b</sub> arrow. So I<sub>b</sub> is negative.') +
      step('4 · KCL at A', D(T`I_t = \beta I_b + \frac{V_t - e_4}{R_o} \;\Rightarrow\; V_t = e_4 + R_o\,(I_t - \beta I_b) = I_t\Big[R_p + R_o\Big(1 + \frac{\beta R_p}{R_s + R_\pi}\Big)\Big]`), 'I<sub>t</sub> leaves A through the diamond and through R<sub>o</sub>. Put in e<sub>4</sub> and I<sub>b</sub> from steps 2 and 3.') +
      step('5 · R<sub>th</sub>', D(T`R_{th} = R_p + R_o\Big(1 + \frac{\beta R_p}{R_s + R_\pi}\Big) = ${n4(a.Rp)} + ${n4(v.Ro)}\times\Big(1 + \frac{${n4(v.beta)}\times${n4(a.Rp)}}{${n4(a.Rb)}}\Big) = \boxed{${st(a.Rth, 'Ω', 4)}}`), 'The bracket is ' + n4(1 + a.k) + ': R<sub>E</sub> makes the output look that many times bigger than R<sub>o</sub> alone.'),
  });

  // ---------------------------------------------------------------- HW 2 Q1(d)  output resistance of a signal generator
  F.a2d = (v, x = {}) => w(
    S.Vac([40, 60], [40, 190], { lab: 'Vs', side: 'left', val: val(x, v, 'Vs', 'V') }) + S.R([40, 60], [170, 60], { lab: 'Rs', val: x.noval ? '' : '?' }) + S.wire([[170, 60], [300, 60]]) + S.R([300, 60], [300, 190], { lab: 'Rh', val: val(x, v, 'Rh', 'Ω') }) +
    S.wire([[40, 190], [300, 190]]) + S.gnd([105, 190]) + oc(170, 60) + oc(170, 190) + S.text([170, 46], 'A', { cls: 'sl b' }) + S.text([170, 212], 'B', { cls: 'sl b' }) + S.vmark([230, 80], [230, 172], sub('V', 'out')) + (x.extra || ''), 380, 235);
  LK.add({
    id: 'ph2-1d', topic: 'dc', src: phw(2, '1(d)', '15%'),
    title: 'Output resistance of a signal generator from a loaded measurement',
    params: { Vs: P(0.1, 'V', pk([0.1, 0.12, 0.2])), Vout: P(0.04, 'V', pk([0.04, 0.05, 0.06, 0.08])), Rh: P(32, 'Ω', pk([16, 32, 50, 64])) },
    lead: 'A signal generator is modelled by its Thévenin equivalent: an ideal source in series with a resistor R<sub>s</sub>. With nothing connected, its output is V<sub>s</sub> sin(1200πt). With headphones R<sub>h</sub> connected between A and B, the output drops to V<sub>out</sub> sin(1200πt).',
    ask: 'Estimate the output resistance R<sub>s</sub> of the signal generator.',
    fig: (v) => F.a2d(v),
    calc: (v) => ({ Rs: v.Rh * (v.Vs - v.Vout) / v.Vout }),
    answers: [{ k: 'Rs', label: 'R<sub>s</sub>', unit: 'Ω' }],
    chk: (v, a) => [['Vout from the divider', U.mna([['V', 's', '0', v.Vs], ['R', 's', 'A', a.Rs], ['R', 'A', '0', v.Rh]]).v('A'), v.Vout]],
    sol: (v, a) => step('1 · It is a voltage divider', D(T`V_{out} = V_s\,\frac{R_h}{R_s + R_h}`), 'With nothing connected no current flows, so you see all of V<sub>s</sub>. With the headphones on, R<sub>s</sub> and R<sub>h</sub> share V<sub>s</sub>.') +
      step('2 · Solve for R<sub>s</sub>', D(T`R_s = R_h\,\frac{V_s - V_{out}}{V_{out}} = ${n4(v.Rh)}\times\frac{${gt(v.Vs, 'V')} - ${gt(v.Vout, 'V')}}{${gt(v.Vout, 'V')}} = \boxed{${st(a.Rs, 'Ω')}}`), 'Both sines have the same frequency and no phase shift, so only the amplitudes matter.'),
  });

  // ---------------------------------------------------------------- HW 2 Q2  difference amplifier with a load
  F.a2q = (v, x = {}) => w(
    S.V([40, 180], [40, 290], { lab: 'V1', side: 'left', val: val(x, v, 'V1', 'V') }) + S.wire([[40, 180], [40, 60], [90, 60]]) + S.R([90, 60], [200, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.R([200, 60], [340, 60], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) +
    S.wire([[200, 60], [200, 116], [260, 116]]) + S.opamp([260, 130]) + S.wire([[320, 130], [340, 130]]) + S.wire([[340, 60], [340, 170]]) + S.R([340, 170], [340, 290], { lab: 'RL', val: val(x, v, 'RL', 'Ω') }) +
    S.V([120, 180], [120, 290], { lab: 'V2', side: 'left', val: val(x, v, 'V2', 'V') }) + S.R([120, 180], [230, 180], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) + S.wire([[230, 180], [230, 144], [260, 144]]) + S.R([230, 180], [230, 290], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) +
    S.wire([[40, 290], [340, 290]]) + S.gnd([185, 290]) + S.dot([200, 60]) + S.dot([230, 180]) + S.dot([340, 130]) + S.dot([120, 290]) + S.dot([230, 290]) +
    S.flag([200, 60], '1', 'up') + S.flag([340, 130], '3', 'right') + S.text([244, 164], '2', { cls: 'sl b' }) + S.arrow([340, 160], 'd', 'I(RL)', { tx: 352, ty: 165 }) + (x.extra || ''), 430, 335);
  LK.add({
    id: 'ph2-2', topic: 'opamp', src: phw(2, '2', '40 marks'),
    title: 'Op-amp difference amplifier with a load',
    params: { R1: P(10e3, 'Ω', pk([10e3, 12e3, 22e3])), R2: P(100e3, 'Ω', pk([47e3, 100e3, 120e3])), R3: P(10e3, 'Ω', pk([10e3, 12e3, 22e3])), R4: P(100e3, 'Ω', pk([47e3, 100e3, 120e3])), RL: P(1000, 'Ω', pk([1000, 2200, 4700])), V1: P(0.5, 'V', pk([0.2, 0.5, 0.8])), V2: P(1, 'V', pk([0.6, 1, 1.2])) },
    ask: '(a) Write a formula for the node voltage e<sub>2</sub> in terms of V<sub>2</sub>, R<sub>3</sub> and R<sub>4</sub>. (b) Write a formula for the node voltage e<sub>3</sub> in terms of V<sub>1</sub>, V<sub>2</sub> and the resistors. With the values given, calculate (c) e<sub>2</sub>, (d) e<sub>3</sub>, (e) the current I(R<sub>L</sub>) and (f) the power dissipated in R<sub>L</sub>.',
    fig: (v) => F.a2q(v),
    calc: (v) => { const e2 = v.V2 * v.R4 / (v.R3 + v.R4), e3 = e2 * (v.R1 + v.R2) / v.R1 - v.V1 * v.R2 / v.R1; return { e2, e3, IRL: e3 / v.RL, PRL: e3 * e3 / v.RL }; },
    answers: [{ k: 'e2', label: 'e<sub>2</sub>', unit: 'V' }, { k: 'e3', label: 'e<sub>3</sub>', unit: 'V' }, { k: 'IRL', label: 'I(R<sub>L</sub>)', unit: 'A' }, { k: 'PRL', label: 'P(R<sub>L</sub>)', unit: 'W' }],
    ac: (v) => ({ w: 0, net: [['V', 'a', '0', v.V1], ['V', 'b', '0', v.V2], ['R', 'a', '1', v.R1], ['R', '1', '3', v.R2], ['R', 'b', '2', v.R3], ['R', '2', '0', v.R4], ['OP', '2', '1', '3'], ['R', '3', '0', v.RL]], probe: (s) => ({ e2: s.v('2')[0], e3: s.v('3')[0] }) }),
    sol: (v, a) => step('1 · (a) The + input sits on a divider', D(T`\boxed{e_2 = V_2\,\frac{R_4}{R_3 + R_4}}`), 'No current enters the op-amp, so R<sub>3</sub> and R<sub>4</sub> are a plain divider.') +
      step('2 · (b) KCL at the − input (node 1)', D(T`\frac{V_1 - e_2}{R_1} = \frac{e_2 - e_3}{R_2} \;\Rightarrow\; \boxed{e_3 = \frac{R_1 + R_2}{R_1}\,e_2 - \frac{R_2}{R_1}\,V_1 = \frac{(R_1 + R_2)\,R_4}{R_1 (R_3 + R_4)}\,V_2 - \frac{R_2}{R_1}\,V_1}`), 'Op-amp rule 2: node 1 is at the same voltage as node 2, so it is also e<sub>2</sub>. The current in through R<sub>1</sub> all goes on through R<sub>2</sub>.') +
      step('3 · (c), (d) Numbers', D(T`e_2 = ${gt(v.V2, 'V')}\times\frac{${n4(v.R4)}}{${n4(v.R3)} + ${n4(v.R4)}} = \boxed{${st(a.e2, 'V')}}`) + D(T`e_3 = \frac{${n4(v.R1 + v.R2)}}{${n4(v.R1)}}\times${n4(a.e2)} - \frac{${n4(v.R2)}}{${n4(v.R1)}}\times${n4(v.V1)} = \boxed{${st(a.e3, 'V')}}`)) +
      step('4 · (e), (f) The load', D(T`I(R_L) = \frac{e_3}{R_L} = \boxed{${st(a.IRL, 'A')}} \qquad P(R_L) = \frac{e_3^2}{R_L} = \boxed{${st(a.PRL, 'W')}}`), 'R<sub>L</sub> hangs on the output. The op-amp supplies whatever current it takes, so R<sub>L</sub> does not change e<sub>3</sub>.'),
  });

  // ================================================================ 2025/26 HOMEWORK 3
  // ---------------------------------------------------------------- HW 3 Q1(a)  Z = R + jwL
  F.a3a = (v, x = {}) => w(S.term([30, 60], 'A') + S.R([30, 60], [150, 60], { lab: 'R', val: val(x, v, 'R', 'Ω') }) + S.L([150, 60], [270, 60], { lab: 'L', val: val(x, v, 'L', 'H') }) + S.term([270, 60], 'B', 'right'), 320, 100);
  const zAns = [{ k: 'Zm', label: '|Z|', unit: 'Ω' }, { k: 'Zp', label: '∠Z', unit: '°' }];
  LK.add({
    id: 'ph3-1a', topic: 'imp', src: phw(3, '1(a)', '25%'),
    title: 'Magnitude and phase of Z = R + jωL',
    params: { R: P(1200, 'Ω', rR()), L: P(1.8e-3, 'H', pk([1e-3, 1.8e-3, 4.7e-3])), f: P(250e3, 'Hz', pk([100e3, 250e3, 500e3])) },
    note: 'The sheet gives no figure. Z is a resistor in series with an inductor.',
    ask: 'Calculate the magnitude and phase of the complex number Z = R + jωL, where ω = 2πf.',
    fig: (v) => F.a3a(v),
    calc: (v) => { const X = TAU * v.f * v.L; return { X, Zm: Math.hypot(v.R, X), Zp: deg(Math.atan2(X, v.R)), rad: Math.atan2(X, v.R) }; },
    answers: zAns,
    ac: (v) => ({ w: TAU * v.f, net: [['I', '0', 'A', 1], ['R', 'A', 'm', v.R], ['L', 'm', '0', v.L]], probe: (s, c) => ({ Zm: c.abs(s.v('A')), Zp: c.deg(s.v('A')) }) }),
    sol: (v, a) => step('1 · Reactance', D(T`\omega L = 2\pi f L = 2\pi\times${gt(v.f, 'Hz')}\times${gt(v.L, 'H')} = ${st(a.X, 'Ω', 4)}`)) +
      step('2 · Magnitude', D(T`|Z| = \sqrt{R^2 + (\omega L)^2} = \sqrt{${n4(v.R)}^2 + ${n4(a.X)}^2} = \boxed{${st(a.Zm, 'Ω', 4)}}`) + B.tri(v.R, a.X), 'R is the real part, ωL is the imaginary part. The magnitude is the long side of the triangle.') +
      step('3 · Phase', D(T`\angle Z = \tan^{-1}\!\Big(\frac{\omega L}{R}\Big) = \tan^{-1}\!\Big(\frac{${n4(a.X)}}{${n4(v.R)}}\Big) = \boxed{${n4(a.Zp)}^\circ} \;(${U.num(a.rad, 3)}\ \mathrm{rad})`), 'Imaginary over real. An inductor gives a positive angle.'),
  });

  // ---------------------------------------------------------------- HW 3 Q1(b)  R parallel C
  F.a3b = (v, x = {}) => w(S.term([30, 90], 'A') + S.wire([[30, 90], [90, 90]]) + S.wire([[90, 50], [90, 130]]) + S.R([90, 50], [230, 50], { lab: 'R', val: val(x, v, 'R', 'Ω') }) +
    S.C([90, 130], [230, 130], { lab: 'C', side: 'bottom', val: val(x, v, 'C', 'F') }) + S.wire([[230, 50], [230, 130]]) + S.wire([[230, 90], [290, 90]]) + S.term([290, 90], 'B', 'right') + S.dot([90, 90]) + S.dot([230, 90]), 340, 175);
  LK.add({
    id: 'ph3-1b', topic: 'imp', src: phw(3, '1(b)', '25%'),
    title: 'Magnitude and phase of R in parallel with C',
    params: { R: P(8200, 'Ω', rR()), C: P(100e-9, 'F', pk([47e-9, 100e-9, 220e-9])), f: P(500, 'Hz', pk([250, 500, 1000])) },
    note: 'The sheet gives no figure. Z<sub>1</sub>Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>) is R in parallel with C.',
    ask: 'Calculate the magnitude and phase of the complex number Z = Z<sub>1</sub>Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>), where Z<sub>1</sub> = R, Z<sub>2</sub> = 1/(jωC) and ω = 2πf.',
    fig: (v) => F.a3b(v),
    calc: (v) => { const x = TAU * v.f * v.R * v.C; return { x, Zm: v.R / Math.hypot(1, x), Zp: -deg(Math.atan(x)), rad: -Math.atan(x) }; },
    answers: zAns,
    ac: (v) => ({ w: TAU * v.f, net: [['I', '0', 'A', 1], ['R', 'A', '0', v.R], ['C', 'A', '0', v.C]], probe: (s, c) => ({ Zm: c.abs(s.v('A')), Zp: c.deg(s.v('A')) }) }),
    sol: (v, a) => step('1 · Tidy it first', D(T`Z = \frac{R\cdot\dfrac{1}{j\omega C}}{R + \dfrac{1}{j\omega C}} = \frac{R}{1 + j\omega RC}`), 'Multiply the top and the bottom by jωC.') +
      step('2 · One number: ωRC', D(T`\omega RC = 2\pi\times${gt(v.f, 'Hz')}\times${n4(v.R)}\,\Omega\times${gt(v.C, 'F')} = ${n4(a.x)}`)) +
      step('3 · Magnitude and phase', D(T`|Z| = \frac{R}{\sqrt{1 + (\omega RC)^2}} = \frac{${n4(v.R)}}{\sqrt{1 + ${n4(a.x)}^2}} = \boxed{${st(a.Zm, 'Ω', 4)}}`) + D(T`\angle Z = 0^\circ - \tan^{-1}(\omega RC) = \boxed{${n4(a.Zp)}^\circ} \;(${U.num(a.rad, 3)}\ \mathrm{rad})`), 'Size of the top over size of the bottom. Angle of the top (0°) minus angle of the bottom.'),
  });

  // ---------------------------------------------------------------- HW 3 Q1(c)  RL step
  F.a3c = (v, x = {}) => w(
    S.Vsq([40, 60], [40, 190], { lab: 'Vs', side: 'left', val: x.noval ? '' : '0 → ' + U.given(v.Vs, 'V') }) + S.wire([[40, 60], [140, 60]]) + S.R([140, 60], [140, 190], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.R([140, 60], [270, 60], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.L([270, 60], [270, 190], { lab: 'L', side: 'left', val: val(x, v, 'L', 'H') }) + S.wire([[40, 190], [270, 190]]) + S.gnd([90, 190]) +
    S.dot([140, 60]) + S.dot([140, 190]) + S.flag([140, 60], '1', 'up') + S.flag([270, 60], '2', 'up') + S.arrow([270, 84], 'd', sub('I', 'L'), { tx: 282, ty: 89 }) + S.vmark([310, 108], [310, 178], sub('V', 'L'), { dx: 2 }) + (x.extra || ''), 360, 235);
  LK.add({
    id: 'ph3-1c', topic: 'trans', src: phw(3, '1(c)', '15%'),
    title: 'Step into R–L → inductor voltage and current',
    params: { Vs: P(1, 'V', pk([1, 2, 5])), R1: P(4700, 'Ω', rR()), R2: P(1200, 'Ω', rR(1000, 4700)), L: P(18e-3, 'H', pk([10e-3, 18e-3, 47e-3])), t: P(20e-6, 's', pk([10e-6, 20e-6, 30e-6])) },
    ask: 'Before time t = 0 the voltage V<sub>s</sub> and the current I<sub>L</sub> are both zero. At t = 0, V<sub>s</sub> jumps to its new value and stays there. Calculate the voltage V<sub>L</sub> and the current I<sub>L</sub> at time t.',
    fig: (v) => F.a3c(v),
    calc: (v) => { const tau = v.L / v.R2, ex = Math.exp(-v.t / tau), Iinf = v.Vs / v.R2; return { tau, ex, Iinf, IL: Iinf * (1 - ex), VL: v.Vs * ex }; },
    answers: [{ k: 'VL', label: 'V<sub>L</sub>(t)', unit: 'V' }, { k: 'IL', label: 'I<sub>L</sub>(t)', unit: 'A' }],
    tran: (v) => ({ net: [['V', '1', '0', v.Vs], ['R', '1', '0', v.R1], ['R', '1', '2', v.R2], ['L', '2', '0', v.L]], t0: 0, t1: v.t, steps: 20000, probe: (r) => ({ VL: r.end('2'), IL: r.iEnd(3) }) }),
    sol: (v, a) => step('1 · R<sub>1</sub> does nothing', `<p>R<sub>1</sub> sits straight across the ideal source. It cannot change the voltage at node 1, so leave it out. What is left is one loop: V<sub>s</sub>, R<sub>2</sub>, L.</p>`) +
      step('2 · Start, final, τ', D(T`I_L(0) = 0 \qquad I_L(\infty) = \frac{V_s}{R_2} = ${st(a.Iinf, 'A', 4)} \qquad \tau = \frac{L}{R_2} = \frac{${gt(v.L, 'H')}}{${n4(v.R2)}\,\Omega} = ${st(a.tau, 's', 4)}`), 'Inductor current cannot jump, so it starts at 0. After a long time the inductor is a wire and only R<sub>2</sub> limits the current.') +
      step('3 · I<sub>L</sub> at time t', D(T`I_L(t) = I_L(\infty)\,\big(1 - e^{-t/\tau}\big) = ${st(a.Iinf, 'A', 4)}\times\big(1 - e^{-${n4(v.t * 1e6)}/${n4(a.tau * 1e6)}}\big) = ${st(a.Iinf, 'A', 4)}\times(1 - ${n4(a.ex)}) = \boxed{${st(a.IL, 'A')}}`), 'Both times in the exponent are in µs.') +
      step('4 · V<sub>L</sub> at time t', D(T`V_L(t) = V_s - I_L R_2 = V_s\,e^{-t/\tau} = ${gt(v.Vs, 'V')}\times${n4(a.ex)} = \boxed{${st(a.VL, 'V')}}`), 'KVL round the loop: what R<sub>2</sub> does not drop is across the inductor.'),
  });

  // ---------------------------------------------------------------- HW 3 Q1(d)  switch closes onto an empty capacitor
  LK.add({
    id: 'ph3-1d', topic: 'trans', src: phw(3, '1(d)', '15%'),
    title: 'Switch closes onto an empty capacitor',
    params: { Vs: P(5, 'V', pk([3, 5, 9])), R: P(1200, 'Ω', rR(1000, 4700)), C: P(100e-9, 'F', pk([47e-9, 100e-9, 220e-9])), t: P(100e-6, 's', pk([50e-6, 100e-6, 200e-6])) },
    ask: 'Before time t = 0 the switch S<sub>1</sub> is open and the capacitor voltage is V<sub>c</sub> = 0 V. The switch is closed at t = 0. Calculate V<sub>c</sub> at time t.',
    fig: (v) => B.hwF.h2d(v),
    calc: (v) => { const tau = v.R * v.C, ex = Math.exp(-v.t / tau); return { tau, ex, Vc: v.Vs * (1 - ex) }; },
    answers: [{ k: 'Vc', label: 'V<sub>c</sub>(t)', unit: 'V' }],
    tran: (v) => ({ net: [['V', '1', '0', v.Vs], ['R', '1', '2', v.R], ['C', '2', '0', v.C]], t0: 0, t1: v.t, steps: 20000, probe: (r) => ({ Vc: r.end('2') }) }),
    sol: (v, a) => step('1 · Start, final, τ', D(T`V_c(0) = 0 \qquad V_c(\infty) = V_s = ${gt(v.Vs, 'V')} \qquad \tau = RC = ${n4(v.R)}\,\Omega\times${gt(v.C, 'F')} = ${st(a.tau, 's', 4)}`), 'Capacitor voltage cannot jump, so it starts at 0. After a long time the capacitor is a gap: no current, no drop on R, so it sits at V<sub>s</sub>.') +
      step('2 · The formula', D(T`V_c(t) = V_s\,\big(1 - e^{-t/\tau}\big) = ${gt(v.Vs, 'V')}\times\big(1 - e^{-${n4(v.t * 1e6)}/${n4(a.tau * 1e6)}}\big) = ${n4(v.Vs)}\times(1 - ${n4(a.ex)}) = \boxed{${st(a.Vc, 'V')}}`), 'x(t) = x<sub>∞</sub> + (x<sub>0</sub> − x<sub>∞</sub>)e<sup>−t/τ</sup> with x<sub>0</sub> = 0. Both times in the exponent are in µs.'),
  });

  // ---------------------------------------------------------------- HW 3 Q2  op-amp with R || C feedback: step response
  F.a3q = (v, x = {}) => w('<g transform="translate(0,22)">' +
    S.Vsq([40, 130], [40, 220], { lab: 'Vs', side: 'left', val: x.noval ? '' : '0 → ' + U.given(v.Vs, 'V') }) + S.R([40, 130], [150, 130], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.wire([[150, 130], [180, 130]]) + S.opamp([180, 144]) +
    S.wire([[180, 158], [166, 158], [166, 220]]) + S.wire([[40, 220], [166, 220]]) + S.gnd([166, 220]) + S.wire([[150, 130], [150, 30]]) +
    S.R([150, 75], [262, 75], { lab: 'R2', side: 'bottom', off: 4, val: val(x, v, 'R2', 'Ω') }) + S.C([150, 30], [262, 30], { lab: 'C3', val: val(x, v, 'C3', 'F') }) + S.wire([[262, 30], [262, 144]]) + S.wire([[240, 144], [300, 144]]) +
    oc(300, 144) + S.text([310, 149], sub('V', 'out'), { anchor: 'start' }) + S.dot([150, 130]) + S.dot([150, 75]) + S.dot([262, 75]) + S.dot([262, 144]) + S.text([138, 152], '2', { cls: 'sl b' }) + (x.extra || '') + '</g>', 370, 272);
  LK.add({
    id: 'ph3-2', topic: 'trans', src: phw(3, '2', '40 marks'),
    title: 'Op-amp with R ∥ C feedback: output after a step',
    params: { Vs: P(1, 'V', pk([0.5, 1, 2])), R1: P(1000, 'Ω', rR(1000, 4700)), R2: P(2200, 'Ω', rR(1000, 10000)), C3: P(330e-9, 'F', pk([100e-9, 220e-9, 330e-9])), t: P(1e-3, 's', pk([0.5e-3, 1e-3, 2e-3])) },
    ask: 'Before time t = 0, V<sub>s</sub> = 0 and the capacitor C<sub>3</sub> is discharged. At t = 0, V<sub>s</sub> jumps to its new value and stays there. Calculate (a) the output voltage at t = 0, (b) the DC steady-state output voltage, (c) the time constant τ, and (d) the output voltage at time t.',
    fig: (v) => F.a3q(v),
    calc: (v) => { const tau = v.R2 * v.C3, ex = Math.exp(-v.t / tau), Vinf = -v.Vs * v.R2 / v.R1; return { V0: 0, Vinf, tau, ex, Vt: Vinf * (1 - ex) }; },
    answers: [{ k: 'V0', label: '(a) V<sub>out</sub>(0)', unit: 'V' }, { k: 'Vinf', label: '(b) V<sub>out</sub>(∞)', unit: 'V' }, { k: 'tau', label: '(c) τ', unit: 's' }, { k: 'Vt', label: '(d) V<sub>out</sub>(t)', unit: 'V' }],
    // the op-amp holds node 2 at 0 V, so R1 delivers the current Vs/R1 into R2 || C3 and Vout = −(that voltage)
    tran: (v) => ({ net: [['I', '0', 'x', v.Vs / v.R1], ['R', 'x', '0', v.R2], ['C', 'x', '0', v.C3]], t0: 0, t1: v.t, steps: 20000, probe: (r) => ({ Vt: -r.end('x') }) }),
    chk: (v, a, { ac }) => [['Vinf (DC, capacitor open)', ac([['V', '1', '0', v.Vs], ['R', '1', '2', v.R1], ['R', '2', '3', v.R2], ['OP', '0', '2', '3']], 0).v('3')[0], a.Vinf]],
    sol: (v, a) => step('1 · What the op-amp fixes', D(T`V_- = V_+ = 0 \qquad I = \frac{V_s}{R_1} \qquad V_{out} = -V_{C3}`), 'The + input is on ground, so node 2 stays at 0 V. The current in R<sub>1</sub> cannot enter the op-amp: it goes on through R<sub>2</sub> and C<sub>3</sub>. Both hang between node 2 (0 V) and the output, so V<sub>out</sub> is minus the capacitor voltage.') +
      step('2 · (a) At t = 0', D(T`V_{out}(0) = \boxed{0\ \mathrm{V}}`), 'The capacitor voltage cannot jump, and it starts at 0.') +
      step('3 · (b) Steady state', D(T`V_{out}(\infty) = -V_s\,\frac{R_2}{R_1} = -${gt(v.Vs, 'V')}\times\frac{${n4(v.R2)}}{${n4(v.R1)}} = \boxed{${st(a.Vinf, 'V')}}`), 'At DC the capacitor is a gap. What is left is a plain inverting amplifier.') +
      step('4 · (c) Time constant', D(T`\tau = R_2 C_3 = ${n4(v.R2)}\,\Omega\times${gt(v.C3, 'F')} = \boxed{${st(a.tau, 's')}}`), 'The capacitor only sees R<sub>2</sub>, the resistor across it. R<sub>1</sub> is not in it: it only sets the current.') +
      step('5 · (d) At time t', D(T`V_{out}(t) = V_{out}(\infty)\,\big(1 - e^{-t/\tau}\big) = ${st(a.Vinf, 'V')}\times\big(1 - e^{-${n4(v.t * 1e6)}/${n4(a.tau * 1e6)}}\big) = \boxed{${st(a.Vt, 'V')}}`), 'Start 0, final ' + U.si(a.Vinf, 'V') + ', time constant τ: the usual formula. Both times in the exponent are in µs.'),
  });

  B.phwF = F;
})(typeof window !== 'undefined' ? window : globalThis);
