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
];
