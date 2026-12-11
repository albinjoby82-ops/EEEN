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
  // ---- Topics 1 to 5: one line per question type. extras.js adds the type's "spot it" and steps from data/types.js,
  //      then the first two questions of its page, fully worked. key = the cyan line, f = the general formulas.
  { type: 'dc-node', key: 'Find the one unknown node voltage e with KCL. Ohm\'s law then gives anything else they ask for.', f: [
    '<b>General KCL at e</b> (currents leaving through each resistor = current pushed in by current sources): $$\\frac{e - V_a}{R_a} + \\frac{e - V_b}{R_b} + \\frac{e - 0}{R_c} = I_{in}$$ V<sub>a</sub>, V<sub>b</sub> = the voltage at the far end of that resistor (a source voltage, or 0 for ground).',
    '<b>Then:</b> $$I_R = \\frac{V_{\\text{one end}} - V_{\\text{other end}}}{R} \\qquad\\qquad P_R = \\frac{V_R^{\\,2}}{R}$$',
  ] },
  { type: 'dc-thev', key: 'Lift the load out. Find V<sub>th</sub> (open terminals) and R<sub>th</sub> (sources off). Put the load back on a 2-part circuit.', f: [
    '$$I_{load} = \\frac{V_{th}}{R_{th} + R_{load}} \\qquad\\qquad V_{load} = V_{th}\\times\\frac{R_{load}}{R_{th} + R_{load}}$$',
    '<b>Norton:</b> same R, and $$I_N = \\frac{V_{th}}{R_{th}} \\qquad\\qquad R_{th} = \\frac{V_{\\text{open circuit}}}{I_{\\text{short circuit}}}$$',
    '<b>Max power into a load:</b> R<sub>load</sub> = R<sub>th</sub>, and then $$P_{max} = \\frac{V_{th}^{\\,2}}{4R_{th}}$$',
  ] },
  { type: 'dc-two', key: 'Two unknown nodes → two KCL equations → solve the pair.', f: [
    '<b>Shape of the two equations</b> (ladder: source, R<sub>a</sub>, node 1, R<sub>c</sub>, node 2): $$\\frac{e_1 - V_s}{R_a} + \\frac{e_1}{R_b} + \\frac{e_1 - e_2}{R_c} = 0$$ $$\\frac{e_2 - e_1}{R_c} + \\frac{e_2}{R_d} = 0$$',
    '<b>Solving a pair</b> a·e<sub>1</sub> + b·e<sub>2</sub> = p and c·e<sub>1</sub> + d·e<sub>2</sub> = q (Cramer): $$e_1 = \\frac{pd - bq}{ad - bc} \\qquad\\qquad e_2 = \\frac{aq - pc}{ad - bc}$$',
  ] },
  { type: 'dc-super', key: 'The floating source fixes the difference between its two ends, so there is still only ONE unknown.', f: [
    '$$e_a = e_b + V$$ <b>Bubble KCL:</b> every resistor touching either end of the floating source goes in one equation: $$\\sum \\frac{e_a - V_{\\text{far end}}}{R} + \\sum \\frac{e_b - V_{\\text{far end}}}{R} = 0$$ Swap e<sub>a</sub> for e<sub>b</sub> + V and solve for e<sub>b</sub>.',
  ] },
  { type: 'dc-gm', key: 'Find v<sub>gs</sub> first (it contains itself, so collect it). Everything else hangs off it.', f: [
    '$$v_{gs} = V_s - g_m v_{gs} R_1 \;\\Rightarrow\; v_{gs} = \\frac{V_s}{1 + g_m R_1}$$ $$H = \\frac{V_o}{V_s} = -\\frac{g_m R_2}{1 + g_m R_1}$$',
    '<b>dB:</b> $$\\text{gain in dB} = 20\\log_{10}|H| \\qquad\\qquad |H| = 10^{\\,\\text{dB}/20}$$',
    'Different resistor names on your paper? Same two moves: the resistor the diamond current flows through to ground takes g<sub>m</sub>v<sub>gs</sub>R, and the output resistor gives V<sub>o</sub>.',
  ] },
  { type: 'dc-pow', key: 'Find the current through the source, then P = V × I and decide the sign from the + terminal.', f: [
    '$$P = V \\times I$$ Current goes <b>into</b> the + terminal → the source <b>absorbs</b> power (positive). Current comes <b>out of</b> the + terminal → it <b>delivers</b> power (absorbed power is negative).',
  ] },
  { type: 'dc-sup', key: 'One source on at a time. Off: voltage source → wire, current source → gap. Add the answers with their signs.', f: [
    '$$x_{\\text{total}} = x_{(\\text{source 1 alone})} + x_{(\\text{source 2 alone})}$$',
    '<b>Usual tools for each half:</b> voltage divider and current divider. $$V_{R_2} = V\\times\\frac{R_2}{R_1 + R_2} \\qquad\\qquad I_{\\text{path}} = I_{\\text{total}}\\times\\frac{R_{\\text{other}}}{R_{\\text{path}} + R_{\\text{other}}}$$',
    '<mark class="red">Power does not superpose.</mark> Add the currents first, then P = I²R with the total.',
  ] },
  { type: 'dc-vcvs', key: 'Open circuit → V<sub>o/c</sub>. Short circuit → I<sub>s/c</sub>. Those two give R<sub>out</sub>, and then any load is a divider.', f: [
    '$$R_{out} = \\frac{V_{o/c}}{I_{s/c}} \\qquad\\qquad V_{out} = V_{o/c}\\times\\frac{R_L}{R_{out} + R_L} \\qquad\\qquad P_{R_L} = \\frac{V_{out}^{\\,2}}{R_L}$$',
  ] },
  { type: 'imp-series', key: 'ω → the two reactances → Z = R + jX → size and angle.', f: [
    '$$\\omega = 2\\pi f \\qquad X_L = \\omega L \\qquad X_C = \\frac{1}{\\omega C}$$ $$Z = R + j\\left(\\omega L - \\frac{1}{\\omega C}\\right)$$ $$|Z| = \\sqrt{R^2 + X^2} \\qquad\\qquad \\theta = \\tan^{-1}\\!\\frac{X}{R}$$',
    '<b>Admittance:</b> $$|Y| = \\frac{1}{|Z|} \\qquad\\qquad \\angle Y = -\\theta$$',
    'X positive → inductive (angle +). X negative → capacitive (angle −). Calculator in <b>degrees</b> for the angle.',
  ] },
  { type: 'imp-mix', key: 'Do the parallel pair first (product over sum), turn it into a + jb, then add the series parts.', f: [
    '$$Z_R = R \\qquad Z_L = j\\omega L \\qquad Z_C = \\frac{1}{j\\omega C} = -\\frac{j}{\\omega C}$$ $$Z_p = \\frac{Z_a Z_b}{Z_a + Z_b}$$',
    '<b>Getting rid of j on the bottom:</b> $$\\frac{1}{a + jb} = \\frac{a - jb}{a^2 + b^2}$$',
    '<b>Asked for a current or voltage?</b> $$I = \\frac{V}{Z} \\qquad |I| = \\frac{|V|}{|Z|} \\qquad \\angle I = \\angle V - \\angle Z$$',
  ] },
  { type: 'imp-formula', key: 'Symbols only. Series → add impedances. Parallel → add admittances. Flip at the end if they want Z.', f: [
    '$$Z_{\\text{series}} = Z_1 + Z_2 \\qquad\\qquad Y_{\\text{parallel}} = Y_1 + Y_2 \\qquad\\qquad Y = \\frac{1}{Z}$$ $$R \;\\to\; R \\qquad L \;\\to\; j\\omega L \\qquad C \;\\to\; \\frac{1}{j\\omega C}\\ \\ (Y_C = j\\omega C)$$',
  ] },
  { type: 'op-invlp', key: 'Virtual ground: H = −Z<sub>f</sub> / Z<sub>in</sub>. Everything they ask comes out of that one H.', f: [
    '$$H = -\\frac{R_f}{R_{in}}\\cdot\\frac{1}{1 + j\\omega R_f C}$$ $$|H| = \\frac{R_f / R_{in}}{\\sqrt{1 + (\\omega R_f C)^2}} \\qquad\\qquad \\angle H = 180^\\circ - \\tan^{-1}(\\omega R_f C)$$',
    '$$\\text{DC gain} = 20\\log_{10}\\frac{R_f}{R_{in}}\\ \\text{dB} \\qquad\\qquad f_{3\\text{dB}} = \\frac{1}{2\\pi R_f C}$$',
    '<b>Output for an input A cos(ωt + φ):</b> $$v_{out}(t) = |H|\\,A\\cos(\\omega t + \\varphi + \\angle H)$$',
  ] },
  { type: 'op-nonin', key: 'Two blocks multiplied: the divider to the + input, then the gain 1 + Z<sub>f</sub>/Z<sub>g</sub>.', f: [
    '$$H = \\frac{Z_{\\text{bottom}}}{Z_{\\text{top}} + Z_{\\text{bottom}}}\\times\\left(1 + \\frac{Z_f}{Z_g}\\right)$$ Z<sub>f</sub> = output to the − input. Z<sub>g</sub> = − input to ground.',
    '$$|H| = |\\text{block 1}|\\times|\\text{block 2}| \\qquad\\qquad \\angle H = \\angle\\text{block 1} + \\angle\\text{block 2}$$ $$v_{out}(t) = |H|\\,A\\cos(\\omega t + \\varphi + \\angle H)$$',
    'Two sine waves in: work out |H| and ∠H <b>at each frequency</b>, then add the two outputs.',
  ] },
  { type: 'op-twonode', key: 'KCL at the two nodes → one H(ω) = top/bottom → the phase condition gives ω<sub>0</sub>.', f: [
    '$$\\angle H = \\angle(\\text{top}) - \\angle(\\text{bottom})$$ Bottom = a + jb: <b>±90°</b> → a = 0 (real part zero). <b>45° or 135°</b> → |a| = |b|. <b>0° or 180°</b> → b = 0.',
    '$$f_0 = \\frac{\\omega_0}{2\\pi} \\qquad\\qquad v_{out}(t) = |H(\\omega_0)|\\,A\\cos(\\omega_0 t + \\varphi + \\angle H)$$',
  ] },
  { type: 'op-diff', key: 'One source at a time: one side is a plain inverting amp, the other is divider × non-inverting gain. Add.', f: [
    '$$V_{out} = -\\frac{Z_f}{Z_i}\\,V_{s1} \;+\; \\frac{Z_b}{Z_a + Z_b}\\left(1 + \\frac{Z_f}{Z_i}\\right)V_{s2}$$ V<sub>s1</sub> feeds the − input through Z<sub>i</sub>. V<sub>s2</sub> feeds the + input through the divider Z<sub>a</sub> (top), Z<sub>b</sub> (to ground).',
    '<b>Same parts on both sides</b> (difference amplifier): it amplifies the difference. $$V_{out} = \\frac{Z_f}{Z_i}\\,(V_{s2} - V_{s1})$$',
    'DC source: capacitor = gap, inductor = wire, before anything else.',
  ] },
  { type: 'op-passive', key: 'No op-amp: it is just a voltage divider made of impedances.', f: [
    '$$H = \\frac{V_{out}}{V_{in}} = \\frac{Z_{\\text{across the output}}}{Z_{\\text{total}}}$$ $$\\left|\\frac{a + jb}{c + jd}\\right| = \\frac{\\sqrt{a^2 + b^2}}{\\sqrt{c^2 + d^2}} \\qquad\\qquad \\angle = \\tan^{-1}\\!\\frac{b}{a} - \\tan^{-1}\\!\\frac{d}{c}$$',
    '$$\\sin(x) = \\cos(x - 90^\\circ) \\qquad\\qquad v_{out}(t) = |H|\\,A\\cos(\\omega t + \\varphi + \\angle H)$$',
  ] },
  { type: 'op-res', key: 'V<sub>−</sub> = V<sub>+</sub> = e, and no current into either input. Then it is KCL.', f: [
    '<b>The − input sits on a divider from the output:</b> $$e = V_{out}\\times\\frac{R_{\\text{to ground}}}{R_{\\text{feedback}} + R_{\\text{to ground}}}$$ Put that V<sub>out</sub> into the KCL at the + input node and solve for e.',
  ] },
  { type: 'di-clip', key: 'Find the two limits. Between them V<sub>out</sub> = V<sub>in</sub>. Outside them V<sub>out</sub> is stuck at the limit.', f: [
    '$$V_{\\text{upper}} = +(V_{\\text{battery}} + V_{\\text{diode drop}}) \\qquad\\qquad V_{\\text{lower}} = -(V_{\\text{battery}} + V_{\\text{diode drop}})$$ Ideal diode: drop = 0. Use the battery in <b>that</b> branch for each limit.',
    '$$T = \\frac{1}{f}$$ Peak below the limit on a side → no clipping on that side. Max = the smaller of (peak, upper limit).',
  ] },
  { type: 'di-rect', key: 'Find the peak that reaches the load. That is the maximum. The period and the droop follow.', f: [
    '$$V_{\\text{load, peak}} = V_m - V_D\\ \\ (\\text{half-wave}) \\qquad\\qquad V_{\\text{load, peak}} = V_m - 2V_D\\ \\ (\\text{bridge})$$ $$T_{\\text{out}} = \\frac{1}{f}\\ \\ (\\text{half-wave}) \\qquad\\qquad T_{\\text{out}} = \\frac{1}{2f}\\ \\ (\\text{bridge})$$',
    '<b>Transformer first:</b> $$V_{\\text{secondary}} = \\frac{V_{\\text{primary}}}{n}$$ <b>Series R<sub>s</sub>, no capacitor:</b> $$I_{max} = \\frac{V_m - V_D}{R_s + R_L}$$',
    '<b>With a smoothing capacitor:</b> τ = R<sub>L</sub>C, and if τ is much bigger than the period the droop is about $$\\Delta V \\approx \\frac{V_{\\text{peak}}\\,T_{\\text{out}}}{R_L C}$$',
  ] },
  { type: 'di-onoff', key: 'Pretend OFF → find the voltage across the diode → compare with the drop.', f: [
    '$$V_{\\text{anode}} - V_{\\text{cathode}} \\ge V_D \;\\Rightarrow\; \\text{ON} \\qquad\\qquad \\text{otherwise OFF}$$ <b>ON:</b> V<sub>anode</sub> = V<sub>cathode</sub> + V<sub>D</sub>, then solve the resistor circuit. <b>OFF:</b> no current in that branch, so no drop on its resistor.',
  ] },
  { type: 'di-clamp', key: 'The capacitor becomes a battery. The output is the input slid up or down, same shape.', f: [
    '$$v_{out}(t) = v_{in}(t) + V_{\\text{shift}}$$ The shift puts one peak of the wave exactly at the diode\'s turn-on level. $$i_R(t) = \\frac{v_{out}(t)}{R} \\qquad\\qquad \\text{average of } v_{out} = V_{\\text{shift}}$$',
  ] },
  { type: 'pw-xfmr', key: 'Get the peak current in the load resistor, then P = ½ I² R.', f: [
    '$$n = \\frac{N_1}{N_2} \\qquad V_2 = \\frac{V_1}{n} \\qquad I_2 = n\\,I_1 \\qquad R\' = n^2 R_L$$ $$P = \\tfrac{1}{2}\\,I_{pk}^{\\,2}\\,R = \\frac{V_{pk}^{\\,2}}{2R}$$',
    '<b>With R<sub>s</sub>:</b> $$I_1 = \\frac{V_m}{R_s + n^2 R_L} \\qquad\\qquad P_{load} = \\tfrac12\\,I_1^{\\,2}\\,(n^2 R_L)$$',
    'Given an rms value instead of a peak: P = I<sub>rms</sub>²R (no ½).',
  ] },
  { type: 'pw-max', key: 'Two conditions: the reactances cancel, and the resistances match.', f: [
    '$$\\omega L = \\frac{1}{\\omega C} \;\\Rightarrow\; C = \\frac{1}{\\omega^2 L} \\qquad\\qquad L = \\frac{1}{\\omega^2 C}$$ $$n^2 R_L = R_s \;\\Rightarrow\; n = \\sqrt{\\frac{R_s}{R_L}}$$',
    '<b>Power once only resistors are left:</b> $$I_{pk} = \\frac{V_m}{R_s + R_{load}} \\qquad\\qquad P = \\tfrac12\\,I_{pk}^{\\,2}\\,R_{load}$$ Fully matched (R<sub>load</sub> = R<sub>s</sub>): $$P_{max} = \\frac{V_m^{\\,2}}{8R_s}$$',
  ] },
  { type: 'pw-avg', key: 'Only the resistor uses average power. Find the peak current through it (or peak voltage across it).', f: [
    '<b>Series load:</b> $$Z_{\\text{total}} = (R_s + R) + jX \\qquad I_{pk} = \\frac{V_m}{|Z_{\\text{total}}|} \\qquad P = \\tfrac12\\,I_{pk}^{\\,2}\\,R$$',
    '<b>Parallel load:</b> find the peak voltage across the load (divider with R<sub>s</sub>), then $$P = \\frac{V_{pk}^{\\,2}}{2R}$$',
  ] },
  { type: 'pw-q3', key: 'Z<sub>load</sub> → × n² to the source side → divider with R<sub>s</sub> → ÷ n back to the load side.', f: [
    '$$Z\' = n^2 Z_{load} \\qquad\\qquad V_1 = V_s\\times\\frac{Z\'}{R_s + Z\'} \\qquad\\qquad V_2 = \\frac{V_1}{n}$$ $$|V_1| = |V_s|\\,\\frac{|Z\'|}{|R_s + Z\'|} \\qquad\\qquad \\angle V_1 = \\angle V_s + \\angle Z\' - \\angle(R_s + Z\')$$',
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
  { topic: '6.2 Square wave into RC → max and min (recipe for any circuit)', items: [
    '<b>Spot it:</b> square wave source, one capacitor, the words "after the initial transient", and it wants the max and min (and a sketch).',
    '<mark>Find 3 things: the two targets, τ and x. Then one pair of formulas does the rest.</mark>',
    '<b>1 · Period.</b> Same as the source. Each half lasts T/2. $$T = \\frac{1}{f}$$',
    '<b>2 · Targets V<sub>h</sub> and V<sub>l</sub>.</b> Where V<sub>c</sub> would settle if the source stayed high (or low) for ever. <mark>Make C a gap and solve the DC circuit.</mark><br>Only a resistor in series with C → the targets are just the source\'s high and low voltages.<br>A resistor across C → do the divider first: $$V_h = V_{s,\\text{high}} \\times \\frac{R_{\\text{across C}}}{R_{\\text{series}} + R_{\\text{across C}}}$$',
    '<b>3 · Time constant.</b> Source off (voltage source → wire). R<sub>seen</sub> = the resistance between the capacitor\'s two ends. $$\\tau = R_{seen}\\,C$$',
    '<b>4 · Shrink factor x.</b> How much of the gap is left after one half. $$x = e^{-(T/2)/\\tau}$$',
    '<b>5 · Max and min.</b> $$V_{max} = V_l + \\frac{V_h - V_l}{1 + x}$$ $$V_{min} = V_l + \\frac{(V_h - V_l)\\,x}{1 + x}$$',
    '<b>Check:</b> V<sub>max</sub> + V<sub>min</sub> = V<sub>h</sub> + V<sub>l</sub>.',
    '<b>Sketch:</b> source low → V<sub>c</sub> falls from V<sub>max</sub> to V<sub>min</sub>. Source high → it rises back to V<sub>max</sub>. Curved lines, not straight. Label V<sub>max</sub>, V<sub>min</sub>, T/2 and T.',
    '<b>Asked for something else?</b> Still get V<sub>max</sub> and V<sub>min</sub> first. Ripple (peak-to-peak) = V<sub>max</sub> − V<sub>min</sub>. Average of V<sub>c</sub> = (V<sub>h</sub> + V<sub>l</sub>) / 2 (50% duty).',
    '<b>Where step 5 comes from</b> (if it says "show"): the one formula, once per half. Put one into the other. $$V_{max} = V_h - (V_h - V_{min})\\,x$$ $$V_{min} = V_l + (V_{max} - V_l)\\,x$$ Not 50% duty: use this pair with its own x for each half, x = e<sup>−(time in that half)/τ</sup>.',
    'Inductor instead of a capacitor: same steps with the inductor <b>current</b>. Targets with L = wire, and τ = L / R<sub>seen</sub>.',
  ] },
  { topic: '6.2.1 · AUT25 Q3 · Square wave into RC → max and min (the recipe on the paper\'s circuit)', items: [
    '<span class="qst">V<sub>s</sub> is a square wave between 0 V (low) and 8 V (high), 5 kHz, 50% duty cycle (low for the first half, high for the second). R = 10 kΩ, C = 22 nF. After the initial transient: (a) sketch V<sub>c</sub>(t), (b) its period, (c) its maximum, (d) its minimum.</span>',
    'Only R in series with C, so <mark>the targets are the source voltages: V<sub>h</sub> = 8 V, V<sub>l</sub> = 0 V</mark>, and R<sub>seen</sub> = R.',
    { fig: 'aut25-3', v: { Vl: 0, Vh: 8, f: 5000, R: 10e3, C: 22e-9 } },
    { sol: 'aut25-3', v: { Vl: 0, Vh: 8, f: 5000, R: 10e3, C: 22e-9 } },
  ] },
  { topic: '6.3 Pulse: two stages (recipe for any circuit)', items: [
    '<b>Spot it:</b> the source steps up and later steps <b>back down</b> (a pulse). Two switch times. It asks for something <b>after</b> the pulse has ended.',
    '<mark>Two runs of the one formula. Where stage 1 ends is where stage 2 starts.</mark>',
    '<b>1 · Time constant.</b> Source off (wire), R<sub>seen</sub> from the L or C. <mark>Same τ in both stages.</mark> $$\\tau = \\frac{L}{R_{seen}} \\qquad \\text{or} \\qquad \\tau = R_{seen}\\,C$$',
    '<b>2 · Target while the pulse is on.</b> L = wire, C = gap, solve the DC circuit with the pulse voltage. Inductor → target <b>current</b>. Capacitor → target <b>voltage</b>.',
    '<b>3 · Stage 1 (pulse on, lasts t<sub>p</sub>).</b> Starts at 0. Write down the value it reaches. $$x(t_p) = x_{\\infty}\\left(1 - e^{-t_p/\\tau}\\right)$$',
    '<b>4 · Stage 2 (pulse off).</b> Start = x(t<sub>p</sub>). Target = 0. <mark>The clock restarts: use t − t<sub>p</sub>.</mark> $$x(t) = x(t_p)\\,e^{-(t - t_p)/\\tau}$$',
    '<b>5 · Turn it into what they asked for.</b> After the pulse the source is 0 V (a wire). Node voltage = KVL from ground through the source: $$e_2 = 0 - I\\,R_1$$ <mark class="red">so it comes out negative.</mark>',
    'Asked for a time <b>during</b> the pulse (t less than t<sub>p</sub>)? Stage 1 only, with t in place of t<sub>p</sub>.',
    'Trap: assuming it reached the full target in stage 1. It only does if the pulse lasts about 5τ.',
  ] },
  { topic: '6.3.1 · AUT24 Q1(b) · Voltage pulse into RL → inductor current', items: [
    '<span class="qst">V<sub>1</sub> has been at 0 V for a long time. At t = 0 it steps up to 5 V, stays there for 100 µs, then steps back to 0 V. R<sub>1</sub> = 1200 Ω, R<sub>2</sub> = 15 Ω, L = 100 mH. Calculate the inductor current I (flowing down through R<sub>2</sub> and L) at time t = 200 µs.</span>',
    { fig: 'aut24-1b', v: { Vp: 5, tp: 100e-6, R1: 1200, R2: 15, L: 100e-3, t: 200e-6 } },
    { sol: 'aut24-1b', v: { Vp: 5, tp: 100e-6, R1: 1200, R2: 15, L: 100e-3, t: 200e-6 } },
  ] },
  { topic: '6.3.2 · SPR25 Q1(b) · Voltage pulse into RL → node voltage e<sub>2</sub> (sign trap)', items: [
    '<span class="qst">Same circuit. V<sub>1</sub> steps from 0 V up to 2 V at t = 0, stays there for 50 µs, then steps back to 0 V. R<sub>1</sub> = 1200 Ω, R<sub>2</sub> = 15 Ω, L = 100 mH. Find e<sub>2</sub> at t = 100 µs.</span>',
    { fig: 'spr25-1b', v: { Vp: 2, tp: 50e-6, R1: 1200, R2: 15, L: 100e-3, t: 100e-6 } },
    { sol: 'spr25-1b', v: { Vp: 2, tp: 50e-6, R1: 1200, R2: 15, L: 100e-3, t: 100e-6 } },
  ] },
  { topic: '6.3.3 · New question · Voltage pulse into RC → capacitor voltage e<sub>2</sub> after the pulse', items: [
    '<span class="qst">V<sub>1</sub> has been at 0 V for a long time. At t = 0 it steps up to 5 V, stays there for 1 ms, then steps back to 0 V and stays there. R<sub>2</sub> = 2200 Ω, C<sub>3</sub> = 220 nF. Calculate the voltage e<sub>2</sub> at node 2 at t = 1.5 ms.</span>',
    'Same two stages as 6.3.1, but a <mark>capacitor: track its voltage</mark> (it can\'t jump), and τ = RC.',
    { fig: 'new-tr-pulse', v: { Vp: 5, tp: 1e-3, R2: 2200, C3: 220e-9, t: 1.5e-3 } },
    { sol: 'new-tr-pulse', v: { Vp: 5, tp: 1e-3, R2: 2200, C3: 220e-9, t: 1.5e-3 } },
  ] },
  { topic: '6.4 Equivalent capacitance (recipe for any network)', items: [
    '<b>Spot it:</b> only capacitors between two terminals A and B. Asks for C<sub>AB</sub> (and sometimes the charge or the voltage on one capacitor).',
    '<mark>Capacitors are the OPPOSITE of resistors.</mark> $$\\text{parallel: } C = C_a + C_b \\qquad\\qquad \\text{series: } \\frac{1}{C} = \\frac{1}{C_a} + \\frac{1}{C_b} + \\dots$$ Two in series: product over sum. $$C = \\frac{C_a C_b}{C_a + C_b}$$',
    '<b>1 · Label the nodes.</b> Every unbroken wire is one node. Mark A, B and each junction (1, 2, …).',
    '<b>2 · Parallel groups.</b> Capacitors that run between the <b>same two nodes</b> are in parallel → add them.',
    '<b>3 · Series chains.</b> Capacitors joined end to end with <b>nothing else</b> joined between them are in series → 1/C rule.',
    '<b>4 · Work inside out.</b> Collapse the innermost group first, redraw, repeat until one capacitor is left between A and B.',
    '<b>5 · Check:</b> a series chain is smaller than its smallest member. A parallel group is bigger than its biggest.',
    '<b>Asked for charge or a voltage?</b> <mark>Series capacitors all carry the same charge.</mark> $$Q = C_{AB}\\,V \\qquad\\qquad V_k = \\frac{Q}{C_k}$$ The smallest capacitor in the chain takes the biggest voltage. In a parallel group, every capacitor has the same voltage.',
    'Work in pF (or nF) the whole way so the numbers stay near 1, then put the unit back on the answer.',
  ] },
  { topic: '6.4.1 · HW2 Q1(a) · Equivalent capacitance of six capacitors', items: [
    '<span class="qst">Calculate the equivalent capacitance C<sub>AB</sub> between nodes A and B. Every capacitor is 1 nF + (its symbol) pF. With my number: C<sub>1</sub> = 1.005 nF (α = 5), C<sub>2</sub> = 1.008 nF (δ = 8), C<sub>3</sub> = 1.003 nF (γ = 3), C<sub>4</sub> = 1.002 nF (ε = 2), C<sub>5</sub> = 1.007 nF (θ = 7), C<sub>6</sub> = 1.006 nF (λ = 6).</span>',
    { fig: 'hw2-1a', v: { C1: 1.005e-9, C2: 1.008e-9, C3: 1.003e-9, C4: 1.002e-9, C5: 1.007e-9, C6: 1.006e-9 } },
    { sol: 'hw2-1a', v: { C1: 1.005e-9, C2: 1.008e-9, C3: 1.003e-9, C4: 1.002e-9, C5: 1.007e-9, C6: 1.006e-9 } },
  ] },
  { topic: '6.4.2 · Same six capacitors on a DC source → charge, and the voltage across C<sub>1</sub>', items: [
    '<span class="qst">All six capacitors are 1 nF. A DC voltage V = 12 V is applied between A and B (+ on A), and the capacitors start uncharged. Calculate (a) the charge that flows onto the network, and (b) the voltage across C<sub>1</sub>.</span>',
    { fig: 'hwx-ceq-v', v: { C1: 1e-9, C2: 1e-9, C3: 1e-9, C4: 1e-9, C5: 1e-9, C6: 1e-9, V: 12 } },
    { sol: 'hwx-ceq-v', v: { C1: 1e-9, C2: 1e-9, C3: 1e-9, C4: 1e-9, C5: 1e-9, C6: 1e-9, V: 12 } },
  ] },
];
