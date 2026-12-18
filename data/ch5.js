window.S2_HUB.chapters.push({
  id: 'ch5',
  number: 5,
  book: 'Book 2A',
  ut: 'UT2',
  accent: '#2563eb',
  title: 'Linear Equations in Two Unknowns',
  subtitle: 'Graphs of linear equations, graphical & algebraic methods (substitution & elimination), special cases, and word problem modelling.',
  labId: 'lab-ch5',
  summaryCards: [
    {
      id: 'ch5-s1',
      title: '1. Solutions & Points on a Line',
      prompt: 'How do you check whether a point $P(x_0, y_0)$ lies on the graph of $ax + by = c$?',
      answerHtml: `
        <ul>
          <li>A linear equation $ax + by = c$ has <strong>infinitely many</strong> solutions, forming a straight line on the coordinate plane.</li>
          <li>To test $P(x_0, y_0)$: substitute $x = x_0, y = y_0$ into L.H.S. and R.H.S. separately. If $\\text{L.H.S.} = \\text{R.H.S.}$, the point lies on the line.</li>
        </ul>`
    },
    {
      id: 'ch5-s2',
      title: '2. Graphical Method Checklist',
      prompt: 'List the essential steps and presentation rules when solving simultaneous equations graphically.',
      answerHtml: `
        <ul>
          <li>Complete a table of at least <strong>3 points</strong> for each equation.</li>
          <li>Plot the points, draw a straight line with a ruler, <strong>extend the line</strong> across the grid, and <strong>label the equation</strong> beside it.</li>
          <li>Read the coordinates of the intersection $(x_0, y_0)$ — remember a graphical reading is an <strong>approximate solution</strong>!</li>
        </ul>`
    },
    {
      id: 'ch5-s3',
      title: '3. Substitution & Elimination Methods',
      prompt: 'When is Substitution preferred over Elimination, and how do we handle linked reciprocal equations?',
      answerHtml: `
        <ul>
          <li><strong>Substitution:</strong> Best when one unknown already has coefficient $\\pm 1$ (e.g. $p = 2q + 4$). Express one unknown in terms of the other and substitute into the other equation.</li>
          <li><strong>Elimination:</strong> Best when coefficients are larger. Multiply equations to match the magnitude of $x$ or $y$ coefficients, then add (opposite signs) or subtract (same signs).</li>
          <li><strong>Linked trick:</strong> If part (a) solves for $p, q$, let $p = \\frac{1}{x+y}$ and $q = \\frac{1}{x-y}$ in part (b) to reuse (a)'s answer directly!</li>
        </ul>`
    },
    {
      id: 'ch5-s4',
      title: '4. Special Cases: No Solution vs Infinitely Many Solutions',
      prompt: 'Rewrite $a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$ so the $x$ and $y$ coefficients match. How do we tell the 3 cases apart?',
      answerHtml: `
        <ul>
          <li><strong>Unique solution (intersecting lines):</strong> $\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}$</li>
          <li><strong>No solution (parallel lines):</strong> Same $x, y$ coefficients ($\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}$), <strong>different</strong> constants ($\\neq \\dfrac{c_1}{c_2}$).</li>
          <li><strong>Infinitely many solutions (coincident lines):</strong> Same $x, y$ coefficients AND <strong>same</strong> constant ($\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$).</li>
        </ul>`
    },
    {
      id: 'ch5-s5',
      title: '5. Word Problem Translation Essentials',
      prompt: 'How do we represent a two-digit number and its reversed number using $x$ (tens) and $y$ (units)?',
      answerHtml: `
        <ul>
          <li><strong>Original two-digit number:</strong> $10x + y$ (NOT $xy$!).</li>
          <li><strong>Reversed two-digit number:</strong> $10y + x$.</li>
          <li>Always define variables clearly at the start: <em>"Let $x$ and $y$ be ..."</em> (including units like <code>$</code> if monetary).</li>
        </ul>`
    }
  ],
  examAlerts: [
    '<strong>Presentation penalty (<span class="badge badge-pp">pp-1</span>) on final solution:</strong> When asked to solve simultaneous equations (graphically or algebraically), write $\\begin{cases} x = 3 \\\\ y = 6 \\end{cases}$ or "$x = 3$ and $y = 6$", NOT just the coordinate pair $(3, 6)$!',
    '<strong>Presentation penalty (<span class="badge badge-pp">pp-1</span>) on drawing graphs:</strong> You will lose marks if you forget to <strong>label the equation</strong> on the line OR fail to <strong>extend the line</strong> across the grid.',
    '<strong>Approximate vs Exact in MCQs:</strong> Readings taken purely from a graph are <strong>approximate solutions</strong> unless the algebraic equations are given and verified.',
    '<strong>Special case sign trap:</strong> Always rewrite $y = \\frac{x}{2} + a$ into standard form $2x - 4y = -4a$ before comparing the R.H.S. constant!'
  ],
  skills: [
    {
      id: 'ch5-k1',
      code: '5.1',
      title: 'Graphs & Graphical Method',
      methodNotes: [
        'To complete a table, substitute each $x$-value into the equation carefully.',
        'If two graphed segments do not cross yet, use a ruler to extend both lines until they intersect.'
      ],
      example: {
        questionHtml: 'Determine whether $P(-5, 22)$ lies on the graph of $2x + y = 12$, and find the intersection of $2x + y = 12$ and $y = 2x$.',
        steps: [
          { math: 'Substitute $x = -5$ and $y = 22$ into $2x + y = 12$:', why: 'Test L.H.S. and R.H.S. separately.' },
          { math: '$\\text{L.H.S.} = 2(-5) + 22 = 12 = \\text{R.H.S.}$', why: 'Check equality.' },
          { math: '$\\therefore P(-5, 22)$ lies on the graph of $2x + y = 12$.', why: 'State clear conclusion.' },
          { math: 'Intersection with $y = 2x$: $2x + 2x = 12 \\implies x = 3, y = 6$', why: 'On the graph, the two lines cross at $(3, 6)$, so write $x = 3, y = 6$.' }
        ]
      },
      checks: [
        {
          id: 'ch5-k1-q1',
          type: 'mcq',
          promptHtml: 'Consider the line $3x - 2y = 5$. Which of the following points are <strong>NOT</strong> on the line?',
          romanItems: ['$(2, 1)$', '$(3, 2)$', '$(0, 5)$'],
          options: ['I and II only', 'I and III only', 'II and III only', 'I, II and III'],
          answer: 1,
          explainHtml: 'I: $3(2)-2(1) = 4 \\neq 5$ (NOT on line). II: $3(3)-2(2) = 5$ (on line). III: $3(0)-2(5) = -10 \\neq 5$ (NOT on line). So I and III only.'
        },
        {
          id: 'ch5-k1-q2',
          type: 'input',
          promptHtml: 'If the point $(4, k)$ lies on the graph of $2x + 3y = 20$, find the value of $k$.',
          answer: '4',
          accept: ['4'],
          hint: 'Substitute $x = 4$ and $y = k$ into $2x + 3y = 20$.',
          explainHtml: '$2(4) + 3k = 20 \\implies 8 + 3k = 20 \\implies 3k = 12 \\implies k = 4$.'
        },
        {
          id: 'ch5-k1-q3',
          type: 'mcq',
          promptHtml: 'When solving $\\begin{cases} ax + by = c \\\\ dx + ey = f \\end{cases}$ purely from a drawn grid graph, how should the solution be stated in MCQs?',
          options: [
            'The exact solution is ...',
            'The approximate solution is ...',
            'There is no solution',
            'As a single number $x + y$'
          ],
          answer: 1,
          explainHtml: 'Without the algebraic numbers $a,b,c,d,e,f$, reading coordinates from a diagram always gives an <strong>approximate solution</strong>.'
        }
      ]
    },
    {
      id: 'ch5-k2',
      code: '5.2',
      title: 'Algebraic Methods (Substitution & Elimination)',
      methodNotes: [
        'Number your equations $(1)$ and $(2)$ clearly.',
        'Always check your solved $(x, y)$ by mentally substituting back into BOTH original equations.'
      ],
      example: {
        questionHtml: 'Solve $\\begin{cases} 3p + 2q = 12 \\quad \\dots(1) \\\\ p - 4q = -10 \\quad \\dots(2) \\end{cases}$',
        steps: [
          { math: 'From $(2)$: $p = 4q - 10 \\quad \\dots(3)$', why: 'Isolate $p$ because its coefficient is $1$.' },
          { math: 'Sub $(3)$ into $(1)$: $3(4q - 10) + 2q = 12$', why: 'Eliminate $p$ to get one equation in $q$.' },
          { math: '$12q - 30 + 2q = 12 \\implies 14q = 42 \\implies q = 3$', why: 'Solve for $q$.' },
          { math: 'Sub $q = 3$ into $(3)$: $p = 4(3) - 10 = 2$', why: 'Back-substitute to find $p$.' },
          { math: '$\\therefore \\begin{cases} p = 2 \\\\ q = 3 \\end{cases}$', why: 'Check: $3(2)+2(3)=12$ and $2-4(3)=-10$.' }
        ]
      },
      checks: [
        {
          id: 'ch5-k2-q1',
          type: 'input',
          promptHtml: 'Solve $\\begin{cases} x + y = 11 \\\\ x - y = 3 \\end{cases}$. Enter the value of $x$.',
          answer: '7',
          accept: ['7'],
          hint: 'Add the two equations together to eliminate $y$.',
          explainHtml: '$(x + y) + (x - y) = 11 + 3 \\implies 2x = 14 \\implies x = 7$ (and $y = 4$).'
        },
        {
          id: 'ch5-k2-q2',
          type: 'input',
          promptHtml: 'Solve $\\begin{cases} 2x + 3y = 12 \\\\ 5x - 3y = 9 \\end{cases}$. Enter the value of $y$.',
          answer: '2',
          accept: ['2'],
          hint: 'Add the two equations first to find $x$, then substitute back.',
          explainHtml: 'Adding gives $7x = 21 \\implies x = 3$. Then $2(3) + 3y = 12 \\implies 3y = 6 \\implies y = 2$.'
        },
        {
          id: 'ch5-k2-q3',
          type: 'mcq',
          promptHtml: 'Given that $\\begin{cases} 3p + 2q = 12 \\\\ p - 4q = -10 \\end{cases}$ has solution $p = 2, q = 3$, use this result to solve $\\begin{cases} \\dfrac{3}{x} + \\dfrac{2}{y} = 12 \\\\ \\dfrac{1}{x} - \\dfrac{4}{y} = -10 \\end{cases}$.',
          options: [
            '$x = \\dfrac{1}{2}, y = \\dfrac{1}{3}$',
            '$x = 2, y = 3$',
            '$x = -\\dfrac{1}{2}, y = -\\dfrac{1}{3}$',
            '$x = \\dfrac{1}{3}, y = \\dfrac{1}{2}$'
          ],
          answer: 0,
          explainHtml: 'Let $p = \\frac{1}{x}$ and $q = \\frac{1}{y}$. Then $\\frac{1}{x} = 2 \\implies x = \\frac{1}{2}$ and $\\frac{1}{y} = 3 \\implies y = \\frac{1}{3}$.'
        }
      ]
    },
    {
      id: 'ch5-k3',
      code: '5.3',
      title: 'Special Cases (No Solution & Infinitely Many)',
      methodNotes: [
        'Rewrite both equations into the exact same $Ax + By = C$ alignment.',
        'Make the $x$ and $y$ coefficients identical by multiplying one equation if needed, then compare the R.H.S. constants.'
      ],
      example: {
        questionHtml: 'The simultaneous equations $\\begin{cases} 3x - 6y = 12 \\\\ y = \\dfrac{x}{2} + a \\end{cases}$ have no solution. Find the condition on the constant $a$.',
        steps: [
          { math: 'Rewrite $(2)$: $2y = x + 2a \\implies x - 2y = -2a$', why: 'Clear the fraction and bring $x, y$ to L.H.S.' },
          { math: 'Multiply by $3$: $3x - 6y = -6a$', why: 'Match the L.H.S. $3x - 6y$ of equation $(1)$.' },
          { math: 'For no solution (parallel lines), R.H.S. must differ: $-6a \\neq 12$', why: 'Same slopes, different intercepts.' },
          { math: '$\\therefore a \\neq -2$', why: 'Any value of $a$ except $-2$ gives no solution.' }
        ]
      },
      checks: [
        {
          id: 'ch5-k3-q1',
          type: 'mcq',
          promptHtml: 'How many solutions does $\\begin{cases} 2x - 3y = 6 \\\\ 4x - 6y = 10 \\end{cases}$ have?',
          options: ['No solution', '1 unique solution', '2 solutions', 'Infinitely many solutions'],
          answer: 0,
          explainHtml: 'Doubling the first equation gives $4x - 6y = 12$. Since $4x - 6y$ cannot equal both $12$ and $10$, there is no solution (parallel lines).'
        },
        {
          id: 'ch5-k3-q2',
          type: 'input',
          promptHtml: 'If $\\begin{cases} 4x - 2y = 10 \\\\ 6x - 3y = k \\end{cases}$ has infinitely many solutions, find $k$.',
          answer: '15',
          accept: ['15'],
          hint: 'Multiply the first equation by $\\frac{3}{2}$ (or divide by $2$ then multiply by $3$) to match $6x - 3y$.',
          explainHtml: 'Dividing $(1)$ by $2$: $2x - y = 5$. Multiplying by $3$: $6x - 3y = 15$. For infinitely many solutions, $k = 15$.'
        },
        {
          id: 'ch5-k3-q3',
          type: 'mcq',
          promptHtml: 'It is given that $\\begin{cases} 2x - 4y = 15 \\\\ y = \\dfrac{x}{2} + a \\end{cases}$ has no solution. Which of the following can be a value of $a$?',
          romanItems: ['$-\\dfrac{15}{4}$', '$0$', '$15$'],
          options: ['I only', 'I and II only', 'II and III only', 'I, II and III'],
          answer: 2,
          explainHtml: 'Rewriting $(2)$ gives $2x - 4y = -4a$. For no solution, $-4a \\neq 15 \\implies a \\neq -\\frac{15}{4}$. Therefore II ($0$) and III ($15$) are possible.'
        }
      ]
    },
    {
      id: 'ch5-k4',
      code: '5.4',
      title: 'Applications of Simultaneous Linear Equations',
      methodNotes: [
        'Define unknowns explicitly: "Let $x$ be ... and $y$ be ...".',
        'For profit problems: $\\text{Profit} = \\text{Total Revenue} - \\text{Total Cost}$.',
        'For "Do you agree?" claims, compute the exact value, compare with the claimed number using $<$ or $>$, and state "The claim is agreed / disagreed."'
      ],
      example: {
        questionHtml: 'The sum of the digits of a two-digit number is $9$. When the digits are reversed, the new number is $27$ greater than the original number. Find the original number.',
        steps: [
          { math: 'Let $x$ be the tens digit and $y$ be the units digit.', why: 'Define variables clearly.' },
          { math: '$\\begin{cases} x + y = 9 \\quad \\dots(1) \\\\ 10y + x = (10x + y) + 27 \\quad \\dots(2) \\end{cases}$', why: 'Original $= 10x+y$, Reversed $= 10y+x$.' },
          { math: 'From $(2)$: $9y - 9x = 27 \\implies y - x = 3 \\quad \\dots(3)$', why: 'Simplify $(2)$ by dividing by $9$.' },
          { math: '$(1) + (3)$: $2y = 12 \\implies y = 6$, so $x = 3$.', why: 'Solve the system.' },
          { math: '$\\therefore$ The original number is $36$.', why: 'Check: $3+6=9$ and $63 - 36 = 27$.' }
        ]
      },
      checks: [
        {
          id: 'ch5-k4-q1',
          type: 'mcq',
          promptHtml: 'The sum of the digits of a two-digit number is $8$. If the digits are reversed, the new number is $18$ less than the original number. Let $x$ be the tens digit and $y$ be the units digit. Which system represents this?',
          options: [
            '$\\begin{cases} x + y = 8 \\\\ 10y + x = 10x + y - 18 \\end{cases}$',
            '$\\begin{cases} x + y = 8 \\\\ 10y + x = 10x + y + 18 \\end{cases}$',
            '$\\begin{cases} x + y = 8 \\\\ 10x + y = 10y + x - 18 \\end{cases}$',
            '$\\begin{cases} xy = 8 \\\\ 10y + x = 10x + y - 18 \\end{cases}$'
          ],
          answer: 0,
          explainHtml: 'Original number is $10x + y$, reversed number is $10y + x$. "New is $18$ less than original" gives $10y + x = 10x + y - 18$.'
        },
        {
          id: 'ch5-k4-q2',
          type: 'input',
          promptHtml: 'The total price of $4$ pencils and $3$ erasers is $\\$38$, while the total price of $2$ pencils and $5$ erasers is $\\$40$. Find the price of an eraser (in dollars, enter number only).',
          answer: '6',
          accept: ['6', '$6'],
          hint: 'Double the second equation to get $4x + 10y = 80$, then subtract $4x + 3y = 38$.',
          explainHtml: '$4x + 10y = 80$ minus $4x + 3y = 38$ gives $7y = 42 \\implies y = 6$. So an eraser costs $\\$6$.'
        },
        {
          id: 'ch5-k4-q3',
          type: 'input',
          promptHtml: 'Three machines process orders at constant rates $a, b, c$ orders/hour. Given $a + b = 18$, $b + c = 14$, and $a + c = 12$, find $a + b + c$ (orders/hour when all three work together).',
          answer: '22',
          accept: ['22'],
          hint: 'Add all three equations together: $2(a + b + c) = 18 + 14 + 12$.',
          explainHtml: 'Adding the three equations gives $2(a + b + c) = 44 \\implies a + b + c = 22$.'
        }
      ]
    }
  ],
  utQuestions: [
    {
      id: 'ut-ch5-1',
      utLabel: 'UT2 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Graphical Solution (Extending Lines)',
      difficulty: 'Medium',
      marks: 2,
      noCalc: true,
      title: 'Extending Incomplete Line Segments to Intersect',
      diagramId: 'ut5-graph-mc',
      stemHtml: 'The figure shows parts of the graphs of $ax + by = c$ and $dx + ey = f$. Solve $\\begin{cases} ax + by = c \\\\ dx + ey = f \\end{cases}$ graphically.',
      options: [
        'The exact solution is $\\begin{cases} x = -0.5 \\\\ y = -2 \\end{cases}$.',
        'The approximate solution is $\\begin{cases} x = -0.5 \\\\ y = -2 \\end{cases}$.',
        'The exact solution is $\\begin{cases} x = -2 \\\\ y = -0.5 \\end{cases}$.',
        'The approximate solution is $\\begin{cases} x = -2 \\\\ y = -0.5 \\end{cases}$.'
      ],
      answer: 1,
      strategyHint: 'Extend both lines downwards/rightwards until they cross! Remember: graphical readings are always <strong>approximate</strong>, and read $(x, y)$ in the correct order!',
      markingScheme: [
        { work: 'Extend both straight lines using their grid slopes: they intersect near $(-0.5, -2)$.', mark: '—' },
        { work: 'Graphical readings are approximate $\\implies$ B.', mark: '2A' }
      ]
    },
    {
      id: 'ut-ch5-2',
      utLabel: 'UT4 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Graphical Sign Analysis (Quadrants)',
      difficulty: 'Hard',
      marks: 2,
      noCalc: true,
      title: 'Signs of Intercept & Intersection Coordinate',
      diagramId: 'ut5-quadrant',
      stemHtml: 'Refer to the figure. If $(m, n)$ is the solution of $\\begin{cases} y = ax + b \\\\ y = px + q \\end{cases}$, what are the signs of $b$ and $m$?',
      options: [
        '$b: +, \\; m: +$',
        '$b: -, \\; m: -$',
        '$b: +, \\; m: -$',
        '$b: -, \\; m: +$'
      ],
      answer: 2,
      strategyHint: '$b$ is the $y$-intercept of $y = ax + b$ (when $x = 0$). Extend both lines to the left — which quadrant do they intersect in, and is $x = m$ positive or negative there?',
      markingScheme: [
        { work: 'When $x = 0$, $y = b$. Since $y = ax + b$ cuts the positive $y$-axis, $b > 0$ ($+$).', mark: '1M' },
        { work: 'Extending both lines to the left, they intersect in Quadrant II where $x < 0 \\implies m < 0$ ($-$). $\\therefore$ C.', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch5-3',
      utLabel: 'UT2 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Drawing Graphs & Testing a Point',
      difficulty: 'Easy / Medium',
      marks: 7,
      noCalc: true,
      title: 'Table, Graph Drawing, Solution & Point-on-Line Check',
      diagramId: 'ut5-grid-cq',
      stemHtml: 'Consider the linear equation $2x + y = 12$ and the graph of $y = 2x$ shown on the coordinate plane.',
      partsHtml: [
        '(a) Complete the table for $2x + y = 12$: $x = 1, 4, 7$. (2 marks)',
        '(b) According to the table, draw the graph of $2x + y = 12$ on the grid where $y = 2x$ is shown. (2 marks)',
        '(c) From the diagram, write down the solution of $\\begin{cases} y = 2x \\\\ 2x + y = 12 \\end{cases}$. (1 mark)',
        '(d) Determine whether the point $P(-5, 22)$ lies on the graph of $2x + y = 12$. (2 marks)'
      ],
      strategyHint: 'In (b), extend your line to the edges of the grid and label it $2x + y = 12$! In (c), write $\\begin{cases} x = 3 \\\\ y = 6 \\end{cases}$, NOT $(3, 6)$!',
      markingScheme: [
        { work: '(a) When $x = 1, y = 10$; when $x = 4, y = 4$; when $x = 7, y = -2$.', mark: '1A for 1 + 1A for all' },
        { work: '(b) Plot points accurately and draw extended straight line labelled $2x + y = 12$.', mark: '1M + 1A (pp-1 no label / no extension)' },
        { work: '(c) $\\begin{cases} x = 3 \\\\ y = 6 \\end{cases}$', mark: '1A (pp-1 for $(3, 6)$)' },
        { work: '(d) Substitute $x = -5, y = 22$ into $2x + y = 12$: $\\text{L.H.S.} = 2(-5) + 22 = 12 = \\text{R.H.S.}$', mark: '1M for substitution' },
        { work: '$\\therefore P(-5, 22)$ lies on the graph of $2x + y = 12$.', mark: '1A f.t.' }
      ]
    },
    {
      id: 'ut-ch5-4',
      utLabel: 'UT2 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Linked Substitution System',
      difficulty: 'Medium',
      marks: 5,
      noCalc: true,
      title: 'Two-Stage Reciprocal Simultaneous System',
      stemHtml: 'Solve the following simultaneous equations:',
      partsHtml: [
        '(a) Solve $\\begin{cases} 3p + 2q = 7 \\\\ p - 2q = 5 \\end{cases}$. (3 marks)',
        '(b) Using the result of (a), solve $\\begin{cases} \\dfrac{3}{x + y} + \\dfrac{2}{x - y} = 7 \\\\ \\dfrac{1}{x + y} - \\dfrac{2}{x - y} = 5 \\end{cases}$. (2 marks)'
      ],
      strategyHint: 'In (b), do NOT clear denominators into quadratic terms! Let $p = \\frac{1}{x+y}$ and $q = \\frac{1}{x-y}$ to reuse (a).',
      markingScheme: [
        { work: '(a) $(1) + (2)$: $4p = 12 \\implies p = 3$', mark: '1M for eliminating + 1A' },
        { work: 'Sub $p = 3$ into $(2)$: $3 - 2q = 5 \\implies q = -1 \\quad \\therefore \\begin{cases} p = 3 \\\\ q = -1 \\end{cases}$', mark: '1A for both' },
        { work: '(b) Let $p = \\dfrac{1}{x+y}$ and $q = \\dfrac{1}{x-y}$. Using (a), $\\dfrac{1}{x+y} = 3$ and $\\dfrac{1}{x-y} = -1$.', mark: '1M for using (a)' },
        { work: '$\\therefore \\begin{cases} 3x + 3y = 1 \\\\ -x + y = 1 \\end{cases} \\implies x = -\\dfrac{1}{3}, \\; y = \\dfrac{2}{3}$', mark: '1A for both' }
      ]
    },
    {
      id: 'ut-ch5-5',
      utLabel: 'UT2 Style • Section C Bonus',
      section: 'Section C (Bonus)',
      topic: 'Three-Unknown Symmetric Rate System',
      difficulty: 'Hard',
      marks: 5,
      noCalc: true,
      title: 'Three Workers Processing Orders Together',
      stemHtml: 'A warehouse has three packers: Amy, Ben, and Chris, each working at a constant rate. Let $a, b,$ and $c$ be the number of parcels that Amy, Ben, and Chris can pack individually in $1$ hour respectively. When Amy and Ben work together, $48$ parcels are packed in $2$ hours. When Ben and Chris work together, $54$ parcels are packed in $3$ hours. When Amy and Chris work together, $64$ parcels are packed in $4$ hours. How long would it take all three workers, working together, to pack $290$ parcels? (5 marks)',
      strategyHint: 'Form 3 equations from $(\\text{combined rate}) \\times (\\text{hours}) = \\text{parcels}$. Divide each by its hours to get $a+b$, $b+c$, and $a+c$, then add all three equations together!',
      markingScheme: [
        { work: '$\\begin{cases} 2a + 2b = 48 \\dots(1) \\\\ 3b + 3c = 54 \\dots(2) \\\\ 4a + 4c = 64 \\dots(3) \\end{cases}$', mark: '1A any eq. + 1A all' },
        { work: 'Simplifying: $a + b = 24$, $b + c = 18$, $a + c = 16$.', mark: '—' },
        { work: 'Adding all three: $2(a + b + c) = 24 + 18 + 16 = 58$', mark: '1M forming eq. in $a,b,c$' },
        { work: '$a + b + c = 29$ parcels/hour', mark: '1A' },
        { work: 'Time required $= \\dfrac{290}{29} = 10\\text{ hours}$', mark: '1A' }
      ]
    }
  ]
});
