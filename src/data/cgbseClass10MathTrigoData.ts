/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const TRIGO_CHAPTER_ID = 'cgbse-g10-math-c9';

export const TRIGO_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_trigo_questions_';

export const TRIGO_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c9-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Trigonometric Identities',
    description:
      'Proving fundamental trigonometric identities using reciprocal, quotient, and Pythagorean relations.',
  },
  {
    id: 'cgbse-g10-math-c9-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Trigonometric Equations',
    description:
      'Solving trigonometric equations for acute and boundary angles in 0° ≤ θ ≤ 90°.',
  },
  {
    id: 'cgbse-g10-math-c9-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Complementary Angles',
    description:
      'Evaluating ratios, proving identities, and solving equations using (90° − θ) complementary relations.',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 9 Exercise 1 Questions (11 proof MCQs)
 * Topic: Trigonometric Identities
 */
export const VERIFIED_TRIGO_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1
  {
    id: 'cgbse-g10-math-c9-ex1-q1',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'To prove 1/(sec θ − 1) − 1/(sec θ + 1) = 2 cot² θ, which key step simplifies the LHS directly to 2 cot² θ?',
    options: [
      { id: 'opt-a', label: 'A', text: '2 / (sec² θ + 1) = 2 / tan² θ' },
      { id: 'opt-b', label: 'B', text: '[(sec θ + 1) − (sec θ − 1)] / (sec² θ − 1) = 2 / tan² θ' },
      { id: 'opt-c', label: 'C', text: '[(sec θ − 1) − (sec θ + 1)] / (sec² θ − 1) = −2 / cot² θ' },
      { id: 'opt-d', label: 'D', text: '2 sec θ / (sec² θ − 1) = 2 sec θ / tan² θ' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Taking the common denominator (sec θ − 1)(sec θ + 1) = sec² θ − 1 = tan² θ gives numerator (sec θ + 1) − (sec θ − 1) = 2, so LHS = 2 / tan² θ = 2 cot² θ = RHS.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = 1/(sec θ − 1) − 1/(sec θ + 1)' },
      { stepNumber: 2, calculation: 'LCM: [(sec θ + 1) − (sec θ − 1)] / [(sec θ − 1)(sec θ + 1)]' },
      { stepNumber: 3, calculation: '= 2 / (sec² θ − 1) = 2 / tan² θ' },
      { stepNumber: 4, calculation: '= 2 cot² θ = RHS (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2
  {
    id: 'cgbse-g10-math-c9-ex1-q2',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'To prove sec² θ + cosec² θ = sec² θ · cosec² θ, which transformation step connects LHS to RHS?',
    options: [
      { id: 'opt-a', label: 'A', text: '1/sin² θ + 1/cos² θ = (cos² θ − sin² θ) / (cos² θ sin² θ)' },
      { id: 'opt-b', label: 'B', text: 'cos² θ + sin² θ = 1' },
      { id: 'opt-c', label: 'C', text: '1/cos² θ + 1/sin² θ = (sin² θ + cos² θ) / (cos² θ sin² θ) = 1 / (cos² θ sin² θ)' },
      { id: 'opt-d', label: 'D', text: '1/cos² θ + 1/sin² θ = 2 / (cos² θ sin² θ)' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Rewriting sec² θ = 1/cos² θ and cosec² θ = 1/sin² θ yields (sin² θ + cos² θ)/(cos² θ sin² θ) = 1/(cos² θ sin² θ) = sec² θ · cosec² θ.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = sec² θ + cosec² θ = 1/cos² θ + 1/sin² θ' },
      { stepNumber: 2, calculation: '= (sin² θ + cos² θ) / (cos² θ sin² θ)' },
      { stepNumber: 3, calculation: '= 1 / (cos² θ sin² θ)   [since sin² θ + cos² θ = 1]' },
      { stepNumber: 4, calculation: '= (1/cos² θ) · (1/sin² θ) = sec² θ · cosec² θ = RHS' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3
  {
    id: 'cgbse-g10-math-c9-ex1-q3',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'To prove sin⁴ A + cos⁴ A = 1 − 2 sin² A · cos² A, which algebraic identity completes the proof in one step?',
    options: [
      { id: 'opt-a', label: 'A', text: '(sin² A + cos² A)² − 2 sin² A cos² A = 1 − 2 sin² A cos² A' },
      { id: 'opt-b', label: 'B', text: '(sin² A − cos² A)² − 2 sin² A cos² A = 1 − 2 sin² A cos² A' },
      { id: 'opt-c', label: 'C', text: '(sin² A + cos² A)² + 2 sin² A cos² A = 1 + 2 sin² A cos² A' },
      { id: 'opt-d', label: 'D', text: '(sin A + cos A)⁴ − 2 sin² A cos² A' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Using a² + b² = (a + b)² − 2ab with a = sin² A and b = cos² A gives (sin² A + cos² A)² − 2 sin² A cos² A = 1² − 2 sin² A cos² A = 1 − 2 sin² A cos² A.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = (sin² A)² + (cos² A)²' },
      { stepNumber: 2, calculation: 'Apply a² + b² = (a + b)² − 2ab:' },
      { stepNumber: 3, calculation: '= (sin² A + cos² A)² − 2 sin² A cos² A' },
      { stepNumber: 4, calculation: '= 1² − 2 sin² A cos² A = 1 − 2 sin² A cos² A = RHS' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4
  {
    id: 'cgbse-g10-math-c9-ex1-q4',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'To prove √((1 − cos θ)/(1 + cos θ)) = cosec θ − cot θ, what do you multiply the numerator and denominator inside the square root by?',
    options: [
      { id: 'opt-a', label: 'A', text: '(1 + cos θ), giving (1 + cos θ) / sin θ' },
      { id: 'opt-b', label: 'B', text: 'sin θ, giving (sin θ − cos θ) / sin θ' },
      { id: 'opt-c', label: 'C', text: 'cos θ, giving (1 − cos² θ) / cos θ' },
      { id: 'opt-d', label: 'D', text: '(1 − cos θ), giving (1 − cos θ) / sin θ' },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'Multiplying inside the radical by (1 − cos θ)/(1 − cos θ) turns the fraction into (1 − cos θ)² / (1 − cos² θ) = (1 − cos θ)² / sin² θ. Taking the square root gives (1 − cos θ)/sin θ = cosec θ − cot θ.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = √[((1 − cos θ)(1 − cos θ)) / ((1 + cos θ)(1 − cos θ))]' },
      { stepNumber: 2, calculation: '= √[(1 − cos θ)² / (1 − cos² θ)] = √[(1 − cos θ)² / sin² θ]' },
      { stepNumber: 3, calculation: '= (1 − cos θ) / sin θ = 1/sin θ − cos θ/sin θ' },
      { stepNumber: 4, calculation: '= cosec θ − cot θ = RHS (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c9-ex1-q5',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'After converting (1 + cot θ − cosec θ)(1 + tan θ + sec θ) to sine and cosine, which expression directly evaluates to 2?',
    options: [
      { id: 'opt-a', label: 'A', text: '[(sin θ + cos θ)² − 1] / (sin θ cos θ) = (2 sin θ cos θ) / (sin θ cos θ) = 2' },
      { id: 'opt-b', label: 'B', text: '[(sin θ − cos θ)² + 1] / (sin θ cos θ) = 2' },
      { id: 'opt-c', label: 'C', text: '(sin² θ + cos² θ + 1) / (sin θ cos θ) = 2' },
      { id: 'opt-d', label: 'D', text: '(sin² θ + cos² θ) / (sin θ cos θ) = 2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'LHS = [(sin θ + cos θ − 1)/sin θ] · [(sin θ + cos θ + 1)/cos θ] = [(sin θ + cos θ)² − 1]/(sin θ cos θ) = (1 + 2 sin θ cos θ − 1)/(sin θ cos θ) = 2.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = (1 + cos θ/sin θ − 1/sin θ)(1 + sin θ/cos θ + 1/cos θ)' },
      { stepNumber: 2, calculation: '= [(sin θ + cos θ − 1)(sin θ + cos θ + 1)] / (sin θ cos θ)' },
      { stepNumber: 3, calculation: '= [(sin θ + cos θ)² − 1²] / (sin θ cos θ)' },
      { stepNumber: 4, calculation: '= (sin² θ + cos² θ + 2 sin θ cos θ − 1) / (sin θ cos θ) = 2 = RHS' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c9-ex1-q6',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'To prove (1 + cos θ)/(1 − cos θ) − (1 − cos θ)/(1 + cos θ) = 4 cot θ cosec θ, which simplified fraction leads directly to the RHS?',
    options: [
      { id: 'opt-a', label: 'A', text: '2(1 + cos² θ) / sin² θ' },
      { id: 'opt-b', label: 'B', text: '4 cos θ / cos² θ' },
      { id: 'opt-c', label: 'C', text: '[(1 + cos θ)² − (1 − cos θ)²] / (1 − cos² θ) = 4 cos θ / sin² θ' },
      { id: 'opt-d', label: 'D', text: '2 cos θ / sin² θ' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Using (a + b)² − (a − b)² = 4ab, the numerator is 4 cos θ and the denominator is 1 − cos² θ = sin² θ. Thus 4 cos θ / sin² θ = 4 (cos θ / sin θ)(1 / sin θ) = 4 cot θ cosec θ.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = [(1 + cos θ)² − (1 − cos θ)²] / [(1 − cos θ)(1 + cos θ)]' },
      { stepNumber: 2, calculation: '= [(1 + 2 cos θ + cos² θ) − (1 − 2 cos θ + cos² θ)] / (1 − cos² θ)' },
      { stepNumber: 3, calculation: '= 4 cos θ / sin² θ = 4 · (cos θ / sin θ) · (1 / sin θ)' },
      { stepNumber: 4, calculation: '= 4 cot θ cosec θ = RHS (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c9-ex1-q7',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 3,
    questionNumber: 7,
    shortLabel: '7',
    questionType: 'mcq',
    questionText:
      'To prove sin θ/(1 + cos θ) + (1 + cos θ)/sin θ = 2 cosec θ, what does the combined numerator simplify to before cancelling (1 + cos θ)?',
    options: [
      { id: 'opt-a', label: 'A', text: '2(1 + cos θ), giving 2(1 + cos θ) / [sin θ(1 + cos θ)] = 2/sin θ' },
      { id: 'opt-b', label: 'B', text: '2 sin θ, giving 2 / (1 + cos θ)' },
      { id: 'opt-c', label: 'C', text: '1 + 2 cos θ, leaving a non-cancelling term' },
      { id: 'opt-d', label: 'D', text: '2(1 − cos θ), giving 2 cot θ' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Numerator = sin² θ + (1 + cos θ)² = (sin² θ + cos² θ) + 1 + 2 cos θ = 2 + 2 cos θ = 2(1 + cos θ). Dividing by sin θ(1 + cos θ) leaves 2/sin θ = 2 cosec θ.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = [sin² θ + (1 + cos θ)²] / [sin θ(1 + cos θ)]' },
      { stepNumber: 2, calculation: '= (sin² θ + 1 + 2 cos θ + cos² θ) / [sin θ(1 + cos θ)]' },
      { stepNumber: 3, calculation: '= 2(1 + cos θ) / [sin θ(1 + cos θ)] = 2 / sin θ' },
      { stepNumber: 4, calculation: '= 2 cosec θ = RHS (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c9-ex1-q8',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 3,
    questionNumber: 8,
    shortLabel: '8',
    questionType: 'mcq',
    questionText:
      'If cos θ − sin θ = √2 sin θ, which key step proves cos θ + sin θ = √2 cos θ?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Divide both sides by cos θ to get 1 − tan θ = √2' },
      { id: 'opt-b', label: 'B', text: 'Square both sides to get cos² θ = sin² θ + 2 sin θ cos θ, then add cos² θ to both sides' },
      { id: 'opt-c', label: 'C', text: 'Add sin θ to both sides and subtract cos θ' },
      { id: 'opt-d', label: 'D', text: 'Multiply both sides by √2 to get 2 cos θ = 2 sin θ' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Squaring cos θ − sin θ = √2 sin θ gives cos² θ − 2 sin θ cos θ + sin² θ = 2 sin² θ ⇒ cos² θ = sin² θ + 2 sin θ cos θ. Adding cos² θ to both sides yields 2 cos² θ = (cos θ + sin θ)², so cos θ + sin θ = √2 cos θ.',
    steps: [
      { stepNumber: 1, calculation: 'Given: cos θ − sin θ = √2 sin θ' },
      { stepNumber: 2, calculation: 'Square both sides: cos² θ − 2 sin θ cos θ + sin² θ = 2 sin² θ' },
      { stepNumber: 3, calculation: 'Rearrange: cos² θ = sin² θ + 2 sin θ cos θ' },
      { stepNumber: 4, calculation: 'Add cos² θ to both sides: 2 cos² θ = cos² θ + 2 sin θ cos θ + sin² θ = (cos θ + sin θ)²' },
      { stepNumber: 5, calculation: 'Take square root: cos θ + sin θ = √2 cos θ (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c9-ex1-q9',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 3,
    questionNumber: 9,
    shortLabel: '9',
    questionType: 'mcq',
    questionText:
      'If tan θ = n tan φ and sin θ = m sin φ, which identity eliminates φ to prove cos² θ = (m² − 1)/(n² − 1)?',
    options: [
      { id: 'opt-a', label: 'A', text: 'sin² φ + cos² φ = 1 giving m² sin² θ + n² cos² θ = 1' },
      { id: 'opt-b', label: 'B', text: 'sec² φ − tan² φ = 1 giving m² − n² = 1' },
      { id: 'opt-c', label: 'C', text: 'cosec² φ − cot² φ = 1 giving m²/sin² θ − n² cos² θ/sin² θ = 1' },
      { id: 'opt-d', label: 'D', text: 'tan φ · cot φ = 1 giving mn = 1' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'From sin φ = sin θ/m and tan φ = tan θ/n, we get cosec φ = m/sin θ and cot φ = n cot θ = (n cos θ)/sin θ. Applying cosec² φ − cot² φ = 1 gives m² − n² cos² θ = sin² θ = 1 − cos² θ, hence cos² θ = (m² − 1)/(n² − 1).',
    steps: [
      { stepNumber: 1, calculation: 'cosec φ = m / sin θ  and  cot φ = n cot θ = (n cos θ) / sin θ' },
      { stepNumber: 2, calculation: 'Use cosec² φ − cot² φ = 1: m²/sin² θ − n² cos² θ/sin² θ = 1' },
      { stepNumber: 3, calculation: 'Multiply by sin² θ: m² − n² cos² θ = sin² θ = 1 − cos² θ' },
      { stepNumber: 4, calculation: 'm² − 1 = (n² − 1) cos² θ ⇒ cos² θ = (m² − 1)/(n² − 1) (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c9-ex1-q10',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 4,
    questionNumber: 10,
    shortLabel: '10',
    questionType: 'mcq',
    questionText:
      'If x = a cosec θ and y = b cot θ, which substitution proves x²/a² − y²/b² = 1?',
    options: [
      { id: 'opt-a', label: 'A', text: 'x/a = cosec θ, y/b = cot θ, then apply cosec² θ − cot² θ = 1' },
      { id: 'opt-b', label: 'B', text: 'x/a = sin θ, y/b = cos θ, then apply sin² θ − cos² θ = 1' },
      { id: 'opt-c', label: 'C', text: 'x/a = sec θ, y/b = tan θ, then apply sec² θ + tan² θ = 1' },
      { id: 'opt-d', label: 'D', text: 'ax = cosec θ, by = cot θ, then subtract' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Dividing gives x/a = cosec θ and y/b = cot θ. Squaring and subtracting: x²/a² − y²/b² = cosec² θ − cot² θ = 1.',
    steps: [
      { stepNumber: 1, calculation: 'From x = a cosec θ ⇒ x/a = cosec θ' },
      { stepNumber: 2, calculation: 'From y = b cot θ ⇒ y/b = cot θ' },
      { stepNumber: 3, calculation: 'Square and subtract: x²/a² − y²/b² = cosec² θ − cot² θ' },
      { stepNumber: 4, calculation: '= 1 (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c9-ex1-q11',
    exerciseId: 'cgbse-g10-math-c9-ex1',
    batchNumber: 4,
    questionNumber: 11,
    shortLabel: '11',
    questionType: 'mcq',
    questionText:
      'If x = r sin A cos C, y = r sin A sin C, and z = r cos A, how does x² + y² + z² simplify to r²?',
    options: [
      { id: 'opt-a', label: 'A', text: 'r² cos² A (cos² C + sin² C) + r² sin² A = r²' },
      { id: 'opt-b', label: 'B', text: 'r² sin² A (cos² C − sin² C) + r² cos² A = r²' },
      { id: 'opt-c', label: 'C', text: 'r² (sin A + cos A)² = r²' },
      { id: 'opt-d', label: 'D', text: 'r² sin² A (cos² C + sin² C) + r² cos² A = r²(sin² A + cos² A) = r²' },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'Factoring r² sin² A from x² + y² leaves (cos² C + sin² C) = 1. Adding z² = r² cos² A gives r²(sin² A + cos² A) = r².',
    steps: [
      { stepNumber: 1, calculation: 'x² + y² + z² = r² sin² A cos² C + r² sin² A sin² C + r² cos² A' },
      { stepNumber: 2, calculation: '= r² sin² A (cos² C + sin² C) + r² cos² A' },
      { stepNumber: 3, calculation: '= r² sin² A (1) + r² cos² A = r² (sin² A + cos² A)' },
      { stepNumber: 4, calculation: '= r² (1) = r² (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 9 Exercise 2 Questions (5 Trigonometric Equations)
 * Topic: Solving Trigonometric Equations (0° ≤ θ ≤ 90°)
 */
export const VERIFIED_TRIGO_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  // (i)
  {
    id: 'cgbse-g10-math-c9-ex2-q1',
    exerciseId: 'cgbse-g10-math-c9-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '(i)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve 2 cos² θ − √3 cos θ = 0 for 0° ≤ θ ≤ 90°. Enter both values of θ in degrees.',
    givenItems: [
      { label: 'Equation', value: '2 cos² θ − √3 cos θ = 0', tone: 'blue' },
      { label: 'Range', value: '0° ≤ θ ≤ 90°', tone: 'indigo' },
    ],
    fieldA: { label: 'First angle θ₁ (°)', placeholder: 'Enter angle', expected: '30', unitSuffix: '°' },
    fieldB: { label: 'Second angle θ₂ (°)', placeholder: 'Enter angle', expected: '90', unitSuffix: '°' },
    formulaHeading: 'cos θ (2 cos θ − √3) = 0',
    solutionWorking: [
      'Factor out cos θ: cos θ (2 cos θ − √3) = 0',
      'Case 1: cos θ = 0 ⇒ θ = 90°',
      'Case 2: 2 cos θ − √3 = 0 ⇒ cos θ = √3/2 ⇒ θ = 30°',
      'Therefore, θ = 30° or 90°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'cos θ (2 cos θ − √3) = 0' },
      { stepNumber: 2, calculation: 'Either cos θ = 0 ⇒ θ = 90°, or cos θ = √3/2 ⇒ θ = 30°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // (ii)
  {
    id: 'cgbse-g10-math-c9-ex2-q2',
    exerciseId: 'cgbse-g10-math-c9-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '(ii)',
    questionType: 'expression',
    questionText:
      'Solve 2 sin² θ − cos θ = 1 for 0° < θ < 90°. Find θ in degrees.',
    givenItems: [
      { label: 'Equation', value: '2 sin² θ − cos θ = 1', tone: 'blue' },
      { label: 'Range', value: '0° < θ < 90°', tone: 'indigo' },
    ],
    answerLabel: 'Angle θ (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '60',
    formulaHeading: 'sin² θ = 1 − cos² θ',
    solutionWorking: [
      'Substitute sin² θ = 1 − cos² θ: 2(1 − cos² θ) − cos θ = 1',
      '2 − 2 cos² θ − cos θ = 1 ⇒ 2 cos² θ + cos θ − 1 = 0',
      '(2 cos θ − 1)(cos θ + 1) = 0',
      'Since 0° < θ < 90°, cos θ ≠ −1, so cos θ = 1/2 ⇒ θ = 60°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2(1 − cos² θ) − cos θ = 1 ⇒ 2 cos² θ + cos θ − 1 = 0' },
      { stepNumber: 2, calculation: '(2 cos θ − 1)(cos θ + 1) = 0' },
      { stepNumber: 3, calculation: 'For 0° < θ < 90°: cos θ = 1/2 ⇒ θ = 60°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // (iii)
  {
    id: 'cgbse-g10-math-c9-ex2-q3',
    exerciseId: 'cgbse-g10-math-c9-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '(iii)',
    questionType: 'expression',
    questionText:
      'Solve 3 tan² θ = 2 sec² θ + 1 for 0° < θ < 90°. Find θ in degrees.',
    givenItems: [
      { label: 'Equation', value: '3 tan² θ = 2 sec² θ + 1', tone: 'blue' },
      { label: 'Range', value: '0° < θ < 90°', tone: 'indigo' },
    ],
    answerLabel: 'Angle θ (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '60',
    formulaHeading: 'sec² θ = 1 + tan² θ',
    solutionWorking: [
      '3 tan² θ = 2(1 + tan² θ) + 1 = 2 tan² θ + 3',
      'tan² θ = 3 ⇒ tan θ = √3 (since 0° < θ < 90°)',
      'Therefore, θ = 60°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '3 tan² θ = 2(1 + tan² θ) + 1' },
      { stepNumber: 2, calculation: '3 tan² θ − 2 tan² θ = 3 ⇒ tan² θ = 3' },
      { stepNumber: 3, calculation: 'Since 0° < θ < 90°: tan θ = √3 ⇒ θ = 60°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // (iv)
  {
    id: 'cgbse-g10-math-c9-ex2-q4',
    exerciseId: 'cgbse-g10-math-c9-ex2',
    batchNumber: 2,
    questionNumber: 4,
    shortLabel: '(iv)',
    questionType: 'dual-input',
    unorderedPair: true,
    questionText:
      'Solve cos² θ − 3 cos θ + 2 = sin² θ for 0° ≤ θ ≤ 90°. Enter both values of θ in degrees.',
    givenItems: [
      { label: 'Equation', value: 'cos² θ − 3 cos θ + 2 = sin² θ', tone: 'blue' },
      { label: 'Range', value: '0° ≤ θ ≤ 90°', tone: 'indigo' },
    ],
    fieldA: { label: 'First angle θ₁ (°)', placeholder: 'Enter angle', expected: '0', unitSuffix: '°' },
    fieldB: { label: 'Second angle θ₂ (°)', placeholder: 'Enter angle', expected: '60', unitSuffix: '°' },
    formulaHeading: 'sin² θ = 1 − cos² θ',
    solutionWorking: [
      'cos² θ − 3 cos θ + 2 = 1 − cos² θ',
      '2 cos² θ − 3 cos θ + 1 = 0',
      '(2 cos θ − 1)(cos θ − 1) = 0',
      'Either cos θ = 1 ⇒ θ = 0°, or cos θ = 1/2 ⇒ θ = 60°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: '2 cos² θ − 3 cos θ + 1 = 0' },
      { stepNumber: 2, calculation: '(2 cos θ − 1)(cos θ − 1) = 0' },
      { stepNumber: 3, calculation: 'Either cos θ = 1 ⇒ θ = 0°, or cos θ = 1/2 ⇒ θ = 60°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // (v)
  {
    id: 'cgbse-g10-math-c9-ex2-q5',
    exerciseId: 'cgbse-g10-math-c9-ex2',
    batchNumber: 2,
    questionNumber: 5,
    shortLabel: '(v)',
    questionType: 'expression',
    questionText:
      'Solve cos θ / (1 − sin θ) + cos θ / (1 + sin θ) = 4 for 0° ≤ θ < 90°. Find θ in degrees.',
    givenItems: [
      { label: 'Equation', value: 'cos θ/(1−sin θ) + cos θ/(1+sin θ) = 4', tone: 'blue' },
      { label: 'Range', value: '0° ≤ θ < 90°', tone: 'indigo' },
    ],
    answerLabel: 'Angle θ (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '60',
    formulaHeading: '1 − sin² θ = cos² θ',
    solutionWorking: [
      'cos θ · [(1 + sin θ) + (1 − sin θ)] / (1 − sin² θ) = 4',
      '2 cos θ / cos² θ = 4 ⇒ 2 / cos θ = 4',
      'cos θ = 1/2 = cos 60° ⇒ θ = 60°.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'cos θ (2) / (1 − sin² θ) = 4 ⇒ 2 cos θ / cos² θ = 4' },
      { stepNumber: 2, calculation: '2 / cos θ = 4 ⇒ cos θ = 1/2' },
      { stepNumber: 3, calculation: 'cos θ = 1/2 = cos 60° ⇒ θ = 60°' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Verified CGBSE Class 10 Mathematics Chapter 9 Exercise 3 Questions (22 items)
 * Topic: Complementary Angles
 */
export const VERIFIED_TRIGO_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  // Q1(i)
  {
    id: 'cgbse-g10-math-c9-ex3-q1-1',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'mcq',
    questionText:
      'Express sin 56° as a trigonometric ratio of an angle between 0° and 45°.',
    options: [
      { id: 'opt-a', label: 'A', text: 'sin 34°' },
      { id: 'opt-b', label: 'B', text: 'cos 34°' },
      { id: 'opt-c', label: 'C', text: 'cos 44°' },
      { id: 'opt-d', label: 'D', text: 'tan 34°' },
    ],
    correctOptionId: 'opt-b',
    explanation: 'sin 56° = sin(90° − 34°) = cos 34°.',
    steps: [{ stepNumber: 1, calculation: 'sin 56° = sin(90° − 34°) = cos 34°' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(ii)
  {
    id: 'cgbse-g10-math-c9-ex3-q1-2',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'mcq',
    questionText:
      'Express tan 81° as a trigonometric ratio of an angle between 0° and 45°.',
    options: [
      { id: 'opt-a', label: 'A', text: 'cot 9°' },
      { id: 'opt-b', label: 'B', text: 'tan 9°' },
      { id: 'opt-c', label: 'C', text: 'cot 19°' },
      { id: 'opt-d', label: 'D', text: 'sec 9°' },
    ],
    correctOptionId: 'opt-a',
    explanation: 'tan 81° = tan(90° − 9°) = cot 9°.',
    steps: [{ stepNumber: 1, calculation: 'tan 81° = tan(90° − 9°) = cot 9°' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q1(iii)
  {
    id: 'cgbse-g10-math-c9-ex3-q1-3',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText:
      'Express sec 73° as a trigonometric ratio of an angle between 0° and 45°.',
    options: [
      { id: 'opt-a', label: 'A', text: 'cos 17°' },
      { id: 'opt-b', label: 'B', text: 'sec 17°' },
      { id: 'opt-c', label: 'C', text: 'cosec 17°' },
      { id: 'opt-d', label: 'D', text: 'cosec 27°' },
    ],
    correctOptionId: 'opt-c',
    explanation: 'sec 73° = sec(90° − 17°) = cosec 17°.',
    steps: [{ stepNumber: 1, calculation: 'sec 73° = sec(90° − 17°) = cosec 17°' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(i)
  {
    id: 'cgbse-g10-math-c9-ex3-q2-1',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '2(i)',
    questionType: 'expression',
    questionText: 'Find the value of cos 80° / sin 10°.',
    givenItems: [{ label: 'Expression', value: 'cos 80° / sin 10°', tone: 'blue' }],
    answerLabel: 'Value',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '1',
    formulaHeading: 'cos(90° − θ) = sin θ',
    solutionWorking: 'cos 80° / sin 10° = cos(90° − 10°) / sin 10° = sin 10° / sin 10° = 1',
    steps: [{ stepNumber: 1, calculation: 'cos(90° − 10°) / sin 10° = sin 10° / sin 10° = 1' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(ii)
  {
    id: 'cgbse-g10-math-c9-ex3-q2-2',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '2(ii)',
    questionType: 'expression',
    questionText: 'Find the value of sin 37° / (2 cos 53°).',
    givenItems: [{ label: 'Expression', value: 'sin 37° / (2 cos 53°)', tone: 'blue' }],
    answerLabel: 'Value',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '1/2',
    alternateExpectedAnswers: ['0.5'],
    formulaHeading: 'cos(90° − θ) = sin θ',
    solutionWorking: 'sin 37° / (2 cos 53°) = sin 37° / [2 cos(90° − 37°)] = sin 37° / (2 sin 37°) = 1/2',
    steps: [{ stepNumber: 1, calculation: 'sin 37° / (2 sin 37°) = 1/2 = 0.5' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q2(iii)
  {
    id: 'cgbse-g10-math-c9-ex3-q2-3',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 1,
    questionNumber: 6,
    shortLabel: '2(iii)',
    questionType: 'expression',
    questionText: 'Find the value of 3 sin 17° sec 73°.',
    givenItems: [{ label: 'Expression', value: '3 sin 17° sec 73°', tone: 'blue' }],
    answerLabel: 'Value',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '3',
    formulaHeading: 'sec(90° − θ) = cosec θ = 1/sin θ',
    solutionWorking: '3 sin 17° sec(90° − 17°) = 3 sin 17° cosec 17° = 3 × 1 = 3',
    steps: [{ stepNumber: 1, calculation: '3 sin 17° · (1 / sin 17°) = 3' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(i)
  {
    id: 'cgbse-g10-math-c9-ex3-q3-1',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '3(i)',
    questionType: 'expression',
    questionText: 'Find the value of sin 64° − cos 26°.',
    givenItems: [{ label: 'Expression', value: 'sin 64° − cos 26°', tone: 'blue' }],
    answerLabel: 'Value',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '0',
    formulaHeading: 'sin(90° − θ) = cos θ',
    solutionWorking: 'sin(90° − 26°) − cos 26° = cos 26° − cos 26° = 0',
    steps: [{ stepNumber: 1, calculation: 'cos 26° − cos 26° = 0' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(ii)
  {
    id: 'cgbse-g10-math-c9-ex3-q3-2',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '3(ii)',
    questionType: 'expression',
    questionText: 'Find the value of 3 cos 80° cosec 10° + 2 cos 59° cosec 31°.',
    givenItems: [{ label: 'Expression', value: '3 cos 80° cosec 10° + 2 cos 59° cosec 31°', tone: 'blue' }],
    answerLabel: 'Value',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '5',
    formulaHeading: 'cos(90° − θ) · cosec θ = sin θ · cosec θ = 1',
    solutionWorking: '3 sin 10° cosec 10° + 2 sin 31° cosec 31° = 3(1) + 2(1) = 5',
    steps: [
      { stepNumber: 1, calculation: 'cos 80° = sin 10° and cos 59° = sin 31°' },
      { stepNumber: 2, calculation: '3(1) + 2(1) = 5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iii)
  {
    id: 'cgbse-g10-math-c9-ex3-q3-3',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '3(iii)',
    questionType: 'expression',
    questionText: 'Find the value of 2(cos 67° / sin 23°) − (tan 40° / cot 50°) + cos 0°.',
    givenItems: [{ label: 'Expression', value: '2(cos 67°/sin 23°) − (tan 40°/cot 50°) + cos 0°', tone: 'blue' }],
    answerLabel: 'Value',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '2',
    formulaHeading: 'cos 67° = sin 23°, tan 40° = cot 50°, cos 0° = 1',
    solutionWorking: '2(1) − 1 + 1 = 2',
    steps: [{ stepNumber: 1, calculation: '2(sin 23°/sin 23°) − (cot 50°/cot 50°) + 1 = 2 − 1 + 1 = 2' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(iv)
  {
    id: 'cgbse-g10-math-c9-ex3-q3-4',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 2,
    questionNumber: 10,
    shortLabel: '3(iv)',
    questionType: 'expression',
    questionText: 'Find the value of sin² 35° + sin² 55°.',
    givenItems: [{ label: 'Expression', value: 'sin² 35° + sin² 55°', tone: 'blue' }],
    answerLabel: 'Value',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '1',
    formulaHeading: 'sin 55° = cos 35°, sin² θ + cos² θ = 1',
    solutionWorking: 'sin² 35° + sin²(90° − 35°) = sin² 35° + cos² 35° = 1',
    steps: [{ stepNumber: 1, calculation: 'sin² 35° + cos² 35° = 1' }],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q3(v)
  {
    id: 'cgbse-g10-math-c9-ex3-q3-5',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 2,
    questionNumber: 11,
    shortLabel: '3(v)',
    questionType: 'expression',
    questionText: 'Find the value of (5 sin 35° / cos 55°) + (cos 55° / (2 sin 35°)) − 2 cos 60°.',
    givenItems: [{ label: 'Expression', value: '5 sin 35°/cos 55° + cos 55°/(2 sin 35°) − 2 cos 60°', tone: 'blue' }],
    answerLabel: 'Value',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '9/2',
    alternateExpectedAnswers: ['4.5'],
    formulaHeading: 'sin 35° = cos 55° and cos 60° = 1/2',
    solutionWorking: '5(1) + 1/2 − 2(1/2) = 5 + 1/2 − 1 = 4 + 1/2 = 9/2 = 4.5',
    steps: [
      { stepNumber: 1, calculation: '5(cos 55°/cos 55°) + (sin 35°/(2 sin 35°)) − 2(1/2)' },
      { stepNumber: 2, calculation: '= 5 + 1/2 − 1 = 9/2 = 4.5' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(i)
  {
    id: 'cgbse-g10-math-c9-ex3-q4-1',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '4(i)',
    questionType: 'mcq',
    questionText:
      'To prove sin 63° cos 27° + cos 63° sin 27° = 1, which substitution directly produces a Pythagorean identity?',
    options: [
      { id: 'opt-a', label: 'A', text: 'sin 63° = cos 27° and cos 63° = sin 27° → cos² 27° + sin² 27° = 1' },
      { id: 'opt-b', label: 'B', text: 'sin 63° = sin 27° and cos 63° = cos 27°' },
      { id: 'opt-c', label: 'C', text: 'sin 63° = −cos 27° and cos 63° = sin 27°' },
      { id: 'opt-d', label: 'D', text: 'Replace 27° with 60° − 33°' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Since 63° = 90° − 27°, sin 63° = cos 27° and cos 63° = sin 27°. The LHS becomes cos² 27° + sin² 27° = 1 = RHS.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = sin(90° − 27°) cos 27° + cos(90° − 27°) sin 27°' },
      { stepNumber: 2, calculation: '= cos² 27° + sin² 27° = 1 = RHS (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(ii)
  {
    id: 'cgbse-g10-math-c9-ex3-q4-2',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 3,
    questionNumber: 13,
    shortLabel: '4(ii)',
    questionType: 'mcq',
    questionText:
      'To prove tan 15° tan 36° tan 45° tan 54° tan 75° = 1, how should the factors be paired?',
    options: [
      { id: 'opt-a', label: 'A', text: '(tan 15° tan 36°)(tan 54° tan 75°) tan 45°' },
      { id: 'opt-b', label: 'B', text: '(tan 15° cot 15°)(tan 36° cot 36°) tan 45° = 1 × 1 × 1 = 1' },
      { id: 'opt-c', label: 'C', text: '(tan 15° tan 45°)(tan 36° tan 75°) tan 54°' },
      { id: 'opt-d', label: 'D', text: 'Set all five tangents equal to 1' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Since tan 75° = cot 15° and tan 54° = cot 36°, pairing complementary angles yields (tan 15° cot 15°)(tan 36° cot 36°)(1) = 1.',
    steps: [
      { stepNumber: 1, calculation: 'tan 75° = tan(90° − 15°) = cot 15°  and  tan 54° = tan(90° − 36°) = cot 36°' },
      { stepNumber: 2, calculation: 'LHS = (tan 15° cot 15°)(tan 36° cot 36°) tan 45° = 1 · 1 · 1 = 1 = RHS' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q4(iii)
  {
    id: 'cgbse-g10-math-c9-ex3-q4-3',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 3,
    questionNumber: 14,
    shortLabel: '4(iii)',
    questionType: 'mcq',
    questionText:
      'To prove sin² 85° + sin² 80° + sin² 10° + sin² 5° = 2, which grouping proves the identity?',
    options: [
      { id: 'opt-a', label: 'A', text: '(sin² 85° + sin² 80°) + (sin² 10° + sin² 5°)' },
      { id: 'opt-b', label: 'B', text: '(sin² 85° − cos² 5°) + (sin² 80° − cos² 10°)' },
      { id: 'opt-c', label: 'C', text: '(cos² 5° + sin² 5°) + (cos² 10° + sin² 10°) = 1 + 1 = 2' },
      { id: 'opt-d', label: 'D', text: '2(sin² 85° + sin² 10°)' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Using sin 85° = cos 5° and sin 80° = cos 10°, group complementary pairs: (cos² 5° + sin² 5°) + (cos² 10° + sin² 10°) = 1 + 1 = 2.',
    steps: [
      { stepNumber: 1, calculation: 'sin 85° = cos 5°  and  sin 80° = cos 10°' },
      { stepNumber: 2, calculation: 'LHS = (cos² 5° + sin² 5°) + (cos² 10° + sin² 10°) = 1 + 1 = 2 = RHS' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q5
  {
    id: 'cgbse-g10-math-c9-ex3-q5',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 3,
    questionNumber: 15,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'To prove sin(90° − θ) cos(90° − θ) = tan θ / [1 + cot²(90° − θ)], what common expression do both LHS and RHS reduce to?',
    options: [
      { id: 'opt-a', label: 'A', text: 'sin θ / cos θ' },
      { id: 'opt-b', label: 'B', text: 'sin² θ + cos² θ' },
      { id: 'opt-c', label: 'C', text: 'cos θ / sin θ' },
      { id: 'opt-d', label: 'D', text: 'sin θ cos θ' },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'LHS = cos θ · sin θ = sin θ cos θ. RHS = tan θ / (1 + tan² θ) = tan θ / sec² θ = (sin θ/cos θ) · cos² θ = sin θ cos θ = LHS.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = sin(90° − θ) cos(90° − θ) = cos θ sin θ' },
      { stepNumber: 2, calculation: 'RHS = tan θ / (1 + tan² θ) = tan θ / sec² θ' },
      { stepNumber: 3, calculation: '= (sin θ / cos θ) · cos² θ = sin θ cos θ = LHS (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q6
  {
    id: 'cgbse-g10-math-c9-ex3-q6',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 3,
    questionNumber: 16,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'In proving cos θ / [sec(90° − θ) + 1] + sin(90° − θ) / (cosec θ − 1) = 2 cot(90° − θ), what does the LHS simplify to?',
    options: [
      { id: 'opt-a', label: 'A', text: '2 tan θ = 2 cot(90° − θ)' },
      { id: 'opt-b', label: 'B', text: '2 cot θ = 2 tan(90° − θ)' },
      { id: 'opt-c', label: 'C', text: '2 sec θ' },
      { id: 'opt-d', label: 'D', text: '2 cosec θ' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Using sec(90° − θ) = cosec θ and sin(90° − θ) = cos θ, LHS = cos θ · (2 cosec θ)/(cosec² θ − 1) = 2 cos θ · (1/sin θ) / cot² θ = 2 cot θ / cot² θ = 2 tan θ = 2 cot(90° − θ).',
    steps: [
      { stepNumber: 1, calculation: 'LHS = cos θ/(cosec θ + 1) + cos θ/(cosec θ − 1)' },
      { stepNumber: 2, calculation: '= cos θ · [2 cosec θ / (cosec² θ − 1)] = 2 cos θ cosec θ / cot² θ' },
      { stepNumber: 3, calculation: '= 2 cot θ / cot² θ = 2 / cot θ = 2 tan θ' },
      { stepNumber: 4, calculation: '= 2 cot(90° − θ) = RHS (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q7
  {
    id: 'cgbse-g10-math-c9-ex3-q7',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 4,
    questionNumber: 17,
    shortLabel: '7',
    questionType: 'mcq',
    questionText:
      'To prove tan(90° − θ) / (cosec² θ · tan θ) = cos² θ, what does tan(90° − θ) / tan θ simplify to?',
    options: [
      { id: 'opt-a', label: 'A', text: '1' },
      { id: 'opt-b', label: 'B', text: 'cot² θ, which multiplied by sin² θ gives cos² θ' },
      { id: 'opt-c', label: 'C', text: 'tan² θ, which multiplied by sin² θ gives cos² θ' },
      { id: 'opt-d', label: 'D', text: 'sec² θ' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'tan(90° − θ) = cot θ, so cot θ / tan θ = cot² θ. Also 1/cosec² θ = sin² θ. Thus LHS = cot² θ · sin² θ = (cos² θ/sin² θ) · sin² θ = cos² θ = RHS.',
    steps: [
      { stepNumber: 1, calculation: 'LHS = [cot θ / tan θ] · (1 / cosec² θ)' },
      { stepNumber: 2, calculation: '= cot² θ · sin² θ = (cos² θ / sin² θ) · sin² θ' },
      { stepNumber: 3, calculation: '= cos² θ = RHS (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q8
  {
    id: 'cgbse-g10-math-c9-ex3-q8',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 4,
    questionNumber: 18,
    shortLabel: '8',
    questionType: 'mcq',
    questionText:
      'If sin A = cos B for acute angles A and B, which step proves A + B = 90°?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Rewrite cos B as sin(90° − B) ⇒ A = 90° − B ⇒ A + B = 90°' },
      { id: 'opt-b', label: 'B', text: 'Rewrite cos B as cos(90° − A) ⇒ B = 90° + A' },
      { id: 'opt-c', label: 'C', text: 'Square both sides to get sin² A + cos² B = 1' },
      { id: 'opt-d', label: 'D', text: 'Divide both sides by cos B to get tan A = 1' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Since cos B = sin(90° − B), the equation sin A = sin(90° − B) with acute angles gives A = 90° − B, hence A + B = 90°.',
    steps: [
      { stepNumber: 1, calculation: 'sin A = cos B = sin(90° − B)' },
      { stepNumber: 2, calculation: 'Since A and B are acute: A = 90° − B ⇒ A + B = 90° (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q9
  {
    id: 'cgbse-g10-math-c9-ex3-q9',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 4,
    questionNumber: 19,
    shortLabel: '9',
    questionType: 'expression',
    questionText:
      'If cosec 2A = sec(A − 36°), where 2A is an acute angle, find the value of A in degrees.',
    givenItems: [
      { label: 'Equation', value: 'cosec 2A = sec(A − 36°)', tone: 'blue' },
      { label: 'Condition', value: '2A is acute', tone: 'indigo' },
    ],
    answerLabel: 'Angle A (°)',
    answerPlaceholder: 'Enter angle',
    unitSuffix: '°',
    expectedAnswer: '42',
    formulaHeading: 'cosec θ = sec(90° − θ)',
    solutionWorking: [
      'sec(90° − 2A) = sec(A − 36°)',
      '90° − 2A = A − 36° ⇒ 3A = 126° ⇒ A = 42°.',
      'Check: 2A = 84°, which is acute.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'cosec 2A = sec(90° − 2A) = sec(A − 36°)' },
      { stepNumber: 2, calculation: '90° − 2A = A − 36° ⇒ 3A = 126°' },
      { stepNumber: 3, calculation: 'A = 42° (2A = 84°, acute)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q10
  {
    id: 'cgbse-g10-math-c9-ex3-q10',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 4,
    questionNumber: 20,
    shortLabel: '10',
    questionType: 'mcq',
    questionText:
      'If A + B = 90°, sec A = a, and cot B = b, which step proves a² − b² = 1?',
    options: [
      { id: 'opt-a', label: 'A', text: 'cot B = cot(90° − A) = cot A, so sec² A − cot² A = 1' },
      { id: 'opt-b', label: 'B', text: 'B = 90° − A ⇒ cot B = cot(90° − A) = tan A, so a² − b² = sec² A − tan² A = 1' },
      { id: 'opt-c', label: 'C', text: 'sec A = cosec B, so cosec² B − cot² B = b² − a²' },
      { id: 'opt-d', label: 'D', text: 'Multiply a and b to get a² + b² = 1' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Since A + B = 90°, B = 90° − A. Therefore b = cot B = cot(90° − A) = tan A. Substituting into a² − b² gives sec² A − tan² A = 1.',
    steps: [
      { stepNumber: 1, calculation: 'Given A + B = 90° ⇒ B = 90° − A' },
      { stepNumber: 2, calculation: 'b = cot B = cot(90° − A) = tan A, and a = sec A' },
      { stepNumber: 3, calculation: 'a² − b² = sec² A − tan² A = 1 (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q11
  {
    id: 'cgbse-g10-math-c9-ex3-q11',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 4,
    questionNumber: 21,
    shortLabel: '11',
    questionType: 'mcq',
    questionText:
      'If A, B, C are interior angles of △ABC, which step proves tan((B + C)/2) = cot(A/2)?',
    options: [
      { id: 'opt-a', label: 'A', text: 'B + C = 180° − A ⇒ (B + C)/2 = 90° − A/2 ⇒ tan(90° − A/2) = cot(A/2)' },
      { id: 'opt-b', label: 'B', text: 'B + C = 90° − A ⇒ (B + C)/2 = 45° − A/2' },
      { id: 'opt-c', label: 'C', text: 'B + C = 180° + A ⇒ tan(90° + A/2) = cot(A/2)' },
      { id: 'opt-d', label: 'D', text: 'A + B + C = 360° ⇒ (B + C)/2 = 180° − A/2' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'In △ABC, A + B + C = 180° ⇒ B + C = 180° − A ⇒ (B + C)/2 = 90° − A/2. Taking tan of both sides gives tan((B + C)/2) = tan(90° − A/2) = cot(A/2).',
    steps: [
      { stepNumber: 1, calculation: 'A + B + C = 180° ⇒ B + C = 180° − A' },
      { stepNumber: 2, calculation: 'Divide by 2: (B + C)/2 = 90° − A/2' },
      { stepNumber: 3, calculation: 'Apply tan: tan((B + C)/2) = tan(90° − A/2) = cot(A/2) (hence proved)' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  // Q12
  {
    id: 'cgbse-g10-math-c9-ex3-q12',
    exerciseId: 'cgbse-g10-math-c9-ex3',
    batchNumber: 4,
    questionNumber: 22,
    shortLabel: '12',
    questionType: 'expression',
    questionText:
      'If sec 34° = x, express cot² 56° + cosec 56° in terms of x.',
    givenItems: [
      { label: 'Given', value: 'sec 34° = x', tone: 'blue' },
      { label: 'Find', value: 'cot² 56° + cosec 56°', tone: 'indigo' },
    ],
    answerLabel: 'Expression in x',
    answerPlaceholder: 'Enter expression',
    expectedAnswer: 'x^2 + x - 1',
    formulaHeading: '56° = 90° − 34°, tan² θ = sec² θ − 1',
    solutionWorking: [
      'cot 56° = cot(90° − 34°) = tan 34°, and cosec 56° = cosec(90° − 34°) = sec 34°.',
      'cot² 56° + cosec 56° = tan² 34° + sec 34° = (sec² 34° − 1) + sec 34° = x² + x − 1.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'cot 56° = tan 34°  and  cosec 56° = sec 34°' },
      { stepNumber: 2, calculation: 'cot² 56° + cosec 56° = tan² 34° + sec 34°' },
      { stepNumber: 3, calculation: '= (sec² 34° − 1) + sec 34° = x² + x − 1' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
