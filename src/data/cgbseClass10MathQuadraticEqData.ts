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

/**
 * Verified CGBSE Class 10 Mathematics Chapter 3 Exercise 3 Textbook Questions (17 questions)
 * Topic: Completing the Square & Word Problems
 * Note: Includes Q1(i)–(vi), Q2, and Q3–Q12 (exact textbook exercise items).
 */
export const VERIFIED_QUADRATIC_EQ_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c3-ex3-q1-1',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'mcq',
    questionText:
      'Solve the quadratic equation by completing the square: 2x² + x - 4 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: '(-1 + √33)/4, (-1 - √33)/4' },
      { id: 'opt-b', label: 'B', text: '(1 + √33)/4, (1 - √33)/4' },
      { id: 'opt-c', label: 'C', text: '(-1 + √31)/4, (-1 - √31)/4' },
      { id: 'opt-d', label: 'D', text: '(-1 + √33)/2, (-1 - √33)/2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Divide by 2: x² + x/2 = 2. Add (1/4)² = 1/16 to both sides: (x + 1/4)² = 33/16 ⇒ x + 1/4 = ±√33/4 ⇒ x = (-1 + √33)/4, (-1 - √33)/4.',
    steps: [
      { stepNumber: 1, calculation: 'Divide by 2: x² + (1/2)x = 2' },
      { stepNumber: 2, calculation: 'Add (1/4)² = 1/16: (x + 1/4)² = 2 + 1/16 = 33/16' },
      { stepNumber: 3, calculation: 'Take square root: x = (-1 ± √33)/4' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c3-ex3-q1-2',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve the quadratic equation by completing the square: 3x² + 11x + 10 = 0',
    givenItems: [{ label: 'Equation', value: '3x² + 11x + 10 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '-5/3' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-2' },
    formulaHeading: 'Completing the Square',
    solutionWorking: [
      '3x² + 11x + 10 = 0',
      'Divide by 3: x² + (11/3)x = -10/3',
      'Add (11/6)² = 121/36 to both sides:',
      '(x + 11/6)² = -10/3 + 121/36 = (-120 + 121)/36 = 1/36',
      '⇒ x + 11/6 = ±1/6',
      '⇒ x = -10/6 = -5/3  or  x = -12/6 = -2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Divide by 3: x² + (11/3)x = -10/3' },
      { stepNumber: 2, calculation: 'Add (11/6)²: (x + 11/6)² = 1/36' },
      { stepNumber: 3, calculation: 'Solve: x = (-11 ± 1)/6 ⇒ -5/3, -2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c3-ex3-q1-3',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText:
      'Solve the quadratic equation by completing the square: 5x² - 6x - 2 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: '(3 + √19)/5, (3 - √19)/5' },
      { id: 'opt-b', label: 'B', text: '(-3 + √19)/5, (-3 - √19)/5' },
      { id: 'opt-c', label: 'C', text: '(3 + √19)/10, (3 - √19)/10' },
      { id: 'opt-d', label: 'D', text: '(3 + √14)/5, (3 - √14)/5' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Divide by 5: x² - (6/5)x = 2/5. Add (3/5)² = 9/25: (x - 3/5)² = 19/25 ⇒ x = (3 ± √19)/5.',
    steps: [
      { stepNumber: 1, calculation: 'Divide by 5: x² - (6/5)x = 2/5' },
      { stepNumber: 2, calculation: 'Add (3/5)² = 9/25: (x - 3/5)² = 10/25 + 9/25 = 19/25' },
      { stepNumber: 3, calculation: 'Take square root: x = (3 ± √19)/5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c3-ex3-q1-4',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'mcq',
    questionText:
      'Solve the quadratic equation by completing the square: x² - 4√2x + 6 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: '3√2, √2' },
      { id: 'opt-b', label: 'B', text: '-3√2, -√2' },
      { id: 'opt-c', label: 'C', text: '2√2, √2' },
      { id: 'opt-d', label: 'D', text: '4√2, √2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Rewrite as x² - 4√2x = -6. Add (2√2)² = 8 to both sides: (x - 2√2)² = 2 ⇒ x = 2√2 ± √2 ⇒ 3√2, √2.',
    steps: [
      { stepNumber: 1, calculation: 'Move constant: x² - 4√2x = -6' },
      { stepNumber: 2, calculation: 'Add (2√2)² = 8: (x - 2√2)² = 2' },
      { stepNumber: 3, calculation: 'Take square root: x = 2√2 ± √2 ⇒ 3√2, √2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(v)
  {
    id: 'cgbse-g10-math-c3-ex3-q1-5',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve the quadratic equation by completing the square: 3x² + 2x - 1 = 0',
    givenItems: [{ label: 'Equation', value: '3x² + 2x - 1 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '1/3' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-1' },
    formulaHeading: 'Completing the Square',
    solutionWorking: [
      '3x² + 2x - 1 = 0',
      'Divide by 3: x² + (2/3)x = 1/3',
      'Add (1/3)² = 1/9 to both sides:',
      '(x + 1/3)² = 1/3 + 1/9 = 4/9',
      '⇒ x + 1/3 = ±2/3',
      '⇒ x = 1/3  or  x = -1',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Divide by 3: x² + (2/3)x = 1/3' },
      { stepNumber: 2, calculation: 'Add (1/3)² = 1/9: (x + 1/3)² = 4/9' },
      { stepNumber: 3, calculation: 'Solve: x = (-1 ± 2)/3 ⇒ 1/3, -1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(vi)
  {
    id: 'cgbse-g10-math-c3-ex3-q1-6',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 1,
    questionNumber: 6,
    shortLabel: '1(vi)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve the quadratic equation by completing the square: x² - 4x + 3 = 0',
    givenItems: [{ label: 'Equation', value: 'x² - 4x + 3 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '3' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '1' },
    formulaHeading: 'Completing the Square',
    solutionWorking: [
      'x² - 4x + 3 = 0',
      '⇒ x² - 4x = -3',
      'Add (2)² = 4 to both sides:',
      '(x - 2)² = -3 + 4 = 1',
      '⇒ x - 2 = ±1',
      '⇒ x = 3  or  x = 1',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Move constant: x² - 4x = -3' },
      { stepNumber: 2, calculation: 'Add 4 to both sides: (x - 2)² = 1' },
      { stepNumber: 3, calculation: 'Solve: x = 2 ± 1 ⇒ 3, 1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c3-ex3-q2',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'Evaluate √(7 + √(7 + √(7 + ...))) (positive root).',
    options: [
      { id: 'opt-a', label: 'A', text: '(1 + √29)/2' },
      { id: 'opt-b', label: 'B', text: '(1 - √29)/2' },
      { id: 'opt-c', label: 'C', text: '(-1 + √29)/2' },
      { id: 'opt-d', label: 'D', text: '(1 + √28)/2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Let x = √(7 + √(7 + ...)) with x > 0. Squaring gives x² = 7 + x ⇒ x² - x = 7 ⇒ (x - 1/2)² = 29/4 ⇒ x = (1 + √29)/2 (rejecting the negative root).',
    steps: [
      { stepNumber: 1, calculation: 'Let x = √(7 + x) with x > 0' },
      { stepNumber: 2, calculation: 'Square both sides: x² - x - 7 = 0' },
      { stepNumber: 3, calculation: 'Complete the square: (x - 1/2)² = 29/4 ⇒ x = (1 + √29)/2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c3-ex3-q3',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '3',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'The sum of the squares of two consecutive natural numbers is 85. Find the two numbers.',
    givenItems: [{ label: 'Condition', value: 'x² + (x + 1)² = 85', tone: 'blue' }],
    fieldA: { label: 'Number 1', placeholder: 'Enter first number', expected: '7' },
    fieldB: { label: 'Number 2', placeholder: 'Enter second number', expected: '6' },
    formulaHeading: 'Word Problem — Consecutive Numbers',
    solutionWorking: [
      'Let the two consecutive natural numbers be x and x + 1.',
      'x² + (x + 1)² = 85',
      '⇒ 2x² + 2x + 1 = 85',
      '⇒ 2x² + 2x - 84 = 0',
      '⇒ x² + x - 42 = 0',
      '⇒ (x + 7)(x - 6) = 0',
      'Since x is a natural number, x = 6 and x + 1 = 7.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Form equation: x² + (x + 1)² = 85 ⇒ x² + x - 42 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (x + 7)(x - 6) = 0 ⇒ x = 6 (natural number)' },
      { stepNumber: 3, calculation: 'The two numbers are 6 and 7' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c3-ex3-q4',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '4',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'The product of two consecutive natural numbers is 20. Find the two numbers.',
    givenItems: [{ label: 'Condition', value: 'x(x + 1) = 20', tone: 'blue' }],
    fieldA: { label: 'Number 1', placeholder: 'Enter first number', expected: '5' },
    fieldB: { label: 'Number 2', placeholder: 'Enter second number', expected: '4' },
    formulaHeading: 'Word Problem — Consecutive Numbers',
    solutionWorking: [
      'Let the two consecutive natural numbers be x and x + 1.',
      'x(x + 1) = 20',
      '⇒ x² + x - 20 = 0',
      '⇒ (x + 5)(x - 4) = 0',
      'Since x is a natural number, x = 4 and x + 1 = 5.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Form equation: x(x + 1) = 20 ⇒ x² + x - 20 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (x + 5)(x - 4) = 0 ⇒ x = 4 (natural number)' },
      { stepNumber: 3, calculation: 'The two numbers are 4 and 5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c3-ex3-q5',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 2,
    questionNumber: 10,
    shortLabel: '5',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'The sum of two numbers is 48 and their product is 432. Find the two numbers.',
    givenItems: [
      { label: 'Sum', value: '48', tone: 'blue' },
      { label: 'Product', value: '432', tone: 'indigo' },
    ],
    fieldA: { label: 'Number 1', placeholder: 'Enter first number', expected: '36' },
    fieldB: { label: 'Number 2', placeholder: 'Enter second number', expected: '12' },
    formulaHeading: 'Word Problem — Sum & Product',
    solutionWorking: [
      'Let the two numbers be x and (48 - x).',
      'x(48 - x) = 432',
      '⇒ x² - 48x + 432 = 0',
      '⇒ (x - 36)(x - 12) = 0',
      '⇒ The two numbers are 36 and 12.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Form equation: x(48 - x) = 432 ⇒ x² - 48x + 432 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (x - 36)(x - 12) = 0' },
      { stepNumber: 3, calculation: 'The two numbers are 36 and 12' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c3-ex3-q6',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 2,
    questionNumber: 11,
    shortLabel: '6',
    questionType: 'dual-input',
    questionText:
      'The area of a right-angled triangle ABC (right-angled at B) is 165 m². If its altitude AB is 7 m more than its base BC (AB = BC + 7), find the base and altitude.',
    givenItems: [
      { label: 'Area', value: '165 m²', tone: 'blue' },
      { label: 'Altitude AB', value: 'BC + 7 m', tone: 'indigo' },
    ],
    fieldA: { label: 'Base (BC)', placeholder: 'Enter base length', expected: '15', unitSuffix: 'm' },
    fieldB: { label: 'Altitude (AB)', placeholder: 'Enter altitude length', expected: '22', unitSuffix: 'm' },
    formulaHeading: 'Word Problem — Right Triangle Area',
    solutionWorking: [
      'Let base BC = x m, then altitude AB = (x + 7) m.',
      'Area = (1/2) × BC × AB = 165',
      '⇒ (1/2)x(x + 7) = 165',
      '⇒ x² + 7x - 330 = 0',
      '⇒ (x + 22)(x - 15) = 0',
      'Reject negative length ⇒ Base BC = 15 m, Altitude AB = 15 + 7 = 22 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '(1/2)x(x + 7) = 165 ⇒ x² + 7x - 330 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (x + 22)(x - 15) = 0 ⇒ x = 15 m' },
      { stepNumber: 3, calculation: 'Base = 15 m, Altitude = 22 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c3-ex3-q7',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '7',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'A rectangular garden has a perimeter of 76 m and an area of 357 m². Find its length and breadth.',
    givenItems: [
      { label: 'Perimeter', value: '76 m', tone: 'blue' },
      { label: 'Area', value: '357 m²', tone: 'indigo' },
    ],
    fieldA: { label: 'Length', placeholder: 'Enter first dimension', expected: '21', unitSuffix: 'm' },
    fieldB: { label: 'Breadth', placeholder: 'Enter second dimension', expected: '17', unitSuffix: 'm' },
    formulaHeading: 'Word Problem — Rectangle Dimensions',
    solutionWorking: [
      '2(l + b) = 76 ⇒ l + b = 38 ⇒ b = 38 - l.',
      'Area: l(38 - l) = 357',
      '⇒ l² - 38l + 357 = 0',
      '⇒ (l - 21)(l - 17) = 0',
      '⇒ The dimensions are 21 m and 17 m.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Half-perimeter: l + b = 38 ⇒ b = 38 - l' },
      { stepNumber: 2, calculation: 'Area: l(38 - l) = 357 ⇒ l² - 38l + 357 = 0' },
      { stepNumber: 3, calculation: 'Factorise: (l - 21)(l - 17) = 0 ⇒ 21 m and 17 m' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c3-ex3-q8',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 3,
    questionNumber: 13,
    shortLabel: '8',
    questionType: 'expression',
    questionText:
      'A rectangular park has area 100 m² and its length is 15 m more than its breadth. Find the cost of fencing its perimeter at ₹5 per m.',
    givenItems: [
      { label: 'Area', value: '100 m²', tone: 'blue' },
      { label: 'Length', value: 'Breadth + 15 m', tone: 'indigo' },
      { label: 'Rate', value: '₹5/m', tone: 'emerald' },
    ],
    answerLabel: 'Total Fencing Cost',
    answerPlaceholder: 'Enter total cost',
    expectedAnswer: '250',
    unitSuffix: '₹',
    formulaHeading: 'Word Problem — Park Fencing Cost',
    solutionWorking: [
      'Let breadth = b m, then length = (b + 15) m.',
      'Area: b(b + 15) = 100 ⇒ b² + 15b - 100 = 0',
      '⇒ (b + 20)(b - 5) = 0 ⇒ b = 5 m, l = 20 m.',
      'Perimeter = 2(l + b) = 2(20 + 5) = 50 m.',
      'Cost of fencing = 50 × 5 = ₹250.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'b(b + 15) = 100 ⇒ b² + 15b - 100 = 0 ⇒ b = 5 m, l = 20 m' },
      { stepNumber: 2, calculation: 'Perimeter = 2(20 + 5) = 50 m' },
      { stepNumber: 3, calculation: 'Cost = 50 × 5 = ₹250' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c3-ex3-q9',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 3,
    questionNumber: 14,
    shortLabel: '9',
    questionType: 'dual-input',
    questionText:
      "The sum of the present ages of a father and his son is 45 years. Five years ago, the product of their ages was 4 times the father's age at that time. Find their present ages.",
    givenItems: [
      { label: 'Sum of ages', value: '45 years', tone: 'blue' },
      { label: '5 years ago', value: 'Product = 4 × Father', tone: 'indigo' },
    ],
    fieldA: { label: "Father's Age", placeholder: "Enter father's age", expected: '36', unitSuffix: 'years' },
    fieldB: { label: "Son's Age", placeholder: "Enter son's age", expected: '9', unitSuffix: 'years' },
    formulaHeading: 'Word Problem — Age Equation',
    solutionWorking: [
      "Let father's present age = x years, son's present age = (45 - x) years.",
      'Five years ago: father = (x - 5), son = (40 - x).',
      'Condition: (x - 5)(40 - x) = 4(x - 5)',
      'Since x - 5 ≠ 0: 40 - x = 4 ⇒ x = 36.',
      "Father's age = 36 years, Son's age = 45 - 36 = 9 years.",
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '(x - 5)(40 - x) = 4(x - 5)' },
      { stepNumber: 2, calculation: 'Divide by (x - 5): 40 - x = 4 ⇒ x = 36' },
      { stepNumber: 3, calculation: 'Father = 36 years, Son = 9 years' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c3-ex3-q10',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 3,
    questionNumber: 15,
    shortLabel: '10',
    questionType: 'expression',
    questionText:
      "The product of Neelmani's age 5 years ago and 8 years ago is 40, i.e., (x - 5)(x - 8) = 40. Find Neelmani's present age.",
    givenItems: [{ label: 'Equation', value: '(x - 5)(x - 8) = 40', tone: 'blue' }],
    answerLabel: 'Present Age',
    answerPlaceholder: 'Enter present age',
    expectedAnswer: '13',
    unitSuffix: 'years',
    formulaHeading: 'Word Problem — Present Age',
    solutionWorking: [
      '(x - 5)(x - 8) = 40',
      '⇒ x² - 13x + 40 = 40',
      '⇒ x² - 13x = 0',
      '⇒ x(x - 13) = 0',
      'Since present age x > 8, x = 13 years.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Expand: x² - 13x + 40 = 40' },
      { stepNumber: 2, calculation: 'Simplify: x² - 13x = 0 ⇒ x(x - 13) = 0' },
      { stepNumber: 3, calculation: 'Since x > 8, Neelmani is 13 years old' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c3-ex3-q11',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 3,
    questionNumber: 16,
    shortLabel: '11',
    questionType: 'expression',
    questionText:
      'A group of students planned a picnic with a total food budget of ₹480. On the day of the picnic, 8 students were absent, so each remaining student had to pay ₹10 more. How many students actually went for the picnic?',
    givenItems: [
      { label: 'Total budget', value: '₹480', tone: 'blue' },
      { label: 'Absent students', value: '8', tone: 'amber' },
      { label: 'Extra per student', value: '₹10', tone: 'indigo' },
    ],
    answerLabel: 'Students Who Went',
    answerPlaceholder: 'Enter number of students',
    expectedAnswer: '16',
    formulaHeading: 'Word Problem — Picnic Budget',
    solutionWorking: [
      'Let the planned number of students be x.',
      '480/(x - 8) - 480/x = 10',
      '⇒ 480(x - (x - 8)) / (x(x - 8)) = 10',
      '⇒ 3840 = 10(x² - 8x)',
      '⇒ x² - 8x - 384 = 0',
      '⇒ (x - 24)(x + 16) = 0 ⇒ x = 24.',
      'Students who actually went = 24 - 8 = 16.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '480/(x - 8) - 480/x = 10 ⇒ x² - 8x - 384 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (x - 24)(x + 16) = 0 ⇒ x = 24 planned' },
      { stepNumber: 3, calculation: 'Actually went = 24 - 8 = 16 students' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q12
  {
    id: 'cgbse-g10-math-c3-ex3-q12',
    exerciseId: 'cgbse-g10-math-c3-ex3',
    batchNumber: 3,
    questionNumber: 17,
    shortLabel: '12',
    questionType: 'mcq',
    questionText:
      "The sum of Kamal's marks in Mathematics and English is 40. Had he scored 3 marks more in Mathematics and 4 marks less in English, the product of his marks would be 360: (x + 3)(36 - x) = 360. Find his marks in (Mathematics, English).",
    options: [
      { id: 'opt-a', label: 'A', text: '(12, 28) or (21, 19)' },
      { id: 'opt-b', label: 'B', text: '(10, 30) or (20, 20)' },
      { id: 'opt-c', label: 'C', text: '(15, 25) or (18, 22)' },
      { id: 'opt-d', label: 'D', text: '(14, 26) or (24, 16)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      '(x + 3)(36 - x) = 360 ⇒ 36x - x² + 108 - 3x = 360 ⇒ x² - 33x + 252 = 0 ⇒ (x - 12)(x - 21) = 0. If Maths = 12, English = 28; if Maths = 21, English = 19.',
    steps: [
      { stepNumber: 1, calculation: 'Expand: (x + 3)(36 - x) = 360 ⇒ x² - 33x + 252 = 0' },
      { stepNumber: 2, calculation: 'Factorise: (x - 12)(x - 21) = 0 ⇒ x = 12 or x = 21' },
      { stepNumber: 3, calculation: 'Marks (Maths, English) = (12, 28) or (21, 19)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 3 Exercise 4 Textbook Questions (25 questions)
 * Topic: Discriminant & Quadratic Formula
 * Note: Q1(iii) uses mathematically exact D = 32 (8 - (-24));
 *       Q2(v) uses mathematically exact D = -88/45 < 0 (No real roots / imaginary).
 */
export const VERIFIED_QUADRATIC_EQ_EX4_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c3-ex4-q1-1',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'expression',
    questionText: 'Find the discriminant D = b² - 4ac of the quadratic equation: x² - 4x + 2 = 0',
    givenItems: [
      { label: 'Equation', value: 'x² - 4x + 2 = 0', tone: 'blue' },
      { label: 'Coefficients', value: 'a = 1, b = -4, c = 2', tone: 'indigo' },
    ],
    answerLabel: 'Discriminant (D)',
    answerPlaceholder: 'Enter discriminant value',
    expectedAnswer: '8',
    formulaHeading: 'Discriminant Formula: D = b² - 4ac',
    solutionWorking: [
      'Compare x² - 4x + 2 = 0 with ax² + bx + c = 0:',
      'a = 1, b = -4, c = 2',
      'D = b² - 4ac = (-4)² - 4(1)(2) = 16 - 8 = 8',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Identify coefficients: a = 1, b = -4, c = 2' },
      { stepNumber: 2, calculation: 'Substitute in D = b² - 4ac = (-4)² - 4(1)(2)' },
      { stepNumber: 3, calculation: 'Simplify: 16 - 8 = 8' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c3-ex4-q1-2',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'expression',
    questionText:
      'Find the discriminant D = b² - 4ac of the quadratic equation: (x - 1)(2x - 1) = 0',
    givenItems: [{ label: 'Equation', value: '(x - 1)(2x - 1) = 0', tone: 'blue' }],
    answerLabel: 'Discriminant (D)',
    answerPlaceholder: 'Enter discriminant value',
    expectedAnswer: '1',
    formulaHeading: 'Discriminant Formula: D = b² - 4ac',
    solutionWorking: [
      'Expand (x - 1)(2x - 1) = 0:',
      '2x² - 3x + 1 = 0',
      'a = 2, b = -3, c = 1',
      'D = (-3)² - 4(2)(1) = 9 - 8 = 1',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Expand: 2x² - 3x + 1 = 0' },
      { stepNumber: 2, calculation: 'Coefficients: a = 2, b = -3, c = 1' },
      { stepNumber: 3, calculation: 'D = (-3)² - 4(2)(1) = 9 - 8 = 1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c3-ex4-q1-3',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'expression',
    questionText:
      'Find the discriminant D = b² - 4ac of the quadratic equation: √3x² + 2√2x - 2√3 = 0',
    givenItems: [
      { label: 'Equation', value: '√3x² + 2√2x - 2√3 = 0', tone: 'blue' },
      { label: 'Coefficients', value: 'a = √3, b = 2√2, c = -2√3', tone: 'indigo' },
    ],
    answerLabel: 'Discriminant (D)',
    answerPlaceholder: 'Enter discriminant value',
    expectedAnswer: '32',
    formulaHeading: 'Discriminant Formula: D = b² - 4ac',
    solutionWorking: [
      'a = √3, b = 2√2, c = -2√3',
      'D = b² - 4ac',
      '  = (2√2)² - 4(√3)(-2√3)',
      '  = 8 + 8(3)',
      '  = 8 + 24 = 32',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'b² = (2√2)² = 4 × 2 = 8' },
      { stepNumber: 2, calculation: '-4ac = -4(√3)(-2√3) = 8 × 3 = 24' },
      { stepNumber: 3, calculation: 'D = 8 + 24 = 32' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c3-ex4-q1-4',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'expression',
    questionText: 'Find the discriminant D = b² - 4ac of the quadratic equation: x² - 4x + a = 0',
    givenItems: [
      { label: 'Equation', value: 'x² - 4x + a = 0', tone: 'blue' },
      { label: 'Coefficients', value: 'A = 1, B = -4, C = a', tone: 'indigo' },
    ],
    answerLabel: 'Discriminant (D)',
    answerPlaceholder: 'Enter expression in a',
    expectedAnswer: '16 - 4a',
    formulaHeading: 'Discriminant Formula: D = B² - 4AC',
    solutionWorking: [
      'Compare x² - 4x + a = 0 with Ax² + Bx + C = 0:',
      'A = 1, B = -4, C = a',
      'D = (-4)² - 4(1)(a) = 16 - 4a',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Identify A = 1, B = -4, C = a' },
      { stepNumber: 2, calculation: 'D = (-4)² - 4(1)(a) = 16 - 4a' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(v)
  {
    id: 'cgbse-g10-math-c3-ex4-q1-5',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'expression',
    questionText:
      'Find the discriminant D = b² - 4ac of the quadratic equation: x² + px + qx = 0 (i.e., x² + (p + q)x = 0)',
    givenItems: [
      { label: 'Equation', value: 'x² + (p + q)x + 0 = 0', tone: 'blue' },
      { label: 'Coefficients', value: 'a = 1, b = p + q, c = 0', tone: 'indigo' },
    ],
    answerLabel: 'Discriminant (D)',
    answerPlaceholder: 'Enter expression in p and q',
    expectedAnswer: '(p + q)^2',
    alternateExpectedAnswers: ['(q + p)^2', 'p^2 + 2pq + q^2'],
    inputHint: 'Accepts (p + q)^2, (p + q)², or expanded form p^2 + 2pq + q^2',
    formulaHeading: 'Discriminant Formula: D = b² - 4ac',
    solutionWorking: [
      'Rewrite x² + px + qx = 0 as x² + (p + q)x + 0 = 0:',
      'a = 1, b = p + q, c = 0',
      'D = (p + q)² - 4(1)(0) = (p + q)²',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Group x terms: x² + (p + q)x + 0 = 0' },
      { stepNumber: 2, calculation: 'a = 1, b = p + q, c = 0' },
      { stepNumber: 3, calculation: 'D = (p + q)² - 0 = (p + q)²' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(i)
  {
    id: 'cgbse-g10-math-c3-ex4-q2-1',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '2(i)',
    questionType: 'mcq',
    questionText: 'Determine the nature of roots of the quadratic equation: x² - 4x + 4 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: 'Real and equal roots (D = 0)' },
      { id: 'opt-b', label: 'B', text: 'Distinct real roots (D > 0)' },
      { id: 'opt-c', label: 'C', text: 'No real roots / imaginary (D < 0)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'D = (-4)² - 4(1)(4) = 16 - 16 = 0, so the roots are real and equal.',
    steps: [
      { stepNumber: 1, calculation: 'a = 1, b = -4, c = 4' },
      { stepNumber: 2, calculation: 'D = (-4)² - 4(1)(4) = 0' },
      { stepNumber: 3, calculation: 'D = 0 ⇒ Real and equal roots' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(ii)
  {
    id: 'cgbse-g10-math-c3-ex4-q2-2',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '2(ii)',
    questionType: 'mcq',
    questionText: 'Determine the nature of roots of the quadratic equation: 2x² + 2x + 2 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: 'No real roots / imaginary (D < 0)' },
      { id: 'opt-b', label: 'B', text: 'Real and equal roots (D = 0)' },
      { id: 'opt-c', label: 'C', text: 'Distinct real roots (D > 0)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'D = (2)² - 4(2)(2) = 4 - 16 = -12 < 0, so there are no real (imaginary) roots.',
    steps: [
      { stepNumber: 1, calculation: 'a = 2, b = 2, c = 2' },
      { stepNumber: 2, calculation: 'D = 4 - 16 = -12 < 0' },
      { stepNumber: 3, calculation: 'D < 0 ⇒ No real roots (imaginary)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(iii)
  {
    id: 'cgbse-g10-math-c3-ex4-q2-3',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '2(iii)',
    questionType: 'mcq',
    questionText: 'Determine the nature of roots of the quadratic equation: 3x² - 2√6x + 2 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: 'Real and equal roots (D = 0)' },
      { id: 'opt-b', label: 'B', text: 'Distinct real roots (D > 0)' },
      { id: 'opt-c', label: 'C', text: 'No real roots / imaginary (D < 0)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'D = (-2√6)² - 4(3)(2) = 24 - 24 = 0, so the roots are real and equal.',
    steps: [
      { stepNumber: 1, calculation: 'a = 3, b = -2√6, c = 2' },
      { stepNumber: 2, calculation: 'D = (-2√6)² - 4(3)(2) = 24 - 24 = 0' },
      { stepNumber: 3, calculation: 'D = 0 ⇒ Real and equal roots' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(iv)
  {
    id: 'cgbse-g10-math-c3-ex4-q2-4',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '2(iv)',
    questionType: 'mcq',
    questionText: 'Determine the nature of roots of the quadratic equation: x² + 2√5x - 1 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: 'Distinct real roots (D > 0)' },
      { id: 'opt-b', label: 'B', text: 'Real and equal roots (D = 0)' },
      { id: 'opt-c', label: 'C', text: 'No real roots / imaginary (D < 0)' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'D = (2√5)² - 4(1)(-1) = 20 + 4 = 24 > 0, so the roots are real and distinct.',
    steps: [
      { stepNumber: 1, calculation: 'a = 1, b = 2√5, c = -1' },
      { stepNumber: 2, calculation: 'D = 20 + 4 = 24 > 0' },
      { stepNumber: 3, calculation: 'D > 0 ⇒ Distinct real roots' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(v)
  {
    id: 'cgbse-g10-math-c3-ex4-q2-5',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 2,
    questionNumber: 10,
    shortLabel: '2(v)',
    questionType: 'mcq',
    questionText:
      'Determine the nature of roots of the quadratic equation: (3/5)x² - (2/3)x + 1 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: 'No real roots / imaginary (D < 0)' },
      { id: 'opt-b', label: 'B', text: 'Real and equal roots (D = 0)' },
      { id: 'opt-c', label: 'C', text: 'Distinct real roots (D > 0)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a = 3/5, b = -2/3, c = 1. D = (-2/3)² - 4(3/5)(1) = 4/9 - 12/5 = (20 - 108)/45 = -88/45 < 0, so there are no real (imaginary) roots.',
    steps: [
      { stepNumber: 1, calculation: 'a = 3/5, b = -2/3, c = 1' },
      { stepNumber: 2, calculation: 'D = 4/9 - 12/5 = (20 - 108)/45 = -88/45 < 0' },
      { stepNumber: 3, calculation: 'D < 0 ⇒ No real roots (imaginary)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(i)
  {
    id: 'cgbse-g10-math-c3-ex4-q3-1',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '3(i)',
    questionType: 'expression',
    questionText:
      'Find the value of k for which the quadratic equation has real and equal roots (D = 0): 2x² - 10x + k = 0',
    givenItems: [
      { label: 'Equation', value: '2x² - 10x + k = 0', tone: 'blue' },
      { label: 'Condition', value: 'D = 0', tone: 'indigo' },
    ],
    answerLabel: 'Value of k',
    answerPlaceholder: 'Enter value of k',
    expectedAnswer: '25/2',
    inputHint: 'Accepts fraction (25/2) or decimal (12.5)',
    formulaHeading: 'Condition for Equal Roots: D = 0',
    solutionWorking: [
      'a = 2, b = -10, c = k',
      'For real and equal roots, D = b² - 4ac = 0:',
      '(-10)² - 4(2)(k) = 0',
      '⇒ 100 - 8k = 0',
      '⇒ k = 100/8 = 25/2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Set D = 0: (-10)² - 4(2)(k) = 0' },
      { stepNumber: 2, calculation: 'Simplify: 100 - 8k = 0 ⇒ k = 25/2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(ii)
  {
    id: 'cgbse-g10-math-c3-ex4-q3-2',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '3(ii)',
    questionType: 'mcq',
    questionText:
      'Find the values of k for which the quadratic equation has real and equal roots (D = 0): kx² - 5x + k = 0',
    options: [
      { id: 'opt-a', label: 'A', text: '±5/2' },
      { id: 'opt-b', label: 'B', text: '±2/5' },
      { id: 'opt-c', label: 'C', text: '5/2 only' },
      { id: 'opt-d', label: 'D', text: '±5' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'D = (-5)² - 4(k)(k) = 25 - 4k² = 0 ⇒ k² = 25/4 ⇒ k = ±5/2.',
    steps: [
      { stepNumber: 1, calculation: 'Set D = 0: 25 - 4k² = 0' },
      { stepNumber: 2, calculation: 'Solve: k² = 25/4 ⇒ k = ±5/2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iii)
  {
    id: 'cgbse-g10-math-c3-ex4-q3-3',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 3,
    questionNumber: 13,
    shortLabel: '3(iii)',
    questionType: 'mcq',
    questionText:
      'Find the values of k for which the quadratic equation has real and equal roots (D = 0): 2x² + kx + 9/8 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: '±3' },
      { id: 'opt-b', label: 'B', text: '±9' },
      { id: 'opt-c', label: 'C', text: '±3/2' },
      { id: 'opt-d', label: 'D', text: '3 only' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'D = k² - 4(2)(9/8) = k² - 9 = 0 ⇒ k² = 9 ⇒ k = ±3.',
    steps: [
      { stepNumber: 1, calculation: 'Set D = 0: k² - 4(2)(9/8) = 0' },
      { stepNumber: 2, calculation: 'Simplify: k² - 9 = 0 ⇒ k = ±3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iv)
  {
    id: 'cgbse-g10-math-c3-ex4-q3-4',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 3,
    questionNumber: 14,
    shortLabel: '3(iv)',
    questionType: 'mcq',
    questionText:
      'Find the values of k for which the quadratic equation has real and equal roots (D = 0): 9x² - kx + 16 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: '±24' },
      { id: 'opt-b', label: 'B', text: '±12' },
      { id: 'opt-c', label: 'C', text: '24 only' },
      { id: 'opt-d', label: 'D', text: '±16' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'D = (-k)² - 4(9)(16) = k² - 576 = 0 ⇒ k² = 576 ⇒ k = ±24.',
    steps: [
      { stepNumber: 1, calculation: 'Set D = 0: k² - 4(9)(16) = 0' },
      { stepNumber: 2, calculation: 'Simplify: k² = 576 ⇒ k = ±24' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(v)
  {
    id: 'cgbse-g10-math-c3-ex4-q3-5',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 3,
    questionNumber: 15,
    shortLabel: '3(v)',
    questionType: 'expression',
    questionText:
      'Find the value of k for which the quadratic equation has real and equal roots (D = 0): kx² + 4x + 1 = 0',
    givenItems: [
      { label: 'Equation', value: 'kx² + 4x + 1 = 0', tone: 'blue' },
      { label: 'Condition', value: 'D = 0', tone: 'indigo' },
    ],
    answerLabel: 'Value of k',
    answerPlaceholder: 'Enter value of k',
    expectedAnswer: '4',
    formulaHeading: 'Condition for Equal Roots: D = 0',
    solutionWorking: [
      'a = k, b = 4, c = 1',
      'For real and equal roots, D = 0:',
      '(4)² - 4(k)(1) = 0',
      '⇒ 16 - 4k = 0',
      '⇒ k = 4',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Set D = 0: 16 - 4k = 0' },
      { stepNumber: 2, calculation: 'Solve: k = 4' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(i)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-1',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 4,
    questionNumber: 16,
    shortLabel: '4(i)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): 9x² + 7x - 2 = 0',
    givenItems: [{ label: 'Equation', value: '9x² + 7x - 2 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '2/9' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-1' },
    formulaHeading: 'Quadratic Formula',
    solutionWorking: [
      'a = 9, b = 7, c = -2',
      'D = 7² - 4(9)(-2) = 49 + 72 = 121',
      'x = (-7 ± √121) / (2 × 9) = (-7 ± 11) / 18',
      '⇒ x = 4/18 = 2/9  or  x = -18/18 = -1',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'D = 49 + 72 = 121 (√D = 11)' },
      { stepNumber: 2, calculation: 'x = (-7 ± 11) / 18' },
      { stepNumber: 3, calculation: 'Roots: 2/9 and -1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(ii)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-2',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 4,
    questionNumber: 17,
    shortLabel: '4(ii)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): 6x² + x - 2 = 0',
    givenItems: [{ label: 'Equation', value: '6x² + x - 2 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '1/2' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-2/3' },
    formulaHeading: 'Quadratic Formula',
    solutionWorking: [
      'a = 6, b = 1, c = -2',
      'D = 1² - 4(6)(-2) = 1 + 48 = 49',
      'x = (-1 ± √49) / (2 × 6) = (-1 ± 7) / 12',
      '⇒ x = 6/12 = 1/2  or  x = -8/12 = -2/3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'D = 1 + 48 = 49 (√D = 7)' },
      { stepNumber: 2, calculation: 'x = (-1 ± 7) / 12' },
      { stepNumber: 3, calculation: 'Roots: 1/2 and -2/3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(iii)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-3',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 4,
    questionNumber: 18,
    shortLabel: '4(iii)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): 6x² + 7x - 10 = 0',
    givenItems: [{ label: 'Equation', value: '6x² + 7x - 10 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '5/6' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-2' },
    formulaHeading: 'Quadratic Formula',
    solutionWorking: [
      'a = 6, b = 7, c = -10',
      'D = 7² - 4(6)(-10) = 49 + 240 = 289',
      'x = (-7 ± √289) / (2 × 6) = (-7 ± 17) / 12',
      '⇒ x = 10/12 = 5/6  or  x = -24/12 = -2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'D = 49 + 240 = 289 (√D = 17)' },
      { stepNumber: 2, calculation: 'x = (-7 ± 17) / 12' },
      { stepNumber: 3, calculation: 'Roots: 5/6 and -2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(iv)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-4',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 4,
    questionNumber: 19,
    shortLabel: '4(iv)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): 2x² - 9x + 7 = 0',
    givenItems: [{ label: 'Equation', value: '2x² - 9x + 7 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '7/2' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '1' },
    formulaHeading: 'Quadratic Formula',
    solutionWorking: [
      'a = 2, b = -9, c = 7',
      'D = (-9)² - 4(2)(7) = 81 - 56 = 25',
      'x = (9 ± √25) / (2 × 2) = (9 ± 5) / 4',
      '⇒ x = 14/4 = 7/2  or  x = 4/4 = 1',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'D = 81 - 56 = 25 (√D = 5)' },
      { stepNumber: 2, calculation: 'x = (9 ± 5) / 4' },
      { stepNumber: 3, calculation: 'Roots: 7/2 and 1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(v)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-5',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 4,
    questionNumber: 20,
    shortLabel: '4(v)',
    questionType: 'mcq',
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): x² - 7x - 5 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: '(7 + √69)/2, (7 - √69)/2' },
      { id: 'opt-b', label: 'B', text: '(-7 + √69)/2, (-7 - √69)/2' },
      { id: 'opt-c', label: 'C', text: '(7 + √29)/2, (7 - √29)/2' },
      { id: 'opt-d', label: 'D', text: '(7 + √69)/4, (7 - √69)/4' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'a = 1, b = -7, c = -5. D = 49 + 20 = 69. x = (7 ± √69)/2.',
    steps: [
      { stepNumber: 1, calculation: 'D = (-7)² - 4(1)(-5) = 49 + 20 = 69' },
      { stepNumber: 2, calculation: 'x = (7 ± √69) / 2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(vi)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-6',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 5,
    questionNumber: 21,
    shortLabel: '4(vi)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): 4 - 11x = 3x²',
    givenItems: [{ label: 'Equation', value: '4 - 11x = 3x²', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '1/3' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-4' },
    formulaHeading: 'Quadratic Formula',
    solutionWorking: [
      'Rewrite in standard form: 3x² + 11x - 4 = 0',
      'a = 3, b = 11, c = -4',
      'D = 11² - 4(3)(-4) = 121 + 48 = 169',
      'x = (-11 ± 13) / 6',
      '⇒ x = 2/6 = 1/3  or  x = -24/6 = -4',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Standard form: 3x² + 11x - 4 = 0' },
      { stepNumber: 2, calculation: 'D = 121 + 48 = 169 (√D = 13)' },
      { stepNumber: 3, calculation: 'x = (-11 ± 13) / 6 ⇒ 1/3, -4' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(vii)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-7',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 5,
    questionNumber: 22,
    shortLabel: '4(vii)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): 9x² - 4 = 0',
    givenItems: [{ label: 'Equation', value: '9x² - 4 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '2/3' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-2/3' },
    formulaHeading: 'Quadratic Formula',
    solutionWorking: [
      'a = 9, b = 0, c = -4',
      'D = 0² - 4(9)(-4) = 144',
      'x = (0 ± 12) / 18 = ±2/3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'D = 0 - 4(9)(-4) = 144 (√D = 12)' },
      { stepNumber: 2, calculation: 'x = ±12 / 18 ⇒ 2/3, -2/3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(viii)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-8',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 5,
    questionNumber: 23,
    shortLabel: '4(viii)',
    questionType: 'mcq',
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): √3x² - 10x - 8√3 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: '4√3, -2√3/3' },
      { id: 'opt-b', label: 'B', text: '-4√3, 2√3/3' },
      { id: 'opt-c', label: 'C', text: '2√3, -4√3/3' },
      { id: 'opt-d', label: 'D', text: '4√3, 2√3/3' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a = √3, b = -10, c = -8√3. D = 100 + 4(√3)(8√3) = 100 + 96 = 196. x = (10 ± 14)/(2√3) ⇒ 24/(2√3) = 4√3 or -4/(2√3) = -2√3/3.',
    steps: [
      { stepNumber: 1, calculation: 'D = (-10)² - 4(√3)(-8√3) = 100 + 96 = 196 (√D = 14)' },
      { stepNumber: 2, calculation: 'x = (10 ± 14) / (2√3)' },
      { stepNumber: 3, calculation: 'Roots: 12/√3 = 4√3 and -2/√3 = -2√3/3' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(ix)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-9',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 5,
    questionNumber: 24,
    shortLabel: '4(ix)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): 2x² + x - 6 = 0',
    givenItems: [{ label: 'Equation', value: '2x² + x - 6 = 0', tone: 'blue' }],
    fieldA: { label: 'Root 1', placeholder: 'Enter first root', expected: '3/2' },
    fieldB: { label: 'Root 2', placeholder: 'Enter second root', expected: '-2' },
    formulaHeading: 'Quadratic Formula',
    solutionWorking: [
      'a = 2, b = 1, c = -6',
      'D = 1² - 4(2)(-6) = 1 + 48 = 49',
      'x = (-1 ± 7) / 4',
      '⇒ x = 6/4 = 3/2  or  x = -8/4 = -2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'D = 1 + 48 = 49 (√D = 7)' },
      { stepNumber: 2, calculation: 'x = (-1 ± 7) / 4' },
      { stepNumber: 3, calculation: 'Roots: 3/2 and -2' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(x)
  {
    id: 'cgbse-g10-math-c3-ex4-q4-10',
    exerciseId: 'cgbse-g10-math-c3-ex4',
    batchNumber: 5,
    questionNumber: 25,
    shortLabel: '4(x)',
    questionType: 'mcq',
    questionText:
      'Solve using the quadratic formula x = (-b ± √(b² - 4ac)) / (2a): 2x² - 2√6x + 3 = 0',
    options: [
      { id: 'opt-a', label: 'A', text: '√6/2 (repeated real root)' },
      { id: 'opt-b', label: 'B', text: '-√6/2 (repeated real root)' },
      { id: 'opt-c', label: 'C', text: '√6, √6/2' },
      { id: 'opt-d', label: 'D', text: 'No real roots' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'a = 2, b = -2√6, c = 3. D = (-2√6)² - 4(2)(3) = 24 - 24 = 0. So x = 2√6 / 4 = √6/2 (repeated real root).',
    steps: [
      { stepNumber: 1, calculation: 'D = 24 - 24 = 0' },
      { stepNumber: 2, calculation: 'x = 2√6 / (2 × 2) = √6/2 (repeated real root)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];



