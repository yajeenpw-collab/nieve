/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  areAlgebraicExpressionsEqual,
  evaluateBooleanVerification,
  evaluateDivisionOrProof,
  evaluateDualInputAnswer,
  evaluateExpressionAnswer,
  evaluateMcqAnswer,
  ExerciseAttemptInput,
  ExerciseEvaluationResult,
  normalizeAlgebraicExpression,
} from '../utils/mathEquivalence';

export interface DivisionStep {
  stepNumber: number;
  calculation: string;
  explanation?: string;
}

export interface GraphPoint {
  x: number;
  y: number;
  label?: string;
}

export interface GraphLine {
  id: string;
  label: string;
  color: 'blue' | 'indigo' | 'emerald' | 'rose';
  points: GraphPoint[];
  dashed?: boolean;
}

export interface CoordinateGraphData {
  title?: string;
  xRange: [number, number];
  yRange: [number, number];
  lines: GraphLine[];
  intersection?: GraphPoint;
  note?: string;
}

export interface PolynomialQuestion {
  id: string;
  exerciseId: string;
  batchNumber: number;
  questionNumber: number;
  shortLabel?: string;
  questionText: string;
  notes?: string;
  graphData?: CoordinateGraphData;
  completed: boolean;
  createdAt: string;
  // Shared student interaction state
  isSubmitted?: boolean;
  isCorrect?: boolean;
  solutionRevealed?: boolean;
  attemptsCount?: number;
  firstAttemptCorrect?: boolean;
}

export interface DivisionExerciseQuestion extends PolynomialQuestion {
  questionType: 'division';
  dividend: string;
  divisor: string;
  variable: string;
  variableLabel?: string;
  standardFormNote?: string;
  quotientPlaceholder?: string;
  remainderPlaceholder?: string;
  expectedQuotient: string;
  expectedRemainder: string;
  textbookWorking: string;
  steps: DivisionStep[];
  userQuotient?: string;
  userRemainder?: string;
  quotientCorrect?: boolean;
  remainderCorrect?: boolean;
}

export interface GivenValueItem {
  label: string;
  value: string;
  tone?: 'blue' | 'indigo' | 'emerald' | 'amber';
}

export interface ExpressionExerciseQuestion extends PolynomialQuestion {
  questionType: 'expression';
  givenItems: GivenValueItem[];
  answerLabel: string;
  answerPlaceholder: string;
  expectedAnswer: string;
  alternateExpectedAnswers?: string[];
  unitSuffix?: string;
  matchMode?: 'algebraic' | 'factored' | 'factor-list' | 'equation';
  inputHint?: string;
  formulaHeading: string;
  solutionWorking: string;
  steps: DivisionStep[];
  diagram?: 'line-segment-midpoint';
  workingHeading?: string;
  userAnswer?: string;
  answerCorrect?: boolean;
}

export interface DualInputFieldSpec {
  label: string;
  placeholder: string;
  expected: string;
  unitSuffix?: string;
  hint?: string;
  mode?: 'numeric' | 'equation';
}

export interface DualInputExerciseQuestion extends PolynomialQuestion {
  questionType: 'dual-input';
  givenItems: GivenValueItem[];
  fieldA: DualInputFieldSpec;
  fieldB: DualInputFieldSpec;
  unorderedPair?: boolean;
  formulaHeading: string;
  solutionWorking: string;
  steps: DivisionStep[];
  userValueA?: string;
  userValueB?: string;
  fieldACorrect?: boolean;
  fieldBCorrect?: boolean;
}

export interface ProveDivisionExerciseQuestion extends PolynomialQuestion {
  questionType: 'prove-division';
  dividend: string;
  divisor: string;
  variable: string;
  variableLabel?: string;
  quotientPlaceholder?: string;
  remainderPlaceholder?: string;
  proofGoal: string;
  proofConclusion: string;
  expectedQuotient: string;
  expectedRemainder: string;
  textbookWorking: string;
  steps: DivisionStep[];
  userQuotient?: string;
  userRemainder?: string;
  quotientCorrect?: boolean;
  remainderCorrect?: boolean;
}

export interface VerifyBooleanExerciseQuestion extends PolynomialQuestion {
  questionType: 'verify-boolean';
  dividend: string;
  divisor: string;
  variable: string;
  booleanPrompt: string;
  yesLabel: string;
  noLabel: string;
  expectedChoice: 'yes' | 'no';
  expectedQuotient?: string;
  expectedRemainder: string;
  remainderPlaceholder?: string;
  workingHeading?: string;
  textbookWorking: string;
  conclusionText: string;
  steps: DivisionStep[];
  userChoice?: 'yes' | 'no' | null;
  userRemainder?: string;
  choiceCorrect?: boolean;
  remainderCorrect?: boolean;
}

export interface McqOption {
  id: string;
  label: string;
  text: string;
}

export interface McqExerciseQuestion extends PolynomialQuestion {
  questionType: 'mcq';
  options: McqOption[];
  correctOptionId: string;
  explanation: string;
  steps?: DivisionStep[];
  selectedOptionId?: string | null;
  choiceCorrect?: boolean;
}

export type InteractiveExerciseQuestion =
  | DivisionExerciseQuestion
  | ExpressionExerciseQuestion
  | DualInputExerciseQuestion
  | ProveDivisionExerciseQuestion
  | VerifyBooleanExerciseQuestion
  | McqExerciseQuestion;

/**
 * Backwards-compatible alias for existing imports.
 */
export type PolynomialDivisionQuestion = DivisionExerciseQuestion;

export interface PolynomialExerciseInfo {
  id: string;
  exerciseNumber: number;
  title: string;
  description: string;
}

export const POLYNOMIALS_CHAPTER_ID = 'cgbse-g10-math-c1';

