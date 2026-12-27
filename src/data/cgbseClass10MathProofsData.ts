/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  InteractiveExerciseQuestion,
  PolynomialExerciseInfo,
} from './cgbseClass10MathPolynomialsData';

export const PROOFS_CHAPTER_ID = 'cgbse-g10-math-c14';

export const PROOFS_STORAGE_KEY_PREFIX =
  'nieve_cgbse_g10_math_proofs_questions_';

export const PROOFS_EXERCISES: PolynomialExerciseInfo[] = [
  {
    id: 'cgbse-g10-math-c14-ex1',
    exerciseNumber: 1,
    title: 'Exercise 1: Mathematical Statements, Axioms & Definitions',
    description:
      'Evaluating truth values of mathematical statements, applying axioms and definitions, and identifying permissible rational values.',
  },
  {
    id: 'cgbse-g10-math-c14-ex2',
    exerciseNumber: 2,
    title: 'Exercise 2: Logical Implications, Counterexamples & Negations',
    description:
      'Symbolic form, counterexamples, quantifiers, negations, and one-way vs. two-way implications.',
  },
  {
    id: 'cgbse-g10-math-c14-ex3',
    exerciseNumber: 3,
    title: 'Exercise 3: Deductive Proofs & Algebraic Identities',
    description:
      'Step-by-step deductive proofs for polygon angles, arithmetic progressions, consecutive integers, and divisibility.',
  },
];

/**
 * Exercise 1: Mathematical Statements, Axioms & Definitions (15 Qs)
 * Note: True/False statement checks use binary Yes/No `mcq` so the existing
 * ExerciseQuestionRenderer UI shell remains unmodified (its `verify-boolean`
 * renderer requires a hardcoded polynomial remainder input).
 */
