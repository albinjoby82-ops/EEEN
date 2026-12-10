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
    '<b>1 · Start value.</b> Before the switch C was fully charged to V<sub>1</sub> (no current, no drop on R<sub>2</sub>). <mark>Capacitor voltage can\'t jump.</mark> $$e_2(t_0) = 1\\ \\text{V}$$',
    '<b>2 · Final value.</b> C = gap, so it charges to the new source voltage. $$e_2(\\infty) = 2\\ \\text{V}$$',
    '<b>3 · Time constant.</b> $$\\tau = R_2C_3 = 2200 \\times 470\\times10^{-9} = 1.034\\ \\text{ms}$$',
    '<b>4 · Time since the switch.</b> <mark>Use t − t<sub>0</sub>, not t.</mark> $$t - t_0 = 2\\ \\text{ms} - 1\\ \\text{ms} = 1\\ \\text{ms}$$',
    '<b>5 · Plug in.</b> $$e_2 = 2 + (1 - 2)\\,e^{-1/1.034} = 2 - e^{-0.9671} = 2 - 0.3802$$ $$\\boxed{e_2 = 1.620\\ \\text{V}}$$',
    'Trap: the paper says "C1 is fully charged" but the capacitor is C<sub>3</sub>. Typo.',
  ] },
  { topic: '6.1.2 · AUT23 Q1(c) · RL step from a non-zero start → node voltage e<sub>3</sub>', items: [
    '<span class="qst">V<sub>1</sub> = 1 V for a long time. At t<sub>0</sub> = 100 µs it jumps to 2 V. R<sub>2</sub> = 1000 Ω, L<sub>3</sub> = 100 mH, R<sub>4</sub> = 1200 Ω. Find e<sub>3</sub> at t = 150 µs.</span>',
    { fig: 'aut23-1c', v: { Vi: 1, Vf: 2, R2: 1000, L3: 100e-3, R4: 1200, t0: 100e-6, t: 150e-6 } },
    '<mark>Inductor → find the current first.</mark> Everything is in series, so it is one current.',
    '<b>1 · Start current.</b> Steady for a long time: L = wire. <mark>Inductor current can\'t jump</mark>, so this is the start value. $$i(t_0) = \\frac{1}{R_2 + R_4} = \\frac{1}{1000 + 1200} = 0.4545\\ \\text{mA}$$',
    '<b>2 · Final current.</b> Same idea with the new source. $$i(\\infty) = \\frac{2}{2200} = 0.9091\\ \\text{mA}$$',
    '<b>3 · Time constant.</b> Short V<sub>1</sub>: L sees R<sub>2</sub> and R<sub>4</sub> in series. $$\\tau = \\frac{L_3}{R_2 + R_4} = \\frac{0.1}{2200} = 45.45\\ \\mu\\text{s}$$',
    '<b>4 · Plug in.</b> t − t<sub>0</sub> = 150 − 100 = 50 µs, so t/τ = 1.1. $$i = 0.9091 + (0.4545 - 0.9091)\\,e^{-1.1} = 0.9091 - 0.4545(0.3329) = 0.7578\\ \\text{mA}$$',
    '<b>5 · Node voltage.</b> e<sub>3</sub> is the voltage across R<sub>4</sub>. $$e_3 = i\\,R_4 = 0.7578\\ \\text{mA} \\times 1200 = \\boxed{0.9093\\ \\text{V}}$$',
    'Same circuit came up in SPR24 asking for the current from a 0 V start. Same method, stop at step 4.',
  ] },
  { topic: '6.1.3 · SPR21 Q1(c) · Switch closes, L in parallel with R → I(L<sub>4</sub>)', items: [
    '<span class="qst">Switch closes at t = 0, I(L<sub>4</sub>) = 0 before. V<sub>1</sub> = 1 V + ε mV, R<sub>2</sub> = 2000 + η Ω, R<sub>3</sub> = 3000 + θ Ω, L<sub>4</sub> = 4 mH + λ µH. Find I(L<sub>4</sub>) at t = 5 µs. With my number (ε = 2, η = 0, θ = 7, λ = 6): V<sub>1</sub> = 1.002 V, R<sub>2</sub> = 2000 Ω, R<sub>3</sub> = 3007 Ω, L<sub>4</sub> = 4.006 mH.</span>',
    { fig: 'spr21-1c', v: { V1: 1.002, R2: 2000, R3: 3007, L4: 4.006e-3, t: 5e-6 } },
    '<b>1 · Start value.</b> <mark>Inductor current can\'t jump.</mark> $$I_L(0) = 0$$',
    '<b>2 · Final value.</b> Settled L = wire across R<sub>3</sub>, so it shorts R<sub>3</sub> out: all of R<sub>2</sub>\'s current goes through L. $$I_L(\\infty) = \\frac{V_1}{R_2} = \\frac{1.002}{2000} = 0.501\\ \\text{mA}$$',
    '<b>3 · Resistance L sees.</b> Short V<sub>1</sub>. R<sub>2</sub> and R<sub>3</sub> both go from node 3 to ground, so they are in parallel. $$R_{th} = R_2 \\parallel R_3 = \\frac{2000 \\times 3007}{2000 + 3007} = 1201.1\\ \\Omega$$',
    '<b>4 · Time constant.</b> $$\\tau = \\frac{L_4}{R_{th}} = \\frac{4.006\\ \\text{mH}}{1201.1\\ \\Omega} = 3.335\\ \\mu\\text{s}$$',
    '<b>5 · Plug in.</b> t/τ = 5/3.335 = 1.499. $$I_L = 0.501\\ \\text{mA}\\left(1 - e^{-1.499}\\right) = 0.501(0.7767) = \\boxed{0.3891\\ \\text{mA}}$$',
    '<mark class="red">Trap: not L/R<sub>2</sub> and not L/(R<sub>2</sub> + R<sub>3</sub>). L sees R<sub>2</sub> ∥ R<sub>3</sub>.</mark>',
  ] },
];
