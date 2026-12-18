/**
 * S2 Mathematics Interactive Learning Hub
 * Metadata registry & Term 2 roadmap.
 *
 * Each chapter file (data/ch2.js .. data/ch8.js) pushes a chapter object into
 * window.S2_HUB.chapters with schema:
 * {
 *   id: 'ch2',
 *   number: 2,
 *   book: 'Book 2A',
 *   ut: 'UT1',
 *   accent: '#4f46e5',
 *   title: 'Manipulations & Factorization of Polynomials',
 *   subtitle: '...',
 *   summaryCards: [{ id, title, prompt, answerHtml, teacherNote }],
 *   examAlerts: ['...'],
 *   labId: 'lab-ch2',
 *   skills: [{
 *     id, code, title, methodNotes: ['...'],
 *     example: { questionHtml, steps: [{ math, why }] },
 *     checks: [{ id, type: 'mcq'|'input', promptHtml, romanItems?, options?, answer, accept?, hint?, explainHtml }]
 *   }],
 *   utQuestions: [{
 *     id, utLabel, section, topic, difficulty, marks, noCalc: true,
 *     title, stemHtml, partsHtml?, romanItems?, diagramId?, options?, answer?,
 *     strategyHint, markingScheme: [{ work, mark }]
 *   }]
 * }
 */
window.S2_HUB = {
  school: 'HKUGA College',
  curriculum: 'HK S2 Mathematics (Oxford New Century Mathematics 2A / 2B)',
  chapters: [],
  upcoming: [
    { number: '9', title: 'Congruence and Similarity (II)', book: 'Book 2B', ut: 'UT5' },
    { number: '6', title: 'Angles and Parallel Lines', book: 'Book 2A', ut: 'UT5' },
    { number: '10', title: 'Polygons', book: 'Book 2B', ut: 'UT5' },
    { number: '11', title: "Pythagoras' Theorem and Irrational Numbers", book: 'Book 2B', ut: 'UT6' },
    { number: '12', title: 'Introduction to Trigonometry', book: 'Book 2B', ut: 'UT6' },
    { number: '1.2', title: 'Approximations & Errors', book: 'Book 2A', ut: 'UT7' },
    { number: '13', title: 'Mensuration (II)', book: 'Book 2B', ut: 'UT7' }
  ]
};
