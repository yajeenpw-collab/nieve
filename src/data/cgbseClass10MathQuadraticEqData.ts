/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const QUADRATIC_EQ_CHAPTER_ID = 'cgbse-g10-math-c3';

export const QUADRATIC_EQ_STORAGE_KEY_PREFIX = 'nieve_cgbse_g10_math_quadratic_eq_questions_';

export const QUADRATIC_EQ_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c3-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Identifying Quadratic Equations',
    description: 'Check whether given algebraic equations are quadratic equations in one variable.',
  },
  {
    id: 'cgbse-g10-math-c3-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Roots & Factorisation',
    description: 'Verifying roots and solving quadratic equations by factorisation.',
  },
  {
    id: 'cgbse-g10-math-c3-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Completing the Square & Word Problems',
    description: 'Solving quadratic equations by completing the square and related word problems.',
  },
  {
    id: 'cgbse-g10-math-c3-ex4',
    exerciseNumber: 4,
    title: 'Exercise 4: Discriminant & Quadratic Formula',
    description: 'Finding nature of roots using the discriminant and applying the quadratic formula.',
  },
  {
    id: 'cgbse-g10-math-c3-ex5',
    exerciseNumber: 5,
    title: 'Exercise 5: Sum, Product & Forming Equations',
    description: 'Sum and product of roots and forming quadratic equations from given roots.',
  },
];

