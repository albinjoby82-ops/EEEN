// The exam path: six topics in study order, each split into QUESTION TYPES.
// One type = one page: the first question is worked, the next two are done alone, the rest are folded away.
// Types are ordered most common first. Rare ones sit at the bottom of their topic.
(function (G) {
  const { B, LK } = G;
  const { D, T } = B;
  const chk = (q, a) => ({ q, a });
  const topicCards = (id) => { const t = LK.topics.filter(x => x.id === id)[0]; return t ? t.cards() : []; };

  // ty(id, name, spot, steps, mins, qs, more, extra)
  //   spot  = how to recognise this type on the paper (always shown)
  //   steps = the pattern: the moves that never change (closed until opened)
  //   qs    = [worked, alone, alone]   more = folded extras
  //   x.hw  = this year's homework questions of this type (and their exam-style twins), shown after qs
  //   x.phw = LAST year's homework questions of this type: extra practice only. They are folded away with `more`,
  //           are not counted on the page, and never touch the stars, the HW badges, the minutes or the plan.
  const ty = (id, name, spot, steps, mins, qs, more = [], x = {}) => ({ id, name, spot, steps, mins, qs, more, ...x });

  const PATH = [
    // ------------------------------------------------------------------ 1 DC
    { id: 'dc', col: 'c1', name: 'DC circuits', days: 'Wed 9',
      weight: 'A Q1 part in every paper (20 marks). AUT25 had two. Q3 in 2 papers.',
      zero: { h: 'Start here: what every DC question is', body: `<p><b>Voltage</b> = push, in volts. It is always measured <b>between two points</b>.</p>
        <p><b>Current</b> = flow, in amps. It goes <b>through</b> a part.</p>
        <p><b>Node</b> = a junction. Every point on one wire is the same voltage. <b>Ground</b> is the node we call 0 V.</p>
        ${D(T`V = IR \qquad\text{current through a resistor} = \frac{V_{\text{one end}} - V_{\text{other end}}}{R}`)}
        <p><b>The whole topic in one line:</b> find the voltage of the unknown node, and Ohm's law gives everything else.</p>
        <p><b>KCL:</b> what flows into a node flows out. That one rule finds the node voltage.</p>`,
        check: chk('A 2 kΩ resistor has 7 V on one end and 3 V on the other. What current flows, and which way?', '(7 − 3)/2 kΩ = 2 mA, from the 7 V end to the 3 V end.') },
      types: [
        ty('dc-node', 'One unknown node: KCL once',
          'Resistors meet at <b>one</b> node you do not know. Every other node is ground or pinned by a source.',
          ['Ground at the bottom. Call the unknown node <b>e</b>.', 'KCL at e: add up the current leaving through each resistor, (e − V<sub>other end</sub>)/R. A current source pushes its current straight in.', 'One equation, one unknown: solve for e.', 'They ask for something else (a current, V between two nodes)? Get it from e with Ohm\'s law.', 'Sine sources: same steps, the sin and cos ride along. Put t<sub>0</sub> in last, calculator in <b>radians</b>.'],
          45, ['aut24-1a', 'aut22-1b', 'spr25-1a'], ['spr23-1b', 'spr21-1b'], { hw: ['hw1-1a', 'hw1-1b', 'hwx-node-ps', 'hwx-node-b4'], phw: ['ph0-1a', 'ph0-1b', 'ph0-1c', 'ph0-2', 'ph1-1a', 'ph1-1b'] }),
        ty('dc-thev', 'Thévenin and Norton equivalents',
          'The words "Thévenin equivalent" or "Norton equivalent", <b>or</b> one awkward resistor in the middle (a bridge) that you can lift out.',
          ['Lift out the load (the part between A and B).', 'V<sub>th</sub> = the voltage between A and B with nothing connected. For a bridge that is two plain dividers.', 'R<sub>th</sub> = resistance seen from A–B with voltage sources shorted and current sources opened.', 'Diamond (controlled) source? Leave it in. Put a test voltage V<sub>t</sub> on A–B, find the current I<sub>t</sub>. R<sub>th</sub> = V<sub>t</sub>/I<sub>t</sub>.', 'Put the load back: I = V<sub>th</sub>/(R<sub>th</sub> + R<sub>load</sub>).'],
          45, ['aut25-1a', 'aut25-1b', 'new-dc-thev'], [], { drill: 'thevres', hw: ['hw1-1d', 'hw2-1c', 'hwx-thev-n', 'hwx-thev-b'], phw: ['ph0-1d', 'ph1-1d', 'ph2-1c', 'ph2-1d'] }),
        ty('dc-two', 'Two unknown nodes: two KCL equations',
          '<b>Two</b> nodes you do not know, with a resistor joining them (a ladder).',
          ['Name them e<sub>1</sub> and e<sub>2</sub>.', 'KCL at node 1. KCL at node 2. Each is "currents leaving add to zero".', 'Tidy into two equations. Work in kΩ and mA to keep the numbers small.', 'Solve the pair (Cramer\'s rule, or the calculator\'s equation mode).'],
          45, ['aut23-1b', 'spr24-1b', 'new-dc-two']),
        ty('dc-super', 'Floating source (supernode)',
          'A voltage source with <b>neither end on ground</b>.',
          ['What do the sources fix? A source to ground pins its node.', 'The floating source pins the <b>difference</b>: e<sub>a</sub> − e<sub>b</sub> = V. So one unknown, not two.', 'Draw a bubble round the floating source. KCL for the currents leaving the whole bubble.', 'Solve for the one unknown.'],
          60, ['aut21-1b', 'spr22-1b', 'new-dc-super', 'new-dc-super2', 'new-dc-super3']),
        ty('dc-gm', 'g<sub>m</sub> amplifier',
          'A diamond source labelled g<sub>m</sub>·v<sub>gs</sub>, and a gate with i<sub>g</sub> = 0. Asks for H = V<sub>o</sub>/V<sub>s</sub> and a gain in dB.',
          ['i<sub>g</sub> = 0, so no drop on R<sub>s</sub>: v<sub>g</sub> = V<sub>s</sub>.', 'The diamond\'s current is the only current in R<sub>1</sub>: v<sub>R1</sub> = g<sub>m</sub>v<sub>gs</sub>R<sub>1</sub>.', 'v<sub>gs</sub> = v<sub>g</sub> − v<sub>R1</sub>. It contains itself, so collect and solve.', 'V<sub>o</sub> = −g<sub>m</sub>v<sub>gs</sub>R<sub>2</sub>. Divide by V<sub>s</sub> for H.', 'dB to a ratio: |H| = 10<sup>dB/20</sup>. Then solve for g<sub>m</sub>.'],
          100, ['aut23-3', 'spr24-3', 'new-dc-gm'], [], { big: true, hw: ['hw2-1b', 'hwx-gm-in'], phw: ['ph2-1b'] }),
        ty('dc-pow', 'Power in a source',
          'Asks for the <b>power</b> in a source, not a voltage or current.',
          ['Find the one current through the source.', 'Current enters at the + terminal: the source <b>absorbs</b> P = VI.', 'Current leaves at the + terminal: it <b>delivers</b> power (absorbed power is negative).'],
          0, ['spr21-1a', 'd-psrc']),
        ty('dc-sup', 'Superposition: one source at a time',
          'The word <b>superposition</b>, or it asks for the answer "due to each source acting alone".',
          ['Switch off every source but one. A voltage source that is off is a <b>wire</b>. A current source that is off is a <b>gap</b>.', 'Solve that simpler circuit for the thing asked. Series and parallel is usually enough.', 'Keep the arrow pointing the same way every time. A current against the arrow is negative.', 'Repeat for each source.', 'Add the answers, with their signs.'],
          65, ['hw1-1c', 'hwx-sup-v', 'hwx-sup2', 'hwx-sup-pwr', 'hwx-sup3'], [], { phw: ['ph1-1c'] }),
        ty('dc-vcvs', 'Amplifier built from a controlled voltage source',
          'A diamond <b>voltage</b> source worth A × (a voltage somewhere else). Asks for the open-circuit voltage, the short-circuit current, or V<sub>out</sub> with a load.',
          ['The control terminals draw no current. So the input side is a plain divider.', 'Write the control voltage v<sub>d</sub> using the node voltages.', 'KCL at the output. v<sub>d</sub> contains V<sub>out</sub>, so collect V<sub>out</sub> on one side.', 'Open circuit: no load current. Short circuit: V<sub>out</sub> = 0, which makes the feedback voltage zero too.', 'With a load: R<sub>out</sub> = V<sub>o/c</sub> / I<sub>s/c</sub>, then a divider with R<sub>L</sub>.'],
          85, ['hw1-q2', 'hwx-vcvs-g', 'hwx-vcvs-inv', 'hwx-vcvs-in', 'hwx-vcvs-fol'], [], { big: true, phw: ['ph1-2'] }),
      ] },

    // ------------------------------------------------------------------ 2 Impedance
    { id: 'imp', col: 'c3', name: 'Impedance & phasors', days: 'Thu 10',
      weight: 'A Q1 part in 8 of 10 papers (20 marks). You need it for all of op-amps and AC power.',
      zero: { h: 'Start here: sine waves and j', body: `<p>A sine wave has three numbers: <b>size</b> A, <b>speed</b> ω, <b>shift</b> φ.</p>
        ${D(T`v(t) = A\cos(\omega t + \varphi) \qquad \omega = 2\pi f`)}
        <p>In a circuit of R, L and C, every voltage and current is a sine at the <b>same frequency</b>. Only the size and the shift change.</p>
        <p>So each signal needs just two numbers, size and angle. One complex number holds both.</p>
        ${D(T`a + jb \;\longleftrightarrow\; \text{size}\;\sqrt{a^2+b^2},\quad \text{angle}\;\tan^{-1}\!\frac{b}{a}`)}
        <p><b>j</b> is a quarter turn (90°). j² = −1 and 1/j = −j.</p>
        <p><b>Multiply:</b> sizes multiply, angles add. <b>Divide:</b> sizes divide, angles subtract.</p>`,
        check: chk('What are the size and angle of 3 + j4?', 'Size 5, angle tan⁻¹(4/3) = 53.1°.') },
      types: [
        ty('imp-series', 'Series R, L, C: |Z| and phase',
          'R, L and C in one line between two terminals. Asks for the magnitude and phase of Z (or Y) at a frequency.',
          ['ω = 2πf.', 'Reactances: X<sub>L</sub> = ωL and X<sub>C</sub> = 1/(ωC).', 'Series, so add: Z = R + j(X<sub>L</sub> − X<sub>C</sub>).', '|Z| = √(R² + X²) and θ = tan⁻¹(X/R).', 'Asked for Y? |Y| = 1/|Z| and the angle changes sign.', 'Asked for a frequency? Write the condition (for example ωL = R) and solve for ω, then f = ω/2π.'],
          45, ['aut21-1d', 'spr21-1d', 'spr23-1d'], ['spr22-1d', 'aut22-1d'], { hw: ['hw3-1a', 'hwx-ser-45'], phw: ['ph3-1a'] }),
        ty('imp-mix', 'Series and parallel mixed',
          'The path <b>splits</b>: two parts share both ends (parallel), and that pair sits in line with the rest.',
          ['Mark the parallel pair.', 'Reactances at this frequency.', 'The pair: Z<sub>p</sub> = Z<sub>a</sub>Z<sub>b</sub>/(Z<sub>a</sub> + Z<sub>b</sub>). Multiply top and bottom by the conjugate to get a + jb.', 'Add the series parts: real to real, imaginary to imaginary.', '|Z| and θ, the same last two moves as always.'],
          45, ['aut25-1d', 'new-imp-mix', 'new-imp-cur'], [], { hw: ['hw3-1b', 'hw3-1c', 'hw4-1c', 'hwx-mix-i', 'hwx-lad-v'], phw: ['ph3-1b'] }),
        ty('imp-formula', 'Write a formula for Z(jω)',
          '"Write a formula" or "analytical expression". The answer is <b>symbols only</b>, no numbers.',
          ['Spot the structure: which parts are in series, which branches are in parallel.', 'Each part: R, jωL, 1/(jωC). Series inside a branch: add the impedances.', 'Parallel branches: add the <b>admittances</b> (Y = 1/Z).', 'Wanted Z? Flip the final Y.', 'Check it: at very low frequency a capacitor is a gap. Does your formula agree?'],
          45, ['aut24-1c', 'spr25-1c', 'new-imp-formula']),
      ] },

    // ------------------------------------------------------------------ 3 Op-amps
    { id: 'opamp', col: 'c5', name: 'Op-amps & transfer functions', days: 'Thu 10 – Fri 11',
      weight: 'Q2 in every paper (50 marks), plus a Q1 part in 7 of 10 (20 marks). The biggest topic.',
      zero: { h: 'Start here: what an op-amp does', body: `<p>An op-amp is the triangle: two inputs (+ and −), one output.</p>
        <p>When a part connects the output back to the − input (<b>feedback</b>), the op-amp moves its output until the two inputs are equal.</p>
        <p><b>Rule 1:</b> no current goes into either input. <b>Rule 2:</b> V<sub>−</sub> = V<sub>+</sub>.</p>
        <p>Every op-amp question: write V<sub>+</sub>, set V<sub>−</sub> equal to it, then KCL at the − input.</p>
        <p><b>Transfer function</b> H = V<sub>out</sub>/V<sub>in</sub>. It is a complex number that changes with frequency: its size is the gain, its angle is the phase shift.</p>
        ${D(T`\text{gain in dB} = 20\log_{10}|H| \qquad 20\,\mathrm{dB} = \times 10 \qquad 0\,\mathrm{dB} = \times 1 \qquad -3\,\mathrm{dB} = \times 0.707`)}`,
        check: chk('An amplifier has |H| = 100. What is that in dB?', '20 log₁₀(100) = 40 dB.') },
      types: [
        ty('op-invlp', 'Inverting low-pass filter',
          'The + input is on ground. A resistor feeds the − input. The feedback is a resistor with a capacitor across it.',
          ['+ input is at 0 V, so the − input is at 0 V too (virtual ground).', 'KCL at the − input: V<sub>in</sub>/R<sub>in</sub> = −V<sub>out</sub>/Z<sub>f</sub>.', 'Feedback: Z<sub>f</sub> = R<sub>f</sub> ∥ C = R<sub>f</sub>/(1 + jωR<sub>f</sub>C).', 'H = −(R<sub>f</sub>/R<sub>in</sub>) · 1/(1 + jωR<sub>f</sub>C).', 'DC gain = 20 log(R<sub>f</sub>/R<sub>in</sub>). 3 dB bandwidth: f = 1/(2πR<sub>f</sub>C).', 'V<sub>out</sub>(t): amplitude × |H|, phase + ∠H. The minus sign is worth 180°.'],
          45, ['aut22-1e', 'aut23-1e', 'aut21-1e'], ['spr24-1e', 'spr22-1e', 'spr23-1e'], { hw: ['hw4-q2', 'hwx-inv-0db'] }),
        ty('op-nonin', 'Non-inverting: divider, then gain',
          'The signal goes to the <b>+ input</b>, usually through an RC divider. The feedback parts hang off the − input.',
          ['Split it into two blocks.', 'Block 1, the divider to the + input: V<sub>+</sub> = V<sub>in</sub> · Z<sub>bottom</sub>/(Z<sub>top</sub> + Z<sub>bottom</sub>).', 'Block 2, non-inverting gain: 1 + Z<sub>f</sub>/Z<sub>g</sub>.', 'Multiply the blocks: H = block 1 × block 2.', 'Numbers at the frequency: |H| and ∠H. Then V<sub>out</sub>(t).', 'Two sine waves in? Do each at its own frequency, then add the two outputs.'],
          100, ['aut25-2', 'aut22-2', 'spr23-2'], ['spr21-1e'], { big: true }),
        ty('op-twonode', 'Filter with an inside node: H(ω), then f<sub>0</sub> from a phase',
          'A 50-mark Q2 with an extra node inside the filter. Derive H(ω), then find the frequency where the phase is a given angle.',
          ['The op-amp rules give one voltage for free: virtual ground (0 V), or a follower (V<sub>out</sub> = V<sub>+</sub>).', 'KCL at each of the two nodes.', 'Put one equation into the other. Tidy to H(ω) = top/bottom.', 'Phase condition. ±90°: the real part of the bottom is zero. 45° or 135°: real part = imaginary part.', 'Solve for ω<sub>0</sub>, then f<sub>0</sub> = ω<sub>0</sub>/2π.', '|H| and ∠H at f<sub>0</sub> give V<sub>out</sub>(t).'],
          100, ['aut24-2', 'spr25-2', 'aut23-2'], ['spr24-2'], { big: true }),
        ty('op-diff', 'Two inputs: superposition',
          '<b>Two sources</b>, one on each side of the op-amp.',
          ['One source at a time. The other one becomes 0 V (a wire to ground).', 'V<sub>s1</sub> alone: plain inverting amp, −Z<sub>f</sub>/Z<sub>i</sub>.', 'V<sub>s2</sub> alone: divider to the + input, then the non-inverting gain.', 'Add the two outputs. Same frequency: add them as complex numbers.', 'At DC a capacitor is a gap: delete it first.'],
          100, ['aut21-2', 'spr22-2', 'new-op-sum'], [], { big: true }),
        ty('op-passive', 'Passive RLC filter (no op-amp)',
          'A transfer function question with <b>no op-amp</b>: source, R, L, C and a load.',
          ['It is a divider with impedances.', 'Clear the fractions to get (a + jb)/(c + jd).', '|H| = size of top / size of bottom. ∠H = angle of top − angle of bottom.', 'sin to cos: sin(x) = cos(x − 90°).'],
          45, ['spr21-2'], [], { big: true, hw: ['hw3-q2', 'hwx-h3q-r1'] }),
        ty('op-res', 'Op-amp with resistors only',
          'An op-amp with <b>no capacitor or inductor</b>: every other part is a resistor. Asks for a node voltage or a current.',
          ['Rule 2: V<sub>−</sub> = V<sub>+</sub>. Call that voltage e.', 'The − input sits on a divider from the output. That links V<sub>out</sub> to e.', 'KCL at the + input node. No current enters the op-amp.', 'Solve for e, then read off what is asked.'],
          60, ['hw2-q2', 'hwx-opres-bal', 'hwx-opres-ni'], [], { big: true, phw: ['ph2-2'] }),
      ] },

    // ------------------------------------------------------------------ 4 Diodes
    { id: 'diode', col: 'c6', name: 'Diode circuits', days: 'Fri 11 – Sat 12',
      weight: 'In every paper: Q3 in 5 papers (50 marks), a Q1 part in the other 5 (20 marks).',
      zero: { h: 'Start here: a diode is a one-way valve', body: `<p>The arrow in the symbol is the only direction current may flow.</p>
        <p><b>ON:</b> it acts like a wire (ideal diode) or a small fixed drop the paper gives you (0.5 V to 0.7 V).</p>
        <p><b>OFF:</b> it acts like a gap. No current at all.</p>
        <p><b>Every diode question:</b> decide ON or OFF for each part of the input. After that it is a plain resistor circuit.</p>
        <p><b>The test:</b> pretend it is OFF. Work out the voltage across it. If the arrow side (anode) is higher than the bar side by the drop, it is really ON.</p>`,
        check: chk('A diode with a 0.6 V drop has 2 V on its anode and 1.8 V on its cathode. On or off?', 'Off. It only has 0.2 V across it, less than the 0.6 V it needs.') },
      types: [
        ty('di-clip', 'Two-diode clipper',
          'Two diode-plus-battery branches across the output, pointing <b>opposite ways</b>.',
          ['Both diodes off: no current in R<sub>s</sub>, so V<sub>out</sub> = V<sub>in</sub>.', 'Upper limit: one diode turns on when V<sub>out</sub> reaches its battery. V<sub>out</sub> is held there.', 'Lower limit: the same for the other branch.', 'Compare with the sine\'s peaks. If the sine never reaches a limit, nothing is clipped on that side.', 'Period = 1/f. Sketch: the sine with flat tops at the limits.'],
          75, ['aut22-3', 'aut23-1d', 'spr24-1d'], ['spr23-3'], { big: true }),
        ty('di-rect', 'Rectifiers and smoothing',
          'A diode <b>in series</b> with the load (or four in a diamond). Often a capacitor across the load.',
          ['Positive half: diode on, the load sees the source (less any diode drop, and a divider if there is R<sub>s</sub>).', 'Negative half: diode off, the load gets nothing.', 'Maximum = the peak that gets through. Period: half-wave 1/f, bridge 1/(2f).', 'Capacitor: it charges to the peak, the diode switches off, and it droops slowly through the load.', 'Transformer in front? Secondary voltage = primary ÷ turns ratio. Do that first.'],
          90, ['spr22-3', 'aut21-3', 'aut25-1e'], [], { big: true, hw: ['hw4-1d', 'hwx-rect-c'] }),
        ty('di-onoff', 'Is the diode on or off?',
          'One diode, DC values, a "forward voltage drop" given, and two cases to work out.',
          ['Pretend the diode is OFF. No current flows in its branch.', 'Find the voltage across the diode in that state.', 'Forward voltage above the drop? Then it is ON: replace it with the fixed drop.', 'Read off the node voltage.'],
          45, ['aut24-1e', 'spr25-1e', 'new-di-or'], [], { hw: ['hw4-1b', 'hwx-di-up'] }),
        ty('di-clamp', 'Diode clamp',
          'A capacitor <b>in series</b> with the signal, then a diode to a battery.',
          ['The diode charges the capacitor to a fixed voltage, then stays off.', 'The capacitor now acts like a battery in series.', 'Output = input shifted up or down. The shape does not change.', 'Divide by the resistor for its current. Average = the shift.'],
          0, ['spr21-3'], [], { big: true }),
      ] },

    // ------------------------------------------------------------------ 5 AC power
    { id: 'pow', col: 'c4', name: 'AC power & transformers', days: 'Sat 12 – Sun 13',
      weight: 'A Q1 part in 9 of 10 papers (20 marks). Q3 in AUT24 and SPR25 (50 marks).',
      zero: { h: 'Start here: average power and what a transformer does', body: `<p>Power = volts × amps. With sine waves it wobbles, so the exam asks for the <b>average</b>.</p>
        <p><b>Only resistors use up average power.</b> Inductors and capacitors store energy and hand it back.</p>
        ${D(T`P = \tfrac12\,I_{pk}^2\,R`)}
        <p>I<sub>pk</sub> is the <b>peak</b> current through that resistor. So every question is: find the peak current in the resistor.</p>
        <p>A <b>transformer</b> is two coils. It swaps voltage for current by the turns ratio n = N<sub>1</sub>/N<sub>2</sub>, and makes a load look n² times bigger.</p>`,
        check: chk('A peak current of 20 mA flows in 100 Ω. Average power?', '½ × (0.02)² × 100 = 20 mW.') },
      types: [
        ty('pw-xfmr', 'Transformer: average power in the load',
          'Two coils (N<sub>1</sub> : N<sub>2</sub>) between the source and the load. Asks for average power.',
          ['Turns ratio n = N<sub>1</sub>/N<sub>2</sub>.', 'With R<sub>s</sub>: move the load to the source side, R′ = n²R<sub>L</sub>. Then I<sub>1</sub> = V<sub>m</sub>/(R<sub>s</sub> + R′).', 'No R<sub>s</sub>: step the voltage down, V<sub>2</sub> = V<sub>1</sub>/n, and work on the load side.', 'Peak current in the load resistor.', 'P = ½ I<sub>pk</sub>² R.'],
          45, ['aut21-1a', 'aut23-1a', 'spr22-1a'], ['spr24-1a']),
        ty('pw-max', 'Maximum power transfer',
          'The words <b>"maximum power"</b>.',
          ['Write what the source sees: R<sub>s</sub> + everything else in the loop.', 'Condition 1: the reactances cancel, ωL = 1/(ωC).', 'Condition 2: the resistances match. With a transformer: n²R<sub>L</sub> = R<sub>s</sub>.', 'Solve for what is asked (C, or the turns ratio).', 'Power: once the reactances cancel only resistors are left. I = V<sub>m</sub>/(R<sub>s</sub> + R<sub>load</sub>), then P = ½I²R<sub>load</sub>.'],
          45, ['aut24-1d', 'spr25-1d', 'aut25-1c'], [], { hw: ['hw4-1a', 'hwx-pmax-n'] }),
        ty('pw-avg', 'Average power in a load',
          'Source, R<sub>s</sub>, and a load made of R with L or C. No transformer. Asks for average power in the load.',
          ['Reactance of the L or C at this frequency.', 'Series load: total impedance, then I<sub>pk</sub> = V<sub>m</sub>/|Z<sub>total</sub>|.', 'Parallel load: find the peak voltage across the load instead.', 'P = ½ I<sub>pk</sub>² R, or V<sub>pk</sub>²/(2R). Only the resistor counts.'],
          45, ['aut22-1a', 'spr23-1a', 'new-pw-src'], [], { hw: ['hw3-1d', 'hwx-pavg-r1'] }),
        ty('pw-q3', 'Transformer feeding an RLC load',
          'A 50-mark question: source and R<sub>s</sub>, a transformer, then a load of R, L and C. Derive Z<sub>load</sub>, then a node voltage.',
          ['Z<sub>load</sub>(jω): spot series and parallel, write it, simplify.', 'Numbers at f: real part and imaginary part.', 'Move it to the source side: × n².', 'Divider with R<sub>s</sub> gives the primary voltage.', 'Step down: ÷ n for the secondary.'],
          100, ['aut24-3', 'spr25-3'], [], { big: true }),
      ] },

    // ------------------------------------------------------------------ 6 Transients
    { id: 'trans', col: 'c2', name: 'First-order transients', days: 'Sun 13',
      weight: 'A Q1 part in 9 of 10 papers (20 marks). AUT25 made it Q3 (50 marks).',
      zero: { h: 'Start here: capacitors and inductors hate sudden change', body: `<p>A <b>capacitor</b> is a small tank of charge. Its <b>voltage cannot jump</b>. Left alone for a long time on DC, no current flows in it: treat it as a <b>gap</b>.</p>
        <p>An <b>inductor</b> is a coil. Its <b>current cannot jump</b>. Left alone for a long time on DC it is just a <b>wire</b>.</p>
        <p>After a switch flips, the circuit glides from the old value to the new one along an exponential curve.</p>
        <p>The <b>time constant τ</b> sets how fast. After 1τ it is 63% of the way. After 5τ it has arrived.</p>
        <p><b>One formula does every question:</b> you only need the start value, the final value and τ.</p>`,
        check: chk('A capacitor has sat on a 5 V DC source for a long time. What current flows in it?', 'None. After a long time on DC a capacitor is a gap.') },
      types: [
        ty('tr-step', 'Step or switch: one formula',
          'One capacitor <b>or</b> one inductor. A source steps, or a switch closes. "Find … at time t".',
          ['Start value x<sub>0</sub>: capacitor voltage or inductor current just before the switch. It cannot jump.', 'Final value x<sub>∞</sub>: capacitor → gap, inductor → wire. Now it is a DC question.', 'Time constant: τ = RC or τ = L/R. R is what the C or L sees with the sources off.', 'x(t) = x<sub>∞</sub> + (x<sub>0</sub> − x<sub>∞</sub>)e<sup>−(t − t<sub>0</sub>)/τ</sup>. t − t<sub>0</sub> is the time <b>since</b> the switch.', 'They want a different voltage or current? Get it from x(t) with Ohm\'s law.'],
          45, ['aut22-1c', 'aut23-1c', 'spr21-1c'], ['spr23-1c', 'spr24-1c', 'aut21-1c', 'spr22-1c'], { hw: ['hw2-1d', 'hwx-step-t'], phw: ['ph3-1c', 'ph3-1d', 'ph3-2'] }),
        ty('tr-sq', 'Square wave into RC: steady state',
          'A <b>square wave</b> source, the words "after the initial transient", and it wants the maximum and minimum.',
          ['Period T = 1/f. Each half lasts T/2.', 'τ = RC. Compare it with T/2: the capacitor never finishes charging.', 'High half: starts at V<sub>min</sub>, heads for V<sub>high</sub>, ends at V<sub>max</sub>.', 'Low half: starts at V<sub>max</sub>, heads for V<sub>low</sub>, ends at V<sub>min</sub>.', 'Two equations, two unknowns: solve for V<sub>max</sub> and V<sub>min</sub>.'],
          100, ['aut25-3', 'new-tr-sq', 'new-tr-sq2'], [], { big: true }),
        ty('tr-pulse', 'Pulse: two stages',
          'The source steps up and later steps <b>back down</b>. Two switch times.',
          ['τ first. It is the same for both stages.', 'Stage 1, pulse on: run the formula up to the end of the pulse. Write down the value it reached.', 'Stage 2, pulse off: that value is the new start. The new target is 0. The clock restarts at the end of the pulse.', 'Turn the answer into what they asked for (a node voltage).'],
          45, ['aut24-1b', 'spr25-1b', 'new-tr-pulse', 'new-tr-pulse2']),
        ty('tr-ceq', 'Equivalent capacitance',
          'Only capacitors, between two terminals A and B.',
          ['Capacitors combine the <b>opposite</b> way to resistors.', 'Parallel (they share both ends): <b>add</b>. C = C<sub>a</sub> + C<sub>b</sub>.', 'Series (in a chain): 1/C = 1/C<sub>a</sub> + 1/C<sub>b</sub> + …', 'Collapse the parallel groups first. Then do the series chain.', 'Check: a series chain is smaller than its smallest capacitor.'],
          30, ['hw2-1a', 'hwx-ceq-v', 'hwx-ceq2', 'hwx-ceq3'], [], { phw: ['ph2-1a'] }),
      ] },
  ];

  // attach the existing Learn-it cards after the "Start here" card
  PATH.forEach(t => { t.cards = () => [t.zero].concat(topicCards(t.id)); });

  // ---- how common is each type? count the past papers its questions come from
  const PAPERS = LK.papers.length;
  PATH.forEach((t, ti) => { t.n = ti + 1;
    t.types.forEach((y, yi) => {
      y.topic = t; y.num = t.n + '.' + (yi + 1);
      y.hw = y.hw || []; y.phw = y.phw || [];
      y.phw.forEach(id => { if (!LK.byId[id] || LK.byId[id].src.type !== 'phw') throw new Error('types.js: ' + id + ' is not a past-homework question (type ' + y.id + ')'); });
      const all = y.qs.concat(y.more, y.hw);
      all.forEach(id => { if (!LK.byId[id]) throw new Error('types.js: no question ' + id + ' (type ' + y.id + ')'); });
      const papers = []; all.forEach(id => { const s = LK.byId[id].src; if (s.type === 'exam' && papers.indexOf(s.paper) < 0) papers.push(s.paper); });
      y.papers = papers; y.count = papers.length;
      // this year's homework: which sheets hit this type, and which questions
      const hwq = all.filter(id => LK.byId[id].src.type === 'hw');
      y.hwRefs = hwq.map(id => LK.byId[id].src.label.replace(' · ', ' '));
      y.hwSheets = []; hwq.forEach(id => { const n = LK.byId[id].src.hw; if (y.hwSheets.indexOf(n) < 0) y.hwSheets.push(n); }); y.hwSheets.sort();
      y.tag = y.count === 0 ? 'hwonly' : y.count === 1 && papers[0] === 'AUT25' ? 'new' : y.count <= 1 ? 'rare' : y.count >= 5 ? 's3' : y.count >= 3 ? 's2' : 's1';
      y.stars = { s3: '★★★', s2: '★★', s1: '★', new: 'NEW 2025', rare: 'RARE', hwonly: '' }[y.tag];
      y.freq = y.tag === 'hwonly' ? 'Not on a past paper' : y.tag === 'new' ? 'New on the latest paper (AUT25)' : 'In ' + y.count + ' of ' + PAPERS + ' past papers';
      y.last = y.tag === 'rare' && !y.hwSheets.length;   // leave till last: one old paper and not on the homework
    });
  });
  PATH.forEach(t => { t.hwSheets = []; t.types.forEach(y => y.hwSheets.forEach(n => { if (t.hwSheets.indexOf(n) < 0) t.hwSheets.push(n); })); t.hwSheets.sort(); });
  LK.path = PATH;

  // ---- the lock-in plan: what to do each day (type ids, or a mock)
  LK.plan = [
    { date: '2026-12-09', day: 'Wed 9', what: 'DC circuits', items: ['dc-node', 'dc-thev', 'dc-sup', 'dc-two', 'dc-super', 'scr:dc'] },
    { date: '2026-12-10', day: 'Thu 10', what: 'The two amplifiers (SSD catch-up day)', items: ['dc-vcvs', 'dc-gm'] },
    { date: '2026-12-11', day: 'Fri 11', what: 'Phasors, then the first op-amp Q2', items: ['imp-series', 'imp-mix', 'op-nonin', 'imp-formula', 'scr:imp'] },
    { date: '2026-12-12', day: 'Sat 12', what: 'The rest of the op-amps, then rectifiers', items: ['op-invlp', 'op-res', 'op-twonode', 'op-passive', 'di-rect', 'op-diff', 'scr:opamp'] },
    { date: '2026-12-13', day: 'Sun 13', what: 'Diodes, AC power, transients', items: ['di-onoff', 'pw-max', 'pw-avg', 'tr-step', 'tr-ceq', 'di-clip', 'pw-xfmr', 'tr-pulse', 'scr:diode', 'scr:pow', 'scr:trans', 'tr-sq', 'pw-q3'] },
    { date: '2026-12-14', day: 'Mon 14', what: 'Two mocks on paper, then redo every ↺ and ✗', items: ['mock:Mock A', 'mock:Mock B'] },
    { date: '2026-12-15', day: 'Tue 15', what: 'Exam', items: [] },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
