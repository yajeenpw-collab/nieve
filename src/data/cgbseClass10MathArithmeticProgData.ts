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
    description: 'Identifying arithmetic progressions, first term, common difference, and nth term.',
  },
  {
    id: 'cgbse-g10-math-c4-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Applications of nth Term',
    description: 'Arithmetic mean, inserting terms, and word problems using the nth term formula.',
  },
  {
    id: 'cgbse-g10-math-c4-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Sum of n Terms & Word Problems',
    description: 'Finding the sum of the first n terms of an AP and related word problems.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 4 Exercise 1 Textbook Questions (11 questions)
 * Topic: AP Basics & nth Term
 * Note: Q2 keeps sequence (e) "16, 18½, 20½, 23" and grades the mathematically exact answer
 *       "(b) and (d)" since differences in (e) are 2½, 2, 2½ (not constant).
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
];
