window.S2_HUB.chapters.push({
  id: 'ch4',
  number: 4,
  book: 'Book 2A',
  ut: 'UT2',
  accent: '#0d9488',
  title: 'Algebraic Fractions and Formulae',
  subtitle: 'Simplifying, multiplying, dividing, adding & subtracting algebraic fractions; substitution and changing the subject of a formula.',
  labId: 'lab-ch4',
  summaryCards: [
    {
      id: 'ch4-s1',
      title: '1. Definition of an Algebraic Fraction',
      prompt: 'When is $\\frac{A}{B}$ an algebraic fraction, and why is $\\frac{x^2 + 1}{5}$ NOT one?',
      answerHtml: `
        <ul>
          <li>An algebraic fraction has the form $\\frac{A}{B}$, where $A$ and $B$ are polynomials and <strong>$B$ is a non-zero polynomial containing at least one variable</strong>.</li>
          <li>$\\frac{x^2 + 1}{5}$ is just a polynomial ($\\frac{1}{5}x^2 + \\frac{1}{5}$), NOT an algebraic fraction, because the denominator $5$ has no variable.</li>
          <li>$\\frac{5}{x^2 + 1}$ and $\\frac{x - 2}{xy}$ ARE algebraic fractions.</li>
        </ul>`
    },
    {
      id: 'ch4-s2',
      title: '2. Simplifying & Opposite-Sign Factors',
      prompt: 'What is the ONLY legal way to cancel in $\\frac{A}{B}$, and what does $\\frac{a - b}{b - a}$ equal?',
      answerHtml: `
        <ul>
          <li><strong>Factorize FIRST, cancel common FACTORS only!</strong> Never cancel individual terms across $+$ or $-$ signs.</li>
          <li><strong>Opposite-sign rule:</strong> $b - a = -(a - b)$, so $\\dfrac{a - b}{b - a} = \\dfrac{a - b}{-(a - b)} = -1$.</li>
          <li>Example: $\\dfrac{9m - 3}{1 - 3m} = \\dfrac{3(3m - 1)}{-(3m - 1)} = -3$.</li>
        </ul>`
    },
    {
      id: 'ch4-s3',
      title: '3. Multiplication, Division, Addition & Subtraction',
      prompt: 'Summarize the rules for $\\times$, $\\div$, and $+ / -$ of algebraic fractions.',
      answerHtml: `
        <ul>
          <li><strong>Division:</strong> Flip the divisor first ($\\div \\frac{A}{B} = \\times \\frac{B}{A}$), factorize numerators &amp; denominators, then cancel common factors.</li>
          <li><strong>Addition &amp; Subtraction:</strong> Find the L.C.M. of denominators (watch opposite signs like $2k - 4$ and $4 - 2k = -(2k - 4)$!).</li>
          <li>Keep brackets around numerators when subtracting: $\\dfrac{4p}{4q-p} - \\dfrac{p}{q} = \\dfrac{4pq - p(4q-p)}{q(4q-p)}$.</li>
        </ul>`
    },
    {
      id: 'ch4-s4',
      title: '4. Subject of a Formula & Changing the Subject',
      prompt: 'What 2 rules must a variable $r$ satisfy to be the subject of a formula? What are the 5 steps to change the subject?',
      answerHtml: `
        <ul>
          <li><strong>Valid subject:</strong> (1) $r$ stands <strong>alone</strong> with coefficient $+1$ (so $-r = \\dots$ is NOT valid); (2) $r$ does <strong>not appear on the other side</strong> (so $r = x - \\frac{r}{y}$ is NOT valid).</li>
          <li><strong>5-Step Method:</strong> (1) Clear denominators (multiply both sides); (2) Expand brackets; (3) Move all terms containing the target subject to L.H.S. and all other terms to R.H.S.; (4) Factorize out the subject; (5) Divide both sides by its bracket coefficient.</li>
        </ul>`
    }
  ],
  examAlerts: [
    '<strong>Presentation penalty (<span class="badge badge-pp">pp-1</span>):</strong> In Change of Subject questions, NEVER leave the subject on the R.H.S. (e.g. write $k = \\frac{A}{A-3}$, NOT $\\frac{A}{A-3} = k$).',
    '<strong>Illegal cancellation trap:</strong> $\\dfrac{x + 3}{x} \\neq 3$ and $\\dfrac{x^2 - 4}{x - 2} \\neq x - 2$. Factorize $x^2 - 4 = (x+2)(x-2)$ first to get $x + 2$.',
    '<strong>Subtraction sign trap:</strong> When combining $\\dfrac{a}{b} - \\dfrac{c - d}{e}$, use brackets: $\\dfrac{ae - b(c - d)}{be} = \\dfrac{ae - bc + bd}{be}$.',
    '<strong>Telescoping / partial sum traps:</strong> If a formula gives $1^3 + 2^3 + \\dots + n^3$, and the question asks for $2^3 + 3^3 + \\dots + 20^3$, remember to subtract $1^3$!'
  ],
  skills: [
    {
      id: 'ch4-k1',
      code: '4.1',
      title: 'Simplifying Algebraic Fractions',
      methodNotes: [
        'Factorize numerator and denominator completely before cancelling.',
        'Watch for $(a - b) = -(b - a)$ when signs appear reversed.'
      ],
      example: {
        questionHtml: 'Simplify $\\dfrac{12m - 4}{1 - 3m}$.',
        steps: [
          { math: '$= \\dfrac{4(3m - 1)}{1 - 3m}$', why: 'Extract common factor $4$ from the numerator.' },
          { math: '$= \\dfrac{4(3m - 1)}{-(3m - 1)}$', why: 'Rewrite $1 - 3m = -(3m - 1)$ so the bracket matches.' },
          { math: '$= -4$', why: 'Cancel $(3m - 1)$.' }
        ]
      },
      checks: [
        {
          id: 'ch4-k1-q1',
          type: 'mcq',
          promptHtml: 'Which of the following is/are algebraic fraction(s)?',
          romanItems: ['$\\dfrac{x^2 + 3}{7}$', '$\\dfrac{7}{x^2 + 3}$', '$\\dfrac{x - 5}{xy}$'],
          options: ['I only', 'I and II only', 'II and III only', 'I, II and III'],
          answer: 2,
          explainHtml: 'An algebraic fraction must have variable(s) in its denominator. I has constant denominator $7$, so only II and III are algebraic fractions.'
        },
        {
          id: 'ch4-k1-q2',
          type: 'input',
          promptHtml: 'Simplify $\\dfrac{15p - 5}{1 - 3p}$.',
          answer: '-5',
          accept: ['-5'],
          hint: 'Factor out $5$ in the numerator and $-1$ in the denominator.',
          explainHtml: '$\\dfrac{5(3p - 1)}{-(3p - 1)} = -5$.'
        },
        {
          id: 'ch4-k1-q3',
          type: 'mcq',
          promptHtml: 'Simplify $\\dfrac{x^2 - 9}{3x - 9}$.',
          options: ['$\\dfrac{x + 3}{3}$', '$\\dfrac{x - 3}{3}$', '$x + 3$', '$\\dfrac{x}{3}$'],
          answer: 0,
          explainHtml: '$\\dfrac{(x + 3)(x - 3)}{3(x - 3)} = \\dfrac{x + 3}{3}$.'
        }
      ]
    },
    {
      id: 'ch4-k2',
      code: '4.2',
      title: 'Multiplication & Division of Algebraic Fractions',
      methodNotes: [
        'For division, convert $\\div \\frac{C}{D}$ into $\\times \\frac{D}{C}$ as your very first step.',
        'Factorize every polynomial expression (by common factor or identities) so matching brackets cancel cleanly.'
      ],
      example: {
        questionHtml: 'Simplify $\\dfrac{4x^2 + 6xy}{3(x + 2)} \\div \\dfrac{2x + 3y}{x + 2}$.',
        steps: [
          { math: '$= \\dfrac{4x^2 + 6xy}{3(x + 2)} \\times \\dfrac{x + 2}{2x + 3y}$', why: 'Convert division into multiplication by the reciprocal.' },
          { math: '$= \\dfrac{2x(2x + 3y)}{3(x + 2)} \\times \\dfrac{x + 2}{2x + 3y}$', why: 'Factorize $4x^2 + 6xy = 2x(2x + 3y)$.' },
          { math: '$= \\dfrac{2x}{3}$', why: 'Cancel $(2x + 3y)$ and $(x + 2)$.' }
        ]
      },
      checks: [
        {
          id: 'ch4-k2-q1',
          type: 'input',
          promptHtml: 'Simplify $\\dfrac{6a^2}{5b} \\times \\dfrac{15b^2}{4a}$. (Type as e.g. <code>9ab/2</code>.)',
          answer: '9ab/2',
          accept: ['9ab/2', '4.5ab'],
          hint: 'Cancel numbers ($6\\times 15 = 90$, $5\\times 4 = 20$), then cancel $a$ and $b$.',
          explainHtml: '$\\dfrac{6a^2 \\cdot 15b^2}{5b \\cdot 4a} = \\dfrac{90a^2b^2}{20ab} = \\dfrac{9ab}{2}$.'
        },
        {
          id: 'ch4-k2-q2',
          type: 'mcq',
          promptHtml: 'Simplify $\\dfrac{4x^2 + 10xy}{5(x + 1)} \\div \\dfrac{4x + 10y}{x + 1}$.',
          options: ['$\\dfrac{x}{5}$', '$\\dfrac{2x}{5}$', '$\\dfrac{x}{10}$', '$\\dfrac{5}{x}$'],
          answer: 0,
          explainHtml: '$\\dfrac{2x(2x + 5y)}{5(x + 1)} \\times \\dfrac{x + 1}{2(2x + 5y)} = \\dfrac{2x}{5 \\times 2} = \\dfrac{x}{5}$.'
        },
        {
          id: 'ch4-k2-q3',
          type: 'input',
          promptHtml: 'Simplify $\\dfrac{-m^2 - 3mn}{3m} \\div \\dfrac{(m + 3n)^2}{6m + 18n}$.',
          answer: '-2',
          accept: ['-2'],
          hint: 'Factorize $-m^2 - 3mn = -m(m + 3n)$ and $6m + 18n = 6(m + 3n)$.',
          explainHtml: '$\\dfrac{-m(m+3n)}{3m} \\times \\dfrac{6(m+3n)}{(m+3n)^2} = \\dfrac{-1}{3} \\times 6 = -2$.'
        }
      ]
    },
    {
      id: 'ch4-k3',
      code: '4.3',
      title: 'Addition & Subtraction of Algebraic Fractions',
      methodNotes: [
        'Find the L.C.M. of the denominators.',
        'If denominators are opposites (e.g. $2k - 4$ and $4 - 2k$), rewrite $\\frac{+5}{4 - 2k} = \\frac{-5}{2k - 4}$ FIRST — do not multiply them together!',
        'Always wrap subtracted multi-term expressions in parentheses.'
      ],
      example: {
        questionHtml: 'Simplify $\\dfrac{k + 5}{3k - 6} + \\dfrac{7}{6 - 3k}$.',
        steps: [
          { math: '$= \\dfrac{k + 5}{3k - 6} - \\dfrac{7}{3k - 6}$', why: 'Use $6 - 3k = -(3k - 6)$ to align both denominators.' },
          { math: '$= \\dfrac{k + 5 - 7}{3k - 6} = \\dfrac{k - 2}{3(k - 2)}$', why: 'Combine numerators and factorize denominator.' },
          { math: '$= \\dfrac{1}{3}$', why: 'Cancel the common factor $(k - 2)$.' }
        ]
      },
      checks: [
        {
          id: 'ch4-k3-q1',
          type: 'input',
          promptHtml: 'Simplify $\\dfrac{3}{5m} + \\dfrac{1}{2m}$. (Type e.g. <code>11/(10m)</code>.)',
          answer: '11/(10m)',
          accept: ['11/(10m)', '11/10m'],
          hint: 'Common denominator is $10m$.',
          explainHtml: '$\\dfrac{6}{10m} + \\dfrac{5}{10m} = \\dfrac{11}{10m}$.'
        },
        {
          id: 'ch4-k3-q2',
          type: 'mcq',
          promptHtml: 'Simplify $\\dfrac{3}{4b} - \\dfrac{5}{6b}$.',
          options: ['$-\\dfrac{1}{12b}$', '$\\dfrac{1}{12b}$', '$-\\dfrac{1}{2b}$', '$-\\dfrac{2}{10b}$'],
          answer: 0,
          explainHtml: 'L.C.M. of $4b$ and $6b$ is $12b$: $\\dfrac{9}{12b} - \\dfrac{10}{12b} = -\\dfrac{1}{12b}$.'
        },
        {
          id: 'ch4-k3-q3',
          type: 'mcq',
          promptHtml: 'Simplify $\\dfrac{4p}{4q - p} - \\dfrac{p}{q}$.',
          options: [
            '$\\dfrac{p^2}{q(4q - p)}$',
            '$-\\dfrac{p^2}{q(4q - p)}$',
            '$\\dfrac{8pq - p^2}{q(4q - p)}$',
            '$\\dfrac{3p}{3q - p}$'
          ],
          answer: 0,
          explainHtml: '$\\dfrac{4pq - p(4q - p)}{q(4q - p)} = \\dfrac{4pq - 4pq + p^2}{q(4q - p)} = \\dfrac{p^2}{q(4q - p)}$.'
        }
      ]
    },
    {
      id: 'ch4-k4',
      code: '4.4',
      title: 'Formulae, Substitution & Change of Subject',
      methodNotes: [
        'When changing the subject to $x$ and $x$ appears in two places (numerator and denominator), gather BOTH $x$-terms onto the L.H.S. and factorize out $x$.',
        'Make sure the final line has the subject alone on the L.H.S. ($x = \\dots$) to avoid a <code>pp-1</code> penalty.'
      ],
      example: {
        questionHtml: 'Consider $T = \\dfrac{3RS}{S - 2}$. Make $S$ the subject of the formula.',
        steps: [
          { math: '$T(S - 2) = 3RS$', why: 'Multiply both sides by $(S - 2)$ to clear the denominator.' },
          { math: '$ST - 2T = 3RS$', why: 'Expand $T(S - 2)$ so $S$ is freed from the bracket.' },
          { math: '$ST - 3RS = 2T$', why: 'Group all $S$-terms on the L.H.S. and non-$S$ terms on the R.H.S.' },
          { math: '$S(T - 3R) = 2T$', why: 'Factorize out $S$.' },
          { math: '$S = \\dfrac{2T}{T - 3R}$', why: 'Divide both sides by $(T - 3R)$, leaving $S$ on the L.H.S.' }
        ]
      },
      checks: [
        {
          id: 'ch4-k4-q1',
          type: 'mcq',
          promptHtml: 'Which of the following formulae has/have $r$ as the subject?',
          romanItems: ['$r = x - \\dfrac{r}{y}$', '$r = \\dfrac{xy - 1}{y}$', '$-r = (x - 1)y$'],
          options: ['I only', 'II only', 'I and II only', 'II and III only'],
          answer: 1,
          explainHtml: 'In I, $r$ still appears on the R.H.S. In III, $-r$ has coefficient $-1$, not $+1$. Only II has $r$ standing alone on one side and absent from the other.'
        },
        {
          id: 'ch4-k4-q2',
          type: 'input',
          promptHtml: 'If $S = \\dfrac{2T}{T - 3R}$, find the value of $S$ when $T = 4$ and $R = 6$. (Type as a fraction, e.g. <code>-4/7</code>.)',
          answer: '-4/7',
          accept: ['-4/7'],
          hint: 'Substitute $T = 4$ and $R = 6$ carefully.',
          explainHtml: '$S = \\dfrac{2(4)}{4 - 3(6)} = \\dfrac{8}{-14} = -\\dfrac{4}{7}$.'
        },
        {
          id: 'ch4-k4-q3',
          type: 'mcq',
          promptHtml: 'Make $x$ the subject of $y = \\dfrac{x + a}{x - b}$.',
          options: [
            '$x = \\dfrac{a + by}{y - 1}$',
            '$x = \\dfrac{a - by}{y - 1}$',
            '$x = \\dfrac{a + by}{1 - y}$',
            '$x = \\dfrac{by - a}{y + 1}$'
          ],
          answer: 0,
          explainHtml: '$y(x - b) = x + a \\implies xy - by = x + a \\implies xy - x = a + by \\implies x(y - 1) = a + by \\implies x = \\dfrac{a + by}{y - 1}$.'
        }
      ]
    }
  ],
  utQuestions: [
    {
      id: 'ut-ch4-1',
      utLabel: 'UT2 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Definition of Subject & Algebraic Fractions',
      difficulty: 'Easy',
      marks: 2,
      noCalc: true,
      title: 'Checking Valid Formula Subjects',
      stemHtml: 'Which of the following formulae has/have $t$ as the subject?',
      romanItems: [
        '$t = \\dfrac{3m - 1}{2}$',
        '$t = 5k + 2t$',
        '$-t = m(k + 1)$'
      ],
      options: ['I only', 'I and II only', 'II and III only', 'I, II and III'],
      answer: 0,
      strategyHint: 'Check both conditions: coefficient $+1$ on its own side AND the letter $t$ must NOT appear anywhere on the other side.',
      markingScheme: [
        { work: 'I: $t$ stands alone on LHS and does not appear on RHS. (Correct)', mark: '—' },
        { work: 'II: $t$ appears on RHS. III: $-t$ has negative sign. $\\therefore$ A', mark: '2A' }
      ]
    },
    {
      id: 'ut-ch4-2',
      utLabel: 'UT2 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Formulae & Substitution',
      difficulty: 'Medium',
      marks: 2,
      noCalc: true,
      title: 'Partial Sum of Cubes Formula Trap',
      stemHtml: 'If the sum of the cubes of the first $n$ natural numbers is $S$, then $S$ can be calculated by the formula $S = \\dfrac{n^2(n + 1)^2}{4}$. Find the value of $2^3 + 3^3 + \\dots + 10^3$.',
      options: ['$2499$', '$3024$', '$3025$', '$3600$'],
      answer: 1,
      strategyHint: 'Notice $1^3$ is missing at the start! Compute $S$ for $n = 10$, then subtract $1^3$.',
      markingScheme: [
        { work: 'When $n = 10$, $S = \\dfrac{10^2(10 + 1)^2}{4} = \\dfrac{100 \\times 121}{4} = 25 \\times 121 = 3025$', mark: '1M' },
        { work: '$\\therefore 2^3 + 3^3 + \\dots + 10^3 = 3025 - 1^3 = 3024 \\quad \\therefore \\text{B}$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch4-3',
      utLabel: 'UT2 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Adding & Subtracting Algebraic Fractions',
      difficulty: 'Easy / Medium',
      marks: 6,
      noCalc: true,
      title: 'Common Denominator & Opposite-Sign Denominators',
      stemHtml: 'Simplify the following expressions:',
      partsHtml: [
        '(a) $\\dfrac{4}{3m} + \\dfrac{1}{2m}$ (2 marks)',
        '(b) $\\dfrac{k + 4}{2k - 6} + \\dfrac{7}{6 - 2k}$ (2 marks)',
        '(c) $\\dfrac{3p}{2q - p} - \\dfrac{p}{q}$ (2 marks)'
      ],
      strategyHint: 'In (b), notice $6 - 2k = -(2k - 6)$. In (c), use brackets around $(2q - p)$ when subtracting!',
      markingScheme: [
        { work: '(a) $\\dfrac{4}{3m} + \\dfrac{1}{2m} = \\dfrac{8}{6m} + \\dfrac{3}{6m}$', mark: '1M for common denom.' },
        { work: '$= \\dfrac{11}{6m}$', mark: '1A' },
        { work: '(b) $\\dfrac{k + 4}{2k - 6} + \\dfrac{7}{6 - 2k} = \\dfrac{k + 4}{2k - 6} - \\dfrac{7}{2k - 6}$', mark: '1M for $6-2k=-(2k-6)$' },
        { work: '$= \\dfrac{k - 3}{2(k - 3)} = \\dfrac{1}{2}$', mark: '1A' },
        { work: '(c) $\\dfrac{3p}{2q - p} - \\dfrac{p}{q} = \\dfrac{3pq - p(2q - p)}{q(2q - p)}$', mark: '1M for common denom.' },
        { work: '$= \\dfrac{3pq - 2pq + p^2}{q(2q - p)} = \\dfrac{pq + p^2}{q(2q - p)}$', mark: '1A or equiv.' }
      ]
    },
    {
      id: 'ut-ch4-4',
      utLabel: 'UT2 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Division of Algebraic Fractions',
      difficulty: 'Medium',
      marks: 3,
      noCalc: true,
      title: 'Factorize-Then-Cancel Algebraic Division',
      stemHtml: 'Simplify $\\dfrac{6x^2 + 15xy}{7(x + 1)} \\div \\dfrac{4x + 10y}{x + 1}$. (3 marks)',
      strategyHint: 'Flip the second fraction first, then factorize $6x^2 + 15xy$ and $4x + 10y$ to expose the common factor $(2x + 5y)$.',
      markingScheme: [
        { work: '$= \\dfrac{6x^2 + 15xy}{7(x + 1)} \\times \\dfrac{x + 1}{4x + 10y}$', mark: '1M for $\\div \\frac{a}{b} = \\times \\frac{b}{a}$' },
        { work: '$= \\dfrac{3x(2x + 5y)}{7(x + 1)} \\times \\dfrac{x + 1}{2(2x + 5y)}$', mark: '1M for factorization' },
        { work: '$= \\dfrac{3x}{14}$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch4-5',
      utLabel: 'UT2 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Change of Subject & Substitution',
      difficulty: 'Medium',
      marks: 4,
      noCalc: true,
      title: 'Target Variable in Both Numerator and Denominator',
      stemHtml: 'Consider the formula $B = \\dfrac{5k}{k - 2}$.',
      partsHtml: [
        '(a) Make $k$ the subject of the above formula. (3 marks)',
        '(b) Find the value of $k$ when $B = 7$. (1 mark)'
      ],
      strategyHint: 'Multiply both sides by $(k - 2)$, expand, bring $5k$ to the L.H.S., factorize $k$ out, and leave $k$ on the L.H.S.!',
      markingScheme: [
        { work: '(a) $B(k - 2) = 5k$', mark: '1M multiplying $k-2$' },
        { work: '$Bk - 2B = 5k \\implies Bk - 5k = 2B$', mark: '1M putting $k$ on one side' },
        { work: '$k(B - 5) = 2B \\implies k = \\dfrac{2B}{B - 5}$', mark: '1A (pp-1 if $k$ on RHS)' },
        { work: '(b) When $B = 7$, $k = \\dfrac{2(7)}{7 - 5} = \\dfrac{14}{2} = 7$', mark: '1A' }
      ]
    }
  ]
});