const QUADRATIC_IDENTIFICATION_OPTIONS = [
  { id: 'opt-a', label: 'A', text: 'Yes — Quadratic equation' },
  { id: 'opt-b', label: 'B', text: 'No — Not a quadratic equation' },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 3 Exercise 1 Textbook Questions (10 questions)
 * Topic: Identifying Quadratic Equations
 */
export const VERIFIED_QUADRATIC_EQ_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  // 1(i)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-1',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: x² + 3x - 2 = 0',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'It is in the standard quadratic form ax² + bx + c = 0 with a = 1 ≠ 0, b = 3, c = -2, and degree 2.',
    steps: [
      { stepNumber: 1, calculation: 'Compare x² + 3x - 2 = 0 with ax² + bx + c = 0' },
      { stepNumber: 2, calculation: 'a = 1 ≠ 0, b = 3, c = -2' },
      { stepNumber: 3, calculation: 'Degree is 2 (whole-number powers of x) ⇒ Yes, quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // 1(ii)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-2',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: x² + 1/x = 1',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-b',
    explanation:
      'Multiplying both sides by x gives x³ + 1 = x ⇒ x³ - x + 1 = 0, which has degree 3 (cubic), so it is not a quadratic equation.',
    steps: [
      { stepNumber: 1, calculation: 'Multiply both sides by x (for x ≠ 0): x³ + 1 = x' },
      { stepNumber: 2, calculation: 'Rearrange: x³ - x + 1 = 0' },
      { stepNumber: 3, calculation: 'Highest power of x is 3 (cubic) ⇒ No, not a quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // 1(iii)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-3',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: 9x² - 100x - 20 = 0',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'It is in the standard form ax² + bx + c = 0 with a = 9 ≠ 0, b = -100, c = -20, and degree 2.',
    steps: [
      { stepNumber: 1, calculation: 'Compare 9x² - 100x - 20 = 0 with ax² + bx + c = 0' },
      { stepNumber: 2, calculation: 'a = 9 ≠ 0, b = -100, c = -20' },
      { stepNumber: 3, calculation: 'Degree is 2 ⇒ Yes, quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // 1(iv)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-4',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: x² - 3√x + 2 = 0',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-b',
    explanation:
      'It contains √x = x^(1/2), which is a fractional exponent rather than a whole-number power of x, so it is not a quadratic equation.',
    steps: [
      { stepNumber: 1, calculation: 'Rewrite √x as x^(1/2): x² - 3x^(1/2) + 2 = 0' },
      { stepNumber: 2, calculation: 'Exponent 1/2 is not a whole number' },
      { stepNumber: 3, calculation: 'Not a polynomial equation ⇒ No, not a quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // 1(v)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-5',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: x - 2/x = -x',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'Multiplying both sides by x gives x² - 2 = -x² ⇒ 2x² - 2 = 0, which has degree 2 with a = 2 ≠ 0, so it is a quadratic equation.',
    steps: [
      { stepNumber: 1, calculation: 'Multiply both sides by x (for x ≠ 0): x² - 2 = -x²' },
      { stepNumber: 2, calculation: 'Bring all terms to one side: 2x² - 2 = 0' },
      { stepNumber: 3, calculation: 'Standard form with a = 2 ≠ 0, b = 0, c = -2 ⇒ Yes, quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // 1(vi)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-6',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '1(vi)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: √5x² - 3x + 1/2 = 0',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'Coefficients can be any real numbers (a = √5 ≠ 0, b = -3, c = 1/2) and the highest power of x is 2, so it is a quadratic equation.',
    steps: [
      { stepNumber: 1, calculation: 'Compare √5x² - 3x + 1/2 = 0 with ax² + bx + c = 0' },
      { stepNumber: 2, calculation: 'Real coefficients: a = √5 ≠ 0, b = -3, c = 1/2' },
      { stepNumber: 3, calculation: 'Highest power of x is 2 (whole number) ⇒ Yes, quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // 1(vii)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-7',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '1(vii)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: x² - 10x = 0',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'It matches ax² + bx + c = 0 with a = 1 ≠ 0, b = -10, c = 0, and degree 2.',
    steps: [
      { stepNumber: 1, calculation: 'Write x² - 10x + 0 = 0 and compare with ax² + bx + c = 0' },
      { stepNumber: 2, calculation: 'a = 1 ≠ 0, b = -10, c = 0' },
      { stepNumber: 3, calculation: 'Degree is 2 ⇒ Yes, quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // 1(viii)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-8',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '1(viii)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: x + y = 10',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-b',
    explanation:
      'It has two variables (x and y) and degree 1 (a linear equation in two variables), so it is not a quadratic equation.',
    steps: [
      { stepNumber: 1, calculation: 'Count variables: two variables (x and y)' },
      { stepNumber: 2, calculation: 'Highest power of any variable is 1 (linear equation)' },
      { stepNumber: 3, calculation: 'Not of degree 2 in one variable ⇒ No, not a quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // 1(ix)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-9',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '1(ix)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: x + 5 = 7',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-b',
    explanation:
      'Its highest power of x is 1 (a linear equation in one variable), so it is not a quadratic equation.',
    steps: [
      { stepNumber: 1, calculation: 'Rearrange: x - 2 = 0' },
      { stepNumber: 2, calculation: 'Highest power of x is 1 (linear, a = 0 for x²)' },
      { stepNumber: 3, calculation: 'Degree is 1, not 2 ⇒ No, not a quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // 1(x)
  {
    id: 'cgbse-g10-math-c3-ex1-q1-10',
    exerciseId: 'cgbse-g10-math-c3-ex1',
    batchNumber: 2,
    questionNumber: 10,
    shortLabel: '1(x)',
    questionType: 'mcq',
    questionText: 'Identify whether the following equation is a quadratic equation: x(x - 8) = 0',
    options: QUADRATIC_IDENTIFICATION_OPTIONS,
    correctOptionId: 'opt-a',
    explanation:
      'Expanding gives x² - 8x = 0, which has degree 2 with a = 1 ≠ 0, so it is a quadratic equation.',
    steps: [
      { stepNumber: 1, calculation: 'Expand the left-hand side: x(x - 8) = x² - 8x' },
      { stepNumber: 2, calculation: 'Rewrite in standard form: x² - 8x + 0 = 0' },
      { stepNumber: 3, calculation: 'Degree is 2 with a = 1 ≠ 0, b = -8, c = 0 ⇒ Yes, quadratic equation' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
