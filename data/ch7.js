window.S2_HUB.chapters.push({
  id: 'ch7',
  number: 7,
  book: 'Book 2A',
  ut: 'UT3',
  accent: '#d97706',
  title: 'Organization and Presentation of Data (II)',
  subtitle: 'Grouped data, class boundaries & class marks, histograms, frequency polygons/curves, cumulative frequency polygons, and diagram misuses.',
  labId: 'lab-ch7',
  summaryCards: [
    {
      id: 'ch7-s1',
      title: '1. Grouped Data Terms (Boundaries vs Limits vs Marks)',
      prompt: 'For the class interval $21\\text{ min} - 30\\text{ min}$, find the class limits, class boundaries, class mark, and class width.',
      answerHtml: `
        <ul>
          <li><strong>Class limits:</strong> Lower $= 21\\text{ min}$, Upper $= 30\\text{ min}$ (gap of $1$ between $30$ and $31$).</li>
          <li><strong>Class boundaries:</strong> Halfway across the gap $\\implies 20.5\\text{ min}$ and $30.5\\text{ min}$.</li>
          <li><strong>Class mark:</strong> Midpoint $= \\dfrac{21 + 30}{2} = \\dfrac{20.5 + 30.5}{2} = 25.5\\text{ min}$.</li>
          <li><strong>Class width:</strong> Upper boundary $-$ Lower boundary $= 30.5 - 20.5 = 10\\text{ min}$ (NOT $30 - 21 = 9$!).</li>
        </ul>
        <div class="study-figure-card">
          <div class="study-figure-head"><span class="meta-pill amber">From S2 Ch. 7 Summary</span></div>
          <img src="assets/ch7-class-boundaries.png" alt="Class interval terms diagram" class="study-figure-img" data-zoom-title="Ch. 7 Summary: Important Terms">
        </div>`
    },
    {
      id: 'ch7-s2',
      title: '2. Histogram Rules',
      prompt: 'What are the 2 legal horizontal-axis labels for a histogram, and what must NEVER be marked on it?',
      answerHtml: `
        <ul>
          <li>Bars in a histogram have <strong>no gaps</strong> between adjacent intervals because data is continuous.</li>
          <li>Horizontal axis can show EITHER <strong>class boundaries</strong> (at bar edges) OR <strong>class marks</strong> (at bar centres).</li>
          <li><strong>NEVER mark class limits on the horizontal axis of a histogram!</strong></li>
        </ul>
        <div class="study-figure-card">
          <div class="study-figure-head"><span class="meta-pill amber">From S2 Ch. 7 Summary</span></div>
          <img src="assets/ch7-histogram-dont.png" alt="Histogram Do and Don't diagram" class="study-figure-img" data-zoom-title="Ch. 7 Summary: Never Mark Class Limits">
        </div>`
    },
    {
      id: 'ch7-s3',
      title: '3. Frequency Polygons & Frequency Curves',
      prompt: 'How do you close a frequency polygon at both ends, and what can (and cannot) be deduced from frequency curves?',
      answerHtml: `
        <ul>
          <li><strong>Frequency polygon:</strong> Plot $(x = \\text{class mark}, \\; y = \\text{frequency})$ and add <strong>two extra class intervals with zero frequency</strong> — one before the first interval and one after the last.</li>
          <li><strong>Frequency curves (comparing two groups):</strong> You can compare overall spread/average level (e.g. shifted right = higher overall) and peak class marks, but you <strong>CANNOT</strong> compare total counts unless the totals are given or readable.</li>
        </ul>
        <div class="study-figure-card">
          <div class="study-figure-head"><span class="meta-pill amber">From S2 Ch. 7 Summary</span></div>
          <img src="assets/ch7-freq-polygon.png" alt="Frequency polygon extra intervals diagram" class="study-figure-img" data-zoom-title="Ch. 7 Summary: Frequency Polygons">
        </div>`
    },
    {
      id: 'ch7-s4',
      title: '4. Cumulative Frequency Polygons',
      prompt: 'What coordinates are plotted on a cumulative frequency polygon, and how do you read "less than" vs "at least"?',
      answerHtml: `
        <ul>
          <li>Plot <strong>(upper class boundary, cumulative frequency)</strong>, starting from $(1\\text{st lower boundary}, 0)$.</li>
          <li>The polygon <strong>never decreases</strong> towards the right.</li>
          <li>Reading $(b, f)$ means $f$ items are <strong>less than $b$</strong>.</li>
          <li>Items that are <strong>at least $b$</strong> $= \\text{Total } N - f$.</li>
        </ul>
        <div class="study-figure-card">
          <div class="study-figure-head"><span class="meta-pill amber">From S2 Ch. 7 Summary</span></div>
          <img src="assets/ch7-cf-polygon.png" alt="Cumulative frequency polygon diagram" class="study-figure-img" data-zoom-title="Ch. 7 Summary: Cumulative Frequency Polygon">
        </div>`
    },
    {
      id: 'ch7-s5',
      title: '5. Choosing Diagrams & Three Common Misuses',
      prompt: 'Match data types to diagrams and state the 3 common ways statistical diagrams mislead readers.',
      answerHtml: `
        <ul>
          <li><strong>Diagram choice:</strong> Categorical/discrete counts $\\to$ Bar chart; Percentages/parts of a whole $\\to$ Pie chart; Trend over time $\\to$ Broken line graph; Exact small dataset $\\to$ Stem-and-leaf; Grouped continuous data $\\to$ Histogram / Frequency polygon.</li>
          <li><strong>3 Common Misuses:</strong> (a) Axes marked incorrectly (e.g. vertical axis not starting at $0$, or missing categories on x-axis); (b) Sizes/areas distorted or exaggerated (e.g. 2D shapes scaling both width and height); (c) Not enough information to draw a conclusion (e.g. comparing percentages from two pie charts without knowing total sizes).</li>
        </ul>`
    }
  ],
  examAlerts: [
    '<strong>Histogram x-axis (<span class="badge badge-pp">DO NOT</span>):</strong> NEVER put class limits ($15-19, 20-24$) on a histogram horizontal axis — always use class boundaries ($14.5, 19.5, 24.5$) or class marks ($17, 22$).',
    '<strong>Units on class boundaries (<span class="badge badge-pp">u-1</span>):</strong> When asked to write down the class boundaries of an interval, include units, e.g. $3.95\\text{ kg} - 4.95\\text{ kg}$.',
    '<strong>Drawing graphs checklist:</strong> Include a <strong>title</strong>, <strong>axis labels with units</strong>, a <strong>broken-axis symbol</strong> (zigzag) if the horizontal axis does not start at $0$, and zero-frequency end anchors on frequency polygons.',
    '<strong>Comparing two groups with different totals:</strong> Never compare raw counts if Company A has $80$ staff and Company B has $70$ staff — convert both to <strong>percentages</strong>!'
  ],
  skills: [
    {
      id: 'ch7-k1',
      code: '7.1',
      title: 'Grouped Data, Class Boundaries & Histograms',
      methodNotes: [
        'For consecutive integer intervals $a - b$ and $(b+1) - c$, the boundary between them is $b + 0.5$.',
        'For 1-decimal-place intervals like $1.0 - 1.9$ and $2.0 - 2.9$, the boundary is $1.95$ (width $= 1.0$).',
        'Check $\\text{Class Mark} = \\frac{\\text{Lower Limit} + \\text{Upper Limit}}{2} = \\frac{\\text{Lower Boundary} + \\text{Upper Boundary}}{2}$.'
      ],
      example: {
        questionHtml: 'A grouped frequency table has class intervals $16 - 18$, $19 - 21$, $22 - 24$ (diameter in mm). Find the class boundaries, class mark, and class width of the interval $19 - 21$.',
        steps: [
          { math: 'Gap between $18$ and $19$ is $1$, half-gap $= 0.5$', why: 'Find half the gap between consecutive class limits.' },
          { math: 'Class boundaries: $18.5\\text{ mm} - 21.5\\text{ mm}$', why: 'Subtract $0.5$ from $19$ and add $0.5$ to $21$ (with units!).' },
          { math: 'Class mark $= \\dfrac{19 + 21}{2} = 20\\text{ mm}$', why: 'Average of limits (or boundaries).' },
          { math: 'Class width $= 21.5 - 18.5 = 3\\text{ mm}$', why: 'Upper boundary minus lower boundary.' }
        ]
      },
      checks: [
        {
          id: 'ch7-k1-q1',
          type: 'input',
          promptHtml: 'For the class interval $1.0\\text{ kg} - 1.9\\text{ kg}$ (followed by $2.0\\text{ kg} - 2.9\\text{ kg}$), find the class mark (in kg, number only).',
          answer: '1.45',
          accept: ['1.45'],
          hint: 'Class mark $= \\frac{1.0 + 1.9}{2}$.',
          explainHtml: '$\\dfrac{1.0 + 1.9}{2} = 1.45\\text{ kg}$.'
        },
        {
          id: 'ch7-k1-q2',
          type: 'mcq',
          promptHtml: 'The weights of $40$ parcels are grouped into $1.0 - 1.9$, $2.0 - 2.9$, $3.0 - 3.9$, $4.0 - 4.9$ (in kg). What are the class boundaries of $4.0 - 4.9$?',
          options: [
            '$3.95\\text{ kg} - 4.95\\text{ kg}$',
            '$3.5\\text{ kg} - 4.5\\text{ kg}$',
            '$4.0\\text{ kg} - 4.9\\text{ kg}$',
            '$3.95\\text{ kg} - 5.05\\text{ kg}$'
          ],
          answer: 0,
          explainHtml: 'The gap between $3.9$ and $4.0$ is $0.1$, so half-gap is $0.05$. Subtracting $0.05$ from $4.0$ and adding $0.05$ to $4.9$ gives $3.95\\text{ kg} - 4.95\\text{ kg}$.'
        },
        {
          id: 'ch7-k1-q3',
          type: 'mcq',
          promptHtml: 'Which horizontal-axis labelling is <strong>INCORRECT</strong> for a histogram?',
          options: [
            'Marking class boundaries ($15.5, 18.5, 21.5, \\dots$)',
            'Marking class marks ($17, 20, 23, \\dots$)',
            'Marking class limits ($16-18, 19-21, 22-24$)',
            'Using a zigzag break between $0$ and $15.5$'
          ],
          answer: 2,
          explainHtml: 'Class limits must NEVER be marked on the horizontal axis of a histogram because consecutive bars touch at class boundaries.'
        }
      ]
    },
    {
      id: 'ch7-k2',
      code: '7.2',
      title: 'Frequency Polygons & Frequency Curves',
      methodNotes: [
        'For a frequency polygon, compute all class marks and add one extra class mark before the first and one after the last with frequency $0$.',
        'When comparing two frequency curves, check whether total counts are stated before concluding one group has "more" members.'
      ],
      example: {
        questionHtml: 'A frequency distribution has class marks $17, 22, 27, 32$ with frequencies $12, 24, 28, 16$. State all coordinates needed to draw the frequency polygon.',
        steps: [
          { math: 'Class width $= 22 - 17 = 5$', why: 'Find the step size between consecutive class marks.' },
          { math: 'Extra start mark $= 17 - 5 = 12$ (freq $0$); extra end mark $= 32 + 5 = 37$ (freq $0$)', why: 'Add zero-frequency endpoints at both ends.' },
          { math: 'Points: $(12, 0), (17, 12), (22, 24), (27, 28), (32, 16), (37, 0)$', why: 'Join consecutive points with straight line segments.' }
        ]
      },
      checks: [
        {
          id: 'ch7-k2-q1',
          type: 'input',
          promptHtml: 'A histogram has class marks $1.45, 2.45, 3.45, 4.45$. To construct a frequency polygon, what are the two extra zero-frequency class marks? (Type as <code>0.45, 5.45</code>.)',
          answer: '0.45, 5.45',
          accept: ['0.45, 5.45', '0.45,5.45', '0.45 and 5.45'],
          hint: 'Class width is $2.45 - 1.45 = 1.0$. Subtract $1.0$ from the first and add $1.0$ to the last.',
          explainHtml: '$1.45 - 1.0 = 0.45$ and $4.45 + 1.0 = 5.45$.'
        },
        {
          id: 'ch7-k2-q2',
          type: 'mcq',
          promptHtml: 'University A and University B graduate salary frequency curves peak at $\\$9000$ (height $500$) and $\\$12\\,000$ (height $400$) respectively. Which MUST be true?',
          romanItems: [
            'University A has more graduates than University B.',
            'University B graduates have higher monthly salaries on the whole.',
            'The class mark with the highest frequency of University B is larger than that of University A.'
          ],
          options: ['III only', 'I and II only', 'II and III only', 'I, II and III'],
          answer: 2,
          explainHtml: 'I cannot be concluded because total areas/frequencies are not readable from smooth curves alone. II is true (University B curve sits further right) and III is true ($12\\,000 > 9000$).'
        },
        {
          id: 'ch7-k2-q3',
          type: 'input',
          promptHtml: 'In a frequency polygon, if the first and last non-zero class marks are $15$ and $55$ with class width $10$, what is the rightmost x-intercept (zero-frequency mark)?',
          answer: '65',
          accept: ['65'],
          hint: 'Add one class width to the last class mark.',
          explainHtml: '$55 + 10 = 65$.'
        }
      ]
    },
    {
      id: 'ch7-k3',
      code: '7.3',
      title: 'Cumulative Frequency Polygons & Interpretation',
      methodNotes: [
        'Individual class frequency $= \\text{Current CF} - \\text{Previous CF}$.',
        'Number of items $\\ge b$ is $\\text{Total} - \\text{CF}(b)$.',
        'To compare two distributions of different sample sizes, convert counts into percentages!'
      ],
      example: {
        questionHtml: 'In a batch of $40$ gemstones, the cumulative frequency with diameter less than $24.5\\text{ mm}$ is $26$. Patrick claims more than half of the gemstones have diameters of at least $2.45\\text{ cm}$. Do you agree?',
        steps: [
          { math: '$2.45\\text{ cm} = 24.5\\text{ mm}$', why: 'Convert cm to mm so units match!' },
          { math: 'Number with diameter $\\ge 24.5\\text{ mm} = 40 - 26 = 14$', why: 'Subtract "less than $24.5$" from total $40$.' },
          { math: 'Percentage $= \\dfrac{14}{40} \\times 100\\% = 35\\% < 50\\%$', why: 'Compare with half ($50\\%$, or $14 < 20$).' },
          { math: '$\\therefore$ The claim is disagreed.', why: 'State clear conclusion.' }
        ]
      },
      checks: [
        {
          id: 'ch7-k3-q1',
          type: 'input',
          promptHtml: 'From a cumulative frequency polygon of $40$ students, $16$ students scored less than $59.5$ marks. Find the percentage of students who scored $59.5$ marks or more (number only, without <code>%</code>).',
          answer: '60',
          accept: ['60', '60%'],
          hint: 'First find $40 - 16 = 24$, then divide by $40$ and multiply by $100\\%$.',
          explainHtml: '$\\dfrac{40 - 16}{40} \\times 100\\% = \\dfrac{24}{40} \\times 100\\% = 60\\%$.'
        },
        {
          id: 'ch7-k3-q2',
          type: 'input',
          promptHtml: 'If the cumulative frequencies less than $19.5\\text{ min}$ and less than $24.5\\text{ min}$ are $12$ and $36$ respectively, what is the frequency of the interval $20 - 24\\text{ min}$?',
          answer: '24',
          accept: ['24'],
          hint: 'Subtract the previous cumulative frequency from $36$.',
          explainHtml: '$36 - 12 = 24$.'
        },
        {
          id: 'ch7-k3-q3',
          type: 'mcq',
          promptHtml: 'On a cumulative frequency polygon of $50$ patients, the point $(74.5, 22)$ appears. What does it mean?',
          options: [
            '$22$ patients weigh exactly $74.5\\text{ kg}$.',
            '$22$ patients weigh less than $74.5\\text{ kg}$.',
            '$22$ patients weigh at least $74.5\\text{ kg}$.',
            '$22\\%$ of patients weigh less than $74.5\\text{ kg}$.'
          ],
          answer: 1,
          explainHtml: 'Every point $(x, y)$ on a cumulative frequency polygon shows that $y$ items are less than $x$.'
        }
      ]
    },
    {
      id: 'ch7-k4',
      code: '7.4',
      title: 'Choosing Suitable Diagrams & Misuses',
      methodNotes: [
        'For "By how many per cent is A more than B?", use $\\dfrac{A - B}{B} \\times 100\\%$ (divide by $B$, the reference value after "than"!).',
        'Check pie charts: without total counts, you cannot compare actual quantities across two different pie charts.'
      ],
      example: {
        questionHtml: 'In a histogram whose vertical axis starts at $370$, $390$ students spend $\\$400-\\$500$ and $372$ students spend $\\$100-\\$200$. Find the percentage more and explain why the graph misleads.',
        steps: [
          { math: '$\\text{Percentage more} = \\dfrac{390 - 372}{372} \\times 100\\% = 4.8\\%$ (cor. to nearest $0.1\\%$)', why: 'Divide the difference by $372$ ("than those spend $\\$100-\\$200$").' },
          { math: 'Misuse: Since the vertical axis does not start from zero, it exaggerates the difference.', why: 'The bar for $390$ looks $10\\times$ taller than $372$ when it is only $4.8\\%$ larger!' }
        ]
      },
      checks: [
        {
          id: 'ch7-k4-q1',
          type: 'mcq',
          promptHtml: 'A table records the languages of $30$ books: Chinese ($18$), English ($9$), German ($3$). Is a histogram suitable to present this data?',
          options: [
            'Yes, because there are $30$ books.',
            'No, because the data is categorical/discrete, not continuous.',
            'Yes, if we use class marks.',
            'No, because German has only $3$ books.'
          ],
          answer: 1,
          explainHtml: 'A histogram is for grouped <strong>continuous</strong> numerical data. Languages are categorical, so a bar chart or pie chart should be used.'
        },
        {
          id: 'ch7-k4-q2',
          type: 'mcq',
          promptHtml: 'Two pie charts show Boys in School A ($46\\%$) and Boys in School B ($51\\%$). Tim concludes School B has more boys than School A. Do you agree?',
          options: [
            'Agree, because $51\\% > 46\\%$.',
            'Disagree, because the total numbers of students in Schools A and B are not given.',
            'Agree, because both pie charts have the same radius.',
            'Disagree, because $51\\% - 46\\% = 5\\%$ is too small.'
          ],
          answer: 1,
          explainHtml: 'Without knowing the total number of students in each school, $51\\%$ of a small school could be fewer boys than $46\\%$ of a large school.'
        },
        {
          id: 'ch7-k4-q3',
          type: 'mcq',
          promptHtml: 'Rectangle A ($2018$, width $2$, height $4$) and Rectangle B ($2020$, width $4$, height $8$) represent $4$ and $8$ branches respectively. Why does this diagram mislead?',
          options: [
            'The vertical axis does not start from $0$.',
            'The areas are $4\\times$ different ($32$ vs $8$) even though the number of branches only doubled ($8$ vs $4$).',
            'Years should be shown on a pie chart.',
            'Rectangles cannot touch each other.'
          ],
          answer: 1,
          explainHtml: 'Doubling both width and height quadruples the area, distorting the visual comparison ($4\\times$ instead of $2\\times$).'
        }
      ]
    }
  ],
  utQuestions: [
    {
      id: 'ut-ch7-1',
      utLabel: 'UT3 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Reading Paired Histograms',
      difficulty: 'Hard',
      marks: 2,
      noCalc: true,
      title: 'Net Visitors Inside a Museum (Entry vs Exit)',
      diagramId: 'ut7-entry-exit',
      stemHtml: 'A museum is open from 10:00 to 15:00. The entry and exit times of visitors on a certain day are organized into the two histograms. Given that no visitor entered or left at exactly 14:00, how many visitors were still inside the museum at 14:00?',
      options: ['$90$', '$110$', '$120$', '$140$'],
      answer: 2,
      strategyHint: 'Count total entries BEFORE 14:00 ($10:00\\text{–}14:00$), count total exits BEFORE 14:00 ($10:00\\text{–}14:00$), and subtract!',
      markingScheme: [
        { work: 'Entries before 14:00 $= 210 + 130 + 180 + 120 = 640$', mark: '1M' },
        { work: 'Exits before 14:00 $= 80 + 150 + 120 + 170 = 520$', mark: '—' },
        { work: 'Visitors remaining at 14:00 $= 640 - 520 = 120 \\quad \\therefore \\text{C}$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch7-2',
      utLabel: 'UT3 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Misuses of Statistical Diagrams',
      difficulty: 'Medium',
      marks: 2,
      noCalc: true,
      title: 'Truncated Vertical Axis Bar Chart Analysis',
      diagramId: 'ut7-misleading-bar',
      stemHtml: 'The bar chart shows the sales (in $\\$1000$) of a company in 2022, 2023 and 2024. Which of the following statements is/are true?',
      romanItems: [
        'The diagram is misleading because the vertical axis does not start from zero.',
        'A histogram is a more appropriate diagram than a bar chart to represent the data.',
        'The sales in 2023 are $4$ times the sales in 2022.'
      ],
      options: ['I only', 'I and II only', 'I and III only', 'II and III only'],
      answer: 0,
      strategyHint: 'Read the actual numbers on the y-axis! Sales in 2022 is $50$ (not $10$), and sales in 2023 is $80$ (not $40$).',
      markingScheme: [
        { work: 'I: Vertical axis starts at $40$, exaggerating differences. (True)', mark: '—' },
        { work: 'II: Years are discrete categories, so bar chart is appropriate. (False)', mark: '—' },
        { work: 'III: $\\frac{80}{50} = 1.6 \\neq 4$. (False) $\\therefore$ A', mark: '2A' }
      ]
    },
    {
      id: 'ut-ch7-3',
      utLabel: 'UT3 Style • Section A MC',
      section: 'Section A (MC)',
      topic: 'Linked Frequency & Cumulative Frequency Tables',
      difficulty: 'Medium',
      marks: 2,
      noCalc: true,
      title: 'Finding Unknowns in Tables & Percentage "At Least"',
      stemHtml: `The frequency distribution table and cumulative frequency table show the marks of some students in a test. Find the percentage of students with marks of $59.5$ or more.
        <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:10px;">
          <table class="math-table"><tr><th>Marks</th><th>Frequency</th></tr><tr><td>$40-49$</td><td>$x$</td></tr><tr><td>$50-59$</td><td>$12$</td></tr><tr><td>$60-69$</td><td>$y$</td></tr><tr><td>$70-79$</td><td>$14$</td></tr></table>
          <table class="math-table"><tr><th>Marks less than</th><th>Cumulative Frequency</th></tr><tr><td>$39.5$</td><td>$0$</td></tr><tr><td>$49.5$</td><td>$8$</td></tr><tr><td>$59.5$</td><td>$z$</td></tr><tr><td>$69.5$</td><td>$36$</td></tr><tr><td>$79.5$</td><td>$50$</td></tr></table>
        </div>`,
      options: ['$40\\%$', '$56\\%$', '$60\\%$', '$72\\%$'],
      answer: 2,
      strategyHint: 'Find $x = 8$, then $z = 8 + 12 = 20$. Students with $59.5$ or more $= \\text{Total} - z$.',
      markingScheme: [
        { work: '$x = 8 \\implies z = 8 + 12 = 20$', mark: '1M' },
        { work: 'Percentage $\\ge 59.5 = \\dfrac{50 - 20}{50} \\times 100\\% = \\dfrac{30}{50} \\times 100\\% = 60\\% \\quad \\therefore \\text{C}$', mark: '1A' }
      ]
    },
    {
      id: 'ut-ch7-4',
      utLabel: 'UT3 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Stem-and-Leaf to Frequency Polygon',
      difficulty: 'Medium',
      marks: 7,
      noCalc: true,
      title: 'Grouped Table, Class Boundaries & Frequency Polygon',
      diagramId: 'ut7-freq-poly',
      stemHtml: `The stem-and-leaf diagram shows the weights of some parcels in a delivery centre.
        <table class="stem-table">
          <tr><th>Stem ($1\\text{ kg}$)</th><th>Leaf ($0.1\\text{ kg}$)</th></tr>
          <tr><td>1</td><td>2 3 5 7 8 9</td></tr>
          <tr><td>2</td><td>0 1 1 3 4 5 6 8 9 9 9 9</td></tr>
          <tr><td>3</td><td>0 2 2 3 4 4 5 6 7 8 9 9 9 9 9 9 9 9</td></tr>
          <tr><td>4</td><td>1 2 5 8</td></tr>
        </table>`,
      partsHtml: [
        '(a) Complete the grouped table for intervals $1.0-1.9$, $2.0-2.9$, $3.0-3.9$, $4.0-4.9$ (Class Marks & Frequencies). (2 marks)',
        '(b) Write down (i) the total number of parcels, and (ii) the class boundaries of the class interval with the lowest frequency. (2 marks)',
        '(c) Construct a frequency polygon to present the above data (shown in solution). (3 marks)'
      ],
      strategyHint: 'In (b)(ii), include units (<code>kg</code>) to avoid <code>u-1</code>! In (c), do not forget the two zero-frequency endpoints at $0.45\\text{ kg}$ and $5.45\\text{ kg}$, plus the chart title and axis labels.',
      markingScheme: [
        { work: '(a) Class marks: $1.45, 2.45, 3.45, 4.45$; Frequencies: $6, 12, 18, 4$', mark: '1A per column' },
        { work: '(b)(i) $40$', mark: '1A' },
        { work: '(b)(ii) $3.95\\text{ kg} - 4.95\\text{ kg}$', mark: '1A (u-1 missing units)' },
        { work: '(c) Plot $(0.45,0), (1.45,6), (2.45,12), (3.45,18), (4.45,4), (5.45,0)$, join with straight lines, add title & axis labels.', mark: '1M (3 pts) + 1A (title/axes) + 1A (polygon)' }
      ]
    },
    {
      id: 'ut-ch7-5',
      utLabel: 'UT3 Style • Section B CQ',
      section: 'Section B (CQ)',
      topic: 'Cumulative Frequency Polygons & Comparison Claim',
      difficulty: 'Medium / Hard',
      marks: 10,
      noCalc: true,
      title: 'Cumulative Frequency → Histogram & Percentage Comparison',
      diagramId: 'ut7-cf-compare',
      stemHtml: 'The two cumulative frequency polygons show the commute times of employees in Company A ($N = 80$) and Company B ($N = 70$).',
      partsHtml: [
        '(a) According to Company A\'s graph, read the cumulative frequencies less than $14.5, 19.5, 24.5, 29.5, 34.5\\text{ min}$. (2 marks)',
        '(b) Hence complete the frequency table for intervals $15-19, 20-24, 25-29, 30-34\\text{ min}$ (class boundaries, class marks, frequencies). (3 marks)',
        '(c) State the rules for drawing the histogram of Company A from (b). (3 marks)',
        '(d) Mike claims that a higher percentage of employees at Company A have a commute time of less than $32$ minutes than at Company B. Do you agree? Explain your answer. (2 marks)'
      ],
      strategyHint: 'In (d), read both graphs at $t = 32\\text{ min}$: Company A gives $72$ out of $80$, Company B gives $56$ out of $70$. Convert BOTH to percentages!',
      markingScheme: [
        { work: '(a) CF for $14.5, 19.5, 24.5, 29.5, 34.5$: $0, 12, 36, 64, 80$', mark: '1A + 1A' },
        { work: '(b) Boundaries: $14.5-19.5, 19.5-24.5, 24.5-29.5, 29.5-34.5$; Marks: $17, 22, 27, 32$; Freq: $12, 24, 28, 16$', mark: '1M + 1M + 1A' },
        { work: '(c) Bar heights $12, 24, 28, 16$ touching at boundaries (or centred at class marks $17, 22, 27, 32$), with title & axis labels.', mark: '1M + 1A + 1A' },
        { work: '(d) Company A ($<32\\text{ min}$): $\\dfrac{72}{80} \\times 100\\% = 90\\%$; Company B ($<32\\text{ min}$): $\\dfrac{56}{70} \\times 100\\% = 80\\%$', mark: '1M using both CF polygons' },
        { work: '$\\because 90\\% > 80\\%$, $\\therefore$ the claim is agreed.', mark: '1A f.t.' }
      ]
    }
  ]
});
