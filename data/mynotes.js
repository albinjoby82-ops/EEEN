/* Albin's "notes as we go". One entry per topic; each item is a line of HTML.
   Maths: $...$ inline, $$...$$ on its own line (KaTeX). <mark> = cyan highlight, <mark class="red"> = red. */
window.MYNOTES = [
  { topic: 'Series and parallel (shrinking a circuit)', items: [
    '<b>Series</b> = one path, nothing branches off between them. <mark>Series resistors add.</mark> $$R_{s} = R_a + R_b$$',
    '<b>Parallel</b> = both start at the same node and both end at the same node. <mark>Two in parallel: product over sum.</mark> $$R_a \\parallel R_b = \\frac{R_a \\times R_b}{R_a + R_b}$$',
    'Sense check: the parallel answer is always <b>smaller than the smaller one</b>.',
    'Switched-off sources: a voltage source becomes a <b>wire</b>, a current source becomes a <b>gap</b>.',
    '<mark>Shrink from the end furthest from the source</mark>: series, then parallel, then series again, until there are only two paths left.',
  ] },
  { topic: 'Current divider', items: [
    'Use it when one current splits between <b>two paths</b>.',
    '<mark>The OTHER path goes on top.</mark> $$I_{\\text{path}} = I_{\\text{total}} \\times \\frac{R_{\\text{other}}}{R_{\\text{path}} + R_{\\text{other}}}$$',
    'More current goes down the easier (smaller) path. The two currents add back up to the total.',
    'Example (1.7.1, I<sub>s</sub> alone): $I(R_2) = 1\\text{ mA} \\times \\frac{1200}{1200 + 4699} = 203.4\\ \\mu\\text{A}$',
  ] },
  { topic: '6.1 Transients: step or switch', items: [
    '<b>One formula for every question.</b> One C or one L moves from a <b>start value</b> to a <b>final value</b> along an exponential. $$x(t) = x_{\\infty} + (x_0 - x_{\\infty})\\,e^{-(t - t_0)/\\tau}$$',
    '<b>Time constant.</b> $$\\tau = RC \\qquad \\text{or} \\qquad \\tau = \\frac{L}{R}$$',
    '<mark>Inductor: find the inductor current first</mark> (it can\'t jump), then use it to get whatever the question asks for.',
    '<mark>Capacitor: find the capacitor voltage first</mark> (it can\'t jump), then use it to get whatever the question asks for.',
  ] },
  { topic: '6.1.1 · AUT22 Q1(c) · RC step up → capacitor voltage e<sub>2</sub>', items: [
    '<span class="qst">V<sub>1</sub> = 1 V for a long time (C fully charged). At t<sub>0</sub> = 1 ms it jumps to 2 V. R<sub>2</sub> = 2200 Ω, C<sub>3</sub> = 470 nF. Find e<sub>2</sub> at t = 2 ms.</span>',
    { fig: 'aut22-1c', v: { Vi: 1, Vf: 2, R2: 2200, C3: 470e-9, t0: 1e-3, t: 2e-3 } },
    { sol: 'aut22-1c', v: { Vi: 1, Vf: 2, R2: 2200, C3: 470e-9, t0: 1e-3, t: 2e-3 } },
  ] },
  { topic: '6.1.2 · AUT23 Q1(c) · RL step from a non-zero start → node voltage e<sub>3</sub>', items: [
    '<span class="qst">V<sub>1</sub> = 1 V for a long time. At t<sub>0</sub> = 100 µs it jumps to 2 V. R<sub>2</sub> = 1000 Ω, L<sub>3</sub> = 100 mH, R<sub>4</sub> = 1200 Ω. Find e<sub>3</sub> at t = 150 µs.</span>',
    { fig: 'aut23-1c', v: { Vi: 1, Vf: 2, R2: 1000, L3: 100e-3, R4: 1200, t0: 100e-6, t: 150e-6 } },
    { sol: 'aut23-1c', v: { Vi: 1, Vf: 2, R2: 1000, L3: 100e-3, R4: 1200, t0: 100e-6, t: 150e-6 } },
  ] },
  { topic: '6.1.3 · SPR21 Q1(c) · Switch closes, L in parallel with R → I(L<sub>4</sub>)', items: [
    '<span class="qst">Switch closes at t = 0, I(L<sub>4</sub>) = 0 before. V<sub>1</sub> = 1 V + ε mV, R<sub>2</sub> = 2000 + η Ω, R<sub>3</sub> = 3000 + θ Ω, L<sub>4</sub> = 4 mH + λ µH. Find I(L<sub>4</sub>) at t = 5 µs. With my number (ε = 2, η = 0, θ = 7, λ = 6): V<sub>1</sub> = 1.002 V, R<sub>2</sub> = 2000 Ω, R<sub>3</sub> = 3007 Ω, L<sub>4</sub> = 4.006 mH.</span>',
    '<b>Reading the paper\'s figure:</b> the round switch is LTspice\'s switch, and <mark>VSW is just the small source that flips it at t = 0</mark>. In real life it is the hand that closes the switch, so ignore it completely. All the bottom wires are one ground.',
    { fig: 'spr21-1c', v: { V1: 1.002, R2: 2000, R3: 3007, L4: 4.006e-3, t: 5e-6 } },
    { sol: 'spr21-1c', v: { V1: 1.002, R2: 2000, R3: 3007, L4: 4.006e-3, t: 5e-6 } },
  ] },
  { topic: '6.1.4 · HW2 Q1(d) · Switch closes onto a charged capacitor → V<sub>c</sub>', items: [
    '<span class="qst">Before t = 0 the switch S<sub>1</sub> is open and V<sub>c</sub> = V<sub>0</sub> = 9 V. The switch closes at t = 0. V<sub>s</sub> = 5 V, R = 1000 + θ Ω, C = 220 + λ nF. Find V<sub>c</sub> at t = 250 µs. With my number (θ = 7, λ = 6): R = 1007 Ω, C = 226 nF.</span>',
    { fig: 'hw2-1d', v: { Vs: 5, V0: 9, R: 1007, C: 226e-9, t: 250e-6 } },
    { sol: 'hw2-1d', v: { Vs: 5, V0: 9, R: 1007, C: 226e-9, t: 250e-6 } },
  ] },
];
