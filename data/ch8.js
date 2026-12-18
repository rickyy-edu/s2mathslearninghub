window.S2_HUB.chapters.push({
  id: 'ch8',
  number: 8,
  book: 'Book 2B',
  ut: 'UT3',
  accent: '#059669',
  title: 'Rates, Ratios and Proportions',
  subtitle: 'Rates & average speed, simplifying ratios, continued ratios & the k-method, map scales, and direct vs inverse proportion.',
  labId: 'lab-ch8',
  summaryCards: [
    {
      id: 'ch8-s1',
      title: '1. Rates & Average Speed',
      prompt: 'How do we convert compound rates, and what is the ONLY correct formula for Average Speed?',
      answerHtml: `
        <ul>
          <li><strong>Rate:</strong> Comparison of two quantities of <strong>different</strong> types, WITH units (e.g. $\\text{km/h}$, $\\text{kg/week}$).</li>
          <li><strong>Average Speed:</strong> $\\dfrac{\\text{Total Distance}}{\\text{Total Time}}$ — NEVER take the simple average of two speeds!</li>
          <li><strong>Chain currency exchange:</strong> Multiply conversion factors so unwanted units cancel diagonally.</li>
        </ul>`
    },
    {
      id: 'ch8-s2',
      title: '2. Ratios & Continued Ratios ($x : y : z$)',
      prompt: 'How do you simplify fractional ratios and combine $x : y$ with $y : z$ into $x : y : z$?',
      answerHtml: `
        <ul>
          <li><strong>Same units, NO units in answer:</strong> Convert both to the same unit first (e.g. $1.2\\text{ m} : 80\\text{ cm} = 120 : 80 = 3 : 2$).</li>
          <li><strong>Fractions in a ratio:</strong> Multiply every term by the <strong>L.C.M.</strong> of the denominators.</li>
          <li><strong>Combining $x:y$ and $y:z$:</strong> Scale both ratios so the common unknown $y$ reaches their <strong>L.C.M.</strong></li>
        </ul>`
    },
    {
      id: 'ch8-s3',
      title: '3. The $k$-Method for Ratio Expressions',
      prompt: 'Given $x : y : z = a : b : c$, how do you find $(2x - y) : (3y - z)$ safely in an exam?',
      answerHtml: `
        <ul>
          <li>Write: <strong>"Let $x = ak, \\; y = bk, \\; z = ck$, where $k \\neq 0$."</strong></li>
          <li>Substitute into the expression, simplify numerator/denominator in terms of $k$, and cancel $k$.</li>
        </ul>`,
      teacherNote: 'HKUGA Exam Rule: You lose 1M if you just let x = a, y = b, z = c without k, and pp-1 if you omit "k ≠ 0"!'
    },
    {
      id: 'ch8-s4',
      title: '4. Scale Drawings & Maps',
      prompt: 'State the scale formula and the key metric conversion between cm and km.',
      answerHtml: `
        <ul>
          <li>$\\text{Scale} = \\dfrac{\\text{Length on map}}{\\text{Actual length}}$ (in the <strong>same</strong> unit, expressed as $1 : n$).</li>
          <li>$1\\text{ m} = 100\\text{ cm}$, $1\\text{ km} = 1000\\text{ m} = 100\\,000\\text{ cm}$ ($5$ zeros!).</li>
        </ul>
        <div class="study-figure-card">
          <div class="study-figure-head"><span class="meta-pill amber">From Ch. 8 Class Activity</span></div>
          <img src="assets/ch8-hkuga-map.png" alt="HKUGA College to Ocean Park MTR map" class="study-figure-img" data-zoom-title="Ch. 8.3 Activity: HKUGA College → Ocean Park MTR Route (1 cm : 50 m)">
        </div>`
    },
    {
      id: 'ch8-s5',
      title: '5. Direct Proportion vs Inverse Proportion',
      prompt: 'Distinguish the equations and table checks for direct proportion vs inverse proportion.',
      answerHtml: `
        <ul>
          <li><strong>Direct proportion:</strong> $\\dfrac{y}{x} = k$ (constant) $\\iff y = kx$. As $x$ doubles, $y$ doubles.</li>
          <li><strong>Inverse proportion:</strong> $xy = k$ (constant). As $x$ doubles, $y$ halves!</li>
          <li><strong>Workers / machines rule:</strong> $\\text{Workers} \\times \\text{Time} = \\text{Total Work}$ (inverse proportion when rate per worker is constant).</li>
        </ul>`
    }
  ],
  examAlerts: [
    '<strong>$k$-Method penalties (<span class="badge badge-pp">pp-1</span> &amp; withheld 1M):</strong> Never substitute $x = 8, y = 10, z = 15$ directly (loses 1M!). Always write <code>Let x = 8k, y = 10k, z = 15k, where k ≠ 0</code> (omitting $k \\neq 0$ costs <code>pp-1</code>).',
    '<strong>Map scale zeros:</strong> $1\\text{ km} = 100\\,000\\text{ cm}$ ($10^5$). Always write the intermediate cm conversion step to avoid dropping a zero.',
    '<strong>"Extra" vs "Total" workers:</strong> If $3$ machines need $h$ hours and the job must finish in $\\frac{1}{3}h$ hours, total machines $= 9$, so <strong>EXTRA</strong> machines $= 9 - 3 = 6$!',
    '<strong>Average speed trap:</strong> Travelling at $60\\text{ km/h}$ there and $40\\text{ km/h}$ back does NOT give an average speed of $50\\text{ km/h}$ — it gives $\\frac{2d}{d/60 + d/40} = 48\\text{ km/h}$!'
  ],
  skills: [
    {
      id: 'ch8-k1',
      code: '8.1',
      title: 'Rates, Unit Conversions & Average Speed',
      methodNotes: [
        'Always write units in intermediate steps so you verify numerator and denominator units match what is asked.',
        'For roundtrip average speed with unknown distance, let the one-way distance be $d\\text{ km}$; $d$ cancels out at the end!'
      ],
      example: {
        questionHtml: 'Ashley travels from Town A to Town B at $60\\text{ km/h}$ and returns immediately at $40\\text{ km/h}$. Find her average speed for the whole journey.',
        steps: [
          { math: 'Let the distance between Town A and Town B be $d\\text{ km}$.', why: 'Introduce $d$ so total distance and times can be written.' },
          { math: '$\\text{Total time} = \\left(\\dfrac{d}{60} + \\dfrac{d}{40}\\right)\\text{ h} = \\left(\\dfrac{2d + 3d}{120}\\right)\\text{ h} = \\dfrac{5d}{120}\\text{ h}$', why: 'Time $= \\text{Distance} \\div \\text{Speed}$; combine fractions via L.C.M. $120$.' },
          { math: '$\\text{Average speed} = 2d \\div \\dfrac{5d}{120} = 2d \\times \\dfrac{120}{5d} = 48\\text{ km/h}$', why: 'Total distance is $2d$ (roundtrip); $d$ cancels cleanly.' }
        ]
      },
      checks: [
        {
          id: 'ch8-k1-q1',
          type: 'input',
          promptHtml: 'A cyclist covers $24\\text{ km}$ in $40\\text{ minutes}$. Find his speed in $\\text{km/h}$ (number only).',
          answer: '36',
          accept: ['36'],
          hint: '$40\\text{ min} = \\frac{40}{60}\\text{ h} = \\frac{2}{3}\\text{ h}$.',
          explainHtml: '$24 \\div \\frac{2}{3} = 24 \\times \\frac{3}{2} = 36\\text{ km/h}$.'
        },
        {
          id: 'ch8-k1-q2',
          type: 'input',
          promptHtml: 'A dog eats $150\\text{ g}$ of dog food each day. Express this consumption rate in $\\text{kg/week}$ (number only).',
          answer: '1.05',
          accept: ['1.05'],
          hint: 'Multiply by $7$ days for a week, and divide by $1000$ to convert g to kg.',
          explainHtml: '$\\dfrac{150 \\times 7}{1000} = \\dfrac{1050}{1000} = 1.05\\text{ kg/week}$.'
        },
        {
          id: 'ch8-k1-q3',
          type: 'mcq',
          promptHtml: 'A car travels from City P to City Q at $60\\text{ km/h}$ and returns at $30\\text{ km/h}$. Find the average speed for the roundtrip.',
          options: ['$40\\text{ km/h}$', '$45\\text{ km/h}$', '$48\\text{ km/h}$', '$50\\text{ km/h}$'],
          answer: 0,
          explainHtml: '$\\text{Average speed} = \\dfrac{2d}{\\frac{d}{60} + \\frac{d}{30}} = \\dfrac{2d}{\\frac{3d}{60}} = 2 \\times 20 = 40\\text{ km/h}$.'
        }
      ]
    },
    {
      id: 'ch8-k2',
      code: '8.2',
      title: 'Simplifying Ratios, Continued Ratios & $k$-Method',
      methodNotes: [
        'For $4y = 5z$, remember $\\frac{y}{z} = \\frac{5}{4} \\implies y : z = 5 : 4$ (NOT $4 : 5$!).',
        'Always declare $x = ak, y = bk, z = ck \\; (k \\neq 0)$ before evaluating expressions.'
      ],
      example: {
        questionHtml: 'It is given that $x : y = 3 : 2$ and $4y = 5z$ (non-zero numbers). Find $x : y : z$ and evaluate $\\dfrac{x + y}{y + z}$.',
        steps: [
          { math: '$4y = 5z \\implies \\dfrac{y}{z} = \\dfrac{5}{4} \\implies y : z = 5 : 4$', why: 'Convert the equation into a ratio carefully.' },
          { math: '$x : y = 3\\times 5 : 2\\times 5 = 15 : 10$, and $y : z = 5\\times 2 : 4\\times 2 = 10 : 8$', why: 'Match $y$ to $\\text{L.C.M.}(2, 5) = 10$.' },
          { math: '$\\therefore x : y : z = 15 : 10 : 8$', why: 'Combine into continued ratio.' },
          { math: 'Let $x = 15k, \\; y = 10k, \\; z = 8k$, where $k \\neq 0$.', why: 'Use the $k$-method (include $k \\neq 0$!).' },
          { math: '$\\dfrac{x + y}{y + z} = \\dfrac{15k + 10k}{10k + 8k} = \\dfrac{25k}{18k} = \\dfrac{25}{18}$', why: 'Cancel $k$.' }
        ]
      },
      checks: [
        {
          id: 'ch8-k2-q1',
          type: 'input',
          promptHtml: 'Simplify $\\dfrac{2}{3} : \\dfrac{3}{4} : \\dfrac{5}{6}$ into a ratio of integers (type as <code>a:b:c</code>).',
          answer: '8:9:10',
          accept: ['8:9:10'],
          hint: 'Multiply every term by $\\text{L.C.M.}(3, 4, 6) = 12$.',
          explainHtml: '$\\frac{2}{3}\\times 12 : \\frac{3}{4}\\times 12 : \\frac{5}{6}\\times 12 = 8 : 9 : 10$.'
        },
        {
          id: 'ch8-k2-q2',
          type: 'input',
          promptHtml: 'If $x : y = 3 : 4$ and $y : z = 6 : 5$, find $x : y : z$ (type as <code>a:b:c</code>).',
          answer: '9:12:10',
          accept: ['9:12:10'],
          hint: '$\\text{L.C.M.}(4, 6) = 12$.',
          explainHtml: '$x:y = 9:12$ and $y:z = 12:10$, so $x : y : z = 9 : 12 : 10$.'
        },
        {
          id: 'ch8-k2-q3',
          type: 'input',
          promptHtml: 'Given $x : y : z = 2 : 3 : 5$, find the value of $\\dfrac{3x - y}{2y + z}$ as a fraction (e.g. <code>3/11</code>).',
          answer: '3/11',
          accept: ['3/11'],
          hint: 'Let $x = 2k, y = 3k, z = 5k \\; (k \\neq 0)$.',
          explainHtml: '$\\dfrac{3(2k) - 3k}{2(3k) + 5k} = \\dfrac{3k}{11k} = \\dfrac{3}{11}$.'
        }
      ]
    },
    {
      id: 'ch8-k3',
      code: '8.3',
      title: 'Scale Drawings & Maps',
      methodNotes: [
        'Express scale in the form $1 : n$ (map : actual) with both sides in the same unit.',
        'For scale $1 : n$, $\\text{Actual} = \\text{Map} \\times n$ and $\\text{Map} = \\text{Actual} \\div n$.'
      ],
      example: {
        questionHtml: 'On a map, the distance between two towns is $2\\text{ cm}$. The actual distance is $1000\\text{ km}$. Find the scale of the map.',
        steps: [
          { math: '$\\text{Scale} = 2\\text{ cm} : 1000\\text{ km}$', why: 'Write map distance : actual distance.' },
          { math: '$= 2\\text{ cm} : 100\\,000\\,000\\text{ cm}$', why: 'Convert $1000\\text{ km}$ to cm by multiplying by $100\\,000$ ($5$ zeros).' },
          { math: '$= 1 : 50\\,000\\,000$', why: 'Divide both sides by $2$; drop units.' }
        ]
      },
      checks: [
        {
          id: 'ch8-k3-q1',
          type: 'mcq',
          promptHtml: 'On a map, $3\\text{ cm}$ represents an actual distance of $15\\text{ km}$. Find the scale of the map.',
          options: ['$1 : 5$', '$1 : 5000$', '$1 : 50\\,000$', '$1 : 500\\,000$'],
          answer: 3,
          explainHtml: '$3\\text{ cm} : 15\\text{ km} = 3\\text{ cm} : 1\\,500\\,000\\text{ cm} = 1 : 500\\,000$.'
        },
        {
          id: 'ch8-k3-q2',
          type: 'input',
          promptHtml: 'A map has scale $1 : 25\\,000$. If a trail is $6\\text{ cm}$ long on the map, find its actual length in $\\text{km}$ (number only).',
          answer: '1.5',
          accept: ['1.5', '3/2'],
          hint: 'Multiply $6\\text{ cm}$ by $25\\,000$, then divide by $100\\,000$ to get km.',
          explainHtml: '$6 \\times 25\\,000\\text{ cm} = 150\\,000\\text{ cm} = 1.5\\text{ km}$.'
        },
        {
          id: 'ch8-k3-q3',
          type: 'input',
          promptHtml: 'A collectible figurine is built to a scale of $1 : 7$ and measures $26\\text{ cm}$ tall. What is the actual height of the character in $\\text{cm}$?',
          answer: '182',
          accept: ['182'],
          hint: 'Actual height $= 26 \\times 7$.',
          explainHtml: '$26 \\times 7 = 182\\text{ cm}$.'
        }
      ]
    },
    {
      id: 'ch8-k4',
      code: '8.4',
      title: 'Direct & Inverse Proportions',
      methodNotes: [
        'For direct proportion tables, check $\\frac{y_1}{x_1} = \\frac{y_2}{x_2}$.',
        'For inverse proportion tables, check $x_1 y_1 = x_2 y_2$.'
      ],
      example: {
        questionHtml: 'It takes $h$ hours for $3$ machines to produce $n$ items. How many <strong>extra</strong> machines are required if the task must be finished in one-third of the time?',
        steps: [
          { math: 'Let $M$ be the total number of machines required.', why: 'Machines and time are in inverse proportion.' },
          { math: '$3 \\times h = M \\times \\dfrac{1}{3}h$', why: 'Total machine-hours stay constant for the same $n$ items.' },
          { math: '$M = 9$', why: 'Divide both sides by $\\frac{1}{3}h$.' },
          { math: '$\\text{Extra machines required} = 9 - 3 = 6$', why: 'Subtract the $3$ original machines!' }
        ]
      },
      checks: [
        {
          id: 'ch8-k4-q1',
          type: 'input',
          promptHtml: 'If $x$ and $y$ are in direct proportion, and $y = 14$ when $x = 4$, find $y$ when $x = 10$.',
          answer: '35',
          accept: ['35'],
          hint: '$\\frac{14}{4} = \\frac{y}{10}$.',
          explainHtml: '$\\dfrac{y}{10} = \\dfrac{14}{4} \\implies y = 3.5 \\times 10 = 35$.'
        },
        {
          id: 'ch8-k4-q2',
          type: 'input',
          promptHtml: 'If $x$ and $y$ are in inverse proportion, and $y = 12$ when $x = 6$, find $y$ when $x = 9$.',
          answer: '8',
          accept: ['8'],
          hint: 'Use $x_1 y_1 = x_2 y_2$.',
          explainHtml: '$6 \\times 12 = 9y \\implies 9y = 72 \\implies y = 8$.'
        },
        {
          id: 'ch8-k4-q3',
          type: 'input',
          promptHtml: 'It takes $h$ hours for $4$ identical printers to print a batch of booklets. How many <strong>extra</strong> printers are needed to finish the same batch in $\\frac{1}{3}h$ hours?',
          answer: '8',
          accept: ['8'],
          hint: 'Total printers needed $= 4 \\times 3 = 12$. Subtract the original $4$!',
          explainHtml: '$4h = M \\cdot \\frac{1}{3}h \\implies M = 12$. Extra printers $= 12 - 4 = 8$.'
        }
      ]
    }
  ],
  utQuestions: [
    {
      id: 'ut-ch8-1',
      utLabel: 'UT3 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Chain Currency Exchange Rate',
      difficulty: 'Medium',
      marks: 2,
      noCalc: true,
      title: 'Converting Across Three Currencies',
      stemHtml: 'If $100\\text{ USD}$ can be exchanged for $800\\text{ HKD}$ and $5\\text{ GBP}$ can be exchanged for $60\\text{ HKD}$, how many $\\text{USD}$ can $40\\text{ GBP}$ be exchanged for?',
      options: ['$45\\text{ USD}$', '$48\\text{ USD}$', '$60\\text{ USD}$', '$64\\text{ USD}$'],
      answer: 2,
      strategyHint: 'Convert $40\\text{ GBP} \\to \\text{HKD}$ first ($1\\text{ GBP} = 12\\text{ HKD}$), then convert $\\text{HKD} \\to \\text{USD}$ ($8\\text{ HKD} = 1\\text{ USD}$).',
      markingScheme: [
        { work: '$40\\text{ GBP} = 40\\text{ GBP} \\times \\dfrac{60\\text{ HKD}}{5\\text{ GBP}} \\times \\dfrac{100\\text{ USD}}{800\\text{ HKD}}$', mark: '1M' },
        { work: '$= 480 \\div 8 = 60\\text{ USD} \\quad \\therefore \\text{C}$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch8-2',
      utLabel: 'UT3 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Inverse Proportion & Worker-Days',
      difficulty: 'Hard',
      marks: 2,
      noCalc: true,
      title: 'Additional Workers Joining Mid-Task',
      stemHtml: 'A group of workers was assigned a task. After $8$ workers had worked for $3$ days, $4$ additional workers joined them, and the task was completed in another $2$ days. How many days would it have taken if $12$ workers had worked from the beginning? (Assume all workers work at the same rate.)',
      options: ['$3\\text{ days}$', '$4\\text{ days}$', '$5\\text{ days}$', '$6\\text{ days}$'],
      answer: 1,
      strategyHint: 'Calculate total worker-days $= (8 \\times 3) + (8 + 4) \\times 2$, then divide by $12$ workers!',
      markingScheme: [
        { work: 'Total worker-days $= 8 \\times 3 + 12 \\times 2 = 24 + 24 = 48$', mark: '1M' },
        { work: 'Days required $= \\dfrac{48}{12} = 4\\text{ days} \\quad \\therefore \\text{B}$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch8-3',
      utLabel: 'UT3 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Continued Ratios & $k$-Method',
      difficulty: 'Medium',
      marks: 4,
      noCalc: true,
      title: 'Combining Ratios & Evaluating $(2x + y) : (3z - y)$',
      stemHtml: 'It is given that $x : y = 3 : 4$ and $y : z = 6 : 5$.',
      partsHtml: [
        '(a) Find $x : y : z$. (2 marks)',
        '(b) Find $(2x + y) : (3z - y)$. (2 marks)'
      ],
      strategyHint: 'In (b), you MUST write "Let $x = 9k, y = 12k, z = 10k$, where $k \\neq 0$" — do NOT substitute $x=9, y=12, z=10$ directly!',
      markingScheme: [
        { work: '(a) $x : y = 3\\times 3 : 4\\times 3 = 9 : 12$, $\\; y : z = 6\\times 2 : 5\\times 2 = 12 : 10$', mark: '1M for L.C.M. of $y$' },
        { work: '$\\therefore x : y : z = 9 : 12 : 10$', mark: '1A' },
        { work: '(b) Let $x = 9k, \\; y = 12k, \\; z = 10k$, where $k \\neq 0$.', mark: 'pp-1 if missing $k\\neq 0$' },
        { work: '$(2x + y) : (3z - y) = [2(9k) + 12k] : [3(10k) - 12k] = 30k : 18k$', mark: '1M (withheld if no $k$)' },
        { work: '$= 5 : 3$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch8-4',
      utLabel: 'UT3 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Alloy Mixture Ratio & Feasibility Claim',
      difficulty: 'Hard',
      marks: 4,
      noCalc: true,
      title: 'Mixing Two Gold-Copper Alloys & Impossible Target Ratio',
      stemHtml: 'A jeweller melts down two alloys, Alloy $X$ and Alloy $Y$, to create a new mixture. Alloy $X$ and Alloy $Y$ contain Gold and Copper in the ratio $2 : 3$ and $1 : 4$ respectively.',
      partsHtml: [
        '(a) If the new mixture contains Gold and Copper in the ratio $7 : 18$, find the ratio of the mass of Alloy $X$ to the mass of Alloy $Y$. (3 marks)',
        '(b) The jeweller claims it is possible to create a mixture with a Gold to Copper ratio of $1 : 9$ using only Alloy $X$ and Alloy $Y$. Do you agree? Explain your answer. (1 mark)'
      ],
      strategyHint: 'Gold fraction in $X$ is $\\frac{2}{2+3} = \\frac{2}{5}$, and in $Y$ is $\\frac{1}{1+4} = \\frac{1}{5}$. In (b), compare $\\frac{1}{1+9} = \\frac{1}{10}$ against both $\\frac{2}{5}$ and $\\frac{1}{5}$!',
      markingScheme: [
        { work: '(a) Let $x, y$ be the masses of Alloy $X$ and Alloy $Y$ respectively. Gold mass $= \\dfrac{2}{5}x + \\dfrac{1}{5}y$', mark: '1M + 1M' },
        { work: '$\\dfrac{2}{5}x + \\dfrac{1}{5}y = \\dfrac{7}{7+18}(x + y) = \\dfrac{7}{25}(x + y) \\implies 10x + 5y = 7x + 7y \\implies 3x = 2y$', mark: '—' },
        { work: '$\\therefore x : y = 2 : 3$', mark: '1A' },
        { work: '(b) Target gold proportion $= \\dfrac{1}{1+9} = \\dfrac{1}{10}$. Both Alloy $X$ ($\\frac{2}{5}$) and Alloy $Y$ ($\\frac{1}{5}$) have gold proportions $> \\dfrac{1}{10}$, so it is impossible. $\\therefore$ The claim is disagreed.', mark: '1A f.t.' }
      ]
    },
    {
      id: 'ut-ch8-5',
      utLabel: 'UT3 Style • Section C Bonus',
      section: 'Section C (Bonus)',
      topic: 'Cyclic Reciprocal Ratio System',
      difficulty: 'Hard',
      marks: 5,
      noCalc: true,
      title: 'Finding $x : y : z$ from Cyclic Reciprocal Sums',
      stemHtml: 'It is given that $\\left(\\dfrac{1}{x} + \\dfrac{1}{y}\\right) : \\left(\\dfrac{1}{y} + \\dfrac{1}{z}\\right) : \\left(\\dfrac{1}{z} + \\dfrac{1}{x}\\right) = 3 : 4 : 5$. Find $x : y : z$. (5 marks)',
      strategyHint: 'Set $\\frac{1}{x} + \\frac{1}{y} = 3k$, $\\frac{1}{y} + \\frac{1}{z} = 4k$, $\\frac{1}{z} + \\frac{1}{x} = 5k$ ($k \\neq 0$), add all three to find $\\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z}$, then subtract each pair!',
      markingScheme: [
        { work: 'Let $\\dfrac{1}{x}+\\dfrac{1}{y}=3k$, $\\dfrac{1}{y}+\\dfrac{1}{z}=4k$, $\\dfrac{1}{z}+\\dfrac{1}{x}=5k$ ($k\\neq 0$).', mark: '1M' },
        { work: 'Adding $(1)+(2)+(3)$: $2\\left(\\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z}\\right) = 12k \\implies \\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z} = 6k$', mark: '1M' },
        { work: '$\\dfrac{1}{x} = 6k - 4k = 2k$, $\\; \\dfrac{1}{y} = 6k - 5k = k$, $\\; \\dfrac{1}{z} = 6k - 3k = 3k$', mark: '1M for any' },
        { work: '$x = \\dfrac{1}{2k}, \\; y = \\dfrac{1}{k}, \\; z = \\dfrac{1}{3k} \\implies x : y : z = \\dfrac{1}{2k} : \\dfrac{1}{k} : \\dfrac{1}{3k}$', mark: '1M' },
        { work: 'Multiply by $6k$: $x : y : z = 3 : 6 : 2$', mark: '1A' }
      ]
    }
  ]
});
