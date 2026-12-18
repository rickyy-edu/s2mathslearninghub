window.S2_HUB.chapters.push({
  id: 'ch2',
  number: 2,
  book: 'Book 2A',
  ut: 'UT1',
  accent: '#4f46e5',
  title: 'Manipulations & Factorization of Polynomials',
  subtitle: 'Positive integral indices, polynomial anatomy, addition/subtraction, expansion, and factorization by common factors & grouping.',
  labId: 'lab-ch2',
  summaryCards: [
    {
      id: 'ch2-s1',
      title: '1. Five Laws of Positive Integral Indices',
      prompt: 'For positive integers $m, n$ (and $b \\neq 0$), state the 5 index laws for $a^m \\times a^n$, $a^m \\div a^n$, $(a^m)^n$, $(ab)^n$, and $(\\frac{a}{b})^n$.',
      answerHtml: `
        <ul>
          <li><strong>Multiplication (same base):</strong> $a^m \\times a^n = a^{m+n}$</li>
          <li><strong>Division (same base, $a \\neq 0$):</strong> $a^m \\div a^n = a^{m-n}$ (when $m > n$), or $\\frac{1}{a^{n-m}}$ (when $n > m$), and $a^0 = 1$ ($a \\neq 0$)</li>
          <li><strong>Power of a power:</strong> $(a^m)^n = a^{mn}$</li>
          <li><strong>Power of a product:</strong> $(ab)^n = a^n b^n$</li>
          <li><strong>Power of a quotient:</strong> $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$</li>
        </ul>`,
      teacherNote: 'Watch out: $a^4 + a^3 \\neq a^7$! Index laws apply to multiplication and division, NEVER addition or subtraction.'
    },
    {
      id: 'ch2-s2',
      title: '2. Negative Base & Change of Base',
      prompt: 'How do we simplify $(-a)^n$ when $n$ is even vs odd, and how do we combine $4^x \\cdot 16^y$?',
      answerHtml: `
        <ul>
          <li><strong>Negative base:</strong> $(-a)^n = a^n$ when $n$ is an <strong>even</strong> integer; $(-a)^n = -a^n$ when $n$ is an <strong>odd</strong> integer.</li>
          <li>Note the bracket: $(-2)^4 = +16$, whereas $-2^4 = -16$.</li>
          <li><strong>Change of base:</strong> Express both powers with the same prime base first:<br>
          $4^x \\cdot 16^y = (2^2)^x \\cdot (2^4)^y = 2^{2x} \\cdot 2^{4y} = 2^{2x+4y}$.</li>
        </ul>`
    },
    {
      id: 'ch2-s3',
      title: '3. Monomials, Polynomials & Degree',
      prompt: 'What makes an expression a polynomial (and what disqualifies it)? How do we find its degree?',
      answerHtml: `
        <ul>
          <li><strong>Monomial:</strong> A single term — a number, a variable with a non-negative integral index, or their product (e.g. $-6x^3y^2$).</li>
          <li><strong>NOT a polynomial:</strong> Variables in the denominator (e.g. $\\frac{3}{x}$), fractional indices ($\\sqrt{x}$), or negative indices ($x^{-2}$).</li>
          <li><strong>Degree of a monomial:</strong> Sum of indices of <strong>all</strong> variables (e.g. $-6x^3y^2$ has degree $3+2=5$).</li>
          <li><strong>Degree of a polynomial:</strong> The <strong>highest</strong> degree among all its terms.</li>
          <li><strong>Descending / Ascending powers:</strong> Indices of a chosen variable decrease / increase from left to right.</li>
        </ul>`
    },
    {
      id: 'ch2-s4',
      title: '4. Addition & Subtraction of Polynomials',
      prompt: 'State the 3-step procedure for adding or subtracting polynomials safely.',
      answerHtml: `
        <ul>
          <li><strong>Like terms:</strong> Terms with the exact same variable(s) and exact same corresponding indices (e.g. $-3x^2y$ and $5yx^2$ are like terms).</li>
          <li><strong>Step 1:</strong> Remove brackets (flip EVERY sign inside a bracket preceded by a minus sign).</li>
          <li><strong>Step 2:</strong> Group like terms together.</li>
          <li><strong>Step 3:</strong> Combine coefficients of like terms.</li>
        </ul>`
    },
    {
      id: 'ch2-s5',
      title: '5. Expansion vs Factorization & Grouping',
      prompt: 'How are expansion and factorization related? What should you do when 4 terms share no single common factor?',
      answerHtml: `
        <ul>
          <li><strong>Expansion (Rainbow Method):</strong> Multiply each term in the first bracket by every term in the second bracket using the distributive law to <strong>remove brackets</strong>.</li>
          <li><strong>Factorization:</strong> Express a polynomial as a product of its factors by <strong>extracting the H.C.F.</strong> (put brackets back!).</li>
          <li><strong>Sign-flipping trick:</strong> $(b - a) = -(a - b)$, so $-(5+2d)(2-c) = +(5+2d)(c-2)$.</li>
          <li><strong>Grouping terms (4 terms):</strong> Pair terms that share common factors, factor each pair, then extract the common bracket.</li>
        </ul>`,
      teacherNote: 'Tips for you: Unlike our life, expansion and factorization can actually be reversed. And when grouping terms: try not to let any term be lonely!'
    }
  ],
  examAlerts: [
    '<strong>Sign of coefficient:</strong> In $x^5y - 6x^3y^2 + 2x$, the coefficient of $x^3y^2$ is <strong>$-6$</strong>, NOT $6$. Always include the sign!',
    '<strong>Degree of multi-variable terms:</strong> Add ALL variable exponents ($x^3y^2 \\implies 3+2=5$), do not just pick the largest single exponent.',
    '<strong>Complete factorization:</strong> After factoring $(7d-2)(c-2) + (5+2d)(c-2) = (c-2)(9d+3)$, check inside every bracket for remaining numerical common factors: $3(c-2)(3d+1)$.',
    '<strong>Units penalty (<span class="badge badge-pp">u-1</span>):</strong> In word problems about area or volume in terms of $x$, always wrap the polynomial in brackets with units, e.g. $(x^3 + 4x^2 - 3x - 18)\\text{ cm}^3$.'
  ],
  skills: [
    {
      id: 'ch2-k1',
      code: '2.1',
      title: 'Laws of Positive Integral Indices',
      methodNotes: [
        'Handle signs and coefficients first: check whether the exponent outside a negative base is even ($+$) or odd ($-$).',
        'Apply $(a^m b^n)^k = a^{mk} b^{nk}$ before multiplying or dividing.',
        'For change-of-base MCQs (e.g. $5^{4x} \\cdot 25^y$), rewrite all powers using the smallest common base ($25 = 5^2$).'
      ],
      example: {
        questionHtml: 'Simplify $\\dfrac{-(2a^3b)^2 \\times (-a^2b^4)^3}{4a^7b^8}$ and express your answer with positive indices.',
        steps: [
          { math: '$\\text{Numerator} = -(4a^6b^2) \\times (-a^6b^{12})$', why: 'Apply $(ab)^n = a^nb^n$ and $(a^m)^n = a^{mn}$; odd power $(-1)^3 = -1$.' },
          { math: '$= 4a^{6+6}b^{2+12} = 4a^{12}b^{14}$', why: 'Multiply coefficients $(-4)(-1) = +4$ and add indices of like bases.' },
          { math: '$\\dfrac{4a^{12}b^{14}}{4a^7b^8} = a^{12-7}b^{14-8}$', why: 'Cancel $4$ and apply $a^m \\div a^n = a^{m-n}$.' },
          { math: '$= a^5b^6$', why: 'Final simplified answer with positive indices.' }
        ]
      },
      checks: [
        {
          id: 'ch2-k1-q1',
          type: 'mcq',
          promptHtml: 'Simplify $\\dfrac{-(xy^3)^4}{(-2x^2y)^2}$.',
          options: [
            '$-\\dfrac{y^{10}}{4}$',
            '$\\dfrac{y^{10}}{4}$',
            '$-\\dfrac{y^{10}}{2}$',
            '$-\\dfrac{x^2y^{10}}{4}$'
          ],
          answer: 0,
          explainHtml: 'Numerator $= -x^4y^{12}$. Denominator $= (-2)^2 x^4 y^2 = 4x^4y^2$. Dividing gives $\\dfrac{-x^4y^{12}}{4x^4y^2} = -\\dfrac{y^{10}}{4}$.'
        },
        {
          id: 'ch2-k1-q2',
          type: 'mcq',
          promptHtml: 'Express $5^{6x} \\cdot 25^y$ as a single power of $5$.',
          options: [
            '$5^{6x+y}$',
            '$5^{6x+2y}$',
            '$5^{12xy}$',
            '$25^{3x+2y}$'
          ],
          answer: 1,
          explainHtml: '$25^y = (5^2)^y = 5^{2y}$. Therefore $5^{6x} \\cdot 25^y = 5^{6x} \\cdot 5^{2y} = 5^{6x+2y}$.'
        },
        {
          id: 'ch2-k1-q3',
          type: 'input',
          promptHtml: 'Given that $p^m = 3$ and $p^n = 5$, where $m$ and $n$ are positive integers, find the numerical value of $p^{2(m+n)}$.',
          answer: '225',
          accept: ['225'],
          hint: 'Rewrite $p^{2(m+n)}$ as $(p^{m+n})^2 = (p^m \\times p^n)^2$.',
          explainHtml: '$p^{2(m+n)} = (p^{m+n})^2 = (p^m \\times p^n)^2 = (3 \\times 5)^2 = 15^2 = 225$.'
        }
      ]
    },
    {
      id: 'ch2-k2',
      code: '2.2',
      title: 'Basic Knowledge of Polynomials',
      methodNotes: [
        'A term is a polynomial term only if all variables have non-negative integer exponents and never appear in a denominator.',
        'Always read coefficients together with the preceding $+$ or $-$ sign.',
        'To arrange in descending powers of $x$, sort terms from highest $x$-exponent down to the constant term.'
      ],
      example: {
        questionHtml: 'Consider the polynomial $4x^3y - 7x^2y^3 + 9y - 11$. State its degree, the coefficient of $x^2y^3$, and the constant term.',
        steps: [
          { math: 'Terms & degrees: $4x^3y$ (deg $3+1=4$), $-7x^2y^3$ (deg $2+3=5$), $9y$ (deg $1$), $-11$ (deg $0$)', why: 'Add the indices of all variables in each monomial.' },
          { math: 'Degree of polynomial $= 5$', why: 'Pick the largest term degree.' },
          { math: 'Coefficient of $x^2y^3 = -7$, Constant term $= -11$', why: 'Include the minus sign attached to each term.' }
        ]
      },
      checks: [
        {
          id: 'ch2-k2-q1',
          type: 'mcq',
          promptHtml: 'Which of the following is/are polynomial(s)?',
          romanItems: ['$-7$', '$\\dfrac{3}{x} + 2$', '$\\dfrac{2}{5}x^2 - 1$'],
          options: ['I only', 'II only', 'I and III only', 'I, II and III'],
          answer: 2,
          explainHtml: 'I ($-7$) is a constant polynomial. II ($\\frac{3}{x}+2 = 3x^{-1}+2$) has a variable in the denominator, so it is NOT a polynomial. III has fractional coefficient $\\frac{2}{5}$ (allowed!) and index $2$. So I and III only.'
        },
        {
          id: 'ch2-k2-q2',
          type: 'mcq',
          promptHtml: 'Consider the polynomial $3x^4y - 8x^2y^3 + 5x$. Which of the following is/are true?',
          romanItems: [
            'The coefficient of $x^2y^3$ is $8$.',
            'The constant term is $0$.',
            'The degree of the polynomial is $10$.'
          ],
          options: ['I only', 'II only', 'I and II only', 'II and III only'],
          answer: 1,
          explainHtml: 'I is false (coefficient is $-8$). II is true (no constant term appears, so it is $0$). III is false (highest term degree is $4+1 = 5$ and $2+3 = 5$, not $10$).'
        },
        {
          id: 'ch2-k2-q3',
          type: 'input',
          promptHtml: 'Find the degree of the polynomial $2a^3b^2 - 9a^4b^2 + 6ab - 3$.',
          answer: '6',
          accept: ['6'],
          hint: 'Find the sum of indices in each term and choose the maximum.',
          explainHtml: 'Term degrees are $3+2=5$, $4+2=6$, $1+1=2$, and $0$. The highest degree is $6$.'
        }
      ]
    },
    {
      id: 'ch2-k3',
      code: '2.3',
      title: 'Addition & Subtraction of Polynomials',
      methodNotes: [
        'Remove brackets carefully: $-(A - B + C) = -A + B - C$.',
        'Check commutative variable order: $3x^2y$ and $-5yx^2$ ARE like terms!',
        'Write the final answer in descending (or ascending) powers of the main variable.'
      ],
      example: {
        questionHtml: 'Simplify $(6m^2n - 3mn + 4) - (2mn - 5m^2n - 7)$.',
        steps: [
          { math: '$= 6m^2n - 3mn + 4 - 2mn + 5m^2n + 7$', why: 'Remove brackets; flip all signs in the second bracket.' },
          { math: '$= (6m^2n + 5m^2n) + (-3mn - 2mn) + (4 + 7)$', why: 'Group like terms together.' },
          { math: '$= 11m^2n - 5mn + 11$', why: 'Combine coefficients.' }
        ]
      },
      checks: [
        {
          id: 'ch2-k3-q1',
          type: 'input',
          promptHtml: 'Simplify $(5x^2 - 3x + 2) - (2x^2 - 7x - 4)$. (Write in descending powers of $x$ without spaces, e.g. <code>3x^2+4x+6</code>.)',
          answer: '3x^2+4x+6',
          accept: ['3x^2+4x+6'],
          hint: 'Flip signs in the second bracket: $-2x^2 + 7x + 4$.',
          explainHtml: '$5x^2 - 3x + 2 - 2x^2 + 7x + 4 = 3x^2 + 4x + 6$.'
        },
        {
          id: 'ch2-k3-q2',
          type: 'mcq',
          promptHtml: 'Simplify $(4a - 3b) - 2(a - 5b)$.',
          options: ['$2a - 13b$', '$2a + 7b$', '$2a - 8b$', '$6a + 7b$'],
          answer: 1,
          explainHtml: '$(4a - 3b) - 2(a - 5b) = 4a - 3b - 2a + 10b = 2a + 7b$. Remember $(-2)(-5b) = +10b$.'
        },
        {
          id: 'ch2-k3-q3',
          type: 'input',
          promptHtml: 'Subtract $3y^2 - 4y + 1$ from $7y^2 + 2y - 5$. (Write in descending powers of $y$, e.g. <code>4y^2+6y-6</code>.)',
          answer: '4y^2+6y-6',
          accept: ['4y^2+6y-6'],
          hint: '"Subtract A from B" means $B - A$, not $A - B$.',
          explainHtml: '$(7y^2 + 2y - 5) - (3y^2 - 4y + 1) = 7y^2 + 2y - 5 - 3y^2 + 4y - 1 = 4y^2 + 6y - 6$.'
        }
      ]
    },
    {
      id: 'ch2-k4',
      code: '2.4',
      title: 'Multiplication (Expansion) of Polynomials',
      methodNotes: [
        'Use the Rainbow Method: every term in the first bracket multiplies every term in the second.',
        'If subtracting a product, keep the expanded product inside brackets first: $A - (B)(C) = A - (\\dots)$.',
        'To find only one specific coefficient in a product, you can multiply just the pairs that produce that power!'
      ],
      example: {
        questionHtml: 'Expand and simplify $(3x - 2y)(2x + 5y) - 4x(x - 3y)$.',
        steps: [
          { math: '$(3x - 2y)(2x + 5y) = 3x(2x + 5y) - 2y(2x + 5y)$', why: 'Distribute each term of the first bracket.' },
          { math: '$= 6x^2 + 15xy - 4xy - 10y^2 = 6x^2 + 11xy - 10y^2$', why: 'Combine the $xy$ like terms.' },
          { math: '$-4x(x - 3y) = -4x^2 + 12xy$', why: 'Expand the second product carefully (watch $(-4x)(-3y) = +12xy$).' },
          { math: '$\\text{Total} = (6x^2 - 4x^2) + (11xy + 12xy) - 10y^2 = 2x^2 + 23xy - 10y^2$', why: 'Collect all like terms.' }
        ]
      },
      checks: [
        {
          id: 'ch2-k4-q1',
          type: 'input',
          promptHtml: 'Expand $-3x(2x - 4y + 1)$. (Type without spaces, e.g. <code>-6x^2+12xy-3x</code>.)',
          answer: '-6x^2+12xy-3x',
          accept: ['-6x^2+12xy-3x'],
          hint: 'Multiply $-3x$ by each of the three terms inside the bracket.',
          explainHtml: '$-3x(2x) - 3x(-4y) - 3x(1) = -6x^2 + 12xy - 3x$.'
        },
        {
          id: 'ch2-k4-q2',
          type: 'mcq',
          promptHtml: 'Expand $(3a - 2b)(2a - 5b)$.',
          options: [
            '$6a^2 - 19ab + 10b^2$',
            '$6a^2 - 11ab + 10b^2$',
            '$6a^2 - 19ab - 10b^2$',
            '$6a^2 + 11ab - 10b^2$'
          ],
          answer: 0,
          explainHtml: '$3a(2a) + 3a(-5b) - 2b(2a) - 2b(-5b) = 6a^2 - 15ab - 4ab + 10b^2 = 6a^2 - 19ab + 10b^2$.'
        },
        {
          id: 'ch2-k4-q3',
          type: 'input',
          promptHtml: 'Find the coefficient of $x^2$ in the expansion of $(2x^2 - 3x + 4)(x - 5)$.',
          answer: '-13',
          accept: ['-13'],
          hint: 'Which pairs give $x^2$? $(2x^2)(-5)$ and $(-3x)(x)$.',
          explainHtml: 'The $x^2$ terms come from $2x^2 \\cdot (-5) + (-3x) \\cdot x = -10x^2 - 3x^2 = -13x^2$. So the coefficient is $-13$.'
        }
      ]
    },
    {
      id: 'ch2-k5',
      code: '2.5',
      title: 'Factorization (Common Factors & Grouping)',
      methodNotes: [
        'Always take out the Highest Common Factor (numerical H.C.F. AND lowest power of common letters) first.',
        'Spot opposite brackets: $(b - a) = -(a - b)$. Flip the sign in front when reversing the subtraction.',
        'For 4 terms, group into two pairs that yield an identical bracket, then factor out that common bracket.'
      ],
      example: {
        questionHtml: 'Factorize $(7d - 2)(c - 2) - (5 + 2d)(2 - c)$ completely.',
        steps: [
          { math: '$= (7d - 2)(c - 2) + (5 + 2d)(c - 2)$', why: 'Use $(2 - c) = -(c - 2)$, turning the minus sign into $+$.' },
          { math: '$= (c - 2)[(7d - 2) + (5 + 2d)]$', why: 'Extract the common bracket $(c - 2)$.' },
          { math: '$= (c - 2)(9d + 3)$', why: 'Simplify inside the second bracket.' },
          { math: '$= 3(c - 2)(3d + 1)$', why: 'Factor out the remaining numerical common factor $3$!' }
        ]
      },
      checks: [
        {
          id: 'ch2-k5-q1',
          type: 'mcq',
          promptHtml: 'Which of the following polynomials has/have the factor $x - 3$?',
          romanItems: [
            '$5x^2 - 15x$',
            '$2xy - 6y + 4x - 12$',
            '$x(x + 3) - 2(3 + x)$'
          ],
          options: ['I only', 'II only', 'I and II only', 'II and III only'],
          answer: 2,
          explainHtml: 'I: $5x(x-3)$ has factor $x-3$. II: $2y(x-3) + 4(x-3) = (x-3)(2y+4)$ has factor $x-3$. III: $(x+3)(x-2)$ does NOT have factor $x-3$.'
        },
        {
          id: 'ch2-k5-q2',
          type: 'input',
          promptHtml: 'Factorize $12ax - 18ay + 6az$ completely.',
          answer: '6a(2x-3y+z)',
          accept: ['6a(2x-3y+z)'],
          hint: 'The H.C.F. of $12, 18, 6$ is $6$, and every term contains $a$.',
          explainHtml: '$12ax - 18ay + 6az = 6a(2x - 3y + z)$.'
        },
        {
          id: 'ch2-k5-q3',
          type: 'input',
          promptHtml: 'Factorize $4ab - 8a + 3b - 6$ by grouping terms.',
          answer: '(b-2)(4a+3)',
          accept: ['(b-2)(4a+3)', '(4a+3)(b-2)'],
          hint: 'Group the first two terms and the last two terms: $4a(b - 2) + 3(b - 2)$.',
          explainHtml: '$4ab - 8a + 3b - 6 = 4a(b - 2) + 3(b - 2) = (b - 2)(4a + 3)$.'
        }
      ]
    }
  ],
  utQuestions: [
    {
      id: 'ut-ch2-1',
      utLabel: 'UT1 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Laws of Indices',
      difficulty: 'Hard',
      marks: 2,
      noCalc: true,
      title: 'Evaluating Index Expressions Without Finding the Base',
      stemHtml: 'Given that $x^m = 5$ and $x^n = 6$, where $m$ and $n$ are positive integers, find the value of $x^{2(m+n)}$.',
      options: ['$60$', '$121$', '$900$', '$1800$'],
      answer: 2,
      strategyHint: 'Do not try to solve for $x, m, n$! Rewrite $x^{2(m+n)}$ using $(a^p)^q = a^{pq}$ and $a^{m+n} = a^m \\times a^n$.',
      markingScheme: [
        { work: '$x^{2(m+n)} = (x^{m+n})^2 = (x^m \\times x^n)^2$', mark: '1M' },
        { work: '$= (5 \\times 6)^2 = 30^2 = 900 \\quad \\therefore \\text{C}$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch2-2',
      utLabel: 'UT1 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Factorization & Factor Recognition',
      difficulty: 'Medium',
      marks: 2,
      noCalc: true,
      title: 'I / II / III Factor Recognition Trap',
      stemHtml: 'Which of the following polynomials has/have the factor $x - 4$?',
      romanItems: [
        '$3x^3 - 12x^2$',
        '$2xy - 8y - 3x + 12$',
        '$x(x + 4) + 5(4 + x)$'
      ],
      options: ['I only', 'II only', 'I and II only', 'II and III only'],
      answer: 2,
      strategyHint: 'Factorize all three completely! Watch the minus sign in II: $-3x + 12 = -3(x - 4)$. And note $4 + x = x + 4$ in III.',
      markingScheme: [
        { work: 'For I: $3x^3 - 12x^2 = 3x^2(x - 4)$ (has factor $x-4$)', mark: '—' },
        { work: 'For II: $2xy - 8y - 3x + 12 = 2y(x - 4) - 3(x - 4) = (x - 4)(2y - 3)$ (has factor $x-4$)', mark: '—' },
        { work: 'For III: $x(x + 4) + 5(4 + x) = (x + 4)(x + 5)$ (NO factor $x-4$) $\\therefore$ C', mark: '2A' }
      ]
    },
    {
      id: 'ut-ch2-3',
      utLabel: 'UT1 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Index Simplification & Factorization',
      difficulty: 'Easy / Medium',
      marks: 6,
      noCalc: true,
      title: 'Algebraic Manipulation Double-Check',
      stemHtml: 'Simplify or factorize the following expressions:',
      partsHtml: [
        '(a) Simplify $8p^3 \\times \\dfrac{3p^2}{4p}$. (3 marks)',
        '(b) Factorize $(8a - 3)(b - 5) - (4a + 1)(5 - b)$ completely. (3 marks)'
      ],
      strategyHint: 'In (b), rewrite $(5 - b)$ as $-(b - 5)$ first, then remember to take out any numerical common factor at the very end!',
      markingScheme: [
        { work: '(a) $8p^3 \\times \\dfrac{3p^2}{4p} = \\dfrac{24p^5}{4p}$', mark: '1M for $a^m \\times a^n = a^{m+n}$' },
        { work: '$= 6p^4$', mark: '1M for $\\frac{a^m}{a^n}=a^{m-n}$ + 1A' },
        { work: '(b) $(8a - 3)(b - 5) - (4a + 1)(5 - b) = (8a - 3)(b - 5) + (4a + 1)(b - 5)$', mark: '1M' },
        { work: '$= (b - 5)(8a - 3 + 4a + 1) = (b - 5)(12a - 2)$', mark: '1M' },
        { work: '$= 2(b - 5)(6a - 1)$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch2-4',
      utLabel: 'UT1 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Polynomial Expansion & Applications',
      difficulty: 'Medium / Hard',
      marks: 6,
      noCalc: true,
      title: 'Geometric Volume & Change When Variable Doubles',
      stemHtml: 'A rectangular box has a height of $(x - 2)\\text{ cm}$, and its base is a square with a side length of $(x + 3)\\text{ cm}$.',
      partsHtml: [
        '(a) Express the volume of the box as a polynomial in terms of $x$, expand the polynomial and arrange the terms in descending powers of $x$. (3 marks)',
        '(b) Find the change in the volume of the box when the value of $x$ is doubled. (3 marks)'
      ],
      strategyHint: 'Base is a SQUARE, so Base Area $= (x+3)^2$. For (b), substitute $2x$ in place of $x$ everywhere in (a), then compute $\\text{New} - \\text{Original}$. Do not forget $\\text{cm}^3$!',
      markingScheme: [
        { work: '(a) $\\text{Volume} = (x - 2)(x + 3)^2\\text{ cm}^3$', mark: '1M' },
        { work: '$= (x - 2)(x^2 + 6x + 9)\\text{ cm}^3$', mark: '1M for expansion' },
        { work: '$= (x^3 + 6x^2 + 9x - 2x^2 - 12x - 18)\\text{ cm}^3 = (x^3 + 4x^2 - 3x - 18)\\text{ cm}^3$', mark: '1A (u-1 if no unit)' },
        { work: '(b) $\\text{New volume} = [(2x)^3 + 4(2x)^2 - 3(2x) - 18]\\text{ cm}^3$', mark: '1M for sub $2x$' },
        { work: '$= (8x^3 + 16x^2 - 6x - 18)\\text{ cm}^3$', mark: '—' },
        { work: '$\\text{Change} = [(8x^3 + 16x^2 - 6x - 18) - (x^3 + 4x^2 - 3x - 18)]\\text{ cm}^3$', mark: '1M for New $-$ Original' },
        { work: '$= (7x^3 + 12x^2 - 3x)\\text{ cm}^3$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch2-5',
      utLabel: 'UT1 Style • Section C Bonus',
      section: 'Section C (Bonus)',
      topic: 'Multi-step Guided Factorization',
      difficulty: 'Hard',
      marks: 5,
      noCalc: true,
      title: 'Splitting Middle Term & 5-Term Factorization',
      stemHtml: 'Carry out the following factorizations step by step:',
      partsHtml: [
        '(a) Factorize $x^2 - 5x$ and $-3x + 15$. (1 mark)',
        '(b) Using (a), or otherwise, factorize $x^2 - 8x + 15$. (2 marks)',
        '(c) Factorize $2x^2 - 16x + 30 - 5xy + 15y$. (2 marks)'
      ],
      strategyHint: 'Notice $-8x = -5x - 3x$! In (c), factor out $2$ from the first three terms to reveal $x^2 - 8x + 15$, and factor out $-5y$ from the last two terms.',
      markingScheme: [
        { work: '(a) $x^2 - 5x = x(x - 5)$ and $-3x + 15 = -3(x - 5)$', mark: '1A for both' },
        { work: '(b) $x^2 - 8x + 15 = x^2 - 5x - 3x + 15$', mark: '1M' },
        { work: '$= x(x - 5) - 3(x - 5) = (x - 5)(x - 3)$', mark: '1A' },
        { work: '(c) $2x^2 - 16x + 30 - 5xy + 15y = 2(x^2 - 8x + 15) - 5y(x - 3)$', mark: '—' },
        { work: '$= 2(x - 5)(x - 3) - 5y(x - 3)$', mark: '1M for using (b)' },
        { work: '$= (x - 3)[2(x - 5) - 5y] = (x - 3)(2x - 10 - 5y)$', mark: '1A' }
      ]
    }
  ]
});
