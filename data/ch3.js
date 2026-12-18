window.S2_HUB.chapters.push({
  id: 'ch3',
  number: 3,
  book: 'Book 2A',
  ut: 'UT1',
  accent: '#7c3aed',
  title: 'Identities',
  subtitle: 'Meaning & proofs of identities, comparing coefficients, Difference of Two Squares, and Perfect Square Identities.',
  labId: 'lab-ch3',
  summaryCards: [
    {
      id: 'ch3-s1',
      title: '1. Equation vs Identity (≡)',
      prompt: 'What is the fundamental difference between an equation and an identity? Give an example of each.',
      answerHtml: `
        <ul>
          <li><strong>Equation ($=$):</strong> True only for specific value(s) of the variable (e.g. $2x + 1 = 5$ is true only when $x = 2$).</li>
          <li><strong>Identity ($\\equiv$):</strong> Satisfied by <strong>ALL values</strong> of the variable(s) (e.g. $2(x + 1) \\equiv 2x + 2$).</li>
        </ul>`
    },
    {
      id: 'ch3-s2',
      title: '2. Proving & Disproving an Identity',
      prompt: 'How do you prove an equation IS an identity, and what are the two ways to prove it is NOT an identity?',
      answerHtml: `
        <ul>
          <li><strong>Prove "is an identity":</strong> Expand &amp; simplify <strong>L.H.S.</strong> and <strong>R.H.S.</strong> separately, then check whether L.H.S. $=$ R.H.S. (same like terms).</li>
          <li><strong>Prove "is NOT an identity" (Method 1):</strong> Expand L.H.S. and R.H.S. separately and show L.H.S. $\\neq$ R.H.S.</li>
          <li><strong>Prove "is NOT an identity" (Method 2 — Counter-example):</strong> Substitute one convenient value (e.g. $x = 0$ or $x = 1$) to show L.H.S. $\\neq$ R.H.S.</li>
        </ul>`
    },
    {
      id: 'ch3-s3',
      title: '3. Comparing Coefficients of Like Terms',
      prompt: 'If $Ax^2 + Bx + C \\equiv px^2 + qx + r$, how do we find the unknown constants $A, B, C$?',
      answerHtml: `
        <ul>
          <li>Expand both sides and arrange in descending powers of $x$.</li>
          <li>Write the magic line: <strong>"By comparing coefficients of like terms on both sides,"</strong> then equate $A = p$, $B = q$, $C = r$.</li>
          <li><strong>Constants vs Variables:</strong> Constants ($A, B, C$) stay fixed for all $x$, whereas $x$ is the variable.</li>
        </ul>`,
      teacherNote: 'HKUGA Exam Rule: Missing the statement "By comparing coefficients of like terms on both sides" costs a presentation penalty (pp-1)!'
    },
    {
      id: 'ch3-s4',
      title: '4. Difference of Two Squares Identity',
      prompt: 'State the Difference of Two Squares identity in both expansion and factorization directions.',
      answerHtml: `
        <ul>
          <li><strong>Expansion:</strong> $(a + b)(a - b) \\equiv a^2 - b^2$</li>
          <li><strong>Factorization:</strong> $a^2 - b^2 \\equiv (a + b)(a - b)$</li>
          <li><strong>Hidden grouping trick:</strong> $(c - d - 4)(c + d - 4) = [(c - 4) - d][(c - 4) + d] = (c - 4)^2 - d^2$.</li>
        </ul>`,
      teacherNote: 'Tips: Observe and recognize which expressions are "$a$" and "$b$" before substituting!'
    },
    {
      id: 'ch3-s5',
      title: '5. The Perfect Square Identities',
      prompt: 'State both Perfect Square Identities and warn against the #1 student mistake.',
      answerHtml: `
        <ul>
          <li><strong>Square of sum:</strong> $(a + b)^2 \\equiv a^2 + 2ab + b^2$</li>
          <li><strong>Square of difference:</strong> $(a - b)^2 \\equiv a^2 - 2ab + b^2$</li>
          <li><strong>Also useful:</strong> $(-a - b)^2 = [-(a+b)]^2 = (a+b)^2 = a^2 + 2ab + b^2$.</li>
          <li><strong>NEVER forget the middle term $2ab$!</strong> $(a + b)^2 \\neq a^2 + b^2$.</li>
        </ul>`
    }
  ],
  examAlerts: [
    '<strong>Presentation penalty (<span class="badge badge-pp">pp-1</span>):</strong> When finding unknown constants, explicitly write <em>"By comparing coefficients of like terms on both sides,"</em> before equating coefficients.',
    '<strong>Minus sign before a square:</strong> In $11 - (x - 4)^2$, ALWAYS expand inside brackets first: $11 - (x^2 - 8x + 16) = 11 - x^2 + 8x - 16$.',
    '<strong>Do not assume $\\equiv$ during a proof:</strong> Never write L.H.S. $=$ R.H.S. on line 1 when asked "Determine whether ... is an identity". Evaluate L.H.S. and R.H.S. separately, then conclude $\\because \\text{L.H.S.} = \\text{R.H.S.}$, $\\therefore$ it is an identity.',
    '<strong>Match the right $a$ and $b$:</strong> In $(3x - 5y)^2$, $a = 3x$ and $b = 5y$, so $a^2 = (3x)^2 = 9x^2$ (square the $3$ as well!), and $2ab = 2(3x)(5y) = 30xy$.'
  ],
  skills: [
    {
      id: 'ch3-k1',
      code: '3.1',
      title: 'Meaning & Proof of Identities',
      methodNotes: [
        'Keep L.H.S. and R.H.S. strictly separate.',
        'Simplify each side fully into standard polynomial form.',
        'End with $\\because \\text{L.H.S.} = \\text{R.H.S.}$ (or $\\neq$), $\\therefore$ the equation is / is not an identity.'
      ],
      example: {
        questionHtml: 'Determine whether $15 - (x - 3)^2 = x(4 - x) + 2(x + 3)$ is an identity.',
        steps: [
          { math: '$\\text{L.H.S.} = 15 - (x^2 - 6x + 9)$', why: 'Expand $(x - 3)^2$ inside brackets first.' },
          { math: '$= 15 - x^2 + 6x - 9 = -x^2 + 6x + 6$', why: 'Remove brackets and simplify.' },
          { math: '$\\text{R.H.S.} = 4x - x^2 + 2x + 6 = -x^2 + 6x + 6$', why: 'Expand R.H.S. separately and simplify.' },
          { math: '$\\because \\text{L.H.S.} = \\text{R.H.S.}$<br>$\\therefore 15 - (x - 3)^2 \\equiv x(4 - x) + 2(x + 3)$', why: 'State conclusion clearly using $\\equiv$.' }
        ]
      },
      checks: [
        {
          id: 'ch3-k1-q1',
          type: 'mcq',
          promptHtml: 'Which of the following is an identity?',
          options: [
            '$(x + 3)^2 = x^2 + 9$',
            '$(x - 2)(x + 2) = x^2 + 4$',
            '$3(x - 1) + 2 = 3x - 1$',
            '$x + 5 = 2x$'
          ],
          answer: 2,
          explainHtml: 'For C, $\\text{L.H.S.} = 3x - 3 + 2 = 3x - 1 = \\text{R.H.S.}$ for all $x$. In A, the middle term $6x$ is missing; in B, $(x-2)(x+2) = x^2 - 4$; D is only true for $x = 5$.'
        },
        {
          id: 'ch3-k1-q2',
          type: 'mcq',
          promptHtml: 'When testing $2(x - 3)^2 = 2x^2 - 18$ at $x = 1$, we get $\\text{L.H.S.} = 8$ and $\\text{R.H.S.} = -16$. What can we conclude?',
          options: [
            'It is an identity.',
            'It is NOT an identity.',
            'We must also test $x = 3$ before deciding.',
            'Both sides must be multiplied by $2$.'
          ],
          answer: 1,
          explainHtml: 'A single counter-example where $\\text{L.H.S.} \\neq \\text{R.H.S.}$ is enough to prove an equation is NOT an identity!'
        },
        {
          id: 'ch3-k1-q3',
          type: 'mcq',
          promptHtml: 'Simplify the L.H.S. of $8 - (x - 2)^2$ to check if it matches $-x^2 + 4x + 4$.',
          options: [
            '$-x^2 + 4x + 4$ (matches — is an identity)',
            '$-x^2 - 4x + 4$ (does not match)',
            '$-x^2 + 4x + 12$ (does not match)',
            '$x^2 - 4x + 4$ (does not match)'
          ],
          answer: 0,
          explainHtml: '$8 - (x - 2)^2 = 8 - (x^2 - 4x + 4) = 8 - x^2 + 4x - 4 = -x^2 + 4x + 4$.'
        }
      ]
    },
    {
      id: 'ch3-k2',
      code: '3.2',
      title: 'Finding Constants by Comparing Coefficients',
      methodNotes: [
        'Expand the side containing unknown constants and collect like terms in $x^2$, $x$, and constant.',
        'Include the statement: "By comparing coefficients of like terms on both sides,".',
        'Solve the easiest coefficient equation first, then substitute into the next.'
      ],
      example: {
        questionHtml: 'It is given that $(Ax + 2)(3x - B) \\equiv 6x^2 + 7x - C$, where $A, B$ and $C$ are constants. Find $A, B$ and $C$.',
        steps: [
          { math: '$\\text{L.H.S.} = 3Ax^2 - ABx + 6x - 2B = 3Ax^2 + (6 - AB)x - 2B$', why: 'Expand L.H.S. and group the $x$-terms.' },
          { math: 'By comparing coefficients of like terms on both sides:', why: 'Required presentation line (avoids pp-1).' },
          { math: '$3A = 6 \\implies A = 2$', why: 'Compare $x^2$ coefficients.' },
          { math: '$6 - AB = 7 \\implies 6 - 2B = 7 \\implies B = -\\dfrac{1}{2}$', why: 'Compare $x$ coefficients and substitute $A = 2$.' },
          { math: '$-2B = -C \\implies C = 2B = -1$', why: 'Compare constant terms.' }
        ]
      },
      checks: [
        {
          id: 'ch3-k2-q1',
          type: 'input',
          promptHtml: 'If $(Ax + 3)(2x - 1) \\equiv 10x^2 + Bx - 3$, find the value of $A$.',
          answer: '5',
          accept: ['5'],
          hint: 'Compare the coefficient of $x^2$: $2A = 10$.',
          explainHtml: 'Expanding L.H.S. gives $2Ax^2 + (6 - A)x - 3$. Comparing $x^2$ terms: $2A = 10 \\implies A = 5$.'
        },
        {
          id: 'ch3-k2-q2',
          type: 'input',
          promptHtml: 'Using $A = 5$ in $(Ax + 3)(2x - 1) \\equiv 10x^2 + Bx - 3$, find the value of $B$.',
          answer: '1',
          accept: ['1', '+1'],
          hint: 'The $x$-term in $(5x+3)(2x-1)$ is $-5x + 6x$.',
          explainHtml: '$(5x + 3)(2x - 1) = 10x^2 - 5x + 6x - 3 = 10x^2 + x - 3$. Comparing $x$ coefficients: $B = 1$.'
        },
        {
          id: 'ch3-k2-q3',
          type: 'mcq',
          promptHtml: 'If $x^2 + px + 16 \\equiv (x - q)^2$, where $q > 0$, find $p$ and $q$.',
          options: [
            '$p = -8, q = 4$',
            '$p = 8, q = 4$',
            '$p = -4, q = 4$',
            '$p = -16, q = 8$'
          ],
          answer: 0,
          explainHtml: '$(x - q)^2 = x^2 - 2qx + q^2$. Comparing constants: $q^2 = 16 \\implies q = 4$ (since $q > 0$). Comparing $x$ coefficients: $p = -2q = -8$.'
        }
      ]
    },
    {
      id: 'ch3-k3',
      code: '3.3',
      title: 'Difference of Two Squares Identity',
      methodNotes: [
        'Check signs carefully: $(a + b)(a - b) \\equiv a^2 - b^2$. The term whose sign flips is $b$; the term keeping the same sign is $a$.',
        'Example: $(-3x + 2)(-3x - 2) = (-3x)^2 - 2^2 = 9x^2 - 4$.',
        'Always take out any common factor first when factorizing (e.g. $2x^2 - 18 = 2(x^2 - 9) = 2(x+3)(x-3)$).'
      ],
      example: {
        questionHtml: 'Expand $(2m - 3n + 5)(2m + 3n + 5)$ using an identity.',
        steps: [
          { math: '$= [(2m + 5) - 3n][(2m + 5) + 3n]$', why: 'Group $(2m+5)$ together since both terms keep their $+$ signs, while $-3n$ and $+3n$ have opposite signs.' },
          { math: '$= (2m + 5)^2 - (3n)^2$', why: 'Apply $(a - b)(a + b) \\equiv a^2 - b^2$ with $a = 2m + 5$ and $b = 3n$.' },
          { math: '$= 4m^2 + 20m + 25 - 9n^2$', why: 'Expand $(2m + 5)^2$ using the Perfect Square identity.' }
        ]
      },
      checks: [
        {
          id: 'ch3-k3-q1',
          type: 'input',
          promptHtml: 'Expand $(2a - 5b)(2a + 5b)$. (Type without spaces, e.g. <code>4a^2-25b^2</code>.)',
          answer: '4a^2-25b^2',
          accept: ['4a^2-25b^2'],
          hint: 'Use $(x - y)(x + y) = x^2 - y^2$ with $x = 2a$ and $y = 5b$.',
          explainHtml: '$(2a)^2 - (5b)^2 = 4a^2 - 25b^2$.'
        },
        {
          id: 'ch3-k3-q2',
          type: 'input',
          promptHtml: 'Without using a calculator, evaluate $103 \\times 97$.',
          answer: '9991',
          accept: ['9991', '9 991'],
          hint: 'Write as $(100 + 3)(100 - 3)$.',
          explainHtml: '$103 \\times 97 = (100 + 3)(100 - 3) = 100^2 - 3^2 = 10\\,000 - 9 = 9991$.'
        },
        {
          id: 'ch3-k3-q3',
          type: 'input',
          promptHtml: 'Factorize $36m^2 - 49n^2$.',
          answer: '(6m+7n)(6m-7n)',
          accept: ['(6m+7n)(6m-7n)', '(6m-7n)(6m+7n)'],
          hint: 'Rewrite as $(6m)^2 - (7n)^2$.',
          explainHtml: '$36m^2 - 49n^2 = (6m)^2 - (7n)^2 = (6m + 7n)(6m - 7n)$.'
        }
      ]
    },
    {
      id: 'ch3-k4',
      code: '3.4',
      title: 'Perfect Square Identities',
      methodNotes: [
        'Expansion: $(a \\pm b)^2 \\equiv a^2 \\pm 2ab + b^2$.',
        'Factorization check: are the first and last terms perfect squares ($A^2$ and $B^2$), and does the middle term equal $\\pm 2AB$?',
        'Key algebraic bridge: $x^2 + y^2 = (x + y)^2 - 2xy = (x - y)^2 + 2xy$.'
      ],
      example: {
        questionHtml: 'Given that $x^2 + y^2 = 29$ and $xy = 10$, where $x > 0$ and $y > 0$, find the value of $x + y$.',
        steps: [
          { math: '$(x + y)^2 = x^2 + 2xy + y^2$', why: 'Use the Perfect Square identity connecting $(x+y)^2$ to $x^2+y^2$ and $xy$.' },
          { math: '$(x + y)^2 = (x^2 + y^2) + 2xy = 29 + 2(10) = 49$', why: 'Substitute the given values.' },
          { math: '$x + y = 7$', why: 'Since $x > 0$ and $y > 0$, $x + y > 0$, so reject $-7$.' }
        ]
      },
      checks: [
        {
          id: 'ch3-k4-q1',
          type: 'input',
          promptHtml: 'Expand $(3x - 4y)^2$. (Type without spaces, e.g. <code>9x^2-24xy+16y^2</code>.)',
          answer: '9x^2-24xy+16y^2',
          accept: ['9x^2-24xy+16y^2'],
          hint: '$(a - b)^2 = a^2 - 2ab + b^2$ with $a = 3x, b = 4y$.',
          explainHtml: '$(3x)^2 - 2(3x)(4y) + (4y)^2 = 9x^2 - 24xy + 16y^2$.'
        },
        {
          id: 'ch3-k4-q2',
          type: 'mcq',
          promptHtml: 'Factorize $4x^2 - 20x + 25$.',
          options: ['$(2x - 5)^2$', '$(2x + 5)^2$', '$(4x - 5)^2$', '$(2x - 25)^2$'],
          answer: 0,
          explainHtml: '$4x^2 - 20x + 25 = (2x)^2 - 2(2x)(5) + 5^2 = (2x - 5)^2$.'
        },
        {
          id: 'ch3-k4-q3',
          type: 'input',
          promptHtml: 'Given $a - b = 6$ and $ab = 7$, find the value of $a^2 + b^2$.',
          answer: '50',
          accept: ['50'],
          hint: 'Start from $(a - b)^2 = a^2 - 2ab + b^2$.',
          explainHtml: '$(a - b)^2 = a^2 - 2ab + b^2 \\implies 6^2 = a^2 + b^2 - 2(7) \\implies a^2 + b^2 = 36 + 14 = 50$.'
        }
      ]
    }
  ],
  utQuestions: [
    {
      id: 'ut-ch3-1',
      utLabel: 'UT1 / UT4 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Meaning of Identities & Traps',
      difficulty: 'Medium',
      marks: 2,
      noCalc: true,
      title: 'Spotting the Fake Identity',
      stemHtml: 'Which of the following is <strong>NOT</strong> an identity?',
      options: [
        '$4x - 8 = -4(2 - x)$',
        '$-(2 - y)^2 = -y^2 + 4y - 4$',
        '$(3p - 6)(6 - 3p) = -9p^2 + 36$',
        '$(m + 4)(m - 7) = m^2 - 3m - 28$'
      ],
      answer: 2,
      strategyHint: 'Watch out for $(3p - 6)(6 - 3p)$! That is $-(3p - 6)^2$, NOT $(3p - 6)(3p + 6)$!',
      markingScheme: [
        { work: 'For C: $(3p - 6)(6 - 3p) = -(3p - 6)^2 = -(9p^2 - 36p + 36) = -9p^2 + 36p - 36 \\neq -9p^2 + 36$', mark: '—' },
        { work: '$\\therefore$ C is NOT an identity.', mark: '2A' }
      ]
    },
    {
      id: 'ut-ch3-2',
      utLabel: 'UT1 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Grouped Difference of Two Squares',
      difficulty: 'Hard',
      marks: 2,
      noCalc: true,
      title: 'Three-Term Bracket Difference of Squares',
      stemHtml: '$(p - q - 6)(p + q - 6) =$',
      options: [
        '$(p - 6)^2 - q^2$',
        '$p^2 - (q + 6)^2$',
        '$p^2 - (q - 6)^2$',
        '$(p - q)^2 - 36$'
      ],
      answer: 0,
      strategyHint: 'Look at which terms keep the SAME sign in both brackets ($p$ and $-6$) and which term changes sign ($-q$ vs $+q$). Group $(p - 6)$!',
      markingScheme: [
        { work: '$(p - q - 6)(p + q - 6) = [(p - 6) - q][(p - 6) + q]$', mark: '1M' },
        { work: '$= (p - 6)^2 - q^2 \\quad \\therefore \\text{A}$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch3-3',
      utLabel: 'UT1 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Proving an Identity',
      difficulty: 'Medium',
      marks: 3,
      noCalc: true,
      title: 'Identity Proof with Minus-Before-Square',
      stemHtml: 'Determine whether $11 - (x - 4)^2 = x(3 - x) + 5(x - 1)$ is an identity. (3 marks)',
      strategyHint: 'Evaluate L.H.S. and R.H.S. separately. Keep $(x - 4)^2$ in brackets until after expanding it!',
      markingScheme: [
        { work: '$\\text{L.H.S.} = 11 - (x - 4)^2 = 11 - (x^2 - 8x + 16)$', mark: '—' },
        { work: '$= 11 - x^2 + 8x - 16 = -x^2 + 8x - 5$', mark: '1A' },
        { work: '$\\text{R.H.S.} = 3x - x^2 + 5x - 5 = -x^2 + 8x - 5$', mark: '1A' },
        { work: '$\\because \\text{L.H.S.} = \\text{R.H.S.}$, $\\therefore 11 - (x - 4)^2 \\equiv x(3 - x) + 5(x - 1)$', mark: '1 f.t.' }
      ]
    },
    {
      id: 'ut-ch3-4',
      utLabel: 'UT1 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Comparing Coefficients',
      difficulty: 'Medium',
      marks: 4,
      noCalc: true,
      title: 'Finding Constants A, B and C',
      stemHtml: 'It is given that $(Ax + 1)(4x - 2B) \\equiv 12x^2 - C$, where $A, B$ and $C$ are constants. Find the values of $A, B$ and $C$. (4 marks)',
      strategyHint: 'Notice there is NO $x$-term on the R.H.S., which means the coefficient of $x$ on the L.H.S. equals $0$! Remember to state "By comparing coefficients of like terms on both sides".',
      markingScheme: [
        { work: '$\\text{L.H.S.} = (Ax + 1)(4x - 2B) = 4Ax^2 - 2ABx + 4x - 2B$', mark: '1A' },
        { work: '$= 4Ax^2 + (-2AB + 4)x - 2B$', mark: '—' },
        { work: 'By comparing coefficients of like terms on both sides:', mark: 'pp-1 if missing' },
        { work: '$4A = 12 \\implies A = 3$', mark: '1A' },
        { work: '$-2AB + 4 = 0 \\implies -6B + 4 = 0 \\implies B = \\dfrac{2}{3}$', mark: '1M for comparing $\\ge 2$ coeffs' },
        { work: '$-2B = -C \\implies C = \\dfrac{4}{3}$', mark: '1A for all' }
      ]
    },
    {
      id: 'ut-ch3-5',
      utLabel: 'UT4 Style • Section B / Bonus',
      section: 'Section C (Bonus)',
      topic: 'Cubic Identity & Algebraic Evaluation',
      difficulty: 'Hard',
      marks: 5,
      noCalc: true,
      title: 'Extending $(x - y)^3$ to Evaluate $x^3 - y^3$',
      stemHtml: 'Consider the algebraic identity $(x - y)^3 \\equiv x^3 - Ax^2y + Bxy^2 - y^3$, where $A$ and $B$ are constants.',
      partsHtml: [
        '(a) Find the values of $A$ and $B$. (2 marks)',
        '(b) Suppose that $x^2 + y^2 = 29$ and $xy = 10$, where $x > y > 0$.<br>(i) Using $(x - y)^2 \\equiv x^2 - 2xy + y^2$, find the value of $x - y$. (1 mark)<br>(ii) Using the results of (a) and (b)(i), or otherwise, find the value of $x^3 - y^3$. (2 marks)'
      ],
      strategyHint: 'In (a), write $(x - y)^3 = (x - y)^2(x - y)$. In (b)(ii), rearrange (a) to get $x^3 - y^3 = (x - y)^3 + 3xy(x - y)$!',
      markingScheme: [
        { work: '(a) $\\text{L.H.S.} = (x^2 - 2xy + y^2)(x - y) = x^3 - 3x^2y + 3xy^2 - y^3$', mark: '1M for expanding LHS' },
        { work: 'By comparing like terms, $A = 3, B = 3$', mark: '1A for all' },
        { work: '(b)(i) $(x - y)^2 = 29 - 2(10) = 9 \\implies x - y = 3$ (since $x > y$)', mark: '1A' },
        { work: '(b)(ii) $x^3 - y^3 = (x - y)^3 + 3x^2y - 3xy^2 = (x - y)^3 + 3xy(x - y)$', mark: '1M' },
        { work: '$= 3^3 + 3(10)(3) = 27 + 90 = 117$', mark: '1A' }
      ]
    }
  ]
});