export const POLYNOMIALS_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c1-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1',
    description: 'Polynomial division, dividend reconstruction, proofs, and word problems.',
  },
  {
    id: 'cgbse-g10-math-c1-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2',
    description: 'Remainder Theorem, Factor Theorem, finding unknown constants, and remainder problems.',
  },
  {
    id: 'cgbse-g10-math-c1-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3',
    description: 'Factorising quadratic polynomials by splitting the middle term.',
  },
  {
    id: 'cgbse-g10-math-c1-ex4',
    exerciseNumber: 4,
    title: 'Exercise 4',
    description: 'Writing quadratic factors from zeros and finding sum and product of zeros.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 1 Exercise 1 Textbook Questions (Q1–Q12)
 */
export const VERIFIED_EXERCISE_1_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c1-ex1-q1',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 1,
    questionNumber: 1,
    questionType: 'division',
    questionText: 'Divide the polynomial x² − x + 1 by x + 1 and find the quotient and remainder.',
    dividend: 'x² − x + 1',
    divisor: 'x + 1',
    variable: 'x',
    quotientPlaceholder: 'e.g., x - 2',
    remainderPlaceholder: 'e.g., 3',
    expectedQuotient: 'x − 2',
    expectedRemainder: '3',
    textbookWorking: [
      '                 x − 2',
      '          ______________',
      'x + 1  )  x² − x + 1',
      '           x² + x',
      '          -----------',
      '              −2x + 1',
      '              −2x − 2',
      '          -----------',
      '                     3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x² ÷ x = x' },
      { stepNumber: 2, calculation: 'x(x + 1) = x² + x' },
      { stepNumber: 3, calculation: 'Subtract to obtain −2x + 1.' },
      { stepNumber: 4, calculation: '−2x ÷ x = −2' },
      { stepNumber: 5, calculation: '−2(x + 1) = −2x − 2' },
      { stepNumber: 6, calculation: 'Subtract to obtain remainder 3.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c1-ex1-q2',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 1,
    questionNumber: 2,
    questionType: 'division',
    questionText: 'Divide the polynomial 6x² − 5x + 1 by 2x − 1 and find the quotient and remainder.',
    dividend: '6x² − 5x + 1',
    divisor: '2x − 1',
    variable: 'x',
    quotientPlaceholder: 'e.g., x - 2',
    remainderPlaceholder: 'e.g., 0',
    expectedQuotient: '3x − 1',
    expectedRemainder: '0',
    textbookWorking: [
      '                 3x − 1',
      '          _______________',
      '2x − 1 )  6x² − 5x + 1',
      '           6x² − 3x',
      '          ------------',
      '                 −2x + 1',
      '                 −2x + 1',
      '          ------------',
      '                        0',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '6x² ÷ 2x = 3x' },
      { stepNumber: 2, calculation: '3x(2x − 1) = 6x² − 3x' },
      { stepNumber: 3, calculation: 'Subtract to obtain −2x + 1.' },
      { stepNumber: 4, calculation: '−2x ÷ 2x = −1' },
      { stepNumber: 5, calculation: '−1(2x − 1) = −2x + 1' },
      { stepNumber: 6, calculation: 'Subtract to obtain remainder 0.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c1-ex1-q3',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 1,
    questionNumber: 3,
    questionType: 'division',
    questionText: 'Divide the polynomial 2y³ + 4y² + 3y + 1 by y + 1 and find the quotient and remainder.',
    dividend: '2y³ + 4y² + 3y + 1',
    divisor: 'y + 1',
    variable: 'y',
    quotientPlaceholder: 'e.g., y² + 2y',
    remainderPlaceholder: 'e.g., 0',
    expectedQuotient: '2y² + 2y + 1',
    expectedRemainder: '0',
    textbookWorking: [
      '                  2y² + 2y + 1',
      '          ______________________',
      'y + 1  )  2y³ + 4y² + 3y + 1',
      '           2y³ + 2y²',
      '          -------------',
      '                   2y² + 3y + 1',
      '                   2y² + 2y',
      '          -------------------',
      '                            y + 1',
      '                            y + 1',
      '          -------------------',
      '                                  0',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2y³ ÷ y = 2y²' },
      { stepNumber: 2, calculation: '2y²(y + 1) = 2y³ + 2y²' },
      { stepNumber: 3, calculation: 'Subtract to obtain 2y² + 3y + 1.' },
      { stepNumber: 4, calculation: '2y² ÷ y = 2y' },
      { stepNumber: 5, calculation: '2y(y + 1) = 2y² + 2y' },
      { stepNumber: 6, calculation: 'Subtract to obtain y + 1.' },
      { stepNumber: 7, calculation: 'y ÷ y = 1' },
      { stepNumber: 8, calculation: '1(y + 1) = y + 1' },
      { stepNumber: 9, calculation: 'Subtract to obtain remainder 0.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q4: Division with descending-order rearrangement
  {
    id: 'cgbse-g10-math-c1-ex1-q4',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 2,
    questionNumber: 4,
    questionType: 'division',
    questionText:
      'Divide the polynomial x⁵ + 5x + 3x² + 5x³ + 3 by 4x + x² + 2 and find the quotient and remainder.',
    dividend: 'x⁵ + 5x + 3x² + 5x³ + 3',
    divisor: '4x + x² + 2',
    variable: 'x',
    standardFormNote:
      'Arrange in descending order: p(x) = x⁵ + 0x⁴ + 5x³ + 3x² + 5x + 3 and g(x) = x² + 4x + 2.',
    quotientPlaceholder: 'e.g., x^3 - 2x^2 + x - 1',
    remainderPlaceholder: 'e.g., 5x + 2',
    expectedQuotient: 'x³ − 4x² + 19x − 65',
    expectedRemainder: '227x + 133',
    textbookWorking: [
      '                    x³ − 4x² + 19x − 65',
      '           _____________________________________________',
      'x² + 4x + 2 ) x⁵ + 0x⁴ + 5x³ + 3x² + 5x + 3',
      '              x⁵ + 4x⁴ + 2x³',
      '             ───────────────────',
      '                 −4x⁴ + 3x³ + 3x²',
      '                 −4x⁴ − 16x³ − 8x²',
      '                ──────────────────────',
      '                       19x³ + 11x² + 5x',
      '                       19x³ + 76x² + 38x',
      '                      ──────────────────────',
      '                            −65x² − 33x + 3',
      '                            −65x² − 260x − 130',
      '                           ──────────────────────',
      '                                   227x + 133',
    ].join('\n'),
    steps: [
      {
        stepNumber: 1,
        calculation: 'Descending order: p(x) = x⁵ + 0x⁴ + 5x³ + 3x² + 5x + 3, g(x) = x² + 4x + 2',
      },
      { stepNumber: 2, calculation: 'x⁵ ÷ x² = x³;  x³(x² + 4x + 2) = x⁵ + 4x⁴ + 2x³' },
      { stepNumber: 3, calculation: 'Subtract and bring down +3x² to get −4x⁴ + 3x³ + 3x²' },
      { stepNumber: 4, calculation: '−4x⁴ ÷ x² = −4x²;  −4x²(x² + 4x + 2) = −4x⁴ − 16x³ − 8x²' },
      { stepNumber: 5, calculation: 'Subtract and bring down +5x to get 19x³ + 11x² + 5x' },
      { stepNumber: 6, calculation: '19x³ ÷ x² = 19x;  19x(x² + 4x + 2) = 19x³ + 76x² + 38x' },
      { stepNumber: 7, calculation: 'Subtract and bring down +3 to get −65x² − 33x + 3' },
      { stepNumber: 8, calculation: '−65x² ÷ x² = −65;  −65(x² + 4x + 2) = −65x² − 260x − 130' },
      { stepNumber: 9, calculation: 'Subtract to obtain remainder r(x) = 227x + 133 (degree < 2).' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q5: Multivariate division (x, y)
  {
    id: 'cgbse-g10-math-c1-ex1-q5',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 2,
    questionNumber: 5,
    questionType: 'division',
    questionText:
      'Divide the polynomial x² - 2xy + y² by x - y and find the quotient and remainder.',
    dividend: 'x² − 2xy + y²',
    divisor: 'x − y',
    variable: 'x',
    variableLabel: 'x, y',
    quotientPlaceholder: 'e.g., x + y',
    remainderPlaceholder: 'e.g., 0',
    expectedQuotient: 'x − y',
    expectedRemainder: '0',
    textbookWorking: [
      '               x − y',
      '        __________________',
      'x − y ) x² − 2xy + y²',
      '        x² −  xy',
      '       ──────────────',
      '            − xy + y²',
      '            − xy + y²',
      '           ───────────',
      '                    0',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x² ÷ x = x' },
      { stepNumber: 2, calculation: 'x(x − y) = x² − xy' },
      { stepNumber: 3, calculation: 'Subtract (x² − 2xy) − (x² − xy) = −xy; bring down +y²' },
      { stepNumber: 4, calculation: '−xy ÷ x = −y' },
      { stepNumber: 5, calculation: '−y(x − y) = −xy + y²' },
      { stepNumber: 6, calculation: 'Subtract to obtain remainder 0.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q6: Multivariate division (a, b)
  {
    id: 'cgbse-g10-math-c1-ex1-q6',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 2,
    questionNumber: 6,
    questionType: 'division',
    questionText: 'Divide the polynomial a by the polynomial a - b.',
    dividend: 'a',
    divisor: 'a − b',
    variable: 'a',
    variableLabel: 'a, b',
    quotientPlaceholder: 'e.g., 1',
    remainderPlaceholder: 'e.g., b',
    expectedQuotient: '1',
    expectedRemainder: 'b',
    textbookWorking: [
      '             1',
      '        _________',
      'a − b ) a',
      '        a − b',
      '       ─────────',
      '            b',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a ÷ a = 1' },
      { stepNumber: 2, calculation: '1(a − b) = a − b' },
      { stepNumber: 3, calculation: 'Subtract: a − (a − b) = a − a + b = b' },
      { stepNumber: 4, calculation: 'Since b has degree 0 in a, Quotient = 1 and Remainder = b.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q7: Expression (find dividend)
  {
    id: 'cgbse-g10-math-c1-ex1-q7',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 3,
    questionNumber: 7,
    questionType: 'expression',
    questionText:
      'If divisor = 3x² - 2x + 2, quotient = x + 1, and remainder = 3, then find the dividend.',
    givenItems: [
      { label: 'Divisor g(x)', value: '3x² − 2x + 2', tone: 'blue' },
      { label: 'Quotient q(x)', value: 'x + 1', tone: 'indigo' },
      { label: 'Remainder r(x)', value: '3', tone: 'emerald' },
    ],
    answerLabel: 'Dividend p(x)',
    answerPlaceholder: 'e.g., 2x^3 + x^2 + 4',
    expectedAnswer: '3x³ + x² + 5',
    formulaHeading: 'Dividend = Divisor × Quotient + Remainder',
    solutionWorking: [
      'Dividend = Divisor × Quotient + Remainder',
      'p(x) = g(x) × q(x) + r(x)',
      '     = (3x² − 2x + 2)(x + 1) + 3',
      '     = 3x²(x + 1) − 2x(x + 1) + 2(x + 1) + 3',
      '     = 3x³ + 3x² − 2x² − 2x + 2x + 2 + 3',
      '     = 3x³ + x² + 5',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Use Dividend = Divisor × Quotient + Remainder' },
      { stepNumber: 2, calculation: 'Substitute: (3x² − 2x + 2)(x + 1) + 3' },
      { stepNumber: 3, calculation: 'Expand: 3x³ + 3x² − 2x² − 2x + 2x + 2 + 3' },
      { stepNumber: 4, calculation: 'Combine like terms: 3x³ + x² + 5' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q8: Expression (find dividend)
  {
    id: 'cgbse-g10-math-c1-ex1-q8',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 3,
    questionNumber: 8,
    questionType: 'expression',
    questionText:
      'If divisor = 4x - 7, quotient = x + 1, and remainder = 0, then find the dividend.',
    givenItems: [
      { label: 'Divisor g(x)', value: '4x − 7', tone: 'blue' },
      { label: 'Quotient q(x)', value: 'x + 1', tone: 'indigo' },
      { label: 'Remainder r(x)', value: '0', tone: 'emerald' },
    ],
    answerLabel: 'Dividend p(x)',
    answerPlaceholder: 'e.g., 2x^2 - x - 5',
    expectedAnswer: '4x² − 3x − 7',
    formulaHeading: 'Dividend = Divisor × Quotient + Remainder',
    solutionWorking: [
      'Dividend = Divisor × Quotient + Remainder',
      'p(x) = g(x) × q(x) + r(x)',
      '     = (4x − 7)(x + 1) + 0',
      '     = 4x(x + 1) − 7(x + 1)',
      '     = 4x² + 4x − 7x − 7',
      '     = 4x² − 3x − 7',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Use Dividend = Divisor × Quotient + Remainder' },
      { stepNumber: 2, calculation: 'Substitute: (4x − 7)(x + 1) + 0' },
      { stepNumber: 3, calculation: 'Expand: 4x² + 4x − 7x − 7' },
      { stepNumber: 4, calculation: 'Combine like terms: 4x² − 3x − 7' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q9: Prove-division
  {
    id: 'cgbse-g10-math-c1-ex1-q9',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 3,
    questionNumber: 9,
    questionType: 'prove-division',
    questionText:
      'Prove that dividing the polynomial 4x³ + 3x² + 2x - 9 by x - 1 gives a remainder of zero.',
    dividend: '4x³ + 3x² + 2x − 9',
    divisor: 'x − 1',
    variable: 'x',
    quotientPlaceholder: 'e.g., 4x^2 + 5x + 2',
    remainderPlaceholder: 'e.g., 0',
    proofGoal: 'Perform division and verify that Remainder r(x) = 0',
    proofConclusion: 'Since Remainder = 0, hence proved.',
    expectedQuotient: '4x² + 7x + 9',
    expectedRemainder: '0',
    textbookWorking: [
      '                 4x² + 7x + 9',
      '        _________________________',
      'x − 1 ) 4x³ + 3x² + 2x − 9',
      '        4x³ − 4x²',
      '       ──────────────',
      '              7x² + 2x',
      '              7x² − 7x',
      '             ───────────',
      '                    9x − 9',
      '                    9x − 9',
      '                   ────────',
      '                         0',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '4x³ ÷ x = 4x²;  4x²(x − 1) = 4x³ − 4x²' },
      { stepNumber: 2, calculation: 'Subtract and bring down +2x to get 7x² + 2x' },
      { stepNumber: 3, calculation: '7x² ÷ x = 7x;  7x(x − 1) = 7x² − 7x' },
      { stepNumber: 4, calculation: 'Subtract and bring down −9 to get 9x − 9' },
      { stepNumber: 5, calculation: '9x ÷ x = 9;  9(x − 1) = 9x − 9' },
      { stepNumber: 6, calculation: 'Subtract to obtain Remainder = 0. Hence proved.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q10: Verify-boolean (Yes / No + supporting Remainder)
  {
    id: 'cgbse-g10-math-c1-ex1-q10',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 4,
    questionNumber: 10,
    questionType: 'verify-boolean',
    questionText:
      'Check whether dividing the polynomial x² - 5x + 3 by x - 3 gives a remainder of zero or not.',
    dividend: 'x² − 5x + 3',
    divisor: 'x − 3',
    variable: 'x',
    booleanPrompt: 'Is the remainder zero?',
    yesLabel: 'Yes — Remainder is zero',
    noLabel: 'No — Remainder is not zero',
    expectedChoice: 'no',
    expectedQuotient: 'x − 2',
    expectedRemainder: '−3',
    remainderPlaceholder: 'e.g., -3',
    textbookWorking: [
      '               x − 2',
      '        _________________',
      'x − 3 ) x² − 5x + 3',
      '        x² − 3x',
      '       ─────────────',
      '            −2x + 3',
      '            −2x + 6',
      '           ──────────',
      '                 −3',
    ].join('\n'),
    conclusionText:
      'Quotient = x − 2 and Remainder = −3 ≠ 0. Therefore, the remainder is not zero.',
    steps: [
      { stepNumber: 1, calculation: 'x² ÷ x = x;  x(x − 3) = x² − 3x' },
      { stepNumber: 2, calculation: 'Subtract and bring down +3 to get −2x + 3' },
      { stepNumber: 3, calculation: '−2x ÷ x = −2;  −2(x − 3) = −2x + 6' },
      { stepNumber: 4, calculation: 'Subtract: (−2x + 3) − (−2x + 6) = −3 ≠ 0' },
      { stepNumber: 5, calculation: 'Conclusion: No, the remainder is not zero (Remainder = −3).' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q11: Word problem expression with unit 'm'
  {
    id: 'cgbse-g10-math-c1-ex1-q11',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 4,
    questionNumber: 11,
    questionType: 'expression',
    questionText:
      'If the area of a rectangle is (45x² + 30x) m² and its breadth is 15x m, what will be its length?',
    givenItems: [
      { label: 'Area of rectangle', value: '45x² + 30x m²', tone: 'blue' },
      { label: 'Breadth', value: '15x m', tone: 'indigo' },
    ],
    answerLabel: 'Length of rectangle',
    answerPlaceholder: 'e.g., 2x + 1',
    expectedAnswer: '3x + 2',
    unitSuffix: 'm',
    formulaHeading: 'Length = Area / Breadth',
    solutionWorking: [
      'Length = Area / Breadth',
      '       = (45x² + 30x) / 15x',
      '       = (45x² / 15x) + (30x / 15x)',
      '       = 3x + 2 m',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Use Length = Area / Breadth' },
      { stepNumber: 2, calculation: 'Length = (45x² + 30x) / 15x' },
      { stepNumber: 3, calculation: 'Divide each term by 15x: 45x²/15x = 3x and 30x/15x = 2' },
      { stepNumber: 4, calculation: 'Therefore, Length = 3x + 2 m.' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q12: Word problem expression with unit 'units' + A—C—B diagram
  {
    id: 'cgbse-g10-math-c1-ex1-q12',
    exerciseId: 'cgbse-g10-math-c1-ex1',
    batchNumber: 4,
    questionNumber: 12,
    questionType: 'expression',
    questionText:
      'A line segment AB of length 28x units is to be divided into two equal parts. What will be the length of each part?',
    givenItems: [
      { label: 'Total length AB', value: '28x units', tone: 'blue' },
      { label: 'Equal parts', value: '2 (AC = BC)', tone: 'indigo' },
    ],
    answerLabel: 'Length of each part',
    answerPlaceholder: 'e.g., 10x',
    expectedAnswer: '14x',
    unitSuffix: 'units',
    formulaHeading: 'AB = AC + BC, where AC = BC',
    diagram: 'line-segment-midpoint',
    solutionWorking: [
      'A ──────── C ──────── B   (Total AB = 28x units)',
      'AB = AC + BC',
      'Since AC = BC:',
      '28x = 2BC',
      'BC  = 28x / 2 = 14x units',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Let midpoint C divide AB into equal parts AC and BC.' },
      { stepNumber: 2, calculation: 'AB = AC + BC and AC = BC' },
      { stepNumber: 3, calculation: '28x = 2BC' },
      { stepNumber: 4, calculation: 'BC = 28x ÷ 2 = 14x units (so AC = BC = 14x units).' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
];

const STORAGE_KEY_PREFIX = 'nieve_cgbse_g10_math_polynomials_questions_';

/**
 * Normalizes mathematical expressions for comparison (delegates to multivariate engine).
 */
export function normalizeMathExpression(expr: string): string {
  return normalizeAlgebraicExpression(expr);
}

/**
 * Checks mathematical equivalence of two algebraic expressions (univariate or multivariate).
 */
export function arePolynomialsEqual(
  user: string,
  expected: string,
  _variable?: string
): boolean {
  return areAlgebraicExpressionsEqual(user, expected);
}

/**
 * Verifies quotient and remainder for a division or prove-division question.
 */
export function checkDivisionAnswer(
  question: Pick<DivisionExerciseQuestion, 'expectedQuotient' | 'expectedRemainder'>,
  userQuotient: string,
  userRemainder: string
): { isCorrect: boolean; quotientCorrect: boolean; remainderCorrect: boolean } {
  const res = evaluateDivisionOrProof(
    question.expectedQuotient,
    question.expectedRemainder,
    userQuotient,
    userRemainder
  );
  return {
    isCorrect: res.isCorrect,
    quotientCorrect: Boolean(res.quotientCorrect),
    remainderCorrect: Boolean(res.remainderCorrect),
  };
}

/**
 * Evaluates a student's submission against any InteractiveExerciseQuestion type.
 */
export function evaluateExerciseQuestion(
  question: InteractiveExerciseQuestion,
  attempt: ExerciseAttemptInput
): ExerciseEvaluationResult {
  switch (question.questionType) {
    case 'division':
    case 'prove-division':
      if (attempt.questionType === 'division' || attempt.questionType === 'prove-division') {
        return evaluateDivisionOrProof(
          question.expectedQuotient,
          question.expectedRemainder,
          attempt.quotient,
          attempt.remainder
        );
      }
      return { isCorrect: false, quotientCorrect: false, remainderCorrect: false };

    case 'expression':
      if (attempt.questionType === 'expression') {
        const primary = evaluateExpressionAnswer(
          question.expectedAnswer,
          attempt.answer,
          question.unitSuffix,
          question.matchMode
        );
        if (primary.isCorrect || !question.alternateExpectedAnswers?.length) {
          return primary;
        }
        for (const alt of question.alternateExpectedAnswers) {
          const altResult = evaluateExpressionAnswer(
            alt,
            attempt.answer,
            question.unitSuffix,
            question.matchMode
          );
          if (altResult.isCorrect) {
            return altResult;
          }
        }
        return primary;
      }
      return { isCorrect: false, answerCorrect: false };

    case 'verify-boolean':
      if (attempt.questionType === 'verify-boolean') {
        return evaluateBooleanVerification(
          question.expectedChoice,
          question.expectedRemainder,
          attempt.choice,
          attempt.remainder
        );
      }
      return { isCorrect: false, choiceCorrect: false, remainderCorrect: false };

    case 'dual-input':
      if (attempt.questionType === 'dual-input') {
        return evaluateDualInputAnswer(
          question.fieldA.expected,
          question.fieldB.expected,
          attempt.valueA,
          attempt.valueB,
          question.fieldA.unitSuffix,
          question.fieldB.unitSuffix,
          question.fieldA.mode,
          question.fieldB.mode,
          question.unorderedPair
        );
      }
      return { isCorrect: false, fieldACorrect: false, fieldBCorrect: false };

    case 'mcq':
      if (attempt.questionType === 'mcq') {
        return evaluateMcqAnswer(question.correctOptionId, attempt.selectedOptionId);
      }
      return { isCorrect: false, choiceCorrect: false };
  }
}

/**
 * Hydrates a verified question with any saved student state from localStorage.
 */
function hydrateVerifiedQuestion(
  verified: InteractiveExerciseQuestion,
  saved: Record<string, any> | undefined
): InteractiveExerciseQuestion {
  const baseProgress = {
    isSubmitted: Boolean(saved?.isSubmitted),
    isCorrect: Boolean(saved?.isSubmitted && saved?.isCorrect),
    solutionRevealed: Boolean(saved?.solutionRevealed),
    attemptsCount:
      typeof saved?.attemptsCount === 'number'
        ? saved.attemptsCount
        : saved?.isSubmitted
        ? 1
        : 0,
    firstAttemptCorrect:
      typeof saved?.firstAttemptCorrect === 'boolean' ? saved.firstAttemptCorrect : undefined,
    completed: Boolean(saved?.isSubmitted && (saved?.completed || saved?.isCorrect)),
    notes: typeof saved?.notes === 'string' ? saved.notes : '',
  };

  if (!saved?.isSubmitted) {
    return {
      ...verified,
      ...baseProgress,
      isSubmitted: false,
      isCorrect: false,
      completed: false,
    };
  }

  switch (verified.questionType) {
    case 'division':
    case 'prove-division':
      return {
        ...verified,
        ...baseProgress,
        userQuotient: typeof saved.userQuotient === 'string' ? saved.userQuotient : '',
        userRemainder: typeof saved.userRemainder === 'string' ? saved.userRemainder : '',
        quotientCorrect: Boolean(saved.quotientCorrect),
        remainderCorrect: Boolean(saved.remainderCorrect),
      };

    case 'expression':
      return {
        ...verified,
        ...baseProgress,
        userAnswer: typeof saved.userAnswer === 'string' ? saved.userAnswer : '',
        answerCorrect: Boolean(saved.answerCorrect),
      };

    case 'verify-boolean':
      return {
        ...verified,
        ...baseProgress,
        userChoice:
          saved.userChoice === 'yes' || saved.userChoice === 'no' ? saved.userChoice : null,
        userRemainder: typeof saved.userRemainder === 'string' ? saved.userRemainder : '',
        choiceCorrect: Boolean(saved.choiceCorrect),
        remainderCorrect: Boolean(saved.remainderCorrect),
      };

    case 'dual-input':
      return {
        ...verified,
        ...baseProgress,
        userValueA: typeof saved.userValueA === 'string' ? saved.userValueA : '',
        userValueB: typeof saved.userValueB === 'string' ? saved.userValueB : '',
        fieldACorrect: Boolean(saved.fieldACorrect),
        fieldBCorrect: Boolean(saved.fieldBCorrect),
      };

    case 'mcq':
      return {
        ...verified,
        ...baseProgress,
        selectedOptionId:
          typeof saved.selectedOptionId === 'string' ? saved.selectedOptionId : null,
        choiceCorrect: Boolean(saved.choiceCorrect),
      };
  }
}

/**
 * Verified CGBSE Class 10 Mathematics Chapter 1 Exercise 2 Textbook Questions (17 questions)
 * Covers Remainder Theorem, Factor Theorem, unknown constants, and quadratic remainder problems.
 */
export const VERIFIED_EXERCISE_2_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c1-ex2-q1-1',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'expression',
    questionText:
      'If p(x) = x³ + 3x² - 5x + 8 is divided by x + 1, find the remainder using the Remainder Theorem.',
    givenItems: [
      { label: 'Dividend p(x)', value: 'x³ + 3x² − 5x + 8', tone: 'blue' },
      { label: 'Divisor g(x)', value: 'x + 1', tone: 'indigo' },
    ],
    answerLabel: 'Remainder p(−1)',
    answerPlaceholder: 'e.g., 12',
    expectedAnswer: '15',
    formulaHeading: 'Remainder Theorem: p(a)',
    solutionWorking: [
      'Let p(x) = x³ + 3x² − 5x + 8',
      'Set divisor to 0:  x + 1 = 0  ⇒  x = −1',
      '',
      'Remainder = p(−1)',
      '          = (−1)³ + 3(−1)² − 5(−1) + 8',
      '          = −1 + 3 + 5 + 8',
      '          = 15',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x + 1 = 0 ⇒ x = −1' },
      { stepNumber: 2, calculation: 'p(−1) = (−1)³ + 3(−1)² − 5(−1) + 8' },
      { stepNumber: 3, calculation: 'p(−1) = −1 + 3 + 5 + 8 = 15' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c1-ex2-q1-2',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'expression',
    questionText:
      'If p(x) = x³ + 3x² - 5x + 8 is divided by 2x - 1, find the remainder using the Remainder Theorem.',
    givenItems: [
      { label: 'Dividend p(x)', value: 'x³ + 3x² − 5x + 8', tone: 'blue' },
      { label: 'Divisor g(x)', value: '2x − 1', tone: 'indigo' },
    ],
    answerLabel: 'Remainder p(1/2)',
    answerPlaceholder: 'e.g., 5/2',
    expectedAnswer: '51/8',
    formulaHeading: 'Remainder Theorem: p(1/2)',
    solutionWorking: [
      'Let p(x) = x³ + 3x² − 5x + 8',
      'Set divisor to 0:  2x − 1 = 0  ⇒  x = 1/2',
      '',
      'Remainder = p(1/2)',
      '          = (1/2)³ + 3(1/2)² − 5(1/2) + 8',
      '          = 1/8 + 3/4 − 5/2 + 8',
      '          = (1 + 6 − 20 + 64) / 8',
      '          = 51/8',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2x − 1 = 0 ⇒ x = 1/2' },
      { stepNumber: 2, calculation: 'p(1/2) = 1/8 + 3/4 − 5/2 + 8' },
      { stepNumber: 3, calculation: 'p(1/2) = (1 + 6 − 20 + 64)/8 = 51/8' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c1-ex2-q1-3',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'expression',
    questionText:
      'If p(x) = x³ + 3x² - 5x + 8 is divided by x + 2, find the remainder using the Remainder Theorem.',
    givenItems: [
      { label: 'Dividend p(x)', value: 'x³ + 3x² − 5x + 8', tone: 'blue' },
      { label: 'Divisor g(x)', value: 'x + 2', tone: 'indigo' },
    ],
    answerLabel: 'Remainder p(−2)',
    answerPlaceholder: 'e.g., 18',
    expectedAnswer: '22',
    formulaHeading: 'Remainder Theorem: p(−2)',
    solutionWorking: [
      'Let p(x) = x³ + 3x² − 5x + 8',
      'Set divisor to 0:  x + 2 = 0  ⇒  x = −2',
      '',
      'Remainder = p(−2)',
      '          = (−2)³ + 3(−2)² − 5(−2) + 8',
      '          = −8 + 12 + 10 + 8',
      '          = 22',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x + 2 = 0 ⇒ x = −2' },
      { stepNumber: 2, calculation: 'p(−2) = (−2)³ + 3(−2)² − 5(−2) + 8' },
      { stepNumber: 3, calculation: 'p(−2) = −8 + 12 + 10 + 8 = 22' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c1-ex2-q1-4',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'expression',
    questionText:
      'If p(x) = x³ + 3x² - 5x + 8 is divided by x - 4, find the remainder using the Remainder Theorem.',
    givenItems: [
      { label: 'Dividend p(x)', value: 'x³ + 3x² − 5x + 8', tone: 'blue' },
      { label: 'Divisor g(x)', value: 'x − 4', tone: 'indigo' },
    ],
    answerLabel: 'Remainder p(4)',
    answerPlaceholder: 'e.g., 90',
    expectedAnswer: '100',
    formulaHeading: 'Remainder Theorem: p(4)',
    solutionWorking: [
      'Let p(x) = x³ + 3x² − 5x + 8',
      'Set divisor to 0:  x − 4 = 0  ⇒  x = 4',
      '',
      'Remainder = p(4)',
      '          = (4)³ + 3(4)² − 5(4) + 8',
      '          = 64 + 48 − 20 + 8',
      '          = 100',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x − 4 = 0 ⇒ x = 4' },
      { stepNumber: 2, calculation: 'p(4) = 4³ + 3(4)² − 5(4) + 8' },
      { stepNumber: 3, calculation: 'p(4) = 64 + 48 − 20 + 8 = 100' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q1(v)
  {
    id: 'cgbse-g10-math-c1-ex2-q1-5',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'expression',
    questionText:
      'If p(x) = x³ + 3x² - 5x + 8 is divided by x + 1/3, find the remainder using the Remainder Theorem.',
    givenItems: [
      { label: 'Dividend p(x)', value: 'x³ + 3x² − 5x + 8', tone: 'blue' },
      { label: 'Divisor g(x)', value: 'x + 1/3', tone: 'indigo' },
    ],
    answerLabel: 'Remainder p(−1/3)',
    answerPlaceholder: 'e.g., 100/27',
    expectedAnswer: '269/27',
    formulaHeading: 'Remainder Theorem: p(−1/3)',
    solutionWorking: [
      'Let p(x) = x³ + 3x² − 5x + 8',
      'Set divisor to 0:  x + 1/3 = 0  ⇒  x = −1/3',
      '',
      'Remainder = p(−1/3)',
      '          = (−1/3)³ + 3(−1/3)² − 5(−1/3) + 8',
      '          = −1/27 + 3(1/9) + 5/3 + 8',
      '          = −1/27 + 1/3 + 5/3 + 8',
      '          = (−1 + 9 + 45 + 216) / 27',
      '          = 269/27',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x + 1/3 = 0 ⇒ x = −1/3' },
      { stepNumber: 2, calculation: 'p(−1/3) = −1/27 + 3(1/9) + 5/3 + 8' },
      { stepNumber: 3, calculation: 'p(−1/3) = −1/27 + 1/3 + 5/3 + 8' },
      { stepNumber: 4, calculation: 'p(−1/3) = (−1 + 9 + 45 + 216)/27 = 269/27' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(i)
  {
    id: 'cgbse-g10-math-c1-ex2-q2-1',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '2(i)',
    questionType: 'verify-boolean',
    questionText:
      'Check whether g(x) = x - 3 is a factor of p(x) = x³ - 4x² + x + 6 using the Factor Theorem.',
    dividend: 'x³ − 4x² + x + 6',
    divisor: 'x − 3',
    variable: 'x',
    booleanPrompt: 'Is g(x) a factor of p(x)?',
    yesLabel: 'Yes — g(x) is a factor of p(x)',
    noLabel: 'No — g(x) is not a factor of p(x)',
    expectedChoice: 'yes',
    expectedRemainder: '0',
    remainderPlaceholder: 'e.g., 0',
    workingHeading: 'Factor Theorem Verification',
    textbookWorking: [
      'g(x) = x − 3 = 0  ⇒  x = 3',
      '',
      'p(3) = (3)³ − 4(3)² + 3 + 6',
      '     = 27 − 36 + 3 + 6',
      '     = 0',
    ].join('\n'),
    conclusionText: 'Since p(3) = 0, g(x) = x − 3 is a factor of p(x).',
    steps: [
      { stepNumber: 1, calculation: 'x − 3 = 0 ⇒ x = 3' },
      { stepNumber: 2, calculation: 'p(3) = 27 − 36 + 3 + 6 = 0' },
      { stepNumber: 3, calculation: 'Since remainder is 0, Yes — g(x) is a factor of p(x).' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(ii)
  {
    id: 'cgbse-g10-math-c1-ex2-q2-2',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 3,
    questionNumber: 7,
    shortLabel: '2(ii)',
    questionType: 'verify-boolean',
    questionText:
      'Check whether g(x) = x + 1 is a factor of p(x) = 2x³ + x² - 2x + 1 using the Factor Theorem.',
    dividend: '2x³ + x² − 2x + 1',
    divisor: 'x + 1',
    variable: 'x',
    booleanPrompt: 'Is g(x) a factor of p(x)?',
    yesLabel: 'Yes — g(x) is a factor of p(x)',
    noLabel: 'No — g(x) is not a factor of p(x)',
    expectedChoice: 'no',
    expectedRemainder: '2',
    remainderPlaceholder: 'e.g., 2',
    workingHeading: 'Factor Theorem Verification',
    textbookWorking: [
      'g(x) = x + 1 = 0  ⇒  x = −1',
      '',
      'p(−1) = 2(−1)³ + (−1)² − 2(−1) + 1',
      '      = −2 + 1 + 2 + 1',
      '      = 2 ≠ 0',
    ].join('\n'),
    conclusionText: 'Since p(−1) = 2 ≠ 0, g(x) = x + 1 is not a factor of p(x).',
    steps: [
      { stepNumber: 1, calculation: 'x + 1 = 0 ⇒ x = −1' },
      { stepNumber: 2, calculation: 'p(−1) = −2 + 1 + 2 + 1 = 2 ≠ 0' },
      { stepNumber: 3, calculation: 'Since remainder ≠ 0, No — g(x) is not a factor of p(x).' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(iii)
  {
    id: 'cgbse-g10-math-c1-ex2-q2-3',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 3,
    questionNumber: 8,
    shortLabel: '2(iii)',
    questionType: 'verify-boolean',
    questionText:
      'Check whether g(x) = x - 2 is a factor of p(x) = x⁴ - x³ - x² - x - 2 using the Factor Theorem.',
    dividend: 'x⁴ − x³ − x² − x − 2',
    divisor: 'x − 2',
    variable: 'x',
    booleanPrompt: 'Is g(x) a factor of p(x)?',
    yesLabel: 'Yes — g(x) is a factor of p(x)',
    noLabel: 'No — g(x) is not a factor of p(x)',
    expectedChoice: 'yes',
    expectedRemainder: '0',
    remainderPlaceholder: 'e.g., 0',
    workingHeading: 'Factor Theorem Verification',
    textbookWorking: [
      'g(x) = x − 2 = 0  ⇒  x = 2',
      '',
      'p(2) = (2)⁴ − (2)³ − (2)² − 2 − 2',
      '     = 16 − 8 − 4 − 2 − 2',
      '     = 0',
    ].join('\n'),
    conclusionText: 'Since p(2) = 0, g(x) = x − 2 is a factor of p(x).',
    steps: [
      { stepNumber: 1, calculation: 'x − 2 = 0 ⇒ x = 2' },
      { stepNumber: 2, calculation: 'p(2) = 16 − 8 − 4 − 2 − 2 = 0' },
      { stepNumber: 3, calculation: 'Since remainder is 0, Yes — g(x) is a factor of p(x).' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(iv)
  {
    id: 'cgbse-g10-math-c1-ex2-q2-4',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '2(iv)',
    questionType: 'verify-boolean',
    questionText:
      'Check whether g(x) = x - 1 is a factor of p(x) = x³ + 5x² - 5x + 1 using the Factor Theorem.',
    dividend: 'x³ + 5x² − 5x + 1',
    divisor: 'x − 1',
    variable: 'x',
    booleanPrompt: 'Is g(x) a factor of p(x)?',
    yesLabel: 'Yes — g(x) is a factor of p(x)',
    noLabel: 'No — g(x) is not a factor of p(x)',
    expectedChoice: 'no',
    expectedRemainder: '2',
    remainderPlaceholder: 'e.g., 2',
    workingHeading: 'Factor Theorem Verification',
    textbookWorking: [
      'g(x) = x − 1 = 0  ⇒  x = 1',
      '',
      'p(1) = (1)³ + 5(1)² − 5(1) + 1',
      '     = 1 + 5 − 5 + 1',
      '     = 2 ≠ 0',
    ].join('\n'),
    conclusionText: 'Since p(1) = 2 ≠ 0, g(x) = x − 1 is not a factor of p(x).',
    steps: [
      { stepNumber: 1, calculation: 'x − 1 = 0 ⇒ x = 1' },
      { stepNumber: 2, calculation: 'p(1) = 1 + 5 − 5 + 1 = 2 ≠ 0' },
      { stepNumber: 3, calculation: 'Since remainder ≠ 0, No — g(x) is not a factor of p(x).' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(v)
  {
    id: 'cgbse-g10-math-c1-ex2-q2-5',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 4,
    questionNumber: 10,
    shortLabel: '2(v)',
    questionType: 'verify-boolean',
    questionText:
      'Check whether g(x) = x + 4 is a factor of p(x) = x² + 2x - 1 using the Factor Theorem.',
    dividend: 'x² + 2x − 1',
    divisor: 'x + 4',
    variable: 'x',
    booleanPrompt: 'Is g(x) a factor of p(x)?',
    yesLabel: 'Yes — g(x) is a factor of p(x)',
    noLabel: 'No — g(x) is not a factor of p(x)',
    expectedChoice: 'no',
    expectedRemainder: '7',
    remainderPlaceholder: 'e.g., 7',
    workingHeading: 'Factor Theorem Verification',
    textbookWorking: [
      'g(x) = x + 4 = 0  ⇒  x = −4',
      '',
      'p(−4) = (−4)² + 2(−4) − 1',
      '      = 16 − 8 − 1',
      '      = 7 ≠ 0',
    ].join('\n'),
    conclusionText: 'Since p(−4) = 7 ≠ 0, g(x) = x + 4 is not a factor of p(x).',
    steps: [
      { stepNumber: 1, calculation: 'x + 4 = 0 ⇒ x = −4' },
      { stepNumber: 2, calculation: 'p(−4) = (−4)² + 2(−4) − 1 = 16 − 8 − 1 = 7 ≠ 0' },
      { stepNumber: 3, calculation: 'Since remainder ≠ 0, No — g(x) is not a factor of p(x).' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q3(i)
  {
    id: 'cgbse-g10-math-c1-ex2-q3-1',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 4,
    questionNumber: 11,
    shortLabel: '3(i)',
    questionType: 'expression',
    questionText:
      'Find the value of a if g(x) = x + 1 is a factor of p(x) = x² + ax + 2.',
    givenItems: [
      { label: 'Polynomial p(x)', value: 'x² + ax + 2', tone: 'blue' },
      { label: 'Factor g(x)', value: 'x + 1', tone: 'indigo' },
    ],
    answerLabel: 'Value of a',
    answerPlaceholder: 'e.g., 3',
    expectedAnswer: '3',
    formulaHeading: 'Factor Theorem: p(−1) = 0',
    solutionWorking: [
      'Since g(x) = x + 1 is a factor of p(x):',
      'p(−1) = 0',
      '(−1)² + a(−1) + 2 = 0',
      '1 − a + 2 = 0',
      '3 − a = 0  ⇒  a = 3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'p(−1) = 0' },
      { stepNumber: 2, calculation: '1 − a + 2 = 0' },
      { stepNumber: 3, calculation: 'a = 3' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q3(ii)
  {
    id: 'cgbse-g10-math-c1-ex2-q3-2',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 4,
    questionNumber: 12,
    shortLabel: '3(ii)',
    questionType: 'expression',
    questionText:
      'Find the value of a if g(x) = x - 1 is a factor of p(x) = ax² - 5x + 3.',
    givenItems: [
      { label: 'Polynomial p(x)', value: 'ax² − 5x + 3', tone: 'blue' },
      { label: 'Factor g(x)', value: 'x − 1', tone: 'indigo' },
    ],
    answerLabel: 'Value of a',
    answerPlaceholder: 'e.g., 2',
    expectedAnswer: '2',
    formulaHeading: 'Factor Theorem: p(1) = 0',
    solutionWorking: [
      'Since g(x) = x − 1 is a factor of p(x):',
      'p(1) = 0',
      'a(1)² − 5(1) + 3 = 0',
      'a − 5 + 3 = 0',
      'a − 2 = 0  ⇒  a = 2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'p(1) = 0' },
      { stepNumber: 2, calculation: 'a − 5 + 3 = 0' },
      { stepNumber: 3, calculation: 'a = 2' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q3(iii)
  {
    id: 'cgbse-g10-math-c1-ex2-q3-3',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 5,
    questionNumber: 13,
    shortLabel: '3(iii)',
    questionType: 'expression',
    questionText:
      'Find the value of a if g(x) = x + 2 is a factor of p(x) = 2x² + 6x + a.',
    givenItems: [
      { label: 'Polynomial p(x)', value: '2x² + 6x + a', tone: 'blue' },
      { label: 'Factor g(x)', value: 'x + 2', tone: 'indigo' },
    ],
    answerLabel: 'Value of a',
    answerPlaceholder: 'e.g., 4',
    expectedAnswer: '4',
    formulaHeading: 'Factor Theorem: p(−2) = 0',
    solutionWorking: [
      'Since g(x) = x + 2 is a factor of p(x):',
      'p(−2) = 0',
      '2(−2)² + 6(−2) + a = 0',
      '8 − 12 + a = 0',
      '−4 + a = 0  ⇒  a = 4',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'p(−2) = 0' },
      { stepNumber: 2, calculation: '8 − 12 + a = 0' },
      { stepNumber: 3, calculation: 'a = 4' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q3(iv)
  {
    id: 'cgbse-g10-math-c1-ex2-q3-4',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 5,
    questionNumber: 14,
    shortLabel: '3(iv)',
    questionType: 'expression',
    questionText:
      'Find the value of a if g(t) = t - 3 is a factor of p(t) = t² + 2at - 2a + 3.',
    givenItems: [
      { label: 'Polynomial p(t)', value: 't² + 2at − 2a + 3', tone: 'blue' },
      { label: 'Factor g(t)', value: 't − 3', tone: 'indigo' },
    ],
    answerLabel: 'Value of a',
    answerPlaceholder: 'e.g., -3',
    expectedAnswer: '−3',
    formulaHeading: 'Factor Theorem: p(3) = 0',
    solutionWorking: [
      'Since g(t) = t − 3 is a factor of p(t):',
      'p(3) = 0',
      '(3)² + 2a(3) − 2a + 3 = 0',
      '9 + 6a − 2a + 3 = 0',
      '12 + 4a = 0  ⇒  a = −3',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'p(3) = 0' },
      { stepNumber: 2, calculation: '9 + 6a − 2a + 3 = 0' },
      { stepNumber: 3, calculation: '12 + 4a = 0 ⇒ a = −3' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q3(v)
  {
    id: 'cgbse-g10-math-c1-ex2-q3-5',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 5,
    questionNumber: 15,
    shortLabel: '3(v)',
    questionType: 'expression',
    questionText:
      'Find the value of a if g(y) = y + 5 is a factor of p(y) = y² - 2y + a.',
    givenItems: [
      { label: 'Polynomial p(y)', value: 'y² − 2y + a', tone: 'blue' },
      { label: 'Factor g(y)', value: 'y + 5', tone: 'indigo' },
    ],
    answerLabel: 'Value of a',
    answerPlaceholder: 'e.g., -35',
    expectedAnswer: '−35',
    formulaHeading: 'Factor Theorem: p(−5) = 0',
    solutionWorking: [
      'Since g(y) = y + 5 is a factor of p(y):',
      'p(−5) = 0',
      '(−5)² − 2(−5) + a = 0',
      '25 + 10 + a = 0',
      '35 + a = 0  ⇒  a = −35',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'p(−5) = 0' },
      { stepNumber: 2, calculation: '25 + 10 + a = 0' },
      { stepNumber: 3, calculation: 'a = −35' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c1-ex2-q4',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 6,
    questionNumber: 16,
    shortLabel: '4',
    questionType: 'expression',
    questionText:
      'When a polynomial f(x) is divided by x² - 9, the remainder is 3x + 2. What will be the remainder when the same polynomial is divided by x - 3?',
    givenItems: [
      { label: 'First Divisor', value: 'x² − 9', tone: 'blue' },
      { label: 'Given Remainder', value: '3x + 2', tone: 'indigo' },
      { label: 'New Divisor', value: 'x − 3', tone: 'emerald' },
    ],
    answerLabel: 'Remainder f(3)',
    answerPlaceholder: 'e.g., 11',
    expectedAnswer: '11',
    formulaHeading: 'Division Algorithm + Remainder Theorem',
    solutionWorking: [
      'f(x) = (x² − 9)q(x) + (3x + 2)',
      '     = (x − 3)(x + 3)q(x) + (3x + 2)',
      '',
      'By Remainder Theorem, dividing by (x − 3) gives f(3):',
      'f(3) = (3 − 3)(3 + 3)q(3) + 3(3) + 2',
      '     = 0 + 9 + 2',
      '     = 11',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'f(x) = (x − 3)(x + 3)q(x) + (3x + 2)' },
      { stepNumber: 2, calculation: 'Set x − 3 = 0 ⇒ x = 3' },
      { stepNumber: 3, calculation: 'f(3) = 3(3) + 2 = 11' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c1-ex2-q5',
    exerciseId: 'cgbse-g10-math-c1-ex2',
    batchNumber: 6,
    questionNumber: 17,
    shortLabel: '5',
    questionType: 'expression',
    questionText:
      'When a polynomial f(x) is divided by x² - 16, the remainder is 5x + 3. What will be the remainder when the same polynomial is divided by x + 4?',
    givenItems: [
      { label: 'First Divisor', value: 'x² − 16', tone: 'blue' },
      { label: 'Given Remainder', value: '5x + 3', tone: 'indigo' },
      { label: 'New Divisor', value: 'x + 4', tone: 'emerald' },
    ],
    answerLabel: 'Remainder f(−4)',
    answerPlaceholder: 'e.g., -17',
    expectedAnswer: '−17',
    formulaHeading: 'Division Algorithm + Remainder Theorem',
    solutionWorking: [
      'f(x) = (x² − 16)q(x) + (5x + 3)',
      '     = (x − 4)(x + 4)q(x) + (5x + 3)',
      '',
      'By Remainder Theorem, dividing by (x + 4) gives f(−4):',
      'f(−4) = (−4 − 4)(−4 + 4)q(−4) + 5(−4) + 3',
      '      = 0 − 20 + 3',
      '      = −17',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'f(x) = (x − 4)(x + 4)q(x) + (5x + 3)' },
      { stepNumber: 2, calculation: 'Set x + 4 = 0 ⇒ x = −4' },
      { stepNumber: 3, calculation: 'f(−4) = 5(−4) + 3 = −17' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 1 Exercise 3 Textbook Questions (Q1–Q12)
 * Topic: Factorisation by Splitting the Middle Term
 */
export const VERIFIED_EXERCISE_3_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c1-ex3-q1',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 1,
    questionNumber: 1,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: x² − 3x − 4',
    givenItems: [{ label: 'Polynomial', value: 'x² − 3x − 4', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '(x - 4)(x + 1)',
    formulaHeading: 'Splitting the Middle Term',
    solutionWorking: [
      'x² − 3x − 4',
      '= x² − (4 − 1)x − 4',
      '= x² − 4x + x − 4',
      '= x(x − 4) + 1(x − 4)',
      '= (x − 4)(x + 1)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x² − (4 − 1)x − 4' },
      { stepNumber: 2, calculation: 'x² − 4x + x − 4' },
      { stepNumber: 3, calculation: 'x(x − 4) + 1(x − 4)' },
      { stepNumber: 4, calculation: '(x − 4)(x + 1)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c1-ex3-q2',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 1,
    questionNumber: 2,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: x² + 2x + 1',
    givenItems: [{ label: 'Polynomial', value: 'x² + 2x + 1', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '(x + 1)(x + 1)',
    formulaHeading: 'Splitting the Middle Term',
    solutionWorking: [
      'x² + 2x + 1',
      '= x² + x + x + 1',
      '= x(x + 1) + 1(x + 1)',
      '= (x + 1)(x + 1) = (x + 1)²',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x² + x + x + 1' },
      { stepNumber: 2, calculation: 'x(x + 1) + 1(x + 1)' },
      { stepNumber: 3, calculation: '(x + 1)(x + 1) = (x + 1)²' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c1-ex3-q3',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 1,
    questionNumber: 3,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: x² + x − 12',
    givenItems: [{ label: 'Polynomial', value: 'x² + x − 12', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '(x + 4)(x - 3)',
    formulaHeading: 'Splitting the Middle Term',
    solutionWorking: [
      'x² + x − 12',
      '= x² + 4x − 3x − 12',
      '= x(x + 4) − 3(x + 4)',
      '= (x + 4)(x − 3)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x² + 4x − 3x − 12' },
      { stepNumber: 2, calculation: 'x(x + 4) − 3(x + 4)' },
      { stepNumber: 3, calculation: '(x + 4)(x − 3)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c1-ex3-q4',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 2,
    questionNumber: 4,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: x² − 8x + 15',
    givenItems: [{ label: 'Polynomial', value: 'x² − 8x + 15', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '(x - 3)(x - 5)',
    formulaHeading: 'Splitting the Middle Term',
    solutionWorking: [
      'x² − 8x + 15',
      '= x² − (5 + 3)x + 15',
      '= x² − 5x − 3x + 15',
      '= x(x − 5) − 3(x − 5)',
      '= (x − 3)(x − 5)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x² − (5 + 3)x + 15' },
      { stepNumber: 2, calculation: 'x² − 5x − 3x + 15' },
      { stepNumber: 3, calculation: 'x(x − 5) − 3(x − 5)' },
      { stepNumber: 4, calculation: '(x − 3)(x − 5)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c1-ex3-q5',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 2,
    questionNumber: 5,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: t² − 4t − 21',
    givenItems: [{ label: 'Polynomial', value: 't² − 4t − 21', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '(t - 7)(t + 3)',
    formulaHeading: 'Splitting the Middle Term',
    solutionWorking: [
      't² − 4t − 21',
      '= t² − (7 − 3)t − 21',
      '= t² − 7t + 3t − 21',
      '= t(t − 7) + 3(t − 7)',
      '= (t − 7)(t + 3)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 't² − (7 − 3)t − 21' },
      { stepNumber: 2, calculation: 't² − 7t + 3t − 21' },
      { stepNumber: 3, calculation: 't(t − 7) + 3(t − 7)' },
      { stepNumber: 4, calculation: '(t − 7)(t + 3)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c1-ex3-q6',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 2,
    questionNumber: 6,
    questionType: 'mcq',
    questionText:
      'Factorise the following polynomial by splitting the middle term: −y² + 35y + 156',
    options: [
      { id: 'opt-a', label: 'A', text: '−(y − 39)(y + 4)' },
      { id: 'opt-b', label: 'B', text: '(y − 39)(y + 4)' },
      { id: 'opt-c', label: 'C', text: '−(y + 39)(y − 4)' },
      { id: 'opt-d', label: 'D', text: '(y + 39)(y − 4)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Method 1: −y² + (39 − 4)y + 156 = −y² + 39y − 4y + 156 = −y(y − 39) − 4(y − 39) = (y − 39)(−y − 4) = −(y − 39)(y + 4). Method 2 (rearranging): 156 + 35y − y² = 156 + 39y − 4y − y² = 39(4 + y) − y(4 + y) = (4 + y)(39 − y).',
    steps: [
      { stepNumber: 1, calculation: '−y² + (39 − 4)y + 156 = −y² + 39y − 4y + 156' },
      { stepNumber: 2, calculation: '−y(y − 39) − 4(y − 39) = (y − 39)(−y − 4)' },
      { stepNumber: 3, calculation: '−(y − 39)(y + 4)' },
      { stepNumber: 4, calculation: 'Alt: 156 + 39y − 4y − y² = (4 + y)(39 − y)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c1-ex3-q7',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 3,
    questionNumber: 7,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: 7x² − 2x − 5',
    givenItems: [{ label: 'Polynomial', value: '7x² − 2x − 5', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '(7x + 5)(x - 1)',
    formulaHeading: 'Splitting the Middle Term',
    solutionWorking: [
      '7x² − 2x − 5',
      '= 7x² − (7 − 5)x − 5',
      '= 7x² − 7x + 5x − 5',
      '= 7x(x − 1) + 5(x − 1)',
      '= (7x + 5)(x − 1)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '7x² − (7 − 5)x − 5' },
      { stepNumber: 2, calculation: '7x² − 7x + 5x − 5' },
      { stepNumber: 3, calculation: '7x(x − 1) + 5(x − 1)' },
      { stepNumber: 4, calculation: '(7x + 5)(x − 1)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c1-ex3-q8',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 3,
    questionNumber: 8,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: 12x² − 24x + 12',
    givenItems: [{ label: 'Polynomial', value: '12x² − 24x + 12', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '12(x - 1)(x - 1)',
    formulaHeading: 'Common Factor + Identity',
    solutionWorking: [
      '12x² − 24x + 12',
      '= 12(x² − 2x + 1)',
      'Using a² − 2ab + b² = (a − b)²:',
      '= 12(x − 1)²',
      '= 12(x − 1)(x − 1)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '12(x² − 2x + 1)' },
      { stepNumber: 2, calculation: 'a² − 2ab + b² = (a − b)²' },
      { stepNumber: 3, calculation: '12(x − 1)² = 12(x − 1)(x − 1)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c1-ex3-q9',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 3,
    questionNumber: 9,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: 6x² − 7x − 3',
    givenItems: [{ label: 'Polynomial', value: '6x² − 7x − 3', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '(2x - 3)(3x + 1)',
    formulaHeading: 'Splitting the Middle Term',
    solutionWorking: [
      '6x² − 7x − 3',
      '= 6x² − (9 − 2)x − 3',
      '= 6x² − 9x + 2x − 3',
      '= 3x(2x − 3) + 1(2x − 3)',
      '= (2x − 3)(3x + 1)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '6x² − (9 − 2)x − 3' },
      { stepNumber: 2, calculation: '6x² − 9x + 2x − 3' },
      { stepNumber: 3, calculation: '3x(2x − 3) + 1(2x − 3)' },
      { stepNumber: 4, calculation: '(2x − 3)(3x + 1)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c1-ex3-q10',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 4,
    questionNumber: 10,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: 14y² + 19y − 3',
    givenItems: [{ label: 'Polynomial', value: '14y² + 19y − 3', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '(2y + 3)(7y - 1)',
    formulaHeading: 'Splitting the Middle Term',
    solutionWorking: [
      '14y² + 19y − 3',
      '= 14y² + (21 − 2)y − 3',
      '= 14y² + 21y − 2y − 3',
      '= 7y(2y + 3) − 1(2y + 3)',
      '= (2y + 3)(7y − 1)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '14y² + (21 − 2)y − 3' },
      { stepNumber: 2, calculation: '14y² + 21y − 2y − 3' },
      { stepNumber: 3, calculation: '7y(2y + 3) − 1(2y + 3)' },
      { stepNumber: 4, calculation: '(2y + 3)(7y − 1)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c1-ex3-q11',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 4,
    questionNumber: 11,
    questionType: 'mcq',
    questionText:
      'Factorise the following polynomial by splitting the middle term: √3y² + 9y + 6√3',
    options: [
      { id: 'opt-a', label: 'A', text: '(√3y + 3)(y + 2√3)' },
      { id: 'opt-b', label: 'B', text: '(√3y − 3)(y − 2√3)' },
      { id: 'opt-c', label: 'C', text: '(√3y + 2)(y + 3√3)' },
      { id: 'opt-d', label: 'D', text: '(√3y + 3)(y + 3√3)' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      '√3y² + (6 + 3)y + 6√3 = √3y² + 6y + 3y + 6√3. Since 6 = 2√3 · √3 and 3 = √3 · √3, factoring gives √3y(y + 2√3) + 3(y + 2√3) = (√3y + 3)(y + 2√3) (equivalently √3(y + √3)(y + 2√3)).',
    steps: [
      { stepNumber: 1, calculation: '√3y² + (6 + 3)y + 6√3' },
      { stepNumber: 2, calculation: '√3y² + 6y + 3y + 6√3' },
      { stepNumber: 3, calculation: '6 = 2√3 · √3 and 3 = √3 · √3' },
      { stepNumber: 4, calculation: '√3y(y + 2√3) + 3(y + 2√3)' },
      { stepNumber: 5, calculation: '(√3y + 3)(y + 2√3) = √3(y + √3)(y + 2√3)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q12
  {
    id: 'cgbse-g10-math-c1-ex3-q12',
    exerciseId: 'cgbse-g10-math-c1-ex3',
    batchNumber: 4,
    questionNumber: 12,
    questionType: 'expression',
    matchMode: 'factored',
    questionText:
      'Factorise the following polynomial by splitting the middle term: 144x² + 24x + 1',
    givenItems: [{ label: 'Polynomial', value: '144x² + 24x + 1', tone: 'blue' }],
    answerLabel: 'Factored Form',
    answerPlaceholder: 'Enter factored form',
    expectedAnswer: '(12x + 1)^2',
    formulaHeading: 'Splitting the Middle Term',
    solutionWorking: [
      '144x² + 24x + 1',
      '= 144x² + (12 + 12)x + 1',
      '= 144x² + 12x + 12x + 1',
      '= 12x(12x + 1) + 1(12x + 1)',
      '= (12x + 1)(12x + 1) = (12x + 1)²',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '144x² + (12 + 12)x + 1' },
      { stepNumber: 2, calculation: '144x² + 12x + 12x + 1' },
      { stepNumber: 3, calculation: '12x(12x + 1) + 1(12x + 1)' },
      { stepNumber: 4, calculation: '(12x + 1)(12x + 1) = (12x + 1)²' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 1 Exercise 4 Textbook Questions (10 questions)
 * Topic: Zeros & Coefficients of Quadratic Polynomials
 */
export const VERIFIED_EXERCISE_4_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c1-ex4-q1-1',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'expression',
    matchMode: 'factor-list',
    questionText:
      'Zeros of a quadratic polynomial of the form ax² + bx + c are given below. Write the factors of the polynomial: (3, 4)',
    givenItems: [{ label: 'Given Zeros', value: '3, 4', tone: 'blue' }],
    answerLabel: 'Factors',
    answerPlaceholder: 'Enter both factors',
    inputHint: 'e.g. product or comma-separated factors',
    expectedAnswer: '(x - 3)(x - 4)',
    formulaHeading: 'Factor Theorem from Zeros',
    solutionWorking: [
      'Given zeros: α = 3 and β = 4',
      'By Factor Theorem, if α is a zero then (x − α) is a factor.',
      'Factors: (x − 3) and (x − 4)',
      'Product form: (x − 3)(x − 4)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'α = 3 ⇒ factor is (x − 3)' },
      { stepNumber: 2, calculation: 'β = 4 ⇒ factor is (x − 4)' },
      { stepNumber: 3, calculation: 'Factors: (x − 3)(x − 4)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c1-ex4-q1-2',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'expression',
    matchMode: 'factor-list',
    questionText:
      'Zeros of a quadratic polynomial of the form ax² + bx + c are given below. Write the factors of the polynomial: (−2, −3)',
    givenItems: [{ label: 'Given Zeros', value: '−2, −3', tone: 'blue' }],
    answerLabel: 'Factors',
    answerPlaceholder: 'Enter both factors',
    inputHint: 'e.g. product or comma-separated factors',
    expectedAnswer: '(x + 2)(x + 3)',
    formulaHeading: 'Factor Theorem from Zeros',
    solutionWorking: [
      'Given zeros: α = −2 and β = −3',
      'x − (−2) = x + 2',
      'x − (−3) = x + 3',
      'Factors: (x + 2) and (x + 3)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x − (−2) = x + 2' },
      { stepNumber: 2, calculation: 'x − (−3) = x + 3' },
      { stepNumber: 3, calculation: 'Factors: (x + 2)(x + 3)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c1-ex4-q1-3',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText:
      'Zeros of a quadratic polynomial of the form ax² + bx + c are given below. Write the factors of the polynomial: (1/2, −1/2)',
    options: [
      { id: 'opt-a', label: 'A', text: 'x − 1/2 and x + 1/2' },
      { id: 'opt-b', label: 'B', text: 'x + 1/2 and x + 1/2' },
      { id: 'opt-c', label: 'C', text: 'x − 1/2 and x − 1/2' },
      { id: 'opt-d', label: 'D', text: 'x − 2 and x + 2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'x − (1/2) = x − 1/2 and x − (−1/2) = x + 1/2. So the factors are (x − 1/2) and (x + 1/2).',
    steps: [
      { stepNumber: 1, calculation: 'x − (1/2) = x − 1/2' },
      { stepNumber: 2, calculation: 'x − (−1/2) = x + 1/2' },
      { stepNumber: 3, calculation: 'Factors: (x − 1/2) and (x + 1/2)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q1(iv)
  {
    id: 'cgbse-g10-math-c1-ex4-q1-4',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'expression',
    matchMode: 'factor-list',
    questionText:
      'Zeros of a quadratic polynomial of the form ax² + bx + c are given below. Write the factors of the polynomial: (15, 17)',
    givenItems: [{ label: 'Given Zeros', value: '15, 17', tone: 'blue' }],
    answerLabel: 'Factors',
    answerPlaceholder: 'Enter both factors',
    inputHint: 'e.g. product or comma-separated factors',
    expectedAnswer: '(x - 15)(x - 17)',
    formulaHeading: 'Factor Theorem from Zeros',
    solutionWorking: [
      'Given zeros: α = 15 and β = 17',
      'By Factor Theorem, if α is a zero then (x − α) is a factor.',
      'Factors: (x − 15) and (x − 17)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'α = 15 ⇒ factor is (x − 15)' },
      { stepNumber: 2, calculation: 'β = 17 ⇒ factor is (x − 17)' },
      { stepNumber: 3, calculation: 'Factors: (x − 15)(x − 17)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q1(v)
  {
    id: 'cgbse-g10-math-c1-ex4-q1-5',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'expression',
    matchMode: 'factor-list',
    questionText:
      'Zeros of a quadratic polynomial of the form ax² + bx + c are given below. Write the factors of the polynomial: (−18, 12)',
    givenItems: [{ label: 'Given Zeros', value: '−18, 12', tone: 'blue' }],
    answerLabel: 'Factors',
    answerPlaceholder: 'Enter both factors',
    inputHint: 'e.g. product or comma-separated factors',
    expectedAnswer: '(x + 18)(x - 12)',
    formulaHeading: 'Factor Theorem from Zeros',
    solutionWorking: [
      'Given zeros: α = −18 and β = 12',
      'x − (−18) = x + 18',
      'x − 12 = x − 12',
      'Factors: (x + 18) and (x − 12)',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'x − (−18) = x + 18' },
      { stepNumber: 2, calculation: 'x − 12 = x − 12' },
      { stepNumber: 3, calculation: 'Factors: (x + 18)(x − 12)' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(i)
  {
    id: 'cgbse-g10-math-c1-ex4-q2-1',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '2(i)',
    questionType: 'dual-input',
    questionText:
      'Find the sum and product of the zeros of the following quadratic polynomial: x² + 10x + 24',
    givenItems: [{ label: 'Polynomial', value: 'x² + 10x + 24', tone: 'blue' }],
    fieldA: {
      label: 'Sum of zeros (−b/a)',
      placeholder: 'Enter sum',
      expected: '-10',
    },
    fieldB: {
      label: 'Product of zeros (c/a)',
      placeholder: 'Enter product',
      expected: '24',
    },
    formulaHeading: 'Sum & Product of Zeros',
    solutionWorking: [
      'Compare x² + 10x + 24 with ax² + bx + c:',
      'a = 1,  b = 10,  c = 24',
      '',
      'Sum of zeros     = −b/a = −10/1 = −10',
      'Product of zeros =  c/a =  24/1 =  24',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 1, b = 10, c = 24' },
      { stepNumber: 2, calculation: 'Sum = −b/a = −10/1 = −10' },
      { stepNumber: 3, calculation: 'Product = c/a = 24/1 = 24' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(ii)
  {
    id: 'cgbse-g10-math-c1-ex4-q2-2',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 3,
    questionNumber: 7,
    shortLabel: '2(ii)',
    questionType: 'dual-input',
    questionText:
      'Find the sum and product of the zeros of the following quadratic polynomial: 2x² − 7x − 9',
    givenItems: [{ label: 'Polynomial', value: '2x² − 7x − 9', tone: 'blue' }],
    fieldA: {
      label: 'Sum of zeros (−b/a)',
      placeholder: 'Enter sum',
      expected: '7/2',
    },
    fieldB: {
      label: 'Product of zeros (c/a)',
      placeholder: 'Enter product',
      expected: '-9/2',
    },
    formulaHeading: 'Sum & Product of Zeros',
    solutionWorking: [
      'Compare 2x² − 7x − 9 with ax² + bx + c:',
      'a = 2,  b = −7,  c = −9',
      '',
      'Sum of zeros     = −b/a = −(−7)/2 = 7/2',
      'Product of zeros =  c/a = −9/2',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 2, b = −7, c = −9' },
      { stepNumber: 2, calculation: 'Sum = −b/a = −(−7)/2 = 7/2' },
      { stepNumber: 3, calculation: 'Product = c/a = −9/2' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(iii)
  {
    id: 'cgbse-g10-math-c1-ex4-q2-3',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 3,
    questionNumber: 8,
    shortLabel: '2(iii)',
    questionType: 'dual-input',
    questionText:
      'Find the sum and product of the zeros of the following quadratic polynomial: x² + 11x + 30',
    givenItems: [{ label: 'Polynomial', value: 'x² + 11x + 30', tone: 'blue' }],
    fieldA: {
      label: 'Sum of zeros (−b/a)',
      placeholder: 'Enter sum',
      expected: '-11',
    },
    fieldB: {
      label: 'Product of zeros (c/a)',
      placeholder: 'Enter product',
      expected: '30',
    },
    formulaHeading: 'Sum & Product of Zeros',
    solutionWorking: [
      'Compare x² + 11x + 30 with ax² + bx + c:',
      'a = 1,  b = 11,  c = 30',
      '',
      'Sum of zeros     = −b/a = −11/1 = −11',
      'Product of zeros =  c/a =  30/1 =  30',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 1, b = 11, c = 30' },
      { stepNumber: 2, calculation: 'Sum = −b/a = −11/1 = −11' },
      { stepNumber: 3, calculation: 'Product = c/a = 30/1 = 30' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(iv)
  {
    id: 'cgbse-g10-math-c1-ex4-q2-4',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '2(iv)',
    questionType: 'dual-input',
    questionText:
      'Find the sum and product of the zeros of the following quadratic polynomial: −5x² + 3x + 4',
    givenItems: [{ label: 'Polynomial', value: '−5x² + 3x + 4', tone: 'blue' }],
    fieldA: {
      label: 'Sum of zeros (−b/a)',
      placeholder: 'Enter sum',
      expected: '3/5',
    },
    fieldB: {
      label: 'Product of zeros (c/a)',
      placeholder: 'Enter product',
      expected: '-4/5',
    },
    formulaHeading: 'Sum & Product of Zeros',
    solutionWorking: [
      'Compare −5x² + 3x + 4 with ax² + bx + c:',
      'a = −5,  b = 3,  c = 4',
      '',
      'Sum of zeros     = −b/a = −3/−5 = 3/5',
      'Product of zeros =  c/a =  4/−5 = −4/5',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = −5, b = 3, c = 4' },
      { stepNumber: 2, calculation: 'Sum = −b/a = −3/−5 = 3/5' },
      { stepNumber: 3, calculation: 'Product = c/a = 4/−5 = −4/5' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
  // Q2(v)
  {
    id: 'cgbse-g10-math-c1-ex4-q2-5',
    exerciseId: 'cgbse-g10-math-c1-ex4',
    batchNumber: 4,
    questionNumber: 10,
    shortLabel: '2(v)',
    questionType: 'dual-input',
    questionText:
      'Find the sum and product of the zeros of the following quadratic polynomial: x² + x − 12',
    givenItems: [{ label: 'Polynomial', value: 'x² + x − 12', tone: 'blue' }],
    fieldA: {
      label: 'Sum of zeros (−b/a)',
      placeholder: 'Enter sum',
      expected: '-1',
    },
    fieldB: {
      label: 'Product of zeros (c/a)',
      placeholder: 'Enter product',
      expected: '-12',
    },
    formulaHeading: 'Sum & Product of Zeros',
    solutionWorking: [
      'Compare x² + x − 12 with ax² + bx + c:',
      'a = 1,  b = 1,  c = −12',
      '',
      'Sum of zeros     = −b/a = −1/1 = −1',
      'Product of zeros =  c/a = −12/1 = −12',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'a = 1, b = 1, c = −12' },
      { stepNumber: 2, calculation: 'Sum = −b/a = −1/1 = −1' },
      { stepNumber: 3, calculation: 'Product = c/a = −12/1 = −12' },
    ],
    completed: false,
    createdAt: '2026-10-10T00:00:00.000Z',
  },
];

const VERIFIED_EXERCISES_BY_ID: Record<string, InteractiveExerciseQuestion[]> = {
  'cgbse-g10-math-c1-ex1': VERIFIED_EXERCISE_1_QUESTIONS,
  'cgbse-g10-math-c1-ex2': VERIFIED_EXERCISE_2_QUESTIONS,
  'cgbse-g10-math-c1-ex3': VERIFIED_EXERCISE_3_QUESTIONS,
  'cgbse-g10-math-c1-ex4': VERIFIED_EXERCISE_4_QUESTIONS,
};

/**
 * Load questions for an exercise.
 * For verified exercises (Exercise 1: Q1–Q12, Exercise 2: 17 questions), merges with
 * each exercise's dedicated localStorage key without cross-contaminating progress.
 * If a question was not submitted, answers and solutions remain strictly unrevealed.
 */
export const getPolynomialsQuestions = (
  exerciseId: string
): (PolynomialQuestion | InteractiveExerciseQuestion)[] => {
  const verifiedList = VERIFIED_EXERCISES_BY_ID[exerciseId];

  try {
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${exerciseId}`);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const savedList: Record<string, any>[] = Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item === 'object' && typeof item.id === 'string')
      : [];

    if (verifiedList) {
      return verifiedList.map((verified) => {
        const saved = savedList.find(
          (s) => s.id === verified.id || s.questionNumber === verified.questionNumber
        );
        return hydrateVerifiedQuestion(verified, saved);
      });
    }

    if (savedList.length > 0) {
      return savedList as PolynomialQuestion[];
    }
  } catch (err) {
    console.error('Failed to parse polynomials questions from storage:', err);
  }

  if (verifiedList) {
    return verifiedList.map((q) => ({ ...q }));
  }

  return [];
};

export const savePolynomialsQuestions = (
  exerciseId: string,
  questions: (PolynomialQuestion | InteractiveExerciseQuestion)[]
): void => {
  try {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${exerciseId}`, JSON.stringify(questions));
  } catch (err) {
    console.error('Failed to save polynomials questions to storage:', err);
  }
};

/**
 * Records a student submission for any interactive question type and persists progress.
 */
export const submitExerciseAttempt = (
  exerciseId: string,
  questionId: string,
  attempt: ExerciseAttemptInput
): InteractiveExerciseQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as InteractiveExerciseQuestion[];
  const updated = current.map((q) => {
    if (q.id !== questionId) return q;

    const evaluation = evaluateExerciseQuestion(q, attempt);
    const prevAttempts = q.attemptsCount || 0;
    const isFirstAttempt = prevAttempts === 0;
    const sharedUpdate = {
      isSubmitted: true,
      isCorrect: evaluation.isCorrect,
      attemptsCount: prevAttempts + 1,
      firstAttemptCorrect: isFirstAttempt ? evaluation.isCorrect : q.firstAttemptCorrect,
      completed: evaluation.isCorrect || q.completed,
    };

    switch (q.questionType) {
      case 'division':
      case 'prove-division':
        return {
          ...q,
          ...sharedUpdate,
          userQuotient:
            attempt.questionType === 'division' || attempt.questionType === 'prove-division'
              ? attempt.quotient
              : '',
          userRemainder:
            attempt.questionType === 'division' || attempt.questionType === 'prove-division'
              ? attempt.remainder
              : '',
          quotientCorrect: Boolean(evaluation.quotientCorrect),
          remainderCorrect: Boolean(evaluation.remainderCorrect),
        };

      case 'expression':
        return {
          ...q,
          ...sharedUpdate,
          userAnswer: attempt.questionType === 'expression' ? attempt.answer : '',
          answerCorrect: Boolean(evaluation.answerCorrect),
        };

      case 'verify-boolean':
        return {
          ...q,
          ...sharedUpdate,
          userChoice: attempt.questionType === 'verify-boolean' ? attempt.choice : null,
          userRemainder: attempt.questionType === 'verify-boolean' ? attempt.remainder : '',
          choiceCorrect: Boolean(evaluation.choiceCorrect),
          remainderCorrect: Boolean(evaluation.remainderCorrect),
        };

      case 'dual-input':
        return {
          ...q,
          ...sharedUpdate,
          userValueA: attempt.questionType === 'dual-input' ? attempt.valueA : '',
          userValueB: attempt.questionType === 'dual-input' ? attempt.valueB : '',
          fieldACorrect: Boolean(evaluation.fieldACorrect),
          fieldBCorrect: Boolean(evaluation.fieldBCorrect),
        };

      case 'mcq':
        return {
          ...q,
          ...sharedUpdate,
          selectedOptionId: attempt.questionType === 'mcq' ? attempt.selectedOptionId : null,
          choiceCorrect: Boolean(evaluation.choiceCorrect),
        };
    }
  });

  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

/**
 * Resets a student's submission on any interactive question for retry.
 */
export const resetExerciseAttempt = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as InteractiveExerciseQuestion[];
  const updated = current.map((q) => {
    if (q.id !== questionId) return q;

    const sharedReset = {
      isSubmitted: false,
      isCorrect: false,
      solutionRevealed: false,
      completed: false,
    };

    switch (q.questionType) {
      case 'division':
      case 'prove-division':
        return {
          ...q,
          ...sharedReset,
          userQuotient: '',
          userRemainder: '',
          quotientCorrect: false,
          remainderCorrect: false,
        };
      case 'expression':
        return {
          ...q,
          ...sharedReset,
          userAnswer: '',
          answerCorrect: false,
        };
      case 'verify-boolean':
        return {
          ...q,
          ...sharedReset,
          userChoice: null,
          userRemainder: '',
          choiceCorrect: false,
          remainderCorrect: false,
        };
      case 'dual-input':
        return {
          ...q,
          ...sharedReset,
          userValueA: '',
          userValueB: '',
          fieldACorrect: false,
          fieldBCorrect: false,
        };
      case 'mcq':
        return {
          ...q,
          ...sharedReset,
          selectedOptionId: null,
          choiceCorrect: false,
        };
    }
  });

  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const revealExerciseSolution = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as InteractiveExerciseQuestion[];
  const updated = current.map((q) =>
    q.id === questionId ? { ...q, solutionRevealed: true } : q
  );
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const hideExerciseSolution = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId) as InteractiveExerciseQuestion[];
  const updated = current.map((q) =>
    q.id === questionId ? { ...q, solutionRevealed: false } : q
  );
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

// Backwards-compatible division helpers preserved for existing callers and tests
export const submitDivisionAttempt = (
  exerciseId: string,
  questionId: string,
  userQuotient: string,
  userRemainder: string
): InteractiveExerciseQuestion[] =>
  submitExerciseAttempt(exerciseId, questionId, {
    questionType: 'division',
    quotient: userQuotient,
    remainder: userRemainder,
  });

export const resetDivisionAttempt = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => resetExerciseAttempt(exerciseId, questionId);

export const revealDivisionSolution = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => revealExerciseSolution(exerciseId, questionId);

export const hideDivisionSolution = (
  exerciseId: string,
  questionId: string
): InteractiveExerciseQuestion[] => hideExerciseSolution(exerciseId, questionId);

function generateStableQuestionId(exerciseId: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${exerciseId}-${crypto.randomUUID()}`;
  }
  return `${exerciseId}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Adds questions in an incremental batch of three (3) for subsequent exercises.
 */
export const addQuestionsBatch = (
  exerciseId: string,
  customTexts?: [string, string, string] | string[]
): PolynomialQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId);
  const nextBatchNumber = Math.floor(current.length / 3) + 1;
  const currentCount = current.length;
  const createdAt = new Date().toISOString();

  const newQuestions: PolynomialQuestion[] = [0, 1, 2].map((offset) => ({
    id: generateStableQuestionId(exerciseId),
    exerciseId,
    batchNumber: nextBatchNumber,
    questionNumber: currentCount + offset + 1,
    questionText: customTexts?.[offset]?.trim() || '',
    notes: '',
    completed: false,
    createdAt,
  }));

  const updated = [...current, ...newQuestions];
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const updatePolynomialQuestion = (
  exerciseId: string,
  questionId: string,
  text: string,
  notes?: string
): PolynomialQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId);
  const updated = current.map((q) =>
    q.id === questionId
      ? { ...q, questionText: text, notes: notes !== undefined ? notes : q.notes }
      : q
  );
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const togglePolynomialQuestionStatus = (
  exerciseId: string,
  questionId: string
): PolynomialQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId);
  const updated = current.map((q) =>
    q.id === questionId ? { ...q, completed: !q.completed } : q
  );
  savePolynomialsQuestions(exerciseId, updated);
  return updated;
};

export const removeQuestionsBatch = (
  exerciseId: string,
  batchNumber: number
): PolynomialQuestion[] => {
  const current = getPolynomialsQuestions(exerciseId);
  const filtered = current.filter((q) => q.batchNumber !== batchNumber);
  const reindexed = filtered.map((q, idx) => ({
    ...q,
    questionNumber: idx + 1,
    batchNumber: Math.floor(idx / 3) + 1,
  }));
  savePolynomialsQuestions(exerciseId, reindexed);
  return reindexed;
};

export const clearExerciseQuestions = (exerciseId: string): void => {
  try {
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}${exerciseId}`);
  } catch (err) {
    console.error('Failed to clear exercise questions:', err);
  }
};
