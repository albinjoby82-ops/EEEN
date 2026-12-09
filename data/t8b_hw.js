// THIS YEAR'S HOMEWORK (Autumn 2026/27), Homework 3 and Homework 4: every question, fully worked.
// Same rules as t8_hw.js: sheet values + student-number digits, LTspice parts left out, every answer checked by tests/verify.mjs.
(function (G) {
  const { S, U, B, LK } = G;
  const { D, step, trap, tip, w, p, rR, pk, T, st, gt, par, CH, cfig, ca, cb, cc } = B;
  const { val, hw, n4, sub } = B.hwkit;
  const Z = U.Z, TAU = 2 * Math.PI, deg = (r) => r * 180 / Math.PI, cT = B.cT;
  const pol = (z, u) => `${n4(Z.abs(z))}${u ? '\\,\\mathrm{' + u + '}' : ''}\\angle ${n4(Z.deg(z))}^\\circ`;   // magnitude ∠ angle
  const rad = (d) => U.num(d * Math.PI / 180, 3);
  const pF = () => pk([1e-9, 2.2e-9, 3.3e-9, 4.7e-9]);
  const F = {};

  // ================================================================ HOMEWORK 3
  // ---------------------------------------------------------------- HW 3 Q1(a)  series RC
  F.h3a = (v, x = {}) => w(S.term([30, 60], 'A') + S.R([30, 60], [150, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.C([150, 60], [260, 60], { lab: 'C2', val: val(x, v, 'C2', 'F') }) + S.term([260, 60], 'B', 'right'), 310, 100);
  const zAns = [{ k: 'Re', label: 'Re(Z<sub>AB</sub>)', unit: 'Ω' }, { k: 'Im', label: 'Im(Z<sub>AB</sub>)', unit: 'Ω' }, { k: 'Zm', label: '|Z<sub>AB</sub>|', unit: 'Ω' }, { k: 'Zp', label: '∠Z<sub>AB</sub>', unit: '°' }];
  const zProbe = (s, c) => ({ Re: s.v('A')[0], Im: s.v('A')[1], Zm: c.abs(s.v('A')), Zp: c.deg(s.v('A')) });
  const magAng = (a) => step('Magnitude', D(T`|Z_{AB}| = \sqrt{\mathrm{Re}^2 + \mathrm{Im}^2} = \sqrt{${n4(a.Re)}^2 + ${n4(Math.abs(a.Im))}^2} = \boxed{${st(a.Zm, 'Ω')}}`), 'Pythagoras on the real and imaginary parts.') +
    step('Angle', D(T`\angle Z_{AB} = \tan^{-1}\!\Big(\frac{\mathrm{Im}}{\mathrm{Re}}\Big) = \tan^{-1}\!\Big(\frac{${n4(a.Im)}}{${n4(a.Re)}}\Big) = \boxed{${st(a.Zp, '°')}} = ${rad(a.Zp)}\ \mathrm{rad}`), 'The imaginary part is negative (capacitors), so the angle is negative. Radians = degrees × π/180.');
  LK.add({
    id: 'hw3-1a', topic: 'imp', symset: 'hw', src: hw(3, '1(a)', '15%'),
    title: 'Series RC → impedance as a + jb, magnitude and angle',
    params: { R1: p(1800, 'Ω', 'α', 1, rR()), C2: p(2200e-12, 'F', 'γ', 1e-12, pF()), f: p(50e3, 'Hz', null, 0, pk([20e3, 50e3, 100e3])) },
    ask: 'Calculate the impedance Z<sub>AB</sub> between nodes A and B at frequency f: its real part, imaginary part, magnitude and angle.',
    fig: (v) => F.h3a(v),
    calc: (v) => { const om = TAU * v.f, X = 1 / (om * v.C2); return { om, X, Re: v.R1, Im: -X, Zm: Math.hypot(v.R1, X), Zp: deg(Math.atan2(-X, v.R1)) }; },
    answers: zAns,
    ac: (v) => ({ w: TAU * v.f, net: [['I', '0', 'A', 1], ['R', 'A', 'x', v.R1], ['C', 'x', '0', v.C2]], probe: zProbe }),
    hints: ['A capacitor\'s impedance is 1/(jωC) = −j/(ωC). It is purely imaginary and negative.', 'Series: add. The resistor is the real part, the capacitor is the imaginary part.'],
    sol: (v, a) => step('1 · Angular frequency', D(T`\omega = 2\pi f = 2\pi\times${gt(v.f, 'Hz')} = ${n4(a.om)}\ \mathrm{rad/s}`), 'Impedance formulas use ω in rad/s, not f in Hz.') +
      step('2 · The capacitor', D(T`X_C = \frac{1}{\omega C_2} = \frac{1}{${n4(a.om)}\times${gt(v.C2, 'F')}} = ${st(a.X, 'Ω', 4)} \qquad Z_C = -jX_C`), 'A capacitor is 1/(jωC). Since 1/j = −j, that is −j times its reactance.') +
      step('3 · Add (series)', D(T`Z_{AB} = R_1 - jX_C = \boxed{${n4(a.Re)}} \boxed{-\,j\,${n4(a.X)}}\ \Omega`) + B.tri(v.R1, -a.X), 'In series the same current flows through both, so the impedances add. Real part = the resistor. Imaginary part = the capacitor.') +
      magAng(a) + tip('A series RC always has an angle between −90° and 0°. Small C or low f means big X<sub>C</sub>, and the angle heads for −90°.'),
  });

  // ---------------------------------------------------------------- HW 3 Q1(b)  parallel RC
  F.h3b = (v, x = {}) => w(S.term([30, 90], 'A') + S.wire([[30, 90], [90, 90]]) + S.wire([[90, 50], [90, 130]]) + S.R([90, 50], [230, 50], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.C([90, 130], [230, 130], { lab: 'C2', side: 'bottom', val: val(x, v, 'C2', 'F') }) + S.wire([[230, 50], [230, 130]]) + S.wire([[230, 90], [290, 90]]) + S.term([290, 90], 'B', 'right') + S.dot([90, 90]) + S.dot([230, 90]), 340, 175);
  LK.add({
    id: 'hw3-1b', topic: 'imp', symset: 'hw', src: hw(3, '1(b)', '15%'),
    title: 'Parallel RC → impedance as a + jb, magnitude and angle',
    params: { R1: p(1500, 'Ω', 'α', 1, rR()), C2: p(3300e-12, 'F', 'γ', 1e-12, pF()), f: p(25e3, 'Hz', null, 0, pk([10e3, 25e3, 50e3])) },
    ask: 'Calculate the impedance Z<sub>AB</sub> between nodes A and B at frequency f: its real part, imaginary part, magnitude and angle.',
    fig: (v) => F.h3b(v),
    calc: (v) => { const om = TAU * v.f, X = 1 / (om * v.C2), d = v.R1 * v.R1 + X * X, Re = v.R1 * X * X / d, Im = -v.R1 * v.R1 * X / d; return { om, X, d, Re, Im, Zm: Math.hypot(Re, Im), Zp: deg(Math.atan2(Im, Re)) }; },
    answers: zAns,
    ac: (v) => ({ w: TAU * v.f, net: [['I', '0', 'A', 1], ['R', 'A', '0', v.R1], ['C', 'A', '0', v.C2]], probe: zProbe }),
    hints: ['Parallel: product over sum, with Z<sub>C</sub> = −jX<sub>C</sub>.', 'To get a + jb, multiply the top and bottom by the conjugate of the bottom.'],
    sol: (v, a) => step('1 · Angular frequency and reactance', D(T`\omega = 2\pi\times${gt(v.f, 'Hz')} = ${n4(a.om)}\ \mathrm{rad/s} \qquad X_C = \frac{1}{\omega C_2} = ${st(a.X, 'Ω', 4)}`), 'Always the first move. The capacitor is then Z<sub>C</sub> = −jX<sub>C</sub>.') +
      step('2 · Parallel: product over sum', cfig({ R1: 'a', C2: 'b' }, () => F.h3b(v, { noval: true })) + D(T`Z_{AB} = \frac{${ca('R_1')}\,${cb('(-jX_C)')}}{${ca('R_1')} + ${cb('(-jX_C)')}} = \frac{-j\,${n4(v.R1)}\times${n4(a.X)}}{${n4(v.R1)} - j${n4(a.X)}}`), 'R<sub>1</sub> and C<sub>2</sub> share both ends. Same rule as two resistors in parallel, but with complex numbers.') +
      step('3 · Clear the j from the bottom', D(T`Z_{AB} = \frac{-jR_1X_C\,(R_1 + jX_C)}{R_1^2 + X_C^2} = \frac{R_1X_C^2}{R_1^2 + X_C^2} - j\,\frac{R_1^2X_C}{R_1^2 + X_C^2}`) + D(T`Z_{AB} = \boxed{${n4(a.Re)}} \boxed{-\,j\,${n4(Math.abs(a.Im))}}\ \Omega`),
        'Multiply top and bottom by the conjugate of the bottom, R<sub>1</sub> + jX<sub>C</sub>. The bottom becomes the real number R<sub>1</sub>² + X<sub>C</sub>² = ' + U.num(a.d, 4) + '. On top, −j × j = +1.') +
      magAng(a) + tip('Quick check: |Z| of a parallel pair is smaller than either part. It must be below R<sub>1</sub> = ' + U.given(v.R1, 'Ω') + ' and below X<sub>C</sub> = ' + U.si(a.X, 'Ω') + '.'),
  });

  // ---------------------------------------------------------------- HW 3 Q1(c)  series + parallel mix
  F.h3c = (v, x = {}) => w(S.term([30, 90], 'A') + S.R([30, 90], [130, 90], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.wire([[130, 50], [130, 130]]) +
    S.R([130, 50], [250, 50], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.C([130, 130], [250, 130], { lab: 'C3', side: 'bottom', val: val(x, v, 'C3', 'F') }) + S.wire([[250, 50], [250, 130]]) +
    S.C([250, 90], [350, 90], { lab: 'C4', val: val(x, v, 'C4', 'F') }) + S.term([350, 90], 'B', 'right') + S.dot([130, 90]) + S.dot([250, 90]), 400, 180);
  const mixCalc = (v) => { const om = TAU * v.f, X3 = 1 / (om * v.C3), X4 = 1 / (om * v.C4), Zp = Z.par([v.R2, 0], [0, -X3]), Re = v.R1 + Zp[0], Im = Zp[1] - X4; return { om, X3, X4, P: Zp, Re, Im, Zm: Math.hypot(Re, Im), ang: deg(Math.atan2(Im, Re)) }; };
  LK.add({
    id: 'hw3-1c', topic: 'imp', symset: 'hw', src: hw(3, '1(c)', '15%'),
    title: 'R, then R ∥ C, then C → impedance as a + jb, magnitude and angle',
    params: { R1: p(1200, 'Ω', 'α', 1, rR()), R2: p(2200, 'Ω', 'γ', 1, rR()), C3: p(3300e-12, 'F', 'δ', 1e-12, pF()), C4: p(4700e-12, 'F', 'ε', 1e-12, pF()), f: p(30e3, 'Hz', null, 0, pk([10e3, 30e3, 50e3])) },
    ask: 'Calculate the impedance Z<sub>AB</sub> between nodes A and B at frequency f: its real part, imaginary part, magnitude and angle.',
    fig: (v) => F.h3c(v),
    calc: (v) => { const m = mixCalc(v); return { om: m.om, X3: m.X3, X4: m.X4, pr: m.P[0], pi: m.P[1], Re: m.Re, Im: m.Im, Zm: m.Zm, Zp: m.ang }; },
    answers: zAns,
    ac: (v) => ({ w: TAU * v.f, net: [['I', '0', 'A', 1], ['R', 'A', 'x', v.R1], ['R', 'x', 'y', v.R2], ['C', 'x', 'y', v.C3], ['C', 'y', '0', v.C4]], probe: zProbe }),
    hints: ['Find the parallel pair first: R<sub>2</sub> and C<sub>3</sub> share both ends.', 'Turn the pair into a + jb. Then everything left is in series, so add real to real and imaginary to imaginary.'],
    sol: (v, a) => step('1 · Angular frequency and reactances', D(T`\omega = 2\pi\times${gt(v.f, 'Hz')} = ${n4(a.om)}\ \mathrm{rad/s}`) + D(T`X_3 = \frac{1}{\omega C_3} = ${st(a.X3, 'Ω', 4)} \qquad X_4 = \frac{1}{\omega C_4} = ${st(a.X4, 'Ω', 4)}`), 'One reactance for each capacitor. Each capacitor is then −jX.') +
      step('2 · The parallel pair', cfig({ R2: 'a', C3: 'a' }, () => F.h3c(v, { noval: true })) + D(T`${ca(T`Z_p = \frac{R_2\,(-jX_3)}{R_2 - jX_3} = \frac{R_2X_3^2}{R_2^2 + X_3^2} - j\,\frac{R_2^2X_3}{R_2^2 + X_3^2} = ${cT([a.pr, a.pi], 4)}\ \Omega`)}`), 'R<sub>2</sub> and C<sub>3</sub> share both ends: parallel. Product over sum, then multiply top and bottom by the conjugate R<sub>2</sub> + jX<sub>3</sub> to get a + jb.') +
      step('3 · Add the series parts', D(T`Z_{AB} = R_1 + Z_p - jX_4 = (${n4(v.R1)} + ${n4(a.pr)}) + j(${n4(a.pi)} - ${n4(a.X4)})`) + D(T`Z_{AB} = \boxed{${n4(a.Re)}} \boxed{-\,j\,${n4(Math.abs(a.Im))}}\ \Omega`), 'What is left is a chain: R<sub>1</sub>, the pair, C<sub>4</sub>. In series you add real parts to real parts and imaginary parts to imaginary parts.') +
      magAng(a) + trap('Do not add magnitudes. |Z<sub>p</sub>| + X<sub>4</sub> is wrong. Add the a + jb forms first, then take the magnitude once at the end.'),
  });

  // ---------------------------------------------------------------- HW 3 Q1(d)  peak and average power in an RC load
  F.h3d = (v, x = {}) => w(S.Vac([40, 60], [40, 200], { lab: 'Vs', side: 'left', val: x.noval ? '' : U.given(v.Vpp, 'V') + 'pp' }) + S.R([40, 60], [150, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.L([150, 60], [260, 60], { lab: 'L2', val: val(x, v, 'L2', 'H') }) + S.wire([[260, 60], [315, 60]]) + S.C([315, 60], [315, 130], { lab: 'C3', val: val(x, v, 'C3', 'F') }) +
    S.R([315, 130], [315, 200], { lab: 'R4', val: val(x, v, 'R4', 'Ω') }) + S.wire([[40, 200], [315, 200]]) + S.gnd([175, 200]) +
    `<rect x="292" y="46" width="118" height="166" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4"/>` + S.text([351, 38], 'load', { cls: 'sv' }), 440, 245);
  LK.add({
    id: 'hw3-1d', topic: 'pow', symset: 'hw', src: hw(3, '1(d)', '15%'),
    title: 'Peak and average power in a series RC load',
    params: { R1: p(1200, 'Ω', 'α', 1, rR()), L2: p(2200e-12, 'H', 'γ', 1e-12, pk([1e-3, 2.2e-3, 4.7e-3])), C3: p(3300e-12, 'F', 'δ', 1e-12, pF()), R4: p(4700, 'Ω', 'ε', 1, rR()), Vpp: p(1, 'V', null, 0, pk([1, 2, 4])), f: p(10e3, 'Hz', null, 0, pk([5e3, 10e3, 20e3])) },
    ask: 'V<sub>s</sub> is a sinusoid of V<sub>pp</sub> peak-to-peak at frequency f. Calculate the peak power and the average power dissipated in the load made of C<sub>3</sub> and R<sub>4</sub>.',
    fig: (v) => F.h3d(v),
    calc: (v) => { const Vm = v.Vpp / 2, om = TAU * v.f, XL = om * v.L2, XC = 1 / (om * v.C3), X = XL - XC, Rt = v.R1 + v.R4, Zt = Math.hypot(Rt, X), I = Vm / Zt, ZL = Math.hypot(v.R4, XC), VL = I * ZL, Pavg = 0.5 * I * I * v.R4; return { Vm, om, XL, XC, X, Rt, Zt, I, ZL, VL, Pavg, Ppk: Pavg + 0.5 * VL * I }; },
    answers: [{ k: 'Ppk', label: 'Peak load power', unit: 'W' }, { k: 'Pavg', label: 'Average load power', unit: 'W' }],
    ac: (v) => ({ w: TAU * v.f, net: [['V', 's', '0', v.Vpp / 2], ['R', 's', 'a', v.R1], ['L', 'a', 'b', v.L2], ['C', 'b', 'c', v.C3], ['R', 'c', '0', v.R4]],
      probe: (s, c) => { const I = c.abs(s.v('c')) / v.R4, VL = s.v('b'), ph = (c.deg(VL) - c.deg(s.v('c'))) * Math.PI / 180; return { Pavg: 0.5 * I * I * v.R4, Ppk: 0.5 * c.abs(VL) * I * (1 + Math.cos(ph)) }; } }),
    hints: ['1 V peak-to-peak is 0.5 V peak.', 'It is one loop, so one current. Average power: only R<sub>4</sub> counts. Peak power: the instantaneous power wobbles above the average by ½|V<sub>load</sub>|I.'],
    sol: (v, a) => step('1 · Peak source voltage', D(T`V_m = \frac{V_{pp}}{2} = ${gt(a.Vm, 'V')}`), 'Peak-to-peak is from the bottom of the sine to the top. The peak (amplitude) is half of that.') +
      step('2 · Reactances', D(T`\omega = 2\pi\times${gt(v.f, 'Hz')} = ${n4(a.om)}\ \mathrm{rad/s}`) + D(T`X_L = \omega L_2 = ${st(a.XL, 'Ω', 3)} \qquad X_C = \frac{1}{\omega C_3} = ${st(a.XC, 'Ω', 4)}`), a.XL < 1 ? 'L<sub>2</sub> is tiny (it is in pH), so its reactance is far below one ohm. It changes nothing. Say so and move on.' : 'One reactance for the inductor, one for the capacitor.') +
      step('3 · One loop, one current', cfig({ R1: 'a', R4: 'a', L2: 'b', C3: 'b' }, () => F.h3d(v, { noval: true })) + D(T`|Z| = \sqrt{${ca('(R_1 + R_4)^2')} + ${cb('(X_L - X_C)^2')}} = \sqrt{${n4(a.Rt)}^2 + ${n4(Math.abs(a.X))}^2} = ${st(a.Zt, 'Ω', 4)}`) + D(T`I_{pk} = \frac{V_m}{|Z|} = \frac{${gt(a.Vm, 'V')}}{${st(a.Zt, 'Ω', 4)}} = ${st(a.I, 'A', 4)}`),
        'Everything is in series. The resistors add to give the real part, the reactances add to give the imaginary part.') +
      step('4 · Average load power', D(T`P_{avg} = \tfrac12\,I_{pk}^2\,R_4 = \tfrac12\times(${st(a.I, 'A', 4)})^2\times${n4(v.R4)} = \boxed{${st(a.Pavg, 'W')}}`), 'Only a resistor uses up average power. The capacitor in the load stores energy and gives it back.') +
      step('5 · Peak load power', D(T`|Z_{load}| = \sqrt{R_4^2 + X_C^2} = ${st(a.ZL, 'Ω', 4)} \qquad |V_{load}| = I_{pk}\,|Z_{load}| = ${st(a.VL, 'V', 4)}`) + D(T`P_{peak} = P_{avg} + \tfrac12\,|V_{load}|\,I_{pk} = ${st(a.Pavg, 'W', 4)} + \tfrac12\times${st(a.VL, 'V', 4)}\times${st(a.I, 'A', 4)} = \boxed{${st(a.Ppk, 'W')}}`),
        'Power is v(t) × i(t). Multiply two sines of the same frequency and you get a steady part (the average) plus a sine at twice the frequency with amplitude ½|V||I|. The peak is the average plus that amplitude.') +
      trap('Two classic slips: using 1 V as the peak, and using R<sub>1</sub> + R<sub>4</sub> in the load power. The load is only C<sub>3</sub> and R<sub>4</sub>.'),
  });

  // ---------------------------------------------------------------- HW 3 Q2  RC network transfer function
  F.h3q = (v, x = {}) => w(S.Vac([40, 90], [40, 220], { lab: 'Vin', side: 'left' }) + S.R([40, 90], [140, 90], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.wire([[140, 50], [140, 130]]) +
    S.R([140, 50], [260, 50], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.C([140, 130], [260, 130], { lab: 'C3', side: 'bottom', val: val(x, v, 'C3', 'F') }) + S.wire([[260, 50], [260, 130]]) + S.wire([[260, 90], [350, 90]]) +
    S.C([350, 90], [350, 220], { lab: 'C4', side: 'left', val: val(x, v, 'C4', 'F') }) + S.wire([[40, 220], [350, 220]]) + S.gnd([195, 220]) + S.dot([140, 90]) + S.dot([260, 90]) + S.vmark([378, 108], [378, 204], 'Vout', { dx: 22 }), 440, 255);
  const h3q = (v) => { const om = TAU * v.f, X3 = 1 / (om * v.C3), X4 = 1 / (om * v.C4), Zp = Z.par([v.R2, 0], [0, -X3]), den = [v.R1 + Zp[0], Zp[1] - X4], H = Z.div([0, -X4], den); return { om, X3, X4, Zp, den, H }; };
  LK.add({
    id: 'hw3-q2', topic: 'opamp', symset: 'hw', src: hw(3, '2', '40 marks'),
    title: 'RC network → transfer function, then V<sub>out</sub>(t)',
    params: { R1: p(1200, 'Ω', 'α', 1, rR()), R2: p(2200, 'Ω', 'γ', 1, rR()), C3: p(3300e-12, 'F', 'δ', 1e-12, pF()), C4: p(4700e-12, 'F', 'ε', 1e-12, pF()), f: p(25e3, 'Hz', null, 0, pk([10e3, 25e3, 50e3])), Vi: p(1, 'V', null, 0, pk([1, 2, 5])) },
    ask: '(a) Express H(ω) = V<sub>out</sub>/V<sub>in</sub> in terms of Z<sub>1</sub>, Z<sub>2</sub>, Z<sub>3</sub> and Z<sub>4</sub>, the impedances of R<sub>1</sub>, R<sub>2</sub>, C<sub>3</sub> and C<sub>4</sub>. With V<sub>in</sub>(t) = V<sub>i</sub> sin(ωt) at frequency f, calculate (b) |H|, (c) ∠H, and (d) write V<sub>out</sub>(t) in the form V<sub>m</sub> cos(ωt + φ).',
    fig: (v) => F.h3q(v),
    calc: (v) => { const m = h3q(v), Hm = Z.abs(m.H), Hp = Z.deg(m.H); return { om: m.om, X3: m.X3, X4: m.X4, pr: m.Zp[0], pi: m.Zp[1], dr: m.den[0], di: m.den[1], dm: Z.abs(m.den), dp: Z.deg(m.den), Hm, Hp, Vm: Hm * v.Vi, phi: Hp - 90 }; },
    answers: [{ k: 'Hm', label: '|H|', unit: '' }, { k: 'Hp', label: '∠H', unit: '°' }, { k: 'Vm', label: 'V<sub>m</sub>', unit: 'V' }, { k: 'phi', label: 'φ', unit: '°' }],
    ac: (v) => ({ w: TAU * v.f, net: [['V', 'i', '0', 1], ['R', 'i', 'a', v.R1], ['R', 'a', 'b', v.R2], ['C', 'a', 'b', v.C3], ['C', 'b', '0', v.C4]], probe: (s, c) => ({ Hm: c.abs(s.v('b')), Hp: c.deg(s.v('b')) }) }),
    hints: ['It is a voltage divider made of impedances. V<sub>out</sub> is across Z<sub>4</sub>.', 'sin(x) = cos(x − 90°). So the output phase in cos form is ∠H − 90°.'],
    sol: (v, a) => step('1 · (a) It is a divider', cfig({ C4: 'a', R1: 'b', R2: 'c', C3: 'c' }, () => F.h3q(v, { noval: true })) + D(T`\boxed{H(\omega) = \frac{${ca('Z_4')}}{${cb('Z_1')} + ${cc(T`\dfrac{Z_2Z_3}{Z_2 + Z_3}`)} + ${ca('Z_4')}}}`),
        'One path from V<sub>in</sub> to ground: Z<sub>1</sub>, then the parallel pair Z<sub>2</sub> ∥ Z<sub>3</sub>, then Z<sub>4</sub>. V<sub>out</sub> is the share across Z<sub>4</sub>.') +
      step('2 · Numbers at f', D(T`\omega = 2\pi\times${gt(v.f, 'Hz')} = ${n4(a.om)}\ \mathrm{rad/s}`) + D(T`Z_3 = -j\,\frac{1}{\omega C_3} = -j\,${n4(a.X3)}\ \Omega \qquad Z_4 = -j\,\frac{1}{\omega C_4} = -j\,${n4(a.X4)}\ \Omega`), 'Z<sub>1</sub> = R<sub>1</sub> and Z<sub>2</sub> = R<sub>2</sub> are just the resistors.') +
      step('3 · The parallel pair', D(T`\frac{Z_2Z_3}{Z_2 + Z_3} = \frac{R_2X_3^2}{R_2^2 + X_3^2} - j\,\frac{R_2^2X_3}{R_2^2 + X_3^2} = ${cT([a.pr, a.pi], 4)}\ \Omega`), 'Product over sum, then multiply top and bottom by the conjugate to get a + jb.') +
      step('4 · The bottom of H', D(T`Z_1 + Z_p + Z_4 = (${n4(v.R1)} + ${n4(a.pr)}) + j(${n4(a.pi)} - ${n4(a.X4)}) = ${cT([a.dr, a.di], 4)} = ${n4(a.dm)}\angle ${n4(a.dp)}^\circ\ \Omega`), 'Add real to real and imaginary to imaginary. Then turn it into magnitude and angle, because dividing is easy in that form.') +
      step('5 · (b) Magnitude', D(T`|H| = \frac{|Z_4|}{|\text{bottom}|} = \frac{${n4(a.X4)}}{${n4(a.dm)}} = \boxed{${n4(a.Hm)}}`), 'Divide: magnitudes divide.') +
      step('6 · (c) Angle', D(T`\angle H = \angle Z_4 - \angle\text{bottom} = -90^\circ - (${n4(a.dp)}^\circ) = \boxed{${st(a.Hp, '°')}} = ${rad(a.Hp)}\ \mathrm{rad}`), 'Divide: angles subtract. Z<sub>4</sub> = −jX<sub>4</sub> points straight down, so its angle is −90°.') +
      step('7 · (d) Back to a time function', D(T`V_{in} = ${n4(v.Vi)}\sin(\omega t) = ${n4(v.Vi)}\cos(\omega t - 90^\circ)`) + D(T`V_m = |H|\times${n4(v.Vi)} = \boxed{${st(a.Vm, 'V')}} \qquad \varphi = -90^\circ + \angle H = \boxed{${st(a.phi, '°')}}`) + D(T`V_{out}(t) = ${n4(a.Vm)}\cos\!\big(${n4(a.om)}\,t ${a.phi < 0 ? '-' : '+'} ${n4(Math.abs(a.phi))}^\circ\big)\ \mathrm{V}`),
        'The network scales the amplitude by |H| and shifts the phase by ∠H. First rewrite the sine as a cosine: sin(x) = cos(x − 90°).') +
      tip('This is the passive version of every Q2. With an op-amp the only new thing is how you get H. Steps 2 to 7 are always the same.'),
  });

  // ================================================================ HOMEWORK 4
  // ---------------------------------------------------------------- HW 4 Q1(a)  maximum power through a transformer
  F.h4a = (v, x = {}) => w(S.Vac([40, 60], [40, 200], { lab: 'VS', side: 'left', val: x.noval ? '' : U.given(v.Vm, 'V') + ' pk' }) + S.R([40, 60], [130, 60], { lab: 'RS', val: val(x, v, 'RS', 'Ω') }) +
    S.C([130, 60], [205, 60], { lab: 'CS' }) + S.wire([[205, 60], [224, 60], [224, 80]]) + S.xfmr(240, 80, 180) + S.wire([[224, 180], [224, 200], [40, 200]]) + S.gnd([130, 200]) +
    S.wire([[256, 80], [256, 60], [350, 60]]) + S.R([350, 60], [350, 130], { lab: 'RL', val: val(x, v, 'RL', 'Ω') }) + S.L([350, 130], [350, 200], { lab: 'L', val: val(x, v, 'L', 'H') }) + S.wire([[350, 200], [256, 200], [256, 180]]), 420, 245);
  const h4a = (v) => { const om = TAU * v.f, XL = om * v.L, Rr = v.n * v.n * v.RL, Xr = v.n * v.n * XL, CS = 1 / (om * Xr), I1 = v.Vm / (v.RS + Rr); return { om, XL, Rr, Xr, CS, I1, Pmax: 0.5 * I1 * I1 * Rr }; };
  LK.add({
    id: 'hw4-1a', topic: 'pow', symset: 'hw', src: hw(4, '1(a)', '15%'),
    title: 'Choose C<sub>S</sub> for maximum power through a transformer',
    params: { RS: p(1000, 'Ω', 'θ', 1, rR()), RL: p(40, 'Ω', null, 0, pk([8, 16, 40])), L: p(1000e-9, 'H', 'δ', 1e-9, pk([1e-6, 10e-6, 100e-6])), n: p(5, '', null, 0, pk([2, 5, 10])), Vm: p(1, 'V', null, 0, pk([1, 2, 5])), f: p(12.75e3, 'Hz', null, 0, pk([5e3, 12.75e3, 20e3])) },
    ask: 'V<sub>S</sub> is a sinewave of amplitude V<sub>m</sub> at frequency f, and the turns ratio is N<sub>1</sub>/N<sub>2</sub> = n. Calculate the value of C<sub>S</sub> for which maximum power is delivered to the load made of R<sub>L</sub> and L. Calculate that maximum power.',
    fig: (v) => F.h4a(v),
    calc: h4a,
    answers: [{ k: 'CS', label: 'C<sub>S</sub>', unit: 'F' }, { k: 'Pmax', label: 'Maximum load power', unit: 'W' }],
    ac: (v) => { const a = h4a(v); return { w: a.om, net: [['V', 's', '0', v.Vm], ['R', 's', 'a', v.RS], ['C', 'a', 'p', a.CS], ['XF', 'p', '0', 'q', '0', v.n], ['R', 'q', 'r', v.RL], ['L', 'r', '0', v.L]],
      probe: (s, c) => { const I2 = c.abs(c.sub(s.v('q'), s.v('r'))) / v.RL; return { Pmax: 0.5 * I2 * I2 * v.RL }; } }; },
    chk: (v, a, { ac, cx }) => { const P = (C) => { const s = ac([['V', 's', '0', v.Vm], ['R', 's', 'a', v.RS], ['C', 'a', 'p', C], ['XF', 'p', '0', 'q', '0', v.n], ['R', 'q', 'r', v.RL], ['L', 'r', '0', v.L]], a.om), I2 = cx.abs(cx.sub(s.v('q'), s.v('r'))) / v.RL; return 0.5 * I2 * I2 * v.RL; };
      return [['CS is the best choice', Math.max(P(a.CS * 0.7), P(a.CS * 1.4)) < P(a.CS) ? 1 : 0, 1]]; },
    hints: ['Move the load to the source side: multiply its impedance by n².', 'C<sub>S</sub> can only cancel a reactance. Choose it so the total imaginary part is zero.'],
    sol: (v, a) => step('1 · Move the load to the source side', D(T`Z' = n^2\,(R_L + j\omega L) = ${n4(v.n * v.n)}\times(${n4(v.RL)} + j\,${n4(a.XL)}) = ${n4(a.Rr)} + j\,${n4(a.Xr)}\ \Omega`), 'A transformer makes a load look n² times bigger from the primary side. Here ω = 2πf = ' + U.num(a.om, 4) + ' rad/s, so ωL = ' + U.si(a.XL, 'Ω', 4) + '.') +
      step('2 · What the source sees', cfig({ RS: 'a', RL: 'a', CS: 'b', L: 'b' }, () => F.h4a(v, { noval: true })) + D(T`Z_{total} = ${ca('R_S + n^2R_L')} + j\,${cb(T`\Big(n^2\omega L - \frac{1}{\omega C_S}\Big)`)}`), 'One loop: R<sub>S</sub>, C<sub>S</sub> and the moved load in series. Resistors make the real part. The inductor and the capacitor make the imaginary part, with opposite signs.') +
      step('3 · Make the imaginary part zero', D(T`\frac{1}{\omega C_S} = n^2\omega L \;\Rightarrow\; C_S = \frac{1}{n^2\omega^2L} = \frac{1}{${n4(a.om)}\times${n4(a.Xr)}} = \boxed{${st(a.CS, 'F')}}`), 'The load power is ½I²R. To make the current as big as possible, make |Z<sub>total</sub>| as small as possible. C<sub>S</sub> can only change the imaginary part, so cancel it.') +
      step('4 · The current', D(T`I_{1,pk} = \frac{V_m}{R_S + n^2R_L} = \frac{${gt(v.Vm, 'V')}}{${n4(v.RS)} + ${n4(a.Rr)}} = ${st(a.I1, 'A', 4)}`), 'With the reactances cancelled only the resistors limit the current.') +
      step('5 · The power', D(T`P_{max} = \tfrac12\,I_{1,pk}^2\,(n^2R_L) = \tfrac12\times(${st(a.I1, 'A', 4)})^2\times${n4(a.Rr)} = \boxed{${st(a.Pmax, 'W')}}`), 'An ideal transformer loses nothing. The power in the moved resistor n²R<sub>L</sub> is the power in the real R<sub>L</sub>.') +
      tip(Math.abs(a.Rr - v.RS) < 1e-9 ? 'Here n²R<sub>L</sub> = R<sub>S</sub> exactly, so the resistances are matched as well. That is the best any load can do: P = V<sub>m</sub>²/(8R<sub>S</sub>).' : 'You were only allowed to choose C<sub>S</sub>, so cancelling the reactance is all you can do. A full match would also need n²R<sub>L</sub> = R<sub>S</sub>: here ' + U.si(a.Rr, 'Ω') + ' against ' + U.given(v.RS, 'Ω') + '.'),
  });

  // ---------------------------------------------------------------- HW 4 Q1(b)  two diodes pulling one node down
  F.h4b = (v, x = {}) => { const dc = (k) => (x.st ? (x.st[k] ? CH.b : CH.a) : undefined), tag = (k, px) => (x.st ? S.text([px - 14, 96], x.st[k] ? 'ON' : 'OFF', { anchor: 'end', c: dc(k), cls: 'sl b' }) : '');
    return w(S.V([40, 60], [40, 210], { lab: 'VS', side: 'left', val: val(x, v, 'VS', 'V') }) + S.R([40, 60], [150, 60], { lab: 'RS', val: val(x, v, 'RS', 'Ω') }) + S.wire([[150, 60], [330, 60]]) +
      S.D(x.up ? [210, 125] : [210, 60], x.up ? [210, 60] : [210, 125], { lab: 'DA' }) + S.V([210, 125], [210, 210], { lab: 'VA', val: val(x, v, 'VA', 'V') }) + S.D(x.up ? [300, 125] : [300, 60], x.up ? [300, 60] : [300, 125], { lab: 'DB' }) + S.V([300, 125], [300, 210], { lab: 'VB', val: val(x, v, 'VB', 'V') }) +
      S.wire([[40, 210], [330, 210]]) + S.gnd([125, 210]) + S.dot([210, 60]) + S.dot([300, 60]) + S.dot([210, 210]) + S.dot([300, 210]) + S.arrow([172, 60], 'r', sub('I', 'RS'), { ty: 48 }) + tag('A', 210) + tag('B', 300) +
      S.vmark([400, 74], [400, 196], 'Vout', { dx: 22 }) + (x.extra || ''), 450, 250); };
  LK.add({
    id: 'hw4-1b', topic: 'diode', symset: 'hw', src: hw(4, '1(b)', '15%'),
    title: 'Two diodes and two batteries on one node',
    params: { VS: p(5, 'V', 'α', 1e-3, pk([5, 6, 9])), RS: p(1000, 'Ω', 'γ', 1, rR()), VA: p(3, 'V', 'δ', 1e-3, pk([1, 2, 3])), VB: p(4, 'V', 'ε', 1e-3, pk([1.5, 2.5, 4])), Vd: p(0.7, 'V') },
    ask: 'Calculate the current I<sub>RS</sub> flowing in resistor R<sub>S</sub>. Model each diode with a threshold voltage V<sub>d</sub> (a fixed drop when it conducts).',
    fig: (v) => F.h4b(v),
    calc: (v) => { const La = v.VA + v.Vd, Lb = v.VB + v.Vd, Vout = Math.min(v.VS, La, Lb); return { La, Lb, Vout, IRS: (v.VS - Vout) / v.RS, onA: v.VS > La && La <= Lb, onB: v.VS > Lb && Lb <= La }; },
    answers: [{ k: 'Vout', label: 'V<sub>out</sub>', unit: 'V' }, { k: 'IRS', label: 'I<sub>RS</sub>', unit: 'A' }],
    tran: (v) => ({ net: [['V', 's', '0', v.VS], ['R', 's', 'n', v.RS], ['D', 'n', 'a1', v.Vd], ['R', 'a1', 'a', 1e-3], ['V', 'a', '0', v.VA], ['D', 'n', 'b1', v.Vd], ['R', 'b1', 'b', 1e-3], ['V', 'b', '0', v.VB]], t0: 0, t1: 1e-3, steps: 40, tol: 1e-5, probe: (r) => ({ Vout: r.end('n'), IRS: (v.VS - r.end('n')) / v.RS }) }),
    hints: ['Pretend both diodes are off. Then no current flows in R<sub>S</sub> and the node sits at V<sub>S</sub>.', 'Each diode switches on when the node reaches its battery + 0.7 V. The lower of the two limits wins.'],
    sol: (v, a) => { const lo = a.La <= a.Lb ? 'A' : 'B', hi = lo === 'A' ? 'B' : 'A', Llo = Math.min(a.La, a.Lb), Vhi = lo === 'A' ? v.VB : v.VA;
      return step('1 · Pretend both diodes are off', D(T`I_{RS} = 0 \;\Rightarrow\; V_{out} = V_S = ${gt(v.VS, 'V')}`), 'The usual diode method: guess a state, work it out, then check the guess. With both off, nothing flows in R<sub>S</sub>, so it drops no voltage.') +
        step('2 · When would each diode switch on?', D(T`D_A:\ V_{out} \ge V_A + V_d = ${gt(v.VA, 'V')} + ${U.num(v.Vd, 2)} = ${gt(a.La, 'V')} \qquad\quad D_B:\ V_{out} \ge V_B + V_d = ${gt(v.VB, 'V')} + ${U.num(v.Vd, 2)} = ${gt(a.Lb, 'V')}`), 'Each diode points down into its battery. It conducts once the node is one diode drop above the battery. ' + U.given(v.VS, 'V') + ' is above both limits, so the guess was wrong.') +
        step('3 · The lower limit wins', cfig({ ['D' + lo]: 'b', ['D' + hi]: 'a' }, () => F.h4b(v, { noval: true, st: { A: lo === 'A', B: lo === 'B' } })) + D(T`V_{out} = V_${lo} + V_d = \boxed{${st(a.Vout, 'V')}}`) + D(T`D_${hi}:\ V_{out} - V_${hi} = ${st(a.Vout, 'V', 4)} - ${gt(Vhi, 'V')} = ${st(a.Vout - Vhi, 'V', 3)} < ${U.num(v.Vd, 2)}\ \mathrm{V} \;\Rightarrow\; \text{OFF}`),
          'D<sub>' + lo + '</sub> switches on first and holds the node at ' + U.given(Llo, 'V') + '. Now check D<sub>' + hi + '</sub> with the node at that voltage: it has less than its threshold across it, so it stays off.') +
        step('4 · The current', D(T`I_{RS} = \frac{V_S - V_{out}}{R_S} = \frac{${gt(v.VS, 'V')} - ${st(a.Vout, 'V', 4)}}{${n4(v.RS)}} = \boxed{${st(a.IRS, 'A')}}`), 'Ohm\'s law on R<sub>S</sub>. All of this current goes down through D<sub>' + lo + '</sub>.') +
        tip('Several diodes pulling one node <b>down</b>: the lowest (battery + drop) wins and the rest are off. Only one clamp can hold a node at a time.'); },
  });

  // ---------------------------------------------------------------- HW 4 Q1(c)  RC ladder: a current as a function of time
  F.h4c = (v, x = {}) => w(S.Vac([40, 60], [40, 200], { lab: 'Vs', side: 'left', val: val(x, v, 'Vm', 'V') }) + S.R([40, 60], [150, 60], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) +
    S.C([150, 60], [150, 200], { lab: 'C1', val: val(x, v, 'C1', 'F') }) + S.R([150, 60], [280, 60], { lab: 'R2', val: val(x, v, 'R2', 'Ω') }) + S.C([280, 60], [280, 200], { lab: 'C2', val: val(x, v, 'C2', 'F') }) +
    S.wire([[40, 200], [280, 200]]) + S.gnd([95, 200]) + S.dot([150, 60]) + S.dot([150, 200]) + S.flag([150, 60], '2', 'up') + S.flag([280, 60], '3', 'up') + (x.noI ? '' : S.arrow([280, 86], 'd', sub('I', 'C2'), { tx: 270, ty: 91, anchor: 'end' })) + (x.extra || ''), x.wide || 370, 240);
  const h4c = (v) => { const om = TAU * v.f, X1 = 1 / (om * v.C1), X2 = 1 / (om * v.C2), Z2 = [v.R2, -X2], Zp = Z.par([0, -X1], Z2), V2 = Z.sc(Z.div(Zp, Z.add([v.R1, 0], Zp)), v.Vm), I = Z.div(V2, Z2), V3 = Z.mul(I, [0, -X2]); return { om, X1, X2, Z2, Zp, V2, I, V3 }; };
  LK.add({
    id: 'hw4-1c', topic: 'imp', symset: 'hw', src: hw(4, '1(c)', '15%'),
    title: 'Two-stage RC network → capacitor current as a function of time',
    params: { R1: p(2200, 'Ω', 'θ', 1, rR()), R2: p(1000, 'Ω', 'δ', 1, rR()), C1: p(2200e-12, 'F', 'η', 1e-12, pF()), C2: p(1000e-12, 'F', 'λ', 1e-12, pk([470e-12, 1e-9, 2.2e-9])), Vm: p(0.5, 'V', null, 0, pk([0.5, 1, 2])), f: p(75e3, 'Hz', null, 0, pk([25e3, 50e3, 75e3])) },
    ask: 'A voltage V<sub>s</sub>(t) = V<sub>m</sub> sin(2πf t) is applied to the network. Express the current I<sub>C2</sub>(t) as a function of time, in the form I<sub>m</sub> sin(2πf t + φ): give I<sub>m</sub> and φ.',
    fig: (v) => F.h4c(v),
    calc: (v) => { const m = h4c(v); return { ...m, Im: Z.abs(m.I), ph: Z.deg(m.I) }; },
    answers: [{ k: 'Im', label: 'I<sub>m</sub>', unit: 'A' }, { k: 'ph', label: 'φ', unit: '°' }],
    ac: (v) => ({ w: TAU * v.f, net: [['V', 's', '0', v.Vm], ['R', 's', '2', v.R1], ['C', '2', '0', v.C1], ['R', '2', '3', v.R2], ['C', '3', '0', v.C2]], probe: (s, c) => { const I = c.mul(s.v('3'), [0, TAU * v.f * v.C2]); return { Im: c.abs(I), ph: c.deg(I) }; } }),
    hints: ['Use the sine as the reference: V<sub>s</sub> = V<sub>m</sub>∠0°. Every answer then comes out as a sine with a phase.', 'R<sub>2</sub> and C<sub>2</sub> are one series branch. That branch is in parallel with C<sub>1</sub>.'],
    sol: (v, a) => step('1 · Set up the phasors', D(T`\omega = 2\pi f = ${n4(a.om)}\ \mathrm{rad/s} \qquad V_s = ${n4(v.Vm)}\angle 0^\circ\ \mathrm{V}`) + D(T`X_1 = \frac{1}{\omega C_1} = ${st(a.X1, 'Ω', 4)} \qquad X_2 = \frac{1}{\omega C_2} = ${st(a.X2, 'Ω', 4)}`), 'The source is a sine and the answer is wanted as a sine, so take the sine as the 0° reference. No converting to cosine needed.') +
      step('2 · The branch the current flows in', D(T`Z_2 = R_2 - jX_2 = ${cT(a.Z2, 4)} = ${pol(a.Z2)}\ \Omega`), 'R<sub>2</sub> and C<sub>2</sub> are in series: the same current I<sub>C2</sub> flows through both.') +
      step('3 · That branch is in parallel with C<sub>1</sub>', cfig({ C1: 'a', R2: 'b', C2: 'b', R1: 'c' }, () => F.h4c(v, { noval: true })) + D(T`Z_p = \frac{${ca('(-jX_1)')}\;${cb('Z_2')}}{${ca('(-jX_1)')} + ${cb('Z_2')}} = ${cT(a.Zp, 4)} = ${pol(a.Zp)}\ \Omega`), 'C<sub>1</sub> and the R<sub>2</sub>–C<sub>2</sub> branch both run from node 2 to ground.') +
      step('4 · Divider for node 2', D(T`V_2 = V_s\,\frac{Z_p}{${cc('R_1')} + Z_p} = ${n4(v.Vm)}\times\frac{${pol(a.Zp)}}{${pol(Z.add([v.R1, 0], a.Zp))}} = ${pol(a.V2, 'V')}`), 'R<sub>1</sub> on top, Z<sub>p</sub> underneath. Divide in magnitude-and-angle form: magnitudes divide, angles subtract.') +
      step('5 · The current', D(T`I_{C2} = \frac{V_2}{Z_2} = \frac{${pol(a.V2)}}{${pol(a.Z2)}} = \boxed{${st(a.Im, 'A')}} \angle\, \boxed{${st(a.ph, '°')}}`), 'Ohm\'s law on the branch: the voltage across it divided by its impedance.') +
      step('6 · Back to a time function', D(T`I_{C2}(t) = ${n4(a.Im * 1e6)}\,\sin\!\big(${n4(a.om)}\,t ${a.ph < 0 ? '-' : '+'} ${n4(Math.abs(a.ph))}^\circ\big)\ \mu\mathrm{A}`), 'The magnitude is the amplitude and the angle is the phase shift. The frequency never changes.') +
      tip('I<sub>C2</sub> runs exactly 90° ahead of the voltage on its own capacitor (node 3). Node 3 lags the source after two RC stages, so against V<sub>s</sub> the angle can come out with either sign. Here node 3 is at ' + U.num(Z.deg(a.V3), 3) + '°, and ' + U.num(Z.deg(a.V3), 3) + '° + 90° = ' + U.num(a.ph, 3) + '°.'),
  });

  // ---------------------------------------------------------------- HW 4 Q1(d)  half-wave rectifier with a smoothing capacitor
  F.h4d = (v, x = {}) => w(S.Vac([40, 60], [40, 200], { lab: 'VS', side: 'left', val: x.noval ? '' : U.given(v.A, 'V') + ' pk' }) + S.D([40, 60], [160, 60], { lab: 'DA' }) + S.C([160, 60], [160, 200], { lab: 'C', val: x.cq ? '?' : val(x, v, 'C', 'F') }) + S.wire([[160, 60], [270, 60]]) +
    S.R([270, 60], [270, 200], { lab: 'RL', val: val(x, v, 'RL', 'Ω') }) + S.wire([[40, 200], [270, 200]]) + S.gnd([100, 200]) + S.dot([160, 60]) + S.dot([160, 200]) + S.vmark([345, 80], [345, 182], 'Vout', { dx: 22 }), 400, 240);
  const h4d = (v) => { const A = v.A, Vd = v.Vd, w0 = TAU * v.f, T0 = 1 / v.f, tau = v.RL * v.C, k = w0 * tau, Vmax = A - Vd, bis = (fn, lo, hi) => { for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (fn(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
    const thOff = bis((th) => A * k * Math.cos(th) + A * Math.sin(th) - Vd, Math.PI / 2, Math.PI), Voff = A * Math.sin(thOff) - Vd;   // diode current falls to zero just after the peak
    const thOn = bis((th) => Voff * Math.exp(-(th - thOff) / k) - (A * Math.sin(th) - Vd), 2 * Math.PI + Math.asin(Vd / A), 2.5 * Math.PI);   // rising sine catches the falling exponential
    const Vmin = A * Math.sin(thOn) - Vd;
    const vout = (t) => { const th = w0 * t, th0 = Math.asin(Vd / A); if (th < th0) return 0; if (th <= thOff) return A * Math.sin(th) - Vd; const ph = (th - thOff) % (2 * Math.PI); return ph < thOn - thOff ? Voff * Math.exp(-ph / k) : A * Math.sin(thOff + ph) - Vd; };
    return { w0, T0, tau, k, Vmax, thOff, Voff, thOn, Vmin, est: Vmax * Math.exp(-T0 / tau), tDis: (thOn - thOff) / w0, vout }; };
  LK.add({
    id: 'hw4-1d', topic: 'diode', symset: 'hw', src: hw(4, '1(d)', '15%'),
    title: 'Half-wave rectifier with a smoothing capacitor → maximum and minimum',
    params: { A: p(5, 'V', null, 0, pk([5, 8, 10])), f: p(1000, 'Hz', null, 0, pk([500, 1000, 2000])), Vd: p(0.7, 'V'), C: p(1000e-9, 'F', 'α', 1e-9, pk([1e-6, 2.2e-6, 4.7e-6])), RL: p(1000, 'Ω', 'γ', 1, rR(1000, 4700)) },
    ask: 'V<sub>S</sub> is a sinewave of amplitude A and frequency f. The diode has a threshold voltage V<sub>d</sub>. Calculate the maximum and minimum values of V<sub>out</sub>(t) in steady state.',
    fig: (v) => F.h4d(v),
    calc: (v) => { const m = h4d(v); return { ...m, vout: undefined, offDeg: deg(m.thOff), onDeg: deg(m.thOn) - 360 }; },
    answers: [{ k: 'Vmax', label: 'Maximum of V<sub>out</sub>', unit: 'V' }, { k: 'Vmin', label: 'Minimum of V<sub>out</sub>', unit: 'V' }],
    tran: (v) => ({ net: [['V', '1', '0', (t) => v.A * Math.sin(TAU * v.f * t)], ['D', '1', '2', v.Vd], ['C', '2', '0', v.C], ['R', '2', '0', v.RL]], t0: 0, t1: 6 / v.f, steps: 60000, tol: 1e-2, probe: (r) => ({ Vmax: r.max('2', 4 / v.f, 6 / v.f), Vmin: r.min('2', 4 / v.f, 6 / v.f) }) }),
    hints: ['Maximum: the capacitor charges to the peak of the sine, less one diode drop.', 'Minimum: after the peak the diode is off and the capacitor discharges into R<sub>L</sub> until the next rising sine catches it.'],
    sol: (v, a) => { const m = h4d(v), T0 = a.T0;
      return step('1 · Maximum', D(T`V_{max} = A - V_d = ${gt(v.A, 'V')} - ${U.num(v.Vd, 2)} = \boxed{${st(a.Vmax, 'V')}}`), 'Near the top of the sine the diode conducts and the capacitor follows the source, one diode drop below it.') +
        step('2 · After the peak the diode switches off', D(T`\tau = R_LC = ${n4(v.RL)}\times${gt(v.C, 'F')} = ${st(a.tau, 's', 4)} \qquad T = \frac{1}{f} = ${st(a.T0, 's', 4)}`) + D(T`V_{out}(t) = V_{off}\,e^{-(t - t_{off})/\tau}`),
          'The sine falls away faster than the capacitor can discharge. The diode is then reverse biased, and the capacitor is alone with R<sub>L</sub>: a plain RC discharge.') +
        step('3 · Quick estimate (what to write if time is short)', D(T`V_{min} \approx V_{max}\,e^{-T/\tau} = ${st(a.Vmax, 'V', 4)}\times e^{-${n4(T0 / a.tau)}} = ${st(a.est, 'V')}`), 'Assume it discharges for one whole period before the next peak tops it up. This is a little too low, because the diode really comes back on before the period is over.') +
        step('4 · Exact: where the rising sine catches the exponential', S.plot({ w: 380, h: 200, x: [0, 2.6 * T0], y: [-v.A * 1.1, v.A * 1.15], curves: [{ f: (t) => v.A * Math.sin(a.w0 * t), c: 'var(--muted)', dash: 1, w: 1.4 }, { f: m.vout }], marks: [{ y: a.Vmax, t: U.num(a.Vmax) }, { y: a.Vmin, t: U.num(a.Vmin) }], xm: [{ x: T0, t: 'T' }, { x: 2 * T0, t: '2T' }], yl: 'Vout', xl: 't' }) +
          D(T`A\sin(\omega t) - V_d = V_{off}\,e^{-(t - t_{off})/\tau}`) + D(T`\text{off at } ${n4(a.offDeg)}^\circ\ (V_{off} = ${st(a.Voff, 'V', 4)}), \quad \text{on again at } ${n4(a.onDeg)}^\circ \text{ of the next cycle} \;\Rightarrow\; V_{min} = \boxed{${st(a.Vmin, 'V')}}`),
          'The diode switches off just after the 90° peak, when its current reaches zero. It switches on again when the source minus V<sub>d</sub> climbs back up to the capacitor voltage. That equation has no neat solution: solve it by trial on the calculator (try angles until the two sides match), or read it from LTspice. The discharge lasts ' + U.si(a.tDis, 's') + ', not the full ' + U.si(T0, 's') + '.') +
        trap('The minimum is <b>not</b> zero and not −A. Once the capacitor is charged, the output never follows the sine down.') +
        tip('In the exam, steps 1 to 3 carry the method marks. The bigger τ is compared with T, the closer the quick estimate gets: here τ/T = ' + U.num(a.tau / T0, 3) + '.'); },
  });

  // ---------------------------------------------------------------- HW 4 Q2  op-amp filter with R + L input
  F.h4q = (v, x = {}) => w(S.Vac([40, 130], [40, 240], { lab: 'Vs', side: 'left' }) + S.R([40, 130], [130, 130], { lab: 'R1', val: val(x, v, 'R1', 'Ω') }) + S.L([130, 130], [220, 130], { lab: 'L2', val: val(x, v, 'L2', 'H') }) +
    S.wire([[220, 130], [250, 130]]) + S.opamp([250, 144]) + S.wire([[250, 158], [244, 158], [244, 240]]) + S.wire([[220, 130], [220, 40]]) + S.R([220, 40], [340, 40], { lab: 'R3', val: val(x, v, 'R3', 'Ω') }) +
    S.C([220, 100], [340, 100], { lab: 'C4', val: val(x, v, 'C4', 'F') }) + S.wire([[340, 40], [340, 144]]) + S.wire([[310, 144], [400, 144]]) + S.wire([[40, 240], [244, 240]]) + S.gnd([150, 240]) +
    S.dot([220, 130]) + S.dot([220, 100]) + S.dot([340, 100]) + S.dot([340, 144]) + S.flag([220, 130], '2', 'down') + S.flag([400, 144], '3', 'right') + S.vmark([400, 168], [400, 226], 'Vout', { dx: 24 }), 470, 275);
  const h4q = (v) => { const t1 = v.R3 * v.C4, t2 = v.L2 / v.R1, G0 = v.R3 / v.R1, Hm = (wv) => G0 / Math.sqrt((1 + (wv * t1) ** 2) * (1 + (wv * t2) ** 2)), s = t1 * t1 + t2 * t2;
    const w3 = Math.sqrt(2 / (s + Math.sqrt(s * s + 4 * t1 * t1 * t2 * t2))); return { t1, t2, G0, w1: TAU * v.f1, Hm1: Hm(TAU * v.f1), w3, f3: w3 / TAU, f3a: 1 / (TAU * t1), Am: G0 / Math.SQRT2, a1: deg(Math.atan(w3 * t1)), a2: deg(Math.atan(w3 * t2)) }; };
  LK.add({
    id: 'hw4-q2', topic: 'opamp', symset: 'hw', src: hw(4, '2', '40 marks'),
    title: 'Op-amp amplifier: transfer function, gain, 3 dB frequency, V<sub>out</sub>(t)',
    params: { R1: p(1200, 'Ω', 'θ', 1, rR()), L2: p(1200e-9, 'H', 'δ', 1e-9, pk([1e-6, 1e-3, 4.7e-3])), R3: p(2200, 'Ω', 'ε', 1, rR()), C4: p(2200e-12, 'F', 'γ', 1e-12, pF()), f1: p(1000, 'Hz') },
    ask: '(a) Find the transfer function H(f) = V<sub>out</sub>/V<sub>s</sub> in symbols. Calculate (b) the magnitude of the gain at f<sub>1</sub>, (c) the 3 dB frequency f<sub>3dB</sub>, and (d) the output V<sub>out</sub>(t) = V<sub>m</sub> sin(2πf<sub>3dB</sub>t + φ) when V<sub>s</sub>(t) = sin(2πf<sub>3dB</sub>t) volts.',
    fig: (v) => F.h4q(v),
    calc: (v) => { const m = h4q(v); return { ...m, ph: 180 - m.a1 - m.a2 }; },
    answers: [{ k: 'Hm1', label: '|H(f<sub>1</sub>)|', unit: '' }, { k: 'f3', label: 'f<sub>3dB</sub>', unit: 'Hz' }, { k: 'Am', label: 'V<sub>m</sub>', unit: 'V' }, { k: 'ph', label: 'φ', unit: '°' }],
    ac: (v) => ({ w: TAU * v.f1, net: [['V', '1', '0', 1], ['R', '1', 'x', v.R1], ['L', 'x', '2', v.L2], ['R', '2', '3', v.R3], ['C', '2', '3', v.C4], ['OP', '0', '2', '3']], probe: (s, c) => ({ Hm1: c.abs(s.v('3')) }) }),
    chk: (v, a, { ac, cx }) => { const s = ac([['V', '1', '0', 1], ['R', '1', 'x', v.R1], ['L', 'x', '2', v.L2], ['R', '2', '3', v.R3], ['C', '2', '3', v.C4], ['OP', '0', '2', '3']], a.w3); return [['Vm at f3dB', cx.abs(s.v('3')), a.Am], ['phase at f3dB', cx.deg(s.v('3')), a.ph]]; },
    hints: ['The + input is on ground, so the − input (node 2) is at 0 V. KCL there.', 'At the 3 dB frequency the gain has dropped to 1/√2 of its low-frequency value.'],
    sol: (v, a) => { const small = a.t2 < a.t1 / 100;
      return step('1 · Virtual ground', D(T`V_+ = 0 \;\Rightarrow\; V_- = e_2 = 0`), 'The + input is wired to ground and there is feedback, so the op-amp holds the − input at 0 V too.') +
        step('2 · KCL at node 2', cfig({ R1: 'a', L2: 'a', R3: 'b', C4: 'c' }, () => F.h4q(v, { noval: true })) + D(T`${ca(T`\frac{V_s}{R_1 + j\omega L_2}`)} + ${cb(T`\frac{V_{out}}{R_3}`)} + ${cc('j\\omega C_4\\,V_{out}')} = 0`), 'Three branches meet at node 2, which is at 0 V: the input branch (R<sub>1</sub> and L<sub>2</sub> in series), R<sub>3</sub> and C<sub>4</sub>. No current enters the op-amp.') +
        step('3 · (a) Transfer function', D(T`\boxed{H(f) = \frac{V_{out}}{V_s} = -\frac{R_3}{R_1}\cdot\frac{1}{\big(1 + j\omega R_3C_4\big)\big(1 + j\omega L_2/R_1\big)}} \qquad \omega = 2\pi f`), 'Solve step 2 for V<sub>out</sub>/V<sub>s</sub>. Take R<sub>1</sub> out of the input branch and R<sub>3</sub> out of the feedback, so each bracket has the form 1 + jωτ.') +
        step('4 · Two time constants', D(T`\tau_1 = R_3C_4 = ${st(a.t1, 's', 4)} \qquad \tau_2 = \frac{L_2}{R_1} = ${st(a.t2, 's', 4)} \qquad \frac{R_3}{R_1} = ${n4(a.G0)}`), small ? 'τ<sub>2</sub> is thousands of times smaller than τ<sub>1</sub>. Its bracket stays at 1 until far above the frequencies in this question.' : 'Each bracket starts to matter when ωτ gets near 1.') +
        step('5 · (b) Gain at f<sub>1</sub>', D(T`|H(f_1)| = \frac{R_3/R_1}{\sqrt{1 + (\omega\tau_1)^2}\,\sqrt{1 + (\omega\tau_2)^2}} = \frac{${n4(a.G0)}}{\sqrt{1 + ${U.num((a.w1 * a.t1) ** 2, 3)}}\,\sqrt{1 + ${U.num((a.w1 * a.t2) ** 2, 3)}}} = \boxed{${n4(a.Hm1)}}`), 'At ' + U.given(v.f1, 'Hz') + ', ω = ' + U.num(a.w1, 4) + ' rad/s. The minus sign is a phase of 180° and does not change the magnitude.') +
        step('6 · (c) 3 dB frequency', D(T`\big(1 + (\omega\tau_1)^2\big)\big(1 + (\omega\tau_2)^2\big) = 2`) + (small ? D(T`\omega_{3dB} \approx \frac{1}{\tau_1} \;\Rightarrow\; f_{3dB} = \frac{1}{2\pi R_3C_4} = \boxed{${st(a.f3, 'Hz')}}`) : D(T`\tau_1^2\tau_2^2\,x^2 + (\tau_1^2 + \tau_2^2)\,x - 1 = 0 \quad (x = \omega^2) \;\Rightarrow\; \omega_{3dB} = ${n4(a.w3)}\ \mathrm{rad/s} \;\Rightarrow\; f_{3dB} = \boxed{${st(a.f3, 'Hz')}}`)),
          '3 dB down means |H| has fallen to 1/√2 of its low-frequency value R<sub>3</sub>/R<sub>1</sub>. So the two brackets under the square roots must multiply to 2.' + (small ? ' The second bracket is 1.000, so the first one must be 2: ωτ<sub>1</sub> = 1.' : ' Multiply out: it is a quadratic in ω². Take the positive root.')) +
        step('7 · (d) Output at f<sub>3dB</sub>', D(T`V_m = \frac{R_3/R_1}{\sqrt2}\times 1 = \boxed{${st(a.Am, 'V')}} \qquad \varphi = 180^\circ - \tan^{-1}(\omega\tau_1) - \tan^{-1}(\omega\tau_2) = 180^\circ - ${n4(a.a1)}^\circ - ${U.num(a.a2, 3)}^\circ = \boxed{${st(a.ph, '°')}}`) +
          D(T`V_{out}(t) = ${n4(a.Am)}\,\sin\!\big(2\pi\times${n4(a.f3)}\,t + ${n4(a.ph)}^\circ\big)\ \mathrm{V}`), 'Amplitude: the input (1 V) times |H|. Phase: 180° from the minus sign, then each bracket on the bottom takes away tan⁻¹(ωτ).') +
        tip('Same pattern as every inverting filter on the past papers: virtual ground, one KCL, H = −Z<sub>f</sub>/Z<sub>in</sub>. Here Z<sub>in</sub> = R<sub>1</sub> + jωL<sub>2</sub> and Z<sub>f</sub> = R<sub>3</sub> ∥ C<sub>4</sub>.'); },
  });
  B.hwF = Object.assign(B.hwF || {}, F);
})(typeof window !== 'undefined' ? window : globalThis);