export const VERIFIED_PROOFS_EX1_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c14-ex1-q1-1',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1(i)',
    questionType: 'mcq',
    questionText:
      'Is the statement "The sum of the interior angles of a quadrilateral is 350°" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'False. A quadrilateral divides into 2 triangles, so the sum of its interior angles is 2 × 180° = 360°, not 350°.',
    steps: [
      { stepNumber: 1, calculation: 'Formula: interior angle sum of an n-gon = (n − 2) × 180°.' },
      { stepNumber: 2, calculation: 'For a quadrilateral (n = 4): (4 − 2) × 180° = 360° ≠ 350°.' },
      { stepNumber: 3, calculation: 'Conclusion: No — the statement is False.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q1-2',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '1(ii)',
    questionType: 'mcq',
    questionText:
      'Is the statement "For any real number x, x² ≥ 0" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'True. The square of any positive real number is positive, the square of any negative real number is positive, and 0² = 0, so x² ≥ 0 for all x ∈ R.',
    steps: [
      { stepNumber: 1, calculation: 'If x > 0, then x² = x · x > 0.' },
      { stepNumber: 2, calculation: 'If x = 0, then x² = 0.' },
      { stepNumber: 3, calculation: 'If x < 0, then (−) × (−) = (+), so x² > 0. Hence x² ≥ 0 ∀ x ∈ R (True).' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q1-3',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '1(iii)',
    questionType: 'mcq',
    questionText:
      'Is the statement "The sum of two even numbers is always an even number" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'True. Writing two even integers as 2k₁ and 2k₂ gives 2k₁ + 2k₂ = 2(k₁ + k₂), which is always a multiple of 2 (even).',
    steps: [
      { stepNumber: 1, calculation: 'Let the two even numbers be 2k₁ and 2k₂, where k₁, k₂ ∈ I.' },
      { stepNumber: 2, calculation: 'Sum = 2k₁ + 2k₂ = 2(k₁ + k₂).' },
      { stepNumber: 3, calculation: 'Since k₁ + k₂ ∈ I, the sum is always divisible by 2 (True).' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q1-4',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '1(iv)',
    questionType: 'mcq',
    questionText:
      'Is the statement "All prime numbers are odd" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'False. The number 2 is a prime number (its only positive divisors are 1 and 2), and 2 is even.',
    steps: [
      { stepNumber: 1, calculation: 'Test with counterexample: 2.' },
      { stepNumber: 2, calculation: '2 has exactly two positive factors (1 and 2), so 2 is prime, yet 2 is even.' },
      { stepNumber: 3, calculation: 'Conclusion: No — the statement is False.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q1-5',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '1(v)',
    questionType: 'mcq',
    questionText:
      'Is the statement "3n + 1 > 4 for every natural number n ∈ N" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'False. For the natural number n = 1, 3(1) + 1 = 4, which is NOT strictly greater than 4.',
    steps: [
      { stepNumber: 1, calculation: 'Test with counterexample: n = 1 ∈ N.' },
      { stepNumber: 2, calculation: '3n + 1 = 3(1) + 1 = 4, and 4 > 4 is false.' },
      { stepNumber: 3, calculation: 'Conclusion: No — the statement is False (only 3n + 1 ≥ 4 holds for all n ∈ N).' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q1-6',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '1(vi)',
    questionType: 'mcq',
    questionText:
      'Is the statement "x² > 0 for every real number x" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'False. For x = 0 ∈ R, x² = 0² = 0, which is not strictly greater than 0.',
    steps: [
      { stepNumber: 1, calculation: 'Test with counterexample: x = 0 ∈ R.' },
      { stepNumber: 2, calculation: 'x² = 0² = 0, and 0 > 0 is false.' },
      { stepNumber: 3, calculation: 'Conclusion: No — only x² ≥ 0 holds for every real number.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q1-7',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '1(vii)',
    questionType: 'mcq',
    questionText:
      'Is the statement "(a + b) + c = a + (b + c), ∀ a, b, c ∈ N" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'True. Addition of natural numbers obeys the associative law: regrouping addends never changes the sum.',
    steps: [
      { stepNumber: 1, calculation: 'By the associative property of addition on N, (a + b) + c = a + (b + c).' },
      { stepNumber: 2, calculation: 'Example check: a = 2, b = 3, c = 4 ⇒ (2 + 3) + 4 = 9 and 2 + (3 + 4) = 9.' },
      { stepNumber: 3, calculation: 'Conclusion: Yes — the statement is True.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q1-8',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '1(viii)',
    questionType: 'mcq',
    questionText:
      'Is the statement "(p − q) + r = p − (q + r), ∀ p, q, r ∈ Q" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'False. LHS = p − q + r whereas RHS = p − q − r. For example, p = 5, q = 2, r = 1 gives LHS = 4 ≠ 2 = RHS.',
    steps: [
      { stepNumber: 1, calculation: 'Expand both sides: LHS = p − q + r; RHS = p − q − r.' },
      { stepNumber: 2, calculation: 'Counterexample (p = 5, q = 2, r = 1): LHS = (5 − 2) + 1 = 4; RHS = 5 − (2 + 1) = 2.' },
      { stepNumber: 3, calculation: 'Since 4 ≠ 2, the statement is False.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q1-9',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '1(ix)',
    questionType: 'mcq',
    questionText:
      'Is the statement "(x + y) − z = x + (y − z), ∀ x, y, z ∈ R" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'True. By associativity of real addition (treating −z as + (−z)), both sides simplify identically to x + y − z.',
    steps: [
      { stepNumber: 1, calculation: 'Rewrite subtraction as adding the additive inverse: (x + y) + (−z) = x + (y + (−z)).' },
      { stepNumber: 2, calculation: 'Both sides equal x + y − z for all x, y, z ∈ R.' },
      { stepNumber: 3, calculation: 'Conclusion: Yes — the statement is True.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q2',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 2,
    questionNumber: 10,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'Given 5 axioms/theorems/definitions — (1) Whole > part, (2) All sides unequal ⇒ scalene, (3) Odd integer n = 2k + 1, (4) Equal corresponding sides ⇒ congruent triangles, (5) Things equal to the same thing are equal — match the valid deductions for: (i) RS = XY, ST = YZ, TR = ZX; (ii) AB/2 = AC; (iii) l = (k+5)/2 & 2m = k+5; (iv) DE ≠ EF ≠ FD; (v) 141 is odd.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '(i) △RST ≅ △XYZ; (ii) AB > AC; (iii) l = m; (iv) △DEF is scalene; (v) 141 = 2(70) + 1',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '(i) △RST ~ △XYZ only; (ii) AB < AC; (iii) l = 2m; (iv) △DEF is equilateral; (v) 141 = 2(70)',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '(i) △RST ≅ △XYZ; (ii) AB = AC; (iii) l = m; (iv) △DEF is isosceles; (v) 141 = 2(71) + 1',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '(i) RS > XY; (ii) AB > AC; (iii) l + m = k + 5; (iv) △DEF is scalene; (v) 141 = 2(69) + 1',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Each deduction follows directly from its matching axiom, theorem, or definition.',
    steps: [
      { stepNumber: 1, calculation: '(i) By rule (4), RS = XY, ST = YZ, TR = ZX ⇒ △RST ≅ △XYZ (SSS).' },
      { stepNumber: 2, calculation: '(ii) AC = AB/2 is a part of whole AB; by rule (1), AB > AC.' },
      { stepNumber: 3, calculation: '(iii) From 2m = k + 5 we get m = (k + 5)/2; since l = (k + 5)/2 too, rule (5) gives l = m.' },
      { stepNumber: 4, calculation: '(iv) By rule (2), DE ≠ EF ≠ FD ⇒ △DEF is scalene. (v) By rule (3), 141 = 2(70) + 1 with k = 70.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q3',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'Let n₁ = 2k₁ and n₂ = 2k₂ be two even integers (k₁, k₂ ∈ I). What are n₁ × n₂, n₁ + n₂, and their parity?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'n₁ × n₂ = 4k₁k₂ (odd) and n₁ + n₂ = 2(k₁ + k₂) (even)',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'n₁ × n₂ = 2(k₁ + k₂) (even) and n₁ + n₂ = 4k₁k₂ (odd)',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'n₁ × n₂ = 4k₁k₂ = 2(2k₁k₂) (even) and n₁ + n₂ = 2(k₁ + k₂) (even), since both are multiples of 2',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'n₁ × n₂ = k₁k₂ (may be odd) and n₁ + n₂ = k₁ + k₂ (may be odd)',
      },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Both the product 2(2k₁k₂) and the sum 2(k₁ + k₂) factor out a 2 with an integer cofactor, so both are even integers.',
    steps: [
      { stepNumber: 1, calculation: 'Product: n₁ × n₂ = (2k₁)(2k₂) = 4k₁k₂ = 2(2k₁k₂). Since 2k₁k₂ ∈ I, n₁ × n₂ is even.' },
      { stepNumber: 2, calculation: 'Sum: n₁ + n₂ = 2k₁ + 2k₂ = 2(k₁ + k₂). Since k₁ + k₂ ∈ I, n₁ + n₂ is even.' },
      { stepNumber: 3, calculation: 'Conclusion: both n₁ × n₂ and n₁ + n₂ are even.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q4',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'A quadratic equation has the standard form ax² + bx + c = 0 (a, b, c ∈ R, a ≠ 0). Which of (i) ax² − bx + c = 0, (ii) bx + c = 0, (iii) ax² + c = 0, (iv) ax² = 0, and (v) bx = 0 are quadratic equations?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Only (i) and (iii); (iv) is not quadratic because b = c = 0',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Only (i), (iii), and (iv) (each has degree 2 with a ≠ 0); (ii) and (v) are not quadratic',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'All five (i)–(v) are quadratic equations',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Only (i) is quadratic because all three terms must be non-zero',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'The only requirement for a quadratic equation is that the coefficient of x² is non-zero (a ≠ 0). Coefficients b and c may be any real numbers, including zero.',
    steps: [
      { stepNumber: 1, calculation: '(i) ax² − bx + c = 0: degree 2, coefficient of x² is a ≠ 0 ⇒ Quadratic.' },
      { stepNumber: 2, calculation: '(ii) bx + c = 0 and (v) bx = 0: coefficient of x² is 0 (linear, not degree 2) ⇒ NOT quadratic.' },
      { stepNumber: 3, calculation: '(iii) ax² + c = 0 (b = 0) and (iv) ax² = 0 (b = c = 0): both have a ≠ 0 ⇒ Quadratic.' },
      { stepNumber: 4, calculation: 'Conclusion: Only (i), (iii), and (iv) are quadratic equations.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q5-1',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 3,
    questionNumber: 13,
    shortLabel: '5(i–iii)',
    questionType: 'mcq',
    questionText:
      'Using the definition Q = {p/q : p, q ∈ I, q ≠ 0}, determine whether 6/0 and 81/1 are rational numbers.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Both 6/0 and 81/1 are rational numbers',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '6/0 IS rational; 81/1 is NOT rational',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Neither 6/0 nor 81/1 is rational',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '6/0 is NOT rational (denominator is 0); 81/1 IS rational (both 81 and 1 are integers and 1 ≠ 0)',
      },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'By definition of Q, the denominator q cannot be 0. Thus 6/0 is undefined (not rational), while 81/1 satisfies p = 81 ∈ I, q = 1 ∈ I, q ≠ 0 (rational).',
    steps: [
      { stepNumber: 1, calculation: 'Check 6/0: p = 6 ∈ I, q = 0. Fails the condition q ≠ 0 ⇒ NOT rational (undefined).' },
      { stepNumber: 2, calculation: 'Check 81/1: p = 81 ∈ I, q = 1 ∈ I, and q = 1 ≠ 0 ⇒ IS rational.' },
      { stepNumber: 3, calculation: 'Conclusion: 6/0 is NOT rational; 81/1 IS rational.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q5-4',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 3,
    questionNumber: 14,
    shortLabel: '5(iv)',
    questionType: 'expression',
    questionText:
      'In the rational expression (b + 9) / (a − 5) where a, b ∈ N, which value of a is NOT permissible?',
    givenItems: [
      { label: 'Expression', value: '(b + 9)/(a − 5)', tone: 'blue' },
      { label: 'Condition', value: 'Denominator ≠ 0', tone: 'indigo' },
    ],
    answerLabel: 'Impermissible value of a',
    answerPlaceholder: 'Enter value',
    expectedAnswer: '5',
    formulaHeading: 'Denominator cannot be zero',
    solutionWorking: [
      'A rational expression is undefined when its denominator equals 0.',
      'Set a − 5 = 0 ⇒ a = 5.',
      'Therefore a = 5 is NOT permissible.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'For (b + 9)/(a − 5) to be defined, denominator a − 5 ≠ 0.' },
      { stepNumber: 2, calculation: 'Solve a − 5 = 0 ⇒ a = 5.' },
      { stepNumber: 3, calculation: 'Hence a = 5 is NOT permissible.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex1-q5-5',
    exerciseId: 'cgbse-g10-math-c14-ex1',
    batchNumber: 3,
    questionNumber: 15,
    shortLabel: '5(v)',
    questionType: 'dual-input',
    questionText:
      'In the rational expression (p² + 7) / (q² − 25), enter the two values of q that are NOT permissible (in any order).',
    givenItems: [
      { label: 'Expression', value: '(p² + 7)/(q² − 25)', tone: 'blue' },
      { label: 'Condition', value: 'q² − 25 ≠ 0', tone: 'indigo' },
    ],
    fieldA: {
      label: 'First value of q',
      placeholder: 'Enter value',
      expected: '5',
      mode: 'numeric',
    },
    fieldB: {
      label: 'Second value of q',
      placeholder: 'Enter value',
      expected: '-5',
      mode: 'numeric',
    },
    unorderedPair: true,
    formulaHeading: 'Set denominator equal to zero',
    solutionWorking: [
      'Set q² − 25 = 0 ⇒ q² = 25 ⇒ q = ±5.',
      'Factoring confirms: (q − 5)(q + 5) = 0 ⇒ q = 5 or q = −5.',
    ].join('\n'),
    steps: [
      { stepNumber: 1, calculation: 'Denominator q² − 25 must not equal 0.' },
      { stepNumber: 2, calculation: 'q² − 25 = (q − 5)(q + 5) = 0.' },
      { stepNumber: 3, calculation: 'Therefore q = 5 and q = −5 are NOT permissible.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 2: Logical Implications, Counterexamples & Negations (12 Qs)
 */
export const VERIFIED_PROOFS_EX2_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c14-ex2-q1',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'Express in symbolic mathematical form: (i) Integers are closed under multiplication, and (ii) Subtraction of rational numbers is not commutative.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '(i) a · b ∈ I, ∀ a, b ∈ I; (ii) p − q ≠ q − p (for p ≠ q, p, q ∈ Q)',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '(i) a + b ∈ I, ∀ a, b ∈ I; (ii) p − q = q − p, ∀ p, q ∈ Q',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '(i) a · b ∉ I, ∀ a, b ∈ I; (ii) p ÷ q ≠ q ÷ p, ∀ p, q ∈ Q',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '(i) a · b ∈ N, ∀ a, b ∈ I; (ii) p + q ≠ q + p, ∀ p, q ∈ Q',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Closure of integers under multiplication means a · b ∈ I for every pair a, b ∈ I. Non-commutativity of rational subtraction means p − q ≠ q − p whenever p ≠ q.',
    steps: [
      { stepNumber: 1, calculation: '(i) "Integers are closed under multiplication": a · b ∈ I, ∀ a, b ∈ I.' },
      { stepNumber: 2, calculation: '(ii) "Subtraction of rational numbers is not commutative": p − q ≠ q − p (for p ≠ q, p, q ∈ Q).' },
      { stepNumber: 3, calculation: 'Example for (ii): 5 − 2 = 3 ≠ −3 = 2 − 5.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q2a',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2(a)',
    questionType: 'mcq',
    questionText:
      'Analyze the statement "n³ ≥ n, ∀ n ∈ Q". Which full evaluation of its truth across Q, N, √2/7, and I is mathematically accurate?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'True over all Q, true over N, and √2/7 can be substituted because it is a fraction',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'False over N (fails at n = 1) but true over all negative integers I',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'False over Q (fails at n = 1/2 since 1/8 < 1/2 and at n = −2); true for all natural numbers (and for −1 ≤ n ≤ 0 or n ≥ 1); n = √2/7 cannot be substituted because √2/7 is irrational (∉ Q); also false over all integers I (fails for negative integers like p = −2)',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'False over Q only at n = 0; true for all other rationals including n = 1/2 and n = −2',
      },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Factoring n³ − n = n(n − 1)(n + 1) shows n³ ≥ n holds when n ≥ 1 or −1 ≤ n ≤ 0, and fails when 0 < n < 1 (e.g., n = 1/2) or n < −1 (e.g., n = −2). Also √2/7 is irrational, so it is outside the domain Q.',
    steps: [
      { stepNumber: 1, calculation: 'Check n = 1/2 ∈ Q: (1/2)³ = 1/8 < 1/2 ⇒ False over Q.' },
      { stepNumber: 2, calculation: 'Check n = −2 ∈ I ⊂ Q: (−2)³ = −8 < −2 ⇒ False over I as well.' },
      { stepNumber: 3, calculation: 'Check domain N: for every n ≥ 1, n(n − 1)(n + 1) ≥ 0 ⇒ True for all n ∈ N (and also for −1 ≤ n ≤ 0).' },
      { stepNumber: 4, calculation: 'Check n = √2/7: since √2 is irrational, √2/7 ∉ Q, so it cannot be substituted into a statement quantified over Q.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q2b',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '2(b)',
    questionType: 'mcq',
    questionText:
      'Consider the statement "x² = 1 ⇒ x = 1" ("If the square of a number is 1, then the number is 1"). Is this statement true for all integers/real numbers (including x ∉ N)?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'False over integers I and real numbers R because x = −1 is a counterexample: (−1)² = 1, yet x = −1 ≠ 1. The implication is true only if the domain is restricted to natural numbers (x ∈ N).',
    steps: [
      { stepNumber: 1, calculation: 'Solve x² = 1 over I or R: x² − 1 = (x − 1)(x + 1) = 0 ⇒ x = 1 or x = −1.' },
      { stepNumber: 2, calculation: 'Counterexample: x = −1 satisfies (−1)² = 1, yet x ≠ 1.' },
      { stepNumber: 3, calculation: 'Conclusion: No — False over I or R (true only if restricted to x ∈ N).' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q3-1',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '3(i)',
    questionType: 'mcq',
    questionText: 'Is the statement "All polygons are pentagons" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'False. Triangles (3 sides), quadrilaterals (4 sides), hexagons (6 sides), etc. are polygons that are not pentagons.',
    steps: [
      { stepNumber: 1, calculation: 'A polygon is any closed plane figure with 3 or more straight sides.' },
      { stepNumber: 2, calculation: 'Counterexample: a triangle is a polygon with 3 sides, not 5.' },
      { stepNumber: 3, calculation: 'Conclusion: No — False.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q3-2',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '3(ii)',
    questionType: 'mcq',
    questionText: 'Is the statement "All hexagons are polygons" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'True. Every hexagon is a closed 6-sided figure made of straight line segments, so every hexagon is a polygon.',
    steps: [
      { stepNumber: 1, calculation: 'Definition: a hexagon is a closed figure bounded by 6 straight sides.' },
      { stepNumber: 2, calculation: 'Since 6 ≥ 3, every hexagon satisfies the definition of a polygon.' },
      { stepNumber: 3, calculation: 'Conclusion: Yes — True.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q3-3',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 2,
    questionNumber: 6,
    shortLabel: '3(iii)',
    questionType: 'mcq',
    questionText: 'Is the statement "All even numbers are not divisible by 2" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'False. By definition, every even number is an exact multiple of 2 and is therefore divisible by 2.',
    steps: [
      { stepNumber: 1, calculation: 'Definition: an integer n is even if n = 2k for some k ∈ I.' },
      { stepNumber: 2, calculation: 'Counterexample: 4 is even and 4 ÷ 2 = 2 (remainder 0).' },
      { stepNumber: 3, calculation: 'Conclusion: No — False.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q3-4',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 2,
    questionNumber: 7,
    shortLabel: '3(iv)',
    questionType: 'mcq',
    questionText: 'Is the statement "Some real numbers are irrational" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'True. Real numbers R consist of both rational and irrational numbers; for example √2, √3, and π are real irrational numbers.',
    steps: [
      { stepNumber: 1, calculation: 'R = Q ∪ (R \\ Q), where R \\ Q is the set of irrational numbers.' },
      { stepNumber: 2, calculation: 'Witness examples: √2, √3, π ∈ R are irrational.' },
      { stepNumber: 3, calculation: 'Conclusion: Yes — True.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q3-5',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 2,
    questionNumber: 8,
    shortLabel: '3(v)',
    questionType: 'mcq',
    questionText: 'Is the statement "All real numbers are rational" true?',
    options: [
      { id: 'opt-a', label: 'A', text: 'Yes — True' },
      { id: 'opt-b', label: 'B', text: 'No — False' },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'False. Irrational numbers such as √2 and π are real numbers that cannot be written as p/q with p, q ∈ I and q ≠ 0.',
    steps: [
      { stepNumber: 1, calculation: 'Test with counterexample: √2 ∈ R.' },
      { stepNumber: 2, calculation: '√2 is irrational, so √2 ∉ Q.' },
      { stepNumber: 3, calculation: 'Conclusion: No — False.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q4',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 2,
    questionNumber: 9,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'Given ABCD is a parallelogram with ∠B = 80°, deduce the measures of ∠A, ∠C, and ∠D.',
    options: [
      { id: 'opt-a', label: 'A', text: '∠A = 80°, ∠C = 100°, ∠D = 100°' },
      { id: 'opt-b', label: 'B', text: '∠A = 100°, ∠C = 80°, ∠D = 100°' },
      { id: 'opt-c', label: 'C', text: '∠A = 100°, ∠C = 100°, ∠D = 80°' },
      { id: 'opt-d', label: 'D', text: '∠A = 90°, ∠C = 90°, ∠D = 100°' },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'In a parallelogram, opposite angles are equal (∠D = ∠B = 80° and ∠A = ∠C) and adjacent angles are supplementary (∠A + ∠B = 180° ⇒ ∠A = 100°, ∠C = 100°).',
    steps: [
      { stepNumber: 1, calculation: 'Opposite angles equal: ∠D = ∠B = 80°.' },
      { stepNumber: 2, calculation: 'Adjacent angles supplementary: ∠A + ∠B = 180° ⇒ ∠A = 180° − 80° = 100°.' },
      { stepNumber: 3, calculation: 'Opposite angles equal: ∠C = ∠A = 100°.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q5',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 3,
    questionNumber: 10,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Which deductive algebraic step proves that 4m + 9 is an odd integer for every integer m?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Rewrite 4m + 9 = 4(m + 2) + 1, which proves it is a multiple of 4',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Rewrite 4m + 9 = 4m + 8 + 1 = 2(2m + 4) + 1, which has the form 2k + 1 with integer k = 2m + 4',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Test m = 0 and m = 1 only; checking two examples proves it for all integers',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Rewrite 4m + 9 = 2(2m + 5), which is divisible by 2',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'Splitting 9 = 8 + 1 lets us factor out 2 from the first two terms: 2(2m + 4) + 1. Since 2m + 4 is an integer whenever m is an integer, 4m + 9 always has the odd form 2k + 1.',
    steps: [
      { stepNumber: 1, calculation: 'Let m be any integer (m ∈ I).' },
      { stepNumber: 2, calculation: '4m + 9 = 4m + 8 + 1 = 2(2m + 4) + 1.' },
      { stepNumber: 3, calculation: 'Let k = 2m + 4. Since integers are closed under multiplication and addition, k ∈ I.' },
      { stepNumber: 4, calculation: 'Hence 4m + 9 = 2k + 1, proving it is odd for every integer m.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q6',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 3,
    questionNumber: 11,
    shortLabel: '6',
    questionType: 'mcq',
    questionText:
      'Select the mathematically accurate negations of (i) M: √7 is irrational, (ii) A: 6 + 3 = 9, (iii) D: Some rational numbers are integers, and (iv) P: △PQR is equilateral.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '~M: √7 is not irrational; ~A: 6 + 3 ≠ 9; ~D: Some rational numbers are not integers; ~P: △PQR is scalene',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '~M: √7 is negative; ~A: 6 + 3 > 9; ~D: All rational numbers are integers; ~P: △PQR is isosceles',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '~M: √7 is not irrational; ~A: 6 + 3 = 8; ~D: No rational number is an integer; ~P: △PQR is right-angled',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '~M: √7 is not irrational; ~A: 6 + 3 ≠ 9; ~D: No rational number is an integer; ~P: △PQR is not equilateral',
      },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'A negation must have the exact opposite truth value in every case. In particular, the logical negation of an existential statement "Some X are Y" is "No X is Y" (not "Some X are not Y").',
    steps: [
      { stepNumber: 1, calculation: '~M: "√7 is not irrational" (equivalently, √7 is rational).' },
      { stepNumber: 2, calculation: '~A: "6 + 3 ≠ 9" (not a single alternate value like 8).' },
      { stepNumber: 3, calculation: '~D: "No rational number is an integer" — because "Some rational numbers are integers" (∃x) is false precisely when NONE of them are integers (∀x, ¬).' },
      { stepNumber: 4, calculation: '~P: "△PQR is not equilateral" (covers both isosceles and scalene triangles).' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex2-q7',
    exerciseId: 'cgbse-g10-math-c14-ex2',
    batchNumber: 3,
    questionNumber: 12,
    shortLabel: '7',
    questionType: 'mcq',
    questionText:
      'Determine the exact logical implication (⇒ or ⇔) for: (i) A: All interior angles of △ABC are equal, B: △ABC is equilateral; (ii) T: P(a) = 0, S: (x − a) is a factor of P(x); (iii) P: x, y are odd numbers, Q: x + y is even.',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '(i) A ⇔ B (both ways); (ii) T ⇔ S (both ways); (iii) P ⇒ Q only (converse is false, e.g., 2 + 4 = 6)',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '(i) A ⇒ B only; (ii) T ⇔ S; (iii) P ⇔ Q',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '(i) A ⇔ B; (ii) T ⇒ S only; (iii) P ⇔ Q',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '(i) A ⇔ B; (ii) S ⇒ T only; (iii) Q ⇒ P only',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      '(i) Equiangular ⇔ equilateral (in triangles). (ii) Factor Theorem holds in both directions. (iii) Sum of two odds is even (P ⇒ Q), but an even sum can come from two even numbers like 2 + 4 = 6, so Q ⇏ P.',
    steps: [
      { stepNumber: 1, calculation: '(i) All angles equal (60° each) ⇔ all sides equal ⇒ A ⇔ B.' },
      { stepNumber: 2, calculation: '(ii) By the Factor Theorem, P(a) = 0 ⇔ (x − a) is a factor of P(x) ⇒ T ⇔ S.' },
      { stepNumber: 3, calculation: '(iii) If x, y are odd, x + y is even (P ⇒ Q). Converse fails for x = 2, y = 4 (even sum 6, neither odd) ⇒ P ⇒ Q only.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];

/**
 * Exercise 3: Deductive Proofs & Algebraic Identities (5 Qs)
 */
export const VERIFIED_PROOFS_EX3_QUESTIONS: InteractiveExerciseQuestion[] = [
  {
    id: 'cgbse-g10-math-c14-ex3-q1',
    exerciseId: 'cgbse-g10-math-c14-ex3',
    batchNumber: 1,
    questionNumber: 1,
    shortLabel: '1',
    questionType: 'mcq',
    questionText:
      'Which algebraic simplification proves that the sum of interior angles of an n-sided polygon (n ≥ 3) equals n(180° − 360°/n)?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'n(180° − 360°/n) = 180°n − 360° = (n − 2) × 180°, matching n − 2 triangles (n = 3 → 180°, n = 4 → 360°, n = 5 → 540°)',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'n(180° − 360°/n) = 180°n + 360° = (n + 2) × 180°',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'n(180° − 360°/n) = 360°/n, because exterior angles equal interior angles',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'n(180° − 360°/n) = 180°n − 180° = (n − 1) × 180°',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Splitting an n-gon from one vertex forms (n − 2) triangles of angle sum 180°, giving (n − 2) × 180° = 180°n − 360° = n(180° − 360°/n).',
    steps: [
      { stepNumber: 1, calculation: 'Divide an n-sided polygon from one vertex into (n − 2) non-overlapping triangles.' },
      { stepNumber: 2, calculation: 'Total interior angle sum = (n − 2) × 180° = 180°n − 360° = n(180° − 360°/n).' },
      { stepNumber: 3, calculation: 'Verify: n = 3 ⇒ 3(180° − 120°) = 180°; n = 4 ⇒ 4(180° − 90°) = 360°; n = 5 ⇒ 5(180° − 72°) = 540°.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex3-q2',
    exerciseId: 'cgbse-g10-math-c14-ex3',
    batchNumber: 1,
    questionNumber: 2,
    shortLabel: '2',
    questionType: 'mcq',
    questionText:
      'The nth term of an arithmetic progression is a_n = 6n + 1. Which proof step shows that the sum S_p of its first p terms is 3p² + 4p?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Use a = 6, l = 6p, so S_p = (p/2)(6 + 6p) = 3p² + 3p',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Use a = a₁ = 7 and l = a_p = 6p + 1, so S_p = (p/2)(7 + 6p + 1) = (p/2)(6p + 8) = 3p² + 4p',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Substitute n = p directly into a_n to get S_p = 6p + 1',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Use a = 7, d = 1, so S_p = (p/2)[14 + (p − 1)] = (p² + 13p)/2',
      },
    ],
    correctOptionId: 'opt-b',
    explanation:
      'From a_n = 6n + 1, the first term is a = a₁ = 7 and the pth term is l = a_p = 6p + 1. Substituting into S_p = (p/2)(a + l) gives (p/2)(6p + 8) = 3p² + 4p.',
    steps: [
      { stepNumber: 1, calculation: 'Given nth term: a_n = 6n + 1.' },
      { stepNumber: 2, calculation: 'First term: a = a₁ = 6(1) + 1 = 7; pth term: l = a_p = 6p + 1.' },
      { stepNumber: 3, calculation: 'Sum of first p terms: S_p = (p/2)(a + l) = (p/2)(7 + 6p + 1) = (p/2)(6p + 8).' },
      { stepNumber: 4, calculation: 'Simplify: S_p = p(3p + 4) = 3p² + 4p. Hence proved.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex3-q3',
    exerciseId: 'cgbse-g10-math-c14-ex3',
    batchNumber: 1,
    questionNumber: 3,
    shortLabel: '3',
    questionType: 'mcq',
    questionText:
      'Which algebraic proof shows that the sum of any three consecutive even numbers is always a multiple of 6?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'Let them be 2k − 1, 2k + 1, 2k + 3; sum = 6k + 3',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Let them be k, k + 1, k + 2; sum = 3k + 3 = 3(k + 1)',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'Check 2 + 4 + 6 = 12 only; one example proves every case',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'Let the three consecutive even numbers be 2k − 2, 2k, 2k + 2 (k ∈ I); sum = (2k − 2) + 2k + (2k + 2) = 6k, always a multiple of 6',
      },
    ],
    correctOptionId: 'opt-d',
    explanation:
      'Writing three consecutive even integers symmetrically as 2k − 2, 2k, and 2k + 2 cancels the constants and yields 6k, which is always a multiple of 6.',
    steps: [
      { stepNumber: 1, calculation: 'Let any three consecutive even numbers be 2k − 2, 2k, and 2k + 2, where k ∈ I.' },
      { stepNumber: 2, calculation: 'Add them: (2k − 2) + 2k + (2k + 2) = 6k.' },
      { stepNumber: 3, calculation: 'Since k is an integer, 6k is divisible by 6. Therefore the sum of any three consecutive even numbers is always a multiple of 6.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex3-q4',
    exerciseId: 'cgbse-g10-math-c14-ex3',
    batchNumber: 1,
    questionNumber: 4,
    shortLabel: '4',
    questionType: 'mcq',
    questionText:
      'Which algebraic expansion proves that 8 is a factor of (2n + 3)² − (2n − 3)² for every natural number n?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: '(4n² + 12n + 9) − (4n² − 12n + 9) = 24n = 8(3n), always divisible by 8',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: '(4n² + 12n + 9) − (4n² + 12n + 9) = 0, so it is always zero',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: '(4n² + 9) − (4n² − 9) = 18, which is divisible by 8',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: '(4n² + 6n + 9) − (4n² − 6n + 9) = 12n = 8(1.5n)',
      },
    ],
    correctOptionId: 'opt-a',
    explanation:
      'Expanding both squares cancels 4n² and 9, leaving 24n = 8(3n). Because 3n ∈ N for every n ∈ N, 8 is always a factor.',
    steps: [
      { stepNumber: 1, calculation: 'Expand (2n + 3)² = 4n² + 12n + 9 and (2n − 3)² = 4n² − 12n + 9.' },
      { stepNumber: 2, calculation: 'Subtract: (4n² + 12n + 9) − (4n² − 12n + 9) = 24n.' },
      { stepNumber: 3, calculation: 'Factor out 8: 24n = 8(3n). Since 3n ∈ N, 8 is a factor for every n ∈ N.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
  {
    id: 'cgbse-g10-math-c14-ex3-q5',
    exerciseId: 'cgbse-g10-math-c14-ex3',
    batchNumber: 1,
    questionNumber: 5,
    shortLabel: '5',
    questionType: 'mcq',
    questionText:
      'Which complete algebraic proof shows that the sum of squares of any two consecutive integers always leaves remainder 1 when divided by 4?',
    options: [
      {
        id: 'opt-a',
        label: 'A',
        text: 'x² + (x + 1)² = 2x² + 1, which is always 4x + 1',
      },
      {
        id: 'opt-b',
        label: 'B',
        text: 'Checking x = 1: 1² + 2² = 5 = 4(1) + 1 proves it for all integers without algebra',
      },
      {
        id: 'opt-c',
        label: 'C',
        text: 'x² + (x + 1)² = 2x² + 2x + 1 = 2x(x + 1) + 1; since one of consecutive integers x, x + 1 is even, x(x + 1) = 2m, so 2x(x + 1) + 1 = 4m + 1',
      },
      {
        id: 'opt-d',
        label: 'D',
        text: 'x² + (x + 1)² = (2x + 1)² = 4x² + 4x + 1',
      },
    ],
    correctOptionId: 'opt-c',
    explanation:
      'Because x and x + 1 are consecutive integers, one of them is always even, so x(x + 1) = 2m for some integer m. Therefore x² + (x + 1)² = 2x(x + 1) + 1 = 4m + 1, leaving remainder 1 upon division by 4.',
    steps: [
      { stepNumber: 1, calculation: 'Let any two consecutive integers be x and x + 1 (x ∈ I).' },
      { stepNumber: 2, calculation: 'Sum of squares: x² + (x + 1)² = x² + (x² + 2x + 1) = 2x² + 2x + 1 = 2x(x + 1) + 1.' },
      { stepNumber: 3, calculation: 'Among any two consecutive integers x and x + 1, one is always even, so x(x + 1) = 2m for some m ∈ I.' },
      { stepNumber: 4, calculation: 'Substitute: 2(2m) + 1 = 4m + 1, which always leaves remainder 1 when divided by 4.' },
      { stepNumber: 5, calculation: 'Numeric verification: x = 1 ⇒ 1² + 2² = 5 = 4(1) + 1; x = 2 ⇒ 2² + 3² = 13 = 4(3) + 1; x = 3 ⇒ 3² + 4² = 25 = 4(6) + 1.' },
    ],
    completed: false,
    createdAt: '2026-12-26T00:00:00.000Z',
  },
];
