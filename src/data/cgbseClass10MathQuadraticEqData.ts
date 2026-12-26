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

/**
 * Verified CGBSE Class 10 Mathematics Chapter 3 Exercise 2 Textbook Questions (21 questions)
 * Topic: Roots & Factorisation
 */
export const VERIFIED_QUADRATIC_EQ_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c3-ex2-q1-1',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'mcq',
    questionText:
      'Check whether the given values are roots of the quadratic equation: 2x² + x - 6 = 0 for x = 2 and x = -3/2.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Neither x = 2 nor x = -3/2 is a root' },
      { id: 'opt-b', label: 'B', text: 'Only x = 2 is a root' },
      { id: 'opt-c', label: 'C', text: 'Only x = -3/2 is a root' },
      { id: 'opt-d', label: 'D', text: 'Both x = 2 and x = -3/2 are roots' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Put x = 2: 2(4) + 2 - 6 = 4 ≠ 0. Put x = -3/2: 2(9/4) - 3/2 - 6 = 9/2 - 3/2 - 6 = 3 - 6 = -3 ≠ 0. Neither is a root.',
    steps: [
      { stepNumber: 1, calculation: 'Put x = 2: 2(2)² + 2 - 6 = 8 + 2 - 6 = 4 ≠ 0' },
      { stepNumber: 2, calculation: 'Put x = -3/2: 2(9/4) - 3/2 - 6 = 9/2 - 3/2 - 6 = 3 - 6 = -3 ≠ 0' },
      { stepNumber: 3, calculation: 'Neither value satisfies LHS = 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c3-ex2-q1-2',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'mcq',
    questionText:
      'Check whether the given values are roots of the quadratic equation: x² - 4x + 4 = 0 for x = 2 and x = -3.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Only x = 2 is a root' },
      { id: 'opt-b', label: 'B', text: 'Only x = -3 is a root' },
      { id: 'opt-c', label: 'C', text: 'Both x = 2 and x = -3 are roots' },
      { id: 'opt-d', label: 'D', text: 'Neither is a root' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Put x = 2: 4 - 8 + 4 = 0 (LHS = RHS). Put x = -3: 9 + 12 + 4 = 25 ≠ 0. Only x = 2 is a root.',
    steps: [
      { stepNumber: 1, calculation: 'Put x = 2: (2)² - 4(2) + 4 = 4 - 8 + 4 = 0 (LHS = RHS)' },
      { stepNumber: 2, calculation: 'Put x = -3: (-3)² - 4(-3) + 4 = 9 + 12 + 4 = 25 ≠ 0' },
      { stepNumber: 3, calculation: 'Only x = 2 is a root' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c3-ex2-q1-3',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText:
      'Check whether the given values are roots of the quadratic equation: 6x² - 6x - 12 = 0 for x = -3 and x = 4.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Neither x = -3 nor x = 4 is a root' },
      { id: 'opt-b', label: 'B', text: 'Only x = -3 is a root' },
      { id: 'opt-c', label: 'C', text: 'Only x = 4 is a root' },
      { id: 'opt-d', label: 'D', text: 'Both are roots' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Put x = -3: 6(9) + 18 - 12 = 60 ≠ 0. Put x = 4: 6(16) - 24 - 12 = 60 ≠ 0. Neither is a root.',
    steps: [
      { stepNumber: 1, calculation: 'Put x = -3: 6(9) - 6(-3) - 12 = 54 + 18 - 12 = 60 ≠ 0' },
      { stepNumber: 2, calculation: 'Put x = 4: 6(16) - 6(4) - 12 = 96 - 24 - 12 = 60 ≠ 0' },
      { stepNumber: 3, calculation: 'Neither value satisfies LHS = 0' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c3-ex2-q1-4',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'mcq',
    questionText:
      'Check whether the given values are roots of the quadratic equation: 4x² - 9x = 0 for x = 0 and x = 9/4.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Both x = 0 and x = 9/4 are roots' },
      { id: 'opt-b', label: 'B', text: 'Only x = 0 is a root' },
      { id: 'opt-c', label: 'C', text: 'Only x = 9/4 is a root' },
      { id: 'opt-d', label: 'D', text: 'Neither is a root' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Put x = 0: 0 - 0 = 0. Put x = 9/4: 4(81/16) - 9(9/4) = 81/4 - 81/4 = 0. Both are roots.',
    steps: [
      { stepNumber: 1, calculation: 'Put x = 0: 4(0)² - 9(0) = 0 - 0 = 0' },
      { stepNumber: 2, calculation: 'Put x = 9/4: 4(81/16) - 9(9/4) = 81/4 - 81/4 = 0' },
      { stepNumber: 3, calculation: 'Both x = 0 and x = 9/4 are roots' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(v)
  {
    id: 'cgbse-g10-math-c3-ex2-q1-5',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'mcq',
    questionText:
      'Check whether the given values are roots of the quadratic equation: x² - 3√3x + 6 = 0 for x = √3 and x = -2√3.',
    options: [
      { id: 'opt-a', label: 'A', text: 'Only x = √3 is a root' },
      { id: 'opt-b', label: 'B', text: 'Only x = -2√3 is a root' },
      { id: 'opt-c', label: 'C', text: 'Both are roots' },
      { id: 'opt-d', label: 'D', text: 'Neither is a root' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Put x = √3: 3 - 9 + 6 = 0. Put x = -2√3: 12 + 18 + 6 = 36 ≠ 0. Only x = √3 is a root.',
    steps: [
      { stepNumber: 1, calculation: 'Put x = √3: (√3)² - 3√3(√3) + 6 = 3 - 9 + 6 = 0' },
      { stepNumber: 2, calculation: 'Put x = -2√3: (-2√3)² - 3√3(-2√3) + 6 = 12 + 18 + 6 = 36 ≠ 0' },
      { stepNumber: 3, calculation: 'Only x = √3 is a root' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(i)
  {
    id: 'cgbse-g10-math-c3-ex2-q2-1',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '2(i)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText: 'Find the roots of the quadratic equation: (x - 4)(x - 2) = 0',
    givenItems: [{ label: 'Equation', value: '(x - 4)(x - 2) = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '4' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '2' },
    formulaHeading: 'Zero-Product Property',
    solutionWorking: [
      '(x - 4)(x - 2) = 0',
      '⇒ x - 4 = 0  or  x - 2 = 0',
      '⇒ x = 4  or  x = 2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Set each factor equal to zero: x - 4 = 0 or x - 2 = 0' },
      { stepNumber: 2, calculation: 'Solve: x = 4, 2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(ii)
  {
    id: 'cgbse-g10-math-c3-ex2-q2-2',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '2(ii)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText: 'Find the roots of the quadratic equation: (2x + 3)(3x - 7) = 0',
    givenItems: [{ label: 'Equation', value: '(2x + 3)(3x - 7) = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '-3/2' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '7/3' },
    formulaHeading: 'Zero-Product Property',
    solutionWorking: [
      '(2x + 3)(3x - 7) = 0',
      '⇒ 2x + 3 = 0  or  3x - 7 = 0',
      '⇒ 2x = -3  or  3x = 7',
      '⇒ x = -3/2  or  x = 7/3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2x + 3 = 0 ⇒ x = -3/2' },
      { stepNumber: 2, calculation: '3x - 7 = 0 ⇒ x = 7/3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(iii)
  {
    id: 'cgbse-g10-math-c3-ex2-q2-3',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '2(iii)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText: 'Find the roots of the quadratic equation: (x - 7)² = 0',
    givenItems: [{ label: 'Equation', value: '(x - 7)² = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '7' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '7' },
    formulaHeading: 'Zero-Product Property',
    solutionWorking: [
      '(x - 7)² = 0',
      '⇒ (x - 7)(x - 7) = 0',
      '⇒ x - 7 = 0  or  x - 7 = 0',
      '⇒ x = 7, 7 (repeated root)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Rewrite: (x - 7)(x - 7) = 0' },
      { stepNumber: 2, calculation: 'Solve: x = 7, 7' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(iv)
  {
    id: 'cgbse-g10-math-c3-ex2-q2-4',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '2(iv)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText: 'Find the roots of the quadratic equation: (x + 12)² = 0',
    givenItems: [{ label: 'Equation', value: '(x + 12)² = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '-12' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-12' },
    formulaHeading: 'Zero-Product Property',
    solutionWorking: [
      '(x + 12)² = 0',
      '⇒ (x + 12)(x + 12) = 0',
      '⇒ x + 12 = 0  or  x + 12 = 0',
      '⇒ x = -12, -12 (repeated root)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Rewrite: (x + 12)(x + 12) = 0' },
      { stepNumber: 2, calculation: 'Solve: x = -12, -12' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(v)
  {
    id: 'cgbse-g10-math-c3-ex2-q2-5',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 2,
    questionNumber: 10,
    shortLabel: '2(v)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText: 'Find the roots of the quadratic equation: x(x + 1) = 0',
    givenItems: [{ label: 'Equation', value: 'x(x + 1) = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '0' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-1' },
    formulaHeading: 'Zero-Product Property',
    solutionWorking: [
      'x(x + 1) = 0',
      '⇒ x = 0  or  x + 1 = 0',
      '⇒ x = 0, -1',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Set each factor to zero: x = 0 or x + 1 = 0' },
      { stepNumber: 2, calculation: 'Solve: x = 0, -1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c3-ex2-q3',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '3',
    questionType: 'mcq',
    questionText: 'Is √2 a root of the quadratic equation x² + 2x - 4 = 0?',
    options: [
      { id: 'opt-a', label: 'A', text: 'No — √2 is not a root' },
      { id: 'opt-b', label: 'B', text: 'Yes — √2 is a root' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Substitute x = √2: (√2)² + 2(√2) - 4 = 2 + 2√2 - 4 = 2√2 - 2 = 2(√2 - 1) ≠ 0. Hence √2 is not a root.',
    steps: [
      { stepNumber: 1, calculation: 'Substitute x = √2 into LHS: (√2)² + 2(√2) - 4' },
      { stepNumber: 2, calculation: 'Simplify: 2 + 2√2 - 4 = 2√2 - 2 = 2(√2 - 1)' },
      { stepNumber: 3, calculation: 'Since 2(√2 - 1) ≠ 0, √2 is not a root' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(i)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-1',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '4(i)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Find the roots of the following quadratic equation by factorisation: 9x² - 3x - 2 = 0',
    givenItems: [{ label: 'Equation', value: '9x² - 3x - 2 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '2/3' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-1/3' },
    formulaHeading: 'Factorisation (Splitting the Middle Term)',
    solutionWorking: [
      '9x² - 3x - 2 = 0',
      '⇒ 9x² - 6x + 3x - 2 = 0',
      '⇒ 3x(3x - 2) + 1(3x - 2) = 0',
      '⇒ (3x - 2)(3x + 1) = 0',
      '⇒ x = 2/3, -1/3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Split middle term: 9x² - 6x + 3x - 2 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (3x - 2)(3x + 1) = 0' },
      { stepNumber: 3, calculation: 'Solve: x = 2/3, -1/3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(ii)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-2',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 3,
    questionNumber: 13,
    shortLabel: '4(ii)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Find the roots of the following quadratic equation by factorisation: 4x² + 5x = 0',
    givenItems: [{ label: 'Equation', value: '4x² + 5x = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '0' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-5/4' },
    formulaHeading: 'Factorisation (Taking Common Factor)',
    solutionWorking: [
      '4x² + 5x = 0',
      '⇒ x(4x + 5) = 0',
      '⇒ x = 0  or  4x + 5 = 0',
      '⇒ x = 0, -5/4',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Take x common: x(4x + 5) = 0' },
      { stepNumber: 2, calculation: 'Solve: x = 0 or x = -5/4' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(iii)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-3',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 3,
    questionNumber: 14,
    shortLabel: '4(iii)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Find the roots of the following quadratic equation by factorisation: 3x² - 11x + 10 = 0',
    givenItems: [{ label: 'Equation', value: '3x² - 11x + 10 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '2' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '5/3' },
    formulaHeading: 'Factorisation (Splitting the Middle Term)',
    solutionWorking: [
      '3x² - 11x + 10 = 0',
      '⇒ 3x² - 6x - 5x + 10 = 0',
      '⇒ 3x(x - 2) - 5(x - 2) = 0',
      '⇒ (x - 2)(3x - 5) = 0',
      '⇒ x = 2, 5/3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Split middle term: 3x² - 6x - 5x + 10 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (x - 2)(3x - 5) = 0' },
      { stepNumber: 3, calculation: 'Solve: x = 2, 5/3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(iv)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-4',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 3,
    questionNumber: 15,
    shortLabel: '4(iv)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Find the roots of the following quadratic equation by factorisation: 5x² + 3x - 2 = 0',
    givenItems: [{ label: 'Equation', value: '5x² + 3x - 2 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '-1' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '2/5' },
    formulaHeading: 'Factorisation (Splitting the Middle Term)',
    solutionWorking: [
      '5x² + 3x - 2 = 0',
      '⇒ 5x² + 5x - 2x - 2 = 0',
      '⇒ 5x(x + 1) - 2(x + 1) = 0',
      '⇒ (x + 1)(5x - 2) = 0',
      '⇒ x = -1, 2/5',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Split middle term: 5x² + 5x - 2x - 2 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (x + 1)(5x - 2) = 0' },
      { stepNumber: 3, calculation: 'Solve: x = -1, 2/5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(v)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-5',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 4,
    questionNumber: 16,
    shortLabel: '4(v)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Find the roots of the following quadratic equation by factorisation: 6x² + 7x + 2 = 0',
    givenItems: [{ label: 'Equation', value: '6x² + 7x + 2 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '-2/3' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-1/2' },
    formulaHeading: 'Factorisation (Splitting the Middle Term)',
    solutionWorking: [
      '6x² + 7x + 2 = 0',
      '⇒ 6x² + 4x + 3x + 2 = 0',
      '⇒ 2x(3x + 2) + 1(3x + 2) = 0',
      '⇒ (3x + 2)(2x + 1) = 0',
      '⇒ x = -2/3, -1/2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Split middle term: 6x² + 4x + 3x + 2 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (3x + 2)(2x + 1) = 0' },
      { stepNumber: 3, calculation: 'Solve: x = -2/3, -1/2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(vi)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-6',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 4,
    questionNumber: 17,
    shortLabel: '4(vi)',
    questionType: 'mcq',
    questionText:
      'Find the roots of the following quadratic equation by factorisation: 4√3x² + 5x - 2√3 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: 'x = -2/√3, √3/4' },
      { id: 'opt-b', label: 'B', text: 'x = 2/√3, -√3/4' },
      { id: 'opt-c', label: 'C', text: 'x = -√3/2, 4/√3' },
      { id: 'opt-d', label: 'D', text: 'x = -2√3, √3/2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      '4√3x² + 8x - 3x - 2√3 = 0 ⇒ 4x(√3x + 2) - √3(√3x + 2) = 0 ⇒ (√3x + 2)(4x - √3) = 0 ⇒ x = -2/√3, √3/4.',
    steps: [
      { stepNumber: 1, calculation: 'Split middle term: 4√3x² + 8x - 3x - 2√3 = 0' },
      { stepNumber: 2, calculation: 'Group: 4x(√3x + 2) - √3(√3x + 2) = 0' },
      { stepNumber: 3, calculation: 'Factorise: (√3x + 2)(4x - √3) = 0 ⇒ x = -2/√3, √3/4' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(vii)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-7',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 4,
    questionNumber: 18,
    shortLabel: '4(vii)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Find the roots of the following quadratic equation by factorisation: 10x - 1/x = 3',
    givenItems: [{ label: 'Equation', value: '10x - 1/x = 3 (x ≠ 0)', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '1/2' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-1/5' },
    formulaHeading: 'Factorisation (Clearing Denominator)',
    solutionWorking: [
      '10x - 1/x = 3',
      'Multiply both sides by x: 10x² - 1 = 3x',
      '⇒ 10x² - 3x - 1 = 0',
      '⇒ 10x² - 5x + 2x - 1 = 0',
      '⇒ 5x(2x - 1) + 1(2x - 1) = 0',
      '⇒ (2x - 1)(5x + 1) = 0',
      '⇒ x = 1/2, -1/5',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Multiply by x: 10x² - 3x - 1 = 0' },
      { stepNumber: 2, calculation: 'Split middle term: 10x² - 5x + 2x - 1 = 0' },
      { stepNumber: 3, calculation: 'Factorise: (2x - 1)(5x + 1) = 0 ⇒ x = 1/2, -1/5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(viii)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-8',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 4,
    questionNumber: 19,
    shortLabel: '4(viii)',
    questionType: 'mcq',
    questionText:
      'Find the roots of the following quadratic equation by factorisation: x² - 4√2x + 6 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: 'x = 3√2, √2' },
      { id: 'opt-b', label: 'B', text: 'x = -3√2, -√2' },
      { id: 'opt-c', label: 'C', text: 'x = 2√2, 3√2' },
      { id: 'opt-d', label: 'D', text: 'x = 6√2, √2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'x² - 3√2x - √2x + 6 = 0 ⇒ x(x - 3√2) - √2(x - 3√2) = 0 ⇒ (x - 3√2)(x - √2) = 0 ⇒ x = 3√2, √2.',
    steps: [
      { stepNumber: 1, calculation: 'Split middle term: x² - 3√2x - √2x + 6 = 0' },
      { stepNumber: 2, calculation: 'Group: x(x - 3√2) - √2(x - 3√2) = 0' },
      { stepNumber: 3, calculation: 'Factorise: (x - 3√2)(x - √2) = 0 ⇒ x = 3√2, √2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(ix)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-9',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 4,
    questionNumber: 20,
    shortLabel: '4(ix)',
    questionType: 'mcq',
    questionText:
      'Find the roots of the following quadratic equation by factorisation: abx² + (b² - ac)x - bc = 0',
    options: [
      { id: 'opt-a', label: 'A', text: 'x = -b/a, c/b' },
      { id: 'opt-b', label: 'B', text: 'x = b/a, -c/b' },
      { id: 'opt-c', label: 'C', text: 'x = -a/b, b/c' },
      { id: 'opt-d', label: 'D', text: 'x = -b/c, a/b' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'abx² + b²x - acx - bc = 0 ⇒ bx(ax + b) - c(ax + b) = 0 ⇒ (ax + b)(bx - c) = 0 ⇒ x = -b/a, c/b.',
    steps: [
      { stepNumber: 1, calculation: 'Expand middle term: abx² + b²x - acx - bc = 0' },
      { stepNumber: 2, calculation: 'Group: bx(ax + b) - c(ax + b) = 0' },
      { stepNumber: 3, calculation: 'Factorise: (ax + b)(bx - c) = 0 ⇒ x = -b/a, c/b' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(x)
  {
    id: 'cgbse-g10-math-c3-ex2-q4-10',
    exerciseId: 'cgbse-g10-math-c3-ex2',
    batchNumber: 4,
    questionNumber: 21,
    shortLabel: '4(x)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Find the roots of the following quadratic equation by factorisation: (x + 1)/(x - 1) - (x - 1)/(x + 1) = 5/6 (x ≠ 1, -1)',
    givenItems: [
      { label: 'Equation', value: '(x + 1)/(x - 1) - (x - 1)/(x + 1) = 5/6', tone: 'blue' },
      { label: 'Restriction', value: 'x ≠ 1, -1', tone: 'amber' },
    ],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '5' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-1/5' },
    formulaHeading: 'Factorisation (Rational Equation)',
    solutionWorking: [
      '((x + 1)² - (x - 1)²) / (x² - 1) = 5/6',
      '⇒ 4x / (x² - 1) = 5/6',
      '⇒ 24x = 5x² - 5',
      '⇒ 5x² - 24x - 5 = 0',
      '⇒ 5x² - 25x + x - 5 = 0',
      '⇒ (x - 5)(5x + 1) = 0',
      '⇒ x = 5, -1/5',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Combine LHS: ((x + 1)² - (x - 1)²)/(x² - 1) = 4x/(x² - 1) = 5/6' },
      { stepNumber: 2, calculation: 'Cross-multiply: 24x = 5x² - 5 ⇒ 5x² - 24x - 5 = 0' },
      { stepNumber: 3, calculation: 'Factorise: (x - 5)(5x + 1) = 0 ⇒ x = 5, -1/5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

