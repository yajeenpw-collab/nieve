/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const ARITHMETIC_PROG_CHAPTER_ID = 'cgbse-g10-math-c4';

export const ARITHMETIC_PROG_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_arithmetic_prog_questions_';

export const ARITHMETIC_PROG_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c4-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: AP Basics & nth Term',
    description:
      'Identifying arithmetic progressions, first term, common difference, nth term, proofs, and word problems.',
  },
  {
    id: 'cgbse-g10-math-c4-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Arithmetic Mean',
    description: 'Finding the arithmetic mean and numbers from arithmetic mean conditions.',
  },
  {
    id: 'cgbse-g10-math-c4-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Sum of n Terms & Word Problems',
    description: 'Finding the sum of the first n terms of an AP and related word problems.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 4 Exercise 1 Textbook Questions (26 items covering Q1–Q22)
 * Topic: AP Basics & nth Term (includes Q1(i)–(v), Q2–Q22, and full proof notes for Q19–Q21)
 * Note: Q2 keeps sequence (e) "16, 18½, 20½, 23" and grades the mathematically exact answer
 *       "(b) and (d)" since differences in (e) are 2½, 2, 2½ (not constant).
 * Note: Q9 uses mathematically exact answer 99 (not 999), because two APs with the same
 *       common difference have a constant term-by-term difference: aₙ - bₙ = a₁ - b₁.
 */
export const VERIFIED_ARITHMETIC_PROG_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c4-ex1-q1-1',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'mcq',
    questionText:
      'Find the first term (a) and common difference (d) of the arithmetic progression: 3/2, 1/2, -1/2, -3/2, ...',
    options: [
      { id: 'opt-a', label: 'A', text: 'a = 3/2, d = -1' },
      { id: 'opt-b', label: 'B', text: 'a = 3/2, d = 1' },
      { id: 'opt-c', label: 'C', text: 'a = 1/2, d = -1' },
      { id: 'opt-d', label: 'D', text: 'a = 3/2, d = -1/2' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'The first term is a = 3/2. Common difference d = 1/2 - 3/2 = -2/2 = -1.',
    steps: [
      { stepNumber: 1, calculation: 'First term: a = 3/2' },
      { stepNumber: 2, calculation: 'Common difference: d = a₂ - a₁ = 1/2 - 3/2 = -1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c4-ex1-q1-2',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'mcq',
    questionText:
      'Find the 4th term of the arithmetic progression when a = -2 and d = -2.',
    options: [
      { id: 'opt-a', label: 'A', text: '-8' },
      { id: 'opt-b', label: 'B', text: '-6' },
      { id: 'opt-c', label: 'C', text: '-10' },
      { id: 'opt-d', label: 'D', text: '4' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'a₄ = a + (4 - 1)d = a + 3d = -2 + 3(-2) = -2 - 6 = -8.',
    steps: [
      { stepNumber: 1, calculation: 'Use aₙ = a + (n - 1)d with n = 4' },
      { stepNumber: 2, calculation: 'a₄ = -2 + 3(-2) = -2 - 6 = -8' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c4-ex1-q1-3',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText: 'Find the 15th term of the arithmetic progression: 7, 13, 19, ...',
    options: [
      { id: 'opt-a', label: 'A', text: '91' },
      { id: 'opt-b', label: 'B', text: '97' },
      { id: 'opt-c', label: 'C', text: '85' },
      { id: 'opt-d', label: 'D', text: '90' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'a = 7, d = 13 - 7 = 6. a₁₅ = 7 + (15 - 1)(6) = 7 + 84 = 91.',
    steps: [
      { stepNumber: 1, calculation: 'Identify a = 7, d = 13 - 7 = 6' },
      { stepNumber: 2, calculation: 'a₁₅ = 7 + 14(6) = 7 + 84 = 91' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c4-ex1-q1-4',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'mcq',
    questionText:
      'Find the nth term (aₙ) of the arithmetic progression when a = 4 and d = -4.',
    options: [
      { id: 'opt-a', label: 'A', text: '8 - 4n' },
      { id: 'opt-b', label: 'B', text: '4 - 4n' },
      { id: 'opt-c', label: 'C', text: '4n - 8' },
      { id: 'opt-d', label: 'D', text: '4n' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'aₙ = a + (n - 1)d = 4 + (n - 1)(-4) = 4 - 4n + 4 = 8 - 4n.',
    steps: [
      { stepNumber: 1, calculation: 'aₙ = 4 + (n - 1)(-4)' },
      { stepNumber: 2, calculation: 'Simplify: 4 - 4n + 4 = 8 - 4n' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(v)
  {
    id: 'cgbse-g10-math-c4-ex1-q1-5',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'mcq',
    questionText: 'Which term of the arithmetic progression 3, 8, 13, 18, ... is 78?',
    options: [
      { id: 'opt-a', label: 'A', text: '16th term' },
      { id: 'opt-b', label: 'B', text: '15th term' },
      { id: 'opt-c', label: 'C', text: '17th term' },
      { id: 'opt-d', label: 'D', text: '18th term' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a = 3, d = 5. Setting aₙ = 78: 3 + (n - 1)(5) = 78 ⇒ 5(n - 1) = 75 ⇒ n - 1 = 15 ⇒ n = 16.',
    steps: [
      { stepNumber: 1, calculation: 'a = 3, d = 8 - 3 = 5, aₙ = 78' },
      { stepNumber: 2, calculation: '3 + (n - 1)(5) = 78 ⇒ 5(n - 1) = 75' },
      { stepNumber: 3, calculation: 'n - 1 = 15 ⇒ n = 16 (16th term)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c4-ex1-q2',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'Which of the following sequences are arithmetic progressions (APs)? (a) a, a², a³, a⁴  (b) √2, √8, √18, √32  (c) 1², 3², 5², 7², 9²  (d) 0, -4, -8, -12  (e) 16, 18½, 20½, 23',
    options: [
      { id: 'opt-a', label: 'A', text: '(b) and (d)' },
      { id: 'opt-b', label: 'B', text: '(b), (d), and (e)' },
      { id: 'opt-c', label: 'C', text: '(a), (b), and (d)' },
      { id: 'opt-d', label: 'D', text: '(c), (d), and (e)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      '(b) simplifies to √2, 2√2, 3√2, 4√2 (constant d = √2). (d) has constant d = -4. Sequence (a) has non-constant differences, (c) simplifies to 1, 9, 25, 49, 81 (differences 8, 16, 24, 32), and (e) has differences 2½, 2, 2½ (not constant), so only (b) and (d) are APs.',
    steps: [
      { stepNumber: 1, calculation: '(b) √2, 2√2, 3√2, 4√2 ⇒ d = √2 (constant, AP)' },
      { stepNumber: 2, calculation: '(d) 0, -4, -8, -12 ⇒ d = -4 (constant, AP)' },
      { stepNumber: 3, calculation: '(e) 18½ - 16 = 2½, 20½ - 18½ = 2, 23 - 20½ = 2½ (not constant)' },
      { stepNumber: 4, calculation: 'Hence only (b) and (d) are APs' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c4-ex1-q3',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '3',
    questionType: 'expression',
    questionText: 'Find the 10th term of the arithmetic progression: 9, 5, 1, -3, ...',
    givenItems: [
      { label: 'AP', value: '9, 5, 1, -3, ...', tone: 'blue' },
      { label: 'Term index', value: 'n = 10', tone: 'indigo' },
    ],
    answerLabel: '10th Term (a₁₀)',
    answerPlaceholder: 'Enter term value',
    expectedAnswer: '-27',
    formulaHeading: 'nth Term Formula: aₙ = a + (n - 1)d',
    solutionWorking: [
      'a = 9, d = 5 - 9 = -4, n = 10',
      'a₁₀ = 9 + (10 - 1)(-4)',
      '    = 9 + 9(-4)',
      '    = 9 - 36 = -27',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 9, d = 5 - 9 = -4' },
      { stepNumber: 2, calculation: 'a₁₀ = 9 + 9(-4) = 9 - 36 = -27' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c4-ex1-q4',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '4',
    questionType: 'expression',
    questionText: 'Find the 40th term of the arithmetic progression: 100, 70, 40, ...',
    givenItems: [
      { label: 'AP', value: '100, 70, 40, ...', tone: 'blue' },
      { label: 'Term index', value: 'n = 40', tone: 'indigo' },
    ],
    answerLabel: '40th Term (a₄₀)',
    answerPlaceholder: 'Enter term value',
    expectedAnswer: '-1070',
    formulaHeading: 'nth Term Formula: aₙ = a + (n - 1)d',
    solutionWorking: [
      'a = 100, d = 70 - 100 = -30, n = 40',
      'a₄₀ = 100 + (40 - 1)(-30)',
      '    = 100 + 39(-30)',
      '    = 100 - 1170 = -1070',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 100, d = 70 - 100 = -30' },
      { stepNumber: 2, calculation: 'a₄₀ = 100 + 39(-30) = 100 - 1170 = -1070' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c4-ex1-q5',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '5',
    questionType: 'expression',
    questionText: 'Find the nth term of the arithmetic progression: 1/9, 4/9, 7/9, ...',
    givenItems: [{ label: 'AP', value: '1/9, 4/9, 7/9, ...', tone: 'blue' }],
    answerLabel: 'nth Term (aₙ)',
    answerPlaceholder: 'Enter expression in n',
    inputHint: 'e.g. fraction expression in n',
    expectedAnswer: '(3n - 2)/9',
    alternateExpectedAnswers: ['(-2 + 3n)/9', 'n/3 - 2/9', '3n/9 - 2/9'],
    formulaHeading: 'nth Term Formula: aₙ = a + (n - 1)d',
    solutionWorking: [
      'a = 1/9, d = 4/9 - 1/9 = 3/9',
      'aₙ = 1/9 + (n - 1)(3/9)',
      '   = (1 + 3n - 3) / 9',
      '   = (3n - 2) / 9',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 1/9, d = 4/9 - 1/9 = 3/9' },
      { stepNumber: 2, calculation: 'aₙ = (1 + 3(n - 1))/9 = (3n - 2)/9' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c4-ex1-q6',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '6',
    questionType: 'expression',
    questionText: 'Find the mth term of the arithmetic progression: 950, 900, 850, ...',
    givenItems: [{ label: 'AP', value: '950, 900, 850, ...', tone: 'blue' }],
    answerLabel: 'mth Term (aₘ)',
    answerPlaceholder: 'Enter expression in m',
    expectedAnswer: '1000 - 50m',
    formulaHeading: 'mth Term Formula: aₘ = a + (m - 1)d',
    solutionWorking: [
      'a = 950, d = 900 - 950 = -50',
      'aₘ = 950 + (m - 1)(-50)',
      '   = 950 - 50m + 50',
      '   = 1000 - 50m',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 950, d = 900 - 950 = -50' },
      { stepNumber: 2, calculation: 'aₘ = 950 - 50m + 50 = 1000 - 50m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c4-ex1-q7',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '7',
    questionType: 'expression',
    questionText: 'Find the number of terms in the finite AP: 8, 15, 22, ..., 218.',
    givenItems: [
      { label: 'AP', value: '8, 15, 22, ..., 218', tone: 'blue' },
      { label: 'Last term', value: '218', tone: 'indigo' },
    ],
    answerLabel: 'Number of Terms (n)',
    answerPlaceholder: 'Enter number of terms',
    expectedAnswer: '31',
    formulaHeading: 'nth Term Formula: aₙ = a + (n - 1)d',
    solutionWorking: [
      'a = 8, d = 15 - 8 = 7, aₙ = 218',
      '8 + (n - 1)(7) = 218',
      '⇒ 7(n - 1) = 210',
      '⇒ n - 1 = 30',
      '⇒ n = 31',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 8, d = 15 - 8 = 7, aₙ = 218' },
      { stepNumber: 2, calculation: '7(n - 1) = 218 - 8 = 210 ⇒ n - 1 = 30' },
      { stepNumber: 3, calculation: 'n = 31 terms' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c4-ex1-q8',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 4,
    questionNumber: 12,
    shortLabel: '8',
    questionType: 'expression',
    questionText: 'Which term of the arithmetic progression 27, 24, 21, ... is 0?',
    givenItems: [
      { label: 'AP', value: '27, 24, 21, ...', tone: 'blue' },
      { label: 'Target term', value: 'aₙ = 0', tone: 'indigo' },
    ],
    answerLabel: 'Term Position (n)',
    answerPlaceholder: 'Enter term position',
    expectedAnswer: '10',
    formulaHeading: 'nth Term Formula: aₙ = a + (n - 1)d',
    solutionWorking: [
      'a = 27, d = 24 - 27 = -3, aₙ = 0',
      '27 + (n - 1)(-3) = 0',
      '⇒ 3(n - 1) = 27',
      '⇒ n - 1 = 9',
      '⇒ n = 10',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Identify a = 27, d = 24 - 27 = -3' },
      { stepNumber: 2, calculation: 'Set 27 + (n - 1)(-3) = 0 ⇒ 3(n - 1) = 27' },
      { stepNumber: 3, calculation: 'n - 1 = 9 ⇒ n = 10 (10th term)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9 — mathematically exact: constant difference aₙ - bₙ = a₁ - b₁ = 99
  {
    id: 'cgbse-g10-math-c4-ex1-q9',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 4,
    questionNumber: 13,
    shortLabel: '9',
    questionType: 'expression',
    questionText:
      'Two arithmetic progressions have the same common difference. If the difference between their 99th terms is 99, what is the difference between their 999th terms?',
    givenItems: [
      { label: 'Common difference', value: 'Same (d)', tone: 'blue' },
      { label: 'a₉₉ - b₉₉', value: '99', tone: 'indigo' },
    ],
    answerLabel: 'Difference (a₉₉₉ - b₉₉₉)',
    answerPlaceholder: 'Enter difference',
    expectedAnswer: '99',
    formulaHeading: 'Difference of Two APs with Same d',
    solutionWorking: [
      'Let first terms be a₁ and b₁, and common difference be d.',
      'aₙ - bₙ = [a₁ + (n - 1)d] - [b₁ + (n - 1)d] = a₁ - b₁ (constant for all n).',
      'Given a₉₉ - b₉₉ = 99 ⇒ a₁ - b₁ = 99.',
      'Therefore, a₉₉₉ - b₉₉₉ = a₁ - b₁ = 99.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'aₙ - bₙ = [a₁ + (n - 1)d] - [b₁ + (n - 1)d] = a₁ - b₁' },
      { stepNumber: 2, calculation: 'The difference is independent of n' },
      { stepNumber: 3, calculation: 'Hence a₉₉₉ - b₉₉₉ = a₉₉ - b₉₉ = 99' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c4-ex1-q10',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 4,
    questionNumber: 14,
    shortLabel: '10',
    questionType: 'expression',
    questionText:
      'In a flower bed, there are 23 rose plants in the first row, 21 in the second, 19 in the third, and so on. There are 5 rose plants in the last row. How many rows are there in the flower bed?',
    givenItems: [
      { label: 'Rows', value: '23, 21, 19, ..., 5', tone: 'blue' },
      { label: 'Last row', value: '5 plants', tone: 'indigo' },
    ],
    answerLabel: 'Number of Rows (n)',
    answerPlaceholder: 'Enter number of rows',
    expectedAnswer: '10',
    formulaHeading: 'nth Term Formula: aₙ = a + (n - 1)d',
    solutionWorking: [
      'a = 23, d = 21 - 23 = -2, aₙ = 5',
      '23 + (n - 1)(-2) = 5',
      '⇒ 2(n - 1) = 18',
      '⇒ n - 1 = 9 ⇒ n = 10 rows',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 23, d = -2, aₙ = 5' },
      { stepNumber: 2, calculation: '23 - 2(n - 1) = 5 ⇒ 2(n - 1) = 18' },
      { stepNumber: 3, calculation: 'n - 1 = 9 ⇒ n = 10 rows' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c4-ex1-q11',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 4,
    questionNumber: 15,
    shortLabel: '11',
    questionType: 'expression',
    questionText:
      'A student saved ₹5 in the first week of a year and then increased weekly savings by ₹1.75 each week (5, 6.75, 8.5, ...). In which week will the weekly saving become ₹20.75?',
    givenItems: [
      { label: 'First week (a)', value: '₹5', tone: 'blue' },
      { label: 'Weekly increase (d)', value: '₹1.75', tone: 'indigo' },
      { label: 'Target (aₙ)', value: '₹20.75', tone: 'emerald' },
    ],
    answerLabel: 'Week Number (n)',
    answerPlaceholder: 'Enter week number',
    expectedAnswer: '10',
    formulaHeading: 'nth Term Formula: aₙ = a + (n - 1)d',
    solutionWorking: [
      'a = 5, d = 1.75, aₙ = 20.75',
      '5 + (n - 1)(1.75) = 20.75',
      '⇒ 1.75(n - 1) = 15.75',
      '⇒ n - 1 = 15.75 / 1.75 = 9',
      '⇒ n = 10 (10th week)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 5, d = 1.75, aₙ = 20.75' },
      { stepNumber: 2, calculation: '1.75(n - 1) = 20.75 - 5 = 15.75' },
      { stepNumber: 3, calculation: 'n - 1 = 9 ⇒ n = 10' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q12
  {
    id: 'cgbse-g10-math-c4-ex1-q12',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 5,
    questionNumber: 16,
    shortLabel: '12',
    questionType: 'dual-input',
    questionText:
      'Is -47 a term of the arithmetic progression 18, 15.5, 13, ...? If yes, enter its term position n.',
    givenItems: [
      { label: 'AP', value: '18, 15.5, 13, ...', tone: 'blue' },
      { label: 'Value to check', value: '-47', tone: 'indigo' },
    ],
    fieldA: { label: 'Is -47 a term? (yes/no)', placeholder: 'Enter yes or no', expected: 'yes' },
    fieldB: { label: 'Term Position (n)', placeholder: 'Enter term position', expected: '27' },
    formulaHeading: 'Membership Check via aₙ = a + (n - 1)d',
    solutionWorking: [
      'a = 18, d = 15.5 - 18 = -2.5',
      'Set aₙ = -47: 18 + (n - 1)(-2.5) = -47',
      '⇒ -2.5(n - 1) = -65',
      '⇒ n - 1 = 65 / 2.5 = 26',
      '⇒ n = 27 (a positive integer).',
      'Verification: Yes, -47 is the 27th term of the AP.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 18, d = 15.5 - 18 = -2.5' },
      { stepNumber: 2, calculation: '18 - 2.5(n - 1) = -47 ⇒ 2.5(n - 1) = 65' },
      { stepNumber: 3, calculation: 'n - 1 = 26 ⇒ n = 27 (positive integer ⇒ Yes, it is a term)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q13
  {
    id: 'cgbse-g10-math-c4-ex1-q13',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 5,
    questionNumber: 17,
    shortLabel: '13',
    questionType: 'expression',
    questionText:
      'In an arithmetic progression, if the 11th term is 38 (a₁₁ = 38) and the 16th term is 73 (a₁₆ = 73), find the 31st term (a₃₁).',
    givenItems: [
      { label: 'a₁₁', value: '38', tone: 'blue' },
      { label: 'a₁₆', value: '73', tone: 'indigo' },
    ],
    answerLabel: '31st Term (a₃₁)',
    answerPlaceholder: 'Enter term value',
    expectedAnswer: '178',
    formulaHeading: 'Solving Simultaneous Equations for a and d',
    solutionWorking: [
      'a + 10d = 38  ...(1)',
      'a + 15d = 73  ...(2)',
      'Subtract (1) from (2): 5d = 35 ⇒ d = 7',
      'Substitute in (1): a + 70 = 38 ⇒ a = -32',
      'a₃₁ = a + 30d = -32 + 30(7) = -32 + 210 = 178',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a + 10d = 38 and a + 15d = 73' },
      { stepNumber: 2, calculation: 'Subtract: 5d = 35 ⇒ d = 7, then a = -32' },
      { stepNumber: 3, calculation: 'a₃₁ = -32 + 30(7) = 178' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q14
  {
    id: 'cgbse-g10-math-c4-ex1-q14',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 5,
    questionNumber: 18,
    shortLabel: '14',
    questionType: 'expression',
    questionText:
      'In an arithmetic progression, if a₁₂ - a₅ = 14 and a₁₂ + a₅ = 36, find the mth term (aₘ).',
    givenItems: [
      { label: 'a₁₂ - a₅', value: '14', tone: 'blue' },
      { label: 'a₁₂ + a₅', value: '36', tone: 'indigo' },
    ],
    answerLabel: 'mth Term (aₘ)',
    answerPlaceholder: 'Enter expression in m',
    expectedAnswer: '2m + 1',
    formulaHeading: 'nth Term Formula: aₘ = a + (m - 1)d',
    solutionWorking: [
      'a₁₂ - a₅ = (a + 11d) - (a + 4d) = 7d = 14 ⇒ d = 2',
      'a₁₂ + a₅ = (a + 11d) + (a + 4d) = 2a + 15d = 36',
      '⇒ 2a + 30 = 36 ⇒ 2a = 6 ⇒ a = 3',
      'aₘ = 3 + (m - 1)(2) = 2m + 1',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '7d = 14 ⇒ d = 2' },
      { stepNumber: 2, calculation: '2a + 15(2) = 36 ⇒ a = 3' },
      { stepNumber: 3, calculation: 'aₘ = 3 + 2(m - 1) = 2m + 1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q15
  {
    id: 'cgbse-g10-math-c4-ex1-q15',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 5,
    questionNumber: 19,
    shortLabel: '15',
    questionType: 'expression',
    questionText:
      'Which term of the arithmetic progression 3, 15, 27, 39, ... will be 132 more than its 54th term?',
    givenItems: [
      { label: 'AP', value: '3, 15, 27, 39, ...', tone: 'blue' },
      { label: 'Condition', value: 'aₙ = a₅₄ + 132', tone: 'indigo' },
    ],
    answerLabel: 'Term Position (n)',
    answerPlaceholder: 'Enter term position',
    expectedAnswer: '65',
    formulaHeading: 'Comparing Terms: aₙ - a₅₄ = (n - 54)d',
    solutionWorking: [
      'a = 3, d = 15 - 3 = 12',
      'aₙ - a₅₄ = 132',
      '⇒ (n - 54)(12) = 132',
      '⇒ n - 54 = 11',
      '⇒ n = 65 (65th term)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 3, d = 12' },
      { stepNumber: 2, calculation: '(n - 54)(12) = 132 ⇒ n - 54 = 11' },
      { stepNumber: 3, calculation: 'n = 65' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q16
  {
    id: 'cgbse-g10-math-c4-ex1-q16',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 6,
    questionNumber: 20,
    shortLabel: '16',
    questionType: 'mcq',
    questionText:
      'The sum of the 4th and 8th terms of an AP is 24 (a₄ + a₈ = 24), and the sum of the 6th and 10th terms is 44 (a₆ + a₁₀ = 44). Find the first three terms of the AP.',
    options: [
      { id: 'opt-a', label: 'A', text: '-13, -8, -3' },
      { id: 'opt-b', label: 'B', text: '-13, -18, -23' },
      { id: 'opt-c', label: 'C', text: '13, 8, 3' },
      { id: 'opt-d', label: 'D', text: '-8, -3, 2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a₄ + a₈ = 2a + 10d = 24 ⇒ a + 5d = 12. a₆ + a₁₀ = 2a + 14d = 44 ⇒ a + 7d = 22. Subtracting gives 2d = 10 ⇒ d = 5 and a = -13. First three terms: -13, -8, -3.',
    steps: [
      { stepNumber: 1, calculation: 'a + 5d = 12 and a + 7d = 22' },
      { stepNumber: 2, calculation: 'Subtract: 2d = 10 ⇒ d = 5, a = -13' },
      { stepNumber: 3, calculation: 'First three terms: -13, -8, -3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q17
  {
    id: 'cgbse-g10-math-c4-ex1-q17',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 6,
    questionNumber: 21,
    shortLabel: '17',
    questionType: 'expression',
    questionText: 'How many 3-digit numbers are divisible by 3?',
    givenItems: [
      { label: 'First 3-digit multiple', value: '102', tone: 'blue' },
      { label: 'Last 3-digit multiple', value: '999', tone: 'indigo' },
    ],
    answerLabel: 'Count of Numbers (n)',
    answerPlaceholder: 'Enter count',
    expectedAnswer: '300',
    formulaHeading: 'nth Term Formula: aₙ = a + (n - 1)d',
    solutionWorking: [
      'AP of 3-digit multiples of 3: 102, 105, 108, ..., 999',
      'a = 102, d = 3, aₙ = 999',
      '102 + (n - 1)(3) = 999',
      '⇒ 3(n - 1) = 897',
      '⇒ n - 1 = 299 ⇒ n = 300',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'AP: 102, 105, ..., 999 (a = 102, d = 3)' },
      { stepNumber: 2, calculation: '3(n - 1) = 999 - 102 = 897 ⇒ n - 1 = 299' },
      { stepNumber: 3, calculation: 'n = 300 numbers' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q18
  {
    id: 'cgbse-g10-math-c4-ex1-q18',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 6,
    questionNumber: 22,
    shortLabel: '18',
    questionType: 'expression',
    questionText:
      'Find the 10th term from the end of the arithmetic progression: 3, 8, 13, ..., 253.',
    givenItems: [
      { label: 'AP', value: '3, 8, 13, ..., 253', tone: 'blue' },
      { label: 'Last term (l)', value: '253', tone: 'indigo' },
    ],
    answerLabel: '10th Term from End',
    answerPlaceholder: 'Enter term value',
    expectedAnswer: '208',
    formulaHeading: 'nth Term from End: l - (n - 1)d',
    solutionWorking: [
      'l = 253, d = 8 - 3 = 5, n = 10',
      '10th term from the end = l - (10 - 1)d',
      '  = 253 - 9(5)',
      '  = 253 - 45 = 208',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Reverse the AP: first term = 253, common difference = -5' },
      { stepNumber: 2, calculation: '10th term = 253 + 9(-5) = 253 - 45 = 208' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q19 — textbook proof note (interactive verification of key deduction step)
  {
    id: 'cgbse-g10-math-c4-ex1-q19',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 6,
    questionNumber: 23,
    shortLabel: '19',
    questionType: 'mcq',
    questionText:
      'Proof Note: If the pth term of an AP is 1/q and the qth term is 1/p (p ≠ q), show that the (pq)th term is 1. Which values of a and d prove this?',
    options: [
      { id: 'opt-a', label: 'A', text: 'a = 1/(pq), d = 1/(pq)' },
      { id: 'opt-b', label: 'B', text: 'a = 1/p, d = 1/q' },
      { id: 'opt-c', label: 'C', text: 'a = 1/(p+q), d = 1/(p+q)' },
      { id: 'opt-d', label: 'D', text: 'a = 0, d = 1/(pq)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Proof: a + (p - 1)d = 1/q and a + (q - 1)d = 1/p. Subtracting gives (p - q)d = 1/q - 1/p = (p - q)/(pq) ⇒ d = 1/(pq). Substituting back gives a = 1/q - (p - 1)/(pq) = 1/(pq). Therefore, a_{pq} = a + (pq - 1)d = 1/(pq) + (pq - 1)/(pq) = pq/(pq) = 1. Hence proved.',
    steps: [
      { stepNumber: 1, calculation: 'Write a + (p - 1)d = 1/q and a + (q - 1)d = 1/p' },
      { stepNumber: 2, calculation: 'Subtract: (p - q)d = (p - q)/(pq) ⇒ d = 1/(pq)' },
      { stepNumber: 3, calculation: 'Substitute d back: a = 1/q - (p - 1)/(pq) = 1/(pq)' },
      { stepNumber: 4, calculation: 'Evaluate a_{pq} = 1/(pq) + (pq - 1)/(pq) = 1 (Hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q20 — textbook proof note
  {
    id: 'cgbse-g10-math-c4-ex1-q20',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 7,
    questionNumber: 24,
    shortLabel: '20',
    questionType: 'mcq',
    questionText:
      'Proof Note: If the pth term of an AP is q and the qth term is p (p ≠ q), show that the (p + q)th term is 0. Which values of a and d prove this?',
    options: [
      { id: 'opt-a', label: 'A', text: 'a = p + q - 1, d = -1' },
      { id: 'opt-b', label: 'B', text: 'a = p + q + 1, d = 1' },
      { id: 'opt-c', label: 'C', text: 'a = p - q, d = -1' },
      { id: 'opt-d', label: 'D', text: 'a = p + q, d = 1' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Proof: a + (p - 1)d = q and a + (q - 1)d = p. Subtracting gives (p - q)d = q - p = -(p - q) ⇒ d = -1. Substituting back gives a = q + p - 1. Therefore, a_{p+q} = (p + q - 1) + (p + q - 1)(-1) = 0. Hence proved.',
    steps: [
      { stepNumber: 1, calculation: 'Write a + (p - 1)d = q and a + (q - 1)d = p' },
      { stepNumber: 2, calculation: 'Subtract: (p - q)d = -(p - q) ⇒ d = -1' },
      { stepNumber: 3, calculation: 'Substitute d = -1: a = p + q - 1' },
      { stepNumber: 4, calculation: 'a_{p+q} = (p + q - 1) + (p + q - 1)(-1) = 0 (Hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q21 — textbook proof note
  {
    id: 'cgbse-g10-math-c4-ex1-q21',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 7,
    questionNumber: 25,
    shortLabel: '21',
    questionType: 'mcq',
    questionText:
      'Proof Note: If the pth, qth, and rth terms of an AP (first term A, common difference d) are a, b, and c respectively, prove that a(q - r) + b(r - p) + c(p - q) = 0. Why do both the A and d terms vanish?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Both (q-r)+(r-p)+(p-q) = 0 and Σ(p-1)(q-r) = 0' },
      { id: 'opt-b', label: 'B', text: 'Because A = 0 and d = 0 for every AP' },
      { id: 'opt-c', label: 'C', text: 'Because p = q = r is assumed' },
      { id: 'opt-d', label: 'D', text: 'Because a + b + c = 0 always' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Proof: Let a = A + (p - 1)d, b = A + (q - 1)d, c = A + (r - 1)d. Substituting into LHS gives A[(q - r) + (r - p) + (p - q)] + d[(p - 1)(q - r) + (q - 1)(r - p) + (r - 1)(p - q)]. The first bracket cancels cyclically to 0, and expanding the second gives (pq - pr + qr - qp + rp - rq) - (q - r + r - p + p - q) = 0 - 0 = 0. Hence proved.',
    steps: [
      { stepNumber: 1, calculation: 'Set a = A + (p - 1)d, b = A + (q - 1)d, c = A + (r - 1)d' },
      { stepNumber: 2, calculation: 'Group coefficients of A and d in a(q - r) + b(r - p) + c(p - q)' },
      { stepNumber: 3, calculation: 'Coefficient of A: (q - r) + (r - p) + (p - q) = 0' },
      { stepNumber: 4, calculation: 'Coefficient of d: Σ(p - 1)(q - r) = 0 ⇒ LHS = 0 (Hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q22
  {
    id: 'cgbse-g10-math-c4-ex1-q22',
    exerciseId: 'cgbse-g10-math-c4-ex1',
    batchNumber: 7,
    questionNumber: 26,
    shortLabel: '22',
    questionType: 'expression',
    questionText:
      'For what value of n are the nth terms of the two APs 63, 65, 67, ... and 3, 10, 17, ... equal?',
    givenItems: [
      { label: 'AP 1', value: '63, 65, 67, ...', tone: 'blue' },
      { label: 'AP 2', value: '3, 10, 17, ...', tone: 'indigo' },
    ],
    answerLabel: 'Value of n',
    answerPlaceholder: 'Enter value of n',
    expectedAnswer: '13',
    formulaHeading: 'Equating nth Terms: a₁ + (n - 1)d₁ = a₂ + (n - 1)d₂',
    solutionWorking: [
      'AP 1: a₁ = 63, d₁ = 2 ⇒ 63 + (n - 1)(2)',
      'AP 2: a₂ = 3, d₂ = 7 ⇒ 3 + (n - 1)(7)',
      '63 + 2(n - 1) = 3 + 7(n - 1)',
      '⇒ 60 = 5(n - 1)',
      '⇒ n - 1 = 12 ⇒ n = 13',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '63 + 2(n - 1) = 3 + 7(n - 1)' },
      { stepNumber: 2, calculation: 'Simplify: 60 = 5(n - 1) ⇒ n - 1 = 12' },
      { stepNumber: 3, calculation: 'n = 13 (both 13th terms equal 87)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 4 Exercise 2 Textbook Questions (8 questions)
 * Topic: Arithmetic Mean (compact stepper labels 1–8)
 * Note: Q7 is stored as an MCQ verifying the key proof deduction step (full proof in explanation/steps)
 *       so Pass 1–4 UI shells remain unchanged.
 * Note: Q8 solves A₅ : A_{n-1} = 5 : 4 between 7 and 49 with d = 42/(n + 1), yielding exact
 *       algebraic solution n = 149/31 (not a positive integer — disclosed transparently).
 */
export const VERIFIED_ARITHMETIC_PROG_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1 (AM-1)
  {
    id: 'cgbse-g10-math-c4-ex2-am-1',
    exerciseId: 'cgbse-g10-math-c4-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'expression',
    questionText: 'Find the arithmetic mean (AM) of 1/2 and -1/2.',
    givenItems: [
      { label: 'a', value: '1/2', tone: 'blue' },
      { label: 'b', value: '-1/2', tone: 'indigo' },
    ],
    answerLabel: 'Arithmetic Mean',
    answerPlaceholder: 'Enter arithmetic mean',
    expectedAnswer: '0',
    formulaHeading: 'Arithmetic Mean: AM = (a + b) / 2',
    solutionWorking: [
      'AM = (1/2 + (-1/2)) / 2',
      '   = 0 / 2 = 0',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Sum: 1/2 + (-1/2) = 0' },
      { stepNumber: 2, calculation: 'AM = 0 / 2 = 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2 (AM-2)
  {
    id: 'cgbse-g10-math-c4-ex2-am-2',
    exerciseId: 'cgbse-g10-math-c4-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText: 'Find the arithmetic mean (AM) of (x² + 3xy) and (y² - 3xy).',
    options: [
      { id: 'opt-a', label: 'A', text: '(x² + y²)/2' },
      { id: 'opt-b', label: 'B', text: 'x² + y²' },
      { id: 'opt-c', label: 'C', text: '(x² + y² + 6xy)/2' },
      { id: 'opt-d', label: 'D', text: '(x² - y²)/2' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'AM = [(x² + 3xy) + (y² - 3xy)] / 2 = (x² + y²) / 2.',
    steps: [
      { stepNumber: 1, calculation: 'Sum: (x² + 3xy) + (y² - 3xy) = x² + y²' },
      { stepNumber: 2, calculation: 'Divide by 2: AM = (x² + y²)/2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3 (AM-3)
  {
    id: 'cgbse-g10-math-c4-ex2-am-3',
    exerciseId: 'cgbse-g10-math-c4-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Find two numbers whose arithmetic mean is 7 and whose product is 45.',
    givenItems: [
      { label: 'Arithmetic Mean', value: '7', tone: 'blue' },
      { label: 'Product', value: '45', tone: 'indigo' },
    ],
    fieldA: { label: 'Number 1', placeholder: 'Enter first number', expected: '9' },
    fieldB: { label: 'Number 2', placeholder: 'Enter second number', expected: '5' },
    formulaHeading: 'AM = (a + b)/2 and Product = ab',
    solutionWorking: [
      '(a + b)/2 = 7 ⇒ a + b = 14 ⇒ b = 14 - a',
      'ab = 45 ⇒ a(14 - a) = 45 ⇒ a² - 14a + 45 = 0',
      '⇒ (a - 9)(a - 5) = 0',
      'The two numbers are 9 and 5.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Sum: a + b = 2 × 7 = 14' },
      { stepNumber: 2, calculation: 'a(14 - a) = 45 ⇒ a² - 14a + 45 = 0' },
      { stepNumber: 3, calculation: 'Factorise: (a - 9)(a - 5) = 0 ⇒ 9 and 5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4 (AM-4)
  {
    id: 'cgbse-g10-math-c4-ex2-am-4',
    exerciseId: 'cgbse-g10-math-c4-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'Find two numbers whose arithmetic mean is 6 and the sum of whose squares is 90.',
    options: [
      { id: 'opt-a', label: 'A', text: '3 and 9' },
      { id: 'opt-b', label: 'B', text: '4 and 8' },
      { id: 'opt-c', label: 'C', text: '2 and 10' },
      { id: 'opt-d', label: 'D', text: '5 and 7' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      '(a + b)/2 = 6 ⇒ a + b = 12 ⇒ b = 12 - a. Substituting in a² + b² = 90 gives a² + (12 - a)² = 90 ⇒ 2a² - 24a + 54 = 0 ⇒ a² - 12a + 27 = 0 ⇒ (a - 3)(a - 9) = 0 ⇒ 3 and 9.',
    steps: [
      { stepNumber: 1, calculation: 'a + b = 2 × 6 = 12 ⇒ b = 12 - a' },
      { stepNumber: 2, calculation: 'a² + (12 - a)² = 90 ⇒ a² - 12a + 27 = 0' },
      { stepNumber: 3, calculation: 'Factorise: (a - 3)(a - 9) = 0 ⇒ 3 and 9' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c4-ex2-am-5',
    exerciseId: 'cgbse-g10-math-c4-ex2',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText: 'Insert 6 arithmetic means between -4 and 10.',
    options: [
      { id: 'opt-a', label: 'A', text: '-2, 0, 2, 4, 6, 8' },
      { id: 'opt-b', label: 'B', text: '-3, -1, 1, 3, 5, 7' },
      { id: 'opt-c', label: 'C', text: '-2, 1, 3, 5, 7, 9' },
      { id: 'opt-d', label: 'D', text: '0, 2, 4, 6, 8, 10' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Total terms = 6 + 2 = 8 with a = -4 and a₈ = 10. Thus 10 = -4 + 7d ⇒ 7d = 14 ⇒ d = 2. The 6 arithmetic means are -2, 0, 2, 4, 6, 8.',
    steps: [
      { stepNumber: 1, calculation: 'Set a = -4, b = 10, k = 6 ⇒ d = (10 - (-4)) / (6 + 1) = 14 / 7 = 2' },
      { stepNumber: 2, calculation: 'Add d = 2 successively from -4: -2, 0, 2, 4, 6, 8' },
      { stepNumber: 3, calculation: 'Check last term: 8 + 2 = 10' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c4-ex2-am-6',
    exerciseId: 'cgbse-g10-math-c4-ex2',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'mcq',
    questionText: 'Insert 5 arithmetic means between 11 and -7.',
    options: [
      { id: 'opt-a', label: 'A', text: '8, 5, 2, -1, -4' },
      { id: 'opt-b', label: 'B', text: '7, 4, 1, -2, -5' },
      { id: 'opt-c', label: 'C', text: '8, 4, 0, -3, -6' },
      { id: 'opt-d', label: 'D', text: '9, 6, 3, 0, -3' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Total terms = 5 + 2 = 7 with a = 11 and a₇ = -7. Thus -7 = 11 + 6d ⇒ 6d = -18 ⇒ d = -3. The 5 arithmetic means are 8, 5, 2, -1, -4.',
    steps: [
      { stepNumber: 1, calculation: 'Set a = 11, b = -7, k = 5 ⇒ d = (-7 - 11) / (5 + 1) = -18 / 6 = -3' },
      { stepNumber: 2, calculation: 'Add d = -3 successively from 11: 8, 5, 2, -1, -4' },
      { stepNumber: 3, calculation: 'Check last term: -4 + (-3) = -7' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7 — textbook proof note (interactive verification of key deduction step)
  {
    id: 'cgbse-g10-math-c4-ex2-am-7',
    exerciseId: 'cgbse-g10-math-c4-ex2',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'mcq',
    questionText:
      'Proof Note: If the arithmetic mean of the pth and qth terms of an AP equals the arithmetic mean of the rth and sth terms (d ≠ 0), prove that p + q = r + s. Which simplified equation proves this?',
    options: [
      { id: 'opt-a', label: 'A', text: '2a + (p + q - 2)d = 2a + (r + s - 2)d' },
      { id: 'opt-b', label: 'B', text: 'a + (p + q)d = a + (r + s)d' },
      { id: 'opt-c', label: 'C', text: '2a + (pq - 1)d = 2a + (rs - 1)d' },
      { id: 'opt-d', label: 'D', text: '(p - q)d = (r - s)d' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Proof: (a_p + a_q)/2 = (a_r + a_s)/2 ⇒ a_p + a_q = a_r + a_s. Substituting a_k = a + (k - 1)d gives 2a + (p + q - 2)d = 2a + (r + s - 2)d. Subtracting 2a and dividing by d (d ≠ 0) yields p + q - 2 = r + s - 2 ⇒ p + q = r + s. Hence proved.',
    steps: [
      { stepNumber: 1, calculation: 'Set (a_p + a_q)/2 = (a_r + a_s)/2 ⇒ a_p + a_q = a_r + a_s' },
      { stepNumber: 2, calculation: 'Substitute nth term: 2a + (p + q - 2)d = 2a + (r + s - 2)d' },
      { stepNumber: 3, calculation: 'Subtract 2a and divide by d (d ≠ 0): p + q - 2 = r + s - 2' },
      { stepNumber: 4, calculation: 'Add 2 to both sides: p + q = r + s (Hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8 — exact algebraic solution of A₅ : A_{n-1} = 5 : 4 with d = 42/(n + 1)
  {
    id: 'cgbse-g10-math-c4-ex2-am-8',
    exerciseId: 'cgbse-g10-math-c4-ex2',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '8',
    questionType: 'expression',
    questionText:
      'If n arithmetic means are inserted between 7 and 49 such that A₅ : Aₙ₋₁ = 5 : 4 (with common difference d = 42/(n + 1)), solve the ratio equation for the exact algebraic value of n.',
    givenItems: [
      { label: 'Range', value: '7 to 49', tone: 'blue' },
      { label: 'Common difference (d)', value: '42 / (n + 1)', tone: 'indigo' },
      { label: 'Ratio', value: 'A₅ : Aₙ₋₁ = 5 : 4', tone: 'emerald' },
    ],
    answerLabel: 'Exact Value of n',
    answerPlaceholder: 'Enter fraction value of n',
    inputHint: 'e.g. improper fraction from solving the ratio',
    expectedAnswer: '149/31',
    formulaHeading: 'kth AM: Aₖ = a + kd with d = (b - a)/(n + 1)',
    solutionWorking: [
      'a = 7, b = 49, total terms = n + 2 ⇒ d = (49 - 7)/(n + 1) = 42/(n + 1)',
      'A₅ = 7 + 5d = 7 + 210/(n + 1) = 7(n + 31)/(n + 1)',
      'Aₙ₋₁ = 7 + (n - 1)d = 7 + 42(n - 1)/(n + 1) = 7(7n - 5)/(n + 1)',
      'Setting A₅ / Aₙ₋₁ = 5 / 4 ⇒ (n + 31)/(7n - 5) = 5/4',
      '⇒ 4(n + 31) = 5(7n - 5) ⇒ 4n + 124 = 35n - 25',
      '⇒ 31n = 149 ⇒ n = 149/31 (note: not a positive integer; no integer n satisfies A₅ : Aₙ₋₁ = 5 : 4 between 7 and 49 since d > 0).',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'd = (49 - 7)/(n + 1) = 42/(n + 1)' },
      { stepNumber: 2, calculation: 'A₅ = 7(n + 31)/(n + 1) and Aₙ₋₁ = 7(7n - 5)/(n + 1)' },
      { stepNumber: 3, calculation: '(n + 31)/(7n - 5) = 5/4 ⇒ 4n + 124 = 35n - 25 ⇒ 31n = 149' },
      { stepNumber: 4, calculation: 'n = 149/31 (exact algebraic root; not a positive integer)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 4 Exercise 3 Textbook Questions (25 items covering Q1(i)–(vi) and Q2–Q20)
 * Topic: Sum of n Terms & Word Problems (includes full textbook proof notes for Q13–Q15)
 * Note: Q13–Q15 are stored as MCQs verifying the key proof deduction step with complete step-by-step
 *       proofs in explanation/steps so Pass 1–4 UI shells remain unchanged.
 */
export const VERIFIED_ARITHMETIC_PROG_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c4-ex3-q1-1',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'expression',
    questionText: 'Find the sum of the first 16 terms of the arithmetic progression: 9, 12, 15, ...',
    givenItems: [
      { label: 'AP', value: '9, 12, 15, ...', tone: 'blue' },
      { label: 'Number of terms (n)', value: '16', tone: 'indigo' },
    ],
    answerLabel: 'Sum (S₁₆)',
    answerPlaceholder: 'Enter sum',
    expectedAnswer: '504',
    formulaHeading: 'Sum Formula: Sₙ = (n/2)[2a + (n - 1)d]',
    solutionWorking: [
      'a = 9, d = 12 - 9 = 3, n = 16',
      'S₁₆ = (16/2)[2(9) + (16 - 1)(3)]',
      '    = 8[18 + 45] = 8 × 63 = 504',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Identify a = 9, d = 3, n = 16' },
      { stepNumber: 2, calculation: 'S₁₆ = 8[18 + 15(3)] = 8 × 63 = 504' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c4-ex3-q1-2',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'expression',
    questionText: 'Find the sum of the first 22 terms of the arithmetic progression: 8, 3, -2, ...',
    givenItems: [
      { label: 'AP', value: '8, 3, -2, ...', tone: 'blue' },
      { label: 'Number of terms (n)', value: '22', tone: 'indigo' },
    ],
    answerLabel: 'Sum (S₂₂)',
    answerPlaceholder: 'Enter sum',
    expectedAnswer: '-979',
    formulaHeading: 'Sum Formula: Sₙ = (n/2)[2a + (n - 1)d]',
    solutionWorking: [
      'a = 8, d = 3 - 8 = -5, n = 22',
      'S₂₂ = (22/2)[2(8) + (22 - 1)(-5)]',
      '    = 11[16 - 105] = 11 × (-89) = -979',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Identify a = 8, d = -5, n = 22' },
      { stepNumber: 2, calculation: 'S₂₂ = 11[16 + 21(-5)] = 11(-89) = -979' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c4-ex3-q1-3',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'expression',
    questionText:
      'Find the sum of the first 100 terms of the arithmetic progression: 0.6, 1.7, 2.8, ...',
    givenItems: [
      { label: 'AP', value: '0.6, 1.7, 2.8, ...', tone: 'blue' },
      { label: 'Number of terms (n)', value: '100', tone: 'indigo' },
    ],
    answerLabel: 'Sum (S₁₀₀)',
    answerPlaceholder: 'Enter sum',
    expectedAnswer: '5505',
    formulaHeading: 'Sum Formula: Sₙ = (n/2)[2a + (n - 1)d]',
    solutionWorking: [
      'a = 0.6, d = 1.7 - 0.6 = 1.1, n = 100',
      'S₁₀₀ = (100/2)[2(0.6) + 99(1.1)]',
      '     = 50[1.2 + 108.9] = 50 × 110.1 = 5505',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Identify a = 0.6, d = 1.1, n = 100' },
      { stepNumber: 2, calculation: 'S₁₀₀ = 50[1.2 + 108.9] = 50 × 110.1 = 5505' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c4-ex3-q1-4',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'expression',
    questionText:
      'Find the sum of the first 11 terms of the arithmetic progression: 1/15, 1/12, 1/10, ...',
    givenItems: [
      { label: 'AP', value: '1/15, 1/12, 1/10, ...', tone: 'blue' },
      { label: 'Number of terms (n)', value: '11', tone: 'indigo' },
    ],
    answerLabel: 'Sum (S₁₁)',
    answerPlaceholder: 'Enter fraction',
    expectedAnswer: '33/20',
    formulaHeading: 'Sum Formula: Sₙ = (n/2)[2a + (n - 1)d]',
    solutionWorking: [
      'a = 1/15, d = 1/12 - 1/15 = (5 - 4)/60 = 1/60, n = 11',
      'S₁₁ = (11/2)[2/15 + 10(1/60)]',
      '    = (11/2)[8/60 + 10/60] = (11/2)(18/60)',
      '    = (11/2)(3/10) = 33/20',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 1/15, d = 1/12 - 1/15 = 1/60' },
      { stepNumber: 2, calculation: 'S₁₁ = (11/2)[2/15 + 1/6] = (11/2)(3/10) = 33/20' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(v)
  {
    id: 'cgbse-g10-math-c4-ex3-q1-5',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'mcq',
    questionText:
      'Find the sum of the first 20 terms of the arithmetic progression: (n² + 1)/n, n, (n² - 1)/n, ...',
    options: [
      { id: 'opt-a', label: 'A', text: '10(2n² - 17)/n' },
      { id: 'opt-b', label: 'B', text: '10(2n² + 17)/n' },
      { id: 'opt-c', label: 'C', text: '20(2n² - 17)/n' },
      { id: 'opt-d', label: 'D', text: '10(n² - 19)/n' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a = (n² + 1)/n = n + 1/n and d = n - (n + 1/n) = -1/n. So S₂₀ = 10[2(n + 1/n) + 19(-1/n)] = 10[2n - 17/n] = 10(2n² - 17)/n.',
    steps: [
      { stepNumber: 1, calculation: 'a = n + 1/n, d = -1/n, number of terms = 20' },
      { stepNumber: 2, calculation: 'S₂₀ = 10[2n + 2/n - 19/n] = 10[2n - 17/n]' },
      { stepNumber: 3, calculation: 'Combine over n: S₂₀ = 10(2n² - 17)/n' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(vi)
  {
    id: 'cgbse-g10-math-c4-ex3-q1-6',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 1,
    questionNumber: 6,
    shortLabel: '1(vi)',
    questionType: 'mcq',
    questionText:
      'Find the sum of the first n terms of the arithmetic progression: (1 - 1/n), (1 - 2/n), (1 - 3/n), ...',
    options: [
      { id: 'opt-a', label: 'A', text: '(n - 1)/2' },
      { id: 'opt-b', label: 'B', text: '(n + 1)/2' },
      { id: 'opt-c', label: 'C', text: 'n(n - 1)/2' },
      { id: 'opt-d', label: 'D', text: '(n - 2)/2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a = 1 - 1/n, d = -1/n. Sₙ = (n/2)[2(1 - 1/n) + (n - 1)(-1/n)] = (n/2)[2 - (n + 1)/n] = (n/2)[(n - 1)/n] = (n - 1)/2.',
    steps: [
      { stepNumber: 1, calculation: 'a = 1 - 1/n, d = -1/n' },
      { stepNumber: 2, calculation: 'Sₙ = (n/2)[2 - 2/n - (n - 1)/n] = (n/2)[2 - (n + 1)/n]' },
      { stepNumber: 3, calculation: 'Simplify: Sₙ = (n/2)[(n - 1)/n] = (n - 1)/2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c4-ex3-q2',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '2',
    questionType: 'expression',
    questionText:
      'How many terms of the arithmetic progression 7, 10.5, 14, ... must be taken so that their sum is 1046.5?',
    givenItems: [
      { label: 'AP', value: '7, 10.5, 14, ...', tone: 'blue' },
      { label: 'Target sum (Sₙ)', value: '1046.5', tone: 'indigo' },
    ],
    answerLabel: 'Number of Terms (n)',
    answerPlaceholder: 'Enter number of terms',
    expectedAnswer: '23',
    formulaHeading: 'Sum Formula: Sₙ = (n/2)[2a + (n - 1)d]',
    solutionWorking: [
      'a = 7, d = 3.5, Sₙ = 1046.5',
      '(n/2)[14 + 3.5(n - 1)] = 1046.5',
      '⇒ n(3.5n + 10.5) = 2093',
      '⇒ n(n + 3) = 598 ⇒ n² + 3n - 598 = 0',
      '⇒ (n - 23)(n + 26) = 0 ⇒ n = 23 (rejecting -26)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 7, d = 3.5 ⇒ n(3.5n + 10.5) = 2093' },
      { stepNumber: 2, calculation: 'Divide by 3.5: n² + 3n - 598 = 0' },
      { stepNumber: 3, calculation: 'Factorise: (n - 23)(n + 26) = 0 ⇒ n = 23' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c4-ex3-q3',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'How many terms of the arithmetic progression 24, 21, 18, ... must be taken so that their sum is 78?',
    options: [
      { id: 'opt-a', label: 'A', text: '4 or 13' },
      { id: 'opt-b', label: 'B', text: '4 only' },
      { id: 'opt-c', label: 'C', text: '13 only' },
      { id: 'opt-d', label: 'D', text: '6 or 12' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a = 24, d = -3. (n/2)[48 - 3(n - 1)] = 78 ⇒ n² - 17n + 52 = 0 ⇒ (n - 4)(n - 13) = 0. Both n = 4 and n = 13 are valid positive integers because terms 5 through 13 sum to 0.',
    steps: [
      { stepNumber: 1, calculation: 'n(51 - 3n) = 156 ⇒ n² - 17n + 52 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (n - 4)(n - 13) = 0' },
      { stepNumber: 3, calculation: 'Both n = 4 and n = 13 give Sₙ = 78' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c4-ex3-q4',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '4',
    questionType: 'dual-input',
    questionText:
      'In an arithmetic progression, if the first term a = 1, the last term l = 11, and the sum S = 36, find n and the common difference d.',
    givenItems: [
      { label: 'First term (a)', value: '1', tone: 'blue' },
      { label: 'Last term (l)', value: '11', tone: 'indigo' },
      { label: 'Sum (S)', value: '36', tone: 'emerald' },
    ],
    fieldA: { label: 'Number of Terms (n)', placeholder: 'Enter n', expected: '6' },
    fieldB: { label: 'Common Difference (d)', placeholder: 'Enter d', expected: '2' },
    formulaHeading: 'S = (n/2)(a + l) and l = a + (n - 1)d',
    solutionWorking: [
      '36 = (n/2)(1 + 11) = 6n ⇒ n = 6',
      'l = a + (n - 1)d ⇒ 11 = 1 + 5d ⇒ 5d = 10 ⇒ d = 2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'S = (n/2)(1 + 11) = 36 ⇒ 6n = 36 ⇒ n = 6' },
      { stepNumber: 2, calculation: '11 = 1 + 5d ⇒ d = 2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c4-ex3-q5',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 2,
    questionNumber: 10,
    shortLabel: '5',
    questionType: 'dual-input',
    questionText:
      'The first and last terms of an AP are 17 and 350 respectively. If the common difference is 9, how many terms (n) are there and what is their sum (Sₙ)?',
    givenItems: [
      { label: 'a', value: '17', tone: 'blue' },
      { label: 'l', value: '350', tone: 'indigo' },
      { label: 'd', value: '9', tone: 'emerald' },
    ],
    fieldA: { label: 'Number of Terms (n)', placeholder: 'Enter n', expected: '38' },
    fieldB: { label: 'Sum (S₃₈)', placeholder: 'Enter sum', expected: '6973' },
    formulaHeading: 'l = a + (n - 1)d and Sₙ = (n/2)(a + l)',
    solutionWorking: [
      '350 = 17 + (n - 1)(9) ⇒ 333 = 9(n - 1) ⇒ n - 1 = 37 ⇒ n = 38',
      'S₃₈ = (38/2)(17 + 350) = 19 × 367 = 6973',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '350 - 17 = 9(n - 1) ⇒ n - 1 = 37 ⇒ n = 38' },
      { stepNumber: 2, calculation: 'S₃₈ = 19 × (17 + 350) = 19 × 367 = 6973' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c4-ex3-q6',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '6',
    questionType: 'expression',
    questionText: 'Find the sum of all multiples of 3 between 1 and 100.',
    givenItems: [
      { label: 'First multiple', value: '3', tone: 'blue' },
      { label: 'Last multiple', value: '99', tone: 'indigo' },
    ],
    answerLabel: 'Sum of Multiples',
    answerPlaceholder: 'Enter sum',
    expectedAnswer: '1683',
    formulaHeading: 'Sₙ = (n/2)(a + l)',
    solutionWorking: [
      'AP: 3, 6, 9, ..., 99 (a = 3, d = 3, l = 99)',
      '99 = 3 + (n - 1)(3) ⇒ n = 33',
      'S₃₃ = (33/2)(3 + 99) = 33 × 51 = 1683',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'AP: 3, 6, ..., 99 ⇒ n = 33 terms' },
      { stepNumber: 2, calculation: 'S₃₃ = (33/2)(3 + 99) = 33 × 51 = 1683' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c4-ex3-q7',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '7',
    questionType: 'expression',
    questionText: 'Find the sum of the odd numbers between 0 and 50.',
    givenItems: [{ label: 'AP', value: '1, 3, 5, ..., 49', tone: 'blue' }],
    answerLabel: 'Sum of Odd Numbers',
    answerPlaceholder: 'Enter sum',
    expectedAnswer: '625',
    formulaHeading: 'Sum of First n Odd Numbers = n²',
    solutionWorking: [
      'AP: 1, 3, 5, ..., 49 (a = 1, d = 2, l = 49)',
      '49 = 1 + (n - 1)(2) ⇒ n = 25',
      'S₂₅ = (25/2)(1 + 49) = 25 × 25 = 625',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Count odd numbers from 1 to 49: n = 25' },
      { stepNumber: 2, calculation: 'S₂₅ = (25/2)(1 + 49) = 625' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c4-ex3-q8',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 3,
    questionNumber: 13,
    shortLabel: '8',
    questionType: 'expression',
    questionText:
      'Find the sum of the first 51 terms of an AP whose second and third terms are 14 and 18 respectively.',
    givenItems: [
      { label: 'a₂', value: '14', tone: 'blue' },
      { label: 'a₃', value: '18', tone: 'indigo' },
      { label: 'n', value: '51', tone: 'emerald' },
    ],
    answerLabel: 'Sum (S₅₁)',
    answerPlaceholder: 'Enter sum',
    expectedAnswer: '5610',
    formulaHeading: 'Sₙ = (n/2)[2a + (n - 1)d]',
    solutionWorking: [
      'd = a₃ - a₂ = 18 - 14 = 4',
      'a = a₂ - d = 14 - 4 = 10',
      'S₅₁ = (51/2)[2(10) + 50(4)] = (51/2)(220) = 51 × 110 = 5610',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'd = 18 - 14 = 4, a = 14 - 4 = 10' },
      { stepNumber: 2, calculation: 'S₅₁ = (51/2)[20 + 200] = 51 × 110 = 5610' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c4-ex3-q9',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 3,
    questionNumber: 14,
    shortLabel: '9',
    questionType: 'mcq',
    questionText:
      'If the sum of the first 7 terms of an AP is 49 and that of 17 terms is 289, find the sum of its first n terms (Sₙ).',
    options: [
      { id: 'opt-a', label: 'A', text: 'n²' },
      { id: 'opt-b', label: 'B', text: 'n² + n' },
      { id: 'opt-c', label: 'C', text: '2n²' },
      { id: 'opt-d', label: 'D', text: 'n(n - 1)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'S₇ = 49 ⇒ a + 3d = 7; S₁₇ = 289 ⇒ a + 8d = 17. Subtracting gives 5d = 10 ⇒ d = 2, a = 1. Thus Sₙ = (n/2)[2(1) + (n - 1)(2)] = n².',
    steps: [
      { stepNumber: 1, calculation: 'a + 3d = 7 and a + 8d = 17 ⇒ d = 2, a = 1' },
      { stepNumber: 2, calculation: 'Sₙ = (n/2)[2 + 2n - 2] = n²' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c4-ex3-q10',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 3,
    questionNumber: 15,
    shortLabel: '10',
    questionType: 'mcq',
    questionText:
      'The first, second, and last terms of an AP are a, b, and 2a respectively. Find the sum of all terms of the AP.',
    options: [
      { id: 'opt-a', label: 'A', text: '3ab / (2(b - a))' },
      { id: 'opt-b', label: 'B', text: '3ab / (b - a)' },
      { id: 'opt-c', label: 'C', text: 'ab / (2(b - a))' },
      { id: 'opt-d', label: 'D', text: '3a(b - a) / (2b)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'd = b - a and l = 2a. Setting a + (n - 1)(b - a) = 2a gives n - 1 = a/(b - a) ⇒ n = b/(b - a). Hence Sₙ = (n/2)(a + 2a) = 3ab / (2(b - a)).',
    steps: [
      { stepNumber: 1, calculation: 'd = b - a; solve 2a = a + (n - 1)(b - a) ⇒ n = b/(b - a)' },
      { stepNumber: 2, calculation: 'Sₙ = (n/2)(a + 2a) = 3ab / (2(b - a))' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c4-ex3-q11',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 4,
    questionNumber: 16,
    shortLabel: '11',
    questionType: 'expression',
    questionText:
      'If the sum of the first n terms of an arithmetic progression is Sₙ = n² + 4n, find its 15th term (a₁₅).',
    givenItems: [
      { label: 'Sₙ', value: 'n² + 4n', tone: 'blue' },
      { label: 'Term index', value: 'n = 15', tone: 'indigo' },
    ],
    answerLabel: '15th Term (a₁₅)',
    answerPlaceholder: 'Enter term value',
    expectedAnswer: '33',
    formulaHeading: 'nth Term from Sum: aₙ = Sₙ - Sₙ₋₁',
    solutionWorking: [
      'S₁₅ = 15² + 4(15) = 225 + 60 = 285',
      'S₁₄ = 14² + 4(14) = 196 + 56 = 252',
      'a₁₅ = S₁₅ - S₁₄ = 285 - 252 = 33',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'S₁₅ = 225 + 60 = 285 and S₁₄ = 196 + 56 = 252' },
      { stepNumber: 2, calculation: 'a₁₅ = S₁₅ - S₁₄ = 285 - 252 = 33' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q12
  {
    id: 'cgbse-g10-math-c4-ex3-q12',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 4,
    questionNumber: 17,
    shortLabel: '12',
    questionType: 'expression',
    questionText:
      'Find the sum of the first 24 terms of the sequence whose nth term is given by aₙ = 3 + 2n.',
    givenItems: [
      { label: 'aₙ', value: '3 + 2n', tone: 'blue' },
      { label: 'n', value: '24', tone: 'indigo' },
    ],
    answerLabel: 'Sum (S₂₄)',
    answerPlaceholder: 'Enter sum',
    expectedAnswer: '672',
    formulaHeading: 'Sₙ = (n/2)(a₁ + aₙ)',
    solutionWorking: [
      'a₁ = 3 + 2(1) = 5',
      'a₂₄ = 3 + 2(24) = 51',
      'S₂₄ = (24/2)(5 + 51) = 12 × 56 = 672',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a₁ = 5, a₂₄ = 51' },
      { stepNumber: 2, calculation: 'S₂₄ = 12 × (5 + 51) = 12 × 56 = 672' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q13 — textbook proof note
  {
    id: 'cgbse-g10-math-c4-ex3-q13',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 4,
    questionNumber: 18,
    shortLabel: '13',
    questionType: 'mcq',
    questionText:
      'Proof Note: If the sums of the first p, q, and r terms of an AP (first term A, common difference d) are a, b, and c respectively, prove that (a/p)(q - r) + (b/q)(r - p) + (c/r)(p - q) = 0. What expression replaces a/p?',
    options: [
      { id: 'opt-a', label: 'A', text: 'A + (p - 1)(d/2)' },
      { id: 'opt-b', label: 'B', text: 'A + (p - 1)d' },
      { id: 'opt-c', label: 'C', text: '2A + (p - 1)d' },
      { id: 'opt-d', label: 'D', text: 'A + pd/2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Proof: Since a = (p/2)[2A + (p - 1)d], we get a/p = A + (p - 1)(d/2), and similarly for b/q and c/r. Substituting into LHS gives A[(q - r) + (r - p) + (p - q)] + (d/2)[(p - 1)(q - r) + (q - 1)(r - p) + (r - 1)(p - q)] = A(0) + (d/2)(0) = 0. Hence proved.',
    steps: [
      { stepNumber: 1, calculation: 'Write a/p = A + (p - 1)(d/2), b/q = A + (q - 1)(d/2), c/r = A + (r - 1)(d/2)' },
      { stepNumber: 2, calculation: 'Group coefficients of A and d/2 in LHS' },
      { stepNumber: 3, calculation: 'Both cyclic sums vanish to 0 ⇒ LHS = 0 (Hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q14 — textbook proof card (S₁ + S₃ = 2S₂)
  {
    id: 'cgbse-g10-math-c4-ex3-q14',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 4,
    questionNumber: 19,
    shortLabel: '14',
    questionType: 'mcq',
    questionText:
      'Proof Note: The sums of the first n terms of three APs with first term 1 and common differences 1, 2, and 3 are S₁, S₂, and S₃ respectively. Which identity holds between them?',
    options: [
      { id: 'opt-a', label: 'A', text: 'S₁ + S₃ = 2S₂' },
      { id: 'opt-b', label: 'B', text: 'S₁ + S₂ = S₃' },
      { id: 'opt-c', label: 'C', text: 'S₃ = 3(S₂ - S₁)' },
      { id: 'opt-d', label: 'D', text: 'S₁ + S₃ = S₂' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Proof: S₁ = (n/2)[2 + (n - 1)(1)] = n(n + 1)/2, S₂ = (n/2)[2 + (n - 1)(2)] = n², and S₃ = (n/2)[2 + (n - 1)(3)] = n(3n - 1)/2. Adding S₁ and S₃ gives (n/2)[(n + 1) + (3n - 1)] = (n/2)(4n) = 2n² = 2S₂. Hence proved.',
    steps: [
      { stepNumber: 1, calculation: 'S₁ = n(n + 1)/2, S₂ = n², S₃ = n(3n - 1)/2' },
      { stepNumber: 2, calculation: 'S₁ + S₃ = (n/2)[n + 1 + 3n - 1] = (n/2)(4n) = 2n²' },
      { stepNumber: 3, calculation: 'Since S₂ = n², S₁ + S₃ = 2S₂ (Hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q15 — textbook proof card (S₃ = 3(S₂ - S₁))
  {
    id: 'cgbse-g10-math-c4-ex3-q15',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 4,
    questionNumber: 20,
    shortLabel: '15',
    questionType: 'mcq',
    questionText:
      'Proof Note: If S₁, S₂, and S₃ denote the sums of the first n, 2n, and 3n terms of an arithmetic progression respectively, which relation is always true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'S₃ = 3(S₂ - S₁)' },
      { id: 'opt-b', label: 'B', text: 'S₁ + S₃ = 2S₂' },
      { id: 'opt-c', label: 'C', text: 'S₃ = 2(S₂ - S₁)' },
      { id: 'opt-d', label: 'D', text: 'S₃ = S₂ + S₁' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Proof: S₁ = (n/2)[2a + (n - 1)d], S₂ = (2n/2)[2a + (2n - 1)d], S₃ = (3n/2)[2a + (3n - 1)d]. Then S₂ - S₁ = (n/2)[4a + (4n - 2)d - 2a - (n - 1)d] = (n/2)[2a + (3n - 1)d]. Multiplying by 3 yields 3(S₂ - S₁) = (3n/2)[2a + (3n - 1)d] = S₃. Hence proved.',
    steps: [
      { stepNumber: 1, calculation: 'Write S₁, S₂, S₃ for n, 2n, 3n terms' },
      { stepNumber: 2, calculation: 'S₂ - S₁ = (n/2)[2a + (3n - 1)d]' },
      { stepNumber: 3, calculation: '3(S₂ - S₁) = (3n/2)[2a + (3n - 1)d] = S₃ (Hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q16
  {
    id: 'cgbse-g10-math-c4-ex3-q16',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 5,
    questionNumber: 21,
    shortLabel: '16',
    questionType: 'mcq',
    questionText:
      'A manufacturer of TV sets produces 600 sets in the 3rd year and 700 sets in the 7th year (increasing uniformly by a fixed number each year). Find the production in the 1st year, 9th year, and the total production in the first 7 years.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Year 1: 550, Year 9: 750, First 7 yrs: 4375' },
      { id: 'opt-b', label: 'B', text: 'Year 1: 500, Year 9: 750, First 7 yrs: 4200' },
      { id: 'opt-c', label: 'C', text: 'Year 1: 550, Year 9: 800, First 7 yrs: 4550' },
      { id: 'opt-d', label: 'D', text: 'Year 1: 525, Year 9: 725, First 7 yrs: 4300' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a + 2d = 600 and a + 6d = 700 ⇒ 4d = 100 ⇒ d = 25, a = 550. Year 1 = 550, Year 9 = 550 + 8(25) = 750, and S₇ = (7/2)[2(550) + 6(25)] = (7/2)(1250) = 4375.',
    steps: [
      { stepNumber: 1, calculation: '4d = 700 - 600 = 100 ⇒ d = 25, a = 550 (Year 1)' },
      { stepNumber: 2, calculation: 'Year 9: a₉ = 550 + 8(25) = 750' },
      { stepNumber: 3, calculation: 'First 7 yrs: S₇ = (7/2)(1100 + 150) = 4375' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q17
  {
    id: 'cgbse-g10-math-c4-ex3-q17',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 5,
    questionNumber: 22,
    shortLabel: '17',
    questionType: 'dual-input',
    questionText:
      'A construction contract specifies a delay penalty of ₹200 for the 1st day, ₹250 for the 2nd day, ₹300 for the 3rd day, increasing by ₹50 each day. Find the total penalty for 30 days and the penalty on the 30th day.',
    givenItems: [
      { label: 'Day 1 penalty (a)', value: '₹200', tone: 'blue' },
      { label: 'Daily increase (d)', value: '₹50', tone: 'indigo' },
      { label: 'Days (n)', value: '30', tone: 'emerald' },
    ],
    fieldA: { label: 'Total Penalty (₹)', placeholder: 'Enter total penalty', expected: '27750' },
    fieldB: { label: '30th Day Penalty (₹)', placeholder: 'Enter day 30 penalty', expected: '1650' },
    formulaHeading: 'Sₙ = (n/2)[2a + (n - 1)d] and aₙ = a + (n - 1)d',
    solutionWorking: [
      'a = 200, d = 50, n = 30',
      'a₃₀ = 200 + 29(50) = 200 + 1450 = ₹1650',
      'S₃₀ = (30/2)[200 + 1650] = 15 × 1850 = ₹27750',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '30th day: a₃₀ = 200 + 29(50) = 1650' },
      { stepNumber: 2, calculation: 'Total: S₃₀ = 15(200 + 1650) = 15 × 1850 = 27750' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q18
  {
    id: 'cgbse-g10-math-c4-ex3-q18',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 5,
    questionNumber: 23,
    shortLabel: '18',
    questionType: 'mcq',
    questionText:
      'A sum of ₹700 is used to give 7 cash prizes to students. If each prize is ₹10 less than its preceding prize, find the values of the 7 prizes.',
    options: [
      { id: 'opt-a', label: 'A', text: '130, 120, 110, 100, 90, 80, 70' },
      { id: 'opt-b', label: 'B', text: '160, 140, 120, 100, 80, 60, 40' },
      { id: 'opt-c', label: 'C', text: '140, 130, 120, 110, 100, 90, 80' },
      { id: 'opt-d', label: 'D', text: '125, 115, 105, 95, 85, 75, 65' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'S₇ = 700, n = 7, d = -10. (7/2)[2a + 6(-10)] = 700 ⇒ 2a - 60 = 200 ⇒ a = 130. Prizes are ₹130, ₹120, ₹110, ₹100, ₹90, ₹80, ₹70.',
    steps: [
      { stepNumber: 1, calculation: '(7/2)[2a - 60] = 700 ⇒ 2a = 260 ⇒ a = 130' },
      { stepNumber: 2, calculation: 'Subtract 10 each step: 130, 120, 110, 100, 90, 80, 70' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q19
  {
    id: 'cgbse-g10-math-c4-ex3-q19',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 5,
    questionNumber: 24,
    shortLabel: '19',
    questionType: 'dual-input',
    questionText:
      '200 logs are stacked with 20 logs in the bottom row, 19 in the next row, 18 in the row next to it, and so on. In how many rows are the 200 logs placed, and how many logs are in the top row?',
    givenItems: [
      { label: 'Total logs (Sₙ)', value: '200', tone: 'blue' },
      { label: 'Rows', value: '20, 19, 18, ...', tone: 'indigo' },
    ],
    fieldA: { label: 'Number of Rows (n)', placeholder: 'Enter rows', expected: '16' },
    fieldB: { label: 'Logs in Top Row', placeholder: 'Enter top row logs', expected: '5' },
    formulaHeading: 'Sₙ = (n/2)[2a + (n - 1)d]',
    solutionWorking: [
      'a = 20, d = -1, Sₙ = 200',
      '(n/2)[40 - (n - 1)] = 200 ⇒ n² - 41n + 400 = 0',
      '⇒ (n - 16)(n - 25) = 0 ⇒ n = 16 or n = 25',
      'If n = 25, a₂₅ = 20 - 24 = -4 (impossible). Thus n = 16 rows.',
      'Top row logs: a₁₆ = 20 + 15(-1) = 5.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'n(41 - n) = 400 ⇒ (n - 16)(n - 25) = 0' },
      { stepNumber: 2, calculation: 'Reject n = 25 (gives negative logs); so n = 16 rows' },
      { stepNumber: 3, calculation: 'Top row: a₁₆ = 20 - 15 = 5 logs' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q20
  {
    id: 'cgbse-g10-math-c4-ex3-q20',
    exerciseId: 'cgbse-g10-math-c4-ex3',
    batchNumber: 5,
    questionNumber: 25,
    shortLabel: '20',
    questionType: 'expression',
    questionText:
      'In a potato race, a bucket is at the starting point, 5 m from the first potato, and the remaining potatoes are placed 3 m apart in a straight line (10 potatoes in total). A competitor picks up each potato one by one and returns to drop it in the bucket. Find the total distance run (in metres).',
    givenItems: [
      { label: 'Potatoes (n)', value: '10', tone: 'blue' },
      { label: 'One-way distances', value: '5 m, 8 m, 11 m, ...', tone: 'indigo' },
    ],
    answerLabel: 'Total Distance (m)',
    answerPlaceholder: 'Enter distance in metres',
    expectedAnswer: '370',
    unitSuffix: 'm',
    formulaHeading: 'Total Round-Trip Distance = 2 × S₁₀',
    solutionWorking: [
      'Round-trip AP: 10, 16, 22, ... (a = 10, d = 6, n = 10)',
      'S₁₀ = (10/2)[2(10) + 9(6)]',
      '    = 5[20 + 54] = 5 × 74 = 370 m',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Round-trip distances: 10, 16, 22, ... (a = 10, d = 6)' },
      { stepNumber: 2, calculation: 'S₁₀ = 5[20 + 54] = 5 × 74 = 370 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];


